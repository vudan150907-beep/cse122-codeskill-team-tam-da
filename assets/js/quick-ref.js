/* ============================================================
   CodeSkill — Tra cứu nhanh (nhúng trong trang chủ)
   18 ví dụ C++ · 6 nhóm · tìm kiếm · lọc · sao chép · đánh nhớ
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Dữ liệu dùng chung (assets/js/quick-ref-data.js) ---------- */
  var DATA = window.CodeSkillQuickRefData || { groups: [], cards: [] };
  var GROUPS = DATA.groups;
  var CARDS = DATA.cards;

  var GROUP_BY_ID = {};
  GROUPS.forEach(function (g) { GROUP_BY_ID[g.id] = g; });

  /* ---------- Tiện ích ---------- */
  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function norm(s) {
    s = String(s || '').toLowerCase();
    if (s.normalize) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return s.replace(/đ/g, 'd').replace(/\s+/g, ' ').trim();
  }

  /* ---------- Tô màu cú pháp C++ ---------- */
  var KEYWORDS = {
    'if': 1, 'else': 1, 'switch': 1, 'case': 1, 'default': 1, 'break': 1, 'continue': 1,
    'return': 1, 'for': 1, 'while': 1, 'do': 1, 'using': 1, 'namespace': 1, 'const': 1,
    'static': 1, 'class': 1, 'struct': 1, 'public': 1, 'private': 1, 'true': 1, 'false': 1,
    'new': 1, 'delete': 1
  };
  var TYPES = {
    'int': 1, 'float': 1, 'double': 1, 'char': 1, 'bool': 1, 'void': 1, 'string': 1,
    'long': 1, 'short': 1, 'unsigned': 1, 'signed': 1, 'auto': 1
  };
  var BUILTINS = { 'cin': 1, 'cout': 1, 'cerr': 1, 'endl': 1, 'fixed': 1, 'boolalpha': 1, 'std': 1 };

  var TOKEN_RE = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(^[ \t]*#[^\n]*)|(\b\d+(?:\.\d+)?[fFlLuU]*\b)|([A-Za-z_]\w*)|(<<|>>|<=|>=|==|!=|&&|\|\||\+\+|--|\+=|-=|\*=|\/=|%=|->|::)|([{}()\[\];,])|([+\-*\/%=<>!&|^~?:.])|(\s+)|([\s\S])/gm;

  function highlightCpp(code) {
    var out = '';
    var m;
    TOKEN_RE.lastIndex = 0;
    while ((m = TOKEN_RE.exec(code)) !== null) {
      if (m[1]) {
        out += '<span class="qr-tok-com">' + escHtml(m[1]) + '</span>';
      } else if (m[2]) {
        out += '<span class="qr-tok-str">' + escHtml(m[2]) + '</span>';
      } else if (m[3]) {
        out += '<span class="qr-tok-pre">' + escHtml(m[3]) + '</span>';
      } else if (m[4]) {
        out += '<span class="qr-tok-num">' + escHtml(m[4]) + '</span>';
      } else if (m[5]) {
        var w = m[5];
        var cls;
        if (KEYWORDS[w]) cls = 'qr-tok-kw';
        else if (TYPES[w]) cls = 'qr-tok-type';
        else if (BUILTINS[w]) cls = 'qr-tok-bi';
        else if (/^\s*\(/.test(code.slice(TOKEN_RE.lastIndex))) cls = 'qr-tok-fn';
        else cls = 'qr-tok-var';
        out += '<span class="' + cls + '">' + escHtml(w) + '</span>';
      } else if (m[6]) {
        out += '<span class="qr-tok-op">' + escHtml(m[6]) + '</span>';
      } else if (m[7]) {
        out += '<span class="qr-tok-brk">' + escHtml(m[7]) + '</span>';
      } else if (m[8]) {
        out += '<span class="qr-tok-op">' + escHtml(m[8]) + '</span>';
      } else {
        out += escHtml(m[0]);
      }
    }
    return out;
  }

  /* ---------- Biểu tượng ---------- */
  var ICON_CHEV = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';
  var ICON_COPY = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"></rect><path d="M5 15V5a2 2 0 0 1 2-2h10"></path></svg>';

  function starSvg(saved) {
    return '<svg width="13" height="13" viewBox="0 0 24 24" fill="' + (saved ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2.5 15.1 8.8 22 9.8 17 14.6 18.2 21.5 12 18.2 5.8 21.5 7 14.6 2 9.8 8.9 8.8 12 2.5"></polygon></svg>';
  }

  /* ---------- Lưu trạng thái Đánh nhớ theo người dùng ---------- */
  var STORAGE_KEY = 'baitaplon.codeskill.quickref.v1';

  function currentUserKey() {
    try {
      var session = window.AuthService && window.AuthService.getSession();
      if (session && session.user) {
        return String(session.user.identity || session.user.name || 'anonymous');
      }
    } catch (err) { /* bỏ qua, dùng khóa ẩn danh */ }
    return 'anonymous';
  }

  function readStore() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var data = raw ? JSON.parse(raw) : null;
      if (data && typeof data === 'object' && data.users && typeof data.users === 'object') return data;
    } catch (err) { /* dữ liệu hỏng hoặc bị chặn */ }
    return { users: {} };
  }

  function loadSaved() {
    var data = readStore();
    var user = data.users[currentUserKey()];
    var rawSaved = user && user.saved && typeof user.saved === 'object' ? user.saved : {};
    var map = {};
    Object.keys(rawSaved).forEach(function (id) {
      if (byId[id]) map[id] = rawSaved[id];
    });
    return map;
  }

  function persistSaved(map) {
    var data = readStore();
    var key = currentUserKey();
    var out = {};
    Object.keys(map).forEach(function (id) { out[id] = map[id]; });
    data.users[key] = { saved: out };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (err) {
      return false;
    }
  }

  /* ---------- DOM ---------- */
  var gridEl = document.getElementById('qrGrid');
  var chipsEl = document.getElementById('qrChips');
  var searchEl = document.getElementById('qrSearch');
  var clearEl = document.getElementById('qrSearchClear');
  var countEl = document.getElementById('qrCount');
  var savedEl = document.getElementById('qrSaved');
  var emptyEl = document.getElementById('qrEmpty');
  if (!gridEl || !chipsEl || !searchEl) return;

  /* ---------- Chuẩn bị dữ liệu ---------- */
  var byId = {};
  var cardsByGroup = {};
  GROUPS.forEach(function (g) { cardsByGroup[g.id] = []; });

  CARDS.forEach(function (c) {
    var g = GROUP_BY_ID[c.group];
    c._hay = norm([
      c.title, c.desc, c.keywords.join(' '), c.code, c.explain,
      g.chip, g.tag, g.heading
    ].join(' '));
    byId[c.id] = c;
    cardsByGroup[c.group].push(c);
  });

  var state = {
    query: '',
    group: 'all',
    saved: {}
  };
  state.saved = loadSaved();

  /* ---------- Toast dùng chung với trang chủ ---------- */
  var toast = document.getElementById('toast');
  var toastText = document.getElementById('toastText');
  var toastTimer = 0;
  var toastHideTimer = 0;

  function showToast(message, isError) {
    if (!toast || !toastText) return;
    window.clearTimeout(toastTimer);
    window.clearTimeout(toastHideTimer);
    toast.classList.remove('is-leaving');
    toast.classList.toggle('is-error', !!isError);
    toastText.textContent = message;
    toast.hidden = false;
    toastTimer = window.setTimeout(function () {
      toast.classList.add('is-leaving');
      toastHideTimer = window.setTimeout(function () {
        toast.hidden = true;
        toast.classList.remove('is-leaving');
        toast.classList.remove('is-error');
      }, 230);
    }, 2600);
  }

  /* ---------- Dựng thẻ ---------- */
  function demoHtml(lines) {
    return lines.map(function (line) {
      if (typeof line === 'string') {
        return '<div class="qr-demo-line">' + escHtml(line) + '</div>';
      }
      return '<div class="qr-demo-line">' + escHtml(line.prompt) + '<span class="qr-demo-in">' + escHtml(line.input) + '</span></div>';
    }).join('');
  }

  function saveButtonHtml(id, saved) {
    return '<button class="qr-save' + (saved ? ' is-saved' : '') + '" type="button" data-save="' + id + '"'
      + ' aria-pressed="' + (saved ? 'true' : 'false') + '"'
      + ' title="' + (saved ? 'Bỏ đánh nhớ ví dụ này' : 'Đánh nhớ ví dụ này') + '">'
      + starSvg(saved)
      + '<span class="qr-save-label">' + (saved ? 'Đã nhớ' : 'Đánh nhớ') + '</span>'
      + '</button>';
  }

  function cardHtml(c) {
    var g = GROUP_BY_ID[c.group];
    var detailId = 'qr-detail-' + c.id;
    var saved = !!state.saved[c.id];
    return '<article class="qr-card qr-group-' + g.id + '" data-id="' + c.id + '" data-group="' + g.id + '">'
      + '<div class="qr-card-top">'
      + '<h4 class="qr-card-title">' + escHtml(c.title) + '</h4>'
      + '<span class="qr-card-tag">' + escHtml(g.tag) + '</span>'
      + '</div>'
      + '<p class="qr-card-desc">' + escHtml(c.desc) + '</p>'
      + '<div class="qr-actions">'
      + '<button class="qr-more" type="button" aria-expanded="false" aria-controls="' + detailId + '">'
      + '<span class="qr-more-ico" aria-hidden="true">' + ICON_CHEV + '</span>'
      + '<span class="qr-more-label">Ví dụ &amp; demo</span>'
      + '</button>'
      + saveButtonHtml(c.id, saved)
      + '</div>'
      + '<div class="qr-detail" id="' + detailId + '" aria-hidden="true">'
      + '<div class="qr-detail-inner">'
      + '<div class="qr-detail-body">'
      + '<div class="qr-code">'
      + '<div class="qr-code-bar">'
      + '<span class="qr-code-lang">C++</span>'
      + '<button class="qr-copy" type="button" data-copy="' + c.id + '" aria-label="Sao chép mã C++ của ' + escHtml(c.title) + '">'
      + ICON_COPY + '<span class="qr-copy-label">Sao chép</span>'
      + '</button>'
      + '</div>'
      + '<pre><code>' + highlightCpp(c.code) + '</code></pre>'
      + '</div>'
      + '<div class="qr-demo">'
      + '<div class="qr-demo-bar">'
      + '<span class="qr-demo-dot" aria-hidden="true"></span>'
      + '<span>Kết quả mô phỏng</span>'
      + '<span class="qr-demo-note">minh họa</span>'
      + '</div>'
      + '<div class="qr-demo-body">' + demoHtml(c.demo) + '</div>'
      + '</div>'
      + '<p class="qr-explain"><strong>Giải thích:</strong> ' + escHtml(c.explain) + '</p>'
      + '</div>'
      + '</div>'
      + '</div>'
      + '</article>';
  }

  function chipHtml(g) {
    var active = state.group === g.id;
    return '<button class="qr-chip qr-group-' + g.id + (active ? ' is-active' : '') + '" type="button"'
      + ' data-group="' + g.id + '" aria-pressed="' + (active ? 'true' : 'false') + '">'
      + escHtml(g.chip) + '</button>';
  }

  function syncChips() {
    var chips = chipsEl.querySelectorAll('.qr-chip');
    Array.prototype.forEach.call(chips, function (chip) {
      var active = chip.getAttribute('data-group') === state.group;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function syncClear() {
    if (clearEl) clearEl.hidden = searchEl.value.length === 0;
  }

  function syncSavedCount() {
    if (!savedEl) return;
    savedEl.textContent = 'Đã nhớ ' + Object.keys(state.saved).length + '/' + CARDS.length;
  }

  function matches(card, terms) {
    for (var i = 0; i < terms.length; i++) {
      if (card._hay.indexOf(terms[i]) === -1) return false;
    }
    return true;
  }

  function renderEmpty() {
    if (!emptyEl) return;
    var q = state.query.trim();
    var groupLabel = GROUP_BY_ID[state.group].chip;
    var detail = '';
    if (q && state.group !== 'all') {
      detail = ' cho “' + escHtml(q) + '” trong nhóm “' + escHtml(groupLabel) + '”';
    } else if (q) {
      detail = ' cho “' + escHtml(q) + '”';
    } else if (state.group !== 'all') {
      detail = ' trong nhóm “' + escHtml(groupLabel) + '”';
    }
    emptyEl.innerHTML = '<span class="qr-empty-title">Không tìm thấy ví dụ phù hợp</span>'
      + '<p>Không có kết quả' + detail + '. Hãy thử từ khóa khác hoặc xóa bộ lọc.</p>'
      + '<div class="qr-empty-actions"><button class="qr-reset" type="button">Xóa tìm kiếm &amp; hiện tất cả</button></div>';
  }

  function renderGrid() {
    var terms = norm(searchEl.value).split(' ').filter(function (t) { return !!t; });
    state.query = searchEl.value;

    var html = '';
    var visible = 0;

    GROUPS.forEach(function (g) {
      if (g.id === 'all') return;
      if (state.group !== 'all' && state.group !== g.id) return;
      var items = cardsByGroup[g.id].filter(function (c) { return matches(c, terms); });
      if (!items.length) return;
      visible += items.length;
      html += '<div class="qr-group-head qr-group-' + g.id + '" data-group-head="' + g.id + '">'
        + '<h3 class="qr-group-title">' + escHtml(g.heading) + '</h3>'
        + '<span class="qr-group-count">' + items.length + ' ví dụ</span>'
        + '</div>';
      items.forEach(function (c) { html += cardHtml(c); });
    });

    gridEl.innerHTML = html;
    if (countEl) countEl.textContent = visible + '/' + CARDS.length + ' ví dụ';

    if (visible === 0) {
      gridEl.hidden = true;
      renderEmpty();
      if (emptyEl) emptyEl.hidden = false;
    } else {
      if (emptyEl) {
        emptyEl.hidden = true;
        emptyEl.innerHTML = '';
      }
      gridEl.hidden = false;
    }
    syncSavedCount();
  }

  /* ---------- Sao chép mã C++ ---------- */
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.className = 'qr-copy-helper';
    ta.value = text;
    ta.setAttribute('readonly', '');
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function setCopyFeedback(btn, ok) {
    var label = btn.querySelector('.qr-copy-label');
    btn.classList.remove('is-ok', 'is-fail');
    btn.classList.add(ok ? 'is-ok' : 'is-fail');
    if (label) label.textContent = ok ? 'Đã chép ✓' : 'Lỗi chép';
    window.clearTimeout(btn._qrTimer);
    btn._qrTimer = window.setTimeout(function () {
      btn.classList.remove('is-ok', 'is-fail');
      if (label) label.textContent = 'Sao chép';
    }, 1800);
  }

  function copyCode(id, btn) {
    var item = byId[id];
    if (!item) return;
    var code = item.code;

    function finish(ok) {
      setCopyFeedback(btn, ok);
      if (ok) {
        showToast('Đã sao chép mã C++ của “' + item.title + '”.', false);
      } else {
        showToast('Không thể sao chép tự động. Hãy bôi đen mã và sao chép thủ công.', true);
      }
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        navigator.clipboard.writeText(code).then(
          function () { finish(true); },
          function () { finish(legacyCopy(code)); }
        );
      } catch (err) {
        finish(legacyCopy(code));
      }
    } else {
      finish(legacyCopy(code));
    }
  }

  /* ---------- Đánh nhớ ---------- */
  function applySaveButton(btn, saved) {
    btn.classList.toggle('is-saved', saved);
    btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
    btn.title = saved ? 'Bỏ đánh nhớ ví dụ này' : 'Đánh nhớ ví dụ này';
    btn.innerHTML = starSvg(saved) + '<span class="qr-save-label">' + (saved ? 'Đã nhớ' : 'Đánh nhớ') + '</span>';
    btn.classList.remove('is-bump');
    void btn.offsetWidth;
    btn.classList.add('is-bump');
  }

  function toggleSave(id, btn) {
    var item = byId[id];
    if (!item) return;
    var wasSaved = !!state.saved[id];
    var next = {};
    Object.keys(state.saved).forEach(function (k) { next[k] = state.saved[k]; });
    if (wasSaved) delete next[id];
    else next[id] = Date.now();

    if (!persistSaved(next)) {
      showToast('Không thể lưu “Đánh nhớ” vào trình duyệt.', true);
      return;
    }

    state.saved = next;
    applySaveButton(btn, !wasSaved);
    syncSavedCount();
    showToast((wasSaved ? 'Đã bỏ đánh nhớ: “' : 'Đã đánh nhớ: “') + item.title + '”.', false);
  }

  /* ---------- Mở rộng / thu gọn ---------- */
  function toggleDetail(btn) {
    var card = btn.closest('.qr-card');
    if (!card) return;
    var detail = card.querySelector('.qr-detail');
    var open = !card.classList.contains('is-open');
    card.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (detail) detail.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  /* ---------- Sự kiện ---------- */
  chipsEl.innerHTML = GROUPS.map(chipHtml).join('');
  chipsEl.addEventListener('click', function (ev) {
    var chip = ev.target.closest ? ev.target.closest('.qr-chip') : null;
    if (!chip) return;
    var group = chip.getAttribute('data-group');
    if (!GROUP_BY_ID[group] || state.group === group) return;
    state.group = group;
    syncChips();
    renderGrid();
  });

  function onSearchChange() {
    syncClear();
    renderGrid();
  }

  searchEl.addEventListener('input', onSearchChange);
  searchEl.addEventListener('search', onSearchChange);

  if (clearEl) {
    clearEl.addEventListener('click', function () {
      searchEl.value = '';
      syncClear();
      renderGrid();
      searchEl.focus();
    });
  }

  gridEl.addEventListener('click', function (ev) {
    var moreBtn = ev.target.closest ? ev.target.closest('.qr-more') : null;
    if (moreBtn) {
      toggleDetail(moreBtn);
      return;
    }
    var saveBtn = ev.target.closest ? ev.target.closest('.qr-save') : null;
    if (saveBtn) {
      toggleSave(saveBtn.getAttribute('data-save'), saveBtn);
      return;
    }
    var copyBtn = ev.target.closest ? ev.target.closest('.qr-copy') : null;
    if (copyBtn) {
      copyCode(copyBtn.getAttribute('data-copy'), copyBtn);
    }
  });

  if (emptyEl) {
    emptyEl.addEventListener('click', function (ev) {
      var resetBtn = ev.target.closest ? ev.target.closest('.qr-reset') : null;
      if (!resetBtn) return;
      searchEl.value = '';
      state.query = '';
      state.group = 'all';
      syncClear();
      syncChips();
      renderGrid();
      searchEl.focus();
    });
  }

  /* ---------- Mở sẵn khung Tra cứu nhanh khi điều hướng tới #tra-cuu-nhanh ---------- */
  function ensureQuickRefOpen() {
    var box = document.getElementById('tra-cuu-nhanh');
    if (!box || box.classList.contains('is-open')) return;
    var head = box.querySelector('.func-head');
    if (head) head.click();
  }

  document.addEventListener('click', function (ev) {
    var link = ev.target.closest ? ev.target.closest('a[href="#tra-cuu-nhanh"]') : null;
    if (link) ensureQuickRefOpen();
  });

  window.addEventListener('hashchange', function () {
    if (window.location.hash === '#tra-cuu-nhanh') ensureQuickRefOpen();
  });

  /* ---------- Khởi tạo ---------- */
  syncClear();
  renderGrid();
  if (window.location.hash === '#tra-cuu-nhanh') ensureQuickRefOpen();
})();
