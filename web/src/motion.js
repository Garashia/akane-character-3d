// 動きに重さと、つながりを出す層。クリップ（歩き・跳ぶ・手をふる…）の上に重ねる
//   Pose   動きの切り替え。前の動きの姿勢と勢いを「ずれ」として受け取り、ばねで消していく（慣性補間 inertialization）
//   Body   加速・減速・旋回・着地に応じた、体の傾きとしなり
//   Drive  立つ・歩く・走る・曲がる・止まるの、速さと向き。瞬間に速度や向きが変わらない
//   Soft   胸などのやわらかい部分。胴の動きに遅れてついて行き、数回で収まる
import * as THREE from 'three';
const V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion(), clamp = THREE.MathUtils.clamp, LN2 = Math.LN2;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// 数値はここだけ直せばよい。half は「残りが半分になる」目安の秒数
export const MOVE = {
  turn: { walk: .115, run: .145, stop: .07, air: .55, max: 8.5, acc: 75 },   // 向きを変える速さ。走っているほど大きく回る。max: 回る速さの上限 rad/s、acc: 回り始めの勢いの上限
  speed: { start: .10, run: .17, stop: .085, brake: .15 },               // 歩き出し・走り出し・歩きから止まる・走りから止まる
  lean: { fwd: .62, side: .60, max: [.15, .19, .17], freq: 1.7, zeta: .58 },   // 加速度に対する傾き（1 = 力学どおり）、[前, 後ろ, 横] の上限 rad、戻るときの揺れ
  lead: { chest: .34, head: .95, max: .62, freq: 3.6, zeta: .85 },        // 曲がる前に、胸と頭を先に向ける
  bounce: { freq: 2.1, zeta: .38, arm: 1.0, elbow: 1.3, head: .55, spine: .5 },  // 上下の動きに遅れてついてくる腕・頭・背中
  land: { half: .16 },                                                    // 着地で沈む深さと長さ。落ちてきた勢いを、ひざと腰で受け止める
  step: { far: .045, sec: .25, lift: .038 },                              // 止まるときに足を引きずらず、踏み直す
};
export const SOFT = { freq: 2.9, zeta: .26, gain: .34, side: 1.25, limit: .024, turn: .5 };   // 揺れの速さ Hz、収まりやすさ、胴の動きを受け取る割合（残りは下着と服が支える）、横の硬さ、動く幅の目安 m、回転に回す割合
const HOLD = { casual: 1, bikini: 1.1, pareo: 1.1, hoodie: 1.1, knit: 1.1, cafe: 1.2, pajama: 1, dress: 1.35, sundress: 1.15, office: 1.35, coat: 1.6, yukata: 1.8, sport: 1.7 };   // 服の支えの強さ

// 目標へ、行き過ぎずに近づくばね。x: 値, v: 速さ → [x, v]
export function critical(x, v, goal, half, dt) { const y = 2 * LN2 / half, j0 = x - goal, j1 = v + j0 * y, e = Math.exp(-y * dt); return [e * (j0 + j1 * dt) + goal, e * (v - j1 * y * dt)]; }
// 少し揺れて収まるばね
class Sway {
  constructor(freq, zeta) { this.w = 2 * Math.PI * freq; this.z = zeta; this.x = this.v = 0; }
  to(goal, dt) { const n = Math.max(1, Math.ceil(dt / .008)), h = dt / n; for (let i = 0; i < n; i++) { this.v += (this.w * this.w * (goal - this.x) - 2 * this.z * this.w * this.v) * h; this.x += this.v * h; } return this.x; }
  reset() { this.x = this.v = 0; }
}
const log = (q, out) => { const s = q.w < 0 ? -1 : 1, l = Math.hypot(q.x, q.y, q.z); if (l < 1e-7) return out.set(2 * s * q.x, 2 * s * q.y, 2 * s * q.z); return out.set(q.x, q.y, q.z).multiplyScalar(s * 2 * Math.atan2(l, s * q.w) / l); };
const exp = (v, out) => { const a = v.length(); if (a < 1e-7) return out.set(v.x / 2, v.y / 2, v.z / 2, 1).normalize(); const k = Math.sin(a / 2) / a; return out.set(v.x * k, v.y * k, v.z * k, Math.cos(a / 2)); };
const diff = (a, b, out) => log(TQ.copy(b).invert().premultiply(a), out);                                  // b から a への回転
const TQ = Q(), EQ = Q(), D = V();

