'use strict';
(() => {
  const links = Array.from(document.querySelectorAll('.langs a'));
  const keys = links.map(a => a.hreflang);
  const current = document.documentElement.lang.split('-')[0];
  const remember = lang => { try { localStorage.setItem('pim-mesh-lang', lang); } catch {} };
  links.forEach(a => a.addEventListener('click', () => remember(a.hreflang)));
  const url = new URL(location.href);
  if (keys.includes(url.searchParams.get('lang'))) {
    remember(current);
    url.searchParams.delete('lang');
    try { history.replaceState(null, '', url.href); } catch {}
    return;
  }
  if (current !== 'fr' || url.protocol === 'file:') return;
  let pref;
  try { pref = localStorage.getItem('pim-mesh-lang'); } catch {}
  if (!keys.includes(pref)) pref = (navigator.languages || [navigator.language])
    .map(lang => lang.toLowerCase().split('-')[0]).find(lang => keys.includes(lang));
  if (pref && pref !== current) {
    const target = new URL(links[keys.indexOf(pref)].href);
    target.search = url.search;
    target.hash = url.hash;
    location.replace(target.href);
  }
})();
