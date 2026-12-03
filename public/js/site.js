// Glimra Ljusdesign – all JavaScript för sajten (ingen extern spårning).
(() => {
  const root = document.documentElement;

  requestAnimationFrame(() => root.classList.add('loaded'));

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Startsidan: menyn är genomskinlig över hero-fotot och fylls när man scrollat förbi det
  const header = document.querySelector('.site-header[data-overlay]');
  const hero = document.querySelector('.hero');
  if (header && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(
      ([entry]) => header.classList.toggle('is-solid', !entry.isIntersecting),
      { rootMargin: `-${header.offsetHeight + 8}px 0px 0px 0px` },
    ).observe(hero);
  } else if (header) {
    header.classList.add('is-solid');
  }

  // Scrollytelling: dimmern följer scroll-positionen 0–100 %
  const story = document.querySelector('[data-story]');
  if (story) {
    const frame = story.querySelector('.story__frame');
    const value = story.querySelector('.dimmer__value');
    const meter = story.querySelector('[role=meter]');
    const steps = [...story.querySelectorAll('.story__step')];
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = story.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / (total * 0.85)));
      const eased = p * p * (3 - 2 * p);
      frame.style.setProperty('--d', eased.toFixed(3));
      const pct = Math.round(eased * 100);
      value.textContent = pct + ' %';
      meter?.setAttribute('aria-valuenow', String(pct));
      const mid = window.innerHeight * 0.55;
      steps.forEach((s) => { const b = s.getBoundingClientRect(); s.classList.toggle('active', b.top < mid && b.bottom > mid * 0.4); });
    };
    if (reduce) { frame.style.setProperty('--d', '1'); value.textContent = '100 %'; steps.forEach((s) => s.classList.add('active')); }
    else {
      window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
      window.addEventListener('resize', update);
      update();
    }
  }
  // Mobilmeny
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('huvudmeny');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Stäng' : 'Meny';
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) toggle.click();
    });
  }

  // Mjuk in-tonning av sektioner
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // Före/efter-reglage
  document.querySelectorAll('.ba').forEach((ba) => {
    const input = ba.querySelector('input[type=range]');
    if (input) input.addEventListener('input', () => ba.style.setProperty('--pos', input.value + '%'));
  });

  // Projektfilter
  const filterButtons = document.querySelectorAll('[data-filter]');
  filterButtons.forEach((b) => b.addEventListener('click', () => {
    filterButtons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    document.querySelectorAll('#projektlista .project').forEach((card) => {
      card.hidden = b.dataset.filter !== 'Alla' && card.dataset.cat !== b.dataset.filter;
    });
  }));

  // Kontaktformulär
  const form = document.querySelector('form[data-kontakt]');
  if (form) {
    const started = form.querySelector('input[name=t]');
    if (started) started.value = String(Date.now());
    const status = form.querySelector('.form__status');
    if (new URLSearchParams(location.search).has('fel')) {
      status.textContent = 'Något i formuläret behöver rättas. Kontrollera fälten och försök igen.';
      status.hidden = false;
    }
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const btn = form.querySelector('button[type=submit]');
      btn.disabled = true;
      status.hidden = true;
      const data = Object.fromEntries(new FormData(form));
      data.omrade = new FormData(form).getAll('omrade');
      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        const json = await res.json().catch(() => ({}));
        if (res.ok && json.ok) {
          const tack = document.getElementById('tack');
          form.hidden = true;
          tack.hidden = false;
          if (json.demo) tack.querySelector('.demo-note').hidden = false;
          tack.focus();
        } else {
          status.textContent = json.error || 'Något gick fel. Ring gärna 073-776 19 22 eller mejla kristina@glimraljus.se.';
          status.hidden = false;
        }
      } catch {
        status.textContent = 'Kunde inte skicka just nu. Ring gärna 073-776 19 22 eller mejla kristina@glimraljus.se.';
        status.hidden = false;
      } finally {
        btn.disabled = false;
      }
    });
  }

  // Cookie-samtycke. Sajten använder i dag inga spårningscookies; valet sparas
  // så att eventuell statistik/pixel kan laddas först efter "Godkänn alla".
  const KEY = 'glimra-samtycke';
  const banner = document.getElementById('cookie-banner');
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, v); } catch {} };
  const loadOptional = () => { /* Lägg till statistik/pixel här, och i CSP, när det behövs. */ };
  const show = () => { if (banner) { banner.hidden = false; banner.querySelector('button')?.focus({ preventScroll: true }); } };
  if (banner) {
    const choice = read();
    if (!choice) banner.hidden = false;
    else if (choice === 'alla') loadOptional();
    banner.querySelectorAll('[data-consent]').forEach((b) => b.addEventListener('click', () => {
      save(b.dataset.consent);
      banner.hidden = true;
      if (b.dataset.consent === 'alla') loadOptional();
    }));
  }
  document.querySelectorAll('[data-cookie-settings]').forEach((b) => b.addEventListener('click', show));
})();