// クリップの回転と位置を、前後の記録も見た曲線でつなぐ（直線だと、速い動きが 1 コマおきにかくつく）
class SmoothQuat extends THREE.CubicInterpolant { interpolate_(i, a, b, c) { const r = super.interpolate_(i, a, b, c), l = 1 / Math.hypot(r[0], r[1], r[2], r[3]); for (let k = 0; k < 4; k++) r[k] *= l; return r; } }
export function smooth(clip) {
  for (const t of clip.tracks) {
    if (t.ValueTypeName === 'vector') t.setInterpolation(THREE.InterpolateSmooth);
    else if (t.ValueTypeName === 'quaternion') { const v = t.values; for (let i = 4; i < v.length; i += 4) if (v[i] * v[i - 4] + v[i + 1] * v[i - 3] + v[i + 2] * v[i - 2] + v[i + 3] * v[i - 1] < 0) for (let k = 0; k < 4; k++) v[i + k] *= -1; t.createInterpolant = function (out) { return new SmoothQuat(this.times, this.values, 4, out); }; }
  }
}

export class Pose {
  constructor(ch) {
    this.ch = ch; this.half = 0; this.live = false; this.hips = ch.bones.Hips; this.dt = 1 / 60;
    this.list = Object.values(ch.bones).filter((b) => !/^(Hair|Earring|Bust)/.test(b.name)).map((b) => ({ b, raw: b.quaternion.clone(), pos: b.position.clone(), o0: b.quaternion.clone(), o1: b.quaternion.clone(), t0: Q(), x: V(), v: V() }));
    const p = this.hips.position; this.h = { o0: p.clone(), o1: p.clone(), t0: V(), x: V(), v: V() };
  }
  // 動きを進める前に、足した傾きや首の回転を取り除く（mixer は値が変わらない骨を書き直さないので、戻さないと毎コマ足されて回り続ける）
  restore() { for (const l of this.list) { l.b.quaternion.copy(l.raw); l.b.position.copy(l.pos); } }
  before() { for (const l of this.list) l.t0.copy(l.b.quaternion); this.h.t0.copy(this.hips.position); }   // 切り替えた直後の、新しい動きの姿勢
  // half: ずれが半分になる秒数。kick: 体の勢い（着地の瞬間の落ちる速さなど、世界座標 m/s）
  after(dt, half, kick) {
    for (const l of this.list) { l.raw.copy(l.b.quaternion); l.pos.copy(l.b.position); }
    const start = half > 0, h = this.h, w = dt || 1 / 60;
    if (start) {
      this.half = half; this.live = true;
      for (const l of this.list) { diff(l.o0, l.t0, l.x); diff(l.o0, l.o1, l.v).divideScalar(this.dt); l.v.sub(diff(l.raw, l.t0, D).divideScalar(w)).clampLength(0, 7); }
      h.x.copy(h.o0).sub(h.t0); h.v.copy(h.o0).sub(h.o1).divideScalar(this.dt).sub(D.copy(this.hips.position).sub(h.t0).divideScalar(w)).clampLength(0, 2.5);
    }
    if (start) h.half = half;
    if (kick) { this.live = true; this.half = this.half || .08; h.half = MOVE.land.half; const pq = this.hips.parent.getWorldQuaternion(Q()).invert(); D.copy(kick.v).applyQuaternion(pq); h.v.add(D); h.x.addScaledVector(D, -(kick.t || 0)); }     // t: このコマのうち、まだ落ちていた時間
    if (this.live) {
      let y = 2 * LN2 / this.half, e = Math.exp(-y * dt), most = 0;
      const run = (x, v) => { D.copy(v).addScaledVector(x, y); x.addScaledVector(D, dt).multiplyScalar(e); v.addScaledVector(D, -y * dt).multiplyScalar(e); most = Math.max(most, x.lengthSq(), v.lengthSq() * .003); };
      for (const l of this.list) { run(l.x, l.v); l.b.quaternion.premultiply(exp(l.x, EQ)); }
      y = 2 * LN2 / h.half; e = Math.exp(-y * dt); run(h.x, h.v); this.hips.position.add(h.x);
      if (most < 1e-8) { this.live = false; this.half = 0; for (const l of this.list) { l.x.set(0, 0, 0); l.v.set(0, 0, 0); } h.x.set(0, 0, 0); h.v.set(0, 0, 0); }
    }
    for (const l of this.list) { l.o1.copy(l.o0); l.o0.copy(l.b.quaternion); } h.o1.copy(h.o0); h.o0.copy(this.hips.position); this.dt = w;
  }
}

