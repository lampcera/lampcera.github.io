// ===== ACTORS: anime characters that pose, emote, blink and talk =====
// Bodies: VRoid Studio sample models by pixiv (CC0 and free-use samples), recoloured and reshaped for this game.
const TOON = (() => {
  const d = new Uint8Array([150, 150, 150, 255, 205, 205, 205, 255, 255, 255, 255, 255, 255, 255, 255, 255]), t = new THREE.DataTexture(d, 4, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t;
})();
const toon = (color, o = {}) => new THREE.MeshToonMaterial({ color, gradientMap: TOON, ...o });
const INK = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { w: { value: .0022 }, c: { value: new THREE.Color('#2c1420') } }, vertexShader: 'uniform float w;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);p.xyz+=n*w*clamp(-p.z*.7,.6,3.);gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);}' });
const part = (geo, mat, x = 0, y = 0, z = 0, ink = true) => { const m = new THREE.Mesh(geo, typeof mat === 'string' ? toon(mat) : mat); m.position.set(x, y, z); if (ink) m.add(new THREE.Mesh(geo, INK)); return m; };

// ---------- hair made of painted locks. A lock is a run of points; it is widest in the middle and ends in a tip ----------
const HAIRMAT = {}; const hairMat = () => HAIRMAT.m || (HAIRMAT.m = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: TOON }));
function lock(list, pts, w, th, col, tip, o = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), N = o.n || 9, M = 6, pos = [], idx = [], cl = [], A = new THREE.Color(col), B = new THREE.Color(tip || col), S = new THREE.Color(o.shine || col), q = new THREE.Color(), cen = new THREE.Vector3(...(o.c || [0, .09, 0]));
  for (let i = 0; i <= N; i++) { const t = i / N, p = c.getPoint(t), T = c.getTangent(t), out = p.clone().sub(cen).normalize(), side = T.clone().cross(out).normalize(), up = side.clone().cross(T).normalize(), r = (o.blunt ? Math.min(1, (1 - t) * 7) : Math.pow(1 - t, .65)) * ((o.root ?? .45) + (1 - (o.root ?? .45)) * Math.min(1, t * 4)) + .02; for (let k = 0; k < M; k++) { const a = k / M * 6.2832; pos.push(...p.clone().addScaledVector(side, Math.cos(a) * w * r).addScaledVector(up, Math.sin(a) * th * r).toArray()); q.copy(A).lerp(B, t); if (o.shine && Math.abs(t - (o.at || .4)) < .08) q.lerp(S, .6); cl.push(q.r, q.g, q.b); } }
  for (let i = 0; i < N; i++) for (let k = 0; k < M; k++) { const a = i * M + k, b = i * M + (k + 1) % M; idx.push(a, b, a + M, b, b + M, a + M); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx); g.computeVertexNormals(); list.push(g);
}
const hairOut = (g, list, ink = true) => { const geo = mergeGeometries(list), m = new THREE.Mesh(geo, hairMat()); m.material.side = THREE.DoubleSide; g.add(m); if (ink) m.add(new THREE.Mesh(geo, INK)); return m; };
// a point on the skull: a = turn around the head (0 front, + their left), e = height angle, k = lift off the skin
const skull = (a, e, k = 0, s = {}) => { const X = (s.x || .094) + k, Y = (s.y || .108) + k, Zf = (s.f || .108) + k, Zb = (s.b || .112) + k, ce = Math.cos(e), z = Math.cos(a) * ce; return [Math.sin(a) * ce * X, (s.cy || .092) + Math.sin(e) * Y, z * (z > 0 ? Zf : Zb)]; };
const hsh = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };

