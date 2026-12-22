// Shared header, footer and small effects for cashman.dev.
// Edit the menu here once and every page picks it up.
(function () {
  const here = new URL(document.baseURI); // the page's own address, also inside the admin preview
  const path = here.pathname.replace(/index\.html$/, "");
  const is = p => path === p;
  const under = p => path.startsWith(p);
  // What the admin page has chosen (assets/settings.js). Anything missing keeps its default.
  const S = Object.assign({ name: "Connor Ashman", initials: "CA", place: "San Diego, CA", mode: "visitor", signIn: false, hiddenPages: [] }, window.SITE_SETTINGS);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const shown = p => !S.hiddenPages.includes(p);
  const link = (p, html) => shown(p) ? html : "";
  const cur = on => on ? 'class="on" aria-current="page"' : "";

  const header = `
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="/"><span class="mono">${esc(S.initials)}</span><span>${esc(S.name)}</span></a>
      <nav class="nav" aria-label="Main">
        <a href="/" ${cur(is("/"))}>Home</a>
        ${link("/about/", `<a href="/about/" ${cur(under("/about"))}>About Me</a>`)}
        ${link("/qualifications/", `<a href="/qualifications/" ${cur(under("/qualifications"))}>Qualifications</a>`)}
        ${link("/projects/", `<div class="dd ${under("/projects") ? "on" : ""}">
          <button aria-haspopup="true" aria-expanded="false">Projects</button>
          <div class="dd-menu">
            ${link("/projects/grand-sabrage/", `<a href="/projects/grand-sabrage/">The Grand Sabrage<small>St. Regis Aspen · 2025</small></a>`)}
            ${link("/projects/building-security/", `<a href="/projects/building-security/">Building Security &amp; Fire Safety<small>St. Regis Aspen · 2024–2025</small></a>`)}
            <a href="/projects/#featured">Professional work<small>Engineering &amp; operations</small></a>
            <a href="/projects/#code">Code on GitHub<small>Live from github.com</small></a>
          </div>
        </div>`)}
        <a href="https://www.linkedin.com/in/cashman01" target="_blank" rel="noopener">LinkedIn ↗</a>
        ${S.signIn ? `<a href="https://private.cashman.dev/">Sign in</a>` : ""}
      </nav>
      <div class="head-right">
        <button class="theme-btn" type="button" aria-label="Switch light or dark theme" title="Switch theme"></button>
        <button class="menu-btn" aria-label="Open menu" aria-expanded="false">Menu</button>
      </div>
    </div>
  </header>`;

  const footer = `
  <footer class="site-footer">
    <div class="wrap">
      <span>© ${new Date().getFullYear()} ${esc(S.name)} · ${esc(S.place)}</span>
      <span><a href="https://www.linkedin.com/in/cashman01" target="_blank" rel="noopener">LinkedIn</a> ·
        <a href="https://github.com/cashman1317" target="_blank" rel="noopener">GitHub</a></span>
    </div>
  </footer>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);

  // Pages switched off on the admin page: show a short notice, and drop links to them elsewhere.
  const main = document.querySelector("main");
  if (main.hidden) {
    main.insertAdjacentHTML("afterend", `<section class="hero"><div class="wrap"><h1>This page isn't available.</h1>
      <div class="btns"><a class="btn primary" href="/">Go to the home page</a></div></div></section>`);
    document.head.insertAdjacentHTML("beforeend", '<meta name="robots" content="noindex">');
  }
  for (const a of main.querySelectorAll("a[href]")) {
    const u = new URL(a.href);
    if (u.host !== here.host || shown(u.pathname)) continue;
    if (a.matches(".card, .btn")) a.hidden = true; else a.replaceWith(...a.childNodes);
  }

  const btn = document.querySelector(".menu-btn"), nav = document.querySelector(".nav");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  const dd = document.querySelector(".dd") || document.createElement("div"); // absent when Projects is switched off
  const ddBtn = dd.querySelector("button") || document.createElement("button");
  const setDd = open => { dd.classList.toggle("open", open); ddBtn.setAttribute("aria-expanded", open); };
  ddBtn.addEventListener("click", () => setDd(!dd.classList.contains("open")));
  document.addEventListener("click", e => { if (!dd.contains(e.target)) setDd(false); });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (dd.classList.contains("open")) { setDd(false); ddBtn.focus(); }
    if (nav.classList.contains("open")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", false); btn.focus(); }
  });

  // Light / dark theme. Follows the device setting until the visitor picks one.
  const root = document.documentElement, themeBtn = document.querySelector(".theme-btn");
  const media = window.matchMedia("(prefers-color-scheme: light)");
  const saved = () => { try { return localStorage.getItem("theme"); } catch (e) { return null; } };
  const fixed = S.mode === "light" || S.mode === "dark"; // one look for everyone, so no switch
  themeBtn.hidden = fixed;
  const apply = () => {
    const t = fixed ? S.mode : saved() || (media.matches ? "light" : "dark");
    root.dataset.theme = t;
    const bar = document.querySelector('meta[name="theme-color"]'); // the phone browser's own toolbar
    if (bar) bar.content = getComputedStyle(root).getPropertyValue("--bg").trim() || bar.content;
    themeBtn.textContent = t === "light" ? "☾" : "☀";
    themeBtn.setAttribute("aria-label", t === "light" ? "Switch to dark theme" : "Switch to light theme");
  };
  themeBtn.addEventListener("click", () => {
    try { localStorage.setItem("theme", root.dataset.theme === "light" ? "dark" : "light"); } catch (e) {}
    apply();
  });
  media.addEventListener && media.addEventListener("change", apply);
  apply();

  // Fade sections in as they scroll into view.
  const els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    els.forEach(el => io.observe(el));
  } else els.forEach(el => el.classList.add("in"));

  // 3D scenes: loaded only on pages that have one, after everything else, and just before they scroll into view.
  // If one can't run (no WebGL, data saver on), its space closes up and the page reads as before.
  const scenes = [...document.querySelectorAll("main:not([hidden]) .scene[data-scene]")];
  const drop = f => { f.hidden = true; };
  const load = async f => {
    try {
      const at = p => import(new URL("/assets/3d/" + p, document.baseURI).href);
      const [{ mount }, scene] = await Promise.all([at("stage.js"), at(f.dataset.scene + ".js")]);
      mount(f, scene.default);
    } catch (e) { console.warn("3D scene skipped:", e); drop(f); }
  };
  if (navigator.connection && navigator.connection.saveData || !("IntersectionObserver" in window)) scenes.forEach(drop);
  else if (scenes.length) {
    const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { near.unobserve(e.target); load(e.target); } }), { rootMargin: "300px" });
    const start = () => scenes.forEach(f => near.observe(f));
    if (document.readyState === "complete") start(); else addEventListener("load", start);
  }
})();
