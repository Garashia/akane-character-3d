// 揺れる布。src/akane/cloth.py と同じ計算（位置ベース: 長さ・隣どうしの間隔・脚との当たりを順に満たす）
import * as THREE from 'three';
const CH = 12, SEG = 5, NP = SEG + 1;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), SIDE = [[1, 'L'], [-1, 'R']], T3 = [1 / 3, 2 / 3], MIDS = [T3, T3, T3, [.13, .42, .72], T3];          // MIDS: 節と節の間で当たりを見る所。4 番目はひざのすぐ上から始まる
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const DIR = Array.from({ length: CH }, (_, c) => [Math.sin(c * 2 * Math.PI / CH), -Math.cos(c * 2 * Math.PI / CH)]), MID = DIR.map((_, c) => { const a = (c + .5) * 2 * Math.PI / CH; return [Math.sin(a), -Math.cos(a)]; });          // 鎖ごとの外向き
const NEAR = DIR.map((d) => -d[1] > .05), FRONT = DIR.map((d) => smooth(-.5, .2, -d[1]));                                       // 前の鎖ほど 1
const at = (e, a, g) => g.set(e[0] * a.x + e[4] * a.y + e[8] * a.z + e[12], e[1] * a.x + e[5] * a.y + e[9] * a.z + e[13], e[2] * a.x + e[6] * a.y + e[10] * a.z + e[14]);

