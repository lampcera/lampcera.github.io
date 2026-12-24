// ===== ENGINE: runs the story and drives the 3D stage =====
const LIS = ['aisyah', 'meiling', 'arjun', 'daniel'];
const SCH = ['siti', 'kevin', 'priya', 'daniel'];
const UNI = ['hana', 'marcus', 'ryan', 'nurin', 'daniel'];
const PEOPLE = [...LIS, 'siti', 'kevin', 'priya', 'hana', 'marcus', 'ryan', 'nurin', 'rachel', 'vivian', 'kavi', 'mum'];
const FRIENDS = () => (typeof GAME !== 'undefined' && GAME.state && GAME.state.era === 'school') ? SCH : (typeof GAME !== 'undefined' && GAME.state && GAME.state.era === 'uni') ? UNI : LIS;
const $ = id => document.getElementById(id);
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
};

const GAME = (() => {
  let S = null;              // game state
  let stack = [];            // script stack
  let mode = 'title';        // title | setup | say | choice | phone | card | ending | evening
  let typing = null;         // {full, shown, t}
  let timerChoice = null;    // {left, total, opts, timeout}
  
  let simTime = 0, busy = 0, fast = false;
  const log = [];

  // ---------- state ----------
  function fresh(name, gender) {
    const stats = { rep: tune.startRep, boss: tune.startBoss, stress: tune.startStress, ros: 0, vin: 0 };
    PEOPLE.forEach(k => stats[k] = tune.startAffection); stats.seng = 0;
    return { name, gender, stats, flags: {}, met: {}, tmp: {}, texts: { school: { siti: [], kevin: [], priya: [], daniel: [] }, uni: { hana: [], marcus: [], ryan: [], nurin: [], daniel: [] }, office: { aisyah: [], meiling: [], arjun: [], daniel: [] } }, era: 'school', rosN: 0, chapter: 'ch1', career: null, romance: null, cast: [] };
  }
  const nm = id => id === 'you' ? S.name : (ART.C[id] ? ART.C[id].name : id);
  const sub = t => T(t).replace(/\{love\}/g, S && S.flags && S.flags.life_love ? nm(S.flags.life_love) : '').replace(/\{name\}/g, S ? S.name : 'you').replace(/\{bro\}/g, S && S.gender === 'f' ? 'Sis' : 'Bro');

  function flirtList(s) {
    return ALL_LI.filter(id => s.flags['fl_' + id] && s.stats[id] >= tune.flirtMin).sort((a, b) => s.stats[b] - s.stats[a]);
  }
  function chooseOne(s, keep, drop) {
    s.stats[keep] += 10; s.stats[drop] -= 30; delete s.flags['fl_' + drop]; delete s.flags.two_timer;
    ALL_LI.forEach(id => { if (id !== keep && id !== drop && s.flags['fl_' + id]) { delete s.flags['fl_' + id]; s.stats[id] -= 10; } });
    toast(T('{n} is relieved.', { n: nm(keep) }), ART.C[keep].color); toast(T('{n} is hurt.', { n: nm(drop) }), ART.C[drop].color);
  }
  function truthAtReview(s) {
    // the strength of your case depends on proof
  }

  // ---------- fx ----------
  function applyFx(fx) {
    if (!fx) return;
    for (const k in fx) {
      const d = fx[k]; if (!d) continue;
      S.stats[k] = (S.stats[k] || 0) + d;
      if (LIS.includes(k) || SCH.includes(k) || UNI.includes(k) || ALL_LI.includes(k) || k === 'kavi' || k === 'mum' || k === 'ros' || k === 'seng') {
        if (!S.met[k] && k !== 'ros' && k !== 'seng') continue;
        const n = nm(k), col = ART.C[k].color;
        if (d >= 8) toast(T('{n} really liked that.', { n }), col);
        else if (d >= 4) toast(T('{n} liked that.', { n }), col);
        else if (d <= -8) toast(T('{n} really didn\'t like that.', { n }), col, true);
        else if (d <= -4) toast(T('{n} didn\'t like that.', { n }), col, true);
      } else if (k === 'rep') { if (Math.abs(d) >= 4) toast(d > 0 ? 'Your reputation grew.' : 'Your reputation took a hit.', '#4f8fd6', d < 0); }
      else if (k === 'boss') { if (Math.abs(d) >= 4) toast(d > 0 ? 'Mr. Kenneth noticed.' : 'Mr. Kenneth is not impressed.', '#7b8a3a', d < 0); }
      else if (k === 'vin') { if (d >= 10) toast('Vincent won\'t forget that.', '#6e5a9e', true); }
      else if (k === 'cred') { toast(d > 0 ? (d >= 15 ? 'The room is turning your way!' : 'The room believes you.') : (d <= -15 ? 'The room turns against you!' : 'The room doubts you.'), d > 0 ? '#3fbf7f' : '#e5484d', d < 0); SFX.play(d > 0 ? 'good' : 'bad'); if (d <= -15) shake(); }
    }
    let best = 0, worst = 0;
    for (const k in fx) { if (k === 'stress' || k === 'vin' || k === 'cred') continue; best = Math.max(best, fx[k]); worst = Math.min(worst, fx[k]); }
    if (worst <= -4 && -worst >= best) SFX.play('bad'); else if (best >= 8) SFX.play('great'); else if (best >= 4) SFX.play('good');
    S.stats.stress = Math.max(0, Math.min(tune.stressMax, S.stats.stress));
    if (S.stats.cred != null) S.stats.cred = Math.max(0, Math.min(100, S.stats.cred));
    PEOPLE.forEach(k => S.stats[k] = Math.max(0, Math.min(100, S.stats[k])));
    hud();
  }
  function toast(text, col, bad) { if (fast) return;
    const t = document.createElement('div');
    t.className = 'toast' + (bad ? ' bad' : '');
    t.style.borderLeftColor = col || '#fff';
    t.textContent = T(text);
    $('toasts').appendChild(t);
    while ($('toasts').children.length > 3) $('toasts').firstChild.remove();
    setTimeout(() => t.classList.add('out'), 2300);
    setTimeout(() => t.remove(), 2800);
  }

  // ---------- stage ----------
  const lookNow = () => (S && S.look) || (S && S.era !== 'office' ? S.era : '') || '';
  const MOOD_BG = { classroom: 'day', canteen: 'funny', schoolcourt: 'party', schoolgate: 'sad', hall: 'party', lobby: 'day', office: 'day', pantry: 'funny', meeting: 'day', corridor: 'night', server: 'tense', lift: 'night', rooftop: 'tense', mamak: 'funny', street: 'love', gurney: 'love', hill: 'love', court: 'funny', ballroom: 'title', wedding: 'love', debate: 'tense', convo: 'title', campus: 'night', unihouse: 'night', lab: 'night', labflood: 'tense', cowork: 'day', room: 'night', home: 'love', ward: 'sad', busstop: 'sad', ferry: 'love', mansion: 'title', title: 'title' };
  let tense = false; const music = id => { if (!fast) MUSIC.play(id); }, bgMusic = () => music(tense ? 'tense' : MOOD_BG[S && S.bg] || 'day');
  function setBg(id) {
    if (!ENV.SETS[id]) { console.error('missing set ' + id); return; }
    const changed = S.bg !== id; S.bg = id; if (fast) return;
    if (changed) { const w = $('wipe'); w.classList.remove('go'); void w.offsetWidth; w.classList.add('go'); }
    STAGE.setEnv(id); SFX.amb(id); bgMusic();
  }
  function setCast(ids) {
    S.cast = ids.map(id => ({ id, e: (S.cast.find(c => c.id === id) || {}).e || 'neutral' }));
    ids.forEach(id => { S.met[id] = true; });
    if (!fast) STAGE.place(ids, lookNow());
  }
  // who has to be on set before this step can play
  function wants(it) {
    const cur = S.cast.map(c => c.id), add = w => w && w !== 'you' && !cur.includes(w) ? [...cur, w].slice(-3) : cur;
    if (typeof it === 'string') { const m = it.match(/^([a-z]+)(?:\.[a-z]+)?\|/); return add(m && m[1]); }
    if (!it || typeof it !== 'object') return cur; if (it.title) return [];
    if (it.on) return it.on; if (it.onFn) return it.onFn(S); if (it.sayFn) return add(it.sayFn(S)[0]); return cur;
  }

  // ---------- script runner ----------
  function push(arr) { if (arr && arr.length) stack.push({ arr, i: 0 }); }
  function pushTarget(go) {
    if (Array.isArray(go)) return push(go);
    if (!STORY[go]) { console.error('missing scene ' + go); return; }
    if (CHAPTERS.includes(go)) { if (S.chapter && S.chapter !== go) return chapterDone(S.chapter, go); return startChapter(go, S); }
    push(STORY[go]);
  }

  // ---------- chapters: unlock, replay, progress ----------
  const prog = () => { const p = store.get((window.SAVE_PREFIX || 'afterclass_') + 'prog') || {}; p.max = p.max || 0; p.done = p.done || {}; p.snaps = p.snaps || {}; return p; };
  const saveProg = p => store.set((window.SAVE_PREFIX || 'afterclass_') + 'prog', p);
  const chIdx = id => CHAPTERS.indexOf(id);
  const chSub = id => (STORY[id] && STORY[id][0] && STORY[id][0].sub) || '';
  const partLabel = e => T(e === 'school' ? 'Part One · School' : e === 'uni' ? 'Part Two · University' : e === 'life' ? 'Part Four · Five Years Later' : 'Part Three · Ten Years Later');
  const chEra = id => (STORY[id] && STORY[id][0] && STORY[id][0].era) || 'office';
  const chLabel = id => T('Chapter {n}', { n: chIdx(id) + 1 });
  const clone = o => JSON.parse(JSON.stringify(o));
  function startChapter(id, state) {
    S = clone(state); S.chapter = id; S.ended = false; S.tmp = {}; S.picks = []; S.duel = false; S.era = chEra(id);
    const p = prog(); p.snaps[id] = clone(S); p.current = id; p.max = Math.max(p.max, chIdx(id)); saveProg(p);
    timerChoice = null; ['titleScr', 'end', 'gallery', 'chapters', 'chend', 'menu', 'setup', 'box', 'choices', 'phone', 'card', 'castView', 'loading'].forEach(x => $(x).style.display = 'none');
    $('hud').style.display = 'flex'; hud();
    S.look = ''; tense = false; busy++; PEOPLE.forEach(k => { if (S.stats[k] == null) S.stats[k] = tune.startAffection; });
    stack = []; if (!fast) { const go = () => { push(STORY[id]); run(); }; prefetch(id); if (SEX !== S.gender) { mode = 'load'; const tk = busy; STAGE.setSex(S.gender).then(() => { if (tk === busy) go(); }); } else go(); } else { SEX = S.gender; push(STORY[id]); run(); }
  }
  function chapterDone(cur, next) {
    mode = 'chapterEnd'; stack = [];
    const p = prog(); p.done[cur] = true;
    const ns = clone(S); ns.chapter = next; ns.tmp = {}; ns.picks = [];
    p.snaps[next] = ns; p.current = next; p.max = Math.max(p.max, chIdx(next)); saveProg(p);
    setRain(false); setDark(false); setTense(false);
    ['box', 'choices'].forEach(x => $(x).style.display = 'none');
    const picks = (S.picks || []).slice(-8);
    const el = $('chend');
    el.innerHTML = `<div class="ct">${chLabel(cur)}</div><div class="eh">${T(chSub(cur))}</div><div class="cdone">${T('Chapter complete')}</div>
      ${picks.length ? `<div class="ecard"><small>${T('Your choices')}</small>${picks.map(t => `<p class="pk">${sub(t)}</p>`).join('')}</div>` : ''}
      <div class="ebtns"><button class="opt" id="cNext"><span>${T('Next')}: ${chLabel(next)} · ${T(chSub(next))}</span></button>
      <button class="opt ghost" id="cSel">${T('Chapter select')}</button></div>`;
    el.style.display = 'flex'; SFX.play('happyEnd');
    $('cNext').onclick = () => startChapter(next, ns);
    $('cSel').onclick = () => chapterSelect();
  }
  function chapterSelect() {
    const p = prog(); mode = mode === 'title' ? 'title' : mode;
    const el = $('chapters');
    let part = '';
    el.innerHTML = `<div class="eh">${T('Chapters')}</div><p class="hint">${T('Finish a chapter to unlock the next. Replaying a chapter carries your new choices forward.')}</p><div class="chl">` +
      CHAPTERS.map((id, i) => {
        const open = i <= p.max && p.snaps[id], done = p.done[id];
        const era = chEra(id); let head = '';
        if (era !== part) { part = era; head = `<div class="chp">${partLabel(era)}</div>`; }
        return head + `<button class="chc ${open ? '' : 'lock'} ${done ? 'done' : ''}" data-id="${id}" ${open ? '' : 'disabled'}>
          <span class="chn">${i + 1}</span><span class="cht"><b>${T(chSub(id))}</b><small>${open ? (done ? T('Completed · play again') : T('Unlocked')) : T('Locked')}</small></span>
          <span class="chi">${open ? (done ? '<i class="tick"></i>' : '<i class="play"></i>') : '<i class="pad"></i>'}</span></button>`;
      }).join('') + `</div><button class="opt ghost" id="chBack" style="justify-content:center">${T('Back')}</button>`;
    el.style.display = 'flex';
    el.querySelectorAll('.chc:not(.lock)').forEach(b => b.onclick = () => { SFX.play('click'); const pp = prog(); startChapter(b.dataset.id, pp.snaps[b.dataset.id]); });
    $('chBack').onclick = () => { el.style.display = 'none'; };
  }
  // fetch the next faces quietly, so scenes start without a wait
  let pre = 0;
  function prefetch(id) {
    if (window.OFFLINE) return; const seen = new Set(), ids = new Set(), tk = ++pre;
    const walk = (x, d) => { if (!x || d > 14) return; if (Array.isArray(x)) return x.forEach(y => walk(y, d + 1)); if (typeof x === 'string') { const m = x.match(/^([a-z]+)\.[a-z]+\|/); if (m && CASTINFO[m[1]]) ids.add(m[1]); return; } if (typeof x !== 'object') return; (Array.isArray(x.on) ? x.on : []).forEach(i => ids.add(i)); if (typeof x.go === 'string' && !CHAPTERS.includes(x.go) && !seen.has(x.go)) { seen.add(x.go); walk(STORY[x.go], d + 1); } ['then', 'else', 'opts'].forEach(k => walk(x[k], d + 1)); if (x.ch) walk(x.ch.opts, d + 1); };
    walk(STORY[id], 0); setTimeout(async () => { for (const i of ids) { if (tk !== pre) return; try { await fetch('models/' + i + '.glb').then(q => q.arrayBuffer()); } catch (e) { return; } } }, 1500);
  }
  function run() {
    while (true) {
      if (S.stats.stress >= tune.stressMax && !S.ended) return burnout();
      const top = stack[stack.length - 1];
      if (!top) return;
      if (top.i >= top.arr.length) { stack.pop(); continue; }
      const it = top.arr[top.i++];
      if (!fast) {
        const w = wants(it), lk = it && it.look != null ? it.look : it && it.title ? (it.era && it.era !== 'office' ? it.era : '') : lookNow();
        if (!STAGE.has(w, lk)) {
          top.i--; mode = 'load'; const tk = busy, t0 = setTimeout(() => { $('loading').style.display = 'grid'; }, 250), over = () => { clearTimeout(t0); $('loading').style.display = 'none'; };
          STAGE.need(w, lk).then(() => { over(); if (tk === busy) run(); }, e => { over(); console.error(e); if (tk !== busy) return; const l = $('loading'); l.style.display = 'grid'; l.innerHTML = `<button class="opt" style="width:auto">${T('Connection lost. Tap to try again.')}</button>`; l.firstChild.onclick = () => { l.style.display = 'none'; l.innerHTML = '<i></i>'; run(); }; });
          return;
        }
      }
      if (exec(it)) return;
    }
  }
  function exec(it) {
    if (it && it.era) S.era = it.era;
    if (it && typeof it === 'object') {
      if (it.title) S.look = '';
      if (it.look != null) S.look = it.look;
      if (it.title) { setRain(false); setDark(false); setTense(false); if (S.stats.stress > 30) S.stats.stress -= tune.chapterRest; hud(); }
      if (it.shake) shake();
      if (it.flash) flash(it.flash);
      if ('rain' in it) setRain(it.rain);
      if ('dark' in it) setDark(it.dark);
      if ('tension' in it) setTense(it.tension);
      if (it.duel === 'end') { S.duel = false; hud(); }
    }
    if (typeof it === 'string') {
      const m = it.match(/^([a-z]+)(?:\.([a-z]+))?\|(.*)$/s);
      if (m) return say(m[1], m[2] || 'neutral', m[3]);
      return say(null, null, it);
    }
    if (it.title) { setBg(it.bg || S.bg); setCast([]); if (!fast) STAGE.setShot('crane'); return card(S.chapter, it.sub); }
    if (it.bg) setBg(typeof it.bg === 'function' ? it.bg(S) : it.bg);
    if (it.on) setCast(it.on);
    if (it.onFn) setCast(it.onFn(S));
    if (it.set) S.flags[it.set] = true;
    if (it.fx) applyFx(it.fx);
    if (it.fn) it.fn(S);
    if (it.sfx) SFX.play(it.sfx);
    if (it.sfx === 'heart') { hearts(12); music('love'); }
    if (it.sfx === 'sting' && !fast) STAGE.fx.punch();
    if (it.sfx === 'firework' && !fast) { STAGE.fx.flash('soft'); fireT = 9; }
    if (it.cue && !fast) STAGE.act(it.cue[1], it.cue[0]);
    if (it.shot && !fast) STAGE.setShot(it.shot, STAGE.cast[0] || STAGE.hero);
    if (it.romance) S.romance = it.romance;
    if (it.when) { push(it.when(S) ? it.then : it.else); return false; }
    if (it.go) { pushTarget(it.go); return false; }
    if (it.sayFn) { const [w, e, t] = it.sayFn(S); return say(w, e, t); }
    if (it.ch) return choice(it.ch);
    if (it.chFn) return choice(it.chFn(S));
    if (it.evening) return evening(it.label);
    if (it.career) { push(careerScene()); return false; }
    if (it.romanceFn) { push(romanceScene()); return false; }
    if (it.gen) { push(it.gen(S)); return false; }
    if (it.ending) return ending();
    return false;
  }

  // ---------- say ----------
  function say(who, expr, text) {
    mode = 'say';
    const raw = text; text = sub(text);
    const box = $('box'), tag = $('tag');
    if (who && who !== 'you') {
      if (!S.cast.find(c => c.id === who)) { S.cast.push({ id: who, e: expr }); if (S.cast.length > 3) S.cast.shift(); S.met[who] = true; if (!fast) STAGE.place(S.cast.map(c => c.id), lookNow()); }
      const cc = S.cast.find(c => c.id === who);
      if (cc.e !== expr || !S.tmp.lastWho || S.tmp.lastWho !== who) { if (['shock', 'angry', 'laugh', 'blush', 'sad', 'smirk'].includes(expr) && cc.e !== expr) SFX.play(expr === 'blush' ? 'heart' : expr); }
      cc.e = expr;
      tag.textContent = nm(who); tag.style.background = ART.C[who].color; tag.style.display = 'block';
      box.classList.remove('narr');
    } else if (who === 'you') {
      tag.textContent = S.name; tag.style.background = '#2c3a4f'; tag.style.display = 'block';
      box.classList.remove('narr');
    } else {
      tag.style.display = 'none'; box.classList.add('narr');
    }
    log.push((who ? nm(who) + ': ' : '') + text); if (log.length > 80) log.shift();
    S.tmp.lastWho = who;
    typing = { full: text, shown: 0, who: who || null };
    $('text').textContent = '';
    $('more').style.opacity = 0;
    box.style.display = 'block'; box.classList.toggle('shout', !!who && (expr === 'angry' || expr === 'shock') && /!/.test(text));
    if (!fast) {
      const c1 = S.cast.length === 1 && S.cast[0].id, kiss = !who && c1 && S.era !== 'school' && ALL_LI.includes(c1) && /\b(you kiss|kisses you|kissing you|first kiss|Then you kiss|kiss anyway)\b/i.test(raw);
      if (kiss) { STAGE.kiss(c1, !['aisyah', 'nurin'].includes(c1)); hearts(16); music('love'); }
      else STAGE.speak(who, who === 'you' ? guess(raw) : expr, text, text.length / tune.textSpeed + .15);
    }
    return true;
  }
  const guess = t => /\.\.\./.test(t) ? 'sad' : /!/.test(t) ? 'angry' : 'neutral';
  function hearts(n) { if (fast) return; const f = $('fxl'); for (let i = 0; i < n; i++) { const h = document.createElement('i'); h.className = 'ht'; h.style.cssText = `left:${10 + Math.random() * 80}%;animation-delay:${Math.random() * .8}s;--s:${.5 + Math.random() * .9};--x:${(Math.random() - .5) * 90}px`; f.appendChild(h); setTimeout(() => h.remove(), 3600); } }
  function tickType(dt) {
    if (!typing || typing.shown >= typing.full.length) return;
    const before = Math.floor(typing.shown);
    typing.shown = Math.min(typing.full.length, typing.shown + tune.textSpeed * (LANG === 'zh' ? 0.45 : 1) * dt);
    if (typing.who && Math.floor(typing.shown) > before && /[\w\u4e00-\u9fff]/.test(typing.full[before] || '')) SFX.blip(typing.who);
    $('text').textContent = typing.full.slice(0, Math.floor(typing.shown));
    if (typing.shown >= typing.full.length) $('more').style.opacity = 1;
  }
  function advance() {
    if (mode !== 'say') return;
    if (typing && typing.shown < typing.full.length) { typing.shown = typing.full.length; $('text').textContent = typing.full; $('more').style.opacity = 1; return; }
    SFX.play('advance');
    run();
  }

  // ---------- choices ----------
  function choice(ch) {
    mode = 'choice';
    const opts = ch.opts.filter(o => !o.req || o.req(S));
    const wrap = $('choices'); wrap.innerHTML = '';
    const q = document.createElement('div'); q.className = 'q'; q.textContent = sub(ch.q); wrap.appendChild(q);
    opts.forEach((o, i) => {
      const b = document.createElement('button'); b.className = 'opt';
      b.innerHTML = `<span class="num">${i + 1}</span><span>${sub(o.t)}</span>`;
      b.onclick = () => pick(o);
      wrap.appendChild(b);
    });
    if (ch.timer) {
      const bar = document.createElement('div'); bar.className = 'tbar'; bar.innerHTML = '<i></i>';
      wrap.insertBefore(bar, wrap.children[1]);
      const total = ch.timer * tune.timerScale;
      timerChoice = { left: total, total, opt: opts[Math.min(ch.timeout || 0, opts.length - 1)], lastSec: Math.ceil(total) };
      SFX.play('heartbeat');
    } else timerChoice = null;
    S.tmp.opts = opts;
    SFX.play('pop');
    wrap.style.display = 'flex';
    $('box').style.display = 'none'; if (!fast) STAGE.choice(!!ch.timer);
    return true;
  }
  function tickTimer(dt) {
    if (!timerChoice || mode !== 'choice') return;
    timerChoice.left -= dt;
    const sec = Math.ceil(timerChoice.left * (timerChoice.left < 3 ? 2 : 1));
    if (sec !== timerChoice.lastSec) { timerChoice.lastSec = sec; SFX.play('tick', timerChoice.left < 3); }
    const i = document.querySelector('#choices .tbar i');
    if (i) i.style.width = Math.max(0, timerChoice.left / timerChoice.total * 100) + '%';
    if (timerChoice.left <= 0) { const o = timerChoice.opt; timerChoice = null; toast(T('You hesitated too long...'), '#e05555', true); SFX.play('buzzer'); pick(o); }
  }
  function pick(o) {
    if (mode !== 'choice') return;
    timerChoice = null;
    $('choices').style.display = 'none';
    SFX.play('click');
    log.push('> ' + sub(o.t)); if (S.picks && !o.noLog) S.picks.push(o.t);
    if (o.set) S.flags[o.set] = true;
    applyFx(o.fx);
    if (o.fxFn) applyFx(o.fxFn(S));
    if (o.fn) o.fn(S);
    if (o.go) pushTarget(o.go);
    if (o.then) push(o.then);
    run();
  }

  // ---------- chapter card ----------
  function card(id, subt) {
    mode = 'card';
    $('box').style.display = 'none';
    const i = chIdx(id), first = i === 0 || chEra(CHAPTERS[i - 1]) !== chEra(id);
    const part = first ? `<div class="cpart">${partLabel(chEra(id))}</div>` : '';
    const c = $('card'); c.innerHTML = `${part}<div class="ct">${chLabel(id)}</div><div class="cs">${T(subt || '')}</div><div class="tap">${T('tap to continue')}</div>`;
    c.style.display = 'flex'; SFX.play('chapter');
    $('chap').innerHTML = `<small>${chLabel(id)}</small>${T(subt || '')}`;
    return true;
  }
  function closeCard() { if (mode !== 'card') return; $('card').style.display = 'none'; run(); }

  // ---------- evening ----------
  function evening(label) {
    mode = 'evening';
    setBg('room'); setCast([]); if (!fast && STAGE.hero) STAGE.eveningShot(); music('night');
    $('box').style.display = 'none';
    const opts = [
      { t: S.era !== 'office' ? 'Text a friend' : 'Text someone', d: S.era !== 'office' ? 'Get closer to a friend' : 'Get closer to someone', act: () => textMenu() },
    ];
    if (S.era === 'school') opts.push(
      { t: 'Late-night revision', d: 'Better grades. Tiring.', act: () => quick('Three hours of past-year papers under your desk lamp. Your mum brings you Milo at midnight.', { rep: tune.otRep, stress: tune.otStress }) },
      { t: 'Tuition class', d: 'Grades up a little. A bit tiring.', act: () => quick('Two hours at the tuition centre in Bayan Baru. The teacher is strict. The air-con is freezing. You learn things.', { rep: tune.studyRep, stress: tune.studyStress }) },
      { t: 'Play football at the park', d: 'Clear your head. Stress down.', act: () => quick('Sweat, shouting, and a ball in the drain twice. You feel 17 again. Wait, you are 17.', { stress: tune.jogStress }) },
    );
    else if (S.era === 'uni') opts.push(
      { t: 'Library until closing', d: 'Better grades. Tiring.', act: () => quick('The 24-hour library smells like instant coffee and panic. You finish two assignments and one existential crisis.', { rep: tune.otRep, stress: tune.otStress }) },
      { t: 'Part-time shift at the café', d: 'Pocket money and people skills. A bit tiring.', act: () => quick('Four hours of latte art and complaining customers. You get tips and a free croissant.', { rep: tune.studyRep, stress: tune.studyStress }) },
      { t: 'Mamak with the housemates', d: 'Laugh it off. Stress down.', act: () => quick('Roti canai at 1 a.m. with Hana and Marcus. Hana does impressions of every lecturer. Marcus laughs so hard he chokes on his teh ais.', { stress: tune.jogStress }) },
    );
    else {
      opts.push(
        { t: 'Work late', d: 'Reputation and boss trust up. Very tiring.', act: () => quick('You stay until 10 p.m. finishing client slides. Kenneth sees your name on the late-night log.', { rep: tune.otRep, boss: tune.otBoss, stress: tune.otStress }) },
        { t: 'Jog along the Esplanade', d: 'Clear your head. Stress down.', act: () => quick('Sea breeze, sunset, and your favourite playlist. You feel human again.', { stress: tune.jogStress }) },
        { t: 'Take an online course', d: 'Reputation up. A bit tiring.', act: () => quick('Two hours of a project management course. Your brain hurts in a good way.', { rep: tune.studyRep, stress: tune.studyStress }) },
      );
      if (S.met.ros) opts.push({ t: 'Supper with Kak Ros', d: 'Hear the latest office gossip.', act: () => supper() });
    }
    if (window.EXTRA_EVENING) window.EXTRA_EVENING(S).forEach(o => opts.push({ t: o.t, d: o.d, act: () => { push(o.lines); run(); } }));
    const wrap = $('choices'); wrap.innerHTML = '';
    const q = document.createElement('div'); q.className = 'q'; q.textContent = T(label || 'Night falls. How do you spend your evening?'); wrap.appendChild(q);
    opts.forEach((o, i) => {
      const b = document.createElement('button'); b.className = 'opt';
      b.innerHTML = `<span class="num">${i + 1}</span><span>${T(o.t)}<small>${T(o.d)}</small></span>`;
      b.onclick = () => { if (mode !== 'evening') return; wrap.style.display = 'none'; SFX.play('click'); o.act(); };
      wrap.appendChild(b);
    });
    wrap.style.display = 'flex';
    return true;
  }
  function quick(line, fx) {
    push([{ fx }, line]); run();
  }
  function supper() {
    const n = S.rosN++;
    const lines = [{ bg: 'mamak', on: ['ros'], fx: { ros: tune.supperRos, stress: tune.supperStress } }];
    const pool = ROS_SUPPER[Math.min(n, ROS_SUPPER.length - 1)];
    pool.forEach(l => {
      if (l === '__hint__') {
        const top = LIS.filter(id => S.met[id]).sort((a, b) => S.stats[b] - S.stats[a])[0];
        if (top && S.stats[top] >= 30) lines.push('ros.smirk|' + T('And adik... I see how {n} looks at you. Don\'t pretend you don\'t know.', { n: nm(top) }));
        else lines.push('ros.laugh|Your love life is so quiet, adik. Even I have nothing to report. Very sad.');
      } else lines.push(l);
    });
    if (n === 1 && S.flags.own_file) lines.push({ set: 'evidence' }, 'Version history. Your QA spreadsheet is on the shared drive, under your login. You quietly ask IT for a copy of the log.');
    if (n === 0) lines.push({ set: 'knows_vin' });
    lines.push('You get home past midnight, full of teh tarik and secrets.');
    push(lines); run();
  }
  function textMenu() {
    mode = 'choice';
    const opts = (S.era === 'school' ? SCH : S.era === 'uni' ? [...UNI, 'mum'] : [...LIS, 'vivian', 'kavi']).filter(id => S.met[id]).map(id => {
      const off = nextText(id) < 0;
      return { t: off ? T('{n} (asleep already)', { n: nm(id) }) : T('Text {n}', { n: nm(id) }), id, off };
    });
    const wrap = $('choices'); wrap.innerHTML = '';
    const q = document.createElement('div'); q.className = 'q'; q.textContent = T('Who do you text?'); wrap.appendChild(q);
    opts.forEach((o, i) => {
      const b = document.createElement('button'); b.className = 'opt'; b.disabled = o.off;
      b.innerHTML = `<span class="num" style="background:${ART.C[o.id].color}">${i + 1}</span><span>${o.t}</span>`;
      b.onclick = () => { wrap.style.display = 'none'; openChat(o.id); };
      wrap.appendChild(b);
    });
    const back = document.createElement('button'); back.className = 'opt ghost'; back.textContent = T('Never mind');
    back.onclick = () => { wrap.style.display = 'none'; evening(); };
    wrap.appendChild(back);
    wrap.style.display = 'flex';
  }

  // ---------- phone chat ----------
  const pool = () => S.era === 'school' ? TEXTS_SCHOOL : S.era === 'uni' ? TEXTS_UNI : TEXTS;
  function nextText(id) { if (!S.texts[S.era]) S.texts[S.era] = {}; const used = S.texts[S.era][id] || (S.texts[S.era][id] = []); return pool()[id].findIndex((c, i) => !used.includes(i) && (!c.req || c.req(S))); }
  const wait = (f, ms) => fast ? f() : setTimeout(f, ms);
  function openChat(id) {
    mode = 'phone';
    const k = nextText(id); S.texts[S.era][id].push(k);
    const conv = pool()[id][k];
    const ph = $('phone'); ph.style.display = 'flex';
    $('phead').innerHTML = `<div class="av">${ART.portrait(id, 'smile')}</div><b>${nm(id)}</b>`;
    const body = $('pbody'); body.innerHTML = ''; $('pfoot').innerHTML = '';
    let i = 0;
    const addMsg = (t, me) => { const m = document.createElement('div'); m.className = 'msg' + (me ? ' me' : ''); m.textContent = sub(t); body.appendChild(m); body.scrollTop = 1e6; SFX.play(me ? 'msgOut' : 'msgIn'); };
    const typingDots = () => { SFX.play('typing'); const m = document.createElement('div'); m.className = 'msg dots'; m.innerHTML = '<i></i><i></i><i></i>'; body.appendChild(m); body.scrollTop = 1e6; return m; };
    const step = () => {
      if (i < conv.msgs.length) { const d = typingDots(); wait(() => { d.remove(); addMsg(conv.msgs[i++]); step(); }, 650); return; }
      const f = $('pfoot');
      conv.opts.forEach(o => {
        const b = document.createElement('button'); b.className = 'reply'; b.textContent = sub(o.t);
        b.onclick = () => {
          f.innerHTML = ''; addMsg(o.t, true);
          if (o.set) S.flags[o.set] = true;
          applyFx(o.fx);
          const d = typingDots();
          wait(() => {
            d.remove(); addMsg(o.reply);
            const done = document.createElement('button'); done.className = 'reply done'; done.textContent = T(o.after ? 'Grab your keys' : 'Put the phone down');
            done.onclick = () => { ph.style.display = 'none'; mode = 'say'; push(o.after || ['You fall asleep with the phone on your chest.']); run(); };
            f.appendChild(done);
          }, 900);
        };
        f.appendChild(b);
      });
    };
    step();
  }

  // ---------- contacts ----------
  function band(v) {
    return T(band0(v));
  }
  function band0(v) {
    if (S.era !== 'office') { if (v < 15) return S.era === 'uni' ? 'Housemate' : 'Classmate'; if (v < 30) return 'Friend'; if (v < 50) return 'Good friend'; return 'Best friend'; }
    if (v < 15) return 'Stranger'; if (v < 30) return 'Colleague'; if (v < 45) return 'Friendly';
    if (v < 60) return 'Close'; if (v < 75) return 'Something is there'; return 'Can\'t stop thinking about you';
  }
  function contacts() {
    if (!S || mode === 'title' || mode === 'setup' || mode === 'ending') return;
    const ph = $('phone'); ph.style.display = 'flex';
    $('phead').innerHTML = '<b>' + T('Contacts') + '</b>';
    const body = $('pbody'); body.innerHTML = '';
    const ids = (S.era === 'school' ? [...SCH, 'vincent', 'seng', 'puanlim', 'mum'] : S.era === 'uni' ? [...UNI, 'vincent', 'farah', 'mum'] : [...LIS, 'rachel', 'vivian', 'kavi', 'vincent', 'ros', 'kenneth', 'melissa', 'datoong', 'sharifah']).filter(id => S.met[id]);
    if (!ids.length) body.innerHTML = '<div class="msg">' + T('Nobody here yet.') + '</div>';
    ids.forEach(id => {
      let st;
      if (LIS.includes(id) || SCH.includes(id) || UNI.includes(id) || ['rachel', 'vivian', 'kavi'].includes(id)) st = band(S.stats[id]) + (S.era === 'office' && S.flags['fl_' + id] ? ' · ' + T('flirting') : '');
      else if (id === 'vincent') st = S.flags.allied_vin ? (S.flags.spy ? 'Thinks you\'re his ally' : 'Your ally (?)') : S.stats.vin >= 25 ? 'Sees you as a threat' : S.stats.vin >= 10 ? 'Watching you' : 'Thinks you\'re harmless';
      else if (id === 'seng') st = S.stats.seng >= 8 ? 'Gives you extra egg' : 'Knows your order';
      else if (id === 'melissa') st = S.flags.sold_out ? 'You owe her' : S.flags.melissa_rec ? 'Doesn\'t know you recorded her' : 'Wants something from you';
      else if (id === 'sharifah') st = 'Chair of the board';
      else if (id === 'datoong') st = 'Vincent\'s father'; else if (id === 'puanlim') st = 'Knows you did not do the reading'; else if (id === 'farah') st = 'The nurse from Ward 7'; else if (id === 'mum') st = 'Always asking if you have eaten';
      else if (id === 'ros') st = S.stats.ros >= 15 ? 'Your gossip ally' : S.stats.ros >= 5 ? 'Likes you' : 'Neutral';
      else st = (S.stats.rep + S.stats.boss) >= tune.teamLeadScore ? 'Impressed with you' : (S.stats.boss >= 40 ? 'Thinks you\'re promising' : 'Hasn\'t decided about you');
      const r = document.createElement('div'); r.className = 'contact';
      r.innerHTML = `<div class="av">${ART.portrait(id, 'neutral')}</div><div><b>${nm(id)}</b><small>${T(st)}</small></div>`;
      body.appendChild(r);
    });
    const f = $('pfoot'); f.innerHTML = '';
    const b = document.createElement('button'); b.className = 'reply done'; b.textContent = T('Close');
    const prev = mode;
    b.onclick = () => { ph.style.display = 'none'; mode = prev; };
    mode = 'phone'; f.appendChild(b);
  }

  // ---------- screen effects ----------
  function shake() { if (fast) return; STAGE.fx.shake(1); const st = $('hudwrap'); st.classList.remove('shake'); void st.offsetWidth; st.classList.add('shake'); }
  function flash(col) { if (fast) return; if (col !== 'red') return STAGE.fx.flash(col); const f = $('flash'); f.style.background = '#ff2a3a'; f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); }
  function setRain(on) { if (S) S.rain = !!on; $('rain').style.display = on ? 'block' : 'none'; }
  function setDark(on) { if (S) S.dark = !!on; $('dark').style.display = on ? 'block' : 'none'; if (!fast) STAGE.fx.dark(on); }
  function setTense(on) { if (tense === !!on) return; tense = !!on; if (S && S.bg) bgMusic(); }
  let fireT = 0;

  // ---------- the villain's leverage ----------
  function topLI(s) { const c = LIS.filter(id => s.met[id]).sort((a, b) => s.stats[b] - s.stats[a]); return c[0] || 'daniel'; }
  const ATTACKS = [
    { f: 'sold_out', a: 'And they took Kestrel\'s money too! Eighty thousand ringgit! Ask Melissa!', admit: '...I did. I took it, and I\'ll give back every sen. But I\'m not the one who built the leak. You are.', cost: -22 },
    { f: 'betrayed_daniel', a: 'They sat in that review and let their own best friend take the fall! Some friend!', admit: 'I did. And I\'ll regret it for the rest of my life. That\'s why I\'m standing up now.', cost: -8 },
    { f: 'school_suspended', a: 'Suspended in Form 5. For CHEATING. Ask anyone from 5 Sains 1!', admit: 'I was suspended. For a paper YOU put in my bag. I couldn\'t prove it then. I can prove a lot more now.', cost: -2 },
    { f: 'covered_daniel', a: 'They faked a server incident report to protect their little friend!', admit: '...Yes. I covered for a friend once. It was wrong, and I\'ll own it. But it\'s nothing next to what you did.', cost: -8 },
    { f: 'id_error', a: 'On their FIRST DAY, they sent one client\'s secret prices to another client!', admit: 'I did. I reported it myself, and I\'ve checked every file twice since. Have you ever admitted a single mistake?', cost: -5 },
    { f: 'two_timer', a: 'Ask them who they\'re dating. Go on. Ask BOTH of them.', admit: 'My love life isn\'t on trial tonight. Your data theft is.', cost: -4 },
    { f: 'allied_vin', a: 'Two weeks ago, on the rooftop, they promised to back me! They\'re a liar!', admit: 'I did say that. Because you were blackmailing me.', cost: -6 },
    { f: 'client_affair', a: 'Ask them how they REALLY kept the bank account! I have photos from the bank car park!', admit: 'Rachel and I care about each other. That is not a crime. The work stands on its own. Yours never did.', cost: -6 },
    { f: 'sided_vin', a: 'They sided with ME against Aisyah! In front of the whole team!', admit: 'I did. I was scared of you. I\'m not anymore.', cost: -5 },
  ];
  function leverage(s) {
    const lines = { school_suspended: 'The suspension in Form 5.', covered_daniel: 'That fake server report you wrote for Daniel.', id_error: 'The pricing file you sent on day one.', two_timer: 'How many people you\'re seeing at the same time.', sided_vin: 'How fast you threw Aisyah under the bus.', client_affair: 'The photos from the bank car park.', affair_seen: 'Villa 14 in Langkawi.' };
    const have = Object.keys(lines).filter(k => s.flags[k]).map(k => lines[k]);
    if (!have.length) return T('I have a folder on you. Not much in it yet. But I\'m very good at making things look worse than they are.');
    return [T('I have a folder on you.'), ...have.slice(0, 2).map(t => T(t))].join(LANG === 'zh' ? '' : ' ');
  }
  const CARDS = [
    { f: 'photo', t: 'Show the cafe photos: Vincent, Melissa and an envelope.', v: 12, line: 'Three photos on the big screen. Vincent. Melissa. A thick brown envelope sliding across the table. Someone at table four whispers "Kestrel".' },
    { f: 'daniel_logs', t: 'Show Daniel\'s login screenshots: every night login came from Vincent\'s desk.', v: 14, line: 'Night after night. Daniel\'s account, logging in at 2 a.m. From one desk. Vincent\'s.' },
    { f: 'melissa_rec', t: 'Play the lobby recording: Kestrel\'s Melissa naming him.', v: 22, line: 'Melissa\'s voice fills the room: "Your colleague Vincent has been very happy with our arrangement." At the front table, Datin Sharifah puts down her fork.' },
    { f: 'recording', t: 'Play the rooftop recording.', v: 26, line: 'You hold up your phone. Vincent\'s own voice fills the ballroom: "Back me, or HR gets everything."' },
    { f: 'kestrel', t: 'Show the trace: the stolen data went to Kestrel Tech.', v: 24, line: 'You put the trace on the big screen behind the stage. Kestrel Tech. Vincent\'s account. Three logins. The room goes silent.' },
    { f: 'vin_log', t: 'Show the server log: his account inside the bank\'s server at midnight.', v: 16, line: 'The screenshot goes up on the screen. 00:04. Admin access. Vincent Ong.' },
    { f: 'vin_slip', t: 'The test login on launch day was created by his account.', v: 15, line: 'Aisyah nods. She checked it herself. Two weeks before launch. Vincent\'s account.' },
    { f: 'viv_file', t: 'Open the red account book from Dato\' Ong\'s house.', v: 24, line: 'You put the red book on the table in front of the board. Kestrel. Dates. Payments. At table two, an old man stops eating.' },
    { f: 'kavi_log', t: 'Show the printer log: eleven client lists, eleven nights.', v: 12, line: 'Eleven lines on the big screen. Eleven at night. From the back, Kavi whispers, "I saved it twice."' },
    { f: 'evidence', t: 'Show the shared drive history: he stole my project tracker.', v: 13, line: 'Every edit, under your name. His name typed onto the cover the night before the audit.' },
  ];
  function attackRound(n) {
    return [{ gen: s => {
      const used = s.tmp.usedA || (s.tmp.usedA = []);
      const atk = ATTACKS.find(a => s.flags[a.f] && !used.includes(a.f));
      if (atk) used.push(atk.f);
      const a = atk || { a: n === 1 ? 'This is jealousy. Pure jealousy! They\'ve hated me since SCHOOL.' : 'Look at them! No proof! Just a sad little grudge!', generic: true };
      return [
        { on: ['vincent'] },
        { shake: !!atk },
        `vincent.angry|${a.a}`,
        { sfx: 'gasp' },
        { ch: { q: 'Every face in the ballroom turns to you.', timer: 10, timeout: a.generic ? 1 : 2, opts: a.generic ? [
          { t: 'Stay calm. "Then why are your hands shaking, Vincent?"', fx: { cred: 7 } },
          { t: 'Shout back at him.', fx: { cred: -6 }, then: ['You lose your temper. A few people wince.'] },
        ] : [
          { t: 'Admit it, honestly.', fx: { cred: a.cost }, then: ['you|' + a.admit, 'A few people nod. Honesty lands differently in a room this quiet.'] },
          { t: 'Deny it.', fx: { cred: -18 }, then: ['vincent.smirk|Deny it? I have the proof right here.', 'He holds up his phone. It\'s true, and now everyone knows you lied about it.'] },
          { t: 'Freeze.', fx: { cred: -10 }, then: ['Your mouth opens. Nothing comes out.'] },
        ] } },
      ];
    } }];
  }
  function cardRound() {
    return [{ gen: s => {
      const used = s.tmp.usedC || (s.tmp.usedC = []);
      const avail = CARDS.filter(c => s.flags[c.f] && !used.includes(c.f));
      const opts = avail.map(c => ({ t: c.t, fn: st => used.push(c.f), fx: { cred: c.v }, then: [c.line, { sfx: c.v >= 20 ? 'sting' : 'good', flash: c.v >= 20 ? 'white' : undefined }] }));
      opts.push({ t: 'Appeal to the room. "Ask yourselves why he\'s this scared."', fx: { cred: 5 } });
      return [{ on: ['vincent'] }, { ch: { q: avail.length ? 'Your move. Play your evidence.' : 'You have no proof to show. Only words.', timer: 12, timeout: opts.length - 1, opts } }];
    } }];
  }
  function alliesRound() {
    return [{ gen: s => {
      const out = [];
      const add = (cond, id, line, v) => { if (cond) out.push({ on: [id] }, `${id}.angry|${line}`, { fx: { cred: v } }); };
      add(s.stats.aisyah >= 50, 'aisyah', 'He lied to me about that checklist. Then he tried to pin it on Daniel. I\'m done being quiet. Everything {name} says is true.', 10);
      add(!s.flags.betrayed_daniel && (s.stats.daniel >= 50 || (s.flags.kestrel && s.stats.daniel >= 35)), 'daniel', 'He got me suspended for HIS login. I was in that server room. I watched the data walk out the door. {name} is telling the truth!', 10);
      add(s.stats.ros >= 15, 'ros', 'Walls got ears! Ten years I watch this boy! TEN YEARS!', 8);
      add(s.stats.meiling >= 50, 'meiling', 'I saw him at a cafe in Bayan Baru. With Kestrel\'s CEO. I drew it. I always draw everything.', 8);
      add(s.stats.arjun >= 50, 'arjun', 'Kestrel\'s sales guy bragged to me last month that they had "a friend inside Northlight". I didn\'t want to believe it.', 8);
      add(s.flags.viv_knows && s.stats.vivian >= 35, 'vivian', 'My name is Vivian Ong. I\'m his sister. I checked every page. {name} is telling the truth.', 11);
      add(s.stats.kavi >= 30, 'kavi', 'I\'m only the intern! But he told me "no need to check" and then he told everybody it was ME!', 6);
      if (!out.length) return ['You look around for a friendly face. Nobody stands up. You\'re on your own.', { fx: { cred: -4 } }];
      return ['A chair scrapes back. Then another.', { sfx: 'applause' }, ...out];
    } }];
  }
  // the other way to win: he says it himself
  const TRUCE = [
    'vincent.shock|...',
    'You hold out the microphone. It stays in the air for a very long time. Then he takes it.',
    'vincent.sad|My name is Vincent Ong. I opened the door for Kestrel. I blamed Daniel for it. Nobody forced me.',
    { on: ['datoong', 'vincent'], sfx: 'gasp', shake: true },
    'datoong.angry|Sit down, Vincent. SIT DOWN.',
    'vincent.neutral|No, Pa.',
    'It\'s the smallest word in the room. You can hear it hit the walls.',
    W(s => s.met.vivian, [{ on: ['vivian', 'vincent'] }, 'Vivian walks up and stands next to him. She puts a paper crane in his jacket pocket.']),
    { on: ['sharifah'] },
    'sharifah.neutral|Thank you, Mr. Ong. You will still answer for this. But you will answer standing up.',
    W(s => s.flags.vin_umbrella, [{ on: ['vincent'] }, 'vincent.sad|...{name}. In Form 5. The rain. I should have said thank you.']),
  ];
  function showdown(mode) {
    return [
      { fn: s => { s.duel = true; s.stats.cred = Math.max(25, Math.min(50, 35 + Math.floor((s.stats.rep + s.stats.boss - 60) / 8))); s.tmp.usedA = []; s.tmp.usedC = []; hud(); } },
      { tension: true, sfx: 'riser' },
      'The whole ballroom is watching. The board is watching. The meter on the room has started moving.',
      { on: ['sharifah'] }, 'sharifah.neutral|Go on. I\'m listening. Both of you. Choose your words carefully.',
      ...attackRound(1), ...cardRound(), ...alliesRound(), ...attackRound(2), ...cardRound(),
      { gen: s => s.stats.cred >= tune.winCred ? [
        { sfx: 'sting', flash: 'white' },
        W(st => st.flags.vin_truth, [
          { on: ['vincent'] }, 'Security is walking over. Vincent looks at the exit. You keep thinking about forty-one notebooks.',
          { ch: { q: 'You\'ve already won. What do you do with it?', timer: 14, timeout: 1, opts: [
            { t: '"Wait. Let him say it himself."', set: 'truce', then: TRUCE },
            { t: 'Let them take him.', then: [] },
          ] } },
        ]),
        W(st => !st.flags.truce, [{ on: ['sharifah'] },
        'sharifah.angry|Enough. Mr. Ong, you will leave this ballroom now. Our lawyers will call you in the morning.',
        'sharifah.angry|...Security.',
        { on: ['vincent'] }, 'vincent.shock|No. No, no, no. Boss, you can\'t...',
        { shake: true }, 'Two security guards walk him out of the ballroom. He\'s still shouting when the doors close.']),
        { sfx: 'applause' },
        { on: ['kenneth'] }, 'kenneth.smile|Ladies and gentlemen. Let me try that announcement again.',
        { fn: st => { st.career = st.flags.truce ? 'truce' : (mode === 'defend' && !(st.tmp.usedC || []).some(f => f === 'kestrel' || f === 'recording')) ? 'teamlead' : 'whistle'; } },
        'The applause is so loud that Kak Ros starts crying into the nasi lemak.',
        W(st => st.flags.daniel_suspended, [{ on: ['sharifah', 'daniel'] }, 'sharifah.smile|And you. Daniel, is it? Your suspension is cancelled. Effective now.', 'daniel.laugh|...Really? REALLY? {bro}! {bro}!!', 'He is crying. He is hugging you. He is also hugging a waiter he has never met.']),
      ] : [
        { on: ['vincent'] }, 'vincent.smile|See? Nothing. A bitter old classmate with a grudge.',
        { sfx: 'sadEnd' },
        { on: ['kenneth'] }, 'kenneth.neutral|{name}. I think you should go home. We\'ll talk on Monday.',
        { shake: true }, 'You walk out of the ballroom through a corridor of faces. Nobody follows you. Behind you, the music starts again.',
        { fn: st => { st.career = 'fired'; } },
      ] },
    ];
  }
  function climax(s) {
    const score = s.stats.rep + s.stats.boss, allied = s.flags.allied_vin && !s.flags.spy;
    if (allied) return [
      'kenneth.smile|...Vincent Ong!', { on: ['vincent'] }, { sfx: 'applause' },
      'vincent.smile|Thank you, thank you. And a special thanks to my biggest supporter. {name}, come up here!',
      'The spotlight swings onto you. Vincent holds out the microphone. His eyes say: remember the folder.',
      { ch: { q: 'The microphone is in your hand.', timer: 12, timeout: 0, opts: [
        { t: 'Smile. Say he deserves it. Keep the deal.', fn: st => { st.career = 'shadow'; }, then: ['you|...Vincent deserves this.', 'Across the room, Aisyah puts her glass down and walks out.', { sfx: 'sadEnd' }] },
        { t: 'Turn to the room and tell them the truth.', then: ['you|Actually, there\'s something everyone should know about Vincent.', { sfx: 'sting', shake: true }, 'vincent.angry|...You wouldn\'t dare.', ...showdown('attack')] },
      ] } },
    ];
    if (score >= tune.teamLeadScore) return [
      'kenneth.smile|...{name}!', { sfx: 'applause' }, 'The room erupts. Daniel screams. Kak Ros screams.',
      { on: ['vincent'] }, { sfx: 'sting', shake: true },
      'Then a chair crashes over. Vincent is on his feet.',
      'vincent.angry|This is a JOKE! Tell them! Tell them what you really are!',
      ...showdown('defend'),
    ];
    return [
      'kenneth.smile|...Vincent Ong!', { on: ['vincent'] }, { sfx: 'applause' },
      'vincent.smile|Thank you. Ten years of hard work. Honesty. Integrity. That\'s what got me here.',
      W(st => st.flags.kestrel || st.flags.recording || st.flags.vin_log, ['You can feel your phone in your pocket. Everything you need is in it.'], ['You don\'t have much. But you know the truth.']),
      { ch: { q: 'He\'s about to walk off the stage as Team Lead.', timer: 12, timeout: 1, opts: [
        { t: 'Stand up. Stop him. Now.', then: ['you|Integrity? Really, Vincent?', { sfx: 'sting', shake: true }, 'Five hundred heads turn.', 'vincent.angry|...Sit down.', 'you|No. Not this time.', ...showdown('attack')] },
        { t: 'Stay in your seat.', fn: st => { st.career = (st.flags.aisyah_tl && st.stats.aisyah >= 30) ? 'passed' : 'passed'; }, then: ['You stay in your seat. You clap. Your hands feel very far away.'] },
      ] } },
    ];
  }

  // ---------- career & romance ----------
  function careerScene() {
    const score = S.stats.rep + S.stats.boss;
    let c, lines = [];
    if (S.flags.exposed) {
      c = 'whistle';
      lines = ['kenneth.neutral|After this year\'s... events, I think the choice is clear. {name}!', 'The room erupts. Aisyah is on her feet first. Vincent is not at the dinner.'];
    } else if (S.flags.allied_vin && !S.flags.spy) {
      c = 'shadow';
      lines = ['kenneth.smile|...Vincent Ong!', { on: ['vincent'] }, 'vincent.smile|Thank you, thank you. Special thanks to {name}, my biggest supporter.', 'Everyone turns to look at you. Nobody is smiling.'];
    } else if (score >= tune.teamLeadScore) {
      c = 'teamlead';
      lines = ['kenneth.smile|...{name}! The youngest Team Lead this department has ever had.', { on: ['vincent'] }, 'vincent.angry|...', 'Daniel screams. Kak Ros screams. You might also be screaming.'];
    } else {
      c = 'passed';
      if (S.flags.aisyah_tl && S.stats.aisyah >= 30) lines = ['kenneth.smile|...Aisyah!', { on: ['aisyah'] }, 'aisyah.shock|...Me?', 'She looks straight at you from the stage. You told her to go for it. She did. Vincent looks like he swallowed a lemon.'];
      else lines = ['kenneth.smile|...Vincent Ong!', { on: ['vincent'] }, 'vincent.smirk|Thank you, boss. I always knew.', 'You clap. Your hands feel very far away.'];
    }
    S.career = c;
    lines.splice(1, 0, { sfx: c === 'teamlead' || c === 'whistle' ? 'applause' : 'gasp' });
    return [{ sfx: 'drumroll' }, 'The room goes quiet. Someone does a drumroll on the table.', ...lines];
  }
  function romanceScene() {
    const c = ALL_LI.filter(id => S.met[id] && S.stats[id] >= tune.loveMin && (LIS.includes(id) || S.flags['fl_' + id])).sort((a, b) => S.stats[b] - S.stats[a]);
    if (!c.length) return [{ on: ['ros'] }, 'Nobody comes looking for you. Kak Ros grabs your hand and drags you into the chicken dance instead.', 'ros.laugh|Next year, adik! Next year I find you someone!', { romance: 'single' }];
    const opts = c.map(id => ({ t: UNI_LI.includes(id) ? T('Go outside to {n}', { n: nm(id) }) : T('Find {n}', { n: nm(id) }), then: confessScene(id) }));
    opts.push({ t: 'Nobody. Tonight is about me.', then: ['You get yourself a drink, step out to the balcony, and watch the sea. It\'s a good night.', { romance: 'single' }] });
    return [{ on: [] }, 'Across the room, you see someone looking for you.', { ch: { q: 'Who do you go to?', opts } }];
  }
  function confessScene(id) {
    const cf = STORY.confess[id];
    const opts = [
      { t: cf.right, then: [...cf.yes, { romance: id }] },
      { t: cf.wrong, then: [...cf.no, { romance: 'friend' }] },
      { t: 'I care about you. But I think we\'re better as friends.', then: [`${id}.sad|...Okay. Thank you for being honest.`, { romance: 'friend' }] },
    ];
    for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
    const wrongIdx = opts.findIndex(o => o.t === cf.wrong);
    const away = UNI_LI.includes(id) ? [{ on: [] }, 'Outside, by the sea wall, someone who didn\'t come for the dinner is waiting. They came for you.'] : id === 'rachel' ? [{ on: [] }, 'Rachel has been at the VIP table all night as the bank\'s guest. She finds you by the balcony doors.'] : [];
    return [...away, { on: [id] }, ...cf.open, { ch: { q: 'Your heart is pounding. What do you say?', timer: 15, timeout: wrongIdx, opts } }];
  }

  // ---------- endings ----------
  function collect(keys) {
    const got = store.get((window.SAVE_PREFIX || 'afterclass_') + 'endings') || {};
    keys.forEach(k => got[k] = true);
    store.set((window.SAVE_PREFIX || 'afterclass_') + 'endings', got);
    return got;
  }
  function totalEndings() { return Object.keys(ENDINGS.career).length + Object.keys(ENDINGS.romance).length; }
  function burnout() {
    S.ended = true; mode = 'ending';
    $('box').style.display = 'none'; $('choices').style.display = 'none';
    const got = collect(['career.burnout']);
    const bd = { ...ENDINGS.career.burnout }; if (S.era === 'school') bd.d = BURNOUT_SCHOOL; else if (S.era === 'uni') bd.d = BURNOUT_UNI;
    showEnding([['Career', bd]], got, true);
  }
  function ending() {
    S.ended = true; mode = 'ending';
    $('box').style.display = 'none';
    let career = S.flags.sold_out ? 'soldout' : (S.career || 'passed');
    let cd = { ...ENDINGS.career[career] };
    if (S.flags.fresh_start) {
      const was = ENDINGS.career[career].t;
      career = 'fresh'; cd = { ...ENDINGS.career.fresh };
      cd.d = (S.career === 'teamlead' || S.career === 'whistle' || S.career === 'truce' ? T('You turn down Team Lead. Kenneth nearly cries.') + ' ' : '') + T(cd.d);
    }
    const rom = S.romance || 'single';
    let rd = { ...ENDINGS.romance[rom] };
    if (career === 'fresh' && ALL_LI.includes(rom)) rd.d = T(rd.d) + ' ' + T('Even from Singapore, you make it work. Video calls every night, flights every month.');
    const pr = prog(); pr.done[S.chapter] = true; saveProg(pr);
    const got = collect(['career.' + career, 'romance.' + rom]);
    const ll = S.flags.life_love && LIFE[S.flags.life_love];
    let lifeCard = ll ? { t: T('Happily Ever After') + ' · ' + nm(S.flags.life_love), d: ll.end } : LIFE_SINGLE;
    if (window.LIFE_CARD_HOOK) { const c = window.LIFE_CARD_HOOK(S); if (c) lifeCard = c; }
    if (S.flags.life_broken && window.LIFE_BROKEN) lifeCard = window.LIFE_BROKEN;
    else if (ll && S.flags.life_confessed && window.LIFE_REBUILT) lifeCard = { t: lifeCard.t, d: T(ll.end) + ' ' + T(window.LIFE_REBUILT) };
    showEnding([['Career', cd], ['Love', rd], ['Five years later', lifeCard]], got, false);
  }
  function showEnding(parts, got, isBurn) {
    const n = Object.keys(got).length;
    const e = $('end');
    e.innerHTML = `<div class="eh">${T(isBurn ? 'Game Over' : 'The End')}</div>
      ${parts.map(([k, v]) => `<div class="ecard"><small>${T(k)}</small><b>${T(v.t)}</b><p>${sub(v.d)}</p></div>`).join('')}
      <div class="ecount">${T('Endings found: {n} of {m}', { n, m: totalEndings() })}</div>
      <div class="ebtns">
        <button class="opt" id="eRetry">${T(isBurn ? 'Retry this chapter' : 'Replay this chapter')}</button>
        <button class="opt" id="eNew">${T('New game')}</button>
        <button class="opt ghost" id="eGal">${T('All endings')}</button>
      </div>`;
    e.style.display = 'flex';
    SFX.amb(null); music('title');
    const happy = !isBurn && parts.some(([, v]) => (['Team Lead', 'The Takedown', 'Fresh Start', 'Aisyah', 'Mei Ling', 'Dr. Arjun', 'Daniel', 'Hana', 'Ryan', 'Marcus', 'Nurin', 'Rachel', 'Vivian', 'The Truce', 'Single and Thriving', 'Your Own Story'].includes(v.t) || /Happily/.test(v.t)));
    SFX.play(happy ? 'happyEnd' : 'sadEnd');
    $('eRetry').onclick = () => { e.style.display = 'none'; loadCheckpoint(); };
    $('eNew').onclick = () => { e.style.display = 'none'; titleScreen(); };
    $('eGal').onclick = () => gallery();
  }
  function gallery() {
    const got = store.get((window.SAVE_PREFIX || 'afterclass_') + 'endings') || {};
    const g = $('gallery');
    const row = (grp, k, v) => `<div class="gi ${got[grp + '.' + k] ? 'on' : ''}"><b>${got[grp + '.' + k] ? T(v.t) : '???'}</b><small>${T(grp === 'career' ? 'Career' : 'Love')}</small></div>`;
    g.innerHTML = `<div class="eh">${T('Endings')}</div><div class="gg">${Object.entries(ENDINGS.career).map(([k, v]) => row('career', k, v)).join('')}${Object.entries(ENDINGS.romance).map(([k, v]) => row('romance', k, v)).join('')}</div>
      <p class="hint">${T('Every choice matters. Who you stood up for in school, who you text at night, who you flirt with, and how much you work.')}</p>
      <button class="opt" id="gClose">${T('Back')}</button>`;
    g.style.display = 'flex';
    $('gClose').onclick = () => g.style.display = 'none';
  }

  // ---------- title & setup ----------
  function titleScreen() {
    mode = 'title'; S = null; stack = []; busy++; tense = false;
    setRain(false); setDark(false); setTense(false); $('duel').style.display = 'none';
    SFX.amb('title'); music('title');
    ['box', 'choices', 'card', 'phone', 'end', 'setup', 'chend', 'chapters', 'menu', 'castView', 'loading'].forEach(id => $(id).style.display = 'none');
    $('hud').style.display = 'none';
    const p = prog();
    $('tContinue').style.display = p.current && p.snaps[p.current] ? 'block' : 'none';
    $('tChap').style.display = p.snaps.ch1 ? 'block' : 'none';
    $('titleScr').style.display = 'flex';
    return fast ? null : STAGE.titlePose();
  }
  function setup() {
    mode = 'setup';
    $('titleScr').style.display = 'none';
    $('setup').style.display = 'flex';
    $('nameIn').value = store.get((window.SAVE_PREFIX || 'afterclass_') + 'name') || '';
    let g = 'm';
    const set = v => { g = v; $('gM').classList.toggle('sel', v === 'm'); $('gF').classList.toggle('sel', v === 'f'); };
    set('m');
    $('gM').onclick = () => set('m'); $('gF').onclick = () => set('f');
    $('startBtn').onclick = () => {
      const name = ($('nameIn').value || '').trim().slice(0, 14) || (g === 'f' ? 'Jess' : 'Jon');
      store.set((window.SAVE_PREFIX || 'afterclass_') + 'name', name);
      $('setup').style.display = 'none';
      start(name, g);
    };
  }
  function start(name, g) {
    const f = fresh(name, g);
    startChapter(CHAPTERS[0], f);
  }
  function loadCheckpoint() {
    const p = prog(), id = (S && S.chapter) || p.current;
    if (!id || !p.snaps[id]) return titleScreen();
    startChapter(id, p.snaps[id]);
  }
  function hud() {
    if (!S) return;
    const du = $('duel');
    if (S.duel) { du.style.display = 'block'; const c = S.stats.cred; $('duelFill').style.width = c + '%'; $('duelMark').style.left = tune.winCred + '%'; } else du.style.display = 'none';
    const p = S.stats.stress / tune.stressMax;
    $('stressFill').style.width = (p * 100) + '%';
    $('stressFill').style.background = p > 0.75 ? '#e5484d' : p > 0.5 ? '#f0a33a' : '#3fbf7f';
    $('stressLbl').textContent = T(p > 0.75 ? 'Stress: about to break' : p > 0.5 ? 'Stress: high' : p > 0.25 ? 'Stress: okay' : 'Stress: calm');
    if (window.HUD_HOOK) window.HUD_HOOK(S);
  }
  const remusic = () => { const m = MUSIC.cur; MUSIC.play(null); MUSIC.play(m); };
  function soundLabels() {
    const v = x => T(x ? 'on' : 'off');
    $('mMute').textContent = T('Sound effects: {v}', { v: v(SFX.opt.sound) });
    $('mAmb').textContent = T('Background ambience: {v}', { v: v(SFX.opt.amb) });
    $('mBlip').textContent = T('Talking voices: {v}', { v: v(SFX.opt.blips) });
    $('mAnime').textContent = T(CONFIG.animeFps.value > 30 ? 'Movement: smooth, like a game' : 'Movement: hand-drawn, like anime');
  }
  function menu() { if (mode === 'title') return;
    const m = $('menu'); m.style.display = m.style.display === 'flex' ? 'none' : 'flex';
    soundLabels();
    $('mLog').onclick = () => { $('logView').style.display = 'flex'; $('logBody').innerHTML = log.map(l => `<p>${l.replace(/</g, '&lt;')}</p>`).join(''); $('logBody').scrollTop = 1e6; };
  }

  // ---------- loop ----------
  let last = 0, acc = 0; const STEP = 1 / 60;
  function stepOnce() { if ($('menu').style.display === 'flex' || $('logView').style.display === 'flex') return; simTime += STEP; tickType(STEP); tickTimer(STEP); }
  function frame(t) {
    const dt = Math.min(0.1, (t - last) / 1000 || 0); last = t; acc += dt;
    while (acc >= STEP) { stepOnce(); acc -= STEP; }
    if (!fast && !['ending', 'chapterEnd'].includes(mode)) { try { if (fireT > 0) { fireT -= dt; if (Math.random() < dt * 2.2) STAGE.firework(Math.random() < .25); } STAGE.tick(dt); } catch (e) { if (!frame.bad) { frame.bad = 1; console.error(e); } } if (dt < .1) STAGE.gauge(dt * 1000); }
    requestAnimationFrame(frame);
  }

  function init() {
    $('stage').addEventListener('click', e => {
      if (e.target.closest('button,#hud,#phone,#choices,.panel')) return;
      if (mode === 'card') closeCard(); else advance();
    });
    document.addEventListener('keydown', e => press(e.key));
    document.querySelectorAll('.langs button').forEach(b => b.onclick = e => { e.stopPropagation(); setLang(b.dataset.lang); SFX.play('click'); hud(); soundLabels(); });
    setLang(LANG); soundLabels();
    $('tNew').onclick = setup; $('tContinue').onclick = () => { S = null; loadCheckpoint(); }; $('tGal').onclick = gallery; $('tChap').onclick = chapterSelect;
    $('mChap').onclick = () => { $('menu').style.display = 'none'; chapterSelect(); };
    $('bPhone').onclick = e => { e.stopPropagation(); contacts(); };
    $('bMenu').onclick = e => { e.stopPropagation(); menu(); };
    $('mMute').onclick = () => { SFX.set('sound', !SFX.opt.sound); soundLabels(); SFX.play('click'); remusic(); };
    $('mAmb').onclick = () => { SFX.set('amb', !SFX.opt.amb); soundLabels(); remusic(); };
    $('mBlip').onclick = () => { SFX.set('blips', !SFX.opt.blips); soundLabels(); };
    $('mClose').onclick = () => $('menu').style.display = 'none';
    $('mRestart').onclick = () => { $('menu').style.display = 'none'; loadCheckpoint(); };
    $('mTitle').onclick = () => { $('menu').style.display = 'none'; titleScreen(); };
    $('mEnd').onclick = () => gallery();
    $('logClose').onclick = () => $('logView').style.display = 'none';
    $('tCast').onclick = castList;
    [['sTest', 'sSay'], ['tSound', 'tSay']].forEach(([b, t]) => $(b).onclick = () => SFX.test(m => { $(t).textContent = T(m); soundLabels(); }));
    $('mAnime').onclick = () => { CONFIG.animeFps.value = CONFIG.animeFps.value > 30 ? 15 : 60; store.set('afterclass_fps', CONFIG.animeFps.value); soundLabels(); }; CONFIG.animeFps.value = store.get('afterclass_fps') || 15; soundLabels();
    const sn = prog(); SEX = ((sn.snaps[sn.current] || {}).gender) || 'm';
    try { STAGE.init($('three')); } catch (e) { console.error(e); $('boot').innerHTML = '<p>' + T('This game needs 3D graphics (WebGL), and this browser has it switched off. Try another browser, or update this one.') + '</p>'; return; }
    const first = ['aisyah', 'vivian', 'daniel', 'meiling', sx('hero')].reduce((a, x) => a + (SIZES['models/' + x + '.glb'] || 1.2e6), 0); let got = 0;
    STAGE.setProg(n => { got += n; $('bootBar').style.width = Math.min(100, Math.round(got / first * 100)) + '%'; });
    Promise.all([titleScreen(), STAGE.load('hero')]).then(() => { STAGE.setProg(null); requestAnimationFrame(frame); setTimeout(() => { $('boot').classList.add('out'); setTimeout(() => $('boot').remove(), 600); }, 250); }, e => { console.error(e); $('bootTxt').innerHTML = `<button class="opt" onclick="location.reload()" style="width:auto">${T('Connection lost. Tap to try again.')}</button>`; });
  }
  function castList() {
    const p = prog(), met = {}; Object.values(p.snaps).forEach(q => Object.assign(met, q.met)); const el = $('castView');
    el.innerHTML = `<div class="eh">${T('The cast')}</div><div class="cl">${Object.keys(CASTINFO).map(id => { const on = met[id]; return `<div class="cc ${on ? '' : 'off'}" style="--c:${CASTINFO[id][1]}">${ART.portrait(id)}<b>${on ? CASTINFO[id][0] : '???'}</b><small>${on ? T(CASTTXT[id]) : T('Not met yet')}</small></div>`; }).join('')}</div><button class="opt ghost" id="cvBack" style="width:200px">${T('Back')}</button>`;
    el.style.display = 'flex'; $('cvBack').onclick = () => { el.style.display = 'none'; };
  }
  function press(key) {
    if (mode === 'title' && (key === 'Enter' || key === ' ')) return setup();
    if (mode === 'setup' && key === 'Enter') return $('startBtn').click();
    if (mode === 'card' && (key === 'Enter' || key === ' ')) return closeCard();
    if (mode === 'say' && (key === 'Enter' || key === ' ' || key === 'ArrowRight')) return advance();
    if ((mode === 'choice' || mode === 'evening') && /^[1-9]$/.test(key)) {
      const b = document.querySelectorAll('#choices button.opt')[+key - 1]; if (b && !b.disabled) b.click();
    }
  }
  return {
    init, press, flirtList, chooseOne, truthAtReview, nm, topLI, leverage, climax,
    get scene() { return mode === 'title' || mode === 'setup' ? mode : 'play'; }, get mode() { return mode; }, get state() { return S; },
    step(n = 1) { for (let i = 0; i < n; i++) stepOnce(); },
    start, startChapter, fresh, prog, titleScreen, pick, applyFx, get stack() { return stack; }, set fast(v) { fast = v; },
  };
})();
window.game = GAME;
GAME.init();