export class Body {
  constructor(ch) {
    this.ch = ch; const m = MOVE; this.p = new Sway(m.lean.freq, m.lean.zeta); this.r = new Sway(m.lean.freq, m.lean.zeta); this.l = new Sway(m.lead.freq, m.lead.zeta); this.b = new Sway(m.bounce.freq, m.bounce.zeta);
    this.on = { fwd: 0, side: 0, lead: 0 }; this.reset();
  }
  reset() { for (const s of [this.p, this.r, this.l, this.b]) s.reset(); this.y = null; this.lag = this.lagV = 0; }
  turn(b, q) { const pw = b.parent.getWorldQuaternion(Q()); b.quaternion.premultiply(pw.clone().invert().multiply(q).multiply(pw)); b.updateMatrixWorld(true); }
  // 腰の高さが決まったあとに呼ぶ。足は、このあと地面の位置へ伸ばし直される
  apply(dt) {
    const ch = this.ch, B = ch.bones, M = MOVE, g = ch.go || {}, L = M.lean.max, rq = ch.root.getWorldQuaternion(Q()), free = ch.seated() ? 0 : 1;
    const fwd = this.p.to(clamp((g.acc || 0) / 9.8 * M.lean.fwd, -L[1], L[0]) * free, dt), side = this.r.to(clamp((g.vel || 0) * (g.spin || 0) / 9.8 * M.lean.side, -L[2], L[2]) * free, dt), lead = this.l.to(clamp((g.err || 0) * .75, -M.lead.max, M.lead.max) * free, dt);
    // 胴の上下に遅れてついてくる重り。腕・頭・背中のしなりに使う
    const hp = B.Hips.getWorldPosition(V()), y = hp.y; if (this.y === null || Math.abs(y - this.y) > .6) { this.y = y; this.lag = 0; this.lagV = 0; this.vy = 0; }
    const n = Math.max(1, Math.ceil(dt / .008)), h = dt / n, w = this.b.w, vy = dt > 0 ? (y - this.y) / dt : 0; const dv = clamp(vy - (this.vy || 0), -3.2, 3.2) / n; for (let i = 0; i < n; i++) { this.lagV += (-w * w * this.lag - 2 * this.b.z * w * this.lagV) * h - dv; this.lag += this.lagV * h; }
    this.vy = vy; this.y = y; const e = .14 * Math.tanh(this.lag / .14) * free; this.e = e;
    const Z = V().set(0, 0, 1).applyQuaternion(rq), X = V().set(1, 0, 0).applyQuaternion(rq), Y = V().set(0, 1, 0), rot = (f, s, t = 0) => Q().setFromAxisAngle(Y, t).multiply(Q().setFromAxisAngle(Z, -s)).multiply(Q().setFromAxisAngle(X, f));
    if (Math.abs(fwd) + Math.abs(side) + Math.abs(lead) + Math.abs(e) < 1e-5) { this.now = null; return false; }
    // 足元を支点に腰を傾け、残りを背中・胸で受け、頭はなるべくまっすぐに保つ
    const foot = ch.root.position; hp.sub(foot).applyQuaternion(rot(fwd * .55, side * .75)).add(foot); B.Hips.position.copy(B.Hips.parent.worldToLocal(hp)); this.turn(B.Hips, rot(fwd * .55, side * .75, lead * .10));
    this.turn(B.Spine, rot(fwd * .25 - e * M.bounce.spine * .5, side * .15, lead * M.lead.chest * .5)); this.turn(B.Chest, rot(fwd * .20 - e * M.bounce.spine * .5, side * .10, lead * M.lead.chest * .5));
    this.turn(B.Neck, rot(-fwd * .35 - e * M.bounce.head * .4, -side * .40)); this.turn(B.Head, rot(-fwd * .35 - e * M.bounce.head * .6, -side * .40)); this.head = lead * M.lead.head;
    for (const [s, k] of [['L', 1], ['R', -1]]) { const a = clamp(e * M.bounce.arm + Math.abs(fwd) * .25, -.05, .22); this.turn(B['UpperArm_' + s], rot(fwd * -.5, -k * a)); this.turn(B['LowerArm_' + s], rot(-Math.abs(e) * M.bounce.elbow - Math.abs(fwd) * .4, 0)); }
    return true;
  }
}

