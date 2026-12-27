// Hair and cloth physics, carried over from Night Shift.
import * as T from 'three';
import { TOUCH } from './gfx.js';
const LOW = TOUCH;
function worldMesh(g, m, root){ var o = new T.Mesh(g, m); o.frustumCulled = false; o.matrixAutoUpdate = false; o.updateMatrixWorld = function(){ this.matrixWorld.identity(); }; o.raycast = function(){}; root.add(o); return o; }
function at(o, x, y, z, out){ var e = o.matrixWorld.elements; out[0] = e[0] * x + e[4] * y + e[8] * z + e[12]; out[1] = e[1] * x + e[5] * y + e[9] * z + e[13]; out[2] = e[2] * x + e[6] * y + e[10] * z + e[14]; return out; }
function capsules(B, k){ var L = [], a = [0, 0, 0], q = function(o, x, y, z){ at(o, x, y, z, a); return [a[0], a[1], a[2]]; }, c = function(p, r, rad){ L.push(p[0], p[1], p[2], r[0], r[1], r[2], rad); };
  c(q(B.spine, 0, .02, -.01), q(B.spine, 0, .3, -.015), .098 * k); c(q(B.hips, .05, -.02, 0), q(B.hips, -.05, -.02, 0), .098 * k); c(q(B.shL, 0, .0, 0), q(B.shR, 0, .0, 0), .05 * k);
  ['L', 'R'].forEach(function(s){ c(q(B['hip' + s], 0, 0, 0), q(B['kn' + s], 0, 0, 0), .06 * k); c(q(B['kn' + s], 0, 0, 0), q(B['an' + s], 0, 0, .0), .045 * k); c(q(B['sh' + s], 0, 0, 0), q(B['el' + s], 0, 0, 0), .04 * k); c(q(B['el' + s], 0, 0, 0), q(B['wr' + s], 0, 0, 0), .034 * k); });
  return L; }
