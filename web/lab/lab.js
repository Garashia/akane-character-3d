// ブラウザ版の調整ラボ。点は [x, z] mm、奥行き y は後から決める（src/akane/xy.py と同じ形式）
import * as THREE from 'three';
const $ = (s) => document.querySelector(s), F = await (await fetch('face.json')).json();
const load = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
const front = await load('front.webp'), COL = ['#2f6fe0', '#d9562b', '#2d9a63', '#8b4fd0', '#c23a78', '#1b8ea6', '#a87412'];
const KEY = 'akane.lab', blank = () => ({ paths: [], sel: 0, pt: -1 });
let S = blank(); try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* 保存データが壊れていれば最初から */ }
let tool = 'add', art = null, artM = { x: 0, z: 1515, s: .3, r: 0 }, V = { x: 0, z: 1535, k: 3 }, hist = [], fit2 = null, picks = [];

// ---------------------------------------------------------------- 計算
const faceY = (x, z) => { const u = (x - F.x0) / F.step, v = (z - F.z0) / F.step, i = Math.floor(u), j = Math.floor(v); if (i < 0 || j < 0 || i >= F.nx - 1 || j >= F.nz - 1) return null; const g = (a, b) => F.y[b * F.nx + a], q = [g(i, j), g(i + 1, j), g(i, j + 1), g(i + 1, j + 1)]; if (q.some((t) => t === null)) return q.find((t) => t !== null) ?? null; const a = u - i, b = v - j; return (q[0] * (1 - a) + q[1] * a) * (1 - b) + (q[2] * (1 - a) + q[3] * a) * b; };
const lens = (p) => { const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return s; };
function depths(p) {                                                  // 決めた点のあいだを線の長さに沿って線形補間
  const d = p.depth || [], k = p.pts.map((_, i) => i).filter((i) => d[i] !== null && d[i] !== undefined); if (!k.length) return p.pts.map(([x, z]) => (faceY(x, z) ?? 0) - (p.lift ?? 1));
  const s = lens(p.pts); return p.pts.map((_, i) => { if (i <= k[0]) return d[k[0]]; if (i >= k.at(-1)) return d[k.at(-1)]; const b = k.findIndex((q) => q >= i), i1 = k[b], i0 = k[b - 1] ?? i1; return i1 === i ? d[i] : d[i0] + (d[i1] - d[i0]) * (s[i] - s[i0]) / (s[i1] - s[i0] || 1); });
}
function resample(p, n) { const s = lens(p), L = s.at(-1) || 1, o = []; for (let i = 0; i < n; i++) { const t = L * i / (n - 1); let j = s.findIndex((v) => v >= t); if (j < 1) j = Math.min(1, p.length - 1); const a = p[j - 1] || p[0], b = p[j], w = (t - s[j - 1]) / (s[j] - s[j - 1] || 1); o.push([a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w]); } return o; }
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), hex = (c) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const lab = (c) => { const l = c.map((v) => { v /= 255; return v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92; }), f = (t) => (t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116), x = f((.4124 * l[0] + .3576 * l[1] + .1805 * l[2]) / .95047), y = f(.2126 * l[0] + .7152 * l[1] + .0722 * l[2]), z = f((.0193 * l[0] + .1192 * l[1] + .9505 * l[2]) / 1.08883); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const dE = (a, b) => Math.hypot(...lab(a).map((v, i) => v - lab(b)[i]));

// ---------------------------------------------------------------- 描画
const cv = $('#xy'), g = cv.getContext('2d'), yz = $('#yz'), h = yz.getContext('2d'); let W, H, D;
const X = (x) => W / 2 + (x - V.x) * V.k, Y = (z) => H / 2 - (z - V.z) * V.k, ux = (p) => (p - W / 2) / V.k + V.x, uz = (p) => V.z - (p - H / 2) / V.k;
function size() { D = Math.min(devicePixelRatio || 1, 2); for (const c of [cv, yz]) { c.width = c.clientWidth * D; c.height = c.clientHeight * D; } W = cv.clientWidth; H = cv.clientHeight; draw(); }
function home() { V = { x: 0, z: 1548, k: Math.min(cv.clientWidth / 172, cv.clientHeight / 236) }; }
function draw() {
  g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); g.imageSmoothingQuality = 'high';
  if ($('#base').checked && front) { const v = F.view.front; g.drawImage(front, X(-v.w / 2), Y(v.cz + v.w / 2), v.w * V.k, v.w * V.k); }
  if (art) { g.save(); g.globalAlpha = +$('#op').value; g.translate(X(artM.x), Y(artM.z)); g.rotate(artM.r); g.scale(artM.s * V.k, artM.s * V.k); g.drawImage(art, -art.width / 2, -art.height / 2); g.restore(); }
  if ($('#lines').checked) { g.lineWidth = 1.25; g.strokeStyle = 'rgba(35, 110, 190, .8)'; for (const c of Object.values(F.curves)) { g.beginPath(); c.forEach(([x, z], i) => g[i ? 'lineTo' : 'moveTo'](X(x), Y(z))); g.stroke(); } }
  S.paths.forEach((p, i) => { const c = COL[i % COL.length], on = i === S.sel; for (const m of p.mirror ? [1, -1] : [1]) { g.strokeStyle = c; g.lineWidth = on ? 2.4 : 1.5; g.globalAlpha = m < 0 ? .5 : 1; g.beginPath(); p.pts.forEach(([x, z], j) => g[j ? 'lineTo' : 'moveTo'](X(x * m), Y(z))); g.stroke(); } g.globalAlpha = 1;
    p.pts.forEach(([x, z], j) => { g.beginPath(); g.arc(X(x), Y(z), on ? 5.5 : 3.5, 0, 7); g.fillStyle = (p.depth || [])[j] != null ? '#ffd23e' : '#fff'; if (on && j === S.pt) g.fillStyle = c; g.fill(); g.lineWidth = 1.6; g.strokeStyle = c; g.stroke(); }); });
  const q = between(); if (q) { g.setLineDash([6, 5]); g.strokeStyle = '#000a'; g.lineWidth = 1.5; g.beginPath(); q.forEach(([x, z], j) => g[j ? 'lineTo' : 'moveTo'](X(x), Y(z))); g.stroke(); g.setLineDash([]); }
  if (fit2) for (const [k, x, z] of fit2.goal.map((v) => ['', ...v])) { g.beginPath(); g.arc(X(x), Y(z), 9, 0, 7); g.strokeStyle = '#e0245e'; g.lineWidth = 2; g.stroke(); void k; }
  drawYZ(); draw3();
}
const YS = { k: 1.6, y0: -45 }, yx = (y) => yz.clientWidth / 2 + (y - YS.y0) * YS.k, yy = (z) => yz.clientHeight / 2 - (z - YS.z) * YS.k;
function drawYZ() {
  const w = yz.clientWidth, hh = yz.clientHeight, p = S.paths[S.sel]; h.setTransform(D, 0, 0, D, 0, 0); h.clearRect(0, 0, w, hh); const pt = p?.pts[S.pt] || p?.pts[0], x0 = pt ? pt[0] : 0; YS.z = p?.pts.length ? p.pts.reduce((s, q) => s + q[1], 0) / p.pts.length : 1540; YS.k = Math.min(3.2, hh / 90);
  h.strokeStyle = '#b9a5ac'; h.lineWidth = 1.5; h.beginPath(); let on = false; for (let z = F.z0; z < F.z0 + F.step * F.nz; z += 1) { const y = faceY(x0, z); if (y === null) { on = false; continue; } h[on ? 'lineTo' : 'moveTo'](yx(y), yy(z)); on = true; } h.stroke(); h.fillStyle = '#846b74'; h.font = '11px system-ui'; h.fillText('前', 8, 16); h.fillText('後ろ', w - 32, 16); h.fillText(`x = ${x0.toFixed(1)} mm での顔の断面`, 8, hh - 9);
  if (!p) return; const d = depths(p), c = COL[S.sel % COL.length]; h.strokeStyle = c; h.lineWidth = 2; h.beginPath(); p.pts.forEach(([, z], j) => h[j ? 'lineTo' : 'moveTo'](yx(d[j]), yy(z))); h.stroke();
  p.pts.forEach(([, z], j) => { h.beginPath(); h.arc(yx(d[j]), yy(z), 5.5, 0, 7); h.fillStyle = j === S.pt ? c : (p.depth || [])[j] != null ? '#ffd23e' : '#fff'; h.fill(); h.lineWidth = 1.6; h.stroke(); });
}

