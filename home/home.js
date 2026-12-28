// Filter buttons, and the note at the end: it fills the empty space beside the last game, or takes its own row.
const games = [...document.querySelectorAll('article')], kinds = document.querySelector('.kinds'), note = document.querySelector('footer');
function fit() {
  const columns = getComputedStyle(document.querySelector('main')).gridTemplateColumns.split(' ').length;
  note.classList.toggle('row', games.filter(g => !g.hidden).length % columns === 0);
}
kinds.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  for (const x of kinds.children) x.setAttribute('aria-pressed', x === b);
  for (const g of games) g.hidden = !!b.dataset.k && g.dataset.kind !== b.dataset.k;
  fit();
});
addEventListener('resize', fit); fit();

// Dark and light theme. The choice is remembered on this device; the page starts dark.
const root = document.documentElement, theme = document.querySelector('.theme');
function show(light) {
  root.dataset.theme = light ? 'light' : 'dark';
  theme.textContent = light ? 'Dark' : 'Light';
  theme.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
  document.querySelector('meta[name=theme-color]').content = light ? '#ffe08a' : '#171a3d';
}
theme.addEventListener('click', () => {
  const light = root.dataset.theme !== 'light'; show(light);
  try { localStorage.setItem('home_theme', light ? 'light' : 'dark'); } catch (e) {}
});
show(root.dataset.theme === 'light');
