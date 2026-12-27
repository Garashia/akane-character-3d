// 動きの検査: 歩き出し・止まる・振り向く・跳ぶ・着地・しぐさの切り替えで、体の速度が急に飛ばないこと、足が滑らないこと、やわらかい部分が自然な幅で揺れて収まること
//   node web/test/motion.mjs [docs のフォルダ]      playwright が必要。外れたら終了コード 1
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const D = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '../../docs'));
const TYPE = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(D, p); if (!f.startsWith(D) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPE[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch(), page = await b.newPage({ viewport: { width: 64, height: 64 } }), errs = []; page.on('pageerror', (e) => errs.push(e.message));
await page.goto(`http://localhost:${srv.address().port}/?q=low&map=studio&manual`); await page.waitForFunction('document.body.classList.contains("ready")', null, { timeout: 60000 });
const R = await page.evaluate(async () => {
  const A = __akane, { ch, P, C, key } = A, B = ch.bones, V = P.pos.constructor, N = ['Hips', 'Chest', 'Head', 'Hand_L', 'Hand_R', 'Foot_L', 'Foot_R'], info = await (await fetch('model/akane.json')).json(), bl = Object.fromEntries(info.bones.map((b) => [b.n, Math.hypot(...b.t.map((v, i) => v - b.h[i]))]));
  A.renderer.render = () => {}; A.S.look = false; const fps = 60, out = {};
  const reset = () => { for (const k in key) key[k] = 0; ch.stop(0); P.pos.set(0, 0, 4); P.pos.y = A.W.height(0, 4); P.vel.set(0, 0, 0); P.vy = 0; P.air = false; P.prep = 0; P.yaw = Math.PI; C.yaw = C.tYaw = 0; for (let i = 0; i < 90; i++) { C.tYaw = C.yaw = 0; A.frame(1 / fps); } };
  // 1 コマごとの記録
  const film = (sec, act) => { const L = []; for (let i = 0; i < sec * fps; i++) { act?.(i / fps); C.tYaw = C.yaw = 0; A.frame(1 / fps); const o = { yaw: P.yaw, act: A.act?.state || '', skid: A.act?.state === 'brake' && P.vel.length() > .1, v: P.vel.toArray(), air: P.air, y: P.pos.y - A.W.height(P.pos.x, P.pos.z) }; for (const n of N) o[n] = B[n].getWorldPosition(new V()).toArray();
    const c = B.Chest; o.bust = ['Bust_L', 'Bust_R'].map((n) => c.worldToLocal(B[n].localToWorld(new V(0, bl[n], 0))).toArray()); L.push(o); } return L; };
  const space = (at) => { let d = 0; return (t) => { if (t >= at && !d) { d = 1; document.body.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', bubbles: true })); } }; };
  const S = {
    '歩き出して止まる': [3.2, (t) => { key.u = t > .1 && t < 1.6 ? 1 : 0; }], '走って止まる': [3.6, (t) => { key.run = 1; key.u = t > .1 && t < 1.9 ? 1 : 0; }],
    '歩いて直角に曲がる': [3, (t) => { key.u = t > .1 && t < 1.4 ? 1 : 0; key.r = t >= 1.4 && t < 2.7 ? 1 : 0; }], '走って振り返る': [3.2, (t) => { key.run = 1; key.u = t > .1 && t < 1.6 ? 1 : 0; key.d = t >= 1.6 ? 1 : 0; }],
    'その場で跳ぶ': [3.2, space(.2)], '走りながら跳ぶ': [3.2, ((j) => (t) => { key.run = 1; key.u = 1; j(t); })(space(1.3))],
    '手をふる → やったー': [3, ((f) => (t) => { if (t > .2 && !f.a) { f.a = 1; A.emote('Wave'); } if (t > 1.1 && !f.b) { f.b = 1; A.emote('Cheer'); } })({})], 'すわる → 立つ': [4.6, ((f) => (t) => { if (t > .2 && !f.a) { f.a = 1; A.emote('Sit'); } if (t > 2.4 && !f.b) { f.b = 1; A.emote('Sit'); } })({})], 'すわっていて歩き出す': [4.6, ((f) => (t) => { if (t > .2 && !f.a) { f.a = 1; A.emote('Sit'); } key.u = t > 2.4 ? 1 : 0; })({})],
  };
  for (const [n, [sec, act]] of Object.entries(S)) { reset(); out[n] = film(sec, act); }
  reset(); out['立っている'] = film(2); out['一定の速さで歩く'] = (key.u = 1, film(1.5), film(1.5)); key.u = 0;
  return out;
});
await b.close(); srv.close();
const sub = (a, b) => a.map((v, i) => v - b[i]), len = (a) => Math.hypot(...a), flat = (a) => Math.hypot(a[0], a[2]), fps = 60; let bad = 0; const say = (ok, t) => { console.log((ok ? '○ ' : '× ') + t); bad += !ok; };
// 床を蹴る・着地する・急に振り返るときは、体重の 4〜5 倍の力がかかるので、その分だけ大きい変化を許す（1 コマ 1 m/s ≒ 6G）
const JOLT = { Hips: .45, Chest: .55, Head: .65, Hand_L: 1.6, Hand_R: 1.6 }, HARD = { Hips: 1.0, Chest: 1.0, Head: 1.25, Hand_L: 2.7, Hand_R: 2.7 }, rest = R['立っている'][0].bust;
if (process.env.RAW) fs.writeFileSync(process.env.RAW, JSON.stringify(R));
for (const [n, L] of Object.entries(R)) {
  // 速度が 1 コマでどれだけ変わったか（m/s）。床からの力で変わる分より大きければ、姿勢が飛んでいる
  const Lm = /跳ぶ|振り返る|走って止まる/.test(n) ? HARD : JOLT, J = Object.keys(JOLT).map((k) => { let m = 0, at = 0; for (let i = 2; i < L.length; i++) { const d = len(sub(sub(L[i][k], L[i - 1][k]), sub(L[i - 1][k], L[i - 2][k]))) * fps; if (d > m) { m = d; at = i / fps; } } return [k, m, at]; });
  const over = J.filter(([k, m]) => m > Lm[k]); say(!over.length, `${n}: 1 コマの速度変化 ${J.map(([k, m, t]) => `${k} ${m.toFixed(2)}@${t.toFixed(2)}`).join('  ')}`);
}
// 横滑り: 体の向きと進む向きのずれ
for (const n of ['歩いて直角に曲がる', '走って振り返る']) { let m = 0, sp = 9; for (const f of R[n]) { const s = flat(f.v); if (s > .5) m = Math.max(m, Math.abs(Math.atan2(Math.sin(Math.atan2(f.v[0], f.v[2]) - f.yaw), Math.cos(Math.atan2(f.v[0], f.v[2]) - f.yaw))) * 180 / Math.PI); sp = Math.min(sp, s); } const turn = R[n].some((f) => f.act === 'turn'); say(m < (turn ? 100 : 60), `${n}: 体の向きと進む向きのずれ 最大 ${m.toFixed(0)}°${turn ? '（横向きになって踏ん張る折り返し）' : ''}`); }
// 足のすべり: 止まるとき、床に着いている足が動いた長さ。急停止で、わざと滑りながら踏ん張っている間（skid）は数えない
for (const n of ['歩き出して止まる', '走って止まる', 'その場で跳ぶ']) { const L = R[n], low = Math.min(...L.map((f) => Math.min(f.Foot_L[1], f.Foot_R[1]))), t0 = n === 'その場で跳ぶ' ? L.findIndex((f, i) => i > 30 && !f.air && L[i - 1].air) : (n[0] === '歩' ? 1.6 : 1.9) * fps; let s = 0; for (let i = Math.max(t0, 1); i < L.length; i++) for (const k of ['Foot_L', 'Foot_R']) if (!L[i].skid && L[i][k][1] < low + .010 && L[i - 1][k][1] < low + .010) s += flat(sub(L[i][k], L[i - 1][k])); say(s < .12, `${n}: 止まるときに足が床をすべった長さ ${(s * 100).toFixed(1)} cm`); }
// やわらかい部分: 胸の骨の先が、胸郭から見てどれだけ動いたか
const off = (f) => Math.max(...f.bust.map((p, i) => len(sub(p, rest[i])))) * 1000, most = (L) => Math.max(...L.map(off)), J = R['その場で跳ぶ'], land = J.findIndex((f, i) => i > 30 && !f.air && J[i - 1].air), last = J.length - 1 - [...J].reverse().findIndex((f) => off(f) > 2);
const rng = (t, v, a, b) => say(v >= a && v <= b, `${t} ${v.toFixed(1)} mm（目安 ${a}〜${b}）`);
rng('胸の動き 立っている', most(R['立っている']), 0, 1.2); rng('胸の動き 歩く', most(R['一定の速さで歩く']), 1, 9); rng('胸の動き 跳ぶ・着地', most(J), 12, 30); say(last - land > 12 && last - land < 1.3 * fps, `着地の揺れが収まるまで ${((last - land) / fps).toFixed(2)} 秒`);
if (errs.length) { bad++; console.log('エラー', errs.slice(0, 3)); }
console.log(bad ? `失敗 ${bad}` : '合格'); process.exit(bad ? 1 : 0);
