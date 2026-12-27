// 布の計算（クロスシミュレーション）。スカートや裾を、縦横の糸でできた網目として動かす
//
//   解き方  : 位置ベースの計算 XPBD。1 コマを細かく刻み、1 刻みに 1 回だけ拘束を解く（Macklin ほか 2019, Small Steps in Physics Simulation）
//   拘束    : 縦糸・横糸の長さ、斜めのずれ、曲げ、腰からの道のり（伸びすぎを止める）
//   当たり  : 太もも・すね・腰・足、地面、布どうし
//   見た目  : 網目の点ごとに「位置と向き」を持つ骨を置き、細かい服のメッシュを 4 点の重みで動かす。影と輪郭線もそのまま付いてくる
//
// 長さは m、時間は秒。座標は骨の休み姿勢（腰の高さ 0.98 あたり）で作り、計算は世界座標で行う
import * as THREE from 'three';

export const DRAPE = {
  cols: 44, row: .046,          // 横の点の数と、縦の点の間隔
  rate: 480,                    // 1 秒の刻みの数
  least: 240, budget: 4,        // 遅い端末では、1 コマ budget ms に収まるまで刻みを減らす。least はその下限
  gravity: 9.8,
  shear: 2e-5, bend: 2.4e-3,    // やわらかさ（大きいほど、斜めに伸びる・折れやすい）。bend は、布の試験と同じ測り方の曲げ長さで 2.9cm（tools/bending.py）。綿のシャツ地が 1.8〜2.9cm
  press: 2e-4,                  // 縮む向きのやわらかさ。網目より細かいしわになって縮む分
  shape: 14,                    // 仕立ての形へ戻る力 1/s²
  damp: 1.1, air: 5, skim: .5,  // 動きの減り方 1/s、布の面が受ける空気の抵抗、面に沿う抵抗
  follow: .45,                  // 体が動いた分のうち、布が遅れずについていく割合（走ったときに流れすぎないように）
  skin: .007,                   // 体から離す距離
  rub: .05, pinch: .9,          // 体とのすべりにくさと、体の間にはさまれたときのすべりにくさ
  slip: .85,                    // 縦糸が伸びきって引かれている点で、すべりにくさを減らす割合。座る瞬間に、布がももの上をすべって付いてくる
  shin: .004,                   // ひざを折ったとき、すねとの余裕に足す分（網目の間から、ふくらはぎがのぞかないように）
  palm: .020,                   // 手のひらの中心から、手の下面までの距離
  floor: .010, grip: .2,        // 地面から離す距離と、すべりにくさ
  self: .012,                   // 布どうしの近づける限度
  sit: .7,                     // 深く座ったとき、横糸が伸びてよい割合。足りないと裾がももの上へずり上がる
  under: .012,                  // 座面からこの高さ（m）までの布は、体の下でつぶれているものとして、座面だけに従わせる
  pin: .65,                     // 太ももと座面にはさまれた布の、すべりにくさ 0..1
  lap: 4,                       // 椅子に腰掛けるとき、裾をひざの方へなでつける力 m/s²（手で押さえて座るしぐさの代わり。ないと裾がももの上へずり上がる）
  step: .85,                    // 大またのとき、裾まわりが足りない分だけ横糸を広げる上限（浴衣は打ち合わせが開く分）
  cone: .62,                    // 裾が上がってよい限度（腰からの道のりに対する、下がりの割合）。ジャンプでめくれないように
  keep: [.80, 1.1, 5],          // 勢いのある動きの間だけ使う控えめな設定: 裾が下がっている割合の下限、重さの上乗せ、動きの減り方の上乗せ 1/s
  pop: .0025,                   // 1 刻みにめり込みを戻す量のうち、勢いに変えてよい上限
  still: [.10, .002, .010],     // ならし: 小さな動き（2mm まで）は 1 コマに 10% だけ追い、大きな動き（10mm から）はそのまま通す
  rest: 14,                     // 座って体が止まっているときに足す、動きの減り方 1/s
  wrap: -.35,                   // 仕立てで前にある布は、脚の後ろへ回さない（後ろも同じ）。覚えてよい向きの限度（仕立ての向きとの内積）。座りこんだときは使わない
  cross: .006,                  // 脚の反対側へ回った布を元の側へ戻すとき、1 刻みに動かす上限（m）
  snag: [1.6, 16, 16],          // 引っかかった列をほどく: 縦糸の伸び（倍）、続いたコマ数、ほどくのにかけるコマ数
  catch: .05,                   // 立って止まっているのに、裾の一部が仕立てよりこれだけ（m）高いままなら、履物に掛かったとみなしてほどく
  raise: [.35, .85],            // ももをこれだけ上げたら（0..1）、その上の布は裾の押さえ（cone, keep）を外して、ももに載せる
  pleat: 0, crisp: [.3, 1.8],   // ひだの、弧の長さ / 幅（0 ならひだの開閉なし）と、深さの変わる範囲（倍）
  tent: .006,                   // 立っているとき、腹と上げたももの折れ目にはさまれた布を、折れ目の外へ張り出させる量（1 刻みの上限 m）
  taut: 1.12,                   // 縦糸 1 本ごとの、伸びてよい上限（倍）
  stretch: 1.015, speed: 9,     // 腰からの道のりの上限（倍）、体に対する速さの上限
};

export const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), PI2 = Math.PI * 2, CZ = -.01;          // CZ: 腰の中心の奥行き
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const angle = (x, z) => { const a = Math.atan2(x, z - CZ); return a < 0 ? a + PI2 : a; };      // 0 = 正面、+ = 本人の左
const BONES = ['UpperLeg_L', 'UpperLeg_R', 'LowerLeg_L', 'LowerLeg_R', 'Hips', 'Foot_L', 'Foot_R'];                      // 当たりの番号の順
const FOOT = [[.086, .046, -.078], [.082, .036, .105], .046];                                   // かかと、つま先、太さ（左足の休み姿勢）

// 脚の断面の表 → 引きやすい並び [中心 x, 中心 z, 半幅, 半奥行き]
export function sections(legs, hips) {
  const f = (L) => ({ y0: L.z[0] / 1000, y1: L.z[1] / 1000, n: L.t.length - 1, t: Float64Array.from(L.t.flatMap(([x, y, w, d]) => [x / 1000, -y / 1000, w / 1000, d / 1000])) });
  const u = f(legs.UpperLeg), l = f(legs.LowerLeg); return [u, u, l, l, hips];
}

// 腰まわりの断面。素体のメッシュから作る
export function hipSection(g, joints) {
  const P = g.attributes.position.array, J = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array, y0 = .84, y1 = 1.02, n = 9, t = new Float64Array((n + 1) * 4), ok = joints.map((j) => /^(Hips|Spine|UpperLeg)/.test(j));
  const B = Array.from({ length: n + 1 }, () => [0, 9, -9]), u = unit(W);
  for (let i = 0; i < P.length / 3; i++) {
    const y = P[i * 3 + 1]; if (y < y0 - .02 || y > y1 + .02) continue; let w = 0; for (let k = 0; k < 4; k++) if (ok[J[i * 4 + k]]) w += W[i * 4 + k] * u; if (w < .5) continue;
    const b = B[clamp(Math.round((y - y0) / (y1 - y0) * n), 0, n)]; b[0] = Math.max(b[0], Math.abs(P[i * 3])); b[1] = Math.min(b[1], P[i * 3 + 2]); b[2] = Math.max(b[2], P[i * 3 + 2]);
  }
  B.forEach((b, i) => { if (b[1] > b[2] && i) B[i] = B[i - 1].slice(); });                    // 服の上端より上は、すぐ下の断面を使う
  B.forEach((b, i) => t.set([0, (b[1] + b[2]) / 2, b[0], (b[2] - b[1]) / 2], i * 4)); return { y0, y1, n, t };
}

export const unit = (W) => (W instanceof Uint8Array ? 1 / 255 : W instanceof Uint16Array ? 1 / 65535 : 1);

export class Drape {
  // geos: 布の骨 (Skirt…) に付いているメッシュ。joints: 骨の名前。sec: sections()。get(骨の名前): 休み姿勢 → 今の世界座標の行列
  constructor(geos, joints, sec, get, opt = {}) {
    this.o = { ...DRAPE, ...opt }; this.sec = sec; this.get = get; this.floor = new THREE.Vector3(0, -9, 0); this.up = new THREE.Vector3(0, 1, 0); this.wind = new THREE.Vector3(); this.ready = false; this.ms = 0;
    this.names = joints; this.sk = joints.map((j) => j.startsWith('Skirt')); this.grid(geos); this.build(); this.threads(); this.margins(); this.base = joints.length; this.attach(geos, joints);
  }

