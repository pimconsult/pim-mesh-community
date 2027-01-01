'use strict';
const steps = document.querySelector('.steps');
const buttons = steps.querySelectorAll('button');
const display = document.getElementById('display');
const assetRoot = new URL(".", document.currentScript.src);
const photo = document.querySelector('.photo');
const report = document.getElementById('report');
function showMenu(button) {
  display.src = new URL(button.dataset.screen + '.png', assetRoot).href;
  display.alt = button.dataset.alt;
  display.parentElement.href = display.src;
  const screen = button.dataset.screen.split('/').pop();
  const withScreen = href => {
    const target = new URL(href);
    if (screen === 'home') target.searchParams.delete('screen');
    else target.searchParams.set('screen', screen);
    return target.href;
  };
  if (location.protocol !== 'file:') history.replaceState(history.state, '', withScreen(location.href));
  document.querySelectorAll('.langs a').forEach(link => {
    link.href = withScreen(link.href);
  });
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  report.textContent = display.alt;
}
buttons.forEach(b => b.addEventListener('click', () => showMenu(b)));
function standalone() {
  photo.parentElement.classList.add('standalone');
}
photo.addEventListener('error', standalone);
if (photo.complete && !photo.naturalWidth) standalone();
const requested = new URL(location.href).searchParams.get('screen');
const selected = Array.from(buttons).find(b => b.dataset.screen.split('/').pop() === requested);
if (selected) {
  showMenu(selected);
  // Shared screens belong to the device demo below the community overview.
  if (!location.hash) document.getElementById('demo').scrollIntoView();
}
steps.hidden = false;
