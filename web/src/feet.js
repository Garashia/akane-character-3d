import * as THREE from 'three';
import { MOVE } from './motion.js';
import { Seats } from './seats.js';
// 坂道に足を合わせる。動きは平らな地面で作ってあるので、左右の足ごとに「平らな地面 → 足元の斜面」へ写し、膝を曲げて届かせる
const V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), I = new THREE.Quaternion();
const damp = THREE.MathUtils.damp, clamp = THREE.MathUtils.clamp, DEG = Math.PI / 180, MAX = 32 * DEG, DORSI = 36 * DEG;
const REST = 115.19 * DEG;                                                                // まっすぐ立ったときの、すねと足の甲の角度
const HEEL = [.006, -.106], ANK = [.092, -.048], BALL = [.030, .062];                       // かかと・足首・母指球の [高さ, 前後]。rig.py と同じ

export const FEET = {
  sag: [8, .5],                                  // 歩いているとき、腰を下げる・戻す速さ（1/秒）。戻すのを遅くすると、坂で一歩ごとに揺れない
  early: .30,         // 宙にある足のために腰を下げ始める早さ。1 に近いほど、着く直前まで下げない（腰が急に落ちる）
  soft: 26,           // 足が届かないとき、腰を届く高さまで下げる速さ 1/s
  slack: .018,        // その間、届かない分をここまでは許す m（つま先を伸ばして補う）
  even: 1,            // 急な坂で立ち止まっているとき、前後に開いた足をそろえる割合（足首が曲がりきって、かかとが浮かないように）
};

// すそのある服で、ももを上げすぎないようにする。下がった分だけひざを深く折って、足先を浮かせておく（上げすぎると、布がももの上に載って裾がずり上がる）
export const KNEE = {
  cap: 40, soft: 8,  // ここ（鉛直からの度）を超えた分を、soft 度まででなだらかに頭打ちにする
  fold: 1.9,          // ももを下げた角度の何倍、すねを後ろへ倒すか
  lift: [.02, .20],   // 足が浮くほど強く働く（m）。体を支えている脚はそのまま
  toe: .5,            // すねが後ろへ倒れた分のうち、足の向きに残す割合（残りは足首で受ける）
};

export class Feet {
  constructor(ch) {
    this.ch = ch; this.o = FEET; this.on = this.stand = 1; this.tilt = 0; this.kn = 0; this.drop = 0; this.reach = 0; this.stride = 1; this.pace = 1; this.n = V().set(0, 1, 0);
    this.legs = ['L', 'R'].map((s) => ({ up: ch.bones['UpperLeg_' + s], half: ch.bones['LegHalf_' + s], low: ch.bones['LowerLeg_' + s], foot: ch.bones['Foot_' + s], toe: ch.bones['Toe_' + s], H: V(), K: V(), A: V(), T: V(), q: Q() }));
    this.flat = { height: () => 0, sole: () => 0 };
  }
  // 地面の向き。急すぎる所は足首の曲がる範囲で止める
  normal(G, x, z, out, e = .06) {
    out.set(G.height(x - e, z) - G.height(x + e, z), 2 * e, G.height(x, z - e) - G.height(x, z + e)).normalize();
    const a = Math.acos(clamp(out.y, -1, 1)); if (a > MAX) out.lerp(UP, 1 - MAX / a).normalize();
    return out;
  }
  // 履き物の厚みの違い（はだし・下駄など）の分だけ、体と地面をまとめて上下させる
  raise(G) { const h = this.ch.wear?.lift || 0; if (!h) return G; if (this.up?.G !== G || this.up.h !== h) this.up = { G, h, height: (x, z) => G.height(x, z) + h, sole: (x, z) => G.sole(x, z) + h }; return this.up; }
  // 骨を世界座標の回転 q だけ回す。親は先に決まっていること
  turn(b, q) { const w = b.getWorldQuaternion(Q()), p = b.parent.getWorldQuaternion(Q()).invert(); b.quaternion.copy(p.multiply(q.clone().multiply(w))); }

