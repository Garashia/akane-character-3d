// マップの物から、腰掛けられる平らな面を自動で見つける。物を置くだけで席になり、1 つずつ登録しなくてよい
//
//   1. 水平な三角形のうち、地面からの高さが腰掛けられる範囲のものを、細かい升目に集める
//   2. つながった升目を 1 つの面とみなし、その向きと大きさ（長方形）を求める
//   3. 4 つの辺それぞれについて、上に体の入る空きがあるか、前に足を置ける地面があるかを調べ、合えば席にする
import * as THREE from 'three';

export const PERCH = {
  high: [.30, .52],            // 座面の高さ（m）
  cell: .05,                   // 升目の大きさ（m）
  size: [.34, .24],            // 必要な幅と奥行き（m）
  lean: .52,                   // 奥行きがこれ以上あれば、後ろへ手をついてもたれられる（幅は .7m 以上）
  head: 1.0, clear: .10,       // 座面の上に要る空き、足を置く所で許す出っぱり（m）
  far: 34,                     // マップの中心からこの距離まで調べる（m）
};
const V = () => new THREE.Vector3();

export function perches(W, group) {
  const o = PERCH, S = o.cell, flat = new Map(), tall = new Map(), key = (i, j) => i * 100003 + j, a = V(), b = V(), c = V(), n = V(), u = V(), all = [];
  group.updateMatrixWorld(true);
  const each = (f) => group.traverse((m) => {                                       // 葉・草・気球などの動く物と、地面そのものは調べない
    if (!m.isMesh || m.isInstancedMesh || !m.castShadow || m.parent !== group) return; const P = m.geometry.attributes.position, I = m.geometry.index, N = I ? I.count : P.count;
    for (let k = 0; k < N; k += 3) { const [x, y, z] = I ? [I.getX(k), I.getX(k + 1), I.getX(k + 2)] : [k, k + 1, k + 2]; a.fromBufferAttribute(P, x).applyMatrix4(m.matrixWorld); if (Math.abs(a.x) > o.far || Math.abs(a.z) > o.far) continue; b.fromBufferAttribute(P, y).applyMatrix4(m.matrixWorld); c.fromBufferAttribute(P, z).applyMatrix4(m.matrixWorld); f(); }
  });
  const cells = (f) => {          // 三角形がおおう升目
    const x0 = Math.floor(Math.min(a.x, b.x, c.x) / S), x1 = Math.floor(Math.max(a.x, b.x, c.x) / S), z0 = Math.floor(Math.min(a.z, b.z, c.z) / S), z1 = Math.floor(Math.max(a.z, b.z, c.z) / S), d = (b.x - a.x) * (c.z - a.z) - (c.x - a.x) * (b.z - a.z);
    const lo = Math.min(a.y, b.y, c.y), hi = Math.max(a.y, b.y, c.y); if (Math.abs(d) < .25 * u.copy(b).sub(a).cross(n.copy(c).sub(a)).length()) { for (const [p, q] of [[a, b], [b, c], [c, a]]) { const m = Math.ceil(Math.hypot(q.x - p.x, q.z - p.z) / S * 2) + 1; for (let k = 0; k <= m; k++) f(Math.floor((p.x + (q.x - p.x) * k / m) / S), Math.floor((p.z + (q.z - p.z) * k / m) / S), lo, hi); } return; }          // 切り立った面は、上から見ると線。高さは下から上まで
    if ((x1 - x0) * (z1 - z0) > 40000) return; for (let i = x0; i <= x1; i++) for (let j = z0; j <= z1; j++) { const x = (i + .5) * S, z = (j + .5) * S; const s = ((x - a.x) * (c.z - a.z) - (c.x - a.x) * (z - a.z)) / d, t = ((b.x - a.x) * (z - a.z) - (x - a.x) * (b.z - a.z)) / d; if (s >= -.02 && t >= -.02 && s + t <= 1.02) { const y = a.y + (b.y - a.y) * s + (c.y - a.y) * t; f(i, j, y, y); } }
  };
  each(() => {
    n.crossVectors(b.clone().sub(a), u.copy(c).sub(a)).normalize(); if (n.y < .995) return; const y = (a.y + b.y + c.y) / 3, g = W.height((a.x + b.x + c.x) / 3, (a.z + b.z + c.z) / 3), h = y - g; if (h < o.high[0] - .1 || h > o.high[1] + .1) return;
    cells((i, j, y) => { const k = key(i, j), q = flat.get(k); if (!q || q.y < y) flat.set(k, { i, j, y }); });
  });
  if (!flat.size) return all;
  // 面のまわりだけ、いちばん高い物と、足もとの出っぱりを記録する
  const near = new Set(); for (const q of flat.values()) for (let x = -14; x <= 14; x += 2) for (let z = -14; z <= 14; z += 2) near.add(key(Math.floor((q.i + x) / 4), Math.floor((q.j + z) / 4)));
  each(() => cells((i, j, y0, y1) => { if (!near.has(key(Math.floor(i / 4), Math.floor(j / 4)))) return; const k = key(i, j); (tall.get(k) || tall.set(k, []).get(k)).push([y0, y1]); }));
  const block = (x, z, lo, hi) => { const L = tall.get(key(Math.floor(x / S), Math.floor(z / S))); return !!L && L.some(([a, b]) => b > lo && a < hi); };
  // つながった升目を 1 つの面にまとめる
  const seen = new Set(); for (const [k0, q0] of flat) {
    if (seen.has(k0)) continue; const L = [q0]; seen.add(k0); for (let h = 0; h < L.length; h++) for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = key(L[h].i + x, L[h].j + z), q = flat.get(k); if (q && !seen.has(k) && Math.abs(q.y - q0.y) < .012) { seen.add(k); L.push(q); } }
    const open = L.filter((q) => !block((q.i + .5) * S, (q.j + .5) * S, q0.y + .03, q0.y + o.head)); if (open.length * S * S < o.size[0] * o.size[1]) continue;
    // 長方形の向き: 広がりのいちばん小さい角度
    let best = null; for (let k = 0; k < 90; k += 2) { const t = k * Math.PI / 180, s = Math.sin(t), e = Math.cos(t); let x0 = 9e9, x1 = -9e9, z0 = 9e9, z1 = -9e9; for (const q of open) { const x = (q.i + .5) * S, z = (q.j + .5) * S, p = x * e - z * s, r = x * s + z * e; x0 = Math.min(x0, p); x1 = Math.max(x1, p); z0 = Math.min(z0, r); z1 = Math.max(z1, r); } const A = (x1 - x0 + S) * (z1 - z0 + S); if (!best || A < best.A - 1e-6) best = { A, t, w: x1 - x0 + S, d: z1 - z0 + S, x: (x0 + x1) / 2, z: (z0 + z1) / 2 }; }
    if (open.length * S * S < best.A * .68) continue; const e = Math.cos(best.t), s = Math.sin(best.t), cx = best.x * e + best.z * s, cz = -best.x * s + best.z * e;
    for (let k = 0; k < 4; k++) {          // 4 つの辺。yaw の向きへ足を出して座る
      const yaw = best.t + k * Math.PI / 2, w = k % 2 ? best.d : best.w, d = k % 2 ? best.w : best.d; if (w < o.size[0] || d < o.size[1]) continue; const sy = Math.sin(yaw), cy = Math.cos(yaw), hd = Math.min(d / 2, .21), x = cx + sy * (d / 2 - hd), z = cz + cy * (d / 2 - hd), h = q0.y - W.height(x, z); if (h < o.high[0] || h > o.high[1]) continue;
      const top = (p, r) => { const q = flat.get(key(Math.floor((x + cy * p + sy * r) / S), Math.floor((z - sy * p + cy * r) / S))); return q && Math.abs(q.y - q0.y) < .012 && !block(x + cy * p + sy * r, z - sy * p + cy * r, q0.y + .03, q0.y + o.head); }; let on = 0; for (const p of [-.14, -.07, 0, .07, .14]) for (const r of [-.10, 0, .08]) if (top(p, r * hd / .21)) on++; if (on < 14) continue;          // 座る所そのものに、柱などが立っていない
      let ok = 0, m = 0; for (let p = -.5; p <= .5; p += .25) for (const r of [.30, .42, .55]) { const X = x + cy * p * (w - .3) + sy * (hd + r - .1), Z = z - sy * p * (w - .3) + cy * (hd + r - .1), g = W.height(X, Z); m++; if (Math.abs(g - (q0.y - h)) < .12 && !block(X, Z, g + o.clear, g + 1.5)) ok++; }
      if (ok < m * .8) continue; all.push({ x, z, yaw, h, w, d: hd, y: q0.y, loops: d >= o.lean && w >= .7 ? ['Chair', 'ChairLean'] : ['Chair'], auto: true });
    }
  }
  return all;
}
// 登録した席と重ならないものだけを足す
export function perch(W) { const own = W.seats.slice(), L = perches(W, W.group).filter((s) => !own.some((q) => Math.hypot(q.x - s.x, q.z - s.z) < (q.w + s.w) / 2 + .1)); W.seats.push(...L); return L; }