// ---------------------------------------------------------------- 立体表示
let R3; const three = { rot: .55, tilt: .06 };
try { R3 = new THREE.WebGLRenderer({ antialias: true, alpha: true }); $('#v3').append(R3.domElement); } catch { $('#v3').textContent = 'この環境では立体表示を使えません。'; }
const sc = new THREE.Scene(), cm = new THREE.PerspectiveCamera(28, 1, 10, 3000), grp = new THREE.Group(), wires = new THREE.Group(); sc.add(grp); grp.add(wires);
if (R3) {
  const geo = new THREE.BufferGeometry(), p = [], uv = [], id = []; const v = F.view.front;
  for (let j = 0; j < F.nz; j++) for (let i = 0; i < F.nx; i++) { const x = F.x0 + i * F.step, z = F.z0 + j * F.step; p.push(x, z - 1548, -(F.y[j * F.nx + i] ?? 0) - 20); uv.push((x + v.w / 2) / v.w, (z - v.cz + v.w / 2) / v.w); }
  const ok = (k) => F.y[k] !== null; for (let j = 0; j < F.nz - 1; j++) for (let i = 0; i < F.nx - 1; i++) { const a = j * F.nx + i, b = a + 1, c = a + F.nx, d = c + 1; if (ok(a) && ok(b) && ok(c)) id.push(a, b, c); if (ok(b) && ok(d) && ok(c)) id.push(b, d, c); }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(id); geo.computeVertexNormals();
  grp.add(new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: '#f3d3c6', side: THREE.DoubleSide }))); sc.add(new THREE.HemisphereLight('#fff', '#d9a99a', 2.4)); const L = new THREE.DirectionalLight('#fff', 1.6); L.position.set(.6, .8, 1); sc.add(L); cm.position.set(0, 0, 560);
  let q = null; const e = R3.domElement; e.style.touchAction = 'pan-y'; e.onpointerdown = (a) => { q = [a.clientX, a.clientY]; e.setPointerCapture(a.pointerId); }; e.onpointermove = (a) => { if (!q) return; three.rot += (a.clientX - q[0]) * .01; three.tilt = Math.max(-1, Math.min(1, three.tilt + (a.clientY - q[1]) * .01)); q = [a.clientX, a.clientY]; draw3(); }; e.onpointerup = e.onpointercancel = () => { q = null; };
}
function draw3() {
  if (!R3) return; const e = $('#v3'), w = e.clientWidth, hh = e.clientHeight; R3.setPixelRatio(D); R3.setSize(w, hh, false); cm.aspect = w / hh; cm.updateProjectionMatrix(); grp.rotation.set(three.tilt, three.rot, 0);
  for (const o of [...wires.children]) { o.geometry.dispose(); o.material.dispose(); wires.remove(o); }
  S.paths.forEach((p, i) => { if (p.pts.length < 2) return; const d = depths(p); for (const m of p.mirror ? [1, -1] : [1]) { const c = new THREE.CatmullRomCurve3(p.pts.map(([x, z], j) => new THREE.Vector3(x * m, z - 1548, -d[j] - 19.5)), false, 'catmullrom', 0); wires.add(new THREE.Mesh(new THREE.TubeGeometry(c, p.pts.length * 6, i === S.sel ? 1.0 : .7, 6), new THREE.MeshBasicMaterial({ color: COL[i % COL.length] }))); } });
  R3.render(sc, cm);
}

