// 着ている服のいちばん外側の面を「高さと向き → 太さ」の表にして、腕・袖・指が胴の中へ入らないようにする
//
//   表     : 休み姿勢の服と肌の頂点から、腰・おなか・胸の 3 つの骨ごとに作る。服を着替えるたびに差し替わる
//   腕     : ひじの上、ひじ、前腕の点が表より内側にあれば、肩を回して外へ逃がす。厚い服ほど、腕は体から離れる
//   使い方 : trunk.at(点, 太さ, 出力) → めりこみの深さ（m）。出力には外向き（世界座標）が入る
import * as THREE from 'three';

export const TRUNK = {
  from: .86, to: 1.345, step: .015, turns: 72,      // 表の範囲（m）と細かさ
  parts: [['Hips', -9, 1.03], ['Spine', 1.03, 1.16], ['Chest', 1.16, 9]],          // どの高さを、どの骨に付けるか
  arm: [[0, .62], [0, .82], [1, .02], [1, .25], [1, .5], [1, .75], [2, .35], [2, 1]],          // 調べる点 [0 = 上腕 / 1 = 前腕 / 2 = 手のひら, 根もとからの割合]
  palm: .015,                                      // 手のひらの厚みの半分（m）
  slack: .004,                                     // ここまでの重なりは、布がつぶれた分として許す（m）
  bend: .05,                                       // ひじが、肩と手を結ぶ線からこれだけ（m）外れていれば、手を動かさずにひじだけ開く
  elbow: 12, most: 26,                             // 1 回にひじを開く角度と、全体で回す角度の上限（度）
  speed: [80, 12],                                 // 逃げる・戻るときの、ばねの速さ（1/秒）
};
// 頭の表。顔・頭皮の、頭の骨だけに付いた頂点から作る（髪は揺れるので入れない）
export const HEAD = { from: 1.405, to: 1.625, step: .012, turns: 60, wide: .12, parts: [['Head', -9, 9]] };
const DEG = Math.PI / 180, V = () => new THREE.Vector3(), PI2 = Math.PI * 2, clamp = THREE.MathUtils.clamp, unit = (a) => (a.normalized ? (a.array instanceof Uint8Array ? 1 / 255 : 1 / 65535) : 1);

