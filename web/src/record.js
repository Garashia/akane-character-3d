// 動きの記録（Blender へ持っていくためのファイル .akt）。
// 画面で見えている結果をそのまま残す: 体の骨、表情、体の位置と、布の骨（ブラウザで計算した布・裾・ひも・たもと）。
// 読むのは Blender の「あかね」パネル →「ブラウザの記録を読みこむ」（src/akane/take.py）。
import * as THREE from 'three';

export const TAKE = {
  fps: 40,     // 1 秒に残すコマの数の上限。Blender の側で 1 秒 30 コマにならす
  max: 20,     // 秒。これを過ぎたら自動で止める
};
const M = () => new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _m = M(), _i = M();

export class Recorder {
  constructor(ch) { this.ch = ch; this.on = false; }
  // 布の骨を使っているメッシュ。関節の番号が、体の骨なら名前、布の骨なら extra の何番目かを表す
  cloth() {
    const w = this.ch.wear, X = [], at = new Map(), L = [], seen = new Set(), src = w.now ? w.now.G : this.ch.model, id = w.now ? w.id + '_' : '';
    src.traverse((o) => {
      if (!o.isSkinnedMesh || o.name.startsWith('line_') || seen.has(o.geometry) || (!w.now && !w.casual.top.includes(o))) return; seen.add(o.geometry);
      const own = (b) => b && this.ch.bones[b.name] === b, B = o.skeleton.bones, J = o.geometry.attributes.skinIndex.array, W = o.geometry.attributes.skinWeight.array; let any = false; for (let i = 0; i < J.length && !any; i++) any = W[i] > 0 && !own(B[J[i]]); if (!any) return;
      const joints = B.map((b, i) => { if (own(b)) return b.name; if (!at.has(b)) { at.set(b, X.length); X.push([b, o.skeleton.boneInverses[i]]); } return at.get(b); });
      const g = o.geometry, n = g.userData.base || g.attributes.position.count, u = g.attributes.skinWeight.normalized ? (W instanceof Uint8Array ? 1 / 255 : 1 / 65535) : 1;
      L.push({ name: id + (w.now ? o.name.replace(/^wear_/, '') : 'Akane_Shirt'), n, joints, pos: new Float32Array(g.attributes.position.array.slice(0, n * 3)), ji: Uint16Array.from(J.subarray(0, n * 4)), jw: Float32Array.from(W.subarray(0, n * 4), (v) => v * u) });
    }); return { X, L };
  }
  start(map) {
    const { ch } = this, { X, L } = this.cloth(); this.X = X; this.L = L; this.map = map; this.id = ch.wear.id; this.names = Object.keys(ch.bones).filter((n) => ch.wear.inv[n]);
    this.morphs = [...new Set(ch.morphs.flatMap((m) => Object.keys(m.morphTargetDictionary)))]; this.rows = []; this.t = 0; this.last = -1; this.on = true;
  }
  // 描く直前に呼ぶ。続けられなくなったら false
  sample(dt) {
    if (!this.on) return true; this.t += dt; if (this.ch.wear.id !== this.id || this.t > TAKE.max) return false; if (this.last >= 0 && this.t - this.last < .98 / TAKE.fps) return true; this.last = this.t;
    const { ch, names, X, morphs } = this, nb = names.length, f = new Float32Array(8 + nb * 7 + morphs.length), x = new Int16Array(X.length * 12); ch.model.updateMatrixWorld(true); _i.copy(ch.model.matrixWorld).invert();
    const put = (m, o) => { m.decompose(_p, _q, _s); f[o] = _p.x; f[o + 1] = _p.y; f[o + 2] = _p.z; f[o + 3] = _q.x; f[o + 4] = _q.y; f[o + 5] = _q.z; f[o + 6] = _q.w; };
    f[0] = this.t; put(ch.model.matrixWorld, 1); names.forEach((n, i) => put(_m.multiplyMatrices(_i, ch.wear.skin(n)), 8 + i * 7));
    morphs.forEach((k, i) => { for (const m of ch.morphs) { const j = m.morphTargetDictionary[k]; if (j !== undefined) { f[8 + nb * 7 + i] = m.morphTargetInfluences[j]; break; } } });
    X.forEach(([b, inv], i) => { const e = _m.multiplyMatrices(b.matrixWorld, inv).premultiply(_i).elements; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) x[i * 12 + r * 4 + c] = Math.max(-32767, Math.min(32767, Math.round(e[c * 4 + r] / (c === 3 ? 4 : 2) * 32767))); });
    this.rows.push([f, x]); return true;
  }
  // 記録を終えて、ファイルの中身を返す
  async stop() {
    this.on = false; const { rows, names, morphs, X, L } = this; if (rows.length < 2) return null;
    const parts = [], at = []; let o = 0; const add = (a) => { at.push([o, a.length]); parts.push(a); o += a.byteLength; const r = -a.byteLength & 3; if (r) { parts.push(new Uint8Array(r)); o += r; } };
    const F = new Float32Array(rows.length * rows[0][0].length), E = new Int16Array(rows.length * X.length * 12); rows.forEach(([f, x], i) => { F.set(f, i * f.length); E.set(x, i * x.length); }); add(F); add(E);
    const cloth = L.map((c) => { const k = at.length; add(c.pos); add(c.ji); add(c.jw); return { name: c.name, n: c.n, joints: c.joints, pos: at[k], ji: at[k + 1], jw: at[k + 2] }; });
    let h = JSON.stringify({ v: 1, outfit: this.id, tint: this.ch.wear.tint, map: this.map, lift: this.ch.wear.lift, frames: rows.length, bones: names, morphs, extra: X.length, rows: at[0], cloths: at[1], cloth }), b = new TextEncoder().encode(h); if (b.length & 3) b = new TextEncoder().encode(h + ' '.repeat(-b.length & 3));
    const blob = new Blob([new Uint32Array([0x31544b41, b.length]), b, ...parts]); this.rows = null; if (typeof CompressionStream === 'undefined') return blob; return new Response(blob.stream().pipeThrough(new CompressionStream('gzip'))).blob();
  }
}
