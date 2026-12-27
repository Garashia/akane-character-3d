// マップ: 草原 / 海辺 / 夜桜の神社 / 雪原 / スタジオ。地形の高さは 1 本の式を JS と GLSL の両方で使う
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Tumbler } from './fx.js';

const PI = Math.PI;
const JS_LIB = 'const {sin,cos,sqrt,abs,min,max,exp}=Math; const sm=(a,b,v)=>{const t=min(max((v-a)/(b-a),0),1);return t*t*(3-2*t);}; const len=(a,b)=>sqrt(a*a+b*b);';
const GL_LIB = 'float sm(float a,float b,float v){float t=clamp((v-a)/(b-a),0.0,1.0);return t*t*(3.0-2.0*t);} float len(float a,float b){return sqrt(a*a+b*b);}\n';
const both = (expr) => ({ js: new Function('x', 'z', JS_LIB + 'return ' + expr + ';'), gl: expr });

let seed = 1;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const rr = (a, b) => a + (b - a) * rnd();

// ---- 部品づくり: 頂点カラー付きの形を集めて 1 つの面にまとめる
class Kit {
  constructor() { this.g = []; this.solid = []; }
  add(geo, color, x = 0, y = 0, z = 0, { rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, top = null } = {}) {
    let g = geo.index ? geo.toNonIndexed() : geo; g.deleteAttribute('uv');
    const n = g.attributes.position.count, c = new THREE.Color(color), t = top ? new THREE.Color(top) : null, col = new Float32Array(n * 3), k = new THREE.Color();
    g.computeBoundingBox(); const { min, max } = g.boundingBox;
    for (let i = 0; i < n; i++) { k.copy(c); if (t) k.lerp(t, (g.attributes.position.getY(i) - min.y) / (max.y - min.y || 1)); col.set([k.r, k.g, k.b], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy, sz)));
    this.g.push(g); return this;
  }
  box(c, w, h, d, x, y, z, o) { return this.add(new THREE.BoxGeometry(w, h, d), c, x, y, z, o); }
  cyl(c, r0, r1, h, x, y, z, o, n = 12) { return this.add(new THREE.CylinderGeometry(r1, r0, h, n), c, x, y, z, o); }
  ball(c, r, x, y, z, o, n = 2) { return this.add(new THREE.IcosahedronGeometry(r, n), c, x, y, z, o); }
  wall(x, z, r) { this.solid.push([x, z, r]); return this; }
  mesh(mat) { const m = new THREE.Mesh(mergeGeometries(this.g), mat); m.castShadow = m.receiveShadow = true; return m; }
}

let ramp;
function toon(opt = {}) {
  if (!ramp) { ramp = new THREE.DataTexture(new Uint8Array([120, 120, 120, 255, 176, 176, 176, 255, 236, 236, 236, 255, 255, 255, 255, 255]), 4, 1); ramp.minFilter = ramp.magFilter = THREE.LinearFilter; ramp.needsUpdate = true; }
  return new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: ramp, ...opt });
}

