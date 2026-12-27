// Blender 側の材質 (src/akane/blend.py) と同じ式のトゥーンシェーダーと、反転ハルの輪郭線
import * as THREE from 'three';
import { hemUniforms } from './hem.js';

// 全材質で共有する光。毎フレーム setLight で更新する
export const light = {
  uLight: { value: new THREE.Vector3(0.22, 0.6, 0.78) },     // ワールド座標での光の向き
  uSun: { value: new THREE.Color(1, 1, 1) },                 // 明るい側に掛ける色
  uAmb: { value: new THREE.Color(1, 1, 1) },                 // 影側に掛ける色
  uRimCol: { value: new THREE.Color(1, 0.93, 0.92) },
  uRimAdd: { value: 0 },                                     // 夜のマップなどで縁を光らせる量
  uLine: { value: 1 },                                       // 輪郭線の太さの倍率
  uShojo: { value: 1 },                                      // 少女漫画風の強さ 0..1
  uPix: { value: 0.001 },                                    // 距離 1m での 1 画素の大きさ (m)
  uDpr: { value: 1 },                                        // 網点の大きさを画面密度にそろえる
};

// 揺れた髪を、顔の表面の外へ押し戻す。頭は「中心からの距離の表」で表す（build.py が書き出す）
const HEAD = /* glsl */`
#ifdef IS_HAIR
uniform sampler2D uHeadR, uLock; uniform vec3 uHeadC; uniform mat4 uHead, uHeadInv; attribute vec2 aLock;
vec3 lockOff() { return transpose(mat3(modelMatrix)) * texelFetch(uLock, ivec2(int(aLock.x + 0.5), 0), 0).xyz * aLock.y / dot(modelMatrix[0].xyz, modelMatrix[0].xyz); }        // 毛束ごとの揺れ（locks.js）
float headR(vec3 d) { return textureLod(uHeadR, vec2(atan(d.x, d.z) / 6.2831853 + 0.5, asin(clamp(d.y, -1.0, 1.0)) / 3.1415927 + 0.5), 0.0).r * 0.2; }
vec3 clearHead(vec3 p, vec3 rest) {                          // p: いまのモデル座標、rest: 休み姿勢の位置
  vec3 r0 = rest - uHeadC, v = (uHeadInv * (modelMatrix * vec4(p, 1.0))).xyz - uHeadC; float l0 = length(r0), l = length(v);
  float c0 = l0 - headR(r0 / l0), c = l - headR(v / l), lo = min(c0, 0.0012), hi = min(c0, 0.007);      // もとから頭の中にある根元は動かさない
  if (c >= hi) return p;
  float w = lo + (hi - lo) * exp((c - hi) / max(hi - lo, 1e-6));                                       // 近づくほど強く押し返し、毛束の重なり順は保つ
  vec3 d = mat3(uHead) * (v / l * (w - c)); return p + transpose(mat3(modelMatrix)) * d / dot(modelMatrix[0].xyz, modelMatrix[0].xyz);
}
#endif`;

