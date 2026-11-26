(() => {
  const DATA = window.UIMAX;
  const REPO = '/home/hank/UI-Max';
  const STORE_KEY = 'uimax-catalog-v1';

  const KINDS = {
    templates:  { label: '版型', items: DATA.templates },
    components: { label: '元件', items: DATA.components },
    fonts:      { label: '字型', items: DATA.fonts },
    pairings:   { label: '字型配對', items: DATA.pairings },
    motions:    { label: '動畫', items: DATA.motions },
  };
  const byId = new Map();
  for (const [kind, { items }] of Object.entries(KINDS)) {
    for (const item of items) byId.set(item.id, { kind, item });
  }
  const fontById = id => byId.get(id)?.item;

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
    for (const c of children.flat()) if (c != null) node.append(c);
    return node;
  };

  const store = {
    read() {
      try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
    },
    write(state) {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
    },
  };
  const saved = store.read();
  const selected = (saved.selected || []).filter(id => byId.has(id));
  let need = saved.need || '';
  let collapsed = 'collapsed' in saved ? !!saved.collapsed : matchMedia('(max-width: 860px)').matches;
  const persist = () => store.write({ selected, need, collapsed });

  // ---------- 字型與元件 CSS 載入 ----------
  for (const f of DATA.fonts) {
    const href = f.url || `https://fonts.googleapis.com/css2?family=${f.spec}&display=swap`;
    document.head.append(el('link', { rel: 'stylesheet', href }));
  }
  document.head.append(el('style', { id: 'catalog-css' },
    [...DATA.components, ...DATA.motions].map(x => x.css).join('\n')));

  // ---------- 共用：選取按鈕 ----------
  const pickButton = (id, extraClass = '') => el('button', {
    type: 'button', class: `pick ${extraClass}`.trim(), 'data-pick': id,
    'aria-pressed': String(selected.includes(id)),
    'aria-label': `選取 ${byId.get(id).item.name}`,
  }, '選取');

  const codePanel = item => {
    const panel = el('div', { class: 'code' });
    const block = (label, text) => el('div', {},
      el('div', { class: 'code-head' }, label,
        el('button', { type: 'button', onclick: () => copyText(text, `已複製 ${label}`) }, '複製')),
      el('pre', {}, text));
    panel.append(block('HTML', item.html), block('CSS', item.css));
    return panel;
  };

  const codeToggle = panel => el('button', {
    type: 'button', class: 'ghost-btn', 'aria-expanded': 'false',
    onclick: e => {
      const open = panel.classList.toggle('is-open');
      e.currentTarget.setAttribute('aria-expanded', String(open));
    },
  }, '程式碼');

  const searchText = (...parts) => parts.filter(Boolean).join(' ').toLowerCase();

  // ---------- 版型 ----------
  const renderTemplate = t => {
    const thumb = el('button', { type: 'button', class: 'tpl-thumb', 'aria-label': `放大 ${t.name}`, onclick: () => openLightbox(t) },
      el('span', { class: 'ph' }, t.name),
      el('img', { src: t.image, alt: '', loading: 'lazy', onerror: e => { e.target.remove(); } }),
      el('span', { class: 'tpl-group' }, t.group.replace('儀表板・', '儀表板 · ')));
    return el('article', { class: 'item', 'data-id': t.id, 'data-group': t.group, 'data-search': searchText(t.id, t.name, t.zh, t.desc, t.group) },
      thumb,
      el('div', { class: 'item-meta' },
        el('div', {},
          el('h3', { class: 'item-name' }, t.name, el('small', {}, t.zh)),
          el('p', { class: 'item-desc' }, t.desc)),
        pickButton(t.id)));
  };

  // ---------- 元件 ----------
  const renderComponent = c => {
    const stage = el('div', { class: `stage${c.stage ? ` stage--${c.stage}` : ''}`, html: c.html });
    const panel = codePanel(c);
    const tags = el('div', { class: 'item-tags' }, el('span', { class: 'tag' }, c.id));
    return el('article', { class: 'item', 'data-id': c.id, 'data-group': c.group, 'data-search': searchText(c.id, c.name, c.zh, c.desc, c.group) },
      stage,
      el('div', { class: 'item-meta' },
        el('div', {},
          el('h3', { class: 'item-name' }, c.name, el('small', {}, c.zh)),
          el('p', { class: 'item-desc' }, c.desc),
          tags),
        el('div', { class: 'item-actions' }, codeToggle(panel), pickButton(c.id))),
      panel);
  };

  // ---------- 字型 ----------
  const SAMPLE = { latin: 'Typography sets the tone 0123456789', cjk: '字體決定第一印象，排版決定讀不讀得下去' };
  const fontState = { text: '' };
  const sampleFor = f => fontState.text || (f.cjk ? SAMPLE.cjk : SAMPLE.latin);
  const renderFont = f => {
    const [min, max] = f.range;
    const initial = Math.min(Math.max(400, min), max);
    const sample = el('div', { class: 'font-sample', style: { fontFamily: `${f.family}, sans-serif`, fontWeight: initial } },
      el('span', { class: 'fs-big' }, f.cjk ? '永 Aa' : 'Aa Gg'),
      el('span', { class: 'fs-text', 'data-cjk': f.cjk ? '1' : null }, sampleFor(f)));
    const out = el('output', {}, String(initial));
    const weight = min === max
      ? el('div', { class: 'font-weight' }, `只有 ${min} 一種字重`)
      : el('label', { class: 'font-weight' }, '字重',
          el('input', {
            type: 'range', min, max, step: f.step || 1, value: initial,
            oninput: e => { sample.style.fontWeight = e.target.value; out.value = e.target.value; },
          }), out);
    return el('article', { class: 'item', 'data-id': f.id, 'data-group': f.category, 'data-search': searchText(f.id, f.name, f.zh, f.use, f.category, f.source) },
      sample,
      el('div', { class: 'item-meta' },
        el('div', {},
          el('h3', { class: 'item-name' }, f.name, f.zh ? el('small', {}, f.zh) : null),
          el('p', { class: 'item-desc' }, f.use),
          el('div', { class: 'item-tags' },
            el('span', { class: 'tag' }, f.category),
            el('span', { class: 'tag' }, f.source),
            el('span', { class: 'tag' }, min === max ? `${min}` : `${min}–${max}`)),
          weight),
        pickButton(f.id)));
  };

  const renderPairing = p => {
    const head = fontById(p.head), body = fontById(p.body);
    const sample = el('div', { class: 'pair-sample' },
      el('h3', { class: p.headUpper ? 'upper' : '', style: { fontFamily: `${head.family}, serif` } },
        p.headUpper ? 'Release notes · v2.4' : (p.cjk ? '把複雜的事，說得簡單' : 'Make the complex feel simple')),
      el('p', { style: { fontFamily: `${body.family}, sans-serif` } },
        p.cjk ? '好的字型配對讓標題有個性、內文讀起來不累。標題負責第一眼，內文負責讀完。'
              : 'A good pairing gives headlines character and keeps body text easy to read for the long haul.'));
    return el('article', { class: 'item', 'data-id': p.id, 'data-search': searchText(p.id, p.name, p.use, p.ref, head.name, body.name) },
      sample,
      el('div', { class: 'item-meta' },
        el('div', {},
          el('h3', { class: 'item-name' }, p.name),
          el('p', { class: 'item-desc' }, `標題 ${head.name}、內文 ${body.name}。${p.use}參考：${p.ref}`)),
        pickButton(p.id)));
  };

  // ---------- 動畫 ----------
  const renderMotion = m => {
    const stage = el('div', { class: 'stage', html: m.html });
    if (m.trigger === 'replay') {
      stage.append(el('button', { type: 'button', class: 'replay', onclick: () => replay(stage, m) }, '↻ 重播'));
    } else {
      stage.append(el('span', { class: 'stage-hint' }, m.trigger === 'hover' ? '滑過' : '循環'));
    }
    const panel = codePanel(m);
    return el('article', { class: 'item', 'data-id': m.id, 'data-group': m.group, 'data-search': searchText(m.id, m.name, m.zh, m.use, m.group) },
      stage,
      el('div', { class: 'item-meta' },
        el('div', {},
          el('h3', { class: 'item-name' }, m.name, el('small', {}, m.zh)),
          el('p', { class: 'item-desc' }, m.use),
          el('div', { class: 'item-tags' },
            el('span', { class: 'tag' }, m.duration),
            el('span', { class: 'tag' }, m.easing))),
        el('div', { class: 'item-actions' }, codeToggle(panel), pickButton(m.id))),
      panel);
  };
  const replay = (stage, m) => {
    const btn = $('.replay', stage);
    stage.innerHTML = m.html;
    stage.append(btn);
  };

  // ---------- 渲染 ----------
  const renderers = { templates: renderTemplate, components: renderComponent, fonts: renderFont, pairings: renderPairing, motions: renderMotion };
  for (const [kind, render] of Object.entries(renderers)) {
    const list = $(`[data-list="${kind}"]`);
    list.append(...KINDS[kind].items.map(render));
    list.after(el('div', { class: 'empty-note', hidden: true }));
  }
  for (const node of $$('[data-count]')) {
    const kind = node.dataset.count;
    const n = KINDS[kind].items.length + (kind === 'fonts' ? DATA.pairings.length : 0);
    node.textContent = n;
  }

  // ---------- 分類篩選與搜尋 ----------
  const activeGroup = {};
  for (const box of $$('[data-filter]')) {
    const kind = box.dataset.filter;
    const groups = [...new Set(KINDS[kind].items.map(x => x.group || x.category))];
    activeGroup[kind] = '全部';
    for (const g of ['全部', ...groups]) {
      box.append(el('button', {
        type: 'button', 'aria-pressed': String(g === '全部'),
        onclick: e => {
          activeGroup[kind] = g;
          $$('button', box).forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
          applyFilters();
        },
      }, g));
    }
  }
  const query = $('#q');
  const applyFilters = () => {
    const q = query.value.trim().toLowerCase();
    for (const kind of Object.keys(renderers)) {
      const list = $(`[data-list="${kind}"]`);
      const group = activeGroup[kind] || '全部';
      let shown = 0;
      for (const card of list.children) {
        const okGroup = group === '全部' || card.dataset.group === group;
        const okQuery = !q || card.dataset.search.includes(q);
        card.hidden = !(okGroup && okQuery);
        if (!card.hidden) shown++;
      }
      const note = list.nextElementSibling;
      note.hidden = shown > 0;
      note.textContent = q ? `沒有符合「${query.value.trim()}」的${KINDS[kind].label}` : `這個分類還沒有${KINDS[kind].label}`;
    }
  };
  query.addEventListener('input', applyFilters);
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      e.preventDefault();
      query.focus();
    }
  });

  // ---------- 字型試排 ----------
  $('#font-text').addEventListener('input', e => {
    fontState.text = e.target.value.trim() ? e.target.value : '';
    $$('.fs-text').forEach(n => { n.textContent = fontState.text || (n.dataset.cjk ? SAMPLE.cjk : SAMPLE.latin); });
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
  let lbItem = null;
  const openLightbox = t => {
    lbItem = t;
    $('img', lb).src = t.image;
    $('img', lb).alt = `${t.name} 參考圖`;
    $('.lb-group', lb).textContent = t.group;
    $('.lb-title', lb).replaceChildren(t.name, el('small', {}, t.zh));
    $('.lb-desc', lb).textContent = t.desc;
    $('.lb-id', lb).textContent = t.id;
    const links = $('.lb-links', lb);
    links.replaceChildren();
    if (t.kind === 'demo') links.append(el('a', { href: t.href, target: '_blank', rel: 'noopener' }, '開啟示範頁 ↗'));
    else if (t.href) links.append(el('a', { href: t.href, target: '_blank', rel: 'noopener' }, '原站 ↗'));
    for (const l of t.links || []) links.append(el('a', { href: l.url, target: '_blank', rel: 'noopener' }, l.label));
    const pick = $('.lb-pick', lb);
    pick.dataset.pick = t.id;
    pick.setAttribute('aria-pressed', String(selected.includes(t.id)));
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
  const syncSelection = () => {
    for (const btn of $$('[data-pick]')) btn.setAttribute('aria-pressed', String(selected.includes(btn.dataset.pick)));
    for (const card of $$('.item[data-id]')) card.classList.toggle('is-selected', selected.includes(card.dataset.id));
    renderTray();
    persist();
  };
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-pick]');
    if (btn) toggle(btn.dataset.pick);
  });

  // ---------- 提示詞 ----------
  const repoPath = img => (img.startsWith('../') ? img.slice(3) : `showcase/${img}`);
  const firstSentence = s => {
    const m = s.match(/^.+?[。！？]/);
    return m ? m[0] : s;
  };
  const SECTIONS = [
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
        if (x.head) {
          const h = fontById(x.head), b = fontById(x.body);
          return `- ${x.id}｜${x.name}：標題 ${h.name}、內文 ${b.name}`;
        }
        const src = x.url ? x.url : `Google Fonts，css2 family=${x.spec}`;
        return `- ${x.id}｜${x.name}${x.zh ? `（${x.zh}）` : ''}：${x.use}來源 ${src}`;
      },
    },
    {
      kinds: ['motions'], title: '動畫',
      note: '從 catalog.js 的 motions 取 css，時長和曲線照建議值；全部加 prefers-reduced-motion: reduce 的降級。',
      line: m => `- ${m.id}｜${m.name}（${m.zh}）${m.duration}，${m.easing}。${m.use}`,
    },
  ];
  const buildPrompt = () => {
    const lines = [];
    lines.push(`我要做：${need.trim() || '（在這裡描述要做的頁面或功能）'}`);
    lines.push('');
    lines.push(`請用 UI-Max 設計庫裡我挑好的項目來做。UI-Max 在 ${REPO}，每個項目的完整資料（說明、參考圖、HTML/CSS 程式碼）都在 showcase/catalog.js，用下面的 id 查。`);
    for (const sec of SECTIONS) {
      const items = selected.map(id => byId.get(id)).filter(x => sec.kinds.includes(x.kind)).map(x => x.item);
      if (!items.length) continue;
      lines.push('', `【${sec.title}】${sec.note}`);
      for (const it of items) lines.push(sec.line(it));
    }
    lines.push('', '沒選到的部分（例如沒選元件或字型）由你依版型判斷，但要跟已選的項目一致。');
    return lines.join('\n');
  };

  const tray = $('#tray');
  const renderTray = () => {
    const n = selected.length;
    tray.classList.toggle('is-visible', n > 0);
    tray.classList.toggle('is-collapsed', collapsed);
    $('.tray-toggle', tray).setAttribute('aria-expanded', String(!collapsed));
    $('#tray-count').textContent = n;
    const groups = $('#tray-groups');
    groups.replaceChildren();
    for (const sec of SECTIONS) {
      const ids = selected.filter(id => sec.kinds.includes(byId.get(id).kind));
      if (!ids.length) continue;
      groups.append(el('div', { class: 'tray-group' },
        el('h4', {}, `${sec.title} ${ids.length}`),
        el('div', { class: 'tray-chips' }, ids.map(id => el('span', { class: 'chip' }, byId.get(id).item.name,
          el('button', { type: 'button', 'aria-label': `移除 ${byId.get(id).item.name}`, onclick: () => toggle(id) }, '×'))))));
    }
    $('#prompt').textContent = buildPrompt();
  };
  $('#tray-head').addEventListener('click', () => {
    collapsed = !collapsed;
    renderTray();
    persist();
  });
  const needInput = $('#need');
  needInput.value = need;
  needInput.addEventListener('input', () => {
    need = needInput.value;
    $('#prompt').textContent = buildPrompt();
    persist();
  });
  $('#copy').addEventListener('click', () => copyText(buildPrompt(), '提示詞已複製，貼給 AI 就可以'));
  $('#clear').addEventListener('click', () => {
    selected.splice(0);
    syncSelection();
  });

  // ---------- 複製與提示 ----------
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
  const setSingle = (group, target, attr) => {
    for (const b of group) b.setAttribute(attr, String(b === target));
  };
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
        const x = a.cells[idx].textContent, y = b.cells[idx].textContent;
        const r = x.localeCompare(y, 'zh-Hant', { numeric: true });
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
  document.addEventListener('keydown', e => {
    const t = e.target;
    if (e.key === 'Backspace' && t.closest?.('[data-ux="otp"]') && !t.value && t.previousElementSibling) {
      t.previousElementSibling.focus();
    }
  });

  syncSelection();
})();
