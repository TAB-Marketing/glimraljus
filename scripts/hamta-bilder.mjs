// Hämtar alla bilder som sajten använder från WordPress till public/bilder/
// och pekar om UPLOADS i src/data/site.ts till /bilder/.
//
// Kör lokalt (kräver internet): bun run bilder
// Därefter: ta bort https://glimraljus.se ur img-src i vercel.json och kör bun run build.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { execSync } from 'node:child_process';

const ORIGIN = 'https://glimraljus.se/wp-content/uploads/';
const root = new URL('..', import.meta.url).pathname;

// Alla filer under src som kan nämna en bildsökväg
const files = execSync('git ls-files src', { cwd: root, encoding: 'utf8' })
  .split('\n')
  .filter((f) => /\.(astro|ts)$/.test(f));

const found = new Set();
for (const f of files) {
  const text = readFileSync(join(root, f), 'utf8');
  for (const m of text.matchAll(/20\d\d\/\d\d\/[A-Za-z0-9_.\-]+\.(?:webp|jpg|jpeg|png|pdf|svg|avif)/g)) found.add(m[0]);
}

// img() i site.ts tar bort storleksändelsen (-768x1024) och använder originalfilen,
// så hämta både originalet och den angivna varianten.
const wanted = new Set();
for (const p of found) {
  wanted.add(p);
  wanted.add(p.replace(/-\d{2,4}x\d{2,4}(\.\w+)$/, '$1'));
}

let ok = 0;
const failed = [];
for (const p of [...wanted].sort()) {
  const target = join(root, 'public', 'bilder', p);
  if (existsSync(target)) { ok++; continue; }
  const res = await fetch(ORIGIN + p).catch(() => null);
  if (!res || !res.ok) { failed.push(p); continue; }
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, Buffer.from(await res.arrayBuffer()));
  ok++;
  console.log('hämtad', p);
}

const siteTs = join(root, 'src/data/site.ts');
const src = readFileSync(siteTs, 'utf8');
writeFileSync(siteTs, src.replace(/export const UPLOADS = '[^']*';/, "export const UPLOADS = '/bilder/';"));

console.log(`\nKlart: ${ok} filer finns i public/bilder, UPLOADS pekar nu på /bilder/.`);
if (failed.length) {
  console.log(`\n${failed.length} filer gick inte att hämta (varianter som saknas på servern är normalt, originalen är det som räknas):`);
  failed.forEach((f) => console.log('  ' + f));
}
console.log('\nNästa steg: ta bort https://glimraljus.se ur img-src i vercel.json, kör bun run build.');
