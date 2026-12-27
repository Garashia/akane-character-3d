import * as THREE from 'three';
import { Drive } from './motion.js';
import { loadCharacter, FACES, EMOTES } from './character.js';
import { MAPS } from './worlds.js';
import { light as toonLight } from './toon.js';
import { Post, Sparkles } from './post.js';
import { Action, ACT, MOVES } from './action.js';
import { Effects } from './fx.js';
import { Seats } from './seats.js';
import { perch } from './perch.js';
import { Recorder } from './record.js';
import { TRICKS } from './fingers.js';

const $ = (s) => document.querySelector(s), el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const clamp = THREE.MathUtils.clamp, damp = THREE.MathUtils.damp, sstep = THREE.MathUtils.smoothstep;
const qs = new URLSearchParams(location.search);
const touch = matchMedia('(pointer: coarse)').matches || qs.has('touch');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (touch) document.body.classList.add('touch');

// ---------------------------------------------------------------- 設定
const TIERS = {
  low: { grass: 7000, fx: 130, dpr: 1, shadow: 0, label: 'かるい' },
  mid: { grass: 20000, fx: 240, dpr: 1.6, shadow: 1024, range: 7, label: 'ふつう' },
  high: { grass: 62000, fx: 420, dpr: 2, min: 1.5, shadow: 2048, range: 13, label: 'きれい' },
};
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('akane.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('akane.' + k, JSON.stringify(v)); } catch { /* 保存できない環境では既定値で動く */ } } };
const S = { tier: qs.get('q') || store.get('tier', touch ? 'mid' : 'high'), shojo: +(qs.get('shojo') ?? store.get('shojo', .85)), line: store.get('line', 1), sparkle: store.get('sparkle', !calm), look: store.get('look', true) };
if (!TIERS[S.tier]) S.tier = 'mid';

// ---------------------------------------------------------------- 描画
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: $('#view'), antialias: true, powerPreference: 'high-performance' }); } catch { renderer = null; }
if (!renderer) { document.body.classList.add('nogl'); $('#boot').remove(); throw new Error('WebGL を使えない環境のため、静止画を表示しています'); }
renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.setClearColor('#fdeef2');
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(42, 1, .05, 600), post = new Post(renderer), spark = new Sparkles(touch ? 30 : 46);
const sun = new THREE.DirectionalLight('#fff', 2), hemi = new THREE.HemisphereLight('#fff', '#fff', 1.6); scene.add(sun, sun.target, hemi, spark.obj);
const blob = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, uniforms: { k: { value: 1 } }, vertexShader: 'varying vec2 v; void main() { v = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'varying vec2 v; uniform float k; void main() { gl_FragColor = vec4(.22, .10, .20, .38 * k * pow(max(0.0, 1.0 - length(v)), 1.4)); }' }));
blob.renderOrder = 2; scene.add(blob);

let W = null, ch = null, busy = false, scaleDpr = 1, act = null, seats = null, still = 0, met = false, fidget = 22; const fx = new Effects(scene);      // act: 勢いのある動き、seats: 腰掛ける所、still: 動かずにいる秒数、met: 一度でも操作したか
const P = { pos: new THREE.Vector3(), vel: new THREE.Vector3(), yaw: 0, vy: 0, air: false, landT: 0 }, D = new Drive(), GO = { rest: new THREE.Vector3() };
// 深くためる跳び方: 押し始めてからこの秒数たっても押していたら切り替える、深い動きのどこから始めるか、離れる時刻、跳び出す速さ（m/s）
const JUMP = { wait: .15, from: .20, off: .66, speed: 3.4 };
const C = { yaw: 0, pitch: .10, dist: 3.4, tDist: 3.4, tYaw: 0, tPitch: .10, h: 1.1, free: false };

// ---------------------------------------------------------------- 足あと
const STEPS = 90, foot = new THREE.InstancedMesh(new THREE.CircleGeometry(.06, 12).rotateX(-Math.PI / 2).scale(.82, 1, 2.0), new THREE.MeshBasicMaterial({ transparent: true, opacity: .26, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), STEPS);
foot.frustumCulled = false; scene.add(foot); let stepN = 0, lastHalf = 0;
function clearSteps() { const z = new THREE.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < STEPS; i++) foot.setMatrixAt(i, z); foot.instanceMatrix.needsUpdate = true; }
function stamp() {
  const half = Math.floor(ch.phase * 2); if (half === lastHalf || P.air || ch.cur || ch.speed < .3) { lastHalf = half; return; } lastHalf = half;
  const s = half ? 1 : -1, x = P.pos.x + Math.cos(P.yaw) * .075 * s, z = P.pos.z - Math.sin(P.yaw) * .075 * s, y = W.height(x, z); if (W.id === 'beach' && y < .06) return;
  if (W.step === 'none') { if (act.dash > .45) fx.dust(tmp.set(x, y, z), tgt.set(-Math.sin(P.yaw), 0, -Math.cos(P.yaw)), 1); return; }
  const e = .12, n = new THREE.Vector3(W.height(x - e, z) - W.height(x + e, z), 2 * e, W.height(x, z - e) - W.height(x, z + e)).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), P.yaw));
  if (act.dash > .45) fx.dust(tmp.set(x, y, z), tgt.set(-Math.sin(P.yaw), 0, -Math.cos(P.yaw)), 2);
  foot.setMatrixAt(stepN++ % STEPS, new THREE.Matrix4().compose(new THREE.Vector3(x, y + .012, z), q, new THREE.Vector3(1, 1, 1))); foot.instanceMatrix.needsUpdate = true;
}

