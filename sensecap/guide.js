'use strict';
const face = document.querySelector('#face');
const blue = face.querySelector('.blue');
const white = face.querySelector('.white');
const buttons = document.querySelectorAll('[data-mode]');
const modes = {
  boot: [[0, 1000, 'both']],
  live: [[0, 100, 'white'], [5000, 100, 'white']],
  tx: [[0, 650, 'blue']],
  stop: [[0, 5000, 'white'], ...Array.from({length:6}, (_, i) => [5000 + 300*i, 150, 'both'])]
};
let current = 'boot';
let timers = [];
function light(color) {
  blue.classList.toggle('lit', color === 'both' || color === 'blue');
  white.classList.toggle('lit', color === 'both' || color === 'white');
}
function select(mode) {
  timers.forEach(clearTimeout);
  timers = [];
  current = mode;
  const { title, note } = document.querySelector(`[data-mode="${mode}"]`).dataset;
  buttons.forEach(button => button.setAttribute('aria-pressed', String(mode === button.dataset.mode)));
  document.querySelector('#mode').textContent = title;
  document.querySelector('#explain').textContent = note;
  face.classList.toggle('armed', mode === 'stop');
  light(modes[mode][0][2]);
}
buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.mode)));
document.querySelector('#play').addEventListener('click', () => {
  select(current);
  light('');
  for (const [at, duration, color] of modes[current]) {
    timers.push(setTimeout(() => light(color), at+220), setTimeout(() => light(''), at+duration+220));
  }
});
document.querySelector('#controls').hidden = false;
select(current);
