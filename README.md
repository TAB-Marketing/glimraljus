# Glimra Ljusdesign – ny webbplats (utkast)

Uppfräschning av [glimraljus.se](https://glimraljus.se) byggd med [Astro](https://astro.build) som statisk sajt, med kontaktformuläret som Vercel-funktion (`api/kontakt.ts`).

```bash
bun install
bun run dev      # http://localhost:4321
bun run build    # bygger till dist/
bun run check    # astro check + tsc
```

## Struktur

- `src/data/site.ts` – allt innehåll: kontaktuppgifter, tjänster, projekt, omdömen, FAQ, nyheter. Ändra text här.
- `src/styles/global.css` – designsystem (färger, typsnitt, komponenter).
- `src/components/` – återanvändbara delar (header, footer, projektkort, före/efter-reglage m.m.).
- `src/pages/` – en fil per sida. URL:erna är identiska med nuvarande WordPress-sajt.

## Kvar innan lansering

- [ ] Flytta bilderna från WordPress (`/wp-content/uploads/`) till `public/bilder/` och ändra `UPLOADS` i `src/data/site.ts`.
- [ ] Sätt `RESEND_API_KEY`, `KONTAKT_TILL` och `KONTAKT_FRAN` i Vercel (utan dem körs formuläret i demoläge) och verifiera avsändardomänen i Resend.
- [ ] Ta bort `https://glimraljus.se` ur `img-src` i CSP:n (`vercel.json`) när bilderna flyttats.
- [ ] Bekräfta lagringstider och mottagare i integritetspolicyn med kunden.
- [ ] Bekräfta med kunden: rubriker, ordval och vilka omdömen som ska lyftas på startsidan.
- [ ] Logotyp i SVG (nuvarande är en webp).
- [ ] Högupplösta bilder till projektsidornas toppbilder (flera använder 768 px-versioner).

## Ändra innehåll eller funktioner

- Tema (Tänd/Släck), intro, spotlight och dimmer: `public/js/site.js` + `src/styles/global.css`.
- Ändras det inline-skriptet i `src/layouts/Base.astro` måste dess sha256-hash uppdateras i CSP:n i `vercel.json`.
