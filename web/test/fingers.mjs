// 指の検査: しぐさの形が読めるか、関節の範囲、急な飛び、手の動きへの遅れ、腰掛けたときに指が太ももへ沿うか
//   node web/test/fingers.mjs [docs のフォルダ]
import { open } from './page.mjs';
const T = await open(process.argv[2]), p = await T.page('map=studio');
const R = await p.evaluate(async () => {
  const A = __akane, { ch, P, C, D, key } = A, F = ch.fingers, V = P.pos.constructor, deg = 180 / Math.PI, out = { tricks: {} }; const tick = () => { C.tYaw = C.yaw = 0; A.frame(1 / 60); };
  const reset = () => { F.rub = 60; for (const k in key) key[k] = 0; ch.stop(0); A.act.reset(); A.seats.reset(); P.pos.set(0, 0, 4); P.vel.set(0, 0, 0); P.yaw = Math.PI; D.reset(P.yaw); for (let i = 0; i < 90; i++) tick(); };
  const X = (h) => h.f.map((f) => [...f.x].map((a) => a * deg)), thumb = (h) => [...h.t.x].map((a) => a * deg), all = () => F.hands.flatMap((h) => [...X(h).flat(), ...thumb(h)]);
  const film = (sec, f) => { const L = []; let prev = null; for (let i = 0; i < sec * 60; i++) { f?.(i / 60); tick(); const a = all(); L.push({ a, step: prev ? Math.max(...a.map((v, k) => Math.abs(v - prev[k]))) : 0, r: X(F.hands[1]), t: thumb(F.hands[1]), at: F.t }); prev = a; } return L; };
  const range = (L) => { let lo = 1e9, hi = -1e9, bad = 0; for (const f of L) for (const h of [0, 1]) for (let i = 0; i < 4; i++) { const m = f.a[h * 21 + i * 4], q = f.a[h * 21 + i * 4 + 1], d = f.a[h * 21 + i * 4 + 2]; lo = Math.min(lo, m, q, d); hi = Math.max(hi, m, q, d); if (m < -21 || m > 95 || q < -4 || q > 112 || d < -9 || d > 88) bad++; } return { lo, hi, bad }; };
  const padTo = (n, seg) => { const h = F.hands[1], f = h.f[n]; F.tk(h); const a = F.pad(h, new V()); F.fk(h, f); const A_ = f.P[seg].clone(), B_ = f.P[seg + 1].clone().sub(A_), u = Math.max(0, Math.min(1, a.clone().sub(A_).dot(B_) / B_.lengthSq())); return a.distanceTo(A_.addScaledVector(B_, u)) * 1000; };
  const { TRICKS } = A; for (const k of TRICKS) {
    reset(); const base = all(); let snaps = 0, pad = 99, coin = [], old = F.onsnap; F.onsnap = (...a) => { snaps++; old?.(...a); }; A.trick(k.id);
    const mid = k.sec * .55, L = film(k.sec + 1.2, () => { if (F.trick && F.t > mid - .3 && F.t < mid + .3) { if (k.id === 'ok') pad = Math.min(pad, padTo(0, 2)); if (k.id === 'fox') pad = Math.min(pad, padTo(1, 2)); if (k.id === 'heart') pad = Math.min(pad, padTo(0, 1), padTo(0, 2)); } if (k.id === 'coin' && F.trick && F.t > 1 && F.t < k.sec - .7) { const c = F.coin, h = F.hands[1], q = new V(); let m = 9; for (const f of [...h.f, h.t]) { f === h.t ? F.tk(h) : F.fk(h, f); for (let s = 0; s < 3; s++) for (const u of [0, .5, 1]) m = Math.min(m, F.world(h, q.copy(f.P[s]).lerp(f.P[s + 1], u)).distanceTo(c.position)); } coin.push([m * 1000, c.visible, c.position.toArray()]); } });
    F.onsnap = old; const at = L.filter((f) => f.at > mid - .1 && f.at < mid + .1).at(0) || L[Math.round(mid * 60)], end = all(); out.tricks[k.id] = { sec: k.sec, step: Math.max(...L.map((f) => f.step)), ...range(L), mid: at.r.map((x) => x.map(Math.round)), thumb: at.t.map(Math.round), pad, snaps, coin: coin.length ? { far: Math.max(...coin.map((c) => c[0])), seen: coin.every((c) => c[1]) } : null, folded: k.id === 'count' ? L.map((f) => f.r.filter((x) => x[1] > 60).length + (f.t[0] > 35 ? 1 : 0)) : null, waves: k.id === 'ripple' ? [0, 3].map((i) => L.reduce((n, f, j) => n + (j && L[j - 1].r[i][1] < 55 && f.r[i][1] >= 55 ? 1 : 0), 0)) : null, back: Math.max(...end.map((v, i) => Math.abs(v - base[i]))), done: !ch.cur && !F.trick };
  }
  // 立っているとき・歩くとき・腕を振ったとき
  const sway = (L) => { const n = L[0].a.length; let m = 0; for (let i = 0; i < n; i++) { if (i % 21 % 4 || i % 21 >= 16) continue; const v = L.map((f) => f.a[i]); m = Math.max(m, Math.max(...v) - Math.min(...v)); } return m; };
  reset(); let L = film(4); out.idle = { sway: sway(L), step: Math.max(...L.map((f) => f.step)), ...range(L) }; reset(); L = film(3.5, () => { key.u = 1; }).slice(60); out.walk = { sway: sway(L), step: Math.max(...L.map((f) => f.step)), ...range(L) }; reset(); L = film(3.5, () => { key.u = key.run = 1; }).slice(60); out.run = { sway: sway(L), step: Math.max(...L.map((f) => f.step)), ...range(L) };
  L = (reset(), A.emote('Wave'), film(3)); out.wave = { sway: sway(L), step: Math.max(...L.map((f) => f.step)), ...range(L) };
  // 第 1 関節は第 2 関節につられる
  const o = F.hands[1].f.map((f) => f.x[2] / Math.max(f.x[1], .05)); out.dip = o;
  // 腰掛けて、手をももに置く。測った太ももの断面（だ円）の表面からの距離 mm
  await ch.wear.index(); const leg = ch.wear.legs.UpperLeg, thigh = (b, w) => { const q = w.applyMatrix4(ch.wear.skin('UpperLeg_' + b).clone().invert()).multiplyScalar(1000), n = leg.t.length - 1, t = (q.y - leg.z[0]) / (leg.z[1] - leg.z[0]) * n; if (t < 0 || t > n) return null; const i = Math.min(n - 1, t | 0), c = leg.t[i].map((v, k) => v + (leg.t[i + 1][k] - v) * (t - i)), x = (b === 'R' ? -q.x : q.x) - c[0], z = q.z + c[1], r = Math.hypot(x / c[2], z / c[3]); return Math.hypot(x, z) * (1 - 1 / r); };
  reset(); const s = A.W.seats[0]; P.pos.set(s.x + Math.sin(s.yaw) * 1.2, 0, s.z + Math.cos(s.yaw) * 1.2); A.sitHere(); film(5.6); const lap = []; for (let i = 0; i < 60; i++) { tick(); for (const h of F.hands) { const S = F.surfaces(h); if (!S) continue; for (const f of h.f) { F.fk(h, f); for (const seg of [2, 3]) { const m = thigh(h.s, F.world(h, f.P[seg].clone())); if (m !== null) lap.push([h.s + f.n, m]); } } } }
  out.lap = lap.length ? { n: lap.length, lo: Math.min(...lap.map((x) => x[1])), by: Object.entries(Object.groupBy ? Object.groupBy(lap, (x) => x[0]) : {}).map(([k, v]) => [k, Math.min(...v.map((x) => x[1]))]) } : null; out.cur = ch.cur; return out;
});
const K = R.tricks, straight = (x, i, m = 22) => x.mid[i][1] < m, bent = (x, i) => x.mid[i][0] > 45 && x.mid[i][1] > 55;
for (const [k, r] of Object.entries(K)) T.say(r.bad === 0 && r.step < (k === 'snap' ? 75 : 26) && r.done && r.back < 9, `${k.padEnd(6)} 関節 ${r.lo.toFixed(0)}〜${r.hi.toFixed(0)}°  1 コマの変化 最大 ${r.step.toFixed(1)}°  終わると元の手へ戻る（ずれ ${r.back.toFixed(1)}°） ${r.done ? '○' : '×'}`);
T.say(straight(K.peace, 0) && straight(K.peace, 1) && bent(K.peace, 2) && bent(K.peace, 3), `ピース: 人差し指と中指が伸び、薬指と小指が曲がる  ${JSON.stringify(K.peace.mid)}`);
T.say(straight(K.fox, 0) && straight(K.fox, 3) && K.fox.mid[1][0] > 40 && K.fox.mid[2][0] > 40 && K.fox.pad < 12, `きつね: 人差し指と小指が耳、中指と親指の先が合う（${K.fox.pad.toFixed(1)} mm）`);
T.say(K.ok.pad < 12 && [1, 2, 3].every((i) => straight(K.ok, i)), `OK: 親指と人差し指の先が合う（${K.ok.pad.toFixed(1)} mm）、ほかの 3 本は伸びる`); T.say(K.heart.pad < 14 && bent(K.heart, 2) && bent(K.heart, 3), `指ハート: 親指と人差し指が交わる（${K.heart.pad.toFixed(1)} mm）`);
{ const f = K.count.folded, m = Math.max(...f), i = f.indexOf(m), up = f.slice(0, i).every((v, j) => !j || v >= f[j - 1]), dn = f.slice(i).every((v, j, a) => !j || v <= a[j - 1]); T.say(m === 5 && up && dn && f.at(-1) === 0, `指折り: 0 → ${m} 本 → ${f.at(-1)} 本、途中で戻らない ${up && dn ? '○' : '×'}`); }
T.say(K.ripple.waves.every((n) => n === 3), `指の波: 人差し指と小指が ${K.ripple.waves.join('・')} 回曲がる`); T.say(K.snap.snaps === 1, `ぱちん: 音のきっかけ ${K.snap.snaps} 回`); T.say(K.coin.coin.seen && K.coin.coin.far < 32, `コイン: 指から離れる距離 最大 ${K.coin.coin.far.toFixed(0)} mm`);
T.say(R.idle.sway > .3 && R.idle.sway < 6 && R.idle.step < 1.5, `立っているとき ゆらぎ ${R.idle.sway.toFixed(1)}°`); for (const [k, n, a, b] of [['walk', '歩く', .5, 22], ['run', '走る', 1, 40], ['wave', '手をふる', 2, 45]]) T.say(R[k].bad === 0 && R[k].sway >= a && R[k].sway <= b && R[k].step < 14, `${n}とき 指の付け根の動き ${R[k].sway.toFixed(1)}°  1 コマ 最大 ${R[k].step.toFixed(1)}°`);
T.say(R.dip.every((v) => v > .3 && v < 1.6), `第 1 関節 ÷ 第 2 関節 ${R.dip.map((v) => v.toFixed(2)).join(' ')}`); T.say(R.lap && R.lap.lo > 1.5 && R.lap.by.filter((x) => x[1] < 22).length >= 5, `腰掛けた手（${R.cur}）: 指の先 2 つの節の中心と太ももの表面 最小 ${R.lap?.lo.toFixed(1)} mm  ${R.lap?.by.map(([k, v]) => k + ' ' + v.toFixed(0)).join(', ')}`);
// 指どうし、指と体（着ている服の胴、頭）の重なり。薄い服と、いちばん厚いコートで、全部の動きとしぐさを調べる
for (const id of ['casual', 'coat']) {
  const L = await p.evaluate(async (id) => {
    const A = __akane, { ch } = A, w = ch.wear, F = ch.fingers, V = A.P.pos.constructor, R = [.0080, .0068, .0054], out = []; A.act.reset(); A.seats.reset(); await w.set(id); const T = w.trunk;
    const gap = (a0, a1, b0, b1) => { const u = a1.clone().sub(a0), v = b1.clone().sub(b0); let m = 9; for (let i = 0; i <= 8; i++) { const p = a0.clone().addScaledVector(u, i / 8), t = Math.min(1, Math.max(0, p.clone().sub(b0).dot(v) / v.lengthSq())); m = Math.min(m, p.distanceTo(b0.clone().addScaledVector(v, t))); } return m; };
    for (const c of [...Object.keys(ch.act).filter((c) => !/^(Idle|Walk|Run|Dash|Sign|Coin|Snap|Chair.*|Sit|Seiza)$/.test(c)), ...['peace', 'fox', 'ok', 'heart', 'count', 'ripple', 'snap', 'coin'].map((x) => 't:' + x)]) {
      ch.vigor = 0; ch.chair = null; ch.stop(0); ch.setSpeed(0); ch.update(1 / 60); ch.reset(); c.startsWith('t:') ? ch.doTrick(c.slice(2)) : ch.play(c, .1); let ff = -9, bb = -9;
      for (let i = 0; i < 100; i++) { ch.update(1 / 60); if (i < 12 || i % 4) continue; ch.root.updateMatrixWorld(true); T.frame(); w.head.frame(); for (const h of F.hands) { const P = h.f.map((f) => [1, 2, 3].map((k) => ch.bones[f.n + k + '_' + h.s].getWorldPosition(new V())).concat(F.at(h, f.i, new V())));
        P.forEach((q, f) => { q.forEach((x, k) => { const r = R[Math.min(k, 2)]; bb = Math.max(bb, T.at(x, r), w.head.at(x, r)); }); if (f < 3) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (a || b) ff = Math.max(ff, R[a] + R[b] - gap(q[a], q[a + 1], P[f + 1][b], P[f + 1][b + 1])); }); } }
      out.push([c, ff * 1000, bb * 1000]);
    }
    ch.stop(0); return out;
  }, id), top = (k) => [...L].sort((a, b) => b[k] - a[k])[0]; T.say(top(1)[1] < 1.5, `${id} となりの指との重なり 最大 ${Math.max(0, top(1)[1]).toFixed(1)} mm（${top(1)[0]}）`); T.say(top(2)[2] < 4, `${id} 指と胴・頭の重なり 最大 ${Math.max(0, top(2)[2]).toFixed(1)} mm（${top(2)[0]}）`);
}
await T.done();
