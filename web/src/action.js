// 勢いのある動き。走りから全力疾走へ、急な折り返し、急停止、走りながらの跳び込み、連続技と跳びのき
// クリップ（anim.py）は姿勢だけを持ち、体を運ぶ速さと向きはここで決める。step のあるクリップは、記録された距離だけ体を進めるので足が滑らない
import * as THREE from 'three';
const clamp = THREE.MathUtils.clamp, sm = THREE.MathUtils.smoothstep, damp = THREE.MathUtils.damp, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// 数値はここだけ直せばよい（秒、m/s、rad）
export const ACT = {
  run: 3.5, dash: { speed: 6.0, wait: .55, half: .28, room: 5.5 },                       // 全力疾走: まっすぐ走り続けて wait 秒たつと入る。half: 加速の半減時間、room: 走っていく先に、これだけの距離（m）が空いていれば走る。端が近づくと、手前で自然に緩める
  turn: { min: 2.2, angle: 1.95, plant: .30, brake: .30, go: .40, sec: .68, pin: [.24, .50] },     // 折り返し: この速さ以上で、この角度以上に向きを変えたとき。横向きになる → 止まる → 押し出す時刻
  brake: { min: 2.6, sec: .20, per: .026 },                                             // 急停止: 滑る秒数 = sec + per × 速さ
  guard: 2.4, face: 2.4,                                                                // 構えを保つ秒数、この距離までの的へ向き直る
  cut: { OneTwo: .50, Kick: .62, SpinKick: .86, Palm: .52, SpinHand: .80, Dodge: .44 }, // 次の動きへつなげる時刻
  hit: { OneTwo: [[.12, .19, 'L', .7], [.33, .42, 'R', 1]], Kick: [[.29, .46, 'FR', 1.5]], SpinKick: [[.47, .64, 'FR', 1.9]], Palm: [[.28, .42, 'R', 1.5]], SpinHand: [[.40, .58, 'R', 1.4]] },
  trail: { OneTwo: [[.06, .17, 'L'], [.26, .39, 'R']], Kick: [[.18, .52, 'FR']], SpinKick: [[.32, .70, 'FR']], Palm: [[.20, .36, 'R']], SpinHand: [[.28, .62, 'R']] },
  stop: .075,                                                                           // 当たった瞬間に時間を止める秒数
};
const SET = { free: ['OneTwo', 'Kick', 'SpinKick'], calm: ['OneTwo', 'Palm', 'SpinHand'] };
export const MOVES = /^(Guard|OneTwo|Kick|SpinKick|SpinHand|Palm|Dodge)$/;

export class Action {
  constructor({ ch, P, D, fx, world }) { Object.assign(this, { ch, P, D, fx, world }); this.reset(); }
  // 進む向きに、マップの端や物までどれだけ空いているか（m）
  ahead() {
    const W = this.world(), p = this.P.pos, x = Math.sin(this.P.yaw), z = Math.cos(this.P.yaw), b = p.x * x + p.z * z, R = W.bound; let d = -b + Math.sqrt(Math.max(0, b * b + R * R - p.x * p.x - p.z * p.z)); if (W.minZ !== undefined && z < -.05) d = Math.min(d, (p.z - W.minZ) / -z);
    for (const [sx, sz, r] of W.solid) { const dx = sx - p.x, dz = sz - p.z, t = dx * x + dz * z; if (t > 0 && t < d && Math.abs(dx * z - dz * x) < r + .20) d = t - r; } return d;
  }
  reset() { this.state = null; this.fast = 0; this.queue = false; this.t = 0; this.hold = 0; this.freeze = 0; this.shake = 0; this.dash = 0; this.push = V(); this.ch.pin = null; this.done = {}; }
  // スカートと水着のときは、脚を高く上げない動きだけを使う
  get calm() { const w = this.ch.wear; return !!(w?.now && (w.now.h.kneel || /^(bikini|pareo)$/.test(w.id))); }
  get busy() { return this.state !== null; }
  end(fade = .2) { if (!this.state) return; this.state = null; this.ch.pin = null; this.fx.trail(null); if (this.ch.cur) this.ch.stop(fade); this.D.reset(this.P.yaw); this.D.sp = Math.max(0, this.P.vel.x * Math.sin(this.P.yaw) + this.P.vel.z * Math.cos(this.P.yaw)); }

