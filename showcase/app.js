(() => {
  const DATA = window.UISTANCE;
  const STORE_KEY = 'uistance-catalog-v1';

  const KINDS = {
    templates:  { label: '版型', items: DATA.templates },
    components: { label: '元件', items: DATA.components },
    fonts:      { label: '字型', items: DATA.fonts },
    pairings:   { label: '配對', items: DATA.pairings },
    motions:    { label: '動畫', items: DATA.motions },
  };
  const byId = new Map();
  for (const [kind, { items }] of Object.entries(KINDS)) for (const item of items) byId.set(item.id, { kind, item });
  const fontById = id => byId.get(id).item;
  const groupOf = x => x.group || x.category || '';
  const shortGroup = g => g.replace('儀表板・', '儀表板 · ');
  const SPEC_LABEL = { palette: '色彩', shape: '形狀', type: '字型', layout: '版面', motion: '動效', signature: '招牌元件', avoid: '避免' };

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

  const store = {
    read() { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; } },
    write(state) { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {} },
  };
  const saved = store.read();
  const selected = (saved.selected || []).filter(id => byId.has(id));
  let need = saved.need || '';
  let dockOpen = !!saved.dockOpen;
  const persist = () => store.write({ selected, need, dockOpen });

  for (const f of DATA.fonts) {
    document.head.append(el('link', { rel: 'stylesheet', href: f.url || `https://fonts.googleapis.com/css2?family=${f.spec}&display=swap` }));
  }
  document.head.append(el('style', { id: 'catalog-css' }, [...DATA.components, ...DATA.motions].map(x => x.css).join('\n')));

  const searchText = (...parts) => parts.filter(Boolean).join(' ').toLowerCase();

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

  const card = (item, kind, top, extra, info) => el('article', {
    class: 'card', 'data-id': item.id, 'data-group': groupOf(item), 'data-search': searchText(item.id, item.name, item.zh, item.desc, item.use, groupOf(item), item.source),
  }, top, extra, body(item.id, info));

  const codePanel = item => el('div', { class: 'code' },
    ['HTML', 'CSS'].map(label => {
      const text = item[label.toLowerCase()];
      return el('div', {},
        el('div', { class: 'code-head' }, label, el('button', { type: 'button', onclick: () => copyText(text, `已複製 ${label}`) }, '複製')),
        el('pre', {}, text));
    }));
  const codeTool = panel => el('button', {
    type: 'button', class: 'tool', 'aria-expanded': 'false',
    onclick: e => e.currentTarget.setAttribute('aria-expanded', String(panel.classList.toggle('is-open'))),
  }, icon('code'), '程式碼');

  const renderTemplate = t => card(t, 'templates',
    el('button', { type: 'button', class: 'thumb', 'aria-label': `放大 ${t.name}`, onclick: () => openDialog(t) },
      el('span', { class: 'ph' }, t.name),
      el('img', { src: t.image, alt: '', loading: 'lazy', onerror: e => e.target.remove() }),
      el('span', { class: 'tag' }, shortGroup(t.group)),
      el('span', { class: 'zoom' }, icon('open_in_full'))),
    null,
    { name: t.name, zh: t.zh, desc: t.desc });

  const renderComponent = c => {
    const panel = codePanel(c);
    return card(c, 'components',
      el('div', { class: `stage${c.stage ? ` stage--${c.stage}` : ''}` },
        el('div', { html: c.html, style: { display: 'contents' } }),
        el('div', { class: 'stage-tools' }, codeTool(panel))),
      panel,
      { name: c.name, zh: c.zh, desc: c.desc, spec: [c.group] });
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
    return card(f, 'fonts', spec, null,
      { name: f.name, zh: f.zh, desc: f.use, spec: [f.category, f.source, min === max ? `${min}` : `${min}–${max}`] });
  };

  const renderPairing = p => {
    const head = fontById(p.head), bodyFont = fontById(p.body);
    return card(p, 'pairings',
      el('div', { class: 'pair' },
        el('h3', { class: p.headUpper ? 'upper' : null, style: { fontFamily: `${head.family}, serif` } },
          p.headUpper ? 'Release notes · v2.4' : (p.cjk ? '把複雜的事，說得簡單' : 'Make the complex feel simple')),
        el('p', { style: { fontFamily: `${bodyFont.family}, sans-serif` } },
          p.cjk ? '好的字型配對讓標題有個性、內文讀起來不累。標題負責第一眼，內文負責讀完。'
                : 'A good pairing gives headlines character and keeps body text easy to read for the long haul.')),
      null,
      { name: p.name, desc: `${p.use}參考：${p.ref}`, spec: [head.name, bodyFont.name] });
  };

  const renderMotion = m => {
    const panel = codePanel(m);
    const play = el('div', { html: m.html, style: { display: 'contents' } });
    const tools = el('div', { class: 'stage-tools' });
    if (m.trigger === 'replay') tools.append(el('button', { type: 'button', class: 'tool', onclick: () => { play.innerHTML = m.html; } }, icon('replay'), '重播'));
    tools.append(codeTool(panel));
    return card(m, 'motions',
      el('div', { class: 'stage' },
        m.trigger === 'replay' ? null : el('span', { class: 'stage-note' }, icon(m.trigger === 'hover' ? 'touch_app' : 'all_inclusive'), m.trigger === 'hover' ? '滑過' : '循環'),
        play, tools),
      panel,
      { name: m.name, zh: m.zh, desc: m.use, spec: [m.duration, m.easing] });
  };

  const renderers = { templates: renderTemplate, components: renderComponent, fonts: renderFont, pairings: renderPairing, motions: renderMotion };
  for (const [kind, render] of Object.entries(renderers)) {
    $(`[data-list="${kind}"]`).append(...KINDS[kind].items.map(render), el('div', { class: 'empty', hidden: true }));
  }

  const renderSite = s => el('a', {
    class: 'card site-card', href: s.url, target: '_blank', rel: 'noopener noreferrer',
    'data-id': s.id, 'data-group': groupOf(s),
    'data-search': searchText(s.id, s.name, s.zh, s.desc, groupOf(s), (s.tags || []).join(' ')),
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
      el('span', { class: 'site-cta' }, '前往挑設計', icon('arrow_forward'))));
  const siteList = $('[data-list="sites"]');
  if (siteList) siteList.append(...(DATA.sites || []).map(renderSite), el('div', { class: 'empty', hidden: true }));

  for (const node of $$('[data-count]')) node.textContent = (KINDS[node.dataset.count]?.items || DATA[node.dataset.count] || []).length;

  const active = {};
  for (const box of $$('[data-chips]')) {
    const kind = box.dataset.chips;
    const counts = new Map();
    for (const it of KINDS[kind].items) counts.set(groupOf(it), (counts.get(groupOf(it)) || 0) + 1);
    active[kind] = '';
    for (const [g, n] of [['', KINDS[kind].items.length], ...counts]) {
      box.append(el('button', { type: 'button', class: 'chip', 'data-filter': `${kind}|${g}`, 'aria-pressed': String(g === '') },
        icon('check'), g ? shortGroup(g) : '全部', el('span', { class: 'n' }, n)));
    }
  }
  const query = $('#q');
  const applyFilters = () => {
    const q = query.value.trim().toLowerCase();
    for (const kind of Object.keys(renderers)) {
      const list = $(`[data-list="${kind}"]`);
      const g = active[kind] || '';
      let shown = 0;
      for (const c of list.querySelectorAll('.card')) {
        c.hidden = !((!g || c.dataset.group === g) && (!q || c.dataset.search.includes(q)));
        if (!c.hidden) shown++;
      }
      const empty = $('.empty', list);
      empty.hidden = shown > 0;
      empty.textContent = q ? `沒有符合「${query.value.trim()}」的${KINDS[kind].label}` : `沒有${KINDS[kind].label}`;
    }
    for (const b of $$('[data-filter]')) {
      const [kind, g] = b.dataset.filter.split('|');
      b.setAttribute('aria-pressed', String((active[kind] || '') === g));
    }
  };
  document.addEventListener('click', e => {
    const f = e.target.closest('[data-filter]');
    if (!f) return;
    const [kind, g] = f.dataset.filter.split('|');
    active[kind] = g;
    applyFilters();
  });
  query.addEventListener('input', applyFilters);
  $('#search-fab').addEventListener('click', () => { query.focus(); query.select(); });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); query.focus(); }
  });

  const io = new IntersectionObserver(entries => {
    for (const en of entries) if (en.isIntersecting) {
      for (const a of $$('.rail-item')) a.classList.toggle('is-current', a.dataset.sec === en.target.id);
    }
  }, { rootMargin: '-30% 0px -65% 0px' });
  ['templates', 'components', 'fonts', 'motions', 'sites'].forEach(id => io.observe(document.getElementById(id)));

  const themeBtn = $('#theme');
  const isDark = () => document.documentElement.dataset.theme
    ? document.documentElement.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  const syncThemeIcon = () => { $('.ms', themeBtn).textContent = isDark() ? 'light_mode' : 'dark_mode'; };
  themeBtn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('uistance-theme', next); } catch {}
    syncThemeIcon();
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

  const dlg = $('#lightbox');
  const openDialog = t => {
    $('img', dlg).src = t.image;
    $('img', dlg).alt = `${t.name} 參考圖`;
    $('.dlg-group', dlg).textContent = shortGroup(t.group);
    $('.dlg-title', dlg).textContent = t.name;
    $('.zh', dlg).textContent = t.zh;
    $('.desc', dlg).textContent = t.desc;
    $('.dlg-id', dlg).textContent = t.id;
    $('.dlg-spec', dlg).replaceChildren(...Object.entries(t.spec || {}).map(([k, v]) => el('div', {}, el('dt', {}, SPEC_LABEL[k] || k), el('dd', {}, v))));
    const links = $('.dlg-links', dlg);
    links.replaceChildren();
    if (t.kind === 'demo') links.append(el('a', { href: t.href, target: '_blank', rel: 'noopener' }, icon('open_in_new'), '開啟示範頁'));
    else if (t.href) links.append(el('a', { href: t.href, target: '_blank', rel: 'noopener' }, icon('open_in_new'), '原站'));
    for (const l of t.links || []) links.append(el('a', { href: l.url, target: '_blank', rel: 'noopener' }, l.label));
    $('.dlg-pick', dlg).dataset.pick = t.id;
    syncSelection(false);
    dlg.showModal();
  };
  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
  });

  const toggle = id => {
    const i = selected.indexOf(id);
    if (i === -1) selected.push(id); else selected.splice(i, 1);
    syncSelection();
  };
  const syncSelection = (save = true) => {
    for (const node of $$('[data-pick]')) {
      const id = node.dataset.pick;
      const n = selected.indexOf(id) + 1;
      node.setAttribute('aria-pressed', String(n > 0));
      if (node.classList.contains('card-body')) {
        node.closest('.card').classList.toggle('is-on', n > 0);
        $('.pick b', node).textContent = n || '';
        node.setAttribute('aria-label', `${n ? `移除第 ${n} 個` : '加入'} ${byId.get(id).item.name}`);
      } else {
        $('.ms', node).textContent = n ? 'check' : 'add';
        $('.lbl', node).textContent = n ? `已加入第 ${n} 個` : '加入';
      }
    }
    renderDock();
    if (save) persist();
  };
  document.addEventListener('click', e => {
    const node = e.target.closest('[data-pick]');
    if (node) toggle(node.dataset.pick);
  });
  document.addEventListener('keydown', e => {
    const node = e.target.closest?.('.card-body[data-pick]');
    if (node && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(node.dataset.pick); }
  });

  const repoPath = p => (p.startsWith('../') ? p.slice(3) : `showcase/${p}`);
  const PROMPT = [
    {
      kinds: ['templates'], title: '版型',
      note: '整體視覺方向照這些參考；第一個是主方向，其他只借局部特徵。規格是硬性要求，參考圖用來對照氣氛和密度。',
      line: t => {
        const out = [`- ${t.id}｜${t.name}（${t.zh}）`, `  說明：${t.desc}`, `  參考圖：${repoPath(t.image)}${t.kind === 'demo' ? `；完整頁面原始碼：${repoPath(t.href)}` : ''}`];
        for (const [k, v] of Object.entries(t.spec || {})) out.push(`  ${SPEC_LABEL[k]}：${v}`);
        return out.join('\n');
      },
    },
    {
      kinds: ['components'], title: '元件',
      note: '從 catalog.js 的 components 取 html + css，改寫成專案用的框架；結構、狀態和互動保留，顏色、圓角改用版型的規格。',
      line: c => `- ${c.id}｜${c.name}（${c.zh}）：${c.desc}${c.behavior ? ` 互動：${c.behavior}` : ''}`,
    },
    {
      kinds: ['fonts', 'pairings'], title: '字型',
      note: '照指定字型載入，不要換成系統字。',
      line: x => {
        if (x.head) return `- ${x.id}｜${x.name}：標題 ${fontById(x.head).name}、內文 ${fontById(x.body).name}`;
        return `- ${x.id}｜${x.name}${x.zh ? `（${x.zh}）` : ''}：${x.use}來源 ${x.url || `Google Fonts，css2 family=${x.spec}`}`;
      },
    },
    {
      kinds: ['motions'], title: '動畫',
      note: '從 catalog.js 的 motions 取 css，時長和曲線照建議值；全部加 prefers-reduced-motion: reduce 的降級。',
      line: m => `- ${m.id}｜${m.name}（${m.zh}）${m.duration}，${m.easing}。${m.use}`,
    },
  ];
  const buildPrompt = () => {
    const lines = [
      `我要做：${need.trim() || 'xx 管理系統的網頁，桌機、手機、平板都要'}`,
      '',
      `請用 UIStance 設計庫裡我挑好的項目來做。每個項目的完整資料（說明、設計規格、參考圖、HTML/CSS 程式碼）都在 UIStance 的 showcase/catalog.js，用下面的 id 查；做之前先打開參考圖看過。`,
    ];
    for (const sec of PROMPT) {
      const items = selected.map(id => byId.get(id)).filter(x => sec.kinds.includes(x.kind)).map(x => x.item);
      if (!items.length) continue;
      lines.push('', `【${sec.title}】${sec.note}`, ...items.map(sec.line));
    }
    lines.push('', '沒選到的部分（例如沒選元件或字型）依版型規格判斷，不要混用其他風格。');
    lines.push('做完用桌機 1440px、平板 820px、手機 390px 各看一次，對照參考圖檢查色彩、圓角、字級、間距是否符合規格。');
    return lines.join('\n');
  };

  const dock = $('#dock');
  const renderDock = () => {
    dock.classList.toggle('is-visible', selected.length > 0);
    dock.classList.toggle('is-open', dockOpen && selected.length > 0);
    $('#dock-more').setAttribute('aria-expanded', String(dockOpen));
    $('#dock-n').textContent = selected.length;
    $('#picked').replaceChildren(...selected.map((id, i) => el('button', {
      type: 'button', class: 'input-chip', 'aria-label': `移除 ${byId.get(id).item.name}`, onclick: () => toggle(id),
    }, el('i', {}, i + 1), byId.get(id).item.name, icon('close'))));
    $('#prompt').textContent = buildPrompt();
  };
  $('#dock-more').addEventListener('click', () => { dockOpen = !dockOpen; renderDock(); persist(); });
  const needInput = $('#need');
  needInput.value = need;
  needInput.addEventListener('input', () => { need = needInput.value; $('#prompt').textContent = buildPrompt(); persist(); });
  $('#copy').addEventListener('click', () => copyText(buildPrompt(), '提示詞已複製，貼給 AI 就可以'));
  $('#clear').addEventListener('click', () => { selected.splice(0); syncSelection(); });

  const snack = $('#snackbar');
  let snackTimer;
  const notify = msg => {
    snack.textContent = msg;
    snack.classList.add('is-on');
    clearTimeout(snackTimer);
    snackTimer = setTimeout(() => snack.classList.remove('is-on'), 2400);
  };
  async function copyText(text, msg) {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const ta = el('textarea', { style: { position: 'fixed', opacity: '0' } });
      ta.value = text;
      document.body.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    notify(msg);
  }

  const setSingle = (group, target, attr) => { for (const b of group) b.setAttribute(attr, String(b === target)); };
  document.addEventListener('click', e => {
    const t = e.target;
    const busy = t.closest('[data-ux="busy"]');
    if (busy && busy.getAttribute('aria-busy') !== 'true') {
      busy.setAttribute('aria-busy', 'true');
      busy.disabled = true;
      setTimeout(() => { busy.removeAttribute('aria-busy'); busy.disabled = false; }, 1500);
    }
    const checked = t.closest('[data-ux="toggle-checked"]');
    if (checked) checked.setAttribute('aria-checked', String(checked.getAttribute('aria-checked') !== 'true'));
    const pressed = t.closest('[data-ux="toggle-pressed"]');
    if (pressed) pressed.setAttribute('aria-pressed', String(pressed.getAttribute('aria-pressed') !== 'true'));
    const single = t.closest('[data-ux="single"] > button');
    if (single) setSingle(single.parentElement.children, single, 'aria-pressed');
    const tab = t.closest('[data-ux="tabs"] > [role="tab"]');
    if (tab) setSingle(tab.parentElement.children, tab, 'aria-selected');
    const cur = t.closest('[data-ux="current"] > a');
    if (cur) {
      for (const a of cur.parentElement.querySelectorAll('a')) a.removeAttribute('aria-current');
      cur.setAttribute('aria-current', 'page');
    }
    const th = t.closest('[data-ux="sort"] th');
    if (th) {
      const next = th.getAttribute('aria-sort') === 'descending' ? 'ascending' : 'descending';
      for (const h of th.parentElement.children) h.setAttribute('aria-sort', 'none');
      th.setAttribute('aria-sort', next);
      const idx = [...th.parentElement.children].indexOf(th);
      const tbody = th.closest('table').tBodies[0];
      const rows = [...tbody.rows].sort((a, b) => {
        const r = a.cells[idx].textContent.localeCompare(b.cells[idx].textContent, 'zh-Hant', { numeric: true });
        return next === 'ascending' ? r : -r;
      });
      tbody.append(...rows);
    }
    const toastBox = t.closest('[data-ux="toast"]');
    if (toastBox && t.closest('.x-toast-demo__btn')) {
      const stack = toastBox.querySelector('.x-toast-stack');
      const item = el('div', { class: 'x-toast' }, '已刪除 1 則提醒', el('button', { type: 'button' }, '復原'));
      stack.append(item);
      setTimeout(() => { item.classList.add('is-out'); setTimeout(() => item.remove(), 200); }, 3000);
    }
    const dlgWrap = t.closest('[data-ux="dialog"]');
    if (dlgWrap) {
      const d = dlgWrap.querySelector('dialog');
      if (t.closest('.x-dlg-open')) d.showModal();
      else if (t.closest('dialog button')) d.close();
    }
    const dd = t.closest('[data-ux="dropdown"]');
    for (const other of $$('[data-ux="dropdown"] .x-dd__trigger[aria-expanded="true"]')) {
      if (!dd || !dd.contains(other)) other.setAttribute('aria-expanded', 'false');
    }
    if (dd) {
      const trigger = dd.querySelector('.x-dd__trigger');
      const opt = t.closest('[role="option"]');
      if (t.closest('.x-dd__trigger')) {
        trigger.setAttribute('aria-expanded', String(trigger.getAttribute('aria-expanded') !== 'true'));
      } else if (opt && opt.getAttribute('aria-disabled') !== 'true') {
        setSingle(opt.parentElement.children, opt, 'aria-selected');
        trigger.querySelector('span').textContent = opt.textContent;
        trigger.setAttribute('aria-expanded', 'false');
        trigger.focus();
      }
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      for (const tr of $$('.x-dd__trigger[aria-expanded="true"]')) { tr.setAttribute('aria-expanded', 'false'); tr.focus(); }
    }
    const t = e.target;
    if (e.key === 'Backspace' && t.closest?.('[data-ux="otp"]') && !t.value && t.previousElementSibling) t.previousElementSibling.focus();
  });
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.matches('[data-ux="validate-email"]')) {
      t.setAttribute('aria-invalid', String(t.value.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t.value)));
    }
    if (t.closest('[data-ux="otp"]')) {
      t.value = t.value.replace(/\D/g, '').slice(-1);
      if (t.value && t.nextElementSibling) t.nextElementSibling.focus();
    }
  });

  applyFilters();
  syncSelection(false);
})();
