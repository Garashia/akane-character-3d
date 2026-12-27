// 上着の裾。シャツ・パーカー・上着の「腰から下」を布として動かし、ズボンやスカートの上に重ねる
//
//   層の順番 : 体 → ズボン・スカート → シャツ・上着。内側を先に計算し、外側の布はそれを当たりとして解く（描く順番のごまかしはしない）
//   つなぎ目 : いちばん上の列は身頃の骨にぴったり付き、下へ行くほど自由に動く
//   影       : 裾の線の高さと、すき間を表にして渡し、内側の服のシェーダーが落ちる影を描く
import * as THREE from 'three';
import { Drape, clamp, smooth, angle } from './drape.js';

export const HEM = {
  from: 1.05, row: .022, cols: 36, rate: 240, least: 180,
  flare: .010, wave: .35,       // 裾の浮き（m）と、そのむら（0..1）
  blouse: 0,                    // リブ付きの裾: リブの上のふくらみ（m）。リブは体に添わせる
  shape: 90, hold: 5,           // 仕立ての形へ戻る力 1/s² と、上の列ほど強くする倍率
  bend: 3e-4, damp: 5, air: 2.5, skim: .3, follow: .85, skin: .012, rub: .02,
  self: 0, slack: .045,         // 仕立ての形から離れてよい上限（m、裾で）
  over: .005,                   // 内側の服から離す距離
  tight: 1.2,                   // 内側のスカートに押し出されたとき、縦糸が伸びてよい上限（倍）。ニットの裾はよく伸びる
};
const PI2 = Math.PI * 2, CZ = -.01;
export const LINE = 32;                                                                       // 影の表の細かさ（1 周）

