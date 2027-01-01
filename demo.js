'use strict';
const steps = document.querySelector('.steps');
const buttons = steps.querySelectorAll('button');
const display = document.getElementById('display');
const photo = document.querySelector('.photo');
const report = document.getElementById('report');
function showMenu(button) {
  display.src = new URL(button.dataset.screen + '.png', display.src).href;
  display.alt = button.dataset.alt;
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  report.textContent = display.alt;
}
buttons.forEach(b => b.addEventListener('click', () => showMenu(b)));
function standalone() {
  photo.parentElement.classList.add('standalone');
}
photo.addEventListener('error', standalone);
if (photo.complete && !photo.naturalWidth) standalone();
steps.hidden = false;
