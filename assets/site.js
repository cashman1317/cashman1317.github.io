// Shared header, footer and small effects for cashman.dev.
// Edit the menu here once and every page picks it up.
(function () {
  const path = location.pathname.replace(/index\.html$/, "");
  const is = p => path === p;
  const under = p => path.startsWith(p);
  const cur = on => on ? 'class="on" aria-current="page"' : "";

  const header = `
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="/"><span class="mono">CA</span><span>Connor Ashman</span></a>
      <nav class="nav" aria-label="Main">
        <a href="/" ${cur(is("/"))}>Home</a>
        <a href="/about/" ${cur(under("/about"))}>About Me</a>
        <a href="/qualifications/" ${cur(under("/qualifications"))}>Qualifications</a>
        <div class="dd ${under("/projects") ? "on" : ""}">
          <button aria-haspopup="true" aria-expanded="false">Projects</button>
          <div class="dd-menu">
            <a href="/projects/grand-sabrage/">The Grand Sabrage<small>St. Regis Aspen · 2025</small></a>
            <a href="/projects/#featured">Professional work<small>Engineering &amp; operations</small></a>
            <a href="/projects/#code">Code on GitHub<small>Live from github.com</small></a>
            <hr>
            <a href="/projects/highschool/">High School<small>Where it all started · 2014–2018</small></a>
          </div>
        </div>
        <a href="https://www.linkedin.com/in/cashman01" target="_blank" rel="noopener">LinkedIn ↗</a>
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
      <span>© ${new Date().getFullYear()} Connor Ashman · San Diego, CA</span>
      <span><a href="https://www.linkedin.com/in/cashman01" target="_blank" rel="noopener">LinkedIn</a> ·
        <a href="https://github.com/cashman1317" target="_blank" rel="noopener">GitHub</a></span>
    </div>
  </footer>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);

  const btn = document.querySelector(".menu-btn"), nav = document.querySelector(".nav");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  const dd = document.querySelector(".dd"), ddBtn = dd.querySelector("button");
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
  const apply = () => {
    const t = saved() || (media.matches ? "light" : "dark");
    root.dataset.theme = t;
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
})();