export class Trunk {
  // list: [{ g: ジオメトリ, names: 骨の名前の列 }]、joint(名前): 休み姿勢での骨の位置
  constructor(list, joint, skin, o = TRUNK) {
    this.o = o; const H = this.H = Math.round((o.to - o.from) / o.step) + 1, T = o.turns; this.skin = skin; this.c = new Float32Array(H); const lo = new Float32Array(H).fill(9), hi = new Float32Array(H).fill(-9), all = [];
    const arm = { L: [], R: [] }, ends = Object.fromEntries(['L', 'R'].map((s) => [s, ['UpperArm_', 'LowerArm_', 'Hand_'].map((n) => joint(n + s))])); this.ends = ends;
    for (const { g, names } of list) {
      const P = g.attributes.position.array, J = g.attributes.skinIndex, W = g.attributes.skinWeight, u = unit(W), kind = names.map((n) => (/Arm|Hand|Thumb|Index|Middle|Ring|Little|Sleeve/.test(n || '') ? 1 : (o === TRUNK ? /Leg|Foot|Toe|Neck|Head/ : /Neck|Chest|Shoulder/).test(n || '') ? 2 : 0)), fore = names.map((n) => (/LowerArm_L/.test(n) ? 'L' : /LowerArm_R/.test(n) ? 'R' : 0));
      for (let i = 0; i < P.length / 3; i++) {
        const y = P[i * 3 + 1]; if (y < o.from - .02 || y > o.to + .02) continue; let a = 0, f = 0, side = 0; for (let k = 0; k < 4; k++) { const w = W.array[i * 4 + k] * u, j = J.array[i * 4 + k]; if (!w) continue; if (kind[j] === 1 || (kind[j] && o !== TRUNK)) a += w; if (fore[j]) { f += w; side = fore[j]; } }
        if (f > .8) { const [, A, B] = ends[side], d = [0, 1, 2].map((k) => B[k] - A[k]), l2 = d[0] ** 2 + d[1] ** 2 + d[2] ** 2, t = clamp(((P[i * 3] - A[0]) * d[0] + (y - A[1]) * d[1] + (P[i * 3 + 2] - A[2]) * d[2]) / l2, 0, 1); if (t > .1 && t < .8) arm[side].push(Math.hypot(P[i * 3] - A[0] - d[0] * t, y - A[1] - d[1] * t, P[i * 3 + 2] - A[2] - d[2] * t)); }
        if (a > .25 || Math.abs(P[i * 3]) > (o.wide || .19)) continue; const r = clamp(Math.round((y - o.from) / o.step), 0, H - 1); lo[r] = Math.min(lo[r], P[i * 3 + 2]); hi[r] = Math.max(hi[r], P[i * 3 + 2]); all.push([P[i * 3], y, P[i * 3 + 2]]);
      }
    }
    for (let r = 0; r < H; r++) this.c[r] = hi[r] > lo[r] ? (hi[r] + lo[r]) / 2 : 0; const c0 = this.c.slice(); for (let r = 0; r < H; r++) { let s = 0, n = 0; for (let k = -2; k <= 2; k++) if (r + k >= 0 && r + k < H) { s += c0[r + k]; n++; } this.c[r] = s / n; }
    const M = this.r = new Float32Array(H * T); for (const [x, y, z] of all) { const r = clamp(Math.round((y - o.from) / o.step), 0, H - 1), dz = z - this.c[r], t = Math.floor((Math.atan2(x, dz) / PI2 + 1) * T) % T, d = Math.hypot(x, dz); if (d > M[r * T + t]) M[r * T + t] = d; }
    for (let k = 0; k < 24; k++) { const q = M.slice(); let left = 0; for (let r = 0; r < H; r++) for (let t = 0; t < T; t++) { if (q[r * T + t]) continue; let s = 0, n = 0; for (const [a, b] of [[0, 1], [0, T - 1], [1, 0], [-1, 0]]) { const y = r + a; if (y < 0 || y >= H) continue; const v = q[y * T + (t + b) % T]; if (v) { s += v; n++; } } if (n) M[r * T + t] = s / n; else left++; } if (!left) break; }
    const q = M.slice(); for (let r = 0; r < H; r++) for (let t = 0; t < T; t++) M[r * T + t] = (q[r * T + t] * 2 + q[r * T + (t + 1) % T] + q[r * T + (t + T - 1) % T]) / 4;
    this.fat = Object.fromEntries(['L', 'R'].map((s) => { const L = arm[s].sort((a, b) => a - b); return [s, clamp(L[Math.floor(L.length * .8)] || .03, .026, .056)]; })); this.m = new Map(o.parts.map(([n]) => [n, [new THREE.Matrix4(), new THREE.Matrix4()]]));
  }
  frame() { for (const [n, [a, b]] of this.m) { a.copy(this.skin(n)); b.copy(a).invert(); } }                                    // 1 コマに 1 回
  at(p, fat, out) {
    const { H, r: M, o } = this, T = o.turns; let best = -9;
    for (const [n, lo, hi] of o.parts) {
      const [A, B] = this.m.get(n), q = _p.copy(p).applyMatrix4(B); if (q.y < Math.max(lo - .02, o.from) || q.y > Math.min(hi + .02, o.to)) continue;
      const f = clamp((q.y - o.from) / o.step, 0, H - 1.001), i = f | 0, u = f - i, c = this.c[i] + (this.c[i + 1] - this.c[i]) * u, dz = q.z - c, d = Math.hypot(q.x, dz), g = ((Math.atan2(q.x, dz) / PI2 + 1) * T + T - .5) % T, t = g | 0, w = g - t, t1 = (t + 1) % T, R = (M[i * T + t] * (1 - w) + M[i * T + t1] * w) * (1 - u) + (M[(i + 1) * T + t] * (1 - w) + M[(i + 1) * T + t1] * w) * u, k = R + fat - d;
      if (k > best) { best = k; if (out) { const s = 1 / (d || 1); out.set(q.x * s, 0, dz * s); if (d < .02) out.set(p.x > 0 ? 1 : -1, 0, 0); out.transformDirection(A); } }
    }
    return best;
  }
}

