// What every part of the game shares.
export const G = { player: null, scene: null, lvl: null, eye: null, cam: null, crowd: null, horde: null, snd: () => { }, loop: () => null, shake: () => { }, noise: () => { }, hosts: [], mia: null, mons: [], net: null,
  // everyone who is playing: you, and in a shared game your friends. cl: this browser only shows a world that the host runs
  pl: [], cl: false, wshake(k) { G.shake(k); if (G.net) G.net.shake(k, G.hosts[0] && G.hosts[0].p); }, fxe(n, ...a) { G.fx[n](...a); if (G.net) G.net.fxe(n, a); } };
// the nearest living player to a spot; up: only one still standing
export const nearP = (x, z, up) => { let b = null, d = 1e9; for (const p of G.pl) { if (!p.alive || (up && p.down)) continue; const l = Math.hypot(p.pos.x - x, p.pos.z - z); if (l < d) { d = l; b = p; } } return [b, d]; };
// the same dice on every machine: whatever f builds comes out alike for the same seed
export function seeded(seed, f) { const R = Math.random; let a = seed | 0; Math.random = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; try { return f(); } finally { Math.random = R; } }
