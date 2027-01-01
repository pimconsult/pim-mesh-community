'use strict';
const stages = [
  [88, 274, 2, 'Passerelle · Signal faible. « Départ confirmé. »'],
  [301, 184, 0, 'Bois · Aucun message reçu à cette étape.'],
  [500, 70, 4, 'Crête · Signal fort. « On vous voit d’ici ! »']
];
const steps = document.querySelector('.steps');
const buttons = steps.querySelectorAll('button');
const point = document.getElementById('point');
const bars = document.querySelectorAll('.signal rect');
const report = document.getElementById('report');
function showStage(index) {
  const [x, y, level, label] = stages[index];
  point.style.left = (x / 600 * 100) + '%';
  point.style.top = (y / 360 * 100) + '%';
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  bars.forEach((bar, i) => bar.style.opacity = i < level ? 1 : 0.18);
  report.textContent = label;
}
buttons.forEach((button, i) => button.addEventListener('click', () => showStage(i)));
steps.hidden = false;
document.querySelector('.cta').addEventListener('click', () => {
  document.getElementById('disponibilite').open = true;
});