  // 頂点ごとの「布として動く割合」0..1 と、骨の重みの読み方
  pick(g) { const J = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array, u = unit(W), out = new Float32Array(J.length / 4); for (let i = 0; i < J.length; i++) if (this.sk[J[i]]) out[i >> 2] += W[i] * u; return out; }
  topOf(pts) { return Math.min(.985, Math.max(...pts.map((p) => p[1]))); }
  // ---------------------------------------------------------------- 網目を、服のメッシュから作る
  grid(geos) {
    const o = this.o, pts = [];
    for (const g of geos) { const P = g.attributes.position.array, S = this.pick(g), q = []; for (let i = 0; i < S.length; i++) if (S[i] > .5) q.push([angle(P[i * 3], P[i * 3 + 2]), P[i * 3 + 1], Math.hypot(P[i * 3], P[i * 3 + 2] - CZ)]); if (q.length > pts.length) { pts.length = 0; pts.push(...q); } }
    const top = this.top = this.topOf(pts);
    // スリットや前掛けのように、角度の抜けがあれば開いた布にする
    const a = pts.filter((p) => p[1] < top - .06).map((p) => p[0]).sort((x, y) => x - y); let gap = 0, at = 0; for (let i = 0; i < a.length; i++) { const d = i ? a[i] - a[i - 1] : a[0] + PI2 - a[a.length - 1]; if (d > gap) { gap = d; at = a[i]; } }
    const open = this.open = gap > .062, C = this.C = open ? Math.max(12, Math.round(o.cols * (PI2 - gap) / PI2)) : o.cols; this.a0 = open ? at : 0; this.da = open ? (PI2 - gap) / (C - 1) : PI2 / C;
    // 裾の高さは角度ごと
    const NB = 120, hem = new Float64Array(NB).fill(9); for (const [t, y] of pts) { const b = Math.floor(t / PI2 * NB) % NB; hem[b] = Math.min(hem[b], y); } for (let k = 0; k < NB; k++) for (let i = 0; i < NB; i++) if (hem[i] === 9) hem[i] = Math.min(hem[(i + 1) % NB], hem[(i + NB - 1) % NB]);
    this.hem = Float64Array.from(hem, (_, i) => { let s = 0; for (let k = -2; k <= 2; k++) s += hem[(i + k + NB) % NB]; return s / 5; }); this.low = Math.min(...this.hem);
    const R = this.R = clamp(Math.round((top - this.low) / o.row), 6, 22) + 1, N = this.N = C * R; this.rest = new Float64Array(N * 3); this.inner = new Float64Array(N);
    // 半径は、近くの頂点の平均。ひだの深さは見た目のメッシュが受け持つ
    const NA = 90, bin = Array.from({ length: NA }, () => []); for (const p of pts) bin[Math.floor(p[0] / PI2 * NA) % NA].push(p);
    for (let c = 0; c < C; c++) { const t = (this.a0 + c * this.da) % PI2, h = this.hemAt(t); for (let r = 0; r < R; r++) {
      const y = top + (h - top) * r / (R - 1); let s = 0, m = 0, lo = 9, best = 9, near = .2; const sa = this.da * .55, sy = o.row * .5, w = Math.ceil(sa * 2.5 / PI2 * NA), b0 = Math.floor(t / PI2 * NA);
      for (let b = -w; b <= w; b++) for (const p of bin[(b0 + b + NA) % NA]) { let d = p[0] - t; d -= PI2 * Math.round(d / PI2); const e = (p[1] - y) / sy; if (Math.abs(e) > 2.5) continue; const g = Math.exp(-.5 * ((d / sa) ** 2 + e * e)); s += g; m += g * p[2]; if (g > .3) lo = Math.min(lo, p[2]); const q = Math.abs(d) + Math.abs(e); if (q < best) { best = q; near = p[2]; } }
      const rad = s > 1e-4 ? m / s : near, i = (c + r * C) * 3; this.rest[i] = rad * Math.sin(t); this.rest[i + 1] = y; this.rest[i + 2] = CZ + rad * Math.cos(t); this.inner[c + r * C] = lo < 9 ? Math.max(0, rad - lo) : 0;
    } }
    for (const k of ['p', 'q', 'v', 'g', 'g0', 'n']) this[k] = new Float64Array(N * 3); this.touch = new Uint8Array(N); this.slide = new Float32Array(N); this.flat = new Uint8Array(N); this.hold = new Float64Array(N).fill(1); this.calm = this.wide = this.loose = 0; this.bent = [0, 0]; this.ease = [1, 1]; this.fold = [false, false]; this.drag = [0, 0, 0]; this.F = new Float64Array(N * 9); this.F0 = new Float64Array(N * 9); this.frames(this.rest, this.F0);
  }
  build() {
    const { N } = this; this.bones = []; this.inverse = []; const F = this.F0, P = this.rest;
    for (let i = 0; i < N; i++) { const k = i * 9, j = i * 3, m = new THREE.Matrix4().set(F[k], F[k + 1], F[k + 2], 0, F[k + 3], F[k + 4], F[k + 5], 0, F[k + 6], F[k + 7], F[k + 8], 0, 0, 0, 0, 1); m.multiply(new THREE.Matrix4().makeTranslation(-P[j], -P[j + 1], -P[j + 2])); this.inverse.push(m); this.bones.push({ matrixWorld: new THREE.Matrix4() }); }
  }
  hemAt(t) { const n = this.hem.length, f = t / PI2 * n - .5, i = Math.floor(f), u = f - i; return this.hem[(i + n) % n] * (1 - u) + this.hem[(i + 1 + n) % n] * u; }

  // ---------------------------------------------------------------- 糸（長さの拘束）
  threads() {
    const { C, R, rest: P, open, o } = this, E = [], add = (a, b, k) => E.push([a, b, Math.hypot(P[a * 3] - P[b * 3], P[a * 3 + 1] - P[b * 3 + 1], P[a * 3 + 2] - P[b * 3 + 2]), k]), id = (c, r) => (open ? c : (c + C) % C) + r * C, W = open ? C - 1 : C;
    for (let r = 1; r < R; r++) { for (let c = 0; c < W; c++) add(id(c, r), id(c + 1, r), 0); for (let c = 0; c < C; c++) add(id(c, r - 1), id(c, r), 0); }
    for (let r = 1; r < R; r++) for (let c = 0; c < W; c++) { add(id(c, r - 1), id(c + 1, r), o.shear); add(id(c + 1, r - 1), id(c, r), o.shear); }
    for (let r = 1; r < R; r++) for (let c = 0; c < W - (open ? 1 : 0); c++) add(id(c, r), id(c + 2, r), o.bend); for (let r = 2; r < R; r++) for (let c = 0; c < C; c++) add(id(c, r - 2), id(c, r), o.bend);
    // ew: 横向きの度合い
    this.M = E.length; this.ea = Int32Array.from(E, (e) => e[0]); this.eb = Int32Array.from(E, (e) => e[1]); this.el = Float64Array.from(E, (e) => e[2]); this.ec = Float64Array.from(E, (e) => e[3]); this.ew = Float64Array.from(E, (e) => { const d = Math.abs((e[0] % C) - (e[1] % C)); return Math.floor(e[0] / C) === Math.floor(e[1] / C) ? 1 : d ? .5 : 0; });
    this.mids = W * (R - 1) + C * (R - 1);         // 先頭の mids 本が縦糸と横糸
    this.face = Array.from({ length: C }, (_, c) => { const x = P[c * 3], z = P[c * 3 + 2] - CZ, l = Math.hypot(x, z) || 1; return [z / l, x / l]; });          // 列の向き [前, 左]
    this.lowr = Float64Array.from({ length: this.N }, (_, i) => smooth(.75, .35, P[i * 3 + 1])); let gw = 0; for (let c = 0; c < W; c++) { const a = (c + (R - 1) * C) * 3, b = id(c + 1, R - 1) * 3; gw += Math.hypot(P[a] - P[b], P[a + 2] - P[b + 2]); } this.girth = gw;          // girth: 裾まわり
    this.high = new Uint8Array(this.N + this.mids); for (let i = 0; i < this.N; i++) this.high[i] = P[i * 3 + 1] > .46 ? 1 : 0; for (let k = 0; k < this.mids; k++) this.high[this.N + k] = this.high[this.ea[k]] | this.high[this.eb[k]];
    this.side = new Float64Array((this.N + this.mids) * 10); this.reach = new Float64Array(this.N); for (let i = C; i < this.N; i++) { const a = i - C; this.reach[i] = this.reach[a] + Math.hypot(P[i * 3] - P[a * 3], P[i * 3 + 1] - P[a * 3 + 1], P[i * 3 + 2] - P[a * 3 + 2]); }
  }

