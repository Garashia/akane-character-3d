// 腰掛けの検査: 全部のマップの全部の座る場所へ、前と後ろから歩いて行って座り、立つ
//   座るまでの時間、座った位置と高さ、足の裏と地面のすき間、体の速度の飛び、立ったあと自由に動けるか
//   node web/test/seats.mjs [docs のフォルダ]
import { open } from './page.mjs';
const T = await open(process.argv[2]), one = async (map, wear) => {
  const p = await T.page(`map=${map}${wear ? '&wear=' + wear : ''}`); return p.evaluate(async () => {
    const A = __akane, { ch, P, C, D, key, W, seats } = A, B = ch.bones, V = P.pos.constructor, out = [], q = new V(); const tick = () => { C.tYaw = C.yaw = 0; A.frame(1 / 60); };
    const S = ch.skins.find((o) => /Shoes/.test(o.name)), pos = S.geometry.attributes.position, sole = { L: [], R: [] }; for (let i = 0; i < pos.count; i++) if (pos.getY(i) < .004) sole[pos.getX(i) > 0 ? 'L' : 'R'].push(i); for (const k of 'LR') sole[k] = sole[k].filter((_, i, a) => i % Math.max(1, a.length / 30 | 0) === 0);
    const gap = (k) => { let lo = 9; ch.root.updateMatrixWorld(true); for (const i of sole[k]) { const v = new V().fromBufferAttribute(pos, i); S.applyBoneTransform(i, v); v.applyMatrix4(S.matrixWorld); lo = Math.min(lo, v.y - W.sole(v.x, v.z)); } return lo * 1000; };
    for (const [i, s] of W.seats.entries()) for (const [from, d] of [['前', 1.5], ['後ろ', -1.2]]) {
      for (const k in key) key[k] = 0; ch.stop(0); A.act.reset(); seats.reset(); P.pos.set(s.x + Math.sin(s.yaw) * d, 0, s.z + Math.cos(s.yaw) * d); P.pos.y = W.height(P.pos.x, P.pos.z); P.vel.set(0, 0, 0); P.yaw = s.yaw; D.reset(P.yaw); for (let k = 0; k < 30; k++) tick();
      const r = { map: W.label, i, from, ok: A.sitHere(), jump: 0, foot: 0, sink: 0 }; let t = 0, p0 = null, v0 = null; const watch = () => { B.Hips.getWorldPosition(q); if (p0) { const v = q.clone().sub(p0).multiplyScalar(60); if (v0) r.jump = Math.max(r.jump, v.distanceTo(v0)); v0 = v; } p0 = q.clone(); };
      while (seats.state !== 'sit' && t < 9 * 60) { tick(); watch(); t++; } r.t = t / 60; for (let k = 0; k < 150; k++) { tick(); watch(); } r.cur = ch.cur; for (let k = 0; k < 90; k++) { tick(); watch(); if (k % 15 === 0) for (const f of 'LR') { const g = gap(f); r.foot = Math.max(r.foot, g); r.sink = Math.max(r.sink, -g); } }
      const h = B.Hips.getWorldPosition(new V()), dx = h.x - s.x, dz = h.z - s.z; r.side = Math.abs(dx * Math.cos(s.yaw) - dz * Math.sin(s.yaw)) * 1000; r.back = (dx * Math.sin(s.yaw) + dz * Math.cos(s.yaw)) * 1000; r.high = (h.y - (s.y ?? W.height(s.x, s.z) + s.h)) * 1000;
      A.emote('Sit'); for (let k = 0; k < 110; k++) { tick(); watch(); } r.up = !seats.busy && !ch.cur; const a = P.pos.clone(); key.u = 1; for (let k = 0; k < 40; k++) tick(); key.u = 0; r.free = a.distanceTo(P.pos); out.push(r);
    }
    return out;
  });
};
const R = (await Promise.all([one('field'), one('beach'), one('night'), one('snow'), one('studio'), one('night', 'yukata')])).flat();
for (const r of R) { const ok = r.ok && r.t < 7 && /^Chair/.test(r.cur || '') && r.jump < .6 && r.side < 40 && r.foot < 22 && r.sink < 14 && r.up && r.free > .3 && r.high > 40 && r.high < 150; T.say(ok, `${r.map} ${r.i} ${r.from}から  座るまで ${r.t.toFixed(1)} 秒 ${r.cur}  腰の骨 座面から ${r.high.toFixed(0)} mm・左右 ${r.side.toFixed(0)}・前後 ${r.back.toFixed(0)}  足の浮き ${r.foot.toFixed(0)} 沈み ${r.sink.toFixed(0)} mm  1 コマの速度変化 ${r.jump.toFixed(2)}  立つ ${r.up ? '○' : '×'} 歩き出す ${r.free.toFixed(2)} m`); }
await T.done();
