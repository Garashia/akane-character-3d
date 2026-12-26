// 目の動き。首が向ききれない残りの角度を、黒目がカメラへ向けて埋める。
// 虹彩・瞳・縁・光は別々の部品のまま、それぞれ少しずつ違う量で動かす（Live2D の目と同じ考え方）
import * as THREE from 'three';

// 調整用の数値。長さは m、角度はラジアン
export const EYE = {
  radius: 0.0185,                     // 見かけの眼球の半径。大きいほど、同じ角度で黒目が大きく動く
  max: [0.0085, 0.0032, 0.0050],      // 黒目が動ける量: 左右、上、下
  rest: 0,                            // 正面を見ているときの上下
  spread: 0,                          // 黒目を外へ開く量。マイナスで寄り目
  near: 0,                            // 近づいたときに寄り目になる割合。1 で本物の目と同じ、0 で寄らない
  side: [0.95, 1.35], tall: [0.70, 1.10],                           // この角度をこえたら追うのをやめて正面へ戻す: 左右、上下
  speed: 24, bounce: 0.86,            // 追う速さと、止まるときの跳ね返り（1 で跳ね返りなし）
  pupil: 0.07,                        // 瞳を虹彩より多く動かす割合。奥行きに見える
  light: -0.20,                       // 光は映りこみなので、黒目より遅れた位置に残る
  sway: 0.0010, swaySpeed: 15, swayBounce: 0.26,                     // 光の揺れ: 最大の量、速さ、跳ね返り
  tiny: [0.010, 0.006],               // 見つめている間の、ごく小さな視線の動き
  lid: 0.62,                          // 黒目の上下に、上まぶたがついていく割合
};
// 表情ごとの大きさ: 虹彩、瞳、光、光のうるみ
const FEEL = { Wide: [0.90, 0.84, 0.92, 0], EyeSad: [1.03, 1.08, 1.20, 1], Smile: [1.0, 1.05, 1.08, 0.15], EyeAngry: [0.97, 0.90, 0.86, 0], HalfLid: [1.0, 1.04, 0.95, 0] };
const OFF = new Set(['Bow', 'Stretch']);                              // 顔を伏せる・そらす動きでは追わない
const clamp = THREE.MathUtils.clamp, V = () => new THREE.Vector3(), ss = THREE.MathUtils.smoothstep;
const soft = (x, m) => x / Math.pow(1 + Math.pow(Math.abs(x) / m, 4), 0.25);          // 端へ近づくほどゆっくり止まる
class Spring {                                                      // ばね。コマの長さが変わっても同じ動きになるように刻む
  constructor(x = 0) { this.x = x; this.v = 0; }
  to(g, w, z, dt) { for (let n = Math.max(1, Math.ceil(dt * 240)), h = dt / n; n--;) { this.v += (w * w * (g - this.x) - 2 * z * w * this.v) * h; this.x += this.v * h; } return this.x; }
  set(x) { this.x = x; this.v = 0; }
}

