// Keep the native field as the source of truth for forms and change events.
export function enhanceChoice(select, label) {
  const box = select.parentElement;
  const control = document.createElement('button');
  const menu = document.createElement('div');
  const caption = document.createElement('span');
  const id = select.id + '-choices';
  const events = new AbortController();
  const listen = (target, type, fn) => target.addEventListener(type, fn, {signal: events.signal});
  control.type = 'button';
  control.className = 'choice-control';
  control.setAttribute('role', 'combobox');
  control.setAttribute('aria-label', label);
  control.setAttribute('aria-haspopup', 'listbox');
  control.setAttribute('aria-controls', id);
  control.setAttribute('aria-expanded', 'false');
  control.append(caption);
  menu.id = id;
  menu.hidden = true;
  menu.className = 'choice-menu';
  menu.setAttribute('role', 'listbox');
  menu.setAttribute('aria-label', label);
  const items = Array.from(select.options).filter(opt => !opt.disabled);
  let active = 0;
  let prefix = '';
  let lastKey = 0;
  const rows = items.map((item, index) => {
    const row = document.createElement('div');
    row.id = id + '-' + index;
    row.setAttribute('role', 'option');
    row.textContent = item.text;
    row.onclick = () => commit(index);
    menu.append(row);
    return row;
  });
  function sync() {
    caption.textContent = select.selectedOptions[0]?.text || label;
    control.disabled = select.disabled || !items.length;
    rows.forEach((row, i) => row.setAttribute('aria-selected', String(items[i].selected)));
  }
  function position() {
    if (menu.hidden) return;
    const rect = control.getBoundingClientRect();
    const below = window.innerHeight - rect.bottom;
    const up = below < menu.scrollHeight + 20 && rect.top > below;
    menu.classList.toggle('above', up);
    menu.style.maxHeight = Math.max(64, (up ? rect.top : below) - 16) + 'px';
  }
  function highlight(i) {
    active = Math.max(0, Math.min(i, rows.length - 1));
    rows.forEach((row, n) => row.classList.toggle('highlight', n === active));
    control.setAttribute('aria-activedescendant', rows[active].id);
    const row = rows[active];
    if (row.offsetTop < menu.scrollTop) menu.scrollTop = row.offsetTop;
    if (row.offsetTop + row.offsetHeight > menu.scrollTop + menu.clientHeight)
      menu.scrollTop = row.offsetTop + row.offsetHeight - menu.clientHeight;
  }
  function show() {
    control.focus({preventScroll: true});
    menu.hidden = false;
    control.setAttribute('aria-expanded', 'true');
    position();
    highlight(items.findIndex(item => item.selected));
  }
  function close() {
    menu.hidden = true;
    prefix = '';
    control.setAttribute('aria-expanded', 'false');
    control.removeAttribute('aria-activedescendant');
  }
  function commit(i) {
    close();
    if (!items[i].selected) {
      select.value = items[i].value;
      sync();
      select.dispatchEvent(new Event('change', {bubbles:true}));
    }
    control.focus({preventScroll:true});
  }
  control.onclick = () => menu.hidden ? show() : close();
  control.onkeydown = e => {
    const key = e.key;
    if (key === 'Tab') return close();
    if (key === 'Escape') {
      if (!menu.hidden) { e.preventDefault(); e.stopPropagation(); close(); }
      return;
    }
    const letter = key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
    if (!letter && !['ArrowUp','ArrowDown','Enter','Home','End'].includes(key)) return;
    e.preventDefault();
    const wasOpen = !menu.hidden;
    if (!wasOpen) show();
    if (key === 'Enter' || key === ' ') {
      if (wasOpen) commit(active);
    } else if (key === 'Home') highlight(0);
    else if (key === 'End') highlight(rows.length - 1);
    else if (key === 'ArrowDown' || key === 'ArrowUp') {
      if (wasOpen) highlight(active + (key === 'ArrowDown' ? 1 : -1));
    } else {
      const now = Date.now();
      prefix = (now - lastKey < 600 ? prefix : '') + key.toLowerCase();
      lastKey = now;
      const i = items.findIndex(o => o.text.toLowerCase().startsWith(prefix));
      if (i !== -1) highlight(i);
    }
  };
  menu.onmousedown = e => e.preventDefault();
  listen(document, 'pointerdown', e => { if (!box.contains(e.target)) close(); });
  listen(document, 'focusin', e => { if (!box.contains(e.target)) close(); });
  listen(window, 'resize', position);
  listen(window, 'scroll', position);
  listen(select, 'change', sync);
  box.append(control, menu);
  select.hidden = true;
  sync();
  return {sync, destroy() {
    events.abort();
    control.remove();
    menu.remove();
    select.hidden = false;
  }};
}
