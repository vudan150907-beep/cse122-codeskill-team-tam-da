/* ==========================================================================
   CodeSkill · CSE122 — Engine Đấu trường Quiz
   Có: Streak/Combo, XP, Timer, 50:50, Gợi ý, Âm thanh Web Audio, Confetti,
   Lưu kỷ lục theo tài khoản đang đăng nhập & Xem lại toàn bộ câu đã trả lời
   ========================================================================== */

(() => {
  const session = window.AuthService && AuthService.getSession();
  if (!session || !session.user) {
    window.location.replace("login.html");
    return;
  }
  const USER = session.user;
  const ROLE_LABELS = window.CSValidation ? CSValidation.ROLE_LABELS : {};
  const QUESTIONS = window.CODESKILL_QUIZ_DATA || [];
  const STORAGE_KEY = "codeskill_quiz_profile_v2_" + String(USER.identity || USER.name || "user").trim().toLowerCase();

  const $ = (id) => document.getElementById(id);

  /* ---------- Shell CodeSkill: header, đăng xuất, menu mobile ---------- */
  function initialsOf(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "?";
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  if ($("userName")) $("userName").textContent = USER.name;
  if ($("userRole")) $("userRole").textContent = ROLE_LABELS[USER.role] || USER.role;
  if ($("userInitials")) $("userInitials").textContent = initialsOf(USER.name);
  if ($("userChip")) $("userChip").title = USER.identity + " · " + (ROLE_LABELS[USER.role] || USER.role);

  if ($("logoutBtn")) {
    $("logoutBtn").addEventListener("click", () => {
      AuthService.logout();
      window.location.replace("login.html");
    });
  }

  const headEl = $("homeHead");
  function onHeadScroll() {
    if (headEl) headEl.classList.toggle("scrolled", window.scrollY > 8);
  }
  onHeadScroll();
  window.addEventListener("scroll", onHeadScroll, { passive: true });

  const burgerEl = $("navBurger");
  const navEl = $("homeNav");
  if (burgerEl && navEl) {
    burgerEl.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const open = !navEl.classList.contains("open");
      navEl.classList.toggle("open", open);
      burgerEl.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (ev) => {
      if (!navEl.classList.contains("open")) return;
      if (ev.target.closest("#homeNav") || ev.target.closest("#navBurger")) return;
      navEl.classList.remove("open");
      burgerEl.setAttribute("aria-expanded", "false");
    });
  }

  // Audio synthesizer (không cần file mp3 ngoài)
  const Sound = (() => {
    let ctx = null;
    const ensure = () => {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
    };
    const tone = (freq, dur, type = "sine", vol = 0.08, delay = 0) => {
      if (!state.soundOn) return;
      try {
        ensure();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(vol, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + dur);
      } catch (_) {}
    };
    return {
      correct: (streak) => {
        const base = Math.min(520 + streak * 45, 920);
        tone(base, 0.12, "triangle", 0.09, 0);
        tone(base * 1.25, 0.18, "triangle", 0.08, 0.08);
      },
      wrong: () => {
        tone(220, 0.16, "sawtooth", 0.06, 0);
        tone(175, 0.22, "sawtooth", 0.05, 0.09);
      },
      click: () => tone(640, 0.05, "sine", 0.04, 0),
      win: () => {
        [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, "triangle", 0.08, i * 0.09));
      }
    };
  })();

  // Confetti burst
  function launchConfetti() {
    const canvas = $("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#7dff5a", "#2ee6a6", "#f5b942", "#56ccf2", "#ffffff"];
    const pieces = Array.from({ length: 110 }, () => ({
      x: canvas.width * 0.5 + (Math.random() - 0.5) * 260,
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 12,
      vy: -Math.random() * 11 - 4,
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 12
    }));

    let frames = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });
      frames += 1;
      if (frames < 130) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    tick();
  }

  function loadProfile() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { bestPct: 0, totalXp: 0, runs: 0, bestStreak: 0 };
    } catch (_) {
      return { bestPct: 0, totalXp: 0, runs: 0, bestStreak: 0 };
    }
  }

  function saveProfile(p) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  const praiseCorrect = [
    "Chuẩn bài! Não bạn chạy O(1) đấy!",
    "Quá mượt! Không trượt phát nào!",
    "Đỉnh nóc kịch trần! Giữ vững phong độ!",
    "Compiler vừa vỗ tay cho bạn!"
  ];

  const praiseWrong = [
    "Suýt đúng! Bắt gọn kiến thức câu này nhé:",
    "Bug nhỏ thôi! Xem giải thích để lần sau né mượt:",
    "Bình tĩnh nào, câu này từng làm nhiều người sập bẫy:"
  ];

  const state = {
    mode: "full",       // full | blitz | lang
    langFilter: "Tất cả",
    soundOn: true,
    timerOn: true,
    deck: [],
    idx: 0,
    score: 0,
    xp: 0,
    streak: 0,
    maxStreak: 0,
    answered: false,
    fiftyUsed: false,
    hintUsed: false,
    timerId: null,
    timeLeft: 25,
    timeLimit: 25,
    startedAt: 0,
    history: [],
    reviewFilter: "all"
  };

  function updateLobbyStats() {
    const p = loadProfile();
    $("stat-best").textContent = `${p.bestPct}%`;
    $("stat-xp").textContent = p.totalXp;
    $("stat-streak").textContent = p.bestStreak;
    $("stat-runs").textContent = p.runs;
  }

  function showView(viewId) {
    ["view-lobby", "view-arena", "view-result"].forEach((id) => {
      $(id).classList.toggle("hidden", id !== viewId);
    });
    window.scrollTo(0, 0);
  }

  function buildDeck(customQuestions = null) {
    if (customQuestions) return shuffle(customQuestions);
    let pool = QUESTIONS;
    if (state.langFilter !== "Tất cả") {
      pool = QUESTIONS.filter((q) => q.lang === state.langFilter);
    }
    const shuffled = shuffle(pool);
    if (state.mode === "blitz") return shuffled.slice(0, Math.min(10, shuffled.length));
    return shuffled;
  }

  function startQuiz(customQuestions = null) {
    Sound.click();
    state.soundOn = $("opt-sound").checked;
    state.timerOn = $("opt-timer").checked;
    state.deck = buildDeck(customQuestions);
    if (!state.deck.length) return;

    state.idx = 0;
    state.score = 0;
    state.xp = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.fiftyUsed = false;
    state.hintUsed = false;
    state.history = [];
    state.startedAt = Date.now();

    showView("view-arena");
    renderQuestion();
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    const fill = $("quiz-timer-fill");
    const label = $("hud-timer");
    if (!state.timerOn) {
      fill.style.width = "100%";
      fill.className = "quiz-timer-fill";
      label.textContent = "∞";
      return;
    }
    state.timeLeft = state.timeLimit;
    label.textContent = `${state.timeLeft}s`;
    fill.style.width = "100%";
    fill.className = "quiz-timer-fill";

    state.timerId = setInterval(() => {
      state.timeLeft -= 1;
      const pct = Math.max(0, (state.timeLeft / state.timeLimit) * 100);
      fill.style.width = `${pct}%`;
      label.textContent = `${Math.max(0, state.timeLeft)}s`;

      fill.className = "quiz-timer-fill";
      if (state.timeLeft <= 6) fill.classList.add("danger");
      else if (state.timeLeft <= 12) fill.classList.add("warn");

      if (state.timeLeft <= 0) {
        stopTimer();
        handleAnswer(-1); // hết giờ
      }
    }, 1000);
  }

  function renderQuestion() {
    const q = state.deck[state.idx];
    const total = state.deck.length;
    state.answered = false;

    $("hud-progress").textContent = `${String(state.idx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    $("hud-xp").textContent = `${state.xp} XP`;
    const streakEl = $("hud-streak");
    streakEl.textContent = `🔥 x${Math.max(1, state.streak)}`;
    streakEl.classList.toggle("hot", state.streak >= 2);

    $("quiz-progress-fill").style.width = `${(state.idx / total) * 100}%`;

    $("q-lang").textContent = q.lang;
    $("q-topic").textContent = q.topic;
    const diffEl = $("q-diff");
    diffEl.textContent = q.difficulty;
    diffEl.className = "cs-chip " + (
      q.difficulty === "Dễ" ? "cs-chip-easy" : q.difficulty === "Khó" ? "cs-chip-hard" : "cs-chip-medium"
    );

    $("q-text").textContent = q.question;
    const codeBox = $("q-code");
    if (q.code) {
      codeBox.textContent = q.code;
      codeBox.classList.remove("hidden");
    } else {
      codeBox.classList.add("hidden");
    }

    $("q-hint-box").classList.add("hidden");
    $("q-feedback").classList.add("hidden");
    $("btn-next").classList.add("hidden");

    $("btn-5050").disabled = state.fiftyUsed;
    $("btn-hint").disabled = state.hintUsed;

    const letters = ["A", "B", "C", "D"];
    const grid = $("q-answers");
    grid.innerHTML = "";
    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "quiz-answer-btn";
      btn.type = "button";
      btn.dataset.index = i;
      btn.innerHTML = `<span class="key">${letters[i]}</span><span>${escapeHtml(opt)}</span>`;
      btn.addEventListener("click", () => handleAnswer(i));
      grid.appendChild(btn);
    });

    startTimer();
  }

  function handleAnswer(choiceIdx) {
    if (state.answered) return;
    state.answered = true;
    stopTimer();

    const q = state.deck[state.idx];
    const buttons = [...document.querySelectorAll(".quiz-answer-btn")];
    buttons.forEach((b) => (b.disabled = true));

    const isCorrect = choiceIdx === q.answer;
    if (buttons[q.answer]) buttons[q.answer].classList.add("correct");
    if (!isCorrect && choiceIdx >= 0 && buttons[choiceIdx]) {
      buttons[choiceIdx].classList.add("wrong");
    }

    let gained = 0;
    if (isCorrect) {
      state.score += 1;
      state.streak += 1;
      state.maxStreak = Math.max(state.maxStreak, state.streak);
      const comboBonus = Math.min(state.streak - 1, 5) * 20;
      const speedBonus = state.timerOn ? Math.max(0, state.timeLeft * 2) : 10;
      gained = 100 + comboBonus + speedBonus;
      state.xp += gained;
      Sound.correct(state.streak);
    } else {
      state.streak = 0;
      Sound.wrong();
    }

    state.history.push({
      question: q,
      choiceIdx,
      isCorrect,
      gained
    });

    $("hud-xp").textContent = `${state.xp} XP`;
    const streakEl = $("hud-streak");
    streakEl.textContent = `🔥 x${Math.max(1, state.streak)}`;
    streakEl.classList.toggle("hot", state.streak >= 2);
    $("quiz-progress-fill").style.width = `${((state.idx + 1) / state.deck.length) * 100}%`;

    const fb = $("q-feedback");
    fb.className = "quiz-feedback" + (isCorrect ? "" : " wrong");
    const headline = choiceIdx === -1
      ? "⏰ Hết giờ rồi! Xem nhanh đáp án nhé:"
      : isCorrect
        ? praiseCorrect[state.idx % praiseCorrect.length]
        : praiseWrong[state.idx % praiseWrong.length];

    fb.innerHTML = `
      <div class="quiz-feedback-head">
        <span>${headline}</span>
        ${isCorrect ? `<span class="quiz-xp-toast">+${gained} XP</span>` : `<span class="quiz-xp-toast is-reset">Streak reset</span>`}
      </div>
      <div class="quiz-feedback-explain">${escapeHtml(q.explain)}</div>
    `;
    fb.classList.remove("hidden");

    const nextBtn = $("btn-next");
    nextBtn.textContent = state.idx === state.deck.length - 1 ? "Xem kết quả 🎉" : "Câu tiếp theo →";
    nextBtn.classList.remove("hidden");
    $("btn-5050").disabled = true;
    $("btn-hint").disabled = true;
  }

  function useFifty() {
    if (state.fiftyUsed || state.answered) return;
    Sound.click();
    state.fiftyUsed = true;
    $("btn-5050").disabled = true;
    const q = state.deck[state.idx];
    const wrongIndices = shuffle([0, 1, 2, 3].filter((i) => i !== q.answer)).slice(0, 2);
    document.querySelectorAll(".quiz-answer-btn").forEach((btn) => {
      if (wrongIndices.includes(Number(btn.dataset.index))) {
        btn.classList.add("eliminated");
        btn.disabled = true;
      }
    });
  }

  function useHint() {
    if (state.hintUsed || state.answered) return;
    Sound.click();
    state.hintUsed = true;
    $("btn-hint").disabled = true;
    const q = state.deck[state.idx];
    const box = $("q-hint-box");
    box.textContent = `💡 Gợi ý: ${q.hint}`;
    box.classList.remove("hidden");
  }

  function nextQuestion() {
    Sound.click();
    if (state.idx < state.deck.length - 1) {
      state.idx += 1;
      renderQuestion();
    } else {
      finishQuiz();
    }
  }

  function getRank(pct) {
    if (pct === 100) return { title: "🏆 Huyền thoại CSE122", desc: "Không một bug nào có thể qua mắt bạn!" };
    if (pct >= 80) return { title: "⚡ Chiến binh Thuật toán", desc: "Phản xạ rất bén, nền tảng cực vững!" };
    if (pct >= 60) return { title: "🛠️ Thợ săn Bug Triển vọng", desc: "Bạn làm rất ổn, ôn lại vài câu sai là phá đảo!" };
    return { title: "🌱 Tân binh Đấu trường", desc: "Khởi đầu tuyệt vời — đọc giải thích và đấu lại để bứt phá!" };
  }

  function finishQuiz() {
    stopTimer();
    showView("view-result");

    const total = state.deck.length;
    const pct = Math.round((state.score / total) * 100);
    const elapsedSec = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
    const rank = getRank(pct);

    const profile = loadProfile();
    profile.runs += 1;
    profile.totalXp += state.xp;
    profile.bestPct = Math.max(profile.bestPct, pct);
    profile.bestStreak = Math.max(profile.bestStreak, state.maxStreak);
    saveProfile(profile);

    $("res-ring").style.setProperty("--pct", `${pct}%`);
    $("res-pct").textContent = `${pct}%`;
    $("res-score-label").textContent = `${state.score}/${total} câu`;
    $("res-rank").textContent = rank.title;
    $("res-desc").textContent = rank.desc;
    $("res-xp").textContent = `+${state.xp}`;
    $("res-streak").textContent = `x${state.maxStreak}`;
    $("res-time").textContent = `${elapsedSec}s`;

    const wrongQuestions = state.history.filter((h) => !h.isCorrect);
    $("btn-retry-wrong").classList.toggle("hidden", wrongQuestions.length === 0);

    state.reviewFilter = "all";
    document.querySelectorAll("[data-review-filter]").forEach((b) => {
      b.classList.toggle("active", b.dataset.reviewFilter === "all");
    });
    renderReview();

    if (pct >= 70) {
      Sound.win();
      launchConfetti();
    }
  }

  function renderReview() {
    const list = $("res-review-list");
    const items = state.reviewFilter === "wrong"
      ? state.history.filter((h) => !h.isCorrect)
      : state.history;

    if (!items.length) {
      list.innerHTML = `<div class="cs-card quiz-review-empty">Tuyệt đỉnh! Bạn không sai câu nào cả 🎉</div>`;
      return;
    }

    const letters = ["A", "B", "C", "D"];
    list.innerHTML = items.map((h) => {
      const q = h.question;
      const picked = h.choiceIdx >= 0 ? `${letters[h.choiceIdx]}. ${escapeHtml(q.options[h.choiceIdx])}` : "Hết giờ";
      const right = `${letters[q.answer]}. ${escapeHtml(q.options[q.answer])}`;
      return `
        <div class="quiz-review-item ${h.isCorrect ? "" : "wrong"}">
          <div class="quiz-review-head">
            <span class="cs-chip cs-chip-lang">${escapeHtml(q.lang)}</span>
            <span class="cs-status ${h.isCorrect ? "cs-status-done" : "cs-status-tried"}">
              ${h.isCorrect ? `ĐÚNG (+${h.gained} XP)` : "CẦN ÔN LẠI"}
            </span>
          </div>
          <div class="quiz-review-q">${escapeHtml(q.question)}</div>
          <div class="quiz-review-picked">
            Bạn chọn: <strong class="quiz-picked-value ${h.isCorrect ? "is-correct" : ""}">${picked}</strong>
            ${h.isCorrect ? "" : ` · Đáp án đúng: <strong class="quiz-right-value">${right}</strong>`}
          </div>
          <div class="quiz-review-explain">💡 ${escapeHtml(q.explain)}</div>
        </div>
      `;
    }).join("");
  }

  function init() {
    updateLobbyStats();

    // Mode selection
    document.querySelectorAll("[data-mode]").forEach((card) => {
      card.addEventListener("click", () => {
        Sound.click();
        state.mode = card.dataset.mode;
        document.querySelectorAll("[data-mode]").forEach((c) => c.classList.toggle("selected", c === card));
        $("lang-picker-wrap").classList.toggle("hidden", state.mode !== "lang");
        if (state.mode !== "lang") state.langFilter = "Tất cả";
      });
    });

    // Language chips
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Sound.click();
        state.langFilter = btn.dataset.lang;
        document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    $("btn-start-quiz").addEventListener("click", () => startQuiz());
    $("btn-5050").addEventListener("click", useFifty);
    $("btn-hint").addEventListener("click", useHint);
    $("btn-next").addEventListener("click", nextQuestion);
    $("btn-quit-quiz").addEventListener("click", () => {
      stopTimer();
      updateLobbyStats();
      showView("view-lobby");
    });

    $("btn-play-again").addEventListener("click", () => {
      updateLobbyStats();
      showView("view-lobby");
    });
    $("btn-retry-wrong").addEventListener("click", () => {
      const wrongQs = state.history.filter((h) => !h.isCorrect).map((h) => h.question);
      startQuiz(wrongQs);
    });

    document.querySelectorAll("[data-review-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.reviewFilter = btn.dataset.reviewFilter;
        document.querySelectorAll("[data-review-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderReview();
      });
    });

    // Keyboard shortcuts
    window.addEventListener("keydown", (e) => {
      if ($("view-arena").classList.contains("hidden")) return;
      const key = e.key.toLowerCase();
      if (!state.answered) {
        const map = { "1": 0, a: 0, "2": 1, b: 1, "3": 2, c: 2, "4": 3, d: 3 };
        if (key in map) handleAnswer(map[key]);
      } else if (key === "enter") {
        nextQuestion();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
