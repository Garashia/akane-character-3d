// 着せ替え。服ごとのファイルを必要なときに読み、体の隠れる面を消し、布の骨を動かす
import * as THREE from 'three';
import { toonMaterial, outlineMaterial } from './toon.js';
import { Skirt, Sleeve } from './cloth.js';
import { refine } from './smooth.js';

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

export class Wardrobe {
  constructor(ch, base, ver) {
    this.ch = ch; this.base = base + 'wear/'; this.ver = ver; this.id = 'casual'; this.tint = null; this.shown = true; this.cache = new Map(); this.dynamic = []; this.wind = new THREE.Vector3(); this.lift = 0; this.want = 0;
    this.casual = { top: [], shoes: [] }; ch.model.traverse((o) => { if (!o.isSkinnedMesh) return; const n = o.name + '|' + (o.parent?.name || ''); if (/Akane_Shoes/.test(n)) this.casual.shoes.push(o); else if (/Akane_(Shirt|Jeans|Arms|Ankles|Neck)/.test(n)) this.casual.top.push(o); });
    this.inv = {}; for (const m of ch.skins) m.skeleton.bones.forEach((b, i) => { this.inv[b.name] ||= m.skeleton.boneInverses[i]; }); this.tmp = {};
  }
  async index() { return (this.idx ||= (async () => { const d = await (await fetch(this.base + 'wear.json' + this.ver)).json(); this.info = d; this.list = [CASUAL, ...d.list].map((x) => ({ ...x, icon: ICON[x.id] || '👗' })); this.skirt = new Skirt(d.nodes, d.legs, (n) => this.skin(n)); this.sleeves = Object.fromEntries(d.bones.map((b) => [b.n, new Sleeve(b, (n) => this.skin(n))])); return this.list; })()); }
  // 骨の「休み姿勢の座標 → 今の世界座標」
  skin(n) { return (this.tmp[n] ||= new THREE.Matrix4()).multiplyMatrices(this.ch.bones[n].matrixWorld, this.inv[n]); }
  async file(n) { const r = await fetch(this.base + n + this.ver); if (!r.ok) throw new Error(n + ' ' + r.status); return r.arrayBuffer(); }
  skeleton(names) {
    const bones = [], inv = []; for (const n of names) { const f = this.skirt.bones[n] || this.sleeves[n]; bones.push(f || this.ch.bones[n]); inv.push(f ? f.rest : this.inv[n]); } return new THREE.Skeleton(bones, inv);
  }
  mesh(d, g, sk, mat, group) {
    const add = (mt, line) => { const m = new THREE.SkinnedMesh(g, mt); m.bind(sk, ID); m.frustumCulled = false; m.name = (line ? 'line_' : 'wear_') + d.name; if (!line) { m.castShadow = true; } else { this.ch.outlines.push(m); if (this.ch.lineOff) m.layers.set(5); } group.add(m); return m; };
    const o = add(mat); if (d.line) add(outlineMaterial({ w: d.line.w, mat: 'line_' + d.name, color: new THREE.Color(d.line.color).toArray() }, mat.defines.TUCK), true); return o;
  }
  async body() {
    return (this.bd ||= (async () => {
      const { h, at } = unpack(await this.file('body.bin')), G = new THREE.Group(), parts = {}, sk = this.skeleton(h.joints); G.visible = false;
      for (const d of h.meshes) { const g = geometry(d, at), full = g.index.array; g.setAttribute('aTuck', new THREE.BufferAttribute(new Uint8Array(g.attributes.position.count), 1, true)); const mat = toonMaterial(d.mat.name, d.mat, {}, true, { TUCK: 1 }); this.mesh(d, g, sk, mat, G); parts[d.name] = { g, full }; }
      this.ch.model.add(G); return { G, parts };
    })());
  }
  async load(id) {
    if (!this.cache.has(id)) this.cache.set(id, (async () => {
      const { h, at } = unpack(await this.file(id + '.bin')), tl = new THREE.TextureLoader(), maps = {}, G = new THREE.Group(), sk = this.skeleton(h.joints); G.visible = false;
      await Promise.all([...new Set(h.meshes.flatMap((d) => [d.tex, d.ntex]).filter(Boolean))].map(async (n) => { const t = await tl.loadAsync(this.base + n + '.webp' + this.ver); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; maps[n] = t; }));
      const mats = {}; for (const d of h.meshes) { const m = toonMaterial(d.mat.name, { ...d.mat, map: d.tex, normalMap: d.ntex }, maps, true, { TINT: 1 }); m.uniforms.uK.value = h.k; mats[d.g] = [m, d.mat.color]; this.mesh(d, geometry(d, at), sk, m, G); }
      this.ch.model.add(G); return { h, G, mats, sk, tuck: Object.fromEntries(Object.entries(h.tuck).map(([k, v]) => [k, at(Uint8Array, v)])), last: performance.now() };
    })().catch((e) => { this.cache.delete(id); throw e; }));
    return this.cache.get(id);
  }
  color(o, tint) { const t = o.h.tints[tint] || {}; for (const [n, [m, c]] of Object.entries(o.mats)) m.uniforms.uTint.value.set(t[n] || c).convertLinearToSRGB(); }
  async set(id, tint = null) {
    await this.index(); const me = ++this.want, it = this.list.find((x) => x.id === id) || this.list[0]; id = it.id; const names = Object.keys(it.tints); tint = names.includes(tint) ? tint : names[0] ?? null;
    const o = id === 'casual' ? null : await this.load(id), b = o ? await this.body() : null; if (me !== this.want) return false;                     // 読んでいる間に別の服が選ばれた
    if (o) { this.color(o, tint); o.last = performance.now(); if (this.id !== id) for (const [n, { g, full }] of Object.entries(b.parts)) { const t = o.tuck[n], a = g.attributes.aTuck; a.array.set(t); g.userData.from.forEach(([p, q], i) => { a.array[g.userData.base + i] = (a.array[p] + a.array[q]) / 2; }); a.needsUpdate = true; const ix = []; for (let i = 0; i < full.length; i += 3) if (a.array[full[i]] < 255 || a.array[full[i + 1]] < 255 || t[full[i + 2]] < 255) ix.push(full[i], full[i + 1], full[i + 2]); g.setIndex(new THREE.BufferAttribute(new full.constructor(ix), 1)); } }
    const first = this.id !== id; this.id = id; this.tint = tint; this.now = o; this.lift = o ? o.h.lift / 1000 : 0; this.stride = o ? o.h.stride : 1; this.dynamic = [];
    if (o) { if (o.h.skirt) { if (first) this.skirt.set(o.h.skirt); this.dynamic.push(this.skirt); } for (const n of Object.keys(this.sleeves)) if (o.h.joints.includes(n)) { if (first) this.sleeves[n].reset(); this.dynamic.push(this.sleeves[n]); } }
    this.show(this.shown); this.trim(); return true;
  }
  show(on) {
    this.shown = on; const o = this.now; for (const m of this.casual.top) m.visible = on && !o; for (const m of this.casual.shoes) m.visible = on && (!o || o.h.base.includes('Akane_Shoes')); this.bd?.then((b) => { b.G.visible = on && !!this.now; });
    for (const p of this.cache.values()) p.then((x) => { x.G.visible = on && x === this.now; }).catch(() => {});
  }
  // 使っていない服の絵とメッシュは、4 着分を超えたら古い順に手放す
  async trim() {
    const L = []; for (const [id, p] of this.cache) { const x = await p.catch(() => null); if (x) L.push([id, x]); } L.sort((a, b) => b[1].last - a[1].last);
    for (const [id, x] of L.slice(4)) { if (x === this.now) continue; this.cache.delete(id); x.G.removeFromParent(); x.G.traverse((m) => { if (!m.isMesh) return; m.geometry.dispose(); m.material.uniforms.uMap?.value?.dispose(); m.material.uniforms.uNormal?.value?.dispose(); m.material.dispose(); const i = this.ch.outlines.indexOf(m); if (i >= 0) this.ch.outlines.splice(i, 1); }); x.sk.dispose(); }
  }
  update(dt) { for (const d of this.dynamic) { if (d === this.skirt) { d.wind.copy(this.wind).multiplyScalar(this.gust()); d.floor.copy(this.ch.root.position); d.floor.y -= this.lift + (this.ch.air || 0); d.up.copy(this.ch.feet.n); d.update(dt); } else d.update(dt, this.wind); } }
  gust() { const t = performance.now() / 1000; return .35 + .65 * (.5 + .5 * Math.sin(t * 1.3) * Math.sin(t * .47 + 1)); }
  reset() { this.skirt?.reset(); for (const s of Object.values(this.sleeves || {})) s.reset(); }
}
const ID = new THREE.Matrix4();