// ---------------------------------------------------------------- マップ切り替え
function drop(w) {
  scene.remove(w.group);
  w.group.traverse((o) => { o.geometry?.dispose(); for (const m of [].concat(o.material || [])) { m.map?.dispose(); m.dispose(); } o.dispose?.(); });
}
async function go(id, instant) {
  if (busy) return; busy = true; const m = MAPS.find((x) => x.id === id) || MAPS[0];
  if (!instant) { $('#fade').classList.add('on'); await wait(380); }
  if (W) drop(W);
  const q = TIERS[S.tier]; W = m.make({ grass: q.grass, fx: calm ? q.fx * .3 | 0 : q.fx }); perch(W); scene.add(W.group);
  scene.fog = new THREE.Fog(W.fog[0], W.fog[1], W.fog[2]); renderer.setClearColor(W.fog[0]);
  sun.color.set(W.light.sunCol); sun.intensity = W.light.sunI; hemi.color.set(W.light.skyCol); hemi.groundColor.set(W.light.gndCol); hemi.intensity = W.light.hemiI;
  toonLight.uSun.value.set(W.char.sun); toonLight.uAmb.value.set(W.char.amb); toonLight.uRimCol.value.set(W.char.rimCol); toonLight.uRimAdd.value = W.char.rim;
  foot.material.color.set(W.step === 'snow' ? '#7f92cf' : '#a9845a'); clearSteps();
  P.pos.set(W.spawn[0], 0, W.spawn[1]); P.pos.y = W.height(P.pos.x, P.pos.z); P.yaw = W.spawn[2]; P.vel.set(0, 0, 0); P.vy = 0; P.air = false; P.prep = 0;
  C.yaw = C.tYaw = P.yaw + (id === 'studio' ? 0 : .32); C.tPitch = C.pitch = .08; C.tDist = C.dist = innerWidth < innerHeight ? 3.9 : 3.3; C.h = 1.05;
  fx.reset(); fx.ground({ field: '#e6dcc0', beach: '#f3e2bd', night: '#cbbccd', snow: '#ffffff', studio: '#ffffff' }[W.id]); still = 0;
  if (ch) { if (act) { act.reset(); if (seats.busy) ch.stop(0); seats.reset(); if (MOVES.test(ch.cur || '')) ch.stop(0); D.reset(P.yaw); } ch.ground = W; ch.lookSnap = true; place(); ch.springs.wind.set(...W.wind); ch.reset(); }
  document.body.dataset.map = W.id; $('#mapname').innerHTML = `<b>${m.icon}</b>${m.label}`; document.querySelectorAll('.map').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === W.id));
  store.set('map', W.id); applyTier(); $('#say').classList.remove('on'); busy = false; $('#fade').classList.remove('on'); toast(W.hint); clearTimeout(go.t); go.t = setTimeout(() => say(HELLO[W.id], 4.2), 3300);
}
const wait = (t) => new Promise((r) => setTimeout(r, t));
const HELLO = {
  field: "風、気持ちいいね。\n少しだけ、ここにいよう。",
  beach: "海ね。ずいぶん堂々と\n水が置いてある。",
  night: "桜って、夜のほうが\n静かに見えるね。",
  snow: "空が光ってる。\n……寒いこと以外は完璧。",
  studio: "何もない部屋って、好き。\n考え事が散らからない。",
};
const LINES = {
  field: [
    "あの風車、休憩とか\n取るのかな。",
    "雲を見てた。\n特に用事はないけど。",
    "草の匂い、嫌いじゃない。",
    "気球に乗るなら、\nおにぎりは二つ持っていく。",
    "今、風と同じ方向を\n向いてる。たぶん。",
    "少し歩こうか。\n目的地は歩きながら決める。",
    "草の上で寝たら、\n草からどう思われるかな。",
    "……静かだね。\nこういう時間、好き。",
  ],
  beach: [
    "波って、律儀ね。\n何度でも来る。",
    "貝殻を拾おうかな。\n使い道は後で考える。",
    "潮風で髪が変な方向に……\nまあ、いいか。",
    "あの灯台、夜勤が\n多そうだね。",
    "砂に足を埋めると、\n地面に採用された気がする。",
    "海の向こう、\nちょっと気になるね。",
    "波の音、ずっと聞いても\n飽きないかも。",
    "泳ぐのは後で。\n今は海を眺める係。",
  ],
  night: [
    "桜の花びら、\n一枚だけ持って帰ろうかな。",
    "お参りしたら、\n神様にも休んでほしい。",
    "あの光、ほたるかな。\n私より光り方が上手ね。",
    "何か言おうとしたけど、\n夜に似合わないからやめた。",
    "夜桜に挨拶しておいた。\n返事はなかった。",
    "少しゆっくり歩こう。\n急ぐには、惜しい夜だし。",
    "願い事は内緒。\nまだ文章にしてないから。",
    "花びら、髪についてる？\n……一枚なら許す。",
  ],
  snow: [
    "寒い。以上。\n……たき火、行こうか。",
    "雪だるま、無口だね。\n話が合いそう。",
    "足あとが増えてる。\n私の分身、平たいな。",
    "雪の音って、\n歩いてる時だけ聞こえるね。",
    "あったかい飲み物が欲しい。\n湯気も込みで。",
    "オーロラ、綺麗だね。\nちょっと反則。",
    "雪に名前を書くの、\nなんとなく気が引ける。",
    "もう少し見ていたい。\n鼻が冷たいけど。",
  ],
  studio: [
    "特に何もしてないよ。\n何もしないのに集中してる。",
    "このイヤリング、好き。\n小さいのに存在感がある。",
    "何か用？\n……用がなくてもいいけど。",
    "いい角度を探してるの？\n私も探してる。",
    "今日は集中力が\n四角い。丸くない。",
    "床に点があったら、\nたぶん踏みに行く。",
    "じっとしてると、\nたまに自分が家具に思える。",
    "次はどこへ行こうか。\n今はまだ決めなくていいね。",
  ],
};