// ---- 葉の茂み: 球の法線を持つ小さな板を散らし、ふわっとした一つの塊に見せる
function leafTexture(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#fff';
  for (let i = 0; i < (kind === 'petal' ? 26 : 34); i++) {
    const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 44, s = kind === 'petal' ? 9 + rnd() * 6 : 8 + rnd() * 8;
    g.save(); g.translate(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); g.rotate(rnd() * 6.283); g.beginPath();
    if (kind === 'petal') for (let k = 0; k < 5; k++) g.ellipse(Math.cos(k * 1.2566) * s * .55, Math.sin(k * 1.2566) * s * .55, s * .5, s * .42, k * 1.2566, 0, 6.283);
    else g.ellipse(0, 0, s, s * .48, 0, 0, 6.283);
    g.fill(); g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.generateMipmaps = true; return t;
}
function foliage(blobs, n, size, dark, light) {
  const pos = [], nor = [], uv = [], col = [], a = new THREE.Color(dark), b = new THREE.Color(light), c = new THREE.Color(), v = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3(), d = new THREE.Vector3();
  const lo = Math.min(...blobs.map((q) => q[1] - q[3])), hi = Math.max(...blobs.map((q) => q[1] + q[3]));
  for (const [x, y, z, r] of blobs) for (let i = 0; i < n; i++) {
    d.set(rnd() - .5, rnd() - .42, rnd() - .5).normalize(); const R = r * (.70 + .32 * rnd()), s = size * (.7 + .6 * rnd());
    u.set(rnd() - .5, rnd() - .5, rnd() - .5).cross(d).normalize(); w.crossVectors(d, u).normalize(); u.addScaledVector(d, rr(-.5, .5)).normalize();
    v.set(x, y, z).addScaledVector(d, R); c.copy(a).lerp(b, THREE.MathUtils.clamp(.62 * (v.y - lo) / (hi - lo) + .30 * (d.y * .5 + .5) + rr(-.08, .14), 0, 1));
    for (const [p, q] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) {
      pos.push(v.x + (u.x * p + w.x * q) * s, v.y + (u.y * p + w.y * q) * s, v.z + (u.z * p + w.z * q) * s);
      nor.push(d.x, d.y + .25, d.z); uv.push(p * .5 + .5, q * .5 + .5); col.push(c.r, c.g, c.b);
    }
  }
  const g = new THREE.BufferGeometry();
  for (const [k, arr, s] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['color', col, 3]]) g.setAttribute(k, new THREE.Float32BufferAttribute(arr, s));
  return g;
}
function trunk(h, r, color, branches = 5) {
  const k = new Kit(); k.cyl(color, r, r * .55, h, 0, h / 2, 0, { rz: .03 }, 9);
  for (let i = 0; i < branches; i++) { const a = i / branches * 6.283 + rnd(), l = h * rr(.45, .7); k.cyl(color, r * .42, r * .16, l, Math.sin(a) * l * .30, h * .82 + l * .34, Math.cos(a) * l * .30, { rx: Math.cos(a) * .72, rz: -Math.sin(a) * .72 }, 6); }
  return mergeGeometries(k.g);
}
function treeKind(o) {
  const blobs = []; const { h, r, n = 9, spread = 1 } = o;
  for (let i = 0; i < n; i++) { const a = i * 2.4 + rnd(), q = i === 0 ? 0 : r * spread * rr(.55, .95); blobs.push([Math.cos(a) * q, h + r * (i === 0 ? .75 : rr(-.12, .52)), Math.sin(a) * q, r * rr(.52, .74)]); }
  return { t: trunk(h, o.tr || .2, o.trunk), l: foliage(blobs, o.cards || 70, o.size || .42, o.dark, o.light) };
}
function plant(W, kinds, spots, tex, glow = '#000000') {                              // 同じ木をまとめて描く
  const ml = toon({ map: tex, alphaTest: .45, side: THREE.DoubleSide, emissive: glow }), mt = toon();
  sway(ml, W, .05);
  kinds.forEach((k, i) => {
    const list = spots.filter((_, j) => j % kinds.length === i); if (!list.length) return;
    for (const [g, m] of [[k.t, mt], [k.l, ml]]) {
      const im = new THREE.InstancedMesh(g, m, list.length), M = new THREE.Matrix4();
      list.forEach(([x, z, s, a], j) => im.setMatrixAt(j, M.compose(new THREE.Vector3(x, W.height(x, z) - .08, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a ?? rnd() * 6.283), new THREE.Vector3(s, s, s))));
      im.castShadow = true; im.receiveShadow = false; im.frustumCulled = false; W.group.add(im);
    }
  });
  for (const [x, z, s, , rad] of spots) W.solid.push([x, z, (rad ?? .34) * s]);
}
function sway(mat, W, amt) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.uT = W.uT; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      transformed.x += sin(uT * 1.3 + position.y * 1.1 + position.z) * ${amt.toFixed(3)} * position.y * .3; transformed.z += cos(uT * 1.1 + position.x * 1.2) * ${amt.toFixed(3)} * position.y * .2;`);
  };
}

// ---- 地面
const clamp01 = (v) => Math.min(1, Math.max(0, v));
function ground(W, { size = 320, seg = 190, colors, path, pathColor, mat }) {
  const g = new THREE.PlaneGeometry(size, size, seg, seg).rotateX(-PI / 2), p = g.attributes.position, col = new Float32Array(p.count * 3);
  const [a, b, c2] = colors.map((c) => new THREE.Color(c)), pc = new THREE.Color(pathColor || colors[0]), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {                                // 中央ほど細かく割る
    let x = p.getX(i), z = p.getZ(i); const q = size / 2; x = Math.sign(x) * q * Math.pow(Math.abs(x) / q, 1.6); z = Math.sign(z) * q * Math.pow(Math.abs(z) / q, 1.6);
    p.setXYZ(i, x, W.height(x, z), z);
    const n = .5 + .5 * Math.sin(x * .21 + 1.7 * Math.sin(z * .13)) * Math.cos(z * .17 + 1.3 * Math.sin(x * .11));
    c.copy(a).lerp(b, n); if (c2) c.lerp(c2, THREE.MathUtils.smoothstep(Math.hypot(x, z), 45, 130)); if (path) c.lerp(pc, path.js(x, z));
    if (W.tint) W.tint(c, x, z);
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  // 足裏を置く高さ。描いている面は三角形なので、式の値ではなくその面の上の高さを返す
  const q = size / 2, at = (i) => { const u = i / seg * 2 - 1; return Math.sign(u) * q * Math.pow(Math.abs(u), 1.6); }, cell = (v) => clamp01((Math.sign(v) * Math.pow(Math.abs(v) / q, 1 / 1.6) + 1) / 2) * seg;
  W.sole = (x, z) => {
    const i = Math.min(cell(x) | 0, seg - 1), j = Math.min(cell(z) | 0, seg - 1), x0 = at(i), x1 = at(i + 1), z0 = at(j), z1 = at(j + 1), s = (x - x0) / (x1 - x0), t = (z - z0) / (z1 - z0), H = W.height;
    const b = H(x0, z1), d = H(x1, z0); if (s + t <= 1) { const a = H(x0, z0); return a + s * (d - a) + t * (b - a); } const c = H(x1, z1); return c + (1 - s) * (b - c) + (1 - t) * (d - c);
  };
  const m = new THREE.Mesh(g, mat || toon()); m.receiveShadow = true; W.group.add(m); return m;
}

// ---- 草: プレイヤーのまわりだけに敷き、離れた分は反対側へ回す。足元は倒れる
function grass(W, { count, radius = 22, h = .34, w = .022, base, tip, tip2, clear = '0.0', bend = 1 }) {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -.72, .45, 0, .72, .45, 0, 0, 1, 0], 3)); g.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4]);
  const o = new Float32Array(count * 4); for (let i = 0; i < count; i++) o.set([(rnd() - .5) * 2 * radius, (rnd() - .5) * 2 * radius, rnd(), rnd()], i * 4);
  g.setAttribute('off', new THREE.InstancedBufferAttribute(o, 4)); g.instanceCount = count;
  const m = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, fog: true,
    uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uT: W.uT, uP: W.uP, uSun: W.uSun, uA: { value: new THREE.Color(base) }, uB: { value: new THREE.Color(tip) }, uC: { value: new THREE.Color(tip2 || tip) } },
    vertexShader: `attribute vec4 off; uniform float uT; uniform vec3 uP; varying float vY, vK, vR;
      #include <fog_pars_vertex>
      ${GL_LIB} float H(float x, float z) { return ${W.h.gl}; } float CLR(float x, float z) { return ${clear}; }
      void main() { vec2 q = mod(off.xy - uP.xz + ${radius.toFixed(1)}, ${(radius * 2).toFixed(1)}) - ${radius.toFixed(1)}; float r = length(q); vec2 p = q + uP.xz;
        float a = off.z * 6.283, big = .55 + .75 * off.w; big *= 1.0 - smoothstep(${(radius * .72).toFixed(1)}, ${radius.toFixed(1)}, r); big *= 1.0 - sm(.10, .45, CLR(p.x, p.y));
        float tall = ${h.toFixed(3)} * big * (.75 + .5 * sin(p.x * .31 + p.y * .23) * sin(p.y * .19));
        float t = position.y, gust = sin(uT * 1.7 + p.x * .35 + p.y * .28) * .5 + sin(uT * 3.1 + p.x * 1.1) * .16 + .35;
        vec2 dir = vec2(cos(a), sin(a)); vec3 v = vec3(p.x, 0.0, p.y);
        v.xz += dir * position.x * ${w.toFixed(4)} * (.7 + .6 * off.z) * (1.0 + r * .055) * step(.02, big); v.y = t * tall;
        vec2 lean = (vec2(.9, .35) * gust * .42 + vec2(-dir.y, dir.x) * (off.w - .4) * .55) * ${bend.toFixed(2)}; float push = 1.0 - smoothstep(.12, .48, r);
        lean += normalize(q + 1e-4) * push * 1.5; v.xz += lean * t * t * tall; v.y *= 1.0 - .62 * push * t; v.y += H(p.x, p.y) - .015;
        vY = t; vK = off.w; vR = .5 + .5 * sin(p.x * .21 + 1.7 * sin(p.y * .13)) * cos(p.y * .17 + 1.3 * sin(p.x * .11));
        vec4 mvPosition = modelViewMatrix * vec4(v, 1.0); gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `uniform vec3 uA, uB, uC, uSun; varying float vY, vK, vR;
      #include <common>
      #include <fog_pars_fragment>
      void main() { vec3 c = mix(uA, mix(uB, uC, vR * .7 + vK * .3), vY * (.65 + .35 * vK)); gl_FragColor = vec4(c * uSun, 1.0);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; W.group.add(mesh); W.grass = mesh; W.grassMax = count;
}
function flowers(W, spots, colors, s = .055) {                       // 5 枚花びらの小花
  const k = new Kit(); k.cyl('#6f9a56', .006, .004, .26, 0, .13, 0, {}, 4);
  const stem = k.g[0], mats = toon({ side: THREE.DoubleSide });
  const pet = new Kit();
  for (let i = 0; i < 5; i++) { const a = i * 1.2566; pet.add(new THREE.CircleGeometry(s * .62, 7), '#ffffff', Math.cos(a) * s * .72, .27, Math.sin(a) * s * .72, { rx: -1.25 }); }
  pet.add(new THREE.CircleGeometry(s * .34, 8), '#ffd76a', 0, .278, 0, { rx: -1.4 });
  for (const [g, tint] of [[stem, false], [mergeGeometries(pet.g), true]]) {
    const im = new THREE.InstancedMesh(g, mats, spots.length), M = new THREE.Matrix4();
    spots.forEach(([x, z, q], i) => {
      M.compose(new THREE.Vector3(x, W.height(x, z), z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rr(-.25, .25), rnd() * 6.28, rr(-.25, .25))), new THREE.Vector3(q, q, q)); im.setMatrixAt(i, M);
      im.setColorAt(i, tint ? new THREE.Color(colors[i % colors.length]) : new THREE.Color('#fff'));
    });
    im.frustumCulled = false; W.group.add(im);
  }
}

// ---- 空
function sky(W, o) {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, defines: { [o.kind || 'DAY']: 1 },
    uniforms: { uT: W.uT, a: { value: new THREE.Color(o.top) }, b: { value: new THREE.Color(o.mid) }, c: { value: new THREE.Color(o.low) }, cl: { value: new THREE.Color(o.cloud || '#fff') }, cs: { value: new THREE.Color(o.cloudShade || '#dfe3f5') }, sd: { value: W.sunDir.clone().normalize() }, cov: { value: o.cover ?? .5 } },
    vertexShader: 'varying vec3 d; void main() { d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }',
    fragmentShader: `varying vec3 d; uniform vec3 a, b, c, cl, cs, sd; uniform float uT, cov;
      float h(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float s = 0.0, w = .5; for (int i = 0; i < 5; i++) { s += n(p) * w; p = p * 2.03 + 7.1; w *= .5; } return s; }
      void main() { vec3 v = normalize(d); float y = v.y; vec3 k = mix(c, b, smoothstep(-.02, .22, y)); k = mix(k, a, smoothstep(.18, .85, y));
        float s = max(dot(v, sd), 0.0);
        #ifdef DAY
        k += vec3(1.0, .92, .82) * (pow(s, 900.0) * 1.2 + pow(s, 14.0) * .16);
        if (y > .01) { vec2 p = v.xz / (y + .16) * 1.05 + vec2(uT * .006, 0.0); float f = fbm(p * 1.25), g = fbm(p * 1.25 + sd.xz * .10 + .02), e = smoothstep(1.0 - cov, 1.0 - cov + .13, f); vec3 q = mix(cl, cs, smoothstep(-.02, .10, g - f + .35 * (f - .62))); k = mix(k, q, e * smoothstep(.01, .16, y)); }
        #endif
        #ifdef NIGHT
        vec2 g = vec2(atan(v.x, v.z) * 42.0, y * 60.0), id = floor(g); float r = h(id); if (r > .90 && y > .02) { vec2 q = fract(g) - .5 - (vec2(h(id + 3.1), h(id + 9.7)) - .5) * .6; k += vec3(1.0, .95, .98) * smoothstep(.11, .0, length(q)) * (.45 + .55 * sin(uT * (1.0 + r * 3.0) + r * 90.0)) * smoothstep(.02, .3, y); }
        #ifdef MOON
        k += vec3(1.0, .93, .80) * (smoothstep(.99870, .99885, s) * (.92 - .10 * n(v.xy * 60.0)) + pow(s, 60.0) * .22 + pow(s, 8.0) * .10);
        float f = fbm(v.xz / (y + .2) * 1.4 + uT * .01); k = mix(k, k * .8 + vec3(.13, .09, .18), smoothstep(.5, .8, f) * .7 * smoothstep(.0, .2, y));
        #endif
        #ifdef AURORA
        for (int i = 0; i < 3; i++) { float q = float(i), x = atan(v.x, -v.z) * 1.6; float w = .30 + .13 * q + .07 * sin(x * 2.3 + uT * .12 + q * 2.0) + .05 * sin(x * 5.1 - uT * .17 + q), z = (y - w) / .30;
          float band = smoothstep(-.03, .02, y - w) * exp(-max(z, 0.0) * 3.4), ray = .5 + .5 * n(vec2(x * 26.0 + uT * .4 + q * 9.0, y * 1.5)); k += mix(vec3(.25, 1.0, .68), vec3(.80, .42, 1.0), clamp(z * 1.4, 0.0, 1.0)) * band * ray * (.40 - .09 * q) * smoothstep(-2.6, -.4, -abs(x)); }
        #endif
        #endif
        gl_FragColor = vec4(k, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const s = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), m); s.frustumCulled = false; s.renderOrder = -10; W.group.add(s);
}

