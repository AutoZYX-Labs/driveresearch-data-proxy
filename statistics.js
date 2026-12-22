/* Keep the masthead available even when the statistics provider is cold. */
(() => {
  'use strict';
  const provider = 'https://autozyx-nds-statistics-platform.hf.space';
  const frame = document.getElementById('dash');
  const status = document.querySelector('.status');
  const retry = document.getElementById('retry');
  const text = document.getElementById('progress');
  const zh = document.documentElement.lang !== 'en';
  const language = zh ? 'zh' : 'en';
  const initial = text.textContent;
  const fallback = retry.querySelector('a');
  const valid = new Set(['#nav-scenario','#nav-city','#nav-odd','#nav-params','#nav-coverage','#nav-updates']);
  let page = new URL(location.href).searchParams.get('page') === 'qa' ? 'qa' : 'dashboard';
  let anchor = valid.has(location.hash) ? location.hash : '';
  let timer;
  function update() {
    const url = new URL(location.href);
    if (page === 'qa') url.searchParams.set('page',page); else url.searchParams.delete('page');
    url.hash = page === 'qa' ? '' : anchor;
    if (url.href !== location.href) history.replaceState(null,'',url);
    for (const a of document.querySelectorAll('.lang-switch a')) {
      const path = new URL(a.lang === 'en' ? 'en.html' : './',url);
      if (page === 'qa') path.searchParams.set('page',page);
      path.hash = url.hash;
      a.href = path.href;
    }
    const live = new URL('/',provider);
    live.searchParams.set('lang',language);
    live.searchParams.set('page',page);
    live.hash = url.hash;
    fallback.href = live.href;
    return live;
  }
  function load() {
    status.hidden = false;
    retry.hidden = true;
    text.textContent = initial;
    const dashboard = update();
    dashboard.searchParams.set('embed','true');
    dashboard.searchParams.set('embed_options','light_theme');
    dashboard.searchParams.set('portal','dr');
    frame.inert = true;
    frame.src = dashboard.href;
    clearTimeout(timer);
    timer = setTimeout(() => {
      text.textContent = zh ? '载入时间比平时长。可以继续等待，或重新打开看板。' : 'The dashboard is taking longer than usual. You can wait or try again.';
      retry.hidden = false;
    }, 18000);
  }
  window.addEventListener('message',e => {
    if (e.origin !== provider || !e.source || (e.source !== frame.contentWindow && e.source.parent !== frame.contentWindow)) return;
    const info = e.data;
    if (!info || info.type !== 'dr-statistics' || info.language !== language) return;
    if (info.page !== 'qa' && info.page !== 'dashboard') return;
    clearTimeout(timer);
    frame.inert = false;
    status.hidden = true;
    page = info.page;
    anchor = valid.has(info.anchor) ? info.anchor : '';
    update();
  });
  retry.querySelector('button').onclick = load;
  window.addEventListener('hashchange',() => {
    if (!valid.has(location.hash) && location.hash) return;
    anchor = location.hash;
    if (page === 'dashboard') load();
  });
  load();
})();
