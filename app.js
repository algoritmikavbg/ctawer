// Правило дня
const rules = [
  'Подача — из-за края стола, мяч подбрасывают вверх, а не крутят в руке.',
  'Партия до 11 очков, но выиграть можно только с разницей в два.',
  'При счёте 10:10 подача меняется после каждого очка.',
  'Мяч, задевший сетку при подаче и попавший на стол соперника, — переподача.',
  'Свободной рукой опираться на стол нельзя.',
];

let current = -1;
const ruleEl = document.getElementById('rule');
const btn = document.getElementById('next-rule');

if (btn && ruleEl) {
  btn.addEventListener('click', () => {
    let i = Math.floor(Math.random() * rules.length);
    if (i === current) i = (i + 1) % rules.length;
    current = i;
    ruleEl.textContent = rules[i];
  });
}