// ---- 舞うもの: 花びら / 雪 / 綿毛 / ほたる
function drift(W, { n, size, color, color2, fall, box = 14, shape = 'soft', glow = false, wind = .5 }) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), s = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { p.set([rnd() * box * 2, rnd() * 9, rnd() * box * 2], i * 3); s.set([rnd(), rnd()], i * 2); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('sd', new THREE.BufferAttribute(s, 2));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: glow ? THREE.AdditiveBlending : THREE.NormalBlending, defines: { ['S_' + shape.toUpperCase()]: 1 },
    uniforms: { uT: W.uT, uP: W.uP, uPx: W.uPx, a: { value: new THREE.Color(color) }, b: { value: new THREE.Color(color2 || color) } },
    vertexShader: `attribute vec2 sd; uniform float uT, uPx; uniform vec3 uP; varying vec2 vS; varying float vA; varying float vR;
      void main() { vec3 q = position; q.y -= uT * ${fall.toFixed(3)} * (.7 + .6 * sd.x); q.x += uT * ${wind.toFixed(2)} * (.6 + .8 * sd.y) + sin(uT * (.8 + sd.x) + sd.y * 20.0) * .35; q.z += cos(uT * (.7 + sd.y) + sd.x * 17.0) * .35;
        q.xz = mod(q.xz - uP.xz, ${(box * 2).toFixed(1)}) - ${box.toFixed(1)} + uP.xz; q.y = mod(q.y, 9.0) - .6 + uP.y; vec4 v = viewMatrix * vec4(q, 1.0); vS = sd; vR = uT * (1.0 + 2.0 * sd.x) + sd.y * 6.0;
        vA = smoothstep(.25, 1.0, -v.z) * (1.0 - smoothstep(${(box * .7).toFixed(1)}, ${box.toFixed(1)}, -v.z)); gl_Position = projectionMatrix * v; gl_PointSize = uPx * ${(size * 1000).toFixed(1)} * (.6 + .8 * sd.y) / max(-v.z, .4); }`,
    fragmentShader: `uniform vec3 a, b; uniform float uT; varying vec2 vS; varying float vA, vR;
      void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float m = 0.0; vec3 c = mix(a, b, vS.x);
        #ifdef S_PETAL
        float s = sin(vR), k = cos(vR); q = mat2(k, -s, s, k) * q; q.x /= .35 + .55 * abs(sin(vR * .7 + vS.y * 5.0)); float l = length(vec2(q.x * 1.25, q.y - .1 * abs(q.x))); m = 1.0 - smoothstep(.80, .92, l + .22 * smoothstep(.16, .0, abs(q.x)) * smoothstep(.4, 1.0, q.y)); c *= .92 + .12 * q.y;
        #else
        m = exp(-dot(q, q) * 4.0) * (1.0 - smoothstep(.8, 1.0, length(q)));
        #endif
        #ifdef S_FIRE
        m *= .5 + .5 * sin(uT * 2.0 + vS.x * 40.0); m += .8 * exp(-dot(q, q) * 40.0) * m;
        #endif
        if (m * vA < .01) discard; gl_FragColor = vec4(c, m * vA);
        #include <colorspace_fragment>
      }`,
  });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 4; W.group.add(o); W.fx.push(o);
}

function base(name, label, o) {
  const W = { id: name, label, group: new THREE.Group(), solid: [], seats: [], targets: [], fx: [], tick: [], uT: { value: 0 }, uP: { value: new THREE.Vector3() }, uPx: { value: 1 }, uSun: { value: new THREE.Color(1, 1, 1) }, bound: 88, spawn: [0, 0, 0], night: 0, wind: [.8, 0, .25], step: 'none', ...o };
  W.h = both(o.hexpr); W.height = W.sole = W.h.js;
  return W;
}
// 腰掛ける所。yaw: 座ったときに向く方向、h: 座面の高さ、w: 座れる幅、d: 奥行きの半分、loops: 座っている間の姿勢（anim.py のクリップ）
const seat = (W, x, z, yaw, h, w, loops, r = .19, d = .21) => { if (w < .5) { W.seats.push({ x, z, yaw, h, w, loops, d, round: true }); W.solid.push([x, z, r]); return; } W.seats.push({ x, z, yaw, h, w, loops, d });          // 幅の狭い丸い席は、どの向きからでも座れる
  const n = Math.max(1, Math.round(w / .5)); for (let i = 0; i < n; i++) { const u = n > 1 ? (i / (n - 1) - .5) * (w - .3) : 0; W.solid.push([x + Math.cos(yaw) * u - Math.sin(yaw) * .05, z - Math.sin(yaw) * u - Math.cos(yaw) * .05, r]); } };
