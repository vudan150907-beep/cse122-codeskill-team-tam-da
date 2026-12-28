/* ==========================================================================
   CodeSkill · Đấu trường C++ — Lõi dùng chung:
   tiện ích, hồ sơ người chơi (có sao lưu dữ liệu Quiz cũ), âm thanh Web Audio,
   confetti, toast và shell header.
   ========================================================================== */
window.CodeskillArena = (function () {
  'use strict';

  var CFG = window.ARENA_CONFIG;

  function $(id) { return document.getElementById(id); }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffle(list) {
    var arr = list.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function pickRandom(list, count) { return shuffle(list).slice(0, count); }

  function clampInt(v, min, max) {
    var n = Number(v);
    if (!isFinite(n)) return min || 0;
    n = Math.floor(n);
    if (typeof min === 'number' && n < min) n = min;
    if (typeof max === 'number' && n > max) n = max;
    return n;
  }

  function normText(text) {
    text = String(text == null ? '' : text).replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    var lines = text.split('\n').map(function (ln) { return ln.replace(/[ \t]+$/g, ''); });
    while (lines.length && lines[lines.length - 1] === '') lines.pop();
    return lines.join('\n');
  }

  function fmtTime(totalSec) {
    var s = Math.max(0, Math.round(Number(totalSec) || 0));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function fmtMs(ms) {
    ms = Math.max(0, Number(ms) || 0);
    if (ms < 1000) return ms + ' ms';
    return (ms / 1000).toFixed(2) + ' s';
  }

  function fmtDur(ms) {
    var s = Math.max(0, Math.round((Number(ms) || 0) / 1000));
    if (s < 60) return s + ' giây';
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ' phút ' + (r < 10 ? '0' : '') + r + ' giây';
  }

  function dateLabel(ts) {
    try {
      var d = new Date(ts);
      var p = function (n) { return (n < 10 ? '0' : '') + n; };
      return p(d.getDate()) + '/' + p(d.getMonth() + 1) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    } catch (e) { return ''; }
  }

  function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); return true; } catch (e) { return false; }
  }
  function storageJson(key) {
    var raw = storageGet(key);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }

  var memSound = null;
  function soundEnabled() {
    if (memSound === null) {
      var raw = storageGet(CFG.storage.sound);
      memSound = raw !== '0';
    }
    return memSound;
  }
  function setSoundEnabled(on) {
    memSound = !!on;
    storageSet(CFG.storage.sound, memSound ? '1' : '0');
    syncSoundButtons();
  }

  /* ---------------- Âm thanh: giữ nguyên 4 âm gốc của Quiz cũ ---------------- */
  var audioCtx = null;
  function ensureAudio() {
    try {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (e) { return null; }
  }
  function tone(freq, dur, type, vol, delay) {
    if (!soundEnabled()) return;
    try {
      var ctx = ensureAudio();
      if (!ctx) return;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      var t0 = ctx.currentTime + (delay || 0);
      osc.type = type || 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol || 0.06, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch (e) { /* âm thanh lỗi không được làm hỏng trò chơi */ }
  }
  var Sound = {
    correct: function (streak) {
      var base = Math.min(520 + (streak || 0) * 45, 920);
      tone(base, 0.12, 'triangle', 0.09, 0);
      tone(base * 1.25, 0.18, 'triangle', 0.08, 0.08);
    },
    wrong: function () {
      tone(220, 0.16, 'sawtooth', 0.06, 0);
      tone(175, 0.22, 'sawtooth', 0.05, 0.09);
    },
    click: function () { tone(640, 0.05, 'sine', 0.04, 0); },
    win: function () {
      [523, 659, 784, 1046].forEach(function (f, i) { tone(f, 0.22, 'triangle', 0.08, i * 0.09); });
    },
    lose: function () {
      [392, 330, 262].forEach(function (f, i) { tone(f, 0.2, 'triangle', 0.06, i * 0.13); });
    },
    complete: function () {
      [659, 880, 1046].forEach(function (f, i) { tone(f, 0.16, 'triangle', 0.07, i * 0.07); });
    },
    combo: function () {
      tone(880, 0.07, 'triangle', 0.06, 0);
      tone(1320, 0.1, 'triangle', 0.06, 0.055);
    },
    tick: function () { tone(880, 0.035, 'square', 0.025, 0); },
    warn: function () { tone(760, 0.06, 'sine', 0.04, 0); },
    start: function () {
      [392, 523, 659].forEach(function (f, i) { tone(f, 0.12, 'triangle', 0.06, i * 0.06); });
    },
    countdown: function () { tone(520, 0.1, 'sine', 0.06, 0); },
    go: function () { tone(880, 0.22, 'triangle', 0.08, 0); },
    isEnabled: soundEnabled,
    setEnabled: setSoundEnabled,
    toggle: function () { setSoundEnabled(!soundEnabled()); return soundEnabled(); }
  };

  function syncSoundButtons() {
    var btns = document.querySelectorAll('[data-sound-toggle]');
    for (var i = 0; i < btns.length; i++) {
      var on = soundEnabled();
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      btns[i].classList.toggle('is-muted', !on);
      btns[i].setAttribute('title', on ? 'Âm thanh: BẬT (bấm để tắt)' : 'Âm thanh: TẮT (bấm để bật)');
      var lbl = btns[i].querySelector('[data-sound-label]');
      if (lbl) lbl.textContent = on ? 'Âm thanh: Bật' : 'Âm thanh: Tắt';
    }
  }
  function bindSoundToggle(el) {
    if (!el || el._arenaSoundBound) return;
    el._arenaSoundBound = true;
    el.addEventListener('click', function () {
      var on = Sound.toggle();
      if (on) Sound.click();
    });
    syncSoundButtons();
  }

  /* ---------------- Toast ---------------- */
  var toastTimer = null;
  var toastHideTimer = null;
  function toast(message, isError) {
    var el = $('toast');
    var txt = $('toastText');
    if (!el || !txt) return;
    window.clearTimeout(toastTimer);
    window.clearTimeout(toastHideTimer);
    txt.textContent = message;
    el.classList.remove('is-error', 'is-leaving');
    if (isError) el.classList.add('is-error');
    el.hidden = false;
    toastTimer = window.setTimeout(function () {
      el.classList.add('is-leaving');
      toastHideTimer = window.setTimeout(function () {
        el.hidden = true;
        el.classList.remove('is-leaving', 'is-error');
      }, 230);
    }, 2600);
  }

  /* ---------------- Confetti ---------------- */
  var confettiBusy = false;
  function launchConfetti(count, frames) {
    var canvas = $('confetti-canvas');
    if (!canvas || confettiBusy) return;
    confettiBusy = true;
    var ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    var colors = ['#7dff5a', '#2ee6a6', '#f5b942', '#56ccf2', '#ffffff'];
    var piecesCount = count || 110;
    var maxFrames = frames || 130;
    var pieces = [];
    for (var i = 0; i < piecesCount; i++) {
      pieces.push({
        x: canvas.width * 0.5 + (Math.random() - 0.5) * 260,
        y: canvas.height * 0.35,
        vx: (Math.random() - 0.5) * 12,
        vy: -Math.random() * 11 - 4,
        size: Math.random() * 7 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        vr: (Math.random() - 0.5) * 12
      });
    }
    var frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.28; p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });
      frame += 1;
      if (frame < maxFrames) {
        window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiBusy = false;
      }
    }
    window.requestAnimationFrame(tick);
  }

  /* ---------------- Hồ sơ Đấu trường (lưu theo tài khoản) ---------------- */
  function userKey(identity) {
    return String(identity || 'user').trim().toLowerCase();
  }

  function hashSig(text) {
    var h = 2166136261;
    for (var i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return ('00000000' + h.toString(16)).slice(-8);
  }

  function defaultProfile() {
    return {
      v: 1,
      xp: 0,
      arenaPoints: 0,
      stats: {
        matchesPlayed: 0, wins: 0, losses: 0, draws: 0,
        correctAnswers: 0, wrongAnswers: 0, maxCombo: 0,
        bestCompletionMs: 0, bestSolveMs: 0, challengesCompleted: 0,
        survivalRuns: 0, survivalBestScore: 0, survivalBestStreak: 0,
        challengeRuns: 0, challengeBestScore: 0, perfectSurvivalRuns: 0
      },
      recentMcq: [], recentCoding: [], recentDebug: [], recentOrdering: [], recentBattle: [],
      history: [],
      migratedFromLegacy: false,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
  }

  function sanitizeProfile(input) {
    var base = defaultProfile();
    if (!input || typeof input !== 'object') return base;
    base.xp = clampInt(input.xp, 0, 100000000);
    base.arenaPoints = clampInt(input.arenaPoints, 0, 100000000);
    var s = input.stats && typeof input.stats === 'object' ? input.stats : {};
    Object.keys(base.stats).forEach(function (k) { base.stats[k] = clampInt(s[k], 0, 100000000); });
    var lists = { recentMcq: 60, recentCoding: 30, recentDebug: 30, recentOrdering: 30, recentBattle: 20 };
    Object.keys(lists).forEach(function (k) {
      if (Array.isArray(input[k])) {
        base[k] = input[k].filter(function (x) { return typeof x === 'string'; }).slice(-lists[k]);
      }
    });
    if (Array.isArray(input.history)) {
      base.history = input.history.filter(function (x) { return x && typeof x === 'object'; }).slice(-25);
    }
    base.migratedFromLegacy = !!input.migratedFromLegacy;
    base.createdAt = clampInt(input.createdAt, 0, 9999999999999) || base.createdAt;
    base.updatedAt = clampInt(input.updatedAt, 0, 9999999999999) || base.updatedAt;
    return base;
  }

  function profileKey(identity) { return CFG.storage.prefixProfile + userKey(identity); }
  function legacyQuizKey(identity) { return CFG.storage.legacyQuizPrefix + userKey(identity); }
  function legacyCppKey(identity) { return CFG.storage.legacyCppPrefix + userKey(identity); }

  function backupLegacyKey(key) {
    var raw = storageGet(key);
    if (raw === null) return null;
    var bkey = key + CFG.storage.backupSuffix;
    if (storageGet(bkey) === null) storageSet(bkey, raw);
    return raw;
  }

  var profileMem = {};
  function signProfile(p) {
    return hashSig('codeskill-arena-v1|' + JSON.stringify(p));
  }

  function loadProfile(identity) {
    var key = profileKey(identity);
    var raw = storageGet(key);
    var profile = null;
    if (raw) {
      var envelope = null;
      try { envelope = JSON.parse(raw); } catch (e) { envelope = null; }
      if (envelope && envelope.data && typeof envelope.data === 'object') {
        profile = sanitizeProfile(envelope.data);
        profile._integrity = envelope.sig === signProfile(envelope.data);
      } else {
        profile = sanitizeProfile(envelope);
        profile._integrity = false;
      }
    } else {
      var mem = profileMem[key];
      if (mem) return mem;
      profile = defaultProfile();
      var legacyRaw = backupLegacyKey(legacyQuizKey(identity));
      if (legacyRaw) {
        try {
          var old = JSON.parse(legacyRaw) || {};
          profile.xp = clampInt(old.totalXp, 0, 100000000);
          profile.stats.survivalRuns = clampInt(old.runs, 0, 100000000);
          profile.stats.survivalBestStreak = clampInt(old.bestStreak, 0, 100000000);
          profile.stats.maxCombo = clampInt(old.bestStreak, 0, 100000000);
          profile.migratedFromLegacy = true;
        } catch (e) { /* dữ liệu cũ hỏng — bỏ qua, vẫn giữ bản sao lưu */ }
      }
      profile._integrity = true;
      saveProfile(identity, profile);
    }
    profileMem[key] = profile;
    return profile;
  }

  function saveProfile(identity, profile) {
    var key = profileKey(identity);
    var clean = sanitizeProfile(profile);
    clean.updatedAt = Date.now();
    var payload = JSON.stringify({ v: 1, sig: signProfile(clean), data: clean });
    if (!storageSet(key, payload)) {
      clean._integrity = false;
      profileMem[key] = clean;
    } else {
      clean._integrity = true;
      profileMem[key] = clean;
    }
    return clean;
  }

  function updateProfile(identity, mutator) {
    var p = loadProfile(identity);
    try { mutator(p); } catch (e) { /* bỏ qua lỗi mutator */ }
    return saveProfile(identity, p);
  }

  function rankFor(points) {
    var ranks = CFG.ranks;
    var cur = ranks[0];
    for (var i = 0; i < ranks.length; i++) {
      if ((Number(points) || 0) >= ranks[i].min) cur = ranks[i];
    }
    return cur;
  }
  function nextRankFor(points) {
    var ranks = CFG.ranks;
    for (var i = 0; i < ranks.length; i++) {
      if ((Number(points) || 0) < ranks[i].min) return ranks[i];
    }
    return null;
  }

  function pushRecent(profile, field, id, limit) {
    if (!Array.isArray(profile[field])) profile[field] = [];
    profile[field].push(id);
    while (profile[field].length > limit) profile[field].shift();
  }
  function pushHistory(profile, entry) {
    if (!Array.isArray(profile.history)) profile.history = [];
    profile.history.push(entry);
    while (profile.history.length > 25) profile.history.shift();
  }

  /* ---------------- Tiến độ Bài tập C++ ---------------- */
  function defaultCppProgress() {
    return { v: 1, solved: {}, attempts: {}, drafts: {}, xp: 0, updatedAt: Date.now() };
  }
  function cppKey(identity) { return CFG.storage.prefixCpp + userKey(identity); }
  function loadCppProgress(identity) {
    backupLegacyKey(legacyCppKey(identity));
    var raw = storageGet(cppKey(identity));
    var p = defaultCppProgress();
    if (raw) {
      try {
        var parsed = JSON.parse(raw) || {};
        p.solved = parsed.solved && typeof parsed.solved === 'object' ? parsed.solved : {};
        p.attempts = parsed.attempts && typeof parsed.attempts === 'object' ? parsed.attempts : {};
        p.drafts = parsed.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {};
        p.xp = clampInt(parsed.xp, 0, 100000000);
        p.updatedAt = clampInt(parsed.updatedAt, 0, 9999999999999);
      } catch (e) { /* dữ liệu hỏng — dùng mặc định */ }
    }
    return p;
  }
  function saveCppProgress(identity, p) {
    p.updatedAt = Date.now();
    storageSet(cppKey(identity), JSON.stringify(p));
    return p;
  }

  /* ---------------- Shell header ---------------- */
  function initialsOf(name) {
    var parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  function initShell(user) {
    var ROLE_LABELS = (window.CSValidation && window.CSValidation.ROLE_LABELS) || {};
    var roleText = ROLE_LABELS[user.role] || user.role;
    if ($('userName')) $('userName').textContent = user.name || user.identity;
    if ($('userRole')) $('userRole').textContent = roleText;
    if ($('userInitials')) $('userInitials').textContent = initialsOf(user.name || user.identity);
    if ($('userChip')) $('userChip').title = (user.identity || '') + ' · ' + roleText;
    var logout = $('logoutBtn');
    if (logout) {
      logout.addEventListener('click', function () {
        var go = function () { window.location.replace('login.html'); };
        if (window.AuthService) Promise.resolve(window.AuthService.logout()).then(go, go);
        else go();
      });
    }
    var headEl = $('homeHead');
    function onScroll() { if (headEl) headEl.classList.toggle('scrolled', window.scrollY > 8); }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    var burger = $('navBurger');
    var nav = $('homeNav');
    if (burger && nav) {
      burger.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var open = !nav.classList.contains('open');
        nav.classList.toggle('open', open);
        burger.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('click', function (ev) {
        if (!nav.classList.contains('open')) return;
        if (ev.target.closest && (ev.target.closest('#homeNav') || ev.target.closest('#navBurger'))) return;
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    }
    var soundBtns = document.querySelectorAll('[data-sound-toggle]');
    for (var i = 0; i < soundBtns.length; i++) bindSoundToggle(soundBtns[i]);
    syncSoundButtons();
  }

  function debounce(fn, ms) {
    var t = null;
    return function () {
      var self = this;
      var args = arguments;
      window.clearTimeout(t);
      t = window.setTimeout(function () { fn.apply(self, args); }, ms);
    };
  }

  return {
    CFG: CFG,
    $: $,
    esc: esc,
    shuffle: shuffle,
    pickRandom: pickRandom,
    clampInt: clampInt,
    normText: normText,
    fmtTime: fmtTime,
    fmtMs: fmtMs,
    fmtDur: fmtDur,
    dateLabel: dateLabel,
    debounce: debounce,
    Sound: Sound,
    syncSoundButtons: syncSoundButtons,
    bindSoundToggle: bindSoundToggle,
    toast: toast,
    launchConfetti: launchConfetti,
    profile: {
      load: loadProfile,
      save: saveProfile,
      update: updateProfile,
      rankFor: rankFor,
      nextRankFor: nextRankFor,
      pushRecent: pushRecent,
      pushHistory: pushHistory,
      userKey: userKey
    },
    cpp: {
      load: loadCppProgress,
      save: saveCppProgress
    },
    shell: { init: initShell }
  };
})();
