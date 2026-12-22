import fs from 'fs';
import { fileURLToPath } from 'url';
import { render, KIT, CATS } from './render.mjs';

const here = p => fileURLToPath(new URL(p, import.meta.url));
const out = here('../../showcase/library/layouts');
fs.mkdirSync(`${out}/items`, { recursive: true });
const layouts = JSON.parse(fs.readFileSync(here('layouts.json'), 'utf8'));
for (const l of layouts) {
  const { html, css, errors } = render(l);
  if (errors.length) throw new Error(`${l.id}: ${errors.join('、')}`);
  fs.writeFileSync(`${out}/items/${l.id}.json`, JSON.stringify({ html, css, tokens: 'wireframe.css', refs: l.refs }));
}
fs.writeFileSync(`${out}/wireframe.css`, KIT);
layouts.sort((a, b) => CATS.indexOf(a.cat) - CATS.indexOf(b.cat));
const items = layouts.map(l => ({ id: l.id, n: l.name, en: l.en, d: `${l.desc}適合${l.use.replace(/^適合/, '').replace(/。$/, '')}。`, g: l.cat, ratio: l.ratio, use: l.use, s: 'uistance', t: 'HTML', kind: 'layouts' }));
fs.writeFileSync(`${out}/index.json`, JSON.stringify({ sources: {}, items }));
console.log(items.length);
