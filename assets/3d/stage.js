// What every 3D scene shares: the canvas, lighting, the site's colors, dragging, and a loop that only
// runs while the scene is on screen and something is moving.
import * as THREE from "./vendor/three.module.min.js";
export { THREE };

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const damp = (from, to, speed, dt) => from + (to - from) * (1 - Math.exp(-speed * dt));
export const ease = (t) => t * t * (3 - 2 * t);

// A soft studio to reflect in metal and glass.
function studio(renderer) {
  const room = new THREE.Scene(), box = new THREE.BoxGeometry();
  const panel = (color, x, y, z, w, h, d) => {
    const m = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: new THREE.Color(color, color, color), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.scale.set(w, h, d); room.add(m);
  };
  panel(0.35, 0, 0, 0, 20, 20, 20);
  panel(7, 0, 9, 2, 10, 0.2, 6);
  panel(4, -9, 3, 3, 0.2, 8, 4);
  panel(3, 9, 1, 5, 0.2, 10, 2);
  panel(2, 1, 3, 9, 6, 3, 0.2);
  const gen = new THREE.PMREMGenerator(renderer), map = gen.fromScene(room, 0.03).texture;
  gen.dispose();
  return map;
}

// build({ scene, reduced }) returns:
//   size: { w, h } half-extents the camera must fit, look: camera direction, colors(c), frame(dt, s),
//   and optionally auto (moves by itself, so it gets a pause button), busy(), tap(x, y, camera, rect).
export function mount(figure, build) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const view = document.createElement("div"), canvas = document.createElement("canvas");
  view.className = "scene-view";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", figure.dataset.label || "3D illustration");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); // throws without WebGL
  view.append(canvas);
  figure.prepend(view);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(28, 1, 1, 200);
  scene.environment = studio(renderer);
  const s = { auto: !reduced, reduced, time: 0, x: 0, y: 0, dragX: 0, dragY: 0, scroll: 0 };
  const pointer = { x: 0, y: 0 };
  let visible = false, awake = 0, last = 0, raf = 0, drag = null;
  const it = build({ scene, figure, renderer, reduced, wake });

  function wake(ms = 1500) {
    awake = Math.max(awake, performance.now() + ms);
    if (visible && !raf) { last = 0; raf = requestAnimationFrame(tick); }
  }
  function tick(now) {
    raf = 0;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    step(dt);
    if (visible && (now < awake || (it.auto && s.auto) || it.busy?.())) raf = requestAnimationFrame(tick);
  }
  function step(dt) {
    if (s.auto) s.time += dt;
    s.x = damp(s.x, pointer.x, 4, dt); s.y = damp(s.y, pointer.y, 4, dt);
    if (!drag) { s.dragX = damp(s.dragX, 0, 2.5, dt); s.dragY = damp(s.dragY, 0, 2.5, dt); }
    if (!reduced) {
      const r = view.getBoundingClientRect(), mid = r.top + r.height / 2;
      const start = Math.min(innerHeight * 0.55, mid + scrollY); // 0 where the visitor first sees it
      s.scroll = damp(s.scroll, clamp((start - mid) / (innerHeight * 0.4)), 8, dt);
    }
    it.frame(dt, s, camera);
    renderer.render(scene, camera);
  }

  function resize() {
    const w = view.clientWidth, h = view.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const t = Math.tan((camera.fov * Math.PI) / 360);
    const far = Math.max(it.size.h / t, it.size.w / (t * camera.aspect));
    camera.position.copy(it.look).normalize().multiplyScalar(far).add(it.center || new THREE.Vector3());
    camera.lookAt(it.center || new THREE.Vector3());
    camera.updateProjectionMatrix();
    wake(100);
  }
  function recolor() {
    const css = getComputedStyle(document.documentElement), c = {};
    for (const k of ["bg", "panel", "panel2", "line", "text", "muted", "accent", "accent2", "gold"]) c[k] = new THREE.Color(css.getPropertyValue("--" + k).trim() || "#888");
    c.light = document.documentElement.dataset.theme === "light";
    it.colors(c);
    wake(100);
  }

  if (!reduced && matchMedia("(hover: hover)").matches) addEventListener("pointermove", (e) => {
    if (!visible) return;
    const r = view.getBoundingClientRect();
    pointer.x = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1);
    pointer.y = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1);
    wake();
  }, { passive: true });
  canvas.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, dx: s.dragX, dy: s.dragY, moved: false }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) > 6) drag.moved = true;
    s.dragX = drag.dx + dx / 160; s.dragY = drag.dy + dy / 160;
    wake();
  });
  canvas.addEventListener("pointerup", (e) => {
    if (drag && !drag.moved) it.tap?.(e.clientX, e.clientY, camera, canvas.getBoundingClientRect());
    drag = null; wake(3000);
  });
  canvas.addEventListener("pointercancel", () => { drag = null; wake(3000); });
  canvas.addEventListener("webglcontextrestored", () => wake());
  addEventListener("scroll", () => wake(800), { passive: true });

  if (it.auto && !reduced) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "theme-btn scene-pause";
    const draw = () => { b.textContent = s.auto ? "❚❚" : "▶"; b.setAttribute("aria-label", s.auto ? "Pause the animation" : "Play the animation"); };
    b.addEventListener("click", () => { s.auto = !s.auto; draw(); wake(); });
    draw(); view.append(b);
  }
  new ResizeObserver(resize).observe(view);
  new MutationObserver(recolor).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  new IntersectionObserver((es) => { visible = es.at(-1).isIntersecting; if (visible) wake(); }).observe(view);
  recolor(); resize(); step(1 / 60);
  figure.classList.add("ready");
  return { step, state: s, it };
}