  // 走る速さ。まっすぐ走り続けると全力疾走になる
  top(dt, on, err) {
    const A = ACT, near = on && this.ahead() < A.dash.room * (this.dash > .3 ? .8 : 1); if (near) this.fast = 0; const ok = on && !near && (this.ch.wear?.stride ?? 1) > .93; this.fast = ok && Math.abs(err) < .6 ? this.fast + dt : on ? Math.max(0, this.fast - dt * 3) : 0;
    this.dash = damp(this.dash, this.fast > A.dash.wait ? 1 : 0, Math.LN2 / (near ? A.dash.half * .5 : A.dash.half), dt); return A.run + (A.dash.speed - A.run) * this.dash;
  }

  // ---- 折り返し
  turn(dir) {
    const { ch, P, D } = this, d = wrap(dir - P.yaw); this.state = 'turn'; this.t = 0; this.from = P.yaw; this.by = d; this.v0 = V(P.vel.x, 0, P.vel.z); this.to = dir; ch.play(d > 0 ? 'TurnL' : 'TurnR', .18); ch.pin = null; void D;
  }
  // ---- 急停止。いま前に出ている足で踏ん張る
  brake() { const { ch, P } = this, p = ch.phase || 0; this.state = 'brake'; this.t = 0; this.v0 = V(P.vel.x, 0, P.vel.z); this.len = ACT.brake.sec + ACT.brake.per * this.v0.length(); ch.play(p > .52 || p < .06 ? 'Brake' : 'BrakeR', .24); }

  // ---- 連続技
  attack(dir) {
    if (this.state === 'combo') { if (this.ch.act[this.ch.cur].time > .10) this.queue = true; return; } if (this.state === 'turn' || this.state === 'brake') this.state = null; this.hit(this.state === 'guard' ? 0 : 0, dir);
  }
  hit(i, dir) {
    const { ch, P } = this, S = SET[this.calm ? 'calm' : 'free']; this.i = i % 3; this.state = 'combo'; this.queue = false; this.done = {}; this.v0 = V(P.vel.x, 0, P.vel.z).clampLength(0, 3); this.t = 0; const T = this.near(); this.to = T ? Math.atan2(T.x - P.pos.x, T.z - P.pos.z) : dir ?? P.yaw;
    if (ch.emote) ch.stop(.1); ch.play(S[this.i], .14); this.name = S[this.i];
  }
  near() { const P = this.P.pos; let b = null, m = ACT.face; for (const T of this.world().targets || []) { const d = Math.hypot(T.x - P.x, T.z - P.z); if (d < m) { m = d; b = T; } } return b; }
  dodge() { const { ch } = this; if (this.state === 'dodge') return; if (ch.emote) ch.stop(.1); this.state = 'dodge'; this.t = 0; this.queue = false; this.v0 = V(); this.name = 'Dodge'; this.to = this.P.yaw; this.fx.trail(null); ch.play('Dodge', .18); this.fx.dust(this.P.pos, V(), 5); }

  // クリップが終わったとき。true を返すと、いつもの立ち姿へは戻さない
  finished(n) {
    if (this.state === 'brake') { this.state = null; this.D.reset(this.P.yaw); return false; }
    if (n === 'Dodge' || (this.state === 'combo' && MOVES.test(n))) { this.state = 'guard'; this.hold = ACT.guard; this.ch.play('Guard', .22); this.fx.trail(null); return true; }
    return false;
  }

