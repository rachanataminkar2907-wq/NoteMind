/* Interactive lesson engine: vocabulary, grammar, shadowing and listening. */
(function () {
  "use strict";

  var stage = document.getElementById("stage");
  var dataEl = document.getElementById("lessonData");
  if (!stage || !dataEl) return;

  var payload = JSON.parse(dataEl.textContent || "{}");
  var items = payload.items || [];
  var moduleType = stage.dataset.module;
  var lessonId = stage.dataset.lessonId;
  var langCode = stage.dataset.lang;

  var BCP47 = {
    en: "en-US", ja: "ja-JP", ko: "ko-KR", zh: "zh-CN",
    es: "es-ES", fr: "fr-FR", de: "de-DE", ar: "ar-SA"
  };
  var ttsLang = BCP47[langCode] || "en-US";

  var index = 0;
  var correct = 0;
  var bar = document.getElementById("lessonBar");
  var counter = document.getElementById("counter");
  var total = items.length;

  var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  /* ---------------- helpers ---------------- */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function updateChrome() {
    var pct = total ? Math.round((index / total) * 100) : 0;
    if (bar) bar.style.width = pct + "%";
    if (counter) counter.textContent = Math.min(index, total) + " / " + total;
  }

  function speak(text, button) {
    if (!("speechSynthesis" in window)) {
      LinguaFlow.toast("Text-to-speech is not supported in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    var utter = new SpeechSynthesisUtterance(text);
    utter.lang = ttsLang;
    utter.rate = 0.92;
    if (button) {
      button.classList.add("playing");
      utter.onend = function () { button.classList.remove("playing"); };
      utter.onerror = function () { button.classList.remove("playing"); };
    }
    window.speechSynthesis.speak(utter);
  }

  function footer(primaryLabel, disabled) {
    return '<div class="stage-footer">' +
      '<span class="counter">' + Math.min(index + 1, total) + " of " + total + "</span>" +
      '<button class="btn" id="primaryBtn" type="button"' + (disabled ? " disabled" : "") + ">" +
      escapeHtml(primaryLabel) + "</button></div>";
  }

  function markCorrect(ok) {
    if (ok) correct += 1;
  }

  function next() {
    index += 1;
    updateChrome();
    if (index >= total) {
      finish();
    } else {
      render();
    }
  }

  /* ---------------- vocabulary ---------------- */
  function renderVocabulary(item) {
    var flipped = false;
    stage.innerHTML =
      '<div class="flashcard" id="flashcard">' +
        '<div class="flashcard-inner">' +
          '<div class="flash-face front">' +
            '<div class="flash-term">' + escapeHtml(item.term) + "</div>" +
            (item.reading ? '<div class="flash-reading">' + escapeHtml(item.reading) + "</div>" : "") +
            '<span class="flip-hint">Tap the card to reveal the meaning</span>' +
          "</div>" +
          '<div class="flash-face back">' +
            '<div class="flash-meaning">' + escapeHtml(item.meaning) + "</div>" +
            (item.example ? '<div class="flash-example">' + escapeHtml(item.example) + "</div>" : "") +
            '<span class="flip-hint">Tap to go back</span>' +
          "</div>" +
        "</div>" +
      "</div>" +
      '<div class="btn-row mt-3" style="justify-content:center;">' +
        '<button class="btn ghost" id="speakBtn" type="button">🔊 Hear it</button>' +
        '<button class="btn ghost" id="againBtn" type="button">🔁 Still learning</button>' +
        '<button class="btn success" id="knowBtn" type="button">✅ I knew it</button>' +
      "</div>";

    var card = document.getElementById("flashcard");
    card.addEventListener("click", function () { card.classList.toggle("flipped"); });
    document.getElementById("speakBtn").addEventListener("click", function (e) {
      e.stopPropagation();
      speak(item.term, e.currentTarget);
    });
    document.getElementById("againBtn").addEventListener("click", function () { markCorrect(false); next(); });
    document.getElementById("knowBtn").addEventListener("click", function () { markCorrect(true); next(); });
  }

  /* ---------------- grammar ---------------- */
  function renderGrammar(item) {
    var options = item.options || [];
    var keys = ["A", "B", "C", "D", "E", "F"];
    var html = '<div class="quiz-prompt">' + escapeHtml(item.prompt) + "</div>" +
      '<div class="option-list">';
    options.forEach(function (opt, i) {
      html += '<button class="option" type="button" data-i="' + i + '">' +
        '<span class="key">' + keys[i] + "</span><span>" + escapeHtml(opt) + "</span></button>";
    });
    html += "</div>" + footer("Continue", true);
    stage.innerHTML = html;

    var answered = false;
    var buttons = stage.querySelectorAll(".option");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (answered) return;
        answered = true;
        var chosen = parseInt(btn.dataset.i, 10);
        var ok = chosen === item.answer;
        markCorrect(ok);
        buttons.forEach(function (b) {
          b.disabled = true;
          var bi = parseInt(b.dataset.i, 10);
          if (bi === item.answer) b.classList.add("correct");
          else if (bi === chosen) b.classList.add("wrong");
        });
        var explain = document.createElement("div");
        explain.className = "explain";
        explain.innerHTML = "<b>" + (ok ? "✅ Correct!" : "❌ Not quite.") + "</b> " + escapeHtml(item.explanation || "");
        stage.querySelector(".quiz-prompt").insertAdjacentElement("afterend", explain);
        document.getElementById("primaryBtn").disabled = false;
      });
    });
    document.getElementById("primaryBtn").addEventListener("click", next);
  }

  /* ---------------- listening ---------------- */
  function renderListening(item) {
    var options = item.options || [];
    var keys = ["A", "B", "C", "D", "E", "F"];
    var html =
      '<button class="listen-play" id="playBtn" type="button" title="Play audio">🔊</button>' +
      '<div class="quiz-prompt">' + escapeHtml(item.question) + "</div>" +
      '<div class="option-list">';
    options.forEach(function (opt, i) {
      html += '<button class="option" type="button" data-i="' + i + '">' +
        '<span class="key">' + keys[i] + "</span><span>" + escapeHtml(opt) + "</span></button>";
    });
    html += "</div>" + footer("Continue", true);
    stage.innerHTML = html;

    var answered = false;
    document.getElementById("playBtn").addEventListener("click", function (e) {
      speak(item.script, e.currentTarget);
    });

    var buttons = stage.querySelectorAll(".option");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (answered) return;
        answered = true;
        var chosen = parseInt(btn.dataset.i, 10);
        var ok = chosen === item.answer;
        markCorrect(ok);
        buttons.forEach(function (b) {
          b.disabled = true;
          var bi = parseInt(b.dataset.i, 10);
          if (bi === item.answer) b.classList.add("correct");
          else if (bi === chosen) b.classList.add("wrong");
        });
        var reveal = document.createElement("div");
        reveal.className = "reveal-script";
        reveal.innerHTML = '<div class="strong">' + (ok ? "✅ Correct!" : "❌ Not quite.") + "</div>" +
          '<div class="mt-1">' + escapeHtml(item.script) + "</div>" +
          '<div class="small muted">' + escapeHtml(item.translation || "") + "</div>";
        stage.querySelector(".quiz-prompt").insertAdjacentElement("afterend", reveal);
        document.getElementById("primaryBtn").disabled = false;
      });
    });
    document.getElementById("primaryBtn").addEventListener("click", next);
  }

  /* ---------------- shadowing ---------------- */
  function renderShadowing(item) {
    var html =
      '<div class="shadow-card">' +
        '<div class="shadow-text">' + escapeHtml(item.text) + "</div>" +
        '<div class="shadow-trans">' + escapeHtml(item.translation || "") + "</div>" +
        (item.tip ? '<div class="shadow-tip">💡 ' + escapeHtml(item.tip) + "</div>" : "") +
        '<div class="btn-row mt-3" style="justify-content:center;">' +
          '<button class="btn ghost" id="playBtn" type="button">🔊 Listen</button>' +
        "</div>" +
        (SpeechRecognition
          ? '<button class="mic-btn mt-3" id="micBtn" type="button" title="Record">🎤</button>' +
            '<div class="heard-text" id="heard">Tap the mic, then repeat the phrase out loud.</div>'
          : '<p class="small muted mt-3">Speech recognition is unavailable here — read the phrase out loud and rate yourself.</p>') +
        '<div class="btn-row mt-3" style="justify-content:center;">' +
          '<button class="btn ghost" id="retryBtn" type="button">🔁 Practice again</button>' +
          '<button class="btn success" id="gotBtn" type="button">✅ I nailed it</button>' +
        "</div>" +
      "</div>";
    stage.innerHTML = html;

    document.getElementById("playBtn").addEventListener("click", function (e) {
      speak(item.text, e.currentTarget);
    });

    var mic = document.getElementById("micBtn");
    if (mic && SpeechRecognition) {
      var recognizer = new SpeechRecognition();
      recognizer.lang = ttsLang;
      recognizer.interimResults = false;
      recognizer.maxAlternatives = 1;
      var listening = false;

      recognizer.onresult = function (event) {
        var transcript = event.results[0][0].transcript;
        document.getElementById("heard").innerHTML = "🎧 Heard: “" + escapeHtml(transcript) + "”";
      };
      recognizer.onerror = function () {
        document.getElementById("heard").textContent = "Could not access the microphone — you can still self-rate below.";
      };
      recognizer.onend = function () {
        listening = false;
        mic.classList.remove("recording");
      };

      mic.addEventListener("click", function () {
        if (listening) { recognizer.stop(); return; }
        try {
          window.speechSynthesis && window.speechSynthesis.cancel();
          recognizer.start();
          listening = true;
          mic.classList.add("recording");
          document.getElementById("heard").textContent = "Listening… speak now.";
        } catch (err) {
          /* ignore repeated start errors */
        }
      });
    }

    document.getElementById("retryBtn").addEventListener("click", function () { markCorrect(false); next(); });
    document.getElementById("gotBtn").addEventListener("click", function () { markCorrect(true); next(); });
  }

  /* ---------------- render dispatcher ---------------- */
  function render() {
    var item = items[index];
    if (!item) { finish(); return; }
    updateChrome();
    if (moduleType === "vocabulary") renderVocabulary(item);
    else if (moduleType === "grammar") renderGrammar(item);
    else if (moduleType === "listening") renderListening(item);
    else if (moduleType === "shadowing") renderShadowing(item);
    else stage.innerHTML = '<div class="empty-state">Unknown module type.</div>';
  }

  /* ---------------- completion ---------------- */
  function finish() {
    var score = total ? Math.round((correct / total) * 100) : 100;
    if (bar) bar.style.width = "100%";
    if (counter) counter.textContent = total + " / " + total;

    fetch("/api/lessons/" + lessonId + "/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ score: score })
    })
      .then(function (r) { return r.json(); })
      .then(showResult.bind(null, score))
      .catch(function () { showResult(score, null); });
  }

  function showResult(score, result) {
    var body = document.getElementById("resultBody");
    var passed = score >= 60;
    var html = '<div class="result-score" style="color:' + (passed ? "var(--success)" : "var(--warning)") + '">' + score + "%</div>" +
      '<h2 class="mt-1">' + (passed ? "Lesson complete! 🎉" : "Keep practising! 💪") + "</h2>" +
      '<p class="muted">You answered ' + correct + " of " + total + " activities correctly." +
      (passed ? "" : " Score 60% or higher to complete the lesson.") + "</p>";

    if (result) {
      if (result.xp_gained) {
        html += '<div class="result-xp mt-2">⚡ +' + result.xp_gained + " XP</div>" +
          '<p class="small muted">Total ' + result.total_xp + " XP · " + result.streak + "-day streak · " + escapeHtml(result.rank_title) + "</p>";
      }
      (result.new_badges || []).forEach(function (badge) {
        html += '<div class="badge-toast"><span class="bi">' + badge.icon + "</span><span>" +
          '<span class="strong small">New badge: ' + escapeHtml(badge.title) + "</span><br>" +
          '<span class="tiny muted">' + escapeHtml(badge.description) + "</span></span></div>";
      });
      if (result.next_lesson) {
        var nextBtn = document.getElementById("nextLessonBtn");
        nextBtn.href = result.next_lesson.url;
        nextBtn.textContent = "Next: " + result.next_lesson.title + " →";
        nextBtn.style.display = "inline-flex";
      }
    }

    body.innerHTML = html;
    document.getElementById("resultModal").classList.add("open");
  }

  /* ---------------- boot ---------------- */
  if (!total) {
    stage.innerHTML = '<div class="empty-state"><span class="ei">🗂️</span>This lesson has no activities yet.</div>';
  } else {
    render();
  }
})();
