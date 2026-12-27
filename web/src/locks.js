// 髪の毛束を 1 本ずつ揺らす。
// 8 方向 × 2 段の骨（character.js の Springs）が髪全体の流れを作り、その上に、毛束ごとの遅れと揺れ返しを足す。
//   ・揺れる速さは毛束の長さで決まる（棒の振り子 √(3g / 2L)）。短い前髪は細かく、長い横髪はゆっくり
//   ・となりの毛束とは、こすれて動きがそろい、近づきすぎたら離れる
//   ・手が触れると、触れた毛束だけが押される
// 計算するのは毛束ごとに 1 点（先端のずれ）だけ。根元から先端へのずれの配分は、頂点シェーダーが受け持つ（toon.js の lockOff）。
import * as THREE from 'three';
import { head } from './toon.js';

export const LOCK = {
  grip: .22,             // 根元からこの割合までは動かない
  stiff: 1.35,           // 振り子より硬い分（髪の曲げのかたさ）
  zeta: [.20, .34],      // 揺れの収まりやすさ。毛束ごとに、この間でばらける
  drag: .76,             // 全体の流れに引きずられる割合。1 で遅れなし
  max: .11,              // 先端がずれてよい量（毛束の長さに対する割合）
  stick: 2.2,            // となりとこすれて、動きがそろう強さ 1/s
  near: .014, apart: .6, // となりとみなす先端の距離 m、これより（もとの距離の割合）近づいたら離す
  wind: .55,             // 風の受けやすさ
  hand: { palm: .040, tip: .011, reach: .30 },     // 手のひらと指先の半径 m、頭からこの距離に入ったときだけ調べる
};
const V = () => new THREE.Vector3(), _a = V(), _b = V(), _m = new THREE.Matrix4(), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), hash = (i) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const share = (t) => { const w = clamp((t - LOCK.grip) / (1 - LOCK.grip), 0, 1); return w * w; };