const VERT = /* glsl */`
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
${HEAD}
varying vec2 vUv0; varying vec2 vHair; varying vec3 vN; varying vec3 vP;
#ifdef IS_HAIR
attribute vec2 uv1;
#endif
#ifdef IS_EYE                                                // 目の部品ごとの動き。uEyeC: 虹彩の中心と左右、uEyeM: ずらす量と大きさ
uniform vec3 uEyeC, uBall2; uniform vec4 uEyeM, uBall; varying vec2 vEye;
float eyeBall(vec2 p) { vec2 q = p - uBall.xy, k = q / uBall2.xy; return uBall.z - uBall.w * q.x - uBall2.z * (1.0 - sqrt(clamp(1.0 - dot(k, k), 0.06, 1.0))); }
#endif
#ifdef LAYER
uniform vec3 uBack;                                          // スカートや上着の下になる高さ（下と上）と、奥行きだけ後ろへ下げる量。強く動いて布と脚が重なっても、内側の服が表へ突き抜けない
attribute float aOver, _ow; varying float vOver, vPit;                  // 外側の服の端が近いほど 1（hem.js の overlap）
#endif
#ifdef TUCK
attribute float aTuck;                                       // 服の下の体を、少し内側へ引っ込める量
#endif
void main() {
  vUv0 = uv;
  #ifdef LAYER
  vOver = aOver; vPit = max(-_ow, 0.0);                       // わきの奥ほど 1（wear.js の pit）
  #endif
  #ifdef IS_HAIR
  vHair = uv1;
  #endif
  #include <color_vertex>
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  vN = normalize(mat3(modelMatrix) * objectNormal);
  #include <begin_vertex>
  #ifdef TUCK
  transformed -= normal * aTuck * 0.01275;
  #endif
  #include <morphtarget_vertex>
  #ifdef IS_EYE
  { vec2 a = vec2(transformed.x * uEyeC.z, transformed.y), b = (a - uEyeC.xy) * uEyeM.zw + uEyeC.xy + vec2(uEyeM.x * uEyeC.z, uEyeM.y);   // 眼球の面に沿わせるので、どこを見ても白目に沈まない
    transformed.z += eyeBall(b) - eyeBall(a); transformed.xy = vec2(b.x * uEyeC.z, b.y); vEye = b; }
  #endif
  #include <skinning_vertex>
  #ifdef IS_HAIR
  transformed = clearHead(transformed + lockOff(), position);
  #endif
  vP = (modelMatrix * vec4(transformed, 1.0)).xyz;
  #include <project_vertex>
  #ifdef LAYER
  { float k = mix(uBack.z, max(uBack.z, 0.045), smoothstep(uBack.x + 0.16, uBack.x + 0.24, position.y)) * smoothstep(uBack.x, uBack.x + 0.04, position.y) * (1.0 - smoothstep(uBack.y - 0.04, uBack.y, position.y)) * step(abs(position.x), 0.24);
    vec4 q = projectionMatrix * vec4(mvPosition.xy, mvPosition.z - k, 1.0); gl_Position.z = q.z / q.w * gl_Position.w; }
  #endif
  #include <fog_vertex>
}`;