export class Hem extends Drape {
  constructor(geos, joints, sec, get, opt = {}, under = null) { super(geos, joints, sec, get, { ...HEM, ...opt }); this.under = under; }                                // opt.inner: 内側の服のメッシュ
  get whole() { return true; }
  // 腕と袖を除いた、腰から下の頂点
  pick(g) {
    const P = g.attributes.position.array, J = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array, n = J.length / 4, out = new Float32Array(n), arm = this.arm ||= this.names.map((j) => /Arm|Hand|Fore|Sleeve|Shoulder|Thumb|Index|Middle|Ring|Little/.test(j));
    for (let i = 0; i < n; i++) { if (P[i * 3 + 1] > this.o.from) continue; let a = 0; for (let k = 0; k < 4; k++) if (W[i * 4 + k] && arm[J[i * 4 + k]]) a = 1; out[i] = a ? 0 : 1; } return out;
  }
  topOf() { return this.o.from; }
  build() {
    const { N, C, R, rest: P, o } = this; super.build();
    // 仕立ての形: 裾へ向かって体から浮かせる。むらは、ゆるい波 3 つを重ねる
    for (let i = 0; i < N; i++) {
      const f = Math.floor(i / C) / (R - 1), t = angle(P[i * 3], P[i * 3 + 2]), w = (Math.sin(3 * t + .7) * .5 + Math.sin(5 * t + 2.1) * .3 + Math.sin(8 * t + 4) * .2) * o.wave;
      const d = o.flare * Math.pow(f, 1.5) * (1 + w) + o.blouse * Math.pow(Math.sin(Math.PI * clamp(f / .85, 0, 1)), 2), r = Math.hypot(P[i * 3], P[i * 3 + 2] - CZ), k = (r + d) / r;
      P[i * 3] *= k; P[i * 3 + 2] = CZ + (P[i * 3 + 2] - CZ) * k; this.hold[i] = 1 + o.hold * (1 - f) ** 2;
    }
    this.GM = new Float64Array(N * 12);
  }
  // 体からの余裕に、内側の服の厚みを足す
  margins() {
    super.margins(); const { C, N, R, o, rest, m, gap0 } = this, V = []; for (const g of o.inner || []) { const P = g.attributes.position.array; for (let i = 0; i < P.length; i += 3) if (P[i + 1] > this.low - .03 && P[i + 1] < o.from) V.push([angle(P[i], P[i + 2]), P[i + 1], Math.hypot(P[i], P[i + 2] - CZ)]); }
    if (V.length) for (let i = 0; i < N; i++) { const t = angle(rest[i * 3], rest[i * 3 + 2]), y = rest[i * 3 + 1]; let r = 0; for (const [a, b, q] of V) { if (Math.abs(b - y) > .014) continue; let d = a - t; d -= PI2 * Math.round(d / PI2); if (Math.abs(d) < .12 && q > r) r = q; } if (r) m[i] = clamp(gap0[i] - (Math.hypot(rest[i * 3], rest[i * 3 + 2] - CZ) - r) + o.over, m[i], Math.max(m[i], gap0[i] - .0005)); }
    this.lim = Float64Array.from({ length: N }, (_, i) => .004 + o.slack * Math.pow(Math.floor(i / C) / (R - 1), 1.2));
  }
  // 網目の点が付いていく骨。近くの頂点の重みをならして使う
  attach(geos, joints) {
    const { N, rest } = this, V = []; for (const g of geos) { const P = g.attributes.position.array, S = this.pick(g), J = g.attributes.skinIndex, W = g.attributes.skinWeight; for (let i = 0; i < S.length; i++) if (S[i]) V.push([angle(P[i * 3], P[i * 3 + 2]), P[i * 3 + 1], J, W, i]); }
    const used = new Map(); this.nw = [];
    for (let i = 0; i < N; i++) {
      const t = angle(rest[i * 3], rest[i * 3 + 2]), y = rest[i * 3 + 1], w = new Map(); let s = 0;
      for (const [a, b, J, W, k] of V) { let d = a - t; d -= PI2 * Math.round(d / PI2); const e = (d * .13 / .02) ** 2 + ((b - y) / .015) ** 2; if (e > 9) continue; const g = Math.exp(-e / 2); s += g; for (let c = 0; c < 4; c++) { const x = W.getComponent(k, c); if (x > 0) w.set(J.array[k * 4 + c], (w.get(J.array[k * 4 + c]) || 0) + x * g); } }
      const L = [...w].sort((a, b) => b[1] - a[1]).slice(0, 5), q = L.reduce((a, b) => a + b[1], 0) || 1; this.nw.push(L.map(([j, x]) => { const n = joints[j].startsWith('Skirt') ? 'Hips' : joints[j]; if (!used.has(n)) used.set(n, used.size); return [used.get(n), x / q]; }));
    }
    this.follows = [...used.keys()]; super.attach(geos, joints);
  }
  goals(g) {
    const { N, GM, rest: P } = this, M = this.follows.map((n) => this.get(n).elements.slice());
    for (let i = 0; i < N; i++) {
      const k = i * 12; for (let a = 0; a < 12; a++) GM[k + a] = 0; for (const [b, w] of this.nw[i]) { const e = M[b]; for (let c = 0; c < 4; c++) for (let a = 0; a < 3; a++) GM[k + c * 3 + a] += e[c * 4 + a] * w; }
      const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2]; for (let a = 0; a < 3; a++) g[i * 3 + a] = GM[k + a] * x + GM[k + 3 + a] * y + GM[k + 6 + a] * z + GM[k + 9 + a];
    }
  }
  turn(i) { const G = this.GM, k = i * 12, e = this.te ||= new Float64Array(16); for (let c = 0; c < 3; c++) for (let a = 0; a < 3; a++) e[c * 4 + a] = G[k + c * 3 + a]; return e; }
  update(dt) { if (this.under) this.inside(); super.update(dt); }
  // 内側の揺れる布（スカート）を、腰から見た「角度と高さ → 半径」の表にする
  inside() {
    const u = this.under, e = this.get('Hips').elements, T = this.tab ||= { n: u.C, y: new Float64Array(u.C * 4), r: new Float64Array(u.C * 4) }; if (!u.shown) return;
    for (let c = 0; c < u.C; c++) for (let r = 0; r < 4; r++) { const j = (c + r * u.C) * 3, dx = u.shown[j] - e[12], dy = u.shown[j + 1] - e[13], dz = u.shown[j + 2] - e[14], x = dx * e[0] + dy * e[1] + dz * e[2], z = dx * e[8] + dy * e[9] + dz * e[10]; T.y[c * 4 + r] = dx * e[4] + dy * e[5] + dz * e[6]; T.r[c * 4 + r] = Math.hypot(x, z - CZ); }
  }
  // 脚を曲げたとき、ももに当てるのは前側だけ（後ろの裾は、ももに引っかけず下へ垂らす）
  only(i, m) { return (this.bent[0] > .3 || this.bent[1] > .3) && Math.cos(angle(this.rest[i * 3], this.rest[i * 3 + 2])) < .25 ? m & ~15 : m; }
  contact(mat, U, X, Y, Z, s) {
    const { p, g, N, C, lim, tab, under, o } = this;
    for (let i = C; i < N; i++) { const j = i * 3, x = p[j] - g[j], y = p[j + 1] - g[j + 1], z = p[j + 2] - g[j + 2], d = Math.sqrt(x * x + y * y + z * z), l = lim[i]; if (d > l) { const k = l / d; p[j] = g[j] + x * k; p[j + 1] = g[j + 1] + y * k; p[j + 2] = g[j + 2] + z * k; } }
    super.contact(mat, U, X, Y, Z, s);
    if (tab && under.shown) {
      const e = mat[4];
      for (let i = C; i < N; i++) {
        const j = i * 3, dx = p[j] - e[12], dy = p[j + 1] - e[13], dz = p[j + 2] - e[14], x = dx * e[0] + dy * e[1] + dz * e[2], y = dx * e[4] + dy * e[5] + dz * e[6], z = dx * e[8] + dy * e[9] + dz * e[10] - CZ, r = Math.sqrt(x * x + z * z);
        let t = Math.atan2(x, z) - under.a0; t -= PI2 * Math.floor(t / PI2); const f = t / under.da, c = Math.floor(f) % tab.n, b = f - Math.floor(f); let q = 0;
        for (const [k, w] of [[c, 1 - b], [(c + 1) % tab.n, b]]) { const A = k * 4; let v = 0; for (let a = 0; a < 3; a++) { const y0 = tab.y[A + a], y1 = tab.y[A + a + 1]; if (y <= y0 + 1e-6 && y > y1) { const h = (y0 - y) / (y0 - y1 || 1); v = tab.r[A + a] + (tab.r[A + a + 1] - tab.r[A + a]) * h; break; } } q += v * w; if (!v) q = -9; }
        if (q > 0 && r < q + o.over) { const k = Math.min(q + o.over - r, .03) / r, a = x * k, c_ = z * k; p[j] += e[0] * a + e[8] * c_; p[j + 1] += e[1] * a + e[9] * c_; p[j + 2] += e[2] * a + e[10] * c_; }
      }
      // 押し出されたぶん布が伸びないよう、上の点からの長さを守る（伸びる代わりに、裾がずり上がる）
      const { q, el, R, open } = this, W = open ? C - 1 : C; for (let r = 1; r < R; r++) for (let c = 0; c < C; c++) { const j = (c + r * C) * 3, a = j - C * 3, L = el[(r - 1) * (W + C) + W + c] * o.tight, x = p[j] - p[a], y = p[j + 1] - p[a + 1], z = p[j + 2] - p[a + 2], d = Math.sqrt(x * x + y * y + z * z); if (d <= L) continue; const k = L / d - 1; p[j] += x * k; p[j + 1] += y * k; p[j + 2] += z * k; q[j] += x * k; q[j + 1] += y * k; q[j + 2] += z * k; }
    }
  }
}