// 速さと向き。x: 左右 z: 前後 の入力を、体の向きに沿った動きへ変える
export class Drive {
  constructor() { this.reset(0); }
  reset(yaw) { this.yaw = yaw; this.spin = 0; this.sp = 0; this.ac = 0; this.err = 0; }
  // want: 進みたい向き（なければ null）, top: 出したい速さ, vel: 世界座標の速度（書き換える）
  update(dt, want, top, vel, air) {
    const M = MOVE, r = clamp(this.sp / 3.2, 0, 1); let err = want === null ? 0 : wrap(want - this.yaw);
    if (want !== null) {
      const y0 = this.yaw, w0 = this.spin, half = air ? M.turn.air : M.turn.walk + (M.turn.run - M.turn.walk) * r, w1 = critical(y0, w0, y0 + err, half, dt)[1];
      this.spin = clamp(clamp(w1, w0 - M.turn.acc * dt, w0 + M.turn.acc * dt), -M.turn.max, M.turn.max); this.yaw = y0 + (w0 + this.spin) / 2 * dt; err = wrap(want - this.yaw);
    } else { this.spin *= Math.pow(.5, dt / M.turn.stop); this.yaw += this.spin * dt; }
    this.yaw = wrap(this.yaw); this.err = err;
    if (air) { const f = Math.sin(this.yaw) * vel.x + Math.cos(this.yaw) * vel.z; vel.x += (Math.sin(this.yaw) * Math.max(f, top * .5) - vel.x) * (1 - Math.exp(-1.6 * dt)) * (want === null ? 0 : 1); vel.z += (Math.cos(this.yaw) * Math.max(f, top * .5) - vel.z) * (1 - Math.exp(-1.6 * dt)) * (want === null ? 0 : 1); this.sp = Math.max(0, f); this.ac = 0; return; }
    const goal = top * clamp((Math.cos(err) + .55) / 1.35, .10, 1), up = goal > this.sp, S = M.speed, half = up ? (top > 1.8 ? S.run : S.start) : S.stop + (S.brake - S.stop) * r;      // 向きが大きく違うときは、速さを落として回る
    [this.sp, this.ac] = critical(this.sp, this.ac, goal, half, dt); this.sp = Math.max(0, this.sp);
    const y = 2 * LN2 / S.stop; this.rest = Math.max(0, 2 * this.sp / y + this.ac / y / y + this.sp / 13);                       // 今止まり始めたら、あと何 m 進むか
    const k = 1 - Math.exp(-13 * dt); vel.x += (Math.sin(this.yaw) * this.sp - vel.x) * k; vel.z += (Math.cos(this.yaw) * this.sp - vel.z) * k; if (want === null && this.sp < .01) { vel.x *= .7; vel.z *= .7; }
  }
}