export class Gaze {
  // 眼球の中心からカメラへ向けた線が、目の面に当たる所を求める。面は斜めに傾いているので、角度だけで決めると片目がずれる
  hit(E, yaw, pitch) {
    const [u, v, d, t] = this.ball, [a, b, r] = this.ball2, z0 = E.c.z - EYE.radius, dx = Math.tan(yaw) * E.s, dy = Math.tan(pitch) / Math.cos(yaw), cx = E.c.x * E.s; let x = 0, y = 0;
    for (let i = 0; i < 6; i++) { const p = cx + x - u, q = E.c.y + y - v, z = d - t * p - r * (1 - Math.sqrt(clamp(1 - (p / a) ** 2 - (q / b) ** 2, 0.06, 1))), n = clamp(z - z0, 0.006, 0.030); x = 0.5 * x + 0.5 * clamp(dx * n, -0.014, 0.014); y = 0.5 * y + 0.5 * clamp(dy * n, -0.012, 0.012); }
    return [x * E.s, y];
  }
  constructor(ch, info) {
    this.ch = ch; this.on = true; this.target = null; this.dark = 0; this.snap = true; this.t = 0; this.next = 1; this.off = [0, 0]; this.lid = 0; this.wide = 0; this.weight = 0; this.fear = [1, 1, 1, 0];
    const e = info.eye; this.ball = e.ball; this.ball2 = e.ball2; this.eyes = [1, -1].map((s) => ({ s, c: V().set(e.c[0] * s, e.c[1], e.front), x: new Spring(), y: new Spring(EYE.rest), lx: new Spring(), ly: new Spring(), out: { x: 0, y: 0 }, parts: {} }));
    ch.model.traverse((o) => { const m = /Akane_Eye_([LR])_(Iris|Pupil|Ring|Light)/.exec(o.name); if (m && o.material.uniforms?.uEyeM) this.eyes[m[1] === 'L' ? 0 : 1].parts[m[2]] = o.material.uniforms; });
    for (const E of this.eyes) for (const u of Object.values(E.parts)) { u.uEyeC.value.set(e.c[0], e.c[1], E.s); u.uBall.value.fromArray(e.ball); u.uBall2.value.fromArray(e.ball2); u.uEyeLo.value = e.lo; }
    const sk = ch.skins[0].skeleton; this.bone = sk.bones.findIndex((b) => b.name === 'Head'); this.sk = sk; this.M = new THREE.Matrix4(); this.I = new THREE.Matrix4(); this.hq = null; this.hy = null; this.p = V(); this.w = V();
  }
  update(dt) {
    const { ch, M, I } = this; M.multiplyMatrices(this.sk.bones[this.bone].matrixWorld, this.sk.boneInverses[this.bone]); I.copy(M).invert(); this.t += dt;
    // 見る向き。頭の実際の向きを基準にするので、首がどう動いても目が合う
    let k = this.on && this.target && !OFF.has(ch.cur) ? 1 : 0; const g = [[0, 0], [0, 0]];
    if (this.target) {
      const cam = this.p.copy(this.target).applyMatrix4(I), mid = Math.atan2(cam.x, cam.z - this.eyes[0].c.z), up = Math.atan2(cam.y - this.eyes[0].c.y, Math.hypot(cam.x, cam.z - this.eyes[0].c.z));
      k *= (1 - ss(Math.abs(mid), ...EYE.side)) * (1 - ss(Math.abs(up), ...EYE.tall));
      this.eyes.forEach((E, i) => { const dx = cam.x - E.c.x, dy = cam.y - E.c.y, dz = cam.z - E.c.z; g[i] = [THREE.MathUtils.lerp(mid, Math.atan2(dx, dz), EYE.near), Math.atan2(dy, Math.hypot(dx, dz))]; });
    }
    this.weight = this.snap ? k : THREE.MathUtils.damp(this.weight, k, 9, dt);
    // 大きく目を動かすときは、まばたきをはさむ
    this.slow = this.snap ? g[0][0] * k : THREE.MathUtils.damp(this.slow, g[0][0] * k, 2.5, dt);
    if (Math.abs(g[0][0] * k - this.slow) > 0.30 && this.t - (this.shut || -9) > 1.6) { this.shut = this.t; if (ch.canBlink && ch.blinkP < 0 && Math.random() < 0.6) ch.blinkT = 0; }
    // 見つめている間の小さな動き
    if ((this.next -= dt) < 0) { this.next = 0.5 + Math.random() * 1.9; this.off = [(Math.random() * 2 - 1) * EYE.tiny[0], (Math.random() * 2 - 1) * EYE.tiny[1]]; }
    // 頭の動きから、光を揺らす力をつくる
    const q = new THREE.Quaternion().setFromRotationMatrix(M), y = this.w.setFromMatrixPosition(M).y; let wx = 0, wy = 0;
    if (this.hq && dt > 0 && !this.snap) { const d = this.hq.clone().invert().multiply(q), sg = d.w < 0 ? -2 : 2; wx = clamp(-d.y * sg / dt * 0.00035, -1, 1) * 1; wy = clamp(d.x * sg / dt * 0.00035 - (y - this.hy) / dt * 0.0016, -1, 1); }
    this.hq = q; this.hy = y;
    // 表情ごとの大きさ
    const f = [1, 1, 1, 0]; for (const n in FEEL) { const a = clamp(ch.face[n] || 0, 0, 1); for (let i = 0; i < 4; i++) f[i] += (FEEL[n][i] - (i < 3 ? 1 : 0)) * a; }
    if (this.target) f[1] *= 1 + 0.07 * (1 - ss(this.p.distanceTo(this.eyes[0].c), 0.45, 1.3)); f[1] *= 1 + 0.08 * this.dark;                    // 近づくと、暗いと、瞳が開く
    const blink = clamp(ch.lidNow || 0, 0, 1), wide = clamp(ch.face.Wide || 0, 0, 1), low = 0.0030 * clamp(ch.face.HalfLid || 0, 0, 1) + 0.0026 * clamp(ch.face.EyeAngry || 0, 0, 1) + 0.0040 * this.lid;   // まぶたが下りると、光も隠れない所まで下げる
    for (const [i, E] of this.eyes.entries()) {
      const a = this.weight, [qx, s] = this.hit(E, clamp(g[i][0] * a, -0.9, 0.9) + this.off[0], clamp(g[i][1] * a, -0.8, 0.8) + this.off[1]), hx = soft(qx, EYE.max[0]) + EYE.spread * E.s;
      const gy = soft(s, s > 0 ? EYE.max[1] : EYE.max[2]) + EYE.rest - 0.0010 * wide;
      if (this.snap) { E.x.set(hx); E.y.set(gy); }
      const x = E.x.to(hx, EYE.speed, EYE.bounce, dt), yy = E.y.to(gy, EYE.speed, EYE.bounce, dt); E.out.x = x; E.out.y = yy;
      const lim = (v) => EYE.sway * Math.tanh(v / EYE.sway), lx = lim(E.lx.to(clamp(wx - E.x.v * 0.020, -0.004, 0.004), EYE.swaySpeed, EYE.swayBounce, dt)), ly = lim(E.ly.to(clamp(wy - E.y.v * 0.020, -0.004, 0.004), EYE.swaySpeed, EYE.swayBounce, dt));
      const wet = f[3], T = this.t, tx = wet * 0.00022 * Math.sin(T * 5.3 + i), ty = wet * 0.00018 * Math.sin(T * 7.1 + i * 2), sx = 1 - 0.07 * (x / EYE.max[0]) ** 2, sy = 1 - 0.07 * blink, drop = -0.0007 * blink;     // 横を見ると細く、まばたきで少しつぶれて沈む
      const put = (n, px, py, z, zy = z) => { const u = E.parts[n]; if (u) u.uEyeM.value.set(px, py, z * sx, zy * sy); };
      put('Iris', x, yy + drop, f[0]); put('Ring', x, yy + drop, f[0]);
      put('Pupil', x * (1 + EYE.pupil) - lx * 0.18, (yy - EYE.rest) * (1 + EYE.pupil) + EYE.rest + drop - ly * 0.18, f[0] * f[1]);
      put('Light', x * (1 + EYE.light) + lx + tx, (yy - EYE.rest) * (1 + EYE.light) + EYE.rest + drop - low + ly + ty, f[0] * f[2] * (1 + 0.05 * wet * Math.sin(T * 6.1)));
    }
    // まぶたは黒目の上下についていく。次のコマの表情づくりで使う
    const v = (this.eyes[0].out.y + this.eyes[1].out.y) / 2 - EYE.rest + 0.0010 * wide;
    this.lid = clamp(-v * EYE.lid / 0.0148, 0, 0.30); this.wide = clamp(v * EYE.lid / 0.0045, 0, 0.45); this.snap = false;
  }
}