// ---------------------------------------------------------------- 編集
const HINT = { view: 'ドラッグで移動、ホイールか 2 本指で拡大します。', pick: '絵とモデルの同じ場所の色を採り、色の差（ΔE）を出します。', add: 'クリックした場所に点を足します。奥行きは後で決められます。', move: '点をドラッグして動かします。', fit: 'ドラッグで絵を動かし、ホイールか 2 本指で大きさを変えます。' };
const setTool = (t) => { tool = t; document.querySelectorAll('[data-tool]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tool === t)); $('#hint').textContent = HINT[t]; cv.style.cursor = { view: 'grab', move: 'move', fit: 'move' }[t] || 'crosshair'; };
const push = () => { hist.push(JSON.stringify(S)); if (hist.length > 60) hist.shift(); }, cur = () => S.paths[S.sel];
function commit() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* 保存できなくても編集は続けられる */ } panel(); draw(); }
function panel() {
  const p = cur(); $('#paths').innerHTML = ''; S.paths.forEach((q, i) => { const b = document.createElement('button'); b.className = 'path'; b.setAttribute('aria-pressed', i === S.sel); b.innerHTML = `<i style="background:${COL[i % COL.length]}"></i>線 ${i + 1}　${q.pts.length} 点${q.mirror ? '・左右対称' : ''}`; b.onclick = () => { S.sel = i; S.pt = -1; commit(); }; $('#paths').append(b); });
  if (!S.paths.length) $('#paths').innerHTML = '<p class="note">まだ線がありません。「点を置く」を選んで、図の上をクリックしてください。</p>';
  $('#mir').setAttribute('aria-pressed', !!p?.mirror); $('#undo').disabled = !hist.length; $('#delp').disabled = !p; $('#delpt').disabled = !p || S.pt < 0; $('#dep').disabled = $('#onface').disabled = !p?.pts.length;
  $('#dep').value = p && S.pt >= 0 && p.pts[S.pt] ? depths(p)[S.pt].toFixed(1) : ''; $('#lift').value = p?.lift ?? 1;
  for (const id of ['#la', '#lb']) { const s = $(id), v = s.value; s.innerHTML = '<option value="">線を選ぶ</option>' + S.paths.map((_, i) => `<option value="${i}">線 ${i + 1}</option>`).join(''); s.value = v; if (s.selectedIndex < 0) s.value = ''; } $('#ladd').disabled = !between();
}
function between() { const a = S.paths[$('#la').value], b = S.paths[$('#lb').value]; if (!a || !b || a === b || a.pts.length < 2 || b.pts.length < 2 || $('#la').value === '' || $('#lb').value === '') return null; const n = Math.max(a.pts.length, b.pts.length, 6), A = resample(a.pts, n), B = resample(b.pts, n), t = +$('#lt').value; return A.map((q, i) => [q[0] + (B[i][0] - q[0]) * t, q[1] + (B[i][1] - q[1]) * t]); }
function near(px, py, r = 16) { let best = [r, -1, -1]; S.paths.forEach((p, i) => p.pts.forEach(([x, z], j) => { const d = Math.hypot(X(x) - px, Y(z) - py) - (i === S.sel ? 3 : 0); if (d < best[0]) best = [d, i, j]; })); return best[1] < 0 ? null : best.slice(1); }
const off = document.createElement('canvas'), og = off.getContext('2d', { willReadFrequently: true });
function sample(img, m, x, z, r) {                                    // 指定した場所を円の範囲で平均
  off.width = off.height = 33; og.setTransform(1, 0, 0, 1, 0, 0); og.clearRect(0, 0, 33, 33); const k = 16 / Math.max(r * .35 + .4, .4); og.translate(16.5, 16.5); og.scale(k, k); og.translate(m.x - x, z - m.z); og.rotate(m.r); og.scale(m.s, m.s); og.drawImage(img, -img.width / 2, -img.height / 2); const d = og.getImageData(0, 0, 33, 33).data, s = [0, 0, 0, 0]; for (let j = 0; j < 33; j++) for (let i = 0; i < 33; i++) if ((i - 16) ** 2 + (j - 16) ** 2 < 256) { const q = (j * 33 + i) * 4; if (d[q + 3] > 200) { s[0] += d[q]; s[1] += d[q + 1]; s[2] += d[q + 2]; s[3]++; } } return s[3] ? s.slice(0, 3).map((v) => v / s[3]) : null;
}
function pick(x, z) {
  const r = +$('#rad').value, v = F.view.front, m = front && sample(front, { x: 0, z: v.cz, s: v.w / front.width, r: 0 }, x, z, r), a = art && sample(art, artM, x, z, r); if (!m && !a) return; picks.unshift({ a: a && hex(a), m: m && hex(m), d: a && m ? dE(a, m) : null }); picks = picks.slice(0, 6); const c = hex(a || m); $('#cb').value = $('#ca').value; $('#ca').value = c; ramp();
  $('#picks').innerHTML = picks.map((p) => `<div class="pick"><i style="background:${p.a || 'transparent'}"></i><span>${p.a ? '絵 ' + p.a : '絵なし'}</span><i style="background:${p.m || 'transparent'}"></i><span>${p.m ? 'モデル ' + p.m : ''}</span><b>${p.d === null ? '' : 'ΔE ' + p.d.toFixed(1)}</b></div>`).join('');
}
function ramp() { const a = rgb($('#ca').value), b = rgb($('#cb').value), n = Math.max(2, Math.min(12, +$('#cn').value || 5)); $('#ramp').innerHTML = ''; for (let i = 0; i < n; i++) { const c = hex(a.map((v, j) => v + (b[j] - v) * i / (n - 1))), e = document.createElement('button'); e.textContent = c; e.title = 'クリックでコピー'; e.style.cssText = `background:${c};color:${lab(rgb(c))[0] > 58 ? '#2b1a20' : '#fff'}`; e.onclick = () => { navigator.clipboard?.writeText(c); $('#hint').textContent = `${c} をコピーしました。`; }; $('#ramp').append(e); } }

