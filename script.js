/* ==========================================================================
   Jigyasu — Portfolio scripts
   Edit the DATA blocks (ACHIEVEMENTS, NAV, SKILLS) to change content.
   ========================================================================== */

/* ---------- 1. theme: set before first paint to avoid a flash ---------- */
(function () {
  const KEY = "jigyasu-portfolio-theme";
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  const system = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = saved || system;
  document.documentElement.classList.add("js");
  window.__themeKey = KEY;
})();

/* ---------- 2. content data ---------- */
const NAV = [
  { href: "index.html", label: "Home", long: "Home", note: "Start here" },
  { href: "about.html", label: "About", long: "About", note: "Who I am" },
  { href: "work.html", label: "Work", long: "Work & Leadership", note: "Projects, roles" },
  { href: "achievements.html", label: "Achievements", long: "Achievements", note: "Certificates" },
  { href: "contact.html", label: "Contact", long: "Contact", note: "Say hello" },
];

const SKILLS = [
  "Python", "JavaScript", "SQL", "C/C++", "LLMs", "RAG", "Semantic Search",
  "TensorFlow", "Keras", "MediaPipe", "FastAPI", "PostgreSQL", "PostGIS",
  "ChromaDB", "pgvector", "Next.js", "Git & GitHub", "VS Code",
];

const LINKS = {
  email: "jigyasukashyap70@gmail.com",
  github: "https://github.com/Jigyasu14",
  linkedin: "https://www.linkedin.com/in/jigyasu-kashyap-286913316/",
  resume: "Others/Resume(Updated).pdf",
};

/* Replace null values once the exact repository and project URLs are available.
   Keeping them null avoids inventing links. */
const PROJECT_LINKS = {
  agentops: null,
  thermal: null,
  preploom: null,
  cses: { github: null, website: null },
};

/* Semester-wise values are intentionally left pending until official marks are provided.
   Update the sgpa field only with manually verified academic data. */
const SEMESTERS = [
  { semester: 1, sgpa: 7.65 },
  { semester: 2, sgpa: 7.92 },
  { semester: 3, sgpa: 7.50 },
  { semester: 4, sgpa: 7.46 },
  { semester: 5, sgpa: 7.77 },
  { semester: 6, sgpa: 8.02 },
  { semester: 7, sgpa: null },
  { semester: 8, sgpa: null },
];

/* To add a certificate: copy one item, change the text, drop the image into Certificates/.
   image / file may be null if you have none. */
