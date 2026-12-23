// ===== GAME: runs the story and drives the 3D stage =====
const $ = id => document.getElementById(id);
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem('lastsingle_' + k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('lastsingle_' + k, JSON.stringify(v)); } catch (e) {} },
};
const FRIENDS = ['tetsu', 'reiji', 'romeo', 'daigo', 'genzo'];
const portrait = id => `<img src="faces/${id}.webp" alt="" loading="lazy">`, face = id => portrait(sx(id));
// play as a guy ('m') or a girl ('f'): words, names, faces, then the bodies on the stage
const life = v => { v = v === 'f' ? 'f' : 'm'; useStory(v); if (!STAGE.ready) { SEX = v; return Promise.resolve(); } return STAGE.setSex(v); };

const GAME = (() => {
  let S = null, stack = [], mode = 'title', typing = null, timerChoice = null, fast = false;
  const log = [];
  const COIN = $('gems').querySelector('svg').outerHTML;
  const later = (fn, ms) => fast ? fn() : setTimeout(fn, ms);

  function fresh(name) {
    const stats = { dig: tune.startDig, path: tune.startPath, street: tune.startStreet, crowd: 0 };
    LOVES.forEach(k => stats[k] = tune.startLove); FRIENDS.forEach(k => stats[k] = tune.startLove);
    return { name, sex: SEX, stats, flags: {}, met: {}, tmp: {}, used: {}, seen: {}, coins: tune.coinStart, chapter: 'c1', path: 'uni', move: 'lean', main: null, rival: null, romance: null, cast: [], acts: [] };
  }
  const nm = id => id === 'you' ? S.name : (CASTINFO[id] ? CASTINFO[id].name : id);
  const sub = t => String(t).replace(/\{name\}/g, S ? S.name : 'you');
  const esc = t => sub(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  // ---------- effects of a choice ----------
  function applyFx(fx) {
    if (!fx) return;
    let best = 0, worst = 0;
    for (const k in fx) {
      const d = fx[k]; if (!d) continue;
      if (k === 'coins') { S.coins += d; bump(); toast(`+${d} lucky coins`, '#f2b632'); continue; }
      S.stats[k] = (S.stats[k] || 0) + d;
      if (k !== 'path' && k !== 'street') { best = Math.max(best, d); worst = Math.min(worst, d); }
      if (CASTINFO[k]) {
        const n = nm(k), col = CASTINFO[k].color;
        if (d >= 10) toast(`${n} loved that.`, col); else if (d >= 5) toast(`${n} liked that.`, col);
        else if (d <= -10) toast(`${n} is really hurt.`, col, true); else if (d <= -3) toast(`${n} didn't like that.`, col, true);
      } else if (k === 'dig') { if (d <= -10) toast('So embarrassing! Pride way down!', '#e5484d', true); else if (d <= -4) toast('Pride down.', '#e5484d', true); else if (d >= 10) toast('Pride way up!', '#3fbf7f'); else if (d >= 4) toast('Pride up.', '#3fbf7f'); }
      else if (k === 'path') { if (d >= 5) toast(`${PATHS[S.path].t}: going well.`, '#4f8fd6'); else if (d <= -5) toast(`${PATHS[S.path].t}: not so good.`, '#4f8fd6', true); }
      else if (k === 'street') { if (d >= 5) toast('Sunny Street likes you more.', '#ff7a4a'); else if (d <= -5) toast('Sunny Street didn\'t like that.', '#ff7a4a', true); }
      else if (k === 'crowd') toast(d >= 12 ? 'The whole street roars!' : d > 0 ? 'The crowd warms up.' : 'The crowd goes cold.', d > 0 ? '#3fbf7f' : '#e5484d', d < 0);
    }
    if (worst <= -4 && -worst >= best) SFX.play('bad'); else if (best >= 10) SFX.play('great'); else if (best >= 4) SFX.play('good');
    for (const k in S.stats) S.stats[k] = Math.max(0, Math.min(100, S.stats[k]));
    hud();
  }
  function toast(text, col, bad) {
    if (fast) return;
    const t = document.createElement('div'); t.className = 'toast' + (bad ? ' bad' : ''); t.style.borderLeftColor = col || '#fff'; t.textContent = text;
    $('toasts').appendChild(t); while ($('toasts').children.length > 3) $('toasts').firstChild.remove();
    setTimeout(() => t.classList.add('out'), 2300); setTimeout(() => t.remove(), 2800);
  }

  // ---------- stage ----------
  const MOOD_BG = { gate: 'day', room: 'night', street: 'day', streetn: 'night', yatai: 'funny', festival: 'party', sento: 'funny', bath: 'funny', campus: 'day', workshop: 'day', studio: 'night', dance: 'day', bridge: 'night', arcade: 'funny', karaoke: 'night', batting: 'funny', station: 'night', shrine: 'day', river: 'love', club: 'party', desk: 'funny', konbini: 'funny', crossing: 'love', illum: 'love', tower: 'tense', hall: 'day', concert: 'sad', hospital: 'sad', home: 'title' };
  let song = null; const tune3 = m => { song = m; if (!fast) MUSIC.play(S && S.tension ? 'tense' : m); };
  const SNOWY = () => S && S.chapter === 'c12' && ['streetn', 'bridge', 'station'].includes(S.bg);
  function setBg(id) { if (!ENV.SETS[id]) { console.error('missing set ' + id); return; } if (S && S.bg !== id) { S.moodN = 0; wipe(); } if (S) S.bg = id; if (!fast) { STAGE.setEnv(id); STAGE.setSnow(SNOWY()); } SFX.amb(id); tune3(MOOD_BG[id] || 'day'); }
  function setCast(ids) { S.cast = ids.map(id => ({ id, e: (S.cast.find(c => c.id === id) || {}).e || 'neutral' })); ids.forEach(id => { S.met[id] = true; }); if (!fast) STAGE.place(ids, S.look || ''); }
  // quick ink wipe between places
  function wipe() { if (fast) return; const w = $('wipe'); w.classList.remove('go'); void w.offsetWidth; w.classList.add('go'); }

  // ---------- script runner ----------
  function push(arr) { if (arr && arr.length) stack.push({ arr, i: 0 }); }
  function pushTarget(go) {
    if (Array.isArray(go)) return push(go);
    if (!STORY[go]) { console.error('missing scene ' + go); return; }
    if (CHAPTERS.includes(go)) return S.chapter !== go ? chapterDone(S.chapter, go) : startChapter(go, S);
    push(STORY[go]);
  }
  const prog = () => { const p = store.get('prog') || {}; p.max = p.max || 0; p.done = p.done || {}; p.snaps = p.snaps || {}; return p; };
  const saveProg = p => store.set('prog', p);
  const chIdx = id => CHAPTERS.indexOf(id), chSub = id => STORY[id][0].sub, chEra = id => STORY[id][0].era;
  const chLabel = id => 'Chapter ' + (chIdx(id) + 1);
  const clone = o => JSON.parse(JSON.stringify(o));
  const PANELS = ['walkUI', 'op', 'titleScr', 'end', 'gallery', 'chapters', 'chend', 'menu', 'setup', 'cast', 'logView', 'phone', 'card', 'choices', 'box', 'tbc'];
  const hide = (...x) => x.forEach(i => $(i).style.display = 'none');
  function startChapter(id, state) {
    const sex = state.sex || 'm'; if (sex !== SEX && !fast) { hide(...PANELS); mode = 'load'; $('loading').style.display = 'flex'; const tok = ++busy; life(sex).then(() => { $('loading').style.display = 'none'; if (tok === busy) startChapter(id, state); }, () => { $('loading').style.display = 'none'; titleScreen(); }); return; }
    if (sex !== SEX) { SEX = sex; useStory(sex); }
    S = clone(state); S.sex = sex; Object.assign(S, { chapter: id, ended: false, tmp: {}, picks: [], duel: false, tension: false, mood: '', moodN: 0, close: false, cast: [] });
    EP.reset(); timerChoice = null; typing = null; S.look = ''; if (STAGE.walkEnd) STAGE.walkEnd(); STAGE.noHero = false; busy = 0;
    const p = prog(); p.snaps[id] = clone(S); p.current = id; p.max = Math.max(p.max, chIdx(id)); saveProg(p);
    hide(...PANELS); drop(); setRain(false); setDark(false); SFX.tension(false);
    $('hud').style.display = 'flex'; hud();
    stack = []; push(STORY[id]); mode = 'busy'; run(); warm(id);
  }
  // quietly fetch the models this chapter will need next
  const warmed = new Set();
  function warm(id) { if (fast) return; const i = chIdx(id), list = [['tetsu', 'reiji', 'genzo', 'riku', 'kota'], ['romeo', 'tetsu', 'riku', 'kota'], [{ uni: 'reiji', work: 'daigo', manga: 'kuroda', host: 'romeo' }[S.path]], [...LOVES, 'daigo'], [...LOVES], ['daigo', 'safiya', 'romeo', 'imani', 'natsumi', 'reiji'], ['genzo', 'daigo', 'reiji'], [...LOVES.map(l => 'yk_' + sx(l)), 'romeo'], [S.main], ['reiji', 'genzo'], ['reiji', 'daigo', ...LOVES], [S.main, 'tetsu', 'genzo'], ['genzo', 'daigo', 'tetsu', S.romance]][i] || []; list.filter(Boolean).map(x => sx(x)).filter(x => x && SIZES['models/' + x + '.glb'] && !warmed.has(x)).reduce((p, x) => p.then(() => { warmed.add(x); return fetch('models/' + x + '.glb').then(r => r.arrayBuffer()).catch(() => {}); }), new Promise(r => setTimeout(r, 2500))); }
  function chapterDone(cur, next) {
    mode = 'chapterEnd'; stack = [];
    const p = prog(); p.done[cur] = true;
    const ns = clone(S); Object.assign(ns, { chapter: next, tmp: {}, picks: [], coins: S.coins + tune.coinChapter }); ns.stats.dig = Math.min(100, Math.max(ns.stats.dig + tune.digRest, 20));
    p.snaps[next] = ns; p.current = next; p.max = Math.max(p.max, chIdx(next)); saveProg(p);
    setRain(false); setDark(false); SFX.tension(false); EP.reset(); hide('box', 'choices', 'duel'); if (!fast) MUSIC.play('title');
    const picks = (S.picks || []).slice(-7), el = $('chend');
    el.innerHTML = `<div class="ct">${chLabel(cur)} complete</div><div class="eh">${chSub(cur)}</div>
      <div class="gemgain">${COIN}+${tune.coinChapter} lucky coin</div>
      ${picks.length ? `<div class="ecard"><small>What you did</small>${picks.map(t => `<p class="pk">${esc(t)}</p>`).join('')}</div>` : ''}
      ${TEASE[next] ? `<div class="tease"><small>Next time</small><p>${TEASE[next]}</p></div>` : ''}
      <div class="ebtns"><button class="opt" id="cNext" style="justify-content:center">Next: ${chSub(next)}</button><button class="opt ghost" id="cSel">Chapters</button></div>`;
    let shown = false; const t0 = Date.now(), tb = $('tbc');
    const reveal = () => { if (shown || mode !== 'chapterEnd') return; shown = true; tb.style.display = 'none'; el.style.display = 'flex'; el.scrollTop = 0; SFX.play('happyEnd'); };
    $('cNext').onclick = () => startChapter(next, ns); $('cSel').onclick = chapterSelect;
    if (fast) return reveal();
    tb.innerHTML = '<div class="t1">To be continued...</div>'; tb.style.display = 'flex'; SFX.play('sting');
    tb.onclick = e => { e.stopPropagation(); if (Date.now() - t0 > 600) reveal(); };
    setTimeout(reveal, 1900);
  }
  function chapterSelect() {
    const p = prog(), el = $('chapters'); let part = '';
    el.innerHTML = `<div class="eh">Chapters</div><p class="hint">Finish a chapter to unlock the next. Replay one, and your new choices carry forward.</p><div class="chl">` +
      CHAPTERS.map((id, i) => {
        const open = i <= p.max && p.snaps[id], done = p.done[id], era = chEra(id), head = era !== part ? `<div class="chp">${PARTS[part = era]}</div>` : '';
        return head + `<button class="chc ${open ? '' : 'lock'} ${done ? 'done' : ''}" data-id="${id}" ${open ? '' : 'disabled'}><span class="chn">${i + 1}</span><span class="cht"><b>${open ? chSub(id) : '???'}</b><small>${open ? (done ? 'Finished. Play again' : 'Unlocked') : 'Locked'}</small></span><span class="chi">${open ? (done ? '<i class="tick"></i>' : '<i class="play"></i>') : '<i class="pad"></i>'}</span></button>`;
      }).join('') + `</div><button class="opt ghost" id="chBack" style="width:min(520px,92vw)">Back</button>`;
    el.style.display = 'flex';
    el.querySelectorAll('.chc:not(.lock)').forEach(b => b.onclick = () => { SFX.play('click'); startChapter(b.dataset.id, prog().snaps[b.dataset.id]); });
    $('chBack').onclick = () => hide('chapters');
  }
  let guard = 0, busy = 0;
  // who has to be on set for this step
  function wants(it) { if (typeof it === 'string') { const m = it.match(/^([a-z]+)(?:\.[a-z]+)?\|/); return m && LOOKS[m[1]] && m[1] !== 'hero' ? [...S.cast.map(c => c.id), m[1]] : null; } return it && it.on ? it.on : null; }
  function run() {
    guard = 0; const tok = ++busy;
    while (true) {
      if (++guard > 5000) { console.error('story loop'); return; }
      if (S.stats.dig <= 0 && !S.ended) return gameOver();
      const top = stack[stack.length - 1];
      if (!top) return;
      if (top.i >= top.arr.length) { stack.pop(); continue; }
      const it = top.arr[top.i];
      if (!fast) { if (it && typeof it === 'object' && 'look' in it) S.look = it.look; const w = wants(it) || (it && it.title ? [] : null); if (w && !STAGE.has(w, S.look || '')) { mode = 'load'; const t0 = setTimeout(() => $('loading').style.display = 'flex', 250); STAGE.need(w, S.look || '').then(() => { clearTimeout(t0); $('loading').style.display = 'none'; if (tok === busy) run(); }, e => { console.error(e); clearTimeout(t0); $('loading').style.display = 'none'; if (tok !== busy) return; netFail(); }); return; } }
      top.i++;
      if (exec(it)) return;
    }
  }
  function netFail() { mode = 'net'; showOpts('One character didn\'t load. Check your internet, then try again.', [{ t: 'Try again' }], () => { hide('choices'); mode = 'busy'; run(); }); }
  function exec(it) {
    if (!it) return false;
    if (typeof it === 'string') {
      const m = it.match(/^([a-z]+)(?:\.([a-z]+))?\|([\s\S]*)$/);
      if (m && (m[1] === 'you' || LOOKS[m[1]])) return say(m[1], m[2] || 'neutral', m[3]);
      return say(null, null, it);
    }
    if ('look' in it) { S.look = it.look; if (S.cast.length && !it.on && !fast && STAGE.has(S.cast.map(c => c.id), S.look)) STAGE.place(S.cast.map(c => c.id), S.look); }
    if ('nohero' in it) STAGE.noHero = it.nohero;
    if (it.shake) shake();
    if (it.flash) flash(it.flash);
    if ('rain' in it) setRain(it.rain);
    if ('dark' in it) setDark(it.dark);
    if ('tension' in it) { SFX.tension(it.tension && !fast); S.tension = !!it.tension; tune3(song); }
    if (it.sfx === 'heart') { EP.hearts(S.tmp.lastWho); EP.love(); }
    if (it.sfx === 'firework' && !fast) { STAGE.firework(true); STAGE.fx.flash('white'); }
    if (it.sfx === 'sting' || it.flash === 'red') EP.drama();
    if (it.splash) EP.splash();
    if (it.title) { setBg(it.bg); setCast([]); if (it.sfx) SFX.play(it.sfx); return card(S.chapter); }
    if (it.bg) setBg(it.bg);
    if (it.on) setCast(it.on);
    if (!fast) { // staged moments
      if (it.cue) { const [p, id] = it.cue; STAGE.act(id, p); if (it.shot) STAGE.setShot(it.shot, id === 'you' ? STAGE.hero : STAGE.cast.find(c => c.id === id)); if (p === 'violin') MUSIC.play('love'); if (p === 'dance') MUSIC.play('party'); }
      if (it.kiss) { STAGE.kiss(it.kiss, true); EP.hearts(null, 14); STAGE.fx.flash('white'); MUSIC.play('love'); }
      if (it.near) { STAGE.kiss(it.near, false); MUSIC.play('love'); }
      if (it.radish) STAGE.wearOn(it.radish, 'radish', true);
    }
    if (it.set) S.flags[it.set] = true;
    if (it.fx) applyFx(it.fx);
    if (it.fn) it.fn(S);
    if (it.sfx) SFX.play(it.sfx);
    if (it.romance) S.romance = it.romance;
    EP.apply(); hud();
    if (it.when) { push(it.when(S) ? it.then : it.else); return false; }
    if (it.go) { pushTarget(it.go); return ['chapterEnd'].includes(mode) || CHAPTERS.includes(it.go); }
    if (it.text) return textMsg(it.text, it.msgs);
    if (it.ch) return choice(it.ch);
    if (it.chFn) return choice(it.chFn(S));
    if (it.evening) return evening();
    if (it.gen) { push(it.gen(S)); return false; }
    if (it.ending) return ending();
    return false;
  }

  // ---------- talking ----------
  function say(who, expr, text) {
    mode = 'say'; text = sub(text);
    const box = $('box'), tag = $('tag'); S.tmp.react = null;
    if (who && who !== 'you') {
      if (!S.cast.find(c => c.id === who)) { S.cast.push({ id: who, e: expr }); if (S.cast.length > 3) S.cast.shift(); S.met[who] = true; }
      const cc = S.cast.find(c => c.id === who);
      if (cc.e !== expr && ['shock', 'angry', 'laugh', 'blush', 'sad', 'smirk', 'love', 'dead'].includes(expr)) SFX.play({ blush: 'heart', love: 'laugh', dead: 'sad' }[expr] || expr);
      S.tmp.react = cc.e !== expr ? expr : null; cc.e = expr; if (!fast && !STAGE.cast.find(c => c.id === who)) STAGE.place(S.cast.map(c => c.id), S.look || '');
      tag.textContent = nm(who) + (CASTINFO[who].signs ? ' · signing' : ''); tag.style.background = CASTINFO[who].color; tag.style.display = 'block'; box.classList.remove('narr');
    } else if (who === 'you') { tag.textContent = S.name; tag.style.background = '#2f5fb3'; tag.style.display = 'block'; box.classList.remove('narr'); }
    else { tag.style.display = 'none'; box.classList.add('narr'); }
    log.push((who ? nm(who) + ': ' : '') + text); if (log.length > 120) log.shift();
    S.tmp.lastWho = who; typing = { full: text, shown: 0, who: who || null };
    $('text').textContent = ''; $('more').style.opacity = 0; box.style.display = 'block';
    if (!fast) { STAGE.speak(who, who === 'you' ? guess(text) : expr, text, text.length / tune.textSpeed + .15); EP.onSay(who, expr, text); }
    return true;
  }
  // the hero's lines carry no direction, so read the feeling off the words
  const guess = t => /[A-Z]{4,}.*!|\?!|!\?|^What\?/.test(t) ? 'shock' : /sorry|alone|lonely|nobody|miss you|coward/i.test(t) ? 'sad' : /love|beautiful|marry|every day|staying/i.test(t) ? 'blush' : /!/.test(t) ? 'smile' : 'neutral';
  function tickType(dt) {
    if (mode !== 'say' || !typing || typing.shown >= typing.full.length) return;
    const before = Math.floor(typing.shown); typing.shown = Math.min(typing.full.length, typing.shown + tune.textSpeed * dt);
    if (typing.who && !(CASTINFO[typing.who] || {}).signs && Math.floor(typing.shown) > before && /\w/.test(typing.full[before] || '')) SFX.blip(typing.who);
    $('text').textContent = typing.full.slice(0, Math.floor(typing.shown));
    if (typing.shown >= typing.full.length) $('more').style.opacity = 1;
  }
  function advance() {
    if (mode !== 'say') return;
    if (typing && typing.shown < typing.full.length && !fast) { typing.shown = typing.full.length; $('text').textContent = typing.full; $('more').style.opacity = 1; return; }
    SFX.play('advance'); run();
  }

  // ---------- choices ----------
  function optButton(o, i, onPick) {
    const b = document.createElement('button'), poor = o.coin && S.coins < o.coin;
    b.className = 'opt' + (o.coin ? ' prem' : '');
    b.innerHTML = `<span class="num"${o.col ? ` style="background:${o.col}"` : ''}>${i + 1}</span><span>${esc(o.t)}${o.sub || poor ? `<small>${poor ? 'Not enough lucky coins' : esc(o.sub)}</small>` : ''}</span>${o.coin ? `<span class="gcost">${COIN}${o.coin}</span>` : ''}`;
    b.disabled = !!(poor || o.off); b.onclick = () => onPick(o); return b;
  }
  function showOpts(q, opts, onPick) {
    const w = $('choices'); w.innerHTML = `<div class="q">${esc(q)}</div>`;
    opts.forEach((o, i) => w.appendChild(optButton(o, i, onPick)));
    w.style.display = 'flex'; w.scrollTop = 0; $('box').style.display = 'none'; return w;
  }
  function choice(ch) {
    mode = 'choice';
    const opts = (ch.optsFn ? ch.optsFn(S) : ch.opts).filter(o => !o.req || o.req(S)), w = showOpts(ch.q, opts, pick);
    timerChoice = null;
    if (ch.timer) {
      const bar = document.createElement('div'); bar.className = 'tbar'; bar.innerHTML = '<i></i>'; w.insertBefore(bar, w.children[1]);
      const total = ch.timer * tune.timerScale, slow = ch.opts ? ch.opts[ch.timeout || 0] : opts[ch.timeout || 0];
      timerChoice = { left: total, total, opt: opts.includes(slow) && !slow.coin ? slow : opts.find(x => !x.coin), lastSec: Math.ceil(total) };
      SFX.play('heartbeat'); $('stage').classList.add('timed');
    }
    SFX.play('pop'); if (!fast) STAGE.choice(!!ch.timer); return true;
  }
  function tickTimer(dt) {
    if (!timerChoice || mode !== 'choice') return;
    timerChoice.left -= dt;
    const sec = Math.ceil(timerChoice.left * (timerChoice.left < 3 ? 2 : 1));
    if (sec !== timerChoice.lastSec) { timerChoice.lastSec = sec; SFX.play('tick', timerChoice.left < 3); }
    const i = document.querySelector('#choices .tbar i'); if (i) i.style.width = Math.max(0, timerChoice.left / timerChoice.total * 100) + '%';
    if (timerChoice.left <= 0) { const o = timerChoice.opt; timerChoice = null; toast('Too slow!', '#e05555', true); SFX.play('buzzer'); pick(o); }
  }
  function pick(o) {
    if (mode !== 'choice') return;
    if (o.coin) { if (S.coins < o.coin) return; S.coins -= o.coin; bump(); EP.sparkle(); SFX.play('great'); }
    else if (timerChoice && timerChoice.left > timerChoice.total * 0.55 && !fast) { S.coins++; bump(); toast('Quick thinking! +1 lucky coin', '#f2b632'); }
    timerChoice = null; S.tmpClose = false; mode = 'busy'; hide('choices'); drop(); SFX.play('click');
    log.push('> ' + sub(o.t)); S.picks.push(o.t);
    if (o.set) S.flags[o.set] = true;
    if (o.fx) { for (const k in o.fx) if (CASTINFO[k]) S.met[k] = true; applyFx(o.fx); }
    if (o.fn) o.fn(S);
    hud(); push(o.then); run();
  }
  const drop = () => $('stage').classList.remove('timed');
  function card(id) {
    mode = 'card'; hide('box');
    const i = chIdx(id), first = i === 0 || chEra(CHAPTERS[i - 1]) !== chEra(id);
    $('card').innerHTML = `${first ? `<div class="cpart">${PARTS[chEra(id)]}</div>` : ''}<div class="ct">${chLabel(id)}</div><div class="cs">${chSub(id)}</div>${TEASE[id] ? `<div class="ctag">${TEASE[id]}</div>` : ''}<div class="tap">tap to continue</div>`;
    $('card').style.display = 'flex'; SFX.play('chapter'); $('chap').innerHTML = `Ch ${i + 1}<span> · ${chSub(id)}</span>`; return true;
  }
  function closeCard() { if (mode !== 'card') return; hide('card'); run(); }

  // ---------- evenings ----------
  function evening() {
    mode = 'evening'; S.cast = []; const P = EVENINGS.path[S.path], boss = { uni: 'reiji', work: 'daigo', manga: 'kuroda', host: 'romeo' }[S.path];
    const acts = [{ t: 'Text someone', sub: SEX === 'f' ? 'Get closer to him.' : 'Get closer to her.', act: textMenu, off: !LOVES.some(id => S.met[id] && nextText(id) >= 0), x: -2.5, z: 1.9, c: '#ff6a9a' }, { ...P, sub: P.d, key: 'path', x: 2.5, z: -1.2, who: S.met[boss] && boss !== 'romeo' && boss !== 'daigo' ? boss : null, c: '#5fb8ff' }, ...EVENINGS.other.map((o, i) => ({ ...o, sub: o.d, key: 'o' + i, ...[{ x: .2, z: -14.6, c: '#6fe0d8' }, { x: -2.5, z: -5.2, who: 'romeo', pose: 'smug', c: '#ffcf4a' }, { x: 2.5, z: -8.6, who: 'daigo', pose: 'hips', c: '#ff9a4a' }][i] }))].filter(o => !o.off);
    const go = o => { if (mode !== 'evening' && mode !== 'walk') return; hide('choices', 'walkUI'); if (STAGE.walkEnd) STAGE.walkEnd(); mode = 'evening'; SFX.play('click'); if (o.act) return o.act(); const n = S.seen[o.key] = (S.seen[o.key] || 0) + 1; push([o.bg ? { bg: o.bg, on: o.who ? [o.who] : [] } : { bg: { uni: 'campus', work: 'sento', manga: 'desk', host: 'club' }[S.path], on: [] }, { fx: o.fx }, o.l[(n - 1) % o.l.length]]); mode = 'busy'; run(); };
    const list = () => { hide('walkUI'); if (STAGE.walkEnd) STAGE.walkEnd(); mode = 'evening'; if (!fast) { setBg('room'); STAGE.place([], ''); } showOpts('Night falls. How do you spend it?', acts, go); if (!fast) STAGE.choice(false); };
    if (fast) { list(); return true; }
    const whos = acts.map(a => a.who).filter(Boolean); mode = 'load'; $('loading').style.display = 'flex'; wipe(); const tok = ++busy; S.bg = 'streetn'; SFX.amb('streetn'); tune3('night');
    STAGE.need(whos).then(() => STAGE.walk(acts, near => { const b = $('wGo'); if (!near) { b.style.display = 'none'; return; } b.style.display = 'flex'; b.innerHTML = `<b>${near.t}</b><small>${near.sub}</small>`; b.onclick = () => go(near); SFX.play('pop'); })).then(() => { $('loading').style.display = 'none'; if (tok !== busy) return; mode = 'walk'; hide('box'); $('wGo').style.display = 'none'; $('walkUI').style.display = 'block'; $('wList').onclick = list; $('wHint').textContent = matchMedia('(pointer:coarse)').matches ? 'Drag anywhere to walk. Go up to a glowing ring.' : 'Walk with WASD or the arrow keys. Go up to a glowing ring, then press Enter.'; }, () => { $('loading').style.display = 'none'; if (tok === busy) list(); });
    return true;
  }
  const nextText = id => TEXTS[id].findIndex((c, i) => !(S.used[id] || []).includes(i));
  function textMenu() {
    mode = 'textmenu';
    const opts = LOVES.filter(id => S.met[id]).map(id => ({ t: nextText(id) < 0 ? `${nm(id)} (asleep already)` : `Text ${nm(id)}`, id, off: nextText(id) < 0, col: CASTINFO[id].color }));
    opts.push({ t: 'Never mind', back: true });
    showOpts('Who do you text?', opts, o => { if (mode !== 'textmenu') return; hide('choices'); o.back ? evening() : chat(o.id); });
  }

  // ---------- phone ----------
  function openPhone(id) {
    mode = 'phone'; hide('box', 'choices'); $('phone').style.display = 'flex';
    $('phead').innerHTML = `<div class="av">${face(id)}</div><b>${nm(id)}</b>`; $('pbody').innerHTML = ''; $('pfoot').innerHTML = '';
  }
  const addMsg = (t, me) => { const m = document.createElement('div'); m.className = 'msg' + (me ? ' me' : ''); m.textContent = sub(t); $('pbody').appendChild(m); $('pbody').scrollTop = 1e6; SFX.play(me ? 'msgOut' : 'msgIn'); };
  const dots = () => { const m = document.createElement('div'); m.className = 'msg dots'; m.innerHTML = '<i></i><i></i><i></i>'; $('pbody').appendChild(m); $('pbody').scrollTop = 1e6; return m; };
  function feed(msgs, done) { let i = 0; const step = () => { if (i >= msgs.length) return done(); const d = dots(); later(() => { d.remove(); if (mode !== 'phone') return; addMsg(msgs[i++]); step(); }, i ? 750 : 450); }; step(); }
  function footBtn(t, cls, fn) { const b = document.createElement('button'); b.className = 'reply ' + cls; b.textContent = sub(t); b.onclick = fn; $('pfoot').appendChild(b); }
  function closePhone(after) { hide('phone'); mode = 'busy'; push(after); run(); }
  function textMsg(id, msgs) { S.met[id] = true; msgs.forEach(m => log.push(nm(id) + ' (text): ' + m)); openPhone(id); feed(msgs, () => footBtn('Put the phone away', 'done', () => closePhone())); return true; }
  function chat(id) {
    const k = nextText(id), conv = TEXTS[id][k]; (S.used[id] = S.used[id] || []).push(k); openPhone(id);
    feed(conv.msgs, () => conv.opts.forEach(o => footBtn(o.t, '', () => {
      $('pfoot').innerHTML = ''; addMsg(o.t, true); applyFx(o.fx);
      feed([o.reply], () => footBtn('Put the phone down', 'done', () => closePhone([o.reply === '...' ? `The dots appear. They vanish. They appear again. ${SEX === 'f' ? 'He' : 'She'} never does finish that message. You fall asleep smiling anyway.` : `You fall asleep with the phone on your chest.`])));
    })));
  }
  const HEART = on => `<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z" fill="${on ? '#ff5a5f' : '#e6dbe4'}" stroke="#33202e" stroke-width="1.4"/></svg>`;
  function contacts() {
    if (!S || !['say', 'choice', 'evening', 'walk'].includes(mode)) return;
    const prev = mode, held = timerChoice; timerChoice = null; mode = 'phone'; $('phone').style.display = 'flex';
    $('phead').innerHTML = '<b>Contacts</b>'; const body = $('pbody'); body.innerHTML = ''; body.scrollTop = 0;
    const ids = [...LOVES, ...FRIENDS, 'riku', 'kota', 'kuroda'].filter(id => S.met[id]);
    if (!ids.length) body.innerHTML = '<div class="msg">Nobody yet. So sad.</div>';
    ids.forEach(id => {
      const v = S.stats[id], r = document.createElement('div'); r.className = 'contact';
      const st = v == null ? '' : LOVES.includes(id) ? (v >= 75 ? "Can't stop smiling at you" : v >= 50 ? 'Something is there' : v >= 30 ? 'Likes having you around' : v >= 15 ? 'Curious about you' : 'Has met you') : id === 'reiji' ? (v >= 26 ? 'Your friend. Will deny it' : v >= 12 ? 'Doesn\'t know what to make of you' : 'Rival') : (v >= 25 ? 'Would fight for you' : 'On your side');
      r.innerHTML = `<div class="av">${face(id)}</div><div><b>${nm(id)}</b><small>${CASTINFO[id].job}</small>${st ? `<small>${st}</small>` : ''}${LOVES.includes(id) ? `<div class="hearts">${[10, 30, 50, 70, 90].map(x => HEART(v >= x)).join('')}</div>` : ''}</div>`;
      body.appendChild(r);
    });
    $('pfoot').innerHTML = ''; footBtn('Close', 'done', () => { hide('phone'); mode = prev; timerChoice = held; });
  }

  // ---------- staging: camera, bubbles, reactions, mood ----------
  const EP = (() => {
    const HEARTS = '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z" fill="#ff5d93"/><path d="M8 7.5a2.5 2.5 0 0 0-2 2.4" stroke="#ffd0e0" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>';
    const STAR = '<svg viewBox="-10 -10 20 20"><path d="M0-10 2-2 10 0 2 2 0 10-2 2-10 0-2-2z" fill="#fff8d6"/></svg>';
    const MARK = { angry: '<svg viewBox="-20 -20 40 40"><g fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"><path id="v" d="M-15-5Q-5-5-5-15M5-15Q5-5 15-5M15 5Q5 5 5 15M-5 15Q-5 5-15 5"/></g><g fill="none" stroke="#e8203c" stroke-width="5.5" stroke-linecap="round"><path d="M-15-5Q-5-5-5-15M5-15Q5-5 15-5M15 5Q5 5 5 15M-5 15Q-5 5-15 5"/></g></svg>', sweat: '<svg viewBox="0 0 30 44"><path d="M15 3Q0 28 15 40Q30 28 15 3Z" fill="#bfe8ff" stroke="#fff" stroke-width="3"/><path d="M10 26q0 6 5 8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>', huh: '<svg viewBox="0 0 50 50"><g stroke="#fff" stroke-width="12" stroke-linecap="round"><path d="M12 38L6 18M25 34V8M38 38l6-20"/></g><g stroke="#ffb31a" stroke-width="6" stroke-linecap="round"><path d="M12 38L6 18M25 34V8M38 38l6-20"/></g></svg>', note: '<svg viewBox="0 0 40 40"><path d="M14 30V8l18-4v22" fill="none" stroke="#fff" stroke-width="8"/><path d="M14 30V8l18-4v22" fill="none" stroke="#ff7ab0" stroke-width="4"/><ellipse cx="10" cy="31" rx="6" ry="4.5" fill="#ff7ab0" stroke="#fff" stroke-width="2"/><ellipse cx="28" cy="27" rx="6" ry="4.5" fill="#ff7ab0" stroke="#fff" stroke-width="2"/></svg>', ghost: '<svg viewBox="0 0 44 54"><path d="M20 50Q24 42 12 34Q2 18 20 6Q40 6 40 22Q38 38 28 42Q26 50 20 50Z" fill="#fff" opacity=".92"/><circle cx="18" cy="20" r="3" fill="#56627c"/><circle cx="29" cy="20" r="3" fill="#56627c"/><ellipse cx="24" cy="29" rx="3.5" ry="5" fill="#56627c"/></svg>' };
    function fxEl(cls, html, ms, style) { if (fast) return; const d = document.createElement('div'); d.className = 'fx ' + cls; if (style) d.style.cssText = style; d.innerHTML = html || ''; $('fxl').appendChild(d); setTimeout(() => d.remove(), ms); return d; }
    const at = who => fast ? { x: 50, y: 40 } : STAGE.screen(who || S.tmp.lastWho || (S.cast[0] || {}).id);
    function hearts(who, n = 7) { if (fast) return; setTimeout(() => { const p = at(who); for (let i = 0; i < n; i++) fxEl('heart', HEARTS, 2000, `left:calc(${p.x}% + ${Math.round(Math.random() * 190 - 95)}px);top:${(p.y + Math.random() * 12).toFixed(1)}%;animation-delay:${i * 80}ms;--dx:${Math.round(Math.random() * 80 - 40)}px;font-size:${Math.round(14 + Math.random() * 18)}px`); }, 60); }
    function sparkle(who) { const p = at(who); for (let i = 0; i < 4; i++) fxEl('spark', STAR, 1200, `left:calc(${p.x}% + ${Math.round(Math.random() * 150 - 75)}px);top:${(p.y - 4 + Math.random() * 14).toFixed(1)}%;animation-delay:${i * 110}ms`); }
    function mark(who, k) { if (fast) return; setTimeout(() => { const p = at(who), r = p.x < 62; fxEl('mark m-' + k, MARK[k], 1500, `left:calc(${p.x}% + ${r ? 58 : -100}px);top:calc(${Math.max(8, p.y)}% - 6px)`); }, 40); }
    function splash() { if (fast) return; let d = ''; for (let i = 0; i < 30; i++) d += `<i style="left:${(50 + Math.random() * 30 - 15).toFixed(1)}%;--dx:${Math.round((Math.random() * 2 - 1) * 45)}vw;--dy:${Math.round(20 + Math.random() * 65)}vh;--s:${(0.5 + Math.random() * 1.2).toFixed(2)};animation-delay:${Math.round(Math.random() * 90)}ms"></i>`; fxEl('splash', d + '<b></b>', 1500); shake(); SFX.play('whoosh'); setTimeout(() => SFX.play('gasp'), 260); }
    function apply() { const m = S && S.moodN > 0 ? S.mood : (S && S.tension ? 'tense' : ''); $('grade').className = m || ''; $('bars').classList.toggle('on', !!(S && S.tension)); }
    const setMood = (m, n) => { if (S) { S.mood = m; S.moodN = n; apply(); } };
    function onSay(who, expr, text) { if (S.moodN > 0) S.moodN--; const r = S.tmp.react, e = who === 'you' ? null : r;
      if (e === 'angry') mark(who, 'angry'); else if (e === 'shock') mark(who, 'huh'); else if ((e === 'blush' || e === 'love') && (CASTINFO[who] || {}).age < 18) sparkle(who); else if (e === 'blush' || e === 'love') { hearts(who, e === 'love' ? 9 : 5); } else if (e === 'dead') mark(who, 'ghost'); else if (e === 'laugh') mark(who, 'note'); else if (e === 'smirk') sparkle(who); else if (e === 'sad' && Math.random() < .5) mark(who, 'sweat');
      const loud = !!who && (expr === 'angry' || expr === 'shock') && (/[!！]/.test(text) || /\b[A-Z]{3,}\b/.test(text)); $('box').classList.toggle('shout', loud); if (loud) { shake(); if (/!/.test(text) && /\b[A-Z]{4,}\b/.test(text)) STAGE.fx.flash('white'); } apply(); }
    function reset() { if (S) { S.mood = ''; S.moodN = 0; } $('fxl').innerHTML = ''; if (!fast) { STAGE.setBack(''); STAGE.fx.dark(false); } apply(); }
    return { onSay, reset, apply, splash, sparkle, hearts, love: () => setMood('love', 5), drama: () => setMood('drama', 3), tense() {} };
  })();
  function bump() { const g = $('gems'); g.classList.remove('bump'); void g.offsetWidth; g.classList.add('bump'); hud(); }
  function shake() { if (fast) return; STAGE.fx.shake(1); const st = $('hudwrap'); st.classList.remove('shake'); void st.offsetWidth; st.classList.add('shake'); }
  function flash(col) { if (fast) return; if (col !== 'red') STAGE.fx.flash(col); else { const f = $('flash'); f.style.background = '#ff2a3a'; f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); } }
  function setRain(on) { $('rain').style.display = on ? 'block' : 'none'; }
  function setDark(on) { if (!fast) STAGE.fx.dark(on); }

  // ---------- endings ----------
  const collect = keys => { const g = store.get('endings') || {}; keys.forEach(k => g[k] = true); store.set('endings', g); return g; };
  const total = Object.values(ENDINGS).reduce((n, g) => n + Object.keys(g).length, 0);
  function gameOver() {
    S.ended = true; mode = 'ending'; SFX.tension(false); hide('box', 'choices', 'duel'); setDark(false);
    showEnding([['life', ENDINGS.life.dignity]], collect(['life.dignity']), true);
  }
  function ending() {
    S.ended = true; mode = 'ending'; hide('box');
    const rom = S.romance || 'single', st = S.saved ? 'saved' : 'lost', bonus = S.flags.reiji_free || S.stats.reiji >= 45;
    const p = prog(); p.done[S.chapter] = true; saveProg(p);
    showEnding([['life', ENDINGS.life[S.life]], ['love', ENDINGS.love[rom]], ['street', ENDINGS.street[st]], ...(bonus ? [['bonus', ENDINGS.bonus.reiji]] : [])], collect(['life.' + S.life, 'love.' + rom, 'street.' + st, ...(bonus ? ['bonus.reiji'] : [])]), false);
    return true;
  }
  function showEnding(parts, got, over) {
    const e = $('end'), love = !over && LOVES.includes(S.romance);
    e.innerHTML = `<div class="eh">${over ? 'Game over' : 'The end'}</div>${love ? `<div class="elove">${face(S.romance)}</div>` : ''}
      ${parts.map(([k, v]) => `<div class="ecard"><small>${END_LABEL[k]}</small><b>${v.t}</b><p>${v.d}</p></div>`).join('')}
      <div class="ecount">Endings found: ${Object.keys(got).length} of ${total}</div>
      <div class="ebtns"><button class="opt" id="eRetry" style="justify-content:center">${over ? 'Try this chapter again' : 'Pick a chapter to replay'}</button><button class="opt ghost" id="eGal">All endings</button><button class="opt ghost" id="eNew">Title screen</button></div>`;
    e.style.display = 'flex'; e.scrollTop = 0; SFX.amb(null); SFX.play(over ? 'sadEnd' : 'happyEnd'); if (!fast) MUSIC.play(over ? 'sad' : 'title');
    $('eRetry').onclick = () => over ? reload() : chapterSelect(); $('eNew').onclick = titleScreen; $('eGal').onclick = gallery;
  }
  function gallery() {
    const got = store.get('endings') || {}, g = $('gallery');
    g.innerHTML = `<div class="eh">Endings</div><div class="ecount">${Object.keys(got).length} of ${total}</div><div class="gg">${Object.entries(ENDINGS).map(([grp, o]) => Object.entries(o).map(([k, v]) => `<div class="gi ${got[grp + '.' + k] ? 'on' : ''}"><b>${got[grp + '.' + k] ? v.t : '???'}</b><small>${END_LABEL[grp]}</small></div>`).join('')).join('')}</div><button class="opt ghost" id="gClose" style="width:min(520px,92vw)">Back</button>`;
    g.style.justifyContent = 'flex-start'; g.style.display = 'flex'; g.scrollTop = 0; $('gClose').onclick = () => hide('gallery');
  }
  function castList() {
    const c = $('cast');
    c.innerHTML = `<div class="eh">The cast</div><div class="gg">${[...Object.entries(CAST_M), ...Object.entries(CAST_F).map(([k, v]) => [k + '_f', v]), ...Object.entries(CASTINFO).filter(([k]) => !CAST_M[k])].map(([id, c]) => `<div class="gi on" style="text-align:center">${portrait(id)}<b>${c.name}${c.age ? ', ' + c.age : ''}</b><small>${c.job}</small></div>`).join('')}</div><button class="opt ghost" id="caClose" style="width:min(520px,92vw)">Back</button>`;
    c.style.display = 'flex'; c.scrollTop = 0; $('caClose').onclick = () => hide('cast');
  }

  // ---------- title, menu, loop ----------
  function titleScreen() {
    mode = 'title'; S = null; stack = []; timerChoice = null; busy++; if (STAGE.walkEnd) STAGE.walkEnd(); STAGE.noHero = false;
    drop(); setRain(false); setDark(false); SFX.tension(false); hide(...PANELS, 'hud', 'duel'); SFX.amb('title'); EP.reset(); MUSIC.play('title');
    const p = prog(), has = p.current && p.snaps[p.current];
    $('tContinue').style.display = has ? 'flex' : 'none'; $('tChap').style.display = has ? '' : 'none'; $('titleScr').style.display = 'flex';
    return STAGE.titlePose();
  }
  function setup() {
    mode = 'setup'; hide('titleScr'); $('setup').style.display = 'flex'; $('nameIn').value = store.get('name') || '';
    let v = store.get('sex') || SEX, tok = 0;
    const show = () => { document.querySelectorAll('#who button').forEach(b => b.classList.toggle('on', b.dataset.v === v)); $('whoTxt').textContent = `You live in Tokyo, Japan. Today is your last day of high school. You've never had a ${v === 'f' ? 'boyfriend' : 'girlfriend'}.`; };
    const four = c => Object.keys(c).map(k => portrait(k + (c === CAST_F ? '_f' : ''))).join('');
    $('who').innerHTML = [['m', 'hero', 'Play as a guy', 'Meet four girls', CAST_M], ['f', 'hero_f', 'Play as a girl', 'Meet four guys', CAST_F]].map(([k, h, t, d, c]) => `<button data-v="${k}">${portrait(h)}<b>${t}</b><small>${d}</small><span>${four(c)}</span></button>`).join('');
    document.querySelectorAll('#who button').forEach(b => b.onclick = () => { v = b.dataset.v; store.set('sex', v); SFX.play('click'); show(); }); show();
    $('startBtn').onclick = () => { const name = $('nameIn').value.trim().slice(0, 14) || (v === 'f' ? 'Mei' : 'Jon'); store.set('name', name); store.set('sex', v); if (v === SEX) return start(name); hide('setup'); mode = 'load'; $('loading').style.display = 'flex'; life(v).then(() => { $('loading').style.display = 'none'; start(name); }, () => { $('loading').style.display = 'none'; titleScreen(); }); };
  }
  const start = name => opening(() => startChapter('c1', fresh(name)));
  // ---------- the opening, like the first minute and a half of any good series ----------
  function opening(done) {
    if (fast) return done(); const CUT = [['bridge', 'kaede', 'violin', 'love', nm('kaede'), 'too shy to talk', '#ffd36b'], ['workshop', 'safiya', 'hips', 'smile', nm('safiya'), 'hates losing', '#ff8a6b'], ['studio', 'imani', 'smug', 'smirk', nm('imani'), 'loves to tease', '#c98aff'], ['dance', 'natsumi', 'dance', 'laugh', nm('natsumi'), 'notices everything', '#5fe0d8'], ['yatai', 'tetsu', 'cheer', 'laugh', 'Tetsu', 'your best friend', '#ffcf3a'], ['tower', 'reiji', 'cross', 'neutral', 'Reiji', 'rich, perfect, lonely', '#ff5a7a']];
    mode = 'op'; hide('setup', 'box', 'hud'); const el = $('op'); el.style.display = 'block'; el.innerHTML = '<div class="opl"></div><button class="hb" id="opSkip">Skip</button>'; let i = -1, over = false, tm; const end = () => { if (over) return; over = true; clearTimeout(tm); el.style.display = 'none'; STAGE.setBack(''); done(); }; $('opSkip').onclick = e => { e.stopPropagation(); end(); };
    MUSIC.play(null); setTimeout(() => !over && MUSIC.play('op'), 60); const beat = 60 / 152 * 4 * 1000;
    const next = async () => { i++; if (over) return; if (i >= CUT.length) { STAGE.setEnv('title'); STAGE.place([]); STAGE.setShot('crane'); STAGE.fx.flash('soft'); el.querySelector('.opl').innerHTML = $('titleScr').querySelector('.logo').outerHTML; tm = setTimeout(end, beat * 2); return; }
      const [bg, id, pose, ex, name, line, col] = CUT[i]; try { await STAGE.need([id]); } catch (e) { return end(); } if (over) return; STAGE.setEnv(bg); STAGE.place([id]); const a = STAGE.cast[0]; a.enter = 0; a.root.position.copy(a.home); a.feel(ex); STAGE.act(id, pose); STAGE.setShot(i % 2 ? 'low' : 'mid', a, { side: i % 2 ? 1 : -1 }); STAGE.fx.flash('soft'); el.querySelector('.opl').innerHTML = `<div class="opn ${i % 2 ? 'r' : ''}" style="--c:${col}"><b>${name}</b><span>${line}</span></div>`; STAGE.need([(CUT[i + 1] || CUT[i])[1]]).catch(() => {}); tm = setTimeout(next, beat * 2); };
    next();
  }
  function reload() { const p = prog(), id = (S && S.chapter) || p.current; if (!id || !p.snaps[id]) return titleScreen(); startChapter(id, p.snaps[id]); }
  function hud() {
    if (!S) return;
    $('gemN').textContent = S.coins;
    const du = $('duel'); if (S.duel) { du.style.display = 'block'; const c = Math.round(S.stats.crowd); $('duelFill').style.width = c + '%'; $('duelMark').style.left = tune.winCrowd + '%'; $('crowdN').textContent = c + ' / ' + tune.winCrowd; } else du.style.display = 'none';
    const p = S.stats.dig / 100, f = $('stressFill'); f.style.width = p * 100 + '%'; f.style.background = p < .2 ? '#e5484d' : p < .4 ? '#f0a33a' : '#3fbf7f';
    $('stressLbl').textContent = 'Pride: ' + (p < .2 ? 'almost zero!' : p < .4 ? 'low' : p < .7 ? 'okay' : 'high');
  }
  const labels = () => { const v = x => x ? 'on' : 'off'; $('mMute').textContent = 'Sound effects: ' + v(SFX.opt.sound); $('mAmb').textContent = 'Background music: ' + v(SFX.opt.amb); $('sTest').textContent = 'Sound test'; $('sSay').textContent = ''; $('mBlip').textContent = 'Talking voices: ' + v(SFX.opt.blips); $('mAnime').textContent = 'Movement: ' + (CONFIG.animeFps.value > 30 ? 'smooth, like a game' : 'hand-drawn, like anime'); };
  const STEP = 1 / 60; let last = 0, acc = 0;
  function stepOnce() { if (mode === 'title') return; if ($('menu').style.display === 'flex' || $('logView').style.display === 'flex') return; tickType(STEP); tickTimer(STEP); }
  function frame(t) { const dt = Math.min(0.1, (t - last) / 1000 || 0); last = t; acc += dt; while (acc >= STEP) { stepOnce(); acc -= STEP; } if (!fast && !(['ending', 'chapterEnd'].includes(mode) && $('tbc').style.display !== 'flex')) { try { STAGE.tick(dt); } catch (e) { if (!frame.bad) { frame.bad = 1; console.error(e); } } if (dt < .1) STAGE.gauge(dt * 1000); } requestAnimationFrame(frame); }
  function press(key) {
    const go = key === 'Enter' || key === ' ';
    if (mode === 'title' && go) return setup();
    if (mode === 'setup' && key === 'Enter') return $('startBtn').click();
    if (mode === 'card' && go) return closeCard();
    if (mode === 'walk' && go && $('wGo').style.display === 'flex') return $('wGo').click();
    if (mode === 'say' && (go || key === 'ArrowRight')) return advance();
    if (['choice', 'evening', 'textmenu'].includes(mode) && /^[1-9]$/.test(key)) { const b = document.querySelectorAll('#choices button.opt')[+key - 1]; if (b && !b.disabled) b.click(); }
  }
  function init() {
    $('stage').addEventListener('click', e => { if (e.target.closest('button,#hud,#phone,#choices,.panel')) return; mode === 'card' ? closeCard() : advance(); });
    document.addEventListener('keydown', e => { if (e.target.tagName === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return; if (e.target.tagName === 'INPUT' && e.key !== 'Enter') return; press(e.key); });
    labels();
    $('tNew').onclick = setup; $('tContinue').onclick = () => { S = null; reload(); }; $('tGal').onclick = gallery; $('tChap').onclick = chapterSelect; $('tCast').onclick = castList;
    $('bPhone').onclick = contacts; $('bMenu').onclick = () => { $('menu').style.display = 'flex'; labels(); };
    [['mMute', 'sound'], ['mAmb', 'amb'], ['mBlip', 'blips']].forEach(([b, k]) => $(b).onclick = () => { SFX.set(k, !SFX.opt[k]); labels(); SFX.play('click'); if (k !== 'blips') { const m = MUSIC.cur; MUSIC.play(null); MUSIC.play(m); } });
    $('mClose').onclick = () => hide('menu'); $('mChap').onclick = () => { hide('menu'); chapterSelect(); }; $('mRestart').onclick = () => { hide('menu'); reload(); }; $('mTitle').onclick = titleScreen; $('mEnd').onclick = gallery;
    $('mLog').onclick = () => { $('logView').style.display = 'flex'; $('logBody').innerHTML = log.map(l => `<p>${l.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</p>`).join(''); $('logBody').scrollTop = 1e6; }; $('logClose').onclick = () => hide('logView');
    $('mAnime').onclick = () => { CONFIG.animeFps.value = CONFIG.animeFps.value > 30 ? 15 : 60; store.set('fps', CONFIG.animeFps.value); labels(); }; const f = store.get('fps'); if (f) CONFIG.animeFps.value = f; labels();
    [['sTest', 'sSay'], ['tSound', 'tSay']].forEach(([b, s]) => $(b).onclick = () => { SFX.test(t => { $(s).textContent = t; if (b === 'sTest') $('mMute').textContent = 'Sound effects: on'; }); });
    // walking: drag anywhere, or keys
    const W = STAGE.WALK, keys = {}, kset = () => { W.x = (keys.d || keys.arrowright ? -1 : 0) + (keys.a || keys.arrowleft ? 1 : 0); W.y = (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0); }; addEventListener('keydown', e => { if (mode === 'walk') { keys[e.key.toLowerCase()] = 1; kset(); if (e.key.startsWith('Arrow')) e.preventDefault(); } }); addEventListener('keyup', e => { delete keys[e.key.toLowerCase()]; kset(); });
    const ui = $('walkUI'), st = $('stick'); let o = null; ui.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; o = [e.clientX, e.clientY]; ui.setPointerCapture(e.pointerId); st.style.cssText = `display:block;left:${o[0]}px;top:${o[1]}px`; $('wHint').style.opacity = 0; }); ui.addEventListener('pointermove', e => { if (!o) return; let x = e.clientX - o[0], y = e.clientY - o[1]; const d = Math.hypot(x, y), m = Math.min(1, 52 / (d || 1)); x *= m; y *= m; W.x = -x / 52; W.y = -y / 52; st.firstElementChild.style.transform = `translate(${x}px,${y}px)`; }); const up = () => { o = null; W.x = W.y = 0; st.style.display = 'none'; st.firstElementChild.style.transform = ''; }; ui.addEventListener('pointerup', up); ui.addEventListener('pointercancel', up);
    // first load, with real progress
    life((prog().snaps[prog().current] || {}).sex || store.get('sex') || 'm');
    try { STAGE.init($('three')); } catch (e) { $('boot').innerHTML = '<p>This game needs 3D graphics (WebGL), and this browser has it switched off. Try another browser, or update this one.</p>'; return; }
    const first = ['kaede', 'imani', 'natsumi', 'safiya', 'hero'].map(x => SIZES['models/' + sx(x) + '.glb']).reduce((a, b) => a + b, 0); let got = 0; STAGE.setProg(n => { got += n; const p = Math.min(100, Math.round(got / first * 100)); $('bootBar').style.width = p + '%'; $('bootTxt').textContent = p < 100 ? 'Loading the cast: ' + p + '%' : 'Places, everyone...'; });
    Promise.all([titleScreen(), STAGE.load('hero')]).then(() => { STAGE.setProg(null); requestAnimationFrame(frame); setTimeout(() => { $('boot').classList.add('out'); setTimeout(() => $('boot').remove(), 600); }, 200); }, e => { console.error(e); $('bootTxt').innerHTML = 'The characters didn\'t load. Check your internet and <button class="opt" onclick="location.reload()" style="display:inline-flex;width:auto">try again</button>'; });
  }
  return { init, press, startChapter, fresh, applyFx, prog, nm, titleScreen, evening, get mode() { return mode; }, get state() { return S; }, cur: () => typing ? typing.full : '', set fast(v) { fast = v; }, step(n = 1) { for (let i = 0; i < n; i++) stepOnce(); } };
})();
window.game = GAME;
GAME.init();
