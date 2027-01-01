// The way round: when two networks refuse a direct link, the same messages travel through a public relay (itty.ws) over an ordinary secure web
// connection, which nearly every network allows. It behaves like a PeerJS connection, so net.js does not care which one it has.
// The relay promises nothing, so every batch is numbered, confirmed and sent again if it got lost. At most 20 sends a second (the relay allows 50).
const QS = new URLSearchParams(location.search), BASE = QS.has('relay') ? 'ws://' + QS.get('relay') + '/c/' : 'wss://itty.ws/c/', now = () => performance.now() / 1000;
const b64 = b => { const u = new Uint8Array(b); let s = ''; for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }, unb = s => { const t = atob(s), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u.buffer; };
const BIG = 60000, key = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), v => 'abcdefghijklmnopqrstuvwxyz234567'[v & 31]).join('');
// a socket that comes back by itself
class Sock {
  constructor(name, hear, up) { this.name = name; this.hear = hear; this.up = up; this.wait = .6; this.go(); }
  go() { if (this.dead) return; let w; try { w = this.w = new WebSocket(BASE + this.name); } catch (e) { return this.again(); } w.onopen = () => { this.wait = .6; this.up && this.up(); }; w.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch (q) { return; } if (m && m.message && typeof m.message === 'object') this.hear(m.message); }; w.onclose = () => { if (this.w === w) { this.w = null; this.again(); } }; w.onerror = () => { }; }
  again() { if (this.dead) return; setTimeout(() => this.go(), this.wait * 1000); this.wait = Math.min(8, this.wait * 1.8); }
  get ok() { return !!this.w && this.w.readyState === 1; } get full() { return this.w ? this.w.bufferedAmount : 0; }
  say(m) { if (!this.ok) return false; try { this.w.send(JSON.stringify(m)); return true; } catch (e) { return false; } }
  end() { this.dead = 1; const w = this.w; this.w = null; w && setTimeout(() => { try { w.close(); } catch (e) { } }, 250); }
}
export class Way {
  constructor(ch, side) { // side: 'h' host, 'f' friend
    this.relay = true; this.side = side; this.open = false; this.ev = {}; this.out = []; this.n = 0; this.got = 0; this.told = 0; this.pend = null; this.last = 0; this.F = { readyState: 'open', binaryType: '', onmessage: null, send: d => { this.pend = d; } }; Object.defineProperty(this.F, 'bufferedAmount', { get: () => this.s.full });
    this.peerConnection = { createDataChannel: () => this.F }; this.s = new Sock(ch, m => this.hear(m), () => { for (const o of this.out) o.t = -9; this.pump(1); }); this.iv = setInterval(() => this.pump(), 50); }
  on(k, f) { this.ev[k] = f; } emit(k, a) { this.ev[k] && this.ev[k](a); }
  up() { if (this.open || this.dead) return; this.open = true; this.emit('open'); }
  send(t) { this.out.push({ i: ++this.n, d: t, t: -9 }); }
  // one envelope: who sent it, what has arrived so far, the batches that still need to arrive, and the newest quick state
  pump(force) { const t = now(); if (this.dead || !this.s.ok || !force && t - this.last < .048) return; let m = null, size = 0; if (this.s.full < 200000) for (const o of this.out) { if (t - o.t < .7) continue; if (size && size + o.d.length > BIG) break; (m = m || []).push([o.i, o.d]); o.t = t; size += o.d.length; }
    const f = this.pend !== null && this.s.full < 40000 && size < BIG ? this.pend : null; this.pend = null; if (!m && f === null && this.got === this.told && t - this.last < 2) return;
    const e = { w: this.side, a: this.got }; if (m) e.m = m; if (f !== null) typeof f === 'string' ? e.s = f : e.b = b64(f); if (this.s.say(e)) { this.last = t; this.told = this.got; } }
  hear(e) { if (this.dead || e.w === this.side || !e.w) return; this.up(); if (e.a) this.out = this.out.filter(o => o.i > e.a);
    if (e.m) for (const [i, d] of e.m) { if (i <= this.got) { this.told = -1; continue; } this.held = this.held || new Map(); this.held.set(i, d); while (this.held.has(this.got + 1)) { const x = this.held.get(++this.got); this.held.delete(this.got); this.emit('data', x); if (this.dead) return; } }
    const q = e.s !== undefined ? e.s : e.b !== undefined ? unb(e.b) : null; if (q !== null && this.F.onmessage) this.F.onmessage({ data: q }); else if (q === null) this.emit('beat'); }
  close() { if (this.dead) return; this.pump(1); this.dead = 1; clearInterval(this.iv); this.s.end(); }
}
// the host listens at the room's door; a friend knocks with a private channel name and both move there
export const door = (room, meet) => { const seen = new Set(); let t0 = 0, k = 0; return new Sock(room, m => { const c = m.knock; if (typeof c !== 'string' || !/^[a-z2-7]{12}$/.test(c) || seen.has(c)) return; const t = now(); if (t - t0 > 60) { t0 = t; k = 0; } if (++k > 20) return; seen.add(c); const w = new Way(room + '-' + c, 'h'); meet(w); w.up(); }); };
export const knock = (room, secs) => new Promise((ok, no) => { const c = key(), w = new Way(room + '-' + c, 'f'); let iv, t; const s = new Sock(room, () => { }, () => s.say({ knock: c })), done = () => { clearInterval(iv); clearTimeout(t); s.end(); }; iv = setInterval(() => s.say({ knock: c }), 1500); t = setTimeout(() => { done(); w.close(); no(Object.assign(new Error('far'), { type: 'far' })); }, secs * 1000); w.on('open', () => { done(); ok(w); }); });
