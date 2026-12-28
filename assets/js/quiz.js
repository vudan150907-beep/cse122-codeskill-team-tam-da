/* ==========================================================================
   CodeSkill · Đấu trường C++ — Bộ điều khiển 3 chế độ
   1. Sinh tồn kiến thức   2. Thử thách lập trình   3. Đối đầu lập trình
   Mọi kết quả chấm code đều đi qua ArenaJudge (g++ thật / Judge0 CE dự phòng).
   ========================================================================== */
(function () {
  'use strict';

  var A = window.CodeskillArena;
  var CFG = A.CFG;
  var $ = A.$;
  var esc = A.esc;
  var Sound = A.Sound;

  var session = window.AuthService ? window.AuthService.getSession() : null;
  var USER = (session && session.user) ? session.user : { user_id: 'guest', identity: 'guest', name: 'Khách', role: 'guest' };
  var IS_GUEST = !USER || USER.role === 'guest' || !USER.user_id || USER.user_id === 'guest';
  var IDENTITY = USER.user_id || USER.identity || 'guest';

  function syncArenaRun(mode, score, xpDelta, apDelta, won, detail) {
    if (IS_GUEST) return;
    if (window.AuthService && typeof window.AuthService.hasBackend === 'function' && !window.AuthService.hasBackend()) return;
    var clientRunId = mode + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
    fetch('/api/arena/record', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        clientRunId: clientRunId,
        mode: mode,
        score: score,
        xpDelta: xpDelta,
        arenaPointsDelta: apDelta,
        won: !!won,
        detail: detail || {}
      })
    }).catch(function () {});
  }

  var VIEWS = ['view-lobby', 'view-survival', 'view-survival-result', 'view-challenge', 'view-challenge-result', 'view-battle'];
  var currentView = 'lobby';

  var sv = null;
  var ch = null;
  var btl = null;

  var battleSetup = { diff: 'Trung bình', dur: CFG.battle.defaultDuration };

  function now() { return (window.performance && performance.now) ? performance.now() : Date.now(); }

  function initialsOf(name) {
    var parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  function showView(name) {
    for (var i = 0; i < VIEWS.length; i++) {
      var el = $(VIEWS[i]);
      if (el) el.classList.toggle('hidden', VIEWS[i] !== name);
    }
    currentView = name;
    try { window.scrollTo(0, 0); } catch (e) { /* bỏ qua */ }
  }

  function diffChipClass(diff) {
    if (diff === 'Dễ') return 'cs-chip cs-chip-easy';
    if (diff === 'Trung bình') return 'cs-chip cs-chip-medium';
    return 'cs-chip cs-chip-hard';
  }
  function setDiffChip(el, diff) {
    if (!el) return;
    el.className = diffChipClass(diff);
    el.textContent = diff;
  }

  function verdictLabel(v) { return (CFG.cpp.verdictLabels && CFG.cpp.verdictLabels[v]) || v || 'Lỗi'; }

  function sampleIndexSet(tests) {
    var set = {};
    var any = false;
    (tests || []).forEach(function (t, i) { if (t && t.sample === true) { set[i] = true; any = true; } });
    if (!any) {
      if (tests && tests[0]) set[0] = true;
      if (tests && tests[1]) set[1] = true;
    }
    return set;
  }

  function renderProblemHtml(item) {
    var html = '';
    if (item.description) html += '<p class="arena-prob-desc">' + esc(item.description) + '</p>';
    if (item.input || item.output) {
      html += '<div class="arena-prob-section arena-prob-io">';
      if (item.input) html += '<div><h4>Dữ liệu vào</h4><p>' + esc(item.input) + '</p></div>';
      if (item.output) html += '<div><h4>Dữ liệu ra</h4><p>' + esc(item.output) + '</p></div>';
      html += '</div>';
    }
    if (item.constraints && item.constraints.length) {
      html += '<div class="arena-prob-section"><h4>Ràng buộc</h4><ul class="arena-prob-list">';
      item.constraints.forEach(function (c) { html += '<li>' + esc(c) + '</li>'; });
      html += '</ul></div>';
    }
    var tests = item.tests || [];
    var samples = tests.filter(function (t) { return t && t.sample === true; });
    if (!samples.length) samples = tests.slice(0, 2);
    if (samples.length) {
      html += '<div class="arena-prob-section"><h4>Ví dụ mẫu</h4><div class="arena-sample-list">';
      samples.slice(0, 2).forEach(function (t, i) {
        html += '<div class="arena-sample">' +
          '<div class="arena-sample-head"><span>Ví dụ ' + (i + 1) + '</span><span>Mẫu</span></div>' +
          '<div class="arena-sample-grid">' +
          '<div class="arena-sample-cell"><span>Input</span><pre>' + esc(t.input || '(trống)') + '</pre></div>' +
          '<div class="arena-sample-cell"><span>Output</span><pre>' + esc(t.output || '') + '</pre></div>' +
          '</div></div>';
      });
      html += '</div></div>';
    }
    return html;
  }

  function testResultAt(res, i) {
    var list = (res && res.tests) || [];
    for (var k = 0; k < list.length; k++) {
      if (list[k] && list[k].index === i) return list[k];
    }
    return list[i] || null;
  }

  function judgeSummaryHtml(res, tests) {
    res = res || {};
    tests = tests || [];
    var v = res.verdict || 'error';
    var total = typeof res.total === 'number' ? res.total : tests.length;
    var passed = typeof res.passed === 'number' ? res.passed : 0;
    var html = '<div class="cpp-verdict is-' + esc(v) + '"><b>' + esc(verdictLabel(v)) + '</b>' +
      '<span class="cpp-verdict-meta">' + passed + '/' + total + ' test đạt' +
      (res.durationMs ? ' · ' + esc(A.fmtMs(res.durationMs)) : '') + '</span></div>';
    if (v === 'compilation_error') {
      html += '<pre class="cs-code-box">' + esc(res.compileOutput || res.message || 'Lỗi biên dịch') + '</pre>';
      return html;
    }
    if (v === 'unavailable' || v === 'error') {
      html += '<div class="arena-feedback-explain">' + esc(res.message || 'Máy chấm chưa sẵn sàng.') + '</div>';
      return html;
    }
    if (v === 'time_limit_exceeded') {
      html += '<div class="arena-feedback-explain">Chương trình chạy vượt quá giới hạn thời gian cho phép.</div>';
    }
    var sampleSet = sampleIndexSet(tests);
    var rows = '';
    for (var i = 0; i < tests.length; i++) {
      var r = testResultAt(res, i);
      if (!r) continue;
      var ok = !!r.passed;
      var st = ok ? 'Đạt' : (r.status === 'time_limit_exceeded' ? 'Quá thời gian' : r.status === 'runtime_error' ? 'Lỗi khi chạy' : r.status === 'compilation_error' ? 'Lỗi biên dịch' : 'Không đạt');
      rows += '<div class="arena-test-item ' + (ok ? 'is-pass' : 'is-fail') + '">';
      rows += '<div class="arena-test-item-head"><span>Test ' + (i + 1) + (sampleSet[i] ? ' (mẫu)' : ' (ẩn)') + '</span><b>' + esc(st) + '</b></div>';
      if (sampleSet[i]) {
        var actual = r.stdout || '';
        rows += '<div class="arena-test-item-body">' +
          '<b>Input:</b>\n' + esc(tests[i].input || '(trống)') + '\n' +
          '<b>Output mong đợi:</b>\n' + esc(tests[i].output || '') + '\n' +
          '<b>Output của bạn:</b>\n' + esc(actual === '' ? '(trống)' : actual);
        if (r.message && !ok) rows += '\n<b>Ghi chú:</b> ' + esc(r.message);
        rows += '</div>';
      }
      rows += '</div>';
    }
    if (rows) html += '<div class="arena-test-list">' + rows + '</div>';
    return html;
  }

  /* ======================================================================
     LOBBY
     ====================================================================== */
  function renderLobby() {
    var p = A.profile.load(IDENTITY);
    var rank = A.profile.rankFor(p.arenaPoints);
    var next = A.profile.nextRankFor(p.arenaPoints);
    $('lb-rank').textContent = rank.title;
    $('lb-rank-sub').textContent = rank.label + ' · ' + p.arenaPoints + ' điểm Đấu trường';
    $('lb-points').textContent = String(p.arenaPoints);
    var pct = 100;
    if (next && next.min > rank.min) {
      pct = Math.max(2, Math.min(100, Math.round(((p.arenaPoints - rank.min) / (next.min - rank.min)) * 100)));
      $('lb-rank-next').textContent = 'Còn ' + (next.min - p.arenaPoints) + ' điểm để lên ' + next.title;
    } else {
      $('lb-rank-next').textContent = 'Đã đạt danh hiệu cao nhất · C++ Champion';
    }
    $('lb-rank-fill').style.width = pct + '%';
    $('lb-matches').textContent = String(p.stats.matchesPlayed || 0);
    $('lb-record').textContent = (p.stats.wins || 0) + ' – ' + (p.stats.losses || 0) + ' – ' + (p.stats.draws || 0);
    $('lb-combo').textContent = 'x' + (p.stats.maxCombo || 0);
    $('lb-correct').textContent = String(p.stats.correctAnswers || 0);
    $('lb-challenges').textContent = String(p.stats.challengesCompleted || 0);
    var times = [];
    if (p.stats.bestSolveMs > 0) times.push(p.stats.bestSolveMs);
    if (p.stats.bestCompletionMs > 0) times.push(p.stats.bestCompletionMs);
    $('lb-besttime').textContent = times.length ? A.fmtDur(Math.min.apply(null, times)) : '—';
  }

  function updateBattleSetupUi() {
    var cfg = CFG.battle.bots[battleSetup.diff];
    var desc = {
      'Dễ': 'gõ chậm, hay mắc lỗi và sửa lâu',
      'Trung bình': 'tốc độ vừa, biết tự sửa lỗi',
      'Khó': 'nhanh, ít lỗi, xử lý nhiều dạng bài'
    }[battleSetup.diff] || '';
    $('bs-info').textContent = 'Đối thủ: ' + cfg.name + ' · ' + desc + '.';
    var bd = $('bs-diff').querySelectorAll('[data-bot-diff]');
    for (var i = 0; i < bd.length; i++) bd[i].classList.toggle('active', bd[i].getAttribute('data-bot-diff') === battleSetup.diff);
    var bdur = $('bs-dur').querySelectorAll('[data-battle-dur]');
    for (var j = 0; j < bdur.length; j++) bdur[j].classList.toggle('active', Number(bdur[j].getAttribute('data-battle-dur')) === battleSetup.dur);
  }

  function initLobbyEvents() {
    var openBtns = document.querySelectorAll('[data-open-mode]');
    for (var i = 0; i < openBtns.length; i++) {
      openBtns[i].addEventListener('click', function (ev) {
        var mode = ev.currentTarget.getAttribute('data-open-mode');
        Sound.click();
        if (mode === 'survival') startSurvival();
        else if (mode === 'challenge') startChallengeRun();
        else if (mode === 'battle') {
          var box = $('battle-setup');
          box.classList.remove('hidden');
          updateBattleSetupUi();
          try { box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { /* bỏ qua */ }
        }
      });
    }
    $('bs-close').addEventListener('click', function () {
      Sound.click();
      $('battle-setup').classList.add('hidden');
    });
    var bd = $('bs-diff').querySelectorAll('[data-bot-diff]');
    for (var j = 0; j < bd.length; j++) {
      bd[j].addEventListener('click', function (ev) {
        battleSetup.diff = ev.currentTarget.getAttribute('data-bot-diff');
        Sound.click();
        updateBattleSetupUi();
      });
    }
    var bdur = $('bs-dur').querySelectorAll('[data-battle-dur]');
    for (var k = 0; k < bdur.length; k++) {
      bdur[k].addEventListener('click', function (ev) {
        battleSetup.dur = Number(ev.currentTarget.getAttribute('data-battle-dur'));
        Sound.click();
        updateBattleSetupUi();
      });
    }
    $('bs-start').addEventListener('click', function () {
      Sound.click();
      startBattle(battleSetup.diff, battleSetup.dur);
    });
    $('bs-online').addEventListener('click', function () {
      Sound.click();
      findOnlineMatch();
    });
  }

  function findOnlineMatch() {
    var btn = $('bs-online');
    var msg = $('bs-online-msg');
    btn.disabled = true;
    var old = btn.textContent;
    btn.textContent = 'Đang tìm đối thủ…';
    msg.classList.remove('hidden', 'is-ok');
    msg.textContent = 'Đang liên hệ máy chủ đối đầu trực tuyến…';

    function finish(d, ok) {
      btn.disabled = false;
      btn.textContent = old;
      if (ok && d && d.available) {
        msg.classList.add('is-ok');
        msg.textContent = d.message || 'Máy chủ đối đầu trực tuyến đã sẵn sàng.';
        return;
      }
      msg.classList.remove('is-ok');
      var html = esc((d && d.message) || 'Đối thủ thời gian thực chưa khả dụng trên máy chủ hiện tại.');
      if (d && d.required && d.required.length) {
        html += '<ul>';
        d.required.forEach(function (r) { html += '<li>' + esc(typeof r === 'string' ? r : JSON.stringify(r)) + '</li>'; });
        html += '</ul>';
      }
      msg.innerHTML = html;
    }

    if (!/^https?:$/i.test(window.location.protocol)) {
      finish({ available: false, message: 'Trang đang chạy tĩnh (file://) nên không có máy chủ đối đầu trực tuyến. Hãy dùng chế độ Solo Bot.' }, false);
      return;
    }
    fetch('/api/arena/matchmaking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: '1v1', difficulty: battleSetup.diff, durationSec: battleSetup.dur }),
      cache: 'no-store'
    }).then(function (res) {
      return res.json().catch(function () { return null; }).then(function (d) { return { ok: res.ok, d: d }; });
    }).then(function (r) {
      if (r.ok && r.d && r.d.available) { finish(r.d, true); return; }
      if (r.d && r.d.status === 'unavailable') { finish(r.d, false); return; }
      finish({ available: false, message: (r.d && r.d.message) || 'Máy chủ chưa hỗ trợ đối đầu trực tuyến (HTTP).' }, false);
    }).catch(function () {
      finish({ available: false, message: 'Không kết nối được máy chủ đối đầu trực tuyến. Kiểm tra lại server/server.py hoặc dùng chế độ Solo Bot.' }, false);
    });
  }

  /* ======================================================================
     MODE 1 — SINH TỒN KIẾN THỨC
     ====================================================================== */
  function buildSurvivalDeck() {
    var bank = (window.CODESKILL_MCQ_BANK || []).slice();
    var deckSize = CFG.survival.deckSize;
    var p = A.profile.load(IDENTITY);
    var recentSet = {};
    (p.recentMcq || []).forEach(function (id) { recentSet[id] = true; });

    var deck = [];
    var used = {};
    var targets = CFG.survival.targetCounts;
    Object.keys(targets).forEach(function (diff) {
      var want = targets[diff];
      var fresh = bank.filter(function (q) { return q.difficulty === diff && !used[q.id] && !recentSet[q.id]; });
      var all = bank.filter(function (q) { return q.difficulty === diff && !used[q.id]; });
      var pool = fresh.length >= want ? fresh : all;
      A.pickRandom(pool, Math.min(want, pool.length)).forEach(function (q) {
        used[q.id] = true;
        deck.push(q);
      });
    });
    if (deck.length < deckSize) {
      var rest = bank.filter(function (q) { return !used[q.id]; });
      var prefer = rest.filter(function (q) { return !recentSet[q.id]; });
      var fill = A.pickRandom(prefer.length ? prefer : rest, deckSize - deck.length);
      fill.forEach(function (q) { used[q.id] = true; deck.push(q); });
    }
    return A.shuffle(deck);
  }

  function stopSurvival() {
    if (sv) {
      if (sv.raf) cancelAnimationFrame(sv.raf);
      if (sv.autoNextTimer) clearTimeout(sv.autoNextTimer);
    }
    sv = null;
  }

  function renderLives() {
    var box = $('sv-lives');
    var total = CFG.survival.lives;
    var html = '';
    for (var i = 0; i < total; i++) {
      html += '<span class="life' + (i < sv.lives ? '' : ' is-lost') + '" aria-hidden="true">♥</span>';
    }
    box.innerHTML = html;
    box.setAttribute('aria-label', 'Còn ' + sv.lives + ' / ' + total + ' mạng');
  }

  function renderComboUi(pop) {
    var c = $('sv-combo');
    c.textContent = '🔥 COMBO: x' + sv.streak;
    c.classList.toggle('is-hot', sv.streak >= 3);
    if (pop) {
      c.classList.remove('is-pop');
      void c.offsetWidth;
      c.classList.add('is-pop');
    }
  }

  function survivalTimerUi(remainMs) {
    var limitMs = sv.timeLimit * 1000;
    var ratio = Math.max(0, Math.min(1, remainMs / limitMs));
    var sec = Math.max(0, Math.ceil(remainMs / 1000));
    var pill = $('sv-timer');
    var fill = $('sv-timer-fill');
    pill.textContent = sec + 's';
    pill.classList.remove('warn', 'danger');
    fill.classList.remove('warn', 'danger');
    fill.style.width = (ratio * 100) + '%';
    if (ratio <= CFG.survival.dangerRatio) { pill.classList.add('danger'); fill.classList.add('danger'); }
    else if (ratio <= CFG.survival.warningRatio) { pill.classList.add('warn'); fill.classList.add('warn'); }

    var tickSec = Math.ceil(remainMs / 1000);
    if (tickSec <= 5 && tickSec >= 1 && tickSec !== sv.lastTickSec) {
      sv.lastTickSec = tickSec;
      Sound.tick();
    }
    if (tickSec <= 6 && tickSec >= 1 && tickSec !== sv.lastWarnSec) {
      sv.lastWarnSec = tickSec;
      Sound.warn();
    }
  }

  function survivalTick() {
    if (!sv || sv.locked) return;
    var remain = sv.deadline - now();
    if (remain <= 0) {
      survivalTimerUi(0);
      answerSurvival(null);
      return;
    }
    survivalTimerUi(remain);
    sv.raf = requestAnimationFrame(survivalTick);
  }

  function startSurvival() {
    stopAll();
    var deck = buildSurvivalDeck();
    if (!deck.length) { A.toast('Ngân hàng câu hỏi trống.', true); return; }
    sv = {
      deck: deck, idx: 0, score: 0, streak: 0, maxStreak: 0, lives: CFG.survival.lives,
      correct: 0, wrong: 0, records: [], locked: false, q: null, opts: [],
      timeLimit: 0, deadline: 0, raf: 0, autoNextTimer: 0, lastTickSec: -1, lastWarnSec: -1, startedAt: now()
    };
    $('sv-score').textContent = '0 điểm';
    $('sv-streak').textContent = 'Chuỗi tốt nhất: 0';
    $('sv-correct-count').textContent = 'Đúng: 0';
    showView('view-survival');
    Sound.start();
    renderLives();
    renderComboUi(false);
    loadSurvivalQuestion();
  }

  function loadSurvivalQuestion() {
    if (!sv) return;
    var q = sv.deck[sv.idx];
    sv.q = q;
    sv.locked = false;
    sv.lastTickSec = -1;
    sv.lastWarnSec = -1;
    var limitSec = CFG.survival.timeByDifficulty[q.difficulty] || 20;
    sv.timeLimit = limitSec;
    sv.deadline = now() + limitSec * 1000;

    sv.opts = A.shuffle(q.options.map(function (text, i) { return { text: text, correct: i === q.answer }; }));

    $('sv-progress').textContent = 'Câu ' + (sv.idx + 1) + ' / ' + sv.deck.length;
    $('sv-question').textContent = q.question;
    $('sv-chapter').textContent = 'Chương ' + q.chapter;
    $('sv-topic').textContent = q.topic;
    $('sv-points').textContent = q.points + ' điểm';
    setDiffChip($('sv-diff'), q.difficulty);

    var codeEl = $('sv-code');
    if (q.code) {
      codeEl.textContent = q.code;
      codeEl.classList.remove('hidden');
    } else {
      codeEl.textContent = '';
      codeEl.classList.add('hidden');
    }

    var keys = ['A', 'B', 'C', 'D'];
    var box = $('sv-answers');
    box.innerHTML = '';
    sv.opts.forEach(function (o, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'arena-answer';
      b.setAttribute('data-choice', String(i));
      var k = document.createElement('span');
      k.className = 'arena-answer-key';
      k.textContent = keys[i];
      var t = document.createElement('span');
      t.className = 'arena-answer-text';
      t.textContent = o.text;
      b.appendChild(k);
      b.appendChild(t);
      b.addEventListener('click', function () { answerSurvival(i); });
      box.appendChild(b);
    });

    var fb = $('sv-feedback');
    fb.className = 'arena-feedback hidden';
    fb.innerHTML = '';
    $('sv-next').classList.add('hidden');
    $('sv-next').textContent = (sv.idx >= sv.deck.length - 1 || sv.lives <= 1) ? 'Xem kết quả →' : 'Câu tiếp theo →';
    $('sv-progress-fill').style.width = (sv.idx / sv.deck.length * 100) + '%';

    survivalTimerUi(limitSec * 1000);
    if (sv.raf) cancelAnimationFrame(sv.raf);
    sv.raf = requestAnimationFrame(survivalTick);
  }

  function answerSurvival(chosen) {
    if (!sv || sv.locked) return;
    sv.locked = true;
    if (sv.raf) { cancelAnimationFrame(sv.raf); sv.raf = 0; }
    var q = sv.q;
    var timeLimitMs = sv.timeLimit * 1000;
    var remain = Math.max(0, sv.deadline - now());
    var remainRatio = Math.max(0, Math.min(1, remain / timeLimitMs));
    var timeUsedMs = Math.min(timeLimitMs, timeLimitMs - remain);
    var timeout = chosen === null;
    var chosenOpt = timeout ? null : sv.opts[chosen];
    var isCorrect = !timeout && !!chosenOpt.correct;
    var correctOpt = null;
    for (var i = 0; i < sv.opts.length; i++) if (sv.opts[i].correct) { correctOpt = sv.opts[i]; break; }

    var base = CFG.survival.pointsByDifficulty[q.difficulty] || q.points || 100;
    var speedBonus = 0;
    var comboBonus = 0;
    var earned = 0;
    var prevStreak = sv.streak;
    var nextStreak = 0;

    if (isCorrect) {
      nextStreak = sv.streak + 1;
      speedBonus = Math.round(base * CFG.survival.speedBonusRatio * remainRatio);
      comboBonus = Math.round(base * Math.min(CFG.survival.comboBonusCap, CFG.survival.comboBonusPerStep * (nextStreak - 1)));
      earned = base + speedBonus + comboBonus;
      sv.streak = nextStreak;
      sv.maxStreak = Math.max(sv.maxStreak, sv.streak);
      sv.correct += 1;
      sv.score += earned;
      Sound.correct(sv.streak);
      if (sv.streak > 0 && sv.streak % 5 === 0) Sound.combo();
    } else {
      sv.streak = 0;
      sv.lives = Math.max(0, sv.lives - 1);
      sv.wrong += 1;
      Sound.wrong();
    }

    var btns = $('sv-answers').querySelectorAll('.arena-answer');
    for (var b = 0; b < btns.length; b++) {
      var btn = btns[b];
      btn.disabled = true;
      var idx = Number(btn.getAttribute('data-choice'));
      var opt = sv.opts[idx];
      if (opt.correct) btn.classList.add('is-correct');
      else if (!timeout && idx === chosen) btn.classList.add('is-wrong');
      else btn.classList.add('is-dim');
    }

    var fb = $('sv-feedback');
    var keys = ['A', 'B', 'C', 'D'];
    var chosenText = chosenOpt ? chosenOpt.text : '';
    var chosenLabel = timeout ? '(không trả lời)' : (keys[chosen] + '. ' + chosenText);
    var correctLabel = '';
    for (var c = 0; c < sv.opts.length; c++) if (sv.opts[c].correct) correctLabel = keys[c] + '. ' + sv.opts[c].text;

    var html;
    if (isCorrect) {
      fb.className = 'arena-feedback is-correct';
      html = '<div class="arena-feedback-title">✓ Chính xác! <span class="arena-points-pop">+' + earned + ' điểm</span>' +
        (sv.streak >= 3 ? '<span class="arena-points-pop">🔥 Chuỗi x' + sv.streak + '</span>' : '') + '</div>' +
        '<div class="arena-feedback-explain"><strong>Đáp án:</strong> ' + esc(correctLabel) + '. ' + esc(q.explain || '') +
        '<br><span class="arena-foot-note">Cơ bản ' + base + ' · Tốc độ +' + speedBonus + ' · Combo +' + comboBonus + '</span></div>';
    } else {
      fb.className = 'arena-feedback ' + (timeout ? 'is-timeout' : 'is-wrong');
      html = '<div class="arena-feedback-title">' + (timeout ? '⏰ Hết giờ!' : '✗ Chưa đúng!') + ' <span class="arena-points-pop">-1 mạng</span></div>' +
        '<div class="arena-feedback-explain"><strong>Bạn chọn:</strong> ' + esc(chosenLabel) + '<br><strong>Đáp án đúng:</strong> ' + esc(correctLabel) + '. ' + esc(q.explain || '') + '</div>';
    }
    fb.innerHTML = html;

    sv.records.push({
      id: q.id, chapter: q.chapter, topic: q.topic, difficulty: q.difficulty,
      question: q.question, code: q.code || '', explain: q.explain || '',
      isCorrect: isCorrect, timeout: timeout, chosenText: chosenLabel, correctText: correctLabel,
      timeUsedMs: timeUsedMs, earned: earned
    });

    $('sv-score').textContent = sv.score + ' điểm';
    $('sv-streak').textContent = 'Chuỗi tốt nhất: ' + sv.maxStreak;
    $('sv-correct-count').textContent = 'Đúng: ' + sv.correct;
    $('sv-progress-fill').style.width = ((sv.idx + 1) / sv.deck.length * 100) + '%';
    renderLives();
    renderComboUi(isCorrect && sv.streak > prevStreak && sv.streak >= 2);

    var nextLabel = (sv.idx >= sv.deck.length - 1 || sv.lives <= 0) ? 'Xem kết quả →' : 'Câu tiếp theo →';
    var nextBtn = $('sv-next');
    nextBtn.textContent = nextLabel;
    nextBtn.classList.remove('hidden');

    if (sv.autoNextTimer) clearTimeout(sv.autoNextTimer);
    sv.autoNextTimer = window.setTimeout(function () {
      if (!sv) return;
      goNextSurvival();
    }, CFG.survival.autoNextMs);
  }

  function goNextSurvival() {
    if (!sv) return;
    if (sv.autoNextTimer) { clearTimeout(sv.autoNextTimer); sv.autoNextTimer = 0; }
    if (sv.lives <= 0 || sv.idx >= sv.deck.length - 1) { finishSurvival(); return; }
    sv.idx += 1;
    loadSurvivalQuestion();
  }

  function survivalTier(score) {
    var tiers = [
      { min: 0, title: 'NEWBIE CODER', desc: 'Bạn đang làm quen với C++ — luyện thêm để tăng tốc và giữ chuỗi combo nhé!' },
      { min: 500, title: 'CODE EXPLORER', desc: 'Nền tảng khá vững! Hãy cố giữ chuỗi combo dài hơn ở lượt sau.' },
      { min: 1100, title: 'LOGIC MASTER', desc: 'Tư duy logic tốt, xử lý câu hỏi chính xác và nhanh.' },
      { min: 2000, title: 'CODE WARRIOR', desc: 'Phản xạ tuyệt vời! Bạn đang ở đẳng cấp chiến binh của Đấu trường.' },
      { min: 3000, title: 'C++ CHAMPION', desc: 'Xuất sắc! Kiến thức C++ vững vàng, tốc độ và độ chính xác rất cao.' }
    ];
    var cur = tiers[0];
    for (var i = 0; i < tiers.length; i++) if (score >= tiers[i].min) cur = tiers[i];
    return cur;
  }

  function finishSurvival() {
    if (!sv) return;
    if (sv.raf) { cancelAnimationFrame(sv.raf); sv.raf = 0; }
    if (sv.autoNextTimer) { clearTimeout(sv.autoNextTimer); sv.autoNextTimer = 0; }
    var s = sv;
    var answered = s.records.length;
    var score = s.score;
    var correct = s.correct;
    var wrong = s.wrong;
    var maxStreak = s.maxStreak;
    var totalTime = 0;
    s.records.forEach(function (r) { totalTime += r.timeUsedMs; });
    var avgSec = answered ? (totalTime / answered / 1000) : 0;
    var xpGain = Math.round(score / 5);
    var fullClear = answered === s.deck.length && s.lives > 0;

    if (!IS_GUEST) {
      A.profile.update(IDENTITY, function (p) {
        p.xp += xpGain;
        p.arenaPoints += score;
        p.stats.correctAnswers += correct;
        p.stats.wrongAnswers += wrong;
        p.stats.maxCombo = Math.max(p.stats.maxCombo, maxStreak);
        p.stats.survivalRuns += 1;
        p.stats.survivalBestScore = Math.max(p.stats.survivalBestScore, score);
        p.stats.survivalBestStreak = Math.max(p.stats.survivalBestStreak, maxStreak);
        if (fullClear && s.lives === CFG.survival.lives) p.stats.perfectSurvivalRuns += 1;
        s.records.forEach(function (r) { A.profile.pushRecent(p, 'recentMcq', r.id, CFG.survival.recentLimit); });
        A.profile.pushHistory(p, { type: 'survival', score: score, correct: correct, wrong: wrong, maxCombo: maxStreak, at: Date.now() });
      });
      syncArenaRun('survival', score, xpGain, score, fullClear, { correct: correct, wrong: wrong, maxCombo: maxStreak });
    }

    var tier = survivalTier(score);
    $('sv-res-score').textContent = String(score);
    $('sv-res-rank').textContent = tier.title;
    $('sv-res-desc').textContent = tier.desc;
    $('sv-res-answered').textContent = String(answered);
    $('sv-res-correct').textContent = String(correct);
    $('sv-res-wrong').textContent = String(wrong);
    $('sv-res-combo').textContent = 'x' + maxStreak;
    $('sv-res-avgtime').textContent = avgSec.toFixed(1) + 's';
    $('sv-res-xp').textContent = '+' + xpGain + ' XP · +' + score + ' Arena Points';
    var pct = Math.max(4, Math.min(100, Math.round(score / 3655 * 100)));
    $('sv-res-ring').style.setProperty('--pct', pct + '%');

    var reviewHtml = '';
    s.records.forEach(function (r, i) {
      reviewHtml += '<div class="quiz-review-item' + (r.isCorrect ? '' : ' wrong') + '">' +
        '<div class="quiz-review-head">' +
        '<span>#' + (i + 1) + ' · Chương ' + r.chapter + ' · ' + esc(r.topic) + ' · ' + esc(r.difficulty) + '</span>' +
        '<span>' + (r.isCorrect ? '<b class="quiz-right-value">Đúng</b> +' + r.earned + ' điểm' : (r.timeout ? 'Hết giờ' : 'Sai')) + ' · ' + (r.timeUsedMs / 1000).toFixed(1) + 's</span>' +
        '</div>' +
        '<div class="quiz-review-q">' + esc(r.question) + '</div>' +
        (r.code ? '<pre class="cs-code-box">' + esc(r.code) + '</pre>' : '') +
        '<div class="quiz-review-picked">Bạn chọn: <span class="' + (r.isCorrect ? 'quiz-picked-value is-correct' : 'quiz-picked-value') + '">' + esc(r.chosenText) + '</span>' +
        (r.isCorrect ? '' : ' · Đáp án đúng: <span class="quiz-right-value">' + esc(r.correctText) + '</span>') + '</div>' +
        '<div class="quiz-review-explain">' + esc(r.explain) + '</div>' +
        '</div>';
    });
    $('sv-res-review').innerHTML = reviewHtml || '<div class="quiz-review-empty">Chưa có câu trả lời nào.</div>';

    sv = null;
    showView('view-survival-result');
    if (correct / Math.max(1, answered) >= 0.7 && score >= 500) {
      Sound.win();
      A.launchConfetti(120, 140);
    } else if (correct > 0) {
      Sound.complete();
    } else {
      Sound.lose();
    }
    renderLobby();
  }

  function initSurvivalEvents() {
    $('sv-quit').addEventListener('click', function () {
      if (!sv) return;
      if (!window.confirm('Thoát khỏi lượt Sinh tồn hiện tại? Kết quả sẽ không được lưu.')) return;
      stopSurvival();
      renderLobby();
      showView('view-lobby');
    });
    $('sv-next').addEventListener('click', function () {
      Sound.click();
      goNextSurvival();
    });
    $('sv-replay').addEventListener('click', function () { Sound.click(); startSurvival(); });
    $('sv-home').addEventListener('click', function () { Sound.click(); renderLobby(); showView('view-lobby'); });

    document.addEventListener('keydown', function (ev) {
      if (currentView !== 'view-survival' || !sv) return;
      var key = ev.key;
      if (!sv.locked) {
        var idx = -1;
        if (key === '1' || key === 'a' || key === 'A') idx = 0;
        else if (key === '2' || key === 'b' || key === 'B') idx = 1;
        else if (key === '3' || key === 'c' || key === 'C') idx = 2;
        else if (key === '4' || key === 'd' || key === 'D') idx = 3;
        if (idx >= 0 && idx < sv.opts.length) {
          ev.preventDefault();
          answerSurvival(idx);
        }
      } else if (key === 'Enter' || key === ' ') {
        ev.preventDefault();
        if (sv && sv.locked) goNextSurvival();
      }
    });
  }

  /* ======================================================================
     MODE 2 — THỬ THÁCH LẬP TRÌNH
     ====================================================================== */
  function pickOne(list, recentField, recentLimit) {
    list = list || [];
    if (!list.length) return null;
    var p = A.profile.load(IDENTITY);
    var recentSet = {};
    (p[recentField] || []).forEach(function (id) { recentSet[id] = true; });
    var fresh = list.filter(function (x) { return !recentSet[x.id]; });
    var pool = fresh.length ? fresh : list;
    return A.pickRandom(pool, 1)[0];
  }

  function startChallengeRun() {
    stopAll();
    var coding1 = pickOne(window.ARENA_CODING_CHALLENGES, 'recentCoding', CFG.challenge.recentLimit);
    var codingPool2 = (window.ARENA_CODING_CHALLENGES || []).filter(function (x) { return !coding1 || x.id !== coding1.id; });
    var coding2 = pickOne(codingPool2.length ? codingPool2 : window.ARENA_CODING_CHALLENGES, 'recentCoding', CFG.challenge.recentLimit);
    var debug = pickOne(window.ARENA_DEBUG_CHALLENGES, 'recentDebug', CFG.challenge.recentLimit);
    var ordering = pickOne(window.ARENA_ORDERING_CHALLENGES, 'recentOrdering', CFG.challenge.recentLimit);
    var items = [];
    if (coding1) items.push({ type: 'coding', data: coding1 });
    if (coding2) items.push({ type: 'coding', data: coding2 });
    if (debug) items.push({ type: 'debug', data: debug });
    if (ordering) items.push({ type: 'ordering', data: ordering });
    if (!items.length) { A.toast('Dữ liệu thử thách chưa sẵn sàng.', true); return; }

    ch = {
      items: items,
      idx: 0,
      cur: null,
      editor: null,
      results: [],
      drafts: items.map(function () { return {}; }),
      statuses: items.map(function (_, k) { return k === 0 ? 'doing' : 'todo'; }),
      runStartAt: now(),
      dragUid: null
    };
    $('ch-steps').innerHTML = '';
    showView('view-challenge');
    Sound.start();
    loadChallenge(0);
  }

  function challengeTypeLabel(type) {
    return (CFG.challenge.labels && CFG.challenge.labels[type]) || type;
  }

  function stopChallenge() {
    if (ch) {
      if (ch.cur) {
        if (ch.cur.raf) cancelAnimationFrame(ch.cur.raf);
        if (ch.cur.editTimer) clearTimeout(ch.cur.editTimer);
        ch.cur = null;
      }
      if (ch.editor) {
        try { ch.editor.dispose(); } catch (e) { /* bỏ qua */ }
        ch.editor = null;
      }
    }
    ch = null;
  }

  function saveCurrentChallengeDraft(markSkipped) {
    if (!ch || !ch.cur) return;
    var cur = ch.cur;
    var idx = ch.idx;
    var d = ch.drafts[idx] || {};
    if (cur.type !== 'ordering' && ch.editor) {
      d.code = ch.editor.getValue();
    }
    if (cur.type === 'debug') {
      d.selectedLines = Object.assign({}, cur.selectedLines);
    }
    if (cur.type === 'ordering') {
      d.orderInit = (cur.orderInit || []).slice();
      d.orderPool = (cur.orderPool || []).slice();
      d.orderBuilt = (cur.orderBuilt || []).slice();
    }
    d.hintsShown = cur.hintsShown;
    d.hintCount = cur.hintCount;
    d.wrongAttempts = cur.wrongAttempts;
    d.editEvents = cur.editEvents;
    d.remainMs = Math.max(0, cur.deadline - now());
    ch.drafts[idx] = d;
    if (markSkipped && !ch.results[idx]) {
      ch.statuses[idx] = 'skipped';
    }
  }

  function renderChallengeSteps() {
    var html = '';
    ch.items.forEach(function (it, i) {
      var cls = 'arena-step';
      var mark = '';
      var st = (ch.statuses && ch.statuses[i]) || 'todo';
      if (ch.results[i]) {
        cls += ch.results[i].passed ? ' is-done' : ' is-failed';
        mark = ch.results[i].passed ? ' ✓' : ' ✗';
      } else if (i === ch.idx) {
        cls += ' is-active';
      } else if (st === 'skipped') {
        cls += ' is-skipped';
        mark = ' ⏭';
      }
      html += '<button type="button" class="' + cls + '" data-ch-jump="' + i + '" title="Chuyển tới câu ' + (i + 1) + '">' + (i + 1) + '. ' + esc(challengeTypeLabel(it.type)) + mark + '</button>';
    });
    var host = $('ch-steps');
    host.innerHTML = html;
    var btns = host.querySelectorAll('[data-ch-jump]');
    for (var b = 0; b < btns.length; b++) {
      btns[b].addEventListener('click', function (ev) {
        if (!ch || (ch.cur && ch.cur.busy)) return;
        var targetIdx = Number(ev.currentTarget.getAttribute('data-ch-jump'));
        if (targetIdx === ch.idx) return;
        saveCurrentChallengeDraft(!ch.results[ch.idx]);
        Sound.click();
        loadChallenge(targetIdx);
      });
    }
  }

  function renderHints() {
    var cur = ch && ch.cur;
    if (!cur) return;
    var box = $('ch-hints');
    var hints = cur.data.hints || [];
    $('ch-hint-count').textContent = String(cur.hintsShown);
    $('ch-hint-btn').disabled = cur.finished || cur.hintsShown >= hints.length;
    if (!cur.hintsShown) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }
    var html = '';
    for (var i = 0; i < cur.hintsShown && i < hints.length; i++) {
      html += '<div class="arena-hint-item"><b>Gợi ý ' + (i + 1) + '</b>' + esc(hints[i]) + '</div>';
    }
    box.innerHTML = html;
    box.classList.remove('hidden');
  }

  function renderBugPicker() {
    var cur = ch && ch.cur;
    var box = $('ch-line-picker');
    if (!cur || cur.type !== 'debug') {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }
    var totalLines = cur.data.buggyCode.split('\n').length;
    var html = '<div class="arena-debug-picker-title">Chọn dòng chứa lỗi trong chương trình (cần tìm: ' + cur.data.bugCount + ' lỗi), sau đó sửa code trực tiếp và nộp bài.</div>' +
      '<div class="arena-bug-lines">';
    for (var i = 1; i <= totalLines; i++) {
      var selected = !!cur.selectedLines[i];
      var isBug = cur.bugLines.indexOf(i) >= 0;
      var cls = 'arena-bug-line';
      if (cur.finished) {
        if (isBug && selected) cls += ' is-correct';
        else if (!isBug && selected) cls += ' is-incorrect';
        else if (isBug && !selected) cls += ' is-missed';
      } else if (selected) {
        cls += ' is-selected';
      }
      html += '<button type="button" class="' + cls + '" data-bug-line="' + i + '"' + (cur.finished ? ' disabled' : '') + '>' + i + '</button>';
    }
    html += '</div>';
    box.innerHTML = html;
    box.classList.remove('hidden');
    if (!cur.finished) {
      var btns = box.querySelectorAll('[data-bug-line]');
      for (var b = 0; b < btns.length; b++) {
        btns[b].addEventListener('click', function (ev) {
          if (!ch || ch.cur !== cur || cur.finished) return;
          var ln = Number(ev.currentTarget.getAttribute('data-bug-line'));
          if (cur.selectedLines[ln]) delete cur.selectedLines[ln];
          else cur.selectedLines[ln] = true;
          Sound.click();
          renderBugPicker();
        });
      }
    }
  }

  function loadChallenge(i) {
    if (!ch) return;
    var prev = ch.cur;
    if (prev) {
      if (prev.raf) cancelAnimationFrame(prev.raf);
      if (prev.editTimer) clearTimeout(prev.editTimer);
      prev.finished = true;
    }
    if (ch.editor) {
      try { ch.editor.dispose(); } catch (e) { /* bỏ qua */ }
      ch.editor = null;
    }
    ch.idx = i;
    var item = ch.items[i];
    var data = item.data;
    var type = item.type;
    var draft = (ch.drafts && ch.drafts[i]) || {};
    var doneRes = ch.results[i] || null;
    if (!doneRes) ch.statuses[i] = 'doing';
    var basePoints = (CFG.challenge.basePoints && CFG.challenge.basePoints[type]) || data.points || 100;
    var timeLimitSec = (CFG.challenge.timeByType && CFG.challenge.timeByType[type]) || 300;
    var remainMs = typeof draft.remainMs === 'number' ? Math.max(1000, draft.remainMs) : timeLimitSec * 1000;

    var cur = {
      type: type, data: data, basePoints: basePoints, timeLimitSec: timeLimitSec, timeLimitMs: timeLimitSec * 1000,
      startedAt: now(), deadline: now() + remainMs, raf: 0, editTimer: 0,
      finished: !!doneRes, busy: false,
      hintCount: draft.hintCount || 0, hintsShown: draft.hintsShown || 0, wrongAttempts: draft.wrongAttempts || 0,
      editEvents: draft.editEvents || 0, lastEditAt: 0,
      score: doneRes ? doneRes.score : 0, factor: doneRes ? doneRes.factor : 0,
      timeUsedMs: doneRes ? doneRes.timeUsedMs : 0, remainRatio: 0,
      passed: doneRes ? doneRes.passed : false, verdict: doneRes ? doneRes.verdict : '',
      passedTests: doneRes ? doneRes.passedTests : 0, totalTests: (data.tests || []).length,
      selectedLines: draft.selectedLines ? Object.assign({}, draft.selectedLines) : {},
      bugLines: (data.bugs || []).map(function (b) { return b.line; }),
      orderPool: [], orderBuilt: [], orderInit: [], lastTickSec: -1, lastWarnSec: -1, timedOut: doneRes ? !!doneRes.timedOut : false
    };
    ch.cur = cur;

    if (type === 'ordering') {
      if (draft.orderInit && draft.orderInit.length) {
        cur.orderInit = draft.orderInit.slice();
        cur.orderPool = (draft.orderPool || []).slice();
        cur.orderBuilt = (draft.orderBuilt || []).slice();
      } else {
        var cards = [];
        (data.lines || []).forEach(function (text, k) { cards.push({ uid: 'u' + k, text: text, extra: false }); });
        (data.extras || []).forEach(function (text, k) { cards.push({ uid: 'x' + k, text: text, extra: true }); });
        cur.orderInit = A.shuffle(cards);
        cur.orderPool = cur.orderInit.slice();
        cur.orderBuilt = [];
      }
    }

    renderChallengeSteps();
    $('ch-kicker').textContent = 'THỬ THÁCH ' + (i + 1) + '/' + ch.items.length + ' · ' + challengeTypeLabel(type).toUpperCase();
    $('ch-title').textContent = data.title;
    $('ch-topic').textContent = data.topic;
    setDiffChip($('ch-diff'), data.difficulty);
    if (type === 'coding') $('ch-form').textContent = 'Dạng: ' + (data.form || 'Hoàn thiện code');
    else if (type === 'debug') $('ch-form').textContent = 'Lỗi: ' + data.bugType + ' · ' + data.bugCount + ' lỗi';
    else $('ch-form').textContent = (data.lines || []).length + ' dòng đúng + ' + (data.extras || []).length + ' dòng nhiễu';
    $('ch-points').textContent = '+' + basePoints + ' điểm';

    $('ch-problem').innerHTML = renderProblemHtml(data);
    $('ch-feedback').className = 'arena-feedback hidden';
    $('ch-feedback').innerHTML = '';
    $('ch-next-wrap').classList.add('hidden');
    $('ch-test-output').innerHTML = '';
    $('ch-order-output').innerHTML = '';
    $('ch-hint-btn').disabled = false;
    renderHints();

    var editorBlock = $('ch-editor-block');
    var orderBlock = $('ch-order-block');
    if (type === 'ordering') {
      editorBlock.classList.add('hidden');
      orderBlock.classList.remove('hidden');
      $('ch-order-check').disabled = false;
      $('ch-order-check').textContent = '✓ Kiểm tra chương trình';
      renderOrdering();
    } else {
      orderBlock.classList.add('hidden');
      editorBlock.classList.remove('hidden');
      $('ch-file-name').textContent = type === 'debug' ? 'debug.cpp · Tìm lỗi & sửa trực tiếp' : 'main.cpp · ' + (data.form || 'Hoàn thiện code');
      $('ch-submit').disabled = true;
      $('ch-run').disabled = true;
      $('ch-reset').disabled = true;
      renderBugPicker();

      var host = $('ch-editor');
      var initialCode = typeof draft.code === 'string' ? draft.code : (type === 'debug' ? data.buggyCode : (data.starter || ''));
      var myCur = cur;
      var myCh = ch;
      window.ArenaEditor.create(host, {
        value: initialCode,
        readOnly: !!doneRes,
        ariaLabel: type === 'debug' ? 'Soạn thảo code sửa lỗi C++' : 'Soạn thảo code C++ hoàn thiện chương trình',
        fontSize: 14.5
      }).then(function (ed) {
        if (!ch || ch !== myCh || ch.cur !== myCur) { try { ed.dispose(); } catch (e) { /* bỏ qua */ } return; }
        ch.editor = ed;
        ed.onChange(function () { markEditorEdit(myCur); });
        $('ch-submit').disabled = !!doneRes;
        $('ch-run').disabled = !!doneRes;
        $('ch-reset').disabled = !!doneRes;
        ed.layout();
      });
    }

    challengeTimerUi(timeLimitSec * 1000);
    if (cur.raf) cancelAnimationFrame(cur.raf);
    cur.raf = requestAnimationFrame(challengeTick);
  }

  function markEditorEdit(cur) {
    if (!cur || cur.finished) return;
    var t = now();
    if (t - cur.lastEditAt > 700) cur.editEvents += 1;
    cur.lastEditAt = t;
  }

  function challengeTimerUi(remainMs) {
    var cur = ch && ch.cur;
    if (!cur) return;
    var ratio = Math.max(0, Math.min(1, remainMs / cur.timeLimitMs));
    var sec = Math.max(0, Math.ceil(remainMs / 1000));
    var pill = $('ch-timer');
    var fill = $('ch-timer-fill');
    pill.textContent = A.fmtTime(sec);
    pill.classList.remove('warn', 'danger');
    fill.classList.remove('warn', 'danger');
    fill.style.width = (ratio * 100) + '%';
    if (ratio <= CFG.challenge.dangerRatio) { pill.classList.add('danger'); fill.classList.add('danger'); }
    else if (ratio <= CFG.challenge.warningRatio) { pill.classList.add('warn'); fill.classList.add('warn'); }

    var tickSec = Math.ceil(remainMs / 1000);
    if (tickSec <= 5 && tickSec >= 1 && tickSec !== cur.lastTickSec) {
      cur.lastTickSec = tickSec;
      Sound.tick();
    }
    if (tickSec <= 8 && tickSec >= 1 && tickSec !== cur.lastWarnSec) {
      cur.lastWarnSec = tickSec;
      Sound.warn();
    }
  }

  function challengeTick() {
    var cur = ch && ch.cur;
    if (!cur || cur.finished) return;
    var remain = cur.deadline - now();
    if (remain <= 0) {
      challengeTimerUi(0);
      finishChallenge(false, null, 'timeout');
      return;
    }
    challengeTimerUi(remain);
    cur.raf = requestAnimationFrame(challengeTick);
  }

  function challengeFactor(cur) {
    var b = CFG.challenge.bonus;
    var pen = CFG.challenge.penalty;
    var factor = 1;
    if (cur.passed && cur.remainRatio >= b.fastRemainRatio) factor += b.fast;
    if (cur.passed && cur.hintCount === 0) factor += b.noHint;
    if (cur.passed && cur.wrongAttempts === 0) factor += b.firstTry;
    factor -= Math.min(cur.hintCount * pen.perHint, pen.maxHintPenalty);
    factor -= cur.wrongAttempts * pen.perWrongAttempt;
    var maxF = 1 + b.fast + b.noHint + b.firstTry;
    return Math.max(pen.minFactor, Math.min(maxF, factor));
  }

  function solutionDetailHtml(cur, passed) {
    var data = cur.data;
    var html = '';
    if (passed) return '';
    if (cur.type === 'debug') {
      html += '<div class="arena-prob-section"><h4>Các dòng lỗi</h4><ul class="arena-prob-list">';
      (data.bugs || []).forEach(function (b) {
        html += '<li><strong>Dòng ' + b.line + ':</strong> ' + esc(b.desc) + ' <em>→ ' + esc(b.fix) + '</em></li>';
      });
      html += '</ul></div>';
      if (data.solution) html += '<div class="arena-prob-section"><h4>Code đúng tham chiếu</h4><pre class="cs-code-box">' + esc(data.solution) + '</pre></div>';
    } else if (cur.type === 'coding') {
      if (data.solution) html += '<div class="arena-prob-section"><h4>Lời giải tham chiếu</h4><pre class="cs-code-box">' + esc(data.solution) + '</pre></div>';
    } else if (cur.type === 'ordering') {
      html += '<div class="arena-prob-section"><h4>Thứ tự dòng đúng</h4><pre class="cs-code-box">' + esc((data.lines || []).join('\n')) + '</pre></div>';
      html += '<div class="arena-prob-section"><h4>Dòng nhiễu cần loại bỏ (' + (data.extras || []).length + ')</h4><ul class="arena-prob-list">';
      (data.extras || []).forEach(function (x) { html += '<li><code>' + esc(x) + '</code></li>'; });
      html += '</ul></div>';
    }
    return html;
  }

  function finishChallenge(passed, judgeRes, reason) {
    var cur = ch && ch.cur;
    if (!cur || cur.finished) return;
    cur.finished = true;
    if (cur.raf) { cancelAnimationFrame(cur.raf); cur.raf = 0; }
    if (cur.editTimer) { clearTimeout(cur.editTimer); cur.editTimer = 0; }

    var t = now();
    cur.timeUsedMs = Math.max(0, Math.min(cur.timeLimitMs, t - cur.startedAt));
    cur.remainRatio = Math.max(0, Math.min(1, (cur.deadline - t) / cur.timeLimitMs));
    cur.timedOut = reason === 'timeout';
    cur.passed = !!passed;
    cur.verdict = judgeRes ? (judgeRes.verdict || '') : (cur.timedOut ? 'timeout' : '');
    cur.passedTests = judgeRes && typeof judgeRes.passed === 'number' ? judgeRes.passed : 0;
    if (judgeRes && typeof judgeRes.total === 'number') cur.totalTests = judgeRes.total;

    var testRatio = judgeRes && Number(judgeRes.total) > 0
      ? Math.max(0, Math.min(1, Number(judgeRes.passed || 0) / Number(judgeRes.total))) : (passed ? 1 : 0);
    cur.factor = challengeFactor(cur);
    cur.score = Math.max(0, Math.round(cur.basePoints * cur.factor * testRatio));

    if (cur.type === 'debug') renderBugPicker();
    if (cur.type !== 'ordering' && ch.editor) ch.editor.setReadOnly(true);
    $('ch-hint-btn').disabled = true;
    $('ch-submit').disabled = true;
    $('ch-run').disabled = true;
    $('ch-reset').disabled = true;
    $('ch-order-check').disabled = true;

    var fb = $('ch-feedback');
    var html = '';
    if (passed) {
      fb.className = 'arena-feedback is-correct';
      var b = CFG.challenge.bonus;
      var notes = [];
      notes.push('Cơ bản ' + cur.basePoints + ' × hệ số ' + cur.factor.toFixed(2));
      if (cur.remainRatio >= b.fastRemainRatio) notes.push('Thưởng nhanh +' + Math.round(b.fast * 100) + '%');
      if (cur.hintCount === 0) notes.push('Không dùng gợi ý +' + Math.round(b.noHint * 100) + '%');
      if (cur.wrongAttempts === 0) notes.push('Đúng ngay lần đầu +' + Math.round(b.firstTry * 100) + '%');
      if (cur.hintCount > 0) notes.push('Gợi ý −' + Math.min(cur.hintCount * CFG.challenge.penalty.perHint, CFG.challenge.penalty.maxHintPenalty).toFixed(2));
      if (cur.wrongAttempts > 0) notes.push('Sai ' + cur.wrongAttempts + ' lần −' + (cur.wrongAttempts * CFG.challenge.penalty.perWrongAttempt).toFixed(2));
      html = '<div class="arena-feedback-title">✓ Chính xác! <span class="arena-points-pop">+' + cur.score + ' điểm</span></div>' +
        '<div class="arena-feedback-explain">' + esc(cur.data.explanation || '') +
        '<br><span class="arena-foot-note">' + esc(notes.join(' · ')) + ' · ' + cur.passedTests + '/' + cur.totalTests + ' test đạt</span></div>';
    } else {
      fb.className = 'arena-feedback ' + (cur.timedOut ? 'is-timeout' : 'is-wrong');
      var why;
      if (cur.timedOut) why = 'Hết thời gian làm thử thách này.';
      else if (cur.type === 'debug' && judgeRes && judgeRes.verdict === 'accepted') why = 'Code đã chạy đúng tất cả test nhưng các dòng lỗi bạn chọn chưa khớp.';
      else if (judgeRes) why = verdictLabel(judgeRes.verdict) + (judgeRes.message ? ' — ' + judgeRes.message : '');
      else why = 'Chưa hoàn thành.';
      html = '<div class="arena-feedback-title">' + (cur.timedOut ? '⏰ Hết giờ!' : '✗ Chưa hoàn thành') + ' <span class="arena-points-pop">+' + cur.score + ' điểm</span></div>' +
        '<div class="arena-feedback-explain"><strong>Lý do:</strong> ' + esc(why) + '<br>' + esc(cur.data.explanation || '') + '</div>';
      html += solutionDetailHtml(cur, false);
    }
    fb.innerHTML = html;
    fb.classList.remove('hidden');

    ch.results[ch.idx] = {
      type: cur.type, id: cur.data.id, title: cur.data.title, difficulty: cur.data.difficulty,
      passed: cur.passed, timedOut: cur.timedOut, score: cur.score, basePoints: cur.basePoints, factor: cur.factor,
      timeUsedMs: cur.timeUsedMs, hints: cur.hintCount, wrongAttempts: cur.wrongAttempts, edits: cur.editEvents,
      passedTests: cur.passedTests, totalTests: cur.totalTests, verdict: cur.verdict,
      explanation: cur.data.explanation || ''
    };

    renderChallengeSteps();
    $('ch-next').textContent = ch.idx < ch.items.length - 1 ? 'Thử thách tiếp theo →' : 'Xem kết quả →';
    $('ch-next-wrap').classList.remove('hidden');

    if (passed) Sound.complete(); else Sound.lose();
  }

  function refreshEditorTests() {
    var cur = ch && ch.cur;
    if (!cur || cur.finished || cur.busy || !ch.editor) return;
    var code = ch.editor.getValue();
    if (!code || !code.trim()) { A.toast('Hãy viết code trước khi nộp bài.', true); return; }
    var tests = cur.data.tests || [];
    if (!tests.length) { A.toast('Thử thách chưa có test.', true); return; }

    var out = $('ch-test-output');
    if (cur.type === 'debug') {
      var selCount = Object.keys(cur.selectedLines).length;
      if (!selCount) { A.toast('Hãy chọn dòng chứa lỗi trong chương trình trước khi nộp bài.', true); return; }
    }

    cur.busy = true;
    $('ch-submit').disabled = true;
    $('ch-run').disabled = true;
    out.innerHTML = '<span class="warn">Đang biên dịch và chấm bằng trình biên dịch thật…</span>';

    var myCh = ch;
    var myCur = cur;
    window.ArenaJudge.judge(code, tests, { problemId: 'arena:' + cur.data.id, userId: IDENTITY, scope: 'arena_challenge', includeHidden: true, matchMode: 'token_trim' }).then(function (res) {
      cur.busy = false;
      if (!ch || ch !== myCh || ch.cur !== myCur || cur.finished) return;
      $('ch-submit').disabled = false;
      $('ch-run').disabled = false;

      var judgeAccepted = res && res.verdict === 'accepted';
      var selectionOk = true;
      if (cur.type === 'debug') {
        var selected = Object.keys(cur.selectedLines).map(Number).sort(function (a, b) { return a - b; });
        var expected = cur.bugLines.slice().sort(function (a, b) { return a - b; });
        selectionOk = selected.length === expected.length && selected.every(function (v, i) { return v === expected[i]; });
      }

      if (judgeAccepted && selectionOk) {
        out.innerHTML = judgeSummaryHtml(res, tests);
        finishChallenge(true, res, 'pass');
        return;
      }

      cur.wrongAttempts += 1;
      Sound.wrong();
      var html = '';
      if (cur.type === 'debug' && judgeAccepted && !selectionOk) {
        html += '<div class="arena-feedback is-wrong"><div class="arena-feedback-title">✗ Chọn dòng lỗi chưa đúng</div>' +
          '<div class="arena-feedback-explain">Code của bạn đã qua tất cả test, nhưng các dòng lỗi bạn chọn chưa khớp với chương trình. Hãy kiểm tra lại và chọn đúng dòng.</div></div>';
      } else if (cur.type === 'debug' && !selectionOk) {
        html += '<div class="arena-feedback is-wrong"><div class="arena-feedback-title">✗ Chưa đạt</div>' +
          '<div class="arena-feedback-explain">Các dòng lỗi bạn chọn chưa đúng và chương trình cũng chưa qua hết test. Hãy xem kết quả chấm bên dưới.</div></div>';
      }
      html += judgeSummaryHtml(res, tests);
      out.innerHTML = html;
      out.insertAdjacentHTML('beforeend', '<div class="arena-foot-note">Số lần nộp sai: ' + cur.wrongAttempts + ' (−' + (cur.wrongAttempts * CFG.challenge.penalty.perWrongAttempt).toFixed(2) + ' hệ số điểm)</div>');
    });
  }

  function runSampleInChallenge() {
    var cur = ch && ch.cur;
    if (!cur || cur.finished || cur.busy || !ch.editor) return;
    var code = ch.editor.getValue();
    if (!code || !code.trim()) { A.toast('Hãy viết code trước khi chạy thử.', true); return; }
    var tests = cur.data.tests || [];
    if (!tests.length) { A.toast('Không có test mẫu.', true); return; }
    var sample = tests.filter(function (t) { return t.sample === true; })[0] || tests[0];
    var out = $('ch-test-output');
    cur.busy = true;
    $('ch-run').disabled = true;
    $('ch-submit').disabled = true;
    out.innerHTML = '<span class="warn">Đang biên dịch…</span>';
    window.ArenaJudge.run(code, sample.input || '', function (phase) {
      if (!ch || ch.cur !== cur) return;
      if (phase === 'running') out.innerHTML = '<span class="warn">Đang chạy chương trình…</span>';
    }).then(function (r) {
      cur.busy = false;
      if (!ch || ch.cur !== cur || cur.finished) return;
      $('ch-run').disabled = false;
      $('ch-submit').disabled = false;
      var html = '';
      if (r.status === 'success') {
        var ok = A.normText(r.stdout) === A.normText(sample.output || '');
        html = '<div><span class="' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✓ Chạy thử đúng với ví dụ mẫu' : '✗ Chạy thử ra kết quả khác ví dụ mẫu') + '</span> · ' + esc(A.fmtMs(r.runMs || 0)) + '</div>' +
          '<div><b>Input:</b>\n' + esc(sample.input || '(trống)') + '\n<b>Output mong đợi:</b>\n' + esc(sample.output || '') + '\n<b>Output thực tế:</b>\n' + esc(r.stdout || '(trống)');
        if (r.stderr) html += '\n<b>stderr:</b>\n' + esc(r.stderr);
      } else if (r.status === 'compilation_error') {
        html = '<div><span class="bad">✗ Lỗi biên dịch</span></div><pre class="cs-code-box">' + esc(r.compileOutput || r.message || '') + '</pre>';
      } else if (r.status === 'timeout') {
        html = '<div><span class="bad">✗ Quá thời gian chạy</span> ' + esc(r.message || '') + '</div>';
      } else if (r.status === 'runtime_error') {
        html = '<div><span class="bad">✗ Lỗi khi chạy (Runtime Error)</span></div><div>' + esc(r.message || r.stderr || '') + '</div>';
      } else {
        html = '<div><span class="bad">✗ ' + esc(r.message || 'Không chạy được') + '</span></div>';
      }
      out.innerHTML = html;
    }).catch(function (err) {
      cur.busy = false;
      if (!ch || ch.cur !== cur || cur.finished) return;
      $('ch-run').disabled = false;
      $('ch-submit').disabled = false;
      out.innerHTML = '<span class="bad">✗ ' + esc((err && err.message) || 'Không kết nối được máy chấm.') + '</span>';
    });
  }

  /* ---------- Ghép code ---------- */
  function findPoolCard(cur, uid) {
    for (var i = 0; i < cur.orderPool.length; i++) if (cur.orderPool[i].uid === uid) return { list: 'pool', index: i, card: cur.orderPool[i] };
    for (var j = 0; j < cur.orderBuilt.length; j++) if (cur.orderBuilt[j].uid === uid) return { list: 'built', index: j, card: cur.orderBuilt[j] };
    return null;
  }

  function moveCardToBuilt(cur, uid, index) {
    var found = findPoolCard(cur, uid);
    if (!found) return false;
    if (found.list === 'pool') cur.orderPool.splice(found.index, 1);
    else cur.orderBuilt.splice(found.index, 1);
    if (index === null || typeof index !== 'number' || index < 0 || index > cur.orderBuilt.length) index = cur.orderBuilt.length;
    cur.orderBuilt.splice(index, 0, found.card);
    return true;
  }

  function moveCardToPool(cur, uid) {
    var found = findPoolCard(cur, uid);
    if (!found || found.list === 'pool') return false;
    cur.orderBuilt.splice(found.index, 1);
    cur.orderPool.push(found.card);
    return true;
  }

  function renderOrdering() {
    var cur = ch && ch.cur;
    if (!cur || cur.type !== 'ordering') return;
    var poolEl = $('ch-order-pool');
    var builtEl = $('ch-order-built');
    var poolHtml = '';
    cur.orderPool.forEach(function (c) {
      poolHtml += '<div class="order-card" draggable="' + (cur.finished ? 'false' : 'true') + '" data-uid="' + esc(c.uid) + '" data-from="pool">' +
        '<span class="order-idx">+</span><code>' + esc(c.text) + '</code></div>';
    });
    if (!poolHtml) poolHtml = '<div class="order-empty">' + (cur.finished ? 'Không còn dòng nào.' : 'Đã dùng hết các dòng — kéo lại từ chương trình nếu cần.') + '</div>';
    poolEl.innerHTML = poolHtml;

    var builtHtml = '';
    cur.orderBuilt.forEach(function (c, i) {
      builtHtml += '<div class="order-card is-built" draggable="' + (cur.finished ? 'false' : 'true') + '" data-uid="' + esc(c.uid) + '" data-from="built">' +
        '<span class="order-idx">' + (i + 1) + '</span><code>' + esc(c.text) + '</code>' +
        (cur.finished ? '' : '<span class="order-mini-actions">' +
          '<button type="button" class="order-mini-btn" data-act="up" data-uid="' + esc(c.uid) + '" title="Đưa lên" ' + (i === 0 ? 'disabled' : '') + '>↑</button>' +
          '<button type="button" class="order-mini-btn" data-act="down" data-uid="' + esc(c.uid) + '" title="Đưa xuống" ' + (i === cur.orderBuilt.length - 1 ? 'disabled' : '') + '>↓</button>' +
          '<button type="button" class="order-mini-btn" data-act="remove" data-uid="' + esc(c.uid) + '" title="Bỏ dòng này">✕</button>' +
          '</span>') +
        '</div>';
    });
    if (!builtHtml) builtHtml = '<div class="order-empty">' + (cur.finished ? 'Chương trình trống.' : 'Bấm vào dòng bên trái hoặc kéo thả vào đây để ghép chương trình.') + '</div>';
    builtEl.innerHTML = builtHtml;

    if (cur.finished) return;

    var poolCards = poolEl.querySelectorAll('.order-card');
    for (var p = 0; p < poolCards.length; p++) {
      (function (el) {
        el.addEventListener('click', function () {
          if (!ch || ch.cur !== cur || cur.finished || cur.busy) return;
          var uid = el.getAttribute('data-uid');
          if (moveCardToBuilt(cur, uid, null)) {
            cur.editEvents += 1;
            Sound.click();
            renderOrdering();
          }
        });
        attachOrderDrag(el, cur);
      })(poolCards[p]);
    }

    var builtCards = builtEl.querySelectorAll('.order-card');
    for (var b = 0; b < builtCards.length; b++) attachOrderDrag(builtCards[b], cur);

    var acts = builtEl.querySelectorAll('[data-act]');
    for (var a = 0; a < acts.length; a++) {
      (function (btn) {
        btn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          if (!ch || ch.cur !== cur || cur.finished || cur.busy) return;
          var uid = btn.getAttribute('data-uid');
          var act = btn.getAttribute('data-act');
          var idx = -1;
          for (var k = 0; k < cur.orderBuilt.length; k++) if (cur.orderBuilt[k].uid === uid) { idx = k; break; }
          if (idx < 0) return;
          if (act === 'remove') {
            cur.orderBuilt.splice(idx, 1);
            cur.orderPool.push({ uid: uid, text: findCardText(cur, uid), extra: findCardExtra(cur, uid) });
            cur.editEvents += 1;
            Sound.click();
            renderOrdering();
          } else if (act === 'up' && idx > 0) {
            var tmp = cur.orderBuilt[idx - 1];
            cur.orderBuilt[idx - 1] = cur.orderBuilt[idx];
            cur.orderBuilt[idx] = tmp;
            cur.editEvents += 1;
            Sound.click();
            renderOrdering();
          } else if (act === 'down' && idx < cur.orderBuilt.length - 1) {
            var tmp2 = cur.orderBuilt[idx + 1];
            cur.orderBuilt[idx + 1] = cur.orderBuilt[idx];
            cur.orderBuilt[idx] = tmp2;
            cur.editEvents += 1;
            Sound.click();
            renderOrdering();
          }
        });
      })(acts[a]);
    }
  }

  function findCardText(cur, uid) {
    var all = cur.orderInit || [];
    for (var i = 0; i < all.length; i++) if (all[i].uid === uid) return all[i].text;
    for (var j = 0; j < cur.orderBuilt.length; j++) if (cur.orderBuilt[j].uid === uid) return cur.orderBuilt[j].text;
    return '';
  }
  function findCardExtra(cur, uid) {
    var all = cur.orderInit || [];
    for (var i = 0; i < all.length; i++) if (all[i].uid === uid) return all[i].extra;
    return false;
  }

  function clearOrderMarkers() {
    var els = document.querySelectorAll('#ch-order-built .is-drag-over, #ch-order-pool .is-drag-over');
    for (var i = 0; i < els.length; i++) els[i].classList.remove('is-drag-over');
  }

  function attachOrderDrag(el, cur) {
    el.addEventListener('dragstart', function (ev) {
      if (!ch || ch.cur !== cur || cur.finished || cur.busy) { ev.preventDefault(); return; }
      cur.dragUid = el.getAttribute('data-uid');
      el.classList.add('is-dragging');
      try {
        ev.dataTransfer.effectAllowed = 'move';
        ev.dataTransfer.setData('text/plain', cur.dragUid);
      } catch (e) { /* bỏ qua */ }
    });
    el.addEventListener('dragend', function () {
      el.classList.remove('is-dragging');
      clearOrderMarkers();
      cur.dragUid = null;
    });
    el.addEventListener('dragover', function (ev) {
      if (!ch || ch.cur !== cur || cur.finished || cur.busy || !cur.dragUid) return;
      ev.preventDefault();
      try { ev.dataTransfer.dropEffect = 'move'; } catch (e) { /* bỏ qua */ }
      if (el.getAttribute('data-from') === 'built') {
        var cards = $('ch-order-built').querySelectorAll('.order-card');
        for (var i = 0; i < cards.length; i++) cards[i].classList.remove('is-drag-over');
        el.classList.add('is-drag-over');
      }
    });
    el.addEventListener('drop', function (ev) {
      if (!ch || ch.cur !== cur || cur.finished || cur.busy) return;
      ev.preventDefault();
      ev.stopPropagation();
      var uid = cur.dragUid || (ev.dataTransfer ? ev.dataTransfer.getData('text/plain') : '');
      clearOrderMarkers();
      if (!uid) return;
      if (el.getAttribute('data-from') === 'built') {
        var targetUid = el.getAttribute('data-uid');
        var targetIdx = -1;
        for (var i = 0; i < cur.orderBuilt.length; i++) if (cur.orderBuilt[i].uid === targetUid) { targetIdx = i; break; }
        if (targetIdx < 0) return;
        var found = findPoolCard(cur, uid);
        if (!found) return;
        if (found.list === 'built' && found.card.uid === targetUid) { cur.dragUid = null; return; }
        var rect = el.getBoundingClientRect();
        var after = ev.clientY > rect.top + rect.height / 2;
        if (found.list === 'pool') cur.orderPool.splice(found.index, 1);
        else {
          cur.orderBuilt.splice(found.index, 1);
          if (found.index < targetIdx) targetIdx -= 1;
        }
        var insertAt = after ? targetIdx + 1 : targetIdx;
        if (insertAt < 0) insertAt = 0;
        if (insertAt > cur.orderBuilt.length) insertAt = cur.orderBuilt.length;
        cur.orderBuilt.splice(insertAt, 0, found.card);
        cur.dragUid = null;
        cur.editEvents += 1;
        Sound.click();
        renderOrdering();
      }
    });
  }

  function initOrderingEvents() {
    var pool = $('ch-order-pool');
    var built = $('ch-order-built');

    pool.addEventListener('dragover', function (ev) {
      var cur = ch && ch.cur;
      if (!cur || cur.type !== 'ordering' || cur.finished || cur.busy || !cur.dragUid) return;
      ev.preventDefault();
    });
    pool.addEventListener('drop', function (ev) {
      var cur = ch && ch.cur;
      if (!cur || cur.type !== 'ordering' || cur.finished || cur.busy) return;
      ev.preventDefault();
      var uid = cur.dragUid || (ev.dataTransfer ? ev.dataTransfer.getData('text/plain') : '');
      cur.dragUid = null;
      clearOrderMarkers();
      if (uid && moveCardToPool(cur, uid)) {
        cur.editEvents += 1;
        Sound.click();
        renderOrdering();
      }
    });

    built.addEventListener('dragover', function (ev) {
      var cur = ch && ch.cur;
      if (!cur || cur.type !== 'ordering' || cur.finished || cur.busy || !cur.dragUid) return;
      ev.preventDefault();
      try { ev.dataTransfer.dropEffect = 'move'; } catch (e) { /* bỏ qua */ }
    });
    built.addEventListener('drop', function (ev) {
      var cur = ch && ch.cur;
      if (!cur || cur.type !== 'ordering' || cur.dragUid) return;
      if (cur.finished || cur.busy) return;
      ev.preventDefault();
      var uid = ev.dataTransfer ? ev.dataTransfer.getData('text/plain') : '';
      clearOrderMarkers();
      if (!uid) return;
      var cards = built.querySelectorAll('.order-card');
      var insertAt = cur.orderBuilt.length;
      for (var i = 0; i < cards.length; i++) {
        var rect = cards[i].getBoundingClientRect();
        if (ev.clientY < rect.top + rect.height / 2) { insertAt = i; break; }
      }
      if (moveCardToBuilt(cur, uid, insertAt)) {
        cur.editEvents += 1;
        Sound.click();
        renderOrdering();
      }
    });
  }

  function checkOrdering() {
    var cur = ch && ch.cur;
    if (!cur || cur.type !== 'ordering' || cur.finished || cur.busy) return;
    if (!cur.orderBuilt.length) { A.toast('Hãy ghép các dòng code trước khi kiểm tra.', true); return; }
    var out = $('ch-order-output');
    var data = cur.data;
    var tests = data.tests || [];
    var builtTexts = cur.orderBuilt.map(function (c) { return c.text; });
    var extraCount = cur.orderBuilt.filter(function (c) { return c.extra; }).length;
    var nonExtraCount = cur.orderBuilt.length - extraCount;
    var orderMatch = builtTexts.length === data.lines.length && builtTexts.every(function (t, i) { return t === data.lines[i]; });
    var structureIssues = [];
    if (extraCount > 0) structureIssues.push('còn ' + extraCount + ' dòng nhiễu trong chương trình');
    if (nonExtraCount < data.lines.length) structureIssues.push('còn thiếu ' + (data.lines.length - nonExtraCount) + ' dòng cần dùng');
    if (nonExtraCount > data.lines.length) structureIssues.push('thừa ' + (nonExtraCount - data.lines.length) + ' dòng');
    if (!structureIssues.length && !orderMatch) structureIssues.push('thứ tự các dòng chưa đúng');

    var code = builtTexts.join('\n');
    cur.busy = true;
    $('ch-order-check').disabled = true;
    var notesHtml = '';
    if (structureIssues.length) {
      notesHtml += '<div class="arena-feedback is-wrong"><div class="arena-feedback-title">⚠ Cấu trúc chương trình chưa đúng</div><div class="arena-feedback-explain">' +
        esc(structureIssues.join('; ')) + '.</div></div>';
    } else {
      notesHtml += '<div class="arena-feedback is-info"><div class="arena-feedback-title">Cấu trúc: đủ dòng, đúng thứ tự — đang kiểm tra chương trình bằng biên dịch thật…</div></div>';
    }
    out.innerHTML = notesHtml + '<div class="arena-test-output"><span class="warn">Đang biên dịch và chạy bộ test…</span></div>';

    var myCh = ch;
    var myCur = cur;
    window.ArenaJudge.judge(code, tests, { problemId: 'arena:' + data.id, userId: IDENTITY, scope: 'arena_challenge', includeHidden: true, matchMode: 'token_trim' }).then(function (res) {
      cur.busy = false;
      if (!ch || ch !== myCh || ch.cur !== myCur || cur.finished) return;
      $('ch-order-check').disabled = false;

      var judgeAccepted = res && res.verdict === 'accepted';
      if (judgeAccepted && !structureIssues.length && orderMatch) {
        out.innerHTML = judgeSummaryHtml(res, tests);
        finishChallenge(true, res, 'pass');
        return;
      }

      cur.wrongAttempts += 1;
      Sound.wrong();
      var html = notesHtml;
      if (!structureIssues.length && orderMatch && !judgeAccepted) {
        html = '<div class="arena-feedback is-wrong"><div class="arena-feedback-title">✗ Chương trình đúng cấu trúc nhưng chưa qua hết test</div>' +
          '<div class="arena-feedback-explain">' + esc(res && res.message ? res.message : 'Chương trình biên dịch hoặc chạy chưa đạt yêu cầu đề bài.') + '</div></div>';
      }
      html += judgeSummaryHtml(res, tests);
      html += '<div class="arena-foot-note">Số lần kiểm tra sai: ' + cur.wrongAttempts + ' (−' + (cur.wrongAttempts * CFG.challenge.penalty.perWrongAttempt).toFixed(2) + ' hệ số điểm)</div>';
      out.innerHTML = html;
    }).catch(function (err) {
      cur.busy = false;
      if (!ch || ch.cur !== myCur || cur.finished) return;
      $('ch-order-check').disabled = false;
      out.innerHTML = '<span class="bad">✗ ' + esc((err && err.message) || 'Không kết nối được máy chấm.') + '</span>';
    });
  }

  function finishChallengeRun() {
    if (!ch) return;
    var results = [];
    for (var i = 0; i < ch.items.length; i++) if (ch.results[i]) results.push(ch.results[i]);
    var totalScore = 0, totalTime = 0, totalEdits = 0, passedCount = 0;
    results.forEach(function (r) {
      totalScore += r.score; totalTime += r.timeUsedMs; totalEdits += r.edits;
      if (r.passed) passedCount += 1;
    });
    var xpGain = Math.round(totalScore / 5);
    var baseSum = results.reduce(function (s, r) { return s + r.basePoints; }, 0) || 450;
    var maxScore = baseSum * 1.6;
    var skill, skillDesc;
    if (passedCount === results.length && results.length === ch.items.length && totalScore >= 720) {
      skill = 'XUẤT SẮC · CHIẾN BINH CODE';
      skillDesc = 'Bạn giải quyết cả ' + ch.items.length + ' thử thách nhanh, ít lỗi và phối hợp tốt giữa viết code, sửa lỗi và ghép code.';
    } else if (passedCount === results.length) {
      skill = 'TỐT · LẬP TRÌNH VIÊN VỮNG';
      skillDesc = 'Hoàn thành cả ' + ch.items.length + ' thử thách. Hãy thử không dùng gợi ý và nộp đúng ngay lần đầu để đạt hệ số điểm cao hơn.';
    } else if (passedCount >= 2) {
      skill = 'KHÁ · ĐANG TIẾN BỘ';
      skillDesc = 'Bạn hoàn thành phần lớn thử thách. Xem lại chi tiết bên dưới để củng cố dạng bài còn yếu.';
    } else if (passedCount === 1) {
      skill = 'CẦN LUYỆN THÊM';
      skillDesc = 'Bạn đã hoàn thành 1 thử thách. Hãy đọc kỹ đề, dùng nút Chạy thử và xem lại lời giải tham chiếu.';
    } else {
      skill = 'CẦN LUYỆN THÊM';
      skillDesc = 'Chưa hoàn thành thử thách nào trong lượt này. Hãy xem lại giải thích và luyện thêm ở trang Bài tập.';
    }

    if (!IS_GUEST) {
      A.profile.update(IDENTITY, function (p) {
        p.xp += xpGain;
        p.arenaPoints += totalScore;
        p.stats.challengesCompleted += passedCount;
        p.stats.challengeRuns += 1;
        p.stats.challengeBestScore = Math.max(p.stats.challengeBestScore, totalScore);
        if (passedCount === results.length && results.length === ch.items.length) {
          if (!p.stats.bestCompletionMs || totalTime < p.stats.bestCompletionMs) p.stats.bestCompletionMs = totalTime;
        }
        results.forEach(function (r) {
          if (r.type === 'coding') A.profile.pushRecent(p, 'recentCoding', r.id, CFG.challenge.recentLimit);
          else if (r.type === 'debug') A.profile.pushRecent(p, 'recentDebug', r.id, CFG.challenge.recentLimit);
          else if (r.type === 'ordering') A.profile.pushRecent(p, 'recentOrdering', r.id, CFG.challenge.recentLimit);
        });
        A.profile.pushHistory(p, { type: 'challenge', score: totalScore, passed: passedCount, total: results.length, edits: totalEdits, timeMs: totalTime, at: Date.now() });
      });
      syncArenaRun('challenge', totalScore, xpGain, totalScore, passedCount > 0, { passed: passedCount, total: results.length });
    }

    $('ch-res-score').textContent = String(totalScore);
    $('ch-res-skill').textContent = skill;
    $('ch-res-skill-desc').textContent = skillDesc;
    $('ch-res-done').textContent = passedCount + '/' + results.length;
    $('ch-res-time').textContent = A.fmtTime(totalTime / 1000);
    $('ch-res-edits').textContent = String(totalEdits);
    $('ch-res-xp').textContent = '+' + xpGain + ' XP';
    var pct = Math.max(4, Math.min(100, Math.round(totalScore / maxScore * 100)));
    $('ch-res-ring').style.setProperty('--pct', pct + '%');

    var bdHtml = '';
    results.forEach(function (r, i) {
      var metaBits = [];
      metaBits.push('Thời gian ' + A.fmtTime(r.timeUsedMs / 1000));
      metaBits.push('Gợi ý ' + r.hints);
      metaBits.push('Lần sai ' + r.wrongAttempts);
      metaBits.push('Chỉnh sửa ' + r.edits);
      metaBits.push(r.passedTests + '/' + r.totalTests + ' test');
      var statusTag = r.passed ? ' · Đúng' : (r.statusLabel ? ' · ' + r.statusLabel : (r.timedOut ? ' · Hết giờ' : ' · ' + verdictLabel(r.verdict)));
      bdHtml += '<div class="arena-break-item ' + (r.passed ? 'is-passed' : 'is-failed') + '">' +
        '<div class="arena-break-head"><span class="arena-break-title">' + (i + 1) + '. ' + esc(challengeTypeLabel(r.type)) + ' — ' + esc(r.title) + '</span>' +
        '<span class="arena-break-score">+' + r.score + ' điểm</span></div>' +
        '<div class="arena-break-meta">' + esc(metaBits.join(' · ')) + (r.passed ? ' · Hệ số ×' + r.factor.toFixed(2) + ' (cơ bản ' + r.basePoints + ')' : statusTag) + '</div>' +
        '<div class="arena-break-explain">' + esc(r.explanation) + '</div>' +
        '</div>';
    });
    $('ch-res-breakdown').innerHTML = bdHtml;

    var totalItems = ch.items.length;
    stopChallenge();
    showView('view-challenge-result');
    if (passedCount === totalItems) { Sound.win(); A.launchConfetti(140, 150); }
    else if (passedCount > 0) Sound.complete();
    else Sound.lose();
    renderLobby();
  }

  function initChallengeEvents() {
    $('ch-quit').addEventListener('click', function () {
      if (!ch) return;
      if (!window.confirm('Thoát khỏi lượt Thử thách lập trình? Kết quả lượt này sẽ không được lưu.')) return;
      stopChallenge();
      renderLobby();
      showView('view-lobby');
    });
    $('ch-hint-btn').addEventListener('click', function () {
      var cur = ch && ch.cur;
      if (!cur || cur.finished) return;
      var hints = cur.data.hints || [];
      if (cur.hintsShown >= hints.length) return;
      cur.hintsShown += 1;
      cur.hintCount += 1;
      Sound.click();
      renderHints();
    });
    $('ch-run').addEventListener('click', function () { Sound.click(); runSampleInChallenge(); });
    $('ch-submit').addEventListener('click', function () { Sound.click(); refreshEditorTests(); });
    $('ch-reset').addEventListener('click', function () {
      var cur = ch && ch.cur;
      if (!cur || cur.finished || !ch.editor) return;
      var initialCode = cur.type === 'debug' ? cur.data.buggyCode : (cur.data.starter || '');
      ch.editor.setValue(initialCode);
      $('ch-test-output').innerHTML = '';
      if (cur.type === 'debug') { cur.selectedLines = {}; renderBugPicker(); }
      Sound.click();
    });
    $('ch-order-reset').addEventListener('click', function () {
      var cur = ch && ch.cur;
      if (!cur || cur.type !== 'ordering' || cur.finished || cur.busy) return;
      cur.orderPool = (cur.orderInit || []).slice();
      cur.orderBuilt = [];
      $('ch-order-output').innerHTML = '';
      Sound.click();
      renderOrdering();
    });
    $('ch-order-check').addEventListener('click', function () { Sound.click(); checkOrdering(); });
    $('ch-next').addEventListener('click', function () {
      if (!ch) return;
      Sound.click();
      if (ch.idx < ch.items.length - 1) loadChallenge(ch.idx + 1);
      else finishChallengeRun();
    });
    if ($('ch-skip-next')) {
      $('ch-skip-next').addEventListener('click', function () {
        if (!ch || (ch.cur && ch.cur.busy)) return;
        Sound.click();
        saveCurrentChallengeDraft(!ch.results[ch.idx]);
        var nextIdx = (ch.idx + 1) % ch.items.length;
        loadChallenge(nextIdx);
      });
    }
    if ($('ch-finish-early')) {
      $('ch-finish-early').addEventListener('click', function () {
        if (!ch || (ch.cur && ch.cur.busy)) return;
        saveCurrentChallengeDraft(!ch.results[ch.idx]);
        var doneC = 0, skipC = 0, todoC = 0;
        for (var k = 0; k < ch.items.length; k++) {
          if (ch.results[k]) doneC += 1;
          else if (ch.statuses && ch.statuses[k] === 'skipped') skipC += 1;
          else todoC += 1;
        }
        var msg = 'Bạn muốn kết thúc thử thách ngay bây giờ?\n' +
          '• Đã nộp / hoàn thành: ' + doneC + '/' + ch.items.length + '\n' +
          '• Đã bỏ qua: ' + skipC + '\n' +
          '• Chưa làm: ' + todoC + '\n' +
          '(Các câu chưa nộp sẽ tính 0 điểm.)';
        if (!window.confirm(msg)) return;
        for (var m = 0; m < ch.items.length; m++) {
          if (!ch.results[m]) {
            var it = ch.items[m];
            var st = (ch.statuses && ch.statuses[m]) || 'todo';
            var d = (ch.drafts && ch.drafts[m]) || {};
            ch.results[m] = {
              type: it.type, id: it.data.id, title: it.data.title, difficulty: it.data.difficulty,
              passed: false, timedOut: false, score: 0,
              basePoints: (CFG.challenge.basePoints && CFG.challenge.basePoints[it.type]) || it.data.points || 100,
              factor: 0, timeUsedMs: 0,
              hints: d.hintCount || 0, wrongAttempts: d.wrongAttempts || 0, edits: d.editEvents || 0,
              passedTests: 0, totalTests: (it.data.tests || []).length,
              verdict: 'skipped', statusLabel: st === 'skipped' ? 'Đã bỏ qua' : 'Chưa làm',
              explanation: it.data.explanation || ''
            };
          }
        }
        Sound.click();
        finishChallengeRun();
      });
    }
    $('ch-replay').addEventListener('click', function () { Sound.click(); startChallengeRun(); });
    $('ch-home').addEventListener('click', function () { Sound.click(); renderLobby(); showView('view-lobby'); });
    initOrderingEvents();
  }

  /* ======================================================================
     MODE 3 — ĐỐI ĐẦU LẬP TRÌNH (Solo Bot chấm thật)
     ====================================================================== */
  function pickBattleProblem(diff) {
    var all = (window.ARENA_CODING_CHALLENGES || []).concat(window.CODESKILL_CPP_PROBLEMS || []);
    var valid = all.filter(function (x) { return x && x.solution && x.tests && x.tests.length; });
    var byDiff = valid.filter(function (x) { return x.difficulty === diff; });
    var pool = byDiff.length ? byDiff : valid;
    var p = A.profile.load(IDENTITY);
    var recentSet = {};
    (p.recentBattle || []).forEach(function (id) { recentSet[id] = true; });
    var fresh = pool.filter(function (x) { return !recentSet[x.id]; });
    var src = fresh.length ? fresh : pool;
    return A.pickRandom(src, 1)[0] || null;
  }

  function stopBattle() {
    if (btl) {
      if (btl.raf) cancelAnimationFrame(btl.raf);
      (btl.timers || []).forEach(function (id) { clearTimeout(id); });
      if (btl.editor) {
        try { btl.editor.dispose(); } catch (e) { /* bỏ qua */ }
      }
    }
    btl = null;
  }

  function startBattle(diff, durSec) {
    stopAll();
    var problem = pickBattleProblem(diff);
    if (!problem) { A.toast('Chưa có đề bài cho mức độ này.', true); return; }
    var botCfg = CFG.battle.bots[diff] || CFG.battle.bots['Trung bình'];
    var durLabel = (CFG.battle.durations.filter(function (d) { return d.sec === durSec; })[0] || { label: durSec / 60 + ' phút' }).label;
    var totalLines = problem.solution.split('\n').length;

    btl = {
      diff: diff, durSec: durSec, durLabel: durLabel, problem: problem, botCfg: botCfg,
      editor: null, initialCode: '', phase: 'intro', timers: [], raf: 0, lastTickSec: -1,
      startedAt: 0, deadline: 0, ended: false,
        player: { accepted: false, finished: false, finishedAtAbs: 0, finishedAtMs: 0, submitting: false, bestPassed: 0, totalTests: problem.tests.length, lastVerdict: '', wrongSubmissions: 0, cooldownUntil: 0, draftKey: 'codeskill_arena_draft_v1_' + IDENTITY + '_' + problem.id },
      bot: {
        name: botCfg.name, avatar: botCfg.avatar, level: 'Solo Bot · ' + diff,
        plan: null, attempt1Sent: false, passSent: false, attempts: 0,
        accepted: false, finished: false, finishedAtAbs: 0, finishedAtMs: 0,
        status: 'Đang chuẩn bị…', hasRun: 'Chưa chạy thử', doneText: 'Chưa hoàn thành',
        activity: 'Đối thủ đang vào trận…', judgePending: false, judgePending2: false
      }
    };

    $('btl-vs-player-avatar').textContent = initialsOf(USER.name || USER.identity);
    $('btl-vs-player').textContent = USER.name || USER.identity;
    $('btl-vs-opp-avatar').textContent = botCfg.avatar;
    $('btl-vs-opp').textContent = botCfg.name;
    $('btl-vs-opp-role').textContent = 'Solo Bot · ' + diff;
    $('btl-vs-meta').textContent = 'Thời gian: ' + durLabel + ' · Độ khó đối thủ: ' + diff + ' · Đề bài sẽ hiện khi trận đấu bắt đầu.';
    $('btl-intro').classList.remove('hidden');
    $('btl-arena').classList.add('hidden');
    $('btl-end').classList.add('hidden');
    $('btl-countdown').classList.add('hidden');
    showView('view-battle');
  }

  function btlTimeout(fn, ms) {
    if (!btl) return;
    var ref = btl;
    var id = window.setTimeout(function () {
      if (!btl || btl !== ref) return;
      fn();
    }, ms);
    ref.timers.push(id);
    return id;
  }

  function beginBattleCountdown() {
    if (!btl || btl.phase !== 'intro') return;
    btl.phase = 'countdown';
    $('btl-intro').classList.add('hidden');
    var overlay = $('btl-countdown');
    var num = $('btl-countdown-num');
    overlay.classList.remove('hidden');

    var steps = [
      { text: '3', cls: '', sound: 'countdown' },
      { text: '2', cls: '', sound: 'countdown' },
      { text: '1', cls: '', sound: 'countdown' },
      { text: 'GO!', cls: 'is-go', sound: 'go' }
    ];
    steps.forEach(function (s, i) {
      btlTimeout(function () {
        num.textContent = s.text;
        num.className = 'arena-countdown-num' + (s.cls ? ' ' + s.cls : '');
        num.style.animation = 'none';
        void num.offsetWidth;
        num.style.animation = '';
        Sound[s.sound]();
      }, i * 800);
    });
    btlTimeout(function () {
      overlay.classList.add('hidden');
      startBattleFight();
    }, steps.length * 800 + 380);
  }

  function startBattleFight() {
    if (!btl) return;
    var b = btl;
    var problem = b.problem;
    var tests = problem.tests || [];
    var totalLines = problem.solution.split('\n').length;
    b.phase = 'fight';
    b.startedAt = now();
    b.deadline = b.startedAt + b.durSec * 1000;

    $('btl-intro').classList.add('hidden');
    $('btl-arena').classList.remove('hidden');
    $('btl-problem-chip').textContent = (problem.code ? problem.code + ' · ' : '') + problem.title;
    $('btl-pl-avatar').textContent = initialsOf(USER.name || USER.identity);
    $('btl-pl-name').textContent = USER.name || USER.identity;
    $('btl-opp-avatar').textContent = b.bot.avatar;
    $('btl-opp-name').textContent = b.bot.name;
    $('btl-opp-level').textContent = b.bot.level;
    $('btl-problem').innerHTML = '<h3 class="btl-problem-title">' + esc(problem.title) + '</h3>' + renderProblemHtml(problem);
    $('btl-stdin').value = '';
    $('btl-runout').innerHTML = '';
    $('btl-result').className = 'arena-feedback hidden';
    $('btl-result').innerHTML = '';
    $('btl-player-progress-label').textContent = 'Tiến độ: 0/' + tests.length + ' test';
    $('btl-player-progress-fill').style.width = '0%';
    $('btl-opp-progress-label').textContent = 'Tiến độ ước tính: 0%';
    $('btl-opp-progress-fill').style.width = '0%';
    $('btl-opp-status').textContent = 'Đang soạn code…';
    $('btl-opp-status').classList.add('btl-opp-status-pulse');
    $('btl-opp-line').textContent = 'Dòng 1 / ' + totalLines;
    $('btl-opp-run').textContent = 'Chưa chạy thử';
    $('btl-opp-done').textContent = 'Chưa hoàn thành';
    $('btl-opp-activity').textContent = 'Đối thủ bắt đầu đọc đề…';
    $('btl-run').disabled = true;
    $('btl-submit').disabled = true;
    $('btl-reset').disabled = true;
    $('btl-surrender').disabled = false;
    $('btl-end').classList.add('hidden');

    var cfg = b.botCfg;
    var baseT = CFG.battle.baseSecondsByDifficulty[b.diff] || 165;
    var jitter = (Math.random() * 2 - 1) * cfg.speedJitter;
    var passAtSec = baseT * cfg.speed * (1 + jitter);
    passAtSec = Math.min(passAtSec, b.durSec - 6);
    passAtSec = Math.max(cfg.minFinishSec, passAtSec);
    if (passAtSec > b.durSec - 3) passAtSec = Math.max(5, b.durSec - 3);
    var hasError = Math.random() < cfg.errorChance;
    var fixDelay = Math.min(cfg.fixDelaySec, Math.max(4, passAtSec - 6));
    var firstAtSec = hasError ? Math.max(4, passAtSec - fixDelay) : passAtSec;
    b.bot.plan = {
      passAtMs: passAtSec * 1000, firstAtMs: firstAtSec * 1000, hasError: hasError,
      totalLines: totalLines, wrongCodeLines: Math.max(3, Math.floor(totalLines * 0.55))
    };
    b.bot.line = 'Dòng 1 / ' + totalLines;

    b.editor = null;
    var host = $('btl-editor');
    host.innerHTML = '';
    var myB = b;
    var starterCode = problem.starter || ('#include <iostream>\nusing namespace std;\n\nint main() {\n    // Viết lời giải của bạn ở đây\n    return 0;\n}');
    try { starterCode = localStorage.getItem(b.player.draftKey) || starterCode; } catch (e) { /* storage may be unavailable */ }
    b.initialCode = starterCode;
    window.ArenaEditor.create(host, { value: starterCode, ariaLabel: 'Soạn thảo code C++ đối đầu', fontSize: 14 }).then(function (ed) {
      if (!btl || btl !== myB || btl.ended) { try { ed.dispose(); } catch (e) { /* bỏ qua */ } return; }
      btl.editor = ed;
      if (typeof ed.onChange === 'function') ed.onChange(function () {
        if (!btl || btl !== myB || !btl.editor) return;
        try { localStorage.setItem(myB.player.draftKey, btl.editor.getValue()); } catch (e) { /* storage may be unavailable */ }
      });
      $('btl-run').disabled = false;
      $('btl-submit').disabled = false;
      $('btl-reset').disabled = false;
      ed.layout();
    });

    battleClockUi(b.durSec * 1000);
    if (b.raf) cancelAnimationFrame(b.raf);
    b.raf = requestAnimationFrame(battleLoop);
  }

  function battleClockUi(remainMs) {
    if (!btl) return;
    var b = btl;
    var ratio = Math.max(0, Math.min(1, remainMs / (b.durSec * 1000)));
    var sec = Math.max(0, Math.ceil(remainMs / 1000));
    var clock = $('btl-clock');
    var fill = $('btl-clock-fill');
    var wrap = clock.parentNode;
    clock.textContent = A.fmtTime(sec);
    fill.style.width = (ratio * 100) + '%';
    wrap.classList.remove('warn', 'danger');
    if (sec <= 10) wrap.classList.add('danger');
    else if (sec <= CFG.battle.warningSec) wrap.classList.add('warn');
    if (sec <= 5 && sec >= 1 && sec !== b.lastTickSec) {
      b.lastTickSec = sec;
      Sound.tick();
    }
  }

  function battleLoop() {
    if (!btl || btl.phase !== 'fight' || btl.ended) return;
    var b = btl;
    var t = now();
    var remain = b.deadline - t;
    if (remain <= 0) {
      battleClockUi(0);
      resolveBattleTimeUp();
      return;
    }
    battleClockUi(remain);
    updateBot(b, t);
    b.raf = requestAnimationFrame(battleLoop);
  }

  function updateBot(b, t) {
    if (!b || b.ended || b.phase !== 'fight') return;
    var bot = b.bot;
    var plan = bot.plan;
    if (!plan) return;
    var elapsedMs = Math.max(0, t - b.startedAt);

    if (!bot.attempt1Sent && elapsedMs >= plan.firstAtMs) {
      bot.attempt1Sent = true;
      bot.attempts = 1;
      bot.judgePending = true;
      if (plan.hasError) {
        var lines = b.problem.solution.split('\n');
        var wrongCode = lines.slice(0, plan.wrongCodeLines).join('\n');
        bot.status = 'Đang nộp bài…';
        bot.hasRun = 'Đã nộp lần 1';
        bot.activity = 'Đã nộp bài lần 1 — đang chấm…';
        submitBotAttempt(b, wrongCode, 1, false);
      } else {
        bot.passSent = true;
        bot.status = 'Đang nộp bài…';
        bot.hasRun = 'Đã nộp lần 1';
        bot.activity = 'Đã nộp bài — đang chấm…';
        submitBotAttempt(b, b.problem.solution, 1, true);
      }
    }

    if (plan.hasError && bot.attempt1Sent && !bot.judgePending && !bot.passSent && elapsedMs >= plan.passAtMs) {
      bot.passSent = true;
      bot.attempts += 1;
      bot.judgePending2 = true;
      bot.status = 'Đang nộp lại…';
      bot.hasRun = 'Đã nộp lần 2';
      bot.activity = 'Đã sửa lỗi — nộp lại lần 2…';
      submitBotAttempt(b, b.problem.solution, 2, true);
    }

    renderBotPanel(b, t);
  }

  function submitBotAttempt(b, code, attemptNo, expectPass) {
    var bot = b.bot;
    var tests = b.problem.tests || [];
    var label = 'lần ' + attemptNo;
    window.ArenaJudge.judge(code, tests, { problemId: 'arena:' + b.problem.id, userId: IDENTITY, scope: 'arena_battle', includeHidden: true, matchMode: 'token_trim' }).then(function (res) {
      if (!btl || btl !== b || b.ended) return;
      if (attemptNo === 1) bot.judgePending = false;
      else bot.judgePending2 = false;
      var v = res && res.verdict ? res.verdict : 'error';
      var passed = res && typeof res.passed === 'number' ? res.passed : 0;
      var total = res && typeof res.total === 'number' ? res.total : tests.length;
      bot.totalTests = total;
      var accepted = v === 'accepted';
      if (accepted) {
        var at = now();
        bot.accepted = true;
        bot.finished = true;
        bot.finishedAtAbs = at;
        bot.finishedAtMs = Math.max(0, at - b.startedAt);
        bot.status = 'Đã hoàn thành ✓';
        bot.activity = 'Đã nộp ' + label + ' — Accepted (' + passed + '/' + total + ' test). Hoàn thành!';
        bot.hasRun = 'Đã nộp ' + label + ' · Accepted';
        bot.doneText = 'Accepted · ' + A.fmtMs(bot.finishedAtMs);
        renderBotPanel(b, at);
        evaluateBattleWinner('bot');
        return;
      }
      if (attemptNo === 1) {
        bot.hasRun = 'Đã nộp lần 1 · ' + verdictLabel(v) + ' (' + passed + '/' + total + ')';
        bot.activity = 'Đã nộp lần 1 — ' + verdictLabel(v) + ' (' + passed + '/' + total + ' test)';
        if (expectPass) {
          // Hiếm khi xảy ra: lời giải tham chiếu chưa qua chấm -> kiểm tra và nộp lại
          bot.activity += ' · đang kiểm tra lại…';
          var pl = b.bot.plan;
          pl.hasError = true;
          var elapsedNow = now() - b.startedAt;
          pl.passAtMs = Math.min(elapsedNow + 1500, Math.max(1000, b.durSec * 1000 - 1500));
          if (pl.passAtMs < elapsedNow + 100) pl.passAtMs = elapsedNow + 100;
        } else if (!bot.judgePending2) {
          bot.status = 'Đang sửa lỗi…';
        }
      } else {
        bot.activity = 'Đã nộp lần 2 — ' + verdictLabel(v) + ' (' + passed + '/' + total + ' test)';
        bot.hasRun = 'Đã nộp lần 2 · ' + verdictLabel(v) + ' (' + passed + '/' + total + ')';
        if (!expectPass) bot.status = 'Đang kiểm tra lại…';
      }
      renderBotPanel(b, now());
    });
  }

  function renderBotPanel(b, t) {
    var bot = b.bot;
    var plan = bot.plan;
    if (!plan) return;
    var elapsedMs = Math.max(0, t - b.startedAt);
    var totalLines = plan.totalLines;
    var pct = 0;
    var line = 'Dòng 1 / ' + totalLines;
    if (bot.finished) {
      pct = 100;
      line = 'Dòng ' + totalLines + ' / ' + totalLines;
    } else {
      var passMs = Math.max(1, plan.passAtMs);
      pct = Math.min(99, Math.max(0, Math.floor((elapsedMs / passMs) * 100)));
      if (elapsedMs < plan.firstAtMs) {
        var ratioWrite = Math.max(0, Math.min(1, elapsedMs / Math.max(1, plan.firstAtMs)));
        var written = Math.max(1, Math.min(totalLines - 1, Math.ceil(totalLines * 0.7 * ratioWrite)));
        line = 'Dòng ' + written + ' / ' + totalLines;
      } else {
        line = 'Dòng ' + totalLines + ' / ' + totalLines;
      }
    }
    $('btl-opp-progress-label').textContent = 'Tiến độ ước tính: ' + pct + '%';
    $('btl-opp-progress-fill').style.width = pct + '%';
    $('btl-opp-line').textContent = line;
    renderOpponentMockEditor(written || totalLines, totalLines, bot.finished ? 'Hoàn thành' : (bot.judgePending || bot.judgePending2 ? 'Đang nộp' : 'ĐANG CODE'));
    if (!bot.finished) {
      var st = 'Đang soạn code…';
      if (bot.judgePending) st = 'Đang nộp bài…';
      else if (bot.judgePending2) st = 'Đang nộp lại…';
      else if (elapsedMs >= plan.firstAtMs && plan.hasError) st = 'Đang sửa lỗi…';
      bot.status = st;
    }
    $('btl-opp-status').textContent = bot.status;
    $('btl-opp-status').classList.toggle('btl-opp-status-pulse', !bot.finished);
    $('btl-opp-run').textContent = bot.hasRun;
    $('btl-opp-done').textContent = bot.doneText;
    $('btl-opp-activity').textContent = bot.activity;
  }

  function battlePlayerProgress() {
    if (!btl) return;
    var p = btl.player;
    var total = p.totalTests || 1;
    $('btl-player-progress-label').textContent = 'Tiến độ: ' + p.bestPassed + '/' + total + ' test';
    $('btl-player-progress-fill').style.width = Math.round(p.bestPassed / total * 100) + '%';
  }

  function battleRenderResult(res) {
    var el = $('btl-result');
    var tests = btl ? btl.problem.tests : [];
    res = res || {};
    var v = res.verdict || 'error';
    var cls = v === 'accepted' ? 'is-correct' : (v === 'unavailable' || v === 'error' ? 'is-info' : 'is-wrong');
    el.className = 'arena-feedback ' + cls;
    var title = v === 'accepted' ? '✓ Accepted — Lời giải chính xác!' : '✗ ' + verdictLabel(v);
    var body = '';
    if (v === 'accepted') body = 'Tất cả ' + (res.total || tests.length) + ' test đều đạt. Bạn có thể chờ đối thủ hoặc xem kết quả trận đấu.';
    else if (v === 'wrong_answer') body = 'Đúng ' + (res.passed || 0) + '/' + (res.total || tests.length) + ' test. Kiểm tra lại thuật toán, kiểu dữ liệu và định dạng output.';
    else if (v === 'compilation_error') body = 'Chương trình chưa biên dịch được. Xem chi tiết lỗi biên dịch bên dưới.';
    else if (v === 'runtime_error') body = 'Chương trình lỗi khi chạy (truy cập ngoài mảng, chia 0, tràn…).';
    else if (v === 'time_limit_exceeded') body = 'Chương trình chạy quá giới hạn thời gian.';
    else body = res.message || 'Không chấm được bài.';
    var html = '<div class="arena-feedback-title">' + esc(title) + '</div><div class="arena-feedback-explain">' + esc(body) + '</div>';
    if (v === 'compilation_error') html += '<pre class="cs-code-box">' + esc(res.compileOutput || res.message || '') + '</pre>';
    el.innerHTML = html;
    el.classList.remove('hidden');
  }

  function battlePlayerRun() {
    if (!btl || btl.phase !== 'fight' || btl.ended || !btl.editor) return;
    var code = btl.editor.getValue();
    if (!code || !code.trim()) { A.toast('Hãy viết code trước khi chạy thử.', true); return; }
    var stdin = $('btl-stdin').value || '';
    var out = $('btl-runout');
    var myB = btl;
    $('btl-run').disabled = true;
    out.innerHTML = '<span class="warn">Đang biên dịch…</span>';
    window.ArenaJudge.run(code, stdin, function (phase) {
      if (!btl || btl !== myB) return;
      if (phase === 'running') out.innerHTML = '<span class="warn">Đang chạy chương trình…</span>';
    }).then(function (r) {
      if (!btl || btl !== myB) return;
      $('btl-run').disabled = false;
      var html = '';
      if (r.status === 'success') {
        html = '<div><span class="ok">✓ Chạy xong</span> · ' + esc(A.fmtMs(r.runMs || 0)) + (typeof r.exitCode === 'number' && r.exitCode !== 0 ? ' · exit code ' + r.exitCode : '') + '</div>' +
          '<div><b>Output:</b>\n' + esc(r.stdout || '(trống)') + (r.stderr ? '\n<b>stderr:</b>\n' + esc(r.stderr) : '') + '</div>';
      } else if (r.status === 'compilation_error') {
        html = '<div><span class="bad">✗ Lỗi biên dịch</span></div><pre class="cs-code-box">' + esc(r.compileOutput || r.message || '') + '</pre>';
      } else if (r.status === 'runtime_error') {
        html = '<div><span class="bad">✗ Lỗi khi chạy (Runtime Error)</span></div><div>' + esc(r.message || r.stderr || '') + '</div>';
      } else if (r.status === 'timeout') {
        html = '<div><span class="bad">✗ Quá thời gian chạy</span> ' + esc(r.message || '') + '</div>';
      } else {
        html = '<div><span class="bad">✗ ' + esc(r.message || 'Không chạy được') + '</span></div>';
      }
      out.innerHTML = html;
    }).catch(function (err) {
      if (!btl || btl !== myB) return;
      $('btl-run').disabled = false;
      out.innerHTML = '<span class="bad">✗ ' + esc((err && err.message) || 'Không kết nối được máy chấm.') + '</span>';
    });
  }

  function battlePlayerSubmit() {
    var b = btl;
    if (!b || b.phase !== 'fight' || b.ended || !b.editor) return;
    var p = b.player;
    if (p.submitting) return;
    if (now() < p.cooldownUntil) {
      A.toast('Chờ một chút trước khi nộp lại.', true);
      return;
    }
    var code = b.editor.getValue();
    if (!code || !code.trim()) { A.toast('Hãy viết code trước khi nộp bài.', true); return; }
    p.submitting = true;
    $('btl-submit').disabled = true;
    $('btl-submit').textContent = 'Đang chấm…';
    var el = $('btl-result');
    el.className = 'arena-feedback is-info';
    el.innerHTML = '<div class="arena-feedback-title">Đang chấm bài bằng trình biên dịch thật…</div>';
    el.classList.remove('hidden');

    var tests = b.problem.tests || [];
    window.ArenaJudge.judge(code, tests, { problemId: 'arena:' + b.problem.id, userId: IDENTITY, scope: 'arena_battle', includeHidden: true, matchMode: 'token_trim' }).then(function (res) {
      p.submitting = false;
      if (!btl || btl !== b || b.ended) return;
      $('btl-submit').disabled = false;
      $('btl-submit').textContent = '✓ Nộp bài & Chấm test';
      var v = res && res.verdict ? res.verdict : 'error';
      if (res && typeof res.total === 'number') p.totalTests = res.total;
      p.lastVerdict = v;
      if (res && typeof res.passed === 'number' && res.passed > p.bestPassed) p.bestPassed = Math.min(p.totalTests, res.passed);
      if (v === 'accepted') p.bestPassed = p.totalTests;
      battlePlayerProgress();
      battleRenderResult(res);
      if (v === 'accepted') {
        var at = now();
        p.accepted = true;
        p.finished = true;
        p.finishedAtAbs = at;
        p.finishedAtMs = Math.max(0, at - b.startedAt + p.wrongSubmissions * 1000);
        try { localStorage.removeItem(p.draftKey); } catch (e) { /* storage may be unavailable */ }
        Sound.complete();
        evaluateBattleWinner('player');
      } else {
        p.wrongSubmissions += 1;
        p.cooldownUntil = now() + 1200;
        Sound.warn();
      }
    }).catch(function (err) {
      p.submitting = false;
      if (!btl || btl !== b || b.ended) return;
      $('btl-submit').disabled = false;
      $('btl-submit').textContent = '✓ Nộp bài & Chấm test';
      el.className = 'arena-feedback is-info';
      el.innerHTML = '<div class="arena-feedback-title">Không chấm được bài</div><div class="arena-feedback-explain">' + esc((err && err.message) || 'Lỗi kết nối máy chấm.') + '</div>';
    });
  }

  function evaluateBattleWinner() {
    var b = btl;
    if (!b || b.ended || b.phase !== 'fight') return;
    var p = b.player;
    var bot = b.bot;
    if (p.accepted && bot.accepted) {
      if (p.finishedAtAbs <= bot.finishedAtAbs) endBattle('player', 'both');
      else endBattle('bot', 'both');
      return;
    }
    if (p.accepted) { endBattle('player', 'player-only'); return; }
    if (bot.accepted) { endBattle('bot', 'bot-only'); return; }
  }

  function resolveBattleTimeUp() {
    var b = btl;
    if (!b || b.ended) return;
    var p = b.player;
    var bot = b.bot;
    if (p.accepted && !bot.accepted) { endBattle('player', 'timeout'); return; }
    if (bot.accepted && !p.accepted) { endBattle('bot', 'timeout'); return; }
    if (p.accepted && bot.accepted) {
      if (p.finishedAtAbs <= bot.finishedAtAbs) endBattle('player', 'timeout');
      else endBattle('bot', 'timeout');
      return;
    }
    endBattle('draw', 'timeout');
  }

  function endBattle(result, reason) {
    var b = btl;
    if (!b || b.ended) return;
    b.ended = true;
    b.phase = 'ended';
    if (b.raf) { cancelAnimationFrame(b.raf); b.raf = 0; }
    (b.timers || []).forEach(function (id) { clearTimeout(id); });
    b.timers = [];
    if (b.editor) { try { b.editor.setReadOnly(true); } catch (e) { /* bỏ qua */ } }
    $('btl-countdown').classList.add('hidden');
    $('btl-submit').disabled = true;
    $('btl-run').disabled = true;
    $('btl-reset').disabled = true;
    $('btl-surrender').disabled = true;

    var rewards = CFG.battle.rewards[result === 'player' ? 'win' : result === 'bot' ? 'lose' : 'draw'];
    var elapsedMs = Math.max(0, Math.min(b.durSec * 1000, now() - b.startedAt));
    var p = b.player;
    var bot = b.bot;

    var card = $('btl-end-card');
    card.classList.remove('is-win', 'is-lose', 'is-draw');
    card.classList.add(result === 'player' ? 'is-win' : result === 'bot' ? 'is-lose' : 'is-draw');
    $('btl-end-title').textContent = result === 'player' ? 'VICTORY!' : result === 'bot' ? 'DEFEAT' : 'DRAW';

    var sub;
    if (result === 'player') {
      if (reason === 'surrender') sub = 'BẠN ĐÃ CHIẾN THẮNG — đối thủ đã đầu hàng.';
      else if (p.accepted && bot.accepted) sub = 'BẠN ĐÃ CHIẾN THẮNG — bạn hoàn thành lời giải đúng trước đối thủ.';
      else if (p.accepted) sub = 'BẠN ĐÃ CHIẾN THẮNG — bạn có lời giải đúng qua toàn bộ test.';
      else sub = 'BẠN ĐÃ CHIẾN THẮNG — đối thủ chưa hoàn thành lời giải đúng.';
    } else if (result === 'bot') {
      if (reason === 'surrender') sub = 'Bạn đã đầu hàng trận đấu. Hãy luyện tập và thử lại!';
      else sub = 'ĐỐI THỦ ĐÃ HOÀN THÀNH NHANH HƠN Hãy luyện tập và thử lại!';
    } else {
      sub = 'Cả hai chưa hoàn thành lời giải đúng trong thời gian quy định.';
    }
    $('btl-end-sub').textContent = sub;

    var rewardsHtml = '<span class="arena-reward-chip">+' + rewards.xp + ' XP</span>' +
      '<span class="arena-reward-chip is-purple">+' + rewards.arenaPoints + ' ARENA POINTS</span>';
    if (result === 'bot') rewardsHtml += '<span class="arena-reward-chip">Động viên</span>';
    $('btl-end-rewards').innerHTML = rewardsHtml;

    var statBits = [
      ['Thời gian trận', A.fmtTime(elapsedMs / 1000) + ' / ' + A.fmtTime(b.durSec)],
      ['Kết quả của bạn', p.accepted ? 'Accepted · ' + A.fmtMs(p.finishedAtMs) : (verdictLabel(p.lastVerdict || 'wrong_answer') + ' · ' + p.bestPassed + '/' + p.totalTests + ' test')],
      ['Đối thủ (' + bot.name + ')', bot.accepted ? 'Accepted · ' + A.fmtMs(bot.finishedAtMs) : 'Chưa hoàn thành'],
      ['Đề bài', b.problem.title]
    ];
    var statsHtml = '';
    statBits.forEach(function (pair) {
      statsHtml += '<div class="arena-end-stat"><span>' + esc(pair[0]) + '</span><b>' + esc(pair[1]) + '</b></div>';
    });
    $('btl-end-stats').innerHTML = statsHtml;

    if (!IS_GUEST) {
      A.profile.update(IDENTITY, function (pr) {
        pr.xp += rewards.xp;
        pr.arenaPoints += rewards.arenaPoints;
        pr.stats.matchesPlayed += 1;
        if (result === 'player') {
          pr.stats.wins += 1;
          if (p.accepted && p.finishedAtMs > 0) {
            if (!pr.stats.bestSolveMs || p.finishedAtMs < pr.stats.bestSolveMs) pr.stats.bestSolveMs = p.finishedAtMs;
          }
        } else if (result === 'bot') pr.stats.losses += 1;
        else pr.stats.draws += 1;
        A.profile.pushRecent(pr, 'recentBattle', b.problem.id, 20);
        A.profile.pushHistory(pr, {
          type: 'battle', result: result, opponent: bot.name, difficulty: b.diff, durationSec: b.durSec,
          playerMs: p.accepted ? p.finishedAtMs : 0, botMs: bot.accepted ? bot.finishedAtMs : 0,
          problemId: b.problem.id, at: Date.now()
        });
      });
      syncArenaRun('battle', rewards.arenaPoints, rewards.xp, rewards.arenaPoints, result === 'player', { difficulty: b.diff, problemId: b.problem.id });
    }

    $('btl-end').classList.remove('hidden');
    if (result === 'player') { Sound.win(); A.launchConfetti(150, 160); }
    else if (result === 'bot') Sound.lose();
    renderLobby();
  }

  function initBattleEvents() {
    $('btl-ready').addEventListener('click', function () { Sound.click(); beginBattleCountdown(); });
    $('btl-intro-back').addEventListener('click', function () {
      Sound.click();
      stopBattle();
      renderLobby();
      showView('view-lobby');
    });
    $('btl-run').addEventListener('click', function () { Sound.click(); battlePlayerRun(); });
    $('btl-submit').addEventListener('click', function () { Sound.click(); battlePlayerSubmit(); });
    $('btl-reset').addEventListener('click', function () {
      var b = btl;
      if (!b || b.ended || !b.editor || b.phase !== 'fight') return;
      b.editor.setValue(b.initialCode || '');
      $('btl-runout').innerHTML = '';
      Sound.click();
    });
    $('btl-surrender').addEventListener('click', function () {
      var b = btl;
      if (!b || b.phase !== 'fight' || b.ended) return;
      if (!window.confirm('Bạn có chắc muốn đầu hàng? Trận đấu sẽ được tính là thua.')) return;
      Sound.click();
      endBattle('bot', 'surrender');
    });
    $('btl-rematch').addEventListener('click', function () {
      Sound.click();
      var diff = btl ? btl.diff : battleSetup.diff;
      var dur = btl ? btl.durSec : battleSetup.dur;
      startBattle(diff, dur);
    });
    $('btl-home').addEventListener('click', function () {
      Sound.click();
      stopBattle();
      renderLobby();
      showView('view-lobby');
    });
  }

  /* ======================================================================
     KHỞI TẠO
     ====================================================================== */
  function stopAll() {
    stopSurvival();
    stopChallenge();
    stopBattle();
  }

  function renderOpponentMockEditor(currentLine, totalLines, badgeText) {
    var host = $('btl-mock-editor');
    if (!host) return;
    var count = Math.max(12, Math.min(24, Number(totalLines) || 14));
    var active = Math.max(1, Math.min(count, Number(currentLine) || 1));
    var widths = [42, 64, 0, 38, 56, 72, 48, 60, 78, 44, 52, 66, 36, 58, 70, 46, 54, 62, 40, 68, 50, 60, 34, 48];
    var html = '';
    for (var i = 1; i <= count; i++) {
      var isActive = i === active;
      var w = widths[(i - 1) % widths.length];
      var isWritten = i <= active;
      var cls = 'btl-mock-line' + (isActive ? ' is-active' : '') + (isWritten ? ' is-written' : '');
      var ln = i < 10 ? '0' + i : '' + i;
      html += '<div class="' + cls + '">';
      html += '<span class="btl-mock-ln">' + ln + '</span>';
      html += '<span class="btl-mock-code">';
      if (w > 0 && isWritten) {
        html += '<span class="btl-mock-bar" style="width:' + w + '%"></span>';
      }
      if (isActive) {
        html += '<span class="btl-mock-cursor" aria-hidden="true"></span>';
        html += '<span class="btl-mock-tag">← ' + esc(badgeText || 'ĐANG CODE') + '</span>';
      }
      html += '</span></div>';
    }
    host.innerHTML = html;
  }

  function initBattleUiEnhancements() {
    var toggle = $('btl-problem-toggle');
    var probWrap = document.querySelector('.btl-problem-top');
    if (toggle && probWrap) {
      toggle.addEventListener('click', function () {
        var collapsed = probWrap.classList.toggle('is-collapsed');
        toggle.textContent = collapsed ? 'Mở rộng' : 'Thu gọn';
        toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      });
    }
    var split = $('btl-split');
    var tabs = document.querySelectorAll('.btl-mobile-tab');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-btl-tab');
        if (split && target) split.setAttribute('data-active-tab', target);
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      });
    });
  }

  function init() {
    A.shell.init(USER);
    initLobbyEvents();
    initSurvivalEvents();
    initChallengeEvents();
    initBattleEvents();
    initBattleUiEnhancements();
    updateBattleSetupUi();
    renderLobby();
    if (!IS_GUEST && (!window.AuthService || !window.AuthService.hasBackend || window.AuthService.hasBackend())) {
      fetch('/api/progress/me', { cache: 'no-store', credentials: 'same-origin' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (d && d.ok && d.progress) {
            A.profile.update(IDENTITY, function (pr) {
              pr.xp = Math.max(pr.xp || 0, Number(d.progress.xp || 0));
              pr.arenaPoints = Math.max(pr.arenaPoints || 0, Number(d.progress.arenaPoints || 0));
            });
            renderLobby();
          }
        })
        .catch(function () {});
    }
    showView('view-lobby');
    window.ArenaJudge.detect().then(function () {
      $('arena-provider').textContent = 'Máy chấm: ' + window.ArenaJudge.providerLabel();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