// やわらかい部分。骨の付け根から見た先端のずれを、力学のばねで動かす。幅を超えそうになるほど硬くなる（皮ふと下着が張るため）
export class Soft {
  constructor(ch, info) {
    this.ch = ch; this.list = info.bones.filter((b) => /^Bust/.test(b.n) && ch.bones[b.n]).map((b) => { const bone = ch.bones[b.n]; return { bone, len: Math.hypot(...b.t.map((v, i) => v - b.h[i])), rest: bone.quaternion.clone(), pos: bone.position.clone(), g: V(), g0: V(), v0: V(), x: V(), v: V() }; });
  }
  goal(s, out) { s.bone.quaternion.copy(s.rest); s.bone.position.copy(s.pos); s.bone.updateMatrixWorld(true); return s.bone.localToWorld(out.set(0, s.len, 0)); }
  reset() { for (const s of this.list) { this.goal(s, s.g); s.g0.copy(s.g); s.v0.set(0, 0, 0); s.x.set(0, 0, 0); s.v.set(0, 0, 0); } }
  update(dt) {
    if (dt <= 0) return; const hold = HOLD[this.ch.wear?.id] || 1, w = 2 * Math.PI * SOFT.freq * Math.sqrt(hold), c = 2 * SOFT.zeta * Math.sqrt(hold) * w, L = SOFT.limit / hold, n = Math.max(1, Math.ceil(dt / .004)), h = dt / n, up = V(), a = V(), b = V();
    const rq = this.ch.root.getWorldQuaternion(Q()), inv = rq.clone().invert();
    for (const s of this.list) {
      this.goal(s, s.g); if (s.g.distanceTo(s.g0) > .6) { s.g0.copy(s.g); s.v0.set(0, 0, 0); s.x.set(0, 0, 0); s.v.set(0, 0, 0); }
      const vg = a.copy(s.g).sub(s.g0).divideScalar(dt), dv = up.copy(vg).sub(s.v0).clampLength(0, 3.2).applyQuaternion(inv).multiplyScalar(SOFT.gain / hold / n); s.v0.copy(vg); s.g0.copy(s.g);
      dv.x *= .6; dv.z *= .45;                                                                 // 前後・左右は胸の壁に支えられて動きにくい
      for (let i = 0; i < n; i++) { const r2 = s.x.lengthSq() / (L * L), k = w * w * (1 + .6 * r2); s.v.sub(dv); b.set(s.x.x * SOFT.side, s.x.y, s.x.z * SOFT.side).multiplyScalar(-k).addScaledVector(s.v, -c * (1 + .4 * r2)); s.v.addScaledVector(b, h); s.x.addScaledVector(s.v, h); }
      const l = s.x.length(), m = l > 1e-7 ? 1.25 * L * Math.tanh(l / (1.25 * L)) / l : 1; b.copy(s.x).multiplyScalar(m).applyQuaternion(rq); s.out = l * m; if (l < 1e-6) continue;
      // ずれの一部は付け根ごとの移動、残りは向きの変化で表す
      const p = s.bone.getWorldPosition(V()), d0 = s.g.clone().sub(p).normalize(), d1 = s.g.clone().addScaledVector(b, SOFT.turn).sub(p).normalize(), wq = Q().setFromUnitVectors(d0, d1).multiply(s.bone.getWorldQuaternion(Q()));
      s.bone.quaternion.copy(s.bone.parent.getWorldQuaternion(Q()).invert().multiply(wq)); s.bone.position.copy(s.bone.parent.worldToLocal(p.addScaledVector(b, 1 - SOFT.turn))); s.bone.updateMatrixWorld(true);
    }
  }
}