  // go: 進む入力があるか, dir: その向き, run: 走るか。動きを引き受けたら true
  update(dt, { go, dir }) {
    const { ch, P, D, state: s } = this, A = ACT; this.shake = damp(this.shake, 0, 14, dt); this.push.set(0, 0, 0); if (!s) return false; this.t += dt; const t = this.t, act = ch.act[ch.cur];
    if (!act || (s === 'turn' && !/^Turn/.test(ch.cur))) { this.state = null; ch.pin = null; return false; }
    if (s === 'turn') {
      const T = A.turn; if (go && t < T.brake) { const w = wrap(dir - this.to); this.to += clamp(w, -4 * dt, 4 * dt); this.by += clamp(w, -4 * dt, 4 * dt); }
      const g = Math.sign(this.by), side = Math.min(Math.abs(this.by), 1.35); P.yaw = wrap(this.from + g * (side * sm(t, 0, T.plant) + (Math.abs(this.by) - side) * sm(t, T.brake * .72, T.sec * .96)));
      const k = Math.max(0, 1 - t / T.brake), u = sm(t, T.brake * .9, T.brake + T.go), f = V(Math.sin(this.to), 0, Math.cos(this.to)); P.vel.copy(this.v0).multiplyScalar(k * k * (3 - 2 * k)).addScaledVector(f, u * 3.3);
      ch.pin = t > T.pin[0] && t < T.pin[1] ? (g > 0 ? 'R' : 'L') : null; if (t < T.brake && this.v0.length() * k > .8) this.fx.skid(ch, g > 0 ? 'R' : 'L', this.v0, dt); if (t > T.pin[1] && !this.kicked) { this.kicked = true; this.fx.dust(P.pos, f.clone().negate(), 6); }
      if (t >= T.sec) { this.kicked = false; this.state = null; ch.pin = null; D.reset(P.yaw); D.sp = 3.3 * u; ch.phase = g > 0 ? .06 : .56; ch.speed = D.sp; ch.stop(.20); }
      return true;
    }
    if (s === 'brake') {
      if (go) { this.end(.16); return false; } const k = Math.max(0, 1 - t / this.len); P.vel.copy(this.v0).multiplyScalar(k * (2 - k)); if (k > .15) this.fx.skid(ch, ch.cur === 'Brake' ? 'L' : 'R', this.v0, dt); this.go(dt); return true;
    }
    // 構え・連続技・跳びのき
    if (s === 'guard') { this.hold -= dt; P.vel.multiplyScalar(Math.pow(.5, dt / .05)); if (go || this.hold < 0) { this.end(go ? .18 : .34); return !go; } return true; }
    const d = wrap(this.to - P.yaw); if (act.time < .16) P.yaw = wrap(P.yaw + d * (1 - Math.exp(-16 * dt))); P.vel.copy(this.v0).multiplyScalar(Math.pow(.5, t / .07)); this.go(dt);
    const cut = A.cut[ch.cur] ?? 9; if (act.time > cut) { if (this.queue && s === 'combo') { this.hit(this.i + 1, go ? dir : undefined); return true; } if (go) { this.end(.2); return false; } }
    return true;
  }
  // クリップに記録された距離だけ進む
  go(dt) { const m = this.ch.stride(dt), P = this.P; this.push.set(Math.sin(P.yaw) * m, 0, Math.cos(P.yaw) * m); }

  // 姿勢が決まったあと。軌跡を描き、的に当たったかを調べる
  after(dt) {
    const { ch, fx } = this, n = ch.cur, act = ch.act[n]; if (this.state !== 'combo' || !act) { fx.trail(null); return; } const t = act.time, tr = (ACT.trail[n] || []).find((x) => t >= x[0] && t <= x[1]);
    fx.trail(tr ? this.limb(tr[2]) : null); for (const [i, h] of (ACT.hit[n] || []).entries()) if (!this.done[i] && t >= h[0] && t <= h[1]) for (const T of this.world().targets || []) { const [a, b] = this.limb(h[2]), p = [0, .4, .8].map((k) => a.clone().lerp(b, k)).find((q) => T.test(q, .13)); if (p) {          // 先端の 1 点だけだと、的が近いとき、先端が的の向こうを通って空振りになる
      this.done[i] = true; T.knock(V(T.x - this.P.pos.x, 0, T.z - this.P.pos.z).normalize(), h[3]); this.freeze = ACT.stop * Math.min(1.3, .7 + h[3] * .35); this.shake = .010 * h[3]; fx.burst(p, h[3]); this.onhit?.(n, h[3]); break; } }
    void dt;
  }
  limb(k) { const B = this.ch.bones, f = k[0] === 'F', s = k.at(-1), a = V(), b = V(); if (f) { B['Toe_' + s].getWorldPosition(a); B['LowerLeg_' + s].getWorldPosition(b).lerp(a, .55); } else { B['Middle2_' + s].getWorldPosition(a); B['LowerArm_' + s].getWorldPosition(b).lerp(a, .5); } return [a, b]; }
}
