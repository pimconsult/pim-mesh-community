'use strict';
(() => {
  const one = selector => document.querySelector(selector);
  const links = Array.from(document.querySelectorAll('.langs [hreflang]'));
  const current = document.documentElement.lang;
  const url = new URL(location.href);
  const choice = url.searchParams.get('lang');
  const valid = code => links.some(link => link.hreflang === code);
  const explicit = valid(choice);
  let preferred;
  try {
    if (explicit) localStorage.setItem('pim-mesh-lang', choice);
    preferred = localStorage.getItem('pim-mesh-lang');
  } catch { /* The language links work even without storage. */ }

  // Keep old links from guides, device menus and shared bookmarks usable.
  const tools = new Set(['demo', 'guide', 'version', 'streets', 'atlas', 'wifi-maps', 'radio',
    'fonctions', 'ecrans', 'questions', 'disponibilite', 'local-atlas', 'display', 'feedback', 'report']);
  const aliases = new Map([
    ['contenu', 'content'], ['welcome', 'top'], ['liaison', 'how'], ['after', 'further'],
    ['repeater', 'sensecap'], ['sample', 'quote'], ['copy', 'quote'], ['copied', 'quote']
  ]);
  const requested = explicit ? choice :
    (current === 'fr' && valid(preferred) && url.protocol !== 'file:' ? preferred : current);
  if (requested !== current) {
    const target = new URL(links.find(link => link.hreflang === requested).href);
    target.search = url.search;
    target.hash = url.hash;
    location.replace(target.href);
    return;
  }
  function section() {
    const page = new URL(location.href);
    const id = page.hash.slice(1);
    if (tools.has(id) || (!id && page.searchParams.has('screen'))) {
      const target = new URL('t-deck/', page);
      target.search = page.search;
      target.hash = page.hash;
      location.replace(target.href);
      return true;
    }
    if (aliases.has(id)) page.hash = aliases.get(id);
    if (explicit) page.searchParams.delete('lang');
    if (location.href !== page.href) {
      try { history.replaceState(history.state, '', page.href); } catch { /* file preview */ }
    }
    if (aliases.has(id)) document.getElementById(aliases.get(id))?.scrollIntoView({behavior: 'instant'});
    for (const link of links) link.hash = page.hash;
    return false;
  }
  if (section()) return;
  window.addEventListener('hashchange', section);

  // The homography maps the four corners of the 320 x 240 screen to the panorama.
  const panorama = one('.panorama');
  const display = one('.terminal-screen');
  function alignDisplay() {
    const scale = panorama.getBoundingClientRect().width / 1774;
    display.style.transform = 'scale(' + scale + ') matrix3d(0.365585199642,0.017860947101,0,0.000086831471,-0.088756370814,0.192980803045,0,-0.000100688239,0,0,1,0,1230.8,538.6,0,1)';
  }
  alignDisplay();
  if (window.ResizeObserver) new ResizeObserver(alignDisplay).observe(panorama);
  else window.addEventListener('resize', alignDisplay);

  const dialog = one('dialog');
  const menu = one('#nav');
  const toggle = one('.hamb');
  const template = name => document.getElementById('tpl-' + name).content.cloneNode(true);
  let origin;
  function closeMenu() {
    menu.classList.remove('shown');
    toggle.setAttribute('aria-expanded', 'false');
    document.querySelectorAll('.mast details').forEach(item => item.open = false);
  }
  function select(kind, index, focus = true) {
    const active = document.getElementById(kind + '-' + index);
    const panel = document.getElementById(kind + '-info');
    active.parentElement.querySelectorAll('[role=tab]').forEach(tab => {
      tab.setAttribute('aria-selected', String(tab === active));
      tab.tabIndex = tab === active ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', active.id);
    panel.replaceChildren(template(active.id));
    if (focus) active.focus({preventScroll: true});
    if (kind === 'chapter') dialog.scrollTop = 0;
  }
  function show(button) {
    origin = button.closest('#nav.shown') ? toggle :
      (button.closest('.nav-start')?.querySelector('summary') || button);
    closeMenu();
    const mode = button.dataset.modal;
    dialog.replaceChildren(template(mode === 'maps' ? 'guide' : mode));
    if (mode === 'guide' || mode === 'maps') select('chapter', mode === 'maps' ? 2 : 0, false);
    document.body.classList.add('locked');
    dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector('[data-close]').focus({preventScroll: true});
  }
  dialog.addEventListener('close', () => {
    document.body.classList.remove('locked');
    if (origin?.isConnected) origin.focus({preventScroll: true});
    dialog.replaceChildren();
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  async function copySample(button) {
    const quote = one('#quote');
    let copied = false;
    try {
      await navigator.clipboard.writeText(quote.textContent);
      copied = true;
    } catch {
      const selection = window.getSelection();
      selection?.selectAllChildren(quote);
      try { copied = document.execCommand('copy'); } catch { /* Leave sample selected. */ }
      if (copied) selection?.removeAllRanges();
    }
    button.querySelector('span').textContent = copied ? button.dataset.ok : button.dataset.select;
  }
  document.addEventListener('click', event => {
    const el = event.target.closest('button,a,summary');
    if (!event.target.closest('.credits')) one('.credits').open = false;
    if (!event.target.closest('.mast')) closeMenu();
    else document.querySelectorAll('.mast details').forEach(item => {
      if (!item.contains(event.target)) item.open = false;
    });
    if (!el) return;
    if (el.matches('[data-lang]')) {
      // Changing languages should keep the reader in the same part of the guide.
      const here = [...document.querySelectorAll('main section[id], main article[id]')]
        .filter(item => item.getBoundingClientRect().top <= 112).pop();
      el.hash = here?.id || (window.scrollY < 112 ? '' : location.hash);
      return;
    }
    if (el === toggle) {
      const shown = menu.classList.toggle('shown');
      toggle.setAttribute('aria-expanded', String(shown));
      if (shown) menu.querySelector('summary').focus({preventScroll: true});
      return;
    }
    if (el.hasAttribute('data-group')) select('group', el.dataset.group);
    if (el.hasAttribute('data-chapter')) select('chapter', el.dataset.chapter);
    if (el.hasAttribute('data-next')) {
      const currentTab = dialog.querySelector('[aria-selected=true]');
      select('chapter', Number(currentTab.dataset.chapter) + 1);
    }
    if (el.hasAttribute('data-modal')) show(el);
    if (el.hasAttribute('data-close')) dialog.close();
    if (el.hasAttribute('data-copy')) copySample(el);
    if (el.matches('a')) {
      closeMenu();
      if (el.getAttribute('href').startsWith('#')) {
        const dest = document.getElementById(el.hash.slice(1));
        if (dialog.open) {
          origin = null;
          dialog.close();
          document.body.classList.remove('locked');
        }
        if (dest) {
          if (!dest.hasAttribute('tabindex')) dest.tabIndex = -1;
          dest.focus({preventScroll: true});
        }
      }
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !dialog.open) {
      const opened = one('.mast details[open]') || one('.credits[open]');
      if (opened) {
        opened.open = false;
        opened.querySelector('summary').focus({preventScroll: true});
      } else if (menu.classList.contains('shown')) {
        closeMenu();
        toggle.focus({preventScroll: true});
      }
    }
    const tabs = event.target.closest('[role=tablist]');
    if (!tabs || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const items = [...tabs.querySelectorAll('[role=tab]')];
    const pos = items.indexOf(event.target);
    const i = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 :
      (pos + (event.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
    select(tabs.querySelector('[data-group]') ? 'group' : 'chapter', i);
  });
  document.addEventListener('focusin', event => {
    if (menu.classList.contains('shown') && !event.target.closest('#nav,.hamb')) closeMenu();
    document.querySelectorAll('.mast details[open]').forEach(item => {
      if (!item.contains(event.target)) item.open = false;
    });
  });
})();