const ACHIEVEMENTS = [
  { cat: "courses", title: "OCI Certified Generative AI Professional", org: "Oracle", date: "September 2025",
    desc: "Oracle University certification in generative AI, including embeddings and vector search concepts.",
    image: "Certificates/Certificate3.jpg", file: "Certificates/Certificate3.jpg" },
  { cat: "courses", title: "Keras ML Models on Google Cloud", org: "Google Cloud", date: "January 2026",
    desc: "Certification covering machine-learning model development with Keras on Google Cloud.",
    image: null, file: null },
  { cat: "courses", title: "Database Management Systems (DBMS) SQL", org: "DBMS SQL", date: "March 2025",
    desc: "Coursework and certification in database management systems and SQL.",
    image: "Certificates/Certificate2.PNG", file: "Certificates/Certificate2.pdf" },
  { cat: "courses", title: "Career Essentials in Software Engineering", org: "Microsoft", date: "July 2024",
    desc: "Comprehensive overview of software development fundamentals — coding best practices, collaboration tools, and career readiness in the tech industry.",
    image: "Certificates/Certificate1.PNG", file: "Certificates/Certificate1.pdf" },

  { cat: "internships", title: "Research Internship — NIT Delhi", org: "National Institute of Technology, Delhi", date: "June – July 2026",
    desc: "Benchmarked classical, Retinex-based, GAN-based, zero-reference and diffusion-based low-light image enhancement methods. Evaluated SRIE, LIME, RetinexNet, EnlightenGAN, Zero-DCE and Zero-DCE++ using PSNR, SSIM, LPIPS, NIQE, model size and inference performance under Dr. Arjun Singh Rawat.",
    image: null, file: "Certificates/NIT Delhi.pdf" },
  { cat: "internships", title: "Research Internship — IKSHMA Centre, IIT Mandi", org: "IIT Mandi", date: "June – July 2025",
    desc: "Built transformer-based multilingual semantic search using embeddings, vector databases and similarity retrieval. Implemented embedding storage and retrieval pipelines with Transformers.js and Supabase under Dr. Jyotirajan Beuria.",
    image: "Certificates/IIT Training.jpg", file: "Certificates/IIT Training.jpg" },
  { cat: "internships", title: "Data Science & Business Analytics Workshop", org: "IIT Mandi", date: "1 day · 2025",
    desc: "Intensive workshop covering data analysis techniques, business intelligence, and real-world applications of data science and analytics.",
    image: "Certificates/IIT Workshop.png", file: "Certificates/IIT Workshop.png" },
  { cat: "internships", title: "Artificial Intelligence & Machine Learning Workshop", org: "IIT Mandi", date: "2 days · 2026",
    desc: "Hands-on workshop focused on Artificial Intelligence and Machine Learning, covering core concepts, real-world applications, model building, and practical implementation using modern AI tools and techniques.",
    image: "Certificates/AI ML Workshop.png", file: "Certificates/AI ML Workshop.png" },

  { cat: "extra", title: "Won the Volleyball Match at JNGEC Sundernagar Sports Day 2024", org: "JNGEC Sundernagar", date: "2024",
    desc: "Won the volleyball match at JNGEC Sundernagar Sports Day 2024, showcasing teamwork and athletic prowess.",
    image: "Certificates/Sports.png", file: "Certificates/Sports.png" },
  { cat: "extra", title: "Secured 2nd Rank in BRC Talent Search 2019–2020", org: "BRC Institute Nahan", date: "2019 – 2020",
    desc: "Achieved 2nd rank in the BRC Talent Search, a competitive examination that tests students on various subjects, demonstrating academic excellence and strong problem-solving skills.",
    image: "Certificates/BRC.png", file: "Certificates/BRC.png" },
  { cat: "extra", title: "XPECTO — AI/ML Workshop Participant & Campus Ambassador", org: "IIT Mandi", date: "2026",
    desc: "Participated in the XPECTO 2026 AI/ML workshop and served as a campus ambassador for JNGEC at the IIT Mandi event.",
    image: "Certificates/XPECTO Participation.png", file: "Certificates/XPECTO Participation.png" },

  { cat: "positions", title: "Member of Electoral Literacy Club, JNGEC Sundernagar", org: "JNGEC Sundernagar", date: "2025",
    desc: "Worked as a member of the Electoral Literacy Club at JNGEC Sundernagar, contributing to initiatives that promote voter awareness and democratic participation among students.",
    image: "Certificates/ELC .png", file: "Certificates/ELC .png" },
  { cat: "positions", title: "Member of Computer Science Engineering Club, JNGEC Sundernagar", org: "JNGEC Sundernagar", date: "2025",
    desc: "Worked as a member of the Computer Science Engineering Club at JNGEC Sundernagar, engaging in activities that foster technical skills, collaboration, and innovation among computer science students.",
    image: "Certificates/CSE Club.png", file: "Certificates/CSE Club.png" },
  { cat: "positions", title: "Public Relations Club Secretary for TWASK 2025", org: "JNGEC Sundernagar", date: "2025",
    desc: "Worked as the Public Relations Club Secretary for TWASK 2025, managing communications and promoting the event to the student body.",
    image: "Certificates/PR_ Twask.png", file: "Certificates/PR_ Twask.png" },
  { cat: "positions", title: "Technical Secretary, CSE Society, JNGEC Sundernagar", org: "JNGEC Sundernagar", date: "2026",
    desc: "Led technical events, coordinated technical execution and developed the official CSE Society website. Contributed to Engineering Week 2026 and technical activities for the department.",
    image: "Certificates/CSES .png", file: "Certificates/CSES .png" },
  { cat: "positions", title: "Training & Placement Representative", org: "CSE (AI & ML), JNGEC Sundernagar", date: "2024 – 2026",
    desc: "Coordinated placement updates, interview preparation and communication between students and relevant placement stakeholders while supporting placement-related student activities.",
    image: null, file: null },
  { cat: "positions", title: "Campus Ambassador for JNGEC Sundernagar at XPECTO IIT Mandi 2026", org: "IIT Mandi", date: "2026",
    desc: "Worked as a Campus Ambassador for JNGEC Sundernagar at XPECTO IIT Mandi 2026, representing the college and promoting the event to encourage student participation and engagement.",
    image: "Certificates/CA Xpecto.png", file: "Certificates/CA Xpecto.png" },
];

