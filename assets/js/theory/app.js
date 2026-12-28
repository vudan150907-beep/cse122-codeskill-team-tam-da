/* ============================================================
   CodeSkill — khu vực Lý thuyết
   Router bằng hash (#/, #/chuong/:id, #/bai/:rid), render 3 màn hình
   (tổng quan · chương · bài đọc), sidebar, mục lục, tiến độ học.
   Dữ liệu nội dung nằm trong assets/js/theory/ch1..ch6.js
   ============================================================ */
(function () {
  'use strict';

  var session = window.AuthService && AuthService.getSession();
  var user = (session && session.user) ? session.user : { user_id: 'guest', identity: 'guest', name: 'Khách', role: 'guest' };
  var ROLE_LABELS = window.CSValidation && CSValidation.ROLE_LABELS ? CSValidation.ROLE_LABELS : {};
  var CHAPTERS = window.THEORY_CHAPTERS || [];
  var STORE_KEY = 'baitaplon.codeskill.theory.v1';
  var USER_KEY = String(user.user_id || user.identity || 'guest');

  var mainEl = document.getElementById('thMain');
  var toast = document.getElementById('toast');
  var toastText = document.getElementById('toastText');

  /* ---------- Chỉ mục dữ liệu ---------- */
  var chapterById = {};
  var readingById = {};
  var allReadings = [];

  CHAPTERS.forEach(function (ch) {
    chapterById[ch.id] = ch;
    ch.readings.forEach(function (r, idx) {
      r._chapter = ch;
      r._index = idx + 1;
      readingById[r.id] = r;
      allReadings.push(r);
    });
  });

  var TOTAL = allReadings.length;

  /* Mô tả ngắn (8–15 từ) cho từng bài đọc trên thẻ danh sách chương */
  var READING_BRIEFS = {
    'c1-r1': 'Hiểu về bit, byte, hệ nhị phân và cách biểu diễn số nguyên.',
    'c1-r2': 'Nắm mã bù 2, phép cộng trừ nhị phân và các phép toán logic.',
    'c1-r3': 'Tìm hiểu chuẩn IEEE 754 và cách mã hóa ký tự ASCII, Unicode.',
    'c1-r4': 'Phân biệt các loại lỗi và áp dụng sáu bước giải bài toán.',
    'c1-r5': 'Nắm đặc trưng thuật toán, ba cấu trúc điều khiển và cách biểu diễn.',
    'c2-r1': 'Làm quen quy trình biên dịch, cấu trúc chương trình C++ và chú thích.',
    'c2-r2': 'Phân biệt từ khóa, định danh, biến, hằng và các kiểu dữ liệu cơ sở.',
    'c2-r3': 'Hiểu biểu thức, độ ưu tiên toán tử và các hàm toán học thường dùng.',
    'c2-r4': 'Dùng cin, cout, getline để nhập xuất và định dạng kết quả hiển thị.',
    'c2-r5': 'Hiểu vai trò chương trình con, cấu trúc hàm, tham số và lời gọi hàm.',
    'c3-r1': 'Viết câu lệnh if và kết hợp các biểu thức điều kiện logic đúng cách.',
    'c3-r2': 'Xử lý hai nhánh, nhiều lựa chọn và nhánh lồng nhau, tránh lỗi thường gặp.',
    'c3-r3': 'Chọn nhánh theo giá trị nguyên, ký tự hoặc bool; hiểu rõ break và default.',
    'c3-r4': 'Giải phương trình bậc hai, xếp loại điểm, xét tam giác và ngày hợp lệ.',
    'c3-r5': 'Kiểm tra dữ liệu đầu vào và xử lý tình huống thực tế.',
    'c4-r1': 'Điều khiển vòng lặp for ba biểu thức và bài toán tích lũy.',
    'c4-r2': 'Hiểu cách vòng trong chạy lại theo vòng ngoài để in bảng, tính tổng.',
    'c4-r3': 'Lặp theo điều kiện bằng while, tránh vòng lặp vô hạn và tính tổng dần.',
    'c4-r4': 'Hiểu vòng lặp do…while luôn chạy ít nhất một lần, so với while.',
    'c4-r5': 'Dừng sớm với break, bỏ qua lần lặp với continue, giải bài toán.',
    'c5-r1': 'Khai báo, khởi tạo, truy cập phần tử và nhập xuất mảng một chiều.',
    'c5-r2': 'Khai báo, nhập xuất, cộng, nhân ma trận và tách tam giác trên, dưới.',
    'c5-r3': 'Truyền mảng vào hàm, đếm phần tử thỏa điều kiện, tìm max, min.',
    'c5-r4': 'Chèn, xóa phần tử tại vị trí k và làm quen thuật toán sắp xếp.',
    'c5-r5': 'So sánh tìm kiếm tuần tự, nhị phân và bài tập tổng hợp.',
    'c6-r1': 'Hiểu giới hạn của mảng tĩnh và cách khai báo, nhập xuất vector động.',
    'c6-r2': 'Thao tác với vector: truy cập, kích thước, thêm, xóa phần tử đúng cách.',
    'c6-r3': 'Đọc dãy đến số 0, thêm hoặc xóa đầu, giữa, cuối và xóa đoạn.',
    'c6-r4': 'Biểu diễn ma trận động bằng vector lồng nhau và nhập xuất ma trận.',
    'c6-r5': 'Luyện bài toán dãy số với vector: nguyên tố, min, max, thêm, xóa, sắp xếp.'
  };

  function briefOf(r) {
    return (r && READING_BRIEFS[r.id]) || (r && r.desc) || '';
  }

  /* ---------- Nhận diện màu & biểu tượng theo chương ---------- */
  var CHAPTER_ICONS = {
    1: '<rect x="6" y="6" width="12" height="12" rx="2"></rect><rect x="9.5" y="9.5" width="5" height="5" rx="1"></rect><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"></path>',
    2: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"></path>',
    3: '<circle cx="6" cy="5" r="2.2"></circle><circle cx="6" cy="19" r="2.2"></circle><circle cx="18" cy="9" r="2.2"></circle><path d="M6 7.2v9.6M18 11.2c0 3.2-4 3.4-6 4.2-2 .8-4 1.4-4 3.6"></path>',
    4: '<path d="M20 11a8 8 0 0 0-14.3-4.1L4 8.5M4 4v4.5h4.5M4 13a8 8 0 0 0 14.3 4.1L20 15.5M20 20v-4.5h-4.5"></path>',
    5: '<rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M3 10h18M3 15.5h18M9.5 4v16"></path>',
    6: '<path d="m12 3 9 5-9 5-9-5 9-5z"></path><path d="m3 13 9 5 9-5"></path>'
  };

  function chClass(ch) {
    return 'ch-' + ch.num;
  }

  function chapterIconHtml(ch, extraClass) {
    return '<span class="ch-ico' + (extraClass ? ' ' + extraClass : '') + '" aria-hidden="true">'
      + '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'
      + (CHAPTER_ICONS[ch.num] || '') + '</svg></span>';
  }

  /* ---------- Tiện ích chuỗi ---------- */
  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  var RICH_TAG = /<\/?(?:b|strong|i|em|code|sup|sub|br|span|mark|kbd)\b[^>]*>/gi;

  /* Cho phép các thẻ định dạng an toàn, còn mọi dấu < khác (như #include <vector>, i < n) được hiển thị nguyên văn */
  function rich(s) {
    s = String(s == null ? '' : s);
    var out = '';
    var last = 0;
    var m;
    RICH_TAG.lastIndex = 0;
    while ((m = RICH_TAG.exec(s))) {
      out += s.slice(last, m.index).replace(/</g, '&lt;') + m[0];
      last = m.index + m[0].length;
    }
    return out + s.slice(last).replace(/</g, '&lt;');
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  /* ============================================================
     Lưu trữ tiến độ học (localStorage — khóa riêng, không đụng
     tới session/rememberedIdentity/lastRole của phần đăng nhập)
     ============================================================ */
  function loadStore() {
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object' && parsed.users && typeof parsed.users === 'object') {
        return parsed;
      }
    } catch (err) { /* bỏ qua dữ liệu hỏng */ }
    return { users: {} };
  }

  function saveStore() {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch (err) { /* trình duyệt chặn localStorage */ }
  }

  var store = loadStore();
  if (!store.users[USER_KEY]) {
    store.users[USER_KEY] = { completed: {}, visited: {}, last: null, positions: {} };
  }
  var me = store.users[USER_KEY];
  if (!me.completed || typeof me.completed !== 'object') me.completed = {};
  if (!me.visited || typeof me.visited !== 'object') me.visited = {};
  if (!me.positions || typeof me.positions !== 'object') me.positions = {};

  function statusOf(rid) {
    if (me.completed[rid]) return 'done';
    if (me.visited[rid]) return 'learning';
    return 'new';
  }

  /* Nhãn hành động theo 3 trạng thái: chưa học → Đọc bài, đang học → Đọc tiếp, hoàn thành → Xem lại */
  function actionLabel(st) {
    if (st === 'done') return 'Xem lại';
    if (st === 'learning') return 'Đọc tiếp';
    return 'Đọc bài';
  }

  function statusClass(st) {
    if (st === 'done') return 'is-done';
    if (st === 'learning') return 'is-learning';
    return '';
  }

  function donePillHtml(extraId) {
    return '<span class="rd-status is-done"' + (extraId ? ' id="' + extraId + '"' : '') + '>✓ Hoàn thành</span>';
  }

  function actionIcon(st) {
    if (st === 'done') {
      return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>';
    }
    if (st === 'learning') {
      return '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5-13-7.5z"></path></svg>';
    }
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg>';
  }

  function actionButtonHtml(st) {
    return '<span class="th-rd-go is-' + st + '">' + actionIcon(st) + '<span class="th-rd-go-label">' + actionLabel(st) + '</span></span>';
  }

  function markVisited(rid) {
    var changed = false;
    if (!me.visited[rid]) {
      me.visited[rid] = Date.now();
      changed = true;
    }
    if (me.last !== rid) {
      me.last = rid;
      changed = true;
    }
    if (changed) saveStore();
  }

  /* Đánh dấu hoàn thành chỉ khi tiến độ đọc đạt 100%; giữ nguyên trạng thái đã hoàn thành khi mở lại */
  function completeReading(rid) {
    if (!rid || me.completed[rid]) return false;
    var r = readingById[rid];
    if (!r) return false;
    me.completed[rid] = Date.now();
    me.visited[rid] = me.visited[rid] || Date.now();
    me.last = rid;
    if (me.positions) delete me.positions[rid];
    saveStore();
    if (currentReadingId === rid) {
      syncReadingProgressUI(r);
      showToast('Đã hoàn thành: ' + r.title);
    }
    return true;
  }

  /* Lưu vị trí đọc dở theo % tiến độ (1..99) để "Đọc tiếp" mở lại đúng chỗ */
  function saveReadingPosition(rid, pct) {
    if (!rid || statusOf(rid) === 'done') return;
    var val = Math.round(pct);
    if (val < 1) return;
    if (val > 99) val = 99;
    if (me.positions[rid] === val) return;
    me.positions[rid] = val;
    saveStore();
  }

  function restoreReadingPosition(r, savedPct) {
    var article = document.getElementById('rdArticle');
    if (!article || !savedPct || savedPct < 1) return;
    var headerH = (head && head.offsetHeight) || 68;
    var sticky = document.getElementById('rdStickyTop');
    var stickyH = sticky ? sticky.offsetHeight : 0;
    var vh = window.innerHeight;
    var artRect = article.getBoundingClientRect();
    var artTop = artRect.top + window.scrollY;
    var artBottom = artTop + artRect.height;
    var start = artTop - (headerH + stickyH + 6);
    var end = artBottom - vh;
    if (end <= start) return;
    var target = Math.max(0, start + (end - start) * (savedPct / 100));
    try {
      window.scrollTo({ top: target, left: 0, behavior: 'instant' });
    } catch (err) {
      window.scrollTo(0, target);
    }
  }

  function chapterDone(ch) {
    var n = 0;
    ch.readings.forEach(function (r) { if (me.completed[r.id]) n += 1; });
    return n;
  }

  function chapterHasActivity(ch) {
    for (var i = 0; i < ch.readings.length; i++) {
      var r = ch.readings[i];
      if (me.completed[r.id] || me.visited[r.id]) return true;
    }
    return false;
  }

  function chapterStatus(ch) {
    var done = chapterDone(ch);
    if (done >= ch.readings.length) return 'done';
    if (done > 0 || chapterHasActivity(ch)) return 'learning';
    return 'new';
  }

  function totalDone() {
    var n = 0;
    allReadings.forEach(function (r) { if (me.completed[r.id]) n += 1; });
    return n;
  }

  /* ============================================================
     Toast
     ============================================================ */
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
      }, 230);
    }, 2600);
  }

  /* ============================================================
     Header: người dùng, đăng xuất, menu mobile, cuộn
     ============================================================ */
  function initialsOf(name) {
    var parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  var userNameEl = document.getElementById('userName');
  var userRoleEl = document.getElementById('userRole');
  var userInitialsEl = document.getElementById('userInitials');
  var userChipEl = document.getElementById('userChip');

  if (userNameEl) userNameEl.textContent = user.name || '';
  if (userRoleEl) userRoleEl.textContent = ROLE_LABELS[user.role] || user.role;
  if (userInitialsEl) userInitialsEl.textContent = initialsOf(user.name);
  if (userChipEl) userChipEl.title = (user.identity || '') + ' · ' + (ROLE_LABELS[user.role] || user.role);

  var logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      var go = function () { window.location.replace('login.html'); };
      if (window.AuthService) Promise.resolve(AuthService.logout()).then(go, go);
      else go();
    });
  }

  var head = document.getElementById('homeHead');
  function onHeaderScroll() {
    if (head) head.classList.toggle('scrolled', window.scrollY > 8);
  }
  onHeaderScroll();
  window.addEventListener('scroll', onHeaderScroll, { passive: true });

  var burger = document.getElementById('navBurger');
  var nav = document.getElementById('homeNav');
  function closeNav() {
    if (!nav || !burger) return;
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
  if (burger && nav) {
    burger.addEventListener('click', function (event) {
      event.stopPropagation();
      var open = !nav.classList.contains('open');
      nav.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('open')) return;
      if (event.target.closest('#homeNav') || event.target.closest('#navBurger')) return;
      closeNav();
    });
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
      a.addEventListener('click', closeNav);
    });
  }

  /* ============================================================
     Tô màu cú pháp C++ (bảng màu VS Code Dark+)
     ============================================================ */
  var CPP_KW = /^(?:if|else|for|while|do|switch|case|break|default|continue|return|using|namespace|struct|class|true|false|const|static|goto|new|delete)$/;
  var CPP_TYPE = /^(?:int|long|short|float|double|char|bool|void|unsigned|signed|string|vector|auto|size_t|std)$/;
  var CPP_TOKEN = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(^[ \t]*#[a-zA-Z]+(?:[ \t]*<[^>\n]+>)?)|(\b[0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|([\s\S])/g;

  function highlightCpp(code) {
    var src = String(code == null ? '' : code).replace(/\r\n?/g, '\n');
    var lines = [''];
    var m;

    function add(html) {
      lines[lines.length - 1] += html;
    }

    function addToken(cls, text) {
      var parts = String(text).split('\n');
      for (var i = 0; i < parts.length; i++) {
        if (i > 0) lines.push('');
        if (!parts[i]) continue;
        add(cls ? '<span class="' + cls + '">' + escHtml(parts[i]) + '</span>' : escHtml(parts[i]));
      }
    }

    CPP_TOKEN.lastIndex = 0;
    while ((m = CPP_TOKEN.exec(src)) !== null) {
      if (m[1]) {
        addToken('tk-com', m[1]);
      } else if (m[2]) {
        addToken('tk-str', m[2]);
      } else if (m[3]) {
        var pre = /^([ \t]*)(#[a-zA-Z]+)([ \t]*)([\s\S]*)$/.exec(m[3]);
        add(escHtml(pre[1]) + '<span class="tk-pre">' + escHtml(pre[2]) + '</span>');
        if (pre[4]) add(escHtml(pre[3]) + '<span class="tk-lib">' + escHtml(pre[4]) + '</span>');
      } else if (m[4]) {
        add('<span class="tk-num">' + escHtml(m[4]) + '</span>');
      } else if (m[5]) {
        var word = m[5];
        var cls = '';
        if (CPP_KW.test(word)) {
          cls = 'tk-kw';
        } else if (CPP_TYPE.test(word)) {
          cls = 'tk-type';
        } else if (/^\s*\(/.test(src.slice(CPP_TOKEN.lastIndex))) {
          cls = 'tk-fn';
        } else {
          cls = 'tk-id';
        }
        add('<span class="' + cls + '">' + escHtml(word) + '</span>');
      } else if (m[6]) {
        addToken('', m[6]);
      } else if (m[7]) {
        add('<span class="tk-op">' + escHtml(m[7]) + '</span>');
      }
    }

    return lines.map(function (line) {
      return '<span class="code-line">' + line + '</span>';
    }).join('\n');
  }

  function codeBlock(code, lang, compact) {
    lang = lang || 'cpp';
    var body;
    if (lang === 'cpp') {
      body = highlightCpp(code);
    } else {
      body = String(code == null ? '' : code).replace(/\r\n?/g, '\n').split('\n').map(function (line) {
        return '<span class="code-line">' + escHtml(line) + '</span>';
      }).join('\n');
    }
    var bar = '';
    if (!compact) {
      bar = '<div class="t-code-bar"><span class="t-code-dots" aria-hidden="true"><i></i><i></i><i></i></span>'
        + '<span class="t-code-lang">' + (lang === 'cpp' ? 'C++' : 'plain text') + '</span>'
        + '<button class="t-copy" type="button" aria-label="Sao chép đoạn mã">Sao chép</button></div>';
    }
    return '<div class="t-code' + (compact ? ' is-compact' : '') + '">' + bar + '<pre><code>' + body + '</code></pre></div>';
  }

  function tableHtml(b) {
    return '<div class="rd-table-wrap"><table class="rd-table"><thead><tr>'
      + b.head.map(function (h) { return '<th>' + rich(h) + '</th>'; }).join('')
      + '</tr></thead><tbody>'
      + b.rows.map(function (row) {
        return '<tr>' + row.map(function (c) { return '<td>' + rich(c) + '</td>'; }).join('') + '</tr>';
      }).join('')
      + '</tbody></table></div>';
  }

  function theoryHtml(blocks, rid) {
    var out = '';
    var subs = [];
    var hCount = 0;
    (blocks || []).forEach(function (b) {
      if (b.t === 'h3') {
        hCount += 1;
        var id = 'th-' + rid + '-' + hCount;
        subs.push({ id: id, text: b.x, sub: true });
        out += '<h3 class="rd-h3" id="' + id + '">' + rich(b.x) + '</h3>';
      } else if (b.t === 'p') {
        out += '<p>' + rich(b.x) + '</p>';
      } else if (b.t === 'ul') {
        out += '<ul>' + (b.items || []).map(function (i) { return '<li>' + rich(i) + '</li>'; }).join('') + '</ul>';
      } else if (b.t === 'ol') {
        out += '<ol>' + (b.items || []).map(function (i) { return '<li>' + rich(i) + '</li>'; }).join('') + '</ol>';
      } else if (b.t === 'table') {
        out += tableHtml(b);
      } else if (b.t === 'callout') {
        var tip = b.kind === 'tip';
        out += '<div class="rd-callout' + (tip ? ' is-cyan' : '') + '">'
          + '<span class="rd-callout-tag">' + escHtml(b.title || (tip ? 'Lưu ý' : 'Ghi nhớ')) + '</span>'
          + '<div class="rd-callout-body">' + rich(b.x) + '</div></div>';
      } else if (b.t === 'code') {
        out += codeBlock(b.code, b.lang || 'cpp', false);
      }
    });
    return { html: out, subs: subs };
  }

  function examplesHtml(examples) {
    return (examples || []).map(function (ex, i) {
      var h = '<div class="rd-ex">';
      h += '<div class="rd-ex-head"><span class="rd-ex-badge">Ví dụ ' + (i + 1) + '</span><h3 class="rd-h3">' + rich(ex.title) + '</h3></div>';
      h += '<p class="rd-ex-problem"><b>Đề bài:</b> ' + rich(ex.problem) + '</p>';
      if (ex.approach && ex.approach.length) {
        h += '<span class="rd-ex-block-label">Cách giải quyết</span><div class="rd-ex-approach"><ol>'
          + ex.approach.map(function (s) { return '<li>' + rich(s) + '</li>'; }).join('') + '</ol></div>';
      }
      if (ex.code) {
        h += '<span class="rd-ex-block-label">' + (ex.codeLabel || 'Chương trình C++') + '</span>' + codeBlock(ex.code, ex.lang || 'cpp', false);
      }
      if (ex.output) {
        h += '<span class="rd-ex-block-label">Kết quả chạy</span><div class="rd-output"><div class="rd-output-bar">Kết quả chạy</div><pre>'
          + escHtml(ex.output) + '</pre></div>';
      }
      if (ex.explain && ex.explain.length) {
        h += '<span class="rd-ex-block-label">Giải thích</span><div class="rd-explain"><ul>'
          + ex.explain.map(function (s) { return '<li>' + rich(s) + '</li>'; }).join('') + '</ul></div>';
      }
      return h + '</div>';
    }).join('');
  }

  function pitfallsHtml(pitfalls) {
    return '<div class="rd-pitfalls">' + (pitfalls || []).map(function (p, i) {
      var h = '<article class="rd-pit">';
      h += '<div class="rd-pit-head"><span class="rd-pit-ico" aria-hidden="true">!</span><h3 class="rd-h3">' + (i + 1) + '. ' + rich(p.name) + '</h3></div>';
      h += '<dl class="rd-pit-meta">'
        + '<div><dt>Biểu hiện</dt><dd>' + rich(p.symptom) + '</dd></div>'
        + '<div><dt>Nguyên nhân</dt><dd>' + rich(p.cause) + '</dd></div>'
        + '<div><dt>Cách khắc phục</dt><dd>' + rich(p.fix) + '</dd></div>'
        + '</dl>';
      if (p.wrong || p.right) {
        var single = !(p.wrong && p.right);
        h += '<div class="rd-pit-code' + (single ? ' is-single' : '') + '">';
        if (p.wrong) h += '<div class="rd-pit-col is-wrong"><span class="rd-pit-label">✗ Sai</span>' + codeBlock(p.wrong, 'cpp', true) + '</div>';
        if (p.right) h += '<div class="rd-pit-col is-right"><span class="rd-pit-label">✓ Đúng</span>' + codeBlock(p.right, 'cpp', true) + '</div>';
        h += '</div>';
      }
      return h + '</article>';
    }).join('') + '</div>';
  }

  var LEVEL_LABELS = { basic: 'Cơ bản', apply: 'Vận dụng', advanced: 'Nâng cao' };

  function exercisesHtml(exercises) {
    return '<div class="rd-ex-list">' + (exercises || []).map(function (ex) {
      var lvl = LEVEL_LABELS[ex.level] ? ex.level : 'basic';
      var h = '<article class="rd-task">';
      h += '<div class="rd-task-head"><span class="rd-level rd-level-' + lvl + '">' + LEVEL_LABELS[lvl] + '</span><h3 class="rd-h3">' + rich(ex.title) + '</h3></div>';
      h += '<p class="rd-task-prompt">' + rich(ex.prompt) + '</p>';
      if (ex.input || ex.output) {
        h += '<div class="rd-task-io">';
        if (ex.input) h += '<span><b>Đầu vào</b>' + rich(ex.input) + '</span>';
        if (ex.output) h += '<span><b>Đầu ra</b>' + rich(ex.output) + '</span>';
        h += '</div>';
      }
      if (ex.hint) {
        h += '<details class="rd-fold"><summary>Gợi ý hướng làm</summary><div class="rd-fold-body">' + rich(ex.hint) + '</div></details>';
      }
      if (ex.solution) {
        h += '<details class="rd-fold rd-fold-sol"><summary>Xem lời giải tham khảo</summary><div class="rd-fold-body">' + codeBlock(ex.solution, ex.solutionLang || 'cpp', true) + '</div></details>';
      } else if (ex.solutionText) {
        h += '<details class="rd-fold rd-fold-sol"><summary>Xem lời giải tham khảo</summary><div class="rd-fold-body"><p>' + rich(ex.solutionText) + '</p></div></details>';
      }
      return h + '</article>';
    }).join('') + '</div>'
      + '<div class="rd-practice-links"><span>Muốn luyện thêm với bộ test và chấm điểm?</span><div>'
      + '<a href="home.html#luyen-code">Luyện code →</a>'
      + '<a href="bai-tap.html">Bài tập thực hành →</a>'
      + '</div></div>';
  }

  /* ============================================================
     Tìm kiếm
     ============================================================ */
  function matchReading(r, query) {
    var nq = norm(query).trim();
    if (!nq) return true;
    var hay = norm([
      r.title,
      r.desc,
      r._chapter.title,
      r._chapter.short,
      (r.keywords || []).join(' ')
    ].join(' '));
    return nq.split(/\s+/).every(function (part) { return hay.indexOf(part) !== -1; });
  }

  function searchReadings(query, limit) {
    var res = [];
    for (var i = 0; i < allReadings.length; i++) {
      if (matchReading(allReadings[i], query)) res.push(allReadings[i]);
      if (limit && res.length >= limit) break;
    }
    return res;
  }

  /* ============================================================
     TỔNG QUAN LÝ THUYẾT
     ============================================================ */
  function viewOverview() {
    var done = totalDone();
    var pct = TOTAL ? Math.round((done / TOTAL) * 100) : 0;
    var last = me.last && readingById[me.last] ? readingById[me.last] : null;

    var html = '<div class="wrap th-wrap">';

    html += '<section class="th-hero">'
      + '<span class="hero-kicker"><span class="dot" aria-hidden="true"></span> Lộ trình · CSE122</span>'
      + '<h1>Lộ trình <span class="hl-lime">lý thuyết</span></h1>'
      + '<p class="th-hero-sub">Hệ thống hóa kiến thức từ cơ bản đến nâng cao — 6 chương, 30 bài đọc bám sát tài liệu học phần Nhập môn lập trình.</p>'
      + '<div class="th-search">'
      + '<div class="th-search-field">'
      + '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.6-3.6"></path></svg>'
      + '<input id="thSearch" type="search" placeholder="Tìm bài đọc theo tên hoặc từ khóa… (ví dụ: mảng, vòng lặp, vector)" autocomplete="off" aria-label="Tìm bài đọc theo tên hoặc từ khóa" aria-controls="thSearchPanel" />'
      + '<button class="th-search-clear" id="thSearchClear" type="button" aria-label="Xóa từ khóa tìm kiếm" hidden>×</button>'
      + '</div>'
      + '<div class="th-search-panel" id="thSearchPanel" role="listbox" aria-label="Kết quả tìm kiếm bài đọc" hidden></div>'
      + '</div>'
      + '</section>';

    html += '<section class="th-stats" aria-label="Thống kê kho lý thuyết">'
      + '<div class="th-stat" style="--stat-c: var(--c-lime)"><b>6</b><span>chương học phần</span></div>'
      + '<div class="th-stat" style="--stat-c: var(--c-mint)"><b>' + TOTAL + '</b><span>bài đọc lý thuyết</span></div>'
      + '<div class="th-stat" style="--stat-c: #22d3ee"><b id="ovDone">' + done + '</b><span>bài đã hoàn thành</span></div>'
      + '<div class="th-stat th-stat-progress" style="--stat-c: #fbbf24"><b>' + pct + '%</b><span>tiến độ toàn bộ lộ trình</span>'
      + '<div class="th-bar"><i style="width:' + pct + '%"></i></div></div>'
      + '</section>';

    if (last) {
      var lst = statusOf(last.id);
      html += '<div class="th-resume">'
        + '<div class="th-resume-info">'
        + '<span class="resume-label">' + (lst === 'done' ? 'Bài đọc gần nhất' : 'Tiếp tục học') + '</span>'
        + '<b>' + escHtml(last.title) + '</b>'
        + '<small>Chương ' + last._chapter.num + ' · Bài ' + last.num + '/' + last._chapter.readings.length + (lst === 'done' ? ' · Hoàn thành' : '') + '</small>'
        + '</div>'
        + '<a class="btn btn-primary btn-sm" href="#/bai/' + last.id + '">' + actionLabel(lst) + ' →</a>'
        + '</div>';
    }

    html += '<section class="th-chapters" aria-labelledby="ovChaptersTitle">'
      + '<div class="th-sec-head"><h2 id="ovChaptersTitle">Sáu chương của học phần</h2></div>'
      + '<div class="th-ch-grid">';

    CHAPTERS.forEach(function (ch) {
      var cDone = chapterDone(ch);
      var cTotal = ch.readings.length;
      var cPct = Math.round((cDone / cTotal) * 100);
      var st = chapterStatus(ch);
      var cta = st === 'done' ? 'Xem lại' : (st === 'learning' ? 'Học tiếp' : 'Bắt đầu học');
      html += '<a class="th-ch-card ' + chClass(ch) + (st === 'done' ? ' is-done' : (st === 'learning' ? ' is-started' : '')) + '" href="#/chuong/' + ch.id + '" aria-label="Chương ' + ch.num + ': ' + escHtml(ch.title) + '">'
        + '<div class="th-ch-top"><span class="th-ch-ident">' + chapterIconHtml(ch, 'th-ch-ico') + '<span class="th-ch-num">CHƯƠNG ' + pad2(ch.num) + '</span></span>'
        + (st === 'done' ? donePillHtml() : '')
        + '</div>'
        + '<h3>Chương ' + ch.num + '. ' + escHtml(ch.title) + '</h3>'
        + '<div class="th-ch-prog"><div class="th-bar"><i style="width:' + cPct + '%"></i></div><span>' + cDone + '/' + cTotal + ' bài · ' + cPct + '%</span></div>'
        + '<div class="th-ch-foot"><span class="th-ch-cta">' + cta + ' →</span></div>'
        + '</a>';
    });

    html += '</div></section>';
    html += '</div>';

    mainEl.innerHTML = html;
    initOverviewEvents();
  }

  function initOverviewEvents() {
    var input = document.getElementById('thSearch');
    var clearBtn = document.getElementById('thSearchClear');
    var panel = document.getElementById('thSearchPanel');
    if (!input || !panel) return;

    function closePanel() {
      panel.hidden = true;
    }

    function runSearch() {
      var q = input.value.trim();
      clearBtn.hidden = !q;
      if (!q) {
        panel.hidden = true;
        panel.innerHTML = '';
        return;
      }
      var results = searchReadings(q, 12);
      if (!results.length) {
        panel.innerHTML = '<div class="th-search-empty">Không tìm thấy bài đọc nào khớp với “' + escHtml(q) + '”. Thử từ khóa khác như “mảng”, “hàm”, “while”…</div>';
      } else {
        panel.innerHTML = results.map(function (r) {
          return '<a class="th-search-result" href="#/bai/' + r.id + '" role="option">'
            + '<span class="sr-num">' + r._chapter.num + '.' + r.num + '</span>'
            + '<span class="sr-body"><b>' + escHtml(r.title) + '</b>'
            + '<small>Chương ' + r._chapter.num + ' · ' + escHtml(r._chapter.short) + '</small></span>'
            + '</a>';
        }).join('');
      }
      panel.hidden = false;
    }

    input.addEventListener('input', runSearch);
    input.addEventListener('focus', function () {
      if (input.value.trim()) runSearch();
    });
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        var first = panel.querySelector('a.th-search-result');
        if (first) {
          event.preventDefault();
          window.location.hash = first.getAttribute('href');
        }
      } else if (event.key === 'Escape') {
        closePanel();
      }
    });
    clearBtn.addEventListener('click', function () {
      input.value = '';
      input.focus();
      runSearch();
    });
    document.addEventListener('click', function (event) {
      if (event.target.closest('.th-search')) return;
      closePanel();
    });
    panel.addEventListener('click', function (event) {
      if (event.target.closest('a.th-search-result')) closePanel();
    });
  }

  /* ============================================================
     CHI TIẾT CHƯƠNG
     ============================================================ */
  function viewChapter(ch) {
    var cDone = chapterDone(ch);
    var cTotal = ch.readings.length;
    var cPct = Math.round((cDone / cTotal) * 100);
    var st = chapterStatus(ch);
    var chIdx = CHAPTERS.indexOf(ch);
    var prevCh = chIdx > 0 ? CHAPTERS[chIdx - 1] : null;
    var nextCh = chIdx < CHAPTERS.length - 1 ? CHAPTERS[chIdx + 1] : null;

    var html = '<div class="wrap th-wrap ' + chClass(ch) + '">';
    html += '<nav class="crumbs" aria-label="Đường dẫn">'
      + '<a href="#/">Lộ trình</a><span class="crumb-sep">›</span>'
      + '<span class="crumb-now">Chương ' + ch.num + '</span></nav>';

    html += '<header class="th-ch-head">'
      + '<div class="th-ch-head-top">' + chapterIconHtml(ch, 'th-ch-ico-lg')
      + '<div class="th-ch-head-copy">'
      + '<span class="eyebrow">Chương ' + pad2(ch.num) + ' / ' + pad2(CHAPTERS.length) + '</span>'
      + '<h1>Chương ' + ch.num + '. ' + escHtml(ch.title) + '</h1>'
      + '</div></div>'
      + '<p>' + escHtml(ch.desc) + '</p>'
      + '<div class="th-ch-progress-row">'
      + (st === 'done' ? donePillHtml() : '')
      + '<div class="th-bar"><i style="width:' + cPct + '%"></i></div>'
      + '<span class="ch-count">' + cDone + '/' + cTotal + ' bài đã hoàn thành · ' + cPct + '%</span>'
      + '</div></header>';

    html += '<div class="th-ch-layout">';

    html += '<aside class="th-ch-objectives"><h2>Mục tiêu chương</h2><ul>'
      + (ch.objectives || []).map(function (o) { return '<li>' + rich(o) + '</li>'; }).join('')
      + '</ul></aside>';

    html += '<section class="th-ch-readings"><h2>5 bài đọc của chương</h2><div class="th-rd-list">';
    ch.readings.forEach(function (r) {
      var rst = statusOf(r.id);
      html += '<a class="th-rd-card is-' + rst + '" href="#/bai/' + r.id + '">'
        + '<span class="th-rd-num">' + pad2(r.num) + '</span>'
        + '<div class="th-rd-body">'
        + '<div class="th-rd-top"><h3>Bài ' + r.num + '. ' + escHtml(r.title) + '</h3>'
        + (rst === 'done' ? donePillHtml() : '') + '</div>'
        + '<p class="th-rd-desc">' + escHtml(briefOf(r)) + '</p>'
        + '</div>'
        + actionButtonHtml(rst)
        + '</a>';
    });
    html += '</div></section>';
    html += '</div>';

    html += '<nav class="rd-pn rd-pn-chapters" aria-label="Chuyển chương">';
    if (prevCh) {
      html += '<a class="rd-pn-card is-prev" href="#/chuong/' + prevCh.id + '" aria-label="Chương trước: Chương ' + prevCh.num + '. ' + escHtml(prevCh.short) + '">'
        + '<span class="rd-pn-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"></path><path d="m11 18-6-6 6-6"></path></svg></span>'
        + '<span class="rd-pn-text"><span class="rd-pn-dir">Chương trước</span><b>Chương ' + prevCh.num + '. ' + escHtml(prevCh.short) + '</b></span></a>';
    } else {
      html += '<span class="rd-pn-card is-prev is-disabled" aria-disabled="true">'
        + '<span class="rd-pn-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"></path><path d="m11 18-6-6 6-6"></path></svg></span>'
        + '<span class="rd-pn-text"><span class="rd-pn-dir">Chương trước</span></span></span>';
    }
    if (nextCh) {
      html += '<a class="rd-pn-card is-next" href="#/chuong/' + nextCh.id + '" aria-label="Chương tiếp theo: Chương ' + nextCh.num + '. ' + escHtml(nextCh.short) + '">'
        + '<span class="rd-pn-text"><span class="rd-pn-dir">Chương tiếp theo</span><b>Chương ' + nextCh.num + '. ' + escHtml(nextCh.short) + '</b></span>'
        + '<span class="rd-pn-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg></span></a>';
    } else {
      html += '<span class="rd-pn-card is-next is-disabled" aria-disabled="true">'
        + '<span class="rd-pn-text"><span class="rd-pn-dir">Chương tiếp theo</span></span>'
        + '<span class="rd-pn-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg></span></span>';
    }
    html += '</nav>';

    html += '</div>';

    mainEl.innerHTML = html;
  }

  /* ============================================================
     BÀI ĐỌC
     ============================================================ */
  var openChapters = {};
  var sideQuery = '';
  var tocItems = [];
  var tocTargets = [];
  var currentReadingId = null;
  var sideCollapsed = false; /* trạng thái duy nhất cho sidebar desktop: true = đã thu gọn */

  function isOverlaySide() {
    return window.innerWidth <= 1024;
  }

  /* Đồng bộ class giao diện, aria và nhãn nút theo một nguồn trạng thái duy nhất */
  function refreshSidebarUI() {
    var layout = document.getElementById('rdLayout');
    if (!layout) return;
    var overlay = isOverlaySide();
    if (!overlay) layout.classList.remove('side-open');
    layout.classList.toggle('is-collapsed', !overlay && sideCollapsed);

    var backdrop = document.getElementById('rdBackdrop');
    if (backdrop) backdrop.hidden = !(overlay && layout.classList.contains('side-open'));

    var open = overlay ? layout.classList.contains('side-open') : !sideCollapsed;

    var btn = layout.querySelector('.js-side-open');
    if (btn) {
      btn.setAttribute('aria-expanded', String(open));
      btn.classList.toggle('is-ready', !open);
      btn.title = overlay
        ? 'Mở danh mục bài đọc'
        : (open ? 'Thu gọn danh mục bài đọc' : 'Mở lại danh mục bài đọc');
      var label = btn.querySelector('.rd-side-label');
      if (label) label.textContent = overlay ? 'Nội dung' : (open ? 'Thu gọn nội dung' : 'Mở nội dung');
    }

    var closeBtn = layout.querySelector('.rds-close');
    if (closeBtn) {
      var closeLabel = overlay ? 'Đóng danh mục' : 'Thu gọn danh mục';
      closeBtn.setAttribute('aria-label', closeLabel);
      closeBtn.title = closeLabel;
    }
  }

  function setSidebarOpen(open) {
    var layout = document.getElementById('rdLayout');
    if (!layout) return;
    if (isOverlaySide()) {
      layout.classList.toggle('side-open', !!open);
    } else {
      layout.classList.remove('side-open');
      sideCollapsed = !open;
    }
    refreshSidebarUI();
    /* Cột nội dung đổi bề rộng sau ~300ms nên tính lại tiến độ theo chiều cao bài mới */
    window.setTimeout(function () {
      if (document.getElementById('rdArticle')) updateScrollProgress();
    }, 340);
  }

  function sidebarTreeHtml(currentRid) {
    var q = sideQuery.trim();
    var html = '';
    var any = false;

    CHAPTERS.forEach(function (ch) {
      var matches = ch.readings.filter(function (r) { return matchReading(r, q); });
      if (q && !matches.length) return;
      if (matches.length) any = true;

      var isOpen = q ? true : !!openChapters[ch.id];
      var cDone = chapterDone(ch);
      html += '<div class="rds-chapter ' + chClass(ch) + (isOpen ? ' is-open' : '') + '" data-ch="' + ch.id + '">'
        + '<button type="button" class="rds-ch-head js-ch-toggle" aria-expanded="' + String(isOpen) + '">'
        + '<span class="rds-ch-num">' + pad2(ch.num) + '</span>'
        + '<span class="rds-ch-name">' + escHtml(ch.short) + '</span>'
        + '<span class="rds-ch-prog" data-ch-prog="' + ch.id + '">' + cDone + '/' + ch.readings.length + '</span>'
        + '<span class="rds-chev" aria-hidden="true">▾</span>'
        + '</button>'
        + '<ul class="rds-list">';

      ch.readings.forEach(function (r) {
        if (q && !matchReading(r, q)) return;
        var rst = statusOf(r.id);
        html += '<li><a class="rds-item' + (r.id === currentRid ? ' is-current' : '') + '" href="#/bai/' + r.id + '" data-rid="' + r.id + '" data-status="' + rst + '"'
          + (r.id === currentRid ? ' aria-current="page"' : '') + ' title="' + actionLabel(rst) + '">'
          + '<span class="rds-st" aria-hidden="true"></span>'
          + '<span class="rds-num">' + r._chapter.num + '.' + r.num + '</span>'
          + '<span class="rds-name">' + escHtml(r.title) + '</span>'
          + '</a></li>';
      });

      html += '</ul></div>';
    });

    if (!any) {
      html = '<div class="rds-empty">Không tìm thấy bài đọc nào khớp với “' + escHtml(q) + '”. Hãy thử từ khóa ngắn hơn.</div>';
    }
    return html;
  }

  function sidebarFootHtml() {
    var done = totalDone();
    var pct = TOTAL ? Math.round((done / TOTAL) * 100) : 0;
    return '<span>' + done + '/' + TOTAL + ' bài đã hoàn thành · ' + pct + '%</span>'
      + '<div class="th-bar"><i style="width:' + pct + '%"></i></div>';
  }

  function tocListHtml(items) {
    return '<ol class="rdo-list">' + items.map(function (it) {
      return '<li><button type="button" class="rdo-link' + (it.sub ? ' is-sub' : '') + '" data-toc-target="' + it.id + '">'
        + (it.sub ? '' : '<span class="rdo-n">' + it.num + '</span>')
        + '<span>' + rich(it.text) + '</span></button></li>';
    }).join('') + '</ol>';
  }

  function viewReading(r) {
    var ch = r._chapter;
    var rst = statusOf(r.id);
    var gIdx = allReadings.indexOf(r);
    var prevR = gIdx > 0 ? allReadings[gIdx - 1] : null;
    var nextR = gIdx < allReadings.length - 1 ? allReadings[gIdx + 1] : null;

    openChapters[ch.id] = true;
    sideQuery = '';

    var theory = theoryHtml(r.theory, r.id);

    var items = [
      { id: 'muc-1', num: '01', text: 'Mục tiêu bài học' },
      { id: 'muc-2', num: '02', text: 'Lý thuyết' }
    ];
    theory.subs.forEach(function (s) { items.push(s); });
    items.push({ id: 'muc-3', num: '03', text: 'Ví dụ minh họa' });
    items.push({ id: 'muc-4', num: '04', text: 'Các lỗi thường gặp' });
    items.push({ id: 'muc-5', num: '05', text: 'Bài tập thực hành' });

    tocItems = items;
    var tocHtml = tocListHtml(items);

    var overlayNow = isOverlaySide();
    var openNow = overlayNow ? false : !sideCollapsed;
    var toggleLabel = overlayNow ? 'Nội dung' : (openNow ? 'Thu gọn nội dung' : 'Mở nội dung');

    var html = '<div class="wrap rd-wrap ' + chClass(ch) + '">'
      + '<div class="rd-layout' + (!overlayNow && sideCollapsed ? ' is-collapsed' : '') + '" id="rdLayout">';

    /* ---------- Sidebar ---------- */
    html += '<aside class="rd-sidebar" id="rdSidebar" aria-label="Danh mục bài đọc">'
      + '<div class="rds-inner">'
      + '<div class="rds-head"><span class="rds-title">Nội dung lý thuyết</span>'
      + '<button class="rds-close js-side-close" type="button" aria-label="Thu gọn danh mục" title="Thu gọn danh mục">'
      + '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg></button></div>'
      + '<div class="rds-search"><input id="sideSearch" type="search" placeholder="Tìm bài đọc trong 30 bài…" aria-label="Tìm bài đọc trong danh mục" autocomplete="off" /></div>'
      + '<nav class="rds-tree" id="sideTree" aria-label="6 chương và 30 bài đọc">' + sidebarTreeHtml(r.id) + '</nav>'
      + '<div class="rds-foot" id="sideFoot">' + sidebarFootHtml() + '</div>'
      + '</div>'
      + '</aside>'
      + '<div class="rd-backdrop js-side-close" id="rdBackdrop" hidden></div>';

    /* ---------- Cột nội dung ---------- */
    html += '<div class="rd-content-col">';

    html += '<div class="rd-sticky-top" id="rdStickyTop">'
      + '<div class="rd-sticky-bar">'
      + '<button class="rd-side-toggle js-side-open' + (openNow ? '' : ' is-ready') + '" type="button" aria-controls="rdSidebar" aria-expanded="' + String(openNow) + '">'
      + '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M9 4v16"></path></svg>'
      + '<span class="rd-side-label">' + toggleLabel + '</span></button>'
      + '<span class="rd-prog-label" id="rdProgLabel">Tiến độ đọc bài</span>'
      + '<b class="rd-prog-pct" id="rdScrollPct">0%</b>'
      + '<div class="rd-prog-bar" id="rdProgBar" role="progressbar" aria-labelledby="rdProgLabel" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="rdScrollBar"></i></div>'
      + '</div>'
      + '</div>';

    html += '<nav class="crumbs" aria-label="Đường dẫn">'
      + '<a href="#/">Lộ trình</a><span class="crumb-sep">›</span>'
      + '<a href="#/chuong/' + ch.id + '">Chương ' + ch.num + ' · ' + escHtml(ch.short) + '</a><span class="crumb-sep">›</span>'
      + '<span class="crumb-now">Bài đọc ' + r.num + '</span></nav>';

    html += '<header class="rd-head">'
      + '<div class="rd-head-top">'
      + '<div class="rd-head-main">'
      + '<div class="rd-head-meta">'
      + '<span class="rd-chip is-accent">Chương ' + ch.num + ' · ' + escHtml(ch.short) + '</span>'
      + '<span class="rd-chip">Bài đọc ' + r.num + '/' + ch.readings.length + '</span>'
      + '<span class="rd-chip">≈ ' + r.minutes + ' phút</span>'
      + '<span class="rd-chip">Bài ' + (gIdx + 1) + '/' + TOTAL + ' toàn khóa</span>'
      + '</div>'
      + '<h1>' + escHtml(r.title) + '</h1>'
      + '<p class="rd-desc">' + escHtml(r.desc) + '</p>'
      + '</div>'
      + '</div>'
      + '<div class="rd-status-row" id="rdStatusRow"' + (rst === 'done' ? '' : ' hidden') + '>'
      + donePillHtml('rdStatusPill')
      + '</div>'
      + '</header>';

    html += '<details class="rd-toc-collapse" id="rdTocCollapse">'
      + '<summary><span class="rdo-title">Mục lục bài đọc</span><span class="rd-toc-count">' + items.length + ' mục</span></summary>'
      + '<div class="rd-toc-collapse-body">' + tocHtml + '</div></details>';

    html += '<article class="rd-article" id="rdArticle">';

    /* 1. Mục tiêu */
    html += '<section class="rd-sec sec-1" id="muc-1" aria-labelledby="secTitle1">'
      + '<div class="rd-sec-head"><span class="rd-sec-num">01</span><h2 class="rd-sec-title" id="secTitle1">MỤC TIÊU BÀI HỌC</h2></div>'
      + '<ul class="rd-obj">' + (r.objectives || []).map(function (o) { return '<li>' + rich(o) + '</li>'; }).join('') + '</ul>'
      + '</section>';

    /* 2. Lý thuyết */
    html += '<section class="rd-sec sec-2" id="muc-2" aria-labelledby="secTitle2">'
      + '<div class="rd-sec-head"><span class="rd-sec-num">02</span><h2 class="rd-sec-title" id="secTitle2">LÝ THUYẾT</h2></div>'
      + '<div class="rd-body">' + theory.html + '</div>'
      + '</section>';

    /* 3. Ví dụ minh họa */
    html += '<section class="rd-sec sec-3" id="muc-3" aria-labelledby="secTitle3">'
      + '<div class="rd-sec-head"><span class="rd-sec-num">03</span><h2 class="rd-sec-title" id="secTitle3">VÍ DỤ MINH HỌA</h2></div>'
      + examplesHtml(r.examples)
      + '</section>';

    /* 4. Lỗi thường gặp */
    html += '<section class="rd-sec sec-4" id="muc-4" aria-labelledby="secTitle4">'
      + '<div class="rd-sec-head"><span class="rd-sec-num">04</span><h2 class="rd-sec-title" id="secTitle4">CÁC LỖI THƯỜNG GẶP</h2></div>'
      + pitfallsHtml(r.pitfalls)
      + '</section>';

    /* 5. Bài tập thực hành */
    html += '<section class="rd-sec sec-5" id="muc-5" aria-labelledby="secTitle5">'
      + '<div class="rd-sec-head"><span class="rd-sec-num">05</span><h2 class="rd-sec-title" id="secTitle5">BÀI TẬP THỰC HÀNH</h2></div>'
      + exercisesHtml(r.exercises)
      + '</section>';

    html += '</article>';

    /* Điều hướng bài trước / quay lại / bài sau */
    html += '<nav class="rd-pn" aria-label="Bài đọc trước và tiếp theo">';
    if (prevR) {
      html += '<a class="rd-pn-card is-prev" href="#/bai/' + prevR.id + '">'
        + '<span class="rd-pn-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"></path><path d="m11 18-6-6 6-6"></path></svg></span>'
        + '<span class="rd-pn-text"><span class="rd-pn-dir">Bài trước</span><b>' + escHtml(prevR.title) + '</b><small>Chương ' + prevR._chapter.num + ' · Bài ' + prevR.num + '</small></span></a>';
    } else {
      html += '<span class="rd-pn-card is-disabled" aria-disabled="true">'
        + '<span class="rd-pn-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"></path><path d="m11 18-6-6 6-6"></path></svg></span>'
        + '<span class="rd-pn-text"><span class="rd-pn-dir">Bài trước</span><b>Bạn đang ở bài đầu tiên</b><small>Không có bài trước</small></span></span>';
    }
    html += '<a class="rd-pn-card is-mid" href="#/chuong/' + ch.id + '"><span class="rd-pn-text"><span class="rd-pn-dir">Quay lại</span><b>Danh sách bài của chương ' + ch.num + '</b><small>' + ch.readings.length + ' bài đọc</small></span></a>';
    if (nextR) {
      html += '<a class="rd-pn-card is-next" href="#/bai/' + nextR.id + '">'
        + '<span class="rd-pn-text"><span class="rd-pn-dir">Bài tiếp theo</span><b>' + escHtml(nextR.title) + '</b><small>Chương ' + nextR._chapter.num + ' · Bài ' + nextR.num + '</small></span>'
        + '<span class="rd-pn-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg></span></a>';
    } else {
      html += '<span class="rd-pn-card is-disabled is-next" aria-disabled="true">'
        + '<span class="rd-pn-text"><span class="rd-pn-dir">Bài tiếp theo</span><b>Bạn đang ở bài cuối cùng</b><small>Đã hết lộ trình</small></span>'
        + '<span class="rd-pn-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg></span></span>';
    }
    html += '</nav>';

    html += '</div>';

    /* ---------- Cột mục lục phải ---------- */
    html += '<aside class="rd-toc" id="rdToc" aria-label="Mục lục bài đọc">'
      + '<div class="rdo-card rdo-toc-card">'
      + '<div class="rdo-card-head"><span class="rdo-title">Mục lục bài đọc</span><span class="rdo-count">' + items.length + ' mục</span></div>'
      + '<nav class="rdo-scroll" aria-label="Mục lục nội dung bài đọc">' + tocHtml + '</nav>'
      + '</div>'
      + '</aside>';

    html += '</div></div>';

    mainEl.innerHTML = html;
    initReadingEvents(r);
  }

  function initReadingEvents(r) {
    var layout = document.getElementById('rdLayout');
    var tree = document.getElementById('sideTree');
    var sideSearch = document.getElementById('sideSearch');
    var sideFoot = document.getElementById('sideFoot');
    var toggleBtn = mainEl.querySelector('.js-side-open');

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        if (!layout) return;
        var open = isOverlaySide() ? layout.classList.contains('side-open') : !sideCollapsed;
        setSidebarOpen(!open);
      });
    }

    Array.prototype.forEach.call(mainEl.querySelectorAll('.js-side-close'), function (el) {
      el.addEventListener('click', function () {
        setSidebarOpen(false);
      });
    });

    if (sideSearch) {
      sideSearch.value = sideQuery;
      sideSearch.addEventListener('input', function () {
        sideQuery = sideSearch.value;
        if (tree) tree.innerHTML = sidebarTreeHtml(r.id);
      });
    }

    if (tree) {
      tree.addEventListener('click', function (event) {
        var chBtn = event.target.closest('.js-ch-toggle');
        if (chBtn) {
          var chap = chBtn.closest('.rds-chapter');
          if (chap) {
            var open = !chap.classList.contains('is-open');
            chap.classList.toggle('is-open', open);
            chBtn.setAttribute('aria-expanded', String(open));
            openChapters[chap.getAttribute('data-ch')] = open;
          }
          return;
        }
        var link = event.target.closest('a.rds-item');
        if (link && isOverlaySide() && layout) {
          layout.classList.remove('side-open');
          refreshSidebarUI();
        }
      });
    }

    var tocCollapse = document.getElementById('rdTocCollapse');
    if (tocCollapse) {
      tocCollapse.addEventListener('toggle', function () {
        window.requestAnimationFrame(function () { updateScrollProgress(); });
      });
    }

    if (sideFoot) sideFoot.innerHTML = sidebarFootHtml();
    refreshSidebarUI();
    updateScrollProgress();
  }

  function jumpTo(targetId) {
    var target = document.getElementById(targetId);
    if (!target) return;
    var headerH = (head && head.offsetHeight) || 68;
    var sticky = document.getElementById('rdStickyTop');
    var stickyH = sticky ? sticky.offsetHeight : 0;
    var offset = headerH + stickyH + 18;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
    setActiveToc(targetId);
  }

  function keepTocItemVisible(btn) {
    var scroller = btn.closest('.rdo-scroll');
    if (!scroller) return;
    var sRect = scroller.getBoundingClientRect();
    var bRect = btn.getBoundingClientRect();
    if (bRect.top < sRect.top + 8) {
      scroller.scrollTop -= (sRect.top + 8 - bRect.top);
    } else if (bRect.bottom > sRect.bottom - 8) {
      scroller.scrollTop += (bRect.bottom - sRect.bottom + 8);
    }
  }

  function setActiveToc(id) {
    var activeBtn = null;
    Array.prototype.forEach.call(mainEl.querySelectorAll('.rdo-link[data-toc-target]'), function (btn) {
      var on = btn.getAttribute('data-toc-target') === id;
      btn.classList.toggle('is-active', on);
      if (on && btn.closest('.rdo-scroll')) activeBtn = btn;
    });
    if (activeBtn) keepTocItemVisible(activeBtn);
  }

  function updateActiveToc() {
    if (!tocItems.length) return;
    var headerH = (head && head.offsetHeight) || 68;
    var sticky = document.getElementById('rdStickyTop');
    var threshold = headerH + (sticky ? sticky.offsetHeight : 0) + 90;
    var activeId = tocItems[0].id;

    for (var i = 0; i < tocItems.length; i++) {
      var el = document.getElementById(tocItems[i].id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= threshold) {
        activeId = tocItems[i].id;
      } else {
        break;
      }
    }

    /* Nếu đã cuộn tới gần cuối trang, đánh dấu mục cuối */
    var doc = document.documentElement;
    if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
      activeId = tocItems[tocItems.length - 1].id;
    }
    setActiveToc(activeId);
  }

  function updateScrollProgress(fromScroll) {
    var article = document.getElementById('rdArticle');
    if (!article) return;

    /* Tiến độ tính theo phần nội dung bài đọc (#rdArticle): bắt đầu khi đầu bài
       chạm mép dưới thanh sticky, đạt 100% khi cuối bài lọt vào đáy khung nhìn.
       Không tính header, sidebar, mục lục hay điều hướng cuối bài. */
    var headerH = (head && head.offsetHeight) || 68;
    var sticky = document.getElementById('rdStickyTop');
    var stickyH = sticky ? sticky.offsetHeight : 0;
    var vh = window.innerHeight;
    var artRect = article.getBoundingClientRect();
    var artTop = artRect.top + window.scrollY;
    var artBottom = artTop + artRect.height;
    var start = artTop - (headerH + stickyH + 6);
    var end = artBottom - vh;
    var pct;
    if (end <= start) {
      pct = window.scrollY >= end ? 100 : 0;
    } else {
      pct = Math.round(((window.scrollY - start) / (end - start)) * 100);
    }
    pct = Math.max(0, Math.min(100, pct));

    var bar = document.getElementById('rdScrollBar');
    var pct1 = document.getElementById('rdScrollPct');
    var prog = document.getElementById('rdProgBar');
    if (bar) bar.style.width = pct + '%';
    if (pct1) pct1.textContent = pct + '%';
    if (prog) prog.setAttribute('aria-valuenow', String(pct));

    updateActiveToc();

    /* Chỉ ghi nhận tiến độ/hoàn thành khi người dùng thực sự cuộn bài đọc */
    if (!fromScroll || !currentReadingId) return;
    if (pct >= 100 && window.scrollY > 0) {
      completeReading(currentReadingId);
    } else {
      saveReadingPosition(currentReadingId, pct);
    }
  }

  function syncReadingProgressUI(r) {
    var ch = r._chapter;
    var st = statusOf(r.id);
    var row = document.getElementById('rdStatusRow');
    if (row) row.hidden = st !== 'done';
    var pill = document.getElementById('rdStatusPill');
    if (pill) pill.className = 'rd-status is-done';
    Array.prototype.forEach.call(mainEl.querySelectorAll('.rds-item[data-rid="' + r.id + '"]'), function (el) {
      el.setAttribute('data-status', st);
      el.title = actionLabel(st);
    });
    var cDone = chapterDone(ch);
    var chProgEl = mainEl.querySelector('[data-ch-prog="' + ch.id + '"]');
    if (chProgEl) chProgEl.textContent = cDone + '/' + ch.readings.length;

    var sideFoot = document.getElementById('sideFoot');
    if (sideFoot) sideFoot.innerHTML = sidebarFootHtml();
  }

  /* ============================================================
     Router (hash: #/ · #/chuong/:id · #/bai/:rid)
     ============================================================ */
  function parseHash() {
    var raw = (window.location.hash || '').replace(/^#\/?/, '');
    var parts = raw.split('/').filter(Boolean).map(function (p) {
      try { return decodeURIComponent(p); } catch (err) { return p; }
    });
    if (parts[0] === 'chuong' && parts[1] && chapterById[parts[1]]) {
      return { view: 'chapter', chapter: chapterById[parts[1]] };
    }
    if (parts[0] === 'bai' && parts[1] && readingById[parts[1]]) {
      return { view: 'reading', reading: readingById[parts[1]] };
    }
    return { view: 'overview' };
  }

  function closeOverlaySide() {
    var layout = document.getElementById('rdLayout');
    if (!layout) return;
    layout.classList.remove('side-open');
    refreshSidebarUI();
  }

  function scrollTopInstant() {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } catch (err) {
      window.scrollTo(0, 0);
    }
  }

  function route() {
    closeOverlaySide();
    var info = parseHash();
    window.clearTimeout(scrollLogTimer);
    tocItems = [];
    currentReadingId = null;
    var resumePct = 0;

    if (info.view === 'reading') {
      markVisited(info.reading.id);
      currentReadingId = info.reading.id;
      if (statusOf(info.reading.id) !== 'done' && me.positions[info.reading.id] > 0) {
        resumePct = me.positions[info.reading.id];
      }
      viewReading(info.reading);
      var titleTxt = 'CodeSkill — ' + info.reading.title;
      document.title = titleTxt;
    } else if (info.view === 'chapter') {
      viewChapter(info.chapter);
      document.title = 'CodeSkill — Chương ' + info.chapter.num + '. ' + info.chapter.title;
    } else {
      viewOverview();
      document.title = 'CodeSkill — Lộ trình lý thuyết';
    }

    scrollTopInstant();
    if (info.view === 'reading') {
      /* Gọi lại sau khi layout ổn định để thanh tiến độ đúng vị trí */
      var readingNow = info.reading;
      window.requestAnimationFrame(function () {
        if (currentReadingId !== readingNow.id) return;
        if (resumePct > 0) restoreReadingPosition(readingNow, resumePct);
        updateScrollProgress();
      });
    }
    try { mainEl.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
  }

  /* ============================================================
     Sự kiện dùng chung
     ============================================================ */
  var scrollLogTimer = 0;
  var scrollRaf = 0;

  window.addEventListener('scroll', function () {
    if (!document.getElementById('rdArticle')) return;
    if (scrollRaf) return;
    scrollRaf = window.requestAnimationFrame(function () {
      scrollRaf = 0;
      updateScrollProgress(true);
    });
  }, { passive: true });

  window.addEventListener('resize', function () {
    if (!document.getElementById('rdArticle')) return;
    refreshSidebarUI();
    updateScrollProgress();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeNav();
      closeOverlaySide();
      var input = document.getElementById('thSearch');
      var panel = document.getElementById('thSearchPanel');
      if (panel && !panel.hidden) {
        panel.hidden = true;
        if (input) input.focus();
      }
    }
  });

  /* Mục lục bài đọc: ủy quyền một lần duy nhất, không mất sau khi chuyển bài */
  mainEl.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-toc-target]');
    if (!btn) return;
    var targetId = btn.getAttribute('data-toc-target');
    if (!document.getElementById(targetId)) return;
    var collapse = document.getElementById('rdTocCollapse');
    if (collapse && collapse.open) collapse.open = false;
    jumpTo(targetId);
  });

  /* Sao chép code */
  document.addEventListener('click', function (event) {
    var btn = event.target.closest('.t-copy');
    if (!btn) return;
    var box = btn.closest('.t-code');
    if (!box) return;
    var codeEl = box.querySelector('code');
    if (!codeEl) return;
    var text = Array.prototype.map.call(codeEl.querySelectorAll('.code-line'), function (line) {
      return line.textContent;
    }).join('\n');

    function markCopied() {
      btn.classList.add('is-ok');
      btn.textContent = 'Đã chép';
      window.setTimeout(function () {
        btn.classList.remove('is-ok');
        btn.textContent = 'Sao chép';
      }, 1500);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied, function () {
        showToast('Trình duyệt chưa cho phép sao chép tự động.', true);
      });
    } else {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        markCopied();
      } catch (err) {
        showToast('Không thể sao chép đoạn mã.', true);
      }
    }
  });

  window.addEventListener('hashchange', route);

  /* Khởi động */
  if (!window.location.hash) {
    try { window.history.replaceState(null, '', '#/'); } catch (err) { /* ignore */ }
  }
  route();
})();
