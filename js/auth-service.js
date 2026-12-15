/* ============================================================
   AuthService — tầng xác thực tách biệt khỏi UI (demo, không backend)
   - Không lưu mật khẩu ở bất kỳ storage nào (localStorage/sessionStorage).
   - Chỉ lưu: phiên đăng nhập (sessionStorage) + danh tính ghi nhớ (localStorage).
   - Có thể thay transport() bằng fetch() khi nối API thật.
   ============================================================ */
(function () {
  'use strict';

  // Khóa storage riêng của BaiTapLon để không đụng dự án khác trên cùng origin file://
  var SESSION_KEY = 'baitaplon.codeskill.session';
  var REMEMBER_KEY = 'baitaplon.codeskill.rememberedIdentity';
  var LAST_ROLE_KEY = 'baitaplon.codeskill.lastRole';

  // Tài khoản demo (mật khẩu chỉ tồn tại trong bộ nhớ của module)
  var DEMO_ACCOUNTS = [
    { role: 'student', identity: 'dung.pham@student.codeskill.vn', password: '123456', name: 'Phạm Thị Dung' },
    { role: 'student', identity: '22520001@student.edu.vn', password: '123456', name: 'Sinh viên Demo' },
    { role: 'teacher', identity: 'binh.tran@codeskill.vn', password: '123456', name: 'Trần Thanh Bình' },
    { role: 'guest', identity: 'guest@codeskill.vn', password: '123456', name: 'Khách' },
    { role: 'admin', identity: 'admin@codeskill.vn', password: '123456', name: 'Quản trị viên' }
  ];

  function safeGet(storage, key) {
    try {
      return storage.getItem(key);
    } catch (err) {
      return null;
    }
  }

  function safeSet(storage, key, value) {
    try {
      storage.setItem(key, value);
      return true;
    } catch (err) {
      return false;
    }
  }

  function safeRemove(storage, key) {
    try {
      storage.removeItem(key);
    } catch (err) {
      /* storage bị chặn — bỏ qua */
    }
  }

  function readJson(storage, key) {
    var raw = safeGet(storage, key);
    if (!raw) return null;
    try {
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (err) {
      safeRemove(storage, key);
      return null;
    }
  }

  function normalize(value) {
    return typeof value === 'string' ? value.trim().toLowerCase() : '';
  }

  function makeToken() {
    var bytes = new Uint8Array(16);
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
      window.crypto.getRandomValues(bytes);
    } else {
      for (var i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    }
    return Array.prototype.map.call(bytes, function (b) {
      return ('0' + b.toString(16)).slice(-2);
    }).join('');
  }

  // Điểm thay thế duy nhất khi nối API thật:
  // return fetch('/api/auth/login', {...}).then(...)
  function transport(credentials) {
    return new Promise(function (resolve) {
      var latency = 850 + Math.round(Math.random() * 500);
      window.setTimeout(function () {
        resolve({ ok: true, data: credentials });
      }, latency);
    });
  }

  function findAccount(identity) {
    var key = normalize(identity);
    for (var i = 0; i < DEMO_ACCOUNTS.length; i++) {
      if (normalize(DEMO_ACCOUNTS[i].identity) === key) return DEMO_ACCOUNTS[i];
    }
    return null;
  }

  function login(payload) {
    var role = payload && payload.role;
    var identity = payload && payload.identity;
    var password = payload && payload.password;

    return transport({ role: role, identity: identity, password: password }).then(function () {
      var account = findAccount(identity);

      if (!account || account.password !== password) {
        return {
          ok: false,
          code: 'INVALID_CREDENTIALS',
          message: 'Tài khoản hoặc mật khẩu không đúng. Vui lòng thử lại.'
        };
      }

      if (account.role !== role) {
        return {
          ok: false,
          code: 'ROLE_MISMATCH',
          message: 'Tài khoản này không thuộc vai trò đã chọn. Vui lòng chọn đúng vai trò.'
        };
      }

      var user = {
        role: account.role,
        identity: account.identity,
        name: account.name,
        token: makeToken()
      };

      var session = {
        user: user,
        issuedAt: Date.now()
      };
      safeSet(window.sessionStorage, SESSION_KEY, JSON.stringify(session));

      return { ok: true, data: { user: user } };
    });
  }

  function getSession() {
    var session = readJson(window.sessionStorage, SESSION_KEY);
    return session && session.user ? session : null;
  }

  function logout() {
    safeRemove(window.sessionStorage, SESSION_KEY);
  }

  /* ---------- Ghi nhớ đăng nhập: chỉ lưu danh tính, tuyệt đối không lưu mật khẩu ---------- */
  function rememberIdentity(role, identity) {
    var data = {
      role: role,
      identity: typeof identity === 'string' ? identity.trim() : '',
      savedAt: Date.now()
    };
    return safeSet(window.localStorage, REMEMBER_KEY, JSON.stringify(data));
  }

  function getRememberedIdentity() {
    var data = readJson(window.localStorage, REMEMBER_KEY);
    if (!data || !data.identity) return null;
    return data;
  }

  function clearRememberedIdentity() {
    safeRemove(window.localStorage, REMEMBER_KEY);
  }

  function setLastRole(role) {
    safeSet(window.localStorage, LAST_ROLE_KEY, role);
  }

  function getLastRole() {
    var role = safeGet(window.localStorage, LAST_ROLE_KEY);
    return role && Object.prototype.hasOwnProperty.call(CSValidation.ROLE_LABELS, role) ? role : null;
  }

  window.AuthService = {
    login: login,
    getSession: getSession,
    logout: logout,
    rememberIdentity: rememberIdentity,
    getRememberedIdentity: getRememberedIdentity,
    clearRememberedIdentity: clearRememberedIdentity,
    setLastRole: setLastRole,
    getLastRole: getLastRole
  };
})();