  // 体との余裕。立っているだけで押されないよう、休み姿勢のすき間より大きくしない
  margins() {
    const m = this.m = new Float64Array(this.N), gap = this.gap0 = new Float64Array(this.N), v = [0, 0, 0], I = Array(7).fill(new THREE.Matrix4().elements);
    for (let i = 0; i < this.N; i++) { let lo = 0, hi = .04; for (let k = 0; k < 9; k++) { const x = (lo + hi) / 2; v[0] = this.rest[i * 3]; v[1] = this.rest[i * 3 + 1]; v[2] = this.rest[i * 3 + 2]; if (this.body(v, 0, x, I)) hi = x; else lo = x; } gap[i] = lo; m[i] = clamp(Math.min(this.o.skin + this.inner[i], lo - .001), .003, .03); }
    // 休み姿勢で、布が脚のどちら側にあるか。置き直すときはここから始める
    this.side.fill(0); const P = this.rest; for (let i = 0; i < this.N + this.mids; i++) { const a = i < this.N ? i : this.ea[i - this.N], b = i < this.N ? i : this.eb[i - this.N]; for (let k = 0; k < 3; k++) v[k] = (P[a * 3 + k] + P[b * 3 + k]) / 2; this.body(v, 0, 0, I, i, 31, true); } this.side0 = this.side.slice(); this.tailor(); this.snag = new Int16Array(this.C); this.ghost = new Uint8Array(this.C);
  }

  // 仕立てで、布が脚のどちら側にあるか（点と糸のまん中ごと、部位ごとの向き）。脚の端より先にある点も、端の断面で決める
  tailor() {
    const P = this.rest, S = this.sec, W = this.want = new Float32Array((this.N + this.mids) * 10);
    for (let i = 0; i < this.N + this.mids; i++) { const a = (i < this.N ? i : this.ea[i - this.N]) * 3, d = (i < this.N ? i : this.eb[i - this.N]) * 3, X = (P[a] + P[d]) / 2, Y = (P[a + 1] + P[d + 1]) / 2, Z = (P[a + 2] + P[d + 2]) / 2;
      for (let b = 0; b < 4; b++) { const T = S[b], s = b & 1 ? -1 : 1; if (Y > T.y1 + .10) continue; const t = clamp(Y, T.y0, T.y1), f = (t - T.y0) / (T.y1 - T.y0) * T.n, n = Math.min(T.n - 1, f | 0), u = f - n, A = n * 4, q = T.t, L = (k) => q[A + k] + (q[A + 4 + k] - q[A + k]) * u, U = (X * s - L(0)) / L(2), V = (Z - L(1)) / L(3), l = Math.hypot(U, V); if (l < .3) continue; W[(i * 5 + b) * 2] = U / l; W[(i * 5 + b) * 2 + 1] = V / l; } }
  }

  // ---------------------------------------------------------------- 服のメッシュを網目に付ける
  attach(geos, joints) {
    const { C, R, open } = this;
    for (const g of geos) {
      const P = g.attributes.position.array, J = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array, U = unit(W), S = this.pick(g), n = P.length / 3, ji = new Uint16Array(n * 4), jw = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) {
        const s = S[i], L = []; for (let k = 0; k < 4; k++) { const w = W[i * 4 + k] * U; if (w && !this.sk[J[i * 4 + k]] && !(this.whole && s > .5)) L.push([J[i * 4 + k], w]); }
        if (s > .002) {
          const t = angle(P[i * 3], P[i * 3 + 2]), y = P[i * 3 + 1], h = this.hemAt(t); let u = t - this.a0; if (u < 0) u += PI2; u /= this.da; if (open && u > C - 1) u = u > (C - 1 + PI2 / this.da) / 2 ? 0 : C - 1;
          const v = clamp((this.top - y) / Math.max(this.top - h, .02) * (R - 1), 0, R - 1), c = Math.min(Math.floor(u), open ? C - 2 : C - 1), r = Math.min(Math.floor(v), R - 2), fu = u - c, fv = v - r, c1 = open ? c + 1 : (c + 1) % C;
          for (const [a, b] of [[c + r * C, (1 - fu) * (1 - fv)], [c1 + r * C, fu * (1 - fv)], [c + (r + 1) * C, (1 - fu) * fv], [c1 + (r + 1) * C, fu * fv]]) if (b > 1e-4) L.push([this.base + a, b * s]);
        }
        L.sort((a, b) => b[1] - a[1]); if (L.length > 4) L.length = 4; const t = L.reduce((a, b) => a + b[1], 0); L.forEach(([j, w], k) => { ji[i * 4 + k] = j; jw[i * 4 + k] = w / t; });
      }
      g.setAttribute('skinIndex', new THREE.BufferAttribute(ji, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(jw, 4));
    }
  }

