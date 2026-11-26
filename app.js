/* 21CSC201J DSA Exam Study Hub - Main Application Logic */
(function () {
  "use strict";

  var KEYS = {
    theme: "dsa-theme",
    checks: "dsa-hub-checks-v1",
    mcq: "dsa-mcq-stats-v1",
    sm2: "dsa-flashcards-sm2-v1",
    pomo: "dsa-pomodoro-v1",
    tab: "dsa-active-tab-v1"
  };

  var UNIT_NAMES = {
    1: "Unit 1: Pointers, Structs, DMA & Complexity",
    2: "Unit 2: Arrays, Linked Lists & Polynomials",
    3: "Unit 3: Stacks, Infix/Postfix & Queues",
    4: "Unit 4: Trees, BST, AVL, B-Tree & Hashing",
    5: "Unit 5: Graphs, BFS/DFS, MST & Dijkstra"
  };

  var POMO_SECS = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };

  var state = {
    activeTab: "plan",
    checks: loadJSON(KEYS.checks, { timetable: {}, subtasks: {}, pyqs: {}, videos: {}, imp: {} }),
    mcqStats: loadJSON(KEYS.mcq, { answers: {}, wrongIds: [] }),
    sm2: loadJSON(KEYS.sm2, {}),
    pomo: loadJSON(KEYS.pomo, {
      mode: "focus",
      remainingSec: POMO_SECS.focus,
      running: false,
      targetEnd: null,
      completedSessions: 0,
      soundOn: true
    }),
    mcqFilter: { search: "", unit: "all", paper: "all", mode: "study", hideAnswers: false },
    stepFilter: { unit: "all" },
    formulaHide: false,
    flashFilter: { unit: "all", dueOnly: false, index: 0, flipped: false },
    pyqFilter: { search: "", unit: "all", paper: "all", type: "all" },
    videoFilter: { showSkip: false },
    calcExtScore: 65,
    typesetChain: Promise.resolve(),
    pomoInterval: null
  };

  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* ignore quota errors */
    }
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatText(str) {
    var safe = escapeHtml(str);
    safe = safe.replace(/```[a-zA-Z]*\n?([\s\S]*?)```/g, function (_, code) {
      return "<pre><code>" + code.trim() + "</code></pre>";
    });
    safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/\n/g, "<br>");
    return safe;
  }

  function unitNum(u) {
    var n = parseInt(u, 10);
    return n >= 1 && n <= 5 ? n : 1;
  }

  function getAllPapers() {
    var p1 = Array.isArray(window.DSA_PAPERS_PART1) ? window.DSA_PAPERS_PART1 : [];
    var p2 = Array.isArray(window.DSA_PAPERS_PART2) ? window.DSA_PAPERS_PART2 : [];
    return p1.concat(p2);
  }

  function getAllMcqs() {
    var papers = getAllPapers();
    var out = [];
    for (var i = 0; i < papers.length; i++) {
      var paper = papers[i];
      var mcqs = Array.isArray(paper.mcqs) ? paper.mcqs : [];
      for (var j = 0; j < mcqs.length; j++) {
        var m = mcqs[j];
        out.push({
          id: m.id || (paper.id + "-q" + (m.qNum || j + 1)),
          paperId: m.paperId || paper.id,
          paperLabel: m.paperLabel || paper.label || paper.id,
          qNum: m.qNum || j + 1,
          unit: unitNum(m.unit),
          co: m.co || "",
          bl: m.bl || "",
          topic: m.topic || "",
          question: m.question || "",
          diagramSvg: m.diagramSvg || "",
          options: m.options || {},
          answer: String(m.answer || "").trim().toUpperCase(),
          why: m.why || ""
        });
      }
    }
    return out;
  }

  function getAllLongQuestions() {
    var papers = getAllPapers();
    var out = [];
    for (var i = 0; i < papers.length; i++) {
      var paper = papers[i];
      var parts = [
        { list: paper.partB || [], section: "Part B" },
        { list: paper.partC || [], section: "Part C" }
      ];
      for (var p = 0; p < parts.length; p++) {
        var list = parts[p].list;
        for (var j = 0; j < list.length; j++) {
          var q = list[j];
          out.push({
            id: q.id || (paper.id + "-" + parts[p].section.replace(/\s+/g, "").toLowerCase() + "-" + (q.qNum || j + 1) + (q.choiceLabel || "")),
            paperId: paper.id,
            paperLabel: paper.label || paper.id,
            section: parts[p].section,
            qNum: q.qNum || "",
            orGroup: q.orGroup || "",
            choiceLabel: q.choiceLabel || "",
            marks: q.marks || (parts[p].section === "Part C" ? 15 : 8),
            unit: unitNum(q.unit),
            topic: q.topic || "",
            question: q.question || "",
            diagramSvg: q.diagramSvg || "",
            outline: Array.isArray(q.outline) ? q.outline : [],
            isNumerical: Boolean(q.isNumerical)
          });
        }
      }
    }
    return out;
  }

  var mathDebounce = null;
  function scheduleMathTypeset(el, immediate) {
    if (!window.MathJax || typeof window.MathJax.typesetPromise !== "function") return;
    var target = el || document.querySelector(".tab-panel.is-active");
    if (!target) return;
    var run = function () {
      state.typesetChain = state.typesetChain
        .then(function () {
          if (typeof window.MathJax.typesetClear === "function") {
            window.MathJax.typesetClear([target]);
          }
          return window.MathJax.typesetPromise([target]);
        })
        .catch(function () {
          /* swallow MathJax transient load errors */
        });
    };
    if (immediate) {
      if (mathDebounce) clearTimeout(mathDebounce);
      run();
    } else {
      if (mathDebounce) clearTimeout(mathDebounce);
      mathDebounce = setTimeout(run, 90);
    }
  }

  window.__dsaTypesetActive = function () {
    var active = document.querySelector(".tab-panel.is-active");
    if (active) scheduleMathTypeset(active, true);
  };

  /* ---------------- THEME ---------------- */
  function applyTheme(theme) {
    var t = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    try {
      localStorage.setItem(KEYS.theme, t);
    } catch (e) {}
    var sun = document.getElementById("theme-icon-sun");
    var moon = document.getElementById("theme-icon-moon");
    var label = document.getElementById("theme-label");
    if (sun && moon && label) {
      if (t === "dark") {
        sun.classList.remove("hidden");
        moon.classList.add("hidden");
        label.textContent = "Light";
      } else {
        sun.classList.add("hidden");
        moon.classList.remove("hidden");
        label.textContent = "Dark";
      }
    }
  }

  function initTheme() {
    var saved = "dark";
    try {
      saved = localStorage.getItem(KEYS.theme) === "light" ? "light" : "dark";
    } catch (e) {}
    applyTheme(saved);
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
        applyTheme(current === "light" ? "dark" : "light");
      });
    }
  }

  /* ---------------- POMODORO ---------------- */
  function formatMMSS(sec) {
    var s = Math.max(0, Math.floor(sec));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
  }

  function playChime() {
    if (!state.pomo.soundOn) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      var ctx = new Ctx();
      var notes = [587.33, 880];
      notes.forEach(function (freq, idx) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.16);
        osc.stop(ctx.currentTime + idx * 0.16 + 0.3);
      });
    } catch (e) {}
  }

  function showPomoAlert(msg) {
    var el = document.getElementById("pomo-alert");
    if (!el) return;
    if (!msg) {
      el.classList.add("hidden");
      el.textContent = "";
      return;
    }
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  function syncPomoRemaining() {
    if (state.pomo.running && state.pomo.targetEnd) {
      var diff = Math.ceil((state.pomo.targetEnd - Date.now()) / 1000);
      if (diff <= 0) {
        completePomoPhase();
      } else {
        state.pomo.remainingSec = diff;
      }
    }
  }

  function completePomoPhase() {
    state.pomo.running = false;
    state.pomo.targetEnd = null;
    playChime();
    if (state.pomo.mode === "focus") {
      state.pomo.completedSessions = (state.pomo.completedSessions || 0) + 1;
      var isLong = state.pomo.completedSessions % 4 === 0;
      state.pomo.mode = isLong ? "long" : "short";
      state.pomo.remainingSec = POMO_SECS[state.pomo.mode];
      showPomoAlert("Focus block finished (" + state.pomo.completedSessions + " completed). Take a " + (isLong ? "15-minute long break." : "5-minute short break."));
    } else {
      state.pomo.mode = "focus";
      state.pomo.remainingSec = POMO_SECS.focus;
      showPomoAlert("Break finished. Ready to start the next 25-minute Focus block.");
    }
    saveJSON(KEYS.pomo, state.pomo);
    renderPomoUI();
  }

  function renderPomoUI() {
    var disp = document.getElementById("pomo-display");
    var cyc = document.getElementById("pomo-cycle");
    var startBtn = document.getElementById("pomo-start");
    var soundBtn = document.getElementById("pomo-sound");
    if (disp) disp.textContent = formatMMSS(state.pomo.remainingSec);
    if (cyc) {
      var done = state.pomo.completedSessions || 0;
      var cyclePos = (done % 4) + 1;
      cyc.textContent = "Cycle " + cyclePos + "/4 | " + done + " done";
    }
    if (startBtn) startBtn.textContent = state.pomo.running ? "Pause" : "Start";
    if (soundBtn) soundBtn.textContent = state.pomo.soundOn ? "Chime: On" : "Chime: Off";

    document.querySelectorAll(".pomo-phase-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-pomo-mode") === state.pomo.mode);
    });
  }

  function initPomodoro() {
    syncPomoRemaining();
    renderPomoUI();

    document.querySelectorAll(".pomo-phase-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-pomo-mode");
        if (!POMO_SECS[mode]) return;
        state.pomo.mode = mode;
        state.pomo.running = false;
        state.pomo.targetEnd = null;
        state.pomo.remainingSec = POMO_SECS[mode];
        showPomoAlert("");
        saveJSON(KEYS.pomo, state.pomo);
        renderPomoUI();
      });
    });

    var startBtn = document.getElementById("pomo-start");
    var resetBtn = document.getElementById("pomo-reset");
    var nextBtn = document.getElementById("pomo-next");
    var soundBtn = document.getElementById("pomo-sound");

    if (startBtn) {
      startBtn.addEventListener("click", function () {
        showPomoAlert("");
        if (state.pomo.running) {
          syncPomoRemaining();
          state.pomo.running = false;
          state.pomo.targetEnd = null;
        } else {
          state.pomo.running = true;
          state.pomo.targetEnd = Date.now() + state.pomo.remainingSec * 1000;
        }
        saveJSON(KEYS.pomo, state.pomo);
        renderPomoUI();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.pomo.running = false;
        state.pomo.targetEnd = null;
        state.pomo.remainingSec = POMO_SECS[state.pomo.mode] || POMO_SECS.focus;
        showPomoAlert("");
        saveJSON(KEYS.pomo, state.pomo);
        renderPomoUI();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        completePomoPhase();
      });
    }

    if (soundBtn) {
      soundBtn.addEventListener("click", function () {
        state.pomo.soundOn = !state.pomo.soundOn;
        saveJSON(KEYS.pomo, state.pomo);
        renderPomoUI();
      });
    }

    state.pomoInterval = setInterval(function () {
      if (!state.pomo.running) return;
      syncPomoRemaining();
      renderPomoUI();
    }, 500);
  }

  /* ---------------- GLOBAL PROGRESS ---------------- */
  function computePlanProgress() {
    var guide = window.DSA_STUDY_DATA || {};
    var blocks = Array.isArray(guide.timetable) ? guide.timetable : [];
    var total = 0;
    var done = 0;
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      total += 1;
      if (state.checks.timetable[b.id]) done += 1;
      var subs = Array.isArray(b.subtasks) ? b.subtasks : [];
      for (var j = 0; j < subs.length; j++) {
        total += 1;
        if (state.checks.subtasks[subs[j].id]) done += 1;
      }
    }
    var pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done: done, total: total, pct: pct };
  }

  function updateGlobalProgressBar() {
    var p = computePlanProgress();
    var pctEl = document.getElementById("global-plan-pct");
    var fillEl = document.getElementById("global-plan-fill");
    if (pctEl) pctEl.textContent = "Plan " + p.pct + "%";
    if (fillEl) fillEl.style.width = p.pct + "%";
  }

  /* ---------------- TAB ROUTING ---------------- */
  function switchTab(tabName) {
    var panel = document.getElementById("tab-" + tabName);
    if (!panel) tabName = "plan";
    state.activeTab = tabName;
    saveJSON(KEYS.tab, tabName);

    document.querySelectorAll(".tab-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.querySelectorAll(".tab-panel").forEach(function (p) {
      var active = p.id === "tab-" + tabName;
      p.classList.toggle("is-active", active);
      p.hidden = !active;
    });

    renderTab(tabName);
  }

  function renderTab(tabName) {
    if (tabName === "plan") renderPlanTab();
    else if (tabName === "mcqs") renderMcqsTab();
    else if (tabName === "steps") renderStepsTab();
    else if (tabName === "formulas") renderFormulasTab();
    else if (tabName === "flashcards") renderFlashcardsTab();
    else if (tabName === "pyqs") renderPyqsTab();
    else if (tabName === "videos") renderVideosTab();
    else if (tabName === "crash") renderCrashTab();

    updateGlobalProgressBar();
    scheduleMathTypeset(document.getElementById("tab-" + tabName));
  }

  /* ---------------- TAB 1: MY PLAN ---------------- */
  function computeFinalGrade(ext) {
    var internal = 57.80;
    var scaled = (ext * 40) / 75;
    var total = internal + scaled;
    var grade = "F";
    if (total >= 91 || total >= 90) grade = "O (Outstanding)";
    else if (total >= 81) grade = "A+";
    else if (total >= 71) grade = "A";
    else if (total >= 61) grade = "B+";
    else if (total >= 56) grade = "B";
    else if (total >= 50) grade = "C";
    return { scaled: scaled, total: total, grade: grade };
  }

  function renderAnalysisSection(analysis) {
    if (!analysis || typeof analysis !== "object") {
      return '<div class="card"><p class="section-sub">PYQ analysis data (`window.DSA_ANALYSIS`) is not loaded yet.</p></div>';
    }

    var html = "";
    var pattern = analysis.patternSummary || {};
    var disclaimer = analysis.predictionFormulaNote || "Predictions reflect historical frequency across 11 past papers and are NOT a guarantee of future exam questions.";

    // Pattern summary & Unit Split
    html += '<div class="grid-2">';
    html += '<div class="card"><h3>Exam Paper Pattern Summary</h3>';
    if (typeof pattern === "string") {
      html += "<p>" + formatText(pattern) + "</p>";
    } else {
      var standardPattern = pattern.standard || pattern.standardPattern || "10 papers: Part A 20 x 1 = 20M (OMR 40 min) + Part B 5 x 8 = 40M (a OR b) + Part C 1 x 15 = 15M (any 1 of 2) = 75 Marks.";
      var decPattern = pattern.dec2023 || pattern.specialPattern || "Dec 2023: Part A 20 x 1 = 20M + Part B 4 x 10 = 40M (any 4 of 6) + Part C 1 x 15 = 15M (any 1 of 2) = 75 Marks.";
      var mcqDist = pattern.mcqPerUnit || pattern.unitDistribution || "Part A distributes 4 MCQs per unit (CO1..CO5), though Hashing occasionally shifts between Unit 4 (CO4) and Unit 5 (CO5) depending on syllabus mapping.";
      html += "<ul><li><strong>Standard Pattern (10/11 papers):</strong> " + formatText(standardPattern) + "</li>";
      html += "<li><strong>Dec 2023 Exception:</strong> " + formatText(decPattern) + "</li>";
      html += "<li><strong>MCQ CO/Unit Nuance:</strong> " + formatText(mcqDist) + "</li></ul>";
      if (Array.isArray(pattern.notes)) {
        html += "<ul>" + pattern.notes.map(function (n) { return "<li>" + formatText(n) + "</li>"; }).join("") + "</ul>";
      }
    }
    html += "</div>";

    // Unit Split Table
    var unitSplit = analysis.unitSplit || [];
    html += '<div class="card"><h3>Unit Theory vs Numerical Split</h3><div class="table-wrap"><table><thead><tr><th>Unit</th><th>Theory</th><th>Numerical</th><th>Mixed</th><th>Notes / Pairing</th></tr></thead><tbody>';
    if (Array.isArray(unitSplit)) {
      unitSplit.forEach(function (u) {
        html += "<tr><td><strong>U" + unitNum(u.unit || u.u) + "</strong></td><td>" + escapeHtml(u.pureTheory != null ? u.pureTheory : (u.theory || 0)) + "</td><td>" + escapeHtml(u.pureNumerical != null ? u.pureNumerical : (u.numerical || 0)) + "</td><td>" + escapeHtml(u.mixed || 0) + "</td><td>" + formatText(u.note || u.pairing || u.summary || "-") + "</td></tr>";
      });
    } else if (unitSplit && typeof unitSplit === "object") {
      Object.keys(unitSplit).forEach(function (k) {
        var u = unitSplit[k] || {};
        html += "<tr><td><strong>" + escapeHtml(k) + "</strong></td><td>" + escapeHtml(u.pureTheory != null ? u.pureTheory : (u.theory || 0)) + "</td><td>" + escapeHtml(u.pureNumerical != null ? u.pureNumerical : (u.numerical || 0)) + "</td><td>" + escapeHtml(u.mixed || 0) + "</td><td>" + formatText(u.note || u.summary || "-") + "</td></tr>";
      });
    }
    html += "</tbody></table></div></div></div>";

    // OR Patterns
    if (analysis.orPatterns && (Array.isArray(analysis.orPatterns) || typeof analysis.orPatterns === "object")) {
      html += '<div class="card"><h3>(a) OR (b) Choice Pairing Patterns Across Papers</h3><div class="table-wrap"><table><thead><tr><th>Question / Unit</th><th>Typical (a) Choice</th><th>Typical (b) Choice</th><th>Observed Trend</th></tr></thead><tbody>';
      var orList = Array.isArray(analysis.orPatterns) ? analysis.orPatterns : Object.keys(analysis.orPatterns).map(function (k) {
        var v = analysis.orPatterns[k];
        return typeof v === "object" ? Object.assign({ label: k }, v) : { label: k, trend: String(v) };
      });
      orList.forEach(function (row) {
        html += "<tr><td><strong>" + escapeHtml(row.question || row.qNum || row.label || ("Unit " + (row.unit || ""))) + "</strong></td><td>" + formatText(row.choiceA || row.a || row.optionA || "-") + "</td><td>" + formatText(row.choiceB || row.b || row.optionB || "-") + "</td><td>" + formatText(row.trend || row.note || row.pattern || "-") + "</td></tr>";
      });
      html += "</tbody></table></div></div>";
    }

    // Frequency & Prediction Table (X of 11)
    if (Array.isArray(analysis.frequencyTable) && analysis.frequencyTable.length) {
      html += '<div class="card"><h3>Topic Frequency &amp; Historical Prediction Table (All 11 Papers)</h3>';
      html += '<div class="callout callout-warn"><strong>Disclaimer:</strong> ' + formatText(disclaimer) + "</div>";
      html += '<div class="table-wrap"><table><thead><tr><th>Unit</th><th>Topic</th><th>Diff</th><th>Freq</th><th>MCQ / Long</th><th>Total Marks</th><th>Score</th><th>Papers Appeared</th></tr></thead><tbody>';
      analysis.frequencyTable.forEach(function (row) {
        var u = unitNum(row.unit);
        var papersList = Array.isArray(row.papers) ? row.papers.join(", ") : (row.papers || "-");
        var counts = (row.mcqCount != null || row.longCount != null) ? ((row.mcqCount || 0) + " / " + (row.longCount || 0)) : "-";
        html += '<tr><td><span class="unit-badge u' + u + '-badge">U' + u + '</span></td><td><strong>' + escapeHtml(row.topic) + "</strong></td><td>" + escapeHtml(row.difficulty || "-") + "</td><td>" + escapeHtml(row.xOfY || ((row.count || 0) + " of " + (row.totalPapers || 11))) + "</td><td>" + escapeHtml(counts) + "</td><td>" + escapeHtml(row.totalMarks != null ? row.totalMarks : "-") + "</td><td>" + escapeHtml(row.predictionScore != null ? row.predictionScore : "-") + "</td><td>" + escapeHtml(papersList) + "</td></tr>";
      });
      html += "</tbody></table></div></div>";
    }

    // Topic Ranking & Unit Ranking + Cumulative Reachable Marks
    html += '<div class="grid-2">';
    if (Array.isArray(analysis.topicRanking) && analysis.topicRanking.length) {
      html += '<div class="card"><h3>Topic ROI Ranking (Easy + High Marks first)</h3><div class="table-wrap"><table><thead><tr><th>#</th><th>Unit</th><th>Topic</th><th>Why / ROI</th></tr></thead><tbody>';
      analysis.topicRanking.forEach(function (t, idx) {
        var u = unitNum(t.unit);
        html += "<tr><td>" + escapeHtml(t.rank || (idx + 1)) + '</td><td><span class="unit-badge u' + u + '-badge">U' + u + "</span></td><td><strong>" + escapeHtml(t.topic || t.name || t) + "</strong></td><td>" + formatText(t.rationale || t.reason || t.note || (t.marks ? t.marks + " marks" : "-")) + "</td></tr>";
      });
      html += "</tbody></table></div></div>";
    }

    html += '<div class="card"><h3>Unit Difficulty &amp; Cumulative Marks Ladder</h3>';
    if (Array.isArray(analysis.unitRanking) && analysis.unitRanking.length) {
      html += '<div class="table-wrap"><table><thead><tr><th>Rank</th><th>Unit</th><th>Rating</th><th>Ease / Payoff Summary</th></tr></thead><tbody>';
      analysis.unitRanking.forEach(function (ur, idx) {
        var u = unitNum(ur.unit);
        html += "<tr><td>" + escapeHtml(ur.rank || (idx + 1)) + '</td><td><span class="unit-badge u' + u + '-badge">Unit ' + u + "</span></td><td><strong>" + escapeHtml(ur.difficulty || "-") + "</strong></td><td>" + formatText(ur.reason || ur.summary || ur.note || ur.label || "-") + "</td></tr>";
      });
      html += "</tbody></table></div>";
    }
    if (Array.isArray(analysis.cumulativeMarks) && analysis.cumulativeMarks.length) {
      html += '<h4>Cumulative Reachable Marks Ladder</h4><div class="table-wrap"><table><thead><tr><th>Stage / Cutoff</th><th>Covered Scope</th><th>Reachable Marks</th></tr></thead><tbody>';
      analysis.cumulativeMarks.forEach(function (cm) {
        html += "<tr><td><strong>" + escapeHtml(cm.stage || cm.cutoff || cm.label || "-") + "</strong></td><td>" + formatText(cm.scope || cm.units || cm.topics || "-") + "</td><td><strong>" + escapeHtml(cm.marks != null ? cm.marks : (cm.reachable || "-")) + "</strong></td></tr>";
      });
      html += "</tbody></table></div>";
    }
    html += "</div></div>";

    // Skip-Safety Analysis
    if (Array.isArray(analysis.skipAnalysis) && analysis.skipAnalysis.length) {
      html += '<div class="card"><h3>Skip-Safety &amp; OR-Coverage Check (Units 1-5)</h3><div class="table-wrap"><table><thead><tr><th>Unit</th><th>OR Coverage</th><th>Safety Verdict</th><th>Minimum Facts to Keep</th></tr></thead><tbody>';
      analysis.skipAnalysis.forEach(function (sa) {
        var u = unitNum(sa.unit);
        html += '<tr><td><span class="unit-badge u' + u + '-badge">Unit ' + u + "</span></td><td>" + formatText(sa.orCoverage || sa.coverage || "-") + "</td><td>" + formatText(sa.warning || sa.verdict || sa.risk || "-") + "</td><td>" + formatText(sa.minFacts || sa.minimumKeep || sa.fallback || "-") + "</td></tr>";
      });
      html += "</tbody></table></div></div>";
    }

    return html;
  }

  function renderImportantTopicsSection(imp) {
    if (!imp || typeof imp !== "object") return "";
    var html = '<div class="card"><h3>Faculty Important Topics Checklist (from Important Topics PDF)</h3><div class="grid-2">';
    for (var u = 1; u <= 5; u++) {
      var list = imp["unit" + u] || [];
      html += '<div class="card-elevated unit-card-' + u + '"><h4><span class="unit-badge u' + u + '-badge">Unit ' + u + "</span></h4><ul>";
      list.forEach(function (item, idx) {
        var id = "imp-u" + u + "-" + idx;
        var checked = Boolean(state.checks.imp[id]);
        html += '<li><label class="check-label"><input type="checkbox" data-check-group="imp" data-check-id="' + id + '" ' + (checked ? "checked" : "") + '><span class="' + (checked ? "is-checked-title" : "") + '">' + escapeHtml(item.topic) + (item.marks ? " (" + escapeHtml(item.marks) + ")" : "") + (item.veryImportant ? ' <span class="badge badge-warn">Very Important</span>' : "") + "</span></label></li>";
      });
      html += "</ul></div>";
    }
    html += "</div></div>";
    return html;
  }

  function renderPlanTab() {
    var container = document.getElementById("tab-plan");
    if (!container) return;
    var guide = window.DSA_STUDY_DATA || {};
    var blocks = Array.isArray(guide.timetable) ? guide.timetable : [];
    var prog = computePlanProgress();
    var g = computeFinalGrade(state.calcExtScore);

    var html = '<div class="section-header"><div><h2>My 6-Hour Exam Strategy &amp; PYQ Plan</h2><p class="section-sub">Internal: <strong>57.80 / 60</strong> • Every 1 external mark adds <strong>0.5333</strong> to your final /100.</p></div></div>';

    // Exam Math + Live Calculator
    html += '<div class="grid-asymmetric">';
    html += '<div class="card"><h3>O-Grade Math Breakdown</h3>';
    html += '<div class="stat-row">';
    html += '<div class="stat-tile"><div class="stat-label">Internal Secured</div><div class="stat-val">57.80 / 60</div><div class="stat-sub">Locked pre-exam</div></div>';
    html += '<div class="stat-tile"><div class="stat-label">Min for 90+ (O)</div><div class="stat-val">61 / 75</div><div class="stat-sub">Final = 90.33 / 100</div></div>';
    html += '<div class="stat-tile"><div class="stat-label">Safe Buffer</div><div class="stat-val">65 / 75</div><div class="stat-sub">Final = 92.47 / 100</div></div>';
    html += '<div class="stat-tile"><div class="stat-label">Stretch Goal</div><div class="stat-val">70 / 75</div><div class="stat-sub">Final = 95.13 / 100</div></div>';
    html += "</div>";
    html += '<div class="math-box">$$\\text{Total}_{100} = 57.80 + \\frac{\\text{External}_{75} \\times 40}{75}$$</div>';
    html += '<p class="section-sub">Target split for <strong>65 / 75</strong>: Part A <strong>17/20</strong> + Part B <strong>35/40</strong> (avg 7/8 across 5 questions) + Part C <strong>13/15</strong> = <strong>65/75</strong>.</p>';
    html += "</div>";

    html += '<div class="card"><h3>Interactive Score Simulator</h3>';
    html += '<label for="ext-score-slider"><strong>Expected External Exam Score: <span id="ext-score-val">' + state.calcExtScore + '</span> / 75</strong></label>';
    html += '<input id="ext-score-slider" type="range" min="0" max="75" step="1" value="' + state.calcExtScore + '">';
    html += '<div class="stat-row" style="margin-top:0.75rem">';
    html += '<div class="stat-tile"><div class="stat-label">Scaled External</div><div id="calc-scaled" class="stat-val">' + g.scaled.toFixed(2) + ' / 40</div></div>';
    html += '<div class="stat-tile"><div class="stat-label">Final Total</div><div id="calc-total" class="stat-val">' + g.total.toFixed(2) + ' / 100</div></div>';
    html += '<div class="stat-tile"><div class="stat-label">Projected Grade</div><div id="calc-grade" class="stat-val">' + escapeHtml(g.grade) + "</div></div>";
    html += "</div></div></div>";

    // Live Sprint Checkpoint (updated from user progress)
    if (guide.liveSprint) {
      var ls = guide.liveSprint;
      html += '<div class="card unit-card-3">';
      html += '<div class="card-meta-row"><div class="meta-badges"><span class="badge badge-success">Updated ' + escapeHtml(ls.updatedAt) + '</span><span class="badge">Remaining Exam-Day Sprint</span></div></div>';
      html += '<h3>Current Progress &amp; Remaining Priority Order</h3>';
      html += '<div class="grid-2">';
      html += '<div><h4>Completed</h4><ul>' + (ls.completedTopics || []).map(function (t) { return "<li>" + formatText(t) + "</li>"; }).join("") + "</ul></div>";
      html += '<div><h4>Do Next (In Order)</h4><ul>' + (ls.remainingOrder || []).map(function (r) { return "<li><strong>" + escapeHtml(r.step) + ":</strong> " + formatText(r.focus) + "</li>"; }).join("") + "</ul></div>";
      html += "</div></div>";
    }

    // Overall Progress Bar
    html += '<div class="card"><h3>6-Hour Study Timetable Progress: ' + prog.done + " / " + prog.total + " items (" + prog.pct + "%)</h3>";
    html += '<div class="progress-track"><div class="progress-fill" style="width:' + prog.pct + '%"></div></div></div>';

    // Timetable Blocks
    blocks.forEach(function (blk) {
      var u = unitNum(blk.unit);
      var checked = Boolean(state.checks.timetable[blk.id]);
      html += '<article class="timetable-card unit-card-' + u + (checked ? " is-checked-item" : "") + '">';
      html += '<div class="card-meta-row"><div class="meta-badges">';
      html += '<span class="unit-badge u' + u + '-badge">Unit ' + u + "</span>";
      html += '<span class="pill">' + escapeHtml(blk.timeRange) + " (" + blk.durationMin + " min)</span>";
      html += '<span class="badge badge-success">' + escapeHtml(blk.marksAtStake) + "</span>";
      html += '</div><label class="check-label"><input type="checkbox" data-check-group="timetable" data-check-id="' + blk.id + '" ' + (checked ? "checked" : "") + '><span>Block Complete</span></label></div>';
      html += '<h3 class="' + (checked ? "is-checked-title" : "") + '">' + escapeHtml(blk.title) + "</h3>";
      html += "<p><strong>Why it matters:</strong> " + formatText(blk.whyMatters) + "</p>";

      html += '<div class="grid-2">';
      html += '<div><h4>How to Study</h4><ul>' + (blk.howToStudy || []).map(function (s) { return "<li>" + formatText(s) + "</li>"; }).join("") + "</ul></div>";
      html += '<div><h4>Expected Exam Questions</h4><ul>' + (blk.expectedQuestions || []).map(function (s) { return "<li>" + formatText(s) + "</li>"; }).join("") + "</ul></div>";
      html += "</div>";

      if (Array.isArray(blk.subtasks) && blk.subtasks.length) {
        html += '<div class="card-elevated" style="margin-bottom:0.65rem"><h4>Action Checklist</h4><ul style="list-style:none;padding-left:0;margin-bottom:0">';
        blk.subtasks.forEach(function (sub) {
          var subDone = Boolean(state.checks.subtasks[sub.id]);
          html += '<li><label class="check-label"><input type="checkbox" data-check-group="subtasks" data-check-id="' + sub.id + '" ' + (subDone ? "checked" : "") + '><span class="' + (subDone ? "is-checked-title" : "") + '">' + formatText(sub.label) + "</span></label></li>";
        });
        html += "</ul></div>";
      }

      if (Array.isArray(blk.practicePyqs) && blk.practicePyqs.length) {
        html += "<h4>Practice PYQs (Verified Hidden Answers)</h4>";
        blk.practicePyqs.forEach(function (pq) {
          html += '<div class="card-elevated" style="margin-bottom:0.5rem"><div class="meta-badges" style="margin-bottom:0.3rem"><span class="pill">' + escapeHtml(pq.ref) + "</span></div>";
          html += "<p>" + formatText(pq.question) + "</p>";
          html += '<details class="clean-details"><summary>Show Verified Answer &amp; Trace</summary><div>' + formatText(pq.answer) + "</div></details></div>";
        });
      }
      html += "</article>";
    });

    // Dynamic PYQ Pattern & Prediction tables + Important Topics PDF
    html += renderAnalysisSection(window.DSA_ANALYSIS);
    html += renderImportantTopicsSection(window.DSA_IMPORTANT_TOPICS);

    container.innerHTML = html;

    var slider = document.getElementById("ext-score-slider");
    if (slider) {
      slider.addEventListener("input", function () {
        var val = parseInt(slider.value, 10) || 0;
        state.calcExtScore = val;
        var res = computeFinalGrade(val);
        document.getElementById("ext-score-val").textContent = val;
        document.getElementById("calc-scaled").textContent = res.scaled.toFixed(2) + " / 40";
        document.getElementById("calc-total").textContent = res.total.toFixed(2) + " / 100";
        document.getElementById("calc-grade").textContent = res.grade;
      });
    }
  }

  /* ---------------- TAB 2: ALL MCQs (220) ---------------- */
  function renderMcqsTab() {
    var container = document.getElementById("tab-mcqs");
    if (!container) return;
    var allMcqs = getAllMcqs();
    var papers = getAllPapers();

    if (!allMcqs.length) {
      container.innerHTML = '<div class="card"><h2>All MCQs (220)</h2><p class="section-sub">MCQ datasets (`window.DSA_PAPERS_PART1`, `window.DSA_PAPERS_PART2`) are not loaded yet.</p></div>';
      return;
    }

    var f = state.mcqFilter;
    var headerHtml = '<div class="section-header"><div><h2>All Part-A MCQs (' + allMcqs.length + ' Real PYQs)</h2><p class="section-sub">Search, filter by unit/paper, toggle self-test blur, or drill interactively.</p></div></div>';
    headerHtml += '<div id="mcq-stats-row" class="stat-row"></div>';
    headerHtml += '<div class="toolbar">';
    headerHtml += '<input id="mcq-search" class="input" type="search" placeholder="Search question, topic, code, paper..." value="' + escapeHtml(f.search) + '">';
    headerHtml += '<select id="mcq-unit" class="select" aria-label="Filter MCQs by unit"><option value="all">All Units</option>';
    for (var u = 1; u <= 5; u++) {
      headerHtml += '<option value="' + u + '"' + (f.unit === String(u) ? " selected" : "") + ">Unit " + u + "</option>";
    }
    headerHtml += "</select>";
    headerHtml += '<select id="mcq-paper" class="select" aria-label="Filter MCQs by paper"><option value="all">All 11 Papers</option>';
    papers.forEach(function (p) {
      headerHtml += '<option value="' + escapeHtml(p.id) + '"' + (f.paper === p.id ? " selected" : "") + ">" + escapeHtml(p.label || p.id) + "</option>";
    });
    headerHtml += "</select>";
    headerHtml += '<button type="button" id="mcq-mode-study" class="btn btn-sm">Study List</button>';
    headerHtml += '<button type="button" id="mcq-mode-quiz" class="btn btn-sm">Interactive Quiz</button>';
    headerHtml += '<button type="button" id="mcq-mode-wrong" class="btn btn-sm">Retry Wrong (0)</button>';
    headerHtml += '<button type="button" id="mcq-hide-toggle" class="btn btn-sm">Hide Answers (Self-Test)</button>';
    headerHtml += '<button type="button" id="mcq-reset-stats" class="btn btn-sm btn-danger">Reset Quiz Stats</button>';
    headerHtml += "</div>";
    headerHtml += '<div id="mcq-list"></div>';

    container.innerHTML = headerHtml;

    var sInput = document.getElementById("mcq-search");
    sInput.addEventListener("input", function () {
      state.mcqFilter.search = sInput.value;
      updateMcqList();
    });
    document.getElementById("mcq-unit").addEventListener("change", function (e) { state.mcqFilter.unit = e.target.value; updateMcqList(); });
    document.getElementById("mcq-paper").addEventListener("change", function (e) { state.mcqFilter.paper = e.target.value; updateMcqList(); });
    document.getElementById("mcq-mode-study").addEventListener("click", function () { state.mcqFilter.mode = "study"; updateMcqList(); });
    document.getElementById("mcq-mode-quiz").addEventListener("click", function () { state.mcqFilter.mode = "quiz"; updateMcqList(); });
    document.getElementById("mcq-mode-wrong").addEventListener("click", function () { state.mcqFilter.mode = "wrong"; updateMcqList(); });
    document.getElementById("mcq-hide-toggle").addEventListener("click", function () { state.mcqFilter.hideAnswers = !state.mcqFilter.hideAnswers; updateMcqList(); });
    document.getElementById("mcq-reset-stats").addEventListener("click", function () {
      state.mcqStats = { answers: {}, wrongIds: [] };
      saveJSON(KEYS.mcq, state.mcqStats);
      updateMcqList();
    });

    updateMcqList();
  }

  function updateMcqList() {
    var allMcqs = getAllMcqs();
    var statsRow = document.getElementById("mcq-stats-row");
    var listEl = document.getElementById("mcq-list");
    if (!listEl || !statsRow) return;

    var wrongSet = {};
    (state.mcqStats.wrongIds || []).forEach(function (id) { wrongSet[id] = true; });
    var answeredKeys = Object.keys(state.mcqStats.answers || {});
    var correctCount = 0;
    answeredKeys.forEach(function (k) {
      if (state.mcqStats.answers[k] && state.mcqStats.answers[k].correct) correctCount++;
    });
    var wrongCount = Object.keys(wrongSet).length;
    var accuracy = answeredKeys.length ? Math.round((correctCount / answeredKeys.length) * 100) : 0;

    var f = state.mcqFilter;
    var qLower = f.search.trim().toLowerCase();
    var filtered = allMcqs.filter(function (m) {
      if (f.unit !== "all" && String(m.unit) !== f.unit) return false;
      if (f.paper !== "all" && m.paperId !== f.paper) return false;
      if (f.mode === "wrong" && !wrongSet[m.id]) return false;
      if (qLower) {
        var hay = (m.question + " " + m.topic + " " + m.why + " " + m.paperLabel + " q" + m.qNum + " " + (m.options.A || "") + " " + (m.options.B || "") + " " + (m.options.C || "") + " " + (m.options.D || "")).toLowerCase();
        if (hay.indexOf(qLower) === -1) return false;
      }
      return true;
    });

    statsRow.innerHTML =
      '<div class="stat-tile"><div class="stat-label">Showing</div><div class="stat-val">' + filtered.length + " / " + allMcqs.length + "</div></div>" +
      '<div class="stat-tile"><div class="stat-label">Quiz Attempted</div><div class="stat-val">' + answeredKeys.length + "</div></div>" +
      '<div class="stat-tile"><div class="stat-label">Accuracy</div><div class="stat-val">' + accuracy + "%</div></div>" +
      '<div class="stat-tile"><div class="stat-label">Wrong Queue</div><div class="stat-val">' + wrongCount + "</div></div>";

    var bStudy = document.getElementById("mcq-mode-study");
    var bQuiz = document.getElementById("mcq-mode-quiz");
    var bWrong = document.getElementById("mcq-mode-wrong");
    var bHide = document.getElementById("mcq-hide-toggle");
    if (bStudy) bStudy.className = "btn btn-sm " + (f.mode === "study" ? "is-active" : "btn-ghost");
    if (bQuiz) bQuiz.className = "btn btn-sm " + (f.mode === "quiz" ? "is-active" : "btn-ghost");
    if (bWrong) {
      bWrong.className = "btn btn-sm " + (f.mode === "wrong" ? "is-active" : "btn-ghost");
      bWrong.textContent = "Retry Wrong (" + wrongCount + ")";
    }
    if (bHide) {
      bHide.classList.toggle("hidden", f.mode !== "study");
      bHide.className = "btn btn-sm " + (f.hideAnswers ? "btn-warn" : "btn-ghost") + (f.mode !== "study" ? " hidden" : "");
      bHide.textContent = f.hideAnswers ? "Show Answers" : "Hide Answers (Self-Test)";
    }

    var html = "";
    if (!filtered.length) {
      html = '<div class="card"><p>No MCQs match your current filter' + (f.mode === "wrong" ? " (your Wrong Queue is empty!)" : "") + ".</p></div>";
    } else {
      filtered.forEach(function (m) {
        var attempt = state.mcqStats.answers[m.id];
        var isQuiz = f.mode === "quiz" || f.mode === "wrong";
        var showAns = f.mode === "study" && !f.hideAnswers;
        var revealed = showAns || (isQuiz && Boolean(attempt));

        html += '<article class="mcq-card unit-card-' + m.unit + '" data-mcq-id="' + escapeHtml(m.id) + '">';
        html += '<div class="card-meta-row"><div class="meta-badges">';
        html += '<span class="unit-badge u' + m.unit + '-badge">Unit ' + m.unit + "</span>";
        html += '<span class="pill">' + escapeHtml(m.paperLabel) + " • Q" + escapeHtml(m.qNum) + "</span>";
        if (m.topic) html += '<span class="badge">' + escapeHtml(m.topic) + "</span>";
        if (m.co || m.bl) html += '<span class="badge">CO' + escapeHtml(m.co || "-") + " / BL" + escapeHtml(m.bl || "-") + "</span>";
        html += "</div>";
        if (isQuiz && attempt) {
          html += '<span class="badge ' + (attempt.correct ? "badge-success" : "badge-danger") + '">' + (attempt.correct ? "Correct" : "Wrong (Ans: " + escapeHtml(m.answer) + ")") + "</span>";
        }
        html += "</div>";

        html += '<div class="question-text">' + formatText(m.question) + "</div>";
        if (m.diagramSvg) {
          html += '<div class="diagram-wrap">' + m.diagramSvg + "</div>";
        }

        html += '<div class="options-grid">';
        ["A", "B", "C", "D"].forEach(function (optKey) {
          var optText = m.options[optKey];
          if (optText == null) return;
          var cls = "option-item";
          if (revealed) {
            if (optKey === m.answer) cls += " is-correct";
            else if (attempt && attempt.choice === optKey && !attempt.correct) cls += " is-wrong";
          }
          if (isQuiz || f.hideAnswers) {
            html += '<button type="button" class="' + cls + '" data-mcq-pick="' + optKey + '" data-mcq-id="' + escapeHtml(m.id) + '"><span class="opt-key">' + optKey + "</span><span>" + formatText(optText) + "</span></button>";
          } else {
            html += '<div class="' + cls + '"><span class="opt-key">' + optKey + "</span><span>" + formatText(optText) + "</span></div>";
          }
        });
        html += "</div>";

        if (revealed) {
          html += '<div class="why-box"><strong>Answer: ' + escapeHtml(m.answer) + "</strong> — " + formatText(m.why) + "</div>";
        } else {
          html += '<details class="clean-details"><summary>Reveal Answer &amp; Why</summary><div class="why-box" style="border-top:none;margin-top:0;padding-top:0"><strong>Answer: ' + escapeHtml(m.answer) + "</strong> — " + formatText(m.why) + "</div></details>";
        }
        html += "</article>";
      });
    }

    listEl.innerHTML = html;

    listEl.querySelectorAll("[data-mcq-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-mcq-id");
        var choice = btn.getAttribute("data-mcq-pick");
        var item = allMcqs.find(function (x) { return x.id === id; });
        if (!item) return;
        if (state.mcqFilter.mode === "study" && state.mcqFilter.hideAnswers) {
          var card = btn.closest(".mcq-card");
          if (card) {
            card.querySelectorAll("[data-mcq-pick]").forEach(function (b) {
              var k = b.getAttribute("data-mcq-pick");
              b.classList.remove("is-correct", "is-wrong");
              if (k === item.answer) b.classList.add("is-correct");
              else if (k === choice && choice !== item.answer) b.classList.add("is-wrong");
            });
            var det = card.querySelector("details");
            if (det) det.open = true;
          }
          return;
        }
        var isCorrect = choice === item.answer;
        state.mcqStats.answers[id] = { choice: choice, correct: isCorrect };
        var idx = state.mcqStats.wrongIds.indexOf(id);
        if (!isCorrect && idx === -1) state.mcqStats.wrongIds.push(id);
        if (isCorrect && idx !== -1) state.mcqStats.wrongIds.splice(idx, 1);
        saveJSON(KEYS.mcq, state.mcqStats);
        updateMcqList();
      });
    });

    scheduleMathTypeset(listEl);
  }

  /* ---------------- TAB 3: STEP & CALC GUIDE ---------------- */
  function renderStepsTab() {
    var container = document.getElementById("tab-steps");
    if (!container) return;
    var guide = window.DSA_STUDY_DATA || {};
    var items = Array.isArray(guide.stepGuide) ? guide.stepGuide : [];
    var casio = guide.casioGuide || null;
    var uFilter = state.stepFilter.unit;

    var visible = items.filter(function (g) {
      return uFilter === "all" || String(g.unit) === uFilter;
    });

    var html = '<div class="section-header"><div><h2>Step-by-Step Exam Method &amp; Casio fx-991MS Guide</h2><p class="section-sub">Standardized answer-sheet recipes for every DSA problem type, plus calculator verification shortcuts.</p></div></div>';

    html += '<div class="toolbar">';
    html += '<span style="font-weight:700;font-size:0.86rem">Filter Unit:</span>';
    ["all", "1", "2", "3", "4", "5"].forEach(function (u) {
      html += '<button type="button" class="btn btn-sm ' + (uFilter === u ? "is-active" : "btn-ghost") + '" data-step-unit="' + u + '">' + (u === "all" ? "All Units (13)" : "Unit " + u) + "</button>";
    });
    html += '<a href="#casio-guide" class="btn btn-sm btn-accent">Jump to Casio fx-991MS Guide</a>';
    html += "</div>";

    html += '<div class="pill-nav">';
    visible.forEach(function (g) {
      html += '<a href="#' + escapeHtml(g.id) + '" class="pill">' + escapeHtml(g.title.split(":")[0]) + "</a>";
    });
    html += "</div>";

    visible.forEach(function (g) {
      var u = unitNum(g.unit);
      html += '<article id="' + escapeHtml(g.id) + '" class="step-card unit-card-' + u + '">';
      html += '<div class="card-meta-row"><div class="meta-badges"><span class="unit-badge u' + u + '-badge">Unit ' + u + '</span><span class="pill">' + escapeHtml(g.badge) + "</span></div></div>";
      html += "<h3>" + escapeHtml(g.title) + "</h3>";
      html += '<p><strong>When to Use:</strong> ' + formatText(g.whenToUse) + "</p>";

      if (Array.isArray(g.formulas) && g.formulas.length) {
        html += '<div class="math-box"><strong>Key Formulas &amp; Rules:</strong><ul>' + g.formulas.map(function (f) { return "<li>" + formatText(f) + "</li>"; }).join("") + "</ul></div>";
      }

      html += '<div class="grid-2">';
      html += "<div><h4>Numbered Answer-Sheet Steps</h4><ol>" + (g.steps || []).map(function (s) { return "<li>" + formatText(s) + "</li>"; }).join("") + "</ol></div>";
      html += "<div><h4>Common Variants</h4><ul>" + (g.variants || []).map(function (v) { return "<li>" + formatText(v) + "</li>"; }).join("") + "</ul>";
      html += "<h4>Exam Traps &amp; Tips</h4><ul>" + (g.examTips || []).map(function (t) { return "<li>" + formatText(t) + "</li>"; }).join("") + "</ul></div>";
      html += "</div>";

      if (g.workedExample) {
        html += '<div class="card-elevated" style="margin-bottom:0.6rem"><h4>' + escapeHtml(g.workedExample.title) + "</h4><ul>" + (g.workedExample.trace || []).map(function (line) { return "<li>" + formatText(line) + "</li>"; }).join("") + "</ul></div>";
      }
      html += '<div class="callout callout-info" style="margin-bottom:0"><strong>Calculator Cross-Check:</strong> ' + formatText(g.calcCheck) + "</div>";
      html += "</article>";
    });

    if (casio) {
      html += '<section id="casio-guide" class="card" style="border-color:var(--accent)">';
      html += "<h2>Casio fx-991MS Verification Guide</h2>";
      html += '<div class="callout callout-danger"><strong>' + escapeHtml(casio.warning) + "</strong></div>";

      html += '<h3>Essential Mode &amp; Setup Keys</h3><div class="table-wrap"><table><thead><tr><th>Setup</th><th>Key Sequence</th><th>Purpose</th></tr></thead><tbody>';
      (casio.setupKeys || []).forEach(function (sk) {
        var keysHtml = (sk.keys || []).map(function (k) { return '<kbd class="calc-key">' + escapeHtml(k) + "</kbd>"; }).join(" &rarr; ");
        html += "<tr><td><strong>" + escapeHtml(sk.label) + "</strong></td><td>" + keysHtml + "</td><td>" + formatText(sk.note) + "</td></tr>";
      });
      html += "</tbody></table></div>";

      html += "<h3>Verification Recipes</h3>";
      (casio.recipes || []).forEach(function (rec) {
        html += '<div class="card-elevated" style="margin-bottom:0.75rem">';
        html += "<h4>" + escapeHtml(rec.title) + "</h4>";
        html += '<div class="math-box">' + formatText(rec.formula) + "</div>";
        html += "<ul>" + (rec.keystrokes || []).map(function (ks) {
          var formatted = formatText(ks).replace(/\[([^\]]+)\]/g, '<kbd class="calc-key">$1</kbd>');
          return "<li>" + formatted + "</li>";
        }).join("") + "</ul>";
        html += "<p><strong>Example:</strong> " + formatText(rec.example) + "</p>";
        html += '<p style="margin-bottom:0"><strong>Use to verify:</strong> ' + formatText(rec.checkUse) + "</p>";
        html += "</div>";
      });
      html += "</section>";
    }

    container.innerHTML = html;

    container.querySelectorAll("[data-step-unit]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.stepFilter.unit = btn.getAttribute("data-step-unit");
        renderStepsTab();
        scheduleMathTypeset(container);
      });
    });
  }

  /* ---------------- TAB 4: FORMULA SHEET ---------------- */
  function renderFormulasTab() {
    var container = document.getElementById("tab-formulas");
    if (!container) return;
    var guide = window.DSA_STUDY_DATA || {};
    var groups = Array.isArray(guide.formulas) ? guide.formulas : [];

    var html = '<div class="section-header"><div><h2>Complete DSA Formula &amp; Complexity Sheet</h2><p class="section-sub">Toggle Hide Answers to blur the formulas/complexities and test yourself (click any blurred cell to peek).</p></div>';
    html += '<button type="button" id="formula-hide-btn" class="btn ' + (state.formulaHide ? "btn-warn" : "btn-accent") + '">' + (state.formulaHide ? "Show All Formulas" : "Hide Answers (Self-Test)") + "</button></div>";

    html += '<div id="formula-shell" class="' + (state.formulaHide ? "hide-answers-on" : "") + '">';
    groups.forEach(function (grp) {
      var u = unitNum(grp.unit);
      html += '<section class="card unit-card-' + u + '">';
      html += '<div class="card-meta-row"><span class="unit-badge u' + u + '-badge">Unit ' + u + "</span></div>";
      html += "<h3>" + escapeHtml(grp.title) + "</h3>";
      html += '<div class="table-wrap"><table><thead><tr><th>Topic / Rule</th><th>Formula / Syntax / Bound</th><th>Complexity / Exam Notes</th></tr></thead><tbody>';
      (grp.items || []).forEach(function (it) {
        html += "<tr><td><strong>" + escapeHtml(it.name) + '</strong></td><td class="blur-answer">' + formatText(it.formula) + '</td><td class="blur-answer">' + formatText(it.complexityOrNotes) + "</td></tr>";
      });
      html += "</tbody></table></div></section>";
    });
    html += "</div>";

    container.innerHTML = html;

    document.getElementById("formula-hide-btn").addEventListener("click", function () {
      state.formulaHide = !state.formulaHide;
      renderFormulasTab();
      scheduleMathTypeset(container);
    });

    container.querySelectorAll(".blur-answer").forEach(function (cell) {
      cell.addEventListener("click", function () {
        if (state.formulaHide) cell.classList.toggle("is-peeked");
      });
    });
  }

  /* ---------------- TAB 5: FLASHCARDS (SM-2) ---------------- */
  function sm2Next(cardState, quality) {
    // quality: 0=Again, 2=Hard, 3=Good, 5=Easy (mapped onto standard SM-2)
    var prev = cardState || { interval: 0, ease: 2.5, reps: 0, dueAt: 0 };
    var ease = prev.ease || 2.5;
    var reps = prev.reps || 0;
    var intervalDays = prev.interval || 0;

    if (quality < 3) {
      reps = 0;
      intervalDays = quality === 0 ? 0 : 0.5;
    } else {
      if (reps === 0) intervalDays = 1;
      else if (reps === 1) intervalDays = 6;
      else intervalDays = Math.round(intervalDays * ease);

      if (quality === 5) intervalDays = Math.max(2, Math.round(intervalDays * 1.3));
      reps += 1;
    }

    ease = ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (ease < 1.3) ease = 1.3;

    var delayMs = quality === 0 ? 60 * 1000 : (quality === 2 ? 10 * 60 * 1000 : intervalDays * 24 * 60 * 60 * 1000);
    return {
      interval: intervalDays,
      ease: Number(ease.toFixed(2)),
      reps: reps,
      dueAt: Date.now() + delayMs,
      lastGrade: quality
    };
  }

  function formatIntervalPreview(cardState, quality) {
    if (quality === 0) return "< 1 min";
    if (quality === 2) return "10 min";
    var sim = sm2Next(cardState, quality);
    return sim.interval === 1 ? "1 day" : sim.interval + " days";
  }

  function renderFlashcardsTab() {
    var container = document.getElementById("tab-flashcards");
    if (!container) return;
    var guide = window.DSA_STUDY_DATA || {};
    var deck = Array.isArray(guide.flashcards) ? guide.flashcards : [];
    var now = Date.now();
    var ff = state.flashFilter;

    var dueCount = 0;
    var masteredCount = 0;
    deck.forEach(function (c) {
      var st = state.sm2[c.id];
      if (!st || st.dueAt <= now) dueCount++;
      if (st && st.reps >= 2) masteredCount++;
    });

    var filtered = deck.filter(function (c) {
      if (ff.unit !== "all" && String(c.unit) !== ff.unit) return false;
      if (ff.dueOnly) {
        var st = state.sm2[c.id];
        if (st && st.dueAt > now) return false;
      }
      return true;
    });

    if (ff.index >= filtered.length) ff.index = 0;
    var current = filtered[ff.index] || null;

    var html = '<div class="section-header"><div><h2>Active Recall Flashcards (SM-2 Spaced Repetition)</h2><p class="section-sub">' + deck.length + ' high-yield DSA cards across Units 1-5 with persistent SM-2 intervals.</p></div></div>';

    html += '<div class="stat-row">';
    html += '<div class="stat-tile"><div class="stat-label">Total Deck</div><div class="stat-val">' + deck.length + "</div></div>";
    html += '<div class="stat-tile"><div class="stat-label">Due Now</div><div class="stat-val">' + dueCount + "</div></div>";
    html += '<div class="stat-tile"><div class="stat-label">Mastered (2+ Reps)</div><div class="stat-val">' + masteredCount + "</div></div>";
    html += '<div class="stat-tile"><div class="stat-label">Filtered Cards</div><div class="stat-val">' + filtered.length + "</div></div>";
    html += "</div>";

    html += '<div class="toolbar">';
    ["all", "1", "2", "3", "4", "5"].forEach(function (u) {
      html += '<button type="button" class="btn btn-sm ' + (ff.unit === u ? "is-active" : "btn-ghost") + '" data-fc-unit="' + u + '">' + (u === "all" ? "All Units" : "Unit " + u) + "</button>";
    });
    html += '<button type="button" id="fc-due-toggle" class="btn btn-sm ' + (ff.dueOnly ? "is-active" : "btn-ghost") + '">' + (ff.dueOnly ? "Showing: Due Only" : "Show Due Only") + "</button>";
    html += '<button type="button" id="fc-reset-deck" class="btn btn-sm btn-danger">Reset SM-2 Progress</button>';
    html += "</div>";

    if (!current) {
      html += '<div class="card"><p>All cards in this filter are reviewed and scheduled for later. Click "Show Due Only" off to browse all cards.</p></div>';
    } else {
      var cState = state.sm2[current.id];
      var u = unitNum(current.unit);
      html += '<div class="flashcard-stage">';
      html += '<div class="card-meta-row"><div class="meta-badges"><span class="unit-badge u' + u + '-badge">Unit ' + u + '</span><span class="pill">' + escapeHtml(current.tag) + '</span><span class="pill">Card ' + (ff.index + 1) + " of " + filtered.length + "</span></div>";
      html += '<div class="meta-badges"><button type="button" id="fc-prev" class="btn btn-sm btn-ghost">Prev</button><button type="button" id="fc-next" class="btn btn-sm btn-ghost">Next</button></div></div>';

      html += '<div id="fc-card-box" class="flashcard-box unit-card-' + u + '">';
      html += '<div class="flashcard-front">' + formatText(current.front) + "</div>";
      if (ff.flipped) {
        html += '<div class="flashcard-back"><p><strong>Answer:</strong> ' + formatText(current.back) + "</p>";
        if (current.examTip) html += '<p class="section-sub" style="margin-bottom:0"><strong>Exam Tip:</strong> ' + formatText(current.examTip) + "</p>";
        html += "</div>";
      } else {
        html += '<div class="section-sub">Click card or "Flip Answer" to reveal answer and SM-2 grading buttons.</div>';
      }
      html += "</div>";

      if (!ff.flipped) {
        html += '<div style="margin-top:0.85rem;text-align:center"><button type="button" id="fc-flip-btn" class="btn btn-primary">Flip Answer</button></div>';
      } else {
        html += '<div class="sm2-actions">';
        html += '<button type="button" class="sm2-btn sm2-again" data-sm2-grade="0"><span>Again</span><span>' + formatIntervalPreview(cState, 0) + "</span></button>";
        html += '<button type="button" class="sm2-btn sm2-hard" data-sm2-grade="2"><span>Hard</span><span>' + formatIntervalPreview(cState, 2) + "</span></button>";
        html += '<button type="button" class="sm2-btn sm2-good" data-sm2-grade="3"><span>Good</span><span>' + formatIntervalPreview(cState, 3) + "</span></button>";
        html += '<button type="button" class="sm2-btn sm2-easy" data-sm2-grade="5"><span>Easy</span><span>' + formatIntervalPreview(cState, 5) + "</span></button>";
        html += "</div>";
      }
      html += "</div>";
    }

    container.innerHTML = html;

    container.querySelectorAll("[data-fc-unit]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.flashFilter.unit = btn.getAttribute("data-fc-unit");
        state.flashFilter.index = 0;
        state.flashFilter.flipped = false;
        renderFlashcardsTab();
        scheduleMathTypeset(container);
      });
    });

    document.getElementById("fc-due-toggle").addEventListener("click", function () {
      state.flashFilter.dueOnly = !state.flashFilter.dueOnly;
      state.flashFilter.index = 0;
      state.flashFilter.flipped = false;
      renderFlashcardsTab();
      scheduleMathTypeset(container);
    });

    document.getElementById("fc-reset-deck").addEventListener("click", function () {
      state.sm2 = {};
      state.flashFilter.index = 0;
      state.flashFilter.flipped = false;
      saveJSON(KEYS.sm2, state.sm2);
      renderFlashcardsTab();
      scheduleMathTypeset(container);
    });

    var cardBox = document.getElementById("fc-card-box");
    var flipBtn = document.getElementById("fc-flip-btn");
    if (cardBox) {
      cardBox.addEventListener("click", function () {
        state.flashFilter.flipped = !state.flashFilter.flipped;
        renderFlashcardsTab();
        scheduleMathTypeset(container);
      });
    }
    if (flipBtn) {
      flipBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        state.flashFilter.flipped = true;
        renderFlashcardsTab();
        scheduleMathTypeset(container);
      });
    }

    var prevBtn = document.getElementById("fc-prev");
    var nextBtn = document.getElementById("fc-next");
    if (prevBtn && filtered.length) {
      prevBtn.addEventListener("click", function () {
        state.flashFilter.index = (state.flashFilter.index - 1 + filtered.length) % filtered.length;
        state.flashFilter.flipped = false;
        renderFlashcardsTab();
        scheduleMathTypeset(container);
      });
    }
    if (nextBtn && filtered.length) {
      nextBtn.addEventListener("click", function () {
        state.flashFilter.index = (state.flashFilter.index + 1) % filtered.length;
        state.flashFilter.flipped = false;
        renderFlashcardsTab();
        scheduleMathTypeset(container);
      });
    }

    container.querySelectorAll("[data-sm2-grade]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!current) return;
        var grade = parseInt(btn.getAttribute("data-sm2-grade"), 10);
        state.sm2[current.id] = sm2Next(state.sm2[current.id], grade);
        saveJSON(KEYS.sm2, state.sm2);
        state.flashFilter.flipped = false;
        if (!state.flashFilter.dueOnly && filtered.length) {
          state.flashFilter.index = (state.flashFilter.index + 1) % filtered.length;
        }
        renderFlashcardsTab();
        scheduleMathTypeset(container);
      });
    });
  }

  /* ---------------- TAB 6: PYQ BANK (PART B & C) ---------------- */
  function renderPyqsTab() {
    var container = document.getElementById("tab-pyqs");
    if (!container) return;
    var allQ = getAllLongQuestions();
    var papers = getAllPapers();

    if (!allQ.length) {
      container.innerHTML = '<div class="card"><h2>PYQ Bank (Part B &amp; Part C)</h2><p class="section-sub">Past paper Part B/C datasets are not loaded yet.</p></div>';
      return;
    }

    var pf = state.pyqFilter;
    var html = '<div class="section-header"><div><h2>Part B &amp; Part C PYQ Bank (All 11 Papers)</h2><p class="section-sub">Grouped by Unit 1-5 with verified answer outlines, traces, inline diagrams, and progress checkboxes.</p></div></div>';
    html += '<div id="pyq-progress-card" class="card"></div>';
    html += '<div class="toolbar">';
    html += '<input id="pyq-search" class="input" type="search" placeholder="Search topic, algorithm, question..." value="' + escapeHtml(pf.search) + '">';
    html += '<select id="pyq-unit" class="select"><option value="all">All Units (1-5)</option>';
    for (var u = 1; u <= 5; u++) {
      html += '<option value="' + u + '"' + (pf.unit === String(u) ? " selected" : "") + ">Unit " + u + "</option>";
    }
    html += "</select>";
    html += '<select id="pyq-paper" class="select"><option value="all">All 11 Papers</option>';
    papers.forEach(function (p) {
      html += '<option value="' + escapeHtml(p.id) + '"' + (pf.paper === p.id ? " selected" : "") + ">" + escapeHtml(p.label || p.id) + "</option>";
    });
    html += "</select>";
    html += '<select id="pyq-type" class="select"><option value="all"' + (pf.type === "all" ? " selected" : "") + '>All Types</option><option value="partB"' + (pf.type === "partB" ? " selected" : "") + '>Part B (8m/10m)</option><option value="partC"' + (pf.type === "partC" ? " selected" : "") + '>Part C (15m)</option><option value="num"' + (pf.type === "num" ? " selected" : "") + ">Numericals / Traces Only</option></select>";
    html += "</div>";
    html += '<div id="pyq-list"></div>';

    container.innerHTML = html;

    var sIn = document.getElementById("pyq-search");
    sIn.addEventListener("input", function () {
      state.pyqFilter.search = sIn.value;
      updatePyqList();
    });
    document.getElementById("pyq-unit").addEventListener("change", function (e) { state.pyqFilter.unit = e.target.value; updatePyqList(); });
    document.getElementById("pyq-paper").addEventListener("change", function (e) { state.pyqFilter.paper = e.target.value; updatePyqList(); });
    document.getElementById("pyq-type").addEventListener("change", function (e) { state.pyqFilter.type = e.target.value; updatePyqList(); });

    updatePyqList();
  }

  function updatePyqList() {
    var allQ = getAllLongQuestions();
    var progCard = document.getElementById("pyq-progress-card");
    var listEl = document.getElementById("pyq-list");
    if (!progCard || !listEl) return;

    var doneCount = 0;
    allQ.forEach(function (q) { if (state.checks.pyqs[q.id]) doneCount++; });
    var pct = allQ.length ? Math.round((doneCount / allQ.length) * 100) : 0;
    progCard.innerHTML = "<strong>Solved / Reviewed: " + doneCount + " / " + allQ.length + " (" + pct + '%)</strong><div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>';

    var pf = state.pyqFilter;
    var qLower = pf.search.trim().toLowerCase();
    var filtered = allQ.filter(function (q) {
      if (pf.unit !== "all" && String(q.unit) !== pf.unit) return false;
      if (pf.paper !== "all" && q.paperId !== pf.paper) return false;
      if (pf.type === "partB" && q.section !== "Part B") return false;
      if (pf.type === "partC" && q.section !== "Part C") return false;
      if (pf.type === "num" && !q.isNumerical) return false;
      if (qLower) {
        var hay = (q.question + " " + q.topic + " " + q.paperLabel + " " + q.outline.join(" ")).toLowerCase();
        if (hay.indexOf(qLower) === -1) return false;
      }
      return true;
    });

    var html = "";
    if (!filtered.length) {
      html = '<div class="card"><p>No Part B/C questions match your filter.</p></div>';
    } else {
      for (var unitIdx = 1; unitIdx <= 5; unitIdx++) {
        var group = filtered.filter(function (q) { return q.unit === unitIdx; });
        if (!group.length) continue;
        html += '<section style="margin-bottom:1.4rem"><h3 style="margin-bottom:0.65rem"><span class="unit-badge u' + unitIdx + '-badge">' + escapeHtml(UNIT_NAMES[unitIdx]) + "</span> (" + group.length + ")</h3>";
        group.forEach(function (q) {
          var checked = Boolean(state.checks.pyqs[q.id]);
          var qLabel = "Q" + q.qNum + (q.choiceLabel ? "(" + q.choiceLabel + ")" : "");
          html += '<article class="pyq-card unit-card-' + q.unit + (checked ? " is-checked-item" : "") + '">';
          html += '<div class="card-meta-row"><div class="meta-badges">';
          html += '<span class="pill">' + escapeHtml(q.paperLabel) + " • " + escapeHtml(qLabel) + "</span>";
          html += '<span class="badge">' + escapeHtml(q.section) + " • " + escapeHtml(q.marks) + "M</span>";
          html += '<span class="badge ' + (q.isNumerical ? "badge-warn" : "") + '">' + (q.isNumerical ? "Numerical / Trace" : "Theory / Code") + "</span>";
          if (q.topic) html += '<span class="badge">' + escapeHtml(q.topic) + "</span>";
          html += '</div><label class="check-label"><input type="checkbox" data-check-group="pyqs" data-check-id="' + escapeHtml(q.id) + '" ' + (checked ? "checked" : "") + "><span>Done</span></label></div>";
          html += '<div class="question-text ' + (checked ? "is-checked-title" : "") + '">' + formatText(q.question) + "</div>";
          if (q.diagramSvg) {
            html += '<div class="diagram-wrap">' + q.diagramSvg + "</div>";
          }
          if (q.outline.length) {
            html += '<details class="clean-details"><summary>Verified Answer Outline &amp; Trace (' + q.outline.length + " steps)</summary><ol>" + q.outline.map(function (st) { return "<li>" + formatText(st) + "</li>"; }).join("") + "</ol></details>";
          }
          html += "</article>";
        });
        html += "</section>";
      }
    }

    listEl.innerHTML = html;
    scheduleMathTypeset(listEl);
  }

  /* ---------------- TAB 7: VIDEOS ---------------- */
  function fmtSec(sec) {
    var s = Math.max(0, Math.round(sec || 0));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var r = s % 60;
    if (h > 0) return h + "h " + m + "m";
    return m + "m " + (r < 10 ? "0" : "") + r + "s";
  }

  function renderVideosTab() {
    var container = document.getElementById("tab-videos");
    if (!container) return;
    var vData = window.DSA_VIDEOS;

    if (!vData || !Array.isArray(vData.units)) {
      container.innerHTML = '<div class="card"><h2>6-Hour YouTube Watch Plan</h2><p class="section-sub">Video plan (`window.DSA_VIDEOS`) is not loaded yet. Check back shortly.</p></div>';
      return;
    }

    var mustTotal = 0;
    var mustDone = 0;
    var mustRemSec = 0;
    vData.units.forEach(function (uObj) {
      (uObj.mustWatch || []).forEach(function (v, idx) {
        var vidId = v.id || ("vid-u" + uObj.unit + "-must-" + idx);
        mustTotal++;
        if (state.checks.videos[vidId]) mustDone++;
        else mustRemSec += Number(v.durationSec || 0);
      });
    });
    var pct = mustTotal ? Math.round((mustDone / mustTotal) * 100) : 0;

    var html = '<div class="section-header"><div><h2>Curated YouTube Watch Plan (6-Hour Sprint)</h2><p class="section-sub">Verified lectures ranked into Must Watch, If Time, and Skip, with 1.0x and 1.5x durations.</p></div>';
    html += '<div class="header-actions"><a class="btn btn-primary" href="dsa_youtube_watch_plan.pdf" target="_blank" rel="noopener noreferrer">Open Printable PDF Checklist</a>';
    html += '<button type="button" id="vid-skip-toggle" class="btn btn-sm ' + (state.videoFilter.showSkip ? "is-active" : "btn-ghost") + '">' + (state.videoFilter.showSkip ? "Hide Skip List" : "Show Skip List") + "</button></div></div>";

    html += '<div class="stat-row">';
    html += '<div class="stat-tile"><div class="stat-label">Must Watch (1.0x)</div><div class="stat-val">' + escapeHtml(vData.mustTotal1x || "-") + "</div></div>";
    html += '<div class="stat-tile"><div class="stat-label">Must Watch (1.5x)</div><div class="stat-val">' + escapeHtml(vData.mustTotal15x || "-") + "</div></div>";
    html += '<div class="stat-tile"><div class="stat-label">If Time (1.0x / 1.5x)</div><div class="stat-val">' + escapeHtml((vData.ifTimeTotal1x || "-") + " / " + (vData.ifTimeTotal15x || "-")) + "</div></div>";
    html += '<div class="stat-tile"><div class="stat-label">Remaining Must-Watch</div><div class="stat-val">' + fmtSec(mustRemSec / 1.5) + ' (1.5x)</div><div class="stat-sub">' + fmtSec(mustRemSec) + " at 1.0x</div></div>";
    html += "</div>";

    html += '<div class="card"><strong>Must-Watch Progress: ' + mustDone + " / " + mustTotal + " (" + pct + '%)</strong><div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div></div>';

    if (Array.isArray(vData.playlists) && vData.playlists.length) {
      html += '<div class="card"><h3>Recommended Full Playlists</h3><div class="grid-3">';
      vData.playlists.forEach(function (pl) {
        html += '<div class="card-elevated"><h4><a href="' + escapeHtml(pl.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(pl.name) + '</a></h4><p class="section-sub">' + escapeHtml(pl.channel) + "</p><p style=\"margin-bottom:0;font-size:0.84rem\">" + formatText(pl.covers) + "</p></div>";
      });
      html += "</div></div>";
    }

    vData.units.forEach(function (uObj) {
      var u = unitNum(uObj.unit);
      html += '<section class="card unit-card-' + u + '">';
      html += '<div class="card-meta-row"><span class="unit-badge u' + u + '-badge">Unit ' + u + "</span>";
      if (uObj.must1x || uObj.must15x) {
        html += '<div class="meta-badges"><span class="pill">Must: ' + escapeHtml(uObj.must1x || "-") + " @1x / " + escapeHtml(uObj.must15x || "-") + " @1.5x</span>";
        if (uObj.ifTime1x) html += '<span class="pill">If Time: ' + escapeHtml(uObj.ifTime1x) + " @1x</span>";
        html += "</div>";
      }
      html += "</div>";
      html += "<h3>" + escapeHtml(uObj.title || UNIT_NAMES[u]) + "</h3>";

      var buckets = [
        { key: "must", title: "Must Watch (High PYQ Yield)", list: uObj.mustWatch || [], badgeClass: "badge-success" },
        { key: "if", title: "If Time Permits", list: uObj.ifTime || [], badgeClass: "badge-warn" }
      ];
      if (state.videoFilter.showSkip) {
        buckets.push({ key: "skip", title: "Skip (Low ROI for 6h Window)", list: uObj.skip || [], badgeClass: "badge-danger" });
      }

      buckets.forEach(function (bk) {
        if (!bk.list.length) return;
        html += '<h4 style="margin-top:0.75rem"><span class="badge ' + bk.badgeClass + '">' + bk.title + "</span></h4>";
        bk.list.forEach(function (v, idx) {
          var vidId = v.id || ("vid-u" + u + "-" + bk.key + "-" + idx);
          var checked = Boolean(state.checks.videos[vidId]);
          var sec = Number(v.durationSec || 0);
          var d15 = sec > 0 ? fmtSec(sec / 1.5) : "-";
          html += '<div class="video-card ' + (checked ? "is-checked-item" : "") + '" style="margin-bottom:0.55rem">';
          html += '<div class="card-meta-row"><label class="check-label"><input type="checkbox" data-check-group="videos" data-check-id="' + escapeHtml(vidId) + '" ' + (checked ? "checked" : "") + '><strong class="' + (checked ? "is-checked-title" : "") + '">' + (v.num ? "#" + escapeHtml(v.num) + " • " : "") + '<a href="' + escapeHtml(v.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(v.title) + '</a></strong></label>';
          html += '<div class="meta-badges"><span class="pill">' + escapeHtml(v.channel) + '</span><span class="pill">1.0x: ' + escapeHtml(v.duration) + ' | 1.5x: ' + d15 + "</span></div></div>";
          if (v.why) html += '<p style="margin-bottom:0;font-size:0.86rem;color:var(--text-muted)">' + formatText(v.why) + "</p>";
          html += "</div>";
        });
      });
      html += "</section>";
    });

    container.innerHTML = html;

    document.getElementById("vid-skip-toggle").addEventListener("click", function () {
      state.videoFilter.showSkip = !state.videoFilter.showSkip;
      renderVideosTab();
      scheduleMathTypeset(container);
    });
  }

  /* ---------------- TAB 8: LEARN FAST ---------------- */
  function renderCrashTab() {
    var container = document.getElementById("tab-crash");
    if (!container) return;
    var crash = (window.DSA_STUDY_DATA && window.DSA_STUDY_DATA.crash) || {};

    var html = '<div class="section-header"><div><h2>Learn Fast: 6-Hour Crash Sheet, Traps &amp; Templates</h2><p class="section-sub">High-speed revision cards, top 16 exam pitfalls, and exact 8M/15M answer-writing blueprints.</p></div></div>';

    html += '<div class="grid-2">';
    (crash.unitSummaries || []).forEach(function (us) {
      var u = unitNum(us.unit);
      html += '<article class="card unit-card-' + u + '">';
      html += '<div class="card-meta-row"><span class="unit-badge u' + u + '-badge">Unit ' + u + "</span></div>";
      html += "<h3>" + escapeHtml(us.title) + "</h3>";
      html += "<ul>" + (us.mustKnow || []).map(function (pt) { return "<li>" + formatText(pt) + "</li>"; }).join("") + "</ul>";
      if (Array.isArray(us.mustWriteCode) && us.mustWriteCode.length) {
        html += '<div class="card-elevated"><strong>Must-Memorize Snippets:</strong><ul>' + us.mustWriteCode.map(function (c) { return "<li>" + formatText(c) + "</li>"; }).join("") + "</ul></div>";
      }
      html += "</article>";
    });
    html += "</div>";

    html += '<section class="card"><h3>Top 16 Exam Traps (How to Stop Losing Easy Marks)</h3><div class="table-wrap"><table><thead><tr><th>Unit</th><th>Common Trap / Mistake</th><th>Exact Fix</th></tr></thead><tbody>';
    (crash.topTraps || []).forEach(function (tr) {
      var u = unitNum(tr.unit);
      html += '<tr><td><span class="unit-badge u' + u + '-badge">U' + u + "</span></td><td>" + formatText(tr.trap) + "</td><td><strong>" + formatText(tr.fix) + "</strong></td></tr>";
    });
    html += "</tbody></table></div></section>";

    html += '<section class="card"><h3>Exam-Writing Answer Templates</h3><div class="grid-2">';
    (crash.writingTemplates || []).forEach(function (tpl) {
      html += '<div class="card-elevated"><div class="card-meta-row"><h4>' + escapeHtml(tpl.title) + '</h4><span class="badge badge-success">' + escapeHtml(tpl.marks) + "</span></div>";
      html += "<ul>" + (tpl.steps || []).map(function (s) { return "<li>" + formatText(s) + "</li>"; }).join("") + "</ul></div>";
    });
    html += "</div></section>";

    container.innerHTML = html;
  }

  /* ---------------- GLOBAL CHECKBOX DELEGATION ---------------- */
  function initCheckboxDelegation() {
    document.addEventListener("change", function (e) {
      var target = e.target;
      if (!target || target.tagName !== "INPUT" || target.type !== "checkbox") return;
      var group = target.getAttribute("data-check-group");
      var id = target.getAttribute("data-check-id");
      if (!group || !id || !state.checks[group]) return;
      if (target.checked) state.checks[group][id] = true;
      else delete state.checks[group][id];
      saveJSON(KEYS.checks, state.checks);
      updateGlobalProgressBar();
      renderTab(state.activeTab);
    });
  }

  /* ---------------- BOOT ---------------- */
  function init() {
    initTheme();
    initPomodoro();
    initCheckboxDelegation();

    document.querySelectorAll(".tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchTab(btn.getAttribute("data-tab"));
      });
    });

    var savedTab = loadJSON(KEYS.tab, "plan");
    if (typeof savedTab !== "string" || !document.getElementById("tab-" + savedTab)) {
      savedTab = "plan";
    }
    switchTab(savedTab);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
