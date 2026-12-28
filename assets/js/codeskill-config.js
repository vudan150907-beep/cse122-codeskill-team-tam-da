/* ============================================================
   CodeSkill — Tệp tương thích cấu hình (ủy quyền sang config.js)
   ============================================================ */
(function (w) {
  'use strict';
  if (w.CODESKILL_CONFIG && w.CODESKILL_CONFIG.resolveApi) return;
  var base = '';
  if (/^(127\.0\.0\.1|localhost)$/i.test(w.location.hostname || '') && String(w.location.port || '') !== '8787') {
    base = 'http://127.0.0.1:8787';
  }
  w.CODESKILL_CONFIG = Object.assign({
    API_BASE: base,
    WS_URL: (base ? base.replace(/^http/, 'ws') : '') + '/api/terminal',
    terminalWsUrl: w.TERMINAL_WS_URL || '/api/terminal',
    judge0Url: 'https://ce.judge0.com',
    judge0Key: '',
    judge0Host: '',
    preferLocalRunner: true,
    connectTimeoutMs: 3500,
    resolveApi: function (p) { return base ? (base + p) : p; },
    backendHint: function () { return 'Hãy chạy python server/server.py (hoặc start_codeskill.bat) để bật máy chấm g++.'; }
  }, w.CODESKILL_CONFIG || {});
})(window);
