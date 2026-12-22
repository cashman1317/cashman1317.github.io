// Grand Sabrage page: 120 bottles in 10 holders. Tap a bottle to saber it, or run the whole line.
// An illustration of the event, not a model of the holders Connor built.
import { THREE, clamp, ease } from "./stage.js";

const RACKS = 10, PER = 12, N = RACKS * PER, GAP = 0.74, LEAN = (38 * Math.PI) / 180;
const FOAM = 420, STROKE = 0.36, TIP = 1.74;

export default function sabrage({ scene, figure, reduced, wake }) {
  const mat = (roughness, metalness = 0, extra) => new THREE.MeshStandardMaterial({ roughness, metalness, ...extra });
  const glass = mat(0.12, 0.15, { color: "#1d4a2c" }), foil = mat(0.32, 0.9), label = mat(0.75, 0, { color: "#f1ead8" });
  const wood = mat(0.7), blade = mat(0.16, 1, { color: "#e3e8f0" }), white = mat(0.5, 0, { color: "#fffdf4" });
  const lathe = (pts) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 28);
  const many = (geometry, material, count, shadow = true) => {
    const m = new THREE.InstancedMesh(geometry, material, count);
    m.castShadow = shadow; m.receiveShadow = shadow; m.frustumCulled = false;
    scene.add(m);
    return m;
  };

  // Where everything stands: two columns of five holders, or one column of ten on a phone.
  const phone = matchMedia("(max-width: 640px)").matches, yaw = phone ? -0.2 : -0.5;
  const tilt = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), LEAN);
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(tilt);
  const racks = Array.from({ length: RACKS }, (_, i) => phone ? new THREE.Vector3(0, 0.95, (i - 4.5) * 2 - 0.5) : new THREE.Vector3((i % 2 ? 1 : -1) * 4.9, 0.95, (Math.floor(i / 2) - 2) * 2.55 - 0.7));
  const bottles = Array.from({ length: N }, (_, i) => racks[Math.floor(i / PER)].clone().add(new THREE.Vector3(((i % PER) - (PER - 1) / 2) * GAP, 0, 0)));
  const o = new THREE.Object3D();
  const place = (mesh, i, p, q = tilt, s = 1) => { o.position.copy(p); o.quaternion.copy(q); o.scale.setScalar(s); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); mesh.instanceMatrix.needsUpdate = true; };
  const along = (p, y) => p.clone().addScaledVector(up, y);

  const bodies = many(lathe([[0, 0.04], [0.24, 0], [0.3, 0.05], [0.31, 0.2], [0.31, 0.88], [0.28, 1.05], [0.19, 1.24], [0.125, 1.4], [0.11, 1.55], [0.11, TIP], [0, TIP]]), glass, N);
  const foils = many(lathe([[0.165, 1.31], [0.135, 1.42], [0.124, 1.55], [0.124, TIP - 0.06]]), foil, N);
  const labels = many(new THREE.CylinderGeometry(0.316, 0.316, 0.42, 20, 1, true, Math.PI * 0.62, Math.PI * 0.76).translate(0, 0.52, 0), label, N, false);
  const corks = many(lathe([[0, TIP], [0.135, TIP], [0.15, TIP + 0.05], [0.125, TIP + 0.1], [0.125, TIP + 0.16], [0.165, TIP + 0.24], [0.14, TIP + 0.34], [0, TIP + 0.38]]).translate(0, -TIP, 0), foil, N);
  const heads = many(new THREE.SphereGeometry(0.15, 12, 8), white, N, false);
  bottles.forEach((p, i) => { place(bodies, i, p); place(foils, i, p); place(labels, i, p); });

  // Holders: a long trough on two pairs of legs
  const width = PER * GAP + 0.25, boards = [
    [width, 0.85, 0.07, 0, 0.35, 0.38], [width, 0.07, 0.6, 0, -0.06, 0.1], [0.07, 0.85, 0.5, -width / 2, 0.35, 0.16], [0.07, 0.85, 0.5, width / 2, 0.35, 0.16],
  ];
  for (const [w, h, d, x, y, z] of boards) { const m = many(new THREE.BoxGeometry(w, h, d).translate(x, y, z), wood, RACKS); racks.forEach((p, i) => place(m, i, p)); }
  const flat = new THREE.Quaternion();
  for (const x of [-width / 2 + 0.5, width / 2 - 0.5]) for (const [z, h] of [[-0.05, 0.95], [0.75, 1.2]]) {
    const m = many(new THREE.BoxGeometry(0.12, h, 0.12).translate(x, h / 2 - 0.95, z), wood, RACKS); racks.forEach((p, i) => place(m, i, p, flat));
  }
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.35 }));
  floor.receiveShadow = true; scene.add(floor);

  // Sabers, one per holder: blade, then guard and grip
  const curve = new THREE.Shape();
  curve.moveTo(0, -0.05); curve.quadraticCurveTo(1.1, -0.1, 2, 0.16); curve.quadraticCurveTo(1.1, 0.07, 0, 0.06);
  const blades = many(new THREE.ExtrudeGeometry(curve, { depth: 0.025, bevelEnabled: false }).translate(-1, 0, 0), blade, RACKS);
  const grips = many(new THREE.CylinderGeometry(0.055, 0.045, 0.55, 12).rotateZ(Math.PI / 2).translate(-1.3, 0, 0), foil, RACKS);
  const guards = many(new THREE.SphereGeometry(0.15, 16, 10).scale(0.4, 1, 1).translate(-1, 0, 0), foil, RACKS);

  const spray = many(new THREE.IcosahedronGeometry(0.075, 1), white, FOAM, false);
  const drops = Array.from({ length: FOAM }, () => ({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3() }));
  let nextDrop = 0;

  const sun = new THREE.DirectionalLight(0xffffff, 2.6);
  sun.position.set(-9, 16, 9); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 45 });
  scene.add(sun);

  // State
  const tops = bottles.map((p) => ({ done: false, moving: false, p: new THREE.Vector3(), v: new THREE.Vector3(), q: new THREE.Quaternion(), spin: new THREE.Vector3(), age: 0 }));
  const hands = racks.map(() => ({ queue: [], t: 0, x: 0, show: 0, from: 0 }));
  const queued = new Set();
  let done = 0;

  const bar = document.createElement("div"), button = document.createElement("button"), count = document.createElement("span");
  bar.className = "scene-bar"; button.type = "button"; button.className = "btn primary"; count.className = "scene-count";
  bar.append(button, count); figure.querySelector(".scene-view").after(bar);
  const tell = () => { count.textContent = `${done} of ${N} sabered`; button.textContent = done === N ? "Set them up again" : "Saber all 120"; button.disabled = queued.size > done && queued.size === N && done < N; };

  function reset() {
    done = 0; queued.clear();
    tops.forEach((c, i) => { Object.assign(c, { done: false, moving: false, age: 0 }); place(corks, i, along(bottles[i], TIP)); place(heads, i, bottles[i], tilt, 0); });
    hands.forEach((h) => Object.assign(h, { queue: [], t: 0 }));
    tell(); wake();
  }
  function pop(i) {
    const c = tops[i];
    if (c.done) return;
    c.done = true; done++;
    place(heads, i, along(bottles[i], TIP + 0.01));
    if (reduced) { place(corks, i, bottles[i], tilt, 0); tell(); return; }
    c.moving = true;
    c.p.copy(along(bottles[i], TIP)); c.q.copy(tilt);
    c.v.copy(up).multiplyScalar(5 + Math.random() * 2.5); c.v.x += 1 + Math.random() * 1.6; c.v.y += 2.2;
    c.spin.set(Math.random() * 14 - 7, Math.random() * 14 - 7, -8 - Math.random() * 8);
    tell();
  }
  function saber(i) {
    if (queued.has(i)) return;
    queued.add(i);
    if (reduced) pop(i); else hands[Math.floor(i / PER)].queue.push(i);
    tell(); wake();
  }
  button.addEventListener("click", () => {
    if (done === N) return reset();
    for (let i = 0; i < N; i++) saber(i);
    hands.forEach((h, r) => { h.queue.sort((a, b) => a - b); h.t = Math.min(h.t, -0.07 * r); });
  });

  const v = new THREE.Vector3(), turn = new THREE.Quaternion(), e = new THREE.Euler(), sweep = new THREE.Quaternion();
  function moveSabers(dt) {
    hands.forEach((h, r) => {
      const target = h.queue[0];
      if (target !== undefined) {
        if (h.show < 0.02) h.from = h.x = bottles[target].x - 0.7;
        h.show = Math.min(1, h.show + dt * 7);
        const was = h.t; h.t += dt / STROKE;
        if (was < 0.72 && h.t >= 0.72) pop(target);
        if (h.t >= 1) { h.queue.shift(); h.t = h.queue.length ? h.t - 1 : 0; h.from = bottles[target].x; }
      } else h.show = Math.max(0, h.show - dt * 5);
      const t = clamp(h.t), go = ease(clamp(t / 0.45)), swipe = t < 0.45 ? 1 - go : ease((t - 0.45) / 0.55);
      if (target !== undefined) h.x = h.from + (bottles[target].x - h.from) * go;
      v.copy(racks[r]).setX(h.x + 0.1).addScaledVector(up, 0.75 + swipe * 1.55);
      v.y += 0.2 + (t < 0.45 ? 0.35 * Math.sin(go * Math.PI) : 0); // lifted between bottles
      sweep.setFromEuler(e.set(0, 0, 0.25 - swipe * 0.35)).premultiply(tilt);
      for (const m of [blades, grips, guards]) place(m, r, v, sweep, ease(h.show));
    });
  }
  function moveCorks(dt) {
    tops.forEach((c, i) => {
      if (!c.done) return;
      c.age += dt;
      if (c.age < 0.35 && !reduced) for (let k = 0; k < 2; k++) if (Math.random() < 0.55) {
        const d = drops[nextDrop++ % FOAM];
        d.life = 1; d.p.copy(along(bottles[i], TIP));
        d.v.copy(up).multiplyScalar(2.2 + Math.random() * 3); d.v.x += Math.random() * 1.6 - 0.8; d.v.y += Math.random() * 1.8;
      }
      if (!c.moving) return;
      c.v.y -= 13 * dt; c.p.addScaledVector(c.v, dt);
      c.q.premultiply(turn.setFromEuler(e.set(c.spin.x * dt, c.spin.y * dt, c.spin.z * dt)));
      if (c.p.y < 0.15) {
        c.p.y = 0.15; c.v.y *= -0.35; c.v.x *= 0.55; c.v.z *= 0.55; c.spin.multiplyScalar(0.45);
        if (Math.abs(c.v.y) < 0.6) c.moving = false; // comes to rest on the floor
      }
      place(corks, i, c.p, c.q);
    });
    drops.forEach((d, i) => {
      if (d.life <= 0) { if (d.life > -1) { place(spray, i, d.p, flat, 0); d.life = -1; } return; }
      d.life -= dt * 1.7; d.v.y -= 9 * dt; d.p.addScaledVector(d.v, dt);
      place(spray, i, d.p, flat, Math.max(0, Math.sin(Math.min(1, d.life) * Math.PI)) * 1.1 + 0.05);
    });
  }

  reset(); moveSabers(0);
  const look = new THREE.Vector3(0, phone ? 0.85 : 0.62, 1), center = new THREE.Vector3(phone ? 0 : 0.4, 0.4, phone ? 0.6 : 0.8);
  return {
    size: phone ? { w: 8.3, h: 8 } : { w: 11.8, h: 6 }, look, center,
    busy: () => hands.some((h) => h.queue.length || h.show > 0) || tops.some((c) => c.moving || (c.done && c.age < 0.4)) || drops.some((d) => d.life > 0),
    colors(c) {
      foil.color.set("#e2b95f"); wood.color.set(c.light ? "#b58a5c" : "#8d6843");
      floor.material.opacity = c.light ? 0.16 : 0.45;
      scene.environmentIntensity = c.light ? 0.95 : 0.7;
    },
    tap(x, y, camera, rect) { // nearest standing bottle to the finger
      let best = 34, hit = -1;
      bottles.forEach((p, i) => {
        if (queued.has(i)) return;
        for (const h of [0.5, 1.1, 1.7]) {
          v.copy(along(p, h)); scene.localToWorld(v).project(camera);
          const d = Math.hypot(rect.left + (v.x + 1) / 2 * rect.width - x, rect.top + (1 - v.y) / 2 * rect.height - y);
          if (d < best) { best = d; hit = i; }
        }
      });
      if (hit >= 0) saber(hit);
    },
    frame(dt, s) {
      moveSabers(dt); moveCorks(dt);
      scene.rotation.y = clamp(yaw + s.x * 0.07 + s.dragX * 0.5, -1.3, 0.6);
    },
  };
}
