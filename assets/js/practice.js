/* ============================================================
   CodeSkill — Luyện code C++ (C++ Playground)
   Editor: Monaco Editor (VS Code engine), dự phòng CodeMirror 5.
   Chạy thật: g++ qua server/server.py (stream + cache bản biên dịch + Stop thật)
   hoặc Judge0 CE (API công khai, biên dịch thật, submit bất đồng bộ + polling).
   Không có kết quả giả: mọi output đều đến từ máy chủ biên dịch.
   ============================================================ */
(function () {
  'use strict';

  var session = window.AuthService && AuthService.getSession();
  var user = (session && session.user) ? session.user : { user_id: 'guest', identity: 'guest', name: 'Khách', role: 'guest' };
  var ROLE_LABELS = window.CSValidation ? CSValidation.ROLE_LABELS : {};

  /* ---------- Header: người dùng, đăng xuất, menu mobile ---------- */
  function initialsOf(name) {
    var parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  var userNameEl = document.getElementById('userName');
  var userRoleEl = document.getElementById('userRole');
  var userInitialsEl = document.getElementById('userInitials');
  var userChip = document.getElementById('userChip');
  if (userNameEl) userNameEl.textContent = user.name;
  if (userRoleEl) userRoleEl.textContent = ROLE_LABELS[user.role] || user.role;
  if (userInitialsEl) userInitialsEl.textContent = initialsOf(user.name);
  if (userChip) userChip.title = user.identity + ' · ' + (ROLE_LABELS[user.role] || user.role);

  var logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      var go = function () { window.location.replace('login.html'); };
      if (window.AuthService) Promise.resolve(AuthService.logout()).then(go, go);
      else go();
    });
  }

  var head = document.getElementById('homeHead');
  function onScroll() {
    if (head) head.classList.toggle('scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var burger = document.getElementById('navBurger');
  var nav = document.getElementById('homeNav');
  if (burger && nav) {
    burger.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var open = !nav.classList.contains('open');
      nav.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (ev) {
      if (!nav.classList.contains('open')) return;
      if (ev.target.closest('#homeNav') || ev.target.closest('#navBurger')) return;
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  }

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById('toast');
  var toastText = document.getElementById('toastText');
  var toastTimer = 0;
  var toastHideTimer = 0;
  function toast(message, isError) {
    if (!toastEl) return;
    window.clearTimeout(toastTimer);
    window.clearTimeout(toastHideTimer);
    toastEl.classList.remove('is-leaving');
    toastEl.classList.toggle('is-error', !!isError);
    toastText.textContent = message;
    toastEl.hidden = false;
    toastTimer = window.setTimeout(function () {
      toastEl.classList.add('is-leaving');
      toastHideTimer = window.setTimeout(function () {
        toastEl.hidden = true;
        toastEl.classList.remove('is-leaving', 'is-error');
      }, 230);
    }, 3000);
  }

  /* ---------- DOM ---------- */
  var app = document.getElementById('pcApp');
  var qrefEl = document.getElementById('pcQref');
  var qrefToggle = document.getElementById('pcQuickRefToggle');
  var pqClose = document.getElementById('pqClose');
  var navQuickRef = document.getElementById('navQuickRef');
  var editorPane = document.getElementById('pcEditorPane');
  var editorHost = document.getElementById('pcEditorHost');
  var codeTextarea = document.getElementById('pcCode');
  var cursorEl = document.getElementById('pcCursor');
  var selEl = document.getElementById('pcSelInfo');
  var saveStateEl = document.getElementById('pcSaveState');
  var linesEl = document.getElementById('pcSbLines');
  var engineEl = document.getElementById('pcEditorEngine');
  var footHintEl = document.getElementById('pcFootHint');
  var stdinEl = document.getElementById('pcStdin');
  var languageSelect = document.getElementById('pcLanguage');
  var activeLanguage = 'cpp';
  var inputMetaEl = document.getElementById('pcInputMeta');
  var clearInputBtn = document.getElementById('pcClearInput');
  var sampleInputBtn = document.getElementById('pcSampleInput');
  var inputPaneEl = document.getElementById('pcInputPane');
  var runBtn = document.getElementById('pcRun');
  var runLabel = document.getElementById('pcRunLabel');
  var stopBtn = document.getElementById('pcStopBtn');
  var restartBtn = document.getElementById('pcRestartBtn');
  var saveBtn = document.getElementById('pcSaveBtn');
  var downloadBtn = document.getElementById('pcDownloadBtn');
  var undoBtn = document.getElementById('pcUndoBtn');
  var redoBtn = document.getElementById('pcRedoBtn');
  var findBtn = document.getElementById('pcFindBtn');
  var fullscreenBtn = document.getElementById('pcFullscreenBtn');
  var statusChip = document.getElementById('pcStatusChip');
  var runStateEl = document.getElementById('pcRunState');
  var runStateDot = document.getElementById('pcRunStateDot');
  var timingEl = document.getElementById('pcTiming');
  var consoleEl = document.getElementById('pcConsole');
  var consoleEmpty = document.getElementById('pcConsoleEmpty');
  var outEl = document.getElementById('pcOut');
  var errEl = document.getElementById('pcErr');
  var runNoteEl = document.getElementById('pcRunNote');
  var clearOutputBtn = document.getElementById('pcClearOutput');
  var copyOutputBtn = document.getElementById('pcCopyOutput');
  var tabOutput = document.getElementById('pcTabOutput');
  var tabProblems = document.getElementById('pcTabProblems');
  var problemsView = document.getElementById('pcProblemsView');
  var problemsEmpty = document.getElementById('pcProblemsEmpty');
  var problemList = document.getElementById('pcProblemList');
  var problemsCount = document.getElementById('pcProblemsCount');
  var copyTopBtn = document.getElementById('pcCopyTop');
  var toolsBtn = document.getElementById('pcToolsBtn');
  var toolsMenu = document.getElementById('pcToolsMenu');
  var cmdMinimap = document.getElementById('pcCmdMinimap');
  var compilerEl = document.getElementById('pcCompiler');
  var envDot = document.getElementById('pcEnvDot');
  var toolbarEl = document.getElementById('pcToolbar');
  var toolbarMoreBtn = document.getElementById('pcToolbarMore');
  var gridEl = document.getElementById('pcGrid');
  var splitterEl = document.getElementById('pcSplitter');
  var editorPaneForTest = editorPane;

  var SAMPLE = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    '    cout << "Hello CodeSkill!" << endl;',
    '    return 0;',
    '}'
  ].join('\n');

  /* ---------- Lưu trữ theo người dùng ---------- */
  var STORAGE_KEY = 'baitaplon.codeskill.practice.v1';
  function userKey() {
    return String(user.user_id || user.identity || 'guest');
  }
  function readStore() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      return parsed && parsed.users ? parsed : { users: {} };
    } catch (err) {
      return { users: {} };
    }
  }
  function loadRecord() {
    var store = readStore();
    var rec = store.users[userKey()];
    return rec && typeof rec === 'object' ? rec : {};
  }
  function persistRecord(patch) {
    var store = readStore();
    var prev = store.users[userKey()] || {};
    var next = {};
    var k;
    for (k in prev) if (Object.prototype.hasOwnProperty.call(prev, k)) next[k] = prev[k];
    for (k in patch) if (Object.prototype.hasOwnProperty.call(patch, k)) next[k] = patch[k];
    store.users[userKey()] = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      return true;
    } catch (err) {
      return false;
    }
  }

  var stored = loadRecord();
  var fontSizes = [12, 13, 14, 15, 16, 17, 18, 19, 20, 22];
  var fontSize = fontSizes.indexOf(Number(stored.fontSize)) >= 0 ? Number(stored.fontSize) : 14;
  var isLight = stored.light === true;
  var lineNumbersOn = typeof stored.lineNumbers === 'boolean' ? stored.lineNumbers : true;
  var minimapOn = stored.minimap !== false;
  var wordWrapOn = stored.wordWrap === true;
  var editorRatio = 0.56;
  if (typeof stored.editorRatio === 'number' && isFinite(stored.editorRatio)) {
    editorRatio = Math.min(0.78, Math.max(0.32, stored.editorRatio));
  }

  /* ---------- Tiện ích ---------- */
  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function norm(s) {
    s = String(s || '').toLowerCase();
    if (s.normalize) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return s.replace(/đ/g, 'd').replace(/\s+/g, ' ').trim();
  }
  function setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }
  function fmtSec(ms) {
    return (Math.max(0, Number(ms) || 0) / 1000).toFixed(2) + 's';
  }
  function clockOf(ts) {
    try {
      return new Date(ts).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    } catch (err) {
      return '';
    }
  }
  function normalizeText(s) {
    return String(s == null ? '' : s).replace(/\r\n/g, '\n');
  }

  /* ---------- Tô màu cú pháp C++ (dùng .qr-tok-* của quick-ref.css) ---------- */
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

  /* ---------- Sao chép (clipboard + fallback) ---------- */
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.className = 'pc-offscreen';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text, successMsg, done) {
    function finish(ok) {
      if (done) done(ok);
      toast(ok ? successMsg : 'Không sao chép được — hãy bôi đen và dùng Ctrl+C.', !ok);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        finish(true);
      }).catch(function () {
        finish(legacyCopy(text));
      });
    } else {
      finish(legacyCopy(text));
    }
  }

  /* ============================================================
     TRÌNH SOẠN THẢO — Monaco Editor (chính) / CodeMirror 5 (dự phòng)
     Cùng một adapter API để phần còn lại không phụ thuộc engine.
     ============================================================ */
  var pendingPractice = window.CSDraftVault && window.CSDraftVault.consumePendingReturn('practice');
  var initialCode = (pendingPractice && typeof pendingPractice.code === 'string')
    ? pendingPractice.code
    : (typeof stored.code === 'string' ? stored.code : SAMPLE);
  if (pendingPractice && typeof pendingPractice.code === 'string') {
    persistRecord({ code: initialCode, updatedAt: Date.now() });
  }
  codeTextarea.value = initialCode;
  stdinEl.value = typeof stored.stdin === 'string' ? stored.stdin : '';

  window.CSBeforeLoginStash = function () {
    if (window.CSDraftVault) window.CSDraftVault.stashPendingReturn('practice', 'main', getCode());
  };

  var editor = null;
  var editorEngine = '';
  var editorBooted = false;

  function layoutNow() {
    if (editor) {
      try { editor.layout(); } catch (err) { /* bỏ qua */ }
    }
  }

  var layoutRaf = 0;
  function refreshEditor() {
    if (layoutRaf) return;
    layoutRaf = window.requestAnimationFrame(function () {
      layoutRaf = 0;
      layoutNow();
    });
  }

  function getCode() {
    return editor ? editor.getValue() : codeTextarea.value;
  }

  function initCodeMirror() {
    if (!window.CodeMirror) {
      editorHost.classList.remove('is-loading');
      editorHost.removeAttribute('data-loading');
      if (consoleEmpty) {
        consoleEmpty.innerHTML = '<strong>Không tải được trình soạn thảo</strong><p>Kiểm tra thư mục assets/vendor/ rồi tải lại trang.</p>';
      }
      setText(engineEl, 'Không có editor');
      return null;
    }
    var cm = window.CodeMirror.fromTextArea(codeTextarea, {
      mode: 'text/x-c++src',
      lineNumbers: lineNumbersOn,
      indentUnit: 4,
      tabSize: 4,
      indentWithTabs: false,
      electricChars: true,
      smartIndent: true,
      matchBrackets: true,
      autoCloseBrackets: true,
      foldGutter: true,
      gutters: ['CodeMirror-linenumbers', 'CodeMirror-foldgutter'],
      styleActiveLine: true,
      lineWrapping: wordWrapOn,
      undoDepth: 300,
      extraKeys: {
        Tab: function (c) {
          if (c.somethingSelected()) c.indentSelection('add');
          else c.replaceSelection('    ', 'end');
        },
        'Shift-Tab': function (c) { c.indentSelection('subtract'); }
      }
    });
    var changeCbs = [];
    var cursorCbs = [];
    cm.on('change', function () { changeCbs.forEach(function (cb) { cb(); }); });
    cm.on('cursorActivity', function () { cursorCbs.forEach(function (cb) { cb(); }); });
    cm.getWrapperElement().style.fontSize = fontSize + 'px';
    return {
      engine: 'codemirror',
      capabilities: { minimap: false },
      getValue: function () { return cm.getValue(); },
      setValue: function (v) { cm.setValue(v); },
      setLanguage: function (lang) { cm.setOption('mode', lang === 'cpp' ? 'text/x-c++src' : 'text/plain'); },
      focus: function () { cm.focus(); },
      onChange: function (cb) { changeCbs.push(cb); },
      onCursor: function (cb) { cursorCbs.push(cb); },
      getCursorInfo: function () {
        var c = cm.getCursor();
        var sel = cm.getSelection();
        return {
          line: c.line + 1,
          col: c.ch + 1,
          selectedChars: sel ? sel.length : 0,
          selectedLines: sel ? sel.split('\n').length : 0
        };
      },
      getLineCount: function () { return cm.lineCount(); },
      undo: function () { cm.undo(); },
      redo: function () { cm.redo(); },
      find: function () { cm.focus(); cm.execCommand('find'); },
      replace: function () { cm.focus(); cm.execCommand('replace'); },
      setFontSize: function (px) { cm.getWrapperElement().style.fontSize = px + 'px'; },
      setLineNumbers: function (on) { cm.setOption('lineNumbers', on); },
      setMinimap: function () { /* CodeMirror 5 không có minimap */ },
      setWordWrap: function (on) { cm.setOption('lineWrapping', on); },
      setTheme: function () { /* đổi qua class .is-light */ },
      layout: function () { try { cm.refresh(); } catch (err) { /* bỏ qua */ } },
      jumpTo: function (line, col) {
        cm.setCursor({ line: Math.max(0, (line || 1) - 1), ch: Math.max(0, (col || 1) - 1) });
        cm.scrollIntoView(null, 80);
        cm.focus();
      },
      setMarkers: function () { /* Problems vẫn hoạt động, chưa có gạch chân trong CodeMirror */ },
      clearMarkers: function () { }
    };
  }

  /* ---------- Monaco: nạp loader + module, theme, gợi ý ---------- */
  var monacoPromise = null;
  function loadMonaco() {
    if (monacoPromise) return monacoPromise;
    monacoPromise = new Promise(function (resolve, reject) {
      var base = new URL('assets/vendor/monaco/vs', document.baseURI).href.replace(/\/$/, '');
      var settled = false;
      function fail(msg) {
        if (settled) return;
        settled = true;
        reject(new Error(msg));
      }
      var timer = window.setTimeout(function () { fail('Hết thời gian tải Monaco Editor.'); }, 9000);
      function onReady() {
        if (settled) return;
        try {
          if (!window.require || typeof window.require.config !== 'function') {
            fail('Thiếu AMD loader của Monaco.');
            return;
          }
          window.require.config({ paths: { vs: base } });
          window.require(['vs/editor/editor.main'], function () {
            if (settled) return;
            window.clearTimeout(timer);
            if (!window.monaco || !window.monaco.editor) {
              fail('Monaco không khởi tạo được.');
              return;
            }
            settled = true;
            resolve(window.monaco);
          }, function (err) {
            window.clearTimeout(timer);
            fail('Không tải được module Monaco: ' + ((err && err.message) || err));
          });
        } catch (err) {
          window.clearTimeout(timer);
          fail(err && err.message ? err.message : String(err));
        }
      }
      if (window.require && typeof window.require.config === 'function') {
        onReady();
        return;
      }
      var script = document.createElement('script');
      script.src = base + '/loader.js';
      script.async = true;
      script.onload = onReady;
      script.onerror = function () {
        window.clearTimeout(timer);
        fail('Không tải được loader.js của Monaco.');
      };
      document.head.appendChild(script);
    });
    return monacoPromise;
  }

  var CPP_SUGGESTIONS = [
    { label: 'int', detail: 'kiểu số nguyên' },
    { label: 'float', detail: 'kiểu số thực' },
    { label: 'double', detail: 'kiểu số thực độ chính xác cao' },
    { label: 'char', detail: 'kiểu ký tự' },
    { label: 'string', detail: 'kiểu chuỗi (std::string)' },
    { label: 'bool', detail: 'kiểu logic true/false' },
    { label: 'long', detail: 'số nguyên dài' },
    { label: 'const', detail: 'hằng số' },
    { label: 'if', detail: 'rẽ nhánh nếu' },
    { label: 'else', detail: 'rẽ nhánh ngược lại' },
    { label: 'for', detail: 'vòng lặp for' },
    { label: 'while', detail: 'vòng lặp while' },
    { label: 'do while', detail: 'vòng lặp do…while', insertText: 'do {\n    $0\n} while (${1:condition});', snippet: true },
    { label: 'switch', detail: 'cấu trúc lựa chọn switch' },
    { label: 'case', detail: 'nhánh trong switch' },
    { label: 'break', detail: 'thoát khỏi vòng lặp / switch' },
    { label: 'continue', detail: 'bỏ qua phần còn lại của lượt lặp' },
    { label: 'return', detail: 'trả về giá trị / kết thúc hàm' },
    { label: 'void', detail: 'kiểu không trả về' },
    { label: 'class', detail: 'khai báo lớp' },
    { label: 'public', detail: 'phạm vi truy cập công khai' },
    { label: 'private', detail: 'phạm vi truy cập riêng' },
    { label: 'protected', detail: 'phạm vi truy cập bảo vệ' },
    { label: 'cout', detail: 'xuất dữ liệu ra màn hình' },
    { label: 'cin', detail: 'nhập dữ liệu từ stdin' },
    { label: 'endl', detail: 'xuống dòng và xả bộ đệm' },
    { label: 'getline', detail: 'đọc cả một dòng (kể cả khoảng trắng)' }
  ];
  var cppSuggestionIndex = {};
  CPP_SUGGESTIONS.forEach(function (k) { cppSuggestionIndex[k.label] = true; });

  var monacoInitialized = false;
  function initMonacoLanguage(monaco) {
    if (monacoInitialized) return;
    monacoInitialized = true;

    monaco.editor.defineTheme('codeskill-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'keyword', foreground: '7FB2FF', fontStyle: 'bold' },
        { token: 'keyword.directive', foreground: 'C9A7FF' },
        { token: 'keyword.directive.include', foreground: 'C9A7FF' },
        { token: 'type', foreground: '5DD6C8', fontStyle: 'bold' },
        { token: 'type.identifier', foreground: '5DD6C8' },
        { token: 'identifier', foreground: 'D7E5F4' },
        { token: 'variable', foreground: 'A9D1FF' },
        { token: 'string', foreground: 'F2C46D' },
        { token: 'string.escape', foreground: 'A6E3A1' },
        { token: 'string.include.identifier', foreground: 'F2C46D' },
        { token: 'string.include.identifier.angle', foreground: 'F2C46D' },
        { token: 'number', foreground: 'A6E3A1' },
        { token: 'comment', foreground: '6B8AA8', fontStyle: 'italic' },
        { token: 'operator', foreground: '9FB3C8' },
        { token: 'delimiter', foreground: '7E93AB' },
        { token: 'annotation', foreground: 'F0D56B' }
      ],
      colors: {
        'editor.background': '#050d18',
        'editor.foreground': '#d7e5f4',
        'editor.lineHighlightBackground': '#0a1b2b',
        'editor.lineHighlightBorder': '#00000000',
        'editorLineNumber.foreground': '#3f6177',
        'editorLineNumber.activeForeground': '#8fd3bd',
        'editorCursor.foreground': '#a5eb27',
        'editor.selectionBackground': '#1b4a5e',
        'editor.inactiveSelectionBackground': '#123544',
        'editor.selectionHighlightBackground': '#0e3a4a',
        'editor.wordHighlightBackground': '#12394a88',
        'editor.wordHighlightStrongBackground': '#1a4a4077',
        'editor.findMatchBackground': '#7a5a1a99',
        'editor.findMatchHighlightBackground': '#3f6a2a66',
        'editorBracketMatch.background': '#12384a80',
        'editorBracketMatch.border': '#00f5d4',
        'editorBracketHighlight.foreground1': '#7fb2ff',
        'editorBracketHighlight.foreground2': '#f2c46d',
        'editorBracketHighlight.foreground3': '#c9a7ff',
        'editorBracketHighlight.foreground4': '#5dd6c8',
        'editorBracketHighlight.foreground5': '#a6e3a1',
        'editorBracketHighlight.foreground6': '#ff9bb3',
        'editorGutter.background': '#040b14',
        'editorIndentGuide.background1': '#122334',
        'editorIndentGuide.activeBackground1': '#1f4a55',
        'editorWhitespace.foreground': '#1b3346',
        'editorWidget.background': '#081725',
        'editorWidget.border': '#1b4a4f',
        'editorSuggestWidget.background': '#081725',
        'editorSuggestWidget.border': '#1e5a5a',
        'editorSuggestWidget.foreground': '#d7e5f4',
        'editorSuggestWidget.selectedBackground': '#123a44',
        'editorSuggestWidget.highlightForeground': '#a5eb27',
        'editorHoverWidget.background': '#081725',
        'editorHoverWidget.border': '#1b4a4f',
        'scrollbarSlider.background': '#1f4a5566',
        'scrollbarSlider.hoverBackground': '#2a6570aa',
        'scrollbarSlider.activeBackground': '#3a8a90cc',
        'minimap.background': '#040b14',
        'focusBorder': '#00f5d4',
        'list.hoverBackground': '#0f2a3a',
        'list.activeSelectionBackground': '#123a44',
        'input.background': '#040f1a',
        'input.border': '#1b4a4f',
        'dropdown.background': '#081725',
        'dropdown.border': '#1b4a4f',
        'menu.background': '#081725',
        'menu.foreground': '#d7e5f4',
        'menu.selectionBackground': '#123a44',
        'widget.shadow': '#00000088'
      }
    });

    monaco.editor.defineTheme('codeskill-light', {
      base: 'vs',
      inherit: true,
      rules: [
        { token: 'keyword', foreground: '7C3AED', fontStyle: 'bold' },
        { token: 'keyword.directive', foreground: '7C3AED' },
        { token: 'keyword.directive.include', foreground: '7C3AED' },
        { token: 'type', foreground: '0F766E', fontStyle: 'bold' },
        { token: 'type.identifier', foreground: '0F766E' },
        { token: 'identifier', foreground: '20303F' },
        { token: 'variable', foreground: '1D4ED8' },
        { token: 'string', foreground: 'B45309' },
        { token: 'string.escape', foreground: '15803D' },
        { token: 'string.include.identifier', foreground: 'B45309' },
        { token: 'string.include.identifier.angle', foreground: 'B45309' },
        { token: 'number', foreground: '15803D' },
        { token: 'comment', foreground: '6B7280', fontStyle: 'italic' },
        { token: 'operator', foreground: '475569' },
        { token: 'delimiter', foreground: '64748B' },
        { token: 'annotation', foreground: 'B45309' }
      ],
      colors: {
        'editor.background': '#f4f7fb',
        'editor.foreground': '#20303f',
        'editor.lineHighlightBackground': '#eaf2fa',
        'editor.lineHighlightBorder': '#00000000',
        'editorLineNumber.foreground': '#8fa3b5',
        'editorLineNumber.activeForeground': '#0f766e',
        'editorCursor.foreground': '#0f7a5a',
        'editor.selectionBackground': '#bfe6df',
        'editor.inactiveSelectionBackground': '#d5ece8',
        'editor.selectionHighlightBackground': '#cdeae4',
        'editorBracketMatch.background': '#cdeae4',
        'editorBracketMatch.border': '#0f766e',
        'editorGutter.background': '#e9eff6',
        'editorIndentGuide.background1': '#dbe5ee',
        'editorIndentGuide.activeBackground1': '#9fc4c0',
        'editorWidget.background': '#ffffff',
        'editorWidget.border': '#cbd8e4',
        'editorSuggestWidget.background': '#ffffff',
        'editorSuggestWidget.border': '#cbd8e4',
        'editorSuggestWidget.foreground': '#20303f',
        'editorSuggestWidget.selectedBackground': '#dff1ee',
        'editorSuggestWidget.highlightForeground': '#0f766e',
        'scrollbarSlider.background': '#94a9bc55',
        'scrollbarSlider.hoverBackground': '#7d95aa88',
        'scrollbarSlider.activeBackground': '#64748baa',
        'minimap.background': '#eef3f8',
        'focusBorder': '#0f766e'
      }
    });

    function completionRange(model, position) {
      var word = model.getWordUntilPosition(position);
      return {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn
      };
    }

    var provider = {
      triggerCharacters: [],
      provideCompletionItems: function (model, position) {
        var range = completionRange(model, position);
        var word = model.getWordUntilPosition(position);
        var prefix = (word.word || '').toLowerCase();
        var items = [];
        var kindKeyword = monaco.languages.CompletionItemKind.Keyword;
        var kindSnippet = monaco.languages.CompletionItemKind.Snippet || kindKeyword;
        var insertAsSnippet = monaco.languages.CompletionItemInsertTextRule
          ? monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet : 4;
        for (var i = 0; i < CPP_SUGGESTIONS.length; i++) {
          var k = CPP_SUGGESTIONS[i];
          if (prefix && k.label.toLowerCase().indexOf(prefix) !== 0) continue;
          var item = {
            label: k.label,
            kind: k.snippet ? kindSnippet : kindKeyword,
            detail: k.detail,
            documentation: 'C++ · ' + k.detail,
            insertText: k.insertText || k.label,
            filterText: k.label,
            sortText: '1_' + String(i + 100).slice(1),
            range: range
          };
          if (k.snippet) item.insertTextRules = insertAsSnippet;
          items.push(item);
        }
        /* Biến/hàm đã khai báo trong chương trình hiện tại */
        try {
          var text = model.getValue();
          var re = /\b(?:int|long|short|float|double|char|bool|string|auto|void|size_t)\s+([A-Za-z_]\w*)/g;
          var m;
          var seen = {};
          var added = 0;
          while ((m = re.exec(text)) !== null && added < 40) {
            var name = m[1];
            if (name === word.word || seen[name] || cppSuggestionIndex[name]) continue;
            if (/^(if|else|for|while|return|switch|case|break|continue)$/.test(name)) continue;
            seen[name] = true;
            if (prefix && name.toLowerCase().indexOf(prefix) !== 0) continue;
            items.push({
              label: name,
              kind: monaco.languages.CompletionItemKind.Variable,
              detail: 'biến trong chương trình',
              insertText: name,
              filterText: name,
              sortText: '2_' + String(added + 100).slice(1),
              range: range
            });
            added++;
          }
        } catch (err) { /* bỏ qua */ }
        return { suggestions: items };
      }
    };
    try {
      monaco.languages.registerCompletionItemProvider('cpp', provider);
    } catch (err) { /* bỏ qua */ }
  }

  function initMonaco(m, monaco) {
    initMonacoLanguage(monaco);
    var opts = {
      value: initialCode,
      language: 'cpp',
      theme: isLight ? 'codeskill-light' : 'codeskill-dark',
      automaticLayout: false,
      fontSize: fontSize,
      lineHeight: Math.round(fontSize * 1.62),
      fontFamily: "'JetBrains Mono', Consolas, 'Courier New', monospace",
      fontLigatures: false,
      letterSpacing: 0,
      lineNumbers: lineNumbersOn ? 'on' : 'off',
      lineNumbersMinChars: 3,
      lineDecorationsWidth: 8,
      glyphMargin: false,
      minimap: { enabled: minimapOn, renderCharacters: false, maxColumn: 80, scale: 1, showSlider: 'mouseover' },
      scrollbar: {
        verticalScrollbarSize: 9,
        horizontalScrollbarSize: 9,
        useShadows: false,
        alwaysConsumeMouseWheel: false
      },
      smoothScrolling: false,
      mouseWheelZoom: false,
      cursorBlinking: 'blink',
      cursorSmoothCaretAnimation: 'off',
      cursorWidth: 2,
      cursorStyle: 'line',
      renderLineHighlight: 'all',
      renderLineHighlightOnlyWhenFocus: false,
      matchBrackets: 'always',
      autoClosingBrackets: 'always',
      autoClosingQuotes: 'always',
      autoClosingOvertype: 'auto',
      autoIndent: 'full',
      formatOnType: false,
      formatOnPaste: false,
      folding: true,
      showFoldingControls: 'mouseover',
      bracketPairColorization: { enabled: true, independentColorPoolPerBracketType: true },
      guides: { bracketPairs: true, indentation: true, highlightActiveIndentation: true },
      tabSize: 4,
      insertSpaces: true,
      detectIndentation: false,
      wordWrap: wordWrapOn ? 'on' : 'off',
      wrappingIndent: 'indent',
      wordBasedSuggestions: 'off',
      quickSuggestions: { other: true, comments: false, strings: false },
      quickSuggestionsDelay: 220,
      suggestOnTriggerCharacters: false,
      tabCompletion: 'off',
      acceptSuggestionOnEnter: 'on',
      snippetSuggestions: 'inline',
      parameterHints: { enabled: false },
      lightbulb: { enabled: 'off' },
      stickyScroll: { enabled: false },
      colorDecorators: false,
      links: false,
      inlineSuggest: { enabled: false },
      scrollBeyondLastLine: false,
      padding: { top: 10, bottom: 10 },
      renderWhitespace: 'none',
      fixedOverflowWidgets: true,
      contextmenu: true,
      multiCursorModifier: 'alt',
      multiCursorPaste: 'spread',
      selectionHighlight: true,
      occurrencesHighlight: 'singleFile',
      overviewRulerLanes: 0,
      hideCursorInOverviewRuler: true,
      ariaLabel: 'Trình soạn thảo code C++'
    };
    var ed = m.editor.create(editorHost, opts);
    var model = ed.getModel();
    var changeCbs = [];
    var cursorCbs = [];
    ed.onDidChangeModelContent(function () {
      for (var i = 0; i < changeCbs.length; i++) changeCbs[i]();
    });
    ed.onDidChangeCursorSelection(function () {
      for (var i = 0; i < cursorCbs.length; i++) cursorCbs[i]();
    });
    return {
      engine: 'monaco',
      capabilities: { minimap: true },
      getValue: function () { return model.getValue(); },
      setValue: function (v) { model.setValue(v); },
      setLanguage: function (lang) { m.editor.setModelLanguage(model, lang === 'python' ? 'python' : 'cpp'); },
      focus: function () { ed.focus(); },
      onChange: function (cb) { changeCbs.push(cb); },
      onCursor: function (cb) { cursorCbs.push(cb); },
      getCursorInfo: function () {
        var pos = ed.getPosition() || { lineNumber: 1, column: 1 };
        var sel = ed.getSelection();
        var chars = 0, lines = 0;
        if (sel && !sel.isEmpty()) {
          var txt = model.getValueInRange(sel);
          chars = txt.length;
          lines = txt.split('\n').length;
        }
        return { line: pos.lineNumber, col: pos.column, selectedChars: chars, selectedLines: lines };
      },
      getLineCount: function () { return model.getLineCount(); },
      undo: function () { ed.trigger('codeskill', 'undo', null); },
      redo: function () { ed.trigger('codeskill', 'redo', null); },
      find: function () {
        ed.focus();
        var a = ed.getAction('actions.find');
        if (a) a.run();
      },
      replace: function () {
        ed.focus();
        var a = ed.getAction('editor.action.startFindReplaceAction');
        if (a) a.run();
      },
      setFontSize: function (px) {
        ed.updateOptions({ fontSize: px, lineHeight: Math.round(px * 1.62) });
      },
      setLineNumbers: function (on) { ed.updateOptions({ lineNumbers: on ? 'on' : 'off' }); },
      setMinimap: function (on) {
        ed.updateOptions({ minimap: { enabled: !!on, renderCharacters: false, maxColumn: 80, scale: 1, showSlider: 'mouseover' } });
      },
      setWordWrap: function (on) { ed.updateOptions({ wordWrap: on ? 'on' : 'off' }); },
      setTheme: function (light) { m.editor.setTheme(light ? 'codeskill-light' : 'codeskill-dark'); },
      layout: function () { try { ed.layout(); } catch (err) { /* bỏ qua */ } },
      jumpTo: function (line, col) {
        var total = model.getLineCount();
        var ln = Math.max(1, Math.min(total, line || 1));
        var maxCol = model.getLineMaxColumn(ln);
        var column = Math.max(1, Math.min(maxCol, col || 1));
        ed.setPosition({ lineNumber: ln, column: column });
        ed.revealLineInCenter(ln);
        ed.focus();
      },
      setMarkers: function (items) {
        if (!items || !items.length) {
          m.editor.setModelMarkers(model, 'codeskill-gpp', []);
          return;
        }
        var markers = [];
        for (var i = 0; i < items.length; i++) {
          var it = items[i];
          var ln = Math.max(1, Math.min(model.getLineCount(), it.line || 1));
          var maxCol = model.getLineMaxColumn(ln);
          var col = Math.max(1, Math.min(maxCol, it.col || 1));
          markers.push({
            severity: it.severity === 'warning' ? m.MarkerSeverity.Warning : m.MarkerSeverity.Error,
            startLineNumber: ln,
            startColumn: col,
            endLineNumber: ln,
            endColumn: Math.min(maxCol, col + 1),
            message: (it.file || 'main.cpp') + ':' + it.line + ':' + it.col + ' — ' + it.message,
            source: 'g++'
          });
        }
        m.editor.setModelMarkers(model, 'codeskill-gpp', markers);
      },
      clearMarkers: function () { m.editor.setModelMarkers(model, 'codeskill-gpp', []); }
    };
  }

  function finishEditorBoot() {
    editorBooted = true;
    if (!editor) return;
    editorHost.classList.remove('is-loading');
    editorHost.removeAttribute('data-loading');
    editorEngine = editor.engine;
    setText(engineEl, editorEngine === 'monaco' ? 'Monaco Editor' : 'CodeMirror 5');
    if (engineEl) {
      engineEl.title = editorEngine === 'monaco'
        ? 'Trình soạn thảo: Monaco Editor 0.52 (nhân của VS Code) — tải cục bộ từ assets/vendor/monaco'
        : 'Trình soạn thảo: CodeMirror 5 (chế độ dự phòng)';
    }
    if (cmdMinimap) cmdMinimap.hidden = !editor.capabilities.minimap;
    if (footHintEl) {
      footHintEl.textContent = editorEngine === 'monaco'
        ? 'F5 chạy · Alt+kéo chọn nhiều dòng · Ctrl+D chọn từ kế tiếp'
        : 'F5 chạy · Tab thụt lề · Ctrl+F tìm';
    }
    if (codeTextarea) codeTextarea.hidden = true;
    applyEditorSettings();
    editor.onChange(function () {
      scheduleSave();
      updateLineCount();
    });
    editor.onCursor(updateCursorInfo);
    updateCursorInfo();
    layoutNow();
    window.setTimeout(layoutNow, 60);
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () { refreshEditor(); });
    }
  }

  function bootEditor() {
    if (location.protocol === 'file:') {
      /* file://: worker của Monaco bị trình duyệt chặn → dùng CodeMirror 5 ngay */
      editor = initCodeMirror();
      finishEditorBoot();
      return Promise.resolve(editor);
    }
    editorHost.classList.add('is-loading');
    editorHost.setAttribute('data-loading', 'Đang tải Monaco Editor…');
    return loadMonaco().then(function (m) {
      editor = initMonaco(m, m);
      finishEditorBoot();
      return editor;
    }).catch(function (err) {
      if (window.console && console.warn) {
        console.warn('[CodeSkill] Monaco không khả dụng, chuyển sang CodeMirror 5:', (err && err.message) || err);
      }
      editor = initCodeMirror();
      finishEditorBoot();
      return editor;
    });
  }

  /* ---------- Cấu hình hiển thị editor ---------- */
  function applyEditorSettings() {
    if (editor) {
      editor.setFontSize(fontSize);
      editor.setLineNumbers(lineNumbersOn);
      editor.setTheme(isLight);
      editor.setMinimap(minimapOn);
      editor.setWordWrap(wordWrapOn);
    }
    editorPane.classList.toggle('is-light', isLight);
    editorPane.classList.toggle('is-minimap-off', !minimapOn);
    refreshEditor();
  }

  function updateLineCount() {
    if (!editor) return;
    setText(linesEl, editor.getLineCount() + ' dòng');
  }

  function updateCursorInfo() {
    if (!editor) return;
    var info = editor.getCursorInfo();
    setText(cursorEl, 'Dòng ' + info.line + ', Cột ' + info.col);
    var selText = 'Không có vùng chọn';
    if (info.selectedChars > 0) {
      selText = info.selectedLines > 1
        ? ('Đã chọn ' + info.selectedLines + ' dòng')
        : ('Đã chọn ' + info.selectedChars + ' ký tự');
    }
    setText(selEl, selText);
    updateLineCount();
  }

  /* ---------- Lưu code + Input ---------- */
  var saveTimer = 0;
  function saveRecordNow(notify) {
    var ok = persistRecord({
      code: getCode(),
      stdin: stdinEl.value,
      fontSize: fontSize,
      light: isLight,
      lineNumbers: lineNumbersOn,
      minimap: minimapOn,
      wordWrap: wordWrapOn,
      editorRatio: editorRatio,
      updatedAt: Date.now()
    });
    var time = clockOf(Date.now());
    if (saveStateEl) {
      saveStateEl.textContent = ok ? ('Đã lưu ' + time) : 'Không lưu được (localStorage bị chặn)';
      saveStateEl.classList.toggle('is-error', !ok);
      saveStateEl.title = ok ? 'Đã lưu code và Input lúc ' + time : 'localStorage bị chặn';
    }
    if (notify) {
      toast(ok ? 'Đã lưu code và dữ liệu nhập.' : 'Không lưu được vào localStorage.', !ok);
    }
    return ok;
  }

  function scheduleSave() {
    if (saveStateEl) {
      saveStateEl.textContent = 'Đang lưu…';
      saveStateEl.classList.remove('is-error');
    }
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(function () { saveRecordNow(false); }, 650);
  }

  function updateInputMeta() {
    if (!inputMetaEl) return;
    var v = stdinEl.value;
    var lineCount = v === '' ? 0 : v.split('\n').length;
    inputMetaEl.textContent = lineCount + ' dòng · ' + v.length + ' ký tự';
  }

  stdinEl.addEventListener('input', function () {
    updateInputMeta();
    scheduleSave();
  });
  updateInputMeta();

  /* ---------- Trạng thái / Output / Problems ---------- */
  var lastResult = null;
  var lastProblems = [];

  function setStatus(status, label) {
    if (statusChip) {
      statusChip.dataset.status = status;
      statusChip.textContent = label;
    }
    if (runStateDot) runStateDot.dataset.status = status;
    setText(runStateEl, label);
  }

  function setOutputTab(tab) {
    var isProblems = tab === 'problems';
    if (tabOutput) {
      tabOutput.classList.toggle('is-active', !isProblems);
      tabOutput.setAttribute('aria-selected', String(!isProblems));
      tabOutput.tabIndex = isProblems ? -1 : 0;
    }
    if (tabProblems) {
      tabProblems.classList.toggle('is-active', isProblems);
      tabProblems.setAttribute('aria-selected', String(isProblems));
      tabProblems.tabIndex = isProblems ? 0 : -1;
    }
    consoleEl.hidden = isProblems;
    if (problemsView) problemsView.hidden = !isProblems;
  }

  function clearOutputDom() {
    consoleEmpty.hidden = true;
    outEl.hidden = true;
    outEl.classList.remove('is-pending');
    outEl.textContent = '';
    errEl.hidden = true;
    errEl.textContent = '';
    errEl.classList.remove('is-note');
  }

  function showPending(text) {
    clearOutputDom();
    if (runNoteEl) {
      runNoteEl.hidden = true;
      runNoteEl.textContent = '';
    }
    outEl.hidden = false;
    outEl.classList.add('is-pending');
    outEl.textContent = text;
    consoleEl.scrollTop = 0;
  }

  function showOut(text) {
    outEl.classList.remove('is-pending');
    outEl.hidden = false;
    outEl.textContent = text;
  }

  function showErr(text, isNote) {
    errEl.hidden = false;
    errEl.classList.toggle('is-note', !!isNote);
    errEl.textContent = text;
  }

  function parseCompilerProblems(d) {
    var raw = '';
    var failed = d && (d.status === 'compile_error' || d.status === 'compile_timeout');
    if (d) {
      if (typeof d.compileOutput === 'string' && d.compileOutput) raw = normalizeText(d.compileOutput);
      if (failed && typeof d.message === 'string' && d.message) {
        raw = raw ? (raw + '\n' + normalizeText(d.message)) : normalizeText(d.message);
      }
    }
    var items = [];
    var seen = {};
    var lines = raw ? raw.split('\n') : [];
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      var m = line.match(/^(.*?):(\d+):(?:(\d+):)?\s*(fatal error|error|warning|note):\s*(.*)$/);
      if (!m) continue;
      var sevToken = m[4];
      if (sevToken === 'note') continue;
      var file = String(m[1] || '').replace(/^.*[\\\/]/, '') || 'main.cpp';
      var ln = parseInt(m[2], 10) || 1;
      var col = m[3] ? (parseInt(m[3], 10) || 1) : 1;
      var sev = sevToken === 'warning' ? 'warning' : 'error';
      var msg = (m[5] || (sev === 'warning' ? 'Cảnh báo' : 'Lỗi biên dịch')).trim();
      var dedup = ln + ':' + col + ':' + sev + ':' + msg;
      if (seen[dedup]) continue;
      seen[dedup] = true;
      items.push({ file: file, line: ln, col: col, severity: sev, message: msg });
    }
    return { raw: raw, items: items, failed: !!failed };
  }

  function renderProblems(parsed, d) {
    var items = parsed.items || [];
    var failed = parsed.failed;
    var html = '';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      html += '<li class="pc-problem is-' + it.severity + '" role="button" tabindex="0" data-line="' + it.line + '" data-col="' + it.col + '">' +
        '<span class="pc-problem-sev">' + it.severity + '</span>' +
        '<span class="pc-problem-msg">' + escHtml(it.message) + '</span>' +
        '<span class="pc-problem-loc">' + escHtml(it.file) + ':' + it.line + ':' + it.col + '</span>' +
        '</li>';
    }
    var total = items.length;
    if (!items.length && failed) {
      var raw = parsed.raw || (d && d.message) || 'Biên dịch thất bại.';
      html += '<li class="pc-problem is-error is-raw" role="button" tabindex="0" data-line="1" data-col="1">' +
        '<span class="pc-problem-sev">error</span>' +
        '<pre class="pc-problem-pre">' + escHtml(raw) + '</pre>' +
        '</li>';
      total = 1;
    }
    if (problemList) {
      problemList.innerHTML = html;
      problemList.hidden = !html;
    }
    if (problemsEmpty) problemsEmpty.hidden = !!html;
    if (problemsCount) {
      problemsCount.hidden = total === 0;
      problemsCount.textContent = String(total);
      problemsCount.title = total + ' vấn đề từ trình biên dịch';
    }
    lastProblems = items;
    if (editor) editor.setMarkers(items);
  }

  function clearProblems() {
    lastProblems = [];
    if (problemList) {
      problemList.innerHTML = '';
      problemList.hidden = true;
    }
    if (problemsEmpty) problemsEmpty.hidden = false;
    if (problemsCount) {
      problemsCount.hidden = true;
      problemsCount.textContent = '0';
      problemsCount.title = '';
    }
    if (editor) editor.clearMarkers();
  }

  function clearOutput() {
    if (running) {
      toast('Chương trình đang chạy — hãy dừng trước khi xóa kết quả.', true);
      return;
    }
    if (terminalInstance && !document.getElementById('pcTerminal').hidden) terminalInstance.clear();
    lastResult = null;
    setStatus('idle', 'Sẵn sàng');
    if (timingEl) {
      timingEl.textContent = '';
      timingEl.title = '';
    }
    if (runNoteEl) {
      runNoteEl.hidden = true;
      runNoteEl.textContent = '';
    }
    consoleEmpty.hidden = false;
    outEl.hidden = true;
    outEl.classList.remove('is-pending');
    outEl.textContent = '';
    errEl.hidden = true;
    errEl.textContent = '';
    errEl.classList.remove('is-note');
    clearProblems();
    setOutputTab('output');
    consoleEl.scrollTop = 0;
  }

  function timingText(d, opts) {
    var parts = [];
    if (opts.reused && opts.at) parts.push('Kết quả lưu lúc ' + clockOf(opts.at));
    if (typeof d.compileMs === 'number') {
      parts.push('biên dịch ' + fmtSec(d.compileMs) + (d.cached ? ' (cache)' : ''));
    }
    if (typeof d.runMs === 'number') parts.push('chạy ' + fmtSec(d.runMs));
    else if (typeof d.durationMs === 'number') parts.push('tổng ' + fmtSec(d.durationMs));
    if (typeof d.memory === 'number' && d.memory > 0) parts.push(Math.round(d.memory / 1024) + ' MB');
    if (typeof d.exitCode === 'number') parts.push('exit ' + d.exitCode);
    if (!opts.reused && opts.completedAt) parts.push('hoàn tất ' + clockOf(opts.completedAt));
    return parts.join(' · ');
  }

  function renderResult(d, opts) {
    opts = opts || {};
    d = d || {};
    lastResult = d;
    var completedAt = opts.completedAt || Date.now();
    consoleEmpty.hidden = true;
    outEl.hidden = true;
    outEl.classList.remove('is-pending');
    outEl.textContent = '';
    errEl.hidden = true;
    errEl.textContent = '';
    errEl.classList.remove('is-note');

    var parsed = parseCompilerProblems(d);
    renderProblems(parsed, d);

    var tt = timingText(d, { reused: !!opts.reused, at: opts.at || completedAt, completedAt: completedAt });
    if (timingEl) {
      timingEl.textContent = tt || 'Chưa có thông số thời gian';
      timingEl.title = tt;
    }
    if (runNoteEl) {
      if (opts.reused) {
        runNoteEl.hidden = false;
        runNoteEl.textContent = 'Đang hiển thị kết quả lưu từ lần chạy trước (code và Input không đổi). Bấm “Chạy lại” để thực thi mới.';
      } else {
        runNoteEl.hidden = true;
        runNoteEl.textContent = '';
      }
    }

    var status = d.status || 'error';
    var showProblems = false;
    if (status === 'success') {
      setStatus('success', 'Thành công');
      showOut(d.stdout && d.stdout.length ? d.stdout : '(Chương trình không in ra dữ liệu.)');
      if (d.stderr && d.stderr.trim()) showErr(d.stderr, true);
    } else if (status === 'compile_error' || status === 'compile_timeout') {
      setStatus('compile_error', 'Lỗi biên dịch');
      var cmsg = d.message || (status === 'compile_timeout'
        ? 'Biên dịch quá thời gian cho phép.'
        : 'Biên dịch thất bại.');
      showErr(cmsg);
      showProblems = true;
    } else if (status === 'runtime_error') {
      setStatus('runtime_error', 'Lỗi thực thi');
      if (d.stdout) showOut(d.stdout);
      var msg = d.stderr && d.stderr.trim() ? d.stderr : '';
      if (!msg && d.message) msg = d.message;
      if (typeof d.exitCode === 'number') {
        msg += (msg ? '\n' : '') + 'Chương trình kết thúc bất thường (mã ' + d.exitCode + ').';
      }
      showErr(msg || 'Chương trình kết thúc bất thường.');
    } else if (status === 'timeout') {
      setStatus('timeout', 'Quá thời gian');
      if (d.stdout) showOut(d.stdout);
      showErr(d.message || 'Chương trình chạy quá thời gian cho phép.', true);
    } else if (status === 'stopped') {
      setStatus('stopped', 'Đã dừng');
      if (d.stdout) showOut(d.stdout);
      showErr(d.message || 'Đã dừng chương trình.', true);
    } else {
      setStatus('error', 'Không chạy được');
      showErr((d && d.message) || 'Máy chủ biên dịch trả về lỗi không xác định.');
      toast((d && d.message) || 'Không chạy được chương trình.', true);
    }
    consoleEl.scrollTop = 0;
    setOutputTab(showProblems ? 'problems' : 'output');
  }

  function outputPlainText() {
    var parts = [];
    if (!outEl.hidden && !outEl.classList.contains('is-pending') && outEl.textContent) parts.push(outEl.textContent);
    if (!errEl.hidden && errEl.textContent) parts.push(errEl.textContent);
    return parts.join('\n');
  }

  function copyOutput() {
    if (terminalInstance && !document.getElementById('pcTerminal').hidden) {
      var selection = terminalInstance.getSelection();
      if (selection) copyText(selection, 'Đã sao chép terminal.');
      else toast('Chọn văn bản trong terminal rồi nhấn Sao chép.', true);
      return;
    }
    if (running) {
      toast('Chương trình đang chạy — kết quả sẽ sẵn sàng khi chạy xong.', true);
      return;
    }
    var text = outputPlainText();
    if (!text) {
      toast('Chưa có kết quả để sao chép.', true);
      return;
    }
    var label = copyOutputBtn ? copyOutputBtn.textContent : '';
    copyText(text, 'Đã sao chép kết quả chương trình.', function (ok) {
      if (!copyOutputBtn) return;
      if (ok) {
        copyOutputBtn.textContent = 'Đã chép ✓';
        window.setTimeout(function () { copyOutputBtn.textContent = label || 'Sao chép'; }, 1500);
      }
    });
  }

  function jumpToProblem(line, col) {
    if (editor) editor.jumpTo(line, col);
  }

  if (problemList) {
    problemList.addEventListener('click', function (ev) {
      var item = ev.target.closest('.pc-problem');
      if (!item) return;
      jumpToProblem(parseInt(item.dataset.line, 10) || 1, parseInt(item.dataset.col, 10) || 1);
    });
    problemList.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      var item = ev.target.closest('.pc-problem');
      if (!item) return;
      ev.preventDefault();
      jumpToProblem(parseInt(item.dataset.line, 10) || 1, parseInt(item.dataset.col, 10) || 1);
    });
  }
  if (tabOutput) tabOutput.addEventListener('click', function () { setOutputTab('output'); });
  if (tabProblems) tabProblems.addEventListener('click', function () { setOutputTab('problems'); });
  if (clearOutputBtn) clearOutputBtn.addEventListener('click', clearOutput);
  if (copyOutputBtn) copyOutputBtn.addEventListener('click', copyOutput);

  /* ============================================================
     CHẠY CODE — provider, cache kết quả, streaming/polling
     ============================================================ */
  var running = false;
  var activeRun = null;
  var runSeq = 0;
  var runtimeConfig = window.CODESKILL_CONFIG || {};
  var JUDGE0_API = runtimeConfig.judge0Url || 'https://ce.judge0.com';
  var apiProvider = 'local';          /* 'local' | 'judge0' */
  var providerKnown = false;
  var resultCache = {};
  var resultCacheOrder = [];
  var RESULT_CACHE_MAX = 30;

  function updateRunButtons() {
    if (runBtn) {
      runBtn.disabled = running;
      runBtn.classList.toggle('is-running', running);
      runBtn.setAttribute('aria-busy', running ? 'true' : 'false');
    }
    if (!running && runLabel) runLabel.textContent = 'Chạy code';
    if (stopBtn) {
      stopBtn.hidden = !(running && (terminalSocket || (activeRun && activeRun.canStop)));
      stopBtn.disabled = !!(activeRun && activeRun.stopRequested);
    }
    if (restartBtn) restartBtn.disabled = running;
  }

  function b64encodeUtf8(text) {
    var bytes = new TextEncoder().encode(text || '');
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function b64decodeUtf8(text) {
    if (!text) return '';
    var bin = atob(text);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8').decode(bytes);
  }

  function normalizeLocalResult(d) {
    if (!d || typeof d !== 'object') return d;
    if (typeof d.stdout === 'string') d.stdout = normalizeText(d.stdout);
    if (typeof d.stderr === 'string') d.stderr = normalizeText(d.stderr);
    if (typeof d.message === 'string') d.message = normalizeText(d.message);
    if (typeof d.compileOutput === 'string') d.compileOutput = normalizeText(d.compileOutput);
    return d;
  }

  function runLocal(code, stdin, opts) {
    return fetch('/api/run?stream=1', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/x-ndjson' },
      body: JSON.stringify({ code: code, stdin: stdin }),
      signal: opts.signal,
      cache: 'no-store'
    }).then(function (res) {
      if (!res.ok) {
        return res.json().catch(function () {
          throw new Error('Máy chủ trả về dữ liệu không hợp lệ (HTTP ' + res.status + ').');
        }).then(function (data) {
          if (data && data.result) return normalizeLocalResult(data.result);
          throw new Error((data && data.message) || ('HTTP ' + res.status));
        });
      }
      var ctype = (res.headers && res.headers.get('Content-Type')) || '';
      if (ctype.indexOf('ndjson') === -1 || !res.body || !res.body.getReader) {
        return res.json().then(function (data) {
          if (data && data.type === 'result') return normalizeLocalResult(data.result || {});
          if (data && data.result) return normalizeLocalResult(data.result);
          return normalizeLocalResult(data);
        });
      }
      var reader = res.body.getReader();
      var decoder = new TextDecoder('utf-8');
      var buf = '';
      var finalResult = null;
      function handle(line) {
        line = line.trim();
        if (!line) return;
        var ev;
        try { ev = JSON.parse(line); } catch (err) { return; }
        if (ev.type === 'phase') {
          if (opts.onPhase) opts.onPhase(ev.phase, ev);
        } else if (ev.type === 'result') {
          finalResult = normalizeLocalResult(ev.result || {});
        }
      }
      function pump() {
        return reader.read().then(function (step) {
          if (step.done) {
            buf += decoder.decode();
            if (buf.trim()) handle(buf);
            if (!finalResult) throw new Error('Máy chủ kết thúc mà không trả kết quả.');
            return finalResult;
          }
          buf += decoder.decode(step.value, { stream: true });
          var idx;
          while ((idx = buf.indexOf('\n')) >= 0) {
            handle(buf.slice(0, idx));
            buf = buf.slice(idx + 1);
          }
          return pump();
        });
      }
      return pump();
    });
  }

  function judge0Result(d, startedAt, polls) {
    var st = (d && d.status) || {};
    var desc = st.description || 'Lỗi không xác định';
    var stdout = normalizeText(b64decodeUtf8(d && d.stdout));
    var stderr = normalizeText(b64decodeUtf8(d && d.stderr));
    var compileOut = normalizeText(b64decodeUtf8(d && d.compile_output));
    /* Judge0 trả `message` dạng base64 khi base64_encoded=true — giải mã, nếu không phải base64 thì giữ nguyên */
    var messageText = '';
    if (d && typeof d.message === 'string' && d.message) {
      try { messageText = normalizeText(b64decodeUtf8(d.message)); } catch (err) { messageText = normalizeText(d.message); }
    }
    var base = { durationMs: Math.max(0, Math.round(performance.now() - startedAt)) };
    if (/memory limit|memory exceeded/i.test(desc)) {
      base.status = 'memory_limit_exceeded';
      base.message = desc;
      return base;
    }
    if (typeof polls === 'number') base.polls = polls;
    if (st.id === 3) {
      base.status = 'success';
      base.stdout = stdout;
      base.stderr = stderr;
      if (d.time) base.runMs = Math.round(parseFloat(d.time) * 1000);
      return base;
    }
    if (st.id === 5) {
      base.status = 'timeout';
      base.message = 'Chương trình vượt quá giới hạn 5 giây CPU của API công khai Judge0.';
      base.stdout = stdout;
      base.stderr = stderr;
      if (d.time) base.runMs = Math.round(parseFloat(d.time) * 1000);
      return base;
    }
    if (st.id === 6) {
      base.status = 'compile_error';
      base.message = compileOut || desc;
      return base;
    }
    if (st.id >= 7 && st.id <= 12) {
      base.status = 'runtime_error';
      base.stdout = stdout;
      var msg = stderr.trim() ? stderr : '';
      var extra = messageText || desc;
      base.message = msg ? (msg + (extra ? '\n' + extra : '')) : extra;
      if (d.time) base.runMs = Math.round(parseFloat(d.time) * 1000);
      return base;
    }
    base.status = 'error';
    base.message = messageText || compileOut || stderr || desc;
    return base;
  }

  function readJudge0Response(res) {
    if (res.status === 429) {
      throw new Error('API công khai Judge0 đang giới hạn lượt chạy (HTTP 429). Thử lại sau hoặc dùng server riêng.');
    }
    return res.json().catch(function () {
      var hint = res.status === 403 ? ' (bị Cloudflare chặn)' : '';
      throw new Error('API công khai Judge0 không trả JSON hợp lệ (HTTP ' + res.status + ')' + hint + '.');
    }).then(function (d) {
      if (!res.ok) throw new Error((d && (d.error || d.message)) || ('HTTP ' + res.status));
      return d;
    });
  }

  function runJudge0(code, stdin, opts) {
    var startedAt = performance.now();
    var body = {
      source_code: b64encodeUtf8(code),
      language_id: activeLanguage === 'python' ? 71 : 54,
      stdin: b64encodeUtf8(stdin),
      cpu_time_limit: 5,
      wall_time_limit: 10,
      memory_limit: 262144,
      compiler_options: activeLanguage === 'python' ? '' : '-std=c++17'
    };
    function abortError() {
      var e = new Error('Aborted');
      e.name = 'AbortError';
      return e;
    }
    function wait(ms) {
      return new Promise(function (resolve, reject) {
        var timer = window.setTimeout(function () {
          if (opts.signal) opts.signal.removeEventListener('abort', onAbort);
          resolve();
        }, ms);
        function onAbort() {
          window.clearTimeout(timer);
          reject(abortError());
        }
        if (opts.signal) {
          if (opts.signal.aborted) { onAbort(); return; }
          opts.signal.addEventListener('abort', onAbort);
        }
      });
    }
    function poll(token) {
      var polls = 0;
      var interval = 180;
      var lastPhase = '';
      var MAX_POLLS = 160;
      function step() {
        if (polls >= MAX_POLLS) {
          return Promise.reject(new Error('Judge0 không trả kết quả sau thời gian chờ.'));
        }
        return wait(polls === 0 ? 150 : interval).then(function () {
          if (opts.signal && opts.signal.aborted) throw abortError();
          polls++;
          return fetch(JUDGE0_API + '/submissions/' + encodeURIComponent(token) +
            '?base64_encoded=true&fields=status,stdout,stderr,compile_output,message,time,memory', {
            headers: { 'Accept': 'application/json' },
            signal: opts.signal,
            cache: 'no-store'
          }).then(readJudge0Response);
        }).then(function (d) {
          var st = (d && d.status) || {};
          var id = st.id || 0;
          if (id === 1 || id === 2) {
            var phase = id === 1 ? 'queued' : 'running';
            if (phase !== lastPhase) {
              lastPhase = phase;
              if (opts.onPhase) opts.onPhase(phase, { statusId: id });
            }
            interval = Math.min(450, Math.round(interval * 1.35));
            return step();
          }
          if (id >= 3) return judge0Result(d, startedAt, polls);
          throw new Error((d && (d.error || d.message)) || 'Judge0 trả về trạng thái không hợp lệ.');
        });
      }
      return step();
    }
    return fetch(JUDGE0_API + '/submissions?base64_encoded=true', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: opts.signal,
      cache: 'no-store'
    }).then(readJudge0Response).then(function (d) {
      if (d && d.status && typeof d.status.id === 'number' && d.status.id >= 3) {
        return judge0Result(d, startedAt, 0);
      }
      if (!d || !d.token) throw new Error('API công khai Judge0 không trả về token bài nộp.');
      return poll(d.token);
    });
  }

  function cacheGetResult(key) {
    return resultCache[key] || null;
  }
  function cachePutResult(key, result, at) {
    if (!resultCache[key]) {
      resultCacheOrder.push(key);
      if (resultCacheOrder.length > RESULT_CACHE_MAX) {
        var old = resultCacheOrder.shift();
        delete resultCache[old];
      }
    }
    resultCache[key] = { result: result, at: at };
  }

  function handlePhase(phase, data) {
    if (!activeRun) return;
    if (phase === 'compiling') {
      setStatus('compiling', 'Đang biên dịch…');
      if (runLabel) runLabel.textContent = 'Đang biên dịch…';
      showPending('Đang biên dịch và chạy chương trình…');
    } else if (phase === 'queued') {
      setStatus('running', 'Đang xếp hàng…');
      if (runLabel) runLabel.textContent = 'Đang chạy…';
      showPending('Đang xếp hàng trên máy chủ Judge0…');
    } else if (phase === 'running') {
      setStatus('running', 'Đang chạy…');
      if (runLabel) runLabel.textContent = 'Đang chạy…';
      if (data) {
        if (data.runId) {
          activeRun.runId = data.runId;
          activeRun.canStop = activeRun.provider === 'local';
        }
        if (typeof data.compileMs === 'number') {
          activeRun.compileMs = data.compileMs;
          activeRun.cachedCompile = !!data.cached;
        }
      }
      updateRunButtons();
      showPending('Chương trình đang chạy…');
      if (typeof activeRun.compileMs === 'number' && timingEl) {
        timingEl.textContent = 'biên dịch ' + fmtSec(activeRun.compileMs) + (activeRun.cachedCompile ? ' (cache)' : '') + ' · đang chạy…';
      }
    }
  }

  function finishRun(result) {
    if (!result || typeof result !== 'object') {
      result = { status: 'error', message: 'Không nhận được kết quả từ máy chủ.' };
    }
    var run = activeRun;
    if (run && run.timeoutId) window.clearTimeout(run.timeoutId);
    var completedAt = Date.now();
    var status = result.status || 'error';
    if (run && (status === 'success' || status === 'compile_error' || status === 'runtime_error' || status === 'timeout')) {
      result.completedAt = completedAt;
      cachePutResult(run.key, result, completedAt);
    }
    running = false;
    activeRun = null;
    updateRunButtons();
    renderResult(result, { reused: false, completedAt: completedAt });
  }

  function executeRun(code, stdin, force) {
    var key = apiProvider + '\u0000' + code + '\u0000' + stdin;
    if (!force) {
      var entry = cacheGetResult(key);
      if (entry) {
        running = false;
        activeRun = null;
        updateRunButtons();
        renderResult(entry.result, { reused: true, at: entry.at, completedAt: entry.at });
        return;
      }
    }
    running = true;
    var seq = ++runSeq;
    var controller = window.AbortController ? new AbortController() : null;
    var timeoutId = window.setTimeout(function () {
      if (controller) controller.abort();
    }, 45000);
    activeRun = {
      seq: seq, key: key, provider: apiProvider, controller: controller,
      runId: null, canStop: false, stopRequested: false, timeoutId: timeoutId
    };
    updateRunButtons();
    saveRecordNow(false);
    clearProblems();
    setOutputTab('output');
    setStatus('compiling', 'Đang biên dịch…');
    if (runLabel) runLabel.textContent = 'Đang biên dịch…';
    if (runNoteEl) {
      runNoteEl.hidden = true;
      runNoteEl.textContent = '';
    }
    if (timingEl) {
      timingEl.textContent = '';
      timingEl.title = '';
    }
    showPending('Đang biên dịch và chạy chương trình…');

    var runner = activeLanguage === 'python' || apiProvider === 'judge0' ? runJudge0 : runLocal;
    runner(code, stdin, {
      signal: controller ? controller.signal : undefined,
      onPhase: function (phase, data) {
        if (!activeRun || activeRun.seq !== seq) return;
        handlePhase(phase, data);
      }
    }).then(function (result) {
      if (!activeRun || activeRun.seq !== seq) return;
      finishRun(result);
    }).catch(function (err) {
      if (!activeRun || activeRun.seq !== seq) return;
      var wasStopping = !!(activeRun && activeRun.stopRequested);
      var msg;
      if (err && err.name === 'AbortError') {
        msg = wasStopping
          ? 'Đã gửi yêu cầu dừng nhưng không nhận được phản hồi từ máy chủ.'
          : 'Hết thời gian chờ máy chủ biên dịch (45 giây).';
      } else if (err instanceof TypeError || (err && /Failed to fetch|NetworkError|Load failed/i.test(err.message || ''))) {
        msg = apiProvider === 'judge0'
          ? 'Không kết nối được API công khai Judge0. Kiểm tra mạng, hoặc chạy "python server/server.py" và mở trang qua http://127.0.0.1:8787/practice.html.'
          : 'Không kết nối được máy chủ biên dịch. Hãy chạy "python server/server.py" rồi mở http://127.0.0.1:8787/practice.html.';
      } else {
        msg = (err && err.message) || 'Không gửi được code tới máy chủ biên dịch.';
      }
      finishRun({ status: 'error', message: msg });
    });
  }

  var terminalSocket = null;
  var terminalInstance = null;
  var terminalFit = null;
  var terminalAttemptFailed = false;
  var terminalUserStopped = false;
  function setInteractiveMode(enabled) {
    if (inputPaneEl) {
      inputPaneEl.hidden = !!enabled;
      inputPaneEl.style.display = enabled ? 'none' : '';
    }
    var terminalHost = document.getElementById('pcTerminal');
    if (!enabled && terminalAttemptFailed && terminalHost) terminalHost.hidden = true;
    var hint = document.querySelector('.pc-runbar-hint');
    if (hint) hint.textContent = enabled ? 'Terminal tương tác · Ctrl+C dừng / sao chép · F5 chạy' : 'F5 / Ctrl+Enter chạy · Ctrl+S lưu · Ctrl+F tìm';
  }
  function showTerminalFallback() {
    if (terminalAttemptFailed) return;
    terminalAttemptFailed = true;
    if (terminalSocket) { var failedSocket = terminalSocket; terminalSocket = null; try { failedSocket.close(); } catch (_) {} }
    running = false;
    updateRunButtons();
    setInteractiveMode(false);
    setStatus('idle', 'Terminal không khả dụng');
    if (runLabel) runLabel.textContent = 'Chạy code';
    if (runNoteEl) {
      runNoteEl.replaceChildren();
      var retry = document.createElement('button');
      retry.type = 'button'; retry.className = 'pc-terminal-fallback'; retry.textContent = 'Thử lại Terminal';
      retry.addEventListener('click', function () { runNoteEl.hidden = true; runNoteEl.classList.remove('is-fallback'); runInteractiveTerminal(editor ? editor.getValue() : codeTextarea.value); });
      var batch = document.createElement('button');
      batch.type = 'button'; batch.className = 'pc-terminal-fallback'; batch.textContent = 'Dùng Judge0 (stdin)';
      batch.addEventListener('click', function () { runNoteEl.hidden = true; runNoteEl.classList.remove('is-fallback'); apiProvider = 'judge0'; providerKnown = true; runCode(false, true); });
      runNoteEl.append(retry, batch); runNoteEl.hidden = false; runNoteEl.classList.add('is-fallback');
    }
  }
  function runInteractiveTerminal(code) {
    if (running) return;
    running = true;
    terminalAttemptFailed = false;
    terminalUserStopped = false;
    setInteractiveMode(true);
    if (runNoteEl) { runNoteEl.hidden = true; runNoteEl.classList.remove('is-fallback'); }
    updateRunButtons();
    setOutputTab('output');
    clearProblems();
    if (consoleEmpty) consoleEmpty.hidden = true;
    if (outEl) outEl.hidden = true;
    if (errEl) errEl.hidden = true;
    var host = document.getElementById('pcTerminal');
    if (!window.Terminal || !window.FitAddon || !host) {
      showTerminalFallback();
      return;
    }
    host.hidden = false;
    if (terminalSocket) { try { terminalSocket.close(); } catch (_) {} }
    if (terminalInstance) terminalInstance.dispose();
    terminalInstance = new Terminal({ convertEol: true, cursorBlink: true, fontFamily: 'Consolas, "JetBrains Mono", monospace', fontSize: 13, theme: { background: '#080b0a', foreground: '#d7e2da', cursor: '#a3e635' }, allowProposedApi: true });
    terminalFit = new FitAddon.FitAddon(); terminalInstance.loadAddon(terminalFit); terminalInstance.open(host);
    try { terminalFit.fit(); } catch (_) {}
    terminalInstance.attachCustomKeyEventHandler(function (ev) { if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'c' && terminalInstance.hasSelection()) { navigator.clipboard && navigator.clipboard.writeText(terminalInstance.getSelection()); return false; } return true; });
    terminalInstance.writeln('\x1b[90mĐang kết nối terminal…\x1b[0m');
    if (location.protocol === 'file:') { showTerminalFallback(); return; }
    var wsUrl = (runtimeConfig && (runtimeConfig.WS_URL || runtimeConfig.terminalWsUrl)) || window.TERMINAL_WS_URL || '/api/terminal';
    if (!wsUrl || (runtimeConfig && runtimeConfig.isRemoteStatic)) { showTerminalFallback(); return; }
    var resolvedWsUrl = new URL(wsUrl, location.href);
    if (resolvedWsUrl.protocol === 'http:') resolvedWsUrl.protocol = 'ws:';
    if (resolvedWsUrl.protocol === 'https:') resolvedWsUrl.protocol = 'wss:';
    var ws;
    try { ws = new WebSocket(resolvedWsUrl.href); terminalSocket = ws; }
    catch (_) { showTerminalFallback(); return; }
    var connectionTimer = window.setTimeout(showTerminalFallback, runtimeConfig.connectTimeoutMs || 2500);
    var gotTerminalMessage = false;
    var terminalExited = false;
    ws.onopen = function () { setStatus('compiling', activeLanguage === 'python' ? 'Đang khởi động Python…' : 'Đang biên dịch…'); if (runLabel) runLabel.textContent = 'Đang chạy…'; ws.send(JSON.stringify({ type: 'start', code: code, language: activeLanguage, cols: terminalInstance.cols, rows: terminalInstance.rows })); };
    ws.onmessage = function (ev) { var m; try { m = JSON.parse(ev.data); } catch (_) { return; }
      gotTerminalMessage = true; window.clearTimeout(connectionTimer);
      if (m.type === 'phase') { setStatus(m.phase === 'running' ? 'running' : 'compiling', m.message); terminalInstance.writeln('\x1b[90m' + m.message + '\x1b[0m'); if (m.phase === 'running') { try { terminalInstance.focus(); } catch (_) {} } }
      else if (m.type === 'output') terminalInstance.write(m.data);
      else if (m.type === 'error') { showTerminalFallback(); }
      else if (m.type === 'exit') { terminalExited = true; var exitLabel = m.status === 'timeout' ? 'Hết thời gian' : m.status === 'output_limit' ? 'Output quá giới hạn' : 'Đã kết thúc'; terminalInstance.writeln('\r\n\x1b[90m[' + exitLabel + ' · exit ' + m.code + ']\x1b[0m'); running = false; updateRunButtons(); setStatus(m.code === 0 ? 'success' : 'error', exitLabel); if (runLabel) runLabel.textContent = 'Chạy code'; terminalSocket = null; }
    };
    ws.onerror = function () { window.clearTimeout(connectionTimer); if (!terminalUserStopped) showTerminalFallback(); };
    ws.onclose = function () { window.clearTimeout(connectionTimer); if (!terminalExited && !terminalAttemptFailed && !terminalUserStopped) showTerminalFallback(); if (terminalSocket === ws) { terminalSocket = null; running = false; updateRunButtons(); } };
    terminalInstance.onData(function (data) {
      if (ws.readyState !== WebSocket.OPEN || terminalExited) return;
      for (var i = 0; i < data.length; i++) {
        var ch = data[i];
        if (ch === '\x03') {
          stopRun();
          return;
        }
        if (ch === '\r' || ch === '\n') {
          if (ch === '\n' && i > 0 && data[i - 1] === '\r') continue;
          terminalInstance.write('\r\n');
          ws.send(JSON.stringify({ type: 'stdin', data: (terminalInstance._csLineBuf || '') + '\n' }));
          terminalInstance._csLineBuf = '';
        } else if (ch === '\x7f' || ch === '\b') {
          var buf = terminalInstance._csLineBuf || '';
          if (buf.length > 0) {
            terminalInstance._csLineBuf = buf.slice(0, -1);
            terminalInstance.write('\b \b');
          }
        } else if (ch.charCodeAt(0) >= 32 || ch === '\t') {
          terminalInstance._csLineBuf = (terminalInstance._csLineBuf || '') + ch;
          terminalInstance.write(ch);
        }
      }
    });
    window.addEventListener('resize', function () { if (terminalFit) try { terminalFit.fit(); if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type: 'resize', cols: terminalInstance.cols, rows: terminalInstance.rows })); } catch (_) {} });
  }

  (function wireTerminalToolbar() {
    var maxBtn = document.getElementById('pcToggleMaxTerminal');
    var wsEl = document.querySelector('.pc-workspace');
    if (maxBtn && wsEl) {
      maxBtn.addEventListener('click', function () {
        var isMax = wsEl.classList.toggle('is-terminal-maximized');
        maxBtn.textContent = isMax ? 'Thu gọn' : 'Phóng to';
        if (terminalFit) { try { terminalFit.fit(); } catch (_) {} }
        if (editor && editor.layout) { try { editor.layout(); } catch (_) {} }
      });
    }
    if (clearOutputBtn) {
      clearOutputBtn.addEventListener('click', function () {
        if (terminalInstance) {
          try { terminalInstance.clear(); } catch (_) {}
        }
      });
    }
  })();

  function runCode(force, forceBatch) {
    if (running) return;
    if (!editor) {
      toast('Trình soạn thảo đang tải, vui lòng thử lại sau giây lát.', true);
      return;
    }
    var code = editor.getValue();
    if (!code.trim()) {
      toast('Chưa có code để chạy.', true);
      editor.focus();
      return;
    }
    if (!forceBatch) { runInteractiveTerminal(code); return; }
    setInteractiveMode(false);
    if (/getline\s*\(\s*cin\s*,/.test(code)) toast('getline(cin, ...) giữ nguyên khoảng trắng và xuống dòng trong stdin.', false);
    var stdin = stdinEl.value;
    if (providerKnown) {
      executeRun(code, stdin, !!force);
      return;
    }
    /* Provider đang được dò (/api/health): khóa ngay để không có 2 phiên chạy song song */
    running = true;
    updateRunButtons();
    setStatus('compiling', 'Đang biên dịch…');
    if (runLabel) runLabel.textContent = 'Đang biên dịch…';
    setOutputTab('output');
    showPending('Đang kết nối máy chủ biên dịch…');
    providerReady.then(function () {
      executeRun(code, stdin, !!force);
    }, function () {
      providerKnown = true;
      apiProvider = 'judge0';
      executeRun(code, stdin, !!force);
    });
  }

  function stopRun() {
    if (terminalSocket) { terminalUserStopped = true; try { terminalSocket.send(JSON.stringify({ type: 'stop' })); terminalSocket.close(); } catch (_) {} terminalSocket = null; running = false; updateRunButtons(); setStatus('idle', 'Đã dừng'); return; }
    if (!running || !activeRun) return;
    if (activeRun.provider !== 'local' || !activeRun.canStop || !activeRun.runId) return;
    if (activeRun.stopRequested) return;
    activeRun.stopRequested = true;
    updateRunButtons();
    setStatus('running', 'Đang dừng…');
    if (runLabel) runLabel.textContent = 'Đang dừng…';
    var runRef = activeRun;
    fetch('/api/stop', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ runId: runRef.runId }),
      cache: 'no-store'
    }).then(function (res) {
      return res.json().catch(function () { return {}; });
    }).then(function (d) {
      if (d && d.stopped) return;
      /* Chương trình vừa kết thúc trước khi lệnh dừng tới — kết quả thật vẫn về qua stream */
    }).catch(function () {
      if (activeRun && activeRun.seq === runRef.seq && runRef.controller) {
        runRef.controller.abort();
      }
    });
  }

  if (runBtn) runBtn.addEventListener('click', function () { runCode(false); });
  if (languageSelect) languageSelect.addEventListener('change', function () {
    activeLanguage = languageSelect.value === 'python' ? 'python' : 'cpp';
    if (editor && editor.setLanguage) editor.setLanguage(activeLanguage);
    var chip = document.getElementById('pcSbLang');
    if (chip) chip.textContent = activeLanguage === 'python' ? 'Python 3' : 'C++17';
    if (compilerEl) compilerEl.textContent = activeLanguage === 'python' ? 'Python 3 · local/Docker/Judge0' : 'g++ · local/Docker/Judge0';
  });
  if (restartBtn) restartBtn.addEventListener('click', function () { runCode(true); });
  if (stopBtn) stopBtn.addEventListener('click', stopRun);

  /* ---------- Chọn máy chủ biên dịch: server riêng → Judge0 công khai ---------- */
  function setCompilerBadge(ok, text, title) {
    if (compilerEl) {
      compilerEl.textContent = text;
      if (title) compilerEl.title = title;
    }
    if (envDot) {
      envDot.classList.toggle('is-off', !ok);
      envDot.classList.remove('is-pending');
    }
  }

  function judge0LanguageInfo() {
    var cacheKey = 'baitaplon.codeskill.judge0lang.v2';
    try {
      var cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
      if (cached && cached.name && Date.now() - cached.at < 7 * 24 * 3600 * 1000) {
        return Promise.resolve(cached);
      }
    } catch (err) { /* bỏ qua */ }
    return fetch(JUDGE0_API + '/languages', { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (list) {
        var cpp = (list || []).filter(function (l) { return l.id === 54; })[0] || null;
        var info = { name: (cpp && cpp.name) || 'C++17', at: Date.now() };
        try { sessionStorage.setItem(cacheKey, JSON.stringify(info)); } catch (err) { /* bỏ qua */ }
        return info;
      });
  }

  function useJudge0(fallbackReason) {
    apiProvider = 'judge0';
    return judge0LanguageInfo()
      .then(function (info) {
        var name = info.name || 'C++17';
        var ver = name.match(/\d+(?:\.\d+){1,2}/);
        setCompilerBadge(true,
          (ver ? 'g++ ' + ver[0] + ' · ' : '') + 'Judge0 CE (API công khai)',
          'Biên dịch thật qua ce.judge0.com — code được gửi tới API công khai. Server riêng không sẵn sàng' +
            (fallbackReason ? ': ' + fallbackReason : '.'));
        providerKnown = true;
        return 'judge0';
      })
      .catch(function () {
        var hint = (runtimeConfig && typeof runtimeConfig.backendHint === 'function')
          ? runtimeConfig.backendHint()
          : 'Không có server riêng và không kết nối được ce.judge0.com. Chạy "python server/server.py" để dùng g++ trên máy.';
        setCompilerBadge(false, 'Chưa kết nối máy chủ biên dịch', hint);
        providerKnown = true;
        return 'judge0';
      });
  }

  function detectProvider() {
    if (runtimeConfig && runtimeConfig.isRemoteStatic) {
      return useJudge0('đang mở bản tĩnh trên GitHub Pages (chưa nối ?api= tunnel)');
    }
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = window.setTimeout(function () { if (ctrl) ctrl.abort(); }, 3000);
    return fetch('/api/health', { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (d) {
        window.clearTimeout(timer);
        if (d && d.ok && d.compiler) {
          apiProvider = 'local';
          providerKnown = true;
          var match = String(d.compiler || '').match(/\d+(?:\.\d+){1,2}/);
          var name = match ? 'g++ ' + match[0] : 'g++';
          var caps = [];
          if (d.cache) caps.push('cache bản biên dịch');
          if (d.stream) caps.push('stream trạng thái');
          if (d.stop) caps.push('Stop thật');
          setCompilerBadge(true, name + ' · biên dịch thật',
            (d.compiler || '') + (caps.length ? ' — ' + caps.join(', ') : ''));
          return 'local';
        }
        return useJudge0(d && d.message ? d.message : 'máy chủ không có g++');
      })
      .catch(function () {
        window.clearTimeout(timer);
        return useJudge0('không thấy /api/health');
      });
  }

  var providerReady = detectProvider();

  /* ============================================================
     CÔNG CỤ / TOOLBAR / PHÍM TẮT
     ============================================================ */
  function closeMenu() {
    if (!toolsMenu) return;
    toolsMenu.hidden = true;
    if (toolsBtn) toolsBtn.setAttribute('aria-expanded', 'false');
  }
  function toggleMenu() {
    if (!toolsMenu) return;
    var open = toolsMenu.hidden;
    toolsMenu.hidden = !open;
    if (toolsBtn) toolsBtn.setAttribute('aria-expanded', String(open));
  }
  if (toolsBtn) {
    toolsBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      toggleMenu();
    });
  }
  document.addEventListener('click', function (ev) {
    if (!toolsMenu || toolsMenu.hidden) return;
    if (ev.target.closest('.pc-menu-wrap')) return;
    closeMenu();
  });

  function copyCode() {
    copyText(getCode(), 'Đã sao chép toàn bộ code C++.');
  }

  function downloadCode() {
    var blob = new Blob([getCode()], { type: 'text/x-c++src;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'main.cpp';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    toast('Đã tải xuống main.cpp.');
  }

  function resetToSample() {
    if (!window.confirm('Khôi phục code mẫu? Nội dung code hiện tại sẽ bị thay thế (Input được giữ nguyên).')) return;
    if (!editor) return;
    editor.setValue(SAMPLE);
    editor.jumpTo(1, 1);
    editor.focus();
    clearProblems();
    saveRecordNow(false);
    toast('Đã khôi phục code mẫu.');
  }

  function setFontSize(next) {
    fontSize = Math.max(12, Math.min(22, next));
    applyEditorSettings();
    persistRecord({ fontSize: fontSize, updatedAt: Date.now() });
    toast('Cỡ chữ vùng code: ' + fontSize + 'px');
  }

  function toggleLineNumbers() {
    lineNumbersOn = !lineNumbersOn;
    applyEditorSettings();
    persistRecord({ lineNumbers: lineNumbersOn, updatedAt: Date.now() });
    toast(lineNumbersOn ? 'Đã hiện số dòng.' : 'Đã ẩn số dòng.');
  }

  function toggleTheme() {
    isLight = !isLight;
    applyEditorSettings();
    persistRecord({ light: isLight, updatedAt: Date.now() });
    toast(isLight ? 'Vùng code dùng nền sáng.' : 'Vùng code dùng nền tối.');
  }

  function toggleMinimap() {
    if (!editor || !editor.capabilities.minimap) {
      toast('Minimap chỉ có khi dùng Monaco Editor.', true);
      return;
    }
    minimapOn = !minimapOn;
    applyEditorSettings();
    persistRecord({ minimap: minimapOn, updatedAt: Date.now() });
    toast(minimapOn ? 'Đã bật minimap.' : 'Đã tắt minimap.');
  }

  function toggleWordWrap() {
    wordWrapOn = !wordWrapOn;
    applyEditorSettings();
    persistRecord({ wordWrap: wordWrapOn, updatedAt: Date.now() });
    toast(wordWrapOn ? 'Đã bật ngắt dòng.' : 'Đã tắt ngắt dòng.');
  }

  function setFullscreen(on) {
    app.classList.toggle('is-fullscreen', on);
    document.body.classList.toggle('pc-fs', on);
    window.setTimeout(refreshEditor, 120);
    refreshEditor();
    toast(on ? 'Đã bật toàn màn hình.' : 'Đã thoát toàn màn hình.');
  }

  function clearInput() {
    if (!stdinEl.value) {
      toast('Input đang trống.');
      stdinEl.focus();
      return;
    }
    if (!window.confirm('Xóa toàn bộ dữ liệu Input hiện tại? Hành động này không thể hoàn tác.')) return;
    stdinEl.value = '';
    updateInputMeta();
    saveRecordNow(false);
    stdinEl.focus();
    toast('Đã xóa Input.');
  }

  function runCommand(cmd) {
    switch (cmd) {
      case 'save': saveRecordNow(true); break;
      case 'download': downloadCode(); break;
      case 'copy': copyCode(); break;
      case 'reset': resetToSample(); break;
      case 'undo': if (editor) { editor.undo(); editor.focus(); } break;
      case 'redo': if (editor) { editor.redo(); editor.focus(); } break;
      case 'find': if (editor) editor.find(); break;
      case 'replace': if (editor) editor.replace(); break;
      case 'font-dec': setFontSize(fontSize - 1); break;
      case 'font-inc': setFontSize(fontSize + 1); break;
      case 'linenumbers': toggleLineNumbers(); break;
      case 'minimap': toggleMinimap(); break;
      case 'wordwrap': toggleWordWrap(); break;
      case 'theme': toggleTheme(); break;
      case 'clear-output': clearOutput(); break;
      case 'clear-input': clearInput(); break;
      case 'fullscreen': setFullscreen(!app.classList.contains('is-fullscreen')); break;
      default: break;
    }
  }

  if (toolsMenu) {
    toolsMenu.addEventListener('click', function (ev) {
      var btn = ev.target.closest('button[data-cmd]');
      if (!btn) return;
      closeMenu();
      runCommand(btn.dataset.cmd);
    });
  }
  if (saveBtn) saveBtn.addEventListener('click', function () { saveRecordNow(true); });
  if (copyTopBtn) copyTopBtn.addEventListener('click', copyCode);
  if (downloadBtn) downloadBtn.addEventListener('click', downloadCode);
  if (undoBtn) undoBtn.addEventListener('click', function () { if (editor) { editor.undo(); editor.focus(); } });
  if (redoBtn) redoBtn.addEventListener('click', function () { if (editor) { editor.redo(); editor.focus(); } });
  if (findBtn) findBtn.addEventListener('click', function () { if (editor) editor.find(); });
  if (fullscreenBtn) fullscreenBtn.addEventListener('click', function () { setFullscreen(!app.classList.contains('is-fullscreen')); });
  if (clearInputBtn) clearInputBtn.addEventListener('click', clearInput);
  if (sampleInputBtn) sampleInputBtn.addEventListener('click', function () {
    stdinEl.value = '2 3\n';
    stdinEl.dispatchEvent(new Event('input', { bubbles: true }));
    stdinEl.focus();
  });
  if (toolbarMoreBtn) {
    toolbarMoreBtn.addEventListener('click', function () {
      var expanded = !toolbarEl.classList.contains('is-expanded');
      toolbarEl.classList.toggle('is-expanded', expanded);
      toolbarMoreBtn.setAttribute('aria-expanded', String(expanded));
      toolbarMoreBtn.setAttribute('aria-label', expanded ? 'Thu gọn thanh công cụ' : 'Mở rộng thanh công cụ');
      window.setTimeout(refreshEditor, 0);
    });
  }

  /* ---------- Phím tắt toàn trang (bắt ở capture để không bị editor nuốt) ---------- */
  window.addEventListener('keydown', function (ev) {
    var key = ev.key || '';
    var mod = ev.ctrlKey || ev.metaKey;
    if (key === 'F5' && !mod && !ev.altKey && !ev.shiftKey) {
      ev.preventDefault();
      ev.stopPropagation();
      runCode(false);
      return;
    }
    if (key === 'Enter' && mod) {
      ev.preventDefault();
      ev.stopPropagation();
      runCode(!!ev.shiftKey);
      return;
    }
    if (mod && !ev.altKey && (key === 's' || key === 'S')) {
      ev.preventDefault();
      ev.stopPropagation();
      saveRecordNow(true);
    }
  }, true);

  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape') return;
    if (toolsMenu && !toolsMenu.hidden) {
      closeMenu();
      return;
    }
    if (app.classList.contains('is-qref-open')) {
      setQref(false);
      return;
    }
    if (app.classList.contains('is-fullscreen')) {
      setFullscreen(false);
    }
  });

  /* ---------- Tỷ lệ Editor / Output (kéo thanh chia, lưu theo người dùng) ---------- */
  function applyEditorRatio() {
    var r = Math.min(0.78, Math.max(0.32, isFinite(editorRatio) ? editorRatio : 0.56));
    editorRatio = r;
    if (gridEl) {
      gridEl.style.setProperty('--pc-editor-fr', (r * 100).toFixed(1) + 'fr');
      gridEl.style.setProperty('--pc-side-fr', ((1 - r) * 100).toFixed(1) + 'fr');
    }
    if (splitterEl) splitterEl.setAttribute('aria-valuenow', String(Math.round(r * 100)));
  }

  function canDragSplitter() {
    return window.innerWidth > 900 && !app.classList.contains('is-qref-open') && !app.classList.contains('is-fullscreen');
  }

  function setRatioFromClientX(clientX) {
    if (!gridEl) return;
    var rect = gridEl.getBoundingClientRect();
    if (rect.width <= 0) return;
    var splitW = splitterEl ? splitterEl.getBoundingClientRect().width : 0;
    var usable = rect.width - splitW;
    var left = clientX - rect.left - splitW / 2;
    editorRatio = Math.min(0.78, Math.max(0.32, left / usable));
    applyEditorRatio();
    layoutNow();
  }

  if (splitterEl) {
    splitterEl.addEventListener('pointerdown', function (ev) {
      if (!canDragSplitter()) return;
      ev.preventDefault();
      try { splitterEl.setPointerCapture(ev.pointerId); } catch (err) { /* bỏ qua */ }
      gridEl.classList.add('is-resizing');
      function onMove(e) {
        setRatioFromClientX(e.clientX);
      }
      function onUp() {
        gridEl.classList.remove('is-resizing');
        splitterEl.removeEventListener('pointermove', onMove);
        splitterEl.removeEventListener('pointerup', onUp);
        splitterEl.removeEventListener('pointercancel', onUp);
        persistRecord({ editorRatio: editorRatio, updatedAt: Date.now() });
        refreshEditor();
      }
      splitterEl.addEventListener('pointermove', onMove);
      splitterEl.addEventListener('pointerup', onUp);
      splitterEl.addEventListener('pointercancel', onUp);
    });
    splitterEl.addEventListener('dblclick', function () {
      editorRatio = 0.56;
      applyEditorRatio();
      persistRecord({ editorRatio: editorRatio, updatedAt: Date.now() });
      refreshEditor();
    });
    splitterEl.addEventListener('keydown', function (ev) {
      if (ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight' && ev.key !== 'Home') return;
      ev.preventDefault();
      if (ev.key === 'Home') editorRatio = 0.56;
      else editorRatio = Math.min(0.78, Math.max(32 / 100, editorRatio + (ev.key === 'ArrowLeft' ? -0.03 : 0.03)));
      applyEditorRatio();
      persistRecord({ editorRatio: editorRatio, updatedAt: Date.now() });
      refreshEditor();
    });
  }
  applyEditorRatio();

  /* ---------- Cập nhật bố cục khi kích thước đổi (không khởi tạo lại editor) ---------- */
  window.addEventListener('resize', function () {
    refreshEditor();
    if (toolbarEl && window.innerWidth > 760) {
      toolbarEl.classList.remove('is-expanded');
      if (toolbarMoreBtn) toolbarMoreBtn.setAttribute('aria-expanded', 'false');
    }
  });
  if (window.ResizeObserver) {
    try {
      new ResizeObserver(function () { refreshEditor(); }).observe(editorHost);
    } catch (err) { /* bỏ qua */ }
  }

  /* Thanh trạng thái ban đầu */
  if (typeof stored.updatedAt === 'number') {
    saveStateEl.textContent = 'Đã lưu ' + clockOf(stored.updatedAt);
  } else {
    saveStateEl.textContent = 'Mẫu khởi đầu';
  }

  /* Khởi động editor (Monaco trên http/https, CodeMirror trên file:// hoặc khi Monaco lỗi) */
  var editorReady = bootEditor();

  /* ============================================================
     TRA CỨU NHANH trong sidebar — dùng chung dữ liệu trang chủ
     ============================================================ */
  var DATA = window.CodeSkillQuickRefData || { groups: [], cards: [] };
  var GROUPS = DATA.groups || [];
  var CARDS = DATA.cards || [];
  var GROUP_BY_ID = DATA.groupById || {};
  var cardsById = {};
  CARDS.forEach(function (c) { cardsById[c.id] = c; });

  var pqState = { group: 'all', query: '', currentId: null };
  var pqCats = document.getElementById('pqCats');
  var pqList = document.getElementById('pqList');
  var pqSearch = document.getElementById('pqSearch');
  var pqSearchClear = document.getElementById('pqSearchClear');
  var pqCount = document.getElementById('pqCount');
  var pqEmpty = document.getElementById('pqEmpty');
  var pqDetail = document.getElementById('pqDetail');
  var pqBack = document.getElementById('pqBack');
  var pqTag = document.getElementById('pqTag');
  var pqTitle = document.getElementById('pqTitle');
  var pqDesc = document.getElementById('pqDesc');
  var pqCode = document.getElementById('pqCode');
  var pqExplain = document.getElementById('pqExplain');
  var pqCopy = document.getElementById('pqCopy');
  var pqCopyLabel = document.getElementById('pqCopyLabel');
  var pqReset = document.getElementById('pqReset');

  function groupTag(id) {
    var g = GROUP_BY_ID[id];
    return g ? g.tag : '';
  }

  function pqMatches(card, terms) {
    if (!terms.length) return true;
    var hay = norm([card.title, card.desc, groupTag(card.group),
      (card.keywords || []).join(' '), card.code].join(' '));
    for (var i = 0; i < terms.length; i++) {
      if (hay.indexOf(terms[i]) === -1) return false;
    }
    return true;
  }

  function renderChips() {
    var html = '';
    GROUPS.forEach(function (g) {
      html += '<button type="button" class="qr-chip qr-group-' + g.id +
        (pqState.group === g.id ? ' is-active' : '') + '" data-group="' + g.id +
        '" aria-pressed="' + (pqState.group === g.id) + '">' + escHtml(g.chip) + '</button>';
    });
    pqCats.innerHTML = html;
  }

  function visiblePqCards() {
    var terms = norm(pqState.query).split(' ').filter(Boolean);
    return CARDS.filter(function (c) {
      if (pqState.group !== 'all' && c.group !== pqState.group) return false;
      return pqMatches(c, terms);
    });
  }

  function renderPqList() {
    var items = visiblePqCards();
    var html = '';
    items.forEach(function (c) {
      html += '<button type="button" class="pq-item qr-group-' + c.group + '" data-id="' + c.id + '">' +
        '<span class="pq-item-dot" aria-hidden="true"></span>' +
        '<span class="pq-item-main"><b>' + escHtml(c.title) + '</b><span>' + escHtml(groupTag(c.group)) + '</span></span>' +
        '<svg class="pq-item-go" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg>' +
        '</button>';
    });
    pqList.innerHTML = html;
    var total = CARDS.length;
    pqCount.textContent = items.length + '/' + total + ' ví dụ';
    pqSearchClear.hidden = !pqSearch.value;
    if (pqState.currentId) {
      pqList.hidden = true;
      pqDetail.hidden = false;
      pqEmpty.hidden = true;
    } else {
      pqList.hidden = false;
      pqDetail.hidden = true;
      pqEmpty.hidden = items.length > 0;
    }
  }

  function openPqDetail(id) {
    var card = cardsById[id];
    if (!card) return;
    pqState.currentId = id;
    pqDetail.className = 'pq-detail qr-group-' + card.group;
    pqTag.textContent = groupTag(card.group);
    pqTitle.textContent = card.title;
    pqDesc.textContent = card.desc;
    pqCode.innerHTML = highlightCpp(card.code);
    pqExplain.textContent = card.explain;
    pqCopy.classList.remove('is-ok', 'is-fail');
    pqCopyLabel.textContent = 'Sao chép';
    pqList.hidden = true;
    pqEmpty.hidden = true;
    pqDetail.hidden = false;
    var scroll = document.getElementById('pqScroll');
    if (scroll) scroll.scrollTop = 0;
    pqBack.focus();
  }

  function backToPqList() {
    pqState.currentId = null;
    pqDetail.hidden = true;
    renderPqList();
    pqList.hidden = false;
    var active = pqList.querySelector('.pq-item');
    if (active) active.focus();
  }

  function resetPqFilters() {
    pqState.group = 'all';
    pqState.query = '';
    pqSearch.value = '';
    renderChips();
    renderPqList();
  }

  function onPqFilterChange() {
    if (pqState.currentId) {
      pqState.currentId = null;
      pqDetail.hidden = true;
    }
    renderPqList();
  }

  pqCats.addEventListener('click', function (ev) {
    var chip = ev.target.closest('.qr-chip');
    if (!chip) return;
    pqState.group = chip.dataset.group;
    renderChips();
    onPqFilterChange();
  });

  pqSearch.addEventListener('input', function () {
    pqState.query = pqSearch.value;
    onPqFilterChange();
  });
  pqSearch.addEventListener('search', function () {
    pqState.query = pqSearch.value;
    onPqFilterChange();
  });
  pqSearchClear.addEventListener('click', function () {
    pqSearch.value = '';
    pqState.query = '';
    pqSearch.focus();
    onPqFilterChange();
  });

  pqList.addEventListener('click', function (ev) {
    var item = ev.target.closest('.pq-item');
    if (!item) return;
    openPqDetail(item.dataset.id);
  });

  pqBack.addEventListener('click', backToPqList);
  pqReset.addEventListener('click', resetPqFilters);

  pqCopy.addEventListener('click', function () {
    var card = cardsById[pqState.currentId];
    if (!card) return;
    copyText(card.code, 'Đã sao chép mã C++ của “' + card.title + '”.', function (ok) {
      pqCopy.classList.remove('is-ok', 'is-fail');
      pqCopy.classList.add(ok ? 'is-ok' : 'is-fail');
      pqCopyLabel.textContent = ok ? 'Đã chép ✓' : 'Lỗi chép';
      window.setTimeout(function () {
        pqCopy.classList.remove('is-ok', 'is-fail');
        pqCopyLabel.textContent = 'Sao chép';
      }, 1800);
    });
  });

  renderChips();
  renderPqList();

  /* ---------- Mở / đóng panel Tra cứu nhanh ---------- */
  function qrefOpen() {
    return app.classList.contains('is-qref-open');
  }

  function setQref(open) {
    if (!qrefEl) return;
    app.classList.toggle('is-qref-open', open);
    qrefEl.setAttribute('aria-hidden', String(!open));
    qrefToggle.setAttribute('aria-expanded', String(open));
    qrefToggle.classList.toggle('is-active', open);
    document.body.classList.toggle('pc-qref-open', open);
    refreshEditor();
    if (open) {
      window.setTimeout(refreshEditor, 180);
      window.setTimeout(refreshEditor, 380);
      if (window.innerWidth > 900) pqSearch.focus();
    } else {
      window.setTimeout(refreshEditor, 180);
      window.setTimeout(refreshEditor, 380);
      qrefToggle.focus();
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    }
  }

  qrefToggle.addEventListener('click', function () { setQref(!qrefOpen()); });
  pqClose.addEventListener('click', function () { setQref(false); });
  if (navQuickRef) {
    navQuickRef.addEventListener('click', function (ev) {
      ev.preventDefault();
      setQref(!qrefOpen());
    });
  }
})();
