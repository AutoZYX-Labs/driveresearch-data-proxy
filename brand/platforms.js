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
  if (lang === 'en' || lang === 'zh' || lang === 'zh-CN') {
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
  function menuOpen(on) {
    toggle.setAttribute('aria-expanded',String(on));
    menu.classList.toggle('open',on);
  }
  toggle.addEventListener('click', () => menuOpen(!menu.classList.contains('open')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      menuOpen(false); toggle.focus();
    }
  });
  document.addEventListener('click', e => { if (!toggle.contains(e.target)) menuOpen(false); });
  document.addEventListener('focusin', e => { if (!nav.contains(e.target)) menuOpen(false); });
  window.addEventListener('blur', () => menuOpen(false));
  window.addEventListener('pageshow', () => menuOpen(false));
  matchMedia('(max-width:900px)').addEventListener('change', () => menuOpen(false));
})();
