// Kontaktformulär som Vercel-funktion (POST /api/kontakt).
// Skydd: zod-validering, honeypot, minsta ifyllnadstid, rate limit per IP och
// HTML-escape av allt användarinnehåll. Mejl skickas via Resend.
// Saknas RESEND_API_KEY, KONTAKT_TILL eller KONTAKT_FRAN svarar funktionen 503 så att ingen
// förfrågan försvinner tyst. Demoläge (låtsas-ok utan mejl) kräver uttryckligen KONTAKT_DEMO=1.
import { z } from 'zod';

const MIN_FILL_MS = 3000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

const schema = z.object({
  namn: z.string().trim().min(2, 'Skriv ditt namn.').max(100),
  epost: z.string().trim().max(200).pipe(z.email('Kontrollera e-postadressen.')),
  telefon: z.string().trim().min(6, 'Skriv ett telefonnummer så vi kan ringa dig.').max(40),
  tid: z.enum(['Förmiddag', 'Eftermiddag', 'Kväll', 'Spelar ingen roll']).optional().default('Spelar ingen roll'),
  meddelande: z.string().trim().min(10, 'Berätta lite mer i meddelandet.').max(5000),
  omrade: z.array(z.string().max(60)).max(10).optional().default([]),
  samtycke: z.literal('ja', { message: 'Du behöver godkänna att vi sparar uppgifterna.' }),
  webbplats: z.string().optional().default(''),
  t: z.coerce.number().optional(),
});

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function rateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  return list.length > MAX_PER_WINDOW;
}

async function readBody(request: Request): Promise<Record<string, unknown>> {
  const type = request.headers.get('content-type') ?? '';
  if (type.includes('application/json')) return (await request.json()) as Record<string, unknown>;
  const form = await request.formData();
  const out: Record<string, unknown> = {};
  for (const [k, v] of form.entries()) {
    if (k === 'omrade') {
      const list = (out.omrade as string[] | undefined) ?? [];
      list.push(String(v));
      out.omrade = list;
    } else {
      out[k] = String(v);
    }
  }
  return out;
}

export async function POST(request: Request): Promise<Response> {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const reply = (status: number, body: Record<string, unknown>) => {
    if (wantsJson) return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
    // Utan JavaScript: skicka vidare till tacksidan, eller tillbaka vid fel.
    const location = body.ok ? '/kontakt/tack/' : '/kontakt/?fel=1';
    return new Response(null, { status: 303, headers: { Location: location } });
  };

  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'okänd';
  if (rateLimited(ip)) return reply(429, { ok: false, error: 'För många försök. Vänta en stund eller ring 073-776 19 22.' });

  let raw: Record<string, unknown>;
  try {
    raw = await readBody(request);
  } catch {
    return reply(400, { ok: false, error: 'Ogiltig förfrågan.' });
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return reply(400, { ok: false, error: parsed.error.issues[0]?.message ?? 'Kontrollera fälten.' });
  }
  const d = parsed.data;

  // Bot-fällor: svara "ok" så att botten inte lär sig något, men skicka inget.
  if (d.webbplats) return reply(200, { ok: true });
  if (d.t && Date.now() - d.t < MIN_FILL_MS) return reply(200, { ok: true });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.KONTAKT_TILL;
  const from = process.env.KONTAKT_FRAN;
  if (!key || !to || !from) {
    if (process.env.KONTAKT_DEMO === '1') return reply(200, { ok: true, demo: true });
    console.error('Kontaktformuläret saknar RESEND_API_KEY, KONTAKT_TILL eller KONTAKT_FRAN');
    return reply(503, { ok: false, error: 'Formuläret är tillfälligt ur funktion. Ring gärna 073-776 19 22 eller mejla kristina@glimraljus.se.' });
  }

  const rows: [string, string][] = [
    ['Namn', d.namn],
    ['E-post', d.epost],
    ['Telefon', d.telefon],
    ['Bästa tid att ringa', d.tid],
    ['Gäller', d.omrade.join(', ') || '–'],
  ];
  const html = `
    <h2>Ny förfrågan från glimraljus.se</h2>
    <table cellpadding="6">${rows.map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`).join('')}</table>
    <p style="white-space:pre-wrap">${escapeHtml(d.meddelande)}</p>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: to.split(',').map((s) => s.trim()),
      reply_to: d.epost,
      subject: `Förfrågan från ${d.namn.slice(0, 60)}`,
      html,
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n${d.meddelande}`,
    }),
  });

  if (!res.ok) {
    console.error('Resend', res.status, await res.text().catch(() => ''));
    return reply(502, { ok: false, error: 'Kunde inte skicka just nu. Ring gärna 073-776 19 22 eller mejla kristina@glimraljus.se.' });
  }
  return reply(200, { ok: true });
}