// 影の表: 腰から見た角度ごとに、裾の線の高さと、内側の服からのすき間、裾の半径。uHem は vec3 の列、uHemInv は世界 → 腰の休み姿勢
export function hemLine(d, U) {
  const e = d.M1?.[4]; if (!e || !d.shown) return; const I = U.uHemInv.value.elements, out = U.uHem.value; for (let a = 0; a < 3; a++) { for (let b = 0; b < 3; b++) I[b * 4 + a] = e[a * 4 + b]; I[12 + a] = -(e[a * 4] * e[12] + e[a * 4 + 1] * e[13] + e[a * 4 + 2] * e[14]); I[a * 4 + 3] = 0; } I[15] = 1;
  const { C, R, da, a0, open, shown: p } = d, b0 = (R - 1) * C, L = d.line ||= Array.from({ length: C }, () => [0, 0, 0]), base = d.r0 ||= Float64Array.from({ length: C }, (_, c) => Math.hypot(d.rest[(b0 + c) * 3], d.rest[(b0 + c) * 3 + 2] - CZ));
  for (let c = 0; c < C; c++) { const j = (b0 + c) * 3, x = p[j], y = p[j + 1], z = p[j + 2], X = I[0] * x + I[4] * y + I[8] * z + I[12], Y = I[1] * x + I[5] * y + I[9] * z + I[13], Z = I[2] * x + I[6] * y + I[10] * z + I[14] - CZ; L[c][0] = Y; const r = Math.hypot(X, Z); L[c][1] = d.whole ? clamp(r - base[c] + d.o.flare + .003, .003, .03) : .034; L[c][2] = r; }
  for (let i = 0; i < LINE; i++) { let t = i / LINE * PI2 - a0; t -= PI2 * Math.floor(t / PI2); const f = t / da, c = Math.floor(f), u = f - c; if (open && c >= C - 1) { out.set([9, 0, 0], i * 3); continue; } const A = L[c % C], B = L[(c + 1) % C]; for (let k = 0; k < 3; k++) out[i * 3 + k] = A[k] * (1 - u) + B[k] * u; }
  U.uHemT.value.set(d.top, d.rt ||= Math.hypot(d.rest[0], d.rest[2] - CZ) + .012); U.uHemK.value = d.whole ? 1 : clamp(1 - d.loose * 1.6 - Math.max(...d.bent) * .9, 0, 1);          // 深く座ると、角度の表では表せないので消す
}

