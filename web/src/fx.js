// 動きに添える効果: 手足の軌跡、土ぼこり、当たった瞬間の光、起き上がりこぼし
import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), N = 14, M = 40;

export class Effects {
  constructor(scene) {
    this.scene = scene; this.pts = []; this.live = null; const g = this.tg = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 6), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(N * 4), 2)); g.setAttribute('age', new THREE.BufferAttribute(new Float32Array(N * 2), 1)); const ix = []; for (let i = 0; i < N - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setIndex(ix);
    // 軌跡: 外側が濃く、時間とともに細く消える。漫画の流線のように、途切れた筋を入れる
    this.ribbon = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color('#e8506a') } }, vertexShader: 'attribute float age; varying vec2 u; varying float a; void main(){ u=uv; a=age; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 u; varying float a; uniform vec3 c; void main(){ float e=1.-a, w=smoothstep(.0,.9,u.y), s=.62+.38*step(.35,fract(u.y*5.+.2)); float k=e*e*w*s; vec3 col=mix(c,vec3(1.),smoothstep(.72,.96,u.y)*e); gl_FragColor=vec4(col,k*.78); }' })); this.ribbon.frustumCulled = false; this.ribbon.visible = false; this.ribbon.renderOrder = 5; scene.add(this.ribbon);
    const p = this.pg = new THREE.BufferGeometry(); this.d = Array.from({ length: M }, () => ({ p: V(), v: V(), t: 9, l: 1, s: 0, k: 0 })); p.setAttribute('position', new THREE.BufferAttribute(new Float32Array(M * 3), 3)); p.setAttribute('q', new THREE.BufferAttribute(new Float32Array(M * 3), 3));
    this.dots = new THREE.Points(p, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Color('#e9dcc6') }, px: { value: 1 } }, vertexShader: 'attribute vec3 q; varying vec2 a; uniform float px; void main(){ a=q.yz; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=q.x*px*projectionMatrix[1][1]/-m.z; }', fragmentShader: 'varying vec2 a; uniform vec3 c; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=length(p); if(a.y<.5){ float k=smoothstep(1.,.55,r)*a.x; if(k<.01) discard; gl_FragColor=vec4(mix(c,vec3(1.),smoothstep(.5,-.6,p.y)*.35),k*.62); } else { float t=atan(p.y,p.x), st=max(.22,pow(abs(cos(t*3.)),9.)); float k=smoothstep(st,st*.55,r)*a.x; if(k<.01) discard; gl_FragColor=vec4(mix(vec3(1.,.62,.45),vec3(1.),smoothstep(.55,.1,r)),k); } }' })); this.dots.frustumCulled = false; this.dots.renderOrder = 6; scene.add(this.dots); this.i = 0; this.acc = 0;
  }
  ground(c) { this.dots.material.uniforms.c.value.set(c); }
  put(p, v, s, l, k = 0) { const d = this.d[this.i = (this.i + 1) % M]; d.p.copy(p); d.v.copy(v); d.s = s; d.l = l; d.t = 0; d.k = k; }
  dust(p, dir, n) { for (let i = 0; i < n; i++) { const a = i * 2.4 + this.i; this.put(V(p.x + Math.cos(a) * .07, p.y + .03, p.z + Math.sin(a) * .07), V(Math.cos(a) * .5 + dir.x * .9, .35 + .25 * Math.abs(Math.sin(a * 3)), Math.sin(a) * .5 + dir.z * .9), .10 + .06 * Math.abs(Math.sin(a)), .45 + .2 * Math.abs(Math.cos(a))); } }
  skid(ch, s, v, dt) { this.acc += dt * 42; if (this.acc < 1) return; this.acc %= 1; const p = ch.bones['Foot_' + s].getWorldPosition(V()); p.y = ch.root.position.y; const a = this.i * 2.4; this.put(p, V(v.x * .22 + Math.cos(a) * .35, .5, v.z * .22 + Math.sin(a) * .35), .13 + .07 * Math.abs(Math.sin(a)), .5); }
  burst(p, k) { this.put(p, V(), .34 + .16 * k, .16, 1); }
  spark(p) { this.put(p, V(0, .15, 0), .12, .26, 1); }
  trail(L) { this.live = L; }
  update(dt, px) {
    for (const q of this.pts) q.t += dt; if (this.live) this.pts.unshift({ a: this.live[0], b: this.live[1], t: 0 }); while (this.pts.length > N || (this.pts.length && this.pts.at(-1).t > .16)) this.pts.pop();
    const n = this.pts.length, on = this.ribbon.visible = n > 1; if (on) { const P = this.tg.attributes.position, U = this.tg.attributes.uv, A = this.tg.attributes.age; for (let i = 0; i < N; i++) { const q = this.pts[Math.min(i, n - 1)], e = Math.min(1, q.t / .16); P.setXYZ(i * 2, q.a.x, q.a.y, q.a.z); P.setXYZ(i * 2 + 1, q.b.x + (q.a.x - q.b.x) * e * .7, q.b.y + (q.a.y - q.b.y) * e * .7, q.b.z + (q.a.z - q.b.z) * e * .7); U.setXY(i * 2, i / N, 1); U.setXY(i * 2 + 1, i / N, 0); A.setX(i * 2, e); A.setX(i * 2 + 1, e); } P.needsUpdate = U.needsUpdate = A.needsUpdate = true; }
    this.dots.material.uniforms.px.value = px; const P = this.pg.attributes.position, Q = this.pg.attributes.q; this.d.forEach((d, i) => { d.t += dt; const u = d.t / d.l; if (u >= 1) { Q.setXYZ(i, 0, 0, 0); return; } d.p.addScaledVector(d.v, dt); d.v.multiplyScalar(Math.pow(.5, dt / .16)); P.setXYZ(i, d.p.x, d.p.y, d.p.z); d.k ? Q.setXYZ(i, d.s * (.6 + .6 * u), 1 - u * u, 1) : Q.setXYZ(i, d.s * (.5 + 1.3 * u), (1 - u) * .9, 0); }); P.needsUpdate = Q.needsUpdate = true;
  }
  reset() { this.pts.length = 0; this.live = null; for (const d of this.d) d.t = 9; }
}