const ptr = new Map(); let drag = null, pin = 0;
cv.onpointerdown = (e) => {
  cv.setPointerCapture(e.pointerId); const r = cv.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top; ptr.set(e.pointerId, [px, py]); if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pin = Math.hypot(a[0] - b[0], a[1] - b[1]); if (drag?.made) { S = JSON.parse(hist.pop()); commit(); } drag = null; return; }
  const x = ux(px), z = uz(py); if (fit2) return fitStep(x, z);
  if (tool === 'pick') pick(x, z); else if (tool === 'add') { push(); if (!cur()) { S.paths.push({ pts: [], mode: 'face', lift: 1, w: [1, 0] }); S.sel = S.paths.length - 1; } const p = cur(); p.pts.push([+x.toFixed(2), +z.toFixed(2)]); if (p.depth) p.depth.push(null); S.pt = p.pts.length - 1; drag = { made: true }; commit(); }
  else if (tool === 'move') { const n = near(px, py); if (n) { push(); [S.sel, S.pt] = n; drag = {}; commit(); } else drag = { pan: 1 }; } else drag = { pan: tool === 'view', art: tool === 'fit' };
};
cv.onpointermove = (e) => {
  const o = ptr.get(e.pointerId); if (!o) return; const r = cv.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, dx = px - o[0], dy = py - o[1]; ptr.set(e.pointerId, [px, py]);
  if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pin) zoom(d / pin, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pin = d; return; } if (!drag) return;
  if (drag.pan) { V.x -= dx / V.k; V.z += dy / V.k; } else if (drag.art) { artM.x += dx / V.k; artM.z -= dy / V.k; } else { const p = cur(); if (p?.pts[S.pt]) p.pts[S.pt] = [+ux(px).toFixed(2), +uz(py).toFixed(2)]; } draw();
};
cv.onpointerup = cv.onpointercancel = (e) => { ptr.delete(e.pointerId); pin = 0; if (drag && !drag.pan && !drag.art) commit(); drag = null; };
function zoom(f, px, py) { if (tool === 'fit' && art) artM.s *= f; else { const x = ux(px), z = uz(py); V.k = Math.max(1, Math.min(60, V.k * f)); V.x = x - (px - W / 2) / V.k; V.z = z + (py - H / 2) / V.k; } draw(); }
cv.addEventListener('wheel', (e) => { e.preventDefault(); zoom(Math.exp(-e.deltaY * .0014), e.offsetX, e.offsetY); }, { passive: false });
let yd = false; const ydrag = (e) => { const p = cur(); if (!yd || !p) return; const y = (e.offsetX - yz.clientWidth / 2) / YS.k + YS.y0; (p.depth ||= p.pts.map(() => null))[S.pt] = +y.toFixed(1); $('#dep').value = y.toFixed(1); draw(); };
yz.onpointerdown = (e) => { const p = cur(); if (!p) return; const d = depths(p); let b = [18, -1]; p.pts.forEach(([, z], j) => { const q = Math.hypot(yx(d[j]) - e.offsetX, yy(z) - e.offsetY); if (q < b[0]) b = [q, j]; }); if (b[1] < 0) return; push(); S.pt = b[1]; yd = true; yz.setPointerCapture(e.pointerId); panel(); draw(); }; yz.onpointermove = ydrag; yz.onpointerup = yz.onpointercancel = () => { if (yd) { yd = false; commit(); } };

