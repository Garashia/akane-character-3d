// 指のシミュレーション。クリップの指の角度を「目標」として受け取り、人の指の性質を加えて動かす
//   つられる   第 1 関節は第 2 関節に合わせて曲がる。となりの指も少し引っぱられる（薬指と小指はとくに強い）
//   しなる     指ごとのばねと重さで動くので、手を振ると指先が遅れてついてくる。人差し指は速く、薬指と小指は少し遅い
//   ふれる     太もも・座面・着ている服・顔・反対の腕に当たった節はそこで止まり、先の節が表面に沿う。となりの指どうしも重ならない。親指は、相手の指の腹へ届く角度をその場で解く
//   しぐさ     サイン、指折り数え、コインを指の背で転がす、指を鳴らす、指先で机をたたくように鳴らす
import * as THREE from 'three';
import { toonMaterial } from './toon.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), clamp = THREE.MathUtils.clamp, damp = THREE.MathUtils.damp, DEG = Math.PI / 180, sm = THREE.MathUtils.smoothstep;

// 数値はここだけ直せばよい。並びは [人差し指, 中指, 薬指, 小指]
export const FINGER = {
  dip: [.77, .75, .75, .57],                       // 第 1 関節の角度 ÷ 第 2 関節の角度（実測の傾き）
  drag: [[1, 2, .07], [2, 3, .15], [3, 4, .22], [1, 3, .02], [2, 4, .05]],   // [指, 指, つられる割合]。1 = 人差し指
  freq: [8.5, 7.6, 6.6, 7.0], thumb: 7.5, zeta: .62,                         // ばねの速さ Hz と収まりやすさ
  lag: .42, sway: .010, drift: 2.6,                // 手の回転・移動に遅れる強さ、何もしないときのゆらぎ（度）
  flex: [-18, 92], pip: [-2, 108], spread: 17,     // 動く範囲（度）
  r: [.0080, .0068, .0054],                        // 節の太さ m
  reach: .13, soft: 16, gap: .0012,                         // これより近い物だけ調べる（m）、当たって反る速さ（1/秒）、となりの指と重なってよい量（皮膚がつぶれる分）
  coin: { r: .0125, thick: .0019, sec: .25 },      // コインの半径、厚み、指 1 本ぶん進む秒数
};
const NAME = ['Index', 'Middle', 'Ring', 'Little'], OUT = [-1, -.25, .55, 1];
const O = [4, 6, 0], F = [80, 96, 0];               // [付け根, 第 2 関節, 広げる]（度）。伸ばす・握る
// 親指 to: [指, 節 0〜2, どちら側 -1 = 腹 / 1 = 背, 節の中の位置]。そこへ親指の腹を届かせる。rest: [向かい合わせ, 開き, 曲げ 3 つ]
export const SIGNS = {
  open: { f: [[0, 4, 7], [0, 4, 3], [0, 5, 5], [-2, 7, 9]], thumb: { rest: [-4, 16, 2, 0, 0] } },
  peace: { f: [[2, 4, 11], [3, 4, -9], F, F], thumb: { to: ['Ring', 1, 1, .4] } },
  ok: { f: [[50, 46, 0], [2, 8, 3], [-4, 8, 6], [-10, 8, 10]], thumb: { to: ['Index', 2, -1, .55] } },
  fox: { f: [[-4, 4, 4], [62, 26, 0], [62, 26, 0], [-8, 5, 6]], thumb: { to: ['Middle', 2, -1, .6] } },
  point: { f: [[0, 3, 0], F, F, F], thumb: { to: ['Middle', 1, 1, .4] } },
  heart: { f: [[34, 34, 0], F, F, F], thumb: { to: ['Index', 1, -1, .62] } },
  fist: { f: [F, F, F, F], thumb: { to: ['Middle', 1, 1, .3] } },
  pinch: { f: [[52, 40, 0], [50, 52, 0], [66, 88, 0], [68, 90, 0]], thumb: { to: ['Middle', 2, -1, .5] } },
};
// しぐさ。arm: 腕の動き（anim.py のクリップ）、sec: 長さ、turn: 手首をひねって見せる角度（度。+ で親指側が手前）
export const TRICKS = [
  { id: 'peace', label: 'ピース', icon: '✌️', arm: 'Sign', sec: 3.2, face: 'smile' }, { id: 'fox', label: 'きつね', icon: '🦊', arm: 'Sign', sec: 3.8, turn: 14, face: 'normal' },
  { id: 'ok', label: 'OK', icon: '👌', arm: 'Sign', sec: 3.0, turn: 52, face: 'smile' }, { id: 'heart', label: '指ハート', icon: '🫰', arm: 'Sign', sec: 3.0, turn: 40, face: 'smile' },
  { id: 'count', label: '指折り', icon: '🖐️', arm: 'Sign', sec: 6.4, face: 'normal' }, { id: 'ripple', label: '指の波', icon: '🌊', arm: 'Sign', sec: 5.2, face: 'normal' },
  { id: 'snap', label: 'ぱちん', icon: '🎵', arm: 'Snap', sec: 1.4, face: 'normal' }, { id: 'coin', label: 'コイン', icon: '🪙', arm: 'Coin', sec: 8.4, face: 'normal' },
];

