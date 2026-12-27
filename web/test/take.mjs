// 記録ファイル（.akt）を作り、確かめるための頂点の世界座標も書き出す。読みこむ側は tools/take_check.py
//     node test/take.mjs <docs> <服> <書き出す .akt>
import fs from 'fs'; import { open } from './page.mjs';
const [docs, id, out] = process.argv.slice(2), T = await open(docs), p = await T.page('map=studio&wear=' + id);
const r = await p.evaluate(async () => {
  const A = __akane, { P, key, ch } = A, V = P.pos.constructor, chk = []; A.renderer.render = () => {}; await ch.wear.index(); for (let i = 0; i < 60; i++) A.frame(1 / 60); const rec = new A.Recorder(ch); rec.start('studio');
  for (let i = 0; i < 240; i++) {                                    // 歩く → 止まる → おどる
    key.u = i < 90 ? 1 : 0; if (i === 130) A.emote('Dance'); A.frame(1 / 60); rec.sample(1 / 60); if (![40, 100, 180, 230].includes(i)) continue; const o = []; ch.root.updateMatrixWorld(true);
    ch.model.traverse((m) => { if (!m.isSkinnedMesh || m.name.startsWith('line_')) return; for (let g = m; g; g = g.parent) if (!g.visible) return; m.skeleton.update(); const n = m.geometry.attributes.position.count, b = m.geometry.userData.base || n, s = Math.max(1, n / 60 | 0), L = []; for (let v = 0; v < b; v += s) { const q = new V().fromBufferAttribute(m.geometry.attributes.position, v), a = q.toArray(); m.getVertexPosition(v, q); L.push([...a, ...q.applyMatrix4(m.matrixWorld).toArray()]); } o.push([m.name + '|' + (m.parent?.name || ''), L]); }); chk.push([rec.t, o]);
  }
  const u = new Uint8Array(await (await rec.stop()).arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return { b: btoa(s), chk };
});
fs.writeFileSync(out, Buffer.from(r.b, 'base64')); fs.writeFileSync(out + '.json', JSON.stringify(r.chk)); await T.close?.(); process.exit(0);
