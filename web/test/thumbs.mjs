// 着せ替えの一覧に出す小さな絵を撮る。  node test/thumbs.mjs [服 ...]  → public/model/wear/<服>.webp
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url)), D = path.join(HERE, '../../docs'), OUT = path.join(HERE, '../public/model/wear'), T = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(D, p); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 384, height: 512 } });
await p.goto(`http://localhost:${srv.address().port}/?q=mid&map=studio&manual`); await p.waitForFunction('document.body.classList.contains("ready")', null, { timeout: 60000 });
await p.evaluate(() => { const A = __akane; A.run = (n) => { const r = A.renderer.render; A.renderer.render = () => {}; for (let i = 0; i < n; i++) A.frame(1 / 60); A.renderer.render = r; }; });
const L = await p.evaluate(async () => (await __akane.ch.wear.index()).map((x) => x.id)), want = process.argv.slice(2);
for (const id of L) {
  if (want.length && !want.includes(id)) continue;
  const url = await p.evaluate(async (id) => {
    const A = __akane, C = A.C; await A.ch.wear.set(id); A.ch.root.position.y = A.ch.wear.lift; A.ch.feet.update(0, { ground: A.ch.ground }); A.run(90); C.tYaw = C.yaw = A.P.yaw + .32; C.dist = C.tDist = 3.0; C.tPitch = C.pitch = .02; C.h = .865; const f = A.cam.fov; A.cam.fov = 34.5; A.cam.updateProjectionMatrix(); A.frame(0, true); A.cam.fov = f;
    const s = A.renderer.domElement, c = document.createElement('canvas'); c.width = 180; c.height = 240; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(s, 0, 0, 180, 240); return c.toDataURL('image/webp', .86);
  }, id);
  fs.writeFileSync(path.join(OUT, id + '.webp'), Buffer.from(url.split(',')[1], 'base64'));
}
console.log('絵', L.length); await b.close(); srv.close();
