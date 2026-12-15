/* ============================================================
   Điều khiển UI trang đăng nhập — chỉ giao tiếp với AuthService
   ============================================================ */
(function () {
  'use strict';

  var form = document.getElementById('loginForm');
  if (!form) return;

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

  var toast = document.getElementById('toast');
  var toastText = document.getElementById('toastText');

  var headerLoginPill = document.getElementById('headerLoginPill');
  var forgotLink = document.getElementById('forgotLink');
  var registerLink = document.getElementById('registerLink');

  var ROLE_LABELS = CSValidation.ROLE_LABELS;
  var PLACEHOLDERS = {
    student: 'vd: 22520xxx@student.edu.vn',
    teacher: 'vd: binh.tran@codeskill.vn',
    guest: 'vd: guest@codeskill.vn',
    admin: 'vd: admin@codeskill.vn'
  };

  var currentRole = 'student';
  var loading = false;
  var toastTimer = 0;
  var toastHideTimer = 0;

  /* ---------- Toast ---------- */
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

  /* ---------- Lỗi trường ---------- */
  function setFieldError(field, errorEl, input, message) {
    field.classList.add('has-error');
    errorEl.textContent = message;
    errorEl.hidden = false;
    input.setAttribute('aria-invalid', 'true');
  }

  function clearFieldError(field, errorEl, input) {
    field.classList.remove('has-error');
    errorEl.textContent = '';
    errorEl.hidden = true;
    input.removeAttribute('aria-invalid');
  }

  function hideFormAlert() {
    formAlert.hidden = true;
    formAlert.classList.remove('is-success');
    formAlertText.textContent = '';
  }

  function showFormAlert(message, isSuccess) {
    formAlert.classList.toggle('is-success', !!isSuccess);
    formAlertText.textContent = message;
    formAlert.hidden = false;
  }

  /* ---------- Vai trò ---------- */
  function applyRole(role, focusTab) {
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
    hideFormAlert();
  }

  roleTabs.addEventListener('click', function (event) {
    var btn = event.target.closest('.role-tab');
    if (!btn || loading) return;
    if (btn.dataset.role === currentRole) return;
    applyRole(btn.dataset.role, false);
  });

  roleTabs.addEventListener('keydown', function (event) {
    var keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
    if (keys.indexOf(event.key) === -1) return;
    if (loading) return;

    event.preventDefault();
    var index = roleButtons.indexOf(document.activeElement);
    if (index === -1) index = roleButtons.indexOf(roleTabs.querySelector('.is-active'));

    var next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = (index + 1) % roleButtons.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = (index - 1 + roleButtons.length) % roleButtons.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = roleButtons.length - 1;
    }

    var target = roleButtons[next];
    applyRole(target.dataset.role, true);
  });

  /* ---------- Hiện / ẩn mật khẩu ---------- */
  togglePassword.addEventListener('click', function () {
    var isVisible = passwordInput.type === 'text';
    passwordInput.type = isVisible ? 'password' : 'text';
    togglePassword.setAttribute('aria-pressed', isVisible ? 'false' : 'true');
    togglePassword.setAttribute('aria-label', isVisible ? 'Hiện mật khẩu' : 'Ẩn mật khẩu');
    passwordInput.focus();
  });

  /* ---------- Kiểm tra khi gõ / rời trường ---------- */
  identityInput.addEventListener('input', function () {
    clearFieldError(identityField, identityError, identityInput);
    hideFormAlert();
  });

  passwordInput.addEventListener('input', function () {
    clearFieldError(passwordField, passwordError, passwordInput);
    hideFormAlert();
  });

  identityInput.addEventListener('blur', function () {
    if (!identityInput.value.trim()) return;
    var result = CSValidation.validateIdentity(identityInput.value);
    if (!result.valid) {
      setFieldError(identityField, identityError, identityInput, result.message);
    }
  });

  passwordInput.addEventListener('blur', function () {
    if (!passwordInput.value) return;
    var result = CSValidation.validatePassword(passwordInput.value);
    if (!result.valid) {
      setFieldError(passwordField, passwordError, passwordInput, result.message);
    }
  });

  /* ---------- Trạng thái loading ---------- */
  function setLoading(isLoading) {
    loading = isLoading;
    submitBtn.disabled = isLoading;
    submitBtn.classList.toggle('is-loading', isLoading);
    submitBtn.setAttribute('aria-busy', isLoading ? 'true' : 'false');
    submitLabel.textContent = isLoading ? 'Đang đăng nhập...' : 'Đăng nhập ngay';

    roleButtons.forEach(function (btn) {
      btn.disabled = isLoading;
    });
    togglePassword.disabled = isLoading;
    rememberInput.disabled = isLoading;
  }

  /* ---------- Submit ---------- */
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (loading) return;

    hideFormAlert();

    var checks = CSValidation.validateAll({
      role: currentRole,
      identity: identityInput.value,
      password: passwordInput.value
    });

    var firstInvalid = null;

    if (!checks.identity.valid) {
      setFieldError(identityField, identityError, identityInput, checks.identity.message);
      firstInvalid = firstInvalid || identityInput;
    } else {
      clearFieldError(identityField, identityError, identityInput);
    }

    if (!checks.password.valid) {
      setFieldError(passwordField, passwordError, passwordInput, checks.password.message);
      firstInvalid = firstInvalid || passwordInput;
    } else {
      clearFieldError(passwordField, passwordError, passwordInput);
    }

    if (!checks.role.valid) {
      showFormAlert(checks.role.message);
    }

    if (!checks.valid) {
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    setLoading(true);

    AuthService.login({
      role: currentRole,
      identity: identityInput.value,
      password: passwordInput.value
    }).then(function (result) {
      setLoading(false);

      if (!result.ok) {
        showFormAlert(result.message);
        passwordInput.select();
        return;
      }

      var user = result.data.user;
      var roleLabel = ROLE_LABELS[user.role] || user.role;

      if (rememberInput.checked) {
        AuthService.rememberIdentity(user.role, user.identity);
      } else {
        AuthService.clearRememberedIdentity();
      }
      AuthService.setLastRole(user.role);

      clearFieldError(passwordField, passwordError, passwordInput);
      showFormAlert('Đăng nhập thành công với vai trò ' + roleLabel + ' · Đang vào trang chủ…', true);
      showToast('Đăng nhập thành công · Xin chào ' + user.name + '.', false);

      // Chỉ sau khi xác thực thành công mới rời trang đăng nhập
      setLoading(true);
      submitLabel.textContent = 'Đang vào trang chủ...';
      window.setTimeout(function () {
        window.location.replace('home.html');
      }, 800);
    }).catch(function () {
      setLoading(false);
      showFormAlert('Không thể đăng nhập lúc này. Vui lòng thử lại.');
    });
  });

  /* ---------- Liên kết phụ (chưa có backend) ---------- */
  forgotLink.addEventListener('click', function (event) {
    event.preventDefault();
    showToast('Chức năng khôi phục mật khẩu sẽ được bổ sung ở giai đoạn sau.');
  });

  registerLink.addEventListener('click', function (event) {
    event.preventDefault();
    showToast('Chức năng đăng ký sẽ được bổ sung ở giai đoạn sau.');
  });

  if (headerLoginPill) {
    headerLoginPill.addEventListener('click', function () {
      identityInput.focus();
      document.getElementById('loginCard').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  /* ---------- Khởi tạo ---------- */
  var remembered = AuthService.getRememberedIdentity();
  var initialRole = (remembered && remembered.role) || AuthService.getLastRole() || 'student';

  if (remembered && remembered.identity) {
    identityInput.value = remembered.identity;
    rememberInput.checked = true;
  }

  applyRole(initialRole, false);
})();
