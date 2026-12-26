// 目線の検査: いろいろな位置のカメラから目だけを大写しにして、画像から測る
//   node test/gaze.mjs [docs の場所]     ほかの版の docs を渡すと、同じ物差しで比べられる
// 1. 目が合うか: 黒目の向きと、カメラの方向の差。上下は + で「カメラより上を見ている」。目が合っていれば、瞳は眼球の中心と重なって見える
//    寄り目でないか: 左右の瞳の、中央からのずれの差。+ で寄り目
//    真横に近いと、奥の目の黒目は目頭より先へは行けないので、左右は手前の目で決める
// 2. 黒目が、まぶたの外へはみ出していないか（縁の 0.5 mm は数えない）    3. 光の揺れ、まばたき、まぶたの追従が働いているか
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url)), D = process.argv[2] ? path.resolve(process.argv[2]) : path.join(HERE, '../../docs'), T = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(D, p); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); let ng = 0, n = 0; const bad = [];
const say = (ok, t) => { n++; if (!ok) ng++; console.log(ok ? '○' : 'NG', t); };
const VIEW = []; for (const [d, ps] of [[3.9, [.08, -.2, .3]], [1.5, [0, -.35, .35]], [.7, [.02, -.25, .3]]]) for (const p of ps) for (const y of [0, 35, -35, 70, -70]) VIEW.push([y, p, d]);
const CLIP = [['Dance', 60], ['Dance', 110], ['Cheer', 60], ['Sit', 120], ['Seiza', 120], ['Wave', 60], ['Think', 90]];
const open = async () => {
  const p = await b.newPage({ viewport: { width: 300, height: 300 } }); p.on('pageerror', (e) => bad.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') bad.push(m.text().slice(0, 300)); });
  await p.goto(`http://localhost:${srv.address().port}/?q=low&map=studio&manual`); await p.waitForFunction('document.body.classList.contains("ready")', null, { timeout: 60000 });
  await p.evaluate(() => {
    const A = __akane, sc = A.ch.root.parent, V = A.cam.position.constructor, iris = [], keep = []; A.draw = A.renderer.render.bind(A.renderer); A.renderer.render = () => {};
    const paint = (m, c) => { m.fragmentShader = `void main() { gl_FragColor = vec4(${c}); }`; m.fog = false; m.needsUpdate = true; };
    sc.traverse((o) => { if (!o.isMesh && !o.isPoints && !o.isSprite && !o.isLine) return; const nm = o.name + '|' + (o.parent?.name || ''); if (/^line_/.test(o.name) || !/Akane_(Head|Eye|Lash)/.test(nm)) { o.layers.set(5); return; } keep.push(o); if (/_(Iris|Pupil|Ring|Light)/.test(nm)) iris.push(o); });
    const eyeMat = new Map(); for (const o of keep) { const white = /Sclera/.test(o.name), blk = iris.includes(o), k = o.material.uuid + white + o.name.replace(/.*_/, '') + blk; if (!eyeMat.has(k)) { const m = o.material.clone(); for (const u in m.uniforms) m.uniforms[u] = o.material.uniforms[u]; paint(m, blk ? (/_Pupil/.test(o.name) ? '0.0,1.0,1.0,1.0' : '0.0,1.0,0.0,1.0') : white ? '0.0,0.0,1.0,1.0' : '1.0,0.0,0.0,1.0'); eyeMat.set(k, m); } o.material = eyeMat.get(k); }
    const cv = A.renderer.domElement, k = document.createElement('canvas'); k.width = cv.width; k.height = cv.height; const g = k.getContext('2d', { willReadFrequently: true });
    const shot = () => { sc.background = null; A.draw(sc, A.cam); g.clearRect(0, 0, k.width, k.height); g.drawImage(cv, 0, 0); return g.getImageData(0, 0, k.width, k.height).data; };
    // 片目を 48 mm の枠に大写しにして測る。返り値は mm
    A.eye = (side) => { const c = A.cam, H = A.ch.bones.Head, sk = A.ch.skins[0].skeleton, i = sk.bones.indexOf(H), M = H.matrixWorld.clone().multiply(sk.boneInverses[i]), e = new V(.038 * side, 1.544, .060).applyMatrix4(M), f = c.fov, a = c.aspect, q = c.quaternion.clone();
      const nz = new V(.35 * side, 0, 1).normalize().transformDirection(M), see = nz.dot(c.position.clone().sub(e).normalize()); c.up.set(0, 1, 0).transformDirection(M); c.lookAt(e); c.up.set(0, 1, 0); c.fov = 2 * Math.atan(.024 / c.position.distanceTo(e)) * 180 / Math.PI; c.aspect = 1; c.updateProjectionMatrix(); c.updateMatrixWorld();
      const cq = c.quaternion.clone(), cpos = c.position.clone(), x = shot(); for (const o of iris) o.layers.set(5); const y = shot(); for (const o of iris) o.layers.set(0); c.fov = f; c.aspect = a; c.quaternion.copy(q); c.updateProjectionMatrix(); c.updateMatrixWorld();
      const W = k.width, h = k.height, mm = 48 / h;
      // 眼球の中心: 目の開いた所の中央（38.0, 1546.1）から、半径 18.5 mm だけ奥。ここが画面のどこに写るかと、瞳の位置をくらべる
      const R = 18.5, o3 = new V(.038 * side, 1.5461, .0600 - R / 1000).applyMatrix4(M), rt = new V(1, 0, 0).applyQuaternion(cq), u3 = new V(0, 1, 0).applyQuaternion(cq), oc = o3.sub(e), dist = cpos.distanceTo(e), kk = dist / (dist + R / 1000), sx = oc.dot(rt) * 1000 * kk, sy = oc.dot(u3) * 1000 * kk; let px = 0, py = 0, nP = 0, ix = 0, nI = 0, leak = 0; for (let j = 0; j < h; j++) for (let l = 0; l < W; l++) { const t = (j * W + l) * 4, G = x[t + 1] > 128 && x[t] < 90, B2 = y[t + 2] > 128 && y[t] < 90; if (G && x[t + 2] > 128) { nP++; px += l; py += j; } if (G) { nI++; ix += l; if (!B2 && ![-3, -2, -1, 1, 2, 3].some((q) => { const z = ((j + q) * W + l) * 4; return y[z + 2] > 128 && y[z] < 90; })) leak++; } }
      if (!nP) return { see, none: true }; const ang = (v) => Math.asin(Math.max(-1, Math.min(1, v / R))) * 180 / Math.PI;
      return { see, up: ang((h / 2 - py / nP) * mm - sy), side: ang((px / nP - W / 2) * mm - sx), leak: leak * mm * mm, area: nI * mm * mm }; };
    A.view = (y, p, d, f = 90) => { const C = A.C; C.tYaw = C.yaw = A.P.yaw + y * Math.PI / 180; C.tPitch = C.pitch = p; C.tDist = C.dist = d; A.ch.canBlink = false; A.ch.blinkP = -1; for (let i = 0; i < f; i++) A.frame(1 / 60); return [A.eye(1), A.eye(-1)]; };
  }); return p;
};
const sum = { up: [], cross: [], leak: 0 };
const judge = (name, r, lim = [8, 9]) => { const s = r.filter((e) => !e.none && e.see > .5); if (!s.length) return say(false, name + ' 目が写らない'); const top = (k) => s.reduce((a, e) => Math.abs(e[k]) > Math.abs(a) ? e[k] : a, 0), up = top('up'), side = s.reduce((a, e) => e.see > a.see ? e : a).side, leak = Math.max(...s.map((e) => e.leak)), cross = s.length > 1 ? (r[1].side - r[0].side) / 2 : null;
  sum.up.push(up); if (cross !== null) sum.cross.push(cross); sum.leak = Math.max(sum.leak, leak); say(Math.abs(up) < lim[0] && Math.abs(side) < lim[1] && (cross === null || cross < 4) && leak < .5, `${name}  上下 ${up.toFixed(1)}°  左右 ${side.toFixed(1)}°  寄り目 ${cross === null ? '-' : cross.toFixed(1) + '°'}  はみ出し ${leak.toFixed(2)} mm²`); };
const views = async (vs) => { const p = await open(); for (const [y, t, d] of vs) judge(`正面から ${y}° 高さ ${t} 距離 ${d}`, await p.evaluate(([y, t, d]) => __akane.view(y, t, d), [y, t, d])); await p.close(); };
const moves = async () => {
  const p = await open();
  for (const [c, f] of CLIP) judge(`${c} ${f} コマ目`, await p.evaluate(([c, f]) => { const A = __akane; A.ch.stop(0); A.view(0, 0, 1.4, 60); A.ch.play(c, .05); const r = A.view(0, 0, 1.4, f); A.ch.stop(0); return r; }, [c, f]), c === 'Cheer' ? [13, 9] : undefined);                          // 応援は頭を大きくそらすので、黒目を下げきっても少し足りない
  if (await p.evaluate(() => !!__akane.ch.gaze)) {
    const r = await p.evaluate(() => { const A = __akane, G = A.ch.gaze, E = G.eyes[0], L = () => { const l = E.parts.Light.uEyeM.value, i = E.parts.Iris.uEyeM.value; return [l.x - i.x, l.y - i.y].map((v) => v * 1000); }, o = {}; A.ch.stop(0); G.off = [0, 0]; A.view(0, 0, 1.2, 150); G.next = 99; G.off = [0, 0]; A.view(0, 0, 1.2, 90); const base = L();
      let top = 0; A.C.tYaw += .9; for (let i = 0; i < 40; i++) { A.frame(1 / 60); const l = L(), it = E.parts.Iris.uEyeM.value.x * 1000; top = Math.max(top, Math.abs(l[0] - it * -.20)); } for (let i = 0; i < 160; i++) A.frame(1 / 60); o.sway = top; o.rest = Math.abs(L()[0] - E.parts.Iris.uEyeM.value.x * 1000 * -.20);
      const h0 = A.view(0, 0, 1.2, 90)[0].area; A.ch.canBlink = true; A.ch.blinkP = 0; const s = []; for (let i = 0; i < 24; i++) { A.ch.blinkT = 9; A.frame(1 / 60); s.push(A.eye(1).area || 0); } o.shut = Math.min(...s) / h0; o.back = s.at(-1) / h0;
      A.view(0, -.38, 1.0, 120); o.down = G.lid; A.view(0, .5, 1.0, 120); o.up = G.wide; const sw = [...document.querySelectorAll('label.chk')].find((l) => l.textContent === 'カメラ目線').firstChild; sw.click(); A.view(60, 0, 1.2, 150); o.off = Math.max(Math.abs(E.out.x * 1000), Math.abs(A.ch.look.x) * 10); sw.click(); A.view(60, 0, 1.2, 150); o.on = A.ch.look.x; return o; });
    say(r.sway > .25 && r.rest < .08, `光の揺れ  動かした直後 ${r.sway.toFixed(2)} mm → 止まると ${r.rest.toFixed(2)} mm`); say(r.shut < .02 && r.back > .9, `まばたき  閉じたとき ${(r.shut * 100).toFixed(0)}% → 開くと ${(r.back * 100).toFixed(0)}%`);
    say(r.down > .03 && r.up > .05, `まぶたの追従  下を見ると ${r.down.toFixed(2)} 下がり、上を見ると ${r.up.toFixed(2)} 上がる`); say(r.off < .5 && r.on > .8, `画面の「カメラ目線」を切ると正面へ戻り、入れるとまた見る  ずれ ${r.off.toFixed(2)} mm`);
  } else say(false, '光の揺れ・まぶたの追従  この版にはない');
  await p.close();
};
await Promise.all([views(VIEW.filter((_, i) => i % 3 === 0)), views(VIEW.filter((_, i) => i % 3 === 1)), views(VIEW.filter((_, i) => i % 3 === 2)), moves()]);
console.log(ng || bad.length ? `不合格 ${ng} / ${n}` : `合格 ${n} 通り`, `上下のずれ 平均 ${(sum.up.reduce((a, x) => a + x, 0) / sum.up.length).toFixed(1)}° 最大 ${sum.up.reduce((a, x) => Math.abs(x) > Math.abs(a) ? x : a, 0).toFixed(1)}°  寄り目 最大 ${Math.max(...sum.cross).toFixed(1)}°`, '画面のエラー', bad.length, bad.slice(0, 2)); await b.close(); srv.close(); process.exit(ng || bad.length ? 1 : 0);
