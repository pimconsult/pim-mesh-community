'use strict';
const face = document.querySelector('#face');
const blue = face.querySelector('.blue');
const white = face.querySelector('.white');
const buttons = document.querySelectorAll('[data-mode]');
const modes = {
  boot: ['Blanc et bleu pendant une seconde', 'Les deux voyants s’allument ensemble au démarrage. Choisissez « En marche » pour voir la pulsation qui suit.', [[0, 1000, 'both']]],
  live: ['Un bref éclat blanc toutes les cinq secondes', 'Le voyant 14 émet une impulsion de 100 ms à intensité réduite. La démonstration montre deux impulsions.', [[0, 100, 'white'], [5000, 100, 'white']]],
  tx: ['Bleu pendant l’émission', 'Le voyant 13 suit la transmission d’un paquet. La durée dépend du message. Cet exemple est simulé, sans émission radio.', [[0, 650, 'blue']]],
  stop: ['Maintien puis six éclats', 'Après les deux appuis courts sur PWR, le blanc reste fixe pendant les cinq secondes du troisième appui. Les deux voyants clignotent ensuite six fois.', [[0, 5000, 'white'], ...Array.from({length:6}, (_, i) => [5000 + 300*i, 150, 'both'])]]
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
  const [title, description, sequence] = modes[mode];
  buttons.forEach(button => button.setAttribute('aria-pressed', String(mode === button.dataset.mode)));
  document.querySelector('#mode').textContent = title;
  document.querySelector('#explain').textContent = description;
  face.classList.toggle('armed', mode === 'stop');
  light(sequence[0][2]);
}
buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.mode)));
document.querySelector('#play').addEventListener('click', () => {
  select(current);
  light('');
  for (const [at, duration, color] of modes[current][2]) {
    timers.push(setTimeout(() => light(color), at+220), setTimeout(() => light(''), at+duration+220));
  }
});
document.querySelector('#controls').hidden = false;
select(current);
