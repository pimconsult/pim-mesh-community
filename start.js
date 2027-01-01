'use strict';
(() => {
  // Preserve published bookmarks to the device tools after moving them off the home page.
  const legacy = new Set(['demo','guide','version','streets','atlas','wifi-maps','radio','fonctions','ecrans','questions','disponibilite','local-atlas','display']);
  const redirect = () => {
    const current = new URL(location.href);
    const id = current.hash.slice(1);
    if (!legacy.has(id) && (id || !current.searchParams.has('screen'))) return;
    const target = new URL('t-deck/',current);
    target.search = current.search;
    target.hash = current.hash;
    location.replace(target.href);
  };
  redirect();
  window.addEventListener('hashchange',redirect);

  const copy = document.getElementById('copy');
  const status = document.getElementById('copied');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    copy.hidden = false;
    copy.addEventListener('click',async () => {
      const sample = document.getElementById('sample');
      try {
        await navigator.clipboard.writeText(sample.textContent);
        status.textContent = copy.dataset.ok;
      } catch {
        window.getSelection()?.selectAllChildren(sample);
        status.textContent = copy.dataset.error;
      }
    });
  }
})();