export const hemUniforms = () => ({ uHemInv: { value: new THREE.Matrix4() }, uHem: { value: new Float32Array(LINE * 3).fill(9) }, uHemK: { value: 0 }, uHemT: { value: new THREE.Vector2(1, .15) }, uBack: { value: new THREE.Vector3() } });

// 動かない重なりの影: 服の端（袖口、襟、靴下の口など）から 2cm 以内にある、内側の服と肌に付ける 0..1 の値
const RANK = [[/Inner/, 0], [/Tights|Leggings|Socks/, 1], [/Pants|Slacks|Shorts|Pleats|Jeans/, 2], [/Blouse|CafeShirt/, 3], [/Boots|Shoes|Pumps|Loafers|Slippers/, 3], [/Apron|Coat|Jacket/, 5], [/Scarf|Obi/, 6]], rank = (n) => (RANK.find(([r]) => r.test(n)) || [0, 4])[1];
export function edges(name, g, moving) {
  const P = g.attributes.position.array, ix = g.index.array, id = new Map(), at = new Int32Array(P.length / 3), E = new Map(), out = [];
  for (let i = 0; i < at.length; i++) { const k = ((Math.round(P[i * 3] * 1e4) + 16384) * 32768 + Math.round(P[i * 3 + 1] * 1e4)) * 32768 + Math.round(P[i * 3 + 2] * 1e4) + 16384, f = id.get(k); if (f === undefined) id.set(k, i); at[i] = f ?? i; }          // 同じ場所（0.1mm）の点は 1 つとみなす
  for (let i = 0; i < ix.length; i += 3) for (let k = 0; k < 3; k++) { const a = at[ix[i + k]], b = at[ix[i + (k + 1) % 3]], q = Math.min(a, b) * 1e6 + Math.max(a, b); if (a !== b) E.set(q, (E.get(q) || 0) + 1); }
  for (const [q, n] of E) if (n === 1) { const a = Math.floor(q / 1e6), b = q % 1e6; if (moving && (moving[a] > .4 || moving[b] > .4)) continue; const l = Math.hypot(P[a * 3] - P[b * 3], P[a * 3 + 1] - P[b * 3 + 1], P[a * 3 + 2] - P[b * 3 + 2]), m = Math.max(1, Math.ceil(l / .005)); for (let k = 0; k < m; k++) out.push([0, 1, 2].map((c) => P[a * 3 + c] + (P[b * 3 + c] - P[a * 3 + c]) * k / m)); }
  return { rank: rank(name), pts: out };
}
export function overlap(name, g, all, reach = .02) {
  const P = g.attributes.position.array, n = P.length / 3, out = new Uint8Array(n), me = name.startsWith('Akane_') && !/Jeans|Shirt/.test(name) ? -1 : rank(name), map = new Map(), key = (x, y, z) => (x * 73856093) ^ (y * 19349663) ^ (z * 83492791);
  for (const e of all) if (e.rank > me) for (const p of e.pts) { const k = key(...p.map((x) => Math.floor(x / reach))), L = map.get(k); if (L) L.push(p); else map.set(k, [p]); } if (!map.size) return out;
  for (let i = 0; i < n; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], a = Math.floor(x / reach), b = Math.floor(y / reach), c = Math.floor(z / reach); let best = reach * reach; for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (let w = -1; w <= 1; w++) { const L = map.get(key(a + u, b + v, c + w)); if (L) for (const p of L) best = Math.min(best, (p[0] - x) ** 2 + (p[1] - y) ** 2 + (p[2] - z) ** 2); } out[i] = Math.round(255 * (1 - Math.sqrt(best) / reach)); }
  return out;
}
