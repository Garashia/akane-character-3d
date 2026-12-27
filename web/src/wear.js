// 着せ替え。服ごとのファイルを必要なときに読み、体の隠れる面を消し、布の骨を動かす
import * as THREE from 'three';
import { toonMaterial, outlineMaterial } from './toon.js';
import { Sleeve } from './cloth.js';
import { Drape, sections, hipSection, smooth } from './drape.js';
import { Hem, hemLine, hemUniforms, edges, overlap } from './hem.js';
import { refine } from './smooth.js';
import { Trunk, HEAD } from './trunk.js';
import { Flap, FLAPS, islands } from './flap.js';

const LONG = .6;                        // 床まで届く裾では、技の間だけ、裾を下げる力をこの割合で使う（走りでは使わない。足が布に入りやすくなるため）
const BACK = .016, BACK_LONG = .04;                  // スカートや上着の下になる服と肌を、奥行きだけ後ろへ下げる量（m）。toon.js の uBack
const ICON = { casual: '👕', bikini: '👙', pareo: '🌺', sport: '🏃', hoodie: '🧢', sundress: '👒', knit: '🧶', coat: '🧣', office: '💼', cafe: '☕', yukata: '🎆', dress: '✨', pajama: '🌙' };
const CASUAL = { id: 'casual', label: 'Tシャツとジーンズ', tints: {} };

// 頭に JSON、後ろに数値の列が並ぶファイル (src/akane/wardrobe.py の Pack)
function unpack(buf) {
  const v = new DataView(buf); if (v.getUint32(0, true) !== 0x31574b41) throw new Error('服のファイルが読めません');
  const n = v.getUint32(4, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, n))), o = 8 + n; return { h, at: (T, [s, c]) => new T(buf, o + s, c) };
}
function geometry(d, at) {
  const g = new THREE.BufferGeometry(), n = d.n, q = at(Uint16Array, d.pos), P = new Float32Array(n * 3), [lo, hi] = d.box;
  for (let i = 0; i < n * 3; i++) P[i] = lo[i % 3] + q[i] / 65535 * (hi[i % 3] - lo[i % 3]);
  const c = at(Uint8Array, d.col), C = new Float32Array(n * 3), W = new Float32Array(n); for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) C[i * 3 + k] = c[i * 4 + k] / 255 * 1.27; W[i] = c[i * 4 + 3] / 255; }
  const nr = at(Int8Array, d.nrm), N = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) N[i * 3 + k] = nr[i * 4 + k] / 127;
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('_ow', new THREE.BufferAttribute(W, 1));
  g.setAttribute('uv', d.uv ? new THREE.BufferAttribute(at(Uint16Array, d.uv), 2, true) : new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(at(Uint8Array, d.ji), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(at(Uint8Array, d.jw), 4, true)); g.setIndex(new THREE.BufferAttribute(n < 65536 ? at(Uint16Array, d.idx) : at(Uint32Array, d.idx), 1)); return refine(g);
}

// 布の性質。書かなかった値は drape.js の DRAPE のまま
const SHORT = { raise: [.8, 1.3] };          // ひざ丈の服。床まで届く服より、ももを高く上げるまで裾を押さえておく
const CLOTH = {
  sundress: { ...SHORT, shape: 12, cone: .70, pleat: 1.09 }, knit: { ...SHORT, shape: 26, bend: 1.2e-3, pleat: 1.55 }, coat: { ...SHORT, shape: 34, bend: 3e-4, air: 3 }, cafe: { ...SHORT, shape: 16 }, yukata: { shape: 20, bend: 1.2e-3, air: 3, sit: 1.2, pinch: .4 }, dress: { shape: 7, air: 5, pleat: 1.085 }, pareo: { ...SHORT, shape: 8, cone: .70 },
};
// 上着の裾の性質。書かなかった値は hem.js の HEM のまま。of: 布にするメッシュ
const HEMS = {
  casual: { of: /Shirt/, from: 1.07, flare: .010 },
  hoodie: { of: /Hoodie/, flare: .004, wave: .2, blouse: .009, shape: 130 }, knit: { of: /Sweater/, flare: .005, wave: .3, blouse: .008, shape: 110 },
  office: { of: /Jacket/, flare: .013, wave: .25, shape: 150, bend: 6e-5 }, pajama: { of: /PajamaTop/, flare: .013, wave: .5, shape: 60 },
};
const clothy = (g, joints) => { const J = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array, ok = joints.map((j) => j.startsWith('Skirt')); if (!ok.includes(true)) return false; for (let i = 0; i < J.length; i++) if (ok[J[i]] && W[i] > 3) return true; return false; };