// 木箱・石の台など、上が平らな箱。席としての登録はしない（perch.js が見つける）
const slab = (W, k, x, z, ry, [w, h, d], c, legs = '') => {
  const y = W.height(x, z), co = Math.cos(ry), si = Math.sin(ry), at = (a, b) => [x + a * co + b * si, z - a * si + b * co]; k.box(c, w, legs ? .07 : h, d, x, y + (legs ? h - .035 : h / 2), z, { ry });
  if (legs) for (const a of [-1, 1]) { const [X, Z] = at(a * (w / 2 - .16), 0); k.box(legs, .16, h - .06, d * .82, X, y + (h - .06) / 2, Z, { ry }); } const R = Math.min(w, d) / 2 - .03, L = w - R * 2 - .06, n = Math.ceil(L / .3) + 1; for (let i = 0; i < n; i++) { const [X, Z] = at(n > 1 ? (i / (n - 1) - .5) * L : 0, 0); W.solid.push([X, Z, R]); }          // 当たりは、立ち上がる所（縁から 20cm）に重ならない大きさ
};
// 練習相手の起き上がりこぼし（ねこ）
function tumbler(W, x, z, yaw = 0) {
  const k = new Kit(), pts = []; for (let i = 0; i <= 22; i++) { const u = i / 22, a = Math.PI * u; pts.push(new THREE.Vector2(Math.sin(a) * (.34 - .10 * u - .035 * Math.sin(2 * Math.PI * Math.min(1, u * 1.12))), .585 - Math.cos(a) * .585)); } pts[0].x = pts[22].x = .0001;
  const body = new THREE.LatheGeometry(pts, 32); k.add(body, '#e8566c', 0, 0, 0); { const g = k.g[0], p = g.attributes.position, c = g.attributes.color, w = new THREE.Color('#fff6ee'), b = new THREE.Color('#ffd98a'); for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), f = Z > 0 && Math.hypot(X / .19, (Y - .86) / .19) < 1, t = Z > 0 && Math.hypot(X / .20, (Y - .36) / .22) < 1; if (f || t) c.setXYZ(i, w.r, w.g, w.b); else if (Y > .60 && Y < .66) c.setXYZ(i, b.r, b.g, b.b); } }
  for (const s of [-1, 1]) k.add(new THREE.ConeGeometry(.085, .17, 4), '#e8566c', s * .13, 1.13, 0, { rz: -s * .32, ry: .78 }).ball('#4a2f3a', .022, s * .075, .895, .222, { sy: 1.5, sz: .5 }, 1).ball('#ffb3b8', .030, s * .125, .835, .213, { sy: .6, sz: .4 }, 1); k.ball('#d9707b', .013, 0, .862, .243, { sz: .6 }, 1).ball('#ffd98a', .045, 0, .63, .272, {}, 2);
  const m = k.mesh(toon({ side: THREE.DoubleSide })), g = new THREE.Group(), y = W.height(x, z); m.rotation.y = yaw; g.add(m); W.group.add(g); const T = new Tumbler(g, x, y, z, { r: .32, h: 1.2 }); W.targets.push(T); W.solid.push([x, z, .30]); W.tick.push((t) => T.tick(t));
}
const lights = (W, sunCol, sunI, skyCol, gndCol, hemiI) => { W.light = { sunCol, sunI, skyCol, gndCol, hemiI }; };

// ================================================================ 草原
function field(q) {
  seed = 11;
  const W = base('field', '春の草原', {
    icon: '🌼', hint: 'どこまでも続く草原。風車と気球が見えます', sunDir: new THREE.Vector3(.45, .62, .64), fog: ['#dceafc', 42, 175],
    hexpr: '(1.5*sin(x*0.035+1.0)*cos(z*0.031)+0.8*sin(x*0.071+z*0.05)+0.22*sin(x*0.19)*sin(z*0.17))*sm(5.0,34.0,len(x,z))+sm(84.0,150.0,len(x,z))*(15.0+7.0*sin(x*0.045)*cos(z*0.05))',
    char: { sun: '#fffaf4', amb: '#fdf6ff', rim: .10, rimCol: '#fff2dc' },
  });
  const path = both('(1.0-sm(0.75,1.5,abs(x-7.0*sin(z*0.045)+0.2*sin(z*1.3))))'); lights(W, '#fff1dc', 2.5, '#dcebff', '#c9dfa8', 1.75);
  sky(W, { top: '#5da7ee', mid: '#a9d6fb', low: '#eaf5fd', cover: .50, cloudShade: '#ccd8f2' });
  ground(W, { colors: ['#8fc463', '#a9d472', '#93c98e'], path, pathColor: '#dcc79c' });
  grass(W, { count: q.grass, base: '#76ad52', tip: '#b9e07c', tip2: '#d8ec94', clear: path.gl });
  const spots = []; for (let i = 0; i < 900; i++) { const c = i % 9, a = c * 2.1, R = 7 + c * 6.5, x = Math.cos(a) * R + rr(-6, 6) * (.5 + c * .12), z = Math.sin(a) * R + rr(-6, 6) * (.5 + c * .12); if (path.js(x, z) < .2) spots.push([x, z, rr(.75, 1.35)]); }
  flowers(W, spots, ['#ffffff', '#ffb7cb', '#ffe58a', '#ff9db2', '#d9c4ff']);
  const tex = leafTexture('leaf'), G = { trunk: '#8a6a55', dark: '#5f9b57', light: '#b6df7e' };
  const kinds = [treeKind({ ...G, h: 2.1, r: 1.7 }), treeKind({ ...G, h: 2.6, r: 1.9, dark: '#5a9a68', light: '#a5da88' }), treeKind({ ...G, h: 1.7, r: 1.5, light: '#cbe783' })];
  const t = [[9.5, -9, 1.9, 0, .5]]; for (let i = 0; i < 64; i++) { const a = rnd() * 6.283, R = rr(24, 96), x = Math.cos(a) * R, z = Math.sin(a) * R; if (path.js(x, z) < .01 && Math.hypot(x + 34, z + 40) > 10) t.push([x, z, rr(.8, 1.6)]); }
  plant(W, kinds, t, tex);
  const k = new Kit(), Y = (x, z) => W.height(x, z);
  for (let i = 0; i < 26; i++) { const z = -34 + i * 2.1, x = 7 * Math.sin(z * .045) - 2.4, y = Y(x, z); if (i > 11 && i < 17) continue; k.box('#f4ece0', .09, .95, .09, x, y + .42, z); if (i < 25 && i !== 11) { const z2 = z + 2.1, x2 = 7 * Math.sin(z2 * .045) - 2.4, a = Math.atan2(x2 - x, 2.1); for (const h of [.42, .74]) k.box('#f4ece0', .05, .08, 2.14, (x + x2) / 2, (y + Y(x2, z2)) / 2 + h, z + 1.05, { ry: a, rx: -(Y(x2, z2) - y) / 2.1 }); } W.solid.push([x, z, .25]); }
  { const x = 7.4, z = -5.2, y = Y(x, z); k.box('#c98f63', 1.5, .07, .42, x, y + .44, z, { ry: .5 }).box('#c98f63', 1.5, .34, .06, x - .1, y + .74, z - .19, { ry: .5, rx: -.15 }); for (const s of [-.6, .6]) k.box('#7d5a48', .08, .44, .36, x + s * .88, y + .22, z - s * .48, { ry: .5 }); seat(W, x, z, .5, .475, 1.5, ['Chair', 'ChairLean']); }
  { const x = -2.1, z = -1.5, y = Y(x, z); k.cyl('#8a6a55', .30, .235, .43, x, y + .195, z, {}, 13).cyl('#e6c79a', .225, .225, .012, x, y + .414, z, {}, 13).cyl('#c79f6e', .15, .15, .004, x, y + .4215, z, {}, 13).cyl('#e6c79a', .115, .115, .004, x, y + .4235, z, {}, 13); for (let i = 0; i < 4; i++) k.ball('#8a6a55', .10, x + Math.cos(i * 1.6 + .4) * .27, y + .03, z + Math.sin(i * 1.6 + .4) * .27, { sy: .6 }, 1); seat(W, x, z, .7, .425, .42, ['Chair'], .20); }                  // 切り株
  slab(W, k, 4.6, 1.9, -.75, [.92, .43, .56], '#d3a06a'); slab(W, k, 6.5, 3.6, -.42, [.60, .43, .50], '#c08f60');                       // 木箱
  tumbler(W, 2.9, -1.9, -.4);
  { const x = -34, z = -40, y = Y(x, z); k.cyl('#fff6ea', 2.5, 1.55, 8.4, x, y + 4, z, {}, 16).cyl('#d9707b', 2.0, .1, 2.0, x, y + 9.1, z, {}, 16).box('#a8684d', 1.1, 2.0, .2, x + 1.0, y + 1, z + 2.15, { ry: .43 }); for (const h of [3.4, 5.9]) k.box('#8fb8d8', .7, .8, .2, x + .85, y + h, z + 1.85, { ry: .43, rx: -.1 }); W.solid.push([x, z, 2.8]);
    const v = new Kit(); for (let i = 0; i < 4; i++) { const a = i * PI / 2; v.box('#8a6a55', .12, 4.6, .1, -Math.sin(a) * 2.3, Math.cos(a) * 2.3, 0, { rz: a }); v.box('#fffaf2', .95, 3.5, .04, -Math.sin(a) * 2.75 + Math.cos(a) * .42, Math.cos(a) * 2.75 + Math.sin(a) * .42, .03, { rz: a }); } v.ball('#d9707b', .28, 0, 0, .15);
    const m = v.mesh(toon({ side: THREE.DoubleSide })), h = new THREE.Group(); h.position.set(x + .85, y + 8.1, z + 1.9); h.rotation.y = .43; h.add(m); W.group.add(h); W.tick.push((t) => { m.rotation.z = -t * .5; }); }
  W.group.add(k.mesh(toon()));
  [['#ff9fb2', '#fff4ee', -30, 24, -62], ['#8fc7f0', '#fffbe8', 34, 31, -74], ['#ffd27a', '#ff9f9f', 62, 27, -20]].forEach(([a, b, x, y, z], i) => {   // 気球
    const v = new Kit(); for (let s = 0; s < 12; s++) v.add(new THREE.SphereGeometry(3.4, 4, 14, s * PI / 6, PI / 6), s % 2 ? a : b, 0, 0, 0, { sy: 1.12 }); v.cyl('#b98257', .55, .7, .9, 0, -5.6, 0); for (const [p, r] of [[.5, .5], [-.5, .5], [.5, -.5], [-.5, -.5]]) v.cyl('#8a6a55', .025, .025, 2.4, p, -4.1, r, {}, 4);
    const m = v.mesh(toon()); m.castShadow = false; W.group.add(m); W.tick.push((t) => m.position.set(x + Math.sin(t * .05 + i) * 6, y + Math.sin(t * .3 + i * 2) * .8, z)); });
  drift(W, { n: q.fx * .5 | 0, size: .028, color: '#ffffff', color2: '#ffe9f0', fall: .05, wind: .5, box: 11 });
  return W;
}

