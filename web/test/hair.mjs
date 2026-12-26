// 髪が顔に埋まらないかの検査: 急に向きを変えて髪を大きく揺らし、顔の面の裏へ入った髪の画素を数える
//   node test/hair.mjs [off]     off を付けると、押し戻しを切った値を出す
// 髪だけを塗り、顔を手前に置いて 2 回描く。2 回目は顔の奥行きだけ 14 mm 下げる。増えた画素 = 顔のすぐ裏に隠れていた髪
// そのうち、頭の中心から見て肌より内側にある画素だけを「埋まった」と数える（あごの角の向こうへ回っただけの毛先は数えない）。止まっているとき（生えぎわの分）との差を見る
// 内側かどうかは頭の形の表で決めるので、先に、表が実際の顔の面と合っているかも確かめる
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url)), D = path.join(HERE, '../../docs'), T = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp' }, OFF = process.argv[2] === 'off';
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(D, p); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); let ng = 0, n = 0; const bad = [];
const J = [[0, -80], [0, 80], [-60, 60], [60, -60], [-80, -30], [80, 30], [40, -80], [-40, 80], [-70, 0], [70, 0], [-30, 50], [30, -50], [-55, 55, 'Jump'], [-55, 55, 'Bow'], [-55, 55, 'Dance'], [-55, 55, 'Cheer'], [-55, 55, 'Run'], [-55, 55, 'Stretch']];
const run = async (jobs) => {
  const p = await b.newPage({ viewport: { width: 420, height: 520 } }); p.on('pageerror', (e) => bad.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') bad.push(m.text().slice(0, 300)); });
  await p.goto(`http://localhost:${srv.address().port}/?q=low&map=studio&manual`); await p.waitForFunction('document.body.classList.contains("ready")', null, { timeout: 60000 });
  await p.evaluate((OFF) => {
    const A = __akane, sc = A.ch.root.parent, hair = new Set(), skin = new Set(); A.draw = A.renderer.render.bind(A.renderer); A.renderer.render = () => {};
    sc.traverse((o) => { if (!o.isMesh && !o.isPoints && !o.isSprite && !o.isLine) return; const d = o.material?.defines, nm = o.material?.name || ''; if (d?.IS_HAIR && !o.name.startsWith('line_')) hair.add(o); else if (nm === 'AK_Skin') skin.add(o); else o.layers.set(5); });
    for (const m of new Set([...hair].map((o) => o.material))) { m.uniforms.uTrue = { value: m.uniforms.uHeadR.value };              // 緑 = 肌の外、青も付く = 肌の内
      m.vertexShader = m.vertexShader.replace('void main() {', 'varying vec3 vHd;\nvoid main() {').replace(/\}\s*$/, '  vHd = (uHeadInv * modelMatrix * vec4(transformed, 1.0)).xyz - uHeadC;\n}');
      m.fragmentShader = 'uniform sampler2D uTrue; varying vec3 vHd; void main() { float l = length(vHd); vec3 d = vHd / l; float c = l - textureLod(uTrue, vec2(atan(d.x, d.z) / 6.2831853 + 0.5, asin(clamp(d.y, -1.0, 1.0)) / 3.1415927 + 0.5), 0.0).r * 0.2; gl_FragColor = vec4(0.0, 1.0, c < 0.0007 ? 1.0 : 0.0, 1.0); }'; m.needsUpdate = true; } for (const o of skin) { o.material.fragmentShader = 'void main() { gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0); }'; o.material.needsUpdate = true; }
    if (OFF) { let z; for (const o of hair) { const u = o.material.uniforms.uHeadR; if (!z) { z = u.value.clone(); z.source = new z.source.constructor({ ...z.image, data: new Uint16Array(z.image.data.length) }); z.needsUpdate = true; } u.value = z; } }
    const cv = A.renderer.domElement, k = document.createElement('canvas'); k.width = cv.width; k.height = cv.height; const g = k.getContext('2d', { willReadFrequently: true }), bg = sc.background, S = [...skin].map((o) => o.material);
    const shot = () => { sc.background = null; A.draw(sc, A.cam); g.clearRect(0, 0, k.width, k.height); g.drawImage(cv, 0, 0); return g.getImageData(0, 0, k.width, k.height).data; };
    A.buried = () => { const N = A.cam.near, F = A.cam.far, zb = (z) => F * (z - N) / (z * (F - N)), un = (zb(.564) - zb(.55)) * 2 ** 24; for (const m of S) m.polygonOffset = false; const a = shot(); for (const m of S) { m.polygonOffset = true; m.polygonOffsetFactor = 0; m.polygonOffsetUnits = un; } const b = shot(); let s = 0; for (let i = 0; i < a.length; i += 4) if (b[i + 1] > 128 && b[i] < 90 && b[i + 2] > 128 && !(a[i + 1] > 128 && a[i] < 90)) s++; return s; };
    A.turn = (y, f) => { A.C.tYaw = A.C.yaw = A.P.yaw + y * Math.PI / 180; A.C.tPitch = A.C.pitch = -.08; A.C.tDist = A.C.dist = .62; for (let i = 0; i < f; i++) A.frame(1 / 60); };
  }, OFF);
  if (jobs[0] === J[0]) {                                                                              // 表と実際の面のずれ
    const d = await p.evaluate(() => { let hd, u; __akane.ch.model.traverse((o) => { if (o.isSkinnedMesh && o.material?.name === 'AK_Skin' && !o.name.startsWith('line_') && /Akane_Head/.test(o.name + o.parent.name) && !(hd?.geometry.attributes.position.count > o.geometry.attributes.position.count)) hd = o; if (o.material?.uniforms?.uTrue) u = o.material.uniforms; });
      const im = u.uTrue.value.image, W = im.width, H = im.height, C = u.uHeadC.value, P = hd.geometry.attributes.position, half = (h) => { const e = (h >> 10) & 31, f = h & 1023; return (e ? 2 ** (e - 15) * (1 + f / 1024) : 2 ** -14 * f / 1024) * 200; }; let n = 0, over = 0, worst = 0;
      for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); if (y < 1.45 || z < -.03 || (y < 1.472 && z < .022)) continue;                       // あごの下の首の付け根は、この表の受け持ちではない
        const a = x - C.x, b = y - C.y, c = z - C.z, l = Math.hypot(a, b, c), tx = (Math.atan2(a, c) / 6.2831853 + .5) * W - .5, ty = Math.min(H - 1.001, Math.max(0, (Math.asin(b / l) / Math.PI + .5) * H - .5)), i0 = Math.floor(tx), j0 = Math.floor(ty), q = (i, j) => half(im.data[j * W + ((i + W) % W)]), s = tx - i0, t = ty - j0;
        const e = l * 1000 - ((q(i0, j0) * (1 - s) + q(i0 + 1, j0) * s) * (1 - t) + (q(i0, j0 + 1) * (1 - s) + q(i0 + 1, j0 + 1) * s) * t); n++; if (e > (Math.abs(x) < .012 && z > .075 ? 3.5 : .7)) over++;                                 // 鼻先だけは、表の目（3°）より細かいので少し丸まる
        worst = Math.max(worst, e); } return [n, over, worst, hd.name]; });
    n++; const x = d[0] < 1000 || d[1] > 0; ng += x; console.log(x ? 'NG' : '○', `頭の形の表と実際の顔  ${d[0]} 点、表より外へ出た量 最大 ${d[2].toFixed(2)} mm（許容をこえた点 ${d[1]}）`);
  }
  for (const [from, to, clip] of jobs) {
    if (clip) {                                                                                       // 動きの途中。頭が動いても顔を写し続ける
      const r = await p.evaluate(([from, to, clip]) => { const A = __akane, o = [], c = A.cam, V = c.position.constructor; A.turn(0, 60); if (clip === 'Run') A.key.u = A.key.run = 1; else { A.ch.stop(0); A.ch.play(clip, .05); }
        for (let i = 0; i < 12; i++) { for (let k = 0; k < 9; k++) A.frame(1 / 60); const h = A.ch.bones.Head.getWorldPosition(new V()); h.y += .05; for (const y of [from, to]) { const a = A.P.yaw + y * Math.PI / 180; c.position.set(h.x + Math.sin(a) * .62, h.y, h.z + Math.cos(a) * .62); c.lookAt(h); c.updateMatrixWorld(); o.push(A.buried()); } }
        for (const k in A.key) A.key[k] = 0; A.ch.stop(0); A.turn(0, 60); return Math.max(...o); }, [from, to, clip]);
      n++; const x = r > 60; ng += x; console.log(x ? 'NG' : '○', `${clip}  埋まった髪 最大 ${r} 画素`); continue;
    }
    const r = await p.evaluate(([from, to]) => { const A = __akane, o = []; A.turn(to, 240); const rest = A.buried(); A.turn(from, 200); for (let i = 0; i < 9; i++) { A.turn(to, 5); o.push(A.buried() - rest); } return [rest, Math.max(...o)]; }, [from, to]);
    n++; const x = r[1] > 60; ng += x; console.log(x ? 'NG' : '○', `${from}° → ${to}°  埋まった髪 最大 ${r[1]} 画素（止まっているとき ${r[0]}）`);
  } await p.close();
};
await Promise.all([J.filter((_, i) => i % 2), J.filter((_, i) => !(i % 2))].map(run));
console.log(ng || bad.length ? `不合格 ${ng} / ${n}` : `合格 ${n} 通り`, '画面のエラー', bad.length, bad.slice(0, 3)); await b.close(); srv.close(); process.exit(ng || bad.length ? 1 : 0);