// ---------------------------------------------------------------- 画質
function applyTier() {
  const q = TIERS[S.tier]; renderer.shadowMap.enabled = !!q.shadow; sun.castShadow = !!q.shadow;
  if (q.shadow) { const r = q.range, c = sun.shadow.camera; c.left = c.bottom = -r; c.right = c.top = r; c.near = 1; c.far = 60; c.updateProjectionMatrix(); if (sun.shadow.mapSize.x !== q.shadow) { sun.shadow.mapSize.set(q.shadow, q.shadow); sun.shadow.map?.dispose(); sun.shadow.map = null; } sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; sun.shadow.radius = 3; }
  scene.traverse((o) => { for (const m of [].concat(o.material || [])) m.needsUpdate = true; }); resize();
}
function resize() {
  const w = innerWidth, h = innerHeight, q = TIERS[S.tier], d = Math.min(Math.max(devicePixelRatio || 1, q.min || 1), q.dpr) * scaleDpr;
  renderer.setPixelRatio(d); renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 52 : 40; cam.updateProjectionMatrix(); post.resize(Math.floor(w * d), Math.floor(h * d), d); toonLight.uDpr.value = d; toonLight.uPix.value = 2 * Math.tan(cam.fov * Math.PI / 360) / (h * d);
}
addEventListener('resize', resize);

// ---------------------------------------------------------------- 入力
const key = {}, stick = { x: 0, y: 0, id: null }; let runLock = false, jumpQ = false, hitQ = false, dodgeQ = false, jumpHold = false;
const KEYS = { KeyW: 'u', ArrowUp: 'u', KeyS: 'd', ArrowDown: 'd', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', ShiftLeft: 'run', ShiftRight: 'run' };
addEventListener('keydown', (e) => {
  if (e.target.closest('input, textarea, select') || e.metaKey || e.ctrlKey) return;
  if (KEYS[e.code]) { key[KEYS[e.code]] = 1; if (e.code.startsWith('Arrow')) e.preventDefault(); return; }
  if (e.repeat) return;
  if (e.code === 'Space' && !e.target.closest('button')) { if (!e.repeat) jumpQ = true; jumpHold = true; e.preventDefault(); }
  else if (e.code === 'KeyJ') hitQ = true; else if (e.code === 'KeyK') dodgeQ = true; else if (e.code === 'KeyF') sitHere(); else if (e.code === 'KeyR') trick(TRICKS[trickI++ % TRICKS.length].id);
  else if (/^Digit[1-7]$/.test(e.code)) emote(EMOTES[+e.code[5] - 1].id);
  else if (e.code === 'KeyE') cycleFace(1); else if (e.code === 'KeyQ') cycleFace(-1);
  else if (e.code === 'KeyM') sheet('maps'); else if (e.code === 'KeyC') sheet('wear'); else if (e.code === 'KeyT') chat(); else if (e.code === 'KeyH') document.body.classList.toggle('hideui'); else if (e.code === 'Escape') sheet(null);
});
addEventListener('keyup', (e) => { if (e.code === 'Space') jumpHold = false; if (KEYS[e.code]) key[KEYS[e.code]] = 0; });
addEventListener('blur', () => { for (const k in key) key[k] = 0; });
const pad = $('#stick'), nub = $('#nub');
pad.addEventListener('pointerdown', (e) => { stick.id = e.pointerId; pad.setPointerCapture(e.pointerId); moveStick(e); });
pad.addEventListener('pointermove', (e) => { if (e.pointerId === stick.id) moveStick(e); });
for (const n of ['pointerup', 'pointercancel']) pad.addEventListener(n, (e) => { if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; nub.style.transform = ''; } });
function moveStick(e) { const r = pad.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / R, y = (e.clientY - r.top - R) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } stick.x = x; stick.y = y; nub.style.transform = `translate(${x * R * .62}px, ${y * R * .62}px)`; }
const view = $('#view'), ptr = new Map(); let pinch = 0, tap = null;
view.addEventListener('pointerdown', (e) => { ptr.set(e.pointerId, [e.clientX, e.clientY]); view.setPointerCapture(e.pointerId); tap = { x: e.clientX, y: e.clientY, t: performance.now() }; if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); tap = null; } sheet(null); });
view.addEventListener('pointermove', (e) => {
  const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; ptr.set(e.pointerId, [e.clientX, e.clientY]);
  if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) C.tDist = clamp(C.tDist * pinch / d, .55, 11); pinch = d; return; }
  C.tYaw -= dx * .0062; C.tPitch = clamp(C.tPitch + dy * .0050, -.42, 1.25);
});
for (const n of ['pointerup', 'pointercancel']) view.addEventListener(n, (e) => { ptr.delete(e.pointerId); pinch = 0; if (n === 'pointerup' && tap && performance.now() - tap.t < 260 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 8) poke(e.clientX, e.clientY); });
view.addEventListener('wheel', (e) => { e.preventDefault(); C.tDist = clamp(C.tDist * Math.exp(e.deltaY * .0011), .55, 11); }, { passive: false });
function poke(x, y) {                                                // キャラクターをタップすると返事をする
  if (!ch) return; const v = P.pos.clone(); v.y += .85; const d = v.distanceTo(cam.position); v.project(cam); const px = (v.x * .5 + .5) * innerWidth, py = (-v.y * .5 + .5) * innerHeight, h = innerHeight / (d * Math.tan(cam.fov * Math.PI / 360)) * .5;
  if (Math.abs(x - px) < h * .32 && Math.abs(y - py) < h * .95) chat();
}

