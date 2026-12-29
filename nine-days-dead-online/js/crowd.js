// Draws the infected: one call per body type, however many there are.
import * as THREE from 'three';
import { crowdMat, crowdDepth, SKTEX, Q } from './gfx.js';
import { getJSON, getTex, decodeHuman } from './people.js';
import { NB } from './pose.js';
import { G as G_ } from './state.js';
export const TYPES = ['clerk', 'maid', 'guard', 'nurse', 'cook', 'patient', 'youth', 'gym', 'office', 'worker', 'summer', 'dad', ...(Q.low ? [] : ['suit', 'gran', 'doc', 'biker'])], FOLK = ['lim', 'aisha', 'grace'], HOSTS = ['skitter', 'glutton', 'longreach', 'bulwark', 'siren'], KINDS = {};
const pf = n => HOSTS.includes(n) ? 'h_' : 'z_';
export const SQUAD = ['sq1', 'sq2', 'sq3', 'sq4'];
const loadKinds = (L, tick) => Promise.all(L.filter(n => !KINDS[n]).map(async n => { const [a, b, c, d, e] = await Promise.all([getJSON(`${pf(n)}${n}.json`), getJSON(`${pf(n)}${n}_far.json`), getTex(`${pf(n)}${n}_c.webp`, 1), getTex(`${pf(n)}${n}_n.webp`), getTex(`${pf(n)}${n}_r.webp`)]); KINDS[n] = { near: decodeHuman(a), far: decodeHuman(b), mat: crowdMat({ map: c, nrm: d, orm: e }), J: a.bones.map(q => q[2]) }; tick && tick(); }));
export const loadCrowd = tick => loadKinds([...TYPES, ...FOLK, ...HOSTS], tick);
export async function loadSquad(tick) { await loadKinds(SQUAD, tick); SQUAD.forEach(n => G_.crowd.add(n)); }
const IW = 14; // shirt, hair, skin, five wounds, then clothes and build (gfx.js CPOS)
export class Crowd {
  constructor(scene, max) { this.max = max; this.B = new Float32Array(NB * 3 * 4 * max); this.I = new Float32Array(IW * 4 * max); const t = this.tB = new THREE.DataTexture(this.B, NB * 3, max, THREE.RGBAFormat, THREE.FloatType), u = this.tI = new THREE.DataTexture(this.I, IW, max, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = u.needsUpdate = true; SKTEX.tB.value = t; SKTEX.tI.value = u; this.free = Array.from({ length: max }, (_, i) => max - 1 - i); this.L = {}; const dep = this.dep = crowdDepth(); dep.side = THREE.DoubleSide; this.scene = scene; for (const n in KINDS) this.add(n); }
  add(n) { if (this.L[n]) return; const { scene, max, dep } = this, K = KINDS[n]; this.L[n] = ['near', 'far'].map(l => { const h = K[l], g = new THREE.InstancedBufferGeometry(); g.setIndex(h.geo.all.index); g.setAttribute('position', h.A.position); g.setAttribute('normal', h.A.normal); g.setAttribute('uv', h.A.uv); g.setAttribute('aux', h.A.aux); g.setAttribute('cSi', h.A.skinIndex); g.setAttribute('cSw', h.A.skinWeight); const id = new THREE.InstancedBufferAttribute(new Float32Array(max), 1); id.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aId', id); g.instanceCount = 0; const o = new THREE.Mesh(g, K.mat); o.customDepthMaterial = dep; o.frustumCulled = false; o.castShadow = o.receiveShadow = true; o.visible = false; scene.add(o); return { o, id, g, n: 0 }; }); }
  take() { const i = this.free.pop(); if (i !== undefined) { for (let k = 3; k < 8; k++) this.look(i, k, [0, -9, 0, .01]); for (let k = 8; k < IW; k++) this.look(i, k, [0, 0, 0, 0]); } return i; }
  give(i) { this.free.push(i); }
  look(i, k, v) { this.I.set(v, i * IW * 4 + k * 4); this.dirtyI = 1; }
  begin() { for (const n in this.L) for (const l of this.L[n]) l.n = 0; }
  put(i, type, sk, far) { this.B.set(sk.M, i * NB * 12); const l = this.L[type][far ? 1 : 0]; l.id.array[l.n++] = i; }
  end() { this.tB.needsUpdate = true; if (this.dirtyI) { this.tI.needsUpdate = true; this.dirtyI = 0; } for (const n in this.L) for (const l of this.L[n]) { l.g.instanceCount = l.n; l.o.visible = l.n > 0; if (l.n) l.id.needsUpdate = true; } }
}

// ---- who they were: every body gets its own clothes, colours, build and face
const RR = (a, b) => a + (b - a) * Math.random(), pick = a => a[Math.floor(Math.random() * a.length)], hex = h => [16, 8, 0].map(k => { const v = (h >> k & 255) / 255; return v < .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }), P = a => a.map(hex);
const SHIRT = P([0xd8d5cc, 0x8fa6bf, 0x2d3a55, 0x6d2430, 0x3f5b44, 0xb89a55, 0x222326, 0x8c8f94, 0xb4553a, 0x4e7d86, 0xc9a7ae, 0x6a5580, 0x9ab08a, 0x7a5a3e, 0xd0b43c, 0xa83a36, 0x3a6ea5, 0xe0d2b0]), LOWER = P([0x1d2027, 0x2f3b52, 0x6e6350, 0x4b4d50, 0x3b2f26, 0x566a80, 0x8a8069, 0x2a3328, 0x7c7f84, 0x3d4a63]), COAT = P([0x1b1c20, 0x2a3040, 0x4a3a2c, 0x5a5d60, 0x3e4a36, 0x6b2a28, 0x8a7a5e, 0x27404a, 0x74706a, 0x9a6a2c]), DARK = P([0x15161a, 0x1e2433, 0x2b2b2e, 0x33291f, 0x2a3138]), PALE = P([0xe2e0d8, 0xc6d2de, 0xdcd2c0, 0xd9c3c6, 0xc3d0c0]), SCRUB = P([0x4c8f94, 0x3b6b8f, 0x6f8f6a, 0x7d5a86, 0xa8b9bc, 0xb06a78, 0x2c4a63]), GUARD = P([0x2a3550, 0x1c1d21, 0x6b7078, 0xc9ccd0, 0x4a5138]), HAT = P([0x1c1d22, 0x7a1f1f, 0x2b3f66, 0xb9b3a4, 0x3d4a34, 0x9a7a3c, 0x55585e]), HARD = P([0xd9b32a, 0xd8d8d2, 0xc9641e, 0x2f64a8]), HIVIS = P([0xd96a1c, 0xc8d32a]);
const HAIR = [[.040, .030, .025], [.020, .017, .016], [.075, .045, .028], [.055, .040, .030], [.045, .020, .014], [.15, .10, .05], [.024, .018, .016], [.014, .012, .012], [.11, .035, .018], [.03, .022, .018]], GREY = [[.17, .165, .155], [.11, .105, .10], [.22, .21, .20]];
let bag = []; const recent = [];
export function deal() { if (!bag.length) { bag = TYPES.slice(); for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; } if (bag[bag.length - 1] === recent[0]) bag.reverse(); } const t = bag.pop(); recent[0] = t; return t; }
let lastTop = null; const fresh = a => { let c; for (let i = 0; i < 6; i++) { c = pick(a); if (c !== lastTop) break; } lastTop = c; return c; };
export const redress = () => { lastTop = null; };
export function dress(id, type, strain) {
  const C = G_.crowd, v = (c, k = .14) => { const m = RR(1 - k, 1 + k); const g = c[0] * .3 + c[1] * .55 + c[2] * .15; return c.map(x => { x = (x * .72 + g * .28) * m; return x / (1 + x * 1.15); }); }, J = KINDS[type].J, eye = KINDS[type].near.eye[0]; let top = fresh(SHIRT), bot = pick(LOWER), over = pick(COAT), pat = Math.random() < .38 ? 0 : 1 + Math.floor(Math.random() * 8), sec = pick(SHIRT), worn = Math.random() < .42 ? 1 : 0, hat = pick(HAT), shoe = RR(.5, 1.6); if (Math.random() < .35) worn |= 2; while (sec === top) sec = pick(SHIRT);
  if (type === 'nurse') { top = fresh(SCRUB); bot = Math.random() < .75 ? top : pick(SCRUB); pat = Math.random() < .25 ? 6 : 0; over = pick(PALE); }
  if (type === 'patient') { top = fresh(PALE.concat(SCRUB)); pat = pick([0, 6, 2, 3]); sec = pick(SCRUB); } if (type === 'doc') { top = fresh(PALE); pat = 0; }
  if (type === 'guard') { top = fresh(GUARD); bot = pick(DARK); pat = 0; over = pick(DARK); worn = (Math.random() < .55 ? 1 : 0) | (Math.random() < .55 ? 2 : 0); hat = pick(DARK); }
  if (type === 'cook') { top = fresh(PALE.concat(DARK)); pat = pick([0, 0, 2]); hat = pick(PALE.concat(DARK)); } if (type === 'maid') { top = fresh(DARK.concat(SCRUB, SHIRT)); pat = pick([0, 0, 0, 6, 1]); }
  if (type === 'suit') { top = fresh(PALE); bot = pick(DARK.concat(LOWER)); over = Math.random() < .75 ? bot : pick(DARK); pat = pick([0, 0, 2]); sec = pick(PALE.concat(SCRUB)); worn = Math.random() < .7 ? 1 : 0; } if (type === 'clerk') { top = fresh(PALE.concat(SHIRT)); pat = pick([0, 0, 2, 3]); } if (type === 'office') { top = fresh(PALE.concat(SHIRT)); pat = pick([0, 0, 1, 2, 6]); over = pick(DARK.concat(COAT)); }
  if (type === 'worker') { over = pick(HIVIS); hat = pick(HARD); worn = (Math.random() < .8 ? 5 : 0) | (Math.random() < .6 ? 18 : 0); pat = pick([0, 0, 4, 5, 8]); } if (type === 'biker') { over = pick(DARK); worn = Math.random() < .65 ? 9 : 0; } if (type === 'gran') { pat = pick([0, 6, 6, 3, 7]); } if (type === 'gym') pat = pick([0, 0, 4, 5]);
  top = v(top); C.look(id, 0, [...top, strain]); C.look(id, 1, [...v(type === 'gran' || type === 'patient' || (type === 'suit' && Math.random() < .5) ? pick(GREY) : pick(HAIR)), Math.random()]); const q = RR(.30, .64), w = RR(-.1, .1); C.look(id, 2, [q * (1.02 + w * .5), q * RR(.95, 1.04), q * (.98 - w), Math.random() < (['maid', 'nurse', 'gym', 'gran', 'office', 'summer', 'doc'].includes(type) ? .04 : .18) ? 1 : 0]);
  C.look(id, 8, [...v(bot), pat]); C.look(id, 9, [...v(over), worn]); C.look(id, 10, [RR(-.008, type === 'gym' ? .008 : .034), RR(-.10, .13), RR(-.05, .06), RR(-.05, .05)]); C.look(id, 11, [J[4][1], J[4][2], eye[1] + .034, 0]); C.look(id, 12, [...v(hat), shoe]); C.look(id, 13, [...v(sec), 0]);
}
// the rescue team, one colour each
export const TEAM = [0xc8452e, 0x3f86c9, 0xd9a92c, 0x4fa35a];
export function uniform(id, type, n) { const C = G_.crowd, J = KINDS[type].J, eye = KINDS[type].near.eye[0], h = hex(TEAM[n % 4]), g = (h[0] + h[1] + h[2]) / 3, c = h.map(x => (x * .75 + g * .25) * .26), d = [[.020, .023, .026], [.030, .028, .022], [.018, .022, .030], [.026, .030, .022]][n % 4]; C.look(id, 0, [d[0] * 1.6, d[1] * 1.6, d[2] * 1.6, 6]); C.look(id, 1, [[.024, .018, .015, .3], [.09, .045, .022, .6], [.012, .011, .011, .2], [.045, .028, .02, .8]][n % 4]); C.look(id, 2, [.52, .51, .5, 0]); C.look(id, 8, [...d, 0]); C.look(id, 9, [...c, 1 + (n > 1 ? 2 : 0)]); C.look(id, 10, [.002, 0, 0, 0]); C.look(id, 11, [J[4][1], J[4][2], eye[1] + .034, 0]); C.look(id, 12, [...c.map(x => x * .8), .5]); C.look(id, 13, [...c, 0]); }
