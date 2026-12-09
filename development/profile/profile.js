(() => {
  const header = document.querySelector('.header');
  const toggle = header.querySelector('.menu-toggle');
  const navigation = header.querySelector('.nav');
  const main = document.querySelector('#profile-content');
  function alignContent() {
    const container = header.querySelector('.header-inner').getBoundingClientRect();
    const brand = header.querySelector('.brand img').getBoundingClientRect();
    const login = header.querySelector('.future-login').getBoundingClientRect();
    const left = innerWidth > 1100 ? brand.left : container.left;
    const right = innerWidth > 1100 ? login.right : container.right;
    main.style.setProperty('--profile-left', `${left}px`);
    main.style.setProperty('--profile-width', `${right - left}px`);
  }
  function setMenu(open) {
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  }
  toggle.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) setMenu(false);
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a[href]')) setMenu(false);
  });
  addEventListener('resize', () => {
    if (innerWidth > 767) setMenu(false);
    alignContent();
  });
  new ResizeObserver(alignContent).observe(header.querySelector('.header-inner'));
  document.fonts.ready.then(alignContent);
  alignContent();

  // Preserve Guide 1's top anchor when the fixed header reduces the photo area.
  // Its content height is measured so shorter windows can scroll without clipping.
  const guideContent = main.querySelector('.guide-content');
  const measureGuideContent = () => {
    main.style.setProperty('--guide-content-height', `${guideContent.getBoundingClientRect().height}px`);
  };
  new ResizeObserver(measureGuideContent).observe(guideContent);
  document.fonts.ready.then(measureGuideContent);
  measureGuideContent();
})();
