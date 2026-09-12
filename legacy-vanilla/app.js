/* ============================================================
   CS Akademiya — app shell
   Expects window.CS_MODULES to be populated by content/*.js
   before this script runs its init (see index.html load order).
   ============================================================ */
(function () {
  "use strict";

  var STORAGE_LANG = "cs_lang";
  var STORAGE_PROGRESS = "cs_progress";
  var STORAGE_LAST = "cs_last";
  var STORAGE_THEME = "cs_theme";

  var UI = {
    uz: {
      home: "Bosh sahifa",
      siteName: "CS Akademiya",
      tagline: "Kompyuter fanlarini noldan chuqur o'rganing — o'zbek va ingliz tilida, hammasi bitta joyda.",
      continueTitle: "Davom eting",
      continueBtn: "Davom etish",
      startBtn: "Boshlash",
      modulesHeading: "Modullar",
      lessonsWord: "dars",
      overview: "Modul haqida",
      lessonsInModule: "Darslar",
      prev: "Oldingi",
      next: "Keyingi",
      markComplete: "Dars sifatida belgilash",
      completed: "Bajarildi",
      undo: "Bekor qilish",
      quizHeading: "Bilimni tekshirish",
      checkAnswers: "Javoblarni tekshirish",
      quizPass: "Ajoyib! Siz barcha savollarga to'g'ri javob berdingiz.",
      quizFail: "Ba'zi javoblar noto'g'ri. Qayta urinib ko'ring.",
      progressLabel: "Umumiy progress",
      backToModule: "Modulga qaytish",
      searchPlaceholder: "Qidirish...",
      notFound: "Sahifa topilmadi.",
      goHome: "Bosh sahifaga qaytish",
      lessonOf: "dan",
    },
    en: {
      home: "Home",
      siteName: "CS Academy",
      tagline: "Learn computer science deeply from zero — in Uzbek and English, all in one place.",
      continueTitle: "Continue learning",
      continueBtn: "Continue",
      startBtn: "Start",
      modulesHeading: "Modules",
      lessonsWord: "lessons",
      overview: "About this module",
      lessonsInModule: "Lessons",
      prev: "Previous",
      next: "Next",
      markComplete: "Mark lesson as complete",
      completed: "Completed",
      undo: "Undo",
      quizHeading: "Check your knowledge",
      checkAnswers: "Check answers",
      quizPass: "Great! All your answers are correct.",
      quizFail: "Some answers are incorrect. Try again.",
      progressLabel: "Overall progress",
      backToModule: "Back to module",
      searchPlaceholder: "Search...",
      notFound: "Page not found.",
      goHome: "Back to home",
      lessonOf: "of",
    },
  };

  function t(key) {
    var lang = getLang();
    return (UI[lang] && UI[lang][key]) || UI.uz[key] || key;
  }

  function getLang() {
    return localStorage.getItem(STORAGE_LANG) === "en" ? "en" : "uz";
  }
  function setLang(l) {
    try { localStorage.setItem(STORAGE_LANG, l); } catch (e) {}
  }

  function getProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_PROGRESS) || "{}");
    } catch (e) {
      return {};
    }
  }
  function setProgress(p) {
    try { localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(p)); } catch (e) {}
  }
  function isDone(lessonId) {
    return !!getProgress()[lessonId];
  }
  function setDone(lessonId, val) {
    var p = getProgress();
    if (val) p[lessonId] = true; else delete p[lessonId];
    setProgress(p);
  }
  function setLast(moduleId, lessonId) {
    try { localStorage.setItem(STORAGE_LAST, JSON.stringify({ m: moduleId, l: lessonId })); } catch (e) {}
  }
  function getLast() {
    try { return JSON.parse(localStorage.getItem(STORAGE_LAST) || "null"); } catch (e) { return null; }
  }

  function getModules() {
    var mods = (window.CS_MODULES || []).slice();
    mods.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    return mods;
  }
  function getModule(id) {
    return getModules().filter(function (m) { return m.id === id; })[0];
  }
  function getLesson(moduleId, lessonId) {
    var m = getModule(moduleId);
    if (!m) return null;
    var lesson = (m.lessons || []).filter(function (l) { return l.id === lessonId; })[0];
    return lesson ? { module: m, lesson: lesson } : null;
  }
  function allLessonIds(m) {
    return (m.lessons || []).map(function (l) { return l.id; });
  }
  function moduleProgress(m) {
    var ids = allLessonIds(m);
    if (!ids.length) return 0;
    var p = getProgress();
    var done = ids.filter(function (id) { return p[id]; }).length;
    return Math.round((done / ids.length) * 100);
  }
  function overallProgress() {
    var mods = getModules();
    var total = 0, done = 0;
    var p = getProgress();
    mods.forEach(function (m) {
      (m.lessons || []).forEach(function (l) {
        total++;
        if (p[l.id]) done++;
      });
    });
    return total ? Math.round((done / total) * 100) : 0;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------------- Router ---------------- */
  function parseHash() {
    var h = location.hash.replace(/^#\/?/, "");
    if (!h) return { view: "home" };
    var parts = h.split("/").filter(Boolean);
    if (parts[0] === "module" && parts[1]) return { view: "module", moduleId: decodeURIComponent(parts[1]) };
    if (parts[0] === "lesson" && parts[1] && parts[2]) {
      return { view: "lesson", moduleId: decodeURIComponent(parts[1]), lessonId: decodeURIComponent(parts[2]) };
    }
    return { view: "home" };
  }

  function navigate(hash) {
    location.hash = hash;
  }

  /* ---------------- Rendering ---------------- */
  var root, sidebarEl, contentEl, progressPillEl, topTitleEl, overlayEl;

  function render() {
    var route = parseHash();
    renderSidebar(route);
    renderTopbar(route);
    if (route.view === "module") {
      renderModulePage(route.moduleId);
    } else if (route.view === "lesson") {
      renderLessonPage(route.moduleId, route.lessonId);
    } else {
      renderHome();
    }
    window.scrollTo({ top: 0 });
    closeSidebarMobile();
  }

  function renderTopbar(route) {
    var lang = getLang();
    var title = t("siteName");
    if (route.view === "module") {
      var m = getModule(route.moduleId);
      if (m) title = m.title[lang];
    } else if (route.view === "lesson") {
      var found = getLesson(route.moduleId, route.lessonId);
      if (found) title = found.lesson.title[lang];
    }
    topTitleEl.textContent = title;
    var pct = overallProgress();
    progressPillEl.innerHTML =
      '<span>' + esc(t("progressLabel")) + ': ' + pct + '%</span>' +
      '<span class="bar"><span style="width:' + pct + '%"></span></span>';
  }

  function renderSidebar(route) {
    var lang = getLang();
    var mods = getModules();
    var p = getProgress();
    var html = "";
    mods.forEach(function (m) {
      var isOpen = route.moduleId === m.id || (route.view === "home" && false);
      var pct = moduleProgress(m);
      html += '<div class="nav-module' + (isOpen ? " open" : "") + '" data-module="' + esc(m.id) + '">';
      html += '<button class="nav-module-btn" data-toggle-module="' + esc(m.id) + '">';
      html += '<span class="icon">' + (m.icon || "📘") + "</span>";
      html += '<span>' + esc(m.title[lang]) + "</span>";
      html += '<span class="nav-module-progress">' + pct + "%</span>";
      html += '<span class="chev">&#9656;</span>';
      html += "</button>";
      html += '<div class="nav-lessons">';
      (m.lessons || []).forEach(function (l) {
        var active = route.view === "lesson" && route.moduleId === m.id && route.lessonId === l.id;
        var done = !!p[l.id];
        html += '<button class="nav-lesson' + (active ? " active" : "") + (done ? " done" : "") +
          '" data-goto="lesson/' + esc(m.id) + "/" + esc(l.id) + '">';
        html += '<span class="dot"></span><span>' + esc(l.title[lang]) + "</span>";
        html += "</button>";
      });
      html += "</div></div>";
    });
    sidebarEl.querySelector(".nav-scroll").innerHTML = html;
  }

  function renderHome() {
    var lang = getLang();
    var mods = getModules();
    var last = getLast();
    var html = '<div class="hero">';
    html += "<h1>" + esc(t("siteName")) + "</h1>";
    html += "<p>" + esc(t("tagline")) + "</p>";
    if (last && getLesson(last.m, last.l)) {
      var found = getLesson(last.m, last.l);
      html += '<div class="continue-card">';
      html += "<div><strong>" + esc(t("continueTitle")) + "</strong><br><span style=\"color:var(--text-dim);font-size:.85rem;\">" +
        esc(found.module.title[lang]) + " &middot; " + esc(found.lesson.title[lang]) + "</span></div>";
      html += '<button class="go-btn" data-goto="lesson/' + esc(last.m) + "/" + esc(last.l) + '">' + esc(t("continueBtn")) + "</button>";
      html += "</div>";
    }
    html += "</div>";
    html += "<h2 style=\"font-size:1.05rem;margin:8px 0 2px;\">" + esc(t("modulesHeading")) + "</h2>";
    html += '<div class="module-grid">';
    mods.forEach(function (m) {
      var pct = moduleProgress(m);
      var count = (m.lessons || []).length;
      html += '<div class="module-card" data-goto="module/' + esc(m.id) + '">';
      html += '<div class="top"><span class="icon">' + (m.icon || "📘") + "</span><h3>" + esc(m.title[lang]) + "</h3></div>";
      html += "<p>" + esc(m.description ? m.description[lang] : "") + "</p>";
      html += '<div class="mini-bar"><span style="width:' + pct + '%"></span></div>';
      html += '<div class="meta">' + count + " " + esc(t("lessonsWord")) + " &middot; " + pct + "%</div>";
      html += "</div>";
    });
    html += "</div>";
    html += '<div class="footer-note">CS Akademiya &middot; local self-contained learning site</div>';
    contentEl.innerHTML = html;
  }

  function renderModulePage(moduleId) {
    var lang = getLang();
    var m = getModule(moduleId);
    if (!m) return renderNotFound();
    var p = getProgress();
    var html = '<div class="breadcrumb"><a href="#/">' + esc(t("home")) + '</a> / ' + esc(m.title[lang]) + "</div>";
    html += '<div class="lesson-header"><h1>' + (m.icon || "") + " " + esc(m.title[lang]) + "</h1></div>";
    if (m.description) html += "<p style=\"color:var(--text-dim);\">" + esc(m.description[lang]) + "</p>";
    var pct = moduleProgress(m);
    html += '<div class="mini-bar" style="max-width:300px;margin:14px 0;"><span style="width:' + pct + '%"></span></div>';
    html += "<h3 style=\"margin-top:22px;\">" + esc(t("lessonsInModule")) + "</h3>";
    (m.lessons || []).forEach(function (l, idx) {
      var done = !!p[l.id];
      html += '<div class="lesson-list-item' + (done ? " done" : "") + '" data-goto="lesson/' + esc(m.id) + "/" + esc(l.id) + '">';
      html += '<div class="num">' + (idx + 1) + "</div>";
      html += '<div class="title">' + esc(l.title[lang]) + "</div>";
      if (done) html += '<div class="check">&#10003;</div>';
      html += "</div>";
    });
    contentEl.innerHTML = html;
  }

  function renderLessonPage(moduleId, lessonId) {
    var lang = getLang();
    var found = getLesson(moduleId, lessonId);
    if (!found) return renderNotFound();
    var m = found.module, l = found.lesson;
    setLast(moduleId, lessonId);
    var ids = allLessonIds(m);
    var idx = ids.indexOf(lessonId);
    var prevLesson = idx > 0 ? m.lessons[idx - 1] : null;
    var nextLesson = idx < m.lessons.length - 1 ? m.lessons[idx + 1] : null;
    var done = isDone(lessonId);

    var html = '<div class="breadcrumb"><a href="#/">' + esc(t("home")) + '</a> / <a href="#/module/' + esc(m.id) + '">' + esc(m.title[lang]) + '</a> / ' + esc(l.title[lang]) + "</div>";
    html += '<div class="lesson-header"><h1>' + esc(l.title[lang]) + "</h1>";
    html += '<div style="color:var(--text-dim);font-size:.8rem;">' + (idx + 1) + " " + esc(t("lessonOf")) + " " + m.lessons.length + "</div></div>";
    html += '<div class="lesson-body">' + (l.content ? l.content[lang] || l.content.uz || "" : "") + "</div>";

    html += '<div class="mark-complete">';
    if (done) {
      html += '<span class="ok">&#10003; ' + esc(t("completed")) + '</span>';
      html += '<button class="undo" data-action="undo-complete" data-lesson="' + esc(lessonId) + '">' + esc(t("undo")) + "</button>";
    } else {
      html += '<button data-action="mark-complete" data-lesson="' + esc(lessonId) + '">' + esc(t("markComplete")) + "</button>";
    }
    html += "</div>";

    if (l.quiz && l.quiz.length) {
      html += renderQuiz(l, lang);
    }

    html += '<div class="lesson-nav">';
    if (prevLesson) {
      html += '<button data-goto="lesson/' + esc(m.id) + "/" + esc(prevLesson.id) + '"><span class="dir">&larr; ' + esc(t("prev")) + '</span>' + esc(prevLesson.title[lang]) + "</button>";
    } else {
      html += '<button disabled><span class="dir">&larr; ' + esc(t("prev")) + "</span>&mdash;</button>";
    }
    if (nextLesson) {
      html += '<button data-goto="lesson/' + esc(m.id) + "/" + esc(nextLesson.id) + '" style="text-align:right;"><span class="dir">' + esc(t("next")) + ' &rarr;</span>' + esc(nextLesson.title[lang]) + "</button>";
    } else {
      html += '<button data-goto="module/' + esc(m.id) + '" style="text-align:right;"><span class="dir">' + esc(t("backToModule")) + "</span>&mdash;</button>";
    }
    html += "</div>";

    contentEl.innerHTML = html;
  }

  function renderQuiz(lesson, lang) {
    var html = '<div class="quiz" data-quiz-for="' + esc(lesson.id) + '">';
    html += "<h3>" + esc(t("quizHeading")) + "</h3>";
    lesson.quiz.forEach(function (q, qi) {
      html += '<div class="quiz-q" data-q="' + qi + '">';
      html += '<div class="q-text">' + (qi + 1) + ". " + esc(q.q[lang] || q.q.uz) + "</div>";
      (q.options || []).forEach(function (opt, oi) {
        var optText = typeof opt === "string" ? opt : (opt[lang] || opt.uz);
        html += '<label class="quiz-opt" data-opt="' + oi + '">';
        html += '<input type="radio" name="q-' + esc(lesson.id) + "-" + qi + '" value="' + oi + '"> ';
        html += '<span>' + esc(optText) + "</span>";
        html += "</label>";
      });
      html += "</div>";
    });
    html += '<div class="quiz-actions">';
    html += '<button data-action="check-quiz" data-lesson="' + esc(lesson.id) + '">' + esc(t("checkAnswers")) + "</button>";
    html += '<span class="quiz-result" data-quiz-result></span>';
    html += "</div></div>";
    return html;
  }

  function renderNotFound() {
    contentEl.innerHTML = "<h1>404</h1><p>" + esc(t("notFound")) + '</p><button data-goto="" class="go-btn" style="background:var(--accent);color:#fff;border:none;padding:9px 16px;border-radius:8px;cursor:pointer;">' + esc(t("goHome")) + "</button>";
  }

  /* ---------------- Events ---------------- */
  function onBodyClick(e) {
    var gotoEl = e.target.closest("[data-goto]");
    if (gotoEl) {
      e.preventDefault();
      navigate("#/" + gotoEl.getAttribute("data-goto"));
      return;
    }
    var toggleEl = e.target.closest("[data-toggle-module]");
    if (toggleEl) {
      var id = toggleEl.getAttribute("data-toggle-module");
      var wrap = sidebarEl.querySelector('.nav-module[data-module="' + cssEscape(id) + '"]');
      if (wrap) wrap.classList.toggle("open");
      return;
    }
    var markEl = e.target.closest('[data-action="mark-complete"]');
    if (markEl) {
      setDone(markEl.getAttribute("data-lesson"), true);
      render();
      return;
    }
    var undoEl = e.target.closest('[data-action="undo-complete"]');
    if (undoEl) {
      setDone(undoEl.getAttribute("data-lesson"), false);
      render();
      return;
    }
    var optEl = e.target.closest(".quiz-opt");
    if (optEl) {
      var qBlock = optEl.closest(".quiz-q");
      qBlock.querySelectorAll(".quiz-opt").forEach(function (o) { o.classList.remove("selected"); });
      optEl.classList.add("selected");
      var input = optEl.querySelector("input");
      if (input) input.checked = true;
      return;
    }
    var checkEl = e.target.closest('[data-action="check-quiz"]');
    if (checkEl) {
      checkQuiz(checkEl.getAttribute("data-lesson"));
      return;
    }
    var langBtn = e.target.closest("[data-lang]");
    if (langBtn) {
      setLang(langBtn.getAttribute("data-lang"));
      render();
      return;
    }
    if (e.target.closest("#menuBtn")) {
      sidebarEl.classList.toggle("open");
      overlayEl.classList.toggle("show", sidebarEl.classList.contains("open"));
      return;
    }
    if (e.target === overlayEl) {
      closeSidebarMobile();
    }
  }

  function cssEscape(s) {
    return String(s).replace(/["\\]/g, "\\$&");
  }

  function closeSidebarMobile() {
    if (window.innerWidth <= 880) {
      sidebarEl.classList.remove("open");
      overlayEl.classList.remove("show");
    }
  }

  function checkQuiz(lessonId) {
    var route = parseHash();
    var found = getLesson(route.moduleId, lessonId);
    if (!found) return;
    var lesson = found.lesson;
    var quizEl = document.querySelector('.quiz[data-quiz-for="' + cssEscape(lessonId) + '"]');
    if (!quizEl) return;
    var allCorrect = true;
    lesson.quiz.forEach(function (q, qi) {
      var qBlock = quizEl.querySelector('.quiz-q[data-q="' + qi + '"]');
      var selected = qBlock.querySelector("input:checked");
      var selIdx = selected ? parseInt(selected.value, 10) : -1;
      var opts = qBlock.querySelectorAll(".quiz-opt");
      opts.forEach(function (opt, oi) {
        opt.classList.remove("correct", "incorrect");
        if (oi === q.correct) opt.classList.add("correct");
        else if (oi === selIdx) opt.classList.add("incorrect");
      });
      if (selIdx !== q.correct) allCorrect = false;
    });
    var resultEl = quizEl.querySelector("[data-quiz-result]");
    if (allCorrect) {
      resultEl.textContent = t("quizPass");
      resultEl.className = "quiz-result pass";
      setDone(lessonId, true);
      setTimeout(render, 900);
    } else {
      resultEl.textContent = t("quizFail");
      resultEl.className = "quiz-result fail";
    }
  }

  function renderLangToggle() {
    var lang = getLang();
    document.getElementById("langToggle").innerHTML =
      '<button data-lang="uz" class="' + (lang === "uz" ? "active" : "") + '">UZ</button>' +
      '<button data-lang="en" class="' + (lang === "en" ? "active" : "") + '">EN</button>';
  }

  function init() {
    root = document.getElementById("app");
    sidebarEl = document.getElementById("sidebar");
    contentEl = document.getElementById("content");
    progressPillEl = document.getElementById("progressPill");
    topTitleEl = document.getElementById("topTitle");
    overlayEl = document.getElementById("overlay");

    document.body.addEventListener("click", onBodyClick);
    window.addEventListener("hashchange", function () {
      render();
      renderLangToggle();
    });

    renderLangToggle();
    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
