// 首の検査: どの動きでも、どの向きから見ても、画面の更新が速くても遅くても、首が人の可動域（左右 60°）を超えず、急に回らないこと
//   node web/test/neck.mjs [docs のフォルダ]      playwright が必要。超えたら終了コード 1
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const D = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '../../docs'));
const TYPE = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(D, p); if (!f.startsWith(D) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPE[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch(), page = await b.newPage({ viewport: { width: 64, height: 64 } });
await page.goto(`http://localhost:${srv.address().port}/?q=low&map=field&manual`); await page.waitForFunction('document.body.classList.contains("ready")', null, { timeout: 60000 });
const R = await page.evaluate(() => {
  const { ch, P, cam } = __akane, out = [], H = ch.bones.Head, C = ch.bones.Chest, q = H.quaternion.clone(), c = q.clone(), v = P.pos.clone();
  const yaw = (b) => { b.getWorldQuaternion(q); C.getWorldQuaternion(c); v.set(0, 0, 1).applyQuaternion(c.invert().multiply(q)); return Math.atan2(v.x, v.z) * 180 / Math.PI; };
  ch.root.position.set(0, 0, 0); ch.root.rotation.y = 0;
  for (const name of ['Idle', 'Walk', 'Run', 'Jump', 'Fall', 'Wave', 'Cheer', 'Bow', 'Think', 'Stretch', 'Sit', 'Dance']) for (const a of [0, 18, 60, 120, 180, -60]) for (const fps of name === 'Idle' || name === 'Wave' ? [60, 144, 20] : [60]) {
    ch.stop(0); ch.setSpeed(name === 'Walk' ? 1.42 : name === 'Run' ? 3.5 : 0); if (!['Idle', 'Walk', 'Run'].includes(name)) ch.play(name, .2);
    const t = a * Math.PI / 180; cam.position.set(Math.sin(t) * 3.3, 1.5, Math.cos(t) * 3.3); ch.lookTarget = cam.position; let max = 0, step = 0, last = null;
    for (let i = 0; i < 4 * fps; i++) { ch.update(1 / fps); ch.root.updateMatrixWorld(true); const y = yaw(H); max = Math.max(max, Math.abs(y)); if (last !== null) { const d = Math.abs(y - last); step = Math.max(step, Math.min(d, 360 - d) * fps / 60); } last = y; }
    out.push([name, a, Math.round(max), +step.toFixed(1)]);
  }
  return out;
});
await b.close(); srv.close();
const by = {}; for (const [n, , m, s] of R) { by[n] ||= [0, 0]; by[n][0] = Math.max(by[n][0], m); by[n][1] = Math.max(by[n][1], s); }
for (const [n, [m, s]] of Object.entries(by)) console.log(`${m > 60 || s > 8 ? '×' : '○'} ${n}  首と頭の回旋 最大 ${m}°  1 コマの変化 最大 ${s}°`);
const bad = R.filter(([, , m, s]) => m > 60 || s > 8); console.log(bad.length ? `失敗 ${bad.length} / ${R.length}` : `合格 ${R.length} 通り`); process.exit(bad.length ? 1 : 0);