// ================================================================ 海辺
function beach(q) {
  seed = 23;
  const W = base('beach', '夏の海辺', {
    icon: '🏖️', hint: '波打ちぎわを歩けます。砂に足あとが残ります', sunDir: new THREE.Vector3(-.5, .66, .30), fog: ['#d5effa', 60, 260], bound: 70, minZ: -17.5, spawn: [0, 4, 0], step: 'sand', wind: [1.2, 0, .8],
    hexpr: 'sm(-34.0,14.0,z+2.5*sin(x*0.05))*4.0-2.55+0.10*sin(x*0.45)*sin(z*0.38)*sm(-6.0,4.0,z)+sm(16.0,46.0,z)*(3.2+0.9*sin(x*0.09))+sm(70.0,120.0,len(x,z-20.0))*sm(0.0,30.0,z)*12.0',
    char: { sun: '#fffbf2', amb: '#f3f8ff', rim: .13, rimCol: '#fff6e0' },
  });
  lights(W, '#fff4df', 2.35, '#d9f1ff', '#f0dfc0', 1.55);
  sky(W, { top: '#2f8fe6', mid: '#86cdf8', low: '#e4f6fd', cover: .42, cloudShade: '#cfe0f5' });
  W.tint = (c, x, z) => { const h = W.height(x, z); c.lerp(new THREE.Color('#d2b58c'), (1 - THREE.MathUtils.smoothstep(h, .02, .30)) * .75); c.lerp(new THREE.Color('#9cc878'), THREE.MathUtils.smoothstep(z, 26, 36) * .9); };
  ground(W, { colors: ['#f6e3bd', '#fbedcf'] });
  grass(W, { count: q.grass * .5 | 0, h: .5, w: .018, base: '#8fb765', tip: '#d3e39a', clear: '1.0-sm(24.0,33.0,z+3.0*sin(x*0.3))', bend: 1.4 });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(700, 420, 1, 1).rotateX(-PI / 2).translate(0, 0, -190), new THREE.ShaderMaterial({
    transparent: true, fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uT: W.uT, sd: { value: W.sunDir.clone().normalize() } },
    vertexShader: `varying vec3 w; 
      #include <fog_pars_vertex>
      void main() { vec4 p = modelMatrix * vec4(position, 1.0); w = p.xyz; vec4 mvPosition = viewMatrix * p; gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
      }`,
    fragmentShader: `varying vec3 w; uniform float uT; uniform vec3 sd;
      #include <common>
      #include <fog_pars_fragment>
      ${GL_LIB} float H(float x, float z) { return ${W.h.gl}; }
      float h(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main() { float swell = .16 * sin(uT * .55 + w.x * .05) + .05 * sin(uT * 1.1 + w.x * .22), dep = swell - H(w.x, w.z) + (n(w.xz * .9 + uT * .1) - .5) * .10; if (dep < 0.0) discard;
        vec3 c = mix(vec3(.50, .90, .90), vec3(.07, .52, .78), smoothstep(.1, 2.4, dep)); c = mix(c, vec3(.05, .33, .66), smoothstep(-40.0, -170.0, w.z)); float far = smoothstep(60.0, 8.0, distance(cameraPosition, w));
        float wv = n(w.xz * vec2(.35, 1.1) + vec2(uT * .25, uT * .5)) + .5 * n(w.xz * vec2(1.2, 2.9) - uT * .4); c = mix(c, vec3(.80, .97, 1.0), smoothstep(1.04, 1.10, wv) * (.25 + .5 * far));
        float r = n(w.xz * 1.6 + uT * .3), line = sin(dep * 7.5 - uT * 1.4 + r * 2.4), foam = (1.0 - smoothstep(.02, .16 + .10 * r, dep)) + smoothstep(.72, .95, line) * (1.0 - smoothstep(.2, 1.2, dep)) * .85; c = mix(c, vec3(1.0, 1.0, 1.0), clamp(foam, 0.0, 1.0));
        vec3 V = normalize(cameraPosition - w), N = normalize(vec3((n(w.xz * 1.3 + uT * .8) - .5) * .5, 1.0, (n(w.xz * 1.3 - uT * .7 + 9.0) - .5) * .5)); c += vec3(1.0, .97, .88) * smoothstep(.965, .99, dot(reflect(-sd, N), V)) * .9;
        gl_FragColor = vec4(c, clamp(smoothstep(0.0, .12, dep) * .55 + smoothstep(.2, 1.4, dep) * .5 + foam, 0.0, 1.0));
        #include <colorspace_fragment>
        #include <fog_fragment>
      }` }));
  sea.renderOrder = 1; W.group.add(sea);
  const k = new Kit(), Y = W.height;
  for (const [x, z, s, l] of [[-8, 13, 1, .25], [-11.5, 16, 1.2, -.2], [12, 15, 1.15, -.3], [24, 13, .95, .2], [-26, 15, 1.1, .3], [-40, 17, 1.2, .1], [38, 18, 1.2, -.2], [17, 24, 1.3, .2]]) {   // やし
    let px = x, py = Y(x, z) - .1, ang = l; for (let i = 0; i < 9; i++) { const h = .62 * s; k.cyl(i % 2 ? '#a98662' : '#b99872', .17 * s * (1 - i * .05), .145 * s * (1 - i * .05), h * 1.05, px + Math.sin(ang) * h / 2, py + Math.cos(ang) * h / 2, z, { rz: -ang }, 8); px += Math.sin(ang) * h; py += Math.cos(ang) * h; ang *= .82; }
    for (let i = 0; i < 11; i++) { const a = i * .5712 + x, g = new THREE.PlaneGeometry(.62 * s, 2.7 * s, 2, 7).translate(0, 1.35 * s, 0), p = g.attributes.position; for (let j = 0; j < p.count; j++) { const t = p.getY(j) / (2.7 * s), xx = p.getX(j) * Math.sin(Math.PI * Math.min(1, t * .86 + .12)); p.setXYZ(j, xx, (.42 * Math.sin(t * 2.2) - .95 * t * t) * s - Math.abs(xx) * .5, t * 2.45 * s); } g.computeVertexNormals(); k.add(g, '#5fa35a', px, py, z, { ry: a, top: '#a9d86a' }); }
    for (let i = 0; i < 3; i++) k.ball('#8a5f43', .14 * s, px + Math.cos(i * 2.1) * .2, py - .12, z + Math.sin(i * 2.1) * .2, {}, 1); W.solid.push([x, z, .3]); }
  const para = (x, z, a, b) => { const y = Y(x, z); k.cyl('#fff', .03, .03, 2.3, x, y + 1.1, z, { rz: .1 }, 6); for (let i = 0; i < 12; i++) k.add(new THREE.ConeGeometry(1.45, .55, 2, 1, true, i * PI / 6, PI / 6), i % 2 ? a : b, x - .12, y + 2.2, z, { rz: .1 }); W.solid.push([x, z, .15]); k.box(a, .75, .05, 1.9, x + .9, y + .06, z + .2, { ry: .15 }).box('#ffffff', .75, .052, .24, x + .84, y + .062, z - .3, { ry: .15 }); };
  para(-4.6, 1.5, '#ff8fa6', '#fffaf4'); para(7.5, 2.4, '#69bfe8', '#fffaf4'); para(15.5, .4, '#ffc861', '#fffaf4');
  { const x = 1.9, z = 1.6; for (let i = 0; i < 6; i++) k.add(new THREE.SphereGeometry(.24, 3, 10, i * PI / 3, PI / 3), ['#ff7f93', '#fff', '#5fb7ec'][i % 3], x, Y(x, z) + .23, z, { rz: .5 }); W.solid.push([x, z, .24]); }
  { const x = -1.7, z = 2.7, y = Y(x, z), a = PI - .25; k.cyl('#c9ad8a', .19, .165, 1.75, x, y + .185, z, { rz: PI / 2, ry: a, rx: 0 }, 10); for (const [u, l, q] of [[-.62, .42, .5], [.55, .34, -.7]]) k.cyl('#bda07c', .05, .02, l, x + Math.cos(a) * u, y + .38, z - Math.sin(a) * u, { rx: -.5, rz: q }, 6); seat(W, x, z, a, .36, 1.1, ['ChairLean', 'Chair'], .18, .14); }                                                     // 流木
  slab(W, k, 4.9, 3.4, -.35, [1.5, .41, .80], '#e6d2ae', '#c9ad8a'); { const x = -2.5, z = -.4, y = Y(x, z); slab(W, k, x, z, .45, [.62, .40, .40], '#5fb7ec'); k.box('#fffaf4', .64, .05, .42, x, y + .30, z, { ry: .45 }); }          // 縁台、クーラーボックス
  k.ball('#7b9b78', 13, -78, -3, -72, { sy: .55, sx: 1.5 }).ball('#8aa987', 8, -62, -3, -76, { sy: .5 }).cyl('#fffaf2', 1.6, 1.05, 9, -74, 8.0, -70, {}, 14).cyl('#e4626d', 1.38, 1.27, 1.9, -74, 8.4, -70, {}, 14).cyl('#6b7690', 1.2, 1.2, .25, -74, 12.6, -70, {}, 14).cyl('#ffe7a0', .7, .7, 1.2, -74, 13.3, -70, {}, 10).cyl('#e4626d', .95, .05, .9, -74, 14.3, -70, {}, 12);
  k.ball('#93b7a9', 30, 95, -8, -190, { sy: .5, sx: 2 }).ball('#a3c3b8', 24, 150, -8, -175, { sy: .5, sx: 2 });
  W.group.add(k.mesh(toon({ side: THREE.DoubleSide })));
  const b = new Kit(); b.add(new THREE.SphereGeometry(1, 12, 6, 0, 6.3, PI / 2, PI / 2), '#ffffff', 0, .35, 0, { sx: 2.4, sy: .75, sz: .8 }).cyl('#c08b62', .05, .04, 4.6, .2, 2.4, 0, {}, 6).add(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 2.1, .1, 0, 0, 3.7, 0], 3)).setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3)).setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0], 2)), '#ff9fb2', .3, .75, 0);
  const boat = b.mesh(toon({ side: THREE.DoubleSide })); W.group.add(boat); W.tick.push((t) => { boat.position.set(16 + Math.sin(t * .04) * 9, -.05 + .12 * Math.sin(t * 1.1), -44); boat.rotation.set(.04 * Math.sin(t * .9), .3, .05 * Math.sin(t * 1.2)); });
  drift(W, { n: q.fx * .25 | 0, size: .022, color: '#ffffff', fall: -.03, wind: .7, box: 11 });
  return W;
}

