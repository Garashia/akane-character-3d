// 仕上げ: にじみ光、パステルの色調、紙の質感、白い周辺ぼかし。少女漫画風の強さに連動する
import * as THREE from 'three';
const QV = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const BLUR = /* glsl */`
varying vec2 vUv; uniform sampler2D tex; uniform vec2 dir; uniform float pick;
void main() {
  vec3 c = vec3(0.0); float s = 0.0;
  for (int i = -4; i <= 4; i++) {
    float w = exp(-float(i * i) / 7.0); vec3 t = min(texture2D(tex, vUv + dir * float(i) * 1.35).rgb, vec3(1.6));
    if (pick > 0.5) t *= mix(0.40, 1.0, smoothstep(0.35, 0.95, max(t.r, max(t.g, t.b))));
    c += t * w; s += w;
  }
  gl_FragColor = vec4(c / s, 1.0);
}`;
const FINAL = /* glsl */`
varying vec2 vUv; uniform sampler2D tex, soft; uniform float uShojo, uNight, uTime, uEven; uniform vec2 res;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
vec3 toS(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(0.41666)) - 0.055, step(0.0031308, c)); }
// 細い線の段をならす（FXAA）。粗い画面では、幅 1 画素の輪郭線が階段に見えるため。まわりの明るさから線の向きを求め、線に沿って平均する
float lum(vec3 c) { return sqrt(min(dot(c, vec3(0.299, 0.587, 0.114)), 1.0)); }
vec3 even(vec3 m) {
  vec2 e = 1.0 / res; float a = lum(texture2D(tex, vUv + vec2(-e.x, e.y)).rgb), b = lum(texture2D(tex, vUv + e).rgb), c = lum(texture2D(tex, vUv - e).rgb), d = lum(texture2D(tex, vUv + vec2(e.x, -e.y)).rgb), o = lum(m);
  float lo = min(o, min(min(a, b), min(c, d))), hi = max(o, max(max(a, b), max(c, d))); if (hi - lo < 0.06) return m;
  vec2 v = vec2(c + d - a - b, a + c - b - d); v = clamp(v / (min(abs(v.x), abs(v.y)) + max((a + b + c + d) * 0.03, 0.008)), -6.0, 6.0) * e;
  vec3 p = 0.5 * (texture2D(tex, vUv - v / 6.0).rgb + texture2D(tex, vUv + v / 6.0).rgb), q = p * 0.5 + 0.25 * (texture2D(tex, vUv - v * 0.5).rgb + texture2D(tex, vUv + v * 0.5).rgb);
  float l = lum(q); return l < lo || l > hi ? p : q;
}
void main() {
  vec3 c = texture2D(tex, vUv).rgb, b = texture2D(soft, vUv).rgb; if (uEven > 0.0) c = mix(c, even(c), uEven);
  c = toS(clamp(c, 0.0, 1.0)); b = toS(clamp(b, 0.0, 1.0));
  // ディフュージョン: ぼかした明部をスクリーン合成
  vec3 g = 1.0 - (1.0 - c) * (1.0 - b * b * mix(0.30, 0.42, uNight));
  g = mix(g, c, 0.28);
  // パステル: 黒を紫がかった灰へ持ち上げ、中間を明るく、少しだけ桃色に
  float l = dot(g, vec3(0.299, 0.587, 0.114));
  g = mix(g, g * (1.0 - 0.055) + vec3(0.050, 0.030, 0.050), 1.0 - 0.6 * uNight);
  g = pow(g, vec3(0.97)); g = mix(g, g * g * (3.0 - 2.0 * g), 0.16);
  g = mix(vec3(dot(g, vec3(0.299, 0.587, 0.114))), g, 1.20);
  g += vec3(0.010, -0.004, 0.004) * (1.0 - l);
  // 水彩紙のむらと周辺の白い抜け
  vec2 q = vUv * res;
  g *= 1.0 + (noise(q / 2.2) - 0.5) * 0.018 + (noise(q / 95.0) - 0.5) * 0.030;
  vec2 v = (vUv - 0.5) * vec2(1.0, 0.92); float e = smoothstep(0.36, 0.78, length(v));
  g = mix(g, mix(vec3(1.0, 0.965, 0.972), vec3(0.32, 0.22, 0.42), uNight), e * mix(0.28, 0.20, uNight));
  gl_FragColor = vec4(mix(c, g, uShojo), 1.0);
}`;