  tame(dt, on) {
    this.tamed = damp(this.tamed || 0, on ? 1 : 0, 8, dt); if (this.tamed < .01) return;
    const ch = this.ch, G = this.raise(ch.ground || this.flat), f = V().set(0, 0, 1).applyQuaternion(ch.root.quaternion), cap = KNEE.cap * DEG, soft = KNEE.soft * DEG, sm = THREE.MathUtils.smoothstep;
    for (const l of this.legs) {
      const H = l.up.getWorldPosition(V()), K = l.low.getWorldPosition(V()), A = l.foot.getWorldPosition(V()), a = H.distanceTo(K), d = K.clone().sub(H).divideScalar(a), th = Math.acos(clamp(-d.y, -1, 1)), over = th - cap;
      if (over <= 0) continue; const w = this.tamed * sm(d.dot(f), 0, .3) * sm(A.y - G.height(A.x, A.z) - ANK[0], KNEE.lift[0], KNEE.lift[1]), low = (over - soft * (1 - Math.exp(-over / soft))) * w; if (low < 1e-4) continue;
      const ax = V().set(d.z, 0, -d.x).normalize(), qu = Q().setFromAxisAngle(ax, low);          // ax まわりの + は、前へ上げたももを下げる向き
      const turn = low * KNEE.fold;
      const lw = l.low.getWorldQuaternion(Q()), fw = l.foot.getWorldQuaternion(Q()); this.turn(l.half, I.clone().slerp(qu, .5)); this.turn(l.up, qu); l.up.updateMatrixWorld(true);
      l.low.quaternion.copy(l.up.getWorldQuaternion(Q()).invert().multiply(Q().setFromAxisAngle(ax, turn).multiply(lw))); l.low.updateMatrixWorld(true);
      l.foot.quaternion.copy(l.low.getWorldQuaternion(Q()).invert().multiply(Q().setFromAxisAngle(ax, turn * KNEE.toe).multiply(fw))); l.foot.updateMatrixWorld(true);
    }
  }