// ================================================================ 夜桜
function night(q) {
  seed = 37;
  const W = base('night', '夜桜の神社', {
    icon: '🌸', hint: '満月と提灯の参道。花びらとほたるが舞います', sunDir: new THREE.Vector3(-.42, .42, -.80), fog: ['#3a2c5e', 16, 95], bound: 58, night: 1, wind: [.6, 0, .3], spawn: [0, 12, 0],
    hexpr: '(0.5*sin(x*0.11+1.0)*cos(z*0.09)+0.3*sin(x*0.23+z*0.17))*sm(5.0,16.0,abs(x))+sm(26.0,60.0,abs(x))*5.0+sm(46.0,70.0,len(x,z))*6.0',
    char: { sun: '#ffe9ea', amb: '#c9b2ea', rim: .45, rimCol: '#bfa8ff' },
  });
  const path = both('(1.0-sm(1.75,1.95,abs(x)))'); lights(W, '#d6c8ff', 1.7, '#a99cd6', '#8a6488', 1.9); W.uSun.value.set('#a99ccb');
  sky(W, { kind: 'NIGHT', top: '#141338', mid: '#33265f', low: '#6d4a86' }); W.group.children.at(-1).material.defines.MOON = 1;
  ground(W, { colors: ['#5d7362', '#6a7a66', '#54606c'], path, pathColor: '#b5a8b8' });
  grass(W, { count: q.grass * .6 | 0, h: .20, base: '#5c7a5a', tip: '#93ab80', tip2: '#c39ab0', clear: path.gl });
  const tex = leafTexture('petal'), S = { trunk: '#5c4150', dark: '#e08fb0', light: '#ffe6ee', size: .30, cards: 150, glow: '#6b3a58' };
  const kinds = [treeKind({ ...S, h: 2.3, r: 2.1, spread: 1.15 }), treeKind({ ...S, h: 2.0, r: 1.9, light: '#ffeef2' }), treeKind({ ...S, h: 2.6, r: 2.2, dark: '#cf7ba2' })], t = [];
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) t.push([s * rr(5.2, 6.8), 18 - i * 5.4 + rr(-.8, .8), rr(1.0, 1.35)]);
  for (let i = 0; i < 34; i++) { const s = rnd() < .5 ? -1 : 1; t.push([s * rr(11, 42), rr(-48, 40), rr(.9, 1.6)]); }
  plant(W, kinds, t, tex, '#5a3350');
  const k = new Kit(), glow = new Kit(), Y = W.height;
  for (let i = 0; i < 64; i++) for (const x of [-1.15, 0, 1.15]) k.box(['#c6bac6', '#b3a7b8', '#bcb0bf'][(rnd() * 3) | 0], 1.1, .08, .98, x, -.034 + rr(0, .008), 28 - i * 1.04);
  { const g = W.sole; W.sole = (x, z) => g(x, z) + (Math.abs(x) < 1.72 && z < 28.5 && z > -38 ? .010 : 0); }                 // 石畳の厚み
  const torii = (z, s) => { for (const x of [-1, 1]) { k.cyl('#e0523f', .22 * s, .18 * s, 4.6 * s, x * 2.35 * s, 2.3 * s, z, { rz: x * .035 }, 12).cyl('#3a3040', .28 * s, .26 * s, .5 * s, x * 2.42 * s, .2 * s, z, {}, 12); W.solid.push([x * 2.4 * s, z, .3 * s]); }
    k.box('#e0523f', 5.6 * s, .28 * s, .26 * s, 0, 3.72 * s, z).box('#e0523f', 6.5 * s, .30 * s, .36 * s, 0, 4.62 * s, z).box('#352a3c', 7.0 * s, .16 * s, .5 * s, 0, 4.85 * s, z).box('#352a3c', .5 * s, .72 * s, .12 * s, 0, 4.17 * s, z); };
  torii(6, 1); torii(-9, 1); torii(-24, 1.05);
  for (let i = 0; i < 8; i++) for (const s of [-1, 1]) { const x = s * 2.75, z = 14 - i * 5.4; if (Math.abs(z + 24) < 1) continue;   // 石灯籠と吊り提灯
    if (i % 2) { k.cyl('#9b90a4', .30, .22, .25, x, .1, z, {}, 6).cyl('#a89db0', .13, .11, .8, x, .6, z, {}, 8).cyl('#9b90a4', .16, .30, .14, x, 1.05, z, {}, 6).cyl('#9b90a4', .42, .06, .28, x, 1.60, z, {}, 6).ball('#a89db0', .07, x, 1.78, z, {}, 1); glow.box('#ffd28a', .30, .32, .30, x, 1.29, z); W.solid.push([x, z, .32]); }
    else { k.cyl('#4a3a48', .05, .04, 2.6, x, 1.3, z, {}, 6).box('#4a3a48', .7, .05, .05, x - s * .3, 2.55, z); glow.ball('#ff9a7a', .26, x - s * .55, 2.12, z, { sy: 1.25 }, 2); k.cyl('#352a3c', .13, .13, .06, x - s * .55, 2.45, z, {}, 10).cyl('#352a3c', .13, .13, .06, x - s * .55, 1.79, z, {}, 10); W.solid.push([x, z, .12]); } }
  { const x = 2.62, z = 11.3, y = Y(x, z); k.box('#c8374a', .56, .035, 1.62, x, y + .4125, z).box('#8f2438', .57, .06, .10, x, y + .385, z - .74).box('#8f2438', .57, .06, .10, x, y + .385, z + .74).box('#6b4a4a', .50, .06, 1.50, x, y + .365, z); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box('#5a3d42', .06, .36, .06, x + a * .20, y + .17, z + b * .64); seat(W, x, z, -PI / 2, .43, 1.4, ['Chair', 'ChairLean'], .19, .28); }                                         // 緋毛氈の縁台
  slab(W, k, -2.72, .5, PI / 2, [1.30, .42, .46], '#b8acbd', '#9b90a4');                                                                              // 石の腰掛け
  { const z = -36; k.box('#a99db0', 11, .7, 9, 0, .3, z).box('#b8acbd', 4, .35, 1.2, 0, .15, z + 4.9).box('#f4e6da', 7.4, 3.0, 5.2, 0, 2.1, z - .4); for (const x of [-3.6, -1.6, 1.6, 3.6]) k.cyl('#d8503f', .17, .16, 3.1, x, 2.1, z + 2.9, {}, 10); k.box('#c9443a', 8.2, .3, .3, 0, 3.6, z + 2.9);
    for (const s of [-1, 1]) for (let i = 0; i < 7; i++) k.box(i % 2 ? '#4b4668' : '#534e72', 10.6 - i * .28, .16, 1.0, 0, 3.85 + i * .36 + (i > 4 ? .1 * (i - 4) : 0), z - .2 + s * (4.0 - i * .62), { rx: s * (.50 + i * .04) }); k.box('#3b3558', 9.0, .36, .6, 0, 6.45, z - .2);
    glow.box('#ffc986', 2.6, 1.9, .08, 0, 1.75, z + 2.24); for (const x of [-.85, 0, .85]) k.box('#8a4a40', .07, 1.95, .1, x, 1.75, z + 2.26); for (const x of [-2.5, 2.5]) glow.ball('#ffab7d', .34, x, 2.85, z + 3.2, { sy: 1.25 }, 2); k.cyl('#d9b26a', .13, .13, 1.6, 0, 2.7, z + 3.1, {}, 8); W.solid.push([-3.7, z, 5], [3.7, z, 5], [0, z, 5]); }
  W.group.add(k.mesh(toon()));
  const gm = new THREE.Mesh(mergeGeometries(glow.g), new THREE.MeshBasicMaterial({ vertexColors: true })); W.group.add(gm);
  const halo = new THREE.BufferGeometry(), hp = []; for (let i = 0; i < 8; i++) for (const s of [-1, 1]) { const z = 14 - i * 5.4; if (Math.abs(z + 24) < 1) continue; hp.push(i % 2 ? s * 2.75 : s * 2.2, i % 2 ? 1.3 : 2.12, z); } halo.setAttribute('position', new THREE.Float32BufferAttribute(hp, 3));
  const hc = document.createElement('canvas'); hc.width = hc.height = 64; { const g = hc.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,190,130,.75)'); r.addColorStop(.35, 'rgba(255,150,110,.24)'); r.addColorStop(1, 'rgba(255,130,110,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }
  const hm = new THREE.PointsMaterial({ map: new THREE.CanvasTexture(hc), size: 3.2, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); W.group.add(new THREE.Points(halo, hm)); W.tick.push((t) => { hm.opacity = .85 + .1 * Math.sin(t * 2.3) + .05 * Math.sin(t * 7.1); });
  drift(W, { n: q.fx, size: .055, color: '#ffc3d6', color2: '#ffeaf1', fall: .42, wind: .35, shape: 'petal', box: 12 });
  drift(W, { n: q.fx * .12 | 0, size: .085, color: '#d8ff9a', color2: '#fff3a0', fall: .0, wind: .08, shape: 'fire', glow: true, box: 10 });
  return W;
}