// 腕を外へ逃がす。肩の骨を回し、手の向きは保つ
export class Arms {
  constructor(ch) { this.ch = ch; this.last = { L: 0, R: 0 }; this.off = { L: new THREE.Quaternion(), R: new THREE.Quaternion() }; this.x = { L: V(), R: V() }; this.v = { L: V(), R: V() }; this.on = true; }
  point(s, k, u, out) { const b = this.ch.bones; b[['UpperArm_', 'LowerArm_', 'Hand_'][k] + s].getWorldPosition(out); return out.lerp(b[['LowerArm_', 'Hand_', 'Middle1_'][k] + s].getWorldPosition(_b), u); }
  // いちばん深い点を返す
  deep(T, s) { let m = -9, at = null; for (const [k, u] of TRUNK.arm) { const p = this.point(s, k, u, _c), d = T.at(p, k > 1 ? TRUNK.palm : T.fat[s] * (k && u > .6 ? .9 : 1), _n); if (d > m) { m = d; at = { p: p.clone(), n: _n.clone(), k, u }; } } return [m, at]; }
  reset() { for (const s of ['L', 'R']) { this.off[s].identity(); this.x[s].set(0, 0, 0); this.v[s].set(0, 0, 0); } }
  update(dt) {
    const T = this.ch.wear?.trunk; if (!T || !this.on) return this.reset(); T.frame();
    for (const s of ['L', 'R']) {
      let turned = 0; const B = this.ch.bones, bone = B['UpperArm_' + s], hand = B['Hand_' + s], keep = hand.getWorldQuaternion(_h), lim = TRUNK.most * DEG;
      const rest = _r3.copy(bone.quaternion);
      for (let k = 0; k < 6; k++) {
        const [d, x] = this.deep(T, s); if (d <= TRUNK.slack) break; const o = bone.getWorldPosition(_o), r = x.p.sub(o), to = hand.getWorldPosition(_b).sub(o).normalize(), sw = _a.crossVectors(to, r).dot(x.n);
        // ひじが曲がっていれば、肩と手を結ぶ軸で回す（手はその場に残る）。伸びていれば、腕ごと外へ開く
        let l = Math.abs(sw); const swivel = l > TRUNK.bend && k < 2; if (swivel) _a.copy(to).multiplyScalar(Math.sign(sw)); else { _a.crossVectors(r, x.n); l = _a.length(); if (l < .03) break; _a.multiplyScalar(1 / l); }
        const a = Math.min((d - TRUNK.slack) / l, swivel ? TRUNK.elbow * DEG : lim); if (a < 1e-4) break; turned += a; const w = _q.setFromAxisAngle(_a, a), P = bone.parent.getWorldQuaternion(_r); bone.quaternion.premultiply(P).premultiply(w).premultiply(_r2.copy(P).invert()); bone.updateMatrixWorld(true);
      }
      // 前のコマの逃げ角から、なめらかにつなぐ。逃げるときは速く、戻るときはゆっくり
      const to = _q.copy(rest).invert().multiply(bone.quaternion), was = this.off[s], ang = (q) => 2 * Math.acos(Math.min(1, Math.abs(q.w))); if (ang(to) > lim) to.slerp(_r2.identity(), 1 - lim / ang(to)); const x = this.x[s], v = this.v[s], g = _a.set(to.x, to.y, to.z).multiplyScalar(to.w < 0 ? -2 : 2), wn = TRUNK.speed[g.length() > x.length() ? 0 : 1], n = Math.max(1, Math.ceil(dt * 120)), h = dt / n;
      if (dt) for (let k = 0; k < n; k++) { v.addScaledVector(_b.copy(g).sub(x), wn * wn * h).multiplyScalar(1 / (1 + 2 * wn * h)); x.addScaledVector(v, h); } else { x.copy(g); v.set(0, 0, 0); }
      const sn = Math.min(1, x.length() / 2); was.set(x.x / 2, x.y / 2, x.z / 2, Math.sqrt(1 - sn * sn)); turned = ang(was);
      bone.quaternion.copy(rest).multiply(was); bone.updateMatrixWorld(true);
      if (turned > 1e-4) { hand.quaternion.copy(hand.parent.getWorldQuaternion(_r).invert().multiply(keep)); hand.updateMatrixWorld(true); }          // 手の向きは変えない
      this.last[s] = turned;
    }
  }
}
const _p = V(), _b = V(), _c = V(), _n = V(), _o = V(), _a = V(), _q = new THREE.Quaternion(), _r = new THREE.Quaternion(), _r2 = new THREE.Quaternion(), _h = new THREE.Quaternion(), _r3 = new THREE.Quaternion();
