// 勢いのある動きの検査: 全力疾走の速さと足、折り返しで踏ん張る足、連続技のつながり、跳びのき、スカートと水着のときの控えめな動き
//   node web/test/action.mjs [--wear] [服 ...]      --wear を付けると、服ごとの裾の検査だけを行う
import { open, DOCS } from './page.mjs';
const arg = process.argv.slice(2), T = await open(process.env.DOCS || DOCS), only = arg.includes('--wear'), WEAR = arg.filter((a) => a !== '--wear');
const lib = () => {
  const A = __akane, { ch, P, C, D, key } = A, B = ch.bones, V = P.pos.constructor; const tick = () => { C.tYaw = C.yaw = 0; A.frame(1 / 60); }, press = (o) => { for (const k in key) key[k] = 0; Object.assign(key, o); };
  const reset = (x = -1, z = 0) => { press({}); ch.stop(0); A.act.reset(); A.seats.reset(); P.pos.set(x, 0, z); P.pos.y = A.W.height(x, z); P.vel.set(0, 0, 0); P.vy = 0; P.air = false; P.yaw = Math.PI; D.reset(P.yaw); for (let i = 0; i < 60; i++) tick(); };
  // 場面を再生し、体の各部の速度が 1 コマで変わる量と、名前の移り変わりを記録する
  const run = (sec, ev, f) => { const Q = [...ev], N = ['Hips', 'Chest', 'Head', 'Hand_L', 'Hand_R'], m = Object.fromEntries(N.map((n) => [n, 0])), p0 = {}, v0 = {}, seen = []; for (let i = 0; i < sec * 60; i++) { while (Q.length && i / 60 >= Q[0][0]) { const a = Q.shift()[1]; typeof a === 'string' ? A[a]() : press(a); } tick(); if (ch.cur && seen.at(-1) !== ch.cur) seen.push(ch.cur); for (const n of N) { const q = B[n].getWorldPosition(new V()); if (p0[n]) { const v = q.clone().sub(p0[n]).multiplyScalar(60); if (v0[n]) m[n] = Math.max(m[n], v.distanceTo(v0[n])); v0[n] = v; } p0[n] = q; } f?.(i / 60); } return { m, seen, end: ch.cur || '', busy: A.act.busy }; };
  window.L = { A, ch, P, B, V, D, key, tick, press, reset, run };
};
const page = async (q) => { const p = await T.page(q); await p.evaluate(lib); return p; };
const fast = async () => { const p = await page('map=field'); return p.evaluate(() => {
  const { A, ch, P, B, V, reset, run } = L, o = {};
  // 走る → 全力疾走
  reset(-1, -20); let sp = [], slip = [], last = {}, air = 0, n = 0, low = 9; const foot = (s) => { const a = B['Foot_' + s].getWorldPosition(new V()), t = B['Toe_' + s].getWorldPosition(new V()); return [t, Math.min(a.y - .092, t.y - .03) - A.W.height(t.x, t.z)]; };
  o.dash = run(4.6, [[0, { u: 1, run: 1 }]], (t) => { sp.push(Math.hypot(P.vel.x, P.vel.z)); if (t < 3.2) return; n++; const F = ['L', 'R'].map(foot); if (F.every((f) => f[1] > .025)) air++; F.forEach(([p, h], i) => { if (h < .012 && last[i]?.[1] < .012) slip.push(Math.hypot(p.x - last[i][0].x, p.z - last[i][0].z) * 60); last[i] = [p, h]; }); low = Math.min(low, F[0][1], F[1][1]); }); slip.sort((a, b) => a - b); Object.assign(o.dash, { top: Math.max(...sp), at: sp.findIndex((v) => v > 5.9) / 60, air: air / n, slip: slip[slip.length >> 1], n: slip.length });
  // 折り返し: 踏ん張る足の母指球は動かない
  reset(-1, -20); let hold = null, drift = 0, pins = 0; const from = P.yaw; o.turn = run(4.2, [[0, { u: 1, run: 1 }], [2.6, { d: 1, run: 1 }]], () => { if (ch.pin) { const p = B['Toe_' + ch.pin].getWorldPosition(new V()); pins++; if (hold) drift = Math.max(drift, Math.hypot(p.x - hold.x, p.z - hold.z)); else hold = p; } }); Object.assign(o.turn, { drift: drift * 1000, pins, by: Math.abs(Math.atan2(Math.sin(P.yaw - from), Math.cos(P.yaw - from))) * 180 / Math.PI, v: Math.hypot(P.vel.x, P.vel.z) });
  reset(-1, -20); let d0 = null; o.stop = run(4, [[0, { u: 1, run: 1 }], [2.6, {}]], (t) => { if (t >= 2.6 && !d0) d0 = P.pos.clone(); }); o.stop.len = d0.distanceTo(P.pos); reset(-1, -20); let hi = 0; o.leap = run(3.6, [[0, { u: 1, run: 1 }], [1.6, 'jump'], [2.6, {}]], () => { hi = Math.max(hi, P.pos.y - A.W.height(P.pos.x, P.pos.z)); }); o.leap.hi = hi; return o; }); };
