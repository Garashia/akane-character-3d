// 帯の結び目、マフラーの端、パーカーのひもとフード、上着の襟の揺れ。小さな飾りなので、網目の布ではなく、数個の点をつないだ鎖で動かす
//
//   行き先 : 体に付いていったときの位置（元のウェイトで計算）。そこへ引く力の強さが「かたさ」
//   当たり : 行き先より体の側へは入れない（norm の向きが体の外）
import * as THREE from 'three';

// shape: かたさ 1/s²、damp: 動きの減り方 1/s、grav: 体が傾いたときに垂れる重さの割合、wind: 風を受ける割合、follow: 体の動きにそのまま付いていく割合（残りが遅れになる）、far: 先端がずれてよい長さ m、points: 点の数、fade: 頂点ごとの、揺れる度合い 0..1（つながったメッシュの一部だけを揺らすとき）
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const FLAPS = {
  hoodie: [
    ...[1, -1].map((s) => ({ of: 'Hoodie', pick: (b) => b.hi[1] < 1.40 && b.lo[1] > 1.2 && b.hi[0] - b.lo[0] < .02 && b.lo[0] * s > 0, axis: 1, from: 1.368, to: 1.226, points: 5, norm: [0, .5, .87], shape: 26, damp: 2.2, grav: .9, wind: .7, follow: .35, far: .075 })),          // 胸のひも、左右
    { of: 'Hoodie', pick: (b) => b.lo[1] > 1.31 && b.hi[1] < 1.42 && b.hi[0] > .08 && b.lo[0] < -.08, axis: 2, side: -1, from: .02, to: .140, points: 4, norm: [0, .35, -1], shape: 210, damp: 8, grav: .1, wind: .2, follow: .55, far: .018 },          // 背中に下ろしたフード
  ],
  office: [1, -1].map((s) => ({ of: 'Jacket', pick: (b) => b.lo[1] > 1.12 && b.hi[1] < 1.36 && b.hi[0] * b.lo[0] > 0 && b.lo[0] * s > 0 && b.hi[1] - b.lo[1] > .15, axis: 0, side: s, from: .035, to: .102, points: 3, norm: [0, 0, 1], shape: 420, damp: 13, grav: .05, wind: .5, follow: .7, far: .006 })),          // 下襟、左右
  coat: [...[1, -1].map((s) => ({ of: 'Coat', pick: (b) => b.lo[1] > 1.31 && b.hi[1] < 1.41 && b.hi[0] - b.lo[0] > .2, fade: (x, y, z) => smooth(.03, .07, x * s) * smooth(-.02, .04, z), axis: 1, from: 1.385, to: 1.322, points: 3, norm: [0, 0, 1], shape: 380, damp: 12, grav: .1, wind: .5, follow: .65, far: .007 })), { of: 'Scarf', pick: (b) => b.lo[1] < 1.07, axis: 1, from: 1.335, to: 1.028, points: 6, norm: [0, 0, 1], shape: 30, damp: 3.2, grav: .9, wind: 1.1, follow: .5, far: .16 }],          // 前に垂れた端
  yukata: [1, -1].map((s) => ({ of: 'Obi', pick: (b) => b.hi[2] < -.09 && b.hi[0] - b.lo[0] > .2, axis: 0, side: s, from: .030, to: .171, points: 4, norm: [0, 0, -1], shape: 240, damp: 9, grav: .25, wind: .9, follow: .6, far: .040 })),          // 文庫結びの羽、左右
};
const V = () => new THREE.Vector3(), _d = V(), _e = V(), _q = new THREE.Quaternion(), _one = V().set(1, 1, 1);

