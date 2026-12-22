// Home page: a planetary gear set. The teeth are real involute profiles and the speeds follow the tooth
// counts, so everything meshes. Scrolling pulls it apart into an exploded view.
import { THREE, damp, ease } from "./stage.js";

const M = 0.1, SUN = 24, PLANET = 18, RING = SUN + 2 * PLANET, DEPTH = 0.55, COUNT = 3;
const PRESSURE = (20 * Math.PI) / 180, inv = (a) => Math.tan(a) - a;

// Tooth outline. inside = true gives the ring's inward teeth.
function outline(z, inside) {
  const r = (z * M) / 2, base = r * Math.cos(PRESSURE), pts = [];
  const lo = r - (inside ? 0.95 : 1.2) * M, hi = r + (inside ? 1.2 : 0.95) * M;
  const half = (rho) => {
    const i = inv(Math.acos(Math.min(1, base / Math.max(rho, base))));
    return Math.PI / (2 * z) - 0.004 / r + (inside ? 1 : -1) * (i - inv(PRESSURE));
  };
  const steps = 6, at = (rho, a) => pts.push(new THREE.Vector2(rho * Math.cos(a), rho * Math.sin(a)));
  for (let k = 0; k < z; k++) {
    const mid = (k / z) * Math.PI * 2;
    const rho = (i) => (inside ? hi + ((lo - hi) * i) / steps : lo + ((hi - lo) * i) / steps);
    for (let i = 0; i <= steps; i++) at(rho(i), mid - half(rho(i)));
    for (let i = steps; i >= 0; i--) at(rho(i), mid + half(rho(i)));
  }
  return pts;
}
const hole = (shape, r, x = 0, y = 0) => { const p = new THREE.Path(); p.absarc(x, y, r, 0, Math.PI * 2, true); shape.holes.push(p); };
const extrude = (shape, depth, bevel = 0.02, curveSegments = 40) => new THREE.ExtrudeGeometry(shape, { depth: depth - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments }).translate(0, 0, bevel - depth / 2);
const rod = (r, len, z = 0) => new THREE.CylinderGeometry(r, r, len, 40).rotateX(Math.PI / 2).translate(0, 0, z);