const hits = async () => { const p = await page('map=studio'); return p.evaluate(() => {
  const { A, ch, P, B, V, reset, run } = L, o = {}; reset(-1.9, .35); let k = 0; for (const t of A.W.targets) { const f = t.knock.bind(t); t.knock = (...a) => { k++; return f(...a); }; } o.combo = run(6.5, [[.1, 'hit'], [.4, 'hit'], [.9, 'hit']]); o.combo.knock = k; reset(0, 5); o.smooth = run(3, [[.1, 'hit'], [.4, 'hit'], [.9, 'hit']]);          // 的に当たると一瞬止める演出があるので、なめらかさは的のない所で見る
  reset(0, 3); const a = P.pos.clone(); o.dodge = run(1.0, [[.1, 'dodge']]); o.dodge.back = (P.pos.z - a.z); o.dodge2 = run(4, []);  reset(0, 3); o.guard = run(2, [[.1, 'hit'], [1.2, { u: 1 }]]); o.guard.v = P.vel.length();
  // 座っている・しぐさの途中でも壊れない
  reset(0, 3); A.emote('Wave'); o.mix = run(5, [[.5, 'hit'], [.7, 'dodge'], [.9, 'jump'], [1.1, 'hit'], [1.6, 'dodge']]); o.mix.ok = Number.isFinite(B.Hand_L.getWorldPosition(new V()).x); return o; }); };
// 裾の下がり: 腰の付け根から裾までの高さの差が、立っているときの何割残っているか（列ごと）。1 = 立っているときと同じ、0 = 腰の高さまで上がった。コートは前あきで下がズボンなので、合わせの端がめくれるのは許す
const hem = async (id) => { const p = await page(`map=field&wear=${id}`); return p.evaluate((id) => {
  const { A, ch, P, B, V, reset, run } = L, d = ch.wear.drape; for (const c of ch.wear.dynamic) if (c.o?.budget) c.o.budget = 1e9;          // 刻みを固定し、毎回同じ結果にする（wear.mjs と同じ）
  const o = { id, calm: A.act.calm, seen: new Set() }, q = new V(), drop = () => { const y = B.Hips.getWorldPosition(q).y; return Array.from({ length: d.C }, (_, c) => y - d.p[(c + (d.R - 1) * d.C) * 3 + 1]); }; reset(-1, 0); const rest = d && drop(), at = () => { const h = drop(); return Math.min(...h.map((v, c) => v / rest[c])); };
  for (const [n, sec, ev] of [['連続技', 2.6, [[.1, 'hit'], [.4, 'hit'], [.9, 'hit']]], ['跳びのき', 1.6, [[.1, 'dodge'], [.7, 'hit']]], ['走る', 3, [[0, { u: 1, run: 1 }], [2, {}]]], ['折り返し', 3, [[0, { u: 1, run: 1 }], [1.4, { d: 1, run: 1 }], [2.6, {}]]], ['走って跳ぶ', 3, [[0, { u: 1, run: 1 }], [1.2, 'jump'], [2.2, {}]]]]) { reset(-1, 0); const H = []; const r = run(sec, ev, () => { if (d) H.push(at()); }); r.seen.forEach((x) => o.seen.add(x)); H.sort((a, b) => a - b); o[n] = d ? [H[0], H[H.length * .05 | 0]] : null; } o.seen = [...o.seen]; return o; }, id); };