export class Post {
  constructor(renderer) {
    this.r = renderer; this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false;
    this.scene = new THREE.Scene(); this.scene.add(this.quad); this.cam = new THREE.Camera();
    const o = { type: THREE.HalfFloatType, depthBuffer: false };
    this.main = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
    this.a = new THREE.WebGLRenderTarget(4, 4, o); this.b = new THREE.WebGLRenderTarget(4, 4, o);
    const mk = (f, u) => new THREE.ShaderMaterial({ vertexShader: QV, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false });
    this.blur = mk(BLUR, { tex: { value: null }, dir: { value: new THREE.Vector2() }, pick: { value: 1 } });
    this.final = mk(FINAL, { tex: { value: this.main.texture }, soft: { value: this.b.texture }, uShojo: { value: 1 }, uNight: { value: 0 }, uTime: { value: 0 }, uEven: { value: 0 }, res: { value: new THREE.Vector2() } });
    this.enabled = true;
  }
  // d: 画面の 1 点あたりの描画の細かさ。粗いほど、線の段を強くならす
  resize(w, h, d = 2) {
    this.final.uniforms.uEven.value = Math.min(1, Math.max(0, (2 - d) / .5));
    this.main.setSize(w, h); const k = Math.max(w, h) > 1400 ? 5 : 4;
    this.a.setSize(Math.max(4, w / k | 0), Math.max(4, h / k | 0)); this.b.setSize(this.a.width, this.a.height); this.final.uniforms.res.value.set(w, h);
  }
  pass(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }
  render(scene, cam, k, night) {
    if (!this.enabled || k < 0.01) { this.r.setRenderTarget(null); this.r.render(scene, cam); return; }
    this.r.setRenderTarget(this.main); this.r.render(scene, cam);
    const u = this.blur.uniforms, a = this.a, b = this.b, sh = this.r.shadowMap.autoUpdate; this.r.shadowMap.autoUpdate = false;
    u.pick.value = 1; u.tex.value = this.main.texture; u.dir.value.set(1 / a.width, 0); this.pass(this.blur, a);
    u.pick.value = 0; u.tex.value = a.texture; u.dir.value.set(0, 1 / a.height); this.pass(this.blur, b);
    u.tex.value = b.texture; u.dir.value.set(1.9 / a.width, 0); this.pass(this.blur, a);
    u.tex.value = a.texture; u.dir.value.set(0, 1.9 / a.height); this.pass(this.blur, b);
    this.final.uniforms.uShojo.value = k; this.final.uniforms.uNight.value = night; this.pass(this.final, null);
    this.r.shadowMap.autoUpdate = sh;
  }
}

// きらめき（四芒星）と玉ボケ。キャラクターのまわりをゆっくり漂う
export class Sparkles {
  constructor(n = 46) {
    const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), s = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, r = 0.55 + Math.random() ** 0.7 * 2.3;
      p.set([Math.cos(a) * r, 0.15 + Math.random() * 2.1, Math.sin(a) * r], i * 3);
      s.set([Math.random(), i % 3 === 0 ? 1 : 0, 0.5 + Math.random(), Math.random()], i * 4);
    }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('seed', new THREE.BufferAttribute(s, 4));
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uT: { value: 0 }, uK: { value: 1 }, uPx: { value: 1 } },
      vertexShader: `attribute vec4 seed; uniform float uT, uPx; varying vec4 vS; varying float vA;
        void main() { vec3 p = position; float a = uT * (0.05 + 0.06 * seed.z) + seed.x * 6.283;
          p.xz = mat2(cos(a * 0.35), -sin(a * 0.35), sin(a * 0.35), cos(a * 0.35)) * p.xz; p.y += sin(uT * 0.5 + seed.x * 20.0) * 0.12;
          vec4 v = modelViewMatrix * vec4(p, 1.0); vS = seed;
          float tw = pow(0.5 + 0.5 * sin(uT * (0.9 + seed.z) + seed.w * 6.283), seed.y > 0.5 ? 1.0 : 3.0);
          vA = tw * smoothstep(0.5, 1.1, -v.z); gl_Position = projectionMatrix * v;
          gl_PointSize = uPx * (seed.y > 0.5 ? 52.0 : 60.0) * seed.z / max(-v.z, 0.6) * (seed.y > 0.5 ? 1.0 : 0.45 + 0.55 * tw); }`,
      fragmentShader: `uniform float uK; varying vec4 vS; varying float vA;
        void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float r = length(q), m; vec3 c;
          if (vS.y > 0.5) { m = (1.0 - smoothstep(0.86, 1.0, r)) * (0.10 + 0.16 * smoothstep(0.4, 0.95, r)); c = mix(vec3(1.0, 0.72, 0.80), vec3(0.86, 0.80, 1.0), vS.w); }
          else { float s = max(0.0, 1.0 - (abs(q.x) * 9.0 + abs(q.y))) + max(0.0, 1.0 - (abs(q.y) * 9.0 + abs(q.x))); m = clamp(s, 0.0, 1.0) + 0.35 * exp(-r * r * 26.0); c = vec3(1.0, 0.95, 0.93); }
          gl_FragColor = vec4(c * m * vA * uK, 1.0); #include <colorspace_fragment>
        }`.replace('#include', '\n#include').replace('>\n        }', '>\n}'),
    });
    this.obj = new THREE.Points(g, this.mat); this.obj.frustumCulled = false; this.obj.renderOrder = 5;
  }
  update(t, k, px) { const u = this.mat.uniforms; u.uT.value = t; u.uK.value = k; u.uPx.value = px; this.obj.visible = k > 0.02; }
}