const CATS = {
  all: { label: "All", icon: "fa-layer-group" },
  courses: { label: "Certifications", icon: "fa-certificate" },
  internships: { label: "Internships & workshops", icon: "fa-flask" },
  extra: { label: "Extra-curricular", icon: "fa-trophy" },
  positions: { label: "Responsibilities", icon: "fa-user-tie" },
};

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const enc = (p) => encodeURI(p);

/* ---------- missing images: fail gracefully, never show a broken icon ---------- */
function handleBroken(img) {
  const type = img.dataset.fallback;
  if (!type || img.dataset.handled) return;
  img.dataset.handled = "1";
  const p = img.parentElement;
  if (type === "hide") { img.style.display = "none"; }
  else if (type === "noimg") { p.classList.add("no-img"); }
  else if (type === "ph") {
    p.dataset.empty = "1";
    img.remove();
    p.insertAdjacentHTML("beforeend", `<div class="ph"><i class="fas fa-camera" aria-hidden="true"></i><span>${esc(p.dataset.hint || "Photo coming soon")}</span></div>`);
  } else if (type === "text") {
    img.remove();
    p.insertAdjacentHTML("beforeend", `<div class="ph-text">${esc(img.alt || "")}</div>`);
  }
}
document.addEventListener("error", (e) => { if (e.target instanceof HTMLImageElement) handleBroken(e.target); }, true);

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page || "home";

  $$("img[data-fallback]").forEach((img) => { if (img.complete && img.naturalWidth === 0) handleBroken(img); });

  buildChrome(page);
  initTheme();
  initNav();
  if (page === "about") initAcademic();
  initReveal();
  initSplit();
  initTopo();
  initHero();
  initMarquee();
  if (page === "achievements") initAchievements();
  if (page === "work") initWork();
  if (page === "contact") initContact();
  initLightbox();
});

/* ==========================================================================
   Header / footer (written once, shared by every page)
   ========================================================================== */
