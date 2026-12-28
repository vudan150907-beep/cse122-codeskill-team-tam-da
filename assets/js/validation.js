/* ============================================================
   Kiểm tra dữ liệu đăng nhập & đăng ký — thuần logic, không đụng DOM
   ============================================================ */
(function () {
  'use strict';

  var ROLE_LABELS = {
    student: 'Sinh viên',
    lecturer: 'Giảng viên',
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
    if (identity.length < 3 || identity.length > 120) {
      return { valid: false, message: 'Tài khoản phải từ 3 đến 120 ký tự.' };
    }
    if (identity.indexOf('@') > -1 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identity)) {
      return { valid: false, message: 'Email chưa đúng định dạng (vd: ten@student.edu.vn).' };
    }
    return { valid: true, message: '' };
  }

  function validateFullName(value) {
    var name = toText(value);
    if (!name || name.length < 2 || name.length > 100) {
      return { valid: false, message: 'Họ và tên phải từ 2 đến 100 ký tự.' };
    }
    return { valid: true, message: '' };
  }

  function validateEmail(value) {
    var email = toText(value).toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) {
      return { valid: false, message: 'Vui lòng nhập email hợp lệ.' };
    }
    return { valid: true, message: '' };
  }

  function validateStudentId(value) {
    var sid = toText(value);
    if (!sid || !/^[A-Za-z0-9._-]{4,30}$/.test(sid)) {
      return { valid: false, message: 'Mã sinh viên gồm 4–30 ký tự chữ, số, dấu chấm hoặc gạch ngang.' };
    }
    return { valid: true, message: '' };
  }

  function validatePassword(value) {
    var password = typeof value === 'string' ? value : '';
    if (!password) {
      return { valid: false, message: 'Vui lòng nhập mật khẩu.' };
    }
    if (password.length < 6 || password.length > 128) {
      return { valid: false, message: 'Mật khẩu phải từ 6 đến 128 ký tự.' };
    }
    if (password.trim() !== password) {
      return { valid: false, message: 'Mật khẩu không được chứa khoảng trắng ở đầu hoặc cuối.' };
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
    validateFullName: validateFullName,
    validateEmail: validateEmail,
    validateStudentId: validateStudentId,
    validatePassword: validatePassword,
    validateAll: validateAll
  };
})();