  // 点ごとの向き。横の糸の向きと、面の向きから作る
  frames(P, F) {
    const { C, R, open } = this;
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      const i = c + r * C, a = (open ? Math.max(c - 1, 0) : (c + C - 1) % C) + r * C, b = (open ? Math.min(c + 1, C - 1) : (c + 1) % C) + r * C, d = i - (r ? C : 0), e = i + (r < R - 1 ? C : 0);
      let ux = P[b * 3] - P[a * 3], uy = P[b * 3 + 1] - P[a * 3 + 1], uz = P[b * 3 + 2] - P[a * 3 + 2], vx = P[e * 3] - P[d * 3], vy = P[e * 3 + 1] - P[d * 3 + 1], vz = P[e * 3 + 2] - P[d * 3 + 2], l = 1 / (Math.sqrt(vx * vx + vy * vy + vz * vz) || 1); vx *= l; vy *= l; vz *= l;
      const k = ux * vx + uy * vy + uz * vz; ux -= vx * k; uy -= vy * k; uz -= vz * k; l = 1 / (Math.sqrt(ux * ux + uy * uy + uz * uz) || 1); ux *= l; uy *= l; uz *= l;
      const f = i * 9; F[f] = ux; F[f + 1] = uy; F[f + 2] = uz; F[f + 3] = vx; F[f + 4] = vy; F[f + 5] = vz; F[f + 6] = uy * vz - uz * vy; F[f + 7] = uz * vx - ux * vz; F[f + 8] = ux * vy - uy * vx;
    }
  }

  // ---------------------------------------------------------------- 体との当たり。v を外へ動かし、動かしたかを返す
  // id: 点（または糸のまん中）の番号。脚のどちら側にいたかを覚えておき、反対側へ抜けそうになったら元の側へ戻す
  body(v, w, m, mat, id = -1, mask = 31, note = false) {          // note: 側を覚えるだけで、動かさない
    let hit = 0, px = 0, py = 0, pz = 0, pin = false, tx = 0, ty = 0, tz = 0; const S = this.sec, K = this.side, Q = id >= 0 ? this.want : null, wrap = this.loose > .3 ? -2 : this.o.wrap, x0 = v[w], y0 = v[w + 1], z0 = v[w + 2], soft = id >= 0 && id < this.N;
    for (let b = 0; b < 5; b++) {
      if (!(mask & 1 << b)) continue;
      if ((b === 2 || b === 3) && id >= 0 && this.fold[b - 2] && this.high[id] && K[(id * 5 + b - 2) * 2 + 1] < -.1) continue;          // ももとふくらはぎの間の布は、薄くつぶれているものとして当てない（ひざ下まである裾は、ふくらはぎの上に残す）
      const T = S[b], s = b === 1 || b === 3 ? -1 : 1, e = mat[b], dx = v[w] - e[12], dy = v[w + 1] - e[13], dz = v[w + 2] - e[14], y = dx * e[4] + dy * e[5] + dz * e[6], y1 = b < 2 ? T.y1 - this.bent[b] * .085 : T.y1; const s0 = (id * 5 + b) * 2; if (y < T.y0 - .06 || y > y1 + .06) { if (id >= 0) K[s0] = K[s0 + 1] = 0; continue; }
      const t = y < T.y0 ? T.y0 : y > y1 ? y1 : y, o = (y - t) / .06, k2 = 1 - o * o; if (k2 < .01) continue; const x = (dx * e[0] + dy * e[1] + dz * e[2]) * s, z = dx * e[8] + dy * e[9] + dz * e[10];
      const f = (t - T.y0) / (T.y1 - T.y0) * T.n, i = f >= T.n ? T.n - 1 : f | 0, u = f - i, A = i * 4, q = T.t, k = Math.sqrt(k2), cx = q[A] + (q[A + 4] - q[A]) * u, cz = q[A + 1] + (q[A + 5] - q[A + 1]) * u, mm = (b === 2 || b === 3) && id >= 0 && this.fold[b - 2] ? m + this.o.shin : m, a = (q[A + 2] + (q[A + 6] - q[A + 2]) * u + mm) * k, d = (q[A + 3] + (q[A + 7] - q[A + 3]) * u + mm) * k;
      const U = (x - cx) / a, V = (z - cz) / d, rr = U * U + V * V, cap = o && (o < 0 ? b < 2 || b === 4 : b === 2 || b === 3); if (rr >= 1) { if (id >= 0 && rr < 9 && !(cap && rr * k2 < .4)) { const l = 1 / Math.sqrt(rr); if (!Q || b > 3 || (U * Q[s0] + V * Q[s0 + 1]) * l >= wrap) { K[s0] = U * l; K[s0 + 1] = V * l; } } continue; } if (note) continue; hit++; let X, Y = 0, Z;
      // 骨の端（お尻の下、ひざ頭）は丸い面。横だけでなく、端の向きへも押す
      if (cap) { const g = 1 / Math.sqrt(Math.max(rr * k2 + o * o, 1e-4)) - 1; X = (x - cx) * g * s; Y = (y - t) * g; Z = (z - cz) * g; } else {
      // だ円の外へ、いちばん近い向きに近い法線で出す
      let nx = U / a, nz = V / d, l = Math.sqrt(nx * nx + nz * nz); if (l < 1e-6) { nx = 0; nz = 1; l = 1; } nx /= l; nz /= l;
      let far = false; if (Q && b < 4 && !K[s0] && !K[s0 + 1] && (Q[s0] || Q[s0 + 1]) && U * Q[s0] + V * Q[s0 + 1] < wrap * Math.sqrt(rr)) { K[s0] = Q[s0]; K[s0 + 1] = Q[s0 + 1]; }
      if (id >= 0 && (K[s0] || K[s0 + 1])) { const ku = K[s0], kv = K[s0 + 1], c = U * ku + V * kv; far = c < 0; if (c < .5 * Math.sqrt(rr) || rr < .16) { nx = ku; nz = kv; } } const p = nx / a, r = nz / d, aa = p * p + r * r, bb = U * p + V * r, g = (Math.sqrt(bb * bb - aa * (rr - 1)) - bb) / aa; X = nx * g * s; Z = nz * g; if (far) { const l = Math.sqrt(X * X + Z * Z), m = this.o.cross; if (l > m) { X *= m / l; Z *= m / l; } } }
      if (b < 2 && this.ease[b] < 1) { X *= this.ease[b]; Y *= this.ease[b]; Z *= this.ease[b]; }
      const ax = e[0] * X + e[4] * Y + e[8] * Z, ay = e[1] * X + e[5] * Y + e[9] * Z, az = e[2] * X + e[6] * Y + e[10] * Z; if (px * ax + py * ay + pz * az < -1e-6) { pin = true; if (b === 4 && !this.seat && this.loose < .3 && id >= 0) { const l = 1 / Math.sqrt(px * px + py * py + pz * pz), k = 1 / Math.sqrt(ax * ax + ay * ay + az * az); tx = px * l + ax * k; ty = py * l + ay * k; tz = pz * l + az * k; } } px += ax; py += ay; pz += az; v[w] += ax; v[w + 1] += ay; v[w + 2] += az;
      if (soft) {                                                                              // 摩擦: 体の表面の動きとの差を、面に沿う分だけ減らす
        const E = this.Mp[b], lx = x * s + X, ly = y + Y, lz = z + Z, q_ = this.q; let rx = E[0] * lx + E[4] * ly + E[8] * lz + E[12] - q_[w], ry = E[1] * lx + E[5] * ly + E[9] * lz + E[13] - q_[w + 1], rz = E[2] * lx + E[6] * ly + E[10] * lz + E[14] - q_[w + 2];
        const L = Math.sqrt(ax * ax + ay * ay + az * az) || 1, nn = (rx * ax + ry * ay + rz * az) / (L * L), mu = this.o.rub * (1 - this.slide[id]); rx -= ax * nn; ry -= ay * nn; rz -= az * nn; _r[0] = rx; _r[1] = ry; _r[2] = rz; v[w] += rx * mu; v[w + 1] += ry * mu; v[w + 2] += rz * mu;
      }
    }
    if (pin && (tx || ty || tz)) { const l = Math.sqrt(tx * tx + ty * ty + tz * tz), k = l > .15 ? this.o.tent / l : 0; v[w] = x0 + (v[w] - x0) * .5 + tx * k; v[w + 1] = y0 + (v[w + 1] - y0) * .5 + ty * k; v[w + 2] = z0 + (v[w + 2] - z0) * .5 + tz * k; } else if (pin) { const k = this.o.pinch, q_ = this.q; v[w] = x0 + (v[w] - x0) * .5; v[w + 1] = y0 + (v[w + 1] - y0) * .5; v[w + 2] = z0 + (v[w + 2] - z0) * .5; if (soft) { v[w] += (q_[w] + this.drag[0] - v[w]) * k; v[w + 1] += (q_[w + 1] + this.drag[1] - v[w + 1]) * k; v[w + 2] += (q_[w + 2] + this.drag[2] - v[w + 2]) * k; } }
    return hit > 0;
  }
  foot(v, w, m, mat) {
    let hit = false;
    for (let b = 0; b < 2; b++) {
      const s = b ? -1 : 1, e = mat[5 + b], [A, B, r0] = FOOT, dx = v[w] - e[12], dy = v[w + 1] - e[13], dz = v[w + 2] - e[14]; if (dx * dx + dy * dy + dz * dz > 1.2) continue;
      const x = (dx * e[0] + dy * e[1] + dz * e[2]) * s, y = dx * e[4] + dy * e[5] + dz * e[6], z = dx * e[8] + dy * e[9] + dz * e[10], r = r0 + m; if (y > .16 || z < -.18 || z > .22 || Math.abs(x - .085) > .1) continue;
      // 履物の底（下駄や厚底は角がある）: 箱として、いちばん近い面へ出す
      if (this.sole && this.loose < .8) { const [c, h] = this.sole, ax = x - c[0], ay = y - c[1], az = z - c[2], a = h[0] + m - Math.abs(ax), t = h[1] + m - Math.abs(ay), d = h[2] + m - Math.abs(az); if (a > 0 && t > 0 && d > 0) { hit = true; let X = 0, Y = 0, Z = 0; if (t <= a && t <= d) Y = ay < 0 ? -t : t; else if (a < d) X = (ax < 0 ? -a : a) * s; else Z = az < 0 ? -d : d; v[w] += e[0] * X + e[4] * Y + e[8] * Z; v[w + 1] += e[1] * X + e[5] * Y + e[9] * Z; v[w + 2] += e[2] * X + e[6] * Y + e[10] * Z; continue; } }
      const lx = B[0] - A[0], ly = B[1] - A[1], lz = B[2] - A[2], t = clamp(((x - A[0]) * lx + (y - A[1]) * ly + (z - A[2]) * lz) / (lx * lx + ly * ly + lz * lz), 0, 1); let nx = x - A[0] - lx * t, ny = y - A[1] - ly * t, nz = z - A[2] - lz * t; const l = Math.sqrt(nx * nx + ny * ny + nz * nz); if (l >= r || l < 1e-6) continue;
      hit = true; const k = (r - l) / l; nx *= k * s; ny *= k; nz *= k; v[w] += e[0] * nx + e[4] * ny + e[8] * nz; v[w + 1] += e[1] * nx + e[5] * ny + e[9] * nz; v[w + 2] += e[2] * nx + e[6] * ny + e[10] * nz;
    }
    return hit;
  }

  reset() { this.ready = this.shown_ = false; this.calm = 0; }

  // ---------------------------------------------------------------- 1 コマ進める
  // 仕立ての形のまま体に付いていったときの位置（スカートは腰の骨だけ）
  goals(g, M) { const e = M[4], P = this.rest; for (let j = 0; j < this.N * 3; j += 3) { const x = P[j], y = P[j + 1], z = P[j + 2]; g[j] = e[0] * x + e[4] * y + e[8] * z + e[12]; g[j + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; g[j + 2] = e[2] * x + e[6] * y + e[10] * z + e[14]; } }
  turn() { return this.M1[4]; }                                                               // 点 i の、休み姿勢 → 今の向き
  update(dt) {
    const t0 = performance.now(), o = this.o, { p, q, v, g, g0, n, N, C, hold, rest } = this, mk = () => BONES.map(() => new Float64Array(16)), Mt = (this.Mt ||= mk()), Mp = (this.Mp ||= mk()), M1 = (this.M1 ||= mk()), M0 = (this.M0 ||= mk());
    BONES.forEach((b, i) => { M1[i].set(this.get(b).elements); if (!this.ready) M0[i].set(M1[i]); }); const H = M1[4], H0 = M0[4];
    // 着た直後は、まっすぐ立った脚（腰と同じ行列）から今の脚へ動かしながらなじませる。いきなり今の姿勢に着せると、開いた足が裾を踏み抜く
    const up = !this.whole && H[13] + H[5] - this.floor.y > .85; if (this.warm && up) { const a = smooth(2, 28, this.warm); for (const m of M1) if (m !== H) for (let k = 0; k < 15; k++) m[k] = H[k] + (m[k] - H[k]) * a; }
    this.g0.set(g); this.goals(g, M1); const jump = Math.hypot(H[12] + H[4] - H0[12] - H0[4], H[13] + H[5] - H0[13] - H0[5], H[14] + H[6] - H0[14] - H0[6]);
    if (!this.ready || jump > .6) { p.set(g); q.set(g); this.g0.set(g); v.fill(0); this.side.set(this.side0); M1.forEach((m, i) => M0[i].set(m)); this.ready = true; if (!this.warm) { for (this.warm = 1; this.warm <= 40; this.warm++) { if (this.warm === 1 && up) for (const m of M0) m.set(H); this.update(1 / 60); } this.warm = 0; return; } }
    if (dt > 0) {
      const S = clamp(Math.min(Math.ceil(dt * o.rate), Math.max(Math.ceil(dt * o.least), Math.floor(o.budget / (this.cost || .1)))), 2, 26), t1 = performance.now(), h = dt / S, ih2 = 1 / (h * h), U = this.up, F = this.floor, w = this.wind;
      // 体の動きの一部は、布もいっしょに運ぶ
      const fz0 = this.fz || (this.fz = F.clone()), fd = [F.x - fz0.x, F.y - fz0.y, F.z - fz0.z]; if (Math.sqrt(fd[0] ** 2 + fd[1] ** 2 + fd[2] ** 2) > .6) { fz0.copy(F); fd.fill(0); } const fx = fd[0] * o.follow, fz = fd[2] * o.follow; for (let i = C; i < N; i++) if (!(this.touch[i] & 2)) { p[i * 3] += fx; p[i * 3 + 2] += fz; } const bx = (fd[0] - fx) / dt, by = 0, bz = (fd[2] - fz) / dt;
      // 脚を深く曲げたら、仕立ての形へ戻す力は抜く
      { const f = (b, y) => { const e = M1[b], t = Math.max(y, .12); return [e[12] + e[4] * t, e[14] + e[6] * t]; }, y = this.low, [ax, az] = f(2, y), [cx, cz] = f(3, y), need = 2 * Math.hypot(ax - cx, az - cz) + .42; this.wide = clamp(need / this.girth - 1, 0, o.step); }          // 両足をかこむのに要る長さ
      if (this.whole) for (const i of [0, 1]) this.ease[i] = 1 - smooth(.45, .95, this.bent[i]);          // 上着の裾は、ももが深く曲がったら腰の折れ目へ入れる
      const lift = (n_) => { const e = M1[n_]; return smooth(.35, .8, H[4] * e[4] + H[5] * e[5] + H[6] * e[6]); }, _0 = (this.loose = 0), fl = this.bent.forEach((_, i, B) => { const e = M1[i]; B[i] = smooth(.92, .3, H[4] * e[4] + H[5] * e[5] + H[6] * e[6]); const l = M1[i + 2]; const c = e[4] * l[4] + e[5] * l[5] + e[6] * l[6]; this.fold[i] = c < .1; this.loose += (smooth(.35, -.5, c) / 2); }), ks = o.shape * (this.whole ? 1 : Math.min(lift(0), lift(1)) * smooth(.5, .9, H[5]));
      this.frames(p, this.F); for (let i = 0; i < N; i++) { n[i * 3] = this.F[i * 9 + 6]; n[i * 3 + 1] = this.F[i * 9 + 7]; n[i * 3 + 2] = this.F[i * 9 + 8]; } { let sp = 0; for (let b = 0; b < 5; b++) { const A = M0[b], B = M1[b]; for (const y of [0, .4]) sp = Math.max(sp, Math.hypot(B[12] + B[4] * y - A[12] - A[4] * y, B[13] + B[5] * y - A[13] - A[5] * y, B[14] + B[6] * y - A[14] - A[6] * y)); } this.pace = Math.max(Math.min(1, sp / dt), (this.pace || 0) - 1.2 * dt); this.calm += (smooth(.25, .06, sp / dt) * Math.max(smooth(.2, .8, this.loose), this.seat && !this.whole ? .8 : 0) - this.calm) * (1 - Math.exp(-6 * dt)); }          // 座って止まっている度合い
      this.palms(M1); this.broad(); const pairs = this.near(), keep = this.whole ? 0 : this.keep || 0, grav = o.gravity * (1 + o.keep[1] * keep), damp = Math.exp(-(o.damp + o.rest * this.calm + o.keep[2] * keep) * h), an = 1 - Math.exp(-o.air * h), at = 1 - Math.exp(-o.skim * h);
      for (let s = 1; s <= S; s++) {
        const a = s / S, a1 = (s - 1) / S; for (let b = 0; b < 7; b++) { const A = M0[b], B = M1[b], T = Mt[b], T1 = Mp[b]; for (let k = 0; k < 15; k++) { T[k] = A[k] + (B[k] - A[k]) * a; T1[k] = A[k] + (B[k] - A[k]) * a1; } }
        { const A = Mt[2], B = Mp[2], E = Mt[3], G = Mp[3]; for (let k = 0; k < 3; k++) this.drag[k] = ((A[12 + k] - B[12 + k] + (A[4 + k] - B[4 + k]) * .3) + (E[12 + k] - G[12 + k] + (E[4 + k] - G[4 + k]) * .3)) / 2; } const X = fz0.x + fd[0] * a, Y = fz0.y + fd[1] * a, Z = fz0.z + fd[2] * a;
        // 速さ: 重さ、空気、仕立ての形
        const lap = this.seat && !this.whole ? o.lap * h : 0, TL = Mt[0], TR = Mt[1];
        for (let i = C; i < N; i++) {
          const j = i * 3; let x = v[j], y = v[j + 1] - grav * h, z = v[j + 2]; const rx = w.x - x - fx / dt, ry = w.y - y, rz = w.z - z - fz / dt, d = (rx * n[j] + ry * n[j + 1] + rz * n[j + 2]) * an; x += n[j] * d + rx * at; y += n[j + 1] * d + ry * at; z += n[j + 2] * d + rz * at;
          if (lap) { const T = rest[j] > 0 ? TL : TR, k = lap * smooth(-.45, .25, rest[j + 2] / (Math.abs(rest[j]) + Math.abs(rest[j + 2]) + 1e-6)); x -= T[4] * k; y -= T[5] * k; z -= T[6] * k; }
          const kh = ks * hold[i] * h; x += (g[j] - p[j]) * kh; y += (g[j + 1] - p[j + 1]) * kh; z += (g[j + 2] - p[j + 2]) * kh; x = bx + (x - bx) * damp; y = by + (y - by) * damp; z = bz + (z - bz) * damp; const L = Math.sqrt((x - bx) * (x - bx) + (y - by) * (y - by) + (z - bz) * (z - bz)); if (L > o.speed) { const k = o.speed / L; x = bx + (x - bx) * k; y = by + (y - by) * k; z = bz + (z - bz) * k; }
          v[j] = x; v[j + 1] = y; v[j + 2] = z; q[j] = p[j]; q[j + 1] = p[j + 1]; q[j + 2] = p[j + 2]; p[j] += x * h; p[j + 1] += y * h; p[j + 2] += z * h;
        }
        for (let j = 0; j < C * 3; j++) p[j] = g0[j] + (g[j] - g0[j]) * a;
        this.solve(ih2); this.touch.fill(0);
        for (let k = 0; k < pairs.length; k += 2) { const a_ = pairs[k] * 3, b_ = pairs[k + 1] * 3, x = p[a_] - p[b_], y = p[a_ + 1] - p[b_ + 1], z = p[a_ + 2] - p[b_ + 2], d2 = x * x + y * y + z * z, r = o.self; if (d2 >= r * r || d2 < 1e-12) continue; const d = Math.sqrt(d2), c = (r - d) / d * .5; p[a_] += x * c; p[a_ + 1] += y * c; p[a_ + 2] += z * c; p[b_] -= x * c; p[b_ + 1] -= y * c; p[b_ + 2] -= z * c; }
        this.tame(); this.contact(Mt, U, X, Y, Z, s);
        for (let j = C * 3; j < N * 3; j++) v[j] = (p[j] - q[j]) / h;
      }
      this.cost = (this.cost || 0) * .95 + (performance.now() - t1) / S * .05; this.free();
      this.fz.copy(F); M1.forEach((m, i) => M0[i].set(m));
    }
    this.still(dt, H, jump); this.write(); this.ms = this.ms * .95 + (performance.now() - t0) * .05;
  }
  // 体の下に敷かれて、座面との間でつぶれている点か（座面だけに従わせる。体の当たりは真横へ押し出すだけで、布が伸びる）
  sat(p, j) { const T = this.seat; if (!T || p[j + 1] > T.top + this.o.under || p[j + 1] < T.top - .10) return 0; const x = p[j] - T.x, z = p[j + 2] - T.z, a = x * T.c - z * T.s, b = x * T.s + z * T.c; return a < T.w && a > -T.w && b < T.d && b > -T.d ? 1 : 0; }
  // 当たりで押し戻したあとの勢い: 面へ向かう分は消し、面から離れる分は pop まで残す。前の位置を同じだけずらすと、面へ向かう勢いが消えずにたまる
  quiet(w, x, y, z) { const { p, q } = this, e = (p[w] - q[w]) * x + (p[w + 1] - q[w + 1]) * y + (p[w + 2] - q[w + 2]) * z - this.o.pop; if (e > 0) { q[w] += x * e; q[w + 1] += y * e; q[w + 2] += z * e; } }
  // 当たりに押されて伸びすぎた縦糸を戻す（伸び率の制限。勢いにはしない）
  tame() {
    const { C, R, p, q, el, o, slide } = this, W = this.open ? C - 1 : C, M = o.taut; slide.fill(0);
    for (let r = 1; r < R; r++) { const k0 = (r - 1) * (W + C) + W; for (let c = 0; c < C; c++) { const b = (c + r * C) * 3, a = b - C * 3, L = el[k0 + c] * M, x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], d = x * x + y * y + z * z; if (d <= L * L) continue; slide[c + r * C] = o.slip; if (r > 1) slide[c + r * C - C] = o.slip; const s = 1 - L / Math.sqrt(d), u = r > 1 ? s * .45 : 0, w = s * (r > 1 ? .45 : .9); p[a] += x * u; p[a + 1] += y * u; p[a + 2] += z * u; q[a] += x * u; q[a + 1] += y * u; q[a + 2] += z * u; p[b] -= x * w; p[b + 1] -= y * w; p[b + 2] -= z * w; q[b] -= x * w; q[b + 1] -= y * w; q[b + 2] -= z * w; } }
  }
  // 履物のメッシュから、底の厚みの分（下から 5cm）を囲む箱を作る（左足の休み姿勢）
  shoe(geos) {
    let lo = 9; const each = (f) => { for (const g of geos) { const P = g.attributes.position.array; for (let i = 0; i < P.length; i += 3) if (P[i] > .02 && P[i] < .19 && P[i + 1] < .12) f(P[i], P[i + 1], P[i + 2]); } }; each((x, y) => { lo = Math.min(lo, y); }); if (lo > 1) return; const a = [9, 9, 9], b = [-9, -9, -9];
    each((...q) => { if (q[1] < lo + .05) for (let k = 0; k < 3; k++) { a[k] = Math.min(a[k], q[k]); b[k] = Math.max(b[k], q[k]); } }); this.sole = [a.map((x, k) => (x + b[k]) / 2), a.map((x, k) => (b[k] - x) / 2)];
  }
  // 引っかかった列（縦糸が長く伸びたまま）をほどく。両どなりの列の間へ数コマかけて寄せ、その間は体に当てない
  free() {
    const { C, R, p, q, v, g, el, snag, ghost, side, N, o } = this, W = this.open ? C - 1 : C, [lim, wait, time] = o.snag; let any = false; const still = !this.seat && this.loose < .05 && Math.max(...this.bent) < .1 && this.pace < .2;          // pace: 体の速さの、ゆっくり下がる最大値 m/s 
    const off = [], j0 = (R - 1) * C, U = this.up; let n = 0; if (still) for (let c = 0; c < C; c++) { const j = (j0 + c) * 3; n += off[c] = (p[j] - g[j]) * U.x + (p[j + 1] - g[j + 1]) * U.y + (p[j + 2] - g[j + 2]) * U.z > o.catch; } if (n > C * .3) off.length = 0;          // 裾がかかとや履物に掛かったまま（広がっているだけのときは、多くの列がそろって離れる）
    if (this.loose > .8 && !this.seat) { ghost.fill(0); snag.fill(0); return; }          // 正座しきったあとは、折り目の布を動かさない
    for (let c = 0; c < C; c++) {
      if (ghost[c] > 0) { ghost[c]--; any = true; if (!ghost[c]) { snag[c] = -60; for (let r = 1; r < R; r++) side.fill(0, (c + r * C) * 10, (c + r * C) * 10 + 10); for (let k = 0; k < this.mids; k++) if (this.ea[k] % C === c || this.eb[k] % C === c) side.fill(0, (N + k) * 10, (N + k) * 10 + 10); } continue; }
      let bad = false; for (let r = 2; r < R && !bad; r++) { const a = c + (r - 1) * C, b = a + C, k = (r - 1) * (W + C) + W + c, x = p[a * 3] - p[b * 3], y = p[a * 3 + 1] - p[b * 3 + 1], z = p[a * 3 + 2] - p[b * 3 + 2]; bad = x * x + y * y + z * z > (el[k] * lim) ** 2; }
      if (!bad && still && off[c]) bad = true;
      snag[c] = bad ? Math.min(250, snag[c] + 1) : snag[c] < 0 ? snag[c] + 1 : Math.max(0, snag[c] - 1); if (snag[c] > wait) { ghost[c] = time; any = true; }
    }
    if (!any) return; const at = (c) => this.open ? clamp(c, 0, C - 1) : (c + C) % C;
    for (let c = 0; c < C; c++) { if (!ghost[c]) continue; let l = 1, r_ = 1; while (l < 8 && ghost[at(c - l)] && at(c - l) !== at(c - l - 1)) l++; while (r_ < 8 && ghost[at(c + r_)] && at(c + r_) !== at(c + r_ + 1)) r_++; const A = at(c - l), B = at(c + r_), u = l / (l + r_);
      for (let r = 1; r < R; r++) { const j = (c + r * C) * 3, a = (A + r * C) * 3, b = (B + r * C) * 3; for (let k = 0; k < 3; k++) { const t = (p[a + k] + (p[b + k] - p[a + k]) * u - p[j + k]) * .22; p[j + k] += t; q[j + k] += t; v[j + k] = v[a + k] + (v[b + k] - v[a + k]) * u; } } }
  }
  // 糸の長さをそろえる（1 刻みに 1 回）
  solve(ih2) {
    const { p, q, ea, eb, el, ec, ew, M, C, N, reach, o } = this, pr = o.press, sit = this.loose * o.sit, wide = this.wide, H = this.M1[4], F = this.floor, U = this.up, tall = (H[12] + H[4] - F.x) * U.x + (H[13] + H[5] - F.y) * U.y + (H[14] + H[6] - F.z) * U.z, K = this.whole ? 0 : (this.keep || 0) * o.keep[0], cone = this.whole ? 0 : o.cone * (1 - smooth(.35, .9, Math.max(this.bent[0], this.bent[1]))) * smooth(.78, .90, tall);          // 腰が低いとき（座る・ひざをつく）は使わない
    for (let k = 0; k < M; k++) {
      const a = ea[k], b = eb[k], i = a * 3, j = b * 3, wa = a < C ? 0 : 1, wb = b < C ? 0 : 1, x = p[i] - p[j], y = p[i + 1] - p[j + 1], z = p[i + 2] - p[j + 2], l = Math.sqrt(x * x + y * y + z * z); if (l < 1e-9 || !(wa + wb)) continue;
      const L = el[k]; let s; if (l < L) s = (L - l) / l / (wa + wb + (ec[k] < pr ? pr : ec[k]) * ih2); else { const T = L * (1 + Math.max(sit, wide * this.lowr[b]) * ew[k]); if (l < T) continue; s = (T - l) / l / (wa + wb + ec[k] * ih2); } if (wa) { p[i] += x * s; p[i + 1] += y * s; p[i + 2] += z * s; } if (wb) { p[j] -= x * s; p[j + 1] -= y * s; p[j + 2] -= z * s; }
    }
    // 上げたももに載っている列は、下へ引かない（引くと、布がももを通り抜ける）
    const free = this.freed ||= new Float64Array(C); if (K || cone) { const [b0, b1] = this.bent.map((x) => smooth(o.raise[0], o.raise[1], x)); for (let c = 0; c < C; c++) { const [f, l] = this.face[c]; free[c] = 1 - Math.max(b0 * smooth(-.45, .15, l), b1 * smooth(-.45, .15, -l)) * smooth(-.35, .25, f); } }
    for (let i = C; i < N; i++) { const j = i * 3, a = (i % C) * 3, x = p[j] - p[a], y = p[j + 1] - p[a + 1], z = p[j + 2] - p[a + 2], L = reach[i] * o.stretch, d = x * x + y * y + z * z; if (d > L * L) { const s = L / Math.sqrt(d); p[j] = p[a] + x * s; p[j + 1] = p[a + 1] + y * s; p[j + 2] = p[a + 2] + z * s; }
      const fr = free[i % C]; if (K && fr > .02) { const h = (p[j] - p[a]) * U.x + (p[j + 1] - p[a + 1]) * U.y + (p[j + 2] - p[a + 2]) * U.z + reach[i] * K; if (h > 0) { const k = h * .5 * fr; p[j] -= U.x * k; p[j + 1] -= U.y * k; p[j + 2] -= U.z * k; q[j] -= U.x * k; q[j + 1] -= U.y * k; q[j + 2] -= U.z * k; } }
      if (cone && fr > .02) { const h = (p[j] - p[a]) * H[4] + (p[j + 1] - p[a + 1]) * H[5] + (p[j + 2] - p[a + 2]) * H[6] + reach[i] * cone; if (h > 0) { const k = h * .25 * fr; p[j] -= H[4] * k; p[j + 1] -= H[5] * k; p[j + 2] -= H[6] * k; } } }
  }
  // 体と地面。点だけでなく、糸のまん中も見る（ひざの角が網目を突き抜けないように）
  contact(mat, U, X, Y, Z, s) {
    const { p, q, m, C, N, ea, eb, touch, o, mask: mk } = this, c = _c;
    if (s & 1) for (let k = 0; k < this.mids; k++) {
      const a = ea[k], b = eb[k], i = a * 3, j = b * 3; if (a < C || !mk[N + k] || (this.flat[a] && this.flat[b]) || this.ghost[a % C] || this.ghost[b % C]) continue; c[0] = (p[i] + p[j]) / 2; c[1] = (p[i + 1] + p[j + 1]) / 2; c[2] = (p[i + 2] + p[j + 2]) / 2; const x = c[0], y = c[1], z = c[2]; if (!this.body(c, 0, (m[a] + m[b]) / 2, mat, N + k, mk[N + k])) continue;
      const dx = c[0] - x, dy = c[1] - y, dz = c[2] - z, l = Math.sqrt(dx * dx + dy * dy + dz * dz); if (l < 1e-9) continue; for (const w of [i, j]) { p[w] += dx; p[w + 1] += dy; p[w + 2] += dz; this.quiet(w, dx / l, dy / l, dz / l); }
    }
    for (let i = C; i < N; i++) {
      const j = i * 3, d = (p[j] - X) * U.x + (p[j + 1] - Y) * U.y + (p[j + 2] - Z) * U.z - o.floor; if (d < 0) { p[j] -= U.x * d; p[j + 1] -= U.y * d; p[j + 2] -= U.z * d; p[j] += (q[j] - p[j]) * o.grip; p[j + 2] += (q[j + 2] - p[j + 2]) * o.grip; touch[i] |= 2; }
      if (mk[i] & 32 && this.foot(p, j, m[i], mat)) touch[i] |= 1;          // 足 → 体の順。逆にすると、座りこむ瞬間に、かかとが布をお尻の中へ押しこむ
      const under = this.flat[i] = this.ghost[i % C] ? 1 : this.sat(p, j); if (under) touch[i] |= 1;
      const x = p[j], y = p[j + 1], z = p[j + 2]; if (!under && mk[i] & 31 && this.body(p, j, m[i], mat, i, mk[i])) { touch[i] |= 1; const dx = p[j] - x, dy = p[j + 1] - y, dz = p[j + 2] - z, l = Math.sqrt(dx * dx + dy * dy + dz * dz); if (l > 1e-9) this.quiet(j, dx / l, dy / l, dz / l); }
      const T = this.seat; if (T) {                                       // 腰掛けている座面。体の下に敷いた所は少し沈んでよい。前の縁では、縁の前へ垂らす
        const x = p[j] - T.x, z = p[j + 2] - T.z, a = x * T.c - z * T.s, b = x * T.s + z * T.c, up = T.top + (touch[i] & 1 ? -.014 : .005) - p[j + 1], fr = T.d - b, D = this.slide[i], back = up > fr && D && up < .09 && fr < .05;          // back: 縁の外へ出て、上の布に引かれている所。縁の上へ少しずつ戻す
        if (up > 0 && up < .46 && fr > 0 && b > -T.d && a < T.w && a > -T.w) { if (back) { const k = Math.min(up, o.cross); p[j + 1] += k; this.quiet(j, 0, 1, 0); } else if (up < fr) { const g = touch[i] & 1 ? o.pin : o.grip * (1 - D); p[j + 1] += up; this.quiet(j, 0, 1, 0); p[j] += (q[j] - p[j]) * g; p[j + 2] += (q[j + 2] - p[j + 2]) * g; } else { p[j] += T.s * fr; p[j + 2] += T.c * fr; this.quiet(j, T.s, 0, T.c); } }
      }
      if (mk[i] & 64) for (const L of this.press) {
        const ux = L[3] - L[0], uy = L[4] - L[1], uz = L[5] - L[2], t = clamp(((p[j] - L[0]) * ux + (p[j + 1] - L[1]) * uy + (p[j + 2] - L[2]) * uz) / (ux * ux + uy * uy + uz * uz), -.1, 1.7), x = p[j] - L[0] - ux * t, y = p[j + 1] - L[1] - uy * t, z = p[j + 2] - L[2] - uz * t, h = x * L[6] + y * L[7] + z * L[8]; if (h > o.palm || h < -.09) continue;
        const l2 = x * x + y * y + z * z - h * h, w = l2 < .0025 ? 1 : l2 < .0064 ? (.0064 - l2) / .0039 : 0; if (!w) continue; const k = (o.palm - h) * w; p[j] += L[6] * k; p[j + 1] += L[7] * k; p[j + 2] += L[8] * k; q[j] += (p[j] - q[j]) * .5; q[j + 1] += (p[j + 1] - q[j + 1]) * .5; q[j + 2] += (p[j + 2] - q[j + 2]) * .5;
      }
    }
  }
  // 1 コマに 1 回、点ごとに、当たりそうな部位だけを選んでおく（mask のビット。5 番目は足、6 番目は地面）
  broad() {
    const { p, N, C, M0, M1, side: K, o } = this, S = this.sec, F = this.floor, U = this.up; let k = 0;
    this.box ||= S.map((T) => { let r = 0; for (let i = 0; i <= T.n; i++) r = Math.max(r, Math.hypot(Math.abs(T.t[i * 4]) * .15 + T.t[i * 4 + 2], Math.abs(T.t[i * 4 + 1]) + T.t[i * 4 + 3])); let x = 0; for (let i = 0; i <= T.n; i++) x += T.t[i * 4] / (T.n + 1); return [x, T.y0, T.y1, r + .10]; }); this.mask ||= new Uint8Array(N + this.mids);
    const ends = this.ends ||= new Float64Array(5 * 8);
    for (let b = 0; b < 5; b++) { const [x, y0, y1, r] = this.box[b], sx = b === 1 || b === 3 ? -x : x, e = M1[b], f = M0[b], j = b * 8; for (let a = 0; a < 3; a++) { const A = (e[a] * sx + e[4 + a] * y0 + e[12 + a] + f[a] * sx + f[4 + a] * y0 + f[12 + a]) / 2, B = (e[a] * sx + e[4 + a] * y1 + e[12 + a] + f[a] * sx + f[4 + a] * y1 + f[12 + a]) / 2; ends[j + a] = A; ends[j + 3 + a] = B - A; } ends[j + 6] = 1 / (ends[j + 3] ** 2 + ends[j + 4] ** 2 + ends[j + 5] ** 2); ends[j + 7] = (r + .05) ** 2; }
    for (let i = C; i < N; i++) {
      const q = i * 3, X = p[q], Y = p[q + 1], Z = p[q + 2]; let m = 0;
      for (let b = 0; b < 5; b++) { const j = b * 8, x = X - ends[j], y = Y - ends[j + 1], z = Z - ends[j + 2], ux = ends[j + 3], uy = ends[j + 4], uz = ends[j + 5]; let t = (x * ux + y * uy + z * uz) * ends[j + 6]; t = t < 0 ? 0 : t > 1 ? 1 : t; const dx = x - ux * t, dy = y - uy * t, dz = z - uz * t; if (dx * dx + dy * dy + dz * dz < ends[j + 7]) m |= 1 << b; else K[(i * 5 + b) * 2] = K[(i * 5 + b) * 2 + 1] = 0; }
      const h = (X - F.x) * U.x + (Y - F.y) * U.y + (Z - F.z) * U.z; if (h < .30) m |= 32; for (const L of this.press) if ((X - (L[0] + L[3]) / 2) ** 2 + (Y - (L[1] + L[4]) / 2) ** 2 + (Z - (L[2] + L[5]) / 2) ** 2 < .04) m |= 64; this.mask[i] = this.whole ? this.only(i, m) : m;
    }
    for (k = 0; k < this.mids; k++) { const a = this.ea[k], b = this.eb[k], m = (a < C ? 31 : this.mask[a]) | this.mask[b]; this.mask[N + k] = m & 31; for (let c = 0; c < 5; c++) if (!(m & 1 << c)) K[((N + k) * 5 + c) * 2] = K[((N + k) * 5 + c) * 2 + 1] = 0; }
  }
  // 布どうしの近い組。1 コマに 1 回、升目で探す
  near() {
    const { p, rest, N, C, o } = this, r = o.self * 1.6, map = _map, out = this.pairs || (this.pairs = []); map.clear(); out.length = 0; if (!o.self) return out; const key = (x, y, z) => (x * 73856093) ^ (y * 19349663) ^ (z * 83492791);
    for (let i = C; i < N; i++) {
      const j = i * 3, x = Math.floor(p[j] / r), y = Math.floor(p[j + 1] / r), z = Math.floor(p[j + 2] / r);
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) { const L = map.get(key(x + a, y + b, z + c)); if (L) for (const k of L) { const l = k * 3; if ((p[j] - p[l]) ** 2 + (p[j + 1] - p[l + 1]) ** 2 + (p[j + 2] - p[l + 2]) ** 2 < r * r && (rest[j] - rest[l]) ** 2 + (rest[j + 1] - rest[l + 1]) ** 2 + (rest[j + 2] - rest[l + 2]) ** 2 > r * r * 2.5) out.push(i, k); } }
      const k = key(x, y, z), L = map.get(k); if (L) L.push(i); else map.set(k, [i]);
    }
    return out;
  }
  // 見せる位置。ゆっくりした小さな震えだけをならす（速い動きは遅らせない。Casiez ほか 2012, 1€ Filter の考え方）
  // ひざに置いた手は、布を上から押さえる。手の下面より上にある布を、太ももの側へ下ろす
  palms(M1) {
    const L = this.press ||= []; L.length = 0; if (!this.hands || this.loose < .15) return;
    for (const { bone, a, b } of this.hands) {
      const e = this.get(bone).elements, f = (P) => [0, 1, 2].map((k) => e[k] * P[0] + e[4 + k] * P[1] + e[8 + k] * P[2] + e[12 + k]), A = f(a), B = f(b), C = A.map((x, k) => (x + B[k]) / 2); let best = null;
      for (const i of [0, 1]) { const m = M1[i], T = this.sec[i], s = i ? -.08 : .08, p = [0, 1, 2].map((k) => m[k] * s + m[4 + k] * T.y1 + m[12 + k]), u = [0, 1, 2].map((k) => m[4 + k] * (T.y0 - T.y1)), t = clamp(((C[0] - p[0]) * u[0] + (C[1] - p[1]) * u[1] + (C[2] - p[2]) * u[2]) / (u[0] ** 2 + u[1] ** 2 + u[2] ** 2), 0, 1), d = p.map((x, k) => x + u[k] * t - C[k]), l = Math.hypot(...d); if (!best || l < best.l) best = { l, d: d.map((x) => x / l) }; }
      if (best.l < .17) L.push([...A, ...B, ...best.d]);
    }
  }
  still(dt, H, jump) {
    const { p, N } = this, [k0, a, b] = this.o.still, y = this.shown ||= new Float64Array(N * 3), L = this.seen ||= [0, 0, 0]; if (jump > .6 || !this.shown_) { y.set(p); this.shown_ = true; L[0] = H[12]; L[1] = H[13]; L[2] = H[14]; return; }
    const dx = H[12] - L[0], dy = H[13] - L[1], dz = H[14] - L[2]; L[0] = H[12]; L[1] = H[13]; L[2] = H[14]; if (!(dt > 0)) return;
    for (let i = 0; i < N * 3; i += 3) {
      const X = y[i] + dx, Y = y[i + 1] + dy, Z = y[i + 2] + dz, x = p[i] - X, u = p[i + 1] - Y, z = p[i + 2] - Z, k = 1 - Math.pow(1 - Math.min(.999, k0 + (1 - k0) * smooth(a, b, Math.sqrt(x * x + u * u + z * z))), dt * 60); y[i] = X + x * k; y[i + 1] = Y + u * k; y[i + 2] = Z + z * k;
    }
  }
  // ひだの深さ。布の長さ（ひだに沿った弧）は変わらないので、幅が広がった所は浅く、縮んだ所は深くなる。pleat: 仕立てたときの、弧の長さ / 幅
  pleats(p) {
    const { C, R, N, open, rest } = this, A = this.o.pleat; if (!A) return null; const K = this.fold_ ||= new Float32Array(N).fill(1), T = this.tmp_ ||= new Float32Array(N), D = this.wide0 ||= Float32Array.from({ length: N }, (_, i) => { const [a, b] = this.beside(i); return Math.hypot(rest[a] - rest[b], rest[a + 1] - rest[b + 1], rest[a + 2] - rest[b + 2]) || 1; }), A2 = A * A;
    for (let i = 0; i < N; i++) { const [a, b] = this.beside(i), w = clamp(Math.hypot(p[a] - p[b], p[a + 1] - p[b + 1], p[a + 2] - p[b + 2]) / D[i], .6, A); T[i] = 1 + (clamp(Math.sqrt((A2 - w * w) / (A2 - 1)), this.o.crisp[0], this.o.crisp[1]) - 1) * smooth(0, .3, Math.floor(i / C) / (R - 1)); }
    for (let i = 0; i < N; i++) { const c = i % C, l = open ? Math.max(c - 1, 0) : (c + C - 1) % C, r = open ? Math.min(c + 1, C - 1) : (c + 1) % C; K[i] += ((T[i] * 2 + T[i - c + l] + T[i - c + r]) / 4 - K[i]) * .35; } return K;
  }
  beside(i) { const { C, open } = this, c = i % C, o = i - c; return [(o + (open ? Math.max(c - 1, 0) : (c + C - 1) % C)) * 3, (o + (open ? Math.min(c + 1, C - 1) : (c + 1) % C)) * 3]; }
  write() {
    const { F, N, C, shown: p } = this, fold = this.pleats(p); this.frames(p, F); this.frames0 ||= this.F0;
    for (let i = 0; i < N; i++) {
      const e = this.bones[i].matrixWorld.elements, f = i * 9, j = i * 3; let A = F, k = f;
      if (i < C) { const B = this.F0, H = this.turn(i); A = _f; k = 0; for (let a = 0; a < 3; a++) { const x = B[f + a * 3], y = B[f + a * 3 + 1], z = B[f + a * 3 + 2]; A[a * 3] = H[0] * x + H[4] * y + H[8] * z; A[a * 3 + 1] = H[1] * x + H[5] * y + H[9] * z; A[a * 3 + 2] = H[2] * x + H[6] * y + H[10] * z; } }          // いちばん上の列は腰にぴったり付く
      e[0] = A[k]; e[1] = A[k + 1]; e[2] = A[k + 2]; e[3] = 0; e[4] = A[k + 3]; e[5] = A[k + 4]; e[6] = A[k + 5]; e[7] = 0; const h = fold ? fold[i] : 1; e[8] = A[k + 6] * h; e[9] = A[k + 7] * h; e[10] = A[k + 8] * h; e[11] = 0; e[12] = p[j]; e[13] = p[j + 1]; e[14] = p[j + 2]; e[15] = 1;
    }
  }
}
const _c = new Float64Array(3), _r = new Float64Array(3), _f = new Float64Array(9), _map = new Map();
