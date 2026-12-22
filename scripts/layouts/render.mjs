// node render.mjs layouts.json  -> 驗證；import { render } 給型錄用
import fs from 'fs'; import { pathToFileURL } from 'url';
export const KIT = `*{box-sizing:border-box}
body{margin:0;background:#fff;color:#111;font:13px/1.4 system-ui,"Noto Sans TC",sans-serif}
.tag{flex:none;align-self:flex-start;font-size:12px;font-weight:600;white-space:nowrap}
[class]>.tag:first-child{grid-column:1/-1}
.img{position:relative;background:linear-gradient(to top right,transparent calc(50% - .75px),#111 calc(50% - .75px) calc(50% + .75px),transparent calc(50% + .75px)),linear-gradient(to bottom right,transparent calc(50% - .75px),#111 calc(50% - .75px) calc(50% + .75px),transparent calc(50% + .75px)),#fff;border:1.5px solid #111;min-height:24px}
.img>.tag{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:2px 8px;background:#fff}
.title{display:grid;gap:10px;width:100%}
.title i{height:var(--size,24px);background:currentColor;border-radius:3px}
.title i:last-child:not(:first-child){width:62%}
.text{display:grid;gap:9px;width:100%}
.text i{height:6px;background:#bbb;border-radius:3px}
.text i:last-child:not(:first-child){width:58%}
.btn{flex:none;display:inline-flex;align-items:center;justify-content:center;height:40px;padding:0 18px;border:1.5px solid #111;font-size:13px;font-weight:600;white-space:nowrap}
.btn.solid{background:#111;color:#fff}
.input{display:flex;align-items:center;height:44px;width:100%;padding:0 14px;border:1.5px solid #111;color:#777;white-space:nowrap;overflow:hidden}
.dot{flex:none;border:1.5px solid currentColor;border-radius:50%}
.rule{width:100%;height:0;border-top:1.5px solid currentColor}
.chart{display:block;width:100%;min-height:60px;flex:1}
.chart *{fill:none;stroke:currentColor;stroke-width:1.5;vector-effect:non-scaling-stroke}
.table{width:100%;border-collapse:collapse}
.table th,.table td{height:var(--row,40px);padding:0 12px;border-bottom:1.5px solid #ddd;text-align:left}
.table th{border-bottom-color:#111}
.table i{display:block;width:60%;height:6px;border-radius:3px;background:#bbb}
.table th i{background:#111;width:40%}
`;
const RESERVED = new Set(['tag','img','title','text','btn','input','dot','rule','chart','table','solid']);
const LEAF = ['img','title','text','btn','input','dot','rule','line','bars','donut','map','table'];
const KEYS = new Set(['t','n','label','kids','w','h','minH','gap','pad','r','border','bg','align','justify','x','cols','rows','lines','size','solid','mob','pos','wrap','center','max','sticky','colSpan','rowSpan','ratio']);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const px = v => typeof v === 'number' ? `${v}px` : v;
export function render(layout) {
  const rules = new Map(), mobile = new Map(), used = new Map(), errors = [];
  const cls = (node, body, mob) => {
    let name = node.n; if (!/^[a-z][a-z0-9-]*$/.test(name || '')) errors.push(`n 格式錯誤：${name}`);
    if (RESERVED.has(name)) name = `${name}-box`; let k = 1, full = name;
    while (used.has(full) && used.get(full) !== body + '|' + mob) full = `${name}-${++k}`;
    used.set(full, body + '|' + mob); if (body) rules.set(full, body); if (mob) mobile.set(full, mob);
    return full;
  };
  const walk = (node, parent, depth, stacks) => {
    const pad = '  '.repeat(depth), t = node.t;
    for (const k of Object.keys(node)) if (!KEYS.has(k)) errors.push(`${node.n}: 不認得的欄位 ${k}`);
    if (!['row','col','grid',...LEAF].includes(t)) { errors.push(`${node.n}: 不認得的 t ${t}`); return ''; }
    const css = [], mob = []; const add = (k, v) => css.push(`${k}:${v}`);
    const box = ['row','col','grid'].includes(t);
    if (box) {
      add('display', t === 'grid' ? 'grid' : 'flex'); if (t === 'col') add('flex-direction', 'column');
      if (t === 'grid') { add('grid-template-columns', typeof node.cols === 'number' ? `repeat(${node.cols},minmax(0,1fr))` : node.cols || '1fr'); if (node.rows) add('grid-template-rows', node.rows); if (node.mob !== 'keep') mob.push('grid-template-columns:' + (node.mob === 'two' ? 'repeat(2,minmax(0,1fr))' : 'minmax(0,1fr)')); }
      if (t === 'row' && node.mob !== 'keep') mob.push((node.kids || []).reduce((n, k) => n + (k.x || 1), 0) > 1 && node.kids.every(k => k.t === 'btn' || k.t === 'dot') ? 'flex-wrap:wrap' : 'flex-direction:column');
      if (node.wrap) add('flex-wrap', 'wrap'); if (node.gap != null) add('gap', px(node.gap));
      if (node.pad != null) { add('padding', px(node.pad)); if (parseInt(String(node.pad).split(' ').pop()) > 24) mob.push('padding-inline:20px'); }
      if (node.border === true) add('border', '1.5px solid #111'); else if (node.border) for (const s of node.border.split(' ')) add(`border-${s}`, '1.5px solid #111');
      if (node.align) add('align-items', node.align); if (node.justify) add('justify-content', node.justify);
      if (node.r) add('overflow', 'hidden');
    }
    if (node.bg) add('background', { black: '#111', gray: '#f2f2f2', white: '#fff' }[node.bg] || (errors.push(`${node.n}: bg 只能 black/gray/white`), '#fff'));
    if (node.bg) add('color', node.bg === 'black' ? '#fff' : '#111');
    const sizedFlex = parent === 'row';
    if (typeof node.w === 'string' && node.w.endsWith('fr')) add('flex', `${parseFloat(node.w)} 1 0`), add('min-width', '0'), stacks && mob.push('flex:none;width:100%'); else if (node.w != null) { add('width', px(node.w)); add('flex', t === 'input' ? '0 1 auto' : 'none'); if (t === 'input') add('min-width', '0'); if (parseInt(node.w) > (node.pos ? 320 : 200) || /%/.test(node.w)) mob.push('width:100%'); } else if (sizedFlex && box) add('min-width', '0');
    if (parent === 'col' && box && !node.pos && node.h == null && node.minH == null && node.w == null) add('width', '100%');
    if (node.max) { add('width', '100%'); add('max-width', px(node.max)); } if (node.center) add('margin-inline', 'auto');
    if (node.h != null) { if (typeof node.h === 'string' && node.h.endsWith('fr')) add('flex', `${parseFloat(node.h)} 1 0`), add('min-height', '0'); else { add('height', px(node.h)); if (box && parseInt(node.h) > 90) mob.push('height:auto'); if (parent === 'col') add('flex', 'none'); } }
    if (node.minH) add('min-height', px(node.minH)); if (node.ratio) add('aspect-ratio', node.ratio); if (node.r != null) add('border-radius', typeof node.r === 'number' ? `${node.r}px` : node.r);
    if (node.colSpan) { add('grid-column', `span ${node.colSpan}`); mob.push('grid-column:auto'); } if (node.rowSpan) { add('grid-row', `span ${node.rowSpan}`); mob.push('grid-row:auto'); }
    if (node.pos) { add('position', 'absolute'); if (t === 'input' && node.w == null) add('width', 'auto'); for (const [k, v] of Object.entries(node.pos)) add(k, px(v)); } else if (node.sticky) { add('position', 'sticky'); add('top', '0'); } else if ((node.kids || []).some(k => k.pos)) add('position', 'relative');
    if (box && node.pos && node.pos.left != null && node.pos.right != null && ['left', 'right'].some(k => /%/.test(node.pos[k]) && parseFloat(node.pos[k]) >= 25)) mob.push('left:40px;right:40px');
    if (node.mob === 'hide') mob.push('display:none');
    if (t === 'title') add('--size', px(node.size || 24)); if (t === 'dot') { add('width', px(node.size || 32)); add('height', px(node.size || 32)); } if (t === 'table') add('--row', px(node.size || 40));
    if (t === 'line' || t === 'bars' || t === 'donut' || t === 'map') if (node.h == null) add('height', '160px');
    const name = cls(node, css.join(';'), mob.join(';')); const tag = node.label && t !== 'btn' && t !== 'input' ? `<span class="tag">${esc(node.label)}</span>` : '';
    const lines = (k, d) => '<i></i>'.repeat(node.lines || d);
    let out;
    if (box) out = `${pad}<div class="${name}">\n${tag ? `${pad}  ${tag}\n` : ''}${(node.kids || []).map(k => walk(k, t, depth + 1, t === 'row' && node.mob !== 'keep')).join('')}${pad}</div>\n`;
    else if (t === 'img') out = `${pad}<div class="img ${name}">${tag}</div>\n`;
    else if (t === 'title' || t === 'text') out = `${pad}<div class="${t} ${name}">${lines(t, t === 'title' ? 1 : 3)}</div>\n`;
    else if (t === 'btn') out = `${pad}<button type="button" class="btn${node.solid ? ' solid' : ''} ${name}">${esc(node.label || '按鈕')}</button>\n`;
    else if (t === 'input') out = `${pad}<div class="input ${name}">${esc(node.label || '輸入框')}</div>\n`;
    else if (t === 'dot') out = `${pad}<div class="dot ${name}"></div>\n`;
    else if (t === 'rule') out = `${pad}<div class="rule ${name}"></div>\n`;
    else if (t === 'table') { const c = node.cols || 5; out = `${pad}<table class="table ${name}"><thead><tr>${'<th><i></i></th>'.repeat(c)}</tr></thead><tbody>${`<tr>${'<td><i></i></td>'.repeat(c)}</tr>`.repeat(node.rows || 5)}</tbody></table>\n`; }
    else { const G = { line: '<path d="M0 78 L16 60 L32 66 L48 38 L64 46 L80 20 L100 28"/><path d="M0 99 H100"/>', bars: [30,55,42,70,60,88,48].map((h, i) => `<path d="M${4+i*14} 99 V${99-h} H${13+i*14} V99"/>`).join('') + '<path d="M0 99 H100"/>', donut: '<circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="28"/><path d="M50 4 V22 M83 82 L70 70"/>', map: '<path d="M0 1 H100 V99 H0 Z M0 62 L38 48 L100 70 M30 0 L44 100 M72 0 L62 100"/><circle cx="52" cy="38" r="5"/>' };
      out = `${pad}<svg class="chart ${name}" viewBox="0 0 100 100" preserveAspectRatio="${t === 'donut' ? 'xMidYMid meet' : 'none'}" aria-hidden="true">${G[t]}</svg>\n`; }
    return out.repeat(node.x || 1);
  };
  const html = walk(layout.root, null, 0).trimEnd();
  let css = [...rules].map(([k, v]) => `.${k}{${v}}`).join('\n');
  if (mobile.size) css += `\n@media (max-width:760px){\n${[...mobile].map(([k, v]) => `  .${k}{${v}}`).join('\n')}\n}`;
  return { html, css, errors };
}
export const CATS = ['後台與儀表板','工具介面','品牌官網','產品與 SaaS','購物網站','訂位與預約','個人與作品集','部落格與媒體','課程與社群','登入與表單'];
if (import.meta.url === pathToFileURL(process.argv[1] || '/').href) {
  const L = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); let bad = 0; const ids = new Set();
  for (const l of L) { const e = render(l).errors; for (const k of ['id','name','en','cat','desc','use','ratio','root','refs']) if (!l[k]) e.push('缺 ' + k); if (!CATS.includes(l.cat)) e.push('cat 不在清單'); if (ids.has(l.id)) e.push('id 重複'); ids.add(l.id); if (e.length) { bad++; console.log(l.id, [...new Set(e)].slice(0, 8)); } }
  console.log(L.length, '個版型，有問題', bad);
}
