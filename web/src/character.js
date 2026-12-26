// あかねの読み込み、動き、表情、視線、揺れもの
import * as THREE from 'three';
import { Feet } from './feet.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { toonMaterial, outlineMaterial, head, setHead } from './toon.js';
import { Wardrobe } from './wear.js';
import { Gaze } from './gaze.js';

const V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion();
const damp = THREE.MathUtils.damp, clamp = THREE.MathUtils.clamp;

// 表情の組み合わせ。名前はモデルのシェイプキー
export const FACES = [
  { id: 'normal', label: 'ふつう', icon: '🙂', k: {} },
  { id: 'smile', label: 'ほほえみ', icon: '😊', k: { Smile: 1, BrowUp: 0.25, HalfLid: 0.12 } },
  { id: 'joy', label: 'にっこり', icon: '😄', k: { Joy: 1, Grin: 1, BrowUp: 0.35 }, blink: false },
  { id: 'laugh', label: '大笑い', icon: '😆', k: { Joy: 1, Laugh: 1, BrowUp: 0.5 }, blink: false },
  { id: 'wink', label: 'ウインク', icon: '😉', k: { Wink_L: 1, Smile: 1, BrowUp: 0.3 }, blink: false },
  { id: 'surprise', label: 'びっくり', icon: '😲', k: { Wide: 1, BrowUp: 1, O: 1 } },
  { id: 'angry', label: 'おこ', icon: '😠', k: { EyeAngry: 1, BrowAngry: 1, Frown: 1 } },
  { id: 'sad', label: 'しょんぼり', icon: '🥺', k: { EyeSad: 1, BrowSad: 1, Frown: 0.8 } },
  { id: 'sleepy', label: 'ねむい', icon: '😪', k: { HalfLid: 1, Pout: 1, BrowSad: 0.3 } },
];
export const EMOTES = [
  { id: 'Wave', label: '手をふる', icon: '👋', face: 'smile' }, { id: 'Cheer', label: 'やったー', icon: '🙌', face: 'laugh' },
  { id: 'Dance', label: 'おどる', icon: '💃', face: 'joy' }, { id: 'Sit', label: 'すわる', icon: '🧎', face: 'smile' },
  { id: 'Bow', label: 'おじぎ', icon: '🙇', face: 'smile' }, { id: 'Think', label: 'かんがえる', icon: '🤔', face: 'normal' },
  { id: 'Stretch', label: 'のびー', icon: '🥱', face: 'sleepy' },
];

const VER = typeof __MARK__ === 'string' ? '?v=' + __MARK__ : '';                       // build.mjs が入れる版の印
export async function loadCharacter(base, onProgress) {
  const info = await (await fetch(base + 'akane.json' + VER)).json();
  const tl = new THREE.TextureLoader(), maps = {};
  const names = new Set();
  for (const m of Object.values(info.materials)) { if (m.map) names.add([m.map, true]); if (m.normalMap) names.add([m.normalMap, false]); if (m.liftMap) names.add([m.liftMap, false]); }
  await Promise.all([...names].map(async ([n, srgb]) => {
    const t = await tl.loadAsync(base + 'tex/' + n.replace('.png', '.webp') + VER);
    t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
    maps[n] = t;
  }));
  const gltf = await new Promise((ok, ng) => new GLTFLoader().load(base + 'akane.glb' + VER, ok, (e) => onProgress?.(e.loaded / (e.total || 10.2e6)), ng));
  const ch = new Character(gltf, info, maps); ch.wear = new Wardrobe(ch, base, VER); return ch;
}

