// 制作の記録のページ (web/gallery) に載せる図を、デモの画面から撮る。先に node build.mjs で docs を作っておく。
//   node test/shots.mjs                      全部
//   node test/shots.mjs shade eye            一部だけ（sheet / shade / eye / bones / cloth / hands / slope / seats / maps / ui）
// 出力は gallery/img/fig_*.webp
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url)), D = path.join(HERE, '../../docs'), OUT = path.join(HERE, '../gallery/img'), T = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(D, p); if (!f.startsWith(D) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });

async function open(query, w = 380, h = 380, opt = {}) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2, ...opt }); p.on('pageerror', (e) => console.log('画面のエラー', e.message));
  await p.goto(`http://localhost:${srv.address().port}/?manual&${query}`); await p.waitForFunction('document.body.classList.contains("ready")', null, { timeout: 60000 });
  await p.evaluate(() => {
    const A = __akane, V = A.ch.root.position.constructor; A.S.sparkle = false; A.ch.canBlink = false;
    // 描かずに時間だけ進める
    A.run = (n, dt = 1 / 60) => { const r = A.renderer.render; A.renderer.render = () => {}; for (let i = 0; i < n; i++) A.frame(dt); A.renderer.render = r; };
    // 見る所 at、左右 yaw（0 = 本人の正面）、上下 pitch、縦に収める長さ span
    A.aim = (at, yaw, pitch, span, fov = 22) => { const c = A.cam, d = span / 2 / Math.tan(fov * Math.PI / 360), y = A.P.yaw + yaw; A.keep ||= c.fov; c.fov = fov; c.position.set(at.x + Math.sin(y) * Math.cos(pitch) * d, at.y + Math.sin(pitch) * d, at.z + Math.cos(y) * Math.cos(pitch) * d); c.lookAt(at.x, at.y, at.z); c.updateProjectionMatrix(); c.updateMatrixWorld(true); };
    A.bone = (n) => A.ch.bones[n].getWorldPosition(new V()); A.V = V;
    // 撮る。over: 上に線を描く関数 (g, 画面の位置へ直す関数)
    A.shot = (over, post = true, w = 0, q = .86, fade = 0) => {
      if (post) A.post.render(A.scene, A.cam, A.S.shojo, A.W.night); else { A.renderer.setRenderTarget(null); A.renderer.render(A.scene, A.cam); }
      const s = A.renderer.domElement, c = document.createElement('canvas'); c.width = w || s.width; c.height = Math.round(s.height * c.width / s.width); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(s, 0, 0, c.width, c.height);
      if (fade) { g.fillStyle = `rgba(255,255,255,${fade})`; g.fillRect(0, 0, c.width, c.height); }
      if (over) { g.lineCap = g.lineJoin = 'round'; over(g, (p) => { const v = p.clone().project(A.cam); return [(v.x * .5 + .5) * c.width, (-v.y * .5 + .5) * c.height, v.z]; }); } return c.toDataURL('image/webp', q);
    };
    A.plain = () => { A.W.group.visible = false; A.scene.background = null; A.scene.fog = null; A.renderer.setClearColor('#ffffff', 1); A.scene.traverse((o) => { if (o.isMesh && o.geometry.type === 'PlaneGeometry') o.visible = false; }); };
  }); return p;
}
const save = (n, url) => { const d = Buffer.from(url.split(',')[1], 'base64'); fs.writeFileSync(path.join(OUT, n + '.webp'), d); console.log(n, Math.round(d.length / 1024), 'KB'); };

