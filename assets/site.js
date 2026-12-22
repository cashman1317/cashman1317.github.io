// Shared header, footer and small effects for connorashman.com.
// Edit the menu here once and every page picks it up.
(function () {
  const path = location.pathname.replace(/index\.html$/, "");
  const is = p => path === p;
  const under = p => path.startsWith(p);

  const header = `
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="/"><span class="mono">CA</span><span>Connor Ashman</span></a>
      <button class="menu-btn" aria-label="Open menu" aria-expanded="false">Menu</button>
      <nav class="nav" aria-label="Main">
        <a href="/" class="${is("/") ? "on" : ""}">Home</a>
        <a href="/about/" class="${under("/about") ? "on" : ""}">About Me</a>
        <a href="/qualifications/" class="${under("/qualifications") ? "on" : ""}">Qualifications</a>
        <div class="dd ${under("/projects") ? "on" : ""}">
          <button aria-haspopup="true">Projects</button>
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
  const dd = document.querySelector(".dd");
  dd.querySelector("button").addEventListener("click", () => dd.classList.toggle("open"));
  document.addEventListener("click", e => { if (!dd.contains(e.target)) dd.classList.remove("open"); });

  // Fade sections in as they scroll into view.
  const els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    els.forEach(el => io.observe(el));
  } else els.forEach(el => el.classList.add("in"));
})();