function buildChrome(page) {
  const here = (n) => n.href === page + ".html" || (page === "home" && n.href === "index.html");
  const links = NAV.map((n) => `<a href="${n.href}" ${here(n) ? 'class="active" aria-current="page"' : ""}>${n.label}</a>`).join("");
  const mlinks = NAV.map((n, i) => `<a class="m-link ${here(n) ? "active" : ""}" style="--i:${i}" href="${n.href}">${n.long}<small>${n.note}</small></a>`).join("");

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="nav-shell">
      <a href="index.html" class="logo" aria-label="Jigyasu — home"><span class="logo-mark" aria-hidden="true"></span>Jigyasu</a>
      <nav aria-label="Main"><div class="nav-links">${links}<span class="nav-indicator" aria-hidden="true"></span></div></nav>
      <div class="nav-actions">
        <button class="theme-toggle" type="button" aria-label="Switch colour theme"><i class="fas fa-moon t-moon" aria-hidden="true"></i><i class="fas fa-sun t-sun" aria-hidden="true"></i></button>
        <button class="burger" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
      </div>
      <div class="progress" aria-hidden="true"></div>
    </div>`;
  const menu = document.createElement("div");
  menu.className = "mobile-menu";
  menu.id = "mobileMenu";
  menu.innerHTML = `${mlinks}<div class="m-foot">
    <a class="btn btn-round" href="${LINKS.github}" target="_blank" rel="noopener" aria-label="GitHub"><i class="fab fa-github"></i></a>
    <a class="btn btn-round" href="${LINKS.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
    <a class="btn btn-round" href="mailto:${LINKS.email}" aria-label="Email"><i class="fas fa-envelope"></i></a></div>`;
  document.body.prepend(menu);
  document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap">
      <div class="footer-cta">
        <div class="footer-blob" aria-hidden="true"></div><div class="footer-blob b2" aria-hidden="true"></div>
        <h2>Got an idea or an opening? Let’s talk.</h2>
        <div class="btn-row">
          <a class="btn btn-solid" href="contact.html">Send a message <i class="fas fa-arrow-right go"></i></a>
          <a class="btn btn-line" href="mailto:${LINKS.email}"><i class="fas fa-envelope"></i> ${LINKS.email}</a>
        </div>
      </div>
      <div class="footer-cols">
        <div>
          <a href="index.html" class="logo"><span class="logo-mark" aria-hidden="true"></span>Jigyasu</a>
          <p>B.Tech CSE (AI &amp; ML) student building intelligent systems, from Sundernagar, Himachal Pradesh.</p>
        </div>
        <div><h5>Pages</h5><ul>
          <li><a href="index.html">Home</a></li><li><a href="about.html">About</a></li>
          <li><a href="work.html">Work &amp; Leadership</a></li><li><a href="achievements.html">Achievements</a></li><li><a href="contact.html">Contact</a></li></ul></div>
        <div><h5>Work</h5><ul>
          <li><a href="work.html#projects">Projects</a></li><li><a href="work.html#tp-coordinator">Training &amp; Placement</a></li>
          <li><a href="work.html#cse-society">Technical Secretary, CSE Society</a></li>
          <li><a href="${LINKS.resume}" target="_blank" rel="noopener">Resume (PDF)</a></li></ul></div>
        <div><h5>Connect</h5>
          <div class="socials">
            <a class="btn btn-round" href="${LINKS.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
            <a class="btn btn-round" href="${LINKS.github}" target="_blank" rel="noopener" aria-label="GitHub"><i class="fab fa-github"></i></a>
            <a class="btn btn-round" href="mailto:${LINKS.email}" aria-label="Email"><i class="fas fa-envelope"></i></a>
          </div>
          <p>Sundernagar, Mandi<br>Himachal Pradesh, India</p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} Jigyasu. All rights reserved.</span>
        <a class="to-top" href="#top">Back to top <span><i class="fas fa-arrow-up"></i></span></a>
      </div>
    </div>`;
  document.body.append(footer);
}

/* ---------- theme toggle (circular wipe where supported) ---------- */
function initTheme() {
  const btn = $(".theme-toggle");
  const apply = (t) => {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem(window.__themeKey, t); } catch (e) {}
    btn.setAttribute("aria-pressed", String(t === "dark"));
  };
  btn.setAttribute("aria-pressed", String(document.documentElement.dataset.theme === "dark"));
  btn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    const r = btn.getBoundingClientRect();
    document.documentElement.style.setProperty("--tx", r.left + r.width / 2 + "px");
    document.documentElement.style.setProperty("--ty", r.top + r.height / 2 + "px");
    if (document.startViewTransition && !reduceMotion) document.startViewTransition(() => apply(next));
    else apply(next);
  });
}

