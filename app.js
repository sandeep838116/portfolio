(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------- Static Data */
  const GITHUB_USERS = ["sandeep838116"];

  const PROFILE = {
    name: "Sandeep Kumar",
    role: "Aspiring AI / ML Engineer",
    roles: [
      "AI / ML Engineer in the making",
      "Deep Learning Explorer",
      "Data Science Enthusiast",
      "Full-Stack Builder",
    ],
    tagline:
      "I build intelligent systems from first principles — from the mathematics " +
      "behind the models to the apps that put them in people's hands.",
    about: [
      "I'm currently on a focused journey into AI and Machine Learning engineering. " +
      "I started out building full-stack web apps with the MERN stack, and that " +
      "curiosity about how software thinks led me straight into data and machine learning.",
      "Today I spend my time going deep on the foundations — Linear Algebra, Calculus, " +
      "Probability and Optimization — and turning that theory into code: NumPy and Pandas " +
      "workflows, end-to-end data science projects, deep-learning experiments and " +
      "ML apps deployed with Streamlit.",
      "I believe the best engineers understand both the model and the product, so I " +
      "keep sharpening my DSA and software skills alongside the ML stack.",
    ],
    location: "India",
    avatar: "https://avatars.githubusercontent.com/u/146322615?v=4",
    links: {
      linkedin: "https://www.linkedin.com/in/sandeep-kumar-9a6001293/",
      github: "https://github.com/sandeep838116",
    },
    currently: [
      "100 Days of Deep Learning",
      "Mathematics for Machine Learning",
      "Deep-ML problem solving",
      "DSA in C++",
    ],
  };

  const SKILLS = [
    {
      group: "AI & Machine Learning",
      icon: "brain",
      items: ["Machine Learning", "Deep Learning", "Neural Networks", "Scikit-learn",
              "Model Evaluation", "Feature Engineering", "LLM Apps"],
    },
    {
      group: "Data Science",
      icon: "chart",
      items: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "EDA",
              "Data Preprocessing", "Streamlit", "Jupyter"],
    },
    {
      group: "Mathematics",
      icon: "sigma",
      items: ["Linear Algebra", "Calculus", "Probability", "Statistics", "Optimization"],
    },
    {
      group: "Languages",
      icon: "code",
      items: ["Python", "C++", "JavaScript", "SQL", "HTML / CSS"],
    },
    {
      group: "Web & Backend",
      icon: "layers",
      items: ["FastAPI", "React", "Node.js", "Express", "MongoDB", "REST APIs", "JWT Auth"],
    },
    {
      group: "Tools",
      icon: "tool",
      items: ["Git", "GitHub", "VS Code", "Google Colab", "Linux"],
    },
  ];

  const TIMELINE = [
    {
      period: "2023",
      title: "Started the journey",
      text: "Created my first GitHub account and began learning programming fundamentals.",
    },
    {
      period: "2025",
      title: "Full-stack web development",
      text: "Built MERN-stack apps — a real-time collaborative code editor, a JWT-secured task " +
            "manager and QuickGPT, an AI chat app — all deployed live on Vercel.",
    },
    {
      period: "Early 2026",
      title: "Into data & ML apps",
      text: "Shipped data-analysis dashboards (IPL analytics), an AI interview-prep assistant " +
            "and a lung-cancer detection app with Streamlit.",
    },
    {
      period: "Mid 2026",
      title: "Foundations, properly",
      text: "Went deep on Python, NumPy, Pandas, DSA in C++ and the mathematics of ML — " +
            "Linear Algebra, Calculus, Probability and Optimization.",
    },
    {
      period: "Now",
      title: "Deep learning",
      text: "Working through 100 days of deep learning, Deep-ML challenges and end-to-end " +
            "data-science projects on the path to becoming an AI/ML Engineer.",
    },
  ];

  const PROJECTS_BASE = [
    {
      repo: "sandeep838116/lung-cancer-detection",
      title: "Lung Cancer Detection",
      description: "A machine-learning application that predicts lung-cancer risk from patient " +
                   "data, wrapped in an interactive Streamlit interface.",
      category: "ai",
      tags: ["Python", "Scikit-learn", "Streamlit"],
      featured: true,
    },
    {
      repo: "sandeep838116/Interview_Prep_AI",
      title: "Interview Prep AI",
      description: "An AI-powered interview preparation assistant that generates questions and " +
                   "helps candidates practise for technical interviews.",
      category: "ai",
      tags: ["JavaScript", "LLM", "React"],
      featured: true,
      homepage: "https://interview-prep-ai-backend-zeta.vercel.app",
    },
    {
      repo: "sandeep838116/deep-learning",
      title: "100 Days of Deep Learning",
      description: "Daily notebooks covering neural networks from the ground up — perceptrons, " +
                   "backprop, optimizers, CNNs and beyond.",
      category: "ai",
      tags: ["Python", "Deep Learning", "Jupyter"],
      featured: true,
    },
    {
      repo: "sandeep838116/mathematics",
      title: "Mathematics for AI / ML",
      description: "A guide and code collection bridging Linear Algebra, Calculus, Probability and " +
                   "Optimization with practical ML implementations.",
      category: "foundations",
      tags: ["Linear Algebra", "Calculus", "Probability"],
      featured: false,
    },
    {
      repo: "sandeep838116/Data-science-projects",
      title: "Data Science Projects",
      description: "End-to-end data science work: preprocessing, exploratory analysis, predictive " +
                   "modelling and model deployment.",
      category: "data",
      tags: ["Pandas", "ML", "Deployment"],
      featured: true,
    },
    {
      repo: "sandeep838116/QuickGpt",
      title: "QuickGPT",
      description: "A fast, ChatGPT-style conversational AI web app with a clean chat interface.",
      category: "ai",
      tags: ["JavaScript", "AI", "Web"],
      featured: true,
      homepage: "https://quick-gpt-server-gamma.vercel.app",
    },
    {
      repo: "sandeep838116/deep-ml",
      title: "Deep-ML Practice",
      description: "My solutions, labs and progress on Deep-ML — implementing ML algorithms " +
                   "from scratch in Python.",
      category: "ai",
      tags: ["Python", "NumPy", "Algorithms"],
      featured: false,
    },
    {
      repo: "sandeep838116/Streamlit-IPL-Data-Analysis",
      title: "IPL Data Analysis",
      description: "Interactive Streamlit dashboard exploring IPL cricket statistics — teams, " +
                   "players and match trends.",
      category: "data",
      tags: ["Python", "Streamlit", "EDA"],
      featured: false,
    },
    {
      repo: "sandeep838116/Data-Analysis",
      title: "Data Analysis Portfolio",
      description: "Real-world dataset analyses with Pandas, NumPy, Matplotlib and Seaborn — from " +
                   "cleaning to insight generation.",
      category: "data",
      tags: ["Jupyter", "Pandas", "EDA"],
      featured: false,
    },
    {
      repo: "sandeep838116/Pandas",
      title: "Pandas Mastery",
      description: "A foundational guide to data manipulation in Python, from basic to advanced " +
                   "Pandas operations.",
      category: "data",
      tags: ["Python", "Pandas"],
      featured: false,
    },
    {
      repo: "sandeep838116/Numpy",
      title: "NumPy Mastery",
      description: "Structured notes, core array operations, vectorization techniques and practical " +
                   "exercises.",
      category: "data",
      tags: ["Python", "NumPy", "Vectorization"],
      featured: false,
    },
    {
      repo: "sandeep838116/mathematics_practice",
      title: "Mathematics Practice",
      description: "Beginner-friendly mathematics problems that build coding logic and mathematical " +
                   "intuition.",
      category: "foundations",
      tags: ["Python", "Math"],
      featured: false,
    },
    {
      repo: "sandeep838116/Python",
      title: "Python Fundamentals",
      description: "Quick-revision notes and snippets on core Python, OOP and data structures.",
      category: "foundations",
      tags: ["Python", "OOP"],
      featured: false,
    },
    {
      repo: "sandeep838116/DSA",
      title: "DSA in C++",
      description: "Data structures and algorithms solutions in C++ with a focus on time and space " +
                   "complexity — for interviews and competitive programming.",
      category: "foundations",
      tags: ["C++", "DSA", "Algorithms"],
      featured: false,
    },
    {
      repo: "sandeep838116/cpp-fundamentals",
      title: "C++ Fundamentals",
      description: "Curated C++ fundamentals problems with clean, well-structured solutions.",
      category: "foundations",
      tags: ["C++"],
      featured: false,
    },
    {
      repo: "sandeep838116/Code-editor",
      title: "Live Code Editor",
      description: "Real-time collaborative code editor with live sharing, syntax highlighting, " +
                   "multi-language support and file management.",
      category: "web",
      tags: ["React", "Node.js", "WebSockets"],
      featured: false,
    },
    {
      repo: "sandeep838116/Task-Manager",
      title: "Task Manager",
      description: "MERN-stack task manager with JWT authentication, full CRUD and a responsive UI.",
      category: "web",
      tags: ["MongoDB", "Express", "React", "Node.js"],
      featured: true,
      homepage: "https://task-manager-fawn-eight.vercel.app",
    },
  ];

  const ICONS = {
    brain: '<path d="M9.5 2a2.5 2.5 0 0 0-2.5 2.5v.1A3 3 0 0 0 4.5 8a3 3 0 0 0-.5 5.5A3 3 0 0 0 7 18a2.5 2.5 0 0 0 5 .5V4.5A2.5 2.5 0 0 0 9.5 2zM14.5 2A2.5 2.5 0 0 1 17 4.5v.1A3 3 0 0 1 19.5 8a3 3 0 0 1 .5 5.5A3 3 0 0 1 17 18a2.5 2.5 0 0 1-5 .5"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    sigma: '<path d="M18 7V4H6l6 8-6 8h12v-3"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
  };
  const GH = '<svg viewBox="0 0 24 24" class="fill"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>';
  const EXT = '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  const STAR = '<svg viewBox="0 0 24 24"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1z"/></svg>';
  const CAT = { ai: "AI / ML", data: "Data", foundations: "Foundations", web: "Web" };
  const CAT_ICON = { ai: "brain", data: "chart", foundations: "sigma", web: "layers" };
  // Optional: paste a Formspree / Getform endpoint here to receive contact messages by email.
  const FORM_ENDPOINT = "";

  /* ---------------------------------------------------------- Theme */
  const root = document.documentElement;
  const metaTheme = $('meta[name="theme-color"]');
  const syncMeta = () => metaTheme && metaTheme.setAttribute("content", root.dataset.theme === "light" ? "#ffffff" : "#000000");
  syncMeta();
  $("#themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
    syncMeta();
  });

  /* ---------------------------------------------------------- Nav / mobile menu */
  const body = document.body, links = $("#navLinks"), menuBtn = $("#menuBtn");
  const setMenu = open => {
    body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  menuBtn.addEventListener("click", e => { e.stopPropagation(); setMenu(!body.classList.contains("menu-open")); });
  links.addEventListener("click", e => e.target.closest("a") && setMenu(false));
  document.addEventListener("click", e => { if (body.classList.contains("menu-open") && !e.target.closest(".nav")) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  matchMedia("(min-width: 961px)").addEventListener("change", e => e.matches && setMenu(false));

  /* ---------------------------------------------------------- Reveal */
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  const observe = (scope = document) => $$(".reveal:not(.in)", scope).forEach(el => io.observe(el));
  observe();

  // active nav link
  const navIO = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) $$(".nav-links a").forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => navIO.observe(s));

  /* ---------------------------------------------------------- Pointer FX (rAF-throttled) */
  const glow = $(".cursor-glow"), bar = $(".progress"), tilt = $(".tilt");
  const navWrap = $("#navWrap"), fab = $("#fabTop");
  let mx = -600, my = -600, ticking = false;
  const frame = () => {
    glow.style.transform = `translate3d(${mx - 260}px, ${my - 260}px, 0)`;
    if (tilt && innerWidth > 960) {
      const r = tilt.getBoundingClientRect();
      const dx = (mx - (r.left + r.width / 2)) / innerWidth, dy = (my - (r.top + r.height / 2)) / innerHeight;
      tilt.style.transform = `rotateY(${dx * 12}deg) rotateX(${-dy * 12}deg)`;
    }
    ticking = false;
  };
  if (!reduced && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    addEventListener("pointermove", e => {
      mx = e.clientX; my = e.clientY;
      const card = e.target.closest?.(".card");
      if (card) { const r = card.getBoundingClientRect(); card.style.setProperty("--mx", e.clientX - r.left + "px"); card.style.setProperty("--my", e.clientY - r.top + "px"); }
      if (!ticking) { ticking = true; requestAnimationFrame(frame); }
    }, { passive: true });
  }

  /* ---------------------------------------------------------- Scroll FX (rAF-throttled) */
  let scrollTick = false, footerVisible = false;
  new IntersectionObserver(([e]) => { footerVisible = e.isIntersecting; onScroll(); }).observe($(".footer"));
  const onScroll = () => {
    const h = document.documentElement, y = h.scrollTop || body.scrollTop;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    navWrap.classList.toggle("scrolled", y > 24);
    fab.classList.toggle("show", y > innerHeight * 0.9 && !footerVisible);
    scrollTick = false;
  };
  addEventListener("scroll", () => { if (!scrollTick) { scrollTick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll, { passive: true });
  onScroll();

  // pause marquee when off-screen (saves CPU/battery)
  const marqueeWrap = $("#marqueeWrap");
  if (marqueeWrap) new IntersectionObserver(([e]) => marqueeWrap.classList.toggle("paused", !e.isIntersecting)).observe(marqueeWrap);

  /* ---------------------------------------------------------- Typed text */
  function typeLoop(words) {
    const el = $("#typed");
    if (reduced || !words.length) return;
    let w = 0, i = words[0].length, del = true;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      el.textContent = word.slice(0, i);
      let delay = del ? 35 : 70;
      if (!del && i === word.length) { del = true; delay = 1800; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; delay = 300; }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 2200);
  }

  /* ---------------------------------------------------------- Count up */
  function countUp(el, to, suffix = "") {
    if (reduced || !to) { el.textContent = to + suffix; return; }
    const start = performance.now(), dur = 1200;
    const step = t => {
      const p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const timeAgo = iso => {
    if (!iso) return "";
    const d = (Date.now() - new Date(iso)) / 864e5;
    if (d < 1) return "today"; if (d < 30) return Math.floor(d) + "d ago";
    if (d < 365) return Math.floor(d / 30) + "mo ago"; return Math.floor(d / 365) + "y ago";
  };

  /* ---------------------------------------------------------- Profile */
  function renderProfile() {
    $("#tagline").textContent = PROFILE.tagline;
    $("#aboutText").innerHTML = PROFILE.about.map(p => `<p>${esc(p)}</p>`).join("");
    $("#currently").innerHTML = PROFILE.currently.map(c => `<li>${esc(c)}</li>`).join("");
    typeLoop(PROFILE.roles);

    $("#skillsGrid").innerHTML = SKILLS.map(s => `
      <div class="glass card skill reveal">
        <div class="skill-icon"><svg viewBox="0 0 24 24">${ICONS[s.icon] || ICONS.code}</svg></div>
        <h3>${esc(s.group)}</h3>
        <div class="tags">${s.items.map(i => `<span class="tag">${esc(i)}</span>`).join("")}</div>
      </div>`).join("");

    const words = SKILLS.flatMap(s => s.items).slice(0, 16);
    const strip = words.map(w => `<span>${esc(w)}</span>`).join("");
    $("#marquee").innerHTML = strip + strip;

    $("#timeline").innerHTML = TIMELINE.map(t => `
      <div class="glass card t-item reveal">
        <span class="t-period">${esc(t.period)}</span>
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.text)}</p>
      </div>`).join("");
    observe();
  }
  renderProfile();

  /* ---------------------------------------------------------- GitHub Live Fetch (cached 1h in localStorage) */
  const CACHE_KEY = "gh_portfolio_cache_v1";
  const CACHE_TTL = 60 * 60 * 1000;

  async function fetchGitHub() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.data && Date.now() - parsed.ts < CACHE_TTL) {
          return parsed.data;
        }
      }
    } catch {}

    try {
      const reqs = [];
      for (const user of GITHUB_USERS) {
        reqs.push(fetch(`https://api.github.com/users/${user}`));
        reqs.push(fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`));
      }
      const responses = await Promise.all(reqs);
      for (const r of responses) {
        if (!r.ok) throw new Error(r.status);
      }
      const jsons = await Promise.all(responses.map(r => r.json()));

      const accounts = [];
      const repos = {};
      for (let i = 0; i < GITHUB_USERS.length; i++) {
        const info = jsons[i * 2];
        const userRepos = jsons[i * 2 + 1];
        const langCounts = {};
        for (const r of userRepos) {
          if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1;
        }
        const topLangs = Object.entries(langCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([lang]) => lang);

        const sortedRecent = [...userRepos]
          .sort((a, b) => (b.pushed_at || "").localeCompare(a.pushed_at || ""))
          .slice(0, 5)
          .map(r => ({
            name: r.name,
            url: r.html_url,
            language: r.language,
            updated: r.updated_at,
          }));

        accounts.push({
          login: info.login,
          name: info.name || PROFILE.name,
          avatar: info.avatar_url,
          url: info.html_url,
          public_repos: info.public_repos,
          followers: info.followers,
          stars: userRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
          languages: topLangs,
          since: (info.created_at || "").slice(0, 4),
          demos: userRepos.filter(r => r.homepage).length,
          recent: sortedRecent,
        });

        for (const r of userRepos) {
          repos[r.full_name.toLowerCase()] = {
            stars: r.stargazers_count,
            forks: r.forks_count,
            language: r.language,
            updated: r.updated_at,
            homepage: r.homepage || null,
          };
        }
      }

      const data = { accounts, repos, live: true };
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
      } catch {}
      return data;
    } catch {
      return {
        accounts: GITHUB_USERS.map(u => ({
          login: u,
          name: PROFILE.name,
          avatar: PROFILE.avatar,
          url: `https://github.com/${u}`,
          public_repos: PROJECTS_BASE.length,
          followers: null,
          stars: 0,
          languages: ["Python", "Jupyter Notebook", "JavaScript", "C++"],
          since: "2023",
          demos: PROJECTS_BASE.filter(p => p.homepage).length,
          recent: [],
        })),
        repos: {},
        live: false,
      };
    }
  }

  /* ---------------------------------------------------------- Projects & GitHub Sections */
  let projects = [];
  let currentFilter = "featured";
  const grid = $("#projectsGrid");

  const filterList = (filter) => filter === "all" ? projects : filter === "featured" ? projects.filter(p => p.featured)
    : filter === "live" ? projects.filter(p => p.homepage) : projects.filter(p => p.category === filter);

  function updateFilterCounts() {
    $$("#filters button").forEach(b => {
      const n = filterList(b.dataset.filter).length;
      let c = $(".count", b);
      if (!c) { c = document.createElement("span"); c.className = "count"; b.appendChild(c); }
      c.textContent = n;
      b.hidden = n === 0 && b.dataset.filter !== "all";
    });
  }

  function renderProjects(filter) {
    currentFilter = filter;
    const list = [...filterList(filter)].sort((a, b) => !!b.homepage - !!a.homepage);
    grid.innerHTML = list.map((p, i) => `
      <article class="glass card project" style="animation-delay:${Math.min(i, 8) * 45}ms">
        <div class="project-top">
          <div class="project-id">
            <span class="project-icon"><svg viewBox="0 0 24 24">${ICONS[CAT_ICON[p.category]] || ICONS.code}</svg></span>
            <span class="project-cat">${CAT[p.category] || p.category}</span>
          </div>
          ${p.homepage ? `<span class="live-badge"><span class="dot"></span>Live</span>` : ""}
        </div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        <div class="tags">${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="project-actions">
          ${p.homepage ? `<a class="pbtn pbtn-solid" href="${esc(p.homepage)}" target="_blank" rel="noopener" aria-label="Live demo of ${esc(p.title)}">${EXT} Live demo</a>` : ""}
          <a class="pbtn" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="Source code of ${esc(p.title)}">${GH} Code</a>
          <span class="pmeta">${p.stars ? STAR + p.stars + " · " : ""}${timeAgo(p.updated)}</span>
        </div>
      </article>`).join("") || `<p class="empty">Nothing here yet.</p>`;
  }

  $("#filters").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#filters button").forEach(x => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", String(x === b)); });
    b.scrollIntoView({ block: "nearest", inline: "center", behavior: reduced ? "auto" : "smooth" });
    renderProjects(b.dataset.filter);
  });

  fetchGitHub().then(gh => {
    projects = PROJECTS_BASE.map(p => {
      const live = gh.repos[p.repo.toLowerCase()] || {};
      return {
        ...p,
        url: `https://github.com/${p.repo}`,
        stars: live.stars ?? 0,
        forks: live.forks ?? 0,
        language: live.language ?? null,
        updated: live.updated ?? null,
        homepage: live.homepage !== undefined ? live.homepage : (p.homepage || null),
      };
    });
    updateFilterCounts();
    renderProjects(currentFilter);

    const accounts = gh.accounts;
    const totalRepos = accounts.reduce((s, a) => s + (a.public_repos || 0), 0) || PROJECTS_BASE.length;
    const demos = projects.filter(p => p.homepage).length;
    const allLangs = [...new Set(accounts.flatMap(a => a.languages || []))].sort();

    countUp($("#statRepos"), totalRepos, "");
    countUp($("#statDemos"), demos, "");
    countUp($("#statLangs"), Math.max(allLangs.length, 5), "+");

    $("#ghGrid").innerHTML = accounts.map(a => `
      <div class="glass card gh-card reveal">
        <div class="gh-main">
          <div class="gh-head">
            <img src="${esc(a.avatar)}" alt="" width="60" height="60" loading="lazy" />
            <div><h3>${esc(a.name)}</h3><a href="${esc(a.url)}" target="_blank" rel="noopener">@${esc(a.login)}</a></div>
          </div>
          <div class="gh-stats">
            <div><strong>${a.public_repos ?? "—"}</strong><span>Repos</span></div>
            <div><strong>${a.demos ?? "—"}</strong><span>Live demos</span></div>
            <div><strong>${a.stars ?? "—"}</strong><span>Stars</span></div>
            <div><strong>${a.since ?? "—"}</strong><span>Since</span></div>
          </div>
          <div class="gh-langs">${(a.languages || []).map(l => `<span class="tag">${esc(l)}</span>`).join("")}</div>
          <a class="btn btn-solid" href="${esc(a.url)}" target="_blank" rel="noopener">${GH} View GitHub profile</a>
        </div>
        <div class="gh-recent">
          <h4>Recently updated</h4>
          ${(a.recent || []).map(r => `
            <a href="${esc(r.url)}" target="_blank" rel="noopener">
              <span>${esc(r.name)}</span>
              <span>${esc(r.language || "")}${r.language ? " · " : ""}${timeAgo(r.updated)} →</span>
            </a>`).join("") || `<p class="muted">Visit GitHub to see all repositories.</p>`}
        </div>
      </div>`).join("");
    observe();
  }).catch(() => {
    grid.innerHTML = `<p class="muted">Couldn't load projects right now.</p>`;
  });

  /* ---------------------------------------------------------- Contact */
  const form = $("#contactForm"), status = $("#formStatus");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (!data.name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email) || data.message.trim().length < 5) {
      status.textContent = "Please fill in a name, valid email and a short message."; return;
    }
    const btn = $("button", form); btn.disabled = true; status.textContent = "Sending…";
    try {
      if (FORM_ENDPOINT) {
        const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error(r.status);
      } else {
        const existing = JSON.parse(localStorage.getItem("portfolio_messages") || "[]");
        existing.push({ ...data, at: new Date().toISOString() });
        localStorage.setItem("portfolio_messages", JSON.stringify(existing));
      }
      status.textContent = "✓ Thanks! Your message has been received.";
      form.reset();
    } catch {
      status.textContent = "Something went wrong — please reach out on LinkedIn.";
    } finally {
      btn.disabled = false;
    }
  });

  $("#year").textContent = new Date().getFullYear();
})();
