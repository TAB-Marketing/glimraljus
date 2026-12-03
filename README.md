# Glimra Ljusdesign – ny webbplats (utkast)

Uppfräschning av [glimraljus.se](https://glimraljus.se) byggd med [Astro](https://astro.build) som statisk sajt.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # bygger till dist/
```

## Struktur

- `src/data/site.ts` – allt innehåll: kontaktuppgifter, tjänster, projekt, omdömen, FAQ, nyheter. Ändra text här.
- `src/styles/global.css` – designsystem (färger, typsnitt, komponenter).
- `src/components/` – återanvändbara delar (header, footer, projektkort, före/efter-reglage m.m.).
- `src/pages/` – en fil per sida. URL:erna är identiska med nuvarande WordPress-sajt.

## Kvar innan lansering

- [ ] Flytta bilderna från WordPress (`/wp-content/uploads/`) till `public/bilder/` och ändra `UPLOADS` i `src/data/site.ts`.
- [ ] Koppla kontaktformuläret till en mottagare (t.ex. Formspree, Netlify Forms eller en serverfunktion).
- [ ] Skriv om integritetspolicyn – nuvarande text är en generisk mall som inte stämmer med verksamheten.
- [ ] Bekräfta med kunden: rubriker, ordval och vilka omdömen som ska lyftas på startsidan.
- [ ] Logotyp i SVG (nuvarande är en webp med inbyggd bakgrundsyta).