// 2 点合わせ: あご先と、向かって左の目じり
function fitStart() { if (!art) { $('#hint').textContent = '先に「手元の絵を開く」で絵を選んでください。'; return; } fit2 = { goal: [[0, 1447], F.curves['上まぶた_R'].at(-1)], got: [] }; $('#hint').textContent = '絵の「あご先」をクリックしてください。'; draw(); }
function fitStep(x, z) {
  const c = Math.cos(artM.r), s = Math.sin(artM.r), dx = (x - artM.x) / artM.s, dy = -(z - artM.z) / artM.s; fit2.got.push([dx * c + dy * s, -dx * s + dy * c]); if (fit2.got.length < 2) { $('#hint').textContent = '次に、絵の「向かって左の目じり」をクリックしてください。'; return; }
  const [a, b] = fit2.got, [A, B] = fit2.goal, u = [b[0] - a[0], b[1] - a[1]], w = [B[0] - A[0], -(B[1] - A[1])]; artM.s = Math.hypot(...w) / Math.hypot(...u); artM.r = Math.atan2(w[1], w[0]) - Math.atan2(u[1], u[0]); const C = Math.cos(artM.r), Sn = Math.sin(artM.r); artM.x = A[0] - artM.s * (a[0] * C - a[1] * Sn); artM.z = A[1] + artM.s * (a[0] * Sn + a[1] * C); fit2 = null; $('#hint').textContent = `合わせました。縮尺は ${artM.s.toFixed(4)} mm/px です。`; draw();
}
const out = () => JSON.stringify({ view: 'front', paths: S.paths.filter((p) => p.pts.length > 1).map((p) => { const o = { pts: p.pts, mode: p.mode || 'face', lift: p.lift ?? 1, w: p.w || [1, 0] }; if (p.mirror) o.mirror = true; if (p.depth?.some((v) => v !== null)) o.depth = p.depth; return o; }) }, null, 1);

