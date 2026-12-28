/* ============================================================
   CodeSkill — Đồng bộ Avatar, Tên hiển thị, Khách & Menu Tài khoản
   Lấy trạng thái thực tế từ /api/auth/me thông qua AuthService.ready()
   ============================================================ */
(function () {
  'use strict';

  var CACHE_PREFIX = 'baitaplon.codeskill.chip.';
  var ROLE_LABELS = {
    student: 'Sinh viên',
    lecturer: 'Giảng viên',
    teacher: 'Giảng viên',
    admin: 'Quản trị',
    guest: 'Khách'
  };

  function getSessionUser() {
    try {
      var s = window.AuthService && window.AuthService.getSession();
      if (s && s.user && s.user.user_id) return s.user;
    } catch (e) {}
    return null;
  }

  function initialsOf(name) {
    var parts = String(name || '?').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  function setAvatarElement(el, avatarUrl, displayName) {
    if (!el) return;
    if (avatarUrl) {
      el.classList.add('has-img');
      el.innerHTML = '';
      var img = document.createElement('img');
      img.src = avatarUrl;
      img.alt = displayName || 'Avatar';
      img.onerror = function () {
        el.classList.remove('has-img');
        el.textContent = initialsOf(displayName);
      };
      el.appendChild(img);
    } else {
      el.classList.remove('has-img');
      el.textContent = initialsOf(displayName);
    }
  }

  function ensureGuestAction() {
    var logoutBtn = document.getElementById('logoutBtn');
    var loginCta = document.getElementById('loginCta');
    if (logoutBtn) logoutBtn.hidden = true;
    if (!loginCta) {
      var actions = document.querySelector('.home-actions');
      if (actions) {
        loginCta = document.createElement('a');
        loginCta.id = 'loginCta';
        loginCta.className = 'cm-btn cm-btn-primary cm-btn-sm';
        loginCta.style.cssText = 'display:inline-flex;align-items:center;padding:6px 12px;border-radius:9px;background:linear-gradient(135deg,#c3fa63,#0cb888);color:#0d2308;font-size:12.5px;font-weight:700;text-decoration:none;white-space:nowrap;';
        loginCta.textContent = 'Đăng nhập';
        actions.insertBefore(loginCta, logoutBtn || null);
      }
    }
    if (loginCta) {
      var nextPath = (window.location.pathname.split('/').pop() || 'home.html') + window.location.search + window.location.hash;
      loginCta.href = 'login.html?next=' + encodeURIComponent(nextPath);
      loginCta.hidden = false;
      loginCta.onclick = function () {
        if (typeof window.CSBeforeLoginStash === 'function') {
          try { window.CSBeforeLoginStash(); } catch (e) {}
        }
      };
    }

    var nameEl = document.getElementById('userName');
    var roleEl = document.getElementById('userRole');
    var iniEl = document.getElementById('userInitials');
    var chipEl = document.getElementById('userChip');
    if (nameEl) nameEl.textContent = 'Khách';
    if (roleEl) roleEl.textContent = 'Chế độ xem';
    setAvatarElement(iniEl, '', 'Khách');
    if (chipEl) {
      chipEl.title = 'Bạn đang xem với vai trò Khách · Bấm Đăng nhập để lưu tiến độ';
    }
  }

  function renderChip(data) {
    var user = getSessionUser();
    if (!user) {
      ensureGuestAction();
      return;
    }
    var logoutBtn = document.getElementById('logoutBtn');
    var loginCta = document.getElementById('loginCta');
    if (logoutBtn) logoutBtn.hidden = false;
    if (loginCta) loginCta.hidden = true;

    var name = (data && data.name) || user.full_name || user.name || user.email || user.user_id;
    var avatarUrl = (data && data.avatarUrl) || user.avatar_url || '';
    var roleText = ROLE_LABELS[user.role] || user.role;
    var roleDisplay = user.student_id ? (roleText + ' · ' + user.student_id) : roleText;

    var nameEl = document.getElementById('userName');
    var roleEl = document.getElementById('userRole');
    var iniEl = document.getElementById('userInitials');
    var chipEl = document.getElementById('userChip');
    if (nameEl) nameEl.textContent = name;
    if (roleEl) roleEl.textContent = roleDisplay;
    setAvatarElement(iniEl, avatarUrl, name);
    if (chipEl) {
      chipEl.title = name + ' (' + (user.student_id || user.email || user.user_id) + ') · Bấm để mở menu tài khoản';
    }

    var menuAvatar = document.getElementById('csMenuAvatar');
    var menuName = document.getElementById('csMenuName');
    var menuRole = document.getElementById('csMenuRole');
    if (menuName) menuName.textContent = name;
    if (menuRole) menuRole.textContent = roleDisplay;
    setAvatarElement(menuAvatar, avatarUrl, name);
  }

  function readCache(uid) {
    try {
      var raw = window.sessionStorage.getItem(CACHE_PREFIX + uid.toLowerCase());
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeCache(uid, data) {
    try {
      window.sessionStorage.setItem(CACHE_PREFIX + uid.toLowerCase(), JSON.stringify(data));
    } catch (e) {}
  }

  function syncFromServer() {
    var user = getSessionUser();
    if (!user) return Promise.resolve(null);
    if (window.AuthService && typeof window.AuthService.isDemoMode === 'function' && window.AuthService.isDemoMode()) {
      return Promise.resolve(null);
    }
    return fetch('/api/community/user-chip', { cache: 'no-store', credentials: 'same-origin' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && data.ok && data.userId) {
          var summary = { name: data.name || user.full_name, avatarUrl: data.avatarUrl || '', role: data.role || user.role };
          writeCache(user.user_id, summary);
          renderChip(summary);
          try {
            window.dispatchEvent(new CustomEvent('codeskill:profile-updated', { detail: summary }));
          } catch (e) {}
          return summary;
        }
        return null;
      })
      .catch(function () { return null; });
  }

  function buildAccountMenu() {
    var chip = document.getElementById('userChip');
    var user = getSessionUser();
    if (!chip || !user || chip.dataset.csMenuBound === '1') return;

    var role = String(user.role || '').toLowerCase();
    var canAccount = role === 'student' || role === 'lecturer' || role === 'teacher' || role === 'admin';
    if (!canAccount) return;

    chip.dataset.csMenuBound = '1';
    chip.classList.add('is-interactive');
    chip.setAttribute('aria-haspopup', 'menu');
    chip.setAttribute('aria-expanded', 'false');

    var wrap = document.createElement('div');
    wrap.className = 'cs-acct-wrap';
    chip.parentNode.insertBefore(wrap, chip);
    wrap.appendChild(chip);

    var cached = readCache(user.user_id);
    var displayName = (cached && cached.name) || user.full_name || user.name || user.user_id;
    var roleText = ROLE_LABELS[role] || role;

    var menu = document.createElement('div');
    menu.className = 'cs-acct-menu';
    menu.id = 'csAcctMenu';
    menu.setAttribute('role', 'menu');
    menu.hidden = true;
    menu.innerHTML =
      '<div class="cs-acct-head">' +
      '  <span class="user-avatar" id="csMenuAvatar"></span>' +
      '  <div class="cs-acct-info"><strong id="csMenuName"></strong><span id="csMenuRole">' + roleText + '</span></div>' +
      '</div>' +
      '<a class="cs-acct-item" role="menuitem" href="profile.html">👤 Hồ sơ cá nhân</a>' +
      '<a class="cs-acct-item" role="menuitem" href="profile.html#edit">✏️ Chỉnh sửa hồ sơ</a>' +
      '<a class="cs-acct-item" role="menuitem" href="profile.html#privacy">🔒 Cài đặt quyền riêng tư</a>' +
      '<button class="cs-acct-item is-danger" role="menuitem" type="button" id="csMenuLogout">🚪 Đăng xuất</button>';

    wrap.appendChild(menu);
    document.getElementById('csMenuName').textContent = displayName;
    setAvatarElement(document.getElementById('csMenuAvatar'), (cached && cached.avatarUrl) || user.avatar_url, displayName);

    chip.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var nextOpen = menu.hidden;
      menu.hidden = !nextOpen;
      chip.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function (ev) {
      if (!menu.hidden && !wrap.contains(ev.target)) {
        menu.hidden = true;
        chip.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !menu.hidden) {
        menu.hidden = true;
        chip.setAttribute('aria-expanded', 'false');
      }
    });

    document.getElementById('csMenuLogout').addEventListener('click', function () {
      var doRedirect = function () { window.location.replace('login.html'); };
      if (window.AuthService && typeof window.AuthService.logout === 'function') {
        Promise.resolve(window.AuthService.logout()).then(doRedirect, doRedirect);
      } else {
        doRedirect();
      }
    });
  }

  function init() {
    var readyPromise = (window.AuthService && typeof window.AuthService.ready === 'function')
      ? window.AuthService.ready()
      : Promise.resolve(getSessionUser() ? { user: getSessionUser() } : null);

    readyPromise.then(function () {
      var user = getSessionUser();
      if (!user) {
        ensureGuestAction();
        return;
      }
      buildAccountMenu();
      var cached = readCache(user.user_id);
      renderChip(cached || { name: user.full_name, avatarUrl: user.avatar_url, role: user.role });
      syncFromServer();
    });
  }

  window.CSProfileSync = {
    refresh: syncFromServer,
    setLocal: function (summary) {
      var user = getSessionUser();
      if (!user || !summary) return;
      writeCache(user.user_id, summary);
      renderChip(summary);
      try {
        window.dispatchEvent(new CustomEvent('codeskill:profile-updated', { detail: summary }));
      } catch (e) {}
    },
    setAvatarElement: setAvatarElement,
    initialsOf: initialsOf
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