// ================================================================ 雪原
function snow(q) {
  seed = 53;
  const W = base('snow', '雪原とオーロラ', {
    icon: '❄️', hint: '足あとをつけて歩けます。小屋とたき火があります', sunDir: new THREE.Vector3(.35, .60, .55), fog: ['#8fa3d6', 26, 130], bound: 74, night: .8, wind: [.9, 0, -.3], step: 'snow', spawn: [0, 6, 0],
    hexpr: '(0.9*sin(x*0.06+0.6)*cos(z*0.052)+0.45*sin(x*0.13+z*0.09)+0.10*sin(x*0.4)*cos(z*0.37))*sm(4.0,24.0,len(x,z))+sm(62.0,120.0,len(x,z))*(16.0+9.0*sin(x*0.07)*cos(z*0.06))',
    char: { sun: '#f6f3ff', amb: '#c4ccf2', rim: .42, rimCol: '#b9f2e6' },
  });
  lights(W, '#dfe6ff', 1.9, '#a9b6ec', '#a79fd0', 1.7);
  sky(W, { kind: 'NIGHT', top: '#0f1a45', mid: '#2c3f85', low: '#8ea0d8' }); W.group.children.at(-1).material.defines.AURORA = 1;
  ground(W, { colors: ['#eef2ff', '#dfe7fb', '#cfdaf5'] });
  const pine = (h) => { const t = new Kit(); t.cyl('#6b5660', .16, .1, h * .4, 0, h * .18, 0, {}, 7); for (let i = 0; i < 6; i++) { const r = h * .30 * (1 - i * .145), y = h * (.24 + i * .125); t.add(new THREE.ConeGeometry(r, h * .25, 11, 1), '#47698a', 0, y, 0, { ry: i, top: '#7fa3b4' }).add(new THREE.ConeGeometry(r * .82, h * .17, 11, 1), '#e3ebff', 0, y + h * .052, 0, { ry: i, top: '#ffffff' }); } return mergeGeometries(t.g); };
  const list = []; for (let i = 0; i < 150; i++) { const a = rnd() * 6.283, R = rr(13, 90), x = Math.cos(a) * R, z = Math.sin(a) * R; if (Math.hypot(x + 9, z + 9) > 6) list.push([x, z, rr(.8, 1.7)]); }
  [3.6, 4.6].forEach((h, i) => { const L = list.filter((_, j) => j % 2 === i), im = new THREE.InstancedMesh(pine(h), toon(), L.length), M = new THREE.Matrix4(); L.forEach(([x, z, s], j) => { im.setMatrixAt(j, M.compose(new THREE.Vector3(x, W.height(x, z) - .1, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6), new THREE.Vector3(s, s, s))); W.solid.push([x, z, .55 * s]); }); im.castShadow = true; im.frustumCulled = false; W.group.add(im); });
  const k = new Kit(), glow = new Kit(), Y = W.height;
  { const x = -9, z = -9, y = Y(x, z), o = { ry: .5 }, at = (a, b) => [x + a * Math.cos(.5) + b * Math.sin(.5), z - a * Math.sin(.5) + b * Math.cos(.5)];
    for (let i = 0; i < 8; i++) k.box(i % 2 ? '#9c6f58' : '#a97a60', 5.0, .33, 4.0, x, y + .1 + i * .31, z, o); for (const s of [-1, 1]) { const [a, b] = at(0, s * 1.25); k.box('#f8faff', 5.9, .34, 3.05, a, y + 3.12, b, { ry: .5, rx: s * .62 }); } for (const s of [-1, 1]) { const [a, b] = at(s * 2.45, 0); k.add(new THREE.CylinderGeometry(1.95, 1.95, .1, 3), '#a97a60', a, y + 2.75, b, { ry: .5, rz: PI / 2, sx: .75 }); } { const [a, b] = at(1.4, -.9); k.box('#8d8aa0', .55, 1.6, .55, a, y + 3.8, b, o).box('#fff', .66, .16, .66, a, y + 4.65, b, o); }
    { const [a, b] = at(-.9, 2.04); k.box('#7a4a42', .95, 1.75, .1, a, y + 1.05, b, o); } { const [a, b] = at(1.05, 2.05); glow.box('#ffd58c', 1.15, .85, .06, a, y + 1.45, b, o); k.box('#7a4a42', .06, .9, .1, a, y + 1.45, b, o).box('#7a4a42', 1.2, .06, .1, a, y + 1.45, b, o); } W.solid.push([x, z, 2.7]); for (const s of [-1.5, 1.5]) W.solid.push([...at(s, 0), 2.2]); }
  { const x = 3.4, z = -1.2, y = Y(x, z); k.ball('#ffffff', .52, x, y + .42, z).ball('#ffffff', .38, x, y + 1.12, z).ball('#ffffff', .27, x, y + 1.62, z).add(new THREE.ConeGeometry(.045, .28, 7), '#ff9a4d', x, y + 1.62, z + .36, { rx: PI / 2 }).cyl('#d9606c', .30, .30, .13, x, y + 1.38, z, {}, 14).box('#d9606c', .13, .42, .07, x + .14, y + 1.16, z + .33, { rz: .1 }).cyl('#3b3450', .30, .30, .04, x, y + 1.83, z, {}, 14).cyl('#3b3450', .19, .18, .30, x, y + 1.98, z, {}, 14); for (const s of [-.1, .1]) k.ball('#3b3450', .035, x + s, y + 1.70, z + .245, {}, 1); for (const s of [-1, 1]) k.cyl('#6b5660', .025, .015, .75, x + s * .62, y + 1.28, z, { rz: -s * 1.0 }, 5); W.solid.push([x, z, .55]); }
  { const x = -2.6, z = -3.6, y = Y(x, z); for (let i = 0; i < 9; i++) k.ball('#8d8aa0', .15, x + Math.cos(i * .7) * .52, y + .06, z + Math.sin(i * .7) * .52, {}, 1); for (let i = 0; i < 4; i++) k.cyl('#7a5546', .07, .07, .85, x, y + .16, z, { ry: i * .8, rx: 1.3 }, 6); W.solid.push([x, z, .65]);
    const f = new Kit(); f.add(new THREE.ConeGeometry(.26, .85, 9), '#ff7a45', 0, .42, 0, { top: '#ffd36b' }).add(new THREE.ConeGeometry(.15, .55, 8), '#ffe28a', 0, .32, 0, { top: '#fffbe0' }); const m = new THREE.Mesh(mergeGeometries(f.g), new THREE.MeshBasicMaterial({ vertexColors: true })); m.position.set(x, y + .12, z); W.group.add(m); const L = new THREE.PointLight('#ff9a5a', 14, 9, 1.8); L.position.set(x, y + .9, z); W.group.add(L); W.tick.push((t) => { m.scale.set(1 + .1 * Math.sin(t * 9), 1 + .18 * Math.sin(t * 7.3) + .08 * Math.sin(t * 17), 1 + .1 * Math.cos(t * 8)); m.rotation.y = t * 2; L.intensity = 14 + 3 * Math.sin(t * 9.7) + 2 * Math.sin(t * 23); });
    k.cyl('#8a6555', .2, .2, 1.5, x - 1.4, y + .2, z + .5, { rx: PI / 2, ry: .3 }, 9); seat(W, x - 1.4, z + .5, 1.871, .40, 1.3, ['ChairWarm', 'Chair'], .18, .15);
    k.cyl('#8a6555', .2, .2, 1.3, x + 1.38, Y(x + 1.38, z + .56) + .2, z + .56, { rx: PI / 2, ry: -.387 }, 9); seat(W, x + 1.38, z + .56, -1.958, .40, 1.1, ['ChairWarm', 'Chair'], .18, .15); slab(W, k, 1.2, 2.6, .5, [.86, .42, .52], '#a97a60'); }
  W.group.add(k.mesh(toon({ side: THREE.DoubleSide }))); W.group.add(new THREE.Mesh(mergeGeometries(glow.g), new THREE.MeshBasicMaterial({ vertexColors: true })));
  drift(W, { n: q.fx * 1.4 | 0, size: .034, color: '#ffffff', color2: '#e3ecff', fall: .55, wind: .45, box: 12 });
  return W;
}