document.querySelectorAll('[data-tool]').forEach((b) => { b.onclick = () => { fit2 = null; setTool(b.dataset.tool); draw(); }; });
$('#undo').onclick = () => { if (hist.length) { S = JSON.parse(hist.pop()); commit(); } }; $('#zoomfit').onclick = () => { home(); draw(); }; $('#two').onclick = fitStart;
$('#file').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; const u = URL.createObjectURL(f), i = await load(u); URL.revokeObjectURL(u); if (!i) { $('#hint').textContent = 'この画像は開けませんでした。PNG か JPEG を選んでください。'; return; } art = i; artM = { x: 0, z: 1535, s: 210 / i.height, r: 0 }; setTool('fit'); draw(); }; for (const id of ['#op', '#base', '#lines', '#lt', '#la', '#lb']) $(id).oninput = () => { panel(); draw(); };
$('#newp').onclick = () => { push(); S.paths.push({ pts: [], mode: 'face', lift: 1, w: [1, 0] }); S.sel = S.paths.length - 1; S.pt = -1; setTool('add'); commit(); }; $('#mir').onclick = () => { const p = cur(); if (p) { push(); p.mirror = !p.mirror; commit(); } }; $('#delp').onclick = () => { push(); S.paths.splice(S.sel, 1); S.sel = Math.max(0, S.sel - 1); S.pt = -1; commit(); }; $('#delpt').onclick = () => { push(); const p = cur(); p.pts.splice(S.pt, 1); p.depth?.splice(S.pt, 1); S.pt = Math.min(S.pt, p.pts.length - 1); commit(); };
$('#dep').onchange = (e) => { const p = cur(); if (!p || S.pt < 0 || e.target.value === '') return; push(); (p.depth ||= p.pts.map(() => null))[S.pt] = +e.target.value; commit(); }; $('#onface').onclick = () => { push(); delete cur().depth; commit(); }; $('#lift').onchange = (e) => { const p = cur(); if (p) { push(); p.lift = +e.target.value || 0; commit(); } }; $('#ladd').onclick = () => { const q = between(); if (!q) return; push(); S.paths.push({ pts: q.map((v) => v.map((t) => +t.toFixed(2))), mode: 'face', lift: 1, w: [1, 0] }); S.sel = S.paths.length - 1; S.pt = -1; commit(); };
for (const id of ['#ca', '#cb', '#cn']) $(id).oninput = ramp; $('#save').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([out()], { type: 'application/json' })); a.download = 'my_lines.json'; a.click(); }; $('#copy').onclick = async () => { try { await navigator.clipboard.writeText(out()); $('#hint').textContent = 'JSON をコピーしました。'; } catch { $('#hint').textContent = 'コピーできませんでした。「JSON を保存」を使ってください。'; } };
$('#load').onchange = async (e) => { try { const d = JSON.parse(await e.target.files[0].text()); if (!Array.isArray(d.paths) || d.view === 'side') throw 0; push(); S = { paths: d.paths, sel: 0, pt: -1 }; commit(); } catch { $('#hint').textContent = 'このファイルは読み込めませんでした。正面図 (view: front) の JSON を選んでください。'; } };
addEventListener('resize', size); addEventListener('keydown', (e) => { if (e.target.closest('input, select')) return; if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); $('#undo').click(); } if (e.key === 'Delete' || e.key === 'Backspace') $('#delpt').click(); });
window.__lab = { get S() { return S; }, depths, faceY, out, X, Y }; setTool('add'); size(); home(); ramp(); panel(); draw();
