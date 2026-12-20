/* ============================================================
   Kiểm tra dữ liệu đăng nhập — thuần logic, không đụng DOM
   ============================================================ */
(function () {
  'use strict';

  var ROLE_LABELS = {
    student: 'Sinh viên',
    teacher: 'Giảng viên',
    guest: 'Khách',
    admin: 'Quản trị'
  };

  function toText(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  function validateRole(role) {
    if (Object.prototype.hasOwnProperty.call(ROLE_LABELS, role)) {
      return { valid: true, message: '' };
    }
    return { valid: false, message: 'Vui lòng chọn vai trò đăng nhập.' };
  }

  function validateIdentity(value) {
    var identity = toText(value);

    if (!identity) {
      return { valid: false, message: 'Vui lòng nhập email hoặc mã sinh viên.' };
    }

    if (/\s/.test(identity)) {
      return { valid: false, message: 'Tài khoản không được chứa khoảng trắng.' };
    }

    if (identity.length < 3) {
      return { valid: false, message: 'Tài khoản phải có ít nhất 3 ký tự.' };
    }

    if (identity.length > 120) {
      return { valid: false, message: 'Tài khoản không được vượt quá 120 ký tự.' };
    }

    if (identity.indexOf('@') > -1 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identity)) {
      return { valid: false, message: 'Email chưa đúng định dạng (vd: ten@student.edu.vn).' };
    }

    return { valid: true, message: '' };
  }

  function validatePassword(value) {
    var password = typeof value === 'string' ? value : '';

    if (!password) {
      return { valid: false, message: 'Vui lòng nhập mật khẩu.' };
    }

    if (password.length < 6) {
      return { valid: false, message: 'Mật khẩu phải có ít nhất 6 ký tự.' };
    }

    if (password.length > 128) {
      return { valid: false, message: 'Mật khẩu không được vượt quá 128 ký tự.' };
    }

    return { valid: true, message: '' };
  }

  function validateAll(payload) {
    var results = {
      role: validateRole(payload.role),
      identity: validateIdentity(payload.identity),
      password: validatePassword(payload.password)
    };

    results.valid = results.role.valid && results.identity.valid && results.password.valid;
    return results;
  }

  window.CSValidation = {
    ROLE_LABELS: ROLE_LABELS,
    validateRole: validateRole,
    validateIdentity: validateIdentity,
    validatePassword: validatePassword,
    validateAll: validateAll
  };
})();
