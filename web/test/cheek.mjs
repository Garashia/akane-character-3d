// 頬の影の検査: 5 つのマップで、いろいろな向きと高さから見たときに、頬の前面へ影がまだらに乗らないかを調べる
//   node test/cheek.mjs [off]     off を付けると、影をおさえる絵を外した値を出す
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url)), D = path.join(HERE, '../../docs'), T = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp' }, OFF = process.argv[2] === 'off';
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(D, p); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); let ng = 0, n = 0;
const one = async (map) => {
  const p = await b.newPage({ viewport: { width: 240, height: 400 } }); await p.goto(`http://localhost:${srv.address().port}/?q=low&map=${map}&manual`); await p.waitForFunction('document.body.classList.contains("ready")', null, { timeout: 60000 });
  const r = await p.evaluate((OFF) => {
    const A = __akane, C = A.C, ch = A.ch; A.renderer.render = () => {}; let o; ch.model.traverse((q) => { if (q.isSkinnedMesh && q.material.name === 'AK_Skin' && /Head/.test(q.name + q.parent?.name)) o = q; });
    const u = o.material.uniforms, g = o.geometry, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, V3 = P.constructor && ch.bones.Head.position.constructor, im = u.uLift?.value?.image, c = document.createElement('canvas'); let px = null;
    if (im && !OFF) { c.width = im.width; c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); px = x.getImageData(0, 0, c.width, c.height).data; }
    const L = []; for (let i = 0; i < P.count; i++) { const x = Math.abs(P.getX(i)) * 1000, y = P.getY(i) * 1000, z = P.getZ(i) * 1000; if (x > 20 && x < 56 && y > 1488 && y < 1530 && z > 25) { const a = Math.min(c.width - 1, U.getX(i) * c.width | 0), d = Math.min(c.height - 1, U.getY(i) * c.height | 0); L.push([new V3(N.getX(i), N.getY(i), N.getZ(i)), px ? px[(d * c.width + a) * 4] / 255 : 0, Math.sign(P.getX(i)), new V3(P.getX(i), P.getY(i), P.getZ(i))]); } }
    const hb = o.skeleton.bones.findIndex((q) => q.name === 'Head'), M = ch.bones.Head.matrixWorld.clone(), sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, out = [];
    for (const pitch of [-.4, -.2, 0, .3]) for (let y = -90; y <= 90; y += 15) {
      C.tYaw = C.yaw = A.P.yaw + y * Math.PI / 180; C.tPitch = C.pitch = pitch; C.tDist = C.dist = .8; for (let i = 0; i < 4; i++) A.frame(1 / 60); A.scene?.updateMatrixWorld?.(); M.multiplyMatrices(o.skeleton.bones[hb].matrixWorld, o.skeleton.boneInverses[hb]);
      const l = u.uLight.value, s = u.uSoft.value * (1 + .35 * u.uShojo.value), v = new V3(), e = A.cam.position; let worst = 0; for (const sd of [1, -1]) { const R = []; for (const [q, m, sg, at] of L) { if (sg !== sd) continue; v.copy(at).applyMatrix4(M); const w = e.clone().sub(v).normalize(); v.copy(q).transformDirection(M); if (v.dot(w) < .1) continue;                 // 見えない面は数えない
         const t = u.uThr.value - m * (u.uLiftK?.value || 0); R.push(sm(t - s, t + s, v.dot(l))); } R.sort((a, b) => a - b); if (R.length > 20) worst = Math.max(worst, 1 - R[R.length * .02 | 0]); }
      out.push([y, pitch, +worst.toFixed(2)]);
    } return [L.length, out]; }, OFF);
  await p.close(); const bad = r[1].filter((q) => q[2] > .25), w = r[1].reduce((a, q) => q[2] > a[2] ? q : a); n += r[1].length; ng += bad.length; console.log(bad.length ? 'NG' : '○', map, `点 ${r[0]}  影の濃さ 最大 ${w[2]}（向き ${w[0]}° 高さ ${w[1]}）  不合格 ${bad.length}/${r[1].length}`);
};
await Promise.all(['field', 'beach', 'night', 'snow', 'studio'].map(one)); console.log(ng ? `不合格 ${ng} / ${n}` : `合格 ${n} 通り`); await b.close(); srv.close(); process.exit(ng ? 1 : 0);
