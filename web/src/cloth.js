// 浴衣のたもとの揺れ。スカートと上着の裾は drape.js と hem.js（布の計算）が受け持つ
import * as THREE from 'three';
const _v = new THREE.Vector3(), _o = new THREE.Vector3(), _q = new THREE.Quaternion(), _q1 = new THREE.Quaternion(), _one = new THREE.Vector3(1, 1, 1);

// 浴衣のたもと: 前腕からぶら下がる 1 本の振り子
const DOWN = new THREE.Vector3(0, -1, 0);
export class Sleeve {
  constructor(b, get) { this.h = new THREE.Vector3(...b.h); const t = new THREE.Vector3(...b.t); this.len = t.distanceTo(this.h); this.axis = t.sub(this.h).normalize(); this.parent = b.p; this.get = get; this.matrixWorld = new THREE.Matrix4(); this.rest = new THREE.Matrix4().makeTranslation(-this.h.x, -this.h.y, -this.h.z); this.tip = new THREE.Vector3(); this.vel = new THREE.Vector3(); this.ready = false; }
  reset() { this.ready = false; }
  update(dt, wind) {
    const M = this.get(this.parent), o = _o.copy(this.h).applyMatrix4(M); _q.setFromRotationMatrix(M); const d = _v.copy(this.axis).applyQuaternion(_q), g = _g.copy(d).multiplyScalar(.45).add(DOWN).normalize().multiplyScalar(this.len).add(o);
    if (!this.ready || this.tip.distanceTo(g) > 1) { this.tip.copy(g); this.vel.set(0, 0, 0); this.ready = true; }
    const n = Math.max(1, Math.ceil(dt / .0125)), h = dt / n;
    for (let i = 0; i < n; i++) { this.vel.addScaledVector(_a.copy(g).sub(this.tip).multiplyScalar(90).addScaledVector(this.vel, -9).addScaledVector(wind, .5), h); this.tip.addScaledVector(this.vel, h); }
    const t = _a.copy(this.tip).sub(o).normalize(); this.tip.copy(o).addScaledVector(t, this.len); this.matrixWorld.compose(o, _q1.setFromUnitVectors(d, t).multiply(_q), _one);
  }
}
const _g = new THREE.Vector3(), _a = new THREE.Vector3();
