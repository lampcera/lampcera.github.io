// The page takes the colour of the game you are looking at.
const root = document.documentElement, games = [...document.querySelectorAll('.game')], wide = matchMedia('(min-width:900px)');
const theme = document.querySelector('meta[name=theme-color]');
let on = null;
root.classList.add('js');

function choose(g) {
  if (!g || g === on) return;
  if (on) on.classList.remove('on');
  on = g; g.classList.add('on');
  const page = g.style.getPropertyValue('--page').trim();
  document.body.style.setProperty('--bg', page);
  document.body.style.setProperty('--ink', g.style.getPropertyValue('--text'));
  theme.content = page;
}
const shown = () => games.filter(g => !g.hidden);

// computer: point at a name, or reach it with Tab or the arrow keys
games.forEach(g => {
  const name = g.querySelector('h2 a');
  name.addEventListener('pointerenter', e => { if (wide.matches && e.pointerType === 'mouse') choose(g); });
  g.addEventListener('focusin', () => { if (wide.matches && g !== on && name.matches(':focus-visible')) choose(g); });
  // a wide touch screen has no pointer to hover with, so the first tap shows the game and the second plays it
  let touch = false;
  name.addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; });
  name.addEventListener('click', e => { if (wide.matches && touch && g !== on) { e.preventDefault(); choose(g); } });
});
addEventListener('keydown', e => {
  const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (!d || !wide.matches || e.altKey || e.ctrlKey || e.metaKey) return;
  const s = shown(), g = s[s.indexOf(on) + d];
  if (g) { e.preventDefault(); choose(g); g.querySelector('h2 a').focus(); }
});

// phone: the game nearest the middle of the screen
let waiting = false;
function look() {
  waiting = false;
  if (wide.matches) return;
  const mid = innerHeight * .5; let best = null, far = Infinity;
  for (const g of shown()) { const r = g.getBoundingClientRect(), d = r.top > mid ? r.top - mid : r.bottom < mid ? mid - r.bottom : 0; if (d < far) { far = d; best = g; } }
  choose(best);
}
const later = () => { if (!waiting) { waiting = true; requestAnimationFrame(look); } };
addEventListener('scroll', later, { passive: true });
addEventListener('resize', later);
wide.addEventListener('change', later);

document.querySelector('.kinds').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('.kinds button').forEach(x => x.setAttribute('aria-pressed', x === b));
  games.forEach(g => { g.hidden = !!b.dataset.k && g.dataset.kind !== b.dataset.k; });
  if (!on || on.hidden || !wide.matches) choose(shown()[0]);
  later();
});
choose(games[0]); later();
