// Building Security page: a cutaway building. One view wires up the cameras, the other checks alarms room by room.
// A made-up building: it doesn't show the resort's layout or where its cameras are.
import { THREE, clamp, ease } from "./stage.js";

const FLOORS = 3, RISE = 2.75, W = 8, D = 4.2, WALL = 0.55, HALL = 0.5;
const floorY = (f) => (f - 1) * RISE;

export default function building({ scene, figure, reduced, wake }) {
  const mat = (extra) => new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0.05, ...extra });
  const slab = mat(), wall = mat(), shell = mat({ roughness: 0.35, metalness: 0.4 }), rackMat = mat({ roughness: 0.4, metalness: 0.5 });
  const wire = new THREE.MeshBasicMaterial(), pulseMat = new THREE.MeshBasicMaterial();
  const root = new THREE.Group(); scene.add(root);
  const box = new THREE.BoxGeometry();
  const block = (w, h, d, x, y, z, material) => {
    const m = new THREE.Mesh(box, material); m.scale.set(w, h, d); m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true; root.add(m); return m;
  };

  // Floors, walls and rooms
  const rooms = [];
  for (let f = 0; f < FLOORS; f++) {
    const y = floorY(f), top = y + WALL / 2;
    block(W + 0.2, 0.14, D + 0.2, 0, y - 0.07, 0, slab);
    block(W, WALL, 0.07, 0, top, -D / 2, wall);
    block(0.07, WALL, D, -W / 2, top, 0, wall); block(0.07, WALL, D, W / 2, top, 0, wall);
    for (const side of [-1, 1]) {
      if (f === 0 && side === 1) continue; // the lobby is open at the front
      for (let i = 0; i < 4; i++) {
        const x = -W / 2 + 1 + i * 2, z = (side * (HALL + D / 2)) / 2;
        if (i) block(0.06, WALL, D / 2 - HALL, x - 1, top, z, wall);
        for (const [dx, w] of [[-0.65, 0.7], [0.65, 0.7]]) block(w, WALL, 0.06, x + dx, top, side * HALL, wall); // doorway between
        rooms.push({ f, x, z, w: 1.9, d: D / 2 - HALL - 0.1 });
      }
    }
  }
  rooms.push({ f: 0, x: -2, z: 1.3, w: 3.8, d: 1.5 }, { f: 0, x: 2, z: 1.3, w: 3.8, d: 1.5 });
  block(1.5, 0.34, 0.4, 0, floorY(0) + 0.17, 0.95, rackMat); // front desk
  block(0.5, 0.95, 0.5, -W / 2 + 0.42, floorY(0) + 0.475, -D / 2 + 0.42, rackMat); // where every cable ends

  // Room by room: a tile that lights up and a detector over it
  const detectorGeo = new THREE.CylinderGeometry(0.15, 0.12, 0.08, 24), ringGeo = new THREE.RingGeometry(0.9, 1, 48).rotateX(-Math.PI / 2);
  for (const r of rooms) {
    const glow = (geometry) => { const m = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); root.add(m); return m; };
    r.tile = glow(new THREE.PlaneGeometry(r.w, r.d).rotateX(-Math.PI / 2)); r.tile.position.set(r.x, floorY(r.f) + 0.012, r.z);
    r.ring = glow(ringGeo); r.ring.position.set(r.x, floorY(r.f) + 0.75, r.z);
    r.detector = new THREE.Mesh(detectorGeo, mat({ roughness: 0.4 })); r.detector.position.copy(r.ring.position); root.add(r.detector);
  }

  // Cameras: [floor, x, z, facing, sweep, reach, view angle]
  const trunk = [-W / 2 - 0.28, -D / 2 + 0.42];
  const cameras = [
    [0, -3.8, -0.2, 0.5, 0.3, 3.4, 0.5], [0, 3.8, -0.2, Math.PI - 0.5, 0.3, 3.4, 0.5],
    [1, -3.85, 0, 0, 0.05, 7, 0.13], [1, 3.85, 0, Math.PI, 0.05, 7, 0.13],
    [2, -3.85, 0, 0, 0.05, 7, 0.13], [2, 3.85, 0, Math.PI, 0.05, 7, 0.13],
  ].map(([f, x, z, facing, sweep, reach, angle], i) => {
    const y = floorY(f) + WALL + 0.16, g = new THREE.Group(), side = Math.sign(x);
    const bodyMesh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 0.2), shell), lens = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.1, 20).rotateZ(Math.PI / 2).translate(0.25, 0, 0), wire);
    g.add(bodyMesh, lens); g.position.set(x, y, z); root.add(g);
    // The view on the floor: solid by the camera, fading out
    const n = 24, pos = [0, 0, 0], col = [1, 1, 1, 0.75], idx = [];
    for (let k = 0; k <= n; k++) { pos.push(0, 0, 0); col.push(1, 1, 1, 0.06); if (k < n) idx.push(0, k + 2, k + 1); }
    const fanGeo = new THREE.BufferGeometry();
    fanGeo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); fanGeo.setAttribute("color", new THREE.Float32BufferAttribute(col, 4)); fanGeo.setIndex(idx);
    const fan = new THREE.Mesh(fanGeo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
    fan.position.set(x, floorY(f) + 0.02 + i * 0.002, z); fan.frustumCulled = false; root.add(fan);
    const front = f ? HALL : D / 2, aim = (yaw) => { // each ray stops at the walls
      for (let k = 0; k <= n; k++) {
        const a = yaw - angle + (2 * angle * k) / n, dx = Math.cos(a), dz = Math.sin(a);
        const l = Math.min(reach, (dx > 0 ? W / 2 - x : -W / 2 - x) / dx, (dz > 0 ? front - z : -HALL - z) / (dz || 1e-6));
        fanGeo.attributes.position.setXYZ(k + 1, dx * l, 0, dz * l);
      }
      fanGeo.attributes.position.needsUpdate = true;
    };
    // Its cable: rack, up the riser, along the back, then across to the camera
    const back = -D / 2 - 0.16, ry = floorY(0) + 0.8, cy = y, out = side * (W / 2 + 0.16);
    const path = [[-W / 2 + 0.2, ry, trunk[1]], [trunk[0], ry, trunk[1]], [trunk[0], cy, trunk[1]],
      ...(side < 0 ? [[trunk[0], cy, z]] : [[trunk[0], cy, back], [out, cy, back], [out, cy, z]]), [x, cy, z]].map((p) => new THREE.Vector3(...p));
    let length = 0;
    const segments = path.slice(1).map((to, k) => {
      const from = path[k], len = from.distanceTo(to), m = new THREE.Mesh(box, wire), s = { from, to, len, start: length, m, dir: to.clone().sub(from).normalize() };
      length += len; root.add(m); return s;
    });
    const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), pulseMat); root.add(pulse);
    return { g, fan, aim, facing, sweep, segments, length, pulse, at: i * 0.7 };
  });

  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(6, 11, 9); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.normalBias = 0.03; key.shadow.bias = -0.0008;
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 35 });
  scene.add(key);

  // The two views
  const bar = document.createElement("div"); bar.className = "scene-bar"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "What the building shows");
  let mode = "cameras", clock = reduced ? 60 : 0, fade = { cameras: 1, alarms: 0 };
  for (const [id, text] of [["cameras", "Cameras"], ["alarms", "Fire alarms"]]) {
    const b = document.createElement("button"); b.type = "button"; b.className = "btn"; b.textContent = text; b.setAttribute("aria-pressed", id === mode);
    b.addEventListener("click", () => { mode = id; clock = reduced ? 60 : 0; for (const x of bar.children) x.setAttribute("aria-pressed", x === b); wake(9000); });
    bar.append(b);
  }
  figure.querySelector(".scene-view").after(bar);

  const palette = {}, SPEED = 11, STEP = 0.42, v = new THREE.Vector3();
  function drawCable(cam, reach) {
    for (const { from, dir, len, start, m } of cam.segments) {
      const l = clamp(reach - start, 0, len); m.visible = l > 0.001; if (!m.visible) continue;
      m.position.copy(from).addScaledVector(dir, l / 2);
      m.scale.set(Math.abs(dir.x) * l + 0.055, Math.abs(dir.y) * l + 0.055, Math.abs(dir.z) * l + 0.055);
    }
  }
  function onCable(cam, d) { const s = cam.segments.findLast((x) => x.start <= d) || cam.segments[0]; return v.copy(s.from).addScaledVector(s.dir, Math.min(s.len, d - s.start)); }

  return {
    auto: true, size: { w: 5.5, h: 5.35 }, look: new THREE.Vector3(0, 0.72, 1), center: new THREE.Vector3(0, 0, 0),
    colors(c) {
      Object.assign(palette, c);
      slab.color.copy(c.light ? new THREE.Color("#b9c5d6") : c.panel2.clone().lerp(c.muted, 0.12));
      wall.color.copy(c.light ? new THREE.Color("#e6ebf3") : c.panel2.clone().lerp(c.muted, 0.5));
      shell.color.set(c.light ? "#3b4458" : "#eef2f8"); rackMat.color.copy(c.accent2);
      wire.color.copy(c.accent); pulseMat.color.copy(c.light ? c.accent2 : c.text);
      for (const cam of cameras) cam.fan.material.color.copy(c.accent);
      for (const r of rooms) r.detector.material.color.set("#f4f6fa");
      scene.environmentIntensity = c.light ? 0.8 : 0.65;
    },
    frame(dt, s) {
      const moving = s.auto || (!reduced && clock < 9); // a view that was just picked still plays out while paused
      if (moving) clock += dt;
      for (const k in fade) fade[k] = reduced ? +(k === mode) : clamp(fade[k] + (k === mode ? dt : -dt) * 3);
      cameras.forEach((cam, i) => {
        const run = mode === "cameras" ? clock - cam.at : 60, reach = clamp(run * SPEED, 0, cam.length), on = ease(clamp((run * SPEED - cam.length) / 5));
        drawCable(cam, reach);
        const yaw = cam.facing + Math.sin(s.time * 0.7 + i * 1.3) * cam.sweep;
        cam.g.rotation.y = -yaw; cam.aim(yaw);
        cam.fan.material.opacity = on * fade.cameras * 0.8; cam.fan.visible = cam.fan.material.opacity > 0.01;
        cam.pulse.visible = on > 0.5 && fade.cameras > 0.5 && !reduced;
        if (cam.pulse.visible) cam.pulse.position.copy(onCable(cam, cam.length - ((s.time * 3.2 + i * 2.1) % cam.length))); // pictures travel back to the rack
      });
      const lap = rooms.length * STEP + 3, t = reduced ? 1e3 : clock % lap;
      rooms.forEach((r, i) => {
        const age = t - 0.3 - i * STEP, checking = age > 0 && age < STEP * 1.6, checked = age >= STEP * 1.6;
        r.tile.material.color.copy(checking ? palette.gold : palette.accent);
        r.tile.material.opacity = fade.alarms * (checking ? 0.75 : checked ? 0.32 : 0);
        r.tile.visible = r.tile.material.opacity > 0.01;
        r.detector.visible = fade.alarms > 0.02; r.detector.scale.setScalar(Math.max(0.01, fade.alarms));
        r.detector.material.emissive.copy(checking ? palette.gold : palette.accent);
        r.detector.material.emissiveIntensity = checking ? 1.6 : checked ? 0.7 : 0;
        const p = clamp(age / (STEP * 1.6)); r.ring.visible = checking && fade.alarms > 0.5;
        r.ring.material.color.copy(palette.gold); r.ring.material.opacity = 1 - p; r.ring.scale.setScalar(0.15 + p * 0.75);
      });
      root.rotation.y = -0.5 + s.x * 0.16 + s.dragX * 0.8 + Math.sin(s.time * 0.25) * 0.05;
      root.rotation.x = clamp(s.dragY * 0.3, -0.3, 0.4);
    },
  };
}