const JOB = {
  // 最初にもらった 9 方向の顔の絵と、同じ向き・同じ大きさで並べる（目線は正面）
  async sheet() {
    const p = await open('q=high&map=studio&look=0', 418, 418); save('ref_heads_3d', await p.evaluate(async () => {
      const A = __akane; A.S.look = false; A.run(40); A.plain(); A.ch.skins[0].skeleton.pose(); A.scene.updateMatrixWorld(true);
      const c = document.createElement('canvas'), at = A.bone('Hips'); at.x = A.ch.root.position.x; at.z = A.ch.root.position.z; at.y = A.ch.root.position.y + 1.534; c.width = c.height = 1254; const g = c.getContext('2d');
      for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const q = at.clone(); q.y += [.012, .013, .006][j]; A.aim(q, [-.58, 0, .58][i], [.42, 0, -.42][j], .322, 9); const im = new Image(); im.src = A.shot(null, false, 418, .96); await im.decode(); g.drawImage(im, i * 418, j * 418); }
      return c.toDataURL('image/webp', .88);
    })); await p.close();
  },
  // 色が付いていく順番
  async shade() {
    const p = await open('q=high&map=studio', 380, 470); await p.evaluate(() => { const A = __akane; A.run(40); A.at = A.bone('Head'); A.at.y += .035; A.aim(A.at, .42, .02, .46); A.mats = new Set(); A.ch.model.traverse((o) => { if (o.isSkinnedMesh && o.material.uniforms?.uShade) A.mats.add(o.material); }); A.was = new Map([...A.mats].map((m) => [m, { thr: m.uniforms.uThr.value, rim: m.uniforms.uRim.value, spec: m.uniforms.uSpec.value, lift: m.uniforms.uLiftK.value, hl: m.uniforms.uHl.value.clone(), soft: m.uniforms.uSoft.value }])); });
    for (let i = 0; i < 6; i++) save('fig_shade_' + (i + 1), await p.evaluate((i) => {
      const A = __akane, L = [...A.mats][0].uniforms; for (const [m, w] of A.was) { const u = m.uniforms; u.uThr.value = i < 1 ? -9 : w.thr; u.uRim.value = i < 3 ? 0 : w.rim; u.uSpec.value = i < 3 ? 0 : w.spec; u.uLiftK.value = i < 2 ? 0 : w.lift; }
      for (const o of A.ch.outlines) o.layers.set(i < 3 ? 5 : 0); L.uShojo.value = i < 4 ? 0 : A.S.shojo; L.uLight.value.set(Math.sin(A.P.yaw + 1.25), .62, Math.cos(A.P.yaw + 1.25)).normalize();   // 段階が見やすいように、光は横から
      return A.shot(null, i > 4);
    }, i)); await p.close();
  },
  // 目の部品を 1 つずつ足す
  async eye() {
    const p = await open('q=high&map=studio&look=0', 380, 380); await p.evaluate(() => { const A = __akane; A.S.look = false; A.run(30); A.plain(); A.at = A.bone('Eye_L'); const q = A.ch.root.getWorldQuaternion(new A.ch.root.quaternion.constructor()); A.at.add(new A.V(.0285, .002, .05).applyQuaternion(q)); A.aim(A.at, .30, .02, .056, 14); A.all = []; A.ch.model.traverse((o) => { if (o.isSkinnedMesh) A.all.push(o); }); A.vis = A.all.map((o) => o.visible); });
    const S = [/_L_Sclera/, /_L_(Sclera|Iris)/, /_L_(Sclera|Iris|Ring)/, /_L_(Sclera|Iris|Ring|Pupil)/, /_L_(Sclera|Iris|Ring|Pupil|Light)/, /_L_|Head|Lash|Brow|Neck/];
    for (let i = 0; i < S.length; i++) save('fig_eye_' + (i + 1), await p.evaluate((s) => { const A = __akane, r = new RegExp(s); A.all.forEach((o, i) => { o.visible = A.vis[i] && r.test(o.name + (o.parent?.name || '')); }); return A.shot(null, false, 480); }, S[i].source)); await p.close();
  },
  // 骨
  async bones() {
    const p = await open('q=high&map=studio', 400, 640); const J = JSON.parse(fs.readFileSync(path.join(D, 'model/akane.json'))).bones;
    const f = (yaw, y, span) => p.evaluate(([J, yaw, y, span]) => {
      const A = __akane; if (!A.ok) { A.run(40); A.plain(); A.ok = 1; } const at = A.P.pos.clone(); at.y += y; A.aim(at, yaw, .03, span);
      return A.shot((g, at) => { const k = g.canvas.height / 1280; for (const col of ['#3b6fb6', '#b7791f', '#c03f5c']) for (const b of J) { const c = /^(Hair|Earring|Bust)/.test(b.n) ? '#3b6fb6' : /Half/.test(b.n) ? '#b7791f' : '#c03f5c'; if (c !== col || /^(Eye|Bust)/.test(b.n)) continue; const o = A.ch.bones[b.n], L = Math.hypot(...b.t.map((v, i) => v - b.h[i])), p = at(o.getWorldPosition(new A.V())), q = at(o.localToWorld(new A.V(0, L, 0))), d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, w = Math.min(9 * k, d * .16), nx = -(q[1] - p[1]) / d * w, ny = (q[0] - p[0]) / d * w, mx = p[0] + (q[0] - p[0]) * .18, my = p[1] + (q[1] - p[1]) * .18;
        g.fillStyle = c + '66'; g.strokeStyle = c; g.lineWidth = 2 * k; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(mx + nx, my + ny); g.lineTo(q[0], q[1]); g.lineTo(mx - nx, my - ny); g.closePath(); g.fill(); g.stroke(); } }, false, 0, .86, .45);
    }, [J, yaw, y, span]);
    save('fig_bones', await f(.5, .86, 1.86)); await p.setViewportSize({ width: 400, height: 400 }); await p.waitForTimeout(300); save('fig_bones_head', await f(.75, 1.56, .46)); await p.close();
  },
  // スカートと裾の、布の網目
  async cloth() {
    for (const [w, clip, n, y, span, yaw, name] of [['sundress', 'walk', 70, .50, .98, .75, 'skirt'], ['hoodie', 'walk', 70, 1.30, .80, .18, 'hem']]) {
      const p = await open(`q=high&map=studio&wear=${w}`, 400, 440); await p.evaluate(([n]) => { const A = __akane; A.run(60); A.stick.x = 0; A.stick.y = -.55; A.run(n); }, [n]);
      for (const k of [0, 1]) save(`fig_cloth_${name}_${k + 1}`, await p.evaluate(([k, y, span, yaw]) => {
        const A = __akane, at = A.P.pos.clone(); at.y += y; A.aim(at, yaw, .05, span); return A.shot(k ? (g, at) => {
          const s = g.canvas.height / 880, eye = A.cam.position; for (const d of A.ch.wear.dynamic) { if (!d.C || !d.R || !d.p || d.p.length < d.C * d.R * 3) continue; const P = (c, r) => { const i = ((c + d.C) % d.C + r * d.C) * 3; return new A.V(d.p[i], d.p[i + 1], d.p[i + 2]); };
            const mid = []; for (let r = 0; r < d.R; r++) { const m = new A.V(); for (let c = 0; c < d.C; c++) m.add(P(c, r)); mid.push(m.multiplyScalar(1 / d.C)); } const see = (c, r) => { const q = P(c, r), n = q.clone().sub(mid[r]); n.y = 0; return n.dot(eye.clone().sub(q)) > 0; };
            g.strokeStyle = '#3b6fb6'; g.lineWidth = 1.6 * s; for (let r = 0; r < d.R; r++) for (let c = 0; c < d.C; c++) { if (!see(c, r)) continue; const a = at(P(c, r)); for (const [cc, rr] of [[c + 1, r], [c, r + 1]]) { if (rr >= d.R || (d.open && cc >= d.C) || !see((cc + d.C) % d.C, rr)) continue; const b = at(P(cc, rr)); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
            g.fillStyle = '#c03f5c'; for (let r = 0; r < d.R; r++) for (let c = 0; c < d.C; c++) if (see(c, r)) { const a = at(P(c, r)); g.beginPath(); g.arc(a[0], a[1], 3 * s, 0, 7); g.fill(); } }
        } : null, true, 0, .86, k ? .25 : 0);
      }, [k, y, span, yaw])); await p.close();
    }
  },
  // 指のしぐさ 8 種類
  async hands() {
    const p = await open('q=high&map=studio', 340, 340);
    for (const [id, t] of [['peace', 1.5], ['fox', 1.6], ['ok', 1.5], ['heart', 1.5], ['count', 1.9], ['ripple', 2.4], ['snap', .62], ['coin', 4.0]]) save('fig_hand_' + id, await p.evaluate(([id, t]) => {
      const A = __akane; A.ch.stop(0); A.run(70); A.trick(id); A.run(Math.round(t * 60)); const l = A.bone('Middle1_L'), r = A.bone('Middle1_R'), h = l.y > r.y ? l : r; h.y += .015; A.aim(h, .12, .02, id === 'coin' ? .22 : .25); return A.shot(null, true, 480);
    }, [id, t])); await p.close();
  },
  // 坂での足の着き方。直す前は、平らな地面のつもりの足のまま
  async slope() {
    const p = await open('q=mid&map=snow', 460, 330);
    await p.evaluate(() => { const A = __akane, W = A.W; let b = [0]; for (let x = -W.bound; x < W.bound; x += .7) for (let z = -W.bound; z < W.bound; z += .7) { const e = .2, gx = (W.height(x + e, z) - W.height(x - e, z)) / .4, gz = (W.height(x, z + e) - W.height(x, z - e)) / .4, s = Math.hypot(gx, gz); if (s > b[0] && s < .55 && Math.hypot(x, z) > 6 && Math.hypot(x, z) < W.bound - 1) b = [s, x, z, Math.atan2(gx, gz)]; } A.slope = b; A.P.pos.set(b[1], W.height(b[1], b[2]), b[2]); A.P.yaw = A.C.yaw = A.C.tYaw = b[3]; A.D.reset(b[3]); A.W.group.traverse((o) => { if (o.isInstancedMesh) o.visible = false; }); });
    for (const k of [0, 1]) save('fig_slope_' + (k + 1), await p.evaluate((k) => { const A = __akane, F = A.ch.feet, u = F.update; if (!k) F.update = () => {}; A.run(80); const at = A.P.pos.clone(); at.y += .13; A.aim(at, Math.PI / 2, .03, .46); const r = A.shot(); F.update = u; return r; }, k)); console.log(await p.evaluate(() => Math.round(Math.atan(__akane.slope[0]) * 57.3) + ' 度')); await p.close();
  },
  // 平らな面から見つけた、座れる場所
  async seats() {
    const p = await open('q=mid&map=field', 560, 400); console.log('座れる場所', await p.evaluate(async () => { const o = {}, A = __akane; for (const m of ['beach', 'night', 'snow', 'studio', 'field']) { await A.go(m, true); o[m] = A.W.seats.length; } return JSON.stringify(o); })); save('fig_seats', await p.evaluate(() => {
      const A = __akane; A.run(20); const L = A.W.seats, c = new A.V(); for (const s of L) c.add(new A.V(s.x, 0, s.z)); c.multiplyScalar(1 / L.length); c.y = A.W.height(c.x, c.z); const R = Math.max(...L.map((s) => Math.hypot(s.x - c.x, s.z - c.z))); A.aim(c, .5, .72, R * 1.7, 34);
      return A.shot((g, at) => { const k = g.canvas.height / 800; for (const s of L) { const y = s.y ?? A.W.height(s.x, s.z) + .44, a = at(new A.V(s.x, y, s.z)), b = at(new A.V(s.x + Math.sin(s.yaw) * 1.1, y, s.z + Math.cos(s.yaw) * 1.1)); g.strokeStyle = '#fff'; g.lineWidth = 7 * k; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.strokeStyle = '#c03f5c'; g.lineWidth = 3.5 * k; g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(a[0], a[1], 10 * k, 0, 7); g.fill(); g.fillStyle = '#c03f5c'; g.beginPath(); g.arc(a[0], a[1], 7 * k, 0, 7); g.fill(); } });
    })); await p.close();
  },
  // 5 つの場所
  async maps() {
    for (const [m, w, yaw] of [['field', 'casual', .5], ['beach', 'sundress', -.5], ['night', 'yukata', .45], ['snow', 'coat', -.45], ['studio', 'cafe', .4]]) { const p = await open(`q=high&map=${m}&wear=${w}`, 480, 320); save('fig_map_' + m, await p.evaluate((yaw) => { const A = __akane; A.S.sparkle = true; A.run(60); const at = A.P.pos.clone(); at.y += 1.05; A.aim(at, yaw, .07, 2.5, 38); return A.shot(null, true, 800, .82); }, yaw)); await p.close(); }
  },
  // 操作の画面
  async ui() {
    for (const [n, w, h, o] of [['pc', 1280, 760, { deviceScaleFactor: 1 }], ['phone', 390, 760, { hasTouch: true, isMobile: true, deviceScaleFactor: 2 }]]) { const p = await open('q=mid&map=field', w, h, o); await p.addStyleTag({ content: '#say{display:none}' }); await p.evaluate(() => { __akane.run(90); __akane.frame(0, true); }); const f = path.join(OUT, `fig_ui_${n}.png`); await p.waitForTimeout(900); await p.evaluate(() => { __akane.frame(1 / 60); }); await p.screenshot({ path: f }); const u = await p.evaluate(async (d) => { const i = new Image(); i.src = 'data:image/png;base64,' + d; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/webp', .84); }, fs.readFileSync(f).toString('base64')); fs.unlinkSync(f); save('fig_ui_' + n, u); await p.close(); }
  },
};
for (const n of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(JOB)) await JOB[n]();
await b.close(); srv.close();