const FRAG = /* glsl */`
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
varying vec2 vUv0; varying vec2 vHair; varying vec3 vN; varying vec3 vP;
uniform vec3 uColor, uShade, uLight, uSun, uAmb, uRimCol, uHl;
uniform float uThr, uSoft, uRim, uSpec, uRimAdd, uNstr, uFlat, uShojo, uDpr, uSkin;
#ifdef HAS_MAP
uniform sampler2D uMap;
#endif
#ifdef TINT
uniform vec3 uTint; uniform float uK;
vec3 s2l(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
#endif
float sm(float a, float b, float x) { float t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
#ifdef LAYER
varying float vOver, vPit; uniform vec3 uHem[32]; uniform mat4 uHemInv; uniform float uHemK; uniform vec2 uHemT;
float under(vec3 p) {                                         // 上に重なる服が落とす影 0..1
  vec3 q = (uHemInv * vec4(p, 1.0)).xyz; q.z += 0.01; float a = atan(q.x, q.z) / 6.2831853; a = (a - floor(a)) * 32.0; int i = int(a) % 32; vec3 h = mix(uHem[i], uHem[(i + 1) % 32], fract(a));
  float w = 0.006 + h.y * 1.35, d = h.x - q.y;                // 影の長さは、すき間が大きいほど長い
  float o = h.x > 5.0 ? 0.0 : (1.0 - sm(w * 0.62, w, d)) * step(length(q.xz), mix(uHemT.y, h.z, clamp((uHemT.x - q.y) / max(uHemT.x - h.x, 0.01), 0.0, 1.0)) + 0.006) * step(q.y, uHemT.x) * uHemK;
  return max(o, sm(0.42, 0.62, vOver));
}
#endif
#ifdef HAS_LIFT
uniform sampler2D uLift; uniform float uLiftK;                 // 影をおさえる絵。白い所ほど影が付きにくい
#endif
#ifdef IS_EYE
varying vec2 vEye; uniform float uEyeLo[8];                   // 下まぶたの縁の線（7 次式）
#endif
#ifdef HAS_NORMAL
uniform sampler2D uNormal;
vec3 bump(vec3 n) {                                       // 接線を画面微分から求める
  vec3 q0 = dFdx(vP), q1 = dFdy(vP); vec2 s0 = dFdx(vUv0), s1 = dFdy(vUv0);
  vec3 a = cross(q1, n), b = cross(n, q0);
  vec3 T = a * s0.x + b * s1.x, B = a * s0.y + b * s1.y;
  float d = max(dot(T, T), dot(B, B)), k = d == 0.0 ? 0.0 : inversesqrt(d);
  vec3 m = texture2D(uNormal, vUv0).xyz * 2.0 - 1.0; m.xy *= uNstr; m.y = -m.y;
  return normalize(T * k * m.x + B * k * m.y + n * m.z);
}
#endif
void main() {
  #ifdef IS_EYE
  float ex = (vEye.x - 0.038) * 50.0; float ey = 0.0; for (int i = 7; i >= 0; i--) ey = ey * ex + uEyeLo[i]; if (vEye.y < ey) discard;      // 黒目が下まぶたの縁へ重ならないように切る
  #endif
  vec3 N = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0);
  #ifdef HAS_NORMAL
  N = bump(N);
  #endif
  vec3 V = normalize(cameraPosition - vP);
  vec4 tex = vec4(uColor, 1.0);
  #ifdef HAS_MAP
  tex = texture2D(uMap, vUv0);
  #endif
  #ifdef TINT                                              // 服の絵: A が大きい所だけ、布地の色を掛ける
  tex = vec4(s2l(min(tex.rgb * uK * mix(vec3(1.0), uTint, clamp(tex.a * 2.0 - 1.0, 0.0, 1.0)), 1.0)), 1.0);
  #endif
  vec3 base = tex.rgb;
  #ifdef USE_COLOR
  base *= clamp(vColor.rgb, 0.0, 1.0);                      // 1 画素より細い面では補間値が範囲を外れるので収める
  #endif
  #ifdef LAYER                                             // わきなど、布が大きく折れて面の向きが裏返った所は、見えている側へ向け直す（そこだけ明るく光らないように）
  float face; { vec3 G = cross(dFdx(vP), dFdy(vP)); G *= inversesqrt(max(dot(G, G), 1e-20)); G *= dot(G, V) < 0.0 ? -1.0 : 1.0; N = normalize(mix(N, G, sm(0.62, 0.20, dot(N, G)))); face = dot(G, V); }
  #endif
  float ndv = dot(N, V);
  #ifdef IS_HAIR
  vec2 hv = clamp(vHair, 0.0, 1.0);
  float h = clamp((ndv - 0.15) / 0.60, 0.0, 1.0) * hv.x + tex.a;
  // 少女漫画風: 毛先へ向かって桃色に透け、光の輪がやわらかく広がる
  float tip = hv.y * hv.y;
  base = mix(base, base * vec3(1.16, 1.10, 1.22) + vec3(0.075, 0.020, 0.040), uShojo * tip * 0.75);
  base = mix(base, uHl, max(sm(1.02, 1.62, h) * 0.80, uShojo * sm(0.75, 1.75, h) * 0.55));
  #endif
  float nl = dot(N, uLight), soft = uSoft * (1.0 + 0.35 * uShojo);
  float thr = uThr;
  #ifdef HAS_LIFT
  thr -= texture2D(uLift, vUv0).r * uLiftK;
  #endif
  float r = sm(thr - soft, thr + soft, nl), occ = 0.0;
  #ifdef LAYER
  occ = under(vP); r *= 1.0 - occ;
  #endif
  // 影は灰色へ沈めず、ローズからラベンダーへ転ばせる
  vec3 sh = base * uShade;
  vec3 rose = base * mix(vec3(0.80, 0.56, 0.66), vec3(0.97, 0.72, 0.73), uSkin) + vec3(0.012, 0.004, 0.018);
  sh = mix(sh, rose, uShojo * (1.0 - uFlat) * 0.62);
  vec3 col = mix(sh * uAmb, base * uSun, r);
  float edge = 4.0 * r * (1.0 - r) * (1.0 - uFlat);
  col *= mix(vec3(1.0), vec3(1.03, 0.90, 0.90), edge * uShojo * uSkin * 0.8);                 // 境目の血色
  // 影だけに入る薄いスクリーントーン（45 度の網点）
  vec2 g = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / (4.6 * uDpr);
  float ds = length(fract(g) - 0.5), rad = 0.40 * sqrt(clamp(1.0 - r * 1.15, 0.0, 1.0));
  float tone = (1.0 - smoothstep(rad - 0.10, rad + 0.10, ds)) * step(0.02, rad) * (1.0 - uFlat);
  col *= mix(vec3(1.0), mix(vec3(0.90, 0.80, 0.90), vec3(0.965, 0.865, 0.885), uSkin), tone * uShojo * 0.62);
  col *= mix(vec3(1.0), vec3(0.80, 0.74, 0.82), occ * 0.75);                                  // 服の重なりの影は、ふつうの影より一段だけ濃い
  float t = sm(0.0, 1.0, clamp((0.45 - ndv) / 0.40, 0.0, 1.0)) * (1.0 - occ);
  #ifdef LAYER
  t *= (1.0 - sm(0.60, 0.88, face)) * (1.0 - sm(0.0, 0.35, vPit));                                                            // 縁の光は、面がほんとうに横を向いている所だけ。わきの下へは回り込ませない
  #endif
  float add = t * uRim + uSpec * sm(0.90, 0.985, dot(normalize(V + uLight), N));
  col = mix(col, 1.0 - (1.0 - min(col, 1.0)) * (1.0 - vec3(1.0, 0.86, 0.84) * uSun), clamp(add, 0.0, 1.0));
  col += uRimCol * uRimAdd * t * (1.0 - uFlat) * (0.35 + 0.65 * r);
  col += vec3(1.0, 0.84, 0.88) * uSun * uShojo * t * (1.0 - uFlat) * r * 0.16;                  // 逆光の淡い縁
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

const LVERT = /* glsl */`
#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
${HEAD}
attribute float _ow;
#ifdef TUCK
attribute float aTuck;
#endif
uniform float uWidth, uLine, uShojo, uPix;
#ifdef FOLD
uniform vec3 uBack;
#endif
uniform vec3 uLight;
varying float vLit, vFar, vCut;
void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #ifdef TUCK
  transformed -= normal * aTuck * 0.01275;
  #endif
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  #ifdef IS_HAIR
  transformed = clearHead(transformed + lockOff(), position);
  #endif
  vec4 c = modelViewMatrix * vec4(transformed, 1.0);
  vCut = _ow < -0.15 ? 2.0 : 0.0;                           // わきの折れ目の奥には線を描かない
  #ifdef FOLD
  vCut += max(dot(normalize(mat3(modelViewMatrix) * objectNormal), -normalize(c.xyz)), 0.0);   // 折れて裏返った面は、こちらを向いたまま裏として描かれる。そこの線は消す
  #endif
  // 遠くでも線が消えず、近くでは太りすぎないようにする
  float px = -c.z * uPix, rel = uWidth / 0.0008;
  float hair = step(uWidth, 0.00038);                        // 髪は毛束が細かいので太らせず、遠くでは線の色を髪へなじませる
  vFar = hair * smoothstep(0.5, 2.2, px / uWidth * 0.5);
  float w = max(uWidth * clamp(-c.z * 0.55, 0.35, 1.5), min(px * 1.05, 0.006) * rel * (1.0 - hair)) * uLine * max(_ow, 0.0);
  // 光の側は細く、影の側は太い、ペンの入り抜き
  float nl = dot(normalize(mat3(modelMatrix) * objectNormal), uLight); vLit = clamp(nl * 0.5 + 0.5, 0.0, 1.0);
  w *= mix(1.0, mix(1.25, 0.45, vLit), uShojo);
  transformed += normalize(objectNormal) * w;
  #include <project_vertex>
  #ifdef FOLD
  { float k = mix(uBack.z, max(uBack.z, 0.045), smoothstep(uBack.x + 0.16, uBack.x + 0.24, position.y)) * smoothstep(uBack.x, uBack.x + 0.04, position.y) * (1.0 - smoothstep(uBack.y - 0.04, uBack.y, position.y)) * step(abs(position.x), 0.24);
    vec4 q = projectionMatrix * vec4(mvPosition.xy, mvPosition.z - k, 1.0); gl_Position.z = q.z / q.w * gl_Position.w; }
  #endif
  gl_Position.z += 0.00002 * gl_Position.w;
  #include <fog_vertex>
}`;
const LFRAG = /* glsl */`
#include <common>
#include <fog_pars_fragment>
uniform vec3 uColor, uAmb;
uniform float uShojo;
varying float vLit, vFar, vCut;
void main() {
  if (vCut > 0.45) discard;
  vec3 c = mix(uColor, uColor * 1.5 + vec3(0.075, 0.010, 0.022), uShojo * (0.35 + 0.65 * vLit));   // 色トレス
  c = mix(c, vec3(0.26, 0.030, 0.045), vFar * 0.85);
  gl_FragColor = vec4(c * uAmb, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

// 頭の表面までの距離の表（0.2 m = 1）と、頭の骨の今の位置。髪の材質が共有する
export const head = { uHeadR: { value: null }, uLock: { value: null }, uHeadC: { value: new THREE.Vector3() }, uHead: { value: new THREE.Matrix4() }, uHeadInv: { value: new THREE.Matrix4() } };
export function setHead(h) {
  const b = Uint8Array.from(atob(h.r), (c) => c.charCodeAt(0)), q = new Uint16Array(b.buffer), a = new Uint16Array(q.length);
  for (let i = 0; i < q.length; i++) a[i] = THREE.DataUtils.toHalfFloat(q[i] / 40000);
  const t = new THREE.DataTexture(a, h.n[0], h.n[1], THREE.RedFormat, THREE.HalfFloatType); t.magFilter = t.minFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true;
  head.uHeadR.value = t; head.uHeadC.value.fromArray(h.c);
}
const fogU = () => THREE.UniformsUtils.clone(THREE.UniformsLib.fog);

export function toonMaterial(name, d, maps, vcol, more = {}) {
  const defs = { ...more };
  const hair = d.kind === 'hair';
  if (d.map) defs.HAS_MAP = 1;
  if (d.normalMap) defs.HAS_NORMAL = 1;
  if (d.liftMap) defs.HAS_LIFT = 1;
  if (hair) defs.IS_HAIR = 1;
  const flat = d.shade.every((x) => x === 1);
  const m = new THREE.ShaderMaterial({
    name, defines: defs, vertexShader: VERT, fragmentShader: FRAG, fog: true, vertexColors: vcol,
    side: d.double ? THREE.DoubleSide : THREE.FrontSide,
    uniforms: {
      ...fogU(), ...light, ...(hair ? head : {}),
      uColor: { value: new THREE.Color(d.color) }, uShade: { value: new THREE.Vector3(...d.shade) },
      uThr: { value: d.thr }, uSoft: { value: d.soft }, uRim: { value: d.rim }, uSpec: { value: d.spec },
      uNstr: { value: d.nstr ?? 1 }, uHl: { value: new THREE.Color(d.hl || '#ffffff') }, uFlat: { value: flat ? 1 : 0 }, uSkin: { value: /Skin|Ear$|LidWall|Nail/.test(name) ? 1 : 0 },
      ...(more.IS_EYE ? { uEyeC: { value: new THREE.Vector3() }, uEyeM: { value: new THREE.Vector4(0, 0, 1, 1) }, uBall: { value: new THREE.Vector4() }, uBall2: { value: new THREE.Vector3(1, 1, 0) }, uEyeLo: { value: new Array(8).fill(0) } } : {}),
      uMap: { value: d.map ? maps[d.map] : null }, uNormal: { value: d.normalMap ? maps[d.normalMap] : null }, uLift: { value: d.liftMap ? maps[d.liftMap] : null }, uLiftK: { value: d.lift ?? 0 }, uTint: { value: new THREE.Color(1, 1, 1) }, uK: { value: 1 }, ...(more.LAYER ? hemUniforms() : {}),
    },
  });
  return m;
}

export function outlineMaterial(o, tuck, hair, fold) {
  return new THREE.ShaderMaterial({
    name: o.mat, defines: { ...(tuck ? { TUCK: 1 } : {}), ...(hair ? { IS_HAIR: 1 } : {}), ...(fold ? { FOLD: 1 } : {}) }, vertexShader: LVERT, fragmentShader: LFRAG, fog: true, side: THREE.BackSide,
    uniforms: { ...fogU(), ...light, ...(hair ? head : {}), uWidth: { value: o.w }, uBack: { value: new THREE.Vector3() }, uColor: { value: new THREE.Color().setRGB(...o.color) } },
  });
}
