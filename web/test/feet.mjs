// 坂道の検査: 靴底が地面へ沈む深さ、立っている足の浮き、着いている足の滑り、膝と足首の角度を、いろいろな坂と向きで測る
//   node web/test/feet.mjs [docs のフォルダ] [--off]      --off は坂に合わせる処理を切った比較用。playwright が必要
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const off = process.argv.includes('--off'), arg = process.argv.slice(2).find((a) => !a.startsWith('--'));
const D = path.resolve(arg || path.join(path.dirname(fileURLToPath(import.meta.url)), '../../docs'));
const TYPE = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(D, p); if (!f.startsWith(D) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPE[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch();
const one = async (map) => {
  const page = await b.newPage({ viewport: { width: 64, height: 64 } }); page.on('pageerror', (e) => { console.log('エラー', e.message); process.exitCode = 1; });
  await page.goto(`http://localhost:${srv.address().port}/?q=low&map=${map}&manual`); await page.waitForFunction('document.body.classList.contains("ready")', null, { timeout: 60000 });
  return page.evaluate((off) => {
    const { ch, W, P } = __akane, V = () => P.pos.clone(), deg = 180 / Math.PI; if (off) ch.feet.update = () => {};
    const S = ch.skins.find((o) => /Shoes/.test(o.name)), pos = S.geometry.attributes.position, sole = { L: [], R: [] }; for (let i = 0; i < pos.count; i++) if (pos.getY(i) < .004) sole[pos.getX(i) > 0 ? 'L' : 'R'].push(i);
    for (const k of 'LR') sole[k] = sole[k].filter((_, i, a) => i % Math.max(1, a.length / 40 | 0) === 0);
    const gaps = (k) => { let lo = 9, hi = -9; for (const i of sole[k]) { const v = V().fromBufferAttribute(pos, i); S.applyBoneTransform(i, v); v.applyMatrix4(S.matrixWorld); const g = v.y - W.sole(v.x, v.z); lo = Math.min(lo, g); hi = Math.max(hi, g); } return [lo, hi]; };
    const wp = (n) => ch.bones[n].getWorldPosition(V()), ang = (a, b) => Math.acos(Math.min(1, Math.max(-1, a.dot(b) / a.length() / b.length()))) * deg;
    const slope = (x, z) => { const e = .1; return Math.atan(Math.hypot(W.height(x + e, z) - W.height(x - e, z), W.height(x, z + e) - W.height(x, z - e)) / .2) * deg; };
    const spots = []; for (const t of [0, 5, 10, 15, 20, 26, 31]) { let best = null; for (let x = -W.bound; x <= W.bound; x += 1.3) for (let z = Math.max(-W.bound, W.minZ ?? -1e9); z <= W.bound; z += 1.3) { if (Math.hypot(x, z) > W.bound - 4) continue; const d = Math.abs(slope(x, z) - t); if (!best || d < best[0]) best = [d, x, z]; } if (best[0] < 1.5) spots.push([t, best[1], best[2]]); }
    const out = [];
    for (const [t, x, z] of spots) { const e = .1, up = Math.atan2(W.height(x + e, z) - W.height(x - e, z), W.height(x, z + e) - W.height(x, z - e));
      for (const [dir, a] of [['登る', 0], ['下る', Math.PI], ['横切る', Math.PI / 2]]) for (const [act, v, sec] of [['Idle', 0, 1.2], ['Walk', 1.42, 2.2], ['Run', 3.5, 1.5], ['Sit', 0, 1.2]]) {
        ch.stop(0); ch.root.rotation.y = up + a; ch.root.position.set(x, W.height(x, z), z); const dx = Math.sin(up + a), dz = Math.cos(up + a); ch.root.position.x -= dx * v * sec / 2; ch.root.position.z -= dz * v * sec / 2; ch.root.position.y = W.height(ch.root.position.x, ch.root.position.z);
        ch.setSpeed(v); ch.ground = W; if (act === 'Sit') ch.play('Sit', .1); for (let i = 0; i < 60; i++) ch.update(1 / 60);
        let sink = 0, float = 0, knee = 0, ankle = 0, sl = 0, n = 0, jerk = 0, last = {}, hy = null;
        for (let i = 0; i < sec * 60; i++) { const u = v * (off ? 1 : ch.feet.pace); ch.setSpeed(u); ch.root.position.x += dx * u / 60; ch.root.position.z += dz * u / 60; ch.root.position.y = W.height(ch.root.position.x, ch.root.position.z); ch.update(1 / 60); ch.root.updateMatrixWorld(true); const low = [];
          for (const k of 'LR') { const [lo, hi] = gaps(k); sink = Math.max(sink, -lo); low.push(lo); if (act === 'Idle' || act === 'Sit') float = Math.max(float, hi); const h = wp('UpperLeg_' + k), kn = wp('LowerLeg_' + k), an = wp('Foot_' + k), to = wp('Toe_' + k); knee = Math.max(knee, ang(kn.clone().sub(h), an.clone().sub(kn))); ankle = Math.max(ankle, 115.2 - ang(an.clone().sub(kn).negate(), to.clone().sub(an)));
            if (v && lo < .006 && last[k]?.lo < .006 && hi < .02 && last[k].hi < .02) { sl += Math.hypot(to.x - last[k].p.x, to.z - last[k].p.z) * 60; n++; } last[k] = { p: to, lo, hi }; }
          if (v === 1.42 || act === 'Idle') float = Math.max(float, Math.min(...low)); const y = wp('Hips').y - ch.root.position.y; if (hy !== null) jerk = Math.max(jerk, Math.abs(y - hy)); hy = y; }
        out.push([W.label, t, dir, act, ...[sink, float].map((q) => Math.round(q * 1000)), Math.round(n ? sl / n * 1000 : 0), Math.round(knee), Math.round(ankle), Math.round(jerk * 1000)]); } }
    ch.stop(0); return out;
  }, off).finally(() => page.close());
};
const R = (await Promise.all(['field', 'beach', 'night', 'snow'].map(one))).flat(); await b.close(); srv.close();
const by = {}; for (const [, t, , act, ...m] of R) { const k = `${act} ${String(t).padStart(2)}°`; by[k] = (by[k] || m.map(() => 0)).map((q, i) => Math.max(q, m[i])); }
console.log('動き 坂   沈み 浮き(mm) 滑り(mm/s) 膝 足首(°) 腰の動き(mm/コマ)'); for (const k of Object.keys(by).sort()) console.log(k, by[k].join('  '));
const worst = [...R].sort((a, b) => b[4] - a[4]).slice(0, 4); console.log('沈みが大きい順', JSON.stringify(worst));
const bad = R.filter(([, , , , sink, float, slip, knee, ankle, jerk]) => sink > 25 || float > 25 || slip > 90 || knee > 142 || ankle > 40 || jerk > 25);
for (const r of bad.slice(0, 8)) console.log('  ×', r.join(' '));
console.log(bad.length ? `失敗 ${bad.length} / ${R.length}` : `合格 ${R.length} 通り`); if (bad.length) process.exitCode = 1;
