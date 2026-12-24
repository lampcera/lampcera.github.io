// ===== MUSIC: one theme, played five ways. Synthesised live, no files =====
const MUSIC = (() => {
  const N = n => 440 * Math.pow(2, (n - 69) / 12);
  // chords as midi notes; the classic J-pop run: IV, V, iii, vi
  const CH = { F: [53, 60, 65, 69], G: [55, 59, 62, 67], Em: [52, 59, 64, 67], Am: [57, 60, 64, 69], Dm: [50, 57, 62, 65], C: [48, 55, 60, 64], Bb: [46, 58, 62, 65], A: [45, 57, 61, 64], E: [52, 56, 59, 64] };
  // the tune: [beat, note, length] over eight bars
  const TUNE = [[0, 76, 1], [1, 77, .5], [1.5, 79, 1], [2.5, 76, .5], [3, 72, 1], [4, 74, 1], [5, 76, .5], [5.5, 77, 1], [6.5, 74, 1.5], [8, 71, 1], [9, 72, .5], [9.5, 74, 1], [10.5, 71, .5], [11, 67, 1], [12, 72, 2.5], [15, 71, .5], [15.5, 72, .5],
    [16, 76, 1], [17, 77, .5], [17.5, 79, 1], [18.5, 81, .5], [19, 84, 1], [20, 83, 1], [21, 81, .5], [21.5, 79, 1], [22.5, 74, 1.5], [24, 76, 1], [25, 74, .5], [25.5, 72, 1], [26.5, 71, .5], [27, 72, 1], [28, 72, 3]];
  const PLAY = {
    op: { bpm: 152, ch: ['F', 'G', 'Em', 'Am', 'F', 'G', 'Am', 'C'], tune: 1, drums: 1, bass: 1, arp: 1, vol: 1.15 },
    title: { bpm: 104, ch: ['F', 'G', 'Em', 'Am', 'F', 'G', 'C', 'C'], tune: .8, arp: 1, pad: 1, bass: .5, vol: .9 },
    day: { bpm: 108, ch: ['C', 'Am', 'F', 'G', 'C', 'Em', 'F', 'G'], arp: .7, bass: .6, soft: 1, vol: .62 },
    funny: { bpm: 126, ch: ['C', 'C', 'F', 'G', 'C', 'A', 'Dm', 'G'], pizz: 1, bass: .8, vol: .7 },
    love: { bpm: 72, ch: ['F', 'G', 'Em', 'Am', 'F', 'G', 'C', 'C'], tune: 1, piano: 1, pad: 1, vol: .95 },
    night: { bpm: 80, ch: ['Am', 'F', 'C', 'G', 'Am', 'F', 'Dm', 'E'], arp: .55, pad: 1, soft: 1, vol: .6 },
    sad: { bpm: 62, ch: ['Am', 'Em', 'F', 'C', 'Dm', 'Am', 'Bb', 'E'], piano: 1, pad: 1, arpSlow: 1, vol: .8 },
    tense: { bpm: 132, ch: ['Am', 'Am', 'F', 'F', 'Dm', 'Dm', 'E', 'E'], pulse: 1, bass: 1, drums: .5, vol: .8 },
    party: { bpm: 140, ch: ['F', 'G', 'Em', 'Am', 'F', 'G', 'Am', 'G'], tune: .7, drums: 1, bass: 1, arp: .6, vol: .85 },
  };
  // measured, so every mood is loud enough for a phone speaker
  const EVEN = { title: 1.9, day: 4.2, funny: 3.4, love: 1.25, night: 5, sad: 1.8, tense: 1.9, party: 1.4, op: 1.1 };
  let gen = 0, cur = null, timer = null, next = 0, step = 0, out = null, want = null;
  const T = (f, d, o) => SFX.tone(f, d, { bus: out, ...o });
  function sched() {
    const c = SFX.ctx; if (!c || !cur || !SFX.opt.amb || !SFX.opt.sound || document.hidden) return; const P = PLAY[cur], b = 60 / P.bpm;
    while (next < c.currentTime + .28) { const at = Math.max(0, next - c.currentTime), s = step % 128, beat = s / 4, bar = Math.floor(beat / 4), q = s % 16, ch = CH[P.ch[bar]], v = P.vol;
      if (P.pad && q === 0) ch.forEach((n, i) => T(N(n + 12), b * 4.1, { type: 'triangle', vol: .013 * v, at: at + i * .01, attack: .5, filter: 1400 }));
      if (P.arp && s % 2 === 0) T(N(ch[[0, 2, 1, 3, 2, 1, 3, 2][(s / 2) % 8]] + 12), b * .55, { type: P.soft ? 'sine' : 'triangle', vol: .026 * v * P.arp, at, filter: 3000 });
      if (P.arpSlow && s % 4 === 0) T(N(ch[[1, 2, 3, 2][(s / 4) % 4]] + 12), b * 1.6, { type: 'sine', vol: .03 * v, at });
      if (P.pizz) { if (q % 4 === 2) [1, 2, 3].forEach(i => T(N(ch[i] + 12), .09, { type: 'triangle', vol: .022 * v, at, filter: 2600 })); const t = [0, , 4, 7, , 9, 7, , 4, , 0, , 2, , -1, ,][q]; if (t != null && (bar % 2 === 0 || q > 7)) T(N(ch[0] + 24 + t), .11, { type: 'square', vol: .016 * v, at, filter: 2200 }); }
      if (P.bass && (q === 0 || q === 6 || q === 8 || (P.drums && q === 14))) T(N(ch[0] - (ch[0] > 50 ? 12 : 0)), b * .7, { type: 'triangle', vol: .075 * v * P.bass, at, filter: 700 });
      if (P.pulse && s % 2 === 0) T(N(ch[0]), .12, { type: 'sawtooth', vol: .028 * v, at, filter: 620 });
      if (P.piano && (q === 0 || q === 8)) [0, 1, 2, 3].forEach(i => { T(N(ch[i] + (i ? 0 : -12)), b * 2.2, { type: 'triangle', vol: .026 * v, at: at + i * .018, filter: 1900 }); });
      if (P.drums) { if (q === 0 || q === 8 || q === 10) T(130, .16, { vol: .16 * v * P.drums, to: 42, at }); if (q === 4 || q === 12) SFX.noise(.14, { f: 1900, q: .7, vol: .075 * v * P.drums, at, bus: out }); if (s % 2 === 0) SFX.noise(.03, { f: 8500, q: 1, vol: .022 * v * P.drums, at, bus: out }); }
      if (P.tune) TUNE.forEach(([t, n, l]) => { if (Math.abs(t * 4 - s) < .01) { const d = l * b; if (P.piano) { T(N(n), d * 1.8, { type: 'triangle', vol: .06 * v * P.tune, at }); T(N(n + 12), d * 1.2, { type: 'sine', vol: .018 * v, at }); } else { T(N(n), d * 1.05, { type: 'square', vol: .03 * v * P.tune, at, filter: 3400, attack: .012 }); T(N(n) * 1.004, d * 1.05, { type: 'sawtooth', vol: .015 * v * P.tune, at, filter: 3000, attack: .02 }); } } });
      step++; next += b / 4; }
  }
  function play(id) { want = id; if (id === cur) return; const c = SFX.ctx; if (!c) return; if (gen !== SFX.gen) { gen = SFX.gen; out = null; } if (out) { const o = out; o.gain.setTargetAtTime(0, c.currentTime, .25); setTimeout(() => o.disconnect(), 1500); } out = null; cur = id; if (!id) return; out = c.createGain(); out.gain.value = 0; out.gain.setTargetAtTime(EVEN[id] || 1, c.currentTime, .3); out.connect(SFX.bus); step = 0; next = c.currentTime + .08; if (!timer) timer = setInterval(() => { try { sched(); } catch (e) {} }, 90); }
  const poke = () => { if (SFX.gen !== gen) { gen = SFX.gen; out = null; cur = null; if (want) return play(want); } if (want && want !== cur) play(want); else if (SFX.ctx && next < SFX.ctx.currentTime - 1) next = SFX.ctx.currentTime + .05; }; ['touchend', 'pointerup', 'click', 'keydown'].forEach(e => addEventListener(e, () => setTimeout(poke, 60), { passive: true, capture: true })); document.addEventListener('visibilitychange', () => setTimeout(poke, 300));
  return { play, get cur() { return want; } };
})();
