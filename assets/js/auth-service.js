/* ============================================================
   AuthService — Chế độ Hybrid (Backend HttpOnly Cookie + Fallback localStorage)
   - Khi có backend thật (127.0.0.1:8787, localhost:8787, ?api=..., CODESKILL_API_BASE):
     gọi API thật /api/auth/register, /api/auth/login, /api/auth/me, /api/auth/logout.
   - Khi mở tĩnh trên GitHub Pages (*.github.io) không có backend:
     tự động chuyển sang quản lý tài khoản & phiên bằng localStorage (tránh lỗi 405).
   - Tuyệt đối không lưu mật khẩu văn bản thuần; băm bằng Web Crypto SHA-256 + salt.
   - Quản lý CSDraftVault tách biệt bản nháp code theo từng user_id.
   ============================================================ */
(function () {
  'use strict';

  var USER_SNAPSHOT_KEY = 'baitaplon.codeskill.auth_user';
  var LOCAL_USERS_KEY = 'baitaplon.codeskill.local_users.v1';
  var LOCAL_SESSION_KEY = 'baitaplon.codeskill.local_session.v1';
  var REMEMBER_KEY = 'baitaplon.codeskill.rememberedIdentity';
  var LAST_ROLE_KEY = 'baitaplon.codeskill.lastRole';
  var HANDOFF_KEY = 'baitaplon.codeskill.pending_draft_handoff';

  // Hash SHA-256 đã trộn salt của các tài khoản demo mặc định cho chế độ trình duyệt (không lưu mật khẩu thô)
  var DEMO_SALT = 'cs_demo_salt_v1:';
  var DEMO_DEFAULT_SHA256 = '3ff058ba9b8ba4d67622c2431e3813ef4017327f5116c8716c66e74233af1e45';
  var SEEDED_LOCAL_USERS = [
    {
      user_id: 'usr-sv-dung',
      email: 'dung.pham@student.codeskill.vn',
      student_id: '22520002',
      full_name: 'Phạm Thị Dung',
      role: 'student',
      salt: DEMO_SALT,
      password_hash: DEMO_DEFAULT_SHA256,
      hash_alg: 'sha256',
      created_at: 1735200000000,
      is_active: true
    },
    {
      user_id: 'usr-sv-demo',
      email: '22520001@student.edu.vn',
      student_id: '22520001',
      full_name: 'Sinh viên Demo',
      role: 'student',
      salt: DEMO_SALT,
      password_hash: DEMO_DEFAULT_SHA256,
      hash_alg: 'sha256',
      created_at: 1735200000000,
      is_active: true
    },
    {
      user_id: 'usr-gv-binh',
      email: 'binh.tran@codeskill.vn',
      student_id: '',
      full_name: 'Trần Thanh Bình',
      role: 'lecturer',
      salt: DEMO_SALT,
      password_hash: DEMO_DEFAULT_SHA256,
      hash_alg: 'sha256',
      created_at: 1735200000000,
      is_active: true
    }
  ];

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

  function hasBackend() {
    var cfg = window.CODESKILL_CONFIG;
    if (cfg && typeof cfg.hasAuthBackend === 'boolean') return cfg.hasAuthBackend;
    var host = window.location.hostname || '';
    var port = String(window.location.port || '');
    return /^(127\.0\.0\.1|localhost)$/i.test(host) && port === '8787';
  }

  function isDemoMode() {
    return !hasBackend();
  }

  // Tự động gắn X-CSRF-Token & credentials cho các request POST/PUT/DELETE tới /api/* khi có backend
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

  /* ---------- Web Crypto SHA-256 + Fallback thuần JS ---------- */
  function makeRandomSalt() {
    var arr = new Uint8Array(12);
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
      window.crypto.getRandomValues(arr);
    } else {
      for (var i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
    }
    return 'cs_' + Array.prototype.map.call(arr, function (b) {
      return ('0' + b.toString(16)).slice(-2);
    }).join('') + ':';
  }

  function legacyHashHex(str) {
    var h1 = 0x811c9dc5;
    var h2 = 0x9e3779b9;
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      h1 ^= c;
      h1 = Math.imul(h1, 0x01000193);
      h2 = Math.imul(h2 ^ c, 0x85ebca6b) + (h1 >>> 0);
    }
    return ('00000000' + (h1 >>> 0).toString(16)).slice(-8) +
      ('00000000' + (h2 >>> 0).toString(16)).slice(-8);
  }

  function sha256Hex(text) {
    if (window.crypto && window.crypto.subtle && typeof window.TextEncoder === 'function') {
      var bytes = new window.TextEncoder().encode(text);
      return window.crypto.subtle.digest('SHA-256', bytes).then(function (buf) {
        var view = new Uint8Array(buf);
        var hex = Array.prototype.map.call(view, function (b) {
          return ('0' + b.toString(16)).slice(-2);
        }).join('');
        return { alg: 'sha256', hash: hex };
      }).catch(function () {
        return { alg: 'fnv', hash: legacyHashHex(text) };
      });
    }
    return Promise.resolve({ alg: 'fnv', hash: legacyHashHex(text) });
  }

  function verifyLocalPassword(account, plainPassword) {
    var salted = String(account.salt || '') + String(plainPassword || '');
    if (account.hash_alg === 'fnv') {
      return Promise.resolve(legacyHashHex(salted) === account.password_hash);
    }
    return sha256Hex(salted).then(function (res) {
      return res.hash === account.password_hash;
    });
  }

  /* ---------- Lưu trữ tài khoản & phiên cục bộ (GitHub Pages mode) ---------- */
  function loadLocalUsers() {
    var raw = safeGet(window.localStorage, LOCAL_USERS_KEY);
    var list = [];
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed;
      } catch (e) {
        list = [];
      }
    }
    var changed = false;
    SEEDED_LOCAL_USERS.forEach(function (seed) {
      var exists = list.some(function (u) {
        return u && u.email && u.email.toLowerCase() === seed.email.toLowerCase();
      });
      if (!exists) {
        list.push(Object.assign({}, seed));
        changed = true;
      }
    });
    if (changed || !raw) {
      safeSet(window.localStorage, LOCAL_USERS_KEY, JSON.stringify(list));
    }
    return list;
  }

  function saveLocalUsers(list) {
    return safeSet(window.localStorage, LOCAL_USERS_KEY, JSON.stringify(list));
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

  function saveSnapshot(user, persistLocal) {
    if (!user) {
      safeRemove(window.sessionStorage, USER_SNAPSHOT_KEY);
      if (persistLocal) safeRemove(window.localStorage, LOCAL_SESSION_KEY);
      return null;
    }
    var clean = normalizeUser(user);
    var sessionObj = { user: clean, syncedAt: Date.now() };
    safeSet(window.sessionStorage, USER_SNAPSHOT_KEY, JSON.stringify(sessionObj));
    if (persistLocal) {
      safeSet(window.localStorage, LOCAL_SESSION_KEY, JSON.stringify(sessionObj));
    }
    return sessionObj;
  }

  function getSession() {
    var s = readJson(window.sessionStorage, USER_SNAPSHOT_KEY);
    if (s && s.user && s.user.user_id) return s;
    if (isDemoMode()) {
      var localS = readJson(window.localStorage, LOCAL_SESSION_KEY);
      if (localS && localS.user && localS.user.user_id) {
        saveSnapshot(localS.user, false);
        return localS;
      }
    }
    return null;
  }

  var readyPromise = null;
  function ready(forceRefresh) {
    if (!forceRefresh && readyPromise) return readyPromise;
    if (isDemoMode()) {
      var localS = readJson(window.localStorage, LOCAL_SESSION_KEY);
      var out = (localS && localS.user && localS.user.user_id) ? saveSnapshot(localS.user, false) : saveSnapshot(null, false);
      readyPromise = Promise.resolve(out);
      return readyPromise;
    }
    readyPromise = fetch('/api/auth/me', { method: 'GET', cache: 'no-store', credentials: 'same-origin' })
      .then(function (res) {
        if (!res.ok) return null;
        return res.json();
      })
      .then(function (data) {
        if (data && data.ok && data.user) {
          return saveSnapshot(data.user, false);
        }
        saveSnapshot(null, false);
        return null;
      })
      .catch(function () {
        return getSession();
      });
    return readyPromise;
  }

  function localLogin(payload) {
    var role = payload && payload.role;
    if (role === 'teacher') role = 'lecturer';
    var identity = String((payload && payload.identity) || '').trim().toLowerCase();
    var password = String((payload && payload.password) || '');
    if (!identity || !password) {
      return Promise.resolve({ ok: false, message: 'Vui lòng nhập đầy đủ tài khoản và mật khẩu.' });
    }
    var users = loadLocalUsers();
    var found = null;
    for (var i = 0; i < users.length; i++) {
      var u = users[i];
      if (!u) continue;
      if ((u.email && u.email.toLowerCase() === identity) || (u.student_id && u.student_id.toLowerCase() === identity)) {
        found = u;
        break;
      }
    }
    if (!found) {
      return Promise.resolve({ ok: false, message: 'Không tìm thấy tài khoản với email hoặc mã sinh viên này.' });
    }
    if (found.is_active === false) {
      return Promise.resolve({ ok: false, message: 'Tài khoản này đang bị tạm khóa.' });
    }
    return verifyLocalPassword(found, password).then(function (ok) {
      if (!ok) {
        return { ok: false, message: 'Mật khẩu không chính xác. Vui lòng thử lại.' };
      }
      if (role && found.role !== role) {
        return { ok: false, message: 'Tài khoản này không thuộc vai trò đã chọn. Vui lòng chọn đúng vai trò.' };
      }
      var s = saveSnapshot(found, true);
      readyPromise = Promise.resolve(s);
      return { ok: true, data: { user: s.user } };
    });
  }

  function localRegister(payload) {
    var fullName = String((payload && payload.fullName) || '').trim();
    var email = String((payload && payload.email) || '').trim().toLowerCase();
    var studentId = String((payload && (payload.studentId || payload.student_code)) || '').trim();
    var password = String((payload && payload.password) || '');
    var confirmPassword = String((payload && payload.confirmPassword) || '');
    var reqRole = String((payload && payload.role) || 'student').trim().toLowerCase();

    if (reqRole !== 'student') {
      return Promise.resolve({ ok: false, message: 'Không được phép tự đăng ký vai trò quản trị hoặc giảng viên.' });
    }
    if (fullName.length < 2 || fullName.length > 100) {
      return Promise.resolve({ ok: false, message: 'Họ và tên phải từ 2 đến 100 ký tự.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) {
      return Promise.resolve({ ok: false, message: 'Email không hợp lệ.' });
    }
    if (!/^[A-Za-z0-9._-]{4,30}$/.test(studentId)) {
      return Promise.resolve({ ok: false, message: 'Mã sinh viên phải gồm 4–30 ký tự chữ, số, dấu chấm hoặc gạch ngang.' });
    }
    if (password.length < 6 || password.length > 128) {
      return Promise.resolve({ ok: false, message: 'Mật khẩu phải từ 6 đến 128 ký tự.' });
    }
    if (password !== confirmPassword) {
      return Promise.resolve({ ok: false, message: 'Mật khẩu xác nhận không khớp.' });
    }

    var users = loadLocalUsers();
    var dupEmail = users.some(function (u) { return u && u.email && u.email.toLowerCase() === email; });
    var dupSid = users.some(function (u) { return u && u.student_id && u.student_id.toLowerCase() === studentId.toLowerCase(); });
    if (dupEmail && dupSid) {
      return Promise.resolve({ ok: false, message: 'Email hoặc mã sinh viên đã được đăng ký.' });
    }
    if (dupEmail) {
      return Promise.resolve({ ok: false, message: 'Email này đã được đăng ký.' });
    }
    if (dupSid) {
      return Promise.resolve({ ok: false, message: 'Mã sinh viên này đã được đăng ký.' });
    }

    var salt = makeRandomSalt();
    return sha256Hex(salt + password).then(function (hashed) {
      var uid = 'usr-local-' + studentId.toLowerCase().replace(/[^a-z0-9._-]/g, '') + '-' + Date.now().toString(36);
      var newUser = {
        user_id: uid,
        email: email,
        student_id: studentId,
        full_name: fullName,
        role: 'student',
        salt: salt,
        password_hash: hashed.hash,
        hash_alg: hashed.alg,
        created_at: Date.now(),
        is_active: true,
        avatar_url: ''
      };
      users.push(newUser);
      saveLocalUsers(users);
      var s = saveSnapshot(newUser, true);
      readyPromise = Promise.resolve(s);
      return { ok: true, data: { user: s.user } };
    });
  }

  function login(payload) {
    if (isDemoMode()) return localLogin(payload);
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
          var s = saveSnapshot(data.user, false);
          readyPromise = Promise.resolve(s);
          return { ok: true, data: { user: s.user } };
        });
      })
      .catch(function () {
        return { ok: false, message: 'Không thể kết nối máy chủ xác thực.' };
      });
  }

  function register(payload) {
    if (isDemoMode()) return localRegister(payload);
    return fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        fullName: payload && payload.fullName,
        email: payload && payload.email,
        studentId: payload && (payload.studentId || payload.student_code),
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
          var s = saveSnapshot(data.user, false);
          readyPromise = Promise.resolve(s);
          return { ok: true, data: { user: s.user } };
        });
      })
      .catch(function () {
        return { ok: false, message: 'Không thể kết nối máy chủ đăng ký.' };
      });
  }

  function logout() {
    saveSnapshot(null, true);
    readyPromise = Promise.resolve(null);
    if (isDemoMode()) {
      return Promise.resolve({ ok: true });
    }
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
    hasBackend: hasBackend,
    isDemoMode: isDemoMode,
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

  // Tự đồng bộ phiên ngay khi nạp
  ready(false);
})();
