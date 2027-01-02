// SPDX-License-Identifier: MIT
'use strict';
(() => {
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const html = document.documentElement;
const lang = html.lang;
const {labels, art, old, symbol} = JSON.parse($('#repeater-labels').textContent);
const t = key => labels[key];
const links = new Map($$('.langs [hreflang]').map(a => [a.hreflang, a]));
const url = new URL(location.href);
const requested = url.searchParams.get('lang');
let preferred;
try { preferred = localStorage.getItem('pim-mesh-lang'); } catch {}
const wanted = links.has(requested) ? requested :
  (lang === 'fr' && location.protocol !== 'file:' && links.has(preferred) ? preferred : lang);
if (wanted !== lang) {
  const target = new URL(links.get(wanted).href);
  target.search = url.search;
  target.searchParams.set('lang',wanted);
  target.hash = url.hash;
  location.replace(target.href);
  return;
}
if (links.has(requested)) {
  try { localStorage.setItem('pim-mesh-lang',lang); } catch {}
  url.searchParams.delete('lang');
  history.replaceState(null,'',url.href);
}
const ids = $$('#content .chapter').map(el => el.id);
const modal = $('dialog');
const menu = $('#nav');
const toggle = $('.hamb');
const toc = $('#toc');
const title = id => document.getElementById(id+'-title').textContent;
const anchor = () => location.hash.slice(1).toLowerCase();
const positionKey = 'pim-mesh:sensecap:language-change';
let current = 'role', version = '', mode = 'boot', marker = 0, filter = 'all';
const blankGate = () => ({enabled:false, v:330, paused:false, count:0, band:''});
let gate = blankGate(), clock = 0, elapsed = 0, started = 0, anim = false;
const icon=k=>'<svg aria-hidden="true" focusable="false" class="i i-'+k+'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbol[k]+'"/></svg>'
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const num=n=>String(n).padStart(2,'0')
const para=(...texts)=>texts.filter(Boolean).map(s=>'<p>'+s+'</p>').join('')
const controls=(action,label,i,disabled=false)=>'<button type="button" class="square" title="'+esc(label)+'" aria-label="'+esc(label)+'" data-action="'+action+'"'+(disabled?' disabled':'')+'>'+icon(i)+'</button>'
const img=(key,alt,css='')=>'<img src="'+art[key]+'" alt="'+esc(alt)+'" class="'+css+'">'
function face(style=''){
 return '<div class="underside '+style+'">'+img('device',old.face)+'<i class="lamp blue"></i><i class="lamp white"></i><i class="focus-mark"></i><i class="other-mark"></i></div>'
}
function sequence(){
 if(mode==='boot')return [[0,1000,'both']]
 if(mode==='live')return [[0,100,'white'],[5000,100,'white']]
 if(mode==='tx')return [[0,650,'blue']]
 // Space flashes out to avoid rapid strobing. Duration is explicitly labelled in the UI.
 return [[0,5000,'white'],...Array.from({length:6},(_,i)=>[5350+i*600,290,'both'])]
}
function light(color=''){
 const el=$('#content .underside.show')
 if(el)el.dataset.lit=color
}
function showPlay(){
 const el=$('.play')
 if(!el)return
 el.innerHTML=icon(anim?'pause':elapsed<0?'undo':'play')+t(anim?'pausePlay':elapsed<0?'again':elapsed?'resume':'play')
}
function resetPlayback(){
 cancelAnimationFrame(clock);anim=false;elapsed=0
 if($('.player progress')){$('.player progress').value=0;$('#led-end').textContent='';light();showPlay()}
}
function play(){
 const seq=sequence(),last=seq[seq.length-1],end=last[0]+last[1]+250
 if(anim){
  elapsed=performance.now()-started;anim=false;cancelAnimationFrame(clock);showPlay();return
 }
 started=performance.now()-Math.max(0,elapsed)
 $('#led-end').textContent=''
 anim=true;showPlay()
 function tick(){
  const now=performance.now()-started
  if(!anim||current!=='boitier')return
  const pulse=seq.find(([a,n])=>now>=a&&now<a+n)
  light(pulse?pulse[2]:'')
  $('.player progress').value=Math.min(100,100*now/end)
  if(now<end){clock=requestAnimationFrame(tick);return}
  elapsed=-1;anim=false;showPlay();$('#led-end').textContent=t('ledEnd')
 }
 tick()
}
const volt=v=>(v/100).toLocaleString(lang,{minimumFractionDigits:2,maximumFractionDigits:2})+' V'
const band=()=>gate.v<340?'low':gate.v>=360?'high':'neutral'
function gateReading(n){
 if(!gate.enabled)return
 const side=band()
 gate.count=side==='neutral'?0:Math.min(6,(side===gate.band?gate.count:0)+n)
 gate.band=side
 if(gate.count===6)gate.paused=side==='low'
 refreshGate()
}
function refreshGate(){
 const el=$('#gate')
 if(!el)return
 const reading=gate.enabled?band():'gateOff'
 el.querySelector('output').textContent=volt(gate.v)
 const range=el.querySelector('input[type=range]')
 range.setAttribute('aria-valuetext',volt(gate.v))
 range.style.setProperty('--pos',(gate.v-310)*100/80+'%')
 el.querySelector('fieldset').disabled=!gate.enabled
 el.querySelector('.switch span').textContent=t(gate.enabled?'on':'off')
 el.querySelector('.gate-state').classList.toggle('paused',gate.paused)
 el.querySelector('.gate-state h3').textContent=t(gate.paused?'waiting':'sending')
 el.querySelector('.gate-state p').textContent=t(reading)
 el.querySelector('.gate-counter').textContent=gate.count+' / 6'
 el.querySelectorAll('.bars i').forEach((el,i)=>el.classList.toggle('filled',i<gate.count))
 el.querySelector('.gate-extra').hidden=!gate.paused
}
let pictureScale=1
function magnify(multiplier){
 const view=$('.picture-scroll'),frame=$('.picture-detail')
 const x=(view.scrollLeft+view.clientWidth/2)/view.scrollWidth
 const y=(view.scrollTop+view.clientHeight/2)/view.scrollHeight
 pictureScale=Math.min(3,Math.max(1,pictureScale+multiplier))
 frame.style.width=(100*pictureScale)+'%'
 view.scrollLeft=view.scrollWidth*x-view.clientWidth/2
 view.scrollTop=view.scrollHeight*y-view.clientHeight/2
 $('.picture-zoom output').textContent=(100*pictureScale)+'%'
 $('.picture-zoom [data-action=zoom-out]').disabled=pictureScale===1
 $('.picture-zoom [data-action=zoom-in]').disabled=pictureScale===3
 $('.picture-zoom small').hidden=pictureScale===1
}
function openPicture(key){
 const name=key==='boitier'?title('boitier'):key==='solar'?'SenseCAP Solar Node P1-Pro':key==='ports'?t('usb'):key==='kit'?title('radio'):title('energie')
 const graphic=key==='boitier'?face('mark-'+marker):key==='ports'?face('ports'):'<div class="tech '+key+'">'+img(key,old[key])+'</div>'
 const note=key==='boitier'?(marker?t('light'+marker):old.face):key==='ports'?old.installCaption:key==='solar'?old.solar:old[key+'Caption']
 modal.innerHTML='<header><h2 id="picture-title">'+name+'</h2>'+controls('close',t('close'),'cross')+'</header>'+
 '<div class="picture-scroll" tabindex="0" role="region" aria-label="'+esc(name)+'"><div class="picture-detail">'+graphic+'</div></div>'+
 '<div class="picture-zoom">'+controls('zoom-out',t('zoomOut'),'minus')+'<output aria-live="polite">100%</output>'+controls('zoom-in',t('zoomIn'),'plus')+'<small>'+t('panImage')+'</small></div>'+para(note)
 document.documentElement.classList.add('in-dialog')
 modal.showModal()
 pictureScale=1
 magnify(innerWidth<660&&(key==='boitier'||key==='ports'||key==='kit')?1:0)
}
modal.addEventListener('close',()=>{document.documentElement.classList.remove('in-dialog');modal.innerHTML=''})
async function copyCommand(btn){
 const span=btn.querySelector('span')
 try{await navigator.clipboard.writeText(btn.dataset.copy);span.textContent=t('copied')}
 catch{
  const range=document.createRange()
  range.selectNodeContents(btn.previousElementSibling)
  const sel=window.getSelection()
  sel.removeAllRanges();sel.addRange(range)
  span.textContent=t('manual')
 }
}
function select(button){
 const options=button.closest('.options')
 if(!options)return
 options.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
}

function closeMenus(except) {
  for (const d of $$('.head details[open],#toc[open]')) if (d !== except) d.open = false;
  if (!except || !except.closest('#nav')) {
    toggle.setAttribute('aria-expanded','false');
    menu.classList.remove('opened');
  }
}
function filterBy(value) {
  filter = value;
  const rows = $$('.comparison');
  let category, found = 0;
  for (const item of $$('#compare-list > .category,#compare-list > .comparison')) {
    if (item.classList.contains('category')) {
      category = item;
      category.hidden = true;
      continue;
    }
    item.hidden = value !== 'all' && item.dataset.origin !== value;
    if (item.hidden) item.open = false;
    else {
      category.hidden = false;
      found++;
    }
  }
  $('.count').textContent = old.count.replace('{n}',found).replace('{total}',rows.length);
  for (const button of $$('[data-filter]')) button.setAttribute('aria-pressed',String(button.dataset.filter === value));
}
function choose(button, moving = false) {
  const d = button.dataset;
  select(button);
  if (d.way) {
    for (const el of $$('[data-path]')) {
      el.hidden = el.dataset.path !== d.way;
      el.querySelector('.land').classList.toggle('draw',!el.hidden && !moving);
    }
  }
  if (d.version) {
    version = d.version;
    for (const el of $$('[data-outcome]')) el.hidden = el.dataset.outcome !== version;
    const dest = version === 'other' ? 'comparatif' : version === 'unsure' ? 'aide' : 'boitier';
    const next = $('#modele .forward');
    next.href = '#'+dest;
    next.querySelector('.destination').textContent = title(dest);
  }
  if (d.fault) $('.effect').textContent = t('effect'+d.fault);
  if (d.filter) filterBy(d.filter);
  if (d.mode) {
    mode = d.mode;
    resetPlayback();
    for (const el of $$('.reading [data-sequence]')) el.hidden = el.dataset.sequence !== mode;
  }
  if (d.marker) {
    marker = Number(d.marker);
    $('.underside.show').className = 'underside show mark-'+marker;
    $('.key-label').textContent = t('light'+marker);
    const photo = $('.face-chart'), top = photo.getBoundingClientRect().top;
    const space = toc.getBoundingClientRect().height + $('.mast').getBoundingClientRect().height + 12;
    if (!moving && top < space && $('.key-label').getBoundingClientRect().bottom - top + space <= innerHeight)
      window.scrollBy(0,top-space);
  }
}
function readyState() {
  const ready = $$('[data-safe]').every(input => input.checked);
  $('#uf2-tool').hidden = !ready;
  $('#ready .checked').hidden = !ready;
  $('#ready .incomplete').hidden = ready;
}
function route(scroll = true) {
  if (modal.open) modal.close();
  closeMenus();
  resetPlayback();
  const key = anchor();
  const target = document.getElementById(key);
  const section = target?.closest('.chapter');
  if (section) current = section.id;
  else if (!key || key === 'guide') current = 'role';
  for (const el of $$('#content .chapter')) el.hidden = el.id !== current;
  for (const a of $$('#side a[href^="#"],#toc a[href^="#"],#nav a[href^="#"]')) {
    if (a.hash === '#'+current) a.setAttribute('aria-current','step');
    else a.removeAttribute('aria-current');
  }
  $('#toc .where').textContent = num(ids.indexOf(current)+1)+' / '+num(ids.length);
  for (const link of links.values()) link.hash = location.hash;
  const detail = target?.closest('#content details');
  if (detail) {
    if (detail.classList.contains('comparison') && detail.hidden) filterBy('all');
    detail.open = true;
  }
  if (!scroll) return;
  if (!key || key === 'top') {
    window.scrollTo(0,0);
    $('#headline').focus({preventScroll:true});
    return;
  }
  const block = detail || $('#content');
  block.scrollIntoView({block:'start',behavior:'instant'});
  (detail?.querySelector('summary') || document.getElementById(current+'-title')).focus({preventScroll:true});
}

// Keep the chapter, open explanations and demonstration settings on an explicit language switch.
function carry(link) {
  const pressed = $$('#content .options [aria-pressed=true]').map(b => Object.entries(b.dataset)[0]);
  const open = $$('#content details[open]').map(d => d.id);
  const position = $$('#content .chapter:not([hidden]) [data-ref][open]').find(el => {
    const rect = el.getBoundingClientRect();
    return rect.bottom > 120 && rect.top < innerHeight;
  });
  const point = position || $('#content');
  const data = {to:link.hreflang,hash:location.hash,time:Date.now(),pressed,open,gate,
    focus:point.id,top:point.getBoundingClientRect().top,checks:$$('[data-safe]').map(el=>el.checked)};
  try { sessionStorage.setItem(positionKey, JSON.stringify(data)); } catch {}
}
function restore() {
  let saved;
  try {
    saved = JSON.parse(sessionStorage.getItem(positionKey));
    sessionStorage.removeItem(positionKey);
  } catch { return; }
  if (!saved || saved.to !== lang || saved.hash !== location.hash || Date.now()-saved.time > 60000) return;
  for (const [k,v] of saved.pressed || []) {
    const button = $$('#content .options button').find(b => Object.hasOwn(b.dataset,k) && b.dataset[k] === v);
    if (button) choose(button,true);
  }
  for (const detail of $$('#content details[data-ref]')) detail.open = saved.open.includes(detail.id);
  if (saved.gate && Number.isInteger(saved.gate.v) && saved.gate.v >= 310 && saved.gate.v <= 390) {
    gate = saved.gate;
    $('#gate-on').checked = gate.enabled;
    $('#slider').value = gate.v;
    refreshGate();
  }
  $$('[data-safe]').forEach((el,i) => { el.checked = saved.checks[i] === true; });
  readyState();
  const focus = document.getElementById(saved.focus);
  if (saved.hash && saved.hash !== '#top' && focus && Number.isFinite(saved.top)) {
    window.scrollBy(0,focus.getBoundingClientRect().top - saved.top);
  }
}
document.addEventListener('input',e => {
  if (e.target.id === 'slider') {
    gate.v = Number(e.target.value);
    refreshGate();
  }
});
document.addEventListener('change',e => {
  if (e.target.id === 'gate-on') {
    gate = {...blankGate(),enabled:e.target.checked,v:gate.v};
    refreshGate();
  }
  if (e.target.hasAttribute('data-safe')) readyState();
});
document.addEventListener('click',e => {
  const hit = e.target;
  if (hit === modal) {
    const rect = modal.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) modal.close();
    return;
  }
  const link = hit.closest('a'), button = hit.closest('button');
  if (link?.matches('.langs a')) {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) carry(link);
    closeMenus();
    return;
  }
  if (link?.getAttribute('href')?.startsWith('#') && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
    e.preventDefault();
    if (link.hash === location.hash) route();
    else location.hash = link.hash;
    return;
  }
  if (hit.closest('.hamb')) {
    const opened = menu.classList.contains('opened');
    closeMenus();
    menu.classList.toggle('opened', !opened);
    toggle.setAttribute('aria-expanded',String(!opened));
    return;
  }
  if (!hit.closest('.head details,.mobile-toc,#nav')) closeMenus();
  if (hit.closest('.head summary,.mobile-toc>summary')) closeMenus(hit.closest('details'));
  if (!button) return;
  const d = button.dataset;
  if (d.action === 'print') return window.print();
  if (d.action === 'close') return modal.close();
  if (d.action === 'play') return play();
  if (d.action === 'zoom-in' || d.action === 'zoom-out') return magnify(d.action === 'zoom-in' ? 0.5 : -0.5);
  if (d.zoom) return openPicture(d.zoom);
  if (d.copy) return copyCommand(button);
  if (d.action === 'reset-gate') {
    gate = blankGate();
    $('#gate-on').checked = false;
    $('#slider').value = gate.v;
    refreshGate();
    return;
  }
  if (d.read) return gateReading(Number(d.read));
  if (button.closest('.options')) choose(button);
});
document.addEventListener('keydown',e => {
  if (e.key === 'Escape' && !modal.open) {
    const active = $('header details[open]>summary,.mobile-toc[open]>summary') || $('#nav.opened') && toggle;
    closeMenus();
    active?.focus({preventScroll:true});
  }
});
document.addEventListener('focusin',e => {
  if (!e.target.closest('.head,.mobile-toc,dialog')) closeMenus();
});
window.addEventListener('hashchange',() => route());
window.addEventListener('pageshow',readyState);
html.classList.add('working');
choose($('[data-way="direct"]'), true);
choose($('[data-mode="boot"]'), true);
refreshGate();
readyState();
route(false);
requestAnimationFrame(() => {
  if (location.hash) route();
  restore();
});
})();
