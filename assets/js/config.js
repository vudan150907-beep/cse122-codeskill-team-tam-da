/* ============================================================
   CodeSkill — Cấu hình API & WebSocket tập trung
   Hỗ trợ đồng thời:
   1. Chạy local nguyên bản: http://127.0.0.1:8787 (hoặc localhost:8787)
   2. Mở giao diện tĩnh trên GitHub Pages (*.github.io) + nối g++ qua Tunnel (?api=https://...trycloudflare.com)
   ============================================================ */
(function (w) {
  'use strict';

  var STORAGE_API_KEY = 'baitaplon.codeskill.api_base';
  var isLocalHost = /^(127\.0\.0\.1|localhost)$/i.test(w.location.hostname || '');
  var isCanonicalLocal = isLocalHost && (w.location.protocol === 'http:' || w.location.protocol === 'https:') && String(w.location.port || '') === '8787';
  var isRemoteHost = !isLocalHost && w.location.protocol !== 'file:';

  function sanitizeBase(raw) {
    var s = String(raw || '').trim();
    if (!s) return '';
    if (!/^https?:\/\/[a-zA-Z0-9.-]+(?::\d+)?(?:\/.*)?$/i.test(s)) return '';
    return s.replace(/\/+$/, '');
  }

  // Cho phép truyền ?api=https://xxxx.trycloudflare.com hoặc ?api=reset trên URL
  var queryBase = '';
  try {
    var params = new URLSearchParams(w.location.search || '');
    var qApi = params.get('api');
    if (qApi === 'reset' || qApi === 'off' || qApi === 'clear') {
      try { w.localStorage.removeItem(STORAGE_API_KEY); } catch (e) {}
    } else if (qApi) {
      queryBase = sanitizeBase(qApi);
      if (queryBase) {
        try { w.localStorage.setItem(STORAGE_API_KEY, queryBase); } catch (e) {}
      }
    }
  } catch (e) {}

  var storedBase = '';
  try {
    storedBase = sanitizeBase(w.localStorage.getItem(STORAGE_API_KEY));
  } catch (e) {}

  var explicitBase = sanitizeBase(w.CODESKILL_API_BASE || '');
  var apiBase = queryBase || explicitBase || storedBase;

  if (!apiBase) {
    if (isCanonicalLocal) {
      apiBase = ''; // Same-origin (http://127.0.0.1:8787)
    } else if (isLocalHost || w.location.protocol === 'file:') {
      apiBase = 'http://127.0.0.1:8787';
    } else {
      apiBase = ''; // GitHub Pages khi chưa gắn ?api=...
    }
  }

  function toWsBase(httpBase) {
    if (!httpBase) {
      if (isCanonicalLocal) {
        var proto = w.location.protocol === 'https:' ? 'wss:' : 'ws:';
        return proto + '//' + w.location.host;
      }
      return '';
    }
    return httpBase.replace(/^https:\/\//i, 'wss://').replace(/^http:\/\//i, 'ws://');
  }

  var wsBase = toWsBase(apiBase);
  var wsUrl = (w.TERMINAL_WS_URL) || (wsBase ? (wsBase + '/api/terminal') : '/api/terminal');
  var hasAuthBackend = Boolean(isCanonicalLocal || queryBase || explicitBase || storedBase);
  var hasBackendConfigured = Boolean(isCanonicalLocal || apiBase);

  var supplied = w.CODESKILL_CONFIG || {};
  var cfg = Object.assign({
    API_BASE: apiBase,
    WS_URL: wsUrl,
    terminalWsUrl: wsUrl,
    judge0Url: 'https://ce.judge0.com',
    judge0Key: '',
    judge0Host: '',
    preferLocalRunner: true,
    connectTimeoutMs: 3500,
    isLocalHost: isLocalHost,
    isCanonicalLocal: isCanonicalLocal,
    isRemoteStatic: isRemoteHost && !apiBase,
    hasAuthBackend: hasAuthBackend,
    hasBackendConfigured: hasBackendConfigured,
    resolveApi: function (path) {
      if (!path) return apiBase || '';
      if (/^https?:\/\//i.test(path)) return path;
      return apiBase ? (apiBase + (path.charAt(0) === '/' ? path : '/' + path)) : path;
    },
    setApiBase: function (nextUrl) {
      var clean = sanitizeBase(nextUrl);
      try {
        if (clean) w.localStorage.setItem(STORAGE_API_KEY, clean);
        else w.localStorage.removeItem(STORAGE_API_KEY);
      } catch (e) {}
      return clean;
    },
    backendHint: function () {
      if (isRemoteHost && !apiBase) {
        return 'Trang đang chạy ở chế độ tĩnh (GitHub Pages) và chưa kết nối máy chấm g++. Hãy chạy "python server/server.py" (hoặc start_codeskill.bat) trên máy cá nhân, rồi mở qua http://127.0.0.1:8787 hoặc gắn ?api=<URL_Cloudflare_Tunnel>.';
      }
      return 'Không kết nối được máy chủ g++ (' + (apiBase || w.location.origin) + '). Hãy chạy "python server/server.py" hoặc nhấp start_codeskill.bat.';
    }
  }, supplied);

  // Tự động định tuyến fetch('/api/...') tới API_BASE khi chạy qua static port hoặc Cloudflare Tunnel
  if (typeof w.fetch === 'function' && !w.fetch.__csConfigWrapped) {
    var origFetch = w.fetch.bind(w);
    var routedFetch = function (input, init) {
      var nextInput = input;
      var opts = init ? Object.assign({}, init) : {};
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      if (typeof url === 'string' && url.indexOf('/api/') === 0) {
        var target = cfg.resolveApi(url);
        if (typeof input === 'string') {
          nextInput = target;
        }
        if (apiBase && target.indexOf(w.location.origin) !== 0) {
          opts.credentials = opts.credentials || 'include';
        } else {
          opts.credentials = opts.credentials || 'same-origin';
        }
      }
      return origFetch(nextInput, opts);
    };
    routedFetch.__csConfigWrapped = true;
    w.fetch = routedFetch;
  }

  w.CODESKILL_CONFIG = cfg;
})(window);
