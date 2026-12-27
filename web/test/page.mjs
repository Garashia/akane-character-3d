// 検査で使う画面の用意: docs のフォルダを配り、手動でコマを送れる状態のページを開く。playwright が必要
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
export const DOCS = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../docs'), TYPE = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp' };
export async function open(docs = DOCS) {
  const D = path.resolve(docs), srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(D, p); if (!f.startsWith(D) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPE[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  const b = await chromium.launch(), errs = []; let bad = 0;
  return {
    errs, say: (ok, t) => { console.log((ok ? '○ ' : '× ') + t); if (!ok) bad++; },
    // query: map=… wear=…。ページの中では __akane.frame(1/60) で 1 コマずつ進める。絵は描かない
    async page(query = '') { const p = await b.newPage({ viewport: { width: 64, height: 64 } }); p.on('pageerror', (e) => errs.push(e.message)); await p.goto(`http://localhost:${srv.address().port}/?q=low&manual&${query}`); await p.waitForFunction('document.body.classList.contains("ready")', null, { timeout: 60000 }); await p.evaluate(() => { __akane.renderer.render = () => {}; __akane.S.look = false; __akane.ch.canBlink = false; }); return p; },
    async done() { await b.close(); srv.close(); if (errs.length) { bad++; console.log('画面のエラー', errs.slice(0, 3)); } console.log(bad ? `失敗 ${bad}` : '合格'); process.exit(bad ? 1 : 0); },
  };
}