export class Locks {
  constructor(ch) {
    this.ch = ch; const L = this.list = [], seen = new Map();
    for (const m of ch.skins) {                                          // 毛束 = つながった面のかたまり
      if (!/Akane_Hair(Fly)?$/.test(m.name) || seen.has(m.geometry)) continue; const g = m.geometry, P = g.attributes.position, U = g.attributes.uv1, I = g.index.array, n = P.count, at = new Map(), w = new Uint32Array(n), par = []; seen.set(g, 1);
      for (let i = 0; i < n; i++) { const k = `${Math.round(P.getX(i) * 1e5)},${Math.round(P.getY(i) * 1e5)},${Math.round(P.getZ(i) * 1e5)}`; let j = at.get(k); if (j === undefined) { j = par.length; par.push(j); at.set(k, j); } w[i] = j; }
      const find = (x) => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; }; for (let i = 0; i < I.length; i += 3) { const a = find(w[I[i]]); par[find(w[I[i + 1]])] = a; par[find(w[I[i + 2]])] = a; }
      const id = new Map(), A = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const r = find(w[i]); if (!id.has(r)) { id.set(r, L.length); L.push({ m, v: [] }); } const k = id.get(r); L[k].v.push(i); A[i * 2] = k + 1; A[i * 2 + 1] = share(U.getY(i)); }
      g.setAttribute('aLock', new THREE.BufferAttribute(A, 2));
    }
    const N = this.N = L.length; this.x = new Float32Array(N * 3); this.v = new Float32Array(N * 3); this.g = new Float32Array(N * 3); this.vg = new Float32Array(N * 3); this.data = new Float32Array((N + 1) * 4); this.tex = new THREE.DataTexture(this.data, N + 1, 1, THREE.RGBAFormat, THREE.FloatType); this.tex.needsUpdate = true; head.uLock.value = this.tex;
    // 毛束ごとの代表点（中ほど・先の手前・先端）。骨の重みを平均しておき、毎コマ骨から位置を求める
    L.forEach((l, k) => {
      const g = l.m.geometry, P = g.attributes.position, U = g.attributes.uv1, J = g.attributes.skinIndex, W = g.attributes.skinWeight; l.at = [.5, .76, 1].map((t) => { let e = .05, S = []; while (S.length < 4 && e < .5) { S = l.v.filter((i) => Math.abs(U.getY(i) - t) < e); e += .05; } const p = [0, 0, 0], b = new Map(); for (const i of S) { p[0] += P.getX(i); p[1] += P.getY(i); p[2] += P.getZ(i); for (let c = 0; c < 4; c++) { const w = W.getComponent(i, c), j = J.getComponent(i, c); if (w > 0) b.set(j, (b.get(j) || 0) + w); } } const s = [...b.values()].reduce((a, c) => a + c, 0) || 1; return { w: share(t), p: p.map((c) => c / S.length), b: [...b].map(([j, w]) => [j, w / s]), now: V() }; });
      let a = [0, 0, 0], c = 0; for (const i of l.v) if (U.getY(i) < .08) { a[0] += P.getX(i); a[1] += P.getY(i); a[2] += P.getZ(i); c++; } a = c ? a.map((x) => x / c) : l.at[0].p; const [m, , e] = l.at.map((q) => q.p), d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); l.len = Math.max(.02, d(a, m) + d(m, e)); l.sk = l.m.skeleton; delete l.v;
      l.k = LOCK.stiff ** 2 * 1.5 * 9.8 / (l.len * (1 - LOCK.grip)); l.c = 2 * (LOCK.zeta[0] + (LOCK.zeta[1] - LOCK.zeta[0]) * hash(k)) * Math.sqrt(l.k); l.max = LOCK.max * l.len; l.h = hash(k + 300) * 6.283;
    });
    this.pairs = []; for (let i = 0; i < N; i++) { const p = L[i].at[2].p, D = []; for (let j = 0; j < N; j++) { if (j === i) continue; const q = L[j].at[2].p, d = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); if (d < LOCK.near) D.push([d, j]); } D.sort((a, b) => a[0] - b[0]); for (const [d, j] of D.slice(0, 3)) if (i < j || !D.length) this.pairs.push([i, j, d]); }
    this.fresh = true;
  }
  reset() { this.x.fill(0); this.v.fill(0); this.fresh = true; }
  // 触れてくる手の球 [中心, 半径]
  hands() {
    const B = this.ch.bones, h = B.Head.getWorldPosition(_a), H = LOCK.hand, out = []; h.y += .08;
    for (const s of ['L', 'R']) { if (!B['Hand_' + s]) continue; const a = B['Hand_' + s].getWorldPosition(V()), b = B['Middle1_' + s].getWorldPosition(V()); if (b.distanceTo(h) > H.reach) continue; out.push([a.lerp(b, .55), H.palm]); for (const f of ['Thumb', 'Index', 'Middle', 'Ring', 'Little']) { const t = B[`${f}3_${s}`] || B[`${f}2_${s}`]; if (t) out.push([t.getWorldPosition(V()), H.tip]); } } return out;
  }
  update(dt, wind) {
    if (!(dt > 0)) return; const t0 = performance.now(), { list: L, N, x, v, g, vg, data } = this, n = Math.max(1, Math.min(6, Math.ceil(dt / .009))), h = Math.min(dt, .05) / n, now = performance.now() / 1000, S = this.hands(), sk = new Map();
    for (let i = 0; i < N; i++) {                                         // 髪全体の流れが決めた、先端の位置と速さ
      const l = L[i], j = i * 3; let M = sk.get(l.sk); if (!M) { M = l.sk.bones.map((b, q) => (/^Hair|^Head$/.test(b.name) ? _m.multiplyMatrices(b.matrixWorld, l.sk.boneInverses[q]).clone() : null)); sk.set(l.sk, M); }
      for (const q of S.length ? l.at : [l.at[2]]) { q.now.set(0, 0, 0); let s = 0; for (const [b, w] of q.b) if (M[b]) { q.now.addScaledVector(_a.fromArray(q.p).applyMatrix4(M[b]), w); s += w; } if (s > 0) q.now.divideScalar(s); }
      const p = l.at[2].now; if (this.fresh || Math.hypot(p.x - g[j], p.y - g[j + 1], p.z - g[j + 2]) > .6) { x[j] = x[j + 1] = x[j + 2] = v[j] = v[j + 1] = v[j + 2] = 0; vg[j] = vg[j + 1] = vg[j + 2] = 0; } else {
        const e = 1 - LOCK.drag, a = (p.x - g[j]) / dt, b = (p.y - g[j + 1]) / dt, c = (p.z - g[j + 2]) / dt; v[j] -= (a - vg[j]) * e; v[j + 1] -= (b - vg[j + 1]) * e; v[j + 2] -= (c - vg[j + 2]) * e; vg[j] = a; vg[j + 1] = b; vg[j + 2] = c; }      // 流れの速さが変わった分だけ、毛束が取り残される
      g[j] = p.x; g[j + 1] = p.y; g[j + 2] = p.z;
      const u = LOCK.wind * (.5 + .5 * Math.sin(now * 2.3 + l.h) * Math.sin(now * .9 + l.h * 2)); l.w = [wind.x * u, wind.y * u, wind.z * u];
    }
    this.fresh = false; const kn = Math.min(1, LOCK.stick * h);
    for (let s = 0; s < n; s++) {
      for (let i = 0; i < N; i++) { const l = L[i], j = i * 3; for (let c = 0; c < 3; c++) { v[j + c] += (-l.k * x[j + c] - l.c * v[j + c] + l.w[c]) * h; x[j + c] += v[j + c] * h; } const r = Math.hypot(x[j], x[j + 1], x[j + 2]); if (r > 1e-9) { const q = l.max * Math.tanh(r / l.max) / r; if (r > l.max * .5) { x[j] *= q; x[j + 1] *= q; x[j + 2] *= q; v[j] *= q; v[j + 1] *= q; v[j + 2] *= q; } } }
      for (const [a, b, d0] of this.pairs) {
        const i = a * 3, j = b * 3; for (let c = 0; c < 3; c++) { const e = (v[j + c] - v[i + c]) * kn * .5; v[i + c] += e; v[j + c] -= e; }
        const X = g[j] + x[j] - g[i] - x[i], Y = g[j + 1] + x[j + 1] - g[i + 1] - x[i + 1], Z = g[j + 2] + x[j + 2] - g[i + 2] - x[i + 2], d = Math.hypot(X, Y, Z), m = d0 * LOCK.apart; if (d < m && d > 1e-6) { const k = (m - d) / d * .25; x[i] -= X * k; x[i + 1] -= Y * k; x[i + 2] -= Z * k; x[j] += X * k; x[j + 1] += Y * k; x[j + 2] += Z * k; }
      }
    }
    if (S.length) for (let i = 0; i < N; i++) for (const q of L[i].at) for (const [c, r] of S) {              // 手
      const j = i * 3, X = q.now.x + x[j] * q.w - c.x, Y = q.now.y + x[j + 1] * q.w - c.y, Z = q.now.z + x[j + 2] * q.w - c.z, d = Math.hypot(X, Y, Z); if (d >= r || d < 1e-6) continue; const k = Math.min((r - d) / d / Math.max(q.w, .2), L[i].max * 2 / d) * Math.min(1, dt * 18); x[j] += X * k; x[j + 1] += Y * k; x[j + 2] += Z * k; v[j] *= .8; v[j + 1] *= .8; v[j + 2] *= .8; }
    for (let i = 0; i < N; i++) { data[i * 4 + 4] = x[i * 3]; data[i * 4 + 5] = x[i * 3 + 1]; data[i * 4 + 6] = x[i * 3 + 2]; } this.tex.needsUpdate = true; this.cost = (this.cost || 0) * .95 + (performance.now() - t0) * .05;
  }
}