export class Fingers {
  constructor(ch, info) {
    this.ch = ch; const W = (a) => V(a[0], a[2], -a[1]), ax = Object.fromEntries(Object.entries(info.hand).map(([k, a]) => [k, W(a)])), sk = ch.skins[0].skeleton, by = Object.fromEntries(info.bones.map((b) => [b.n, b]));
    const bind = (n) => { const m = sk.boneInverses[sk.bones.indexOf(ch.bones[n])].clone().invert(), p = V(), q = Q(); m.decompose(p, q, V()); return { p, q }; };
    this.hands = ['L', 'R'].map((s) => {
      const k = s === 'L' ? 1 : -1, A = (v) => k > 0 ? v.clone() : V(v.x, -v.y, -v.z), dir = (v) => V(v.x * k, v.y, v.z);           // 鏡像の回転軸は、逆向きに回る
      const hand = ch.bones['Hand_' + s], hb = bind('Hand_' + s), h = { s, k, bone: hand, inv: sk.boneInverses[sk.bones.indexOf(hand)], flex: A(ax.flex), side: A(ax.side), along: dir(ax.along), roll: A(ax.along), tax: A(ax.thumb), back: dir(ax.side), q0: null, w0: V(), p0: V(), v0: V(), hot: 0 };
      const chain = (f) => [1, 2, 3].map((i) => { const n = f + i + '_' + s, b = ch.bones[n], r = bind(n), up = i === 1 ? hb : bind(f + (i - 1) + '_' + s); return { b, pre: up.q.clone().invert(), post: r.q.clone(), preI: up.q.clone(), postI: r.q.clone().invert(), h: r.p.clone(), t: W(by[n].t) }; });
      h.f = NAME.map((n, i) => ({ n, i, j: chain(n), x: new Float64Array(4), v: new Float64Array(4), g: new Float64Array(4), R: [Q(), Q(), Q()], P: [V(), V(), V(), V()] }));
      h.t = { n: 'Thumb', j: chain('Thumb'), x: new Float64Array(5), v: new Float64Array(5), g: new Float64Array(5), hold: 0, R: [Q(), Q(), Q()], P: [V(), V(), V(), V()] };
      h.palm = h.back.clone().negate(); h.tpalm = h.tax.clone().cross(h.t.j[2].t.clone().sub(h.t.j[1].h).normalize()); return h;
    });
    this.trick = null; this.t = 0; this.time = 0; this.mix = 0; this.rub = 6; this.coin = null; this.tap = 0; this.w = 0;
  }
  // しぐさを始める。腕の動きは character.js 側で再生する
  start(id) { this.trick = TRICKS.find((x) => x.id === id) || null; this.t = 0; this.snapped = false; }
  end() { this.trick = null; }

  // ---- 角度 → 節の位置（手の休み姿勢の座標）
  fk(h, f) {
    const { j, x, R, P } = f, a = F1, b = F2;
    R[0].setFromAxisAngle(h.side, x[3]).multiply(a.setFromAxisAngle(h.flex, x[0])); R[1].copy(R[0]).multiply(a.setFromAxisAngle(h.flex, x[1])); R[2].copy(R[1]).multiply(a.setFromAxisAngle(h.flex, x[2]));
    P[0].copy(j[0].h); for (let i = 0; i < 3; i++) P[i + 1].copy(b.copy(j[i].t).sub(j[i].h)).applyQuaternion(R[i]).add(P[i]); return P;
  }
  tk(h, x = h.t.x) {
    const { j, R, P } = h.t, a = F1, b = F2;
    R[0].setFromAxisAngle(h.roll, x[0]).multiply(a.setFromAxisAngle(h.side, -x[1])).multiply(a.setFromAxisAngle(h.tax, x[2])); R[1].copy(R[0]).multiply(a.setFromAxisAngle(h.tax, x[3])); R[2].copy(R[1]).multiply(a.setFromAxisAngle(h.tax, x[4]));
    P[0].copy(j[0].h); for (let i = 0; i < 3; i++) P[i + 1].copy(b.copy(j[i].t).sub(j[i].h)).applyQuaternion(R[i]).add(P[i]); return P;
  }
  pad(h, out) { const { P, R } = h.t; return out.copy(P[2]).lerp(P[3], .62).add(F2.copy(h.tpalm).applyQuaternion(R[2]).multiplyScalar(.0068)); }          // 親指の腹
  on(h, f, seg, side, u, out) { this.fk(h, f); return out.copy(f.P[seg]).lerp(f.P[seg + 1], u).add(F2.copy(h.back).applyQuaternion(f.R[seg]).multiplyScalar(side * (FINGER.r[seg] + .001))); }   // 指の表面の点

