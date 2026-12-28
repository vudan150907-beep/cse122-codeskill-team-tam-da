/* ============================================================
   AuthService — Xác thực thực tế với Backend HttpOnly Cookie
   - Tuyệt đối không lưu mật khẩu hay session token trong storage.
   - Đồng bộ CSRF token tự động cho các request cùng origin.
   - Quản lý CSDraftVault tách biệt bản nháp code theo từng user_id.
   ============================================================ */
(function () {
  'use strict';

  var USER_SNAPSHOT_KEY = 'baitaplon.codeskill.auth_user';
  var REMEMBER_KEY = 'baitaplon.codeskill.rememberedIdentity';
  var LAST_ROLE_KEY = 'baitaplon.codeskill.lastRole';
  var HANDOFF_KEY = 'baitaplon.codeskill.pending_draft_handoff';

  function safeGet(storage, key) {
    try { return storage.getItem(key); } catch (e) { return null; }
  }

  function safeSet(storage, key, val) {
    try { storage.setItem(key, val); return true; } catch (e) { return false; }
  }

  function safeRemove(storage, key) {
    try { storage.removeItem(key); } catch (e) {}
  }

  function readJson(storage, key) {
    var raw = safeGet(storage, key);
    if (!raw) return null;
    try {
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (e) {
      safeRemove(storage, key);
      return null;
    }
  }

  function getCookie(name) {
    var m = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : '';
  }

  // Tự động gắn X-CSRF-Token & credentials cho các request POST/PUT/DELETE tới /api/*
  if (typeof window.fetch === 'function' && !window.fetch.__csPatched) {
    var nativeFetch = window.fetch.bind(window);
    var wrappedFetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var opts = init ? Object.assign({}, init) : {};
      var method = String(opts.method || 'GET').toUpperCase();
      var cfg = window.CODESKILL_CONFIG;
      var apiBase = (cfg && cfg.API_BASE) || '';
      var isApi = url.indexOf('/api/') === 0
        || (window.location.origin && url.indexOf(window.location.origin + '/api/') === 0)
        || (apiBase && url.indexOf(apiBase + '/api/') === 0);
      if (isApi) {
        if (apiBase && url.indexOf('/api/') === 0 && cfg && typeof cfg.resolveApi === 'function') {
          input = cfg.resolveApi(url);
        }
        opts.credentials = opts.credentials || (apiBase ? 'include' : 'same-origin');
        if (method !== 'GET' && method !== 'HEAD') {
          var csrf = getCookie('codeskill_csrf');
          if (csrf) {
            if (opts.headers instanceof Headers) {
              if (!opts.headers.has('X-CSRF-Token')) opts.headers.set('X-CSRF-Token', csrf);
            } else {
              opts.headers = Object.assign({ 'X-CSRF-Token': csrf }, opts.headers || {});
            }
          }
        }
      }
      return nativeFetch(input, opts);
    };
    wrappedFetch.__csPatched = true;
    window.fetch = wrappedFetch;
  }

  function normalizeUser(raw) {
    if (!raw || !raw.user_id) return null;
    var uid = String(raw.user_id);
    return {
      user_id: uid,
      id: uid,
      identity: uid,
      email: raw.email || '',
      student_id: raw.student_id || '',
      full_name: raw.full_name || raw.name || raw.email || uid,
      name: raw.full_name || raw.name || raw.email || uid,
      role: String(raw.role || 'student').toLowerCase(),
      created_at: raw.created_at || 0,
      is_active: raw.is_active !== false,
      avatar_url: raw.avatar_url || ''
    };
  }

  function saveSnapshot(user) {
    if (!user) {
      safeRemove(window.sessionStorage, USER_SNAPSHOT_KEY);
      return null;
    }
    var clean = normalizeUser(user);
    var sessionObj = { user: clean, syncedAt: Date.now() };
    safeSet(window.sessionStorage, USER_SNAPSHOT_KEY, JSON.stringify(sessionObj));
    return sessionObj;
  }

  function getSession() {
    var s = readJson(window.sessionStorage, USER_SNAPSHOT_KEY);
    return s && s.user && s.user.user_id ? s : null;
  }

  var readyPromise = null;
  function ready(forceRefresh) {
    if (!forceRefresh && readyPromise) return readyPromise;
    readyPromise = fetch('/api/auth/me', { method: 'GET', cache: 'no-store', credentials: 'same-origin' })
      .then(function (res) {
        if (!res.ok) return null;
        return res.json();
      })
      .then(function (data) {
        if (data && data.ok && data.user) {
          return saveSnapshot(data.user);
        }
        saveSnapshot(null);
        return null;
      })
      .catch(function () {
        return getSession();
      });
    return readyPromise;
  }

  function login(payload) {
    var role = payload && payload.role;
    if (role === 'teacher') role = 'lecturer';
    return fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        role: role || '',
        identity: payload && payload.identity,
        password: payload && payload.password
      })
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (!res.ok || !data.ok || !data.user) {
            return { ok: false, message: data.message || 'Đăng nhập thất bại.' };
          }
          var s = saveSnapshot(data.user);
          readyPromise = Promise.resolve(s);
          return { ok: true, data: { user: s.user } };
        });
      })
      .catch(function () {
        return { ok: false, message: 'Không thể kết nối máy chủ xác thực.' };
      });
  }

  function register(payload) {
    return fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        fullName: payload && payload.fullName,
        email: payload && payload.email,
        studentId: payload && payload.studentId,
        password: payload && payload.password,
        confirmPassword: payload && payload.confirmPassword,
        role: 'student'
      })
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (!res.ok || !data.ok || !data.user) {
            return { ok: false, message: data.message || 'Đăng ký thất bại.' };
          }
          var s = saveSnapshot(data.user);
          readyPromise = Promise.resolve(s);
          return { ok: true, data: { user: s.user } };
        });
      })
      .catch(function () {
        return { ok: false, message: 'Không thể kết nối máy chủ đăng ký.' };
      });
  }

  function logout() {
    saveSnapshot(null);
    readyPromise = Promise.resolve(null);
    return fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'same-origin'
    }).catch(function () { return { ok: true }; });
  }

  function rememberIdentity(role, identity) {
    return safeSet(window.localStorage, REMEMBER_KEY, JSON.stringify({
      role: role,
      identity: typeof identity === 'string' ? identity.trim() : '',
      savedAt: Date.now()
    }));
  }

  function getRememberedIdentity() {
    var data = readJson(window.localStorage, REMEMBER_KEY);
    return data && data.identity ? data : null;
  }

  function clearRememberedIdentity() {
    safeRemove(window.localStorage, REMEMBER_KEY);
  }

  function setLastRole(role) {
    safeSet(window.localStorage, LAST_ROLE_KEY, role);
  }

  function getLastRole() {
    var role = safeGet(window.localStorage, LAST_ROLE_KEY);
    return role && window.CSValidation && Object.prototype.hasOwnProperty.call(CSValidation.ROLE_LABELS, role) ? role : null;
  }

  function redirectToLogin(nextPath) {
    var target = nextPath || (window.location.pathname.split('/').pop() + window.location.search + window.location.hash);
    window.location.href = 'login.html?next=' + encodeURIComponent(target || 'home.html');
  }

  /* ---------- CSDraftVault: tách biệt & bảo toàn bản nháp code khi đăng nhập / chuyển trang ---------- */
  window.CSDraftVault = {
    stashPendingReturn: function (scope, problemId, code, extra) {
      safeSet(window.sessionStorage, HANDOFF_KEY, JSON.stringify({
        scope: String(scope || ''),
        problemId: String(problemId || ''),
        code: String(code || ''),
        extra: extra || null,
        ts: Date.now()
      }));
    },
    consumePendingReturn: function (scope) {
      var data = readJson(window.sessionStorage, HANDOFF_KEY);
      if (!data || data.scope !== String(scope || '')) return null;
      // Hết hạn sau 30 phút và luôn xóa ngay sau khi nạp 1 lần
      safeRemove(window.sessionStorage, HANDOFF_KEY);
      if (Date.now() - Number(data.ts || 0) > 30 * 60 * 1000) return null;
      return data;
    },
    clearPending: function () {
      safeRemove(window.sessionStorage, HANDOFF_KEY);
    }
  };

  window.AuthService = {
    ready: ready,
    login: login,
    register: register,
    logout: logout,
    getSession: getSession,
    getCsrfToken: function () { return getCookie('codeskill_csrf'); },
    redirectToLogin: redirectToLogin,
    rememberIdentity: rememberIdentity,
    getRememberedIdentity: getRememberedIdentity,
    clearRememberedIdentity: clearRememberedIdentity,
    setLastRole: setLastRole,
    getLastRole: getLastRole
  };

  // Tự đồng bộ phiên với /api/auth/me ngay khi nạp
  ready(false);
})();
