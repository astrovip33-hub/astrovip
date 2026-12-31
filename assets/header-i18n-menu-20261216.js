(() => {
  const header = document.querySelector('.av-intl-matching-header');
  const menu = header?.querySelector('#av-intl-menu');
  const toggle = header?.querySelector('#av-intl-hamb');
  const backdrop = header?.querySelector('.av-pro-backdrop');
  const close = menu?.querySelector('.av-pro-menu-close');
  if (!menu || !toggle || !backdrop || !close) return;
  const setOpen = (open, restoreFocus = false) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? toggle.dataset.menuClose : toggle.dataset.menuOpen);
    backdrop.hidden = !open;
    menu.classList.toggle('open', open);
    menu.inert = !open;
    if (open) { menu.querySelectorAll('details[open]').forEach(group => { group.open = false; }); menu.scrollTop = 0; close.focus(); }
    else if (restoreFocus) toggle.focus();
  };
  toggle.addEventListener('click', event => {event.stopImmediatePropagation(); setOpen(!menu.classList.contains('open'));}, true);
  close.addEventListener('click', () => setOpen(false, true));
  backdrop.addEventListener('click', () => setOpen(false, true));
  menu.addEventListener('click', event => { if (event.target.closest('a, .avchat-launcher')) setOpen(false); });
  menu.addEventListener('toggle', event => {
    const group = event.target;
    if (!group.matches?.('details.av-intl-menu-group[open]')) return;
    menu.querySelectorAll('details.av-intl-menu-group[open]').forEach(other => { if (other !== group) other.open = false; });
    menu.scrollTop = 0;
  }, true);
  document.addEventListener('keydown', event => {
    if (!menu.classList.contains('open')) return;
    if (event.key === 'Escape') {event.preventDefault(); setOpen(false, true); return;}
    if (event.key !== 'Tab') return;
    const controls = [toggle,...Array.from(menu.querySelectorAll('a,button,summary')).filter(e => e.getClientRects().length)];
    if (event.shiftKey && document.activeElement === controls[0]) {event.preventDefault(); controls.at(-1)?.focus();}
    else if (!event.shiftKey && document.activeElement === controls.at(-1)) {event.preventDefault(); toggle.focus();}
  });
})();