// スカート: 腰のまわりに 12 本の鎖を下ろし、1 本を 5 節に分ける
export class Skirt {
  constructor(nodes, legs, get) {
    this.rest = nodes.map((c) => c.map((p) => new THREE.Vector3(...p))); this.get = get; this.legs = legs;
    this.p = this.rest.map((c) => c.map((v) => v.clone())); this.q = this.rest.map((c) => c.map((v) => v.clone())); this.g = this.rest.map((c) => c.map((v) => v.clone()));
    this.len = this.rest.map((c) => c.slice(1).map((v, k) => v.distanceTo(c[k]))); this.side = this.rest.map((c, i) => c.map((v, k) => v.distanceTo(this.rest[(i + 1) % CH][k])));
    this.axis = this.rest.map((c) => c.slice(1).map((v, k) => v.clone().sub(c[k]).normalize())); this.bones = {};
    this.rest.forEach((c, i) => { for (let k = 0; k < SEG; k++) this.bones[`Skirt${String(i).padStart(2, '0')}_${k + 1}`] = { matrixWorld: new THREE.Matrix4(), head: c[k], rest: new THREE.Matrix4().makeTranslation(-c[k].x, -c[k].y, -c[k].z) }; });
    this.lap = this.rest.map(() => Array(SEG).fill(0)); this.fold = {}; this.floor = new THREE.Vector3(0, -9, 0); this.up = new THREE.Vector3(0, 1, 0); this.M = {}; this.wind = new THREE.Vector3(); this.ready = false; this.set({});
  }
  set(i) { this.stiff = i.stiff || [.6, .22, .10, .06, .05]; this.damp = i.damp ?? .10; this.grav = i.grav ?? 6; this.spread = i.spread || [.72, 1.22]; this.m = (i.margin || Array.from({ length: CH }, () => Array(SEG).fill(12))).map((r) => r.map((v) => v / 1000)); this.ready = false; }
  reset() { this.ready = false; }
  // 骨の行列を、回転 r (3x3) と位置 t にほどく。休み姿勢の座標 → 今の座標
  grab() {
    for (const n of ['Hips', 'UpperLeg_L', 'UpperLeg_R', 'LowerLeg_L', 'LowerLeg_R']) this.M[n] = this.get(n).elements;
  }
  // 布が戻ろうとする位置
  goal() {
    const e = this.M.Hips, G = this.g, U = this.up, F = this.floor, H = _h.fill(0); let any = false;
    for (let c = 0; c < CH; c++) for (let k = 0; k < NP; k++) at(e, this.rest[c][k], G[c][k]);
    // 脚を深く曲げると、前の鎖は太ももの上に乗る。ひざから先は、すねが前へ出ていればその上に、そうでなければ真下へ垂れる
    this.lap.forEach((r) => r.fill(0)); for (const r of _sum) for (const v of r) v.set(0, 0, 0);
    for (const [s, n] of SIDE) {
      const u = this.M['UpperLeg_' + n], l = this.M['LowerLeg_' + n], f = smooth(.72, .38, e[4] * u[4] + e[5] * u[5] + e[6] * u[6]); this.fold[n] = u[4] * l[4] + u[5] * l[5] + u[6] * l[6] < -.6; if (f < 1e-3) continue;
      const hang = 1 - smooth(.1, .5, l[8] * U.x + l[9] * U.y + l[10] * U.z); any = true;
      for (let c = 0; c < CH; c++) { const w = FRONT[c] * f * clamp(.5 + s * DIR[c][0] * 1.2, 0, 1); if (w < 1e-3) continue; H[c] += w * hang; for (let k = 1; k < NP; k++) { this.lap[c][k - 1] += w; _sum[c][k].addScaledVector(at(this.rest[c][k].y > .505 ? u : l, this.rest[c][k], _v), w); } }
    }
    if (any) for (let c = 0; c < CH; c++) for (let k = 1; k < NP; k++) G[c][k].multiplyScalar(1 - this.lap[c][k - 1]).add(_sum[c][k]);
    // 地面より下へ行く分は、外側へ広がって地面に置かれる
    for (let c = 0; c < CH; c++) {
      const [x, z] = DIR[c]; _d.set(e[0] * x - e[8] * z, e[1] * x - e[9] * z, e[2] * x - e[10] * z); _d.addScaledVector(U, -_d.dot(U)).normalize();
      for (let k = 1; k < NP; k++) {
        const a = G[c][k - 1], g = G[c][k], L = this.len[c][k - 1]; if (k >= 4 && H[c] > 0) g.lerp(_v.copy(a).addScaledVector(U, -L), H[c]);
        if (_v.copy(g).sub(F).dot(U) >= .014) continue; const dz = .014 - _v.copy(a).sub(F).dot(U); g.copy(a).addScaledVector(_d, Math.sqrt(Math.max(L * L - dz * dz, 0))).addScaledVector(U, dz);
      }
    }
    if (any) for (let c = 0; c < CH; c++) this.lay(c);
  }
  // 道のりに沿って、布の長さのとおりに節を置き直す。曲げたひざや腰で道のりが縮んだ分、すそが先へ進む（たるみを余らせない）
  lay(c) {
    const g = this.g[c], P = _path; let i = 0, a = 0, s = 0; for (let k = 0; k < NP; k++) P[k].copy(g[k]);
    for (let k = 0; k < SEG; k++) {
      s += this.len[c][k]; let L = P[i].distanceTo(P[i + 1]); while (i < SEG - 1 && a + L < s) { a += L; i++; L = P[i].distanceTo(P[i + 1]); }
      g[k + 1].copy(P[i]).addScaledVector(_v.copy(P[i + 1]).sub(P[i]), (s - a) / Math.max(L, 1e-9)); this.lift(g[k + 1]);
    }
  }
  lift(a) { const F = this.floor, U = this.up, d = (a.x - F.x) * U.x + (a.y - F.y) * U.y + (a.z - F.z) * U.z - .014; if (d < 0) a.addScaledVector(U, -d); }           // 地面
  update(dt) {
    this.grab(); this.goal(); const { p, q, g } = this;
    if (!this.ready || p[0][0].distanceTo(g[0][0]) > .6) { for (let c = 0; c < CH; c++) for (let k = 0; k < NP; k++) { p[c][k].copy(g[c][k]); q[c][k].copy(g[c][k]); } this.ready = true; for (let i = 0; i < 6; i++) this.solve(); for (let c = 0; c < CH; c++) for (let k = 0; k < NP; k++) q[c][k].copy(p[c][k]); }
    if (dt > 0) {
      const n = Math.max(1, Math.ceil(dt / .0125)), h = dt / n, dk = (1 - this.damp) ** (h * 60), kk = (c, i) => 1 - (1 - (this.stiff[i] + (Math.max(this.stiff[i], .5) - this.stiff[i]) * this.lap[c][i])) ** (h * 60), K = this.p.map((_, c) => this.stiff.map((_, i) => kk(c, i))), hh = h * h, w = this.wind;
      for (let s = 0; s < n; s++) {
        for (let c = 0; c < CH; c++) for (let i = 0; i < NP; i++) {
          const a = p[c][i], b = q[c][i]; const vx = (a.x - b.x) * dk, vy = (a.y - b.y) * dk, vz = (a.z - b.z) * dk; b.copy(a);
          if (!i) { a.copy(g[c][0]); continue; }
          a.x += vx + w.x * hh; a.y += vy + (w.y - this.grav * .25) * hh; a.z += vz + w.z * hh; a.lerp(g[c][i], K[c][i - 1]);
        }
        for (let i = 0; i < 3; i++) this.solve();
      }
    }
    this.write();
  }
  // 脚の断面の外へ押し出す。v は世界座標、D は布があるべき側（脚から見た向き [外, 後ろ]）。
  // 前の鎖は脚の前、後ろの鎖は脚の後ろにあるはずなので、反対側へ回りこんだ点は D の向きへ戻す。0: 当たりなし 1: 押した 2: 反対側から戻した
  // lv: 節の高さ。ももの高さの布はももだけ、すねの高さの布はすねだけを「反対側」の相手にする（座ると、すねが布の裏へ来るため）
  // 正座では、すねの前側が地面を向くので、前の布（front）は相手にしない
  push(v, m, D, lv, front) {
    let hit = 0;
    for (const b of ['UpperLeg', 'LowerLeg']) {
      const L = this.legs[b], z0 = L.z[0] / 1000, z1 = L.z[1] / 1000, T = L.t, n = T.length - 1;
      for (const s of [1, -1]) {
        const t_ = s > 0 ? 'L' : 'R', turn = b === 'UpperLeg' ? lv <= 3.2 : lv >= 2.8 && !(this.fold[t_] && front), e = this.M[b + '_' + t_], dx = v.x - e[12], dy = v.y - e[13], dz = v.z - e[14], y = dx * e[4] + dy * e[5] + dz * e[6];
        const t = clamp(y, z0, z1), o = Math.abs(y - t) / .06, k2 = 1 - o * o; if (k2 <= .01) continue;
        const x = (dx * e[0] + dy * e[1] + dz * e[2]) * s, z = -(dx * e[8] + dy * e[9] + dz * e[10]), kk = Math.sqrt(k2);                       // x: 外, y: 上, z: 後ろ
        const f = (t - z0) / (z1 - z0) * n, i = Math.min(n - 1, f | 0), u = f - i, A = T[i], B = T[i + 1], cx = (A[0] + (B[0] - A[0]) * u) / 1000, cy = (A[1] + (B[1] - A[1]) * u) / 1000, a = Math.max(((A[2] + (B[2] - A[2]) * u) / 1000 + m) * kk, 1e-6), d = Math.max(((A[3] + (B[3] - A[3]) * u) / 1000 + m) * kk, 1e-6);
        const U = (x - cx) / a, V = (z - cy) / d, p = D[0] * s / a, q = D[1] / d, bb = U * p + V * q, C = U * U + V * V - 1; if (C >= 0 && (bb >= 0 || !turn)) continue;
        const aa = p * p + q * q, disc = bb * bb - aa * C; if (disc <= 0) continue; let nx, nz;
        if (bb < 0 && turn) { const r = (Math.sqrt(disc) - bb) / aa; nx = x + D[0] * s * r; nz = z + D[1] * r; hit = 2; } else { const r = 1 / Math.sqrt(Math.max(C + 1, .015)); nx = cx + (x - cx) * r; nz = cy + (z - cy) * r; hit ||= 1; }
        nx *= s; nz = -nz; v.set(e[0] * nx + e[4] * y + e[8] * nz + e[12], e[1] * nx + e[5] * y + e[9] * nz + e[13], e[2] * nx + e[6] * y + e[10] * nz + e[14]);
      }
    }
    return hit;
  }
  solve() {
    const p = this.p, v = _v, o = _o, [lo, hi] = this.spread;
    for (let k = 1; k < NP; k++) {
      const mv = _mv;
      for (let c = 0; c < CH; c++) { const a = p[c][k], b = p[(c + 1) % CH][k], s = this.side[c][k], L = a.distanceTo(b), x = L < s * lo ? L - s * lo : L > s * hi ? L - s * hi : 0; mv[c].copy(b).sub(a).multiplyScalar(x / Math.max(L, 1e-9) * .4); }
      for (let c = 0; c < CH; c++) { p[c][k].add(mv[c]); p[(c + 1) % CH][k].sub(mv[c]); }
      for (let c = 0; c < CH; c++) { o.copy(p[c][k]); if (this.push(p[c][k], this.m[c][k - 1], DIR[c], k, NEAR[c]) === 2) this.q[c][k].add(p[c][k]).sub(o); }
      for (let c = 0; c < CH; c++) { const d = (c + 1) % CH; v.copy(p[c][k]).add(p[d][k]).multiplyScalar(.5); o.copy(v); if (this.push(v, (this.m[c][k - 1] + this.m[d][k - 1]) / 2, MID[c], k, NEAR[c])) { v.sub(o).multiplyScalar(.75); mv[c].copy(v); } else mv[c].set(0, 0, 0); }
      for (let c = 0; c < CH; c++) { p[c][k].add(mv[c]); p[(c + 1) % CH][k].add(mv[c]); }
    }
    for (let k = 0; k < SEG; k++) for (let c = 0; c < CH; c++) {               // 節と節の間。ひざの角が布を突き抜けないように
      const j = Math.max(k - 1, 0), m0 = this.m[c][j], m1 = this.m[c][k];
      for (const t of MIDS[k]) {
        v.lerpVectors(p[c][k], p[c][k + 1], t); o.copy(v); if (!this.push(v, m0 + (m1 - m0) * t, DIR[c], k + t, NEAR[c])) continue; v.sub(o).multiplyScalar(.9);
        if (k) { const w = (1 - t) ** 2 + t * t; p[c][k].addScaledVector(v, (1 - t) / w); p[c][k + 1].addScaledVector(v, t / w); } else p[c][k + 1].addScaledVector(v, 1 / t);
      }
    }
    for (let c = 0; c < CH; c++) for (let k = 0; k < SEG; k++) { v.copy(p[c][k + 1]).sub(p[c][k]); p[c][k + 1].copy(p[c][k]).addScaledVector(v, this.len[c][k] / Math.max(v.length(), 1e-9)); this.lift(p[c][k + 1]); }
  }
  write() {
    const R0 = _m.fromArray(this.M.Hips); _q0.setFromRotationMatrix(R0);
    for (let c = 0; c < CH; c++) { _q.copy(_q0); for (let k = 0; k < SEG; k++) { _v.copy(this.axis[c][k]).applyQuaternion(_q); _o.copy(this.p[c][k + 1]).sub(this.p[c][k]).normalize(); _q1.setFromUnitVectors(_v, _o); _q.premultiply(_q1); this.bones[`Skirt${String(c).padStart(2, '0')}_${k + 1}`].matrixWorld.compose(this.p[c][k], _q, _one); } }
  }
}
const _v = new THREE.Vector3(), _o = new THREE.Vector3(), _q = new THREE.Quaternion(), _q0 = new THREE.Quaternion(), _q1 = new THREE.Quaternion(), _m = new THREE.Matrix4(), _one = new THREE.Vector3(1, 1, 1), _mv = Array.from({ length: CH }, () => new THREE.Vector3()), _d = new THREE.Vector3(), _h = new Float64Array(CH), _path = Array.from({ length: NP }, () => new THREE.Vector3()), _sum = Array.from({ length: CH }, () => Array.from({ length: NP }, () => new THREE.Vector3()));