const f2 = (m) => Object.entries(m).map(([k, v]) => `${k} ${v.toFixed(2)}`).join('  '), lim = (m, a, b) => m.Hips < a && m.Chest < a && m.Head < a * 1.5 && m.Hand_L < b && m.Hand_R < b;
if (!only) {
  const [F, H] = await Promise.all([fast(), hits()]);
  T.say(Math.abs(F.dash.top - 6) < .1 && F.dash.at > 0 && F.dash.at < 3.2, `全力疾走 最高 ${F.dash.top.toFixed(2)} m/s（${F.dash.at.toFixed(1)} 秒で到達）`); T.say(F.dash.air > .3 && F.dash.air < .62, `両足が浮いている割合 ${(F.dash.air * 100).toFixed(0)}%`); T.say(F.dash.slip < .9, `着いている足のすべり 中央 ${F.dash.slip.toFixed(2)} m/s（${F.dash.n} コマ）`);
  T.say(F.turn.pins > 8 && F.turn.drift < 12 && F.turn.by > 170, `折り返し ${F.turn.by.toFixed(0)}°  踏ん張る足のずれ ${F.turn.drift.toFixed(1)} mm（${F.turn.pins} コマ）  ${F.turn.seen.join(' → ')}`); T.say(F.stop.len > .4 && F.stop.len < 1.6, `急停止 ${F.stop.len.toFixed(2)} m で止まる  ${F.stop.seen.join(' → ')}`); T.say(F.leap.hi > .3 && F.leap.seen.some((x) => /^Leap/.test(x)), `跳び込み 高さ ${F.leap.hi.toFixed(2)} m  ${F.leap.seen.join(' → ')}`);
  for (const [n, r, a, b] of [['全力疾走から急停止', F.stop, .9, 2.8], ['全力疾走から折り返し', F.turn, .9, 2.8], ['跳び込み', F.leap, 1.0, 2.8], ['連続技', H.smooth, 1.0, 4.8], ['跳びのき', H.dodge, 1.0, 4.8]]) T.say(lim(r.m, a, b), `${n}: 1 コマの速度変化 ${f2(r.m)}`);
  T.say(['OneTwo', 'Kick', 'SpinKick', 'Guard'].every((x) => H.combo.seen.includes(x)) && !H.combo.busy && !H.combo.end, `連続技 ${H.combo.seen.join(' → ')} → 立つ`); T.say(H.combo.knock >= 2, `的に当たった回数 ${H.combo.knock}`); T.say(H.dodge.back > .6 && H.dodge.back < 1.0 && !H.dodge2.busy, `跳びのき 後ろへ ${H.dodge.back.toFixed(2)} m`); T.say(!H.guard.busy && H.guard.v > .5, '構えの途中で歩き出せる'); T.say(H.mix.ok && !H.mix.busy && !H.mix.end, `続けて押しても元へ戻る  ${H.mix.seen.join(' → ')}`);
}
if (only) {
  const ids = WEAR.length ? WEAR : ['sundress', 'cafe', 'pareo', 'dress', 'knit', 'coat', 'yukata', 'bikini']; const R = []; for (let i = 0; i < ids.length; i += 3) R.push(...await Promise.all(ids.slice(i, i + 3).map(hem)));
  for (const r of R) { const L = Object.entries(r).filter(([, v]) => Array.isArray(v) && typeof v[0] === 'number'), high = r.seen.filter((x) => /^(Kick|SpinKick|Leap)/.test(x)); T.say(r.calm && !high.length, `${r.id.padEnd(9)} 脚を高く上げない動きだけ  ${r.seen.join(' ')}`); if (L.length) T.say(L.every(([, v]) => v[0] > (r.id === 'coat' ? .10 : .30) && v[1] > (r.id === 'coat' ? .35 : .42)), `${r.id.padEnd(9)} 裾の下がり 最小 / 5%  ${L.map(([k, v]) => `${k} ${v[0].toFixed(2)}/${v[1].toFixed(2)}`).join('  ')}`); }
}
// せまいスタジオでも全力疾走になり、端の手前で走りへ緩む
{ const q = await T.page('map=studio'), r = await q.evaluate(() => { const { P, C, D, key, act, W } = __akane, tick = () => { C.tYaw = C.yaw = Math.PI; __akane.frame(1 / 60); }; P.pos.set(0, 0, -7.5); P.vel.set(0, 0, 0); P.yaw = 0; D.reset(0); for (let i = 0; i < 30; i++) tick(); key.u = key.run = 1; let top = 0, end = 9; for (let i = 0; i < 300; i++) { tick(); const v = Math.hypot(P.vel.x, P.vel.z); top = Math.max(top, v); if (P.pos.z < W.bound - .02) end = v; } key.u = key.run = 0; act.reset(); return { top, end }; });
  T.say(r.top > 5.4 && r.end < 4.2, `スタジオの全力疾走: 最高 ${r.top.toFixed(1)} m/s、端に着くとき ${r.end.toFixed(1)} m/s`); }
await T.done();