export class Character {
  constructor(gltf, info, maps) {
    this.info = info;
    this.root = new THREE.Group();
    this.model = gltf.scene; this.root.add(this.model);
    this.bones = {}; this.morphs = []; this.outlines = []; this.skins = [];
    const mats = {}, lines = {};
    const list = [];
    this.model.traverse((o) => { if (o.isBone) this.bones[o.name] = o; if (o.isSkinnedMesh) list.push(o); });
    for (const o of list) {
      const n = o.material.name, d = info.materials[n];
      if (o.geometry.attributes.color && o.geometry.attributes.color.itemSize === 4) stripAlpha(o.geometry);
      const eye = /_Eye_[LR]_(Iris|Pupil|Ring|Light)/.test(o.name) ? o.name : '';                      // 目の部品は 1 つずつ別に動かすので、材質も分ける
      o.material = mats[n + eye] ||= toonMaterial(n, d, maps, d.vcol && !!o.geometry.attributes.color, eye ? { IS_EYE: 1 } : {});
      o.frustumCulled = false; o.castShadow = !/Eye|Lash|Brow|Mouth|Fly/.test(o.name + (o.parent?.name || ''));
      const part = info.outlines[o.name] ? o.name : o.parent?.name;
      this.skins.push(o);
      if (o.morphTargetDictionary) this.morphs.push(o);
      const ol = info.outlines[part];
      if (ol && n !== 'AK_LidWall' && n !== 'AK_Mouth') {
        const m = new THREE.SkinnedMesh(o.geometry, lines[part] ||= outlineMaterial(ol, false, /Hair/.test(part)));
        m.bind(o.skeleton, o.bindMatrix); m.frustumCulled = false; m.name = 'line_' + part;
        if (o.morphTargetInfluences) { m.morphTargetInfluences = o.morphTargetInfluences; m.morphTargetDictionary = o.morphTargetDictionary; }
        o.parent.add(m); m.position.copy(o.position); m.quaternion.copy(o.quaternion); m.scale.copy(o.scale);
        this.outlines.push(m);
      }
    }
    // 揺れた髪が顔に埋まらないように、描く直前の頭の位置を髪の材質へ渡す
    setHead(info.head);
    const hs = list[0].skeleton, hi = hs.bones.findIndex((b) => b.name === 'Head'), put = () => { head.uHead.value.multiplyMatrices(hs.bones[hi].matrixWorld, hs.boneInverses[hi]); head.uHeadInv.value.copy(head.uHead.value).invert(); };
    for (const o of [...list, ...this.outlines]) if (o.material.defines.IS_HAIR) o.onBeforeRender = put;
    // 動き
    this.mixer = new THREE.AnimationMixer(this.model);
    this.act = {};
    for (const c of gltf.animations) {
      const i = info.clips[c.name]; if (!i) continue;
      const a = this.act[c.name] = this.mixer.clipAction(c);
      if (!i.loop) { a.setLoop(THREE.LoopOnce); a.clampWhenFinished = true; }
    }
    for (const n of ['Idle', 'Walk', 'Run']) { this.act[n].play(); this.act[n].setEffectiveWeight(n === 'Idle' ? 1 : 0); }
    this.loco = 1; this.cur = null; this.emote = null;
    this.mixer.addEventListener('finished', (e) => {
      const n = e.action.getClip().name;
      if (n === 'Jump' && this.cur === 'Jump') this.play('Fall', 0.12);
      else if (n === this.cur && n !== 'Fall') this.stop(0.25);
    });
    // 表情
    this.face = {}; this.goal = {}; this.tmpFace = null; this.blinkT = 2; this.blinkP = -1; this.talkT = 0; this.pop = 0; this.lidNow = 0;
    this.setFace('normal');
    this.look = new THREE.Vector2(); this.lookTarget = null; this.lookBase = null; this.lookSnap = true; this.feet = new Feet(this); this.ground = null; this.gaze = new Gaze(this, info);
    this.mixer.update(0); this.model.updateMatrixWorld(true);
    this.springs = new Springs(this, info);
    this.skelHelper = new THREE.SkeletonHelper(this.model); this.skelHelper.visible = false;
    this.skelHelper.material.depthTest = false; this.skelHelper.material.linewidth = 2; this.skelHelper.renderOrder = 10;
  }

