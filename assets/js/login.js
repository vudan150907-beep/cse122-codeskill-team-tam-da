/* ============================================================
   Điều khiển UI Đăng nhập & Đăng ký — kết nối backend /api/auth/*
   ============================================================ */
(function () {
  'use strict';

  var loginForm = document.getElementById('loginForm');
  var registerForm = document.getElementById('registerForm');
  if (!loginForm) return;

  var authModeTabs = document.getElementById('authModeTabs');
  var modeButtons = authModeTabs ? Array.prototype.slice.call(authModeTabs.querySelectorAll('.auth-mode-tab')) : [];
  var loginPane = document.getElementById('loginPane');
  var registerPane = document.getElementById('registerPane');

  var roleTabs = document.getElementById('roleTabs');
  var roleButtons = Array.prototype.slice.call(roleTabs.querySelectorAll('.role-tab'));

  var identityField = document.getElementById('identityField');
  var identityInput = document.getElementById('identity');
  var identityError = document.getElementById('identityError');

  var passwordField = document.getElementById('passwordField');
  var passwordInput = document.getElementById('password');
  var passwordError = document.getElementById('passwordError');
  var togglePassword = document.getElementById('togglePassword');

  var rememberInput = document.getElementById('remember');
  var formAlert = document.getElementById('formAlert');
  var formAlertText = document.getElementById('formAlertText');
  var submitBtn = document.getElementById('submitBtn');
  var submitLabel = document.getElementById('submitLabel');

  /* Register fields */
  var regNameField = document.getElementById('regNameField');
  var regNameInput = document.getElementById('regFullName');
  var regNameError = document.getElementById('regNameError');

  var regEmailField = document.getElementById('regEmailField');
  var regEmailInput = document.getElementById('regEmail');
  var regEmailError = document.getElementById('regEmailError');

  var regSidField = document.getElementById('regSidField');
  var regSidInput = document.getElementById('regStudentId');
  var regSidError = document.getElementById('regSidError');

  var regPwField = document.getElementById('regPwField');
  var regPwInput = document.getElementById('regPassword');
  var regPwError = document.getElementById('regPwError');
  var toggleRegPw = document.getElementById('toggleRegPassword');

  var regConfirmField = document.getElementById('regConfirmField');
  var regConfirmInput = document.getElementById('regConfirmPassword');
  var regConfirmError = document.getElementById('regConfirmError');
  var toggleRegConfirm = document.getElementById('toggleRegConfirm');

  var regAlert = document.getElementById('regAlert');
  var regAlertText = document.getElementById('regAlertText');
  var regSubmitBtn = document.getElementById('regSubmitBtn');
  var regSubmitLabel = document.getElementById('regSubmitLabel');

  var toast = document.getElementById('toast');
  var toastText = document.getElementById('toastText');
  var headerLoginPill = document.getElementById('headerLoginPill');
  var forgotLink = document.getElementById('forgotLink');
  var registerLink = document.getElementById('registerLink');
  var backToLoginLink = document.getElementById('backToLoginLink');

  var ROLE_LABELS = CSValidation.ROLE_LABELS;
  var PLACEHOLDERS = {
    student: 'Email hoặc mã sinh viên (vd: 22520001)',
    lecturer: 'Email giảng viên (vd: binh.tran@codeskill.vn)',
    admin: 'Email quản trị viên'
  };

  var currentRole = 'student';
  var loading = false;
  var toastTimer = 0;
  var toastHideTimer = 0;

  function safeNextUrl() {
    var params = new URLSearchParams(window.location.search);
    var next = params.get('next') || 'home.html';
    // Chỉ cho phép đường dẫn nội bộ tương đối, chống open redirect
    if (/^[a-zA-Z0-9._/?#=&%-]+$/.test(next) && next.indexOf('//') === -1 && next.indexOf(':') === -1) {
      return next;
    }
    return 'home.html';
  }

  function showToast(message, isError) {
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
    }, 3400);
  }

  function setFieldError(field, errorEl, input, message) {
    if (!field || !errorEl || !input) return;
    field.classList.add('has-error');
    errorEl.textContent = message;
    errorEl.hidden = false;
    input.setAttribute('aria-invalid', 'true');
  }

  function clearFieldError(field, errorEl, input) {
    if (!field || !errorEl || !input) return;
    field.classList.remove('has-error');
    errorEl.textContent = '';
    errorEl.hidden = true;
    input.removeAttribute('aria-invalid');
  }

  function showAlert(box, textEl, message, isSuccess) {
    box.classList.toggle('is-success', !!isSuccess);
    textEl.textContent = message;
    box.hidden = false;
  }

  function hideAlert(box, textEl) {
    box.hidden = true;
    box.classList.remove('is-success');
    textEl.textContent = '';
  }

  function switchMode(mode) {
    var isReg = mode === 'register';
    if (loginPane) loginPane.hidden = isReg;
    if (registerPane) registerPane.hidden = !isReg;
    modeButtons.forEach(function (btn) {
      var active = btn.dataset.mode === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    hideAlert(formAlert, formAlertText);
    if (regAlert) hideAlert(regAlert, regAlertText);
  }

  modeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!loading) switchMode(btn.dataset.mode);
    });
  });

  function applyRole(role, focusTab) {
    if (role === 'teacher') role = 'lecturer';
    if (role !== 'student' && role !== 'lecturer' && role !== 'admin') role = 'student';
    currentRole = role;
    roleButtons.forEach(function (btn) {
      var isActive = btn.dataset.role === role;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-checked', isActive ? 'true' : 'false');
      btn.tabIndex = isActive ? 0 : -1;
      if (isActive && focusTab) btn.focus();
    });
    identityInput.placeholder = PLACEHOLDERS[role] || PLACEHOLDERS.student;
    AuthService.setLastRole(role);
    hideAlert(formAlert, formAlertText);
  }

  roleTabs.addEventListener('click', function (event) {
    var btn = event.target.closest('.role-tab');
    if (!btn || loading) return;
    if (btn.dataset.role !== currentRole) applyRole(btn.dataset.role, false);
  });

  function bindPwToggle(btn, input) {
    if (!btn || !input) return;
    btn.addEventListener('click', function () {
      var vis = input.type === 'text';
      input.type = vis ? 'password' : 'text';
      btn.setAttribute('aria-pressed', vis ? 'false' : 'true');
      btn.setAttribute('aria-label', vis ? 'Hiện mật khẩu' : 'Ẩn mật khẩu');
      input.focus();
    });
  }

  bindPwToggle(togglePassword, passwordInput);
  bindPwToggle(toggleRegPw, regPwInput);
  bindPwToggle(toggleRegConfirm, regConfirmInput);

  identityInput.addEventListener('input', function () {
    clearFieldError(identityField, identityError, identityInput);
    hideAlert(formAlert, formAlertText);
  });
  passwordInput.addEventListener('input', function () {
    clearFieldError(passwordField, passwordError, passwordInput);
    hideAlert(formAlert, formAlertText);
  });

  function setLoginLoading(isLoading) {
    loading = isLoading;
    submitBtn.disabled = isLoading;
    submitBtn.classList.toggle('is-loading', isLoading);
    submitLabel.textContent = isLoading ? 'Đang xác thực...' : 'Đăng nhập ngay';
    roleButtons.forEach(function (b) { b.disabled = isLoading; });
  }

  loginForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (loading) return;
    hideAlert(formAlert, formAlertText);

    var checks = CSValidation.validateAll({
      role: currentRole,
      identity: identityInput.value,
      password: passwordInput.value
    });

    if (!checks.identity.valid) {
      setFieldError(identityField, identityError, identityInput, checks.identity.message);
      identityInput.focus();
      return;
    }
    if (!checks.password.valid) {
      setFieldError(passwordField, passwordError, passwordInput, checks.password.message);
      passwordInput.focus();
      return;
    }

    setLoginLoading(true);
    AuthService.login({
      role: currentRole,
      identity: identityInput.value.trim(),
      password: passwordInput.value
    }).then(function (result) {
      setLoginLoading(false);
      if (!result.ok) {
        showAlert(formAlert, formAlertText, result.message, false);
        passwordInput.select();
        return;
      }

      var user = result.data.user;
      var roleLabel = ROLE_LABELS[user.role] || user.role;
      if (rememberInput.checked) {
        AuthService.rememberIdentity(user.role, identityInput.value.trim());
      } else {
        AuthService.clearRememberedIdentity();
      }
      AuthService.setLastRole(user.role);

      showAlert(formAlert, formAlertText, 'Đăng nhập thành công (' + roleLabel + ') · Đang chuyển trang…', true);
      showToast('Xin chào ' + user.full_name + '!', false);
      setLoginLoading(true);
      submitLabel.textContent = 'Đang chuyển trang...';
      window.setTimeout(function () {
        window.location.replace(safeNextUrl());
      }, 450);
    });
  });

  /* ---------- Đăng ký sinh viên ---------- */
  if (registerForm) {
    [
      [regNameField, regNameError, regNameInput],
      [regEmailField, regEmailError, regEmailInput],
      [regSidField, regSidError, regSidInput],
      [regPwField, regPwError, regPwInput],
      [regConfirmField, regConfirmError, regConfirmInput]
    ].forEach(function (pair) {
      pair[2].addEventListener('input', function () {
        clearFieldError(pair[0], pair[1], pair[2]);
        hideAlert(regAlert, regAlertText);
      });
    });

    registerForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (loading) return;
      hideAlert(regAlert, regAlertText);

      var cName = CSValidation.validateFullName(regNameInput.value);
      var cEmail = CSValidation.validateEmail(regEmailInput.value);
      var cSid = CSValidation.validateStudentId(regSidInput.value);
      var cPw = CSValidation.validatePassword(regPwInput.value);
      var okConfirm = regPwInput.value === regConfirmInput.value && regConfirmInput.value.length > 0;

      var firstBad = null;
      if (!cName.valid) { setFieldError(regNameField, regNameError, regNameInput, cName.message); firstBad = firstBad || regNameInput; }
      if (!cEmail.valid) { setFieldError(regEmailField, regEmailError, regEmailInput, cEmail.message); firstBad = firstBad || regEmailInput; }
      if (!cSid.valid) { setFieldError(regSidField, regSidError, regSidInput, cSid.message); firstBad = firstBad || regSidInput; }
      if (!cPw.valid) { setFieldError(regPwField, regPwError, regPwInput, cPw.message); firstBad = firstBad || regPwInput; }
      if (!okConfirm) { setFieldError(regConfirmField, regConfirmError, regConfirmInput, 'Mật khẩu xác nhận không khớp.'); firstBad = firstBad || regConfirmInput; }

      if (firstBad) {
        firstBad.focus();
        return;
      }

      loading = true;
      regSubmitBtn.disabled = true;
      regSubmitBtn.classList.add('is-loading');
      regSubmitLabel.textContent = 'Đang tạo tài khoản...';

      AuthService.register({
        fullName: regNameInput.value.trim(),
        email: regEmailInput.value.trim(),
        studentId: regSidInput.value.trim(),
        password: regPwInput.value,
        confirmPassword: regConfirmInput.value
      }).then(function (result) {
        loading = false;
        regSubmitBtn.disabled = false;
        regSubmitBtn.classList.remove('is-loading');
        regSubmitLabel.textContent = 'Tạo tài khoản ngay';

        if (!result.ok) {
          showAlert(regAlert, regAlertText, result.message, false);
          return;
        }
        AuthService.rememberIdentity('student', regEmailInput.value.trim());
        showAlert(regAlert, regAlertText, 'Đăng ký thành công! Đang đăng nhập...', true);
        showToast('Chào mừng ' + result.data.user.full_name + ' đến với CodeSkill!', false);
        window.setTimeout(function () {
          window.location.replace(safeNextUrl());
        }, 500);
      });
    });
  }

  forgotLink.addEventListener('click', function (e) {
    e.preventDefault();
    showToast('Vui lòng liên hệ giảng viên hoặc quản trị viên để cấp lại mật khẩu.');
  });

  if (registerLink) {
    registerLink.addEventListener('click', function (e) { e.preventDefault(); switchMode('register'); });
  }
  if (backToLoginLink) {
    backToLoginLink.addEventListener('click', function (e) { e.preventDefault(); switchMode('login'); });
  }
  if (headerLoginPill) {
    headerLoginPill.addEventListener('click', function () {
      switchMode('login');
      identityInput.focus();
    });
  }

  var remembered = AuthService.getRememberedIdentity();
  var initRole = (remembered && remembered.role) || AuthService.getLastRole() || 'student';
  if (remembered && remembered.identity) {
    identityInput.value = remembered.identity;
    rememberInput.checked = true;
  }
  applyRole(initRole, false);

  var p = new URLSearchParams(window.location.search);
  if (p.get('mode') === 'register' || window.location.hash === '#register') {
    switchMode('register');
  }

  var demoBadge = document.getElementById('authDemoBadge');
  if (demoBadge && window.AuthService && typeof AuthService.isDemoMode === 'function') {
    demoBadge.hidden = !AuthService.isDemoMode();
  }
})();
