window.UISTANCE_BEHAVIORS = {
  busy: `document.querySelectorAll('[data-ux="busy"]').forEach(btn => btn.addEventListener('click', () => {
  btn.setAttribute('aria-busy', 'true');
  btn.disabled = true;
  setTimeout(() => { btn.removeAttribute('aria-busy'); btn.disabled = false; }, 1500);
}));`,
  'toggle-checked': `document.querySelectorAll('[data-ux="toggle-checked"]').forEach(btn => btn.addEventListener('click', () => {
  btn.setAttribute('aria-checked', String(btn.getAttribute('aria-checked') !== 'true'));
}));`,
  'toggle-pressed': `document.querySelectorAll('[data-ux="toggle-pressed"]').forEach(btn => btn.addEventListener('click', () => {
  btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-pressed') !== 'true'));
}));`,
  single: `document.querySelectorAll('[data-ux="single"]').forEach(group => group.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (btn) for (const b of group.children) b.setAttribute('aria-pressed', String(b === btn));
}));`,
  tabs: `document.querySelectorAll('[data-ux="tabs"]').forEach(group => group.addEventListener('click', e => {
  const tab = e.target.closest('[role="tab"]');
  if (tab) for (const t of group.children) t.setAttribute('aria-selected', String(t === tab));
}));`,
  current: `document.querySelectorAll('[data-ux="current"]').forEach(nav => nav.addEventListener('click', e => {
  const link = e.target.closest('a');
  if (!link) return;
  nav.querySelectorAll('a').forEach(a => a.removeAttribute('aria-current'));
  link.setAttribute('aria-current', 'page');
}));`,
  sort: `document.querySelectorAll('[data-ux="sort"]').forEach(box => box.addEventListener('click', e => {
  const th = e.target.closest('th');
  if (!th) return;
  const next = th.getAttribute('aria-sort') === 'descending' ? 'ascending' : 'descending';
  const heads = [...th.parentElement.children];
  heads.forEach(h => h.setAttribute('aria-sort', 'none'));
  th.setAttribute('aria-sort', next);
  const col = heads.indexOf(th);
  const tbody = th.closest('table').tBodies[0];
  const rows = [...tbody.rows].sort((a, b) => {
    const order = a.cells[col].textContent.localeCompare(b.cells[col].textContent, 'zh-Hant', { numeric: true });
    return next === 'ascending' ? order : -order;
  });
  tbody.append(...rows);
}));`,
  toast: `document.querySelectorAll('[data-ux="toast"]').forEach(box => {
  box.querySelector('.x-toast-demo__btn').addEventListener('click', () => {
    const toast = document.createElement('div');
    toast.className = 'x-toast';
    toast.innerHTML = '已刪除 1 則提醒<button type="button">復原</button>';
    box.querySelector('.x-toast-stack').append(toast);
    setTimeout(() => { toast.classList.add('is-out'); setTimeout(() => toast.remove(), 200); }, 3000);
  });
});`,
  dialog: `document.querySelectorAll('[data-ux="dialog"]').forEach(box => {
  const dialog = box.querySelector('dialog');
  box.querySelector('.x-dlg-open').addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', e => { if (e.target.closest('button')) dialog.close(); });
});`,
  dropdown: `document.querySelectorAll('[data-ux="dropdown"]').forEach(box => {
  const trigger = box.querySelector('.x-dd__trigger');
  const setOpen = open => trigger.setAttribute('aria-expanded', String(open));
  box.addEventListener('click', e => {
    if (e.target.closest('.x-dd__trigger')) return setOpen(trigger.getAttribute('aria-expanded') !== 'true');
    const option = e.target.closest('[role="option"]');
    if (!option || option.getAttribute('aria-disabled') === 'true') return;
    for (const o of option.parentElement.children) o.setAttribute('aria-selected', String(o === option));
    trigger.querySelector('span').textContent = option.textContent;
    setOpen(false);
    trigger.focus();
  });
  document.addEventListener('click', e => { if (!box.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
});`,
  'validate-email': `document.querySelectorAll('[data-ux="validate-email"]').forEach(input => input.addEventListener('input', () => {
  const invalid = input.value.length > 0 && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(input.value);
  input.setAttribute('aria-invalid', String(invalid));
}));`,
  otp: `document.querySelectorAll('[data-ux="otp"]').forEach(box => {
  box.addEventListener('input', e => {
    const input = e.target;
    input.value = input.value.replace(/\\D/g, '').slice(-1);
    if (input.value && input.nextElementSibling) input.nextElementSibling.focus();
  });
  box.addEventListener('keydown', e => {
    if (e.key === 'Backspace' && !e.target.value && e.target.previousElementSibling) e.target.previousElementSibling.focus();
  });
});`,
};
