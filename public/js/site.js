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

  // Startsidan: trädgården är släckt när man kommer in och tänds när det tända fotot har laddat
  const litHero = hero && hero.querySelector('.hero__media img.night');
  if (litHero) {
    const tand = () => setTimeout(() => hero.classList.add('is-lit'), reduce ? 0 : 700);
    if (litHero.complete) tand();
    else {
      litHero.addEventListener('load', tand, { once: true });
      litHero.addEventListener('error', tand, { once: true });
    }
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
  // Tidsläge: byter bara huvudbilden. Auto följer klockan, annars gäller besökarens val (sparas bara i den egna webbläsaren)
  const tidKnappar = [...document.querySelectorAll('[data-tid-val]')];
  const upplost = (m) => {
    if (m !== 'auto') return m;
    const h = new Date().getHours();
    return h >= 7 && h < 17 ? 'dag' : h >= 17 && h < 21 ? 'skymning' : 'natt';
  };
  const lasTid = () => { try { return localStorage.getItem('glimra-tid') || 'auto'; } catch { return 'auto'; } };
  const sattTid = (m) => {
    root.dataset.tid = upplost(m);
    tidKnappar.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tidVal === m)));
  };
  sattTid(lasTid());
  tidKnappar.forEach((b) => b.addEventListener('click', () => {
    try { localStorage.setItem('glimra-tid', b.dataset.tidVal); } catch {}
    sattTid(b.dataset.tidVal);
  }));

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

})();