export default function gears({ scene, reduced }) {
  const metal = (roughness, metalness = 0.85) => new THREE.MeshStandardMaterial({ roughness, metalness });
  const steel = metal(0.3), dark = metal(0.42), accent = metal(0.28, 0.55), second = metal(0.32, 0.55), brass = metal(0.25);
  const root = new THREE.Group();
  scene.add(root);
  const add = (parent, geometry, material) => { const m = new THREE.Mesh(geometry, material); parent.add(m); return m; };

  // Ring (stays still)
  const ring = new THREE.Group(), body = new THREE.Shape(), R = (RING * M) / 2 + 0.5;
  body.absarc(0, 0, R, 0, Math.PI * 2, false);
  body.holes.push(new THREE.Path(outline(RING, true).reverse()));
  for (let i = 0; i < 12; i++) hole(body, 0.075, (R - 0.19) * Math.cos((i / 6) * Math.PI), (R - 0.19) * Math.sin((i / 6) * Math.PI));
  add(ring, extrude(body, DEPTH, 0.03, 96), dark);
  for (let i = 0; i < 12; i += 2) add(ring, new THREE.CylinderGeometry(0.12, 0.12, 0.1, 6).rotateX(Math.PI / 2).translate((R - 0.19) * Math.cos((i / 6) * Math.PI), (R - 0.19) * Math.sin((i / 6) * Math.PI), DEPTH / 2 + 0.05), brass);

  // Sun and its shaft
  const sun = new THREE.Group(), s = new THREE.Shape(outline(SUN));
  hole(s, 0.4);
  add(sun, extrude(s, DEPTH), accent);
  add(sun, rod(0.4, 1.25, 0.28), steel);
  add(sun, rod(0.56, 0.14, DEPTH / 2 + 0.05), accent);
  add(sun, new THREE.BoxGeometry(0.12, 0.2, 0.7).translate(0, 0.36, 0.55), brass);

  // Planets
  const planets = [], p = new THREE.Shape(outline(PLANET));
  hole(p, 0.42);
  const planetGeo = extrude(p, DEPTH), race = new THREE.Shape();
  race.absarc(0, 0, 0.42, 0, Math.PI * 2, false); hole(race, 0.27);
  const raceGeo = extrude(race, DEPTH + 0.06, 0.03);
  const orbit = ((SUN + PLANET) * M) / 2;
  const planetSet = new THREE.Group();
  for (let i = 0; i < COUNT; i++) {
    const g = new THREE.Group(), phi = (i / COUNT) * Math.PI * 2;
    add(g, planetGeo, steel); add(g, raceGeo, brass);
    g.userData = { phi, offset: phi + Math.PI - (Math.PI - phi * SUN) / PLANET };
    planets.push(g); planetSet.add(g);
  }

  // Carrier, with a pin for each planet
  const carrier = new THREE.Group(), arm = new THREE.Shape();
  for (let i = 0; i <= 90; i++) {
    const a = (i / 90) * Math.PI * 2, r = 1.95 + 0.72 * Math.cos(a * COUNT);
    arm[i ? "lineTo" : "moveTo"](r * Math.cos(a), r * Math.sin(a));
  }
  for (let i = 0; i < COUNT; i++) { const a = ((i + 0.5) / COUNT) * Math.PI * 2; hole(arm, 0.24, 0.85 * Math.cos(a), 0.85 * Math.sin(a)); }
  add(carrier, extrude(arm, 0.26, 0.04), second).position.z = -DEPTH / 2 - 0.2;
  add(carrier, rod(0.45, 0.9, -DEPTH / 2 - 0.75), steel);
  for (const { userData: { phi } } of planets) add(carrier, rod(0.26, DEPTH + 0.4, 0.02).translate(orbit * Math.cos(phi), orbit * Math.sin(phi), 0), steel);

  root.add(ring, sun, planetSet, carrier);
  const key = new THREE.DirectionalLight(0xffffff, 2); key.position.set(-4, 6, 8); scene.add(key);

  let turn = 0, apart = reduced ? 0 : 1; // it starts apart and comes together
  return {
    auto: true, size: { w: 4.15, h: 4.15 }, look: new THREE.Vector3(0, 0, 1),
    colors(c) {
      accent.color.copy(c.accent); second.color.copy(c.accent2);
      brass.color.set(c.light ? "#d9a441" : "#e5c07b");
      steel.color.set(c.light ? "#c9d0da" : "#eef2f9");
      dark.color.set(c.light ? "#8d97a8" : "#59637a");
      scene.environmentIntensity = c.light ? 1.15 : 0.95;
    },
    frame(dt, st) {
      if (st.auto) turn += dt * 0.55;
      const a = turn + st.dragX * 1.5, c = (a * SUN) / (SUN + RING);
      sun.rotation.z = a;
      carrier.rotation.z = c;
      for (const g of planets) {
        const { phi, offset } = g.userData;
        g.position.set(orbit * Math.cos(phi + c), orbit * Math.sin(phi + c), 0);
        g.rotation.z = offset + c - ((a - c) * SUN) / PLANET;
      }
      apart = damp(apart, st.scroll, 2.6, dt);
      const e = ease(Math.min(1, apart));
      sun.position.z = 2.5 * e; planetSet.position.z = 1.1 * e; ring.position.z = -0.35 * e; carrier.position.z = -2 * e;
      root.scale.setScalar(1 - 0.2 * e);
      root.rotation.set(0.34 + st.y * 0.12 + st.dragY * 0.5, -0.55 - 0.3 * e + st.x * 0.2 + st.dragX * 0.35, 0);
    },
  };
}