  // ---- 動き
  play(name, fade = 0.18) {
    const a = this.act[name]; if (!a) return;
    if (this.cur && this.cur !== name) this.act[this.cur].fadeOut(fade);
    a.reset().setEffectiveWeight(1).fadeIn(fade).play(); this.cur = name; this.rate = clamp(3 / fade, 4, 12);
  }
  stop(fade = 0.2) {
    if (!this.cur) return;
    this.act[this.cur].fadeOut(fade); this.cur = null; this.rate = clamp(3 / fade, 4, 12);
    if (this.emote) { this.emote = null; this.tmpFace = null; this.applyGoal(); this.onEmoteEnd?.(); }
  }
  doEmote(id) {
    const e = EMOTES.find((x) => x.id === id); if (!e) return;
    if (this.emote === id) { this.stop(id === 'Sit' ? 0.8 : 0.3); return; }
    this.play(id === 'Sit' ? this.sitting() : id, id === 'Sit' ? 0.8 : 0.25); this.emote = id;
    if (this.faceId === 'normal') { this.tmpFace = e.face; this.applyGoal(); }
  }
  sitting() { return this.wear?.now?.h.kneel ? 'Seiza' : 'Sit'; }                         // スカートや浴衣のときは正座
  setSpeed(v) { this.speed = v; }

  // ---- 表情
  setFace(id) { this.faceId = id; this.tmpFace = null; this.applyGoal(); }
  applyGoal() {
    const f = FACES.find((x) => x.id === (this.tmpFace || this.faceId)) || FACES[0];
    this.goal = { ...f.k }; this.canBlink = f.blink !== false;
  }
  talk(sec = 3) { this.talkT = sec; }
  setMorph(k, v) {
    for (const m of this.morphs) { const i = m.morphTargetDictionary[k]; if (i !== undefined) m.morphTargetInfluences[i] = v; }
  }
  updateFace(dt) {
    const g = { ...this.goal };
    if (this.talkT > 0) {                                   // 口形をつないで話す
      this.talkT -= dt;
      for (const k of ['Smile', 'Grin', 'Laugh', 'O', 'Frown', 'Pout']) delete g[k];
      const t = performance.now() / 1000, seq = ['A', 'I', 'U', 'E', 'O', 'A', 'E', 'I', 'O', 'U'];
      const i = Math.floor(t * 7.5), k = seq[(i * 7 + 3 * (i >> 2)) % 10], w = Math.sin(Math.PI * ((t * 7.5) % 1)) * 0.5 + 0.35;
      if (this.talkT > 0) { g[k] = w * (i % 6 === 5 ? 0.1 : 0.85); if (i % 6 === 5) g.Close = 0.8; }
    }
    if (this.canBlink) {                                    // まばたき
      this.blinkT -= dt;
      if (this.blinkT < 0 && this.blinkP < 0) { this.blinkP = 0; this.blinkT = 1.8 + Math.random() * 3.6; if (Math.random() < 0.18) this.blinkT = 0.28; }
    }
    let b = 0;
    if (this.blinkP >= 0) {                                 // すばやく閉じ、少しとどまり、ゆるやかに開いて、開ききるとわずかに見開く
      this.blinkP += dt / 0.25; const p = this.blinkP; b = p < 0.28 ? Math.sin(p / 0.28 * Math.PI / 2) : p < 0.40 ? 1 : Math.max(0, 1 - (p - 0.40) / 0.60); if (p > 0.40) b = b * b * (3 - 2 * b);
      if (p >= 1) { this.blinkP = -1; this.pop = 0.16; }
    }
    this.pop = damp(this.pop, 0, 10, dt);
    const f = this.face, open = Math.max(0, 1 - Math.max(f.Blink || 0, f.Joy || 0, f.Wink_L || 0, f.Wink_R || 0, 0.7 * (f.HalfLid || 0)));
    for (const k of this.info.expressions) {
      if (k === 'Blink_L' || k === 'Blink_R') continue;
      const rate = 'AIUEO'.includes(k) || k === 'Close' ? 26 : 11;
      const x = this.face[k] = damp(this.face[k] || 0, g[k] || 0, rate, dt);
      let y = x < 0.002 ? 0 : x;
      if (k === 'Blink') { y = Math.max(y, b * (1 - 0.35 * (this.face.HalfLid || 0)), this.gaze.lid * open); this.lidNow = y; }
      if (k === 'Wide') y = Math.max(y, Math.max(this.gaze.wide, this.pop) * open * (1 - b));
      this.setMorph(k, y);
    }
  }