/* ---------- nav: sliding pill, hide on scroll, progress, mobile menu ---------- */
function initNav() {
  const header = $(".site-header");
  const links = $$(".nav-links a");
  const ind = $(".nav-indicator");
  const wrap = $(".nav-links");
  const active = () => links.find((a) => a.classList.contains("active"));
  const moveTo = (a) => {
    links.forEach((l) => l.classList.toggle("is-on", l === a));
    if (!a) { ind.style.opacity = 0; return; }
    ind.style.opacity = 1;
    ind.style.width = a.offsetWidth + "px";
    ind.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  links.forEach((a) => { a.addEventListener("mouseenter", () => moveTo(a)); a.addEventListener("focus", () => moveTo(a)); });
  wrap.addEventListener("mouseleave", () => moveTo(active()));
  wrap.addEventListener("focusout", () => moveTo(active()));
  window.addEventListener("resize", () => moveTo(active()));
  // place without animating on load, then let it slide
  ind.style.transition = "none"; moveTo(active()); requestAnimationFrame(() => requestAnimationFrame(() => (ind.style.transition = "")));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { ind.style.transition = "none"; moveTo(active()); requestAnimationFrame(() => (ind.style.transition = "")); });

  const bar = $(".progress");
  let last = 0, ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty("--p", max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
    header.classList.toggle("scrolled", y > 30);
    if (!document.body.classList.contains("menu-open")) {
      if (y > last + 6 && y > 220) header.classList.add("hide");
      else if (y < last - 6 || y < 120) header.classList.remove("hide");
    }
    last = y; ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const burger = $(".burger");
  const setMenu = (open) => {
    header.classList.toggle("menu-open", open);
    document.body.classList.toggle("menu-open", open);
    document.body.classList.toggle("no-scroll", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    header.classList.remove("hide");
  };
  burger.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  $$("#mobileMenu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", () => { if (innerWidth > 880) setMenu(false); });
  // the mobile overlay sits under the header (z-index 90 < 100), and menu-open classes live on <body> + header
  document.body.classList.contains("menu-open");
}

/* ---------- reveal on scroll ---------- */
function initReveal() {
  const items = $$(".reveal, .timeline");
  if (!("IntersectionObserver" in window) || reduceMotion) { items.forEach((i) => i.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  items.forEach((i) => io.observe(i));
}

/* ---------- headline letters rise one by one (the page-load moment) ---------- */
function initSplit() {
  $$("[data-split]").forEach((el) => {
    const text = el.dataset.split || el.textContent.trim();
    el.setAttribute("aria-label", text);
    el.classList.add("split");
    let i = 0;
    el.innerHTML = text.split(" ").map((word) =>
      `<span class="w" aria-hidden="true">${[...word].map((ch) => `<span class="l" style="--i:${i++}">${esc(ch)}</span>`).join("")}</span>`
    ).join(" ");
  });
}

/* ---------- topographic contour lines (hills of Mandi) ---------- */
function initTopo() {
  $$(".topo").forEach((host) => {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 1000 800");
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.setAttribute("aria-hidden", "true");
    const clusters = [
      { cx: 730, cy: 360, n: 13, step: 46, seed: 0 },
      { cx: 170, cy: 650, n: 8, step: 40, seed: 2.3 },
    ];
    const paths = [];
    clusters.forEach((c) => { for (let k = 1; k <= c.n; k++) { const p = document.createElementNS(NS, "path"); svg.appendChild(p); paths.push({ p, c, k }); } });
    host.prepend(svg);
    const PTS = 84;
    const draw = (t) => {
      paths.forEach(({ p, c, k }) => {
        let d = "";
        for (let i = 0; i <= PTS; i++) {
          const a = (i / PTS) * Math.PI * 2;
          const wob = 1 + 0.16 * Math.sin(3 * a + t * 0.45 + c.seed + k * 0.22) + 0.09 * Math.sin(5 * a - t * 0.35 + k * 0.4 + c.seed) + 0.05 * Math.sin(8 * a + t * 0.25 + k);
          const r = k * c.step * wob;
          d += (i ? "L" : "M") + (c.cx + Math.cos(a) * r * 1.25).toFixed(1) + " " + (c.cy + Math.sin(a) * r).toFixed(1);
        }
        p.setAttribute("d", d + "Z");
      });
    };
    draw(0);
    if (reduceMotion) return;
    let raf = 0, visible = true, t0 = performance.now(), lastDraw = 0;
    const loop = (now) => {
      if (visible && !document.hidden && now - lastDraw > 40) { draw((now - t0) / 1000); lastDraw = now; }
      raf = requestAnimationFrame(loop);
    };
    if ("IntersectionObserver" in window) new IntersectionObserver((en) => { visible = en[0].isIntersecting; }).observe(host);
    raf = requestAnimationFrame(loop);
    // gentle parallax with the cursor
    window.addEventListener("pointermove", (e) => {
      const x = (e.clientX / innerWidth - 0.5) * -30, y = (e.clientY / innerHeight - 0.5) * -22;
      svg.style.transform = `translate(${x}px, ${y}px)`;
    }, { passive: true });
  });
}

/* ---------- hero: floating chips follow the cursor ---------- */
function initHero() {
  const hero = $(".hero");
  const portrait = $(".hero .portrait");
  if (!hero || !portrait || reduceMotion) return;
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    portrait.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    portrait.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  }, { passive: true });
  hero.addEventListener("pointerleave", () => { portrait.style.setProperty("--mx", 0); portrait.style.setProperty("--my", 0); });
}

/* ---------- skills marquee ---------- */
function initMarquee() {
  const track = $("#skillsTrack");
  if (!track) return;
  const chips = [...SKILLS, ...SKILLS].map((s) => `<div class="skill-chip">${esc(s)}</div>`).join("");
  track.innerHTML = chips;
}

function initAcademic() {
  const grid = $("#semesterGrid");
  if (!grid) return;
  grid.innerHTML = SEMESTERS.map((item) => `
    <article class="semester-card reveal">
      <span>Semester ${item.semester}</span>
      <strong>${item.sgpa === null ? "Pending" : esc(String(item.sgpa))}</strong>
      <small>SGPA</small>
    </article>`).join("");
}

/* ==========================================================================
   ACHIEVEMENTS — filter + popup
   ========================================================================== */
function initAchievements() {
  const bar = $("#filters"), grid = $("#certGrid");
  let current = "all", list = [], openIdx = -1, lastFocus = null;

  bar.innerHTML = Object.entries(CATS).map(([k, v]) => {
    const n = k === "all" ? ACHIEVEMENTS.length : ACHIEVEMENTS.filter((a) => a.cat === k).length;
    return `<button class="filter ${k === "all" ? "active" : ""}" data-cat="${k}" type="button"><i class="fas ${v.icon}" aria-hidden="true"></i>${v.label}<span class="count">${n}</span></button>`;
  }).join("");

  const render = () => {
    list = ACHIEVEMENTS.filter((a) => current === "all" || a.cat === current);
    grid.innerHTML = list.map((a, i) => `
      <button class="cert" type="button" style="--i:${i}" data-i="${i}" aria-haspopup="dialog" aria-label="Open details: ${esc(a.title)}">
        <div class="cert-thumb">${a.image ? `<img src="${enc(a.image)}" alt="" loading="lazy" data-fallback="noimg">` : ""}<span class="cert-zoom"><i class="fas fa-expand" aria-hidden="true"></i></span></div>
        <div class="cert-body">
          <span class="cert-cat">${CATS[a.cat].label}</span>
          <h3>${esc(a.title)}</h3>
          <div class="cert-meta"><span><i class="fas fa-building" aria-hidden="true"></i>${esc(a.org)}</span><span><i class="far fa-calendar" aria-hidden="true"></i>${esc(a.date)}</span></div>
        </div>
      </button>`).join("");
    $$(".cert-thumb", grid).forEach((t, i) => { if (!list[i].image) t.classList.add("no-img"); });
  };
  render();

  bar.addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    current = b.dataset.cat;
    $$(".filter", bar).forEach((f) => f.classList.toggle("active", f === b));
    render();
  });

  /* ----- popup ----- */
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true"); modal.setAttribute("aria-label", "Achievement details");
  modal.innerHTML = `
    <div class="modal-backdrop"></div>
    <div class="modal-card">
      <button class="modal-close" type="button" aria-label="Close"><i class="fas fa-xmark"></i></button>
      <div class="modal-media" title="Click to zoom"><img alt=""></div>
      <div class="modal-info m-stagger">
        <span class="cert-cat" style="--k:0"></span>
        <h3 style="--k:1"></h3>
        <div class="m-line" style="--k:2"></div>
        <p style="--k:3"></p>
        <div class="btn-row" style="--k:4"></div>
        <div class="modal-nav" style="--k:5">
          <button class="btn btn-round prev" type="button" aria-label="Previous"><i class="fas fa-arrow-left"></i></button>
          <span class="muted pos" style="font-weight:600"></span>
          <button class="btn btn-round next" type="button" aria-label="Next"><i class="fas fa-arrow-right"></i></button>
        </div>
      </div>
    </div>`;
  document.body.append(modal);
  const card = $(".modal-card", modal), media = $(".modal-media", modal), mimg = $("img", media);

  const fill = (i) => {
    openIdx = (i + list.length) % list.length;
    const a = list[openIdx];
    media.classList.remove("zoomed", "no-img");
    mimg.onload = () => media.classList.remove("no-img");
    mimg.onerror = () => media.classList.add("no-img");
    if (a.image) { mimg.removeAttribute("src"); mimg.src = enc(a.image); mimg.alt = a.title; } else { mimg.removeAttribute("src"); media.classList.add("no-img"); }
    $(".cert-cat", modal).textContent = CATS[a.cat].label;
    $("h3", modal).textContent = a.title;
    $(".m-line", modal).innerHTML = `<span><i class="fas fa-building"></i>${esc(a.org)}</span><span><i class="far fa-calendar"></i>${esc(a.date)}</span>`;
    $("p", modal).textContent = a.desc;
    $(".btn-row", modal).innerHTML = a.file ? `<a class="btn btn-solid" href="${enc(a.file)}" target="_blank" rel="noopener"><i class="fas fa-up-right-from-square"></i> View original</a>` : "";
    $(".pos", modal).textContent = `${openIdx + 1} of ${list.length}`;
    // replay the staggered entrance
    const info = $(".modal-info", modal); info.classList.remove("m-stagger"); void info.offsetWidth; info.classList.add("m-stagger");
  };
  const open = (i, from) => {
    lastFocus = document.activeElement;
    fill(i);
    if (from) {
      const r = from.getBoundingClientRect();
      const w = Math.min(980, innerWidth - 32), h = Math.min(card.offsetHeight || 520, innerHeight * 0.92);
      card.style.setProperty("--ox", r.left + r.width / 2 - (innerWidth - w) / 2 + "px");
      card.style.setProperty("--oy", r.top + r.height / 2 - (innerHeight - h) / 2 + "px");
    }
    modal.classList.add("open"); document.body.classList.add("no-scroll");
    setTimeout(() => $(".modal-close", modal).focus(), 50);
  };
  const close = () => {
    modal.classList.remove("open");
    if (!document.body.classList.contains("menu-open")) document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  grid.addEventListener("click", (e) => { const c = e.target.closest(".cert"); if (c) open(+c.dataset.i, c); });
  $(".modal-backdrop", modal).addEventListener("click", close);
  $(".modal-close", modal).addEventListener("click", close);
  $(".prev", modal).addEventListener("click", () => fill(openIdx - 1));
  $(".next", modal).addEventListener("click", () => fill(openIdx + 1));
  media.addEventListener("click", (e) => {
    if (media.classList.contains("no-img")) return;
    const r = media.getBoundingClientRect();
    media.style.setProperty("--zx", ((e.clientX - r.left) / r.width) * 100 + "%");
    media.style.setProperty("--zy", ((e.clientY - r.top) / r.height) * 100 + "%");
    media.classList.toggle("zoomed");
  });
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") fill(openIdx - 1);
    if (e.key === "ArrowRight") fill(openIdx + 1);
    if (e.key === "Tab") { // keep focus inside the dialog
      const f = $$("button, a[href]", modal).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    }
  });
  let sx = 0;
  card.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  card.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 70) fill(openIdx + (dx < 0 ? 1 : -1)); }, { passive: true });
}