// 浴衣のたもと: 前腕からぶら下がる 1 本の振り子
const DOWN = new THREE.Vector3(0, -1, 0);
export class Sleeve {
  constructor(b, get) { this.h = new THREE.Vector3(...b.h); const t = new THREE.Vector3(...b.t); this.len = t.distanceTo(this.h); this.axis = t.sub(this.h).normalize(); this.parent = b.p; this.get = get; this.matrixWorld = new THREE.Matrix4(); this.rest = new THREE.Matrix4().makeTranslation(-this.h.x, -this.h.y, -this.h.z); this.tip = new THREE.Vector3(); this.vel = new THREE.Vector3(); this.ready = false; }
  reset() { this.ready = false; }
  update(dt, wind) {
    const M = this.get(this.parent), o = _o.copy(this.h).applyMatrix4(M); _q.setFromRotationMatrix(M); const d = _v.copy(this.axis).applyQuaternion(_q), g = _g.copy(d).multiplyScalar(.45).add(DOWN).normalize().multiplyScalar(this.len).add(o);
    if (!this.ready || this.tip.distanceTo(g) > 1) { this.tip.copy(g); this.vel.set(0, 0, 0); this.ready = true; }
    const n = Math.max(1, Math.ceil(dt / .0125)), h = dt / n;
    for (let i = 0; i < n; i++) { this.vel.addScaledVector(_a.copy(g).sub(this.tip).multiplyScalar(90).addScaledVector(this.vel, -9).addScaledVector(wind, .5), h); this.tip.addScaledVector(this.vel, h); }
    const t = _a.copy(this.tip).sub(o).normalize(); this.tip.copy(o).addScaledVector(t, this.len); this.matrixWorld.compose(o, _q1.setFromUnitVectors(d, t).multiply(_q), _one);
  }
}
const _g = new THREE.Vector3(), _a = new THREE.Vector3();
