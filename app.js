(function () {
  "use strict";

  var LETTERS = ["A", "B", "C", "D"];
  var state = { name: "", index: 0, correct: 0, answered: false, missed: [] };
  var mailtoUrl = "";

  function $(id) { return document.getElementById(id); }
  function percent(part, whole) { return whole ? Math.round((part / whole) * 100) : 0; }

  function showScreen(id) {
    ["screen-start", "screen-quiz", "screen-result"].forEach(function (s) {
      $(s).hidden = (s !== id);
    });
    window.scrollTo(0, 0);
  }
  /* ---------- START ---------- */
  function init() {
    $("brand").textContent = CONFIG.centerName;
    $("assignment-title").textContent = CONFIG.assignmentTitle;
    document.title = CONFIG.centerName + " - " + CONFIG.assignmentTitle;

    $("start-btn").addEventListener("click", startQuiz);
    $("student-name").addEventListener("keydown", function (e) {
      if (e.key === "Enter") { startQuiz(); }
    });
    $("next-btn").addEventListener("click", nextQuestion);
    $("restart-btn").addEventListener("click", function () {
      $("student-name").value = "";
      showScreen("screen-start");
      $("student-name").focus();
    });
  }

  function startQuiz() {
    var name = $("student-name").value.trim();
    var err = $("name-error");

    if (!name) {
      err.textContent = "Please type your name to begin.";
      err.hidden = false;
      $("student-name").focus();
      return;
    }
    if (!QUESTIONS.length) {
      err.textContent = "No questions have been added yet. Tell your teacher.";
      err.hidden = false;
      return;
    }
    err.hidden = true;

    state.name = name;
    state.index = 0;
    state.correct = 0;
    state.missed = [];
    showScreen("screen-quiz");
    renderQuestion();
  }

  /* ---------- QUESTION ---------- */
  function renderQuestion() {
    var q = QUESTIONS[state.index];
    var total = QUESTIONS.length;
    state.answered = false;

    $("q-count").textContent = "Question " + (state.index + 1) + " of " + total;
    $("live-score").textContent = state.index === 0
      ? "Score: 0%"
      : "Score: " + percent(state.correct, state.index) + "%";
    $("bar-fill").style.width = percent(state.index, total) + "%";

    $("question-text").innerHTML = q.question;

    var box = $("options");
    box.innerHTML = "";
    q.options.slice(0, 4).forEach(function (text, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "option";
      b.dataset.letter = LETTERS[i];
      b.innerHTML = '<span class="letter">' + LETTERS[i] + '</span><span class="opt-text">' + text + "</span>";
      b.addEventListener("click", function () { choose(LETTERS[i]); });
      box.appendChild(b);
    });

    $("workings").hidden = true;
    $("next-btn").hidden = true;
  }

  function choose(letter) {
    if (state.answered) { return; }
    state.answered = true;

    var q = QUESTIONS[state.index];
    var right = String(q.answer).toUpperCase();
    var isRight = (letter === right);

    $("options").querySelectorAll(".option").forEach(function (b) {
      b.disabled = true;
      if (b.dataset.letter === right) {
        b.classList.add("correct");
      } else if (b.dataset.letter === letter) {
        b.classList.add("wrong");
      }
    });

    var fb = $("feedback");
    if (isRight) {
      state.correct++;
      fb.textContent = "Correct! Well done.";
      fb.className = "feedback good";
    } else {
      state.missed.push(state.index + 1);
      fb.textContent = "Not quite. The correct answer is " + right + ".";
      fb.className = "feedback bad";
    }

    $("workings-body").innerHTML = q.workings || "No workings were added for this question.";
    $("workings").hidden = false;

    // running score including this question
    $("live-score").textContent = "Score: " + percent(state.correct, state.index + 1) + "%";
    $("bar-fill").style.width = percent(state.index + 1, QUESTIONS.length) + "%";

    var last = (state.index === QUESTIONS.length - 1);
    $("next-btn").textContent = last ? "See my result" : "Next question";
    $("next-btn").hidden = false;
    $("next-btn").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function nextQuestion() {
    if (state.index < QUESTIONS.length - 1) {
      state.index++;
      renderQuestion();
      window.scrollTo(0, 0);
    } else {
      showResult();
    }
  }

  /* ---------- RESULT ---------- */
  function pickBand(p) {
    for (var i = 0; i < CONFIG.gradeBands.length; i++) {
      if (p >= CONFIG.gradeBands[i].min) { return CONFIG.gradeBands[i]; }
    }
    return CONFIG.gradeBands[CONFIG.gradeBands.length - 1];
  }

  function showResult() {
    var total = QUESTIONS.length;
    var p = percent(state.correct, total);
    var band = pickBand(p);

    $("result-name").textContent = state.name + ", you have finished!";
    $("result-percent").textContent = p + "%";
    $("ring").style.setProperty("--p", p);
    $("result-score").textContent = state.correct + " out of " + total + " correct";
    $("result-grade").textContent = band.grade;
    $("result-remark").textContent = band.remark;
    $("result-message").textContent = band.message;

    var lines = [
      "Student: " + state.name,
      "Assignment: " + CONFIG.assignmentTitle,
      "Score: " + state.correct + "/" + total + " (" + p + "%)",
      "Grade: " + band.grade,
      "Questions missed: " + (state.missed.length ? state.missed.join(", ") : "None")
    ];
    var subject = CONFIG.centerName + " - " + state.name + " - " + CONFIG.assignmentTitle + " result";
    mailtoUrl = "mailto:" + CONFIG.teacherEmail +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\r\n"));
    $("email-btn").setAttribute("href", mailtoUrl);

    showScreen("screen-result");

    if (CONFIG.autoOpenEmail) {
      setTimeout(function () { window.location.href = mailtoUrl; }, 1500);
    }
  }

  init();
})();
