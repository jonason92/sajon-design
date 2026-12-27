/* Progressive Enhancement: Ohne JS bleiben Details/Summary vollständig bedienbar. */
(() => {
  const menus = [...document.querySelectorAll('details.nav-dropdown')];
  if (!menus.length) return;

  const close = (menu, restoreFocus = false) => {
    if (!menu.open) return;
    menu.open = false;
    if (restoreFocus) menu.querySelector('summary').focus();
  };

  menus.forEach(menu => {
    menu.addEventListener('toggle', () => {
      if (menu.open) menus.forEach(other => {
        if (other !== menu) close(other);
      });
    });

    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close(menu, true);
      }
    });

    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => close(menu));
    });
  });

  document.addEventListener('pointerdown', event => {
    menus.forEach(menu => {
      if (menu.open && !menu.contains(event.target)) close(menu);
    });
  });

  document.addEventListener('focusin', event => {
    menus.forEach(menu => {
      if (menu.open && !menu.contains(event.target)) close(menu);
    });
  });
})();
