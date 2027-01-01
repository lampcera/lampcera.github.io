// Coming over the edge. Every hand and foot has a place on the wall and stays there while the body is hauled past it; nothing slides.
// The wall: inner face through (c.x, c.z), (c.nx, c.nz) points to the roof, CAP high and THICK deep. d is how far outside the inner face something is.
import { clamp, lerp } from './gfx.js';
export const CAP = 1.17, THICK = .34;
const sm = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }, out = t => { t = clamp(t, 0, 1); return 1 - (1 - t) * (1 - t); };
// time, hip height, hips outside, pitch of the whole body, bend of the back, head up
const UP = [[0, -1.95, .70, .05, .10, .5], [.10, -1.95, .70, .05, .10, .5], [.34, -1.32, .68, -.04, .02, .5], [.44, -1.34, .70, .05, .10, .5], [.68, -.72, .68, -.04, .02, .5], [.78, -.74, .70, .05, .10, .5], [1.02, -.16, .67, -.02, .05, .5], [1.26, -.18, .69, .06, .12, .55], [1.52, .66, .58, .02, .16, .42], [1.84, .60, .60, .06, .20, .30], [2.34, 1.15, .40, .52, .62, .75]];
const WAYS = {
  over: { T: 3.95, K: [...UP, [2.62, 1.38, .24, .74, .55, .85], [3.02, 1.46, -.10, .66, .50, .8], [3.40, .60, -.62, .42, .60, .6], [3.95, .84, -.80, .16, .34, .3]] },
  perch: { T: 4.05, K: [...UP, [2.74, 1.60, .20, .50, .80, .95], [3.20, 1.58, .18, .46, .84, 1.05], [3.36, 1.46, .18, .62, .95, 1.1], [3.56, 1.66, -.45, .55, .40, .6], [3.78, .66, -1.55, .42, .62, .6], [4.05, .84, -1.80, .18, .36, .3]] },
  flop: { T: 3.10, K: [...UP, [2.56, 1.34, .10, 1.25, .35, .2], [2.80, .98, -.42, 2.05, .10, -.2], [3.10, .22, -1.02, 1.55, .0, -.3]] }
};
export const way = r => r < .42 ? 'over' : r < .74 ? 'perch' : 'flop';
const key = (K, t, o) => { let i = 0; while (i < K.length - 2 && K[i + 1][0] <= t) i++; const a = K[i], b = K[i + 1], k = sm((t - a[0]) / (b[0] - a[0])); for (let j = 1; j < 6; j++) o[j] = a[j] + (b[j] - a[j]) * k; return o; }, O = [0, 0, 0, 0, 0, 0];
// where a limb is: a list of holds [time it lands, side, height, d, 1 if it is a real hold]; between two it lifts off and reaches in an arc
const reachAt = (H, t, o, arc) => { let i = 0; while (i < H.length - 1 && H[i + 1][0] <= t) i++; const a = H[i], b = H[Math.min(i + 1, H.length - 1)], sw = .17, k = b === a ? 0 : sm((t - (b[0] - sw)) / sw), e = Math.sin(k * Math.PI) * arc; o[0] = a[1] + (b[1] - a[1]) * k; o[1] = a[2] + (b[2] - a[2]) * k + e * .6; o[2] = a[3] + (b[3] - a[3]) * k + e; o[3] = k; o[4] = i; return o; }, A = [0, 0, 0, 0, 0];
export class Climb {
  constructor(c, x, z, r, tempo, lean) { this.c = c; this.x = x; this.z = z; this.w = way(r); this.k = tempo; this.slip = r * 97 % 1 < .22 ? 1 : 0; this.s = r * 31 % 1 < .5 ? 1 : -1; this.W = WAYS[this.w]; this.end = (this.W.T + this.slip * .75) / tempo; this.li = [-1, -1]; const s = this.s, o = .04 * lean, wl = THICK + .03;
    // hands: s is the one that gets to the top first
    const a = [[0, .24, -1.02, wl], [.20, .22, -.62, wl], [.64, .25, .10, wl], [1.12, .24 + o, CAP + .025, .20], [9, .24 + o, CAP + .025, .20]], b = [[0, .25, -.70, wl], [.42, .23, -.22, wl], [.88, .24, .62, wl], [1.32, .25 - o, CAP + .025, .18], [9, .25 - o, CAP + .025, .18]];
    const fa = [[0, .13, -2.70, .40], [.18, .14, -2.28, .40], [.62, .15, -1.66, .40], [.98, .14, -1.06, .40], [1.34, .15, -.66, .40], [1.60, .16, -.38, .40], [2.02, .14, .12, .40]], fb = [[0, .14, -2.95, .40], [.36, .13, -2.02, .40], [.80, .14, -1.40, .40], [1.16, .13, -.90, .40], [1.48, .15, -.52, .40], [1.76, .13, -.24, .40], [2.16, .14, .22, .40]];
    if (this.w === 'over') { fa.push([2.62, .26, CAP + .07, .16], [3.42, .17, .07, -.48], [9, .17, .07, -.48]); fb.push([2.98, .15, CAP + .07, .10], [3.34, .13, .07, -.70], [9, .13, .07, -.70]); } else if (this.w === 'perch') { fa.push([2.56, .20, CAP + .07, .18], [3.40, .20, CAP + .07, .18], [3.76, .17, .07, -1.46], [9, .17, .07, -1.46]); fb.push([2.74, .18, CAP + .07, .16], [3.42, .18, CAP + .07, .16], [3.80, .15, .07, -1.72], [9, .15, .07, -1.72]); } else { fa.push([9, .14, .12, .40]); fb.push([9, .14, .22, .40]); }
    this.hold = s > 0 ? [b, a] : [a, b]; this.feet = s > 0 ? [fb, fa] : [fa, fb]; }
  time(t) { t *= this.k; if (!this.slip) return t; return t < 1.84 ? t : t < 2.59 ? 1.84 : t - .75; }
  slid(t) { t *= this.k; return this.slip && t > 1.84 && t < 2.59 ? Math.sin((t - 1.84) / .75 * Math.PI) : 0; }
  // put the body there. free(n): 1 if that hand let go by itself (shot off)
  pose(sk, me, t, snd) {
    const c = this.c, u = this.time(t), sl = this.slid(t), s = sk.s, k = key(this.W.K, u, O), h = k[1] - .34 * sl, d = k[2] + .05 * sl, W = this.w, top = W === 'over' ? 3.10 : W === 'perch' ? 3.30 : 2.50, fl = W === 'flop' ? sm((u - 2.36) / .22) : 0, tail = sm((u - (this.W.T - .28)) / .28);
    me.p.x = this.x - c.nx * d; me.p.z = this.z - c.nz * d; me.yaw = Math.atan2(c.nx, c.nz); me.y = h - .93;
    sk.r[0] = 0; sk.r[2] = 0; sk.r[1] = h / s; sk.lift = 0; sk.turn(0, 1, 0, 0, k[3] * (1 - tail * .6)); sk.turn(1, 1, 0, 0, k[4]); sk.turn(3, 1, 0, 0, -k[5] * .45); sk.turn(4, 1, 0, 0, -k[5] * .6); const sway = Math.sin(u * 7.3) * .07 * (1 - sm((u - 2.2) / .4)); sk.turn(1, 0, 0, 1, sway + .30 * sl * this.s); sk.turn(1, 0, 1, 0, -sway * 1.4); if (W === 'over') { const q = sm((u - 2.35) / .35) * (1 - sm((u - 3.1) / .3)); sk.turn(0, 0, 1, 0, -.34 * this.s * q); sk.turn(0, 0, 0, 1, .22 * this.s * q); } if (W === 'perch') { const q = sm((u - 2.8) / .15) * (1 - sm((u - 3.3) / .1)); sk.turn(4, 0, 0, 1, .35 * this.s * q * Math.sin(u * 17)); }
    for (let L = 0; L < 2; L++) { const sd = L ? 1 : -1, n = L ? 'armL' : 'armR';
      if (!me.gone[n]) { const o = reachAt(this.hold[L], u, A, .10), lost = sl * (sd === -this.s ? 1 : 0), w = (1 - lost) * (1 - sm((u - top) / .16)) * (1 - fl), on = o[1] > CAP - .05; if (w > .01) { sk.reach(L, [sd * o[0] / s, (o[1] + .03) / s, (d - o[2]) / s], on ? [sd * (.75 + .5 * sm((u - 1.9) / .4)), .25 + .5 * sm((u - 1.9) / .4), -.35] : [sd * .9, -.35, -.2], w); sk.palm(L, on ? [-sd * .15, -.12, 1] : [0, 1, .35], w); } if (lost > .01) sk.arm(L, [sd * .8, .1 - .5 * lost, -.5], [sd * .6, .6, -.2], lost * .8); if (fl > .01) { const g = sm((u - 2.5) / .3); sk.arm(L, [sd * .28, -.1 - .5 * g, 1], [-sd * .05, -.45 * g, 1], fl); } if (W === 'perch' && u > 3.36 && u < 3.9) sk.arm(L, [sd * .45, .25, 1], [-sd * .1, .35, 1], sm((u - 3.36) / .1) * (1 - sm((u - 3.7) / .2)));
        if (o[4] !== this.li[L]) { if (this.li[L] >= 0 && snd && o[4] < 4 && o[4] > 0) snd(on ? 1 : .45, on); this.li[L] = o[4]; } }
      const f = reachAt(this.feet[L], u, A, .09), air = fl, sc = Math.sin(u * 23 + L * 3.1) * .05 * (u > 1.3 && u < 2.3 ? 1 : 0), w = 1 - Math.max(air, sl * .7); if (w > .01) sk.foot(L, [sd * f[0] / s, (f[1] + sc) / s, (d - f[2]) / s], [sd * (.30 + .5 * sm((u - 2.3) / .3) * (1 - sm((u - 3.3) / .3))), .25, 1], w, f[1] < CAP && f[2] > .3 ? .55 : f[1] > CAP ? .1 : 0); if (air > .01) { sk.turn(L ? 15 : 19, 1, 0, 0, (.5 + .5 * Math.sin(u * 14 + L * 2)) * air); } }
    return u >= this.W.T;
  }
}
