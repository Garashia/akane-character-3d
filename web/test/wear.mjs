// 着せ替えの検査: 全部の服 × 全部の動きを実際の画面で動かし、読み込み失敗・計算の破綻・スカートが脚へ潜ること・体の隠し忘れを調べる
//   node test/wear.mjs [服 ...]
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url)), D = path.join(HERE, '../../docs'), T = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(D, p); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 240, height: 320 } }), bad = [];
p.on('pageerror', (e) => bad.push(e.message)); p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text())) bad.push(m.text().slice(0, 300)); }); p.on('requestfailed', (r) => { if (!/ERR_ABORTED/.test(r.failure()?.errorText || '')) bad.push(r.url()); });
await p.goto(`http://localhost:${srv.address().port}/?q=low&map=studio&manual`); await p.waitForFunction('document.body.classList.contains("ready")', null, { timeout: 60000 });
const L = await p.evaluate(async () => (await __akane.ch.wear.index()).map((x) => [x.id, Object.keys(x.tints).length])), want = process.argv.slice(2); let ng = 0, n = 0;
for (const [id, tints] of L) {
  if (want.length && !want.includes(id)) continue;
  const r = await p.evaluate(async ([id, tints]) => {
    const A = __akane, ch = A.ch, w = ch.wear, out = []; const draw = A.renderer.render; A.renderer.render = () => {}; await w.set(id); const s = w.dynamic.includes(w.skirt) ? w.skirt : null;
    const see = (re) => { let v = 0; ch.model.traverse((o) => { if (!o.isSkinnedMesh || !re.test(o.name + '|' + (o.parent?.name || ''))) return; let q = o, on = true; while (q) { on &&= q.visible; q = q.parent; } v += on; }); return v; };
    const casual = id === 'casual'; if (!!see(/Akane_(Shirt|Jeans|Arms|Neck)/) !== casual) out.push('Tシャツの出し入れ'); if (!!see(/wear_Akane_Body/) === casual) out.push('素体の出し入れ');
    const hem = s ? w.now.h.skirt.z1 / 1000 : 0, off = ch.sitting() === 'Sit' ? 'Seiza' : 'Sit';                                             // すそより下の節には布が無い。座り方は服で決まる
    for (const c of Object.keys(ch.act)) {
      if (c.startsWith(off)) continue;
      ch.reset(); if (['Idle', 'Walk', 'Run'].includes(c)) { ch.stop(0); ch.setSpeed(c === 'Idle' ? 0 : ch.info.clips[c].speed); } else { ch.setSpeed(0); ch.play(c, .01); if (c === 'Fall') ch.act.Fall.play(); }
      let deep = 0, len = 0, nan = false, slow = 0; const F = Math.ceil(ch.info.clips[c].sec * 60);
      for (let i = 0; i < F; i++) {
        ch.update(1 / 60); if (!s) continue; if (!(i % 6)) for (let j = 0; j < 12; j++) for (let k = 1; k <= 5; k++) {
          const q = s.p[j][k], g = s.p[j][k - 1]; if (!Number.isFinite(q.x + q.y + q.z)) nan = true; len = Math.max(len, Math.abs(q.distanceTo(g) / s.len[j][k - 1] - 1));
          if (s.rest[j][k].y < hem - .04) continue; const t = q.clone(); s.push(t, 0, [Math.sin(j * Math.PI / 6), -Math.cos(j * Math.PI / 6)], 9, true); if (i > 20) deep = Math.max(deep, t.distanceTo(q) * 1000);           // 余裕 0 の断面で押し出された分 = 脚の中にいた深さ
        }
      }
      if (nan) out.push(c + ' 計算の破綻'); if (len > .5) out.push(c + ' 布が伸びすぎ ' + len.toFixed(2)); if (deep > 25) out.push(`${c} 脚の中 ${deep.toFixed(0)} mm`); ch.stop(0);
    }
    for (let i = 0; i < tints; i++) await w.set(id, Object.keys(w.list.find((x) => x.id === id).tints)[i]);
    ch.setSpeed(0); A.renderer.render = draw; A.frame(1 / 60); return out;
  }, [id, tints]);
  n++; if (r.length) { ng++; console.log('NG', id, r.join(' / ')); }
}
console.log(`服 ${n} 着  NG ${ng}  画面のエラー ${bad.length}`, bad.slice(0, 5)); await b.close(); srv.close(); process.exit(ng || bad.length ? 1 : 0);