  // ---- 視線と首
  updateLook(dt) {
    let yaw = 0, pitch = 0;
    const H = this.bones.Head;
    if (this.lookTarget && !['Bow', 'Dance', 'Stretch', 'Cheer'].includes(this.cur)) {
      const p = this.root.worldToLocal(this.lookTarget.clone()), h = this.root.worldToLocal(H.getWorldPosition(V()));
      p.sub(h); p.y -= 0.07;
      const y = Math.atan2(p.x, p.z), pt = Math.atan2(p.y, Math.hypot(p.x, p.z));
      const f = Math.abs(y) > 1.9 ? 0 : this.cur === 'Think' ? .25 : 1;            // あごに手を当てているときは首を大きく回さない
      yaw = clamp(y, -1.05, 1.05) * f; pitch = clamp(pt, -0.6, 0.6) * f;
    }
    if (this.lookSnap) { this.look.set(yaw, pitch); this.lookSnap = false; }                   // 開いた直後は、はじめからこちらを見ている
    this.look.x = damp(this.look.x, yaw, 6, dt); this.look.y = damp(this.look.y, pitch, 6, dt);
    const { x, y } = this.look, up = V().set(0, 1, 0), rt = V().set(1, 0, 0), rq = this.root.getWorldQuaternion(Q());
    const turn = (bone, a, b) => {                           // キャラの上下・左右の軸で回す
      const pw = bone.parent.getWorldQuaternion(Q()), inv = pw.clone().invert();
      const q = Q().setFromAxisAngle(up.clone().applyQuaternion(rq), a).multiply(Q().setFromAxisAngle(rt.clone().applyQuaternion(rq), -b));
      bone.quaternion.premultiply(inv.multiply(q).multiply(pw)); bone.updateMatrixWorld(true);
    };
    this.lookBase = [this.bones.Neck, H].map((b) => [b, b.quaternion.clone()]);
    turn(this.bones.Neck, x * 0.32, y * 0.25); turn(H, x * 0.40, y * 0.42);
    this.gaze.update(dt);                                    // 首が向ききれない残りは目で追う
  }

  update(dt, grounded = true) {
    const v = this.speed || 0, i = this.info.clips;
    this.loco = damp(this.loco, this.cur ? 0 : 1, this.rate || 12, dt);
    const w = i.Walk.speed, r = i.Run.speed;
    const run = clamp((v - w * 1.15) / (r * 0.82 - w * 1.15), 0, 1), walk = clamp(v / (w * 0.7), 0, 1) * (1 - run), idle = 1 - Math.min(1, walk + run);
    this.act.Idle.setEffectiveWeight(idle * this.loco + 1e-4); this.act.Walk.setEffectiveWeight(walk * this.loco); this.act.Run.setEffectiveWeight(run * this.loco);
    // 歩幅をそろえて足のすべりを抑える
    const cad = 1 / lerp(i.Walk.sec, i.Run.sec, run) * clamp(v / Math.max(lerp(w, r, run), 0.1), 0.6, 1.6) / this.feet.stride;
    this.phase = ((this.phase || 0) + cad * dt) % 1;
    // 視線で足した首の回転を戻してから進める。mixer は値が変わらない骨を書き直さないので、戻さないと毎コマ足されて首が回り続ける
    for (const [b, q] of this.lookBase || []) b.quaternion.copy(q);
    this.feet.restore();
    this.mixer.update(dt);
    for (const n of ['Walk', 'Run']) this.act[n].time = this.phase * i[n].sec;
    this.root.updateMatrixWorld(true);
    this.feet.update(dt, { ground: this.ground, lie: this.cur === 'Sit' || this.cur === 'Seiza', kneel: this.cur === 'Seiza' });
    this.updateFace(dt); this.updateLook(dt); this.springs.update(dt); if (this.wear) { this.wear.wind.copy(this.springs.wind); this.wear.update(dt); }
  }
  reset() { this.root.updateMatrixWorld(true); this.springs.reset(); this.wear?.reset(); }
}
const lerp = (a, b, t) => a + (b - a) * t;

