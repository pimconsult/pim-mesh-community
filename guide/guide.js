'use strict';
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const root = document.documentElement;
  const lang = root.lang;
  const labels = JSON.parse($('#guide-labels').textContent);
  const languages = new Map(all('.langs [hreflang]').map(a => [a.hreflang, a]));
  const url = new URL(location.href);
  const requested = url.searchParams.get('lang');
  let preferred;
  try { preferred = localStorage.getItem('pim-mesh-lang'); } catch {}
  const wanted = languages.has(requested) ? requested :
    (lang === 'fr' && url.protocol !== 'file:' && languages.has(preferred) ? preferred : lang);
  if (wanted !== lang) {
    const target = new URL(languages.get(wanted).href);
    target.search = url.search;
    target.searchParams.set('lang', wanted);
    target.hash = url.hash;
    location.replace(target.href);
    return;
  }
  if (languages.has(requested)) {
    try { localStorage.setItem('pim-mesh-lang', lang); } catch {}
    url.searchParams.delete('lang');
  }

  const chapters = all('.chapter').map(el => el.id);
  const mapModes = all('.map-mode').map(el => el.id);
  const titles = Object.fromEntries([...chapters, ...mapModes].map(id =>
    [id, document.getElementById(id + '-title')?.textContent || document.getElementById('tab-' + id).textContent]));
  const modal = $('dialog');
  const menu = $('#nav');
  const menuButton = $('.hamb');
  const toc = $('#toc');
  const pager = $('.pager');
  const tasks = all('[data-task]');
  const checkKey = 'pim-mesh:field:9.3:check';
  const positionKey = 'pim-mesh:guide:language-change';
  const selected = Object.create(null);
  let current = 'start', mode = 'streets', previous = 'start';
  let lastImage, carried;
  const number = n => String(n).padStart(2, '0');
  const anchor = () => location.hash.slice(1).toLowerCase();
  const activeKey = () => current === 'maps' ? mode : current;
  const activeLesson = () => $('.lesson', document.getElementById(activeKey()));
  const activeStage = () => $('.stage.current', document.getElementById(activeKey()));
  const validKey = key => chapters.includes(key) || mapModes.includes(key);
  const selectRoute = () => {
    const id = anchor();
    if (['top', 'toc', 'content', 'contenu'].includes(id)) return;
    if (id === 'help' && current !== 'help') previous = activeKey();
    if (mapModes.includes(id) || id === 'wifi-maps') {
      mode = id === 'wifi-maps' ? 'country' : id;
      current = 'maps';
    } else {
      current = chapters.includes(id) ? id : 'start';
    }
  };

  // Carry only the reading position on a deliberate language change.
  try {
    const state = JSON.parse(sessionStorage.getItem(positionKey));
    sessionStorage.removeItem(positionKey);
    if (state && state.lang === lang && state.hash === location.hash && Date.now() - state.at < 60000) {
      carried = state;
      if (mapModes.includes(state.mode)) mode = state.mode;
      if (validKey(state.previous)) previous = state.previous;
      if (chapters.includes(state.current)) current = state.current;
      for (const key of [...chapters, ...mapModes]) {
        if (Number.isInteger(state.steps?.[key])) selected[key] = state.steps[key];
      }
    }
  } catch {}
  selectRoute();
  if (url.searchParams.has('step')) {
    const step = Number(url.searchParams.get('step'));
    if (Number.isInteger(step) && step > 0) selected[activeKey()] = step - 1;
    url.searchParams.delete('step');
  }
  if (url.href !== location.href) {
    try { history.replaceState(history.state, '', url.href); } catch {}
  }
  function updateLanguages() {
    for (const a of languages.values()) {
      const target = new URL(a.href);
      target.hash = location.hash;
      target.searchParams.delete('step');
      if (activeLesson() && selected[activeKey()] > 0 && location.hash) {
        target.searchParams.set('step', selected[activeKey()] + 1);
      }
      a.href = target.href;
    }
  }
  for (const [locale, a] of languages) {
    a.addEventListener('click', event => {
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      if (locale === lang) { event.preventDefault(); closeMenus(); return; }
      const state = {
        lang:locale, hash:location.hash, at:Date.now(), mode, previous, current, steps:selected,
        open:all('.fold[open]').map(d => d.dataset.ref),
        reading:$('#content').getBoundingClientRect().top < innerHeight * 0.15,
        offset:(activeStage() ? $('.stage-copy', activeStage()) : $('#content')).getBoundingClientRect().top
      };
      try { sessionStorage.setItem(positionKey, JSON.stringify(state)); } catch {}
    });
  }

  // The checklist stays on this device. Undated or malformed older records never
  // count as verified checks for a new trip.
  const emptyList = () => Object.fromEntries(tasks.map(el => [el.dataset.task, false]));
  let saved = emptyList(), stamp = 0, undo, persistent = false;
  function save() {
    try {
      localStorage.setItem(checkKey, JSON.stringify({...saved, stamp}));
      persistent = true;
    } catch { persistent = false; }
  }
  try {
    const record = JSON.parse(localStorage.getItem(checkKey) || '{}');
    if (Number.isFinite(record.stamp) && record.stamp > 0 && record.stamp <= Date.now()) {
      stamp = record.stamp;
      for (const k of Object.keys(saved)) saved[k] = record[k] === true;
    }
    save();
  } catch {}
  const oldList = () => stamp > 0 && new Date(stamp).toDateString() !== new Date().toDateString();
  const reset = $('.reset-box button');
  const earlier = document.createElement('div');
  earlier.className = 'notice warn';
  earlier.append($('#start .notice.warn .i').cloneNode(true), document.createTextNode(labels.earlier));
  $('.reset-box').after(earlier);
  const completed = document.createElement('p');
  completed.append($('.notice.check .i').cloneNode(true), document.createTextNode(labels.done));
  $('.status').append(completed);
  function paintChecks() {
    for (const el of tasks) el.checked = saved[el.dataset.task];
    for (const group of all('#checks .extra')) {
      $('.extra-checks', group).hidden = !$('input', group).checked;
    }
    const checks = all('#checks .tick input').filter(el => !el.closest('[hidden].extra-checks'));
    const count = checks.filter(el => el.checked).length;
    $('#checks progress').max = checks.length;
    $('#checks progress').value = count;
    $('.status span').textContent = count + ' / ' + checks.length;
    completed.hidden = count !== checks.length || oldList();
    earlier.hidden = !oldList();
    reset.disabled = !undo && !Object.values(saved).some(Boolean);
    reset.dataset.action = undo ? 'undo' : 'reset';
    reset.lastChild.textContent = undo ? labels.undo : labels.newTrip;
    const date = stamp && new Intl.DateTimeFormat(
      {fr:'fr-BE', nl:'nl-BE', en:'en-GB', de:'de-DE'}[lang],
      {dateStyle:'medium', timeStyle:'short'}).format(stamp);
    $('.reset-box p').textContent = stamp ? labels.lastCheck + ' · ' + date : '';
    $('#checks .storage').textContent = persistent ? labels.saved : labels.temporary;
  }
  function updateChecks(control) {
    const pos = control.getBoundingClientRect().top;
    save();
    paintChecks();
    paintPager();
    window.scrollBy(0, control.getBoundingClientRect().top - pos);
  }
  for (const input of tasks) {
    input.addEventListener('change', () => {
      if (oldList()) {
        undo = {list:{...saved}, stamp};
        for (const el of all('#checks .tick input')) saved[el.dataset.task] = false;
      } else undo = null;
      saved[input.dataset.task] = input.checked;
      stamp = Object.values(saved).some(Boolean) ? Date.now() : 0;
      updateChecks(input);
    });
  }
  reset.addEventListener('click', () => {
    if (undo) {
      saved = undo.list;
      stamp = undo.stamp;
      undo = null;
    } else {
      undo = {list:{...saved}, stamp};
      saved = emptyList();
      stamp = 0;
    }
    updateChecks(reset);
  });

  function paintPager() {
    const n = chapters.indexOf(current);
    let left = chapters[n - 1], right = chapters[n + 1];
    let leftText = labels.prevChapter, rightText = labels.nextChapter;
    if (current === 'check') {
      right = saved.maps && !saved.coverage ? 'maps' : saved.gps ? 'gps' : saved.maps ? 'maps' : 'help';
      rightText = right === 'help' ? labels.helpCta : labels.nextTrip;
    }
    if ((current === 'maps' && !saved.gps) || current === 'snr') {
      right = 'check';
      rightText = labels.backCheck;
    }
    if (current === 'gps' && !saved.maps) left = 'check';
    if (current === 'help') {
      leftText = labels.backHelp;
      left = previous;
    }
    const steps = activeLesson() ? all('.stage', activeLesson()) : [];
    const stage = selected[activeKey()] || 0;
    const next = steps[stage + 1];
    const prev = $('.prev-link', pager);
    const jump = $('a.forward', pager);
    const advance = $('button.forward', pager);
    const set = (link, key, label) => {
      link.hidden = !key;
      if (!key) return;
      link.href = '#' + key;
      $('small', link).textContent = label;
      $('span span', link).textContent = titles[key];
    };
    pager.classList.toggle('single', current === 'help');
    $('.to-help', pager).hidden = !!left;
    set(prev, left, leftText);
    set(jump, !next && right, rightText);
    advance.hidden = !next;
    if (next) {
      $('small', advance).textContent = labels.nextStep + ' · ' + (stage + 2) + ' / ' + steps.length;
      $('span span', advance).textContent = $('[data-stage] span:nth-child(2)', next).textContent;
    }
  }

  function putStage(lesson, position) {
    const rows = all('.stage', lesson);
    const n = rows[position] ? position : 0;
    selected[lesson.dataset.lesson] = n;
    rows.forEach((stage, i) => {
      const active = i === n;
      stage.classList.toggle('current', active);
      $('.stage-content', stage).hidden = !active;
      $('.stage-visual', stage).hidden = !active;
      const button = $('button[data-stage]', stage);
      button.setAttribute('aria-expanded', String(active));
      button.setAttribute('aria-disabled', String(active));
    });
  }
  function scroll(node, focus) {
    node.scrollIntoView({block:'start', behavior:'instant'});
    focus?.focus({preventScroll:true});
  }
  function chooseStage(n, action) {
    const lesson = activeLesson();
    if (!lesson || !all('.stage', lesson)[n]) return;
    const top = lesson.getBoundingClientRect().top;
    putStage(lesson, n);
    paintPager();
    updateLanguages();
    const stage = activeStage();
    if (modal.open) {
      zoom($('.picture', stage));
      return;
    }
    const button = $('[data-stage]', stage);
    const focus = (action && $('[data-action="' + action + '"]:not(:disabled)', stage)) || button;
    const item = $('.stage-copy', stage);
    const head = Math.max($('.mast').getBoundingClientRect().bottom, toc.getBoundingClientRect().bottom);
    if (innerWidth <= 760 || item.getBoundingClientRect().top < head + 8 ||
        item.getBoundingClientRect().bottom > innerHeight - 20) {
      scroll(item, focus);
    } else {
      window.scrollBy(0, lesson.getBoundingClientRect().top - top);
      focus.focus({preventScroll:true});
    }
  }
  const advance = delta => chooseStage((selected[activeKey()] || 0) + delta, delta > 0 ? 'next' : 'prev');

  function zoom(trigger) {
    const stage = trigger.closest('.stage');
    const img = $('img', trigger);
    const last = document.activeElement?.dataset.action;
    lastImage = trigger;
    $('#picture-title').textContent = stage ? $('[data-stage] span:nth-child(2)', stage).textContent : img.alt;
    const bigger = $('img', modal);
    bigger.src = img.src;
    bigger.alt = img.alt;
    const description = $('p', modal);
    description.hidden = !stage;
    if (stage) description.replaceChildren(...[...$('.stage-content p', stage).childNodes].map(n => n.cloneNode(true)));
    for (const b of all('.foot-zoom button', modal)) {
      b.hidden = !stage;
      b.disabled = !stage || $('[data-action="' + b.dataset.action + '"]', stage).disabled;
    }
    $('.foot-zoom span', modal).textContent = stage ? $('figcaption span', stage).textContent : labels.sim;
    if (!modal.open) modal.showModal();
    document.body.classList.add('in-dialog');
    const target = all('button', modal).find(button => !button.disabled && button.dataset.action === last);
    (target || $('[data-action="close"]', modal)).focus({preventScroll:true});
    modal.scrollTop = 0;
  }
  modal.addEventListener('close', () => {
    document.body.classList.remove('in-dialog');
    if (!lastImage || lastImage.closest('[hidden]')) return;
    lastImage.focus({preventScroll:true});
    const stage = lastImage.closest('.stage');
    if (stage && innerWidth <= 760) scroll($('.stage-copy', stage), lastImage);
    lastImage = null;
  });

  function closeMenus(except) {
    for (const d of all('.head details[open],.mobile-toc[open]')) if (d !== except) d.open = false;
    if (!except || !except.closest('#nav')) {
      menuButton.setAttribute('aria-expanded', 'false');
      menu.classList.remove('opened');
    }
  }
  function showChapter() {
    for (const chapter of all('.chapter')) chapter.hidden = chapter.id !== current;
    for (const panel of all('.map-mode')) panel.hidden = panel.id !== mode;
    for (const a of all('.tabs a')) {
      if (a.hash.slice(1) === mode) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
    for (const a of all('.toc-group a,#nav a[href^="#"]')) {
      if (a.hash.slice(1) === current) a.setAttribute('aria-current', 'step');
      else a.removeAttribute('aria-current');
    }
    $('.where').textContent = number(chapters.indexOf(current) + 1) + ' / ' + number(chapters.length);
    $('#content').setAttribute('aria-labelledby', current + '-title');
    paintPager();
    updateLanguages();
  }
  function position(fromHelp = false) {
    const id = anchor();
    if ((!id || id === 'top') && !carried?.reading) {
      window.scrollTo(0, 0);
      if (id === 'top') {
        $('#headline').setAttribute('tabindex', '-1');
        $('#headline').focus({preventScroll:true});
      }
      return;
    }
    if (id === 'toc') {
      if (innerWidth <= 1040) {
        toc.open = true;
        scroll(toc, $('summary', toc));
      } else scroll($('#content'), $('#side a[aria-current]'));
      return;
    }
    const step = activeStage();
    if (carried?.reading) {
      const el = step ? $('.stage-copy', step) : $('#content');
      window.scrollBy(0, el.getBoundingClientRect().top - carried.offset);
      return;
    }
    if (step && selected[activeKey()] > 0 && (fromHelp || carried)) {
      scroll($('.stage-copy', step), $('[data-stage]', step));
    } else if (current === 'maps' && (mapModes.includes(id) || id === 'wifi-maps')) {
      scroll($('.tabs'), $('.tabs [aria-current]'));
    } else {
      scroll($('#content'), document.getElementById(current + '-title'));
    }
  }
  function route() {
    if (modal.open) modal.close();
    const fromHelp = current === 'help';
    closeMenus();
    selectRoute();
    showChapter();
    position(fromHelp);
  }
  document.addEventListener('click', event => {
    const hit = event.target;
    if (hit === modal) {
      const r = modal.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) modal.close();
      return;
    }
    if (hit.closest('.hamb')) {
      const opened = menu.classList.contains('opened');
      closeMenus();
      menu.classList.toggle('opened', !opened);
      menuButton.setAttribute('aria-expanded', String(!opened));
      return;
    }
    const link = hit.closest('a');
    if (link?.getAttribute('href')?.startsWith('#') && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) {
      event.preventDefault();
      if (link.closest('.hero') && link.hash === '#start') putStage($('#start .lesson'), 0);
      if (location.hash === link.hash) route();
      else location.hash = link.hash;
      return;
    }
    if (!hit.closest('.head details,.mobile-toc,#nav')) closeMenus();
    if (hit.closest('.head summary,.mobile-toc>summary')) closeMenus(hit.closest('details'));
    const button = hit.closest('button');
    if (!button) return;
    const {action, stage, picture} = button.dataset;
    if (stage !== undefined) chooseStage(Number(stage));
    if (picture) zoom(button);
    if (action === 'print') window.print();
    if (action === 'close') modal.close();
    if (action === 'next' || action === 'prev') advance(action === 'next' ? 1 : -1);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !modal.open) {
      const focus = $('header details[open]>summary,.mobile-toc[open]>summary') || (menu.classList.contains('opened') && menuButton);
      closeMenus();
      if (focus) focus.focus({preventScroll:true});
    }
    if ((modal.open ? lastImage?.closest('.lesson') : event.target.closest('.lesson')) &&
        ['ArrowLeft','ArrowRight'].includes(event.key) && !event.altKey && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      advance(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.head,.mobile-toc,dialog')) closeMenus();
  });

  // Keep the 320 x 240 simulator display aligned with the four corners in the photograph.
  function fit() {
    const scene = $('.panorama');
    const scale = scene.getBoundingClientRect().width / 2061;
    $('.lcd').style.transform = 'scale(' + scale + ') matrix3d(0.5133779602044478,0.2142237728259837,0,-0.00006942236791584297,-0.42510620025899937,0.5617415439441047,0,-0.00009641307444274175,0,0,1,0,1504.7,307.7,0,1)';
  }
  // All sections and instructions are present even when scripting is disabled.
  for (const lesson of all('.lesson')) putStage(lesson, selected[lesson.dataset.lesson]);
  if (Array.isArray(carried?.open)) {
    for (const details of all('.fold')) details.open = carried.open.includes(details.dataset.ref);
  }
  paintChecks();
  showChapter();
  root.classList.add('working');
  fit();
  if (typeof ResizeObserver === 'function') new ResizeObserver(fit).observe($('.panorama'));
  else window.addEventListener('resize', fit);
  window.addEventListener('hashchange', route);
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      closeMenus();
      fit();
      paintChecks();
    }
  });
  requestAnimationFrame(() => {
    if (anchor() || carried?.reading) position();
    carried = null;
  });
})();