  update(dt, { ground, lie, kneel }) {
    const ch = this.ch, G = this.raise(ground || this.flat), r = ch.root.position, w = ch.wear?.stride ?? 1;
    const base = G.height(r.x, r.z), up = r.y - base; ch.air = up;                                   // up: 跳んでいる高さ。離れるほど坂に合わせるのを弱め、着地の前に戻す
    this.stand = damp(this.stand, lie ? 0 : 1, 14, dt); this.on = this.stand * (1 - THREE.MathUtils.smoothstep(up, .06, .42)); this.tilt = damp(this.tilt, lie ? 1 : 0, 8, dt);
    // すわるときは体ごと斜面に合わせる
    const n = this.normal(G, r.x, r.z, this.n, .3), local = n.clone().applyQuaternion(ch.root.quaternion.clone().invert());
    ch.model.quaternion.copy(I).slerp(Q().setFromUnitVectors(UP, local), this.tilt);
    ch.model.position.y = this.tilt * ((G.sole(r.x - .3, r.z) + G.sole(r.x + .3, r.z) + G.sole(r.x, r.z - .3) + G.sole(r.x, r.z + .3)) / 4 - base);
    const sink = this.tilt * (ch.wear?.lift || 0); ch.model.position.y -= sink; ch.root.updateMatrixWorld(true);                       // 履き物で上げた分は、座ると腰まで届かないので戻す
    // 正座: 足はひざ・すね・甲で着くので、足裏を合わせる計算はしない。座る・立つの途中で地面に潜る分だけ、体を持ち上げる
    this.kn = damp(this.kn, kneel ? 1 : 0, 8, dt);
    if (this.kn > .02) { let low = 0; const y = r.y + ch.model.position.y, p = V(); for (const l of this.legs) low = Math.min(low, l.low.getWorldPosition(p).y - y - .055, l.foot.getWorldPosition(p).y - y - .038, l.toe.getWorldPosition(p).y - y - .02); if (low < 0) { ch.model.position.y -= low * this.kn; ch.root.updateMatrixWorld(true); } }

    // 登り下りでは歩幅を縮め、少しゆっくり歩く。stride は歩くテンポにも使うので、縮めても足は滑らない
    const f = V().set(0, 0, 1).applyQuaternion(ch.root.quaternion), side = V().crossVectors(UP, f), ang = Math.abs(Math.atan2(-(n.x * f.x + n.z * f.z), n.y)) / DEG;
    this.stride = damp(this.stride, clamp(1 - .018 * (ang - 3), .5, 1) * w, 5, dt); this.pace = clamp(1 - .012 * (ang - 5), .65, 1) * w;
    if (kneel || (this.on < .002 && !lie)) { this.drop = 0; ch.body.apply(dt); for (const l of this.legs) l.last = null; return; }
    const go = ch.go, near = go?.air && go.fall < .16 ? 1 - go.fall / .16 : 0; this.reach = near > this.reach ? near : damp(this.reach, near, ch.speed > .5 ? 14 : 7, dt);               // 着地の直前に足を地面へ伸ばす
    this.even = damp(this.even || 0, ch.speed < .3 ? THREE.MathUtils.smoothstep(ang, 12, 30) * this.o.even : 0, 5, dt); const near0 = 1 - this.stride * (1 - this.even);
    let mean = 0, top = 1e9; const tq = ch.root.quaternion.clone().multiply(ch.model.quaternion).multiply(ch.root.quaternion.clone().invert()), ti = tq.clone().invert(), nt = UP.clone().applyQuaternion(tq);      // 体ごと傾けた分
    const plane = (v) => r.y + ch.model.position.y + sink - (nt.x * (v.x - r.x) + nt.z * (v.z - r.z)) / nt.y;
    const ground0 = (l) => { const p = V().set(0, 1, 0).applyQuaternion(ti.clone().multiply(l.fw).multiply(this.rest(l))); return Math.atan2(p.dot(f), p.y); };
    for (const l of this.legs) {
      l.up.getWorldPosition(l.H); l.low.getWorldPosition(l.K); l.foot.getWorldPosition(l.A);
      // 着いている点（つま先上がりならかかと、つま先下がりなら母指球）から、足裏を着けたときの足首の前後位置を求め、そこを基準に歩幅を縮める
      l.fw = l.foot.getWorldQuaternion(Q()); const p = ground0(l), c = p < 0 ? HEEL : BALL, dy = ANK[0] - c[0], dz = ANK[1] - c[1], z0 = l.A.clone().sub(r).dot(f) - (dy * Math.sin(p) + dz * Math.cos(p)) + dz;
      const h0 = l.A.y - plane(l.A) - (c[0] + dy * Math.cos(p) - dz * Math.sin(p)); l.lift = up + Math.max(h0, 0); l.A0 = l.A.clone(); l.A.addScaledVector(f, -(z0 - ANK[1]) * near0 * this.on); l.h0 = h0;
    }
    this.footwork(dt, lie, side);
    const low = Math.min(this.legs[0].h0, this.legs[1].h0);
    for (const l of this.legs) {
      const h0 = l.h0, g = V().set(l.A.x, r.y, l.A.z), m = this.normal(G, l.A.x, l.A.z, V()); l.q.copy(I).slerp(Q().setFromUnitVectors(UP, m), this.on);
      l.T.copy(l.A).sub(g).applyQuaternion(l.q).add(g); l.T.y += (G.sole(l.A.x, l.A.z) - base) * this.on + Math.max(-h0, 0) - Math.max(h0, 0) * this.reach * clamp(1 - (h0 - low - .14) / .10, 0, 1);          // 片足で着くとき、後ろに残した足は伸ばさない。座る・立つの途中でも、足は地面より下げない
      l.a = l.H.distanceTo(l.K); l.b = l.K.distanceTo(l.A0); l.toA = l.toe.getWorldPosition(V()).sub(l.A0).applyQuaternion(l.q); l.far = Math.max((l.a + l.b) * .9985, l.H.distanceTo(l.A0));
      mean += (l.T.y - l.A.y - Math.max(-h0, 0)) / 2; top = Math.min(top, l.T.y + Math.sqrt(Math.max(l.far * l.far - (l.T.x - l.H.x) ** 2 - (l.T.z - l.H.z) ** 2, .01)) - l.H.y + l.lift * (1 - this.o.early));                       // 宙にある足は、着くまでに届けばよい
    }
    // 腰は両足の平均の高さ。伸ばしても届かない足があれば、届くところまで下げる。下げるのは早く、戻すのはゆっくりにして、坂では低めの腰を保つ（一歩ごとに揺れない）
    const want = Math.min(mean, top);
    if (ch.chair && /^Chair/.test(ch.cur || '')) this.drop = Seats.drop(ch);
    else { const d = damp(this.drop, want, want < this.drop ? this.o.sag[0] : up > .01 ? 12 : ch.speed > .3 ? this.o.sag[1] : 6, dt); this.drop = Math.min(d, Math.max(top, Math.min(damp(this.drop, top, this.o.soft, dt), top + this.o.slack))); }
    const hips = ch.bones.Hips, hp = hips.getWorldPosition(V()); hp.y += this.drop; hips.position.copy(hips.parent.worldToLocal(hp)); hips.updateMatrixWorld(true);
    for (const l of this.legs) l.foot.getWorldPosition(l.A0);
    ch.body.apply(dt); const D = V();                                    // 腰から上の傾き。足は、宙にいる間だけ体と一緒に動かす
    for (const l of this.legs) {
      const H = l.up.getWorldPosition(l.H), K = l.low.getWorldPosition(l.K); D.copy(l.A0); const A = l.foot.getWorldPosition(l.A0); l.T.addScaledVector(D.subVectors(A, D), 1 - this.on); l.heel = 0;
      const T0 = l.T.clone(), ball = l.toA.clone().add(T0), toe = l.toA.clone().normalize();
      let r2 = this.solve(l, H, K, A);
      for (let i = 0; i < 4; i++) {                                     // 足首が曲がりすぎる分だけ、母指球を軸にかかとを浮かせる
        const over = this.dorsi(r2, toe.clone().applyAxisAngle(side, l.heel)) - DORSI; if (over < .004 && l.heel < .004) break;
        l.heel = clamp(l.heel + over * .75, 0, 1.0); l.T.copy(T0).sub(ball).applyAxisAngle(side, l.heel).add(ball); r2 = this.solve(l, H, K, A);
      }
      l.heel *= this.on; const { qu, ql } = r2, lw = l.low.getWorldQuaternion(Q());
      this.turn(l.half, I.clone().slerp(qu, .5)); this.turn(l.up, qu); l.up.updateMatrixWorld(true);
      l.low.quaternion.copy(l.up.getWorldQuaternion(Q()).invert().multiply(ql.clone().multiply(lw))); l.low.updateMatrixWorld(true);
      l.foot.quaternion.copy(l.low.getWorldQuaternion(Q()).invert().multiply(Q().setFromAxisAngle(side, l.heel).multiply(l.q).multiply(l.fw))); l.foot.updateMatrixWorld(true);
      if (l.heel > 1e-4) this.turn(l.toe, Q().setFromAxisAngle(side, -l.heel)); l.up.updateMatrixWorld(true);
    }
  }
  // 止まるときの足。引きずらずに、着いている足はその場に残し、離れている方から片足ずつ踏み直す
  footwork(dt, lie, side) {
    const ch = this.ch, M = MOVE.step, go = ch.go, c = ch.cur, land = c === 'Land' ? ch.act.Land.time : 9;
    const on = go && !go.moving && !go.air && !lie && ch.speed < 1.15 && this.on > .97 && (!c || ['Wave', 'Cheer', 'Bow', 'Think', 'Stretch', 'Land', 'Sign', 'Coin', 'Snap', 'ChairDown'].includes(c)), D = V(), P = V();
    const far = [0, 0]; if (on) this.legs.forEach((l, i) => { l.plant ||= (l.last || l.A).clone(); far[i] = Math.hypot(l.A.x + go.rest.x - l.plant.x, l.A.z + go.rest.z - l.plant.z); });
    this.legs.forEach((l, i) => {
      const o = this.legs[1 - i]; l.off ||= V(); l.up2 = 0;
      if (on) {
        const swing = l.h0 > .03 && ch.speed > .25 && !(l.s >= 0), ease = (u) => u * u * u * (u * (6 * u - 15) + 10), limit = land < .34 ? .30 : M.far;
        if (!(l.s >= 0) && far[i] > limit && !(o.s >= 0 && o.s < .7) && (swing || far[i] >= far[1 - i] || o.s >= .7)) {
          l.s = 0; l.from = l.plant.clone(); l.high = clamp(far[i] / .14, .7, 1.25);
          if (swing) { l.s = .3; l.high = 0; const e = ease(.3); l.from.sub(D.copy(l.A).add(go.rest).multiplyScalar(e)).divideScalar(1 - e); }      // 振り出している途中の足は、止めずにそのまま下ろす
        }
        if (l.s >= 0) { l.s += dt / M.sec; const u = clamp(l.s, 0, 1), e = ease(u); l.plant.lerpVectors(l.from, D.copy(l.A).add(go.rest), e); l.up2 = l.high * M.lift * Math.sin(Math.PI * u) ** 1.2; l.fw.premultiply(Q().setFromAxisAngle(side, .55 * l.high * Math.sin(Math.PI * u) * (1 - u))); if (u >= 1) l.s = -1; }
        l.off.set(l.plant.x - l.A.x, 0, l.plant.z - l.A.z);
      } else if (ch.pin === 'LR'[i]) {                                  // 折り返しの踏ん張り。母指球をその場に残し、体と足だけを回す
        const b = l.toe.getWorldPosition(V()).sub(l.A0).add(l.A); l.hold ||= b.clone().add(l.off); l.off.set(l.hold.x - b.x, 0, l.hold.z - b.z); l.plant = null; l.s = -1;
      } else { l.plant = null; l.s = -1; l.off.multiplyScalar(Math.pow(.5, dt / (/^Chair/.test(c || '') ? .2 : .05))); }
      if (ch.pin !== 'LR'[i]) l.hold = null;
      l.A.x += l.off.x; l.A.z += l.off.z; l.A.y += l.up2; l.last = P.copy(l.A).clone();
    });
  }
  // 足の甲とすねの角度から背屈を求める。まっすぐ立ったときが 0
  dorsi({ shin }, toe) { return REST - Math.acos(clamp(-shin.dot(toe), -1, 1)); }
  rest(l) { return l.r0 ||= Q().setFromRotationMatrix(new THREE.Matrix4().extractRotation(this.inv(l.foot))); }
  inv(b) { const s = this.ch.skins[0].skeleton; return s.boneInverses[s.bones.indexOf(b)]; }
  // 2 本の骨で H から l.T まで届かせる回転
  solve(l, H, K, A) {
    const d = clamp(H.distanceTo(l.T), Math.abs(l.a - l.b) + .02, l.a + l.b - 1e-5), to = l.T.clone().sub(H).normalize();
    const q = Q().setFromUnitVectors(A.clone().sub(H).normalize(), to), k = K.clone().sub(H).applyQuaternion(q);                // 脚全体を目標へ向け、膝の向きは元のまま
    const pole = k.clone().addScaledVector(to, -k.dot(to)); if (pole.lengthSq() < 1e-7) pole.set(0, 0, 1).applyQuaternion(this.ch.root.quaternion); pole.normalize();
    const c = clamp((l.a * l.a + d * d - l.b * l.b) / (2 * l.a * d), -1, 1), k2 = to.clone().multiplyScalar(l.a * c).addScaledVector(pole, l.a * Math.sqrt(1 - c * c));
    const qu = Q().setFromUnitVectors(k.normalize(), k2.clone().normalize()).multiply(q), sh = A.clone().sub(K).applyQuaternion(qu).normalize(), shin = l.T.clone().sub(H).sub(k2).normalize();
    return { qu, ql: Q().setFromUnitVectors(sh, shin).multiply(qu), shin };
  }
}
