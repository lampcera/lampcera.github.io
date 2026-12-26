// Draws the infected: one call per body type, however many there are.
import * as THREE from 'three';
import { crowdMat, crowdDepth, SKTEX, Q } from './gfx.js';
import { getJSON, getTex, decodeHuman } from './people.js';
import { NB } from './pose.js';
export const TYPES = ['clerk', 'maid', 'guard', 'nurse', 'cook', 'patient', 'youth', 'gym'], FOLK = ['lim', 'aisha', 'grace'], HOSTS = ['skitter', 'glutton', 'longreach', 'bulwark', 'siren'], KINDS = {};
const pf = n => HOSTS.includes(n) ? 'h_' : 'z_';
export async function loadCrowd(tick) { await Promise.all([...TYPES, ...FOLK, ...HOSTS].map(async n => { const [a, b, c, d, e] = await Promise.all([getJSON(`${pf(n)}${n}.json`), getJSON(`${pf(n)}${n}_far.json`), getTex(`${pf(n)}${n}_c.webp`, 1), getTex(`${pf(n)}${n}_n.webp`), getTex(`${pf(n)}${n}_r.webp`)]); KINDS[n] = { near: decodeHuman(a), far: decodeHuman(b), mat: crowdMat({ map: c, nrm: d, orm: e }), J: a.bones.map(q => q[2]) }; tick && tick(); })); }
const IW = 8; // tint, hair, skin, then five wounds
export class Crowd {
  constructor(scene, max) { this.max = max; this.B = new Float32Array(NB * 3 * 4 * max); this.I = new Float32Array(IW * 4 * max); const t = this.tB = new THREE.DataTexture(this.B, NB * 3, max, THREE.RGBAFormat, THREE.FloatType), u = this.tI = new THREE.DataTexture(this.I, IW, max, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = u.needsUpdate = true; SKTEX.tB.value = t; SKTEX.tI.value = u; this.free = Array.from({ length: max }, (_, i) => max - 1 - i); this.L = {}; const dep = this.dep = crowdDepth(); dep.side = THREE.DoubleSide; for (const n in KINDS) { const K = KINDS[n]; this.L[n] = ['near', 'far'].map(l => { const h = K[l], g = new THREE.InstancedBufferGeometry(); g.setIndex(h.geo.all.index); g.setAttribute('position', h.A.position); g.setAttribute('normal', h.A.normal); g.setAttribute('uv', h.A.uv); g.setAttribute('aux', h.A.aux); g.setAttribute('cSi', h.A.skinIndex); g.setAttribute('cSw', h.A.skinWeight); const id = new THREE.InstancedBufferAttribute(new Float32Array(max), 1); id.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aId', id); g.instanceCount = 0; const o = new THREE.Mesh(g, K.mat); o.customDepthMaterial = dep; o.frustumCulled = false; o.castShadow = o.receiveShadow = true; o.visible = false; scene.add(o); return { o, id, g, n: 0 }; }); } }
  take() { const i = this.free.pop(); if (i !== undefined) for (let k = 3; k < 8; k++) this.look(i, k, [0, -9, 0, .01]); return i; }
  give(i) { this.free.push(i); }
  look(i, k, v) { this.I.set(v, i * IW * 4 + k * 4); this.dirtyI = 1; }
  begin() { for (const n in this.L) for (const l of this.L[n]) l.n = 0; }
  put(i, type, sk, far) { this.B.set(sk.M, i * NB * 12); const l = this.L[type][far ? 1 : 0]; l.id.array[l.n++] = i; }
  end() { this.tB.needsUpdate = true; if (this.dirtyI) { this.tI.needsUpdate = true; this.dirtyI = 0; } for (const n in this.L) for (const l of this.L[n]) { l.g.instanceCount = l.n; l.o.visible = l.n > 0; if (l.n) l.id.needsUpdate = true; } }
}
