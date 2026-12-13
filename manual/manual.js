(() => {
  const sections = [...document.querySelectorAll('[data-section]')];
  const links = [...document.querySelectorAll('[data-tab]')];

  function render(focusTarget) {
    const id = location.hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    const active = target?.closest('[data-section]') || sections[0];
    sections.forEach(section => { section.hidden = section !== active; });
    links.forEach(link => {
      if (link.dataset.tab === active.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    if (target && id !== 'main') {
      if (focusTarget && target.tabIndex < 0) {
        if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
        target.focus({preventScroll: true});
      }
      target.scrollIntoView({block:'start'});
    }
  }

  const nav = document.querySelector('.nav');
  function measureNav() {
    document.documentElement.style.setProperty('--nav-height', nav.offsetHeight + 'px');
  }
  measureNav();
  if ('ResizeObserver' in window) new ResizeObserver(measureNav).observe(nav);
  else window.addEventListener('resize', measureNav);

  window.addEventListener('hashchange', () => render(true));
  render(false);
})();
