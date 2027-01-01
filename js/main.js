/* 렌더링 스크립트 — 내용 수정은 data/content.js 에서 하세요. */
(function () {
  const S = window.SITE;
  const P = S.profile;
  const $ = (id) => document.getElementById(id);

  const ICON = {
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>',
    scholar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm7 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z"/></svg>',
    orcid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M9 8v8M12 8h2a4 4 0 0 1 0 8h-2V8Z"/></svg>',
    cv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
  };

  /* ---------- 기본 정보 ---------- */
  document.title = `${P.name}${P.nameKo ? " (" + P.nameKo + ")" : ""} | ${P.affiliation.text}`;
  $("intro-name").textContent = P.name;
  $("nav-logo").textContent = P.initials;
  $("hero-name").innerHTML = `${P.name}${P.nameKo ? `<span class="ko">${P.nameKo}</span>` : ""}`;
  $("hero-title").innerHTML = `${P.title}<br><span class="muted" style="font-weight:500">${
    P.affiliation.url ? `<a href="${P.affiliation.url}" target="_blank" rel="noopener">${P.affiliation.text}</a>` : P.affiliation.text
  }${P.location ? " · " + P.location : ""}</span>`;
  $("hero-bio").innerHTML = P.bio.map((p) => `<p>${p}</p>`).join("");
  $("hero-interests").innerHTML = P.interests.map((t) => `<span class="chip">${t}</span>`).join("");

  // 사진: 파일이 없으면 이니셜로 대체
  const photo = $("hero-photo");
  const img = new Image();
  img.alt = P.name;
  img.onload = () => photo.appendChild(img);
  img.onerror = () => (photo.innerHTML = `<div class="ph">${P.initials}</div>`);
  if (P.photo) img.src = P.photo; else img.onerror();

  /* ---------- 링크 버튼 ---------- */
  const L = S.links;
  const linkDefs = [
    ["email", L.email && "mailto:" + L.email, "Email", ICON.mail],
    ["scholar", L.scholar, "Google Scholar", ICON.scholar],
    ["github", L.github, "GitHub", ICON.github],
    ["linkedin", L.linkedin, "LinkedIn", ICON.linkedin],
    ["orcid", L.orcid, "ORCID", ICON.orcid],
  ].filter((d) => d[1]);
  $("hero-actions").innerHTML =
    (L.cv ? `<a class="btn-primary" href="${L.cv}" target="_blank" rel="noopener">${ICON.cv}Download CV</a>` : "") +
    linkDefs.map(([, href, label, ic]) => `<a class="btn-icon" href="${href}" target="_blank" rel="noopener" title="${label}" aria-label="${label}">${ic}</a>`).join("");
  $("contact-box").innerHTML = linkDefs
    .map(([k, href, label, ic]) => `<a href="${href}" target="_blank" rel="noopener">${ic}${k === "email" ? L.email : label}</a>`)
    .join("");

  /* ---------- 뉴스 ---------- */
  const newsLi = (n) => `<li><span>${n.emoji || "•"}</span><span class="date">${n.date}</span><span class="txt">${n.text}</span></li>`;
  const newsList = $("news-list"), more = $("news-more");
  let newsOpen = false;
  function renderNews() {
    const items = newsOpen ? S.news : S.news.slice(0, S.newsShow);
    newsList.innerHTML = items.map(newsLi).join("");
    if (S.news.length > S.newsShow) {
      more.hidden = false;
      more.textContent = newsOpen ? "Show less ↑" : `Show all (${S.news.length}) ↓`;
    }
  }
  more.onclick = () => { newsOpen = !newsOpen; renderNews(); };
  if (!S.news.length) $("news").remove(); else renderNews();

  /* ---------- 논문 ---------- */
  const TYPES = [
    ["conference", "Conference"],
    ["journal", "Journal"],
    ["workshop", "Workshop"],
    ["domestic", "Domestic"],
    ["preprint", "Preprint / Under review"],
  ];
  const pubs = S.publications;
  const LINK_LABEL = { paper: "Paper", arxiv: "arXiv", code: "Code", project: "Project page", openreview: "OpenReview", slides: "Slides", poster: "Poster", video: "Video", bibtex: "BibTeX" };
  let curType = "all", firstOnly = false;

  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const markMe = (a) => (P.highlightName ? a.replace(new RegExp(esc(P.highlightName) + "([*†]*)", "g"), '<span class="me">$&</span>') : a);

  function pubCard(p) {
    // 제목이 아직 없는 심사 중 논문: 한 줄로 간단히 표시
    if (!p.title) return `<article class="pub pub-mini"><span class="venue">${p.venue}</span><span class="badge">${p.status || "Under review"}</span><span class="muted small">${p.first === true ? "First-author " + (p.kind || "journal") : p.first === false ? "Co-authored " + (p.kind || "journal") : (p.kind === "conference" ? "Conference" : "Journal")} paper under review${p.venueFull ? " · " + p.venueFull : ""}</span></article>`;
    const links = Object.entries(p.links || {})
      .filter(([, u]) => u)
      .map(([k, u]) => `<a href="${u}" target="_blank" rel="noopener">${LINK_LABEL[k] || k}</a>`).join("");
    const side = p.thumb
      ? `<button class="pub-thumb-btn" data-full="${p.thumb}" aria-label="Enlarge figure"><img class="pub-thumb" src="${p.thumb}" alt="Method overview of ${p.title.replace(/"/g, "")}" loading="lazy"></button>`
      : `<div class="pub-side"><span class="venue">${p.venue}</span>${p.status ? `<span class="badge">${p.status}</span>` : ""}</div>`;
    const topBadges = p.thumb ? `<div class="pub-side" style="flex-direction:row;margin-bottom:8px"><span class="venue">${p.venue}</span>${p.status ? `<span class="badge">${p.status}</span>` : ""}</div>` : "";
    return `<article class="pub${p.thumb ? " has-thumb" : ""}">${side}<div>${topBadges}
      <h3 class="pub-title">${p.title}</h3>
      ${p.authors ? `<p class="pub-authors">${markMe(p.authors)}</p>` : ""}
      ${p.venueFull ? `<p class="pub-venue-full">${p.venueFull}</p>` : ""}
      ${links ? `<div class="pub-links">${links}</div>` : ""}
    </div></article>`;
  }

  function renderFilters() {
    const count = (t) => pubs.filter((p) => (t === "all" || p.type === t) && (!firstOnly || p.first)).length;
    const btns = [["all", "All"], ...TYPES.filter(([t]) => pubs.some((p) => p.type === t))]
      .map(([t, l]) => `<button class="filter${curType === t ? " active" : ""}" data-t="${t}">${l}<span class="n">${count(t)}</span></button>`).join("");
    $("pub-filters").innerHTML = btns + `<button class="filter toggle${firstOnly ? " active" : ""}" data-first="1">First author only</button>`;
    $("pub-filters").querySelectorAll("button").forEach((b) => (b.onclick = () => {
      if (b.dataset.first) firstOnly = !firstOnly; else curType = b.dataset.t;
      renderPubs();
    }));
  }

  function renderPubs() {
    renderFilters();
    const list = pubs.filter((p) => (curType === "all" || p.type === curType) && (!firstOnly || p.first));
    if (!list.length) { $("pub-list").innerHTML = `<p class="empty">No publications in this category.</p>`; return; }
    // 종류별로 묶어서 표시
    $("pub-list").innerHTML = TYPES.map(([t, label]) => {
      const g = list.filter((p) => p.type === t).sort((a, b) => b.year - a.year);
      return g.length ? `<div class="pub-group-title">${label}</div>` + g.map(pubCard).join("") : "";
    }).join("");
    $("pub-list").querySelectorAll(".pub-thumb-btn").forEach((b) => (b.onclick = () => openLightbox(b.dataset.full)));
  }

  // 그림 클릭 시 크게 보기
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = "<img alt=''>";
  lb.onclick = () => lb.classList.remove("open");
  document.addEventListener("keydown", (e) => e.key === "Escape" && lb.classList.remove("open"));
  document.body.appendChild(lb);
  function openLightbox(src) { lb.querySelector("img").src = src; lb.classList.add("open"); }

  if (!pubs.length) $("publications").remove();
  else {
    const nFirst = pubs.filter((p) => p.first && !/review/i.test(p.status)).length;
    const nReview = pubs.filter((p) => /review/i.test(p.status)).length;
    const nPub = pubs.length - nReview;
    $("pub-summary").innerHTML = `${nPub} papers published · ${nFirst} as first author${nReview ? ` · ${nReview} under review` : ""}. &nbsp;* Equal contribution &nbsp;† Corresponding author`;
    renderPubs();
  }

  /* ---------- 배경 ---------- */
  const tl = (arr) => `<ul class="tl">${arr.map((e) => `<li><div class="p">${e.period}</div><div class="t">${e.title}</div><div class="o">${e.org}</div>${e.desc ? `<div class="d">${e.desc}</div>` : ""}${e.role ? `<div class="d">${e.role}</div>` : ""}</li>`).join("")}</ul>`;
  const simple = (arr) => `<ul class="simple">${arr.map((e) => `<li><span class="y">${e.year}</span><span>${e.title}${e.org ? ` <span class="o">· ${e.org}</span>` : ""}</span></li>`).join("")}</ul>`;
  const blocks = [
    ["Education", S.education, tl],
    ["Experience", S.experience, tl],
    ["Projects", S.projects, tl],
    ["Teaching", S.teaching, tl],
    ["Patents", S.patents, simple],
    ["Awards & Honors", S.awards, simple],
    ["Academic Service", S.service, simple],
  ].filter(([, a]) => a && a.length);
  $("bg-grid").innerHTML = blocks.map(([h, a, fn]) => `<div class="bg-block"><h3>${h}</h3>${fn(a)}</div>`).join("");

  $("footer").innerHTML = `© ${new Date().getFullYear()} ${P.name} · Last updated ${S.lastUpdated}`;

  /* ---------- 테마 토글 ---------- */
  const root = document.documentElement, tbtn = $("theme-toggle");
  const setIcon = () => (tbtn.innerHTML = root.dataset.theme === "dark" ? ICON.sun : ICON.moon);
  setIcon();
  tbtn.onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
    setIcon();
  };

  /* ---------- 인트로 (세션당 1회) ---------- */
  const intro = $("intro");
  const hideIntro = () => intro.classList.add("hide");
  if (sessionStorage.getItem("introSeen")) intro.remove();
  else {
    sessionStorage.setItem("introSeen", "1");
    intro.onclick = hideIntro;
    setTimeout(hideIntro, 1500);
  }

  /* ---------- 스크롤 등장 효과 + 메뉴 활성화 ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  const navLinks = [...document.querySelectorAll(".nav-links a")];
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  navLinks.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); s && spy.observe(s); });
})();
