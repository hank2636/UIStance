(async () => {
  const DATA = window.UISTANCE;
  const BEHAVIORS = window.UISTANCE_BEHAVIORS;
  const STORE_KEY = 'uistance-catalog-v2';
  const PAGE = 24;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const SVGNS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, ...children) => {
    const node = ['svg', 'path', 'circle', 'g'].includes(tag) ? document.createElementNS(SVGNS, tag) : document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') node.setAttribute('class', v);
      else if (k === 'html') node.innerHTML = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? '' : v);
    }
    for (const c of children.flat()) if (c != null && c !== false) node.append(c);
    return node;
  };
  const icon = (name, fill) => el('span', { class: `ms${fill ? ' fill' : ''}`, 'aria-hidden': 'true' }, name);

  const SHAPES = {
    cookie:   { n: 9,  a: 0.075 },
    cookie12: { n: 12, a: 0.06 },
    clover:   { n: 4,  a: 0.16 },
    flower:   { n: 8,  a: 0.11 },
    burst:    { n: 12, a: 0.14, sharp: true },
  };
  const shapePath = name => {
    const { n, a, sharp } = SHAPES[name];
    const pts = [];
    const R = 50 / (1 + a);
    for (let i = 0; i < 240; i++) {
      const t = (i / 240) * Math.PI * 2;
      const w = sharp ? 1 - 2 * Math.abs(((n * t) / (2 * Math.PI)) % 1 - 0.5) * 2 : Math.cos(n * t);
      const r = R * (1 + a * w);
      pts.push(`${(50 + r * Math.cos(t - Math.PI / 2)).toFixed(2)},${(50 + r * Math.sin(t - Math.PI / 2)).toFixed(2)}`);
    }
    return `M${pts.join('L')}Z`;
  };
  for (const p of $$('[data-shape-path]')) p.setAttribute('d', shapePath(p.dataset.shapePath));
  const TONES = {
    primary: ['--primary-container', '--on-primary-container'],
    secondary: ['--secondary-container', '--on-secondary-container'],
    tertiary: ['--tertiary-container', '--on-tertiary-container'],
  };
  for (const box of $$('.sec-shape')) {
    const [bg, fg] = TONES[box.dataset.tone];
    box.prepend(el('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true' }, el('path', { d: shapePath(box.dataset.shape), style: { fill: `var(${bg})` } })));
    box.style.color = `var(${fg})`;
  }
  const COOKIE = shapePath('cookie');


  const getJSON = async url => {
    const res = await fetch(url, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`${url} ${res.status}`);
    return res.json();
  };
  const library = [];
  const SOURCES = { uistance: { name: 'UIStance' } };
  // private/ 只存在本機（作者沒有授權轉散布），別人 clone 下來沒有這個資料夾
  const loaded = await Promise.allSettled(['open', 'layouts', 'private'].map(async dir => ({ dir, ...(await getJSON(`library/${dir}/index.json`)) })));
  for (const r of loaded) {
    if (r.status !== 'fulfilled') continue;
    Object.assign(SOURCES, r.value.sources);
    for (const item of r.value.items) library.push({ ...item, dir: r.value.dir });
  }

  const GROUPS = { 輸入欄位: '輸入與搜尋', 選擇控制: '開關與選取', 導覽: '導覽與選單', 回饋: '通知與提示', 資料顯示: '圖表與數據', 進場: '微互動', 互動: '微互動', 數據: '微互動', 載入: '微互動' };
  const STAGES = { gradient: 'linear-gradient(135deg,#6750A4,#B5487A 55%,#F2A65A)', neu: '#E6E9EF', dark: '#1D1B20' };
  const ownItem = (x, kind) => {
    const names = [...new Set([...x.html.matchAll(/data-ux="([\w-]+)"/g)].map(m => m[1]))];
    return {
      id: x.id, n: x.zh, en: x.name, d: x.desc || x.use, s: 'uistance', t: 'HTML', kind, g: GROUPS[x.group] || x.group, replay: x.trigger === 'replay',
      data: { html: x.html, css: x.css, js: names.map(n => BEHAVIORS[n]).join('\n') || undefined, bg: STAGES[x.stage] || '#F7F2FA' },
    };
  };
  const own = [...DATA.components.map(c => ownItem(c, 'components')), ...DATA.motions.map(m => ownItem(m, 'motions'))];

  const inKind = kind => [...own, ...library].filter(x => x.kind === kind);
  const KINDS = {
    layouts:    { label: '版型', items: inKind('layouts') },
    templates:  { label: '風格', items: inKind('templates') },
    components: { label: '元件', items: inKind('components') },
    motions:    { label: '動畫', items: inKind('motions') },
    fonts:      { label: '字型', items: DATA.fonts },
    pairings:   { label: '配對', items: DATA.pairings },
  };
  const byId = new Map();
  for (const [kind, { items }] of Object.entries(KINDS)) for (const item of items) byId.set(item.id, { kind, item });
  const fontById = id => byId.get(id).item;
  const groupOf = x => x.g || x.group || x.category || '';
  const nameOf = x => x.n || x.name;

  const store = {
    read() { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; } },
    write(state) { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {} },
  };
  const saved = store.read();
  const selected = (saved.selected || []).filter(id => byId.has(id));
  let dockOpen = false;
  const persist = () => store.write({ selected });

  const isDark = () => document.documentElement.dataset.theme
    ? document.documentElement.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;

  const cache = new Map();
  const loadItem = item => {
    if (item.data) return Promise.resolve(item.data);
    if (!cache.has(item.id)) {
      const job = getJSON(`library/${item.dir}/items/${item.id}.json`);
      job.catch(() => cache.delete(item.id));
      cache.set(item.id, job);
    }
    return cache.get(item.id);
  };
  const texts = new Map();
  const loadText = url => {
    if (!texts.has(url)) texts.set(url, fetch(url, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(`${url} ${r.status}`); return r.text(); }));
    return texts.get(url);
  };

  const closeTag = s => s.replace(/<\/(script|style)/gi, '<\\/$1');
  const FIT = `(()=>{const box=document.getElementById('fit');const fit=()=>{if(innerWidth<=PAD||innerHeight<=PAD)return;box.style.zoom=1;let w=box.scrollWidth,h=box.scrollHeight;for(const c of box.children){const r=c.getBoundingClientRect();w=Math.max(w,r.width);h=Math.max(h,r.height)}const z=Math.min(1,(innerWidth-PAD)/w,(innerHeight-PAD)/h);if(z<1)box.style.zoom=Math.max(z,.3);else if(GROW)box.style.zoom=grow()};const clipped=e=>{for(let p=e.parentElement;p&&p!==box;p=p.parentElement)if(getComputedStyle(p).overflow!=='visible')return true};const grow=()=>{box.style.translate='';let l=1e9,t=1e9,R=0,B=0;for(const e of box.querySelectorAll('*')){const r=e.getBoundingClientRect();if(!r.width||!r.height||clipped(e))continue;l=Math.min(l,r.left);t=Math.min(t,r.top);R=Math.max(R,r.right);B=Math.max(B,r.bottom)}const z=Math.max(1,Math.min(2.4,innerWidth*.8/(R-l),innerHeight*.84/(B-t))),x=innerWidth/2-(l+R)/2,y=innerHeight/2-(t+B)/2;if(Math.abs(x)>4||Math.abs(y)>4)box.style.translate=x+'px '+y+'px';for(const d of box.querySelectorAll('dialog'))d.style.zoom=1/z;return z};addEventListener('resize',fit);addEventListener('load',()=>{fit();setTimeout(fit,400)})})();`;
  const GUARD = `addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a');if(a)e.preventDefault()});addEventListener('submit',e=>e.preventDefault());`;

  const PHOTO = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8d99a6"/><stop offset="1" stop-color="#4b5563"/></linearGradient></defs><path fill="url(#a)" d="M0 0h1200v800H0z"/><path fill="#fff" opacity=".12" d="M0 800 380 380l240 260 200-190 380 350z"/><circle cx="900" cy="220" r="70" fill="#fff" opacity=".18"/></svg>').replace(/'/g, '%27')}`;
  // StyleKit 的範例圖路徑只是示意，預覽時換成佔位圖；複製出去的程式碼保留原路徑
  const PHOTO_FILE = '\\/[\\w./-]+\\.(?:jpe?g|png|avif|webp|svg|mp4)';
  const withPhotos = html => html
    .replace(new RegExp(`\\b(src|srcset|poster)="${PHOTO_FILE}[^"]*"`, 'gi'), `$1="${PHOTO}"`)
    .replace(/style="[^"]*"/g, style => style.replace(new RegExp(`url\\((?:&#x27;|&quot;)?${PHOTO_FILE}(?:&#x27;|&quot;)?\\)`, 'g'), `url(&quot;${PHOTO}&quot;)`));
  const cssPhotos = css => css.replace(new RegExp(`url\\(["']?${PHOTO_FILE}["']?\\)`, 'g'), `url("${PHOTO}")`);

  const isDoc = data => /^\s*<!doctype/i.test(data.html || '');

  const previewDoc = async (item, data, { part } = {}) => {
    if (isDoc(data)) return data.html.replace(/<head[^>]*>/i, m => `${m}<script>${GUARD}<\/script>`);
    const dark = isDark();
    const css = [], tail = [];
    let markup = data.html || '<div id="root"></div>';
    let bg = data.bg || (dark ? '#141218' : '#F7F2FA');
    let pad = 24, full = item.w || /^404-/.test(item.id.slice(3)) || (item.g === '背景' && item.s !== 'uistance');
    if (item.s === 'stylekit') {
      const p = part && data.parts.find(x => x.k === part);
      css.push(cssPhotos(p ? `${data.css}\n${p.css}` : data.css), cssPhotos(data.global));
      markup = p ? p.html : data.parts.map(x => `<section class="sk-part sk-${x.k}">${x.html}</section>`).join('');
      bg = data.colors.secondary;
      full = !p || ['hero', 'nav', 'footer'].includes(p.k);
      css.push(`.sk-part{position:relative}.sk-card,.sk-button,.sk-input{padding:40px;display:grid;justify-items:center}.sk-card>*,.sk-input>*{width:min(100%,420px)}`);
    }
    if (item.s === 'stylekit') markup = withPhotos(markup);
    if (item.kind === 'layouts') { css.push(await loadText('library/layouts/wireframe.css')); bg = '#fff'; full = true; }
    if (item.s === 'lucian') { css.push(await loadText('library/open/lucian-tokens.css')); bg = 'var(--ux-page)'; }
    if (data.twcss) css.push(data.twcss);
    if (item.s === 'sunui') bg = 'var(--stage)';
    if (item.s === 'aimran') bg = dark ? '#1d1d1f' : '#f5f5f7';
    if (data.css && item.s !== 'stylekit') css.push(data.css);
    for (const src of data.scripts || []) tail.push(`<script src="${src}"><\/script>`);
    if (data.bundle) tail.push('<script src="library/vendor/react.js"><\/script>', `<script src="library/${item.dir}/${data.bundle}"><\/script>`);
    const body = data.js && item.s === 'lucian' ? `${markup}<script>${closeTag(data.js)}<\/script>` : markup;
    if (data.js && item.s !== 'lucian') tail.push(`<script>${closeTag(data.js)}<\/script>`);
    if (full) pad = 0;
    const scheme = dark ? 'dark' : 'light';
    const layout = full
      ? 'body{margin:0;min-height:100vh}#fit{min-height:100vh;display:grid;align-content:center}'
      : `body{margin:0;min-height:100vh;display:grid;place-items:center;overflow:hidden}#fit{display:grid;place-items:center;min-width:0;max-width:100vw${data.bundle ? ';width:calc(100vw - 32px)' : ''}}#root{width:100%}`;
    const fit = full ? '' : `<script>${FIT.replaceAll('PAD', pad).replace('GROW', String(item.s === 'uistance'))}<\/script>`;
    return `<!doctype html><html lang="zh-Hant" class="${scheme}" data-theme="${scheme}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>${closeTag(css.join('\n'))}</style><style>${layout}html,body{background:${bg};overflow-x:clip}body{font-family:system-ui,"Noto Sans TC",sans-serif}</style><script>${GUARD}<\/script></head><body><div id="fit">${body}</div>${tail.join('')}${fit}</body></html>`;
  };

  // scripts/library/check.py 用這幾個逐一檢查預覽和複製出去的程式碼
  DATA.previewDoc = async (id, opts) => { const { item } = byId.get(id); return previewDoc(item, await loadItem(item), opts); };
  DATA.previewIds = kind => KINDS[kind].items.map(x => x.id);

  // 第三方程式碼關在沒有同源權限的 iframe 裡，碰不到這一頁
  const frame = (item, w, h, opts) => {
    const box = el('div', { class: 'live', style: { aspectRatio: `${w} / ${h}` } });
    let current;
    const place = () => { if (current) current.style.transform = `scale(${box.clientWidth / w})`; };
    const observer = new ResizeObserver(place);
    observer.observe(box);
    box.mount = async data => {
      const node = el('iframe', { sandbox: 'allow-scripts', title: `${nameOf(item)} 預覽`, style: { width: `${w}px`, height: `${h}px` } });
      try {
        node.srcdoc = await previewDoc(item, data || await loadItem(item), opts);
      } catch {
        box.replaceChildren(el('p', { class: 'live-err' }, '預覽載入失敗，重新整理再試'));
        return;
      }
      if (box.gone) return;
      box.replaceChildren(node);
      current = node;
      place();
    };
    box.unmount = () => { box.gone = true; current = null; box.replaceChildren(); };
    return box;
  };
  const live = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) { target.gone = false; if (!target.firstChild) target.mount(); }
      else target.unmount();
    }
  }, { rootMargin: '200px 0px' });
  const remountAll = () => {
    for (const box of $$('.live')) if (box.firstChild) box.mount(box.data);
  };

  const styleTag = css => `<style>\n${css.trim()}\n</style>`;
  const scriptTag = js => `<script>\n${js.trim()}\n<\/script>`;
  const stylekitVars = data => `:root {\n${Object.entries(data.colors).map(([k, v]) => `  --${k}: ${v};`).join('\n')}\n}`;

  // 回傳 [{ name, text, main, shared }]；main 是「複製」按鈕預設複製的那份
  const filesOf = async (item, data, part) => {
    const credit = data.credit ? `<!-- ${data.credit} -->\n` : '';
    if (item.s === 'stylekit') {
      const base = await loadText('library/open/tailwind-base.css');
      const p = data.parts.find(x => x.k === part);
      const html = p ? p.html : data.parts.map(x => x.html).join('\n\n');
      const css = p ? `${base}\n${p.css}` : data.css;
      return [
        { name: '單檔', main: true, text: `${credit}${styleTag(css)}\n${html}` },
        { name: 'HTML', text: html },
        { name: 'CSS', text: css },
        { name: 'React', text: p ? p.react : data.parts.map(x => `// ${x.label}\n${x.react}`).join('\n\n') },
        { name: '色票', text: stylekitVars(data) },
        ...(data.global ? [{ name: '風格 CSS', text: data.global }] : []),
      ];
    }
    if (data.files) {
      return [
        ...data.files.map((f, i) => ({ name: f.f, main: i === 0, text: i ? f.t : `// ${data.credit}\n${f.t}` })),
        ...(data.demo ? [{ name: '用法', text: data.demo }] : []),
        { name: 'utils.ts', shared: 'utils', text: `import { clsx, type ClassValue } from "clsx";\nimport { twMerge } from "tailwind-merge";\n\nexport function cn(...inputs: ClassValue[]) {\n  return twMerge(clsx(inputs));\n}` },
        { name: '主題 CSS', shared: 'sunui-theme', text: await loadText('library/open/sunui-theme.css') },
        ...(data.twcss ? [{ name: '編譯後 CSS', text: data.twcss }] : []),
        { name: '安裝', text: data.deps },
      ];
    }
    if (!data.html) return [
      { name: 'React', main: true, text: `// ${data.credit}\n${data.react}` },
      ...(data.twcss ? [{ name: '編譯後 CSS', text: data.twcss }] : []),
      { name: '安裝', text: data.deps },
    ];
    const tokens = data.tokens ? await loadText(`library/${item.dir}/${data.tokens}`) : '';
    const libs = (data.scripts || []).map(s => `<script src="${s}"><\/script>`).join('\n');
    const single = isDoc(data) ? data.html : [tokens && styleTag(tokens), styleTag(data.css), data.html, libs, data.js && scriptTag(data.js)].filter(Boolean).join('\n');
    return [
      { name: '單檔', main: true, text: isDoc(data) ? single.replace(/<!doctype html>/i, m => `${m}\n${credit.trim()}`) : credit + single, tokens: tokens && styleTag(tokens) },
      ...(isDoc(data) ? [] : [{ name: 'HTML', text: data.html }]),
      { name: 'CSS', text: data.css },
      ...(data.js ? [{ name: 'JS', text: data.js }] : []),
      ...(libs ? [{ name: '外部套件', text: libs }] : []),
      ...(data.react ? [{ name: 'React', text: data.react }] : []),
      ...(tokens ? [{ name: item.kind === 'layouts' ? '線框 CSS' : '共用變數', text: tokens }] : []),
    ];
  };

  const fontHref = f => f.url || `https://fonts.googleapis.com/css2?family=${f.spec}&display=swap`;
  const fontCSS = f => `@import url("${fontHref(f)}");\n\n:root {\n  --font-${f.id.split('.')[1]}: ${f.family}, ${f.category === '襯線' ? 'serif' : f.category === '等寬' ? 'monospace' : 'sans-serif'};\n}\n\nbody {\n  font-family: var(--font-${f.id.split('.')[1]});\n}`;
  const pairCSS = p => {
    const head = fontById(p.head), text = fontById(p.body);
    return `@import url("${fontHref(head)}");\n@import url("${fontHref(text)}");\n\nh1, h2, h3 {\n  font-family: ${head.family}, serif;${p.headUpper ? '\n  text-transform: uppercase;\n  letter-spacing: .14em;' : ''}\n}\n\nbody {\n  font-family: ${text.family}, sans-serif;\n}`;
  };
  const edits = new Map();
  const mainCode = async id => {
    const { kind, item } = byId.get(id);
    if (kind === 'fonts') return { text: fontCSS(item) };
    if (kind === 'pairings') return { text: pairCSS(item) };
    const files = await filesOf(item, edits.get(id) || await loadItem(item));
    const main = files.find(f => f.main);
    return { text: main.text, tokens: main.tokens, shared: files.filter(f => f.shared) };
  };
  DATA.codeOf = async id => (await mainCode(id)).text;
  const mergedCode = async ids => {
    const out = [], seen = new Set();
    const hasHtml = ids.some(id => { const { item } = byId.get(id); return item.kind && item.t !== 'React'; });
    for (const id of ids) {
      const { kind, item } = byId.get(id);
      const code = await mainCode(id);
      const css = kind === 'fonts' || kind === 'pairings';
      const tsx = item.t === 'React';
      let text = code.text;
      if (code.tokens) { if (seen.has('tokens')) text = text.replace(`${code.tokens}\n`, ''); seen.add('tokens'); }
      if (css && hasHtml) text = styleTag(text);
      out.push(tsx || (css && !hasHtml) ? `/* ===== ${nameOf(item)} ===== */\n${text}` : `<!-- ===== ${nameOf(item)} ===== -->\n${text}`);
      for (const f of code.shared || []) if (!seen.has(f.shared)) { seen.add(f.shared); out.push(`/* ===== ${f.name} ===== */\n${f.text}`); }
    }
    return out.join('\n\n\n');
  };

  for (const f of DATA.fonts) document.head.append(el('link', { rel: 'stylesheet', href: fontHref(f) }));

  const body = (id, { name, zh, desc, spec = [] }) => el('div', {
    class: 'card-body sl', role: 'button', tabindex: '0', 'data-pick': id, 'aria-pressed': 'false', 'aria-label': `加入 ${name}`,
  },
    el('h3', { class: 'card-name' }, name, zh ? el('small', {}, zh) : null),
    el('div', { class: 'pick', 'aria-hidden': 'true' },
      el('svg', { viewBox: '0 0 44 44' },
        el('circle', { class: 'ring', cx: '22', cy: '22', r: '19' }),
        el('g', { transform: 'scale(.44)' }, el('path', { class: 'cookie', d: COOKIE }))),
      icon('add'), el('b')),
    desc ? el('p', { class: 'card-desc' }, desc) : null,
    spec.length ? el('div', { class: 'card-spec' }, spec.map(s => el('span', {}, s))) : null);

  const copyItem = async id => {
    try { await copyText(async () => (await mainCode(id)).text, `已複製「${nameOf(byId.get(id).item)}」的程式碼`); }
    catch { notify('程式碼載入失敗，再按一次'); }
  };
  const tools = (item, more = []) => el('div', { class: 'stage-tools' }, more,
    el('button', { type: 'button', class: 'tool', onclick: () => copyItem(item.id) }, icon('content_copy'), '複製'),
    item.kind ? el('button', { type: 'button', class: 'tool', onclick: () => openDialog(item) }, icon('code'), '程式碼') : null);
  const card = (item, top, info) => el('article', { class: 'card', 'data-id': item.id }, el('div', { class: 'card-top' }, top, item.kind ? null : tools(item)), body(item.id, info));

  const renderTemplate = t => el('article', { class: 'card', 'data-id': t.id },
    el('div', { class: 'card-top' },
      el('button', { type: 'button', class: 'thumb', 'aria-label': `看 ${t.n} 的預覽和程式碼`, onclick: () => openDialog(t) },
        el('span', { class: 'ph' }, t.n),
        el('img', { src: `library/open/thumbs/${t.id}.webp`, alt: '', loading: 'lazy', onerror: e => e.target.remove() }))),
    el('div', { class: 'card-tools' }, tools(t)),
    body(t.id, { name: t.n, zh: t.en, desc: t.d, spec: [t.g, ...(t.lay ? ['版面'] : [])] }));

  const renderLayout = t => el('article', { class: 'card', 'data-id': t.id },
    el('div', { class: 'card-top' },
      el('button', { type: 'button', class: 'thumb thumb--layout', 'aria-label': `看 ${t.n} 的完整格局和程式碼`, onclick: () => openDialog(t) },
        el('span', { class: 'ph' }, t.n),
        el('img', { src: `library/layouts/thumbs/${t.id}.webp`, alt: '', loading: 'lazy', onerror: e => e.target.remove() }))),
    el('div', { class: 'card-tools' }, tools(t)),
    body(t.id, { name: t.n, spec: [t.g] }));

  const renderLive = c => {
    const box = c.w ? frame(c, 480, 270) : frame(c, 440, 300);
    live.observe(box);
    const replay = c.replay ? el('button', { type: 'button', class: 'tool', onclick: () => box.mount() }, icon('replay'), '重播') : null;
    return el('article', { class: 'card', 'data-id': c.id },
      el('div', { class: 'card-top' }, box),
      el('div', { class: 'card-tools' }, tools(c, replay)),
      body(c.id, { name: c.n, zh: c.en, desc: c.d, spec: [SOURCES[c.s].name, c.t === 'HTML' ? 'HTML + CSS' : c.t] }));
  };

  const SAMPLE = { latin: 'Typography sets the tone 0123456789', cjk: '字體決定第一印象，排版決定讀不讀得下去' };
  let typeText = '';
  const sampleFor = cjk => typeText || (cjk ? SAMPLE.cjk : SAMPLE.latin);
  const renderFont = f => {
    const [min, max] = f.range;
    const initial = Math.min(Math.max(400, min), max);
    const out = el('output', {}, String(initial));
    const spec = el('div', { class: 'specimen', style: { fontFamily: `${f.family}, sans-serif`, fontWeight: initial } },
      el('span', { class: 'glyph' }, f.cjk ? '永 Aa' : 'Aa Rg'),
      el('span', { class: 'line', 'data-cjk': f.cjk ? '1' : null }, sampleFor(f.cjk)),
      min === max
        ? el('div', { class: 'weight' }, `字重固定 ${min}`)
        : el('label', { class: 'weight' }, 'wght',
            el('input', { type: 'range', min, max, step: f.step || 1, value: initial, 'aria-label': `${f.name} 字重`,
              oninput: e => { spec.style.fontWeight = e.target.value; out.value = e.target.value; } }),
            out));
    return card(f, spec,
      { name: f.name, zh: f.zh, desc: f.use, spec: [f.category, f.source, min === max ? `${min}` : `${min}–${max}`] });
  };

  const renderPairing = p => {
    const head = fontById(p.head), bodyFont = fontById(p.body);
    return card(p,
      el('div', { class: 'pair' },
        el('h3', { class: p.headUpper ? 'upper' : null, style: { fontFamily: `${head.family}, serif` } },
          p.headUpper ? 'Release notes · v2.4' : (p.cjk ? '把複雜的事，說得簡單' : 'Make the complex feel simple')),
        el('p', { style: { fontFamily: `${bodyFont.family}, sans-serif` } },
          p.cjk ? '好的字型配對讓標題有個性、內文讀起來不累。標題負責第一眼，內文負責讀完。'
                : 'A good pairing gives headlines character and keeps body text easy to read for the long haul.')),
      { name: p.name, desc: `${p.use}參考：${p.ref}`, spec: [head.name, bodyFont.name] });
  };


  const renderSite = s => el('a', {
    class: 'card site-card', href: s.url, target: '_blank', rel: 'noopener noreferrer',
    'data-id': s.id,
  },
    el('div', { class: 'site-top' },
      el('span', { class: 'site-logo' }, s.name[0]),
      el('span', { class: 'tag' }, s.group),
      el('span', { class: 'site-go' }, icon('open_in_new'))),
    el('div', { class: 'site-body' },
      el('h3', { class: 'card-name' }, s.name, s.zh ? el('small', {}, s.zh) : null),
      el('p', { class: 'site-desc' }, s.desc),
      s.best ? el('p', { class: 'site-best' }, icon('ads_click'), el('span', {}, s.best)) : null,
      (s.tags && s.tags.length) ? el('div', { class: 'card-spec' }, s.tags.map(t => el('span', {}, t))) : null,
      s.note ? el('p', { class: 'site-note' }, icon('info'), el('span', {}, s.note)) : null,
      el('span', { class: 'site-cta' }, '前往網站', icon('arrow_forward'))));

  $('[data-list="sites"]').append(...DATA.sites.map(renderSite), el('div', { class: 'empty', hidden: true }));

  for (const node of $$('[data-count]')) node.textContent = (KINDS[node.dataset.count]?.items || DATA[node.dataset.count]).length.toLocaleString();

  const renderers = { layouts: renderLayout, templates: renderTemplate, components: renderLive, motions: renderLive, fonts: renderFont, pairings: renderPairing };
  const active = Object.fromEntries(Object.keys(renderers).map(k => [k, { group: '', source: '', limit: PAGE }]));
  const haystack = new Map();
  for (const { item } of byId.values()) {
    haystack.set(item.id, [item.id, item.n, item.en, item.d, item.k, item.name, item.zh, item.use, groupOf(item), SOURCES[item.s]?.name, item.source, item.t, item.use, item.ratio].filter(Boolean).join(' ').toLowerCase());
  }
  const query = $('#q');
  const matches = (kind, skip) => {
    const { group, source } = active[kind];
    const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return KINDS[kind].items.filter(x => (skip === 'group' || !group || groupOf(x) === group)
      && (skip === 'source' || !source || x.s === source)
      && words.every(w => haystack.get(x.id).includes(w)));
  };
  const chipRow = (kind, field, valueOf, labelOf) => {
    const counts = new Map();
    for (const x of KINDS[kind].items) counts.set(valueOf(x), 0);
    const pool = matches(kind, field);
    for (const x of pool) counts.set(valueOf(x), counts.get(valueOf(x)) + 1);
    return [['', pool.length], ...counts].map(([value, n]) => el('button', {
      type: 'button', class: 'chip', 'aria-pressed': String(active[kind][field] === value), disabled: !n && active[kind][field] !== value,
      onclick: () => { Object.assign(active[kind], { [field]: value, limit: PAGE }); render(kind); },
    }, icon('check'), value ? labelOf(value) : (field === 'source' ? '全部來源' : '全部'), el('span', { class: 'n' }, n)));
  };
  const tails = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) if (isIntersecting && target.isConnected) {
      active[target.dataset.kind].limit += PAGE;
      render(target.dataset.kind);
    }
  }, { rootMargin: '0px 0px 900px 0px' });
  const render = kind => {
    const list = $(`[data-list="${kind}"]`);
    const items = matches(kind);
    const shown = items.slice(0, active[kind].limit);
    const have = new Map($$('.card', list).map(c => [c.dataset.id, c]));
    const next = shown.map(x => have.get(x.id) || renderers[kind](x));
    for (const [id, node] of have) if (!shown.some(x => x.id === id)) for (const b of $$('.live', node)) { live.unobserve(b); b.unmount(); }
    const tail = $('.tail', list);
    const kept = $$('.card', list);
    // 往下載入時只補新卡片；重插舊卡片會讓裡面的 iframe 重新載入
    if (tail && kept.length && kept.every((c, i) => c === next[i])) tail.before(...next.slice(kept.length));
    else list.replaceChildren(...next);
    if (tail) { tails.unobserve(tail); tail.remove(); }
    if (!items.length) list.append(el('div', { class: 'empty' }, query.value.trim() ? `沒有符合「${query.value.trim()}」的${KINDS[kind].label}` : `沒有${KINDS[kind].label}`));
    if (items.length > shown.length) {
      const end = el('div', { class: 'tail', 'data-kind': kind });
      list.append(end);
      tails.observe(end);
    }
    const chips = $(`[data-chips="${kind}"]`);
    if (chips) chips.replaceChildren(...chipRow(kind, 'group', groupOf, g => g));
    const sources = $(`[data-sources="${kind}"]`);
    if (sources) sources.replaceChildren(...chipRow(kind, 'source', x => x.s, s => SOURCES[s].name));
    markPicked();
  };
  const VIEWS = { layouts: ['layouts'], templates: ['templates'], components: ['components'], fonts: ['fonts', 'pairings'], motions: ['motions'], sites: [] };
  let view = 'layouts';
  const renderElsewhere = () => {
    const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const found = kind => KINDS[kind].items.filter(x => words.every(w => haystack.get(x.id).includes(w))).length;
    const hits = !words.length ? [] : Object.entries(VIEWS)
      .filter(([id]) => id !== view)
      .map(([id, kinds]) => [id, kinds.reduce((n, k) => n + found(k), 0)])
      .filter(([, n]) => n);
    const row = $('#elsewhere');
    row.hidden = !hits.length;
    row.replaceChildren(el('span', {}, '其他分類也有'), ...hits.map(([id, n]) => el('a', { class: 'chip', href: `#${id}` }, KINDS[id].label, el('span', { class: 'n' }, n))));
  };
  const renderView = () => {
    for (const kind of VIEWS[view]) { active[kind].limit = PAGE; render(kind); }
    renderElsewhere();
  };
  const openView = () => {
    const id = location.hash.slice(1);
    view = VIEWS[id] ? id : 'layouts';
    for (const [key, kinds] of Object.entries(VIEWS)) {
      document.getElementById(key).hidden = key !== view;
      if (key === view) continue;
      for (const kind of kinds) {
        const list = $(`[data-list="${kind}"]`);
        for (const b of $$('.live', list)) { live.unobserve(b); b.unmount(); }
        list.replaceChildren();
      }
    }
    for (const a of $$('.rail-item')) {
      const on = a.dataset.sec === view;
      a.classList.toggle('is-current', on);
      a.setAttribute('aria-current', on ? 'page' : 'false');
    }
    renderView();
    scrollTo({ top: 0, behavior: 'instant' });
  };
  history.scrollRestoration = 'manual';
  addEventListener('hashchange', openView);
  $('.rail-nav').addEventListener('click', e => {
    if (e.target.closest('.rail-item.is-current')) { e.preventDefault(); scrollTo({ top: 0 }); }
  });
  let typing;
  query.addEventListener('input', () => { clearTimeout(typing); typing = setTimeout(renderView, 180); });
  $('#search-fab').addEventListener('click', () => { query.focus(); query.select(); });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); query.focus(); }
  });

  const themeBtn = $('#theme');
  const syncThemeIcon = () => { $('.ms', themeBtn).textContent = isDark() ? 'light_mode' : 'dark_mode'; };
  themeBtn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('uistance-theme', next); } catch {}
    syncThemeIcon();
    remountAll();
  });
  syncThemeIcon();

  $('#font-text').addEventListener('input', e => {
    typeText = e.target.value.trim() ? e.target.value : '';
    for (const n of $$('.specimen .line')) n.textContent = sampleFor(!!n.dataset.cjk);
  });
  const sizeIn = $('#font-size');
  const applySize = () => {
    $('[data-list="fonts"]').style.setProperty('--fs', `${sizeIn.value}px`);
    $('#font-size-out').value = `${sizeIn.value}px`;
  };
  sizeIn.addEventListener('input', applySize);
  applySize();

  const dlg = $('#detail');
  let open;
  const VAR_LABEL = { '--s': '大小', '--k': '速度', '--fg': '文字', '--bg': '背景' };
  const adjustable = css => {
    const found = [];
    for (const m of css.matchAll(/(--[\w-]+):\s*(#[0-9a-f]{3,8}|-?[\d.]+(?:px)?);(?:\s*\/\*\s*([^*]+?)\s*\*\/)?/gi)) {
      if (found.some(v => v.name === m[1])) continue;
      found.push({ name: m[1], value: m[2], label: m[3] || VAR_LABEL[m[1]] || (/^--c\d$/.test(m[1]) ? `顏色 ${m[1].slice(3)}` : m[1].slice(2)) });
    }
    return found.slice(0, 8);
  };
  const toHex6 = v => (v.length === 4 ? `#${[...v.slice(1)].map(c => c + c).join('')}` : v.slice(0, 7));
  const withVars = (data, vars) => {
    const next = { ...data };
    for (const [name, value] of Object.entries(vars)) {
      next.css = next.css.replace(new RegExp(`(${name}:\\s*)[^;]+;`), `$1${value};`);
      if (isDoc(next)) next.html = next.html.replace(new RegExp(`(${name}:\\s*)[^;]+;`), `$1${value};`);
      if (next.react) next.react = next.react.replace(new RegExp(`("${name}":\\s*")[^"]*"`), `$1${value}"`);
    }
    return next;
  };

  const showCode = async () => {
    const files = await filesOf(open.item, open.data, open.part);
    if (!files.some(f => f.name === open.tab)) open.tab = files.find(f => f.main).name;
    $('.dlg-tabs', dlg).replaceChildren(...files.map(f => el('button', {
      type: 'button', class: 'dlg-tab', role: 'tab', 'aria-selected': String(f.name === open.tab), onclick: () => { open.tab = f.name; showCode(); },
    }, f.name)));
    open.file = files.find(f => f.name === open.tab);
    $('.dlg-code', dlg).textContent = open.file.text;
    $('.dlg-code', dlg).scrollTop = 0;
  };
  const showPreview = () => {
    const { item, part } = open;
    const box = item.kind === 'layouts' ? frame(item, open.phone ? 390 : 1440, open.phone ? 700 : 960) : item.s === 'stylekit' ? frame(item, 1280, 860, { part }) : item.w ? frame(item, 720, 405) : frame(item, 760, 520);
    box.data = open.data;
    box.classList.toggle('live--phone', !!open.phone);
    $('.dlg-live', dlg).replaceChildren(box);
    box.mount(open.data);
  };
  const showParts = () => {
    if (open.item.kind === 'layouts') {
      $('.dlg-parts', dlg).replaceChildren(...[['桌機 1440', false], ['手機 390', true]].map(([label, phone]) => el('button', {
        type: 'button', class: 'chip', 'aria-pressed': String(!!open.phone === phone), onclick: () => { open.phone = phone; showParts(); showPreview(); },
      }, icon('check'), label)));
      return;
    }
    const parts = open.item.s === 'stylekit' ? [{ k: '', label: '整頁' }, ...open.data.parts] : [];
    $('.dlg-parts', dlg).replaceChildren(...parts.map(p => el('button', {
      type: 'button', class: 'chip', 'aria-pressed': String(open.part === p.k), onclick: () => { open.part = p.k; showParts(); showPreview(); showCode(); },
    }, icon('check'), p.label)));
  };
  const showAdjust = original => {
    const box = $('.dlg-adjust', dlg);
    const vars = open.item.s === 'aimran' && original.css ? adjustable(original.css) : [];
    box.hidden = !vars.length;
    const values = {};
    let timer;
    const update = (name, value) => {
      values[name] = value;
      open.data = withVars(original, values);
      edits.set(open.item.id, open.data);
      clearTimeout(timer);
      timer = setTimeout(() => { showCode(); showPreview(); renderDock(); }, 160);
    };
    const now = (edits.get(open.item.id) || original).css;
    box.replaceChildren(...vars.map(v => {
      const current = now?.match(new RegExp(`${v.name}:\\s*([^;]+);`))?.[1] || v.value;
      values[v.name] = current;
      if (v.value[0] === '#') return el('label', { class: 'adj' }, el('span', {}, v.label), el('input', { type: 'color', value: toHex6(current), oninput: e => update(v.name, e.target.value) }));
      const unit = v.value.endsWith('px') ? 'px' : '';
      const base = Math.abs(parseFloat(v.value)) || 1;
      const max = !unit && base <= 1 && v.name !== '--k' ? 1 : base * 3;
      const out = el('output', {}, current);
      return el('label', { class: 'adj' }, el('span', {}, v.label),
        el('input', { type: 'range', min: base * .25, max, step: unit && base >= 8 ? 1 : base / 20, value: parseFloat(current),
          oninput: e => { const value = `${+(+e.target.value).toFixed(3)}${unit}`; out.value = value; update(v.name, value); } }), out);
    }));
  };
  const openDialog = async item => {
    let original;
    try { original = await loadItem(item); } catch { notify('程式碼載入失敗，重新整理再試'); return; }
    open = { item, data: edits.get(item.id) || original, part: '', tab: '' };
    $('.dlg-title', dlg).textContent = item.n;
    $('.zh', dlg).textContent = item.en;
    $('.desc', dlg).textContent = [item.d, item.ratio && `比例：${item.ratio}`].filter(Boolean).join('\n');
    $('.desc', dlg).hidden = !item.d;
    $('.dlg-group', dlg).textContent = item.g;
    const src = SOURCES[item.s];
    $('.dlg-links', dlg).replaceChildren(...(original.refs?.length ? [el('span', {}, '線框是參考這些網站重新整理的，不是照搬：'), ...original.refs.map(r => el('a', { href: r.url, target: '_blank', rel: 'noopener noreferrer' }, icon('open_in_new'), r.name))] : []), ...(original.url ? [
      el('a', { href: original.url, target: '_blank', rel: 'noopener noreferrer' }, icon('open_in_new'), `${src.name} 原頁`),
      el('span', {}, `授權：${src.license}`)] : []));
    $('.dlg-pick', dlg).dataset.pick = item.id;
    showParts();
    showAdjust(original);
    showPreview();
    await showCode();
    markPicked();
    dlg.showModal();
  };
  $('.dlg-copy', dlg).addEventListener('click', () => copyText(open.file.text, `已複製 ${open.file.name}`));
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
  dlg.addEventListener('close', () => $('.dlg-live', dlg).replaceChildren());

  const toggle = id => {
    const i = selected.indexOf(id);
    if (i === -1) selected.push(id); else selected.splice(i, 1);
    markPicked();
    renderDock();
    persist();
  };
  const markPicked = () => {
    for (const node of $$('[data-pick]')) {
      const id = node.dataset.pick;
      if (!id) continue;
      const n = selected.indexOf(id) + 1;
      node.setAttribute('aria-pressed', String(n > 0));
      if (node.classList.contains('card-body')) {
        node.closest('.card').classList.toggle('is-on', n > 0);
        $('.pick b', node).textContent = n || '';
        node.setAttribute('aria-label', `${n ? `移除第 ${n} 個` : '加入'} ${nameOf(byId.get(id).item)}`);
      } else {
        $('.ms', node).textContent = n ? 'check' : 'add';
        $('.lbl', node).textContent = n ? '已加入' : '加入已選';
      }
    }
  };
  document.addEventListener('click', e => {
    const node = e.target.closest('[data-pick]');
    if (node) toggle(node.dataset.pick);
  });
  document.addEventListener('keydown', e => {
    const node = e.target.closest?.('.card-body[data-pick]');
    if (node && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(node.dataset.pick); }
  });

  const dock = $('#dock');
  let dockJob = 0;
  const renderDock = async () => {
    const isOpen = dockOpen && selected.length > 0;
    dock.classList.toggle('is-visible', selected.length > 0);
    dock.classList.toggle('is-open', isOpen);
    $('#dock-more').setAttribute('aria-expanded', String(isOpen));
    $('#dock-n').textContent = selected.length;
    $('#picked').replaceChildren(...selected.map((id, i) => el('button', {
      type: 'button', class: 'input-chip', 'aria-label': `移除 ${nameOf(byId.get(id).item)}`, onclick: () => toggle(id),
    }, el('i', {}, i + 1), nameOf(byId.get(id).item), icon('close'))));
    if (!isOpen) return;
    const job = ++dockJob;
    const text = await mergedCode(selected).catch(() => '程式碼載入失敗，重新整理再試');
    if (job === dockJob) $('#code').textContent = text;
  };
  $('#dock-more').addEventListener('click', () => { dockOpen = !dockOpen; renderDock(); });
  $('#copy').addEventListener('click', () => copyText(() => mergedCode(selected), `已複製 ${selected.length} 個項目的程式碼`).catch(() => notify('程式碼載入失敗，再按一次')));
  $('#clear').addEventListener('click', () => { selected.splice(0); markPicked(); renderDock(); persist(); });

  const snack = $('#snackbar');
  let snackTimer;
  const notify = msg => {
    (dlg.open ? dlg : document.body).append(snack);
    snack.textContent = msg;
    snack.classList.add('is-on');
    clearTimeout(snackTimer);
    snackTimer = setTimeout(() => snack.classList.remove('is-on'), 2400);
  };
  async function copyText(source, msg) {
    const text = typeof source === 'function' ? await source() : source;
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; }
    catch {
      const ta = el('textarea', { style: { position: 'fixed', opacity: '0' } });
      ta.value = text;
      (dlg.open ? dlg : document.body).append(ta);
      ta.select();
      ok = document.execCommand('copy');
      ta.remove();
    }
    notify(ok ? msg : '瀏覽器擋住複製，打開程式碼手動選取');
  }

  openView();
  renderDock();
})();