// ---------- things people wear. Head space: x = their left, y = up, z = forward, origin = base of the skull ----------
const WEAR = {
  glasses(g, col = '#d9b45a', round = true, dark = false) {
    const mat = toon(col), lens = new THREE.MeshBasicMaterial({ color: dark ? '#2a1838' : '#e8f6ff', transparent: true, opacity: dark ? .88 : .16, depthWrite: false });
    [-1, 1].forEach(s => {
      const r = new THREE.Mesh(round ? new THREE.TorusGeometry(.0255, .0016, 6, 28) : new THREE.TorusGeometry(.026, .0019, 6, 28), mat); r.position.set(s * .034, .064, .098); r.rotation.y = s * .22; if (!round) r.scale.set(1.12, .74, 1);
      const l = new THREE.Mesh(new THREE.CircleGeometry(.025, 24), lens); l.position.copy(r.position); l.rotation.y = r.rotation.y; if (!round) l.scale.set(1.12, .74, 1);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(.002, .003, .085), mat); arm.position.set(s * .0655, .068, .052); arm.rotation.y = s * -.12; g.add(r, l, arm);
    });
    const b = new THREE.Mesh(new THREE.TorusGeometry(.008, .0014, 5, 10, Math.PI), mat); b.position.set(0, .064, .103); g.add(b);
  },
  hijab(g, col = '#ef7a61', dark = '#c9523d', trim = '#ffe0b0') {
    // a shell around the head with an oval left open for the face
    const NU = 48, NV = 16, pos = [], idx = [], c = [0, .086, -.012], R = [.112, .152, .134];
    for (let v = 0; v <= NV; v++) for (let u = 0; u < NU; u++) {
      const phi = u / NU * Math.PI * 2, s = v / NV, up = Math.sin(phi), a0 = up > 0 ? .69 - .27 * Math.pow(up, 1.4) : .69 + .19 * (-up), a = a0 + (Math.PI - a0) * Math.pow(s, .9);
      const f = 1 + .035 * Math.sin(phi * 5 + s * 6) * s * (1 - s) * 3 + (v === 0 ? -.07 : 0) + (v === 1 ? .02 : 0);
      pos.push(c[0] + R[0] * f * Math.sin(a) * Math.cos(phi), c[1] + R[1] * f * Math.sin(a) * up, c[2] + R[2] * f * Math.cos(a) * (Math.cos(a) > 0 ? .96 : 1));
    }
    for (let v = 0; v < NV; v++) for (let u = 0; u < NU; u++) { const a = v * NU + u, b = v * NU + (u + 1) % NU; idx.push(a, b, a + NU, b, b + NU, a + NU); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    g.add(part(geo, toon(col, { side: THREE.DoubleSide })));
    const nk = part(new THREE.CylinderGeometry(.066, .074, .13, 28, 1, true), toon(col, { side: THREE.DoubleSide }), 0, -.075, .004); g.add(nk);
    const band = new THREE.CatmullRomCurve3([...Array(20)].map((_, i) => { const u = Math.round(i / 20 * NU) % NU; return new THREE.Vector3(pos[u * 3] * .985, pos[u * 3 + 1] * .985 + .001, pos[u * 3 + 2] + .002); }), true);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(band, 60, .0035, 6, true), toon(trim)));
  },
  hijabCape(g, body, col = '#ef7a61', dark = '#c9523d') { // measured against the body, so it drapes instead of clipping
    const NU = 56, ys = [.022, .004, -.014, -.032, -.055, -.08, -.105, -.133, -.16, -.185], V = [], neck = body.humanoid.getRawBoneNode('neck').getWorldPosition(new THREE.Vector3()), chest = g.parent.getWorldPosition(new THREE.Vector3()), v = new THREE.Vector3();
    body.scene.traverse(o => { if (!o.isSkinnedMesh) return; const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const x = -v.x, y = v.y - neck.y, z = -v.z; if (y < .12 && y > -.24 && Math.abs(x) < .185) V.push([Math.atan2(z, x), y, Math.hypot(x, z)]); } });
    let prev = Array(NU).fill(.06); const pos = [], idx = [], dy = neck.y - chest.y;
    ys.forEach((y, r) => { let R = [...Array(NU)].map((_, u) => { const a = u / NU * 6.2832 - 3.1416; let m = 0; for (const q of V) { let d = Math.abs(q[0] - a); if (d > 3.1416) d = 6.2832 - d; if (d < .13 && Math.abs(q[1] - y) < .016) m = Math.max(m, q[2]); } return Math.max(m + .014, .07 + r * .002); }); for (let k = 0; k < 5; k++) R = R.map((c, u) => Math.max(c * .8, (R[(u + 1) % NU] + R[(u + NU - 1) % NU] + c * 2) / 4)); R = R.map((c, u) => Math.min(Math.max(c, prev[u] * .985), [.068, .073, .083, .098, .126, .158, .185, .205, .205, .205][r])); prev = R;
      R.forEach((c, u) => { const a = u / NU * 6.2832 - 3.1416, fr = Math.max(0, Math.sin(a)), side = Math.abs(Math.cos(a)), f = c * (1 + .018 * Math.sin(a * 9 + r * 1.3)); pos.push(f * Math.cos(a), y + dy + (r > 5 ? side ** 2 * .055 * (r - 5) / 4 - fr ** 3 * .03 * (r - 5) / 4 : 0), f * Math.sin(a)); }); });
    for (let r = 0; r < ys.length - 1; r++) for (let u = 0; u < NU; u++) { const a = r * NU + u, b = r * NU + (u + 1) % NU; idx.push(a, b, a + NU, b, b + NU, a + NU); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals(); g.add(part(geo, toon(col, { side: THREE.DoubleSide })));
    [[2, 5, 1], [4, 7, -1], [6, 8, 1]].forEach(([r0, r1, d]) => { const c = new THREE.CatmullRomCurve3([...Array(13)].map((_, q) => { const t = q / 12, u = Math.round(NU * (.54 + .42 * (d > 0 ? t : 1 - t))) % NU, r = r0 + (r1 - r0) * Math.sin(t * 2.2), lo = Math.floor(r), i = lo * NU + u, j = Math.min(ys.length - 1, lo + 1) * NU + u, k = r - lo; return new THREE.Vector3(...[0, 1, 2].map(a => (pos[i * 3 + a] * (1 - k) + pos[j * 3 + a] * k) * (a === 1 ? 1 : 1.012))); })); g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 40, .0028, 5), toon(dark))); });
  },
  // swept straight back from the forehead: Romeo with height, Ms. Kuroda flat and tight, Daigo pulled up to a knot
  slick(g, o = {}) {
    const L = [], S = o.skull || {}, n = o.n || 15, end = o.to || [0, .02, -.105];
    for (let r = 0; r < 3; r++) for (let i = 0; i < n; i++) { const u = (i + (r % 2 ? .5 : 0)) / (n - 1) * 2 - 1; if (Math.abs(u) > 1) continue; const a = u * (o.wide || 1.75), h = (o.line || .62) - Math.pow(Math.abs(u), 2.2) * (o.drop || .55) + r * .07 + (o.wild || 0) * (hsh(i * 7 + r * 31) - .5), lift = (o.lift || 0) * Math.pow(Math.cos(a * .5), 2), pts = [skull(a, h, .000, S), skull(a * .97, h + .16, .010 + lift, S)]; const grey = o.temple && Math.abs(u) > .55;
      const top = skull(a * .8, h + (1.35 - h) * .62, .012 + lift * .9, S), back = skull(Math.PI + a * -.45, .75 - Math.abs(u) * .45, .012, S); pts.push(top, back, [end[0] + a * (o.spread || .02), end[1] + hsh(i) * .01, end[2]]);
      const st = o.streak && i === o.streak && !r; lock(L, pts, o.w || .0165, o.th || .009, grey ? o.temple : st ? '#c9cede' : o.col, grey ? '#e6e2ea' : st ? '#eef1fa' : o.tip || o.col, { shine: o.shine, at: .34 + hsh(i + r * 40) * .06, n: 12, blunt: o.blunt, root: o.root || .5 }); }
    hairOut(g, L);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 26, 16, 0, 6.2832, 0, 1.75), toon(o.col)); cap.scale.set(.0965, .108, .110); cap.position.set(0, .094, -.012); cap.rotation.x = -.62; g.add(cap);
    if (o.bun) { const B = [], q = new THREE.Group(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832, C = (r, d, y) => [Math.cos(a + d) * r, y, Math.sin(a + d) * r]; lock(B, [C(.016, 0, -.012), C(.046, .6, .004), C(.044, 1.2, .034), C(.006, 1.9, .052)], .019, .012, o.col, o.col, { shine: o.shine, at: .5, c: [0, .015, 0], blunt: 1 }); } hairOut(q, B); q.position.set(0, .196, -.062); q.rotation.x = -.45; g.add(q); if (o.bun !== 2) { const st = part(new THREE.CylinderGeometry(.0024, .0024, .17, 8), '#c0203c', 0, .222, -.07); st.rotation.z = 1.2; g.add(st); g.add(part(new THREE.SphereGeometry(.008, 10, 8), '#ffd45e', -.079, .253, -.07)); } }
    if (o.knot) { const b = part(new THREE.SphereGeometry(.034, 16, 12), o.col, 0, .226, -.045); b.scale.set(1, .85, 1.35); g.add(b, part(new THREE.CylinderGeometry(.018, .026, .022, 14), '#ffffff', 0, .204, -.045)); }
  },
  // pudding-bowl cut, straight fringe
  bowl(g, col = '#1b2146', tip = '#2f3a78', shine = '#8a9cdb', S = {}) {
    const L = []; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.2832, f = Math.abs(a > Math.PI ? 6.2832 - a : a), e = f < .85 ? .20 : f < 1.35 ? .02 : -.30, k = .014 + (i % 2) * .004; lock(L, [skull(a, 1.5, .012, S), skull(a, 1.05, k + .006, S), skull(a, .62, k + .010, S), skull(a, (.62 + e) / 2, k + .010, S), skull(a, e, k + .003, S)], .0135, .008, col, tip, { shine, at: .42, blunt: 1, n: 11 }); } hairOut(g, L);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 26, 14, 0, 6.2832, 0, 1.25), toon(col)); cap.scale.set(.104, .116, .118); cap.position.y = .092; g.add(cap);
  },
  gogglesM(g) { const q = new THREE.Group(); WEAR.goggles(q); q.children.filter(c => c.geometry && c.geometry.type === 'TorusGeometry').forEach(c => q.remove(c)); q.scale.set(.90, .92, .93); q.position.set(0, .020, -.004); g.add(q); },
  // Adam: short sides, neat quiff
  quiff(g, col = '#17100f', tip = '#2a1c18', shine = '#6a4a40') {
    const L = []; for (let i = 0; i < 34; i++) { const a = i / 34 * 6.2832, f = Math.abs(a > Math.PI ? 6.2832 - a : a), e = f < .9 ? .34 : f < 1.35 ? .06 : -.24; if (f > .7) lock(L, [skull(a, .95, .006), skull(a, .5, .010), skull(a, e, .005)], .017, .007, col, tip, { blunt: 1, n: 7 }); }
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const u = (i + (r % 2) * .5) / 8 * 2 - 1, a = u * .95, h = .34 + r * .26 + Math.abs(u) * .05, up = .046 - r * .008 - Math.abs(u) * .014; lock(L, [skull(a, h, .000), skull(a * .95 + .06, h + .20, up * .75 + hsh(i + r * 9) * .008), skull(a * .8 + .18, h + .50, up), skull(a * .7 + .30, h + .86, up * .55 + .006)], .0215, .012, col, tip, { shine, at: .38, n: 9, root: .3 }); } hairOut(g, L);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 26, 14, 0, 6.2832, 0, 1.2), toon(col)); cap.scale.set(.097, .110, .112); cap.position.set(0, .092, -.004); cap.rotation.x = -.16; g.add(cap);
  },
  // Haru: a messy copper mop with teal ends
  fluffy(g, col = '#c2481c', tip = '#f08a4a', shine = '#ffc79a', dash = '#3fd0c8') {
    const L = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 26; i++) { const a = (i + r * .33) / 26 * 6.2832, f = Math.abs(a > Math.PI ? 6.2832 - a : a), k = i + r * 31, e = (f < .8 ? .02 + hsh(k) * .16 : f < 1.35 ? -.20 + hsh(k) * .14 : -.52 + hsh(k) * .16) + (2 - r) * .13, w = (hsh(k + 5) - .5) * .5, o = .016 + r * .006; lock(L, [skull(a - w * .5, 1.46 - r * .1, .034 - r * .004), skull(a, .98, .030 + r * .003), skull(a + w * .4, .50, .020 + r * .003 + hsh(k + 9) * .006), skull(a + w, e, .008 + hsh(k + 2) * .010)], .0215, .010, col, r === 0 && k % 3 === 0 ? dash : tip, { shine, at: .36, n: 10, root: .5 }); } hairOut(g, L);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 26, 14, 0, 6.2832, 0, 1.12), toon(col)); cap.scale.set(.102, .116, .117); cap.position.y = .094; g.add(cap);
    const T = []; for (let i = 0; i < 22; i++) { const a = i / 22 * 6.2832 + hsh(i + 60) * .3, e = .72 + hsh(i + 70) * .55; lock(T, [skull(a, e + .25, .014), skull(a + .06, e + .08, .036), skull(a + .16, e - .16, .044 + hsh(i + 80) * .010)], .0185, .010, col, i % 4 === 1 ? dash : tip, { shine, at: .5, n: 8, root: .8 }); } hairOut(g, T);
  },
  // Malik: locs, half tied up
  locs(g, col = '#1c1214', tip = '#3a241c', shine = '#8a5a3a') {
    const L = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 24; i++) { const a = .95 + (i + r * .5) / 23 * (6.2832 - 1.9), k = i + r * 40, l = .10 + hsh(k) * .05, p = skull(a, .05, .014 + r * .006); lock(L, [skull(a, .95, .008), skull(a, .5, .014 + r * .006), p, [p[0] * 1.10, p[1] - l * .6, p[2] * 1.08 - .008], [p[0] * 1.06 + (hsh(k + 3) - .5) * .02, p[1] - l * 1.2, p[2] * 1.06 - .006]], .0088, .0088, col, k % 11 === 3 ? '#d9a13c' : tip, { blunt: 1, n: 12, root: .8 }); }
    for (let i = 0; i < 13; i++) { const a = (i / 12 * 2 - 1) * 1.05; lock(L, [skull(a, .42 - Math.abs(a) * .16, .007), skull(a * .9, .86, .018), skull(a * .5, 1.3, .020), [0, .222, -.045]], .0115, .009, col, col, { blunt: 1, n: 10, root: .4, shine, at: .45 }); }
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832, q = .030 + hsh(i) * .016; lock(L, [[Math.cos(a) * .008, .216, -.045 + Math.sin(a) * .008], [Math.cos(a) * q * .7, .262 + hsh(i + 5) * .012, -.045 + Math.sin(a) * q * .7], [Math.cos(a) * q * 1.5, .252, -.045 + Math.sin(a) * q * 1.5], [Math.cos(a) * q * 1.8, .222 - hsh(i + 8) * .02, -.045 + Math.sin(a) * q * 1.8]], .0085, .0085, col, i % 4 ? tip : '#d9a13c', { blunt: 1, n: 9, root: .9, c: [0, .2, -.045] }); }
    hairOut(g, L); const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 26, 14, 0, 6.2832, 0, 1.24), toon(col)); cap.scale.set(.1015, .117, .1185); cap.position.set(0, .092, -.002); cap.rotation.x = -.20; g.add(cap); { // wide cloth band across the hairline
      const P = [], I = [], C = [], n = 48, c1 = new THREE.Color('#f2b632'), c2 = new THREE.Color('#c23a2a'); for (let r = 0; r < 5; r++) for (let i = 0; i <= n; i++) { const a = i / n * 6.2832, f = Math.cos(a), e = .30 + .20 * f + (r / 4 - .5) * .36 - .06 * f; P.push(...skull(a, e, .0165 - Math.abs(r - 2) * .0024)); const c = r === 1 || r === 3 ? c2 : c1; C.push(c.r, c.g, c.b); } for (let r = 0; r < 4; r++) for (let i = 0; i < n; i++) { const q = r * (n + 1) + i; I.push(q, q + 1, q + n + 1, q + 1, q + n + 2, q + n + 1); }
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); G.setIndex(I); G.computeVertexNormals(); const m = toon('#ffffff'); m.vertexColors = true; m.side = THREE.DoubleSide; const q = new THREE.Mesh(G, m); g.add(q); q.add(new THREE.Mesh(G, INK)); }
    const b = new THREE.Mesh(new THREE.TorusGeometry(.017, .006, 8, 18), toon('#f2b632')); b.position.set(0, .216, -.045); b.rotation.x = 1.57; g.add(b);
  },
  // short spiky fringe that shows under a cap
  fringe(g, col = '#2a1a12', tip = '#5a3a26') { const L = []; for (let i = 0; i < 26; i++) { const a = i / 26 * 6.2832, f = Math.abs(a > Math.PI ? 6.2832 - a : a), e = f < .8 ? .20 + hsh(i) * .14 : f < 1.4 ? .16 : -.18 + hsh(i) * .1; lock(L, [skull(a, 1.0, .006), skull(a, .6, .014), skull(a + (hsh(i) - .5) * .2, e, .012)], .017, .008, col, tip); } hairOut(g, L); },
  // what is left at 82: white tufts round the ears, a few brave hairs on top, eyebrows like caterpillars, a thin beard
  oldhair(g) {
    const W = '#e9e9ee', T = '#ffffff', L = [], S = { x: .093, y: .104, f: .110, b: .112, cy: .094 };
    for (const s of [-1, 1]) for (let r = 0; r < 3; r++) for (let i = 0; i < 11; i++) { const a = s * (1.30 + i * .17), e = .34 - r * .20 - (i > 5 ? .05 : 0), k = .006 + r * .004; lock(L, [skull(a, e, k, S), skull(a + s * .10, e - .06, k + .016 + hsh(i + r * 9) * .008, S), skull(a + s * .26, e - .17 - hsh(i * 3 + r) * .08, k + .010 + hsh(i + 7) * .018, S)], .019, .013, W, T, { n: 6 }); }
    hairOut(g, L); L.length = 0;
    for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) { const x = .012 + i * .0056; lock(L, [[s * x, .081 - Math.abs(i - 3) * .0005, .118 - x * x * 7], [s * (x + .010), .087 - i * .0007, .124 - x * x * 7], [s * (x + .020), .082 - i * .0019, .120 - x * x * 8.5], [s * (x + .024), .074 - i * .0022, .116 - x * x * 8.5]], .0058, .005, W, T, { n: 6, c: [0, .08, .02] }); }
      for (let i = 0; i < 4; i++) lock(L, [[s * (.004 + i * .005), .0165 - i * .0012, .124 - i * .0018], [s * (.016 + i * .006), .010 - i * .003, .122 - i * .003], [s * (.026 + i * .006), -.006 - i * .005, .110 - i * .004]], .0048, .004, W, T, { n: 6, c: [0, 0, .02] }); }
    for (let i = 0; i < 9; i++) { const x = (i - 4) * .0055, d = 1 - Math.abs(i - 4) / 6; lock(L, [[x, -.036, .104 - Math.abs(x) * .5], [x * 1.1, -.055, .108 - Math.abs(x) * .5], [x * .7 + (hsh(i) - .5) * .008, -.072 - d * .045, .100 + hsh(i) * .008]], .0062, .005, W, T, { n: 7, c: [0, -.05, .02] }); }
    hairOut(g, L, false);
  },
  studs(g, c = '#ffd45e') { [-1, 1].forEach(s => { const b = part(new THREE.SphereGeometry(.0055, 10, 8), c, s * .0815, .030, -.006); g.add(b); }); },
  clip(g, c = '#8a94c8') { const b = part(new THREE.BoxGeometry(.030, .007, .006), c, .083, .118, .062); b.rotation.set(.1, .95, .35); g.add(b); },
  alice(g, c = '#ff8a3a') { const P = []; for (let i = 0; i <= 24; i++) { const a = (i / 24 - .5) * Math.PI * 1.12; P.push(new THREE.Vector3(Math.sin(a) * .106, .088 + Math.cos(a) * .128, .026 - Math.cos(a) * .012)); } const m = part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 50, .0085, 8), c); g.add(m); },
  headband(g, c = '#ff7a1f') { const P = []; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.2832, q = skull(a, .34 + .16 * Math.cos(a), .017); P.push(new THREE.Vector3(...q)); } const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P, true), 70, .0085, 8, true), toon(c)); t.scale.y = 1; g.add(t); },
  songkok(g) { const c = part(new THREE.CylinderGeometry(.100, .1045, .072, 36), '#17141c', 0, .178, -.012); c.scale.z = 1.14; c.rotation.x = -.10; g.add(c); const r = new THREE.Mesh(new THREE.TorusGeometry(.105, .003, 6, 40), toon('#3a3344')); r.position.set(0, .143, -.009); r.rotation.x = Math.PI / 2 - .10; r.scale.y = 1.14; g.add(r); const L = []; for (let i = 0; i < 26; i++) { const a = 1.15 + i / 25 * (6.2832 - 2.3); lock(L, [skull(a, .55, .004), skull(a, .15, .008), skull(a, -.22, .004)], .016, .006, '#120e10', '#1e181a', { blunt: 1, n: 6 }); } hairOut(g, L); },
  // balding: hair round the sides and back only
  sides(g, col = '#8d8f98', tip = '#c9cbd4', thin = 0) { const L = [], S = { x: .096, y: .108, f: .112, b: .114, cy: .094 }; for (const s of [-1, 1]) for (let r = 0; r < 4; r++) for (let i = 0; i < 14; i++) { const a = s * (1.22 + i * .145), e = .42 - r * .19 - (i > 7 ? .04 : 0); lock(L, [skull(a, e, .003, S), skull(a + s * .06, e - .10, .010 + hsh(i + r * 9) * .003, S), skull(a + s * .12, e - .24, .005, S)], .0165, .008, col, tip, { n: 6, blunt: 1 }); } if (thin) for (let i = 0; i < 5; i++) { const x = (i - 2) * .3; lock(L, [skull(x, .55, .002, S), skull(x * .8, 1.0, .006, S), skull(x * .5, 1.45, .004, S)], .004, .003, col, tip, { n: 7 }); } hairOut(g, L); },
  // short sporty cut
  crop(g, col = '#15100e', tip = '#2c211c', shine = '#6a564c') { const L = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 28; i++) { const a = (i + r * .4) / 28 * 6.2832, f = Math.abs(a > Math.PI ? 6.2832 - a : a), e = (f < .9 ? .50 : f < 1.35 ? .10 : -.26) + r * .24, k = i + r * 31; lock(L, [skull(a, Math.min(1.5, e + .55), .004), skull(a, e + .22, .014 + hsh(k) * .006), skull(a + (hsh(k + 3) - .5) * .25, e, f < .9 ? .022 : .006)], .0165, .008, col, tip, { shine, at: .4, n: 7, root: .6 }); } for (let i = 0; i < 26; i++) { const a = i / 26 * 6.2832 + hsh(i) * .3, e = .75 + hsh(i + 40) * .6; lock(L, [skull(a, e, .004), skull(a, e + .1, .030), skull(a + .15, e + .22, .040 + hsh(i + 9) * .008)], .013, .008, col, tip, { shine, at: .5, n: 6, root: .8 }); } hairOut(g, L); const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 26, 14, 0, 6.2832, 0, 1.12), toon(col)); cap.scale.set(.099, .112, .114); cap.position.set(0, .093, -.006); cap.rotation.x = -.18; g.add(cap); },
  curly(g, col = '#0f0a0a', tip = '#2a1c18', shine = '#6a4a3c') { const L = []; for (let i = 0; i < 150; i++) { const y = 1 - i / 150 * 1.25, r = Math.sqrt(Math.max(0, 1 - y * y)), th = i * 2.39996, e = Math.asin(Math.max(-1, Math.min(1, y))), a = th % 6.2832, f = Math.abs(a > Math.PI ? 6.2832 - a : a); if (e < (f < .95 ? .42 : f < 1.4 ? .05 : -.35)) continue; const p = skull(a, e, .010 + hsh(i) * .010), q = .017 + hsh(i + 3) * .006, C = []; for (let k = 0; k < 6; k++) { const u = k * 1.25 + hsh(i + 7) * 6; C.push([p[0] * (1 + k * .012) + Math.cos(u) * q * .55, p[1] + Math.sin(u) * q * .6 + k * .001, p[2] * (1 + k * .012) + Math.sin(u + 1) * q * .55]); } lock(L, C, .0085, .008, col, tip, { shine: i % 3 ? null : shine, at: .5, n: 9, blunt: 1, root: .8 }); } hairOut(g, L); const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 26, 14, 0, 6.2832, 0, 1.22), toon(col)); cap.scale.set(.103, .116, .118); cap.position.set(0, .093, -.006); cap.rotation.x = -.16; g.add(cap); },
  // side parting swept across the forehead
  part(g, col = '#4a2c18', tip = '#8a5a34', shine = '#e8b880') { const L = [], A = .55; for (let i = 0; i < 30; i++) { const a = i / 30 * 6.2832, f = Math.abs(a > Math.PI ? 6.2832 - a : a), e = f < 1.0 ? .5 : f < 1.4 ? -.02 : -.32; if (f > .85) for (const r of [0, 1]) lock(L, [skull(a, 1.25, .010), skull(a, .7, .016 + r * .003), skull(a + .05, e + r * .22, .006 + r * .006)], .0175, .008, col, tip, { shine, at: .35, blunt: r, n: 8 }); } for (let r = 0; r < 3; r++) for (let i = 0; i < 11; i++) { const u = i / 10, s = 1, a0 = A - r * .06, e0 = .72 + u * .72, end = -1.15 + u * .55 + r * .1; lock(L, [skull(a0, e0, .004), skull(a0 - .35, e0 + .04 - u * .1, .030 - r * .004), skull(-.15 - u * .2, .62 + u * .42 - r * .08, .032 - r * .004), skull(end * .8, .36 + u * .25 - r * .10 + hsh(i + r * 11) * .06, .018)], .0195, .010, col, tip, { shine, at: .45, n: 11, root: .4 }); } for (let i = 0; i < 6; i++) lock(L, [skull(A, .72 + i * .12, .004), skull(A + .3, .66 + i * .1, .022), skull(A + .75, .34 + i * .08, .010)], .018, .009, col, tip, { shine, at: .4, n: 8 }); hairOut(g, L); const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 26, 14, 0, 6.2832, 0, 1.2), toon(col)); cap.scale.set(.1005, .114, .116); cap.position.set(0, .093, -.005); cap.rotation.x = -.20; g.add(cap); },
  // Rachel: long side-swept waves over the shoulders
  wave(g, col = '#3a2016', tip = '#7a4a2e', shine = '#d9a06a') { const L = [], A = .5; for (let r = 0; r < 2; r++) for (let i = 0; i < 30; i++) { const a = .62 + (i + r * .5) / 29 * (6.2832 - 1.24), f = a > Math.PI ? 6.2832 - a : a, sd = a > Math.PI ? -1 : 1, k = i + r * 40, l = .19 + hsh(k) * .035, p = skull(a, .06, .020 + r * .006), w = .014; const pts = [skull(a * .9 + .25, 1.42, .012), skull(a, .72, .020 + r * .004), p]; for (let q = 1; q <= 5; q++) pts.push([p[0] * (1.06 + .05 * q * .5) + Math.sin(q * 1.9 + hsh(k) * 2) * w, p[1] - l * q / 5, p[2] * (1.02 - (f < 1.2 ? .02 * q : 0)) + Math.cos(q * 1.9 + hsh(k)) * w * .7 + (f < 1.3 ? .010 : -.004)]); lock(L, pts, .0165, .0095, col, tip, { shine, at: .26, n: 15, root: .5 }); } for (let i = 0; i < 9; i++) { const u = i / 8; lock(L, [skull(A, .50 + u * .9, .010), skull(A - .4, .84 + u * .4, .030), skull(-.45, .62 + u * .3, .026), skull(-1.0, .30 + u * .25, .020), skull(-1.22, -.10 + u * .1, .020)], .021, .010, col, tip, { shine, at: .4, n: 12, root: .85 }); lock(L, [skull(A, .50 + u * .9, .010), skull(A + .3, .66 + u * .4, .022), skull(1.05, .30 + u * .25, .020), skull(1.24, -.12 + u * .1, .020)], .019, .010, col, tip, { shine, at: .4, n: 10, root: .85 }); } hairOut(g, L); const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 26, 14, 0, 6.2832, 0, 1.3), toon(col)); cap.scale.set(.104, .119, .121); cap.position.set(0, .092, -.006); cap.rotation.x = -.20; g.add(cap); },
  headphones2(g) { WEAR.headphones(g); g.traverse(o => { if (o.material && o.material.color && o.material !== INK) o.material = toon('#2a3040'); }); },
  specs(g, C = '#2a2f4a') { [-1, 1].forEach(s => { const r = new THREE.Mesh(new THREE.TorusGeometry(.026, .0026, 8, 30), toon(C)); r.position.set(s * .034, .062, .104); r.rotation.y = s * .2; const l = new THREE.Mesh(new THREE.CircleGeometry(.025, 24), new THREE.MeshBasicMaterial({ color: '#dff3ff', transparent: true, opacity: .22, depthWrite: false })); l.position.copy(r.position); l.rotation.y = r.rotation.y; const a = new THREE.Mesh(new THREE.BoxGeometry(.003, .004, .1), toon(C)); a.position.set(s * .066, .066, .05); a.rotation.y = s * -.15; g.add(r, l, a); }); const b = new THREE.Mesh(new THREE.BoxGeometry(.018, .003, .003), toon(C)); b.position.set(0, .066, .11); g.add(b); },
  towel(g, col = '#fffaf0', line = '#3f7ad0') { const c = new THREE.CatmullRomCurve3([[-.075, -.135, .165], [-.095, -.03, .135], [-.105, .035, .03], [-.05, .055, -.085], [.05, .055, -.085], [.105, .035, .03], [.095, -.03, .135], [.075, -.15, .168]].map(p => new THREE.Vector3(...p))), geo = new THREE.TubeGeometry(c, 40, .024, 8, false), m = part(geo, col); g.add(m); [.03, .06, .94, .97].forEach(t => { const p = c.getPoint(t), r = new THREE.Mesh(new THREE.TorusGeometry(.0242, .003, 5, 16), toon(line)); r.position.copy(p); r.lookAt(p.clone().add(c.getTangent(t))); g.add(r); }); },
  chain(g) { const c = new THREE.CatmullRomCurve3([[-.062, .02, .045], [-.05, -.03, .085], [0, -.075, .112], [.05, -.03, .085], [.062, .02, .045]].map(p => new THREE.Vector3(...p))); g.add(part(new THREE.TubeGeometry(c, 40, .003, 6), '#ffcf4a')); },
  goggles(g) { [-1, 1].forEach(s => { const r = part(new THREE.CylinderGeometry(.027, .03, .02, 20), '#5a3b22', s * .036, .185, .088); r.rotation.x = Math.PI / 2 - .55; const l = new THREE.Mesh(new THREE.CircleGeometry(.022, 20), new THREE.MeshBasicMaterial({ color: '#9ff0ff' })); l.position.set(0, .011, 0); l.rotation.x = -Math.PI / 2; r.add(l); const sh = new THREE.Mesh(new THREE.CircleGeometry(.006, 10), new THREE.MeshBasicMaterial({ color: '#fff' })); sh.position.set(-.007, .0115, -.008); sh.rotation.x = -Math.PI / 2; r.add(sh); g.add(r); }); const b = new THREE.Mesh(new THREE.TorusGeometry(.112, .006, 6, 40), toon('#5a3b22')); b.position.set(0, .165, -.008); b.rotation.x = Math.PI / 2 - .2; b.scale.set(1, 1.12, 1); g.add(b); },
  hearing(g) { [-1, 1].forEach(s => { const a = part(new THREE.SphereGeometry(.009, 12, 10), '#19c8c8', s * .079, .062, -.004); a.scale.set(.7, 1.5, 1); const w = new THREE.Mesh(new THREE.TorusGeometry(.011, .0018, 5, 14, Math.PI * 1.2), toon('#19c8c8')); w.position.set(s * .079, .072, .004); w.rotation.y = Math.PI / 2; g.add(a, w); }); },
  headphones(g) { const m = new THREE.Mesh(new THREE.TorusGeometry(.082, .008, 8, 30, Math.PI), toon('#f4ebdc')); m.rotation.x = -Math.PI / 2 + .35; m.rotation.z = Math.PI; m.position.set(0, -.045, .0); g.add(m); [-1, 1].forEach(s => { const c = part(new THREE.CylinderGeometry(.026, .026, .022, 20), '#f4ebdc', s * .066, -.075, .062); c.rotation.set(Math.PI / 2 - .3, 0, s * .5); g.add(c); }); },
  cap(g) { const c = '#ffc928'; const d = part(new THREE.SphereGeometry(.137, 26, 14, 0, Math.PI * 2, 0, Math.PI * .5), c, 0, .122, -.006); d.scale.set(1, .93, 1.06); const br = part(new THREE.CylinderGeometry(.095, .1, .008, 24, 1, false, -Math.PI / 2, Math.PI), '#e8a410', 0, .122, -.1); br.rotation.y = Math.PI; br.rotation.x = .1; const bt = part(new THREE.SphereGeometry(.01, 10, 8), '#fff', 0, .252, -.006); g.add(d, br, bt); },
  plaster(g) { const p = new THREE.Mesh(new THREE.BoxGeometry(.03, .009, .003), toon('#fff1dc')); p.position.set(0, .045, .1085); p.rotation.set(-.3, 0, .14); const q = new THREE.Mesh(new THREE.BoxGeometry(.01, .007, .004), toon('#e8b48a')); p.add(q); g.add(p); },
  lolly(g) { const s = part(new THREE.CylinderGeometry(.0013, .0013, .04, 6), '#ffffff', -.012, .0125, .117, false); s.rotation.set(1.25, 0, .5); g.add(s); },
  scarf(g, col) { const N = 40, pos = [], idx = [], rows = [[.03, .058, .06], [.03, .082, .084], [.008, .104, .106], [-.026, .112, .114], [-.052, .1, .104], [-.056, .07, .07]]; rows.forEach(([y, a, b], v) => { for (let u = 0; u < N; u++) { const p = u / N * 6.2832, f = 1 + .05 * Math.sin(p * 4 + v); pos.push(a * f * Math.cos(p), y + .008 * Math.sin(p * 3), b * f * Math.sin(p) + .008); } }); for (let v = 0; v < rows.length - 1; v++) for (let u = 0; u < N; u++) { const a = v * N + u, b = v * N + (u + 1) % N; idx.push(a, a + N, b, b, a + N, b + N); } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals(); g.add(part(geo, toon(col, { side: THREE.DoubleSide }))); const t = part(new THREE.BoxGeometry(.06, .17, .016), col, .04, -.13, .128); t.rotation.set(-.12, .12, -.08); g.add(t); },
  violin(g) { const w = '#a8501c'; [[0, .055], [.085, .047]].forEach(([y, r]) => { const b = part(new THREE.CylinderGeometry(r, r, .022, 24), w, 0, y, 0); b.rotation.x = Math.PI / 2; g.add(b); }); const n = part(new THREE.BoxGeometry(.017, .19, .014), '#24140f', 0, .2, .008); g.add(n); g.add(part(new THREE.BoxGeometry(.014, .05, .02), w, 0, .31, 0)); for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(.0009, .28, .0009), new THREE.MeshBasicMaterial({ color: '#fff' })); s.position.set((i - 1.5) * .003, .15, .021); g.add(s); } },
  bow(g) { const s = part(new THREE.CylinderGeometry(.0024, .0024, .5, 6), '#5a2a12', 0, 0, .012, false); g.add(s); const h = new THREE.Mesh(new THREE.BoxGeometry(.004, .47, .001), new THREE.MeshBasicMaterial({ color: '#fff' })); g.add(h); },
  broom(g) { g.add(part(new THREE.CylinderGeometry(.009, .009, 1.15, 8), '#a8743f', 0, .35, 0)); const b = part(new THREE.CylinderGeometry(.035, .11, .3, 14), '#dcb45c', 0, -.33, 0); b.scale.z = .5; g.add(b); const r = part(new THREE.TorusGeometry(.04, .006, 6, 18), '#b8323a', 0, -.19, 0); r.rotation.x = Math.PI / 2; r.scale.y = .55; g.add(r); },
  tablet(g) { g.add(part(new THREE.BoxGeometry(.17, .115, .008), '#1f2433')); const s = new THREE.Mesh(new THREE.PlaneGeometry(.15, .1), new THREE.MeshBasicMaterial({ color: '#8fe3ff' })); s.position.z = -.005; s.rotation.y = Math.PI; g.add(s); },
  radish(g, hy = .5) { // the costume of shame, with a hole for the face of shame
    const pts = [[0, -.95], [.05, -.93], [.17, -.75], [.29, -.35], [.35, .02], [.34, .34], [.30, hy + .04], [.23, hy + .22], [.12, hy + .30], [0, hy + .32]].map(([x, y]) => new THREE.Vector2(x, y)), crv = new THREE.SplineCurve(pts).getPoints(60); let geo = new THREE.LatheGeometry(crv.map(q => new THREE.Vector2(Math.max(0, q.x), q.y)), 72);
    const P = geo.attributes.position, I = geo.index.array, keep = []; for (let i = 0; i < I.length; i += 3) { let x = 0, y = 0, z = 0; for (let k = 0; k < 3; k++) { x += P.getX(I[i + k]) / 3; y += P.getY(I[i + k]) / 3; z += P.getZ(I[i + k]) / 3; } if (z > 0 && (x / .145) ** 2 + ((y - hy + .01) / .175) ** 2 < 1) continue; keep.push(I[i], I[i + 1], I[i + 2]); } geo.setIndex(keep);
    g.add(new THREE.Mesh(geo, toon('#ece8da', { side: THREE.DoubleSide }))); const rim = []; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.2832, x = Math.cos(a) * .147, y = hy - .01 + Math.sin(a) * .177; let r = .3; for (let k = 1; k < crv.length; k++) if (crv[k].y >= y) { r = crv[k].x; break; } rim.push(new THREE.Vector3(x, y, Math.sqrt(Math.max(.001, r * r - x * x)))); } g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rim, true), 80, .011, 8, true), toon('#c9dba6')));
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28, l = part(new THREE.SphereGeometry(.09, 12, 8), i % 2 ? '#4fae4a' : '#74cc5c', Math.cos(a) * .1, hy + .50, Math.sin(a) * .1); l.scale.set(.55, 2.7, .22); l.rotation.set(Math.sin(a) * .5, -a, -Math.cos(a) * .5); g.add(l); }
  },
};
// which life is being played: 'm' or 'f'
let SEX = 'm'; const sx = id => id === 'hero' && SEX === 'f' ? 'hero_f' : id, LK = id => LOOKS[sx(id)] || LOOKS[id] || {};
const HJ = (c, d, t) => ({ wear: [['hijab', c, d, t]], chest: ['hijabCape', c, d] });
const LOOKS = {
  hero: {}, hero_f: { scale: 1.02 },
  aisyah: { ...HJ('#a3243f', '#7a1830', '#ffd9c4'), scale: 1.09 }, nurin: { ...HJ('#5b1a3c', '#40102a', '#e8b8cc'), scale: 1.12 }, siti: { ...HJ('#fbfbfd', '#c4cad8', '#3a7bd5'), chest: ['hijabCape', '#fbfbfd', '#c4cad8'], scale: 1.05 },
  farah: { ...HJ('#8fd0ec', '#5aa7cf', '#ffffff'), scale: 1.05 }, ros: { ...HJ('#f06aa8', '#c23f80', '#ffd36e'), scale: .99 }, sharifah: { ...HJ('#f1e4c4', '#cdb680', '#d9b45a'), scale: 1.08 },
  puanlim: { wear: [['slick', { col: '#5a5258', shine: '#b8b0b4', line: .32, drop: .26, n: 21, w: .0135, th: .008, to: [0, .17, -.085], spread: .012, bun: 2 }], ['glasses', '#7a3a2a', false]], scale: 1.05 },
  melissa: { scale: 1.12, wear: [['studs', '#ffd45e']] }, meiling: { wear: [['glasses', '#4a3a2e', true]], scale: 1.09 }, priya: { scale: 1.0, wear: [['studs', '#ffcf4a']] },
  hana: { wear: [['alice', '#ff8a3a']], scale: 1.0 }, vivian: { scale: 1.04, wear: [['studs', '#e8f0ff'], ['clip', '#8a94c8']] }, mum: { scale: .97, wear: [['studs', '#5fae7a']] },
  rachel: { wear: [['wave', '#4a2a1c', '#6e432c', '#c08a5c'], ['studs', '#ffd45e']], scale: 1.05 },
  daniel: { neck: ['headphones2'] }, kevin: { wear: [['crop', '#15100e', '#2c211c', '#6a564c'], ['headband', '#ff7a1f']], scale: 1.02 }, kavi: { wear: [['curly', '#0f0a0a', '#2a1c18', '#6a4a3c']], scale: .97 },
  arjun: { wear: [['fluffy', '#0f0b0b', '#241a17', '#6a5248', '#3a2a24']], scale: 1.02 }, vincent: { wear: [['glasses', '#16161d', false]], scale: .98 }, ryan: { scale: 1.02 },
  marcus: { wear: [['specs', '#23262f']], scale: 1.0 }, kenneth: { wear: ['sides'], scale: .98 }, seng: { wear: [['sides', '#c9c9d0', '#ffffff', 1]], neck: [['towel', '#fffaf0', '#d0483f']], stoop: .16, scale: 1.05 },
  rahim: { wear: ['songkok', ['glasses', '#3a2a1a', false]], scale: 1.0 }, datoong: { wear: [['glasses', '#c9a24a', true]], scale: 1.03 },
};