function push(P, i, L, n){ var hit = false; for (var k = 0; k < n; k += 7) { var ax = L[k], ay = L[k + 1], az = L[k + 2], bx = L[k + 3] - ax, by2 = L[k + 4] - ay, bz = L[k + 5] - az, r = L[k + 6], px = P[i] - ax, py = P[i + 1] - ay, pz = P[i + 2] - az, h = (px * bx + py * by2 + pz * bz) / (bx * bx + by2 * by2 + bz * bz + 1e-9); h = h < 0 ? 0 : h > 1 ? 1 : h; px -= bx * h; py -= by2 * h; pz -= bz * h; var d = px * px + py * py + pz * pz; if (d < r * r) { d = Math.sqrt(d) || 1e-5; var f = (r - d) / d; P[i] += px * f; P[i + 1] += py * f; P[i + 2] += pz * f; hit = true; } } return hit; }
// a tube of cloth pinned to a ring on the body
function Cloth(root, m, o){
  var c = this, nc = c.nc = o.cols, nr = c.nr = o.rows, n = nc * nr; c.o = o; c.P = new Float32Array(n * 3); c.Q = new Float32Array(n * 3); c.seg = o.len / (nr - 1);
  var W = nc + 1, vn = W * nr, pos = new Float32Array(vn * 3), nor = new Float32Array(vn * 3), rest = new Float32Array(vn * 3), gm = new Float32Array(vn * 3), ao = new Float32Array(vn).fill(1), I = [];
  c.lh = []; for (var r = 0; r < nr; r++) { var t = r / (nr - 1), R = o.r0 + (o.r1 - o.r0) * Math.pow(t, o.pw || 1); c.lh.push(2 * Math.PI * R / nc); for (var j = 0; j < W; j++) { var a = j / nc * 2 * Math.PI, k = (r * W + j); rest[k * 3] = Math.sin(a) * R; rest[k * 3 + 1] = o.ry - o.len * t; rest[k * 3 + 2] = Math.cos(a) * R; gm[k * 3 + 1] = t; ao[k] = .75 + .25 * t; if (r < nr - 1 && j < nc) I.push(k, k + W, k + 1, k + 1, k + W, k + W + 1); } }
  var g = new T.BufferGeometry(); [['position', pos, 3], ['normal', nor, 3], ['rest', rest, 3], ['gm', gm, 3], ['gao', ao, 1]].forEach(function(q){ g.setAttribute(q[0], new T.BufferAttribute(q[1], q[2])); }); g.setIndex(I); c.mesh = worldMesh(g, m, root); c.tmp = [0, 0, 0]; c.t = Math.random() * 50;
  c.ext = []; for (r = 0; r < nr; r++) c.ext.push(o.len * r / (nr - 1) * 1.04);
}
Cloth.prototype.pin = function(){ var o = this.o, P = this.P, a, q = this.tmp; for (var j = 0; j < this.nc; j++) { a = j / this.nc * 2 * Math.PI; at(o.bone, Math.sin(a) * o.r0, o.y0 + (o.tilt || 0) * Math.cos(a), Math.cos(a) * (o.r0z || o.r0) + (o.z0 || 0), q); P[j * 3] = q[0]; P[j * 3 + 1] = q[1]; P[j * 3 + 2] = q[2]; } };
Cloth.prototype.reset = function(){ this.pin(); var P = this.P, nc = this.nc, o = this.o, cx = 0, cz = 0, j, r; for (j = 0; j < nc; j++) { cx += P[j * 3] / nc; cz += P[j * 3 + 2] / nc; } for (r = 1; r < this.nr; r++) for (j = 0; j < nc; j++) { var k = (r * nc + j) * 3, q = j * 3, s = 1 + (this.lh[r] / this.lh[0] - 1) * .8; P[k] = cx + (P[q] - cx) * s; P[k + 1] = P[q + 1] - r * this.seg; P[k + 2] = cz + (P[q + 2] - cz) * s; } this.Q.set(P); };
Cloth.prototype.step = function(L, fy, ux){
  var P = this.P, Q = this.Q, nc = this.nc, nr = this.nr, o = this.o, n = nc * nr * 3, i, j, r, it, g = -9.8 * (o.g == null ? 1 : o.g) / 3600, dr = o.drag || .965, t = (this.t += 1 / 60), wd = (o.wind || 0) / 3600;
  for (i = nc * 3; i < n; i += 3) { var vx = (P[i] - Q[i]) * dr, vy = (P[i + 1] - Q[i + 1]) * dr, vz = (P[i + 2] - Q[i + 2]) * dr, m = vx * vx + vy * vy + vz * vz; if (m > .0036) { m = .06 / Math.sqrt(m); vx *= m; vy *= m; vz *= m; } Q[i] = P[i]; Q[i + 1] = P[i + 1]; Q[i + 2] = P[i + 2]; P[i] += vx + wd * Math.sin(P[i + 1] * 4.1 + t * 2.3 + P[i + 2] * 2.7); if (ux) { P[i] += ux[0] * g; P[i + 1] += ux[1] * g - g; P[i + 2] += ux[2] * g; } P[i + 1] += vy + g + wd * .5 * Math.sin(P[i] * 3.7 + t * 1.7); P[i + 2] += vz + wd * Math.cos(P[i + 1] * 3.3 - t * 1.9 + P[i] * 2.9); }
  this.pin(); var sg = this.seg;
  for (it = 0; it < 4; it++) {
    for (r = 1; r < nr; r++) for (j = 0; j < nc; j++) {
      var a = ((r - 1) * nc + j) * 3, b = (r * nc + j) * 3, dx = P[b] - P[a], dy = P[b + 1] - P[a + 1], dz = P[b + 2] - P[a + 2], d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-5, f = (d - sg) / d; if (r === 1) { P[b] -= dx * f; P[b + 1] -= dy * f; P[b + 2] -= dz * f; } else { f *= .5; P[a] += dx * f; P[a + 1] += dy * f; P[a + 2] += dz * f; P[b] -= dx * f; P[b + 1] -= dy * f; P[b + 2] -= dz * f; }
      var c = (r * nc + (j + 1) % nc) * 3, lh = this.lh[r]; dx = P[c] - P[b]; dy = P[c + 1] - P[b + 1]; dz = P[c + 2] - P[b + 2]; d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-5; f = d > lh ? (d - lh) / d * .5 : d < lh * .62 ? (d - lh * .62) / d * .12 : 0; P[b] += dx * f; P[b + 1] += dy * f; P[b + 2] += dz * f; P[c] -= dx * f; P[c + 1] -= dy * f; P[c + 2] -= dz * f;
    }
    if (it & 1) for (i = nc * 3; i < n; i += 3) { push(P, i, L, L.length); if (P[i + 1] < fy) { P[i + 1] = fy; Q[i] += (P[i] - Q[i]) * .5; Q[i + 2] += (P[i + 2] - Q[i + 2]) * .5; } }
  }
  for (r = 1; r < nr; r++) for (j = 0; j < nc; j++) { a = j * 3; b = (r * nc + j) * 3; dx = P[b] - P[a]; dy = P[b + 1] - P[a + 1]; dz = P[b + 2] - P[a + 2]; d = Math.sqrt(dx * dx + dy * dy + dz * dz); if (d > this.ext[r]) { f = this.ext[r] / d; P[b] = P[a] + dx * f; P[b + 1] = P[a + 1] + dy * f; P[b + 2] = P[a + 2] + dz * f; } }
};
Cloth.prototype.draw = function(){
  var P = this.P, nc = this.nc, nr = this.nr, W = nc + 1, g = this.mesh.geometry, p = g.attributes.position.array, n = g.attributes.normal.array;
  for (var r = 0; r < nr; r++) for (var j = 0; j <= nc; j++) { var J = j % nc, k = (r * nc + J) * 3, q = (r * W + j) * 3, a = (r * nc + (J + 1) % nc) * 3, b = (r * nc + (J + nc - 1) % nc) * 3, u = (Math.max(0, r - 1) * nc + J) * 3, d = (Math.min(nr - 1, r + 1) * nc + J) * 3;
    var ax = P[a] - P[b], ay = P[a + 1] - P[b + 1], az = P[a + 2] - P[b + 2], bx = P[u] - P[d], by3 = P[u + 1] - P[d + 1], bz = P[u + 2] - P[d + 2], nx = ay * bz - az * by3, ny = az * bx - ax * bz, nz = ax * by3 - ay * bx, l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    p[q] = P[k]; p[q + 1] = P[k + 1]; p[q + 2] = P[k + 2]; n[q] = nx / l; n[q + 1] = ny / l; n[q + 2] = nz / l; }
  g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
};
// hair: tapered wet locks, each one a hanging chain that follows its leader
function Hair(root, m, o){
  var h = this, S = h.S = Math.round((LOW ? .62 : 1) * o.count), G = h.G = o.seg || 12, r = (function(s){ return function(){ s = (s * 16807) % 2147483647; return s / 2147483647; }; })(o.seed || 77); h.o = o; h.root = []; h.len = new Float32Array(S); h.w = new Float32Array(S); h.kind = new Uint8Array(S); h.side = new Int8Array(S); h.P = new Float32Array(S * G * 3); h.Q = new Float32Array(S * G * 3);
  var GD = h.GD = LOW ? G : G * 2 - 1, vn = S * GD * 2, gm = new Float32Array(vn * 3), ao = new Float32Array(vn), I = [], i, b;
  for (i = 0; i < S; i++) { var x, u, k = 0, z = r(); if (z < .27) { k = 1; u = .22 + r() * .62; x = (r() < .5 ? -1 : 1) * (.2 + r() * .82); } else if (z < .27 + (o.face == null ? .045 : o.face)) { k = 2; u = .3 + r() * .3; x = (r() - .5) * .8; } else { u = .1 + r() * 1.4; x = Math.PI * (.32 + r() * 1.36); }
    var y = Math.sin(u) * Math.sin(x) * .079; h.root.push([y * 1.05, .119 + Math.cos(u) * .09, -.014 + Math.sin(u) * Math.cos(x) * .1]); if (k === 2) { var X0 = (r() < .5 ? -1 : 1) * (.012 + r() * .05), cv = (r() - .5) * .05, Pp = []; for (b = 0; b < 8; b++) { var yy = .19 - b * .3 * o.len / (G - 1) * .8, xx = X0 + cv * Math.sin(b * .5) + (X0 > 0 ? 1 : -1) * b * .0022, ty = (yy - .1) / .118, zz = 1 - ty * ty - xx * xx / .0066; Pp.push([xx, yy, -.004 + .101 * Math.sqrt(Math.max(.05, zz)) + (b > 1 && b < 6 ? .004 : 0)]); } (h.stick = h.stick || {})[i] = Pp; h.root[i] = Pp[0]; } h.kind[i] = k; h.side[i] = y >= 0 ? 1 : -1; h.len[i] = (k === 2 ? .3 + r() * .3 : k ? .52 + r() * .4 : .6 + r() * .42) * o.len; h.w[i] = (k === 2 ? .0022 + r() * .0028 : .008 + r() * .0105) * (o.width || 1) * (LOW ? 1.25 : 1);
    var sd = r(); for (b = 0; b < GD; b++) { var q = (i * GD + b) * 2, t = b / (GD - 1); for (var e = 0; e < 2; e++) { gm[(q + e) * 3] = e; gm[(q + e) * 3 + 1] = t; gm[(q + e) * 3 + 2] = sd; ao[q + e] = (k ? .8 : .5 + .5 * t) * (.55 + .7 * r()); } if (b < GD - 1) I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }
  var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(vn * 3), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(vn * 3), 3)); g.setAttribute('rest', new T.BufferAttribute(new Float32Array(vn * 3), 3)); g.setAttribute('gm', new T.BufferAttribute(gm, 3)); g.setAttribute('gao', new T.BufferAttribute(ao, 1)); g.setIndex(I); h.mesh = worldMesh(g, m, root); h.t = r() * 40; h.q = [0, 0, 0];
}
Hair.prototype.roots = function(hd){ var q = this.q, P = this.P, Q = this.Q, G = this.G; for (var i = 0; i < this.S; i++) { var R = this.root[i]; at(hd, R[0], R[1], R[2], q); var k = i * G * 3; P[k] = Q[k] = q[0]; P[k + 1] = Q[k + 1] = q[1]; P[k + 2] = Q[k + 2] = q[2]; } };
Hair.prototype.reset = function(hd, grow){ this.roots(hd); var c = at(hd, 0, .11, -.01, [0, 0, 0]), P = this.P, G = this.G; for (var i = 0; i < this.S; i++) { var k = i * G * 3, l = this.len[i] / (G - 1) * grow, dx = P[k] - c[0], dy = P[k + 1] - c[1], dz = P[k + 2] - c[2], d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1; for (var b = 1; b < G; b++) { var e = Math.min(b, 2) * l * .6 / d; P[k + b * 3] = P[k] + dx * e; P[k + b * 3 + 1] = P[k + 1] + dy * e - Math.max(0, b - 1) * l; P[k + b * 3 + 2] = P[k + 2] + dz * e; } } this.Q.set(P); };
Hair.prototype.step = function(hd, inv, L, clear, grow, fy){
  this.roots(hd); var P = this.P, Q = this.Q, G = this.G, o = this.o, c = at(hd, 0, .11, -.012, this.q), cx = c[0], cy = c[1], cz = c[2], g = -9.8 * (o.g == null ? 1 : o.g) / 3600, dr = o.drag || .93, e = inv.elements, w = hd.matrixWorld.elements, t = (this.t += 1 / 60), wd = (o.wind || 0) / 3600, gap = clear ? .086 : (o.gap || .034), nL = Math.min(L.length, 21);
  for (var i = 0; i < this.S; i++) { var l = this.len[i] / (G - 1) * grow, k0 = i * G * 3, kd = this.kind[i], sd = this.side[i];
    for (var b = 1; b < G; b++) { var k = k0 + b * 3, u = k - 3, vx = (P[k] - Q[k]) * dr, vy = (P[k + 1] - Q[k + 1]) * dr, vz = (P[k + 2] - Q[k + 2]) * dr, m = vx * vx + vy * vy + vz * vz; if (m > .0025) { m = .05 / Math.sqrt(m); vx *= m; vy *= m; vz *= m; } Q[k] = P[k]; Q[k + 1] = P[k + 1]; Q[k + 2] = P[k + 2];
      var x = P[k] + vx, y = P[k + 1] + vy + g, z = P[k + 2] + vz, X0 = x, Y0 = y, Z0 = z; if (wd) { var f0 = b / G; x += wd * f0 * Math.sin(y * 3.7 + t * 1.6 + i * .13); y += wd * f0 * .7 * Math.sin(x * 4.1 + t * 1.1 + i * .37); z += wd * f0 * Math.cos(y * 3.1 - t * 1.4 + i * .21); }
      if (b > 1) { x += (2 * P[u] - P[u - 3] - x) * .07; y += (2 * P[u + 1] - P[u - 2] - y) * .07; z += (2 * P[u + 2] - P[u - 1] - z) * .07; X0 = x; Y0 = y; Z0 = z; }
      var dx = x - P[u], dy = y - P[u + 1], dz = z - P[u + 2], d = l / (Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-5); x = P[u] + dx * d; y = P[u + 1] + dy * d; z = P[u + 2] + dz * d; if (b > 1) { Q[u] += (x - X0) * .85; Q[u + 1] += (y - Y0) * .85; Q[u + 2] += (z - Z0) * .85; } X0 = x; Y0 = y; Z0 = z;
      if (kd === 2 && b < 8 && this.stick) { var sp = this.stick[i][b], hx = w[0] * sp[0] + w[4] * sp[1] + w[8] * sp[2] + w[12], hy = w[1] * sp[0] + w[5] * sp[1] + w[9] * sp[2] + w[13], hz = w[2] * sp[0] + w[6] * sp[1] + w[10] * sp[2] + w[14], hk = .9; x += (hx - x) * hk; y += (hy - y) * hk; z += (hz - z) * hk; }
      dx = x - cx; dy = y - cy; dz = z - cz; d = dx * dx + dy * dy + dz * dz; if (d < .0125) { d = .1118 / Math.sqrt(d || 1e-6); x = cx + dx * d; y = cy + dy * d; z = cz + dz * d; }
      if (kd !== 2) { var lx = e[0] * x + e[4] * y + e[8] * z + e[12], ly = e[1] * x + e[5] * y + e[9] * z + e[13], lz = e[2] * x + e[6] * y + e[10] * z + e[14]; if (lz > (clear ? -.01 : .03) && ly > -.1 && ly < .172 && lx < gap && lx > -gap) { lx += (sd * gap - lx) * (clear ? .9 : .6); if (clear && lz > .03) lz = .03; x = w[0] * lx + w[4] * ly + w[8] * lz + w[12]; y = w[1] * lx + w[5] * ly + w[9] * lz + w[13]; z = w[2] * lx + w[6] * ly + w[10] * lz + w[14]; } }
      Q[k] += x - X0; Q[k + 1] += y - Y0; Q[k + 2] += z - Z0; P[k] = x; P[k + 1] = y; P[k + 2] = z; if (b > 2 && nL && push(P, k, L, nL)) { Q[k] = P[k] - vx * .35; Q[k + 1] = P[k + 1] - vy * .35; Q[k + 2] = P[k + 2] - vz * .35; } if (P[k + 1] < fy) { P[k + 1] = fy; Q[k] = P[k]; Q[k + 1] = fy; Q[k + 2] = P[k + 2]; }
    } }
};
Hair.prototype.draw = function(hd){
  var R = this.P, G = this.G, GD = this.GD, g = this.mesh.geometry, p = g.attributes.position.array, n = g.attributes.normal.array, c = at(hd, 0, .1, -.02, this.q), cx = c[0], cy = c[1], cz = c[2], P = this.D || (this.D = new Float32Array(GD * 3)), j, b, k, e;
  for (var i = 0; i < this.S; i++) { var o = i * G * 3;
    if (GD === G) for (j = 0; j < G * 3; j++) P[j] = R[o + j]; else for (b = 0; b < G; b++) for (e = 0; e < 3; e++) { k = o + b * 3 + e; P[b * 6 + e] = R[k]; if (b < G - 1) { var A = b ? R[k - 3] : 2 * R[k] - R[k + 3], D = b < G - 2 ? R[k + 6] : 2 * R[k + 3] - R[k]; P[b * 6 + 3 + e] = (9 * (R[k] + R[k + 3]) - A - D) * .0625; } }
    var tw = Math.sin(i * 12.9) * .7, wi = this.w[i];
    for (b = 0; b < GD; b++) { k = b * 3; var a = b < GD - 1 ? k + 3 : k, z = b > 0 ? k - 3 : k, tx = P[a] - P[z], ty = P[a + 1] - P[z + 1], tz = P[a + 2] - P[z + 2], rx = P[k] - cx, ry = (P[k + 1] - cy) * .25, rz = P[k + 2] - cz, l = Math.sqrt(rx * rx + ry * ry + rz * rz) || 1; rx /= l; ry /= l; rz /= l;
      var sx = ty * rz - tz * ry, sy = tz * rx - tx * rz, sz = tx * ry - ty * rx, sl = Math.sqrt(sx * sx + sy * sy + sz * sz) || 1, t = b / (GD - 1), w = wi * (1 - .72 * t * t) / sl; sx = sx * w + rx * tw * wi * .5; sy = sy * w; sz = sz * w + rz * tw * wi * .5; var q = (i * GD + b) * 6;
      p[q] = P[k] - sx; p[q + 1] = P[k + 1] - sy; p[q + 2] = P[k + 2] - sz; p[q + 3] = P[k] + sx; p[q + 4] = P[k + 1] + sy; p[q + 5] = P[k + 2] + sz; n[q] = n[q + 3] = rx; n[q + 1] = n[q + 4] = ry + .15; n[q + 2] = n[q + 5] = rz; } }
  g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
};
export { Cloth, Hair, capsules, at, push, worldMesh };
