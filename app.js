(function () {
  var state = {
    exam: null,
    studentName: "",
    answers: {},
    textResponses: {},
    marked: {},
    keyActivity: [],
    awayStartedAt: 0,
    visited: {},
    currentQuestionIndex: 0,
    currentReviewIndex: 0,
    currentSectionIndex: 0,
    currentPaletteSection: "maths",
    timerSeconds: 0,
    timerEndAt: 0,
    timerRef: null,
    submitted: false,
    lastResult: null,
    pdfFlashTimer: null
  };

  var SESSION_STORAGE_KEY = "eapcet-active-exam-session-v1";
  var RESULT_STORAGE_KEY = "eapcet-result-v1";
  var IMPORTED_EXAMS_STORAGE_KEY = "eapcet-imported-exams-v1";

  // Replace with your deployed Google Apps Script Web App URL.
  var GOOGLE_SHEET_WEBAPP_URL = "";

  var screens = {
    home: document.getElementById("homeScreen"),
    instruction: document.getElementById("instructionScreen"),
    exam: document.getElementById("examScreen"),
    result: document.getElementById("resultScreen"),
    editExam: document.getElementById("editExamScreen")
  };

  var editingExamId = null;

  function showScreen(name) {
    Object.keys(screens).forEach(function (key) {
      screens[key].classList.toggle("active", key === name);
    });
  }

  function escapeHtml(text) {
    var map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return String(text == null ? "" : text).replace(/[&<>"']/g, function (m) { return map[m]; });
  }

  function slugify(value) {
    return String(value || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "section";
  }

  function safeTypeset(root) {
    if (!root || !window.MathJax || typeof window.MathJax.typesetPromise !== "function") return;
    window.MathJax.typesetPromise([root]).catch(function () {
      // Ignore rendering errors to avoid blocking exam flow.
    });
  }

  function toOptionObject(opt, index) {
    var fallbackId = String.fromCharCode(65 + index);
    if (typeof opt === "string") {
      return { id: opt, text: "Option " + opt, image: "" };
    }
    if (opt && typeof opt === "object") {
      var id = String(opt.id || fallbackId);
      return {
        id: id,
        text: opt.text != null ? String(opt.text) : (opt.label != null ? String(opt.label) : ("Option " + id)),
        image: opt.image || opt.imageUrl || ""
      };
    }
    return { id: fallbackId, text: "Option " + fallbackId, image: "" };
  }

  function normalizeQuestion(question, index) {
    var q = question && typeof question === "object" ? question : {};
    var qType = String(q.type || "mcq").toLowerCase() === "coding" ? "coding" : "mcq";
    var options = qType === "mcq"
      ? (Array.isArray(q.options) ? q.options : ["A", "B", "C", "D"])
      : [];

    return {
      id: q.id || ("q-" + (index + 1)),
      type: qType,
      section: q.section || "General",
      text: q.text != null ? String(q.text) : "",
      image: q.image || q.imageUrl || "",
      imageLarge: !!q.imageLarge,
      options: options.map(function (opt, i) { return toOptionObject(opt, i); }),
      correct: qType === "mcq" ? (q.correct || q.correctOption || "A") : "",
      explanation: q.explanation || q.solution || ""
    };
  }

  function isCodingQuestion(question) {
    return !!(question && String(question.type || "mcq").toLowerCase() === "coding");
  }

  function isQuestionAnswered(question) {
    if (!question) return false;
    if (isCodingQuestion(question)) {
      return !!String((state.textResponses && state.textResponses[question.id]) || "").trim();
    }
    return !!(state.answers && state.answers[question.id]);
  }

  function buildSectionsFromQuestions(questions) {
    var list = [];
    var start = 1;
    var grouped = {};

    questions.forEach(function (q) {
      var title = q.section || "General";
      grouped[title] = (grouped[title] || 0) + 1;
    });

    Object.keys(grouped).forEach(function (title) {
      var count = grouped[title];
      list.push({
        key: slugify(title),
        title: title,
        count: count,
        start: start,
        end: start + count - 1
      });
      start += count;
    });

    if (!list.length) {
      return [{ key: "general", title: "General", count: questions.length, start: 1, end: questions.length }];
    }
    return list;
  }

  function normalizeExam(exam) {
    if (!exam || typeof exam !== "object") return null;
    var questions = Array.isArray(exam.questions) ? exam.questions.map(normalizeQuestion) : [];
    var sections = Array.isArray(exam.sections) && exam.sections.length ? exam.sections : buildSectionsFromQuestions(questions);

    var fixedSections = sections.map(function (s) {
      return {
        key: s.key || slugify(s.title),
        title: s.title || s.key || "Section",
        count: Number(s.count) || 0,
        start: Number(s.start) || 1,
        end: Number(s.end) || 1,
        durationMinutes: Number(s.durationMinutes || 0)
      };
    });

    // If provided section ranges don't match available questions, rebuild from question.section.
    var maxEnd = 0;
    var badRange = false;
    fixedSections.forEach(function (s) {
      if (s.start < 1 || s.end < s.start) badRange = true;
      if (s.end > maxEnd) maxEnd = s.end;
    });
    if (!questions.length || badRange || maxEnd > questions.length) {
      fixedSections = buildSectionsFromQuestions(questions);
    }

    return {
      id: String(exam.id || ("exam-" + Date.now())),
      title: String(exam.title || "Mock Test"),
      date: String(exam.date || new Date().toISOString().slice(0, 10)),
      durationMinutes: Number(exam.durationMinutes || 180),
      sectionWiseFlow: !!exam.sectionWiseFlow,
      marksPerQuestion: Number(exam.marksPerQuestion || 1),
      negativeMark: Number(exam.negativeMark || 0),
      sections: fixedSections,
      questions: questions
    };
  }

  function hasSectionFlow() {
    if (!state.exam || !state.exam.sectionWiseFlow) return false;
    if (!Array.isArray(state.exam.sections) || !state.exam.sections.length) return false;
    return state.exam.sections.every(function (s) { return Number(s.durationMinutes || 0) > 0; });
  }

  function getActiveSection() {
    if (!state.exam || !state.exam.sections || !state.exam.sections.length) return null;
    if (!hasSectionFlow()) {
      return state.exam.sections.find(function (s) { return s.key === state.currentPaletteSection; }) || state.exam.sections[0];
    }
    return state.exam.sections[state.currentSectionIndex] || state.exam.sections[0];
  }

  function getCurrentBounds() {
    if (!state.exam || !state.exam.questions || !state.exam.questions.length) {
      return { start: 0, end: 0 };
    }

    if (!hasSectionFlow()) {
      return { start: 0, end: state.exam.questions.length - 1 };
    }

    var sec = getActiveSection();
    if (!sec) return { start: 0, end: state.exam.questions.length - 1 };
    return { start: Math.max(0, sec.start - 1), end: Math.max(0, sec.end - 1) };
  }

  function setTimerForCurrentScope() {
    if (!state.exam) return;
    if (hasSectionFlow()) {
      var sec = getActiveSection();
      var secDuration = sec ? Number(sec.durationMinutes || 0) : 0;
      state.timerSeconds = secDuration * 60;
      state.timerEndAt = Date.now() + (state.timerSeconds * 1000);
      return;
    }

    state.timerSeconds = state.exam.durationMinutes * 60;
    state.timerEndAt = Date.now() + (state.timerSeconds * 1000);
  }

  function updateSubmitButtonLabel() {
    var btn = document.getElementById("submitTestBtn");
    if (!btn) return;

    if (!hasSectionFlow()) {
      btn.textContent = "Submit Test";
      return;
    }

    var isLast = state.currentSectionIndex >= state.exam.sections.length - 1;
    btn.textContent = isLast ? "Submit Final Section" : "Submit Section";
  }

  function readImportedExams() {
    try {
      var raw = localStorage.getItem(IMPORTED_EXAMS_STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(normalizeExam).filter(Boolean);
    } catch (e) {
      return [];
    }
  }

  function writeImportedExams(exams) {
    try {
      localStorage.setItem(IMPORTED_EXAMS_STORAGE_KEY, JSON.stringify(exams));
    } catch (e) {
      // Ignore storage failures.
    }
  }

  function getAllExams() {
    var base = Array.isArray(window.EXAMS) ? window.EXAMS.map(normalizeExam).filter(Boolean) : [];
    var bundledPayload = window.BUNDLED_EXAMS;
    var bundled = [];
    if (Array.isArray(bundledPayload)) bundled = bundledPayload;
    else if (bundledPayload && Array.isArray(bundledPayload.exams)) bundled = bundledPayload.exams;
    else if (bundledPayload && typeof bundledPayload === "object" && bundledPayload.questions) bundled = [bundledPayload];
    bundled = bundled.map(normalizeExam).filter(Boolean);

    var imported = readImportedExams();
    var map = {};

    base.forEach(function (exam) { map[exam.id] = exam; });
    bundled.forEach(function (exam) { map[exam.id] = exam; });
    imported.forEach(function (exam) { map[exam.id] = exam; });

    return Object.keys(map).map(function (id) { return map[id]; });
  }

  function findExamById(examId) {
    var exams = getAllExams();
    for (var i = 0; i < exams.length; i++) {
      if (exams[i].id === examId) return exams[i];
    }
    return null;
  }

  function renderExamList() {
    var examList = document.getElementById("examList");
    examList.innerHTML = "";

    var allExams = getAllExams();
    if (!allExams.length) {
      examList.innerHTML = "<div class='exam-item'><div><strong>No exams available</strong><p>Import or add an exam to continue.</p></div></div>";
      return;
    }

    allExams.forEach(function (exam) {
      var row = document.createElement("div");
      row.className = "exam-item";
      row.innerHTML = ""
        + "<div>"
        + "<strong>" + escapeHtml(exam.title) + "</strong>"
        + "<p>Date: " + escapeHtml(exam.date) + " | Questions: " + exam.questions.length + "</p>"
        + "</div>"
        + "<div class=\"exam-item-actions\">"
        + "<button class=\"btn\" data-exam-id=\"" + exam.id + "\">Start Test</button>"
        + "</div>";
      examList.appendChild(row);
    });

    examList.querySelectorAll("button[data-exam-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-exam-id");
        startInstructionFlow(id);
      });
    });


  }

  function startInstructionFlow(examId) {
    state.exam = findExamById(examId);
    if (!state.exam) return;

    document.getElementById("instructionExamTitle").textContent = state.exam.title + " - Instructions";
    document.getElementById("studentName").value = "";
    document.getElementById("consentCheck").checked = false;
    showScreen("instruction");
  }

  function initExamSession() {
    state.answers = {};
    state.marked = {};
    state.keyActivity = [];
    state.awayStartedAt = 0;
    state.visited = {};
    state.currentSectionIndex = 0;
    state.currentPaletteSection = state.exam.sections[0] ? state.exam.sections[0].key : "maths";
    state.currentQuestionIndex = state.exam.sections[0] ? Math.max(0, state.exam.sections[0].start - 1) : 0;
    setTimerForCurrentScope();
    state.submitted = false;

    document.getElementById("activeExamTitle").textContent = state.exam.title;
    document.getElementById("studentBadge").textContent = "Student: " + state.studentName;

    renderSectionTabs();
    renderPalette();
    renderQuestion();
    updateSubmitButtonLabel();
    startTimer();
    showScreen("exam");
    saveExamSession();
  }

  function startTimer() {
    clearInterval(state.timerRef);
    refreshTimerFromEndAt();
    updateTimerDisplay();

    state.timerRef = setInterval(function () {
      refreshTimerFromEndAt();
      updateTimerDisplay();
      saveExamSession();

      if (state.timerSeconds <= 0) {
        clearInterval(state.timerRef);
        if (hasSectionFlow() && state.currentSectionIndex < state.exam.sections.length - 1) {
          moveToNextSection(true);
        } else {
          submitExam(true);
        }
      }
    }, 1000);
  }

  function refreshTimerFromEndAt() {
    if (!state.timerEndAt) return;
    state.timerSeconds = Math.max(0, Math.ceil((state.timerEndAt - Date.now()) / 1000));
  }

  function updateTimerDisplay() {
    var sec = Math.max(0, state.timerSeconds);
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    var text = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    document.getElementById("timer").textContent = text;
  }

  function renderSectionTabs() {
    var tabs = document.getElementById("sectionTabs");
    tabs.innerHTML = "";

    state.exam.sections.forEach(function (sec) {
      var secIndex = state.exam.sections.indexOf(sec);
      var b = document.createElement("button");
      b.className = "tab" + (sec.key === state.currentPaletteSection ? " active" : "");
      b.textContent = sec.title;
      if (hasSectionFlow()) {
        b.disabled = secIndex !== state.currentSectionIndex;
      }
      b.addEventListener("click", function () {
        if (hasSectionFlow() && secIndex !== state.currentSectionIndex) return;
        state.currentPaletteSection = sec.key;
        renderSectionTabs();
        renderPalette();
        saveExamSession();
      });
      tabs.appendChild(b);
    });
  }

  function getSectionByQuestionIndex(qIndex) {
    var oneBased = qIndex + 1;
    for (var i = 0; i < state.exam.sections.length; i++) {
      var sec = state.exam.sections[i];
      if (oneBased >= sec.start && oneBased <= sec.end) return sec;
    }
    return state.exam.sections[0];
  }

  function getQuestionByIndex(qIndex) {
    return state.exam.questions[qIndex];
  }

  function getCorrectOptionId(question) {
    if (isCodingQuestion(question)) return "-";
    if (question && question.correct && typeof question.correct === "object" && question.correct.id) {
      return String(question.correct.id);
    }
    return String(question.correct || "");
  }

  function getOptionList(question) {
    if (isCodingQuestion(question)) return [];
    if (!question || !Array.isArray(question.options)) return [];
    return question.options.map(function (opt, i) { return toOptionObject(opt, i); });
  }

  function getOptionById(question, id) {
    if (!id || id === "-") return null;
    var options = getOptionList(question);
    for (var i = 0; i < options.length; i++) {
      if (options[i].id === id) return options[i];
    }
    return null;
  }

  function formatAnswer(question, id) {
    if (!id || id === "-") return "Not Attempted";
    var opt = getOptionById(question, id);
    return opt ? (opt.id + ". " + String(opt.text).replace(/<br\s*\/?>/gi, "\n")) : id;
  }

  function escapeMathHtml(text) {
    if (!text) return "";
    var s = String(text).replace(/</g, "&lt;").replace(/>/g, "&gt;");
    s = s.replace(/&lt;br\s*\/?&gt;/gi, "<br>");
    s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\n/g, "<br>");
    return s;
  }

  function renderMathInNode(node, html) {
    node.innerHTML = escapeMathHtml(html);
    safeTypeset(node);
  }

  function setImageWithFallback(imageEl, wrapEl, src, fallbackTitle, fallbackPath) {
    if (!src) {
      wrapEl.classList.add("is-hidden");
      imageEl.removeAttribute("src");
      return;
    }

    wrapEl.classList.remove("is-hidden");
    imageEl.src = src;
    imageEl.onerror = function () {
      imageEl.onerror = null;
      imageEl.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="360">'
        + '<rect width="100%" height="100%" fill="#f8fafc"/>'
        + '<text x="50%" y="45%" text-anchor="middle" fill="#334155" font-size="22" font-family="Arial">' + escapeHtml(fallbackTitle) + '</text>'
        + '<text x="50%" y="57%" text-anchor="middle" fill="#64748b" font-size="14" font-family="Arial">' + escapeHtml(fallbackPath || "") + '</text>'
        + '</svg>'
      );
    };
  }

  function getPaletteBtnClass(qIndex) {
    var q = getQuestionByIndex(qIndex);
    var answered = isQuestionAnswered(q);
    var isMarked = !!state.marked[q.id];
    var isVisited = !!state.visited[q.id];
    var isCurrent = qIndex === state.currentQuestionIndex;

    var cls = "pal-btn";
    if (isCurrent) cls += " pal-current";
    if (isMarked && answered) cls += " pal-marked-answered";
    else if (isMarked) cls += " pal-marked";
    else if (answered) cls += " pal-answered";
    else if (isVisited) cls += " pal-visited";
    return cls;
  }

  function renderPalette() {
    var palette = document.getElementById("questionPalette");
    palette.innerHTML = "";

    var sec = state.exam.sections.find(function (s) { return s.key === state.currentPaletteSection; });
    if (!sec) return;

    if (hasSectionFlow()) {
      sec = getActiveSection();
      state.currentPaletteSection = sec.key;
    }

    for (var i = sec.start; i <= sec.end; i++) {
      (function (qNo) {
        var qIndex = qNo - 1;
        var q = getQuestionByIndex(qIndex);
        var isMarkedAnswered = !!state.marked[q.id] && isQuestionAnswered(q);

        var btn = document.createElement("button");
        btn.className = getPaletteBtnClass(qIndex);

        if (isMarkedAnswered) {
          btn.innerHTML = qNo + "<span class='pal-tick'>&#10003;</span>";
        } else {
          btn.textContent = qNo;
        }

        btn.addEventListener("click", function () {
          if (hasSectionFlow()) {
            var bounds = getCurrentBounds();
            if (qIndex < bounds.start || qIndex > bounds.end) return;
          }
          state.currentQuestionIndex = qIndex;
          renderQuestion();
          renderPalette();
          saveExamSession();
        });
        palette.appendChild(btn);
      })(i);
    }
  }

  function renderQuestion() {
    var qIndex = state.currentQuestionIndex;
    var q = getQuestionByIndex(qIndex);
    var sec = getSectionByQuestionIndex(qIndex);
    var options = getOptionList(q);
    var isCoding = isCodingQuestion(q);

    state.visited[q.id] = true;

    document.getElementById("questionMeta").textContent = "Question " + (qIndex + 1) + " / " + state.exam.questions.length;
    document.getElementById("sectionMeta").textContent = sec.title;

    var markBtn = document.getElementById("markReviewBtn");
    if (markBtn) {
      markBtn.classList.toggle("active", !!state.marked[q.id]);
      markBtn.textContent = state.marked[q.id] ? "Marked for Review" : "Mark for Review";
    }

    var qTextWrap = document.getElementById("questionTextWrap");
    renderMathInNode(qTextWrap, q.text ? q.text : "");

    var image = document.getElementById("questionImage");
    var imageWrap = image.parentElement;
    image.alt = "Question " + (qIndex + 1);
    imageWrap.classList.toggle("image-large", !!q.imageLarge);
    setImageWithFallback(image, imageWrap, q.image, "Question image missing", q.image);

    var selected = state.answers[q.id] || "";
    var wrap = document.getElementById("optionsWrap");
    wrap.innerHTML = "";

    if (isCoding) {
      var codingCard = document.createElement("div");
      codingCard.className = "coding-box";
      codingCard.innerHTML = ""
        + "<p class='coding-head'>Coding Question (LeetCode style)</p>"
        + "<p class='coding-note'>Write your approach or code snippet below. This part is descriptive and requires manual evaluation.</p>";

      var response = document.createElement("textarea");
      response.className = "coding-response";
      response.placeholder = "Type your solution approach / pseudocode / code here...";
      response.value = String((state.textResponses && state.textResponses[q.id]) || "");
      response.addEventListener("input", function () {
        state.textResponses[q.id] = response.value;
        renderPalette();
        saveExamSession();
      });

      codingCard.appendChild(response);
      wrap.appendChild(codingCard);
    } else {
      options.forEach(function (opt) {
        var label = document.createElement("label");
        label.className = "opt";

        var radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "option";
        radio.value = opt.id;
        radio.checked = selected === opt.id;

        var content = document.createElement("div");
        content.className = "opt-content";

        var txt = document.createElement("div");
        txt.className = "opt-text";
        txt.innerHTML = "<strong>" + escapeHtml(opt.id) + ".</strong> " + escapeMathHtml(opt.text);
        content.appendChild(txt);

        if (opt.image) {
          var img = document.createElement("img");
          img.className = "opt-img";
          img.alt = "Option " + opt.id;
          img.src = opt.image;
          img.onerror = function () {
            this.onerror = null;
            this.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
              '<svg xmlns="http://www.w3.org/2000/svg" width="700" height="160">'
              + '<rect width="100%" height="100%" fill="#f8fafc"/>'
              + '<text x="50%" y="50%" text-anchor="middle" fill="#475569" font-size="18" font-family="Arial">Option image missing</text>'
              + '</svg>'
            );
          };
          content.appendChild(img);
        }

        label.appendChild(radio);
        label.appendChild(content);
        wrap.appendChild(label);

        safeTypeset(txt);
      });

      wrap.querySelectorAll("input[name='option']").forEach(function (radio) {
        radio.addEventListener("change", function () {
          state.answers[q.id] = radio.value;
          renderPalette();
          saveExamSession();
        });
      });
    }

    var prevBtn = document.getElementById("prevBtn");
    var nextBtn = document.getElementById("nextBtn");
    var bounds = getCurrentBounds();

    prevBtn.disabled = qIndex <= bounds.start;
    nextBtn.disabled = qIndex >= bounds.end;
  }

  function wireMarkForReview() {
    var markBtn = document.getElementById("markReviewBtn");
    if (!markBtn) return;
    markBtn.addEventListener("click", function () {
      var q = getQuestionByIndex(state.currentQuestionIndex);
      state.marked[q.id] = !state.marked[q.id];
      renderQuestion();
      renderPalette();
      saveExamSession();
    });
  }

  function calculateResult() {
    var correct = 0;
    var attempted = 0;
    var totalObjective = 0;
    var rows = [];

    state.exam.questions.forEach(function (q, idx) {
      var isCoding = isCodingQuestion(q);
      var correctId = getCorrectOptionId(q);
      var ans = "-";
      var status = "Not Attempted";

      if (isCoding) {
        var textAns = String((state.textResponses && state.textResponses[q.id]) || "").trim();
        ans = textAns ? "Provided" : "-";
        status = textAns ? "Pending Manual Evaluation" : "Not Attempted";
      } else {
        totalObjective += 1;
        ans = state.answers[q.id] || "-";
        if (ans !== "-") {
          attempted += 1;
          status = ans === correctId ? "Correct" : "Wrong";
        }
        if (ans === correctId) correct += 1;
      }

      rows.push({
        no: idx + 1,
        section: q.section,
        selected: ans,
        correct: correctId,
        status: status
      });
    });

    var total = state.exam.questions.length;
    var wrong = attempted - correct;
    var score = (correct * state.exam.marksPerQuestion) - (wrong * state.exam.negativeMark);

    // Section-wise breakdown
    var sectionMap = {};
    state.exam.questions.forEach(function (q) {
      var sec = q.section || "General";
      if (!sectionMap[sec]) {
        sectionMap[sec] = {
          correct: 0,
          wrong: 0,
          attempted: 0,
          total: 0,
          objectiveTotal: 0,
          codingTotal: 0,
          codingAnswered: 0
        };
      }
      sectionMap[sec].total += 1;
      if (isCodingQuestion(q)) {
        sectionMap[sec].codingTotal += 1;
        if (String((state.textResponses && state.textResponses[q.id]) || "").trim()) {
          sectionMap[sec].codingAnswered += 1;
        }
        return;
      }
      sectionMap[sec].objectiveTotal += 1;
      var correctId = getCorrectOptionId(q);
      var ans = state.answers[q.id] || "-";
      if (ans !== "-") {
        sectionMap[sec].attempted += 1;
        if (ans === correctId) sectionMap[sec].correct += 1;
        else sectionMap[sec].wrong += 1;
      }
    });
    var sections = Object.keys(sectionMap).map(function (sec) {
      var s = sectionMap[sec];
      var secScore = (s.correct * state.exam.marksPerQuestion) - (s.wrong * state.exam.negativeMark);
      var maxMarks = s.objectiveTotal * state.exam.marksPerQuestion;
      return {
        name: sec,
        correct: s.correct,
        wrong: s.wrong,
        attempted: s.attempted,
        total: s.total,
        objectiveTotal: s.objectiveTotal,
        codingTotal: s.codingTotal,
        codingAnswered: s.codingAnswered,
        score: secScore,
        maxMarks: maxMarks
      };
    });

    return {
      total: total,
      attempted: attempted,
      correct: correct,
      wrong: wrong,
      score: score,
      objectiveTotal: totalObjective,
      sections: sections,
      keyActivity: (state.keyActivity || []).slice(),
      rows: rows
    };
  }

  var SECTION_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444", "#06b6d4"];

  function renderResult(result) {
    var submittedAt = result.submittedAt || new Date().toLocaleString();
    var summary = document.getElementById("resultSummary");
    summary.innerHTML = ""
      + kpi("Student", escapeHtml(state.studentName))
      + kpi("Total Questions", result.total)
      + kpi("Attempted", result.attempted)
      + kpi("Correct", result.correct)
      + kpi("Wrong", result.wrong)
      + kpi("Score", result.score, "kpi-score")
      + kpi("Exam", escapeHtml(state.exam.title))
      + kpi("Submitted At", escapeHtml(submittedAt));

    // Section-wise score strip
    var secWrap = document.getElementById("sectionScores");
    secWrap.innerHTML = "";
    (result.sections || []).forEach(function (s, i) {
      var color = SECTION_COLORS[i % SECTION_COLORS.length];
      var card = document.createElement("div");
      card.className = "sec-score-card";
      card.style.borderColor = color;
      var marksLabel = s.maxMarks > 0 ? (s.score + "<span class='sec-score-total'>/" + s.maxMarks + "</span>") : "Manual";
      var objectiveMeta = "<span class='sec-ok'>&#10003; " + s.correct + "</span>"
        + "<span class='sec-bad'>&#10005; " + s.wrong + "</span>"
        + "<span>Att: " + (s.attempted || 0) + "/" + (s.objectiveTotal || 0) + "</span>";
      var codingMeta = (s.codingTotal || 0) > 0
        ? ("<span>Coding: " + (s.codingAnswered || 0) + "/" + s.codingTotal + "</span>")
        : "";
      card.innerHTML = "<div class='sec-score-name' style='color:" + color + "'>" + escapeHtml(s.name) + "</div>"
        + "<div class='sec-score-val' style='color:" + color + "'>" + marksLabel + "</div>"
        + "<div class='sec-score-meta'>"
        + objectiveMeta
        + codingMeta
        + "</div>";
      secWrap.appendChild(card);
    });

    var tbody = document.getElementById("resultTableBody");
    tbody.innerHTML = "";

    result.rows.forEach(function (r) {
      var tr = document.createElement("tr");
      var cls = r.status === "Correct" ? "status-ok" : r.status === "Wrong" ? "status-bad" : "status-na";
      tr.innerHTML = ""
        + "<td>" + r.no + "</td>"
        + "<td>" + escapeHtml(r.section) + "</td>"
        + "<td>" + escapeHtml(r.selected) + "</td>"
        + "<td>" + escapeHtml(r.correct) + "</td>"
        + "<td class='" + cls + "'>" + escapeHtml(r.status) + "</td>"
        + "<td><button class='btn btn-sm-view' data-qindex='" + (r.no - 1) + "'>View</button></td>";
      tbody.appendChild(tr);
    });

    tbody.querySelectorAll("button[data-qindex]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openQuestionModal(Number(btn.getAttribute("data-qindex")));
      });
    });

    var keyLogWrap = document.getElementById("resultKeyActivity");
    if (keyLogWrap) {
      var keyRows = Array.isArray(result.keyActivity) ? result.keyActivity : [];
      if (!keyRows.length) {
        keyLogWrap.innerHTML = "<h3>Keyboard Activity Log</h3><p class='key-log-empty'>No keyboard activity captured during exam.</p>";
      } else {
        var logHtml = "";
        keyRows.forEach(function (entry, idx) {
          logHtml += "<tr>"
            + "<td>" + (idx + 1) + "</td>"
            + "<td>" + escapeHtml(entry.at || "-") + "</td>"
            + "<td>Q" + escapeHtml(entry.questionNo || "-") + "</td>"
            + "<td>" + escapeHtml(entry.section || "-") + "</td>"
            + "<td><strong>" + escapeHtml(entry.key || "-") + "</strong></td>"
            + "</tr>";
        });
        keyLogWrap.innerHTML = ""
          + "<h3>Keyboard Activity Log</h3>"
          + "<p class='key-log-note'>Captured browser activity during exam, including keys typed in this tab and tab/window switch events. External app keystrokes cannot be captured by browser security.</p>"
          + "<div class='table-wrap key-log-wrap'>"
          + "<table><thead><tr><th>#</th><th>Time</th><th>Question</th><th>Section</th><th>Key</th></tr></thead><tbody>"
          + logHtml
          + "</tbody></table>"
          + "</div>";
      }
    }

    showScreen("result");
  }

  function openQuestionModal(qIndex) {
    if (!state.exam || !state.exam.questions.length) return;
    state.currentReviewIndex = Math.max(0, Math.min(state.exam.questions.length - 1, qIndex));
    renderReviewQuestion();
    var modal = document.getElementById("qModal");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function moveReviewQuestion(step) {
    if (!state.exam) return;
    state.currentReviewIndex = Math.max(0, Math.min(state.exam.questions.length - 1, state.currentReviewIndex + step));
    renderReviewQuestion();
  }

  function renderReviewQuestion() {
    var qIndex = state.currentReviewIndex;
    var total = state.exam.questions.length;
    var q = getQuestionByIndex(qIndex);
    var sec = getSectionByQuestionIndex(qIndex);
    var correctId = getCorrectOptionId(q);
    var options = getOptionList(q);
    var isCoding = isCodingQuestion(q);
    var chosenId = isCoding ? "" : ((state.answers && state.answers[q.id]) || "");
    var responseText = String((state.textResponses && state.textResponses[q.id]) || "").trim();
    var status = isCoding ? (responseText ? "Manual Review" : "Not Attempted") : (!chosenId ? "Not Attempted" : chosenId === correctId ? "Correct" : "Wrong");

    document.getElementById("modalTitle").textContent = "Question " + (qIndex + 1) + "  ·  " + status;
    document.getElementById("modalQNo").textContent = "Q" + (qIndex + 1);
    document.getElementById("modalSection").textContent = sec.title;
    document.getElementById("modalNavInfo").textContent = "Question " + (qIndex + 1) + " of " + total;
    document.getElementById("modalPrevBtn").disabled = qIndex === 0;
    document.getElementById("modalNextBtn").disabled = qIndex === total - 1;

    var modalQText = document.getElementById("modalQText");
    renderMathInNode(modalQText, q.text ? q.text : "");

    var img = document.getElementById("modalQImg");
    var imgWrap = img.parentElement;
    setImageWithFallback(img, imgWrap, q.image, "Image not available", q.image);

    var optionPreview = document.getElementById("modalOptionPreview");
    optionPreview.innerHTML = "";
    if (isCoding) {
      var codingRow = document.createElement("div");
      codingRow.className = "modal-option";
      codingRow.innerHTML = "<strong>Manual evaluation question.</strong><br><span class='modal-coding-note'>This response is not auto-graded.</span>"
        + (responseText ? "<div class='modal-coding-response'>" + escapeHtml(responseText) + "</div>" : "");
      optionPreview.appendChild(codingRow);
    } else {
      options.forEach(function (opt) {
        var row = document.createElement("div");
        var isCorrect = opt.id === correctId;
        var isChosen = opt.id === chosenId;
        var cls = "modal-option";
        var tags = "";
        if (isCorrect && isChosen) {
          cls += " correct-opt chosen-opt";
          tags = "<span class='opt-tag tag-correct'>Correct answer & your choice</span>";
        } else if (isCorrect) {
          cls += " correct-opt";
          tags = "<span class='opt-tag tag-correct'>Correct answer</span>";
        } else if (isChosen) {
          cls += " wrong-opt";
          tags = "<span class='opt-tag tag-wrong'>Your choice</span>";
        }
        row.className = cls;
        var html = "<div class='modal-option-top'><strong>" + escapeHtml(opt.id) + ".</strong> " + escapeMathHtml(opt.text) + tags + "</div>";
        if (opt.image) {
          html += "<div style='margin-top:8px'><img class='opt-img' alt='Option " + escapeHtml(opt.id) + "' src='" + escapeHtml(opt.image) + "'></div>";
        }
        row.innerHTML = html;
        optionPreview.appendChild(row);
        safeTypeset(row);
      });
    }

    var yourAns = isCoding ? (responseText ? "Provided" : "-") : (chosenId || "-");
    var yourEl = document.getElementById("modalYourAns");
    yourEl.textContent = isCoding ? yourAns : formatAnswer(q, yourAns);
    yourEl.className = "modal-val" + (isCoding ? (yourAns === "-" ? " modal-val-na" : " modal-val-correct") : (!yourAns ? " modal-val-na" : yourAns === correctId ? " modal-val-correct" : " modal-val-wrong"));

    var correctEl = document.getElementById("modalCorrectAns");
    correctEl.textContent = isCoding ? "Manual Evaluation" : formatAnswer(q, correctId);

    var expWrap = document.getElementById("modalExplanationWrap");
    var expText = document.getElementById("modalExplanationText");
    var expTitle = document.getElementById("modalExplanationTitle");
    if (expWrap && expText && expTitle) {
      var expContent = isCoding ? responseText : (q.explanation || "");
      if (expContent) {
        expWrap.style.display = "block";
        expTitle.textContent = isCoding ? "Your Response (Manual Evaluation):" : "Solution & Explanation:";
        renderMathInNode(expText, expContent);
      } else {
        expWrap.style.display = "none";
        expText.innerHTML = "";
      }
    }
  }

  function closeQuestionModal() {
    var modal = document.getElementById("qModal");
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function getSubmissionSummary() {
    var bounds = getCurrentBounds();
    var sectionMode = hasSectionFlow();
    var summary = {
      total: sectionMode ? (bounds.end - bounds.start + 1) : state.exam.questions.length,
      answered: 0,
      notAnswered: 0,
      notVisited: 0,
      marked: 0,
      markedAnswered: 0
    };

    state.exam.questions.forEach(function (q, idx) {
      if (sectionMode && (idx < bounds.start || idx > bounds.end)) return;
      var answered = isQuestionAnswered(q);
      var visited = !!state.visited[q.id];
      var marked = !!state.marked[q.id];

      if (answered) summary.answered += 1;
      else summary.notAnswered += 1;

      if (!visited) summary.notVisited += 1;

      if (marked) summary.marked += 1;
      if (marked && answered) summary.markedAnswered += 1;
    });

    return summary;
  }

  function fillSubmitSummary() {
    var summary = getSubmissionSummary();
    var title = document.getElementById("submitModalTitle");
    var note = document.querySelector(".submit-note");

    if (title) {
      if (hasSectionFlow()) {
        var sec = getActiveSection();
        title.textContent = sec ? ("Submit " + sec.title) : "Submit Section";
      } else {
        title.textContent = "Submit Test Summary";
      }
    }
    if (note) {
      note.textContent = hasSectionFlow()
        ? "Review this section before submission. After submission, next section will unlock."
        : "Review your response status before final submission.";
    }

    var finalBtn = document.getElementById("submitFinalBtn");
    if (finalBtn) {
      if (hasSectionFlow()) {
        finalBtn.textContent = (state.currentSectionIndex >= state.exam.sections.length - 1) ? "Submit Final Section" : "Submit Section";
      } else {
        finalBtn.textContent = "Submit Test";
      }
    }

    document.getElementById("sumTotal").textContent = summary.total;
    document.getElementById("sumAnswered").textContent = summary.answered;
    document.getElementById("sumNotAnswered").textContent = summary.notAnswered;
    document.getElementById("sumNotVisited").textContent = summary.notVisited;
    document.getElementById("sumMarked").textContent = summary.marked;
    document.getElementById("sumMarkedAnswered").textContent = summary.markedAnswered;

    var backBtn = document.getElementById("submitBackBtn");
    var timeLeft = Math.max(0, state.timerSeconds || 0);
    backBtn.disabled = timeLeft <= 0;
  }

  function openSubmitModal() {
    fillSubmitSummary();
    var modal = document.getElementById("submitModal");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeSubmitModal() {
    var modal = document.getElementById("submitModal");
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function wireModal() {
    document.getElementById("modalCloseBtn").addEventListener("click", closeQuestionModal);
    document.getElementById("modalPrevBtn").addEventListener("click", function () { moveReviewQuestion(-1); });
    document.getElementById("modalNextBtn").addEventListener("click", function () { moveReviewQuestion(1); });
    document.getElementById("qModal").addEventListener("click", function (e) {
      if (e.target === this) closeQuestionModal();
    });

    document.getElementById("submitModalCloseBtn").addEventListener("click", closeSubmitModal);
    document.getElementById("submitModal").addEventListener("click", function (e) {
      if (e.target === this) closeSubmitModal();
    });

    document.getElementById("submitBackBtn").addEventListener("click", function () {
      closeSubmitModal();
    });

    document.getElementById("submitFinalBtn").addEventListener("click", function () {
      closeSubmitModal();
      if (hasSectionFlow() && state.currentSectionIndex < state.exam.sections.length - 1) {
        moveToNextSection(false);
      } else {
        submitExam(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (!document.getElementById("submitModal").hidden) {
          closeSubmitModal();
          return;
        }
        if (!document.getElementById("qModal").hidden) {
          closeQuestionModal();
        }
      }
    });
  }

  function formatKeyStroke(e) {
    var key = String(e.key || "");
    var parts = [];

    if (e.ctrlKey) parts.push("Ctrl");
    if (e.altKey) parts.push("Alt");
    if (e.shiftKey) parts.push("Shift");
    if (e.metaKey) parts.push("Meta");

    if (key === " ") key = "Space";
    if (key === "Control" || key === "Shift" || key === "Alt" || key === "Meta") {
      if (!parts.length) return "";
      return parts.join("+");
    }

    parts.push(key);
    return parts.join("+");
  }

  function isExamScreenActive() {
    return !!(screens.exam && screens.exam.classList.contains("active"));
  }

  function pushExamActivity(label) {
    if (!state.exam || state.submitted) return;
    if (!isExamScreenActive()) return;

    var q = getQuestionByIndex(state.currentQuestionIndex);
    state.keyActivity.push({
      at: new Date().toLocaleString(),
      key: label,
      questionNo: state.currentQuestionIndex + 1,
      section: q && q.section ? q.section : "General"
    });

    // Keep cache bounded to avoid excessive localStorage growth.
    if (state.keyActivity.length > 500) {
      state.keyActivity.shift();
    }

    if (state.keyActivity.length % 5 === 0) {
      saveExamSession();
    }
  }

  function handleExamAwayStart(source) {
    if (!state.exam || state.submitted) return;
    if (!isExamScreenActive()) return;
    if (state.awayStartedAt) return;

    state.awayStartedAt = Date.now();
    pushExamActivity("[LEFT_EXAM:" + source + "]");
    saveExamSession();
  }

  function handleExamReturn(source) {
    if (!state.exam || state.submitted) return;
    if (!isExamScreenActive()) return;
    if (!state.awayStartedAt) return;

    var seconds = Math.max(1, Math.round((Date.now() - state.awayStartedAt) / 1000));
    state.awayStartedAt = 0;
    pushExamActivity("[RETURNED_EXAM:" + source + " after " + seconds + "s]");
    saveExamSession();
  }

  function logKeyboardActivity(e) {
    var key = formatKeyStroke(e);
    if (!key) return;
    pushExamActivity(key);
  }

  function saveResultSession(result) {
    if (!state.exam) return;
    var payload = {
      examId: state.exam.id,
      studentName: state.studentName,
      answers: state.answers,
      textResponses: state.textResponses,
      result: result
    };
    try {
      localStorage.setItem(RESULT_STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}
  }

  function clearResultSession() {
    try {
      localStorage.removeItem(RESULT_STORAGE_KEY);
    } catch (e) {}
  }

  function tryRestoreResultSession() {
    var raw;
    try {
      raw = localStorage.getItem(RESULT_STORAGE_KEY);
    } catch (e) {
      return false;
    }
    if (!raw) return false;

    var saved;
    try {
      saved = JSON.parse(raw);
    } catch (e) {
      clearResultSession();
      return false;
    }

    var exam = findExamById(saved.examId);
    if (!exam || !saved.result) {
      clearResultSession();
      return false;
    }

    state.exam = exam;
    state.studentName = saved.studentName || "";
    state.answers = saved.answers || {};
    state.textResponses = saved.textResponses || {};
    state.submitted = true;
    state.lastResult = saved.result;
    renderResult(saved.result);
    return true;
  }

  function kpi(label, value, extraClass) {
    var cls = "kpi" + (extraClass ? " " + extraClass : "");
    return "<div class='" + cls + "'><p>" + label + "</p><strong>" + value + "</strong></div>";
  }

  function submitExam(isAutoSubmit) {
    if (state.submitted) return;
    state.submitted = true;
    closeSubmitModal();
    clearInterval(state.timerRef);
    clearExamSession();

    var result = calculateResult();
    result.submittedAt = new Date().toLocaleString();
    result.autoSubmitted = !!isAutoSubmit;
    state.lastResult = result;
    saveResultSession(result);
    renderResult(result);
    saveResultToGoogleSheet(result, isAutoSubmit);
  }

  function resultPdfFileName(suffix) {
    var safeExam = String(state.exam && state.exam.title ? state.exam.title : "exam").replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "").toLowerCase();
    var safeStudent = String(state.studentName || "student").replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "").toLowerCase();
    var stamp = new Date().toISOString().replace(/[.:]/g, "-");
    return [safeExam || "exam", safeStudent || "student", suffix || "report", stamp].join("_") + ".pdf";
  }

  function setPdfButtonBusy(busy, label) {
    var btn = document.getElementById("downloadReportBtn");
    if (!btn) return;
    if (busy && state.pdfFlashTimer) {
      clearTimeout(state.pdfFlashTimer);
      state.pdfFlashTimer = null;
    }
    btn.disabled = busy;
    btn.textContent = label || (busy ? "Preparing PDF..." : "Download Report (PDF)");
  }

  function flashPdfButton(label) {
    setPdfButtonBusy(false, label);
    state.pdfFlashTimer = setTimeout(function () {
      state.pdfFlashTimer = null;
      setPdfButtonBusy(false);
    }, 3000);
  }

  function savePdfDocument(doc, suffix) {
    var fileName = resultPdfFileName(suffix);
    try {
      var blob = doc.output("blob");
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
    } catch (err) {
      console.error("Blob download failed, using jsPDF save.", err);
      doc.save(fileName);
    }
  }

  function autoDownloadResultPdf(result, isAutoSubmit) {
    if (typeof isAutoSubmit === "boolean") result.autoSubmitted = isAutoSubmit;
    if (!window.jspdf || !window.jspdf.jsPDF) {
      setPdfButtonBusy(false, "PDF unavailable - retry");
      window.alert("PDF library could not load. Check your internet connection, reload the page, then try again.");
      return;
    }
    try {
      downloadFastResultPdf(result);
      flashPdfButton("Downloaded");
    } catch (err) {
      console.error("PDF generation failed.", err);
      setPdfButtonBusy(false, "Download failed - retry");
      window.alert("PDF download failed. Please reload the page and try again.");
    }
  }

  var PDF_MATH_NAMES = {
    alpha: "alpha", beta: "beta", gamma: "gamma", delta: "delta", Delta: "Delta",
    epsilon: "epsilon", varepsilon: "epsilon", zeta: "zeta", eta: "eta", theta: "theta",
    Theta: "Theta", iota: "iota", kappa: "kappa", lambda: "lambda", Lambda: "Lambda",
    mu: "mu", nu: "nu", xi: "xi", pi: "pi", Pi: "Pi", rho: "rho", sigma: "sigma",
    Sigma: "Sigma", tau: "tau", upsilon: "upsilon", phi: "phi", varphi: "phi", Phi: "Phi",
    chi: "chi", psi: "psi", Psi: "Psi", omega: "omega", Omega: "Omega",
    sin: "sin", cos: "cos", tan: "tan", cot: "cot", sec: "sec", cosec: "cosec",
    sinh: "sinh", cosh: "cosh", tanh: "tanh", ln: "ln", log: "log", lim: "lim",
    max: "max", min: "min", gcd: "gcd", arg: "arg", det: "det", exp: "exp",
    times: "×", cdot: "·", bullet: "·", pm: "±", mp: "-/+",
    le: "<=", leq: "<=", ge: ">=", geq: ">=", ne: "!=", neq: "!=", approx: "~",
    sim: "~", equiv: "=", propto: "prop to", to: "->", rightarrow: "->",
    longrightarrow: "->", leftarrow: "<-", Rightarrow: "=>", Leftarrow: "<=",
    implies: "=>", iff: "<=>", xrightarrow: "->", cap: "cap", cup: "cup",
    in: "in", notin: "not in", subset: "subset", subseteq: "subseteq",
    supseteq: "supseteq", mid: " | ", sum: "sum", prod: "prod", int: "int",
    infty: "infinity", partial: "d", nabla: "grad", hbar: "h-bar", ell: "l",
    Re: "Re", Im: "Im", circ: "°", ldots: "...", cdots: "...", dots: "...",
    angle: "angle", triangle: "triangle", parallel: "||", perp: "perp", AA: "Å",
    quad: " ", qquad: "  ", displaystyle: "", limits: "", prime: "'",
    begin: "", end: "", hline: "", left: "", right: "", Big: "", big: "",
    bigg: "", Bigg: "", textstyle: "", scriptstyle: ""
  };

  var PDF_GREEK_SYMBOLS = {
    alpha: "a", beta: "b", gamma: "g", delta: "d", Delta: "D", epsilon: "e", varepsilon: "e",
    zeta: "z", eta: "h", theta: "q", Theta: "Q", iota: "i", kappa: "k",
    lambda: "l", Lambda: "L", mu: "m", nu: "n", xi: "x", omicron: "o",
    pi: "p", Pi: "P", rho: "r", sigma: "s", Sigma: "S", tau: "t",
    upsilon: "u", phi: "f", varphi: "f", Phi: "F", chi: "c", psi: "y",
    Psi: "Y", omega: "w", Omega: "W"
  };

  var PDF_MATH_ACCENTS = { bar: "-bar", overline: "-bar", vec: "vec", hat: "hat", dot: "dot" };
  var PDF_MATH_TEXT = ["text", "mathrm", "mathbf", "mathbb", "mathcal", "mathit", "operatorname", "textrm", "textbf"];
  var PDF_MATH_FUNCTIONS = ["sin", "cos", "tan", "cot", "sec", "cosec", "sinh", "cosh", "tanh", "ln", "log", "lim", "max", "min", "gcd", "arg", "det", "exp"];

  function pdfPlainText(value) {
    var src = String(value == null ? "" : value)
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/\$\$/g, " ")
      .replace(/\$/g, "");
    var i = 0;
    var out = "";
    var active = null;
    var inScript = false;
    var suppressScriptSpace = false;

    function isLetter(ch) {
      return /[A-Za-z]/.test(ch || "");
    }

    function isAlphaNum(ch) {
      return /[A-Za-z0-9]/.test(ch || "");
    }

    function silentAhead() {
      if (src[i] !== "\\") return false;
      var j = i + 1;
      if (j >= src.length) return false;
      if (!isLetter(src[j])) return src[j] === "!";
      var name = "";
      while (j < src.length && isLetter(src[j])) name += src[j++];
      return ["left", "right", "displaystyle", "limits", "Big", "big", "bigg", "Bigg", "textstyle", "scriptstyle", "begin", "end", "hline"].indexOf(name) !== -1;
    }

    function withSpace(text, allowLead) {
      if (!text) return text;
      var recent = active ? active.text : out;
      var lead = allowLead && !inScript && /^[A-Za-z]/.test(text) && /[A-Za-z0-9)\]]$/.test(recent) ? " " : "";
      var tail = isAlphaNum(src[i]) || (src[i] === "\\" && !silentAhead()) ? " " : "";
      return lead + text + tail;
    }

    function simple(arg) {
      return /^-?[0-9]+(\.[0-9]+)?$/.test(arg) || /^[A-Za-z+\-]$/.test(arg);
    }

    function simpleFraction(arg) {
      return /^[0-9.]+$/.test(arg);
    }

    function readArg() {
      while (src[i] === " ") i += 1;
      if (src[i] === "{") {
        i += 1;
        return readGroup();
      }
      if (src[i] === "\\") return readCommand();
      if (i < src.length) return src[i++];
      return "";
    }

    function readGroup() {
      var previous = active;
      var frame = { text: "" };
      active = frame;
      while (i < src.length && src[i] !== "}") frame.text += readToken();
      if (src[i] === "}") i += 1;
      active = previous;
      return frame.text;
    }

    function readCommand() {
      i += 1;
      if (i >= src.length) return "";
      var ch = src[i];
      var name;
      var arg;
      var arg2;
      if (isLetter(ch)) {
        name = "";
        while (i < src.length && isLetter(src[i])) name += src[i++];
        if (name === "begin" || name === "end") {
          readArg();
          if (src[i] === "{") readGroup();
          return "";
        }
        if (name === "frac" || name === "dfrac" || name === "tfrac" || name === "binom") {
          arg = readArg();
          arg2 = readArg();
          if (name === "binom") return withSpace("(" + arg + " choose " + arg2 + ")", false);
          return withSpace(simpleFraction(arg) && simpleFraction(arg2) ? arg + "/" + arg2 : "(" + arg + ")/(" + arg2 + ")", false);
        }
        if (name === "sqrt") {
          var root;
          if (src[i] === "[") {
            i += 1;
            root = "";
            while (i < src.length && src[i] !== "]") root += readToken();
            if (src[i] === "]") i += 1;
          }
          arg = readArg();
          return withSpace(root ? "(" + arg + ")^(1/" + root + ")" : "sqrt(" + arg + ")", false);
        }
        if (PDF_MATH_TEXT.indexOf(name) !== -1) return readArg();
        if (PDF_MATH_ACCENTS[name]) {
          arg = readArg();
          return withSpace(PDF_MATH_ACCENTS[name] === "-bar" && simple(arg) ? arg + "-bar" : PDF_MATH_ACCENTS[name] + "(" + arg + ")", true);
        }
        if (name === "pmod") return " (mod " + readArg() + ")";
        if (name === "xrightarrow") return "-> " + readArg();
        if (name === "overset") {
          arg = readArg();
          arg2 = readArg();
          return arg + " " + arg2;
        }
        if (Object.prototype.hasOwnProperty.call(PDF_MATH_NAMES, name)) return withSpace(PDF_MATH_NAMES[name], PDF_MATH_FUNCTIONS.indexOf(name) !== -1);
        return withSpace(name, PDF_MATH_FUNCTIONS.indexOf(name) !== -1);
      }
      i += 1;
      if (ch === "{" || ch === "}") return ch;
      if (ch === "%" || ch === "$" || ch === "&" || ch === "#" || ch === "_") return ch;
      if (ch === " ") return " ";
      if (ch === "\\") {
        if (isLetter(src[i])) {
          i -= 1;
          return readCommand();
        }
        return "\n";
      }
      if (ch === "," || ch === ":" || ch === ";") return " ";
      if (ch === "!") return "";
      return ch;
    }

    function readToken() {
      var ch = src[i];
      var arg;
      if (ch === "{") {
        i += 1;
        if (src[i] === "}") {
          i += 1;
          suppressScriptSpace = true;
          return "";
        }
        return readGroup();
      }
      if (ch === "}") {
        i += 1;
        return "";
      }
      if (ch === "\\") return readCommand();
      if (ch === "^" || ch === "_") {
        i += 1;
        inScript = true;
        arg = readArg();
        inScript = false;
        if (ch === "^" && (arg === "°" || arg === "'")) return withSpace(arg, false);
        var script = ch + (simple(arg) ? arg : "(" + arg + ")");
        if (!suppressScriptSpace) script = withSpace(script, false);
        suppressScriptSpace = false;
        return script;
      }
      i += 1;
      return ch;
    }

    while (i < src.length) out += readToken();
    return out
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\^\(?([A-Za-z0-9+\-]+)\)?C_\(?([A-Za-z0-9+\-]+)\)?/g, "($1)C($2)")
      .replace(/[ \t]+/g, " ")
      .trim();
  }

  function downloadFastResultPdf(result) {
    var jsPDF = window.jspdf.jsPDF;
    var doc = new jsPDF({ unit: "pt", format: "a4" });
    var pageW = doc.internal.pageSize.getWidth();
    var pageH = doc.internal.pageSize.getHeight();
    var margin = 34;
    var width = pageW - margin * 2;
    var y = margin;
    var navy = [15, 23, 42];
    var blue = [37, 99, 235];
    var green = [5, 150, 105];
    var red = [220, 38, 38];
    var muted = [100, 116, 139];
    var light = [241, 245, 249];
    var white = [255, 255, 255];

    function ensure(height) {
      if (y + height <= pageH - margin) return;
      doc.addPage();
      y = margin;
    }

    function box(x, top, w, h, color) {
      doc.setFillColor(color[0], color[1], color[2]);
      doc.rect(x, top, w, h, "F");
    }

    function text(value, x, top, size, color, bold) {
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.setFontSize(size);
      doc.setTextColor(color[0], color[1], color[2]);
      doc.text(pdfPlainText(value), x, top);
    }

    function mathSegments(value, size, bold) {
      var source = String(value || "");
      var segments = [];
      var i = 0;

      function push(chunk, scale, dy) {
        var tokens = String(chunk).match(/\s+|[A-Za-z]+|[0-9]+|[^\sA-Za-z0-9]+/g) || [];
        tokens.forEach(function (token) {
          var symbol = PDF_GREEK_SYMBOLS[token];
          segments.push({
            text: symbol || token,
            font: symbol ? "symbol" : "helvetica",
            scale: scale,
            dy: dy,
            bold: symbol ? false : bold
          });
        });
      }

      while (i < source.length) {
        var ch = source[i];
        if (ch === "^" || ch === "_") {
          i += 1;
          var argument = "";
          if (source[i] === "(") {
            i += 1;
            var depth = 1;
            while (i < source.length && depth > 0) {
              if (source[i] === "(") depth += 1;
              if (source[i] === ")") {
                depth -= 1;
                if (depth === 0) {
                  i += 1;
                  break;
                }
              }
              argument += source[i];
              i += 1;
            }
          } else {
            argument = source[i] || "";
            i += 1;
          }
          push(argument, 0.72, ch === "^" ? -0.34 * size : 0.22 * size);
        } else {
          var start = i;
          while (i < source.length && source[i] !== "^" && source[i] !== "_") i += 1;
          push(source.slice(start, i), 1, 0);
        }
      }
      return segments;
    }

    function segmentWidth(segment, size, bold) {
      doc.setFont(segment.font || "helvetica", segment.bold ? "bold" : "normal");
      doc.setFontSize(size * segment.scale);
      return doc.getTextWidth(segment.text);
    }

    function drawSegments(segments, x, top, size, color, bold) {
      var cursor = x;
      segments.forEach(function (segment) {
        doc.setFont(segment.font || "helvetica", segment.bold ? "bold" : "normal");
        doc.setFontSize(size * segment.scale);
        doc.setTextColor(color[0], color[1], color[2]);
        doc.text(segment.text, cursor, top + segment.dy);
        cursor += doc.getTextWidth(segment.text);
      });
    }

    function richText(value, x, top, size, color, bold) {
      var fontSize = size || 10;
      drawSegments(mathSegments(pdfPlainText(value), fontSize, bold), x, top, fontSize, color, bold);
    }

    function wrap(value, size, color, bold, x, w) {
      var fontSize = size || 10;
      var limit = w || width;
      var segments = mathSegments(pdfPlainText(value), fontSize, bold);
      var lines = [];
      var line = [];
      var lineWidth = 0;
      segments.forEach(function (segment) {
        var segWidth = segmentWidth(segment, fontSize, bold);
        if (!segment.text.trim()) {
          if (line.length) line.push(segment);
          return;
        }
        if (line.length && lineWidth + segWidth > limit) {
          lines.push(line);
          line = [];
          lineWidth = 0;
        }
        line.push(segment);
        lineWidth += segWidth;
      });
      if (line.length) lines.push(line);
      lines.forEach(function (parts) {
        while (parts.length && !parts[parts.length - 1].text.trim()) parts.pop();
        if (!parts.length) return;
        ensure(14);
        drawSegments(parts, x || margin, y + 10, fontSize, color, bold);
        y += 14;
      });
    }

    function pill(label, x, top, w, color) {
      box(x, top, w, 17, color);
      text(label, x + 6, top + 12, 8, white, true);
    }

    ensure(110);
    box(margin, y, width, 96, navy);
    box(margin, y, 6, 96, blue);
    text("EXAM PERFORMANCE REPORT", margin + 18, y + 24, 9, [147, 197, 253], true);
    text((state.exam && state.exam.title) || "Mock Test", margin + 18, y + 47, 17, white, true);
    text("Student: " + (state.studentName || "-"), margin + 18, y + 68, 10, [219, 234, 254], false);
    text("Submitted: " + (result.submittedAt || "-") + "   |   Mode: " + (result.autoSubmitted ? "Auto (timer)" : "Manual"), margin + 18, y + 84, 9, [191, 219, 254], false);
    y += 110;

    var accuracy = result.attempted ? Math.round((result.correct / result.attempted) * 100) : 0;
    var kpis = [
      ["Total Questions", result.total, navy],
      ["Attempted", result.attempted, blue],
      ["Correct", result.correct, green],
      ["Wrong", result.wrong, red],
      ["Accuracy", accuracy + "%", blue],
      ["Score", result.score, [180, 83, 9]]
    ];
    var gap = 8;
    var boxW = (width - gap * 2) / 3;
    kpis.forEach(function (kpi, i) {
      var col = i % 3;
      var row = Math.floor(i / 3);
      var x = margin + col * (boxW + gap);
      var top = y + row * 48;
      box(x, top, boxW, 42, light);
      text(kpi[0], x + 9, top + 16, 8, muted, true);
      text(kpi[1], x + 9, top + 34, 15, kpi[2], true);
    });
    y += 100;

    ensure(24);
    text("Section-wise Scores", margin, y, 13, navy, true);
    y += 12;
    (result.sections || []).forEach(function (s) {
      ensure(26);
      box(margin, y, width, 22, light);
      text(s.name, margin + 8, y + 15, 10, navy, true);
      text("Score: " + s.score + (s.maxMarks ? "/" + s.maxMarks : ""), margin + 210, y + 15, 10, green, true);
      text("Correct: " + s.correct + "   Wrong: " + s.wrong + "   Attempted: " + (s.attempted || 0), margin + 340, y + 15, 9, muted, false);
      y += 26;
    });
    y += 8;

    ensure(40);
    text("Answer Key at a Glance", margin, y, 13, navy, true);
    y += 12;
    ensure(24);
    box(margin, y, width, 20, navy);
    text("Question No.", margin + 8, y + 14, 8, white, true);
    text("Your Answer", margin + 100, y + 14, 8, white, true);
    text("Correct Option", margin + 250, y + 14, 8, white, true);
    text("Status", margin + 420, y + 14, 8, white, true);
    y += 20;
    (result.rows || []).forEach(function (r, i) {
      ensure(17);
      if (i % 2 === 0) box(margin, y, width, 16, [248, 250, 252]);
      var statusColor = r.status === "Correct" ? green : r.status === "Wrong" ? red : muted;
      text(r.no, margin + 8, y + 11, 8, navy, false);
      text(r.selected === "-" ? "-" : r.selected, margin + 100, y + 11, 8, navy, false);
      text(r.correct === "-" ? "-" : r.correct, margin + 250, y + 11, 8, navy, false);
      text(r.status, margin + 420, y + 11, 8, statusColor, true);
      y += 16;
    });
    y += 12;

    ensure(24);
    text("Detailed Question Review", margin, y, 13, navy, true);
    y += 12;
    text("Green = correct option. Red = your incorrect choice. Explanations are included when available.", margin, y, 8, muted, false);
    y += 14;

    (state.exam.questions || []).forEach(function (q, idx) {
      var row = (result.rows || [])[idx] || {};
      var correctId = getCorrectOptionId(q);
      var isCoding = isCodingQuestion(q);
      var chosenId = isCoding ? "" : ((state.answers && state.answers[q.id]) || "");
      var responseText = String((state.textResponses && state.textResponses[q.id]) || "").trim();
      var status = row.status || (!chosenId ? "Not Attempted" : chosenId === correctId ? "Correct" : "Wrong");
      var statusColor = status === "Correct" ? green : status === "Wrong" ? red : blue;

      ensure(28);
      box(margin, y, width, 24, [239, 246, 255]);
      box(margin, y, 4, 24, statusColor);
      text("Q" + (idx + 1) + "  " + (q.section || "General"), margin + 12, y + 16, 10, navy, true);
      text(status, margin + width - 110, y + 16, 9, statusColor, true);
      y += 30;

      wrap(q.text || "", 10, navy, false, margin + 10, width - 20);
      y += 2;

      if (isCoding) {
        wrap(responseText ? "Your response: " + responseText : "No response provided.", 9, muted, false, margin + 10, width - 20);
      } else {
        getOptionList(q).forEach(function (opt) {
          var isCorrect = opt.id === correctId;
          var isChosen = opt.id === chosenId;
          var color = isCorrect && isChosen ? [209, 250, 229] : isCorrect ? [220, 252, 231] : isChosen ? [254, 226, 226] : [248, 250, 252];
          var ink = isChosen && !isCorrect ? red : isCorrect ? green : navy;
          ensure(18);
          box(margin + 10, y, width - 20, 17, color);
          richText(opt.id + ". " + opt.text + (isCorrect ? "   [Correct answer]" : "") + (isChosen ? "   [Your choice]" : ""), margin + 17, y + 12, 9, ink, isCorrect || isChosen);
          y += 18;
        });
      }

      ensure(20);
      box(margin + 10, y, (width - 24) / 2, 18, [239, 246, 255]);
      box(margin + 14 + (width - 24) / 2, y, (width - 24) / 2, 18, [220, 252, 231]);
      text("Your Choice: " + (isCoding ? (responseText ? "Provided" : "-") : (chosenId || "-")), margin + 16, y + 12, 9, navy, true);
      text("Correct: " + (isCoding ? "Manual" : correctId), margin + 20 + (width - 24) / 2, y + 12, 9, green, true);
      y += 24;

      if (q.explanation) {
        wrap("Solution: " + q.explanation, 9, [20, 83, 45], false, margin + 10, width - 20);
      }
      y += 8;
    });

    if (result.keyActivity && result.keyActivity.length) {
      ensure(28);
      text("Keyboard / Activity Log", margin, y, 13, navy, true);
      y += 12;
      result.keyActivity.forEach(function (entry, i) {
        wrap((i + 1) + ". " + (entry.at || "-") + " | Q" + (entry.questionNo || "-") + " | " + (entry.key || "-"), 8, muted, false, margin, width);
      });
    }

    var pages = doc.internal.getNumberOfPages();
    for (var p = 1; p <= pages; p++) {
      doc.setPage(p);
      text("EAPCET Mock Test · Performance Report", margin, pageH - 16, 8, muted, false);
      text("Page " + p + " of " + pages, pageW - margin - 70, pageH - 16, 8, muted, false);
    }
    savePdfDocument(doc, "report");
  }

  function saveExamSession() {
    if (!state.exam || state.submitted) return;

    var payload = {
      examId: state.exam.id,
      studentName: state.studentName,
      answers: state.answers,
      textResponses: state.textResponses,
      marked: state.marked,
      keyActivity: state.keyActivity,
      awayStartedAt: state.awayStartedAt,
      visited: state.visited,
      currentQuestionIndex: state.currentQuestionIndex,
      currentSectionIndex: state.currentSectionIndex,
      currentPaletteSection: state.currentPaletteSection,
      timerEndAt: state.timerEndAt
    };

    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}
  }

  function clearExamSession() {
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch (e) {}
  }

  function tryRestoreExamSession() {
    var raw;
    try {
      raw = localStorage.getItem(SESSION_STORAGE_KEY);
    } catch (e) {
      return false;
    }

    if (!raw) return false;

    var saved;
    try {
      saved = JSON.parse(raw);
    } catch (e) {
      clearExamSession();
      return false;
    }

    var exam = findExamById(saved.examId);
    if (!exam) {
      clearExamSession();
      return false;
    }

    state.exam = exam;
    state.studentName = saved.studentName || "";
    state.answers = saved.answers && typeof saved.answers === "object" ? saved.answers : {};
    state.textResponses = saved.textResponses && typeof saved.textResponses === "object" ? saved.textResponses : {};
    state.marked = saved.marked && typeof saved.marked === "object" ? saved.marked : {};
    state.keyActivity = Array.isArray(saved.keyActivity) ? saved.keyActivity : [];
    state.awayStartedAt = Number(saved.awayStartedAt || 0);
    state.visited = saved.visited && typeof saved.visited === "object" ? saved.visited : {};
    state.currentQuestionIndex = Number(saved.currentQuestionIndex || 0);
    state.currentSectionIndex = Number(saved.currentSectionIndex || 0);
    state.currentPaletteSection = saved.currentPaletteSection || (state.exam.sections[0] ? state.exam.sections[0].key : "maths");
    state.timerEndAt = Number(saved.timerEndAt || 0);
    state.submitted = false;

    if (state.currentSectionIndex < 0) state.currentSectionIndex = 0;
    if (state.currentSectionIndex > state.exam.sections.length - 1) state.currentSectionIndex = 0;

    if (hasSectionFlow()) {
      var active = getActiveSection();
      if (active) {
        var minQ = Math.max(0, active.start - 1);
        var maxQ = Math.max(0, active.end - 1);
        if (state.currentQuestionIndex < minQ || state.currentQuestionIndex > maxQ) {
          state.currentQuestionIndex = minQ;
        }
        state.currentPaletteSection = active.key;
      }
    }

    if (state.currentQuestionIndex < 0) state.currentQuestionIndex = 0;
    if (state.currentQuestionIndex > state.exam.questions.length - 1) state.currentQuestionIndex = state.exam.questions.length - 1;

    var hasSection = state.exam.sections.some(function (s) { return s.key === state.currentPaletteSection; });
    if (!hasSection) state.currentPaletteSection = state.exam.sections[0] ? state.exam.sections[0].key : "maths";

    refreshTimerFromEndAt();
    if (state.timerSeconds <= 0) {
      clearExamSession();
      return false;
    }

    document.getElementById("activeExamTitle").textContent = state.exam.title;
    document.getElementById("studentBadge").textContent = "Student: " + state.studentName;

    renderSectionTabs();
    renderPalette();
    renderQuestion();
    updateSubmitButtonLabel();
    startTimer();
    showScreen("exam");
    return true;
  }

  function moveToNextSection(isAutoSubmit) {
    if (!hasSectionFlow()) {
      submitExam(isAutoSubmit);
      return;
    }

    if (state.currentSectionIndex >= state.exam.sections.length - 1) {
      submitExam(isAutoSubmit);
      return;
    }

    state.currentSectionIndex += 1;
    var next = getActiveSection();
    if (!next) {
      submitExam(isAutoSubmit);
      return;
    }

    state.currentPaletteSection = next.key;
    state.currentQuestionIndex = Math.max(0, next.start - 1);
    setTimerForCurrentScope();
    updateTimerDisplay();
    updateSubmitButtonLabel();
    renderSectionTabs();
    renderPalette();
    renderQuestion();
    startTimer();
    saveExamSession();

    window.alert("Section submitted. " + next.title + " is now open.");
  }

  function saveResultToGoogleSheet(result, isAutoSubmit) {
    if (!GOOGLE_SHEET_WEBAPP_URL) return;

    var payload = {
      examId: state.exam.id,
      examTitle: state.exam.title,
      studentName: state.studentName,
      submittedAt: new Date().toISOString(),
      autoSubmitted: !!isAutoSubmit,
      total: result.total,
      attempted: result.attempted,
      correct: result.correct,
      wrong: result.wrong,
      score: result.score,
      answers: state.answers,
      keyActivity: result.keyActivity || [],
      resultRows: result.rows || []
    };

    fetch(GOOGLE_SHEET_WEBAPP_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).catch(function () {
      // Silent fail to avoid blocking result view.
    });
  }

  function parseImportedPayload(payload) {
    if (Array.isArray(payload)) return payload;
    if (payload && Array.isArray(payload.exams)) return payload.exams;
    if (payload && typeof payload === "object" && payload.questions) return [payload];
    return [];
  }

  function ensureUniqueExamId(exam, usedIds) {
    var baseId = String(exam.id || "exam");
    var nextId = baseId;
    var count = 1;

    while (usedIds[nextId]) {
      count += 1;
      nextId = baseId + "-copy-" + count;
    }

    exam.id = nextId;
    usedIds[nextId] = true;
    return exam;
  }

  function importExamJson(fileText) {
    var parsed;
    try {
      parsed = JSON.parse(fileText);
    } catch (e) {
      window.alert("Invalid JSON file.");
      return;
    }

    var incoming = parseImportedPayload(parsed).map(normalizeExam).filter(Boolean);
    if (!incoming.length) {
      window.alert("No valid exam data found. Expected exam object, array, or { exams: [...] }.");
      return;
    }

    var current = readImportedExams();
    var existing = getAllExams();
    var usedIds = {};
    var renamed = 0;

    existing.forEach(function (exam) {
      usedIds[exam.id] = true;
    });

    incoming = incoming.map(function (exam) {
      var originalId = exam.id;
      ensureUniqueExamId(exam, usedIds);
      if (exam.id !== originalId) renamed += 1;
      return exam;
    });

    var map = {};
    current.forEach(function (exam) { map[exam.id] = exam; });
    incoming.forEach(function (exam) { map[exam.id] = exam; });

    writeImportedExams(Object.keys(map).map(function (id) { return map[id]; }));
    renderExamList();
    if (renamed > 0) {
      window.alert("Imported " + incoming.length + " exam(s). " + renamed + " exam ID(s) were auto-renamed to avoid conflicts.");
      return;
    }
    window.alert("Imported " + incoming.length + " exam(s) successfully.");
  }

  function wireJsonImport() {
    var input = document.getElementById("examJsonInput");
    var btn = document.getElementById("importExamBtn");
    var btnAlt = document.getElementById("importExamBtnAlt");
    var importFromTextBtn = document.getElementById("importFromTextBtn");
    var jsonText = document.getElementById("examJsonText");
    if (!input || !btn) return;

    btn.addEventListener("click", function () {
      input.value = "";
      input.click();
    });

    if (btnAlt) {
      btnAlt.addEventListener("click", function () {
        input.value = "";
        input.click();
      });
    }

    input.addEventListener("change", function () {
      var file = input.files && input.files[0];
      if (!file) return;

      var reader = new FileReader();
      reader.onload = function () {
        importExamJson(String(reader.result || ""));
      };
      reader.onerror = function () {
        window.alert("Unable to read JSON file.");
      };
      reader.readAsText(file);
    });

    if (importFromTextBtn && jsonText) {
      importFromTextBtn.addEventListener("click", function () {
        var raw = String(jsonText.value || "").trim();
        if (!raw) {
          window.alert("Paste JSON content first.");
          return;
        }
        importExamJson(raw);
      });
    }
  }

  function openExamEditor(examId) {
    var exam = findExamById(examId);
    if (!exam) {
      window.alert("Exam not found.");
      return;
    }

    editingExamId = examId;
    loadExamForEdit(exam);
    showScreen("editExam");
  }

  function loadExamForEdit(exam) {
    document.getElementById("editExamTitle").value = exam.title || "";
    document.getElementById("editExamDate").value = exam.date || "";
    document.getElementById("editExamDuration").value = exam.durationMinutes || 180;
    document.getElementById("editExamMarks").value = exam.marksPerQuestion || 1;
    document.getElementById("editExamNegative").value = exam.negativeMark || 0;
    renderEditQuestions(exam.questions || []);
  }

  function renderEditQuestions(questions) {
    var wrap = document.getElementById("editQuestionsWrap");
    wrap.innerHTML = "";

    questions.forEach(function (q, idx) {
      var options = Array.isArray(q.options) ? q.options : ["A", "B", "C", "D"];
      var optionsText = options.map(function (opt) {
        return typeof opt === "string" ? opt : (opt.text || opt.id || opt);
      }).join(", ");

      var box = document.createElement("div");
      box.className = "question-edit-box";
      box.innerHTML = ""
        + "<div class=\"form-row\">"
        + "<label>Question " + (idx + 1) + "</label>"
        + "<textarea data-qid=\"" + escapeHtml(q.id || "") + "\" data-qidx=\"" + idx + "\" placeholder=\"Question text (supports LaTeX math)\">"
        + escapeHtml(q.text || "")
        + "</textarea>"
        + "</div>"
        + "<div class=\"form-row\">"
        + "<label>Image URL</label>"
        + "<input type=\"text\" data-qimg=\"" + idx + "\" placeholder=\"Image URL (optional)\" value=\"" + escapeHtml(q.image || "") + "\" />"
        + "</div>"
        + "<div class=\"form-row\">"
        + "<label>Options (comma-separated)</label>"
        + "<input type=\"text\" data-qopt=\"" + idx + "\" placeholder=\"A, B, C, D\" value=\"" + escapeHtml(optionsText) + "\" />"
        + "</div>"
        + "<div class=\"form-row\">"
        + "<label>Correct Answer</label>"
        + "<input type=\"text\" data-qcor=\"" + idx + "\" placeholder=\"Correct option (e.g., A)\" value=\"" + escapeHtml(getCorrectOptionId(q) || "") + "\" />"
        + "</div>"
        + "<div class=\"form-row\">"
        + "<label>Section</label>"
        + "<input type=\"text\" data-qsec=\"" + idx + "\" placeholder=\"Section name (e.g., Maths)\" value=\"" + escapeHtml(q.section || "") + "\" />"
        + "</div>"
        + "<button type=\"button\" class=\"question-edit-remove\" data-qremove=\"" + idx + "\">Remove Question</button>";
      wrap.appendChild(box);
    });

    wrap.querySelectorAll("button[data-qremove]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var exam = findExamById(editingExamId);
        if (exam && exam.questions) {
          var idx = Number(btn.getAttribute("data-qremove"));
          exam.questions.splice(idx, 1);
          renderEditQuestions(exam.questions);
        }
      });
    });
  }

  function deleteExam(examId) {
    var imported = readImportedExams();
    var filtered = imported.filter(function (e) { return e.id !== examId; });
    writeImportedExams(filtered);
    renderExamList();
    window.alert("Exam deleted successfully.");
  }

  function wireEvents() {
    wireMarkForReview();
    wireModal();
    wireJsonImport();

    document.addEventListener("keydown", function (e) {
      logKeyboardActivity(e);
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) handleExamAwayStart("tab-hidden");
      else handleExamReturn("tab-visible");
    });

    window.addEventListener("blur", function () {
      handleExamAwayStart("window-blur");
    });

    window.addEventListener("focus", function () {
      handleExamReturn("window-focus");
    });

    document.getElementById("backToHomeBtn").addEventListener("click", function () {
      showScreen("home");
    });

    document.getElementById("consentForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (document.getElementById("studentName").value || "").trim();
      var ok = document.getElementById("consentCheck").checked;
      if (!name || !ok) return;

      state.studentName = name;
      initExamSession();
    });

    document.getElementById("prevBtn").addEventListener("click", function () {
      var bounds = getCurrentBounds();
      if (state.currentQuestionIndex > bounds.start) {
        state.currentQuestionIndex -= 1;
        renderQuestion();
        renderPalette();
        saveExamSession();
      }
    });

    document.getElementById("nextBtn").addEventListener("click", function () {
      var bounds = getCurrentBounds();
      if (state.currentQuestionIndex < bounds.end) {
        state.currentQuestionIndex += 1;
        renderQuestion();
        renderPalette();
        saveExamSession();
      }
    });

    document.getElementById("submitTestBtn").addEventListener("click", function () {
      openSubmitModal();
    });

    document.getElementById("goHomeBtn").addEventListener("click", function () {
      clearResultSession();
      showScreen("home");
    });

    document.getElementById("downloadReportBtn").addEventListener("click", function () {
      if (state.lastResult && state.exam) autoDownloadResultPdf(state.lastResult, false);
    });

    document.getElementById("editExamBackBtn").addEventListener("click", function () {
      editingExamId = null;
      showScreen("home");
    });

    document.getElementById("editExamCancelBtn").addEventListener("click", function () {
      editingExamId = null;
      showScreen("home");
    });

    document.getElementById("addQuestionBtn").addEventListener("click", function (e) {
      e.preventDefault();
      var exam = findExamById(editingExamId);
      if (exam) {
        var newQ = {
          id: "q-new-" + Date.now(),
          section: "General",
          text: "",
          image: "",
          options: ["A", "B", "C", "D"],
          correct: "A"
        };
        exam.questions.push(newQ);
        renderEditQuestions(exam.questions);
      }
    });

    document.getElementById("editExamForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var exam = findExamById(editingExamId);
      if (!exam) return;

      var title = (document.getElementById("editExamTitle").value || "").trim();
      var date = (document.getElementById("editExamDate").value || "").trim();
      var duration = Number(document.getElementById("editExamDuration").value || 180);
      var marks = Number(document.getElementById("editExamMarks").value || 1);
      var negative = Number(document.getElementById("editExamNegative").value || 0);

      if (!title || !date) {
        window.alert("Please fill in exam title and date.");
        return;
      }

      exam.title = title;
      exam.date = date;
      exam.durationMinutes = duration;
      exam.marksPerQuestion = marks;
      exam.negativeMark = negative;

      var wrap = document.getElementById("editQuestionsWrap");
      var textareas = wrap.querySelectorAll("textarea");
      textareas.forEach(function (ta, idx) {
        var qtext = ta.value;
        var qimg = document.querySelector("input[data-qimg='" + idx + "']").value;
        var qopt = (document.querySelector("input[data-qopt='" + idx + "']").value || "").split(",").map(function (s) { return s.trim(); });
        var qcor = (document.querySelector("input[data-qcor='" + idx + "']").value || "").trim();
        var qsec = (document.querySelector("input[data-qsec='" + idx + "']").value || "").trim();

        if (exam.questions[idx]) {
          exam.questions[idx].text = qtext;
          exam.questions[idx].image = qimg;
          exam.questions[idx].options = qopt.length > 0 ? qopt : ["A", "B", "C", "D"];
          exam.questions[idx].correct = qcor || "A";
          exam.questions[idx].section = qsec || "General";
        }
      });

      var imported = readImportedExams();
      var map = {};
      imported.forEach(function (e) { map[e.id] = e; });
      map[exam.id] = exam;
      writeImportedExams(Object.keys(map).map(function (id) { return map[id]; }));

      window.alert("Exam changes saved successfully!");
      editingExamId = null;
      renderExamList();
      showScreen("home");
    });
  }

  function initBrandLogo() {
    var candidates = [
      "assets/logo/prathibha-institute-logo.png",
      "assets/logo/logo.png",
      "assets/logo/logo.jpg",
      "assets/logo/logo.jpeg",
      "assets/logo/logo.webp",
      "assets/logo/logo.svg"
    ];

    var fallbackSvg = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300">'
      + '<rect width="100%" height="100%" fill="#ffffff"/>'
      + '<circle cx="150" cy="150" r="140" fill="none" stroke="#0a2a6d" stroke-width="8"/>'
      + '<text x="50%" y="44%" text-anchor="middle" fill="#0a2a6d" font-size="78" font-family="Arial" font-weight="700">PI</text>'
      + '<text x="50%" y="62%" text-anchor="middle" fill="#0a2a6d" font-size="24" font-family="Arial" font-weight="700">PRATHIBHA</text>'
      + '<text x="50%" y="72%" text-anchor="middle" fill="#0a2a6d" font-size="22" font-family="Arial" font-weight="700">INSTITUTE</text>'
      + '</svg>'
    );

    function applyLogo(logoEl) {
      if (!logoEl) return;
      function tryLoad(index) {
        if (index >= candidates.length) {
          logoEl.src = fallbackSvg;
          return;
        }
        var test = new Image();
        test.onload = function () { logoEl.src = candidates[index]; };
        test.onerror = function () { tryLoad(index + 1); };
        test.src = candidates[index];
      }
      tryLoad(0);
    }

    applyLogo(document.getElementById("brandLogo"));
    applyLogo(document.getElementById("examLogo"));
  }

  function init() {
    initBrandLogo();
    renderExamList();
    wireEvents();

    if (tryRestoreExamSession()) return;
    if (tryRestoreResultSession()) return;

    showScreen("home");
  }

  init();
})();