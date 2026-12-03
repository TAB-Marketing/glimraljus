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

- [ ] Flytta bilderna från WordPress: kör `bun run bilder` lokalt (hämtar alla bilder som sajten använder till `public/bilder/` och sätter `UPLOADS` till `/bilder/`). Kolla sedan att sidorna ser rätt ut.
- [ ] Sätt `RESEND_API_KEY`, `KONTAKT_TILL` och `KONTAKT_FRAN` i Vercel (utan dem svarar formuläret 503 och visar telefonnummer och mejl; `KONTAKT_DEMO=1` ger ett låtsas-OK utan mejl, bara för förhandsvisning) och verifiera avsändardomänen i Resend.
- [ ] Ta bort `https://glimraljus.se` ur `img-src` i CSP:n (`vercel.json`) när bilderna flyttats.
- [ ] Bekräfta lagringstider och mottagare i integritetspolicyn med kunden.
- [ ] Bekräfta med kunden: rubriker, ordval och vilka omdömen som ska lyftas på startsidan.
- [ ] Låt Kristina läsa och godkänna de tre guiderna (`guides` i `src/data/site.ts`). De är utkast som bygger på sajtens befintliga texter.
- [ ] Bekräfta tidsläget (Auto, Dag, Skymning, Natt). Auto följer besökarens klocka: dag 07 till 17, skymning 17 till 21, annars natt. Vill ni att sajten alltid startar i dagläge, ändra standardvärdet `'auto'` i inline-skriptet i `src/layouts/Base.astro` och i `lasTid` i `public/js/site.js`, och uppdatera CSP-hashen.
- [ ] Logotyp i SVG (nuvarande är en webp).
- [ ] Högupplösta bilder till projektsidornas toppbilder (flera använder 768 px-versioner).

## Ändra innehåll eller funktioner

- Tidsläge (Auto, Dag, Skymning, Natt), spotlight och dimmer: `public/js/site.js` + `src/styles/global.css` (teman överst i CSS-filen, komponent i `src/components/TidVal.astro`).
- Guider: `guides` i `src/data/site.ts`, sidor i `src/pages/guider/`.
- Fakta på projektkorten: `facts` på varje projekt i `src/data/site.ts`.
- Ändras det inline-skriptet i `src/layouts/Base.astro` måste dess sha256-hash uppdateras i CSP:n i `vercel.json`.