  // 親指の腹を p へ届かせる角度を、少しずつ近づけて求める（減衰つき最小二乗）
  reach(h, p, x) {
    const c = [.5, .3, .35, .3, .3], e = V(), d = V(), J = []; for (let it = 0; it < 5; it++) {
      this.tk(h, x); this.pad(h, e); d.copy(p).sub(e); if (d.lengthSq() < 1e-7) break; const E = e.clone();
      for (let i = 0; i < 5; i++) { x[i] += .01; this.tk(h, x); J[i] = this.pad(h, V()).sub(E).multiplyScalar(100 * c[i]); x[i] -= .01; }
      const A = new THREE.Matrix3(), m = [0, 0, 0, 0, 0, 0, 0, 0, 0]; for (const v of J) { const a = [v.x, v.y, v.z]; for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) m[r * 3 + q] += a[r] * a[q]; } m[0] += 4e-6; m[4] += 4e-6; m[8] += 4e-6; A.set(...m).invert(); d.applyMatrix3(A);
      for (let i = 0; i < 5; i++) x[i] = clamp(x[i] + clamp(J[i].dot(d) * c[i], -.35, .35), TL[i][0] * DEG, TL[i][1] * DEG);
    }
    return x;
  }

  // ---- 目標の角度を決める
  // クリップの指の角度を読む
  read(h) {
    for (const f of h.f) for (let i = 0; i < 3; i++) { const j = f.j[i], r = F1.copy(j.preI).multiply(j.b.quaternion).multiply(j.postI), t = (a) => 2 * Math.atan2((r.x * a.x + r.y * a.y + r.z * a.z) * (r.w < 0 ? -1 : 1), Math.abs(r.w)); f.g[i] = t(h.flex); if (!i) f.g[3] = t(h.side); }
    const t = h.t; t.g[0] = t.g[1] = 0; t.j.forEach((j, i) => { const r = F1.copy(j.preI).multiply(j.b.quaternion).multiply(j.postI); t.g[2 + i] = 2 * Math.atan2((r.x * h.tax.x + r.y * h.tax.y + r.z * h.tax.z) * (r.w < 0 ? -1 : 1), Math.abs(r.w)); }); t.to = null;
  }
  // サイン a と b を u で混ぜて目標にする。w: 今の目標からの寄せ方
  sign(h, a, b = a, u = 0, w = 1) {
    const L = THREE.MathUtils.lerp; h.f.forEach((f, i) => { const p = SIGNS[a].f[i], q = SIGNS[b].f[i], m = L(p[0], q[0], u) * DEG, k = L(p[1], q[1], u) * DEG, s = L(p[2], q[2], u) * DEG * Math.sign(OUT[i]) * h.k * h.k; f.g[0] = L(f.g[0], m, w); f.g[1] = L(f.g[1], k, w); f.g[2] = L(f.g[2], k * FINGER.dip[i], w); f.g[3] = L(f.g[3], s, w); });
    const T = SIGNS[u < .5 ? a : b].thumb; if (T.to) h.t.to = [T.to, w * Math.abs(1 - 2 * Math.min(u, 1 - u) * 1.0)]; else for (let i = 0; i < 5; i++) h.t.g[i] = L(h.t.g[i], T.rest[i] * DEG, w);
  }
  each(h, i, m, p, w = 1) { const f = h.f[i], L = THREE.MathUtils.lerp; f.g[0] = L(f.g[0], m * DEG, w); f.g[1] = L(f.g[1], p * DEG, w); f.g[2] = L(f.g[2], p * FINGER.dip[i] * DEG, w); }

  tricks(h, dt) {
    const k = this.trick; if (!k || h.s !== 'R') return; const t = this.t, w = sm(t, .10, .34) * (1 - sm(t, k.sec - .42, k.sec - .12));
    if (k.id === 'count') {                                   // 親指から順に折り、小指から順に開く（日本の数え方）
      const n = (t - .75) / .5; this.sign(h, 'open', 'open', 0, w); const fold = (i) => sm(n, i, i + .55) - sm(n, 9 - i, 9.55 - i); for (let i = 0; i < 4; i++) { const c = fold(i + 1); this.each(h, i, 4 + 78 * c, 6 + 90 * c, w); }
      const c = fold(0); h.t.fold = c; if (c > .01) h.t.to = [n < 5 ? ['Ring', 0, -1, .1] : ['Ring', 0, -1, .1], c * w];
    } else if (k.id === 'ripple') {                           // 小指から人差し指へ、折れる波が 3 回通る。最後に扇のように開く
      this.sign(h, 'open', 'open', 0, w); const n = (t - .5) / 1.35; for (let i = 0; i < 4; i++) { const u = clamp((n % 1) * 1.55 - (3 - i) * .16, 0, 1), c = n < 0 || n > 3 ? 0 : .5 - .5 * Math.cos(2 * Math.PI * u); this.each(h, i, 2 + 76 * c, 6 + 84 * c, w); }
    } else if (k.id === 'snap') {
      const c = t < .60 ? 0 : sm(t, .60, .635); this.sign(h, 'pinch', 'pinch', 0, w); if (c) { this.each(h, 1, 50 + 32 * c, 52 + 48 * c, w); h.t.to = [['Index', 1, -1, .5], w]; }
      if (t > .62 && !this.snapped) { this.snapped = true; this.onsnap?.(this.at(h, 1, V())); }
    } else if (k.id === 'coin') this.roll(h, t, w); else this.sign(h, k.id, k.id, 0, w);
  }
  at(h, i, out) { this.fk(h, h.f[i]); return this.world(h, out.copy(h.f[i].P[3])); }
  world(h, p) { return p.applyMatrix4(h.inv).applyMatrix4(h.bone.matrixWorld); }

  // コインを指の背で転がす。人差し指 → 小指へ 1 本ずつ裏返りながら渡り、手のひら側を親指が人差し指まで運んで戻す
  roll(h, t, w) {
    const C = FINGER.coin, T = 3 * C.sec + 1.0, u = Math.max(0, t - .55) % T, n = u / C.sec; h.t.to = null; for (let i = 0; i < 4; i++) {      // n: 今どの指の上か（0 = 人差し指）
      const up = (x) => Math.exp(-(x * x) / .10), lift = -15 * up(n - (i - .45)) + 17 * up(n - (i + .55)); this.each(h, i, 30 + lift * (n < 3.7 ? 1 : 0), 46, w); }
    h.f.forEach((f, i) => { f.g[3] *= 1 - w; }); this.coinU = [u, w];
  }
  placeCoin(h) {
    const C = FINGER.coin, k = this.trick; if (!k || k.id !== 'coin' || !this.coinU) { if (this.coin) this.coin.visible = false; return; }
    if (!this.coin) { const g = new THREE.CylinderGeometry(C.r, C.r, C.thick, 28).toNonIndexed(), rim = new THREE.CylinderGeometry(C.r * 1.09, C.r * 1.09, C.thick * 1.9, 28), m = this.coin = new THREE.Group(); m.add(new THREE.Mesh(g, new THREE.MeshToonMaterial({ color: '#f1c15a', emissive: '#6b4312', emissiveIntensity: .35 })), new THREE.Mesh(rim, new THREE.MeshBasicMaterial({ color: '#7a4a2a', side: THREE.BackSide }))); this.ch.root.parent.add(m); }
    const [u, w] = this.coinU, c = this.coin, top = (i, s = 1) => { const f = h.f[clamp(i, 0, 3)]; this.fk(h, f); return V().copy(f.P[0]).lerp(f.P[1], .78).add(V().copy(h.back).applyQuaternion(f.R[0]).multiplyScalar(s * (FINGER.r[0] + C.thick * .8))); }, n = u / C.sec, along = V().copy(h.along).applyQuaternion(h.f[1].R[0]);
    const p = V(), N = V(), flip = (a, b, x) => { const e = x * x * (3 - 2 * x), ph = Math.PI * e, mid = a.clone().add(b).multiplyScalar(.5), half = b.clone().sub(a).multiplyScalar(.5), up = half.clone().cross(along).normalize(); if (up.dot(h.back) < 0) up.negate(); p.copy(mid).addScaledVector(half, -Math.cos(ph)).addScaledVector(up, Math.sin(ph) * C.r * .8); N.copy(up).applyAxisAngle(along, (half.clone().cross(up).dot(along) > 0 ? -1 : 1) * ph); };
    if (n < 3) { const i = Math.floor(n); flip(top(i), top(i + 1), sm(n - i, .12, .95)); }
    else { const x = (u - 3 * C.sec) / 1.0, a = top(3), b = top(3, -1), d = top(0, -1), e = top(0), out = b.clone().sub(d).normalize(); b.addScaledVector(h.palm, .010); d.addScaledVector(h.palm, .012);                                           // 小指の外をまわって手のひら側へ → 親指が運ぶ → 人差し指の横から上へ
      if (x < .28) { const v = sm(x, 0, .28) * Math.PI; p.copy(a).lerp(b, .5 - .5 * Math.cos(v)).addScaledVector(out, Math.sin(v) * .016); N.copy(h.back).applyAxisAngle(along, v * (out.clone().cross(h.back).dot(along) > 0 ? 1 : -1)); }
      else if (x < .74) { const v = sm(x, .28, .74); p.copy(b).lerp(d, v); N.copy(h.palm); } else { const v = sm(x, .74, 1) * Math.PI; p.copy(d).lerp(e, .5 - .5 * Math.cos(v)).addScaledVector(out, -Math.sin(v) * .017); N.copy(h.palm).applyAxisAngle(along, v * (out.clone().cross(h.back).dot(along) > 0 ? 1 : -1)); }
      if (x > .10) h.t.aim = { p: p.clone().addScaledVector(h.palm, .003), w: w * sm(x, .10, .30) }; }
    if (n < 3) h.t.aim = { p: top(0, -1).addScaledVector(h.palm, .014), w: w * (1 - .6 * sm(n, .1, .5) + .3 * sm(n, 2, 3)) };
    c.visible = w > .05; c.scale.setScalar(clamp(w * 1.6, .01, 1)); this.world(h, c.position.copy(p)); N.normalize().transformDirection(F4.copy(h.bone.matrixWorld).multiply(h.inv)); c.quaternion.setFromUnitVectors(F2.set(0, 1, 0), N);
  }

  // ---- ふれる。面の下へ入らない範囲で、節を順に曲げて沿わせる
  // things: { a, b, r: [太い所, 細くなり始める位置 0〜1, 先の太さ] } の太い線（世界座標）か { y } の水平面
  touch(h, things, press, dt) {
    const M = F4.copy(h.bone.matrixWorld).multiply(h.inv), I = M.clone().invert(), S = things.map((c) => c.a ? { a: c.a.clone().applyMatrix4(I), b: c.b.clone().applyMatrix4(I), r: c.r } : c.shell ? c : { n: V(0, 1, 0).transformDirection(I), p: V(0, c.y, 0).applyMatrix4(I) }), e = V(), g = V();
    const dist = (p) => { let m = 9; for (const c of S) { if (c.shell) m = Math.min(m, -c.shell.at(g.copy(p).applyMatrix4(M), 0)); else if (c.n) m = Math.min(m, e.copy(p).sub(c.p).dot(c.n)); else { e.copy(c.b).sub(c.a); const u = clamp(g.copy(p).sub(c.a).dot(e) / e.lengthSq(), 0, 1); m = Math.min(m, g.copy(c.a).addScaledVector(e, u).distanceTo(p) - (c.r[0] + (c.r[2] - c.r[0]) * Math.max(0, (u - c.r[1]) / (1 - c.r[1])))); } } return m; };
    for (const f of h.f) { const x0 = f.x, y = f.y ||= new Float64Array(4); y.set(x0); f.x = y;
      for (let k = 0; k < 3; k++) { const lim = k ? FINGER.pip : FINGER.flex, r = FINGER.r[k], want = x0[k] + press * DEG; let lo = Math.max(lim[0] * DEG, -.35), hi = want; const ok = (a) => { y[k] = a; for (let q = k + 1; q < 3; q++) y[q] = 0; this.fk(h, f); if (dist(e2.copy(f.P[k]).lerp(f.P[k + 1], .5)) < r * .9) return false; for (let q = k; q < 3; q++) if (dist(f.P[q + 1]) < FINGER.r[q]) return false; return true; };          // 先の節をまっすぐ伸ばしても入らない角度まで
        if (!ok(hi)) { for (let i = 0; i < 7; i++) { const m = (lo + hi) / 2; ok(m) ? lo = m : hi = m; } y[k] = press || ok(lo) ? lo : x0[k]; f.hit = true; } else y[k] = hi; }
      f.x = x0; if (press) for (let k = 0; k < 3; k++) x0[k] += (y[k] - x0[k]) * h.hot; else for (let k = 0; k < 3; k++) (f.off ||= [0, 0, 0])[k] = damp(f.off[k], clamp(y[k] - x0[k], -.6, .6), FINGER.soft, dt); }
  }

  // となりの指と重ならないように、付け根で開く。指 1 本を 3 本の線分とみなし、いちばん近い所を調べる
  apart(h) {
    const R = FINGER.r, lim = FINGER.spread * DEG * 1.3; for (const f of h.f) this.fk(h, f);
    for (let it = 0; it < 2; it++) for (let i = 0; i < 3; i++) {
      const A = h.f[i], B = h.f[i + 1]; let deep = 0, l = 1, sg = 0;
      for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { if (!a && !b) continue; const d = close(A.P[a], A.P[a + 1], B.P[b], B.P[b + 1], cA, cB), k = R[a] + R[b] - FINGER.gap - d; if (k > deep) { deep = k; const x = cA.clone().sub(A.P[0]), y = cB.clone().sub(B.P[0]); l = Math.max(.02, (x.length() + y.length()) / 2); sg = Math.sign(cT.crossVectors(h.side, x).dot(cB.clone().sub(cA).multiplyScalar(-1))) || (A.x[3] >= B.x[3] ? 1 : -1); } }
      if (!deep) continue; const t = Math.min(deep / l, .22) / 2; A.x[3] = clamp(A.x[3] + sg * t, -lim, lim); B.x[3] = clamp(B.x[3] - sg * t, -lim, lim); this.fk(h, A); this.fk(h, B);
    }
  }
  update(dt) {
    if (dt <= 0) return; this.time += dt; if (this.trick) { this.t += dt; if (this.t > this.trick.sec) { const k = this.trick; this.end(); this.onend?.(k); } }
    const ch = this.ch, c = ch.cur || '', O_ = FINGER, T = this.time, calm = /^(Bow|Think|Sit|Seiza)$/.test(c) ? .35 : 1, still = !c && ch.speed < .3;
    this.rub -= dt; if (this.rub < -1.4) this.rub = 5 + 6 * Math.abs(Math.sin(T * 1.7)); this.tap += dt;
    if (this.trick?.turn) this.twist('R', this.trick.turn * DEG * sm(this.t, .08, .42) * (1 - sm(this.t, this.trick.sec - .45, this.trick.sec - .1)));
    for (const h of this.hands) {
      this.read(h); h.t.aim = null;
      // 何もしていないときの、小さなゆらぎと、親指で人差し指をなでるくせ
      for (const f of h.f) { const a = T * .62 + f.i * .9 + (h.k > 0 ? 0 : 2.1), d = O_.drift * calm * DEG * (.6 * Math.sin(a) + .4 * Math.sin(a * 2.3 + f.i)); f.g[0] += d; f.g[1] += d * .8; f.g[2] += d * .5; }
      if (still && h.k < 0 && this.rub < 0 && !this.trick) { const u = -this.rub / 1.4, e = Math.sin(Math.PI * clamp(u, 0, 1)); this.each(h, 0, 30, 40, e * .8); h.t.to = [['Index', 1, -1, .5 + .4 * Math.sin(u * 18)], e]; }
      // 腰掛けているとき、右手の指で太ももを順にたたく
      if (c === 'Chair' && h.k < 0) { const u = this.tap % 6.5; for (let i = 0; i < 4; i++) { let e = 0; for (const s of [0, .52, 1.04]) e += Math.exp(-(((u - 2.2 - s - (3 - i) * .085) / .055) ** 2)); h.f[i].g[0] -= 17 * DEG * e; h.f[i].tap = e; } }
      if (c === 'ChairWarm') for (const f of h.f) f.g[0] += 5 * DEG * Math.sin(T * 3.1 + f.i * .8);
      this.tricks(h, dt);
      // となりの指につられる
      const g = h.f.map((f) => [f.g[0], f.g[1]]); for (const [a, b, k] of O_.drag) for (const q of [0, 1]) { const d = (g[b - 1][q] - g[a - 1][q]) * k; h.f[a - 1].g[q] += d * .6; h.f[b - 1].g[q] -= d; }
      // 手の動きに遅れる。手の回る速さと進む速さの変わり方を、指の付け根への力にする
      const q = h.bone.getWorldQuaternion(F3), p = h.bone.getWorldPosition(e3), wv = h.w1 ||= V(), dv = V(); if (h.q0 && p.distanceTo(h.p0) < .5) { const d = F1.copy(q).multiply(F5.copy(h.q0).invert()), s = d.w < 0 ? -2 : 2; wv.set(d.x, d.y, d.z).multiplyScalar(s / dt); dv.copy(p).sub(h.p0).divideScalar(dt); } else { wv.set(0, 0, 0); h.v0.set(0, 0, 0); } (h.q0 ||= Q()).copy(q); h.p0.copy(p);
      const bq = F5.copy(q).multiply(F1.setFromRotationMatrix(F4.copy(h.inv))), loc = (v) => v.applyQuaternion(F1.copy(bq).invert()), aw = loc(V().copy(wv).sub(h.w0)).clampLength(0, 14), al = loc(V().copy(dv).sub(h.v0)).clampLength(0, 1.6); h.w0.copy(wv); h.v0.copy(dv);
      const kick = clamp(-aw.dot(h.flex) * O_.lag - al.dot(h.palm) / O_.sway * .16, -9, 9), side = clamp(-aw.dot(h.side) * O_.lag * .4, -3, 3), n = Math.max(1, Math.ceil(dt / .006)), s = dt / n;
      for (const f of h.f) { const w = 2 * Math.PI * O_.freq[f.i], z = 2 * O_.zeta * w; f.v[0] += kick; f.v[1] += kick * .6; f.v[2] += kick * .5; f.v[3] += side;
        for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { f.v[k] += (w * w * (f.g[k] - f.x[k]) - z * f.v[k]) * s; f.x[k] += f.v[k] * s; }
        f.x[0] = clamp(f.x[0], O_.flex[0] * DEG, O_.flex[1] * DEG); f.x[1] = clamp(f.x[1], O_.pip[0] * DEG, O_.pip[1] * DEG); f.x[2] = clamp(f.x[2], -.10, 1.45); f.x[3] = clamp(f.x[3], -O_.spread * DEG, O_.spread * DEG) * (1 - .8 * sm(f.x[0], .5, 1.4)); f.hit = false; }
      this.apart(h); const S = this.surfaces(h), N_ = S ? null : this.near(h); h.hot = damp(h.hot, S ? 1 : 0, 9, dt); if (S || N_) this.touch(h, S ? S.list : N_, S ? S.press : 0, dt);
      for (const f of h.f) if (f.off) for (let k = 0; k < 3; k++) { if (!N_) f.off[k] = damp(f.off[k], 0, O_.soft * .5, dt); }
      if (h.s === 'R') this.placeCoin(h);
      // 親指
      const t = h.t, w = 2 * Math.PI * O_.thumb, z = 2 * .8 * w; let aim = t.aim; if (t.to) { const [[fn, seg, sd, u], k] = t.to; aim = { p: this.on(h, h.f[NAME.indexOf(fn)], seg, sd, u, V()), w: k }; }
      const ik = t.ik ||= new Float64Array([.4, .1, .2, .3, .3]); if (aim) { this.reach(h, aim.p, ik); for (let i = 0; i < 5; i++) t.g[i] += (ik[i] - t.g[i]) * aim.w; } else for (let i = 0; i < 5; i++) ik[i] += (t.g[i] - ik[i]) * .2;
      t.v[2] += kick * .3; for (let i = 0; i < n; i++) for (let k = 0; k < 5; k++) { t.v[k] += (w * w * (t.g[k] - t.x[k]) - z * t.v[k]) * s; t.x[k] += t.v[k] * s; } for (let k = 0; k < 5; k++) t.x[k] = clamp(t.x[k], TL[k][0] * DEG, TL[k][1] * DEG);
      if (aim && aim.w > .9 && Math.abs(t.g[0] - t.x[0]) + Math.abs(t.g[3] - t.x[3]) < .12) { t.stick = damp(t.stick || 0, 1, 12, dt); for (let k = 0; k < 5; k++) t.x[k] += (ik[k] - t.x[k]) * t.stick; } else t.stick = 0;            // 届いたら離さない
      this.write(h);
    }
  }
  // 前腕の軸まわりに手をひねる。前腕の半分の骨にも半分だけ分け、手首だけがねじれないようにする
  twist(s, a) {
    const B = this.ch.bones, hand = B['Hand_' + s], half = B['ForeHalf_' + s], ax = hand.getWorldPosition(V()).sub(B['LowerArm_' + s].getWorldPosition(V())).normalize(), turn = (b, q) => { const p = b.parent.getWorldQuaternion(Q()); b.quaternion.premultiply(p.clone().invert().multiply(q).multiply(p)); };
    if (half) turn(half, Q().setFromAxisAngle(ax, a / 2)); turn(hand, Q().setFromAxisAngle(ax, a)); B['LowerArm_' + s].updateMatrixWorld(true);
  }
  // 手を置いている相手。太もも、座面
  surfaces(h) {
    const ch = this.ch, c = ch.cur || '', B = ch.bones, leg = (r0) => ['L', 'R'].map((s) => ({ a: B['UpperLeg_' + s].getWorldPosition(V()), b: B['LowerLeg_' + s].getWorldPosition(V()), r: [.086 + r0, .56, .050 + r0] }));
    if (/^(Chair|Seiza)$/.test(c)) return { list: leg(ch.wear?.now?.h.kneel ? .008 : .002), press: 10 }; if (c === 'ChairLean' && ch.seatTop !== undefined) return { list: [{ y: ch.seatTop + .004 }], press: 6 }; return null;
  }
  // 手の近くにある物: 胴（着ている服の表面）、頭、反対の腕と手のひら、太もも。離れていれば何も返さない
  near(h) {
    const ch = this.ch, W = ch.wear, B = ch.bones, o = h.s === 'L' ? 'R' : 'L', L = [], c = B['Middle1_' + h.s].getWorldPosition(V()), at = (n) => B[n].getWorldPosition(V()), D = FINGER.reach, T = W?.trunk, fat = T ? T.fat[o] : .032;
    if (T) { T.frame(); if (T.at(c, 0) > -D) L.push({ shell: T }); if (W.head) { W.head.frame(); if (W.head.at(c, 0) > -D) L.push({ shell: W.head }); } }
    const bar = (a, b, r) => { const e = b.clone().sub(a), u = clamp(c.clone().sub(a).dot(e) / e.lengthSq(), 0, 1); if (a.clone().addScaledVector(e, u).distanceTo(c) - r[0] < D) L.push({ a, b, r }); };
    bar(at('UpperArm_' + o), at('LowerArm_' + o), [fat + .003, .7, fat]); bar(at('LowerArm_' + o), at('Hand_' + o), [fat, .3, fat * .85]); bar(at('Hand_' + o), at('Middle1_' + o), [.017, .5, .014]); for (const s of ['L', 'R']) bar(at('UpperLeg_' + s), at('LowerLeg_' + s), [.084, .56, .050]);
    // いま指がすでに入っている物は、手そのものが中にある。指だけ反らせても直らないので外す
    return (h.close = L.filter((k) => { if (k.shell) return k.shell.at(c, 0) < .004; const e = k.b.clone().sub(k.a), u = clamp(c.clone().sub(k.a).dot(e) / e.lengthSq(), 0, 1); return k.a.clone().addScaledVector(e, u).distanceTo(c) > k.r[0] * .9; })).length ? h.close : null;
  }
  write(h) {
    const a = F1, put = (j, r) => j.b.quaternion.copy(j.pre).multiply(r).multiply(j.post);
    for (const f of h.f) { const x = f.x; if (f.off) f.x = [x[0] + f.off[0], x[1] + f.off[1], x[2] + f.off[2], x[3]]; this.fk(h, f); put(f.j[0], f.R[0]); put(f.j[1], a.setFromAxisAngle(h.flex, f.x[1])); put(f.j[2], a.setFromAxisAngle(h.flex, f.x[2])); f.x = x; }
    this.tk(h); const t = h.t; put(t.j[0], t.R[0]); put(t.j[1], a.setFromAxisAngle(h.tax, t.x[3])); put(t.j[2], a.setFromAxisAngle(h.tax, t.x[4])); h.bone.updateMatrixWorld(true);
  }
  reset() { for (const h of this.hands) { h.q0 = null; for (const f of [...h.f, h.t]) { f.v.fill(0); f.off?.fill(0); } } }
}
const TL = [[-14, 78], [-26, 34], [-18, 52], [-12, 66], [-14, 84]];                         // 親指の範囲（度）: 向かい合わせ, 開き, 曲げ 3 つ
// 2 本の線分のいちばん近い点と距離
const close = (a0, a1, b0, b1, A, B) => { const u = sU.copy(a1).sub(a0), v = sV.copy(b1).sub(b0), w = sW.copy(a0).sub(b0), a = u.dot(u), b = u.dot(v), c = v.dot(v), d = u.dot(w), e = v.dot(w), D = a * c - b * b; let s = D > 1e-12 ? clamp((b * e - c * d) / D, 0, 1) : 0, t = c > 1e-12 ? clamp((b * s + e) / c, 0, 1) : 0; s = a > 1e-12 ? clamp((b * t - d) / a, 0, 1) : 0; return A.copy(a0).addScaledVector(u, s).distanceTo(B.copy(b0).addScaledVector(v, t)); };
const cA = V(), cB = V(), cT = V(), sU = V(), sV = V(), sW = V(), F1 = Q(), F2 = V(), F3 = Q(), F4 = new THREE.Matrix4(), F5 = Q(), e2 = V(), e3 = V(); void toonMaterial;
