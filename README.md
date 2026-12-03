# Glimra Ljusdesign – ny webbplats (utkast)

## Brancher

- `main`: bara landningssidan (plus 404). Menyn och knapparna hoppar till sektioner på sidan, och bokningsknappen öppnar ett mejl. Det är den här versionen som visas för kunden.
- `komplett-hemsida`: hela sajten med alla undersidor (tjänster, projekt, guider, om, nyheter, frågor och svar, kontakt med formulär, integritetspolicy). Tas fram när kunden vill ha en komplett hemsida.

Uppfräschning av [glimraljus.se](https://glimraljus.se) byggd med [Astro](https://astro.build) som statisk sajt. På `main` finns bara landningssidan. Undersidorna, kontaktformuläret och dess Vercel-funktion finns på `komplett-hemsida`.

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
- [ ] Tidsläget: dag och natt är just nu filter på grundbilden (skymning). Lägg in riktiga bilder på samma trädgård i `heroBilder` (`dag` och `natt`), så fadar sajten mellan dem. Auto följer besökarens klocka: dag 07 till 17, skymning 17 till 21, annars natt.
- [ ] Logotyp i SVG (nuvarande är en webp).
- [ ] Högupplösta bilder till projektsidornas toppbilder (flera använder 768 px-versioner).

## Ändra innehåll eller funktioner

- Tidsläge (Auto, Dag, Skymning, Natt) byter bara huvudbilden på startsidan: kontroll i `src/components/TidVal.astro`, bilder i `heroBilder` i `src/data/site.ts`, effekter överst i hero-delen av `src/styles/global.css`.
- Header: platt överst, rund pill som poppar fram vid scroll (`.site-header` i CSS, `is-scrolled` sätts i `public/js/site.js`).
- Guider: `guides` i `src/data/site.ts`, sidor i `src/pages/guider/`.
- Fakta på projektkorten: `facts` på varje projekt i `src/data/site.ts`.
- Ändras det inline-skriptet i `src/layouts/Base.astro` måste dess sha256-hash uppdateras i CSP:n i `vercel.json`.
