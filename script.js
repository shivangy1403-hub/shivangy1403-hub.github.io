document.documentElement.classList.add("js");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches;

/* ---------- Edit your content here ---------- */
const EMAIL = "shivangy1403@gmail.com";
const phrases = ["Python and data analysis", "machine learning models", "SQL and Tableau", "clean, animated websites"];
const marquee = ["Python", "Data Analysis", "Machine Learning", "SQL", "Tableau", "JavaScript", "HTML & CSS", "Streamlit", "Java", "C++"];
/* -------------------------------------------- */

// Headline words
const h1 = $("#headline");
h1.innerHTML = h1.textContent.trim().split(/\s+/).map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(" ");

// Marquee (list twice for a seamless loop)
$("#track").innerHTML = [...marquee, ...marquee].map((w) => `<span>${w}</span>`).join("");
$("#yr").textContent = new Date().getFullYear();

// Start after loader
let started = false;
function start() {
  if (started) return; started = true;
  document.documentElement.classList.add("ready");
  $("#loader").classList.add("done");
  setTimeout(type, reduce ? 0 : 1300);
}
addEventListener("load", () => setTimeout(start, reduce ? 0 : 1300));
setTimeout(start, 4000);

// Typewriter
let pi = 0, ci = 0, del = false;
function type() {
  const el = $("#typed"), full = phrases[pi];
  if (reduce) { el.textContent = phrases[0]; return; }
  ci += del ? -1 : 1;
  el.textContent = full.slice(0, ci);
  let wait = del ? 35 : 70;
  if (!del && ci === full.length) { del = true; wait = 1500; }
  else if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; wait = 350; }
  setTimeout(type, wait);
}

// Reveal on scroll
const revealObs = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); }
}), { threshold: 0.15 });
$$("[data-reveal]").forEach((el) => revealObs.observe(el));

// Count-up
const countObs = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  countObs.unobserve(e.target);
  const el = e.target, to = +el.dataset.to, sfx = el.dataset.suffix || "";
  if (reduce) { el.textContent = to.toLocaleString() + sfx; return; }
  const t0 = performance.now();
  (function tick(now) {
    const t = Math.min((now - t0) / 1600, 1), v = Math.round(to * (1 - Math.pow(1 - t, 3)));
    el.textContent = v.toLocaleString() + (t === 1 ? sfx : "");
    if (t < 1) requestAnimationFrame(tick);
  })(t0);
}), { threshold: 0.6 });
$$(".count").forEach((el) => countObs.observe(el));

// Scroll: progress bar, nav, timeline line
const nav = $("#nav"), bar = $("#progress"), tl = $("#timeline");
let last = 0;
function onScroll() {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  nav.classList.toggle("scrolled", y > 40);
  nav.classList.toggle("hide", y > last && y > 320 && !nav.classList.contains("open"));
  last = y;
  const r = tl.getBoundingClientRect();
  tl.style.setProperty("--p", Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height)));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Active nav link
const links = $$('.links a[href^="#"]');
const secObs = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section").forEach((s) => secObs.observe(s));

// Mobile menu
const menu = $("#menu");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "Close" : "Menu";
});
links.forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); menu.textContent = "Menu"; menu.setAttribute("aria-expanded", false); }));

// Desktop-only motion: cursor, hero parallax, tilt, magnetic buttons
if (fine && !reduce) {
  const c = $("#cursor"); let x = 0, y = 0, tx = 0, ty = 0;
  addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; c.classList.add("on"); });
  (function loop() { x += (tx - x) * 0.18; y += (ty - y) * 0.18; c.style.transform = `translate(${x}px,${y}px)`; requestAnimationFrame(loop); })();
  $$("a, button, .tilt, .cert, .chips span").forEach((el) => {
    el.addEventListener("mouseenter", () => c.classList.add("big"));
    el.addEventListener("mouseleave", () => c.classList.remove("big"));
  });

  const hero = $(".hero");
  hero.addEventListener("mousemove", (e) => {
    const mx = e.clientX / innerWidth - 0.5, my = e.clientY / innerHeight - 0.5;
    $$(".px").forEach((p) => { const d = +p.dataset.depth; p.style.transform = `translate(${mx * d}px, ${my * d}px)`; });
  });

  $$(".tilt").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${px * 6}deg) rotateX(${-py * 6}deg) translateY(-6px)`;
    });
    el.addEventListener("mouseleave", () => (el.style.transform = ""));
  });

  $$("[data-magnet]").forEach((b) => {
    b.addEventListener("mousemove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    b.addEventListener("mouseleave", () => (b.style.transform = ""));
  });
}

// Copy email
$("#copy").addEventListener("click", async () => {
  const msg = $("#copyMsg");
  try { await navigator.clipboard.writeText(EMAIL); msg.textContent = "Email copied"; }
  catch { msg.textContent = "Copy failed. Please copy it manually."; }
});
