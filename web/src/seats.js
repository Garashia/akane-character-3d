// 腰掛ける場所。ベンチ・丸太・切り株など。近づいて選ぶと、座る所の前まで歩き、向きを変えて腰を下ろす
import * as THREE from 'three';
const clamp = THREE.MathUtils.clamp, damp = THREE.MathUtils.damp, sm = THREE.MathUtils.smoothstep, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export const SEAT = { height: .44, front: .408, near: 1.9, turn: .20, change: [9, 16] };     // 基準の座面の高さ、足もとから座る所までの距離（anim.py と同じ）、選べる距離、向き直る速さ、姿勢を変えるまでの秒数

export class Seats {
  constructor({ ch, P, D, world }) { Object.assign(this, { ch, P, D, world }); this.left = { x: 0, z: 0 }; this.reset(); }
  reset() { this.state = null; this.seat = null; this.t = 0; this.ch.chair = null; this.ch.seatTop = undefined; }
  get busy() { return this.state !== null; }
  // この席での座り方。スカートと水着のときは、後ろへもたれず、手をひざに置く（裾が上がらないように）
  loops(s) { const w = this.ch.wear, calm = w?.now && (w.now.h.kneel || /^(bikini|pareo)$/.test(w.id)), L = calm ? s.loops.filter((n) => n !== 'ChairLean') : s.loops; return L.length ? L : ['Chair']; }
  // 座ったときに足を置く所
  foot(s) { return { x: s.x + Math.sin(s.yaw) * SEAT.front, z: s.z + Math.cos(s.yaw) * SEAT.front }; }
  near() { const p = this.P.pos; let b = null, m = SEAT.near; for (const s of this.world().seats || []) { const d = Math.hypot(s.x - p.x, s.z - p.z) - (s.w || .4) * .3; if (d < m) { m = d; b = s; } } return b; }
  use(s = this.near()) { if (!s || this.busy) return false; this.seat = s; this.state = 'walk'; this.t = 0; this.side = null; return true; }
  // 歩いて行く先。後ろや横から来たときは、回りこんでから前へ出る
  way() {
    const s = this.seat, p = this.P.pos, f = this.foot(s), dx = p.x - s.x, dz = p.z - s.z, c = Math.cos(s.yaw), n = Math.sin(s.yaw), lx = dx * c - dz * n, lz = dx * n + dz * c, at = (x, z) => ({ x: s.x + x * c + z * n, z: s.z - x * n + z * c });
    if (lz > .30 || (Math.abs(lx) < .1 && lz > .2)) return { ...f, last: true }; this.side ||= lx >= 0 ? 1 : -1; const X = this.side * ((s.w || .4) / 2 + .50); return Math.abs(lx) < (s.w || .4) / 2 + .36 ? at(X, Math.min(lz, -.1) - .02) : at(X * .96, .52);
  }
  // 入力を引き受けたら true。go: 進む入力, want: 出した向きと速さを書き戻す
  update(dt, input) {
    const { ch, P, D, seat: s, state } = this; if (!state) return false; this.t += dt;
    if (state === 'walk') {
      if (input.go || this.t > 9) { this.reset(); return false; } const w = this.way(), d = Math.hypot(w.x - P.pos.x, w.z - P.pos.z);
      if (w.last && d < .42) { this.state = 'align'; this.t = 0; this.v = { x: P.vel.x, z: P.vel.z }; this.wy = 0; return this.align(dt); } input.auto = { dir: Math.atan2(w.x - P.pos.x, w.z - P.pos.z), top: w.last ? clamp(d * 2.4, .45, 1.42) : 1.30 }; return false;
    }
    if (state === 'align') { if (input.go && this.t > .1) { D.reset(P.yaw); this.reset(); return false; } return this.align(dt); }
    P.vel.set(0, 0, 0); const n = ch.cur; if (!/^Chair/.test(n || '')) { this.reset(); D.reset(P.yaw); return false; }
    if (state === 'sit') { if (input.go || input.jump) { ch.rise(1.45); this.state = 'up'; return true; }
      if (n !== 'ChairDown') { this.wait = (this.wait ?? 11) - dt; const L = this.loops(s); if (this.wait < 0 && L.length > 1) { const i = L.indexOf(n); ch.play(L[(i + 1) % L.length], .55); this.wait = SEAT.change[0] + (SEAT.change[1] - SEAT.change[0]) * Math.random(); } } }
    return true;
  }
  align(dt) {
    const { ch, P, D, seat: s } = this, f = this.foot(s), y = 2 * Math.LN2 / SEAT.turn, e = Math.exp(-y * dt), one = (x, v, g) => { const a = x - g, b = v + a * y; return [e * (a + b * dt) + g, e * (v - b * y * dt)]; };
    [P.pos.x, this.v.x] = one(P.pos.x, this.v.x, f.x); [P.pos.z, this.v.z] = one(P.pos.z, this.v.z, f.z); const d = wrap(P.yaw - s.yaw); const [q, w] = one(d, clamp(this.wy, -7, 7), 0); this.wy = w; P.yaw = wrap(s.yaw + q); P.vel.set(0, 0, 0); ch.speed = Math.hypot(this.v.x, this.v.z); this.left = { x: f.x - P.pos.x, z: f.z - P.pos.z };             // left: あと進む分。足はここを見越して踏み直す
    if (Math.abs(q) < .05 && Math.hypot(P.pos.x - f.x, P.pos.z - f.z) < .015 && this.t > .3) { P.pos.x = f.x; P.pos.z = f.z; P.yaw = s.yaw; D.reset(P.yaw); this.state = 'sit'; this.wait = 7; const W = this.world(), g = W.height(f.x, f.z), top = s.y ?? W.height(s.x, s.z) + s.h; ch.chair = { top, seat: s, loop: this.loops(s)[0], box: { x: s.x, z: s.z, s: Math.sin(s.yaw), c: Math.cos(s.yaw), w: (s.w || .4) / 2 + .05, d: s.d ?? .21, top } }; ch.seatTop = top; ch.emote = 'Sit'; ch.sit(); this.onsit?.(s); void g; }
    return true;
  }
  // 椅子の高さの差を、腰の下り具合に合わせて足す
  static drop(ch) { const c = ch.chair; if (!c || !/^Chair/.test(ch.cur || '')) return 0; const dy = c.top - ch.root.position.y - SEAT.height; if (ch.cur !== 'ChairDown') return dy; const a = ch.act.ChairDown; return dy * sm(a.time / a.getClip().duration, .22, .70); }
}