// ================================================================ スタジオ
function studio() {
  seed = 71;
  const W = base('studio', 'スタジオ', { icon: '🎀', hint: '明るい部屋でじっくり見られます', sunDir: new THREE.Vector3(.35, .7, .6), fog: ['#fdeef2', 14, 40], bound: 9, wind: [0, 0, 0], hexpr: '0.0*x*z', char: { sun: '#fffdfb', amb: '#fff6fb', rim: 0, rimCol: '#fff' } });
  lights(W, '#fff8f2', 2.0, '#ffffff', '#ffe9ef', 2.0);
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#fdf1f4'; g.fillRect(0, 0, 512, 512); g.fillStyle = '#fbe0e8'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) g.fillRect(i * 64, j * 64, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(10, 10); t.anisotropy = 8;
  const f = new THREE.Mesh(new THREE.CircleGeometry(20, 64).rotateX(-PI / 2), new THREE.MeshToonMaterial({ map: t })); f.receiveShadow = true; W.group.add(f);
  { const k = new Kit(), x = 1.75, z = -.5; k.cyl('#f5a9ba', .25, .25, .36, x, .22, z, {}, 28).cyl('#ffd3dd', .235, .225, .05, x, .418, z, {}, 28).cyl('#fff', .255, .255, .03, x, .385, z, {}, 28).cyl('#d9808f', .23, .24, .05, x, .025, z, {}, 28); seat(W, x, z, -.35, .44, .44, ['Chair'], .20); slab(W, k, -2.7, 1.5, 1.0, [1.35, .43, .60], '#ffd9e2', '#f5a9ba'); W.group.add(k.mesh(toon())); }                                                             // 丸い腰掛け
  tumbler(W, -1.9, -.7, .5);
  sky(W, { kind: 'PLAIN', top: '#f9cfdb', mid: '#fde6ec', low: '#fdeef2' });
  return W;
}

export const MAPS = [
  { id: 'field', label: '春の草原', icon: '🌼', make: field }, { id: 'beach', label: '夏の海辺', icon: '🏖️', make: beach },
  { id: 'night', label: '夜桜の神社', icon: '🌸', make: night }, { id: 'snow', label: '雪原とオーロラ', icon: '❄️', make: snow }, { id: 'studio', label: 'スタジオ', icon: '🎀', make: studio },
];
