(function () {
  "use strict";
  const S = window.SITE;
  const P = S.profile;
  const page = document.body.dataset.page;
  const id = new URLSearchParams(location.search).get("id");
  const main = document.querySelector("main");

  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = n => String(n).padStart(2, "0");
  const ytId = v => {
    const m = String(v || "").match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})|^([\w-]{11})$/);
    return m ? m[1] || m[2] : "";
  };
  const projectUrl = p => `project.html?id=${encodeURIComponent(p.id)}`;
  const recordUrl = r => `record.html?id=${encodeURIComponent(r.id)}`;
  const inCat = c => S.projects.filter(p => p.category === c);

  /* 이미지가 없을 때 쓰는 대체 그림: id마다 다른 레벨 블록아웃 도면 */
  function blockout(seed, animate) {
    let h = 2166136261;
    for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
    const U = 40, rooms = [];
    for (let i = 0; i < 6; i++) {
      const w = 3 + Math.floor(rnd() * 4), d = 2 + Math.floor(rnd() * 4);
      const x = 1 + i * 4 + Math.floor(rnd() * 2), y = 1 + Math.floor(rnd() * (13 - d));
      rooms.push({ x: x * U, y: y * U, w: w * U, h: d * U });
    }
    const c = r => [r.x + r.w / 2, r.y + r.h / 2];
    let path = `M${c(rooms[0])}`;
    for (let i = 1; i < rooms.length; i++) { const [x, y] = c(rooms[i]); path += `H${x}V${y}`; }
    const grid = `g-${seed.replace(/\W/g, "")}-${animate ? 1 : 0}`;
    const [sx, sy] = c(rooms[0]), [ex, ey] = c(rooms[rooms.length - 1]);
    return `<svg class="art" viewBox="0 0 1120 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><pattern id="${grid}" width="${U}" height="${U}" patternUnits="userSpaceOnUse"><path d="M${U} 0H0V${U}" fill="none" stroke="#232321"/></pattern></defs>
      <rect width="1120" height="600" fill="#111110"/><rect width="1120" height="600" fill="url(#${grid})"/>
      ${rooms.map(r => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="#f1efea" fill-opacity=".05" stroke="#6d6a64" stroke-width="1.5"/>`).join("")}
      <path d="${path}" fill="none" stroke="#ff4a1c" stroke-width="3" pathLength="100" ${animate ? 'stroke-dasharray="100"><animate attributeName="stroke-dashoffset" values="100;0;0" keyTimes="0;.75;1" dur="9s" repeatCount="indefinite"/></path>' : 'stroke-dasharray="1.2 .8"/>'}
      <circle cx="${sx}" cy="${sy}" r="9" fill="#f1efea"/><rect x="${ex - 9}" y="${ey - 9}" width="18" height="18" fill="#ff4a1c"/>
    </svg>`;
  }
  const media = (src, seed, alt) =>
    `<div class="media">${src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">` : blockout(seed)}</div>`;

  /* ---------- 공통 조각 ---------- */
  function chrome() {
    const nav = [["portfolio.html", "Portfolio", ["portfolio", "project"]], ["awards.html", "Awards & Activities", ["awards", "record"]], ["about.html", "About me", ["about"]]];
    document.body.insertAdjacentHTML("afterbegin", `<header class="header">
      <a class="logo en" href="index.html">${esc(P.nameEn)}<i></i></a>
      <button class="menu-btn" aria-expanded="false">MENU</button>
      <nav class="nav">${nav.map(([u, t, on]) => `<a href="${u}"${on.includes(page) ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
    </header>`);
    const links = P.links.filter(l => l.url);
    document.body.insertAdjacentHTML("beforeend", `<footer class="footer">
      <p class="label">Contact</p>
      ${P.email ? `<a class="big en" href="mailto:${esc(P.email)}">Let’s talk ↗</a><p>${esc(P.email)}${P.phone ? ` · ${esc(P.phone)}` : ""}</p>` : `<a class="big en" href="about.html">About me ↗</a>`}
      <div class="footer-bottom"><span>${links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</span>
      <span>© ${new Date().getFullYear()} ${esc(P.nameEn)}</span></div>
    </footer>`);
    const header = document.querySelector(".header"), btn = header.querySelector(".menu-btn");
    const solid = () => header.classList.toggle("solid", scrollY > 40);
    addEventListener("scroll", solid, { passive: true }); solid();
    btn.onclick = () => btn.setAttribute("aria-expanded", header.classList.toggle("open"));
  }

  const thumb = p => p.preview
    ? `<div class="media"><video data-auto src="${esc(p.preview)}" poster="${esc(p.cover)}" muted loop playsinline preload="none" aria-label="${esc(p.title)} 미리보기"></video></div>`
    : media(p.cover, p.id, p.title);
  const card = p => `<a class="card reveal" href="${projectUrl(p)}">
    ${thumb(p)}
    <div class="card-body">
    <div class="card-head"><h3>${esc(p.title)}</h3><span class="label">${esc(p.year || p.engine)}</span></div>
    <p>${esc(p.summary)}</p>
    <div class="meta">${[p.genre, p.role].filter(Boolean).map(esc).join("  /  ")}${p.deck ? "<b>기획서</b>" : ""}</div></div>
  </a>`;
  const grid = list => `<div class="grid${list.length === 1 ? " solo" : ""}">${list.map(card).join("")}</div>`;
  const deck = d => `<div class="deck" data-folder="${esc(d.folder)}" data-pages="${d.pages}">
    <div class="deck-stage">
      <button class="deck-prev" aria-label="이전 장">‹</button>
      <img class="deck-page" src="${esc(d.folder)}/p01.jpg" alt="${esc(d.title)} 1쪽" width="1600" height="900">
      <button class="deck-next" aria-label="다음 장">›</button>
    </div>
    <div class="deck-bar"><span class="deck-count">1 / ${d.pages}</span><span><button class="deck-full">크게 보기</button>${d.original ? `<a href="${esc(d.original)}" target="_blank" rel="noopener">원본 PDF ↗</a>` : ""}</span></div>
    <div class="deck-thumbs">${Array.from({ length: d.pages }, (_, i) => `<button data-page="${i}" aria-label="${i + 1}쪽"${i ? "" : ' class="on"'}><img src="${esc(d.folder)}/t${pad(i + 1)}.jpg" alt="" loading="lazy" width="240" height="135"></button>`).join("")}</div>
  </div>`;

  const row = r => `<a class="row reveal" href="${recordUrl(r)}" data-type="${esc(r.type)}">
    <span class="date">${esc(r.date)}</span><h3>${esc(r.title)}</h3><span class="org">${esc(r.org)}</span>
    <span class="result">${esc(r.result)}</span><span class="arrow">↗</span></a>`;

  const video = ({ url, title, file, poster }) => {
    if (file) return `<div><p class="video-title">${esc(title)}</p><div class="video"><video src="${esc(file)}" poster="${esc(poster || "")}" controls playsinline preload="none"></video></div></div>`;
    const v = ytId(url);
    return `<div><p class="video-title">${esc(title)}</p><div class="video">${v
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${v}?rel=0&playsinline=1" title="${esc(title)}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>`
      : `<div class="empty">영상 준비 중</div>`}</div></div>`;
  };

  const block = (en, ko, body) => `<section class="block"><h2><span class="label">${en}</span>${ko}</h2><div class="reveal">${body}</div></section>`;
  const zoomable = (im, alt) => `<button data-zoom="${esc(im.src)}" aria-label="${esc(alt)} 크게 보기"><img src="${esc(im.src)}" alt="${esc(im.cap || alt)}" loading="lazy"></button>`;
  const gallery = list => `<div class="gallery">${list.map((im, i) => zoomable(im, `이미지 ${i + 1}`)).join("")}</div>`;
  const story = list => list.map((c, i) => `<div class="item"><b class="no">${pad(i + 1)}</b><div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>
    ${c.images?.length ? `<div class="figures">${c.images.map(im => `<figure>${zoomable(im, c.title)}${im.cap ? `<figcaption>${esc(im.cap)}</figcaption>` : ""}</figure>`).join("")}</div>` : ""}</div></div>`).join("");
  const docList = list => list.map(d => {
    const drive = d.url.match(/drive\.google\.com\/file\/d\/[\w-]+/);
    const view = drive ? `https://${drive[0]}/preview` : /\.pdf($|\?)/i.test(d.url) ? d.url : "";
    return `<div class="doc"><div class="doc-head"><h3>${esc(d.title)}</h3><div class="doc-actions">${view ? `<button data-view="${esc(view)}">바로 보기</button>` : ""}<a href="${esc(d.url)}" target="_blank" rel="noopener">새 창에서 열기 ↗</a></div></div></div>`;
  }).join("");

  function notFound() {
    main.innerHTML = `<div class="page-top" style="min-height:70vh"><h1 class="page-title en">Not found</h1><p class="page-sub">찾는 페이지가 없습니다.</p><p style="margin-top:32px"><a class="btn" href="index.html">처음으로 <span>→</span></a></p></div>`;
  }

  /* ---------- 페이지 ---------- */
  const pages = {
    home() {
      const cats = S.categories.filter(c => !c.minor);
      const ids = [].concat(S.hero.youtube || []).map(ytId).filter(Boolean), v = ids[0];
      const heroMedia = S.hero.file
        ? `<video src="${esc(S.hero.file)}" poster="${esc(S.hero.poster || "")}" autoplay muted loop playsinline></video>`
        : v
          ? `<iframe id="heroYt" title="하이라이트 영상" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" tabindex="-1" src="https://www.youtube-nocookie.com/embed/${v}?autoplay=1&mute=1&controls=0&loop=1&playlist=${ids.join(",")}&playsinline=1&rel=0&disablekb=1&iv_load_policy=3&enablejsapi=1"></iframe>`
          : blockout("hero-reel", true);
      const [first, ...rest] = P.nameEn.split(" ");
      main.innerHTML = `
      <section class="hero">
        <div class="hero-media">${heroMedia}</div>
        <div class="hero-body">
          <p class="label" style="color:#f1efea;margin-bottom:16px">${esc(P.roleEn)} — PORTFOLIO</p>
          <h1 class="hero-title en"><span>${esc(first)}</span> <span>${esc(rest.join(" "))}</span></h1>
          <div class="hero-foot">
            <p class="hero-copy">${esc(P.headline)}</p>
            <div class="hero-actions">
              ${S.hero.file || v ? `<button class="btn" id="sound" aria-pressed="false">소리 켜기</button>` : ""}
              <a class="btn primary" href="portfolio.html">포트폴리오 보기 <span>→</span></a>
            </div>
          </div>
        </div>
      </section>
      <section class="panels">
        ${cats.map(c => {
          const list = inCat(c.id), cover = (list.find(p => p.cover) || {}).cover;
          return `<a class="panel" href="portfolio.html#${c.id}">${media(cover, "panel-" + c.id, c.name)}
            <div><h2 class="en">${esc(c.en)}</h2><p>${esc(c.text)}</p>
            <div class="count"><span>${esc(c.name)} · ${list.length}개</span><span>보러 가기 →</span></div></div></a>`;
        }).join("")}
      </section>
      <section class="section">
        <div class="section-head"><h2 class="h2">수상과 활동</h2><a class="more" href="awards.html">전체 보기</a></div>
        <div class="rows">${S.records.slice(0, 3).map(row).join("")}</div>
      </section>`;
      sound();
    },

    portfolio() {
      main.innerHTML = `
      <div class="page-top"><h1 class="page-title en">Portfolio</h1><p class="page-sub">팀, 개인, AI 프로젝트를 나눠 정리했습니다. 프로젝트를 누르면 영상과 문서를 볼 수 있습니다.</p></div>
      <nav class="tabs">${S.categories.filter(c => !c.minor).map(c => `<a href="#${c.id}" data-cat="${c.id}">${esc(c.name)}<sup>${inCat(c.id).length}</sup></a>`).join("")}</nav>
      ${S.categories.filter(c => !c.minor).map(c => `<section class="section cat" id="${c.id}">
        <div class="section-head"><h2 class="h2">${esc(c.name)}</h2><p class="label">${esc(c.text)}</p></div>
        ${grid(inCat(c.id))}</section>`).join("")}
      ${S.categories.filter(c => c.minor && inCat(c.id).length).map(c => `<section class="section minor" id="${c.id}">
        <div class="section-head"><h2>${esc(c.name)}</h2><p class="label">${esc(c.text)}</p></div>
        <div class="grid">${inCat(c.id).map(card).join("")}</div></section>`).join("")}`;
      const tabs = [...main.querySelectorAll(".tabs a")];
      const spy = () => {
        let cur = S.categories[0].id;
        main.querySelectorAll(".cat").forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .45) cur = s.id; });
        tabs.forEach(t => t.classList.toggle("on", t.dataset.cat === cur));
      };
      addEventListener("scroll", spy, { passive: true }); spy();
      // 내용을 그린 뒤라서 #team 같은 주소는 직접 이동시킨다
      const target = location.hash && document.getElementById(location.hash.slice(1));
      if (target) setTimeout(() => target.scrollIntoView({ behavior: "instant" }), 50);
    },

    project() {
      const p = S.projects.find(x => x.id === id);
      if (!p) return notFound();
      const cat = S.categories.find(c => c.id === p.category) || {};
      const list = cat.minor ? inCat(cat.id) : S.categories.filter(c => !c.minor).flatMap(c => inCat(c.id));
      const next = list[(list.indexOf(p) + 1) % list.length];
      document.title = `${p.title} — ${P.name}`;
      const facts = [["장르", p.genre], ["인원", p.team], ["담당", p.role], ["엔진", p.engine]].filter(f => f[1]);
      const videos = p.videos?.length ? p.videos.map(video).join("")
        : p.cover && !p.deck ? `<div class="work-image">${media(p.cover, p.id, p.title)}</div>` : "";
      main.innerHTML = `
      <section class="work-head"><p class="label">${[cat.name, p.year].filter(Boolean).map(esc).join(" · ")}</p><h1>${esc(p.title)}</h1><p>${esc(p.summary)}</p>${p.core ? `<p class="work-core"><b>핵심 경험</b>${esc(p.core)}</p>` : ""}${p.deck ? `<p class="work-jump"><a class="btn primary" href="#deck">기획서 바로 보기 <span>↓</span></a></p>` : ""}</section>
      <dl class="facts">${facts.map(([k, v]) => `<div><dt class="label">${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      ${videos ? `<section class="work-media"><div class="videos">${videos}</div></section>` : ""}
      ${p.deck ? `<section class="work-media" id="deck"><h2 class="deck-title"><span class="label">Design document</span>${esc(p.deck.title)}</h2>${deck(p.deck)}</section>` : ""}
      ${block("Overview", "프로젝트 소개", `<p class="lead">${esc(p.overview)}</p>`)}
      ${p.sections?.length ? block("Design", "설계 과정", story(p.sections)) : ""}
      ${p.docs?.length ? block("Links", "링크", docList(p.docs)) : ""}
      ${p.gallery?.length ? block("Gallery", "플레이 장면", gallery(p.gallery)) : ""}
      <a class="next" href="${projectUrl(next)}"><span class="label">Next project</span><strong>${esc(next.title)}<span>→</span></strong></a>`;
    },

    awards() {
      const tabs = [["all", "전체"], ["award", "수상 내역"], ["activity", "대외 활동"]];
      main.innerHTML = `
      <div class="page-top"><h1 class="page-title en">Awards &amp;<br>Activities</h1><p class="page-sub">수상 내역과 대외 활동입니다. 항목을 누르면 자세한 내용을 볼 수 있습니다.</p></div>
      <div class="tabs">${tabs.map(([k, t], i) => `<button data-filter="${k}" class="${i ? "" : "on"}">${t}<sup>${S.records.filter(r => k === "all" || r.type === k).length}</sup></button>`).join("")}</div>
      <section class="section"><div class="rows">${S.records.map(row).join("")}</div></section>`;
      main.querySelectorAll("[data-filter]").forEach(b => b.onclick = () => {
        main.querySelectorAll("[data-filter]").forEach(x => x.classList.toggle("on", x === b));
        main.querySelectorAll(".row").forEach(r => r.hidden = b.dataset.filter !== "all" && r.dataset.type !== b.dataset.filter);
      });
    },

    record() {
      const r = S.records.find(x => x.id === id);
      if (!r) return notFound();
      const next = S.records[(S.records.indexOf(r) + 1) % S.records.length];
      const rel = S.projects.find(p => p.id === r.project);
      document.title = `${r.title} — ${P.name}`;
      main.innerHTML = `
      <section class="work-head"><p class="label">${r.type === "award" ? "수상 내역" : "대외 활동"} · ${esc(r.date)}</p><h1>${esc(r.title)}</h1><p>${esc(r.org)} · ${esc(r.result)}</p></section>
      ${r.image ? `<section class="work-media"><div class="record-image"><img src="${esc(r.image)}" alt="${esc(r.title)}"></div></section>` : ""}
      ${block("Story", "내용", `<p class="lead">${esc(r.text)}</p>`)}
      ${r.sections?.length ? block("Detail", "자세히", story(r.sections)) : ""}
      ${r.docs?.length ? block("Documents", "문서와 링크", docList(r.docs)) : ""}
      ${rel ? block("Project", "관련 프로젝트", card(rel)) : ""}
      <a class="next" href="${recordUrl(next)}"><span class="label">Next</span><strong>${esc(next.title)}<span>→</span></strong></a>`;
    },

    about() {
      main.innerHTML = `
      <section class="about-top">
        <div class="photo">${P.photo ? `<img src="${esc(P.photo)}" alt="${esc(P.name)} 사진">` : `<div class="empty">프로필 사진 자리</div>`}</div>
        <div class="about-text"><p class="label">About me — ${esc(P.role)}</p>
          <h1 class="en">${esc(P.nameEn).replace(" ", "<br>")}</h1>${P.intro.map(t => `<p>${esc(t)}</p>`).join("")}</div>
      </section>
      <blockquote class="quote reveal">${esc(P.quote)}</blockquote>
      <section class="section"><div class="section-head"><h2 class="h2">잘하는 것</h2></div>
        <div class="cols">${P.strengths.map(s => `<div class="reveal"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join("")}</div></section>
      <section class="section"><div class="section-head"><h2 class="h2">사용하는 도구</h2></div>
        <div class="tools en">${P.tools.map(t => `<span>${esc(t)}</span>`).join("")}</div></section>
      <section class="section"><div class="section-head"><h2 class="h2">걸어온 길</h2></div>
        <div class="timeline">${P.history.map(h => `<div class="reveal"><span class="label">${esc(h.period)}</span><section><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></section></div>`).join("")}</div></section>`;
    }
  };

  function sound() {
    const btn = document.getElementById("sound");
    const vid = main.querySelector(".hero video");
    const yt = document.getElementById("heroYt");
    // 유튜브 로딩 화면이 보이지 않게 잠깐 뒤에 드러낸다
    if (yt) yt.addEventListener("load", () => setTimeout(() => yt.classList.add("on"), 1200));
    if (!btn) return;
    btn.onclick = () => {
      const on = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", on);
      btn.textContent = on ? "소리 끄기" : "소리 켜기";
      if (vid) vid.muted = !on;
      if (yt) yt.contentWindow.postMessage(JSON.stringify({ event: "command", func: on ? "unMute" : "mute", args: [] }), "*");
    };
  }

  /* 기획서 넘겨 보기 */
  function setupDeck(root) {
    const total = +root.dataset.pages, src = i => `${root.dataset.folder}/p${pad(i + 1)}.jpg`;
    const img = root.querySelector(".deck-page"), strip = root.querySelector(".deck-thumbs");
    let cur = 0, box = null;
    const show = i => {
      cur = (i + total) % total;
      img.src = src(cur); img.alt = `기획서 ${cur + 1}쪽`;
      root.querySelector(".deck-count").textContent = `${cur + 1} / ${total}`;
      strip.querySelectorAll("button").forEach((b, n) => b.classList.toggle("on", n === cur));
      const on = strip.children[cur];
      strip.scrollTo({ left: on.offsetLeft - (strip.clientWidth - on.clientWidth) / 2, behavior: "smooth" });
      if (box) { box.querySelector("img").src = src(cur); box.querySelector(".deck-count").textContent = `${cur + 1} / ${total}`; box.querySelector(".viewer-scroll").scrollTo(0, 0); }
      new Image().src = src((cur + 1) % total);
    };
    const open = () => {
      box = document.createElement("dialog");
      box.className = "viewer";
      box.innerHTML = `<div class="viewer-scroll"><img src="${src(cur)}" alt="기획서"></div>
        <div class="viewer-bar"><button data-go="-1">‹ 이전</button><span class="deck-count">${cur + 1} / ${total}</span><button data-go="1">다음 ›</button><button data-close>닫기</button></div>`;
      box.onclick = e => {
        const go = e.target.closest("[data-go]");
        if (go) show(cur + +go.dataset.go);
        else if (e.target.closest("[data-close]")) box.close();
        else if (e.target.tagName === "IMG") box.classList.toggle("zoom");
      };
      box.onkeydown = e => { if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); };
      box.onclose = () => { box.remove(); box = null; };
      document.body.append(box); box.showModal();
    };
    root.querySelector(".deck-prev").onclick = () => show(cur - 1);
    root.querySelector(".deck-next").onclick = () => show(cur + 1);
    root.querySelector(".deck-full").onclick = open;
    img.onclick = open;
    strip.onclick = e => { const b = e.target.closest("[data-page]"); if (b) show(+b.dataset.page); };
    root.tabIndex = 0;
    root.onkeydown = e => { if (box) return; if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); };
    let x = null;
    img.ontouchstart = e => x = e.touches[0].clientX;
    img.ontouchend = e => { const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 40) { e.preventDefault(); show(cur + (d < 0 ? 1 : -1)); } };
  }

  chrome();
  (pages[page] || notFound)();
  document.querySelectorAll(".deck").forEach(setupDeck);
  // 화면에 보이는 미리보기 영상만 재생한다
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const player = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting && !still) en.target.play().catch(() => {});
    else en.target.pause();
  }), { threshold: .25 });
  document.querySelectorAll("video[data-auto]").forEach(v => player.observe(v));

  document.addEventListener("click", e => {
    const view = e.target.closest("[data-view]");
    if (view) {
      const doc = view.closest(".doc"), open = doc.querySelector("iframe");
      if (open) { open.remove(); view.textContent = "바로 보기"; }
      else {
        const f = document.createElement("iframe");
        f.src = view.dataset.view; f.title = "기획 문서";
        doc.append(f); view.textContent = "접기";
      }
    }
    const zoom = e.target.closest("[data-zoom]");
    if (zoom) {
      const d = document.createElement("dialog");
      d.className = "lightbox";
      d.innerHTML = `<img src="${esc(zoom.dataset.zoom)}" alt="">`;
      d.onclick = () => d.close();
      d.onclose = () => d.remove();
      document.body.append(d); d.showModal();
    }
  });

  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
})();