/* ==========================================================================
   WORK page — scroll spy for the sub-nav
   ========================================================================== */
function initWork() {
  const links = $$(".subnav a");
  const secs = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  $$("[data-project-repo]").forEach((el) => {
    const key = el.dataset.projectRepo;
    const url = key === "cses" ? PROJECT_LINKS.cses.github : PROJECT_LINKS[key];
    if (url) { el.href = url; el.hidden = false; }
  });
  $$("[data-project-demo]").forEach((el) => {
    const url = PROJECT_LINKS.cses.website;
    if (url) { el.href = url; el.hidden = false; }
  });
  if (!secs.length || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  secs.forEach((s) => io.observe(s));
}

/* ==========================================================================
   Photo lightbox (project + gallery photos)
   ========================================================================== */
function initLightbox() {
  const groups = $$("[data-lightbox]");
  if (!groups.length) return;
  const lb = document.createElement("div");
  lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Photo viewer");
  lb.innerHTML = `<button class="lb-btn lb-close" type="button" aria-label="Close"><i class="fas fa-xmark"></i></button>
    <button class="lb-btn lb-prev" type="button" aria-label="Previous photo"><i class="fas fa-chevron-left"></i></button>
    <figure><img alt=""><figcaption></figcaption></figure>
    <button class="lb-btn lb-next" type="button" aria-label="Next photo"><i class="fas fa-chevron-right"></i></button>`;
  document.body.append(lb);
  const img = $("img", lb), cap = $("figcaption", lb);
  let items = [], idx = 0;
  const show = (i) => {
    idx = (i + items.length) % items.length;
    const it = items[idx], im = $("img", it);
    img.src = im.currentSrc || im.src; img.alt = im.alt;
    cap.textContent = (it.dataset.caption || im.alt || "");
    const multi = items.length > 1;
    $(".lb-prev", lb).style.display = $(".lb-next", lb).style.display = multi ? "" : "none";
  };
  const close = () => { lb.classList.remove("open"); document.body.classList.remove("no-scroll"); };
  groups.forEach((g) => g.addEventListener("click", (e) => {
    const it = e.target.closest("[data-photo]"); if (!it || it.dataset.empty) return;
    items = $$("[data-photo]", g).filter((x) => !x.dataset.empty);
    show(items.indexOf(it)); lb.classList.add("open"); document.body.classList.add("no-scroll");
    $(".lb-close", lb).focus();
  }));
  $(".lb-close", lb).addEventListener("click", close);
  $(".lb-prev", lb).addEventListener("click", (e) => { e.stopPropagation(); show(idx - 1); });
  $(".lb-next", lb).addEventListener("click", (e) => { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1);
  });
}

/* ==========================================================================
   Contact form (Formspree)
   ========================================================================== */
function initContact() {
  const form = $("#contactForm"); if (!form) return;
  const btn = $("#submitBtn"), ok = $("#formSuccess"), err = $("#formError");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    err.style.display = "none";
    btn.classList.add("loading");
    btn.innerHTML = '<i class="fas fa-circle-notch"></i> Sending…';
    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error("status " + res.status);
      ok.classList.add("show"); form.reset();
    } catch (x) {
      err.textContent = "The message didn’t send. Check your connection and try again, or email " + LINKS.email + " directly.";
      err.style.display = "block";
    } finally {
      btn.classList.remove("loading");
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send message';
    }
  });
  $("#again").addEventListener("click", () => ok.classList.remove("show"));
}