function stripAlpha(g) {
  const a = g.attributes.color, n = a.count, out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { out[i * 3] = a.getX(i); out[i * 3 + 1] = a.getY(i); out[i * 3 + 2] = a.getZ(i); }
  g.setAttribute('color', new THREE.BufferAttribute(out, 3));
}

// 髪・イヤリング・胸のばね。先端の位置を速度付きで追いかけ、長さと曲がりの上限を守る
class Springs {
  constructor(ch, info) {
    this.ch = ch; this.wind = V(); this.list = [];
    const by = Object.fromEntries(info.bones.map((b) => [b.n, b]));
    const P = (a) => V().set(a[0], a[2], -a[1]);
    for (const b of info.bones) {
      const m = /^Hair|^Earring|^Bust/.exec(b.n); if (!m || !ch.bones[b.n]) continue;
      const bone = ch.bones[b.n], len = P(b.t).distanceTo(P(b.h));
      const second = /2(_|$)/.test(b.n);
      const kind = m[0] === 'Hair' ? { k: second ? 90 : 150, d: 7.5, g: second ? 0.9 : 0.35, max: second ? 0.34 : 0.17, w: 1 }
        : m[0] === 'Earring' ? { k: 14, d: 1.8, g: 6.5, max: 0.8, w: 0.6 } : { k: 420, d: 16, g: 0, max: 0.10, w: 0 };
      // 親のローカル座標で、休止姿勢の先端の向き
      const wq = bone.getWorldQuaternion(Q()).invert();
      const dir = P(b.t).sub(P(b.h)).normalize().applyQuaternion(ch.root.getWorldQuaternion(Q()));
      const axis = m[0] === 'Hair' || m[0] === 'Earring' || m[0] === 'Bust' ? V().set(0, 1, 0) : dir.applyQuaternion(wq);
      this.list.push({ bone, axis, len, rest: bone.quaternion.clone(), tip: V(), vel: V(), ...kind });
    }
    void by; this.reset();
  }
  goal(s) { return s.bone.localToWorld(s.axis.clone().multiplyScalar(s.len)); }
  reset() { for (const s of this.list) { s.bone.quaternion.copy(s.rest); s.bone.updateMatrixWorld(true); s.tip.copy(this.goal(s)); s.vel.set(0, 0, 0); } }
  update(dt) {
    const n = Math.min(4, Math.max(1, Math.ceil(dt / 0.012))), h = Math.min(dt, 0.05) / n, t = performance.now() / 1000;
    const base = V(), g = V(), a = V(), q = Q(), pq = Q(), o = V();
    this.list.forEach((s, i) => {
      s.bone.quaternion.copy(s.rest); s.bone.updateMatrixWorld(true);
      s.bone.getWorldPosition(base); g.copy(this.goal(s));
      if (s.tip.distanceTo(g) > 1) { s.tip.copy(g); s.vel.set(0, 0, 0); }
      const gust = 0.5 + 0.5 * Math.sin(t * 1.7 + i * 0.6) * Math.sin(t * 0.63 + i);
      for (let k = 0; k < n; k++) {
        a.copy(g).sub(s.tip).multiplyScalar(s.k); a.addScaledVector(s.vel, -s.d); a.y -= s.g; a.addScaledVector(this.wind, s.w * gust);
        s.vel.addScaledVector(a, h); s.tip.addScaledVector(s.vel, h);
      }
      // 長さと最大角を守る
      const d0 = o.copy(g).sub(base).normalize().clone(), d1 = V().copy(s.tip).sub(base).normalize();
      const ang = d0.angleTo(d1);
      if (ang > s.max) { d1.copy(d0).lerp(d1, s.max / ang).normalize(); s.vel.multiplyScalar(0.8); }
      s.tip.copy(base).addScaledVector(d1, s.len);
      q.setFromUnitVectors(d0, d1);
      s.bone.parent.getWorldQuaternion(pq);
      const wq = q.multiply(s.bone.getWorldQuaternion(Q()));
      s.bone.quaternion.copy(pq.invert().multiply(wq)); s.bone.updateMatrixWorld(true);
    });
  }
}
