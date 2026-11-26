(() => {
  const DATA = window.UIMAX;
  const REPO = '/home/hank/UI-Max';
  const STORE_KEY = 'uimax-catalog-v1';

  const KINDS = {
    templates:  { label: '版型', code: 'T', items: DATA.templates },
    components: { label: '元件', code: 'C', items: DATA.components },
    fonts:      { label: '字型', code: 'F', items: DATA.fonts },
    pairings:   { label: '配對', code: 'P', items: DATA.pairings },
    motions:    { label: '動畫', code: 'M', items: DATA.motions },
  };
  const byId = new Map();
  for (const [kind, { code, items }] of Object.entries(KINDS)) {
    items.forEach((item, i) => byId.set(item.id, { kind, item, code: `${code}-${String(i + 1).padStart(3, '0')}` }));
  }
  const fontById = id => byId.get(id).item;
  const groupOf = x => x.group || x.category || '';
  const shortGroup = g => g.replace('儀表板・', '');

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') node.className = v;
      else if (k === 'html') node.innerHTML = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? '' : v);
    }
    for (const c of children.flat()) if (c != null && c !== false) node.append(c);
    return node;
  };

  // ---------- 狀態 ----------
  const store = {
    read() { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; } },
    write(state) { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {} },
  };
  const saved = store.read();
  const selected = (saved.selected || []).filter(id => byId.has(id));
  let need = saved.need || '';
  let dockOpen = !!saved.dockOpen;
  const persist = () => store.write({ selected, need, dockOpen });

  // ---------- 載入字型與元件樣式 ----------
  for (const f of DATA.fonts) {
    document.head.append(el('link', { rel: 'stylesheet', href: f.url || `https://fonts.googleapis.com/css2?family=${f.spec}&display=swap` }));
  }
  document.head.append(el('style', { id: 'catalog-css' }, [...DATA.components, ...DATA.motions].map(x => x.css).join('\n')));

  // ---------- 共用 ----------
  const searchText = (...parts) => parts.filter(Boolean).join(' ').toLowerCase();

  const meta = (id, { name, zh, desc, spec = [] }) => el('div', {
    class: 'meta', role: 'button', tabindex: '0', 'data-pick': id, 'aria-pressed': 'false',
    'aria-label': `加入 ${name}`,
  },
    el('div', { class: 'meta-top mono' }, el('span', {}, byId.get(id).code), el('span', { class: 'act' }, '+ 加入')),
    el('h3', { class: 'meta-name' }, name, zh ? el('small', {}, zh) : null),
    desc ? el('p', { class: 'meta-desc' }, desc) : null,
    spec.length ? el('div', { class: 'meta-spec mono' }, spec.map(s => el('span', {}, s))) : null);

  const codePanel = item => el('div', { class: 'code' },
    ['HTML', 'CSS'].map(label => {
      const text = item[label.toLowerCase()];
      return el('div', {},
        el('div', { class: 'code-head' }, label, el('button', { type: 'button', onclick: () => copyText(text, `已複製 ${label}`) }, '複製')),
        el('pre', {}, text));
    }));

  const codeButton = panel => el('button', {
    type: 'button', 'aria-expanded': 'false',
    onclick: e => e.currentTarget.setAttribute('aria-expanded', String(panel.classList.toggle('is-open'))),
  }, 'Code');

  // ---------- 版型 ----------
  const renderTemplate = t => el('article', {
    class: 'tile', 'data-id': t.id, 'data-group': t.group, 'data-search': searchText(t.id, t.name, t.zh, t.desc, t.group),
  },
    el('button', { type: 'button', class: 'thumb', 'aria-label': `放大 ${t.name}`, onclick: () => openLightbox(t) },
      el('span', { class: 'ph' }, t.name),
      el('img', { src: t.image, alt: '', loading: 'lazy', onerror: e => e.target.remove() }),
      el('span', { class: 'zoom mono' }, '放大')),
    meta(t.id, { name: t.name, zh: t.zh, desc: t.desc, spec: [shortGroup(t.group)] }));

  // ---------- 元件 ----------
  const renderComponent = c => {
    const panel = codePanel(c);
    return el('article', {
      class: 'tile', 'data-id': c.id, 'data-group': c.group, 'data-search': searchText(c.id, c.name, c.zh, c.desc, c.group),
    },
      el('div', { class: `stage${c.stage ? ` stage--${c.stage}` : ''}` },
        el('div', { html: c.html, style: { display: 'contents' } }),
        el('div', { class: 'stage-tools' }, codeButton(panel))),
      panel,
      meta(c.id, { name: c.name, zh: c.zh, desc: c.desc, spec: [c.group, c.id] }));
  };

  // ---------- 字型 ----------
  const SAMPLE = { latin: 'Typography sets the tone 0123456789', cjk: '字體決定第一印象，排版決定讀不讀得下去' };
  let typeText = '';
  const sampleFor = cjk => typeText || (cjk ? SAMPLE.cjk : SAMPLE.latin);

  const renderFont = f => {
    const [min, max] = f.range;
    const initial = Math.min(Math.max(400, min), max);
    const out = el('output', {}, String(initial));
    const spec = el('div', { class: 'specimen', style: { fontFamily: `${f.family}, sans-serif`, fontWeight: initial } },
      el('span', { class: 'glyph' }, f.cjk ? '永 Aa' : 'Aa Rg'),
      el('span', { class: 'line', 'data-cjk': f.cjk ? '1' : null }, sampleFor(f.cjk)));
    spec.append(min === max
      ? el('div', { class: 'weight' }, `字重固定 ${min}`)
      : el('label', { class: 'weight' }, 'wght',
          el('input', { type: 'range', min, max, step: f.step || 1, value: initial,
            oninput: e => { spec.style.fontWeight = e.target.value; out.value = e.target.value; } }),
          out));
    return el('article', {
      class: 'tile', 'data-id': f.id, 'data-group': f.category, 'data-search': searchText(f.id, f.name, f.zh, f.use, f.category, f.source),
    },
      spec,
      meta(f.id, { name: f.name, zh: f.zh, desc: f.use, spec: [f.category, f.source, min === max ? `${min}` : `${min}–${max}`] }));
  };

  const renderPairing = p => {
    const head = fontById(p.head), body = fontById(p.body);
    return el('article', {
      class: 'tile', 'data-id': p.id, 'data-search': searchText(p.id, p.name, p.use, p.ref, head.name, body.name),
    },
      el('div', { class: 'pair' },
        el('h3', { class: p.headUpper ? 'upper' : null, style: { fontFamily: `${head.family}, serif` } },
          p.headUpper ? 'Release notes · v2.4' : (p.cjk ? '把複雜的事，說得簡單' : 'Make the complex feel simple')),
        el('p', { style: { fontFamily: `${body.family}, sans-serif` } },
          p.cjk ? '好的字型配對讓標題有個性、內文讀起來不累。標題負責第一眼，內文負責讀完。'
                : 'A good pairing gives headlines character and keeps body text easy to read for the long haul.')),
      meta(p.id, { name: p.name, desc: `${p.use}參考：${p.ref}`, spec: [head.name, body.name] }));
  };

  // ---------- 動畫 ----------
  const renderMotion = m => {
    const panel = codePanel(m);
    const play = el('div', { html: m.html, style: { display: 'contents' } });
    const tools = el('div', { class: 'stage-tools' });
    if (m.trigger === 'replay') {
      tools.append(el('button', { type: 'button', onclick: () => { play.innerHTML = m.html; } }, '↻ Replay'));
    }
    tools.append(codeButton(panel));
    return el('article', {
      class: 'tile', 'data-id': m.id, 'data-group': m.group, 'data-search': searchText(m.id, m.name, m.zh, m.use, m.group),
    },
      el('div', { class: 'stage' },
        m.trigger === 'replay' ? null : el('span', { class: 'stage-note' }, m.trigger === 'hover' ? 'Hover' : 'Loop'),
        play, tools),
      panel,
      meta(m.id, { name: m.name, zh: m.zh, desc: m.use, spec: [m.duration, m.easing] }));
  };

  const renderers = { templates: renderTemplate, components: renderComponent, fonts: renderFont, pairings: renderPairing, motions: renderMotion };
  for (const [kind, render] of Object.entries(renderers)) {
    $(`[data-list="${kind}"]`).append(...KINDS[kind].items.map(render), el('div', { class: 'empty', hidden: true }));
  }
  for (const node of $$('[data-count]')) {
    const kind = node.dataset.count;
    node.textContent = KINDS[kind].items.length + (kind === 'fonts' ? DATA.pairings.length : 0);
  }

  // ---------- 索引欄與分類 ----------
  const SECTIONS = ['templates', 'components', 'fonts', 'motions'];
  const active = Object.fromEntries(Object.keys(renderers).map(k => [k, null]));
  const groupsOf = kind => {
    const counts = new Map();
    for (const it of KINDS[kind].items) counts.set(groupOf(it), (counts.get(groupOf(it)) || 0) + 1);
    return [...counts];
  };

  const index = $('#index');
  SECTIONS.forEach((kind, i) => {
    const total = KINDS[kind].items.length + (kind === 'fonts' ? DATA.pairings.length : 0);
    const sub = el('ul', { class: 'index-sub' });
    let dashLabel = false;
    for (const [g, n] of groupsOf(kind)) {
      if (g.startsWith('儀表板・') && !dashLabel) {
        sub.append(el('li', { class: 'label' }, '儀表板'));
        dashLabel = true;
      }
      sub.append(el('li', {}, el('button', { type: 'button', 'data-filter': `${kind}|${g}`, 'aria-pressed': 'false' },
        shortGroup(g), el('span', {}, n))));
    }
    if (kind === 'fonts') {
      sub.append(el('li', {}, el('button', { type: 'button', 'data-jump': 'pairings' }, '配對', el('span', {}, DATA.pairings.length))));
    }
    index.append(el('li', { class: 'index-sec', 'data-sec': kind },
      el('a', { href: `#${kind}`, onclick: () => setFilter(kind, null) },
        el('span', { class: 'no' }, String(i + 1).padStart(2, '0')),
        el('span', { class: 'tt' }, KINDS[kind].label),
        el('span', { class: 'ct' }, total)),
      sub));
  });

  for (const box of $$('[data-tabs]')) {
    const kind = box.dataset.tabs;
    box.append(el('button', { type: 'button', 'data-filter': `${kind}|`, 'aria-pressed': 'true' }, '全部', el('span', {}, KINDS[kind].items.length)));
    for (const [g, n] of groupsOf(kind)) {
      box.append(el('button', { type: 'button', 'data-filter': `${kind}|${g}`, 'aria-pressed': 'false' }, shortGroup(g), el('span', {}, n)));
    }
  }

  document.addEventListener('click', e => {
    const f = e.target.closest('[data-filter]');
    if (f) {
      const [kind, g] = f.dataset.filter.split('|');
      const next = g && active[kind] !== g ? g : null;
      setFilter(kind, next);
      if (f.closest('.rail')) document.getElementById(kind).scrollIntoView({ behavior: 'smooth' });
    }
    const j = e.target.closest('[data-jump]');
    if (j) document.getElementById(j.dataset.jump).scrollIntoView({ behavior: 'smooth' });
  });

  const query = $('#q');
  const setFilter = (kind, g) => {
    active[kind] = g;
    applyFilters();
  };
  const applyFilters = () => {
    const q = query.value.trim().toLowerCase();
    for (const kind of Object.keys(renderers)) {
      const list = $(`[data-list="${kind}"]`);
      const g = active[kind];
      let shown = 0;
      for (const tile of list.querySelectorAll('.tile')) {
        tile.hidden = !((!g || tile.dataset.group === g) && (!q || tile.dataset.search.includes(q)));
        if (!tile.hidden) shown++;
      }
      const empty = $('.empty', list);
      empty.hidden = shown > 0;
      empty.textContent = q ? `沒有符合「${query.value.trim()}」的${KINDS[kind].label}` : `沒有${KINDS[kind].label}`;
      const total = KINDS[kind].items.length;
      const state = $(`[data-state="${kind}"]`);
      state.replaceChildren(
        el('span', {}, shown === total ? `全部 ${total}` : `顯示 ${shown} / ${total}${g ? ` · ${shortGroup(g)}` : ''}${q ? ` · 「${query.value.trim()}」` : ''}`),
        g || q ? el('button', { type: 'button', onclick: () => { query.value = ''; setFilter(kind, null); } }, '清除篩選') : el('span'));
    }
    for (const b of $$('[data-filter]')) {
      const [kind, g] = b.dataset.filter.split('|');
      b.setAttribute('aria-pressed', String((active[kind] || '') === g));
    }
  };
  query.addEventListener('input', applyFilters);
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); query.focus(); }
  });

  const io = new IntersectionObserver(entries => {
    for (const en of entries) {
      if (en.isIntersecting) {
        for (const li of $$('.index-sec')) li.classList.toggle('is-current', li.dataset.sec === en.target.id);
      }
    }
  }, { rootMargin: '-35% 0px -60% 0px' });
  SECTIONS.forEach(k => io.observe(document.getElementById(k)));

  // ---------- 字型試排 ----------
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

  // ---------- 燈箱 ----------
  const lb = $('#lightbox');
  const openLightbox = t => {
    $('img', lb).src = t.image;
    $('img', lb).alt = `${t.name} 參考圖`;
    $('.lb-code', lb).textContent = byId.get(t.id).code;
    $('.lb-title', lb).textContent = t.name;
    $('.lb-zh', lb).textContent = t.zh;
    $('.lb-desc', lb).textContent = t.desc;
    $('.lb-group', lb).textContent = t.group;
    $('.lb-id', lb).textContent = t.id;
    const links = $('.lb-links', lb);
    links.replaceChildren();
    if (t.kind === 'demo') links.append(el('a', { href: t.href, target: '_blank', rel: 'noopener' }, '開啟示範頁'));
    else if (t.href) links.append(el('a', { href: t.href, target: '_blank', rel: 'noopener' }, '原站'));
    for (const l of t.links || []) links.append(el('a', { href: l.url, target: '_blank', rel: 'noopener' }, l.label));
    $('.lb-pick', lb).dataset.pick = t.id;
    syncSelection(false);
    lb.showModal();
  };
  lb.addEventListener('click', e => {
    if (e.target === lb || e.target.closest('[data-close]')) lb.close();
  });

  // ---------- 選取 ----------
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
      if (node.classList.contains('meta')) {
        node.closest('.tile').classList.toggle('is-on', n > 0);
        $('.act', node).textContent = n ? `已選 #${n}` : '+ 加入';
        node.setAttribute('aria-label', `${n ? '移除' : '加入'} ${byId.get(id).item.name}`);
      } else {
        node.textContent = n ? `已加入 #${n} · 再按一次移除` : '加入';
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
    const node = e.target.closest?.('.meta[data-pick]');
    if (node && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(node.dataset.pick); }
  });

  // ---------- 提示詞 ----------
  const repoPath = p => (p.startsWith('../') ? p.slice(3) : `showcase/${p}`);
  const firstSentence = s => (s.match(/^.+?[。！？]/) || [s])[0];
  const PROMPT = [
    {
      kinds: ['templates'], title: '版型',
      note: '整體視覺方向照這些參考；第一個是主方向，其他只借局部特徵。',
      line: t => `- ${t.id}｜${t.name}（${t.zh}）：${firstSentence(t.desc)}參考圖 ${repoPath(t.image)}${t.kind === 'demo' ? `，完整頁面 ${repoPath(t.href)}` : ''}`,
    },
    {
      kinds: ['components'], title: '元件',
      note: '從 catalog.js 的 components 取 html + css，改寫成專案用的框架；結構、狀態和互動保留，顏色改用版型的配色。',
      line: c => `- ${c.id}｜${c.name}（${c.zh}）${c.behavior ? `：互動 ${c.behavior}` : ''}`,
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
      `請用 UI-Max 設計庫裡我挑好的項目來做。UI-Max 在 ${REPO}，每個項目的完整資料（說明、參考圖、HTML/CSS 程式碼）都在 showcase/catalog.js，用下面的 id 查。`,
    ];
    for (const sec of PROMPT) {
      const items = selected.map(id => byId.get(id)).filter(x => sec.kinds.includes(x.kind)).map(x => x.item);
      if (!items.length) continue;
      lines.push('', `【${sec.title}】${sec.note}`, ...items.map(sec.line));
    }
    lines.push('', '沒選到的部分（例如沒選元件或字型）由你依版型判斷，但要跟已選的項目一致。');
    return lines.join('\n');
  };

  const dock = $('#dock');
  const renderDock = () => {
    dock.classList.toggle('is-visible', selected.length > 0);
    dock.classList.toggle('is-open', dockOpen);
    $('#dock-more').setAttribute('aria-expanded', String(dockOpen));
    $('#dock-n').textContent = selected.length;
    $('#dock-chips').replaceChildren(...selected.map((id, i) => el('button', {
      type: 'button', class: 'dock-chip', title: '移除', 'aria-label': `移除 ${byId.get(id).item.name}`, onclick: () => toggle(id),
    }, el('i', {}, `${i + 1}`), byId.get(id).item.name)));
    $('#prompt').textContent = buildPrompt();
  };
  $('#dock-more').addEventListener('click', () => { dockOpen = !dockOpen; renderDock(); persist(); });
  const needInput = $('#need');
  needInput.value = need;
  needInput.addEventListener('input', () => { need = needInput.value; $('#prompt').textContent = buildPrompt(); persist(); });
  $('#copy').addEventListener('click', () => copyText(buildPrompt(), '提示詞已複製，貼給 AI 就可以'));
  $('#clear').addEventListener('click', () => { selected.splice(0); syncSelection(); });

  // ---------- 複製 ----------
  const toastEl = $('#toast');
  let toastTimer;
  const notify = msg => {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2200);
  };
  async function copyText(text, msg) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = el('textarea', { style: { position: 'fixed', opacity: '0' } });
      ta.value = text;
      document.body.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    notify(msg);
  }

  // ---------- 元件互動（對應 catalog 的 behavior） ----------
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
      const dlg = dlgWrap.querySelector('dialog');
      if (t.closest('.x-dlg-open')) dlg.showModal();
      else if (t.closest('dialog button')) dlg.close();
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
    if (e.key === 'Backspace' && t.closest?.('[data-ux="otp"]') && !t.value && t.previousElementSibling) {
      t.previousElementSibling.focus();
    }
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
