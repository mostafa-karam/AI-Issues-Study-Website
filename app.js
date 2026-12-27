(() => {
  const STORAGE_KEY = "ai_sec_study_state_v2";

  const defaultState = {
    fontScale: 1,
    viewMode: "study", // "study" | "booklet"
    done: {},          // { "1:3": true }
    flagged: {},       // { "1:3": true }
    lastLec: null,
    lastSlide: 1,
    slideFilter: "all" // "all" | "flagged" | "undone" | "notes" | "visual"
  };

  let state = loadState();
  let currentRoute = { view: "home", lec: null, slide: 1 };
  let lbZoom = 1;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("ai_sec_study_state_v1");
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        fontScale: typeof parsed.fontScale === "number" ? parsed.fontScale : 1,
        viewMode: parsed.viewMode === "booklet" ? "booklet" : "study",
        done: parsed.done || {},
        flagged: parsed.flagged || {},
        lastLec: parsed.lastLec || null,
        lastSlide: parsed.lastSlide || 1,
        slideFilter: parsed.slideFilter || "all"
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function getLectures() {
    const manifest = window.COURSE_MANIFEST || [];
    return manifest.map((m) => window.LECTURES_DATA[m.lecture]).filter(Boolean);
  }

  function getLec(lecNum) {
    return window.LECTURES_DATA[Number(lecNum)] || null;
  }

  function slideKey(lec, num) {
    return `${lec}:${num}`;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Safely format inline backticks and **bold** inside Arabic text
  function fmtAr(text) {
    let out = esc(text);
    out = out.replace(/`([^`]+)`/g, (_, code) => `<span class="inline-code">${code}</span>`);
    out = out.replace(/\*\*([^*]+)\*\*/g, (_, b) => `<strong>${b}</strong>`);
    return out;
  }

  // Offline pure-JS LaTeX-to-HTML math formatter
  function extractBraceGroup(str, startIdx) {
    if (str[startIdx] !== "{") return null;
    let depth = 0;
    for (let i = startIdx; i < str.length; i++) {
      if (str[i] === "{" && str[i - 1] !== "\\") depth++;
      else if (str[i] === "}" && str[i - 1] !== "\\") {
        depth--;
        if (depth === 0) return { content: str.slice(startIdx + 1, i), end: i + 1 };
      }
    }
    return null;
  }

  function renderMathHtml(expr) {
    let s = String(expr ?? "");
    s = s.replace(/\\w(?![a-zA-Z])/g, "∖w");
    const casesTokens = [];
    s = s.replace(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g, (_, body) => {
      const rows = body.split("\\\\").map((r) => r.trim()).filter(Boolean).map((r) => {
        const parts = r.split("&").map((p) => renderMathInner(p.trim()));
        return `<div>${parts.join("&nbsp;&nbsp;&nbsp;")}</div>`;
      }).join("");
      const id = `@@CASES${casesTokens.length}@@`;
      casesTokens.push(`<span class="math-cases"><span class="math-cases-rows">${rows}</span></span>`);
      return id;
    });
    let out = renderMathInner(s);
    out = out.replace(/@@CASES(\d+)@@/g, (_, idx) => casesTokens[Number(idx)]);
    return out;
  }

  function renderMathInner(raw) {
    let s = String(raw ?? "");
    const tokens = [];
    const stash = (html) => {
      const id = `@@T${tokens.length}@@`;
      tokens.push(html);
      return id;
    };

    const replaceFrac = (str) => {
      let idx = str.indexOf("\\frac");
      while (idx !== -1) {
        let pos = idx + 5;
        while (str[pos] === " ") pos++;
        const g1 = extractBraceGroup(str, pos);
        if (!g1) break;
        pos = g1.end;
        while (str[pos] === " ") pos++;
        const g2 = extractBraceGroup(str, pos);
        if (!g2) break;
        const html = `<span class="math-frac"><span class="num">${renderMathInner(g1.content)}</span><span class="den">${renderMathInner(g2.content)}</span></span>`;
        str = str.slice(0, idx) + stash(html) + str.slice(g2.end);
        idx = str.indexOf("\\frac");
      }
      return str;
    };
    const replaceSqrt = (str) => {
      let idx = str.indexOf("\\sqrt");
      while (idx !== -1) {
        let pos = idx + 5;
        while (str[pos] === " ") pos++;
        const g = extractBraceGroup(str, pos);
        if (!g) break;
        const html = `<span class="math-sqrt"><span>√</span><span class="rad">${renderMathInner(g.content)}</span></span>`;
        str = str.slice(0, idx) + stash(html) + str.slice(g.end);
        idx = str.indexOf("\\sqrt");
      }
      return str;
    };
    const replaceCmdWrap = (str, cmd, fn) => {
      let idx = str.indexOf(cmd);
      while (idx !== -1) {
        const after = str[idx + cmd.length];
        if (after && /[a-zA-Z]/.test(after)) {
          idx = str.indexOf(cmd, idx + cmd.length);
          continue;
        }
        let pos = idx + cmd.length;
        while (str[pos] === " ") pos++;
        const g = extractBraceGroup(str, pos);
        if (!g) break;
        str = str.slice(0, idx) + stash(fn(renderMathInner(g.content))) + str.slice(g.end);
        idx = str.indexOf(cmd);
      }
      return str;
    };

    s = replaceFrac(s);
    s = replaceSqrt(s);
    s = replaceCmdWrap(s, "\\text", (c) => `<span style="font-style:normal;">${c}</span>`);
    s = replaceCmdWrap(s, "\\mathrm", (c) => `<span style="font-style:normal;">${c}</span>`);
    s = replaceCmdWrap(s, "\\operatorname", (c) => `<span style="font-style:normal;">${c}</span>`);
    s = replaceCmdWrap(s, "\\mathbf", (c) => `<strong>${c}</strong>`);
    s = replaceCmdWrap(s, "\\mathit", (c) => `<em>${c}</em>`);
    s = replaceCmdWrap(s, "\\vec", (c) => `${c}⃗`);
    s = replaceCmdWrap(s, "\\hat", (c) => `${c}̂`);
    s = replaceCmdWrap(s, "\\bar", (c) => `${c}̄`);
    s = replaceCmdWrap(s, "\\mathbb", (c) => (c === "R" ? "ℝ" : c));
    s = replaceCmdWrap(s, "\\mathcal", (c) => c);

    const map = [
      ["\\left", ""], ["\\right", ""], ["\\,", " "], ["\\;", " "], ["\\quad", "  "],
      ["\\#", "#"], ["\\{", "{"], ["\\}", "}"], ["\\|", "‖"], ["\\\\", "\n"],
      ["\\Phi", "Φ"], ["\\Re", "ℜ"], ["\\alpha", "α"], ["\\beta", "β"],
      ["\\delta", "δ"], ["\\phi", "φ"], ["\\rho", "ρ"], ["\\sigma", "σ"],
      ["\\theta", "θ"], ["\\xi", "ξ"], ["\\approx", "≈"], ["\\bullet", "•"],
      ["\\cdot", "·"], ["\\cdots", "⋯"], ["\\ldots", "…"], ["\\dots", "…"],
      ["\\vdots", "⋮"], ["\\forall", "∀"], ["\\ge", "≥"], ["\\le", "≤"],
      ["\\in", "∈"], ["\\notin", "∉"], ["\\langle", "⟨"], ["\\rangle", "⟩"],
      ["\\mid", " | "], ["\\prod", "∏"], ["\\sum", "∑"], ["\\times", "×"],
      ["\\top", "ᵀ"], ["\\exp", "exp"], ["\\ln", "ln"], ["\\log", "log"],
      ["\\max", "max"], ["\\min", "min"], ["\\tanh", "tanh"]
    ];
    for (const [k, v] of map) s = s.split(k).join(v);

    s = esc(s);
    s = s.replace(/∖w/g, "\\w");

    s = s.replace(/_\{([^{}]+)\}/g, "<sub>$1</sub>");
    s = s.replace(/\^\{([^{}]+)\}/g, "<sup>$1</sup>");
    s = s.replace(/_([a-zA-Z0-9])/g, "<sub>$1</sub>");
    s = s.replace(/\^([a-zA-Z0-9ᵀ])/g, "<sup>$1</sup>");
    s = s.replace(/\n/g, "<br/>");

    for (let pass = 0; pass < 4; pass++) {
      let changed = false;
      s = s.replace(/@@T(\d+)@@/g, (_, idx) => {
        changed = true;
        return tokens[Number(idx)];
      });
      if (!changed) break;
    }
    return s;
  }

  function totalSlidesCount() {
    return getLectures().reduce((acc, l) => acc + l.slides.length, 0);
  }

  function doneCount() {
    return getLectures().reduce(
      (acc, l) => acc + l.slides.filter((s) => state.done[slideKey(l.lecture, s.num)]).length,
      0
    );
  }

  function flaggedList() {
    const items = [];
    for (const l of getLectures()) {
      for (const s of l.slides) {
        if (state.flagged[slideKey(l.lecture, s.num)]) {
          items.push({ lec: l.lecture, lecTitleAr: l.titleAr, slide: s });
        }
      }
    }
    return items;
  }

  function lecDoneCount(l) {
    return l.slides.filter((s) => state.done[slideKey(l.lecture, s.num)]).length;
  }

  function applyAppearance() {
    document.documentElement.style.setProperty("--content-scale", String(state.fontScale));
  }

  function parseHash() {
    const h = (location.hash || "").replace(/^#/, "");
    if (!h || h === "home") return { view: "home", lec: null, slide: 1 };
    if (h === "flagged") return { view: "flagged", lec: null, slide: 1 };
    const m = h.match(/^lec-(\d+)(?:\/slide-(\d+))?(\/all)?$/);
    if (m) {
      const lec = Number(m[1]);
      if (getLec(lec)) {
        if (m[3]) return { view: "lecture", lec, slide: 1, mode: "booklet" };
        const sl = m[2] ? Math.max(1, Math.min(getLec(lec).slides.length, Number(m[2]))) : 1;
        return { view: "lecture", lec, slide: sl, mode: state.viewMode };
      }
    }
    return { view: "home", lec: null, slide: 1 };
  }

  function navigate(route, pushHash = true) {
    currentRoute = route;
    if (route.view === "lecture") {
      if (route.mode) state.viewMode = route.mode;
      state.lastLec = route.lec;
      state.lastSlide = route.slide || 1;
      saveState();
      const targetHash = state.viewMode === "booklet"
        ? `lec-${route.lec}/all`
        : `lec-${route.lec}/slide-${route.slide}`;
      if (pushHash && location.hash !== `#${targetHash}`) {
        history.pushState(null, "", `#${targetHash}`);
      }
    } else if (route.view === "flagged") {
      if (pushHash && location.hash !== "#flagged") history.pushState(null, "", "#flagged");
    } else {
      if (pushHash && location.hash !== "#home") history.pushState(null, "", "#home");
    }
    closeMobileSidebar();
    renderAll();
    if (route.view !== "lecture" || state.viewMode === "study") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function renderSidebar() {
    const lectures = getLectures();
    const total = totalSlidesCount();
    const done = doneCount();
    const pct = total ? Math.round((done / total) * 100) : 0;

    document.getElementById("sidebarOverallPct").textContent = `${pct}%`;
    document.getElementById("sidebarTotalSlides").textContent = `${total} سلايد`;
    document.getElementById("sidebarHomeBtn").classList.toggle("active", currentRoute.view === "home");

    const listEl = document.getElementById("sidebarLecList");
    listEl.innerHTML = lectures.map((l) => {
      const ld = lecDoneCount(l);
      const lp = Math.round((ld / l.slides.length) * 100);
      const active = currentRoute.view === "lecture" && currentRoute.lec === l.lecture;
      return `
        <button class="lec-nav-item ${active ? "active" : ""}" data-open-lec="${l.lecture}">
          <div class="lec-nav-top">
            <span class="lec-num-pill">L${l.lecture}</span>
            <span class="lec-nav-title" title="${esc(l.titleAr)}">${esc(l.titleAr)}</span>
          </div>
          <div class="lec-nav-meta">
            <span>${ld}/${l.slides.length}</span>
            <div class="mini-bar"><div style="width:${lp}%"></div></div>
            <span>${lp}%</span>
          </div>
        </button>
      `;
    }).join("");

    listEl.querySelectorAll("[data-open-lec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigate({ view: "lecture", lec: Number(btn.dataset.openLec), slide: 1 });
      });
    });

    const slideNavEl = document.getElementById("sidebarSlideNavContainer");
    const quizEl = document.getElementById("sidebarQuizContainer");

    if (currentRoute.view === "lecture") {
      const lec = getLec(currentRoute.lec);
      const filter = state.slideFilter || "all";
      const filtered = lec.slides.filter((s) => {
        const k = slideKey(lec.lecture, s.num);
        if (filter === "flagged") return !!state.flagged[k];
        if (filter === "undone") return !state.done[k];
        if (filter === "notes") return !!(s.speakerNotesEn && s.speakerNotesEn.trim());
        if (filter === "visual") return !!(s.visualTranscriptionEn && s.visualTranscriptionEn.trim()) || (s.math && s.math.length > 0);
        return true;
      });

      const filters = [
        { id: "all", label: "الكل" },
        { id: "undone", label: "لم تُفهم" },
        { id: "flagged", label: "مراجعة" },
        { id: "notes", label: "ملاحظات" },
        { id: "visual", label: "رسومات/معادلات" }
      ];

      slideNavEl.innerHTML = `
        <div class="slide-nav-card">
          <div class="side-section-title" style="padding:0;margin-bottom:8px;">
            <span>سلايدات محاضرة ${lec.lecture}</span>
            <span>${filtered.length}/${lec.slides.length}</span>
          </div>
          <div class="filter-pills">
            ${filters.map((f) => `<button class="filter-pill ${filter === f.id ? "active" : ""}" data-sfilter="${f.id}">${f.label}</button>`).join("")}
          </div>
          ${filtered.length ? `
            <div class="slide-grid">
              ${filtered.map((s) => {
                const k = slideKey(lec.lecture, s.num);
                const cls = [
                  "sgrid-btn",
                  state.done[k] ? "done" : "",
                  state.flagged[k] ? "flagged" : "",
                  s.hidden ? "hidden-slide" : "",
                  (s.speakerNotesEn && s.speakerNotesEn.trim()) ? "has-notes" : "",
                  (state.viewMode === "study" && currentRoute.slide === s.num) ? "active" : ""
                ].filter(Boolean).join(" ");
                return `<button class="${cls}" data-jump-slide="${s.num}" title="${esc(s.titleAr || s.titleEn)}">${s.num}</button>`;
              }).join("")}
            </div>
          ` : `<div style="font-size:12px;color:var(--muted);text-align:center;padding:12px 0;">لا توجد سلايدات مطابقة لهذا الفلتر.</div>`}
          <div class="legend">
            <span><i class="dot done"></i> فهمتها</span>
            <span><i class="dot flag"></i> مراجعة</span>
            <span><i class="dot note"></i> ملاحظات</span>
            <span><i class="dot hid"></i> مخفية بالأصل</span>
          </div>
        </div>
      `;

      slideNavEl.querySelectorAll("[data-sfilter]").forEach((b) => {
        b.addEventListener("click", () => {
          state.slideFilter = b.dataset.sfilter;
          saveState();
          renderSidebar();
        });
      });

      slideNavEl.querySelectorAll("[data-jump-slide]").forEach((b) => {
        b.addEventListener("click", () => {
          const slNum = Number(b.dataset.jumpSlide);
          if (state.viewMode === "booklet") {
            const target = document.getElementById(`slide-card-${lec.lecture}-${slNum}`);
            if (target) {
              closeMobileSidebar();
              target.scrollIntoView({ behavior: "smooth", block: "start" });
              return;
            }
          }
          navigate({ view: "lecture", lec: lec.lecture, slide: slNum, mode: "study" });
        });
      });

      quizEl.innerHTML = lec.quizFile ? `
        <a class="side-quiz-link" href="${encodeURI(lec.quizFile)}" target="_blank" rel="noopener">
          <div>
            <span>كويز المحاضرة ${lec.lecture}</span>
            <small>ملف منفصل في مجلد AI Issues Quizzes</small>
          </div>
          <span aria-hidden="true">↗</span>
        </a>
      ` : "";
    } else {
      slideNavEl.innerHTML = "";
      quizEl.innerHTML = `
        <button class="home-nav-btn ${currentRoute.view === "flagged" ? "active" : ""}" id="sidebarFlaggedBtn" style="font-size:13px;">
          <span>قائمة المراجعة</span>
          <span class="mono-pct">${flaggedList().length}</span>
        </button>
      `;
      document.getElementById("sidebarFlaggedBtn").addEventListener("click", () => navigate({ view: "flagged" }));
    }
  }

  function renderHome() {
    const lectures = getLectures();
    const total = totalSlidesCount();
    const done = doneCount();
    const flagged = flaggedList().length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const completedLecs = lectures.filter((l) => lecDoneCount(l) === l.slides.length).length;
    const resumeLec = state.lastLec && getLec(state.lastLec) ? state.lastLec : 1;
    const resumeSlide = state.lastLec ? state.lastSlide : 1;

    const main = document.getElementById("mainView");
    main.innerHTML = `
      <section class="hero">
        <div class="hero-eyebrow">Course 02-24-06409 · Lecture Guide</div>
        <h1>شرح مادة AI Security Issues<br/>محاضرة بمحاضرة وسلايد بسلايد</h1>
        <p>دليل دراسي مبني بالكامل على ملفات محاضرات الدكتور الثمانية دون حذف أو إضافة أي معلومة من خارجها. تعرض كل سلايد صورة السلايد الأصلية مع الشرح العربي البسيط لكل نقطة وجدول ومعادلة ورسمة وملاحظات الدكتور.</p>
        <div class="hero-promise">
          <span class="promise-chip">8 محاضرات كاملة (${total} سلايد)</span>
          <span class="promise-chip">صور السلايدات الأصلية ظاهرة دائمًا</span>
          <span class="promise-chip">شامل الجداول والمعادلات وملاحظات الدكتور</span>
          <span class="promise-chip">بدون أي إضافات من خارج المحاضرات</span>
        </div>
        <div class="hero-actions">
          <button class="btn primary" id="heroStartBtn">${state.lastLec ? `متابعة من المحاضرة ${resumeLec} · سلايد ${resumeSlide}` : "ابدأ من المحاضرة 1 · سلايد 1"}</button>
          <button class="btn" id="heroSearchBtn">بحث في المنهج</button>
          <button class="btn" id="heroFlaggedBtn">قائمة المراجعة (${flagged})</button>
          ${done > 0 ? `<button class="btn danger sm" id="resetProgressBtn">إعادة ضبط التقدم</button>` : ""}
        </div>
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">التقدم الكلي</div>
          <div class="stat-val accent">${pct}%</div>
          <div class="stat-meter"><div style="width:${pct}%"></div></div>
        </div>
        <div class="stat-card">
          <div class="stat-label">سلايدات مكتملة</div>
          <div class="stat-val success">${done}/${total}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">محاضرات مكتملة</div>
          <div class="stat-val">${completedLecs}/8</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">معلّم عليها للمراجعة</div>
          <div class="stat-val warn">${flagged}</div>
        </div>
      </section>

      <div class="section-heading">
        <h2>محاضرات المادة</h2>
        <p>اختر وضع المذاكرة سلايد بسلايد أو عرض الملزمة كاملة لأي محاضرة.</p>
      </div>

      <section class="lectures-grid">
        ${lectures.map((l) => {
          const ld = lecDoneCount(l);
          const lp = Math.round((ld / l.slides.length) * 100);
          const hiddenCnt = l.slides.filter((s) => s.hidden).length;
          const notesCnt = l.slides.filter((s) => s.speakerNotesEn && s.speakerNotesEn.trim()).length;
          return `
            <article class="lec-card">
              <div class="lec-card-head">
                <span class="lec-badge">Lecture ${l.lecture}</span>
                <span class="lec-count-pill">${l.slides.length} slides${hiddenCnt ? ` · ${hiddenCnt} hidden` : ""}${notesCnt ? ` · ${notesCnt} notes` : ""}</span>
              </div>
              <h3>${esc(l.titleAr)}</h3>
              <div class="en-sub">${esc(l.titleEn)}</div>
              <p class="lec-overview">${fmtAr(l.overviewAr)}</p>
              <div class="lec-file-tag">${esc(l.filename)}</div>
              <div class="lec-progress-row">
                <span>${ld} من ${l.slides.length} (${lp}%)</span>
                <div class="mini-bar"><div style="width:${lp}%"></div></div>
              </div>
              <div class="lec-card-actions">
                <button class="btn primary sm" data-card-study="${l.lecture}">ابدأ المذاكرة</button>
                <button class="btn sm" data-card-booklet="${l.lecture}">عرض الملزمة كاملة</button>
                ${l.quizFile ? `<a class="btn sm" href="${encodeURI(l.quizFile)}" target="_blank" rel="noopener">الكويز ↗</a>` : ""}
              </div>
            </article>
          `;
        }).join("")}
      </section>

      <div class="section-heading">
        <h2>الكويزات المتاحة في المجلد</h2>
        <p>روابط منفصلة لملفات <code>AI Issues Quizzes</code> — غير مدمجة داخل شرح المحاضرات.</p>
      </div>

      <section class="quizzes-box">
        <div class="quiz-chips">
          ${lectures.filter((l) => l.quizFile).map((l) => `<a class="quiz-chip" href="${encodeURI(l.quizFile)}" target="_blank" rel="noopener">كويز محاضرة ${l.lecture} ↗</a>`).join("")}
          <a class="quiz-chip final" href="${encodeURI("../AI Issues Quizzes/AI Issues Final Quiz.html")}" target="_blank" rel="noopener">Final Quiz (الامتحان الشامل) ↗</a>
        </div>
      </section>

      <footer class="site-footer">
        <span>يعمل بالكامل دون اتصال بالإنترنت · يتم حفظ التقدم تلقائيًا على الجهاز.</span>
        <span>المصدر الحصري: ملفات PowerPoint الثمانية الخاصة بالمادة (${total} سلايد).</span>
      </footer>
    `;

    document.getElementById("heroStartBtn").addEventListener("click", () => {
      navigate({ view: "lecture", lec: resumeLec, slide: resumeSlide, mode: "study" });
    });
    document.getElementById("heroSearchBtn").addEventListener("click", openSearch);
    document.getElementById("heroFlaggedBtn").addEventListener("click", () => navigate({ view: "flagged" }));
    const resetBtn = document.getElementById("resetProgressBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirm("هل أنت متأكد من مسح كل علامات التقدم والمراجعة؟")) {
          state.done = {};
          state.flagged = {};
          saveState();
          renderAll();
        }
      });
    }
    main.querySelectorAll("[data-card-study]").forEach((b) => {
      b.addEventListener("click", () => navigate({ view: "lecture", lec: Number(b.dataset.cardStudy), slide: 1, mode: "study" }));
    });
    main.querySelectorAll("[data-card-booklet]").forEach((b) => {
      b.addEventListener("click", () => navigate({ view: "lecture", lec: Number(b.dataset.cardBooklet), slide: 1, mode: "booklet" }));
    });
  }

  function renderFlagged() {
    const items = flaggedList();
    const main = document.getElementById("mainView");
    main.innerHTML = `
      <div class="lec-header">
        <div class="lec-header-top">
          <div>
            <span class="lec-badge">Review List</span>
            <h1>السلايدات المعلّم عليها للمراجعة (${items.length})</h1>
          </div>
          <button class="btn sm" id="backHomeFlag">العودة للرئيسية</button>
        </div>
      </div>
      ${items.length ? `
        <div class="lectures-grid">
          ${items.map(({ lec, lecTitleAr, slide }) => `
            <article class="lec-card">
              <div class="lec-card-head">
                <span class="lec-badge">L${lec} · Slide ${slide.num}</span>
                <button class="btn sm danger" data-unflag="${lec}:${slide.num}">إزالة</button>
              </div>
              <h3>${esc(slide.titleAr || slide.titleEn || `سلايد ${slide.num}`)}</h3>
              <div class="en-sub">${esc(slide.titleEn || "")}</div>
              <p class="lec-overview">${fmtAr(slide.takeawayAr || (slide.explanationAr && slide.explanationAr[0]) || "")}</p>
              <div class="lec-file-tag">${esc(lecTitleAr)}</div>
              <div class="lec-card-actions">
                <button class="btn primary sm" data-goto="${lec}:${slide.num}">فتح السلايد</button>
              </div>
            </article>
          `).join("")}
        </div>
      ` : `<div class="empty-state">لا توجد سلايدات معلّم عليها للمراجعة حاليًا. استخدم زر <strong>ارجعلها للمراجعة</strong> داخل أي سلايد لإضافتها هنا.</div>`}
    `;
    document.getElementById("backHomeFlag").addEventListener("click", () => navigate({ view: "home" }));
    main.querySelectorAll("[data-goto]").forEach((b) => {
      b.addEventListener("click", () => {
        const [lec, sl] = b.dataset.goto.split(":").map(Number);
        navigate({ view: "lecture", lec, slide: sl, mode: "study" });
      });
    });
    main.querySelectorAll("[data-unflag]").forEach((b) => {
      b.addEventListener("click", () => {
        delete state.flagged[b.dataset.unflag];
        saveState();
        renderAll();
      });
    });
  }

  function renderTables(tables) {
    if (!tables || !tables.length) return "";
    return tables.map((tbl) => {
      const headers = tbl.headers || [];
      const rows = tbl.rows || [];
      return `
        <div class="table-wrap">
          <table class="data-table">
            ${headers.length ? `<thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>` : ""}
            <tbody>
              ${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;
    }).join("");
  }

  function renderSlideCard(lec, slide, isBooklet = false) {
    const k = slideKey(lec.lecture, slide.num);
    const isDone = !!state.done[k];
    const isFlag = !!state.flagged[k];
    const hasNotes = !!(slide.speakerNotesEn && slide.speakerNotesEn.trim());
    const hasMath = !!(slide.math && slide.math.length);
    const hasTables = !!(slide.tables && slide.tables.length);
    const hasTerms = !!(slide.keyTerms && slide.keyTerms.length);

    return `
      <article class="slide-card" id="slide-card-${lec.lecture}-${slide.num}">
        <div class="slide-card-head">
          <div class="slide-meta-pills">
            <span class="pill num">Slide ${slide.num} / ${lec.slides.length}</span>
            ${slide.section ? `<span class="pill sec">${esc(slide.section)}</span>` : ""}
            ${slide.hidden ? `<span class="pill hidden-pill">مخفية داخل PowerPoint</span>` : ""}
            ${hasNotes ? `<span class="pill note-pill">بها ملاحظات دكتور</span>` : ""}
          </div>
          <div class="slide-actions">
            <button class="btn sm ${isDone ? "success" : ""}" data-toggle-done="${k}">
              ${isDone ? "✓ فهمتها" : "علّم كـ فهمتها"}
            </button>
            <button class="btn sm ${isFlag ? "warn" : ""}" data-toggle-flag="${k}">
              ${isFlag ? "في المراجعة" : "ارجعلها للمراجعة"}
            </button>
          </div>
        </div>

        <div class="slide-body">
          <div class="slide-titles">
            <h2>${esc(slide.titleAr || slide.titleEn || `سلايد ${slide.num}`)}</h2>
            ${slide.titleEn ? `<div class="title-en">${esc(slide.titleEn)}</div>` : ""}
          </div>

          ${slide.hidden ? `<div class="hidden-banner">تنبيه: هذه السلايد كانت مخفية (Hidden) داخل ملف الباوربوينت الأصلي، لكن تم تضمينها هنا بالكامل لعدم حذف أي شيء.</div>` : ""}

          <!-- Original Slide Image (always visible) -->
          <div class="slide-img-wrap" data-zoom-lec="${lec.lecture}" data-zoom-slide="${slide.num}" title="اضغط لتكبير صورة السلايد">
            <img src="${esc(slide.image)}" alt="Lecture ${lec.lecture} Slide ${slide.num}" loading="${isBooklet ? "lazy" : "eager"}" />
            <span class="img-overlay-hint">اضغط على الصورة للتكبير</span>
          </div>

          <!-- Faithful Arabic Explanation -->
          <section class="block explain">
            <div class="block-head">
              <span>شرح السلايد بالعربي</span>
            </div>
            <ul class="explain-list">
              ${(slide.explanationAr || []).map((pt) => `<li>${fmtAr(pt)}</li>`).join("")}
            </ul>
          </section>

          ${hasNotes && slide.speakerNotesAr ? `
            <section class="block notes-ar">
              <div class="block-head">
                <span>ملاحظات المتحدث (Speaker Notes)</span>
              </div>
              <p style="margin:0;white-space:pre-line;line-height:1.8;">${fmtAr(slide.speakerNotesAr)}</p>
            </section>
          ` : ""}

          ${slide.takeawayAr ? `
            <section class="block takeaway">
              <div class="block-head"><span>الخلاصة من هذه السلايد</span></div>
              <p class="takeaway-text">${fmtAr(slide.takeawayAr)}</p>
            </section>
          ` : ""}

          ${hasMath ? `
            <section class="block">
              <div class="block-head"><span>المعادلات</span></div>
              <div class="math-list">
                ${slide.math.map((m) => `<div class="math-box">${renderMathHtml(m)}</div>`).join("")}
              </div>
            </section>
          ` : ""}

          ${hasTables ? `
            <section class="block">
              <div class="block-head"><span>الجداول</span></div>
              ${renderTables(slide.tables)}
            </section>
          ` : ""}

          ${hasTerms ? `
            <section class="block">
              <div class="block-head"><span>مصطلحات هذه السلايد</span></div>
              <div class="terms-grid">
                ${slide.keyTerms.map((t) => `
                  <div class="term-card">
                    <strong>${esc(t.en)}</strong>
                    <span>${fmtAr(t.ar)}</span>
                  </div>
                `).join("")}
              </div>
            </section>
          ` : ""}

          ${hasNotes ? `
            <section class="block source-notes">
              <details class="source-details">
                <summary>نص Speaker Notes الأصلي (EN)</summary>
                <pre class="visual-pre">${esc(slide.speakerNotesEn)}</pre>
              </details>
            </section>
          ` : ""}
        </div>

        ${!isBooklet ? renderSlideFooterNav(lec, slide.num) : ""}
      </article>
    `;
  }

  function renderSlideFooterNav(lec, slideNum) {
    const prevLec = lec.lecture > 1 ? getLec(lec.lecture - 1) : null;
    const nextLec = lec.lecture < 8 ? getLec(lec.lecture + 1) : null;
    const canPrev = slideNum > 1;
    const canNext = slideNum < lec.slides.length;

    return `
      <div class="slide-nav-bar">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${canPrev
            ? `<button class="btn sm" id="prevSlideBtn">→ السلايد السابقة (${slideNum - 1})</button>`
            : prevLec
              ? `<button class="btn sm" id="prevLecBtn">→ نهاية المحاضرة ${prevLec.lecture}</button>`
              : `<button class="btn sm" disabled>→ بداية المنهج</button>`}
        </div>

        <form class="jump-form" id="jumpSlideForm">
          <span>سلايد</span>
          <input type="number" id="jumpSlideInput" min="1" max="${lec.slides.length}" value="${slideNum}" />
          <span>/ ${lec.slides.length}</span>
          <button class="btn sm" type="submit">انتقال</button>
        </form>

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${canNext
            ? `<button class="btn primary sm" id="nextSlideBtn">السلايد التالية (${slideNum + 1}) ←</button>`
            : nextLec
              ? `<button class="btn primary sm" id="nextLecBtn">المحاضرة التالية (${nextLec.lecture}) ←</button>`
              : `<button class="btn success sm" id="finishCourseBtn">نهاية المنهج — العودة للرئيسية</button>`}
        </div>
      </div>
    `;
  }

  function renderLecture() {
    const lec = getLec(currentRoute.lec);
    if (!lec) {
      navigate({ view: "home" });
      return;
    }
    const ld = lecDoneCount(lec);
    const lp = Math.round((ld / lec.slides.length) * 100);
    const isBooklet = state.viewMode === "booklet";
    const slideIdx = Math.max(0, Math.min(lec.slides.length - 1, (currentRoute.slide || 1) - 1));
    const currentSlide = lec.slides[slideIdx];

    const main = document.getElementById("mainView");
    main.innerHTML = `
      <section class="lec-header">
        <div class="lec-header-top">
          <div>
            <span class="lec-badge">Lecture ${lec.lecture} · ${lec.slides.length} Slides</span>
            <h1>${esc(lec.titleAr)}</h1>
            <div class="en-sub">${esc(lec.titleEn)} — ${esc(lec.filename)}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn sm" id="backHomeBtn">الرئيسية</button>
            ${lec.quizFile ? `<a class="btn sm" href="${encodeURI(lec.quizFile)}" target="_blank" rel="noopener">كويز المحاضرة ↗</a>` : ""}
          </div>
        </div>

        <p class="overview">${fmtAr(lec.overviewAr)}</p>

        <div class="view-toolbar">
          <div class="segmented" role="tablist">
            <button class="${!isBooklet ? "active" : ""}" id="modeStudyBtn" type="button">سلايد بسلايد</button>
            <button class="${isBooklet ? "active" : ""}" id="modeBookletBtn" type="button">عرض الملزمة كاملة</button>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:12.5px;color:var(--muted);">
            <span>التقدم: <strong style="color:var(--primary);font-family:var(--font-mono);direction:ltr;display:inline-block;">${ld}/${lec.slides.length} (${lp}%)</strong></span>
            ${isBooklet ? `<button class="btn sm" id="printLecBtn">طباعة / PDF</button>` : `<span style="font-size:11.5px;">اختصارات: <span class="kbd">←</span> التالي · <span class="kbd">→</span> السابق · <span class="kbd">M</span> فهمتها · <span class="kbd">B</span> مراجعة</span>`}
          </div>
        </div>
      </section>

      ${isBooklet
        ? lec.slides.map((s) => renderSlideCard(lec, s, true)).join("")
        : renderSlideCard(lec, currentSlide, false)}

      <footer class="site-footer">
        <span>المصدر الحصري: ملف <code>${esc(lec.filename)}</code> بدون حذف أو إضافة.</span>
        <span>
          ${lec.lecture > 1 ? `<a href="#lec-${lec.lecture - 1}/slide-1">→ المحاضرة السابقة (${lec.lecture - 1})</a> · ` : ""}
          ${lec.lecture < 8 ? `<a href="#lec-${lec.lecture + 1}/slide-1">المحاضرة التالية (${lec.lecture + 1}) ←</a>` : "نهاية المنهج"}
        </span>
      </footer>
    `;

    document.getElementById("backHomeBtn").addEventListener("click", () => navigate({ view: "home" }));
    document.getElementById("modeStudyBtn").addEventListener("click", () => {
      state.viewMode = "study";
      saveState();
      navigate({ view: "lecture", lec: lec.lecture, slide: currentSlide.num, mode: "study" });
    });
    document.getElementById("modeBookletBtn").addEventListener("click", () => {
      state.viewMode = "booklet";
      saveState();
      navigate({ view: "lecture", lec: lec.lecture, slide: 1, mode: "booklet" });
    });
    const printBtn = document.getElementById("printLecBtn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    bindSlideCardEvents(main);

    const prevBtn = document.getElementById("prevSlideBtn");
    if (prevBtn) prevBtn.addEventListener("click", () => navigate({ view: "lecture", lec: lec.lecture, slide: currentSlide.num - 1 }));
    const nextBtn = document.getElementById("nextSlideBtn");
    if (nextBtn) nextBtn.addEventListener("click", () => navigate({ view: "lecture", lec: lec.lecture, slide: currentSlide.num + 1 }));
    const prevLecBtn = document.getElementById("prevLecBtn");
    if (prevLecBtn) prevLecBtn.addEventListener("click", () => {
      const pl = getLec(lec.lecture - 1);
      navigate({ view: "lecture", lec: pl.lecture, slide: pl.slides.length });
    });
    const nextLecBtn = document.getElementById("nextLecBtn");
    if (nextLecBtn) nextLecBtn.addEventListener("click", () => navigate({ view: "lecture", lec: lec.lecture + 1, slide: 1 }));
    const finishBtn = document.getElementById("finishCourseBtn");
    if (finishBtn) finishBtn.addEventListener("click", () => navigate({ view: "home" }));

    const jumpForm = document.getElementById("jumpSlideForm");
    if (jumpForm) {
      jumpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = Number(document.getElementById("jumpSlideInput").value);
        if (val >= 1 && val <= lec.slides.length) {
          navigate({ view: "lecture", lec: lec.lecture, slide: val });
        }
      });
    }
  }

  function bindSlideCardEvents(container) {
    container.querySelectorAll("[data-toggle-done]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.toggleDone;
        if (state.done[k]) delete state.done[k];
        else state.done[k] = true;
        saveState();
        renderAllKeepScroll();
      });
    });

    container.querySelectorAll("[data-toggle-flag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.toggleFlag;
        if (state.flagged[k]) delete state.flagged[k];
        else state.flagged[k] = true;
        saveState();
        renderAllKeepScroll();
      });
    });

    container.querySelectorAll("[data-zoom-slide]").forEach((el) => {
      el.addEventListener("click", () => {
        openLightbox(Number(el.dataset.zoomLec), Number(el.dataset.zoomSlide));
      });
    });
  }

  function renderAllKeepScroll() {
    const y = window.scrollY;
    renderAll();
    window.scrollTo({ top: y, behavior: "instant" });
  }

  function renderAll() {
    applyAppearance();
    renderSidebar();
    if (currentRoute.view === "lecture") renderLecture();
    else if (currentRoute.view === "flagged") renderFlagged();
    else renderHome();
  }

  // Mobile sidebar
  function openMobileSidebar() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebarScrim").classList.add("open");
  }
  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarScrim").classList.remove("open");
  }

  // Search Modal
  function slideSearchBlob(s) {
    const parts = [
      s.titleAr || "",
      s.titleEn || "",
      s.section || "",
      (s.explanationAr || []).join(" "),
      s.takeawayAr || "",
      s.speakerNotesAr || "",
      s.speakerNotesEn || "",
      (s.math || []).join(" "),
      (s.keyTerms || []).map((t) => `${t.en} ${t.ar}`).join(" "),
      (s.tables || []).map((t) => (t.headers || []).join(" ") + " " + (t.rows || []).map((r) => r.join(" ")).join(" ")).join(" ")
    ];
    return parts.join(" \n ");
  }

  function makeSnippet(text, qLower) {
    const clean = text.replace(/[`*]/g, "").replace(/\s+/g, " ").trim();
    const idx = clean.toLowerCase().indexOf(qLower);
    if (idx === -1) return esc(clean.slice(0, 150)) + (clean.length > 150 ? "..." : "");
    const start = Math.max(0, idx - 55);
    const end = Math.min(clean.length, idx + qLower.length + 95);
    const slice = clean.slice(start, end);
    const escSlice = esc(slice);
    const escQ = esc(qLower).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(${escQ})`, "gi");
    const prefix = start > 0 ? "..." : "";
    const suffix = end < clean.length ? "..." : "";
    return prefix + escSlice.replace(re, "<mark>$1</mark>") + suffix;
  }

  function runSearch(query) {
    const q = (query || "").trim();
    const resEl = document.getElementById("searchResults");
    const cntEl = document.getElementById("searchCountLabel");
    if (!q) {
      cntEl.textContent = "اكتب أي مصطلح للبحث داخل الشرح العربي، الجداول، المعادلات، وملاحظات الدكتور.";
      resEl.innerHTML = `<div class="search-empty">ابدأ الكتابة للبحث في جميع الـ ${totalSlidesCount()} سلايد.</div>`;
      return;
    }
    const qLower = q.toLowerCase();
    const hits = [];
    for (const lec of getLectures()) {
      for (const s of lec.slides) {
        const blob = slideSearchBlob(s);
        if (blob.toLowerCase().includes(qLower)) {
          let score = 0;
          if ((s.titleEn || "").toLowerCase().includes(qLower) || (s.titleAr || "").toLowerCase().includes(qLower)) score += 3;
          hits.push({ lec, slide: s, score, snippet: makeSnippet(blob, qLower) });
        }
      }
    }
    hits.sort((a, b) => b.score - a.score || a.lec.lecture - b.lec.lecture || a.slide.num - b.slide.num);
    cntEl.textContent = `تم العثور على ${hits.length} نتيجة${hits.length > 60 ? " (عرض أول 60)" : ""}.`;
    if (!hits.length) {
      resEl.innerHTML = `<div class="search-empty">لا توجد نتائج مطابقة لـ "<strong>${esc(q)}</strong>". جرب كلمة أقصر أو بالإنجليزي.</div>`;
      return;
    }
    resEl.innerHTML = hits.slice(0, 60).map(({ lec, slide, snippet }) => `
      <button class="search-hit" data-hit-lec="${lec.lecture}" data-hit-slide="${slide.num}">
        <div class="search-hit-top">
          <span>Lecture ${lec.lecture} · Slide ${slide.num}${slide.hidden ? " · مخفية" : ""}</span>
          <span>${esc(slide.section || lec.titleAr)}</span>
        </div>
        <div class="search-hit-title">${esc(slide.titleAr || slide.titleEn)}</div>
        <div class="search-hit-snippet">${snippet}</div>
      </button>
    `).join("");

    resEl.querySelectorAll("[data-hit-lec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeSearch();
        navigate({ view: "lecture", lec: Number(btn.dataset.hitLec), slide: Number(btn.dataset.hitSlide), mode: "study" });
      });
    });
  }

  function openSearch() {
    document.getElementById("searchModal").classList.add("open");
    const inp = document.getElementById("searchInput");
    inp.focus();
    runSearch(inp.value);
  }
  function closeSearch() {
    document.getElementById("searchModal").classList.remove("open");
  }

  // Lightbox
  let lbLec = null;
  let lbSlide = 1;
  function updateLightbox() {
    const lec = getLec(lbLec);
    if (!lec) return;
    const s = lec.slides[lbSlide - 1];
    document.getElementById("lightboxTitle").textContent = `L${lec.lecture} · Slide ${s.num}/${lec.slides.length} — ${s.titleAr || s.titleEn}`;
    const img = document.getElementById("lightboxImg");
    img.src = s.image;
    img.style.transform = `scale(${lbZoom})`;
    document.getElementById("lbZoomResetBtn").textContent = `${Math.round(lbZoom * 100)}%`;
    document.getElementById("lbPrevBtn").disabled = lbSlide <= 1;
    document.getElementById("lbNextBtn").disabled = lbSlide >= lec.slides.length;
  }
  function openLightbox(lecNum, slideNum) {
    lbLec = lecNum;
    lbSlide = slideNum;
    lbZoom = 1;
    updateLightbox();
    document.getElementById("lightbox").classList.add("open");
  }
  function closeLightbox() {
    document.getElementById("lightbox").classList.remove("open");
  }

  // Global controls
  document.getElementById("mobileMenuBtn").addEventListener("click", openMobileSidebar);
  document.getElementById("sidebarScrim").addEventListener("click", closeMobileSidebar);
  document.getElementById("brandHomeBtn").addEventListener("click", () => navigate({ view: "home" }));
  document.getElementById("sidebarHomeBtn").addEventListener("click", () => navigate({ view: "home" }));

  document.getElementById("fontUpBtn").addEventListener("click", () => {
    state.fontScale = Math.min(1.28, Number((state.fontScale + 0.08).toFixed(2)));
    saveState();
    applyAppearance();
  });
  document.getElementById("fontDownBtn").addEventListener("click", () => {
    state.fontScale = Math.max(0.86, Number((state.fontScale - 0.08).toFixed(2)));
    saveState();
    applyAppearance();
  });
  document.getElementById("fontResetBtn").addEventListener("click", () => {
    state.fontScale = 1;
    saveState();
    applyAppearance();
  });

  document.getElementById("openSearchBtn").addEventListener("click", openSearch);
  document.getElementById("closeSearchBtn").addEventListener("click", closeSearch);
  document.getElementById("searchModal").addEventListener("click", (e) => {
    if (e.target.id === "searchModal") closeSearch();
  });
  let searchTimer = null;
  document.getElementById("searchInput").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => runSearch(e.target.value), 100);
  });

  document.getElementById("lbCloseBtn").addEventListener("click", closeLightbox);
  document.getElementById("lbZoomInBtn").addEventListener("click", () => { lbZoom = Math.min(3, lbZoom + 0.25); updateLightbox(); });
  document.getElementById("lbZoomOutBtn").addEventListener("click", () => { lbZoom = Math.max(0.5, lbZoom - 0.25); updateLightbox(); });
  document.getElementById("lbZoomResetBtn").addEventListener("click", () => { lbZoom = 1; updateLightbox(); });
  document.getElementById("lbPrevBtn").addEventListener("click", () => { if (lbSlide > 1) { lbSlide--; updateLightbox(); } });
  document.getElementById("lbNextBtn").addEventListener("click", () => {
    const lec = getLec(lbLec);
    if (lec && lbSlide < lec.slides.length) { lbSlide++; updateLightbox(); }
  });
  document.getElementById("lightboxStage").addEventListener("click", (e) => {
    if (e.target.id === "lightboxStage") closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    const inInput = ["INPUT", "TEXTAREA", "SELECT"].includes((document.activeElement || {}).tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
      return;
    }
    if (e.key === "Escape") {
      if (document.getElementById("lightbox").classList.contains("open")) { closeLightbox(); return; }
      if (document.getElementById("searchModal").classList.contains("open")) { closeSearch(); return; }
      closeMobileSidebar();
      return;
    }
    if (inInput) return;

    if (document.getElementById("lightbox").classList.contains("open")) {
      if (e.key === "ArrowLeft") document.getElementById("lbNextBtn").click();
      if (e.key === "ArrowRight") document.getElementById("lbPrevBtn").click();
      return;
    }
    if (e.key === "/") {
      e.preventDefault();
      openSearch();
      return;
    }
    if (currentRoute.view === "lecture" && state.viewMode === "study") {
      const lec = getLec(currentRoute.lec);
      if (!lec) return;
      if (e.key === "ArrowLeft" && currentRoute.slide < lec.slides.length) {
        navigate({ view: "lecture", lec: lec.lecture, slide: currentRoute.slide + 1 });
      } else if (e.key === "ArrowRight" && currentRoute.slide > 1) {
        navigate({ view: "lecture", lec: lec.lecture, slide: currentRoute.slide - 1 });
      } else if (e.key.toLowerCase() === "m") {
        const k = slideKey(lec.lecture, currentRoute.slide);
        if (state.done[k]) delete state.done[k]; else state.done[k] = true;
        saveState();
        renderAllKeepScroll();
      } else if (e.key.toLowerCase() === "b") {
        const k = slideKey(lec.lecture, currentRoute.slide);
        if (state.flagged[k]) delete state.flagged[k]; else state.flagged[k] = true;
        saveState();
        renderAllKeepScroll();
      } else if (e.key.toLowerCase() === "z") {
        openLightbox(lec.lecture, currentRoute.slide);
      }
    }
  });

  window.addEventListener("popstate", () => {
    currentRoute = parseHash();
    renderAll();
  });

  // Boot
  currentRoute = parseHash();
  renderAll();
})();