// 起き上がりこぼし。当たると揺れて、重りで起き上がる
export class Tumbler {
  constructor(mesh, x, y, z, { r = .34, h = 1.25 } = {}) { Object.assign(this, { mesh, x, y, z, r, h }); mesh.position.set(x, y, z); this.a = V(); this.w = V(); this.t0 = null; this.spin = 0; }
  test(p, pad) { const u = THREE.MathUtils.clamp((p.y - this.y) / this.h, 0, 1), cx = this.x + this.a.x * u * this.h, cz = this.z + this.a.z * u * this.h; return p.y > this.y - .05 && p.y < this.y + this.h + pad && Math.hypot(p.x - cx, p.z - cz) < this.r * (1.05 - .45 * u) + pad; }
  knock(d, k) { this.w.addScaledVector(d, 3.4 * k); this.spin += (k > 1.2 ? 5 : 2) * (d.x > 0 ? 1 : -1); }
  tick(t) { const dt = Math.min(.05, this.t0 === null ? 0 : t - this.t0); this.t0 = t; const n = 4, h = dt / n; for (let i = 0; i < n; i++) { this.w.addScaledVector(this.a, -46 * h).multiplyScalar(1 - 1.5 * h); this.a.addScaledVector(this.w, h); } const l = this.a.length(); if (l > .75) { this.a.multiplyScalar(.75 / l); this.w.multiplyScalar(.6); } this.spin *= Math.pow(.5, dt / .3); this.yaw = (this.yaw || 0) + this.spin * dt; this.mesh.quaternion.setFromAxisAngle(V(this.a.z, 0, -this.a.x).normalize(), l).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), this.yaw)); }
}