// つながっている面ごとの番号と、その範囲
export function islands(g) {
  const P = g.attributes.position.array, n = P.length / 3, X = g.index.array, up = Int32Array.from({ length: n }, (_, i) => i), f = (a) => { while (up[a] !== a) a = up[a] = up[up[a]]; return a; }, H = new Map(), B = new Map();
  for (let v = 0; v < n; v++) { const k = `${Math.round(P[v * 3] * 5e3)},${Math.round(P[v * 3 + 1] * 5e3)},${Math.round(P[v * 3 + 2] * 5e3)}`, o = H.get(k); if (o === undefined) H.set(k, v); else up[f(v)] = f(o); }
  for (let i = 0; i < X.length; i += 3) { up[f(X[i])] = f(X[i + 1]); up[f(X[i + 1])] = f(X[i + 2]); }
  for (let v = 0; v < n; v++) { const r = f(v), b = B.get(r) || { lo: [9, 9, 9], hi: [-9, -9, -9] }; for (let c = 0; c < 3; c++) { b.lo[c] = Math.min(b.lo[c], P[v * 3 + c]); b.hi[c] = Math.max(b.hi[c], P[v * 3 + c]); } B.set(r, b); } return { of: (v) => B.get(f(v)) };
}

export class Flap {
  // g: メッシュ、joints: 骨の名前、at: 骨の列でこの鎖が始まる番号、skin(骨の名前): 休み姿勢 → 今の世界座標
  constructor(g, joints, o, at, skin, isle = islands(g)) {
    Object.assign(this, { o, skin }); const P = g.attributes.position.array, n = P.length / 3, N = o.points, s = o.side || 1, len = o.to - o.from, u = new Float32Array(n).fill(-1);
    for (let v = 0; v < n; v++) if (o.pick(isle.of(v))) { const f = o.fade ? o.fade(P[v * 3], P[v * 3 + 1], P[v * 3 + 2]) : 1; if (f < .02) continue; const a = P[v * 3 + o.axis] * (o.side ? s : 1); u[v] = f * THREE.MathUtils.clamp((a - o.from) / len, -1, 1) * (N - 1); }
    // 鎖の点は、近くの頂点の平均。体に付いていくときのウェイトも平均で持つ
    const J = g.attributes.skinIndex, W = g.attributes.skinWeight, unit = W.normalized ? (W.array instanceof Uint8Array ? 1 / 255 : 1 / 65535) : 1; this.rest = []; this.w = [];
    for (let i = 0; i < N; i++) { const p = V(), w = {}; let m = 0; for (let v = 0; v < n; v++) { const k = Math.max(0, 1 - Math.abs(u[v] - i) / .6); if (u[v] < -.5 || !k) continue; m += k; p.x += P[v * 3] * k; p.y += P[v * 3 + 1] * k; p.z += P[v * 3 + 2] * k; for (let c = 0; c < 4; c++) { const q = W.array[v * 4 + c] * unit * k; if (q) w[joints[J.array[v * 4 + c]]] = (w[joints[J.array[v * 4 + c]]] || 0) + q; } } this.rest.push(p.divideScalar(m)); const L = Object.entries(w).sort((a, b) => b[1] - a[1]).slice(0, 4), t = L.reduce((a, b) => a + b[1], 0); this.w.push(L.map(([b, q]) => [b, q / t])); }
    this.main = this.w[0][0][0]; const ji = new Uint16Array(n * 4), jw = new Float32Array(n * 4); for (let k = 0; k < n * 4; k++) { ji[k] = J.array[k]; jw[k] = W.array[k] * unit; }
    for (let v = 0; v < n; v++) if (u[v] > 0) { const i = Math.min(Math.floor(u[v]), N - 2), f = u[v] - i; ji.set([at + i, at + i + 1, 0, 0], v * 4); jw.set([1 - f, f, 0, 0], v * 4); }
    g.setAttribute('skinIndex', new THREE.BufferAttribute(ji, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(jw, 4));
    this.bones = this.rest.map(() => ({ matrixWorld: new THREE.Matrix4() })); this.inverse = this.rest.map((p) => new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z));
    this.p = this.rest.map(V); this.q = this.rest.map(V); this.g = this.rest.map(V); this.g0 = this.rest.map(V); this.a = this.rest.map(V); this.v = this.rest.map(V); this.dv = this.rest.map(V); this.len = this.rest.map((r, i) => (i ? r.distanceTo(this.rest[i - 1]) : 0)); this.ready = false; this.t = 0;
  }
  reset() { this.ready = false; }
  goals() { this.rest.forEach((r, i) => { const g = this.g[i].set(0, 0, 0); for (const [b, w] of this.w[i]) g.addScaledVector(_d.copy(r).applyMatrix4(this.skin(b)), w); }); }
  update(dt, wind) {
    const { o, p, q, g, g0, rest } = this, N = p.length; this.goals(); if (!this.ready || g[0].distanceTo(g0[0]) > .6) { for (let i = 0; i < N; i++) { p[i].copy(g[i]); g0[i].copy(g[i]); q[i].set(0, 0, 0); this.v[i].set(0, 0, 0); } this.ready = true; }
    const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n, R = _q.setFromRotationMatrix(this.skin(this.main)), out = _e.fromArray(o.norm).applyQuaternion(R); this.t += dt;
    // 重さは、まっすぐ立ったときの形とつり合っている。体が傾いた分だけ、下へ垂れようとする
    const fall = _f.copy(DOWN).applyQuaternion(R).negate().add(DOWN).multiplyScalar(9.8 * o.grav);
    const ease = 1 - Math.exp(-20 * dt); if (dt > 0) for (let i = 1; i < N; i++) { const d = this.dv[i].subVectors(g[i], g0[i]).divideScalar(dt).sub(this.v[i]).multiplyScalar(ease); this.v[i].add(d); }          // 体の速さの変わり方。1 コマで飛ばないよう、少しならして受ける
    if (dt > 0) for (let s = 1; s <= n; s++) {
      p[0].lerpVectors(g0[0], g[0], s / n);
      for (let i = 1; i < N; i++) {                                    // q は速さ
        const f = i / (N - 1), gx = _g.lerpVectors(g0[i], g[i], s / n), gv = _h.subVectors(g[i], g0[i]).divideScalar(dt); this.a[i].copy(p[i].addScaledVector(gv, h * o.follow)); q[i].multiplyScalar(Math.exp(-o.damp * h));
        q[i].addScaledVector(_d.subVectors(gx, p[i]), o.shape * h).addScaledVector(fall, h * f).addScaledVector(this.dv[i], -(1 - o.follow) / n).addScaledVector(wind, o.wind * f * h * (1 + .6 * Math.sin(this.t * 7 + i))); p[i].addScaledVector(q[i], h);
      }
      for (let k = 0; k < 3; k++) for (let i = 1; i < N; i++) {
        const f = i / (N - 1), gx = _g.lerpVectors(g0[i], g[i], s / n), L = this.len[i]; p[i].sub(p[i - 1]).setLength(L).add(p[i - 1]);             // 長さは変えない
        const e = _h.subVectors(p[i], gx), b = e.dot(out); if (b < 0) { p[i].addScaledVector(out, -b); e.subVectors(p[i], gx); } const l = e.length(), m = o.far * f; if (l > m * .6) p[i].copy(gx).addScaledVector(e, m * (.6 + .4 * Math.tanh((l / m - .6) / .4)) / l);
      }
      for (let i = 1; i < N; i++) q[i].subVectors(p[i], this.a[i]).divideScalar(h);
    }
    for (let i = 0; i < N; i++) { g0[i].copy(g[i]); const a = Math.max(i - 1, 0), b = Math.min(i + 1, N - 1), t = _g.subVectors(g[b], g[a]).normalize(), c = _h.subVectors(p[b], p[a]).normalize(); this.bones[i].matrixWorld.compose(p[i], _r.setFromUnitVectors(t, c).multiply(R), _one); }
  }
}
const _g = V(), _h = V(), _f = V(), _r = new THREE.Quaternion(), DOWN = new THREE.Vector3(0, -1, 0);