// ---------- poses. Hands: [outward, up, forward] from the shoulder in arm lengths; P = elbow direction ----------
const REST = { h: [.20, -.955, .07], p: [.55, -.1, -1], f: 'relax' };
const both = (h, p, f, r) => ({ L: { h, p, f, r }, R: { h, p, f, r } });
const POSES = {
  idle: { L: REST, R: REST },
  relaxed: { L: { h: [.17, -.95, .10], f: 'relax' }, R: { h: [.25, -.93, .02], f: 'relax' }, sp: [.02, 0, .02], hd: [0, .05, .05], hip: .03 },
  hips: { ...both([.10, -.60, -.02], [1, -.05, -.35], 'fist'), sp: [-.05, 0, 0], hip: .02 },
  hipOne: { L: REST, R: { h: [.10, -.60, -.02], p: [1, 0, -.35], f: 'fist' }, sp: [-.02, .08, -.06], hd: [0, -.05, .1], hip: -.045 },
  cross: { L: { h: [-.50, -.43, .36], p: [.75, -1, .1], f: 'fist' }, R: { h: [-.58, -.33, .42], p: [.75, -1, .1], f: 'relax' }, sp: [-.05, 0, 0] },
  clasp: { ...both([-.36, -.76, .36], [1, -.4, -.3], 'relax'), sp: [.05, 0, 0], hd: [.1, 0, 0], in: .5 },
  shy: { L: { h: [-.42, -.28, .42], p: [.8, -1, 0], f: 'relax' }, R: { h: [-.44, -.33, .36], p: [.8, -1, 0], f: 'relax' }, sp: [.08, .12, 0], hd: [.16, .22, .08], in: 1 },
  shyBack: { ...both([.0, -.80, -.28], [1, 0, -.4], 'relax'), sp: [.02, .15, .03], hd: [.08, -.18, .14], in: .8 },
  cheek: { L: { h: [-.13, .20, .34], p: [.6, -1, .3], f: 'open' }, R: { h: [-.13, .20, .34], p: [.6, -1, .3], f: 'open' }, sp: [.05, 0, .05], hd: [.12, 0, .1], in: 1 },
  think: { L: { h: [-.45, -.50, .36], p: [.6, -1, 0], f: 'relax' }, R: { h: [-.33, .02, .36], p: [.35, -1, .25], f: 'fist' }, sp: [.03, 0, 0], hd: [.08, -.1, -.08] },
  wave: { L: REST, R: { h: [.42, .42, .28], p: [.9, -1, .1], f: 'open', sway: .16 }, sp: [0, 0, -.05], hd: [0, 0, .1] },
  point: { L: { h: [.10, -.60, -.02], p: [1, 0, -.35], f: 'fist' }, R: { h: [-.10, -.02, .93], p: [.4, -1, 0], f: 'point' }, sp: [.12, -.18, 0] },
  pointUp: { L: { h: [.10, -.60, -.02], p: [1, 0, -.35], f: 'fist' }, R: { h: [.02, .22, .48], p: [.7, -1, 0], f: 'point' }, sp: [-.02, 0, 0], hd: [-.05, 0, .06] },
  cheer: { ...both([.38, .84, .10], [1, .1, .2], 'fist'), sp: [-.12, 0, 0], hd: [-.18, 0, 0], hop: 1 },
  fist: { L: REST, R: { h: [-.06, .12, .52], p: [.8, -1, 0], f: 'fist' }, sp: [.04, 0, 0] },
  fists: { ...both([.0, -.18, .50], [.9, -1, 0], 'fist'), sp: [.10, 0, 0], hd: [.02, 0, 0] },
  yell: { ...both([.38, -.62, -.15], [.8, .3, -1], 'fist'), sp: [.24, 0, 0], hd: [-.12, 0, 0] },
  shock: { ...both([.30, .02, .50], [.9, -1, 0], 'open'), sp: [-.20, 0, 0], hd: [-.06, 0, 0], step: -.12 },
  gasp: { L: { h: [-.36, .06, .34], p: [.5, -1, .2], f: 'open' }, R: { h: [-.34, .04, .36], p: [.5, -1, .2], f: 'open' }, sp: [-.06, 0, 0], hd: [-.03, 0, 0] },
  laugh: { L: { h: [-.28, -.48, .26], p: [1, -.4, 0], f: 'relax' }, R: { h: [-.30, .06, .36], p: [.6, -1, .2], f: 'fist' }, sp: [.16, 0, .04], hd: [-.10, 0, .12], shake: 1 },
  bigLaugh: { ...both([-.22, -.48, .28], [1, -.3, -.2], 'open'), sp: [-.20, 0, 0], hd: [-.30, 0, .05], shake: 1 },
  sad: { L: { h: [.30, -.88, .20], f: 'relax' }, R: { h: [-.44, -.30, .22], p: [.7, -1, 0], f: 'relax' }, sp: [.14, 0, 0], hd: [.30, .12, 0], in: .5 },
  slump: { ...both([.10, -.95, .20], [.6, 0, -1], 'relax'), sp: [.26, 0, 0], hd: [.38, 0, .05] },
  wipe: { L: REST, R: { h: [-.30, .26, .30], p: [.6, -1, .2], f: 'fist', sway: .04 }, sp: [.12, 0, 0], hd: [.24, .1, 0] },
  shrug: { ...both([.40, -.42, .38], [.6, -1, -.2], 'open', 1), sp: [-.03, 0, 0], hd: [0, 0, .16] },
  scratch: { L: REST, R: { h: [-.02, .50, -.06], p: [1, .1, .3], f: 'relax', sway: .03 }, sp: [0, 0, .05], hd: [.08, .15, -.14] },
  facepalm: { L: REST, R: { h: [-.30, .20, .46], p: [.6, -1, .3], f: 'open' }, sp: [.10, 0, 0], hd: [.26, 0, 0] },
  smug: { L: { h: [-.45, -.50, .34], p: [.6, -1, 0], f: 'relax' }, R: { h: [-.10, .02, .42], p: [.8, -1, .1], f: 'relax' }, sp: [-.06, .16, 0], hd: [-.12, -.14, -.08], hip: .035 },
  hair: { L: { h: [.10, -.60, -.02], p: [1, 0, -.35], f: 'fist' }, R: { h: [.0, .40, .05], p: [1, -.1, .5], f: 'relax' }, sp: [-.05, -.1, .05], hd: [-.08, .12, .12], hip: -.04 },
  offer: { L: REST, R: { h: [-.08, -.22, .68], p: [.5, -1, 0], f: 'open', r: 1 }, sp: [.10, 0, 0], hd: [.05, 0, 0] },
  arms: { ...both([.86, .20, .28], [.2, -1, -.2], 'open', 1), sp: [-.10, 0, 0], hd: [-.10, 0, 0] },
  bow: { ...both([.10, -.93, .20], [.6, 0, -1], 'open'), sp: [.70, 0, 0], hd: [.24, 0, 0] },
  behind: { ...both([.0, -.78, -.30], [1, 0, -.4], 'relax'), sp: [.05, 0, 0] },
  broom: { L: { h: [-.42, -.40, .44], p: [.8, -1, 0], f: 'fist' }, R: { h: [-.02, -.12, .50], p: [.9, -1, 0], f: 'fist' }, sp: [.05, 0, 0], hd: [.05, 0, 0], prop: 1 },
  tablet: { ...both([-.26, -.42, .46], [.8, -1, 0], 'fist'), sp: [.05, 0, 0], hd: [.12, 0, 0] },
  sign: { ...both([.0, -.25, .46], [.8, -1, 0], 'open'), sp: [.03, 0, 0], sign: 1 },
  violin: { L: { h: [.34, .02, .62], p: [.5, -1, .2], f: 'fist' }, R: { h: [-.28, -.05, .46], p: [1, -.5, .2], f: 'fist', bow: 1 }, sp: [-.02, .12, 0], hd: [.12, .30, .20], prop: 1 },
  walk: { L: REST, R: REST, walk: 1 }, lean: { L: REST, R: { h: [.72, .32, .10], p: [.3, -1, 0], f: 'open' }, sp: [0, 0, -.22], hd: [0, -.1, .16], hip: .06 },
  hug: { ...both([-.12, -.10, .72], [1, -.4, 0], 'open'), sp: [.08, 0, 0], hd: [.05, .15, .12] }, dance: { ...both([.40, .45, .2], [1, -.6, 0], 'open'), dance: 1 },
};
// who does what for each feeling, so nobody acts alike
const MOOD = {
  _: { neutral: ['idle', 'relaxed'], smile: ['relaxed', 'hipOne'], laugh: ['laugh', 'bigLaugh'], blush: ['shy', 'scratch'], sad: ['sad', 'slump'], angry: ['fists', 'point'], shock: ['shock', 'gasp'], smirk: ['smug', 'cross'] },
  aisyah: { neutral: ['cross', 'relaxed'], smile: ['hipOne', 'clasp'], laugh: ['laugh'], blush: ['shyBack', 'shy'], sad: ['cross', 'sad'], angry: ['point', 'hips'], smirk: ['cross', 'hips'], shock: ['gasp', 'shock'] },
  meiling: { neutral: ['clasp', 'shyBack'], smile: ['clasp', 'cheek'], laugh: ['laugh'], blush: ['cheek', 'shy'], sad: ['sad'], angry: ['fists'], shock: ['gasp'] },
  arjun: { neutral: ['hipOne', 'relaxed'], smile: ['relaxed', 'offer'], laugh: ['bigLaugh', 'laugh'], blush: ['scratch'], sad: ['slump'], angry: ['point', 'fists'], smirk: ['smug', 'hair'], shock: ['shock'] },
  daniel: { neutral: ['relaxed', 'scratch'], smile: ['fist', 'wave'], laugh: ['cheer', 'arms', 'fist'], blush: ['scratch', 'shyBack'], sad: ['wipe', 'slump'], shock: ['shock', 'arms'], angry: ['fists', 'yell'] },
  vincent: { neutral: ['behind', 'cross'], smile: ['behind', 'offer'], smirk: ['cross', 'smug', 'think'], sad: ['slump', 'behind'], angry: ['point', 'fists'], shock: ['gasp', 'shock'], laugh: ['laugh'] },
  kenneth: { neutral: ['hips', 'think'], smile: ['hips', 'offer'], angry: ['point', 'hips'], sad: ['facepalm', 'slump'], shock: ['gasp'] },
  ros: { neutral: ['hips', 'think'], smile: ['offer', 'hips'], smirk: ['pointUp', 'smug'], laugh: ['bigLaugh', 'laugh'], sad: ['cheek', 'sad'], angry: ['hips', 'yell'], shock: ['gasp', 'cheek'] },
  siti: { neutral: ['cross', 'clasp'], smile: ['hips', 'clasp'], laugh: ['laugh'], sad: ['sad'], angry: ['point', 'hips'], smirk: ['cross'], shock: ['gasp'] },
  kevin: { neutral: ['hips', 'relaxed'], smile: ['fist', 'hips'], laugh: ['bigLaugh', 'cheer'], smirk: ['smug', 'point'], sad: ['slump', 'facepalm'], angry: ['fists', 'yell'] },
  priya: { neutral: ['shyBack', 'clasp'], smile: ['clasp', 'cheek'], laugh: ['laugh'], sad: ['sad', 'wipe'], shock: ['gasp'] },
  seng: { neutral: ['hips'], smile: ['offer', 'hips'], smirk: ['pointUp'], laugh: ['bigLaugh'], angry: ['point', 'yell'] },
  rahim: { neutral: ['behind', 'cross'], angry: ['point', 'hips'] },
  melissa: { neutral: ['cross', 'hipOne'], smile: ['offer', 'hipOne'], smirk: ['hair', 'smug'], angry: ['point'], sad: ['cross'] },
  sharifah: { neutral: ['clasp', 'cross'], smile: ['clasp'], angry: ['point', 'hips'] },
  hana: { neutral: ['hipOne', 'hips'], smile: ['wave', 'hair'], laugh: ['bigLaugh', 'cheer'], blush: ['cheek', 'shyBack'], sad: ['sad', 'wipe'], angry: ['yell', 'fists'], shock: ['shock', 'gasp'] },
  marcus: { neutral: ['clasp', 'scratch'], smile: ['clasp', 'relaxed'], laugh: ['laugh', 'cheer'], blush: ['scratch', 'shyBack'], sad: ['slump'], shock: ['shock'] },
  ryan: { neutral: ['relaxed', 'hipOne'], smile: ['arms', 'offer'], laugh: ['bigLaugh'], smirk: ['smug', 'point'], blush: ['scratch'], sad: ['facepalm', 'slump'], angry: ['fists'] },
  nurin: { neutral: ['hips', 'think'], smile: ['hipOne', 'cross'], smirk: ['cross', 'smug'], laugh: ['laugh', 'bigLaugh'], blush: ['shyBack', 'shy'], sad: ['sad', 'cross'], angry: ['point', 'fists'], shock: ['gasp'] },
  rachel: { neutral: ['cross', 'hipOne'], smile: ['hipOne', 'hair'], smirk: ['smug', 'cross'], laugh: ['laugh'], blush: ['hair', 'shyBack'], sad: ['think', 'sad'] },
  vivian: { neutral: ['clasp', 'cross'], smile: ['hair', 'hipOne'], smirk: ['smug', 'think'], laugh: ['laugh'], blush: ['shyBack', 'hair'], sad: ['cross', 'sad'], angry: ['fists', 'point'], shock: ['gasp'] },
  mum: { neutral: ['clasp', 'hips'], smile: ['clasp', 'offer'], laugh: ['bigLaugh', 'laugh'], sad: ['wipe', 'sad'], angry: ['hips', 'pointUp'], shock: ['cheek', 'gasp'] },
  puanlim: { neutral: ['clasp', 'pointUp'], smile: ['clasp'], angry: ['hips', 'pointUp'] },
  farah: { neutral: ['clasp'], smile: ['wave', 'clasp'], laugh: ['laugh'], blush: ['cheek'], angry: ['hips'] },
  kavi: { neutral: ['relaxed', 'clasp'], smile: ['fists', 'wave'], laugh: ['cheer', 'bigLaugh'], sad: ['slump', 'wipe'], shock: ['shock', 'gasp'], angry: ['fists'], blush: ['scratch'] },
  datoong: { neutral: ['behind', 'cross'], smile: ['offer', 'behind'], angry: ['point'], sad: ['slump'], smirk: ['cross'] },
  hero: { neutral: ['relaxed', 'scratch', 'think'], sad: ['slump'], shock: ['shock'], smile: ['relaxed', 'fist'], blush: ['scratch'], angry: ['fists'] },
};
const FACES = {
  neutral: { BRW_Fun: .15, MTH_Fun: .12 }, smile: { BRW_Fun: .7, EYE_Fun: .25, Eye_Fun: .25, MTH_Fun: .85 }, laugh: { BRW_Joy: 1, EYE_Joy: 1, MTH_Joy: 1 }, blush: { BRW_Sorrow: .75, EYE_Sorrow: .3, MTH_Fun: .25, MTH_U: .15, _blush: 1 },
  sad: { BRW_Sorrow: 1, EYE_Sorrow: .8, MTH_Sorrow: .75 }, angry: { BRW_Angry: 1, EYE_Angry: .85, MTH_Angry: .6 }, shock: { BRW_Surprised: 1, EYE_Surprised: 1, EYE_Spread: .4, MTH_Surprised: .9, _iris: .62 },
  smirk: { BRW_Angry: .35, BRW_Fun: .4, EYE_Angry: .3, EYE_Close: .16, MTH_Fun: 1 }, love: { BRW_Joy: 1, EYE_Fun: .4, EYE_Spread: .5, EYE_Surprised: .35, MTH_Joy: 1, _blush: 1 }, dead: { BRW_Sorrow: 1, EYE_Surprised: .8, EYE_Iris_Hide: 1, EYE_Highlight_Hide: 1, MTH_Sorrow: .6, MTH_E: .3 }, closed: { EYE_Close: 1, MTH_Fun: .4, BRW_Fun: .4, _blush: 1 },
};
const TALK = { laugh: .75, love: .8, angry: .9, shock: 1, sad: .45, blush: .4, smirk: .5 };

