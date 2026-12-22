const SFX = (() => {
  let ctx = null, master, sfxBus, ambBus, noiseBuf;
  const opt = { sound: true, amb: true, blips: true };
  try { Object.assign(opt, JSON.parse(localStorage.getItem('lastsingle_sound') || '{}')); } catch (e) {}
  const saveOpt = () => { try { localStorage.setItem('lastsingle_sound', JSON.stringify(opt)); } catch (e) {} };

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = opt.sound ? 0.9 : 0; master.connect(ctx.destination);
      sfxBus = ctx.createGain(); sfxBus.connect(master);
      ambBus = ctx.createGain(); ambBus.gain.value = opt.amb ? 1 : 0; ambBus.connect(master);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0); let last = 0;
      for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = w * 0.5 + last * 3; }
      if (pendingAmb) { const p = pendingAmb; pendingAmb = null; amb(p); }
      return true;
    } catch (e) { return false; }
  }
  const ok = () => ctx && opt.sound;
  const T = () => ctx.currentTime;

  function tone(f, dur, { type = 'sine', vol = 0.12, to = null, at = 0, attack = 0.005, bus = sfxBus, filter = null } = {}) {
    if (!ok()) return;
    const t = T() + at, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = o;
    if (filter) { const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = filter; o.connect(fl); node = fl; }
    node.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(dur, { vol = 0.15, type = 'bandpass', f = 1200, to = null, q = 1, at = 0, attack = 0.005, bus = sfxBus } = {}) {
    if (!ok()) return;
    const t = T() + at, s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; s.loop = true;
    fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q;
    if (to) fl.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(bus); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }
  const notes = (list, step, o = {}) => list.forEach((f, i) => tone(f, o.dur || step * 1.6, { ...o, at: (o.at || 0) + i * step }));

  // voices for text blips
  const VOICE = { kaede: [780, 'sine'], safiya: [620, 'triangle'], imani: [420, 'triangle'], tetsu: [330, 'square'], reiji: [280, 'triangle'], romeo: [250, 'sawtooth'], riku: [880, 'square'], kota: [820, 'triangle'], genzo: [170, 'triangle'], daigo: [120, 'sawtooth'], kuroda: [480, 'sine'], you: [500, 'sine'] };

  const P = {
    click: () => tone(900, 0.05, { type: 'triangle', vol: 0.08, to: 1300 }),
    advance: () => tone(620, 0.03, { type: 'sine', vol: 0.04 }),
    pop: () => notes([660, 880], 0.04, { type: 'triangle', vol: 0.06 }),
    good: () => notes([660, 830, 990], 0.06, { type: 'triangle', vol: 0.07 }),
    great: () => { notes([660, 830, 990, 1320], 0.06, { type: 'triangle', vol: 0.08 }); tone(1980, 0.4, { at: 0.24, vol: 0.03 }); },
    bad: () => { tone(392, 0.22, { type: 'triangle', vol: 0.09, to: 370 }); tone(311, 0.4, { type: 'triangle', vol: 0.09, to: 280, at: 0.22 }); },
    heart: () => { tone(1046, 0.18, { vol: 0.07 }); tone(1318, 0.25, { vol: 0.07, at: 0.12 }); noise(0.4, { f: 6000, q: 3, vol: 0.02, at: 0.1 }); },
    laugh: () => notes([523, 659, 587, 740], 0.07, { type: 'square', vol: 0.035, filter: 2400 }),
    shock: () => { tone(147, 0.32, { type: 'sawtooth', vol: 0.1, filter: 700 }); tone(139, 0.7, { type: 'sawtooth', vol: 0.11, filter: 600, at: 0.36 }); },
    angry: () => { tone(90, 0.35, { type: 'sawtooth', vol: 0.09, filter: 400, to: 70 }); noise(0.15, { type: 'lowpass', f: 300, vol: 0.12 }); },
    sad: () => tone(440, 0.6, { type: 'sine', vol: 0.05, to: 330 }),
    smirk: () => tone(330, 0.2, { type: 'triangle', vol: 0.05, to: 494 }),
    tick: (fast) => tone(fast ? 1400 : 1100, 0.03, { type: 'square', vol: 0.03, filter: 3000 }),
    buzzer: () => { tone(110, 0.5, { type: 'square', vol: 0.08, filter: 800 }); tone(116, 0.5, { type: 'square', vol: 0.06, filter: 800 }); },
    whoosh: () => noise(0.7, { f: 300, to: 3000, q: 0.8, vol: 0.12, attack: 0.3 }),
    chapter: () => { P.whoosh(); notes([392, 494, 587, 784], 0.09, { type: 'triangle', vol: 0.06, at: 0.4, dur: 1.2 }); },
    msgIn: () => { tone(988, 0.12, { vol: 0.08 }); tone(1319, 0.2, { vol: 0.08, at: 0.1 }); },
    msgOut: () => noise(0.18, { f: 1500, to: 5000, q: 1.5, vol: 0.06 }),
    typing: () => tone(2000 + Math.random() * 600, 0.015, { type: 'square', vol: 0.015, filter: 4000 }),
    pager: () => [0, 0.18, 0.36, 0.7, 0.88, 1.06].forEach(a => tone(2093, 0.12, { type: 'square', vol: 0.05, at: a, filter: 5000 })),
    buzz: () => [0, 0.25].forEach(a => noise(0.16, { type: 'lowpass', f: 180, vol: 0.25, at: a })),
    xray: () => { tone(1000, 0.9, { type: 'sine', vol: 0.06 }); noise(0.9, { type: 'lowpass', f: 200, vol: 0.08 }); },
    crash: () => { noise(0.08, { f: 3000, q: 2, vol: 0.25 }); noise(0.12, { f: 1800, q: 3, vol: 0.2, at: 0.1 }); noise(0.25, { f: 900, q: 4, vol: 0.15, at: 0.22 }); tone(1600, 0.3, { type: 'triangle', vol: 0.04, at: 0.1 }); },
    alarm: () => { for (let i = 0; i < 6; i++) tone(i % 2 ? 660 : 880, 0.28, { type: 'square', vol: 0.05, at: i * 0.3, filter: 2500 }); },
    mriBang: () => { for (let i = 0; i < 8; i++) tone(180, 0.06, { type: 'square', vol: 0.07, at: i * 0.18, filter: 900 }); },
    drumroll: () => { for (let i = 0; i < 40; i++) noise(0.05, { type: 'lowpass', f: 600, vol: 0.06 + i * 0.002, at: i * 0.05 }); noise(0.6, { f: 4000, q: 0.5, vol: 0.15, at: 2.0 }); tone(98, 0.5, { vol: 0.15, at: 2.0 }); },
    applause: () => { for (let i = 0; i < 70; i++) noise(0.03, { f: 2500 + Math.random() * 3000, q: 1, vol: 0.05 * Math.random() + 0.02, at: Math.random() * 2.2 }); },
    gasp: () => noise(0.5, { f: 1800, to: 900, q: 1, vol: 0.1, attack: 0.08 }),
    thwack: () => { noise(0.05, { f: 2500, q: 2, vol: 0.25 }); tone(800, 0.06, { type: 'triangle', vol: 0.05, to: 400 }); },
    bell: () => { tone(2637, 0.5, { vol: 0.05 }); tone(2637, 0.5, { vol: 0.05, at: 0.15 }); },
    clink: () => { tone(3136, 0.4, { vol: 0.04 }); tone(4186, 0.3, { vol: 0.02, at: 0.02 }); },
    door: () => { noise(0.3, { type: 'lowpass', f: 400, vol: 0.2 }); tone(70, 0.2, { vol: 0.12 }); },
    heartbeat: () => [0, 0.2, 0.9, 1.1].forEach(a => tone(60, 0.14, { vol: 0.25, at: a, to: 40 })),
    sting: () => { tone(73, 1.2, { type: 'sawtooth', vol: 0.12, filter: 500 }); tone(110, 1.2, { type: 'sawtooth', vol: 0.08, filter: 700 }); tone(155.6, 1.2, { type: 'sawtooth', vol: 0.06, filter: 900 }); noise(0.5, { type: 'lowpass', f: 300, vol: 0.2 }); },
    thunder: () => { noise(0.15, { type: 'lowpass', f: 2000, vol: 0.3 }); noise(2.6, { type: 'lowpass', f: 260, to: 90, vol: 0.35, at: 0.08, attack: 0.05 }); },
    riser: () => { noise(2.2, { f: 200, to: 4000, q: 2, vol: 0.1, attack: 2 }); tone(110, 2.2, { type: 'sawtooth', vol: 0.05, to: 440, attack: 2, filter: 1500 }); },
    firework: () => { tone(800, 0.9, { vol: 0.03, to: 2400 }); noise(1.4, { type: 'lowpass', f: 900, to: 200, vol: 0.3, at: 0.9 }); for (let i = 0; i < 12; i++) noise(0.05, { f: 4000, q: 2, vol: 0.05, at: 1.1 + Math.random() * 0.8 }); },
    happyEnd: () => notes([523, 659, 784, 1046, 1318], 0.14, { type: 'triangle', vol: 0.07, dur: 1 }),
    sadEnd: () => notes([440, 392, 349, 330], 0.3, { type: 'sine', vol: 0.07, dur: 1 }),
  };

  // ---------- ambience ----------
  let ambNodes = [], ambTimer = null, ambId = null, pendingAmb = null;
  function stopAmb() {
    ambNodes.forEach(n => { try { n.stop(); } catch (e) {} }); ambNodes = [];
    clearInterval(ambTimer); ambTimer = null;
  }
  function bed(type, f, vol, lfo = 0, q = 0.7) {
    const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    g.gain.value = vol; s.connect(fl); fl.connect(g); g.connect(ambBus); s.start();
    ambNodes.push(s);
    if (lfo) { const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = lfo; og.gain.value = vol * 0.8; o.connect(og); og.connect(g.gain); o.start(); ambNodes.push(o); }
  }
  function hum(f, vol) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f; g.gain.value = vol; o.connect(g); g.connect(ambBus); o.start(); ambNodes.push(o); }
  const every = (ms, fn) => { ambTimer = setInterval(() => { if (ok() && opt.amb && !document.hidden) fn(); }, ms); };
  const A = { bus: () => ambBus };
  const ambs = {
    fan: () => { bed('lowpass', 400, 0.05, 2.2, 0.6); every(2500, () => { if (Math.random() < 0.35) noise(0.6, { f: 900, q: 0.8, vol: 0.02, attack: 0.2, bus: ambBus }); }); },
    hospital: () => { bed('lowpass', 250, 0.05); hum(60, 0.012); every(2600, () => { if (Math.random() < 0.5) tone(1046, 0.12, { vol: 0.02, bus: ambBus }); }); },
    ct: () => { bed('lowpass', 300, 0.06); hum(55, 0.015); every(5000, () => { if (Math.random() < 0.6) noise(2.5, { f: 200, to: 700, q: 2, vol: 0.04, attack: 0.8, bus: ambBus }); }); },
    mri: () => { bed('lowpass', 220, 0.05); every(1400, () => { for (let i = 0; i < 4; i++) tone(160, 0.05, { type: 'square', vol: 0.025, at: i * 0.2, filter: 700, bus: ambBus }); }); },
    corridor: () => { bed('lowpass', 180, 0.06); hum(50, 0.015); every(3200, () => tone(880, 0.15, { vol: 0.015, bus: ambBus })); },
    mamak: () => { bed('bandpass', 700, 0.06, 0.3, 0.8); every(900, () => { const r = Math.random(); if (r < 0.25) tone(2800 + Math.random() * 1500, 0.2, { vol: 0.02, bus: ambBus }); else if (r < 0.35) noise(0.08, { type: 'lowpass', f: 500, vol: 0.05, bus: ambBus }); }); },
    hill: () => { bed('bandpass', 500, 0.04, 0.12, 0.5); every(1100, () => { if (Math.random() < 0.55) { const f = 2400 + Math.random() * 1600; tone(f, 0.08, { vol: 0.03, to: f * 1.3, bus: ambBus }); tone(f * 1.1, 0.08, { vol: 0.03, to: f * 0.9, at: 0.1, bus: ambBus }); } }); },
    street: () => { bed('bandpass', 600, 0.035, 0.2, 0.5); every(4000, () => { const r = Math.random(); if (r < 0.2) { tone(2637, 0.4, { vol: 0.025, bus: ambBus }); tone(2637, 0.4, { vol: 0.025, at: 0.14, bus: ambBus }); } else if (r < 0.6) noise(1.5, { type: 'lowpass', f: 400, vol: 0.03, attack: 0.6, bus: ambBus }); }); },
    sea: () => { bed('lowpass', 500, 0.09, 0.09, 0.5); every(2000, () => { if (Math.random() < 0.3) noise(0.1, { f: 3000, q: 3, vol: 0.015, bus: ambBus }); }); },
    court: () => { bed('lowpass', 300, 0.03); every(1300, () => { const r = Math.random(); if (r < 0.4) { noise(0.04, { f: 2500, q: 2, vol: 0.06, bus: ambBus }); } else if (r < 0.55) tone(3000, 0.05, { type: 'sawtooth', vol: 0.01, to: 4000, filter: 5000, bus: ambBus }); }); },
    ballroom: () => bed('bandpass', 600, 0.05, 0.25, 0.8),
    night: () => { bed('lowpass', 200, 0.02); every(700, () => { if (Math.random() < 0.6) for (let i = 0; i < 3; i++) tone(4400, 0.03, { vol: 0.012, at: i * 0.06, bus: ambBus }); }); },
    bath: () => { bed('bandpass', 420, 0.05, 0.15, 0.6); every(1600, () => { const r = Math.random(); if (r < 0.5) tone(900 + Math.random() * 500, 0.12, { vol: 0.03, to: 380, bus: ambBus }); else if (r < 0.6) noise(0.12, { f: 700, q: 3, vol: 0.05, bus: ambBus }); }); },
    train: () => { bed('lowpass', 260, 0.05, 0.1); every(5200, () => { for (let i = 0; i < 8; i++) noise(0.07, { type: 'lowpass', f: 420, vol: 0.09, at: i * 0.34 + (i % 2) * 0.12, bus: ambBus }); }); },
    arcade: () => bed('bandpass', 800, 0.04, 0.4),
    club: () => bed('bandpass', 600, 0.05, 0.25, 0.8),
    crowd: () => { bed('bandpass', 620, 0.06, 0.25, 0.7); every(2100, () => { if (Math.random() < 0.5) noise(0.5, { f: 1100, q: 2, vol: 0.03, attack: 0.2, bus: ambBus }); }); },
    xmas: () => bed('lowpass', 300, 0.02),
    title: () => bed('bandpass', 500, 0.02, 0.12, 0.5),
  };
  const BG2AMB = { gate: 'hill', room: 'night', street: 'street', streetn: 'night', sento: 'bath', bath: 'bath', campus: 'hill', workshop: 'ct', studio: 'corridor', dance: 'court', bridge: 'train', arcade: 'arcade', karaoke: 'club', batting: 'court', station: 'train', shrine: 'hill', river: 'crowd', club: 'club', desk: 'night', konbini: 'night', crossing: 'crowd', illum: 'xmas', tower: 'corridor', hall: 'ballroom', yatai: 'mamak', concert: 'corridor', hospital: 'hospital', home: 'hill', title: 'title', festival: 'crowd' };
  function amb(bg) {
    const id = BG2AMB[bg] || null;
    if (!ctx) { pendingAmb = bg; return; }
    if (id === ambId && ambNodes.length) return;
    stopAmb(); ambId = id;
    if (id && ambs[id]) ambs[id]();
  }

  let tensionTimer = null;
  function tension(on) {
    clearInterval(tensionTimer); tensionTimer = null;
    if (!on) { if (ambBus && ctx) ambBus.gain.value = opt.amb ? 1 : 0; return; }
    if (ambBus && ctx) ambBus.gain.value = opt.amb ? 0.35 : 0;
    let k = 0;
    const beat = () => { if (!ok() || document.hidden) return; tone(55, 0.35, { type: 'sine', vol: 0.16, to: 45 }); if (k % 2 === 0) tone(k % 8 < 4 ? 233 : 220, 0.9, { type: 'sawtooth', vol: 0.018, filter: 900 }); k++; };
    beat(); tensionTimer = setInterval(beat, 620);
  }
  function play(name, arg) { if (!ok()) return; const f = P[name]; if (f) f(arg); }
  let blipN = 0;
  function blip(who) {
    if (!ok() || !opt.blips) return;
    if (blipN++ % 3) return;
    const v = VOICE[who]; if (!v) return;
    tone(v[0] * (0.92 + Math.random() * 0.16), 0.045, { type: v[1], vol: 0.025, filter: 2600 });
  }
  function set(k, v) {
    opt[k] = v; saveOpt(); init();
    if (!ctx) return;
    master.gain.value = opt.sound ? 0.9 : 0;
    ambBus.gain.value = opt.amb ? 1 : 0;
  }
  ['pointerdown', 'keydown', 'touchend'].forEach(ev => window.addEventListener(ev, () => init(), { passive: true }));
  document.addEventListener('visibilitychange', () => { if (!ctx) return; document.hidden ? ctx.suspend() : ctx.resume(); });

  return { play, blip, amb, set, opt, init, A, tension, tone, noise, get ctx() { return ctx; }, get bus() { return ambBus; } };
})();
