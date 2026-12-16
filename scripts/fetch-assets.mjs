// Copies any i5housing.com photo the pages use, and that is not here yet, into public/media/i5housing/.
//   node scripts/fetch-assets.mjs --dry   (list only)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { loadData } from './load-data.mjs';

const dry = process.argv.includes('--dry');
const { awards, company, divisions, investors, projects } = await loadData();
// only what the pages show: leaves out the archive lists (media.photos, completedPhotos, leadershipPhotos)
const shown = JSON.stringify([awards, company, divisions, investors, projects.projects]);
const paths = new Set([...shown.matchAll(/\/media\/i5housing(\/[^"\\]+)/g)].map((m) => m[1]));
for (const m of readFileSync('src/components/sections/Honours.tsx', 'utf8').matchAll(/H\('([^']+)'\)/g)) paths.add(m[1]);
for (const m of readFileSync('index.html', 'utf8').matchAll(/\/media\/i5housing(\/[^"]+)/g)) paths.add(m[1]);

const missing = [...paths].filter((p) => !existsSync(join('public', 'media', 'i5housing', p)));
console.log(`${paths.size} photos used, ${missing.length} missing`);
for (const p of missing) {
  if (dry) {
    console.log(p);
    continue;
  }
  const r = await fetch(`https://i5housing.com${p}`);
  if (!r.ok || !r.headers.get('content-type')?.startsWith('image/')) {
    console.warn(`skip ${r.status} ${p}`);
    continue;
  }
  const local = join('public', 'media', 'i5housing', p);
  mkdirSync(dirname(local), { recursive: true });
  writeFileSync(local, Buffer.from(await r.arrayBuffer()));
  console.log(`saved ${local}`);
}