const OUTFITS = window.OUTFIT_DATA || {}, TEXC = {}; const clothTex = f => TEXC[f] || (TEXC[f] = new Promise((ok, no) => new THREE.TextureLoader().load(window.OFFLINE ? window.OFFLINE['models/tex/' + f] : 'models/tex/' + f, t => { t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; ok(t); }, undefined, no)));
class Actor {
  constructor(id, vrm, body) {
    this.id = id; this.vrm = vrm; this.body = body; this.root = new THREE.Group(); this.t = Math.random() * 10; this.look = new THREE.Vector3(0, 1.4, 2); this.lookOn = true;
    this.rigs = body ? [vrm, body] : [vrm];
    this.rigs.forEach(v => { v.expressionManager = undefined; if (v.lookAt) v.lookAt.target = null; v.scene.traverse(o => { if (o.isMesh) o.frustumCulled = false; }); this.root.add(v.scene); });
    this.B = this.rigs.map(v => { const m = {}; Object.keys(v.humanoid.humanBones).forEach(b => m[b] = v.humanoid.getNormalizedBoneNode(b)); return m; });
    this.geo = this.rigs.map((v, i) => { const m = this.B[i], w = b => m[b].getWorldPosition(new THREE.Vector3()), r = {}; ['L', 'R'].forEach(s => { const n = s === 'L' ? 'left' : 'right'; r[s] = [w(n + 'UpperArm').distanceTo(w(n + 'LowerArm')), w(n + 'LowerArm').distanceTo(w(n + 'Hand'))]; r[s + 'g'] = [w(n + 'UpperLeg').distanceTo(w(n + 'LowerLeg')), w(n + 'LowerLeg').distanceTo(w(n + 'Foot'))]; }); r.hip = m.hips.position.clone(); return r; });
    if (body) vrm.scene.traverse(o => { if (o.isMesh && [].concat(o.material).every(m => /Body_|CLOTH/.test(m.name))) o.visible = false; });
    this.morph = []; vrm.scene.traverse(o => { if (o.morphTargetDictionary) { const d = {}; for (const k in o.morphTargetDictionary) { const q = k.split('Fcl_')[1]; if (q) d[q] = o.morphTargetDictionary[k]; } this.morph.push([o, d]); } });
    this.eyesMat = []; vrm.scene.traverse(o => { if (o.isMesh) [].concat(o.material).forEach(m => { if (/EyeIris/.test(m.name)) this.eyesMat.push(m); }); });
    // a thin bright edge, so people stand out from the background; stronger on hair and clothes than on skin
    this.rigs.forEach(v => v.scene.traverse(o => { if (o.isMesh) [].concat(o.material).forEach(m => { if (!m.parametricRimColorFactor || /FACE|EYE|Eye/.test(m.name) || /Face_/.test(m.name)) return; const hair = /Hair/i.test(m.name), skin = /SKIN|Body_/.test(m.name); m.parametricRimColorFactor.set(skin ? '#4a3038' : hair ? '#6a6480' : '#4a4860'); m.parametricRimFresnelPowerFactor = hair ? 4.2 : 5; m.parametricRimLiftFactor = 0; m.rimLightingMixFactor = 1; [m.map, m.shadeMultiplyTexture].forEach(t => { if (t) t.anisotropy = 8; }); }); }));
    this.face = {}; this.expr = 'neutral'; this.cur = {}; this.vel = {}; this.poseName = 'idle'; this.pose = POSES.idle; this.count = 0; this.talkT = 0; this.blinkT = 1 + Math.random() * 3; this.tilt = 0; this.acc = [];
    const L = this.L = LK(id); this.stoop = L.stoop || 0; if (L.scale) this.root.scale.setScalar(L.scale);
    const hang = (bone, list, rig = 0) => { const n = this.rigs[rig].humanoid.getRawBoneNode(bone); const g = new THREE.Group(); g.rotation.y = Math.PI; n.add(g); (list || []).forEach(w => { const [k, ...a] = [].concat(w), s = new THREE.Group(); s.name = k; WEAR[k](s, ...a); g.add(s); this.acc.push(s); }); return g; };
    this.head = hang('head', L.wear); this.neck = hang('neck', L.neck, body ? 1 : 0); this.chest = hang(this.rigs[0].humanoid.getRawBoneNode('upperChest') ? 'upperChest' : 'chest', [], body ? 1 : 0);
    if (L.chest) { const s = new THREE.Group(); this.chest.add(s); this.root.updateMatrixWorld(true); WEAR[L.chest[0]](s, body || vrm, ...L.chest.slice(1)); }
    this.hold = new THREE.Group(); this.root.add(this.hold); this.held = {};
    if (L.right) L.right.forEach(k => this.prop(k)); if (L.hold) L.hold.forEach(k => this.prop(k));
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(255,70,90,.85)'); gr.addColorStop(.6, 'rgba(255,80,100,.4)'); gr.addColorStop(1, 'rgba(255,80,100,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); x.strokeStyle = 'rgba(214,30,70,.85)'; x.lineWidth = 3.4; x.lineCap = 'round'; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(16 + i * 12, 40); x.lineTo(23 + i * 12, 24); x.stroke(); }
    this.bl = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.038, .026), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); m.position.set(s * .044, .036, .0935); m.rotation.set(-.12, s * .52, 0); this.head.add(m); return m; });
    const sg = new THREE.Mesh(new THREE.CircleGeometry(id === 'kenneth' ? .42 : .24, 24), new THREE.MeshBasicMaterial({ color: '#1a1030', transparent: true, opacity: .32, depthWrite: false })); sg.rotation.x = -Math.PI / 2; sg.position.y = .012; sg.scale.y = .7; this.root.add(sg); this.shadow = sg;
    this.q = new THREE.Quaternion(); this.update(0); this.settle();
  }
  prop(k) { if (this.held[k]) return this.held[k]; const g = new THREE.Group(); WEAR[k](g); this.root.add(g); g.visible = false; return this.held[k] = g; }
  settle() { this.rigs.forEach(v => { v.scene.updateMatrixWorld(true); if (v.springBoneManager) { v.springBoneManager.setInitState && 0; v.springBoneManager.reset(); } }); }
  wear(k, on, ...a) { let s = this.neck.getObjectByName(k); if (on && !s) { s = new THREE.Group(); s.name = k; WEAR[k](s, ...a); this.neck.add(s); } if (s) s.visible = on; }
  // change clothes: swap the cloth pictures and hide the parts that outfit does not have
  outfit(name, L = OUTFITS[sx(this.id)]) {
    const o = L && L[name]; const k = o ? name : ''; if (this.fit === k) return Promise.resolve(); this.fit = k; const jobs = [];
    this.vrm.scene.traverse(q => { if (!q.isMesh) return; [].concat(q.material).forEach(m => { const n = m.name.replace(/ \(Outline\)$/, ''); m.userData.map0 ||= m.map; q.visible = !(o && (o.hide || []).some(h => n.startsWith(h))); const f = o && o[n]; if (!f) { if (m.map !== m.userData.map0 && m.userData.map0) { m.map = m.shadeMultiplyTexture = m.userData.map0; m.needsUpdate = true; } return; }
      jobs.push(clothTex(f).then(t => { if (this.fit === k) { m.map = m.shadeMultiplyTexture = t; m.needsUpdate = true; } })); }); });
    return Promise.all(jobs);
  }
  chestInv() { let r = null; const n = this.vrm.humanoid.getRawBoneNode('upperChest') || this.vrm.humanoid.getRawBoneNode('chest'); this.vrm.scene.traverse(o => { if (!r && o.isSkinnedMesh) { const i = o.skeleton.bones.indexOf(n); if (i >= 0) r = o.skeleton.boneInverses[i]; } }); return r; }
  feel(expr, talking = true) {
    const same = this.expr === expr; this.expr = FACES[expr] ? expr : 'neutral';
    const set = (MOOD[this.id] || {})[this.expr] || MOOD._[this.expr] || ['idle']; this.count++;
    if (!same || Math.random() < .5) this.act(set[same ? this.count % set.length : (this.count * 7 + this.expr.length) % set.length]);
    this.pop = same ? .35 : 1; this.popT = 0;
  }
  act(name) { if (!POSES[name]) return; const sc = this.neck.getObjectByName('scarf'); if (sc && sc.visible && false && ['cheer', 'arms', 'bigLaugh'].includes(name)) name = 'clasp'; // bare shoulders would poke through the scarf
    this.poseName = name; this.pose = POSES[name]; this.phase = 0; }
  say(sec) { this.talkT = sec; }
  // smooth value with a little overshoot, the way animators ease into a key pose
  spring(k, target, dt, f = 9, z = .72) { let c = this.cur[k]; if (c == null) { this.cur[k] = target; this.vel[k] = 0; return target; } let v = this.vel[k] || 0; const n = Math.max(1, Math.ceil(dt / .02)), h = dt / n; for (let i = 0; i < n; i++) { v += (-2 * z * f * v - f * f * (c - target)) * h; c += v * h; } this.cur[k] = c; this.vel[k] = v; return c; }
  headPos(out = new THREE.Vector3(), up = .085) { this.head.updateWorldMatrix(true, false); return out.set(0, up, .02).applyMatrix4(this.head.matrixWorld); }
  update(dt) {
    this.t += dt; const P = this.pose, t = this.t, S = (k, v, f, z) => this.spring(k, v, dt, f, z); this.phase = (this.phase || 0) + dt;
    const breath = Math.sin(t * 1.9), sway = Math.sin(t * .8), talk = this.talkT > 0 ? 1 : 0; this.talkT -= dt;
    const sp = P.sp || [0, 0, 0], hd = P.hd || [0, 0, 0]; let hop = 0, hipX = S('hip', P.hip || 0, 6), hipR = 0;
    if (P.hop) hop = Math.abs(Math.sin(this.phase * 9)) * .07 * Math.max(0, 1 - this.phase * .5);
    if (P.dance) { hop = Math.abs(Math.sin(t * 6)) * .06; hipR = Math.sin(t * 6) * .25; hipX += Math.sin(t * 3) * .06; }
    this.popT = (this.popT || 0) + dt; const pk = this.pop && this.popT < .32 ? Math.sin(this.popT / .32 * Math.PI) * this.pop : 0;
    if (this.expr === 'shock') hop += pk * .06; const lean = this.expr === 'angry' ? pk * .1 : 0;
    const shake = P.shake ? Math.sin(t * 22) * .012 * Math.max(.25, 1 - this.phase * .35) : 0;
    const sx = S('sx', sp[0] + this.stoop, 7) + breath * .008 + lean + shake * 2, sy = S('sy', sp[1], 7), sz = S('sz', sp[2], 7) + sway * .008;
    // look at someone
    let ly = 0, lx = 0; if (this.lookOn) { const h = this.headPos(new THREE.Vector3(), .06), d = this.look.clone().sub(h); d.applyQuaternion(this.root.getWorldQuaternion(this.q).invert()); ly = THREE.MathUtils.clamp(Math.atan2(d.x, d.z), -1, 1); lx = THREE.MathUtils.clamp(-Math.atan2(d.y, Math.hypot(d.x, d.z)), -.6, .6); }
    const away = { shy: .55, sad: .2, slump: .1, violin: 0, tablet: .3, wipe: .2 }[this.poseName] ?? 1;
    const hy = S('hy', hd[1] + ly * .62 * away, 8), hx = S('hx', hd[0] - this.stoop * .3 + (lx * .7 - sx * .6) * away, 8) + talk * Math.sin(t * 7.3) * .018 + pk * (this.expr === 'shock' ? -.12 : .06), hz = S('hz', hd[2], 7) + Math.sin(t * .63) * .012 + talk * Math.sin(t * 4.1) * .015;
    const eyeY = THREE.MathUtils.clamp(ly * away - hy, -.35, .35), eyeX = THREE.MathUtils.clamp(lx * away - hx - sx * .4, -.2, .2), dart = Math.sin(Math.floor(t * .7) * 12.9) > .72 ? .05 : 0;
    // arms
    const arms = {}; for (const s of ['L', 'R']) {
      const a = P[s] || REST; let h = a.h.slice(), p = a.p || REST.p; const o = s === 'L' ? 1 : -1;
      if (a.sway) h[0] += Math.sin(t * 9) * a.sway; if (a.bow) { const b = Math.sin(t * 2.6) * .30; h[0] += b * .9; h[1] -= b * .5; }
      if (P.sign && talk) { const k = Math.floor(t * 3.2), r = (n) => Math.sin((k + n + (s === 'L' ? 0 : 3)) * 12.9898) * .5; h = [h[0] + r(1) * .34, h[1] + r(2) * .42 + .1, h[2] + r(5) * .2]; } else if (P.sign) h = [-.30, -.62, .34];
      if (P.walk) { const w = Math.sin(t * 8.5 + (s === 'L' ? 0 : Math.PI)); h = [.20, -.93 + Math.max(0, w) * .06, .05 + w * .34]; }
      if (P.dance) { h[1] += Math.sin(t * 6 + (s === 'L' ? 0 : 3.1)) * .25; h[0] += Math.sin(t * 3) * .12; }
      if (talk && !P.sign && a !== REST && !a.bow) { h[1] += Math.sin(t * 5 + o) * .025; h[2] += Math.sin(t * 3.7) * .02; }
      h[1] += breath * .006; const f = P.sign ? 13 : 8.5; h = h.map((v, i) => S(s + i, v, f, .62)); p = p.map((v, i) => S(s + 'p' + i, v, 8));
      const F = { relax: .35, fist: 1.35, open: .06, point: 1.35 }[a.f || 'relax'], idx = a.f === 'point' ? 0 : a.f === 'fist' ? 1.35 : F; arms[s] = { h, p, curl: S(s + 'c', P.sign && talk ? .1 + .9 * Math.abs(Math.sin(Math.floor(t * 3.2) * 7.7 + o)) : F, 10), idx: S(s + 'i', idx, 10), up: S(s + 'u', a.r || 0, 8) };
    }
    const inn = S('in', P.in || 0, 7), step = S('step', P.step || 0, 8);
    this.rigs.forEach((v, r) => this.apply(r, { sx, sy, sz, hx, hy, hz, arms, hop, hipX, hipR, inn, step, eyeY: eyeY + dart, eyeX, walk: P.walk, t, breath, shake }));
    if (this.rigs[1]) { // the head model rides on the outfit's neck
      const a = this.B[1].head.getWorldPosition(new THREE.Vector3()), b = this.B[0].head.getWorldPosition(new THREE.Vector3()); this.root.worldToLocal(a); this.root.worldToLocal(b); this.rigs[0].scene.position.add(a.sub(b));
    }
    this.faceUpdate(dt, talk);
    this.rigs.forEach(v => { v.scene.updateMatrixWorld(true); v.humanoid.update(); v.nodeConstraintManager?.update(); if (dt > 0 && v.springBoneManager) { const n = Math.min(4, Math.max(1, Math.round(dt * 60))); for (let i = 0; i < n; i++) v.springBoneManager.update(dt / n); } v.materials?.forEach(m => m.update && m.update(dt)); });
    this.placeProps();
  }
  apply(r, k) {
    const B = this.B[r], G = this.geo[r], E = (b, x, y, z) => { const n = B[b]; if (n) n.rotation.set(-x, y, -z, 'YXZ'); }; // z>0 leans toward their right. body space is turned 180 degrees from the rig
    const leg = (s, x, y, z, kn, ft) => { E(s + 'UpperLeg', x, y, z); E(s + 'LowerLeg', kn, 0, 0); E(s + 'Foot', ft, 0, 0); };
    let bob = 0; const wk = k.walk ? Math.sin(k.t * 8.5) : 0;
    B.hips.position.set(G.hip.x - k.hipX, G.hip.y + k.hop + k.breath * .0015 - Math.abs(k.hipX) * .12 - (k.walk ? (1 - Math.abs(Math.cos(k.t * 8.5))) * .025 : 0), G.hip.z - k.step);
    E('hips', k.walk ? .03 : k.sx * .12, k.hipR + (k.walk ? wk * .08 : 0), -k.hipX * 1.2);
    if (k.walk) { const l = wk, q = -wk, c = Math.cos(k.t * 8.5); leg('left', -l * .5, 0, 0, Math.max(0, c) * .85 + .08, .05); leg('right', -q * .5, 0, 0, Math.max(0, -c) * .85 + .08, .05); }
    else { const s = k.hipX * 1.2, fx = Math.max(0, k.hop) * 2; leg('left', -k.sx * .1 - fx, .14 - k.inn * .24, -.055 + s + k.inn * .035, fx * 2, .02 - fx); leg('right', -k.sx * .1 - fx, -.14 + k.inn * .24, .055 + s - k.inn * .035, fx * 2, .02 - fx); }
    E('spine', k.sx * .38, k.sy * .35 - k.hipR * .5, k.sz * .4 + k.hipX * .9); E('chest', k.sx * .3, k.sy * .35, k.sz * .3 + k.hipX * .5); E('upperChest', k.sx * .3 - k.breath * .006, k.sy * .3 - (k.walk ? wk * .1 : 0), k.sz * .3); E('neck', k.hx * .4, k.hy * .4, k.hz * .4); E('head', k.hx * .6, k.hy * .6, k.hz * .6);
    E('leftEye', k.eyeX * .5, k.eyeY * .55, 0); E('rightEye', k.eyeX * .5, k.eyeY * .55, 0);
    for (const s of ['L', 'R']) this.arm(B, s, k.arms[s], G[s]);
  }
  arm(B, s, a, [l1, l2]) {
    // two-bone reach in body space (x left, z forward), then turned into rig space
    const n = s === 'L' ? 'left' : 'right', o = s === 'L' ? 1 : -1, len = l1 + l2, T = new THREE.Vector3(a.h[0] * o, a.h[1], a.h[2]).multiplyScalar(len), d = Math.min(T.length(), len * .995); T.setLength(d);
    const dir = T.clone().normalize(), pole = new THREE.Vector3(a.p[0] * o, a.p[1], a.p[2]); pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    const ca = THREE.MathUtils.clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), sa = Math.sqrt(1 - ca * ca), e = dir.clone().multiplyScalar(ca * l1).addScaledVector(pole, sa * l1), u = e.clone().normalize(), f = T.clone().sub(e).normalize();
    const mk = (x, bend) => { const z = bend.clone().addScaledVector(x, -bend.dot(x)); if (z.lengthSq() < 1e-6) z.set(0, 0, 1); z.normalize(); const X = x.clone().multiplyScalar(o), Y = new THREE.Vector3().crossVectors(z, X); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, z)); };
    const qu = mk(u, f), bend = f.clone().sub(u.clone().multiplyScalar(f.dot(u))); const qf = mk(f, bend.lengthSq() > 1e-5 ? u.clone().multiplyScalar(-1).addScaledVector(f, u.dot(f)) : new THREE.Vector3(0, 0, 1));
    const rel = qu.clone().invert().multiply(qf), sh = B[n + 'Shoulder']; if (sh) { const up = Math.max(0, a.h[1]) * .35; sh.rotation.set(0, 0, -o * -up * -1, 'YXZ'); const qs = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, o * up)); sh.quaternion.set(-qs.x, qs.y, -qs.z, qs.w); qu.premultiply(qs.invert()); }
    const put = (b, q) => { if (B[b]) B[b].quaternion.set(-q.x, q.y, -q.z, q.w); };
    put(n + 'UpperArm', qu); const tw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), a.up * 1.1); put(n + 'LowerArm', rel.multiply(tw)); put(n + 'Hand', new THREE.Quaternion().setFromEuler(new THREE.Euler(a.up * .6, 0, -o * .08)));
    ['Index', 'Middle', 'Ring', 'Little'].forEach((g, i) => ['Proximal', 'Intermediate', 'Distal'].forEach((j, q) => { const c = (i === 0 ? a.idx : a.curl) * [.75, .95, .7][q] + (i * .03), b = B[n + g + j]; if (b) b.rotation.set(0, q === 0 ? (i - 1.2) * -.05 * o * (1 - Math.min(1, a.curl)) : 0, o * c); }));
    const th = Math.min(1, a.curl); if (B[n + 'ThumbProximal']) { B[n + 'ThumbProximal'].rotation.set(0, -o * (.15 + th * .35), 0); B[n + 'ThumbIntermediate']?.rotation.set(0, -o * th * .5, 0); B[n + 'ThumbDistal']?.rotation.set(0, -o * th * .5, 0); }
  }
  faceUpdate(dt, talk) {
    const F = { ...FACES[this.expr] }; this.blinkT -= dt; let bl = 0; if (this.blinkT < .14) { bl = this.blinkT < .05 ? .5 : 1; if (this.blinkT < 0) this.blinkT = 1.6 + Math.random() * 3.6 + (Math.random() < .15 ? -1.5 : 0); }
    if (this.expr !== 'laugh' && this.expr !== 'dead' && this.expr !== 'closed') F.EYE_Close = Math.max(F.EYE_Close || 0, bl);
    if (this.eyesShut) F.EYE_Close = 1;
    const V = ['A', 'I', 'U', 'E', 'O']; if (talk && !this.L.mute) { // three-drawing lip flap
      const k = Math.floor(this.t * 9), m = k % 3, amt = [.05, .55, 1][m] * (TALK[this.expr] || .6); const vo = V[Math.floor(Math.abs(Math.sin(k * 4.7)) * 4.99)]; ['MTH_Fun', 'MTH_Joy', 'MTH_Sorrow', 'MTH_Angry', 'MTH_Surprised'].forEach(q => { if (F[q]) F[q] *= m ? .35 : .8; }); F['MTH_' + vo] = amt * .9; F._snap = 1;
    }
    const keys = new Set([...Object.keys(this.face), ...Object.keys(F)]); keys.forEach(q => { const tgt = F[q] || 0, c = this.face[q] || 0, sn = q.startsWith('EYE_Close') || (q.startsWith('MTH') && F._snap); this.face[q] = dt === 0 || sn ? tgt : c + (tgt - c) * Math.min(1, dt * 16); });
    this.morph.forEach(([m, d]) => { for (const q in d) m.morphTargetInfluences[d[q]] = this.face[q] || 0; });
    this.bl.forEach(m => m.material.opacity = (this.face._blush || 0) * .9);
  }
  placeProps() {
    const pos = (b, rig = this.rigs.length - 1) => this.root.worldToLocal(this.B[rig][b].getWorldPosition(new THREE.Vector3()));
    const h = this.held; if (h.broom) { const on = h.broom.visible = this.poseName === 'broom'; if (on) { const a = pos('rightHand'), b = pos('leftHand'), d = a.clone().sub(b).normalize(); h.broom.position.copy(b).add(new THREE.Vector3(.02, -.02, .045)); h.broom.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(d.x * .5 - .1, 1, d.z * .3).normalize()); } }
    if (h.tablet) { const on = h.tablet.visible = this.poseName === 'tablet'; if (on) { const a = pos('rightHand'), b = pos('leftHand'); h.tablet.position.copy(a.add(b).multiplyScalar(.5)).add(new THREE.Vector3(0, .04, .05)); h.tablet.rotation.set(-.5, 0, 0); } }
    if (h.violin) { const on = h.violin.visible = h.bow.visible = this.poseName === 'violin'; if (on) { const c = pos('neck', 0), l = pos('leftHand'), a = c.clone().add(new THREE.Vector3(.085, .03, .085)), d = l.clone().add(new THREE.Vector3(0, .035, .02)).sub(a).normalize(), z = new THREE.Vector3(-.25, 1, .12); z.addScaledVector(d, -z.dot(d)).normalize(); const x = new THREE.Vector3().crossVectors(d, z), m = new THREE.Matrix4().makeBasis(x, d, z); h.violin.position.copy(a); h.violin.quaternion.setFromRotationMatrix(m); const br = a.clone().addScaledVector(d, .12).addScaledVector(z, .03), rh = pos('rightHand').add(new THREE.Vector3(0, -.01, .04)), bd = br.clone().sub(rh).normalize(); h.bow.position.copy(rh).addScaledVector(bd, .25); h.bow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), bd); } }
  }
}
