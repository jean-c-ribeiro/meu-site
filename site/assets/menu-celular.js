(() => {
  const toggle = document.querySelector('.lc-menu-toggle');
  const menu = document.querySelector('#lc-menu');
  if (!toggle || !menu) return;
  const desktop = window.matchMedia('(min-width: 768px)');
  function setOpen(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  toggle.addEventListener('click', () => setOpen(menu.hidden));
  menu.addEventListener('click', (event) => { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('click', (event) => {
    if (!menu.hidden && !menu.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || menu.hidden) return;
    setOpen(false);
    toggle.focus();
  });
  desktop.addEventListener('change', () => setOpen(false));
  toggle.hidden = false;
})();