export class Wardrobe {
  constructor(ch, base, ver) {
    this.ch = ch; this.base = base + 'wear/'; this.ver = ver; this.id = 'casual'; this.tint = null; this.shown = true; this.cache = new Map(); this.dynamic = []; this.wind = new THREE.Vector3(); this.lift = 0; this.want = 0;
    this.casual = { top: [], shoes: [] }; ch.model.traverse((o) => { if (!o.isSkinnedMesh) return; const n = o.name + '|' + (o.parent?.name || ''); if (/Akane_Shoes/.test(n)) this.casual.shoes.push(o); else if (/Akane_(Shirt|Jeans|Arms|Ankles|Neck)/.test(n)) this.casual.top.push(o); });
    this.inv = {}; for (const m of ch.skins) m.skeleton.bones.forEach((b, i) => { this.inv[b.name] ||= m.skeleton.boneInverses[i]; }); this.tmp = {};
  }
  async index() { return (this.idx ||= (async () => { const d = await (await fetch(this.base + 'wear.json' + this.ver)).json(); this.info = d; this.list = [CASUAL, ...d.list].map((x) => ({ ...x, icon: ICON[x.id] || '👗' })); this.legs = d.legs; this.sleeves = Object.fromEntries(d.bones.map((b) => [b.n, new Sleeve(b, (n) => this.skin(n))])); this.plain(); return this.list; })()); }
  // T シャツとジーンズ（最初から着ている服）の重なり
  plain() {
    const by = (r) => this.casual.top.filter((m) => r.test(m.name + '|' + (m.parent?.name || '')) && m.material.uniforms?.uShade), [shirt] = by(/Akane_Shirt/), [jeans] = by(/Akane_Jeans/); if (!shirt || !jeans) return;
    const names = shirt.skeleton.bones.map((b) => b.name), hc = HEMS.casual, g = shirt.geometry, same = this.casual.top.filter((m) => m.geometry === g), skin = by(/Akane_(Arms|Neck|Ankles)/), mv = new Float32Array(g.attributes.position.count); for (let i = 0; i < mv.length; i++) if (g.attributes.position.array[i * 3 + 1] < 1.02) mv[i] = 1;
    const all = [edges('Tee', g, mv), edges('Jeans', jeans.geometry)], sec = sections(this.legs, hipSection(jeans.geometry, jeans.skeleton.bones.map((b) => b.name)));
    for (const m of [jeans, ...skin]) { m.geometry.setAttribute('aOver', new THREE.BufferAttribute(m === jeans ? new Uint8Array(m.geometry.attributes.position.count) : overlap(m.name.startsWith('Akane_') ? m.name : 'Akane_Skin', m.geometry, all), 1, true)); if (!m.material.defines.LAYER) { m.material.defines.LAYER = 1; Object.assign(m.material.uniforms, hemUniforms()); m.material.needsUpdate = true; } }
    const hem = new Hem([g], names, sec, (n) => this.skin(n), { ...hc, inner: [jeans.geometry] }), sk = new THREE.Skeleton([...shirt.skeleton.bones, ...hem.bones], [...shirt.skeleton.boneInverses, ...hem.inverse]); for (const m of same) m.bind(sk, m.bindMatrix);
    this.plainTrunk = new Trunk([shirt, ...skin].map((m) => ({ g: m.geometry, names: m.skeleton.bones.map((b) => b?.name) })), (n) => this.joint(n), (n) => this.skin(n));
    const face = []; this.ch.model.traverse((m) => { if (m.isSkinnedMesh && /^Akane_(Head\d*|Ears|HairCap)$/.test(m.name)) face.push({ g: m.geometry, names: m.skeleton.bones.map((b) => b?.name) }); }); this.head = new Trunk(face, (n) => this.joint(n), (n) => this.skin(n), HEAD);
    this.tee = { hem, lit: [jeans.material], low: [] }; if (this.id === 'casual' && !this.now) this.dynamic = [hem];
  }
  // 骨の「休み姿勢の座標 → 今の世界座標」
  skin(n) { return (this.tmp[n] ||= new THREE.Matrix4()).multiplyMatrices(this.ch.bones[n].matrixWorld, this.inv[n]); }
  joint(n) { return new THREE.Vector3().setFromMatrixPosition(this.inv[n].clone().invert()).toArray(); }          // 休み姿勢での骨の位置
  async file(n) { const r = await fetch(this.base + n + this.ver); if (!r.ok) throw new Error(n + ' ' + r.status); return r.arrayBuffer(); }
  skeleton(names, drape) {
    const bones = [], inv = []; for (const n of names) { const f = this.sleeves[n], m = n.startsWith('Skirt') ? 'Hips' : n; bones.push(f || this.ch.bones[m]); inv.push(f ? f.rest : this.inv[m]); }
    if (drape) { bones.push(...drape.bones); inv.push(...drape.inverse); } return new THREE.Skeleton(bones, inv);
  }
  mesh(d, g, sk, mat, group) {
    const add = (mt, line) => { const m = new THREE.SkinnedMesh(g, mt); m.bind(sk, ID); m.frustumCulled = false; m.name = (line ? 'line_' : 'wear_') + d.name; if (!line) { m.castShadow = true; } else { this.ch.outlines.push(m); if (this.ch.lineOff) m.layers.set(5); } group.add(m); return m; };
    const o = add(mat); if (d.line) mat.userData.line = add(outlineMaterial({ w: d.line.w, mat: 'line_' + d.name, color: new THREE.Color(d.line.color).toArray() }, mat.defines.TUCK, false, true), true).material; return o;
  }
  async body() {
    return (this.bd ||= (async () => {
      const { h, at } = unpack(await this.file('body.bin')); this.bodyJoints = h.joints; const G = new THREE.Group(), parts = {}, sk = this.skeleton(h.joints); G.visible = false;
      for (const d of h.meshes) { const g = geometry(d, at), full = g.index.array; g.setAttribute('aOver', new THREE.BufferAttribute(new Uint8Array(g.attributes.position.count), 1, true)); g.setAttribute('aTuck', new THREE.BufferAttribute(new Uint8Array(g.attributes.position.count), 1, true)); const mat = toonMaterial(d.mat.name, d.mat, {}, true, { TUCK: 1, LAYER: 1 }); this.mesh(d, g, sk, mat, G); parts[d.name] = { g, full, mat }; }
      this.parts = parts; this.ch.model.add(G); return { G, parts };
    })());
  }
  // 着がえる前に、ファイルだけを先に取っておく（ブラウザのキャッシュに入る。形や絵は、着るときに組み立てる）
  async warm(id) { if (id === 'casual' || this.cache.has(id)) return; const { h } = unpack(await this.file(id + '.bin')); await Promise.all([...new Set(h.meshes.flatMap((d) => [d.tex, d.ntex]).filter(Boolean))].map(async (n) => (await fetch(this.base + n + '.webp' + this.ver)).blob())); }
  async load(id) {
    if (!this.cache.has(id)) this.cache.set(id, (async () => {
      const { h, at } = unpack(await this.file(id + '.bin')), tl = new THREE.TextureLoader(), maps = {}, G = new THREE.Group(), geos = h.meshes.map((d) => geometry(d, at)); G.visible = false;
      let drape = null; const cl = geos.filter((g) => clothy(g, h.joints)); if (cl.length) { this.sec ||= sections(this.legs, hipSection((await this.body()).parts.Akane_Body.g, this.bodyJoints)); drape = new Drape(cl, h.joints, this.sec, (n) => this.skin(n), h.cloth || CLOTH[id]); drape.hands = ['L', 'R'].map((s) => ({ bone: 'Hand_' + s, a: this.joint('Hand_' + s), b: this.joint('Middle1_' + s) })); }
      if (drape) { const f = h.meshes.flatMap((d, i) => (/Geta|Sandal|Boots|Loafers|Pumps|Shoes|Mule|Slipper/.test(d.name) ? [geos[i]] : [])); drape.shoe(f.length ? f : [(await this.body()).parts.Akane_Body.g]); }
      const hc = HEMS[id], hg = hc ? h.meshes.flatMap((d, i) => (hc.of.test(d.name) ? [geos[i]] : [])) : [], over = this.layers(h.meshes.map((d) => d.name), geos, h.joints, hc);
      if (drape) geos.forEach((g, i) => { if (h.meshes[i].name === 'Inner') this.slim(g); });
      let hem = null, hsk = null; if (hg.length) { this.sec ||= sections(this.legs, hipSection((await this.body()).parts.Akane_Body.g, this.bodyJoints)); hem = new Hem(hg, h.joints, this.sec, (n) => this.skin(n), { ...hc, inner: geos.filter((g, i) => /Pants|Slacks|Shorts|Pleats/.test(h.meshes[i].name)) }, drape); hsk = this.skeleton(h.joints, hem); }
      const sk = this.skeleton(h.joints, drape), flaps = [], fsk = {};
      for (const n of new Set((FLAPS[id] || []).map((f) => f.of))) { const i = h.meshes.findIndex((d) => d.name === n); if (i < 0) continue; const isle = islands(geos[i]), L = [], own = hg.includes(geos[i]) ? hem : cl.includes(geos[i]) ? drape : null; let at = h.joints.length + (own ? own.bones.length : 0); for (const f of FLAPS[id].filter((f) => f.of === n)) { L.push(new Flap(geos[i], h.joints, f, at, (b) => this.skin(b), isle)); at += f.points; } fsk[n] = this.skeleton(h.joints, { bones: [...(own?.bones || []), ...L.flatMap((f) => f.bones)], inverse: [...(own?.inverse || []), ...L.flatMap((f) => f.inverse)] }); flaps.push(...L); }          // 帯の結び目、マフラーの端
      await Promise.all([...new Set(h.meshes.flatMap((d) => [d.tex, d.ntex]).filter(Boolean))].map(async (n) => { const t = await tl.loadAsync(this.base + n + '.webp' + this.ver); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; maps[n] = t; }));
      const mats = {}, lit = [], low = [], back = drape ? (drape.low < .3 ? [drape.low + .02, .98, BACK_LONG] : [drape.low - .10, .98, BACK]) : [0, 0, 0]; for (const [i, d] of h.meshes.entries()) { const m = toonMaterial(d.mat.name, { ...d.mat, map: d.tex, normalMap: d.ntex }, maps, true, { TINT: 1, LAYER: 1 }); m.uniforms.uK.value = h.k; mats[d.g] = [m, d.mat.color]; this.mesh(d, geos[i], fsk[d.name] || (hg.includes(geos[i]) ? hsk : sk), m, G); if (/Pants|Slacks|Shorts|Tights|Leggings|Inner|Socks/.test(d.name) && !cl.includes(geos[i])) this.behind(m, back); (hem && !hg.includes(geos[i]) ? lit : cl.includes(geos[i]) || hg.includes(geos[i]) ? [] : low).push(m); }
      // 閉じたスカートの中の脚は、裾から 10〜25cm 奥で 11mm 引っこめる（ひざ裏など、布が強く折れる所で肌がのぞかないように）。長い裾（浴衣・ドレス）は、20cm より奥を描かない
      const tuck = Object.fromEntries(Object.entries(h.tuck).map(([k, v]) => [k, at(Uint8Array, v).slice()])); if (drape && !drape.open) { const P = (await this.body()).parts; for (const [n, t] of Object.entries(tuck)) { const Y = P[n].g.attributes.position.array; for (let i = 0; i < t.length; i++) { const y = Y[i * 3 + 1]; if (t[i] < 220 && y < .84 && Math.abs(Y[i * 3]) < .24) t[i] = drape.low < .3 && y > drape.low + .20 ? 255 : Math.max(t[i], 220 * smooth(drape.low + .10, drape.low + .25, y)); } } }
      const trunk = new Trunk([...geos.map((g) => ({ g, names: h.joints })), { g: (await this.body()).parts.Akane_Body.g, names: this.bodyJoints }], (n) => this.joint(n), (n) => this.skin(n));
      this.ch.model.add(G); return { h, G, trunk, mats, sk, hsk, fsk, flaps, drape, hem, over, lit, low, back, tuck, last: performance.now() };
    })().catch((e) => { this.cache.delete(id); throw e; }));
    return this.cache.get(id);
  }
  // 重なりの影。服どうしは服のメッシュに、肌は着替えのたびに書き込む
  behind(m, v) { m.uniforms.uBack.value.fromArray(v); m.userData.line?.uniforms.uBack.value.fromArray(v); }
  async skinOver(o) { const b = await this.body(); for (const [n, { g, mat }] of Object.entries(b.parts)) { this.behind(mat, o.back); o.skin ||= {}; g.setAttribute('aOver', new THREE.BufferAttribute(o.skin[n] ||= overlap(n, g, o.over), 1, true)); } }
  layers(names, geos, joints, hc) {
    const all = geos.map((g, i) => { const J = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array, P = g.attributes.position.array, mv = new Float32Array(P.length / 3), sk = joints.map((j) => j.startsWith('Skirt')), arm = joints.map((j) => /Arm|Hand|Fore|Sleeve/.test(j)), h = hc?.of.test(names[i]); for (let v = 0; v < mv.length; v++) { let a = 0; for (let k = 0; k < 4; k++) { if (sk[J[v * 4 + k]]) mv[v] += W[v * 4 + k] / 255; if (arm[J[v * 4 + k]] && W[v * 4 + k]) a = 1; } if (h && !a && P[v * 3 + 1] < 1) mv[v] = 1; } return edges(names[i], g, mv); });
    geos.forEach((g, i) => { const A = overlap(names[i], g, all); if (/Hoodie|Sweater|Jacket|PajamaTop|Coat|Blouse|CafeShirt/.test(names[i])) this.pit(g, A); g.setAttribute('aOver', new THREE.BufferAttribute(A, 1, true)); }); return all;
  }
  // スカートの中の裏地の裾を、脚の中心へ 14mm 寄せる（裾の厚みが、上の布から筋になって出ないように）。表と裏の 2 枚の面があるので、法線ではなく中心へ向けて動かす
  slim(g) {
    const a = g.attributes.position.array, n = a.length / 3, m = [[0, 0, 0], [0, 0, 0]], [lo, hi] = [.88, 1.02]; for (let v = 0; v < n; v++) if (a[v * 3 + 1] < lo) { const c = m[a[v * 3] < 0 ? 1 : 0]; c[0] += a[v * 3]; c[1] += a[v * 3 + 2]; c[2]++; } if (!m[0][2] || !m[1][2]) return;
    for (let v = 0; v < n; v++) { const y = a[v * 3 + 1], c = m[a[v * 3] < 0 ? 1 : 0], t = smooth(lo, hi, y), dx = c[0] / c[2] * (1 - t) - a[v * 3], dz = c[1] / c[2] - a[v * 3 + 2], k = .014 * (1 - t) / (Math.hypot(dx, dz) || 1); a[v * 3] += dx * k; a[v * 3 + 2] += dz * k; }
  }
  // 脇の下は布が折り重なる所なので、いつも影にする（腕を上げたときに、折れ目がちらついて見えないように）。輪郭線も、折れ目から飛び出さないよう細くする
  pit(g, A) { const P = g.attributes.position.array; for (const n of ['UpperArm_L', 'UpperArm_R']) { const [x, y, z] = this.joint(n), ow = g.attributes._ow; for (let i = 0; i < A.length; i++) { const d = Math.hypot((P[i * 3] - x * .93) / .05, (P[i * 3 + 1] - y + .075) / .05, (P[i * 3 + 2] - z) / .06); if (d < 1.0) A[i] = Math.max(A[i], Math.round((1.0 - d) * 200)); if (d < 2.4) ow.array[i] = d < 2 ? d / 2 - 1.001 : ow.array[i] * smooth(2, 2.4, d); } } return A; }
  color(o, tint) { const t = o.h.tints[tint] || {}; for (const [n, [m, c]] of Object.entries(o.mats)) m.uniforms.uTint.value.set(t[n] || c).convertLinearToSRGB(); }
  async set(id, tint = null) {
    await this.index(); const me = ++this.want, it = this.list.find((x) => x.id === id) || this.list[0]; id = it.id; const names = Object.keys(it.tints); tint = names.includes(tint) ? tint : names[0] ?? null;
    const o = id === 'casual' ? null : await this.load(id), b = o ? await this.body() : null; if (me !== this.want) return false;                     // 読んでいる間に別の服が選ばれた
    if (o) { this.color(o, tint); o.last = performance.now(); if (this.id !== id) for (const [n, { g, full }] of Object.entries(b.parts)) { const t = o.tuck[n], a = g.attributes.aTuck; a.array.set(t); g.userData.from.forEach(([p, q], i) => { a.array[g.userData.base + i] = (a.array[p] + a.array[q]) / 2; }); a.needsUpdate = true; const ix = []; for (let i = 0; i < full.length; i += 3) if (a.array[full[i]] < 255 || a.array[full[i + 1]] < 255 || t[full[i + 2]] < 255) ix.push(full[i], full[i + 1], full[i + 2]); g.setIndex(new THREE.BufferAttribute(new full.constructor(ix), 1)); } }
    if (o) await this.skinOver(o); if (me !== this.want) return false;
    const first = this.id !== id; this.id = id; this.tint = tint; this.now = o; this.lift = o ? o.h.lift / 1000 : 0; this.stride = o ? o.h.stride : 1; this.dynamic = [];
    if (o) { if (o.drape) { if (first) o.drape.reset(); this.dynamic.push(o.drape); } if (o.hem) { if (first) o.hem.reset(); this.dynamic.push(o.hem); } for (const f of o.flaps) { if (first) f.reset(); this.dynamic.push(f); } for (const n of Object.keys(this.sleeves)) if (o.h.joints.includes(n)) { if (first) this.sleeves[n].reset(); this.dynamic.push(this.sleeves[n]); } }
    else if (this.tee) { this.dynamic = [this.tee.hem]; if (first) this.tee.hem.reset(); }
    this.show(this.shown); this.trim(); return true;
  }
  show(on) {
    this.shown = on; const o = this.now; for (const m of this.casual.top) m.visible = on && !o; for (const m of this.casual.shoes) m.visible = on && (!o || o.h.base.includes('Akane_Shoes')); this.bd?.then((b) => { b.G.visible = on && !!this.now; });
    for (const p of this.cache.values()) p.then((x) => { x.G.visible = on && x === this.now; }).catch(() => {});
  }
  // 使っていない服の絵とメッシュは、4 着分を超えたら古い順に手放す
  async trim() {
    const L = []; for (const [id, p] of this.cache) { const x = await p.catch(() => null); if (x) L.push([id, x]); } L.sort((a, b) => b[1].last - a[1].last);
    for (const [id, x] of L.slice(4)) { if (x === this.now) continue; this.cache.delete(id); x.G.removeFromParent(); x.G.traverse((m) => { if (!m.isMesh) return; m.geometry.dispose(); m.material.uniforms.uMap?.value?.dispose(); m.material.uniforms.uNormal?.value?.dispose(); m.material.dispose(); const i = this.ch.outlines.indexOf(m); if (i >= 0) this.ch.outlines.splice(i, 1); }); x.sk.dispose(); x.hsk?.dispose(); Object.values(x.fsk).forEach((s) => s.dispose()); }
  }
  get trunk() { return this.now ? this.now.trunk : this.plainTrunk; }                          // 着ている服の、胴のいちばん外側の面
  update(dt) { const t0 = performance.now(); for (const d of this.dynamic) { if (d instanceof Drape) { d.wind.copy(this.wind).multiplyScalar(this.gust()); d.floor.copy(this.ch.root.position); d.floor.y -= this.lift + (this.ch.air || 0); d.up.copy(this.ch.feet.n); d.seat = this.ch.chair?.box || null; { const v = this.ch.vigor || 0, k = d.seat ? 0 : d.low < .3 ? (v > .9 ? LONG : 0) : v, n = d.keep || 0; d.keep = n + (k - n) * (1 - Math.exp(-(k > n ? 30 : 5) * dt)); } d.update(dt); } else d.update(dt, this.wind); } this.shade(); this.cost = (this.cost || 0) * .95 + (performance.now() - t0) * .05; }
  // 裾の影の表を、内側の服の材質へ渡す
  shade() { const o = this.now || this.tee; if (!o) return; const top = o.hem || o.drape, put = (d, L) => { if (!d || !L.length) return; const U = L[0].uniforms; hemLine(d, U); for (const m of L) { m.uniforms.uHem = U.uHem; m.uniforms.uHemInv = U.uHemInv; m.uniforms.uHemK = U.uHemK; m.uniforms.uHemT = U.uHemT; } }; put(top, o.hem ? o.lit : o.low); if (o.drape) { const b = this.skins ||= []; if (this.parts && !b.length) b.push(...Object.entries(this.parts).filter(([n]) => /Body|Leg/.test(n)).map(([, x]) => x.mat)); put(o.drape, b); } }
  gust() { const t = performance.now() / 1000; return .35 + .65 * (.5 + .5 * Math.sin(t * 1.3) * Math.sin(t * .47 + 1)); }
  get drape() { return this.now?.drape || null; }
  get hem() { return (this.now || this.tee)?.hem || null; }
  reset() { this.drape?.reset(); this.hem?.reset(); this.now?.flaps.forEach((f) => f.reset()); for (const s of Object.values(this.sleeves || {})) s.reset(); }
}
const ID = new THREE.Matrix4();