// ---------------------------------------------------------------- 会話と動作
let sayT = 0, lineI = 0;
function say(t, sec = 3) { if (!t) return; $('#say').textContent = t; sayT = sec; $('#say').classList.add('on'); ch?.talk(Math.min(sec - .6, t.length * .13)); }
function chat() { const L = LINES[W.id]; say(L[lineI++ % L.length], 3.4); if (!ch.emote && ch.faceId === 'normal') { ch.tmpFace = ['smile', 'joy', 'surprise', 'smile'][lineI % 4]; ch.applyGoal(); clearTimeout(chat.t); chat.t = setTimeout(() => { if (!ch.emote) { ch.tmpFace = null; ch.applyGoal(); } }, 3400); } }
const free = () => ch && !P.air && !(P.prep > 0) && !act.busy && (!seats.busy || seats.state === 'sit');
function emote(id) {                                                 // 腰掛ける所が近くにあれば、「すわる」でそこへ座る
  if (!free()) return; met = true; still = 0; if (id === 'Sit' && !ch.emote && sitHere()) return; if (seats.state === 'sit') { ch.rise(1.45); marks(); return; } if (ch.cur === 'Shift') ch.stop(.2); ch.doEmote(id); marks();
}
let trickI = 0;
function trick(id) { if (!free()) return; met = true; still = 0; if (seats.state === 'sit') { ch.rise(1.45); return; } ch.doTrick(id); marks(); const L = SIGN[id]; if (L && ch.emote === id) say(L, 2.6); }
function sitHere() { if (!free() || seats.busy) return false; met = true; if (ch.emote) { ch.stop(.25); marks(); } return seats.use(); }
const SIGN = {
  peace: "ピース。\n……二本で足りるんだ、平和。", fox: "こん。\n……今のは、きつねが言った。", ok: "いいよ。\n何の話かは、あとで聞く。", heart: "小さいけど、\n中身は入ってる。",
  count: "いち、に、さん……\n用事、五つもあった。", ripple: "指の準備体操。\n本番の予定はないけど。", snap: "ぱちん。\n……何も起きないね。", coin: "これだけは、\n少し自信がある。",
};
const REST = {
  field: ["特等席ね。\n風の通り道だし。", "ここに根が生えても、\n草原なら自然だと思う。"], beach: ["流木って、\nここまで旅してきたのね。", "波の観客席。\n入場は無料。"],
  night: ["座って見る桜は、\n少しだけ偉そう。", "お茶が欲しい。\nあとは全部そろってる。"], snow: ["あったかい。\n手から先に帰ってきた。", "火って、見てると\n考え事が溶けるね。"], studio: ["この椅子、\n無口でいい感じ。", "座っただけなのに、\n考え事が進む。"],
};
function cycleFace(d) { const i = FACES.findIndex((f) => f.id === ch.faceId); setFace(FACES[(i + d + FACES.length) % FACES.length].id); }
const FIT = { field: ['sundress', 'sport', 'hoodie'], beach: ['bikini', 'pareo', 'sundress'], night: ['yukata', 'dress'], snow: ['coat', 'knit'], studio: ['office', 'cafe'] };
const SAY = {
  casual: "やっぱりこれね。\n脳が着替えを認識しない。",
  bikini: "随分と身軽ね。\nポケットが恋しい。",
  pareo: "風が吹くと、布が先に\n出かけそうになる。",
  sport: "走れそう。\n走るかは別の話。",
  hoodie: "この袖、落ち着く。\n手の個室みたい。",
  sundress: "いいね。回りたくなる。\n一周で十分だけど。",
  knit: "あったかい。\nしばらくここに住む。",
  coat: "防寒、完了。\n鼻だけは管轄外。",
  office: "仕事ができそうな服ね。\n服だけ先に出世した。",
  cafe: "ご注文は？\n……メニュー、決めてない。",
  yukata: "歩幅が小さくなるね。\n時間もゆっくりでいい。",
  dress: "少し特別な感じ。\n予定は特にないけど。",
  pajama: "もう今日の用事は終了。\n今、服がそう言った。",
};
let fitting = 0;
async function dress(id, tint, quiet) {
  if (!ch) return; const n = ++fitting, b = document.querySelector(`.fit[data-id="${id}"]`); b?.classList.add('busy');
  try {
    if (!(await ch.wear.set(id, tint ?? store.get('tint.' + id, null)))) return;
    store.set('wear', ch.wear.id); if (ch.wear.tint) store.set('tint.' + ch.wear.id, ch.wear.tint); place(); if (act.state === 'combo') act.end(.2); if (/^(Sit|Seiza)$/.test(ch.cur) && ch.cur !== ch.sitting()) ch.play(ch.sitting(), .5); if (!quiet) { say(SAY[ch.wear.id], 3); }
  } catch (e) { console.error(e); if (n === fitting) toast('服を読みこめませんでした。通信環境を確認して、もう一度選んでください'); } finally { b?.classList.remove('busy'); marks(); }
}
function setFace(id) { ch.setFace(id); marks(); }
function marks() { document.querySelectorAll('.emo').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === ch.emote)); document.querySelectorAll('.fac').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === ch.faceId)); fits(); }
function fits() {
  const w = ch?.wear; if (!w?.list) return; document.querySelectorAll('.fit').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.id === w.id); b.classList.toggle('pick', !!FIT[W?.id]?.includes(b.dataset.id)); });
  const T = Object.entries(w.list.find((x) => x.id === w.id).tints), R = $('#tints'); R.textContent = ''; R.hidden = $('#tinth').hidden = T.length < 2;
  for (const [n] of T) { const b = el('button', 'tier', n); b.setAttribute('aria-pressed', n === w.tint); b.onclick = () => dress(w.id, n, true); R.append(b); }
}
let toastT; function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 3600); }
function sheet(id) { document.querySelectorAll('.sheet').forEach((s) => s.classList.toggle('on', s.id === id && !s.classList.contains('on'))); document.querySelectorAll('[data-sheet]').forEach((b) => b.setAttribute('aria-expanded', $('#' + b.dataset.sheet).classList.contains('on'))); if (id === 'wear') warm(); }

// 服のファイルの先読み。着がえの画面を開いたときに始める。パソコンでは、何もしていない間に済ませておく。通信量を控える設定や遅い回線では、しない
let warmed = false;
async function warm() {
  const net = navigator.connection; if (warmed || !ch?.wear.list || net?.saveData || /2g|3g/.test(net?.effectiveType || '')) return; warmed = true; const pick = FIT[W?.id] || [], L = ch.wear.list.map((x) => x.id).sort((a, b) => pick.includes(b) - pick.includes(a));
  await ch.wear.file('body.bin').catch(() => {}); for (const id of L) await ch.wear.warm(id).catch(() => {});
}
// 動きの速さ。設定の画面を開いている間だけ表示する。数字はこの端末の中だけで使い、どこへも送らない
const perf = { n: 0, t: 0, cpu: 0, last: 0 };
function speed(ms, cpu) {
  perf.n++; perf.t += ms; perf.cpu += cpu; if (perf.t < 1000) return; const f = perf.n / perf.t * 1000, c = perf.cpu / perf.n; perf.n = perf.t = perf.cpu = 0; if (!$('#conf').classList.contains('on')) return;
  const e = renderer.domElement; $('#perf').textContent = `1 秒に ${f.toFixed(0)} コマ ／ 1 コマの計算 ${c.toFixed(1)} ミリ秒（布 ${(ch.wear.cost || 0).toFixed(1)}・髪 ${(ch.locks.cost || 0).toFixed(1)}）／ ${e.width}×${e.height}`;
}

