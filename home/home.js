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
