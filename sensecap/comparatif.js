// SPDX-License-Identifier: MIT
'use strict';
(() => {
  const section = document.querySelector('#comparatif');
  if (!section) return;
  const rows = [...section.querySelectorAll('.subject')];
  const filters = [...section.querySelectorAll('button[data-filter]')];
  function toggle(row, open) {
    row.querySelector('button').setAttribute('aria-expanded', String(open));
    row.nextElementSibling.hidden = !open;
  }
  for (const row of rows) {
    const link = row.querySelector('th a');
    const button = document.createElement('button');
    button.type = 'button';
    button.id = link.id;
    button.textContent = link.textContent;
    button.setAttribute('aria-controls', row.nextElementSibling.id);
    button.addEventListener('click', () => toggle(row, row.nextElementSibling.hidden));
    link.replaceWith(button);
    toggle(row, false);
  }
  function filter(key) {
    let count = 0;
    for (const row of rows) {
      const origin = row.dataset.origin;
      const visible = key === 'all' || (key === 'pim' ? origin === 'pim' : origin !== 'pim' && origin !== 'base');
      row.hidden = !visible;
      if (!visible) toggle(row, false);
      else count++;
    }
    for (const body of section.querySelectorAll('tbody')) body.hidden = !body.querySelector('.subject:not([hidden])');
    for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.filter === key));
    const counter = section.querySelector('#count');
    counter.textContent = counter.dataset.pattern.replace('{n}', count).replace('{total}', rows.length);
  }
  for (const button of filters) button.addEventListener('click', () => filter(button.dataset.filter));
  section.querySelector('.filters').hidden = false;
  filter('all');
  function reveal(hash) {
    const dest = document.getElementById(hash.slice(1));
    if (!dest) return;
    if (dest.matches('details')) dest.open = true;
    else if (dest.matches('.story')) {
      if (dest.previousElementSibling.hidden) filter('all');
      toggle(dest.previousElementSibling, true);
    } else return;
    requestAnimationFrame(() => dest.scrollIntoView({block:'start'}));
  }
  for (const link of section.querySelectorAll('.refs a[href^="#"]')) {
    link.addEventListener('click', () => reveal(link.hash));
  }
  window.addEventListener('hashchange', () => reveal(location.hash));
  reveal(location.hash);
})();