// ---------------------------------------------------------------- 画面部品
function buildUI() {
  for (const m of MAPS) { const b = el('button', 'map', `<i>${m.icon}</i><span>${m.label}</span>`); b.dataset.id = m.id; b.onclick = () => { sheet(null); go(m.id); }; $('#maps .grid').append(b); }
  for (const e of EMOTES) { const b = el('button', 'emo', `<i>${e.icon}</i><span>${e.label}</span>`); b.dataset.id = e.id; b.onclick = () => emote(e.id); $('#acts .grid').append(b); }
  for (const e of TRICKS) { const b = el('button', 'emo', `<i>${e.icon}</i><span>${e.label}</span>`); b.dataset.id = e.id; b.onclick = () => trick(e.id); $('#acts .hands').append(b); }
  for (const f of FACES) { const b = el('button', 'fac', `<i>${f.icon}</i><span>${f.label}</span>`); b.dataset.id = f.id; b.onclick = () => setFace(f.id); $('#acts .faces').append(b); }
  document.querySelectorAll('[data-sheet]').forEach((b) => { b.onclick = () => sheet(b.dataset.sheet); });
  document.querySelectorAll('.sheet .x').forEach((b) => { b.onclick = () => sheet(null); });
  $('#jump').onpointerdown = (e) => { e.preventDefault(); jumpQ = jumpHold = true; }; addEventListener('pointerup', () => { jumpHold = false; }); addEventListener('pointercancel', () => { jumpHold = false; }); $('#run').onclick = () => { runLock = !runLock; $('#run').setAttribute('aria-pressed', runLock); };
  $('#hit').onpointerdown = (e) => { e.preventDefault(); hitQ = true; }; $('#dodge').onpointerdown = (e) => { e.preventDefault(); dodgeQ = true; }; $('#sit').onclick = () => { if (seats.state === 'sit') ch.rise(1.45); else sitHere(); };
  $('#photo').onclick = photo; $('#rec').onclick = $('#recdot').onclick = record; $('#talk').onclick = () => { met = true; chat(); };
  const slider = (sel, k, fn) => { const i = $(sel); i.value = S[k]; i.oninput = () => { S[k] = +i.value; store.set(k, S[k]); fn?.(); }; fn?.(); };
  slider('#shojo', 'shojo'); slider('#line', 'line');
  $('#sparkle').checked = S.sparkle; $('#sparkle').onchange = (e) => { S.sparkle = e.target.checked; store.set('sparkle', S.sparkle); };
  for (const [k, t] of Object.entries(TIERS)) { const b = el('button', 'tier', t.label); b.setAttribute('aria-pressed', S.tier === k); b.onclick = () => { S.tier = k; store.set('tier', k); scaleDpr = 1; document.querySelectorAll('.tier').forEach((x) => x.setAttribute('aria-pressed', x === b)); go(W.id); }; $('#tiers').append(b); }
  // 着せ替え
  ch.wear.index().then((L) => { for (const w of L) { const b = el('button', 'fit', `<span class="pic"><img alt="" loading="lazy" src="model/wear/${w.id}.webp?v=${__MARK__}"></span><span>${w.label}</span>`); b.dataset.id = w.id; b.onclick = () => dress(w.id); $('#wear .grid').append(b); } marks(); }).catch((e) => { console.error(e); $('#wear .grid').textContent = '服の一覧を読めませんでした。通信環境を確認してください。'; });
  // しらべる
  const PARTS = { hair: ['髪', /Hair/], body: ['体と服', /(?!)/], acc: ['イヤリング', /Earring/], face: ['頭と目鼻', /Head|Ears|Eye|Lash|Brow/] };
  for (const [k, [t, re]] of Object.entries(PARTS)) toggle(t, true, (on) => { if (k === 'body') return ch.wear.show(on); ch.model.traverse((o) => { if (o.isMesh && re.test(o.name + '|' + (o.parent?.name || '')) && !(k === 'body' && /Hair|Head/.test(o.name))) o.visible = on; }); });
  toggle('カメラ目線', S.look, (on) => { S.look = on; store.set('look', on); });
  toggle('輪郭線', true, (on) => { ch.lineOff = !on; ch.outlines.forEach((o) => { o.layers.set(on ? 0 : 5); }); }); toggle('骨格', false, (on) => { ch.skelHelper.visible = on; });
  function toggle(t, on, fn) { const l = el('label', 'chk', `<input type="checkbox" ${on ? 'checked' : ''}><span>${t}</span>`); l.firstChild.onchange = (e) => fn(e.target.checked); $('#parts').append(l); }
  for (const [t, a] of [['正面', 0], ['斜め', 45], ['横', 90], ['斜め後ろ', 135], ['後ろ', 180]]) { const b = el('button', 'tier', t); b.onclick = () => { C.tYaw = P.yaw + a * Math.PI / 180; C.tPitch = .02; }; $('#angles').append(b); }
  for (const [t, d] of [['顔', .78], ['上半身', 1.5], ['全身', 3.2]]) { const b = el('button', 'tier', t); b.onclick = () => { C.tDist = d; C.tPitch = .02; }; $('#angles').append(b); }
}
function photo() {
  frame(0, true); renderer.domElement.toBlob((b) => { if (!b) return; const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `akane_${W.id}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, 'image/png');
  $('#flash').classList.remove('on'); void $('#flash').offsetWidth; $('#flash').classList.add('on');
}

// 動きの記録。もう一度押すか、20 秒たつか、着がえると終わり、Blender へ持っていけるファイルになる
let rec = null;
async function record() {
  if (!rec?.on) { rec = new Recorder(ch); rec.start(W.id); $('#recdot').classList.add('on'); sheet(null); return; }
  const id = rec.id; rec.on = false; $('#recdot').classList.remove('on'); const b = await rec.stop(); if (!b) return; const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `akane_${id}.akt`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('Blender の「あかね」タブで読みこめます');
}

// ---------------------------------------------------------------- 更新
function place() { ch.root.position.copy(P.pos); ch.root.position.y += ch.wear.lift; ch.root.rotation.y = P.yaw; ch.root.updateMatrixWorld(true); }
function move(dt) {
  let x = (key.r || 0) - (key.l || 0) + stick.x, z = (key.u || 0) - (key.d || 0) - stick.y; const mag = Math.min(1, Math.hypot(x, z)), inp = { go: mag > .12, jump: jumpQ, auto: null };
  if (inp.go || jumpQ || hitQ || dodgeQ) { met = true; still = 0; } else still += dt;
  const seated = seats.update(dt, inp), auto = inp.auto, up1 = ch.seated(), grounded = !P.air && !(P.prep > 0);
  if (up1 && !seated && (inp.go || jumpQ)) { ch.rise(1.35); jumpQ = false; }                                   // 座っているときは、立ち上がってから動く
  const go = (inp.go || !!auto) && !up1 && !seated, run = !auto && (key.run || runLock), a = Math.atan2(x, z), dir = auto ? auto.dir : C.yaw + Math.PI - a;                                  // カメラから見た奥が前
  if (seated || up1) hitQ = dodgeQ = false; if (seated) jumpQ = false;
  if (go && (ch.emote || ch.cur === 'Shift')) { ch.stop(.18); marks(); }
  // 勢いのある動き。引き受けている間は、速さと向きを action.js が決める
  if (hitQ && grounded) { act.attack(go ? dir : undefined); marks(); } if (dodgeQ && grounded) { act.dodge(); marks(); } hitQ = dodgeQ = false;
  if (jumpQ && act.busy && act.state !== 'turn') act.end(.1);
  let held = !seated && grounded && act.update(dt, { go, dir }); if (!grounded || seated) act.state = null;
  const v0 = Math.hypot(P.vel.x, P.vel.z), err = go ? Math.atan2(Math.sin(dir - P.yaw), Math.cos(dir - P.yaw)) : 0, top = act.top(dt, go && run && !held && !P.air, err);
  if (!held && !seated && grounded && !ch.cur) {
    if (go && v0 > ACT.turn.min && Math.abs(err) > ACT.turn.angle) { act.turn(dir); held = act.update(dt, { go, dir }); } else if (!go && v0 > ACT.brake.min) { act.brake(); held = act.update(dt, { go, dir }); }
  }
  if (held) { act.fast *= Math.pow(.5, dt / .4); if (jumpQ) jumpQ = false; }
  else if (!seated) {
    const max = auto ? auto.top : run ? top : 1.42, sp = go ? (P.prep > 0 && !run ? .35 : 1) * max * ch.feet.pace * (stick.id !== null && !auto ? sstep(mag, .1, .85) : 1) : 0;
    if (D.yaw !== P.yaw) D.reset(P.yaw); D.update(dt, go ? dir : null, sp, P.vel, P.air); P.yaw = D.yaw;     // 体の向きに沿って、加速・減速しながら進む
  }
  let nx = P.pos.x + P.vel.x * dt + (held ? act.push.x : 0), nz = P.pos.z + P.vel.z * dt + (held ? act.push.z : 0);
  if (!seated) for (const [sx, sz, r] of W.solid) { const dx = nx - sx, dz = nz - sz, R = r + .20, d2 = dx * dx + dz * dz; if (d2 < R * R) { const d = Math.sqrt(d2) || 1e-3; nx = sx + dx / d * R; nz = sz + dz / d * R; } }
  const R = Math.hypot(nx, nz); if (R > W.bound) { nx *= W.bound / R; nz *= W.bound / R; } if (W.minZ !== undefined) nz = Math.max(nz, W.minZ);
  const real = dt > 0 ? Math.hypot(nx - P.pos.x, nz - P.pos.z) / dt : 0; P.pos.x = nx; P.pos.z = nz; const g = W.height(nx, nz);
  if (jumpQ && !P.air && !(P.prep > 0)) {                                                    // しゃがんで伸び上がってから離れる。走っているときは、いま着いている足で踏み切って跳び込む
    const v = Math.hypot(P.vel.x, P.vel.z), leap = v > 2.2 && !act.calm, p = ch.phase; P.prep = v > 1.8 ? .10 : .30; if (ch.emote) ch.stop(.1); P.leap = leap ? (p > .35 && p < .86 ? 'Leap' : 'LeapR') : null;
    if (leap) ch.play(P.leap, .16); else { ch.play('Jump', v > 1.8 ? .20 : .15); ch.act.Jump.time = .30 - P.prep; } marks();
  } jumpQ = false;
  // 押したままなら、もっと深くしゃがんで高く跳ぶ（JUMP）。すぐ離せば、いつもの跳び方
  if (P.prep > 0 && !P.deep && jumpHold && ch.act.JumpDeep && !P.leap && ch.cur === 'Jump' && !act.calm && .30 - P.prep >= JUMP.wait && Math.hypot(P.vel.x, P.vel.z) < 1) { P.deep = true; ch.play('JumpDeep', .14); ch.act.JumpDeep.time = JUMP.from; P.prep = JUMP.off - JUMP.from; }
  if (P.prep > 0) { P.prep -= dt; if (P.prep <= 0) { P.air = true; P.vy = P.deep ? JUMP.speed : 2.9; P.deep = false; P.late = -P.prep; if (P.leap) fx.dust(P.pos, tmp.copy(P.vel).multiplyScalar(-.15), 4); } }
  if (P.air) { const h = P.late ?? dt; P.late = null; P.vy -= 9.8 * h; P.pos.y += (P.vy + 4.9 * h) * h; if (P.vy < 0 && P.pos.y <= g) { ch.kick = { v: new THREE.Vector3(0, P.vy, 0), t: Math.max(0, dt - (g - P.pos.y) / -P.vy) }; P.pos.y = g; P.air = false; if (Math.hypot(P.vel.x, P.vel.z) < 1.6) ch.play('Land', .16); else { ch.stop(.17); ch.phase = P.leap === 'LeapR' ? .5 : 0; if (P.leap) fx.dust(P.pos, tmp.copy(P.vel).multiplyScalar(.12), 4); } } } else P.pos.y = g;
  if (!P.air && ch.cur === 'Land' && Math.hypot(P.vel.x, P.vel.z) > .8) ch.stop(.24);
  const up = Math.max(0, P.pos.y - g), free_ = !held && !seated; Object.assign(GO, { moving: go || (held && act.state !== 'guard'), air: P.air, fall: P.air ? (P.vy + Math.sqrt(P.vy * P.vy + 19.6 * up)) / 9.8 : 0, vel: Math.hypot(P.vel.x, P.vel.z), acc: P.air || !free_ ? 0 : D.ac, spin: free_ ? D.spin : 0, err: free_ ? D.err : 0 }); GO.rest.set(Math.sin(P.yaw), 0, Math.cos(P.yaw)).multiplyScalar(P.air || !free_ ? 0 : D.rest || 0); if (seats.state === 'align') GO.rest.set(seats.left.x, 0, seats.left.z); ch.go = GO;
  ch.vigor = act.busy ? 1 : clamp((Math.hypot(P.vel.x, P.vel.z) - 1.9) / 1.2, 0, 1) * .8;                                                                    // 布は、この間だけ大きくめくれないようにする
  const v = Math.hypot(P.vel.x, P.vel.z); if (!seated) ch.setSpeed(damp(ch.speed || 0, Math.min(real, v), real < v * .6 ? 7 : 18, dt));     // 壁に当たって進めないときは足踏みしない
  if (P.air || go) still = 0; if (met && still > fidget && !ch.cur) { ch.play('Shift', .5); fidget = still + 12 + 12 * Math.random(); } if (still < 1) fidget = 20;                          // しばらく動かずにいると、重心を移してひと息つく（操作する前は動かない）
}
const tgt = new THREE.Vector3(), tmp = new THREE.Vector3();
function camera(dt) {
  const moving = Math.hypot(P.vel.x, P.vel.z) > .4;
  if (moving && !ptr.size) { let d = P.yaw + Math.PI - C.tYaw; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) < 2.2) C.tYaw += d * Math.min(1, dt * .55); }
  C.fast = damp(C.fast || 0, act.dash, 5, dt); const fv = (cam.aspect < 1 ? 52 : 40) + 7 * C.fast; if (Math.abs(fv - cam.fov) > .01) { cam.fov = fv; cam.updateProjectionMatrix(); toonLight.uPix.value = 2 * Math.tan(cam.fov * Math.PI / 360) / renderer.domElement.height; }
  C.yaw = damp(C.yaw, C.tYaw, 14, dt); C.pitch = damp(C.pitch, C.tPitch, 14, dt); C.dist = damp(C.dist, C.tDist, 9, dt);
  const sit = ch.emote === 'Sit' ? (seats.state === 'sit' ? .30 : seats.busy ? 0 : .52) : 0; C.h = damp(C.h, THREE.MathUtils.lerp(1.49, cam.aspect < 1 ? .92 : 1.0, sstep(C.dist, .7, 3.2)) - sit, 7, dt);
  tgt.set(P.pos.x, P.pos.y + C.h, P.pos.z); const cp = Math.cos(C.pitch);
  cam.position.set(tgt.x + Math.sin(C.yaw) * cp * C.dist, tgt.y + Math.sin(C.pitch) * C.dist, tgt.z + Math.cos(C.yaw) * cp * C.dist);
  const g = W.height(cam.position.x, cam.position.z) + .22; if (cam.position.y < g) cam.position.y = g; if (act.shake > 1e-4 && !calm) { cam.position.x += Math.sin(T * 91) * act.shake; cam.position.y += Math.sin(T * 113 + 1) * act.shake; } cam.lookAt(tgt); cam.updateMatrixWorld();
}
const cR = new THREE.Vector3(), cU = new THREE.Vector3(), cB = new THREE.Vector3(), Lv = new THREE.Vector3();
let T = 0;
function frame(dt, shot) {
  if (act.freeze > 0 && !shot) { act.freeze -= dt; dt *= .06; }                           // 当たった瞬間だけ、時間をほとんど止める
  T += dt; if (!shot) { move(dt); }
  place(); camera(dt);
  // 顔がきれいに見えるよう、光は太陽とカメラ寄りの正面光を混ぜる
  cB.set(Math.sin(C.yaw), 0, Math.cos(C.yaw)); cR.set(cB.z, 0, -cB.x); cU.set(0, 1, 0); Lv.copy(cR).multiplyScalar(.22).addScaledVector(cU, .60).addScaledVector(cB, .78);
  toonLight.uLight.value.copy(Lv).multiplyScalar(W.night > .9 ? .9 : .72).addScaledVector(tmp.copy(W.sunDir).normalize(), W.night > .9 ? .1 : .28).normalize();
  toonLight.uShojo.value = S.shojo; toonLight.uLine.value = S.line;
  ch.lookTarget = S.look && !(P.air || ch.speed > 2.4 || act.state === 'guard') ? cam.position : null; ch.gaze.target = cam.position; ch.gaze.on = S.look; ch.gaze.dark = W.night ? 1 : 0;
  if (dt > 0) { ch.update(dt); act.after(dt); if (rec?.on && !rec.sample(dt)) record(); } stamp(); fx.update(dt, renderer.domElement.height); sitButton();
  W.uT.value = T; W.uP.value.copy(P.pos); W.uPx.value = renderer.domElement.height / 900; for (const f of W.tick) f(T);
  sun.target.position.copy(P.pos); sun.position.copy(P.pos).addScaledVector(tmp.copy(W.sunDir).normalize(), 28);
  const gy = W.height(P.pos.x, P.pos.z); blob.position.set(P.pos.x, gy, P.pos.z).addScaledVector(ch.feet.n, .02); blob.quaternion.setFromUnitVectors(tmp.set(0, 1, 0), ch.feet.n); blob.material.uniforms.k.value = (sun.castShadow ? .75 : 1.25) * (1 - sstep(P.pos.y - gy, 0, .9) * .6);
  spark.obj.position.copy(P.pos); spark.update(calm ? T * .2 : T, S.sparkle ? S.shojo * (W.night ? 1 : .8) : 0, renderer.domElement.height / 900);
  post.render(scene, cam, S.shojo, W.night);
  bubble(dt);
}
let near0, restI = 0;
function sitButton() {                                                // 腰掛ける所のそばへ来たときだけ出す
  const n = !seats.busy && !ch.emote && !P.air && !act.busy ? seats.near() : null, m = n ? 'sit' : seats.state === 'sit' && ch.cur !== 'ChairDown' ? 'up' : ''; if (m === near0) return; near0 = m; const b = $('#sit'); b.classList.toggle('on', !!m); if (m) b.innerHTML = touch ? (m === 'sit' ? 'ここに座る' : '立つ') : m === 'sit' ? '<kbd>F</kbd>ここに座る' : '立つ';
}
function bubble(dt) {
  if (sayT > 0) { sayT -= dt; if (sayT <= 0) $('#say').classList.remove('on'); }
  if (!$('#say').classList.contains('on')) return;
  ch.bones.Head.getWorldPosition(tmp); tmp.y += .10; tmp.addScaledVector(cR, .17); tmp.project(cam); const e = $('#say'), w = e.offsetWidth, h = e.offsetHeight;
  const ax = (tmp.x * .5 + .5) * innerWidth, x = clamp(ax, 10, innerWidth - w - 10); let y = (-tmp.y * .5 + .5) * innerHeight;
  if (ax > x) { ch.bones.Head.getWorldPosition(tmp); tmp.y += .27; tmp.project(cam); y += Math.min(0, (-tmp.y * .5 + .5) * innerHeight - y) * clamp((ax - x) / 24, 0, 1); }   // 画面の端で頭の側へ寄るときは、頭の上まで上げる
  y = clamp(y - h, 64, innerHeight - h - 90); e.style.transform = `translate(${x}px, ${y}px)`;
}
let last = 0, acc = 0, cnt = 0, slow = 0;
function loop(t) {
  requestAnimationFrame(loop); const dt = Math.min(.05, (t - last) / 1000 || 0), raw = t - last; last = t; if (busy || document.hidden) return; const c0 = performance.now(); frame(dt); if (raw < 400) speed(raw, performance.now() - c0);
  if (raw < 400) { acc += raw; cnt++; } if (acc > 2400 && !qs.has('q')) {                 // 重い端末では描画の細かさを自動で下げる
    const ms = acc / cnt; acc = cnt = 0; if (ms > 27 && ++slow >= 2) { slow = 0; if (scaleDpr > .62) { scaleDpr *= .84; resize(); } else if (W.grass && W.grass.geometry.instanceCount > 4000) W.grass.geometry.instanceCount = W.grass.geometry.instanceCount * .6 | 0; else if (sun.castShadow) { sun.castShadow = false; renderer.shadowMap.enabled = false; scene.traverse((o) => { for (const m of [].concat(o.material || [])) m.needsUpdate = true; }); } } else if (ms <= 27) slow = 0; }
}

// ---------------------------------------------------------------- 開始
// 新しい版が出ていたら 1 回だけ読み直す（ブラウザに残った古いファイルで動き続けないように）
fetch('version.json', { cache: 'no-store' }).then((r) => r.json()).then(({ mark }) => {
  if (!mark || mark === __MARK__ || sessionStorage.getItem('akane.mark') === mark) return;
  sessionStorage.setItem('akane.mark', mark); const u = new URL(location.href); u.searchParams.set('v', mark); location.replace(u);
}).catch(() => {});
$('#ver').textContent = `版 ${__VERSION__}（${__MARK__}）`;
(async () => {
  try {
    ch = await loadCharacter('model/', (k) => { $('#bar').style.width = Math.min(100, k * 100) + '%'; });
    scene.add(ch.root, ch.skelHelper); ch.onEmoteEnd = marks; act = new Action({ ch, P, D, fx, world: () => W }); seats = new Seats({ ch, P, D, world: () => W }); ch.finished = (n) => act.finished(n); ch.fingers.onsnap = (p) => fx.spark(p);
    seats.onsit = () => { marks(); const L = REST[W.id]; setTimeout(() => { if (seats.state === 'sit') say(L[restI++ % L.length], 3.4); }, 1900); }; buildUI();
    const fit = qs.get('wear') || store.get('wear', 'casual'); if (fit !== 'casual') await dress(fit, qs.get('tint') ?? undefined, true);
    await go(qs.get('map') || store.get('map', 'field'), true); marks(); renderer.compile(scene, cam);
    window.__akane = { TRICKS, Recorder, key, stick, ch, C, P, D, S, act, seats, fx, go, emote, trick, sitHere, hit: () => { hitQ = true; }, dodge: () => { dodgeQ = true; }, jump: (hold = false) => { jumpQ = true; jumpHold = hold; }, setFace, dress, frame, scene, cam, renderer, post, get W() { return W; } };
    $('#boot').classList.add('done'); setTimeout(() => $('#boot').remove(), 700); document.body.classList.add('ready'); if (!touch && !qs.has('manual')) setTimeout(warm, 12000);
    if (qs.has('manual')) return;                                      // 検査用: 自動で進めず frame() を外から呼ぶ
    requestAnimationFrame((t) => { last = t; loop(t); });
  } catch (e) { console.error(e); $('#bootmsg').textContent = '読み込みに失敗しました。通信環境を確認して、ページを開き直してください。'; }
})();
