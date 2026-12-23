/* Same navigation and language routes on each DRIVEResearch platform. */
(() => {
  'use strict';
  const nav = document.querySelector('.dr-bar');
  if (!nav) return;
  const menu = nav.querySelector('.dr-menu');
  const toggle = nav.querySelector('.dr-toggle');
  const en = document.documentElement.lang === 'en';
  const url = new URL(location.href);
  const lang = url.searchParams.get('lang');
  if (nav.dataset.platform !== 'home' && (lang === 'en' || lang === 'zh' || lang === 'zh-CN')) {
    url.searchParams.delete('lang');
    if ((lang === 'en') !== en) {
      const target = new URL(lang === 'en' ? 'en.html' : './',url);
      target.search = url.search;
      target.hash = url.hash;
      location.replace(target);
      return;
    }
    history.replaceState(null, '', url);
  }
  const explore = menu.querySelector('.nav-explore');
  const summary = explore.querySelector('summary');

  function closeMenu() {
    explore.open = false;
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', event => {
    if (menu.classList.contains('open')) {
      closeMenu();
      return;
    }
    menu.classList.add('open');
    menu.scrollTop = 0;
    nav.classList.remove('nav-hidden');
    toggle.setAttribute('aria-expanded', 'true');
    if (event.detail === 0) summary.focus();
  });

  // A first Escape closes the disclosure. A second closes the compact menu.
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (explore.open) {
      explore.open = false;
      summary.focus();
    } else if (menu.classList.contains('open')) {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) || event.target.closest('a')) closeMenu();
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target)) {
      closeMenu();
      return;
    }
    nav.classList.remove('nav-hidden');
    if (!explore.contains(event.target)) explore.open = false;
  });
  // The statistics dashboard runs in an iframe, outside this document.
  window.addEventListener('blur', closeMenu);
  window.addEventListener('pageshow', closeMenu);
  matchMedia('(max-width: 940px)').addEventListener('change', closeMenu);
})();
