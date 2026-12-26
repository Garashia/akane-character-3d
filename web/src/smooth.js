// 曲がりの強い所だけ網目を細かくして、輪郭の角を丸める（読み込んだあとに行うので、ファイルは大きくならない）
//   両端の法線の開きが angle 度より大きく、長さが min m より長い辺を 2 つに割り、中点を丸みに沿って持ち上げる。
//   割るかどうかは辺だけで決まるので、隣の三角形や縫い目との間にすき間はできない
import * as THREE from 'three';

export function refine(g, { angle = 6, min = .0065, pass = 2 } = {}) { const base = g.attributes.position.count, from = []; for (let i = 0; i < pass; i++) if (!once(g, Math.cos(angle * Math.PI / 180), min * min, from)) break; g.userData.base = base; g.userData.from = from; return g; }

function once(g, cos, min, from) {
  const P = g.attributes.position.array, N = g.attributes.normal.array, ix = g.index.array, n = g.attributes.position.count, mid = new Map(), A = [], B = [], out = [];
  const cut = (a, b) => {
    const dx = P[a * 3] - P[b * 3], dy = P[a * 3 + 1] - P[b * 3 + 1], dz = P[a * 3 + 2] - P[b * 3 + 2]; if (dx * dx + dy * dy + dz * dz < min || N[a * 3] * N[b * 3] + N[a * 3 + 1] * N[b * 3 + 1] + N[a * 3 + 2] * N[b * 3 + 2] > cos) return -1;
    const k = a < b ? a * 1e6 + b : b * 1e6 + a; let m = mid.get(k); if (m === undefined) { m = n + A.length; mid.set(k, m); A.push(a); B.push(b); } return m;
  };
  for (let i = 0; i < ix.length; i += 3) {
    const v = [ix[i], ix[i + 1], ix[i + 2]], m = [cut(v[0], v[1]), cut(v[1], v[2]), cut(v[2], v[0])], c = m.filter((x) => x >= 0).length;
    if (!c) out.push(...v);
    else if (c === 3) out.push(v[0], m[0], m[2], m[0], v[1], m[1], m[2], m[1], v[2], m[0], m[1], m[2]);
    else if (c === 1) { const k = m.findIndex((x) => x >= 0), a = v[k], b = v[(k + 1) % 3], d = v[(k + 2) % 3]; out.push(a, m[k], d, m[k], b, d); }
    else { const k = m.findIndex((x) => x < 0), a = v[k], b = v[(k + 1) % 3], d = v[(k + 2) % 3], p = m[(k + 1) % 3], q = m[(k + 2) % 3]; out.push(p, d, q, a, b, p, a, p, q); }   // a-b は割らない辺
  }
  const e = A.length; if (!e) return false;
  for (const [name, a] of Object.entries(g.attributes)) {
    const s = a.itemSize, T = new a.array.constructor((n + e) * s); T.set(a.array);
    if (name !== 'skinIndex' && name !== 'skinWeight') for (let i = 0; i < e; i++) for (let k = 0; k < s; k++) T[(n + i) * s + k] = (a.array[A[i] * s + k] + a.array[B[i] * s + k]) / 2;
    if (name === 'normal') for (let i = n; i < n + e; i++) { const l = 1 / (Math.hypot(T[i * 3], T[i * 3 + 1], T[i * 3 + 2]) || 1); for (let k = 0; k < 3; k++) T[i * 3 + k] *= l; }
    if (name === 'position') for (let i = 0; i < e; i++) {                                 // 両端の接平面へ下ろした点との中間。円なら、ちょうど円周の上に乗る
      const o = (n + i) * 3, m = [T[o], T[o + 1], T[o + 2]]; for (const v of [A[i] * 3, B[i] * 3]) { const d = (m[0] - P[v]) * N[v] + (m[1] - P[v + 1]) * N[v + 1] + (m[2] - P[v + 2]) * N[v + 2]; for (let k = 0; k < 3; k++) T[o + k] -= d * N[v + k] * .25; }
    }
    g.setAttribute(name, new THREE.BufferAttribute(T, s, a.normalized));
  }
  // 骨の受け持ちは両端を合わせ、大きい順に 4 本を残す
  const J = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array, full = g.attributes.skinWeight.normalized ? 255 : 1;
  for (let i = 0; i < e; i++) {
    const w = new Map(); for (const v of [A[i], B[i]]) for (let k = 0; k < 4; k++) if (W[v * 4 + k] > 0) w.set(J[v * 4 + k], (w.get(J[v * 4 + k]) || 0) + W[v * 4 + k]);
    const L = [...w].sort((a, b) => b[1] - a[1]).slice(0, 4), t = L.reduce((s, x) => s + x[1], 0) || 1; let left = full; for (let k = L.length - 1; k >= 0; k--) { const x = k ? (full === 255 ? Math.round(L[k][1] / t * 255) : L[k][1] / t) : left; J[(n + i) * 4 + k] = L[k][0]; W[(n + i) * 4 + k] = x; left -= x; }
  }
  g.setIndex(new THREE.BufferAttribute(n + e < 65536 ? new Uint16Array(out) : new Uint32Array(out), 1)); for (let i = 0; i < e; i++) from.push([A[i], B[i]]); return true;
}
