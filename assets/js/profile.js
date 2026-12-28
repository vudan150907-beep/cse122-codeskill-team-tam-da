/* ============================================================
   CodeSkill — Trang Hồ sơ cá nhân & Chỉnh sửa Avatar
   ============================================================ */
(function () {
  'use strict';

  var ROLE_LABELS = {
    student: 'Sinh viên',
    lecturer: 'Giảng viên',
    teacher: 'Giảng viên',
    admin: 'Quản trị',
    guest: 'Khách'
  };

  var state = {
    viewer: null,
    canWrite: false,
    targetId: '',
    data: null,
    backendProgress: null,
    crop: {
      img: null,
      filename: 'avatar.png',
      shape: 'circle',
      zoom: 1,
      offsetX: 0,
      offsetY: 0,
      dragging: false,
      lastX: 0,
      lastY: 0
    }
  };

  function $(id) {
    return document.getElementById(id);
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toast(msg, isError) {
    var el = $('cmToast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'cm-toast' + (isError ? ' is-error' : '');
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 3600);
  }

  function initials(name) {
    var parts = String(name || '?').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  function fmtDate(ms) {
    if (!ms) return '—';
    return new Date(Number(ms)).toLocaleDateString('vi-VN');
  }

  function initSession() {
    var s = null;
    try {
      s = window.AuthService && window.AuthService.getSession();
    } catch (e) {}
    if (s && s.user && (s.user.user_id || s.user.identity) && s.user.role) {
      var r = String(s.user.role).toLowerCase();
      var uid = s.user.user_id || s.user.identity;
      state.viewer = {
        id: uid,
        name: s.user.full_name || s.user.name || uid,
        role: r
      };
      state.canWrite = r === 'student' || r === 'lecturer' || r === 'teacher' || r === 'admin';
    }

    if (state.viewer) {
      $('userInitials').textContent = initials(state.viewer.name);
      $('userName').textContent = state.viewer.name;
      $('userRole').textContent = ROLE_LABELS[state.viewer.role] || state.viewer.role;
      $('logoutBtn').hidden = false;
      $('loginCta').hidden = state.canWrite;
    } else {
      $('logoutBtn').hidden = true;
      $('loginCta').hidden = false;
    }

    $('logoutBtn').addEventListener('click', function () {
      var go = function () { window.location.replace('login.html'); };
      if (window.AuthService) Promise.resolve(window.AuthService.logout()).then(go, go);
      else go();
    });

    var params = new URLSearchParams(window.location.search);
    var requested = params.get('user');
    if (requested) {
      state.targetId = requested.trim();
    } else if (state.viewer && state.canWrite) {
      state.targetId = state.viewer.id;
    } else {
      state.targetId = '';
    }
  }

  /* ---------- Đọc thống kê học tập thực tế từ localStorage (chỉ cho chính chủ) ---------- */
  function readRealLearningStats() {
    if (!state.viewer || !state.canWrite) return null;
    var uid = String(state.viewer.id || '').trim();
    var uidLower = uid.toLowerCase();
    var bp = state.backendProgress;

    var theoryDone = 0;
    try {
      var th = JSON.parse(window.localStorage.getItem('baitaplon.codeskill.theory.v1') || '{}');
      var uObj = th && th.users && (th.users[uid] || th.users[uidLower]);
      if (uObj && uObj.completed) {
        theoryDone = Object.keys(uObj.completed).filter(function (k) { return Boolean(uObj.completed[k]); }).length;
      }
    } catch (e) {}

    if (bp && bp.progress) {
      var subsList = Array.isArray(bp.submissions) ? bp.submissions.filter(function (s) { return s.scope === 'assignment'; }) : [];
      return {
        exDone: subsList.length,
        exAc: Number(bp.progress.solvedAssignments || 0),
        exXp: Number(bp.progress.xp || 0),
        theoryDone: theoryDone,
        arenaScore: Number(bp.progress.arenaPoints || 0),
        arenaMatches: Number(bp.progress.arenaRuns || 0)
      };
    }

    var exDone = 0;
    var exAc = 0;
    var exXp = 0;
    try {
      var subs = JSON.parse(window.localStorage.getItem('codeskill_submissions_v2_' + uidLower) || '{}');
      Object.keys(subs).forEach(function (k) {
        var sub = subs[k];
        if (sub && typeof sub === 'object' && sub.status) {
          exDone += 1;
          if (sub.status === 'done') {
            exAc += 1;
            exXp += Number(sub.xp || 20);
          }
        }
      });
    } catch (e) {}

    var arenaScore = 0;
    var arenaMatches = 0;
    try {
      var ap = JSON.parse(window.localStorage.getItem('codeskill_arena_profile_v1_' + uidLower) || 'null');
      if (ap && ap.data && typeof ap.data === 'object') {
        arenaScore = Number(ap.data.xp || ap.data.arenaPoints || 0);
        arenaMatches = Number((ap.data.stats && (ap.data.stats.matchesPlayed || ap.data.stats.survivalRuns)) || 0);
      }
    } catch (e) {}

    return {
      exDone: exDone,
      exAc: exAc,
      exXp: exXp,
      theoryDone: theoryDone,
      arenaScore: arenaScore,
      arenaMatches: arenaMatches
    };
  }

  async function apiGetProfile() {
    var qs = new URLSearchParams({ targetId: state.targetId });
    var res = await fetch('/api/community/profile?' + qs.toString(), { cache: 'no-store', credentials: 'same-origin' });
    var data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Không tải được hồ sơ.');
    return data;
  }

  async function apiPost(path, payload) {
    var body = Object.assign({}, payload || {});
    var res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(body)
    });
    var data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Thao tác thất bại.');
    return data;
  }

  async function loadAndRender() {
    var container = $('pfContainer');
    if (!state.targetId) {
      container.innerHTML = '<div class="pf-card pf-section cm-empty">' +
        '<h3>Vui lòng đăng nhập để xem hồ sơ cá nhân</h3>' +
        '<p style="margin:8px 0 16px;">Bạn cần đăng nhập tài khoản sinh viên hoặc giảng viên CodeSkill để quản lý hồ sơ của mình.</p>' +
        '<a class="cm-btn cm-btn-primary" href="login.html?next=profile.html">Đăng nhập ngay</a></div>';
      return;
    }

    if (window.AuthService && typeof window.AuthService.isDemoMode === 'function' && window.AuthService.isDemoMode()) {
      var s = window.AuthService.getSession();
      var u = s && s.user;
      if (u && (!state.targetId || state.targetId === u.user_id)) {
        var demoData = {
          ok: true,
          isOwner: true,
          restricted: false,
          profile: {
            userId: u.user_id,
            name: u.full_name || u.name,
            role: u.role,
            avatarUrl: u.avatar_url || '',
            coverUrl: '',
            studentId: u.student_id || '',
            className: '',
            schoolName: '',
            email: u.email || '',
            githubUrl: '',
            bio: 'Chế độ demo (lưu trên trình duyệt) — kết nối server.py để bật đồng bộ ảnh & Cộng đồng.',
            interests: ['cpp'],
            joinedAt: u.created_at || Date.now(),
            postsCount: 0,
            likesReceived: 0,
            commentsCount: 0,
            savedCount: 0,
            privacy: { profilePublic: true, showEmail: false, showStudentId: true, showClassSchool: true, showGithub: true }
          },
          badges: [],
          posts: []
        };
        state.data = demoData;
        renderProfile(demoData);
        handleHashAction();
        return;
      }
      container.innerHTML = '<div class="pf-card pf-section cm-empty">' +
        '<h3>Chế độ tĩnh trên GitHub Pages</h3>' +
        '<p>Chức năng xem hồ sơ thành viên khác cần kết nối máy chủ backend (python server/server.py hoặc ?api=...).</p></div>';
      return;
    }

    try {
      var data = await apiGetProfile();
      state.data = data;
      if (data.isOwner) {
        try {
          var prRes = await fetch('/api/progress/me', { cache: 'no-store', credentials: 'same-origin' });
          if (prRes.ok) state.backendProgress = await prRes.json();
        } catch (e) {}
      }
      renderProfile(data);
      handleHashAction();
    } catch (err) {
      container.innerHTML = '<div class="pf-card pf-section cm-empty">' +
        '<h3>Không thể hiển thị hồ sơ</h3><p>' + esc(err.message) + '</p>' +
        '<div style="margin-top:14px;"><a class="cm-btn" href="community.html">Quay lại Cộng đồng</a></div></div>';
    }
  }

  function renderProfile(data) {
    var p = data.profile;
    var isOwner = Boolean(data.isOwner);
    var restricted = Boolean(data.restricted);
    var posts = data.posts || [];
    var badges = (data.badges || []).slice();
    var learn = isOwner ? readRealLearningStats() : null;

    if (learn) {
      if (learn.exAc >= 3) {
        badges.push({ id: 'solver', title: 'Người giải bài tập tích cực', desc: 'Đã giải đúng từ 3 bài tập C++ trở lên.' });
      }
      if (learn.arenaMatches >= 1 || learn.arenaScore > 0) {
        badges.push({ id: 'arena', title: 'Chiến binh Đấu trường', desc: 'Đã tham gia rèn luyện thực tế tại Đấu trường CodeSkill.' });
      }
    }

    var roleCls = (p.role === 'teacher' || p.role === 'admin') ? ' is-teacher' : '';
    var subPieces = [];
    if (p.className) subPieces.push('Lớp ' + esc(p.className));
    if (p.schoolName) subPieces.push(esc(p.schoolName));
    subPieces.push('Tham gia từ ' + fmtDate(p.joinedAt));

    var html = '<section class="pf-card pf-hero">';
    html += '<div class="pf-cover">';
    if (p.coverUrl) html += '<img src="' + esc(p.coverUrl) + '" alt="Ảnh bìa của ' + esc(p.name) + '" />';
    if (isOwner) {
      html += '<div class="pf-cover-actions">';
      html += '<button class="cm-btn cm-btn-sm" type="button" id="changeCoverBtn">Đổi ảnh bìa</button>';
      if (p.coverUrl) html += '<button class="cm-btn cm-btn-danger cm-btn-sm" type="button" id="deleteCoverBtn">Xóa bìa</button>';
      html += '</div>';
    }
    html += '</div>';

    html += '<div class="pf-hero-body">';
    html += '<div class="pf-identity-row">';
    html += '<div class="pf-avatar-box">';
    html += '<button class="pf-avatar-btn" type="button" id="openAvatarLightbox" title="Nhấn để xem ảnh đại diện lớn">';
    html += p.avatarUrl ? '<img src="' + esc(p.avatarUrl) + '" alt="' + esc(p.name) + '" />' : esc(initials(p.name));
    html += '</button>';
    if (isOwner) {
      html += '<button class="pf-avatar-edit-badge" type="button" id="quickChangeAvatarBtn" title="Thay đổi ảnh đại diện" aria-label="Thay đổi ảnh đại diện">📷</button>';
    }
    html += '</div>';

    html += '<div class="pf-title-block">';
    html += '<div class="pf-name-line"><h1>' + esc(p.name) + '</h1>';
    html += '<span class="cm-role-badge' + roleCls + '">' + esc(ROLE_LABELS[p.role] || p.role) + '</span>';
    if (p.studentId) html += '<span class="pf-sid-pill">MSSV: ' + esc(p.studentId) + '</span>';
    html += '</div>';
    html += '<div class="pf-subline">' + subPieces.map(function (x) { return '<span>' + x + '</span>'; }).join('<span>·</span>') + '</div>';
    if (p.bio) html += '<p class="pf-bio-preview">' + esc(p.bio) + '</p>';
    html += '</div></div>';

    if (isOwner) {
      html += '<div class="pf-hero-actions">';
      html += '<button class="cm-btn cm-btn-primary cm-btn-sm" type="button" id="openEditProfileBtn">✏️ Chỉnh sửa hồ sơ</button>';
      html += '<button class="cm-btn cm-btn-sm" type="button" id="openPrivacyBtn">🔒 Quyền riêng tư</button>';
      html += '</div>';
    }
    html += '</div></section>';

    if (restricted) {
      html += '<div class="pf-card pf-section cm-empty"><h3>Hồ sơ này đang ở chế độ riêng tư</h3><p>Thành viên đã giới hạn hiển thị thông tin và hoạt động công khai.</p></div>';
      $('pfContainer').innerHTML = html;
      bindHeroEvents(data);
      return;
    }

    html += '<div class="pf-grid">';

    /* CỘT TRÁI: THÔNG TIN CÁ NHÂN */
    html += '<div class="pf-col">';
    html += '<section class="pf-card pf-section">';
    html += '<div class="pf-section-head"><h2>Thông tin thành viên</h2></div>';
    html += '<div class="pf-info-list">';
    html += infoRow('Họ và tên', esc(p.name));
    if (p.studentId || isOwner) {
      html += infoRow('Mã sinh viên', p.studentId ? esc(p.studentId) : '<span style="color:var(--c-faint);">Chưa cập nhật</span>');
    }
    if (p.className) html += infoRow('Lớp', esc(p.className));
    if (p.schoolName) html += infoRow('Trường', esc(p.schoolName));
    if (p.email) html += infoRow('Email', '<a href="mailto:' + esc(p.email) + '" style="color:var(--c-mint);">' + esc(p.email) + '</a>');
    if (p.githubUrl) {
      html += infoRow('GitHub', '<a class="pf-gh-link" href="' + esc(p.githubUrl) + '" target="_blank" rel="noopener noreferrer">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-1.93c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.02 11.02 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .3.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>' +
        '<span>' + esc(p.githubUrl.replace(/^https?:\/\//i, '')) + '</span></a>');
    }
    if (p.bio) html += infoRow('Giới thiệu', esc(p.bio));
    if (p.interests && p.interests.length) {
      html += infoRow('Chủ đề quan tâm', '<div class="cm-tag-row">' + p.interests.map(function (t) {
        return '<span class="cm-tag">#' + esc(t) + '</span>';
      }).join('') + '</div>');
    }
    html += '</div></section>';
    html += '</div>';

    /* CỘT PHẢI: THỐNG KÊ + HUY HIỆU + BÀI VIẾT */
    html += '<div class="pf-col">';

    html += '<section class="pf-card pf-section">';
    html += '<div class="pf-section-head"><h2>Hoạt động Cộng đồng</h2></div>';
    html += '<div class="pf-stats-grid">';
    html += statBox(p.postsCount || 0, 'Bài viết đã đăng');
    html += statBox(p.likesReceived || 0, 'Lượt thích nhận được');
    html += statBox(p.commentsCount || 0, 'Bình luận đã viết');
    if (isOwner) html += statBox(p.savedCount || 0, 'Bài viết đã lưu');
    html += statBox(fmtDate(p.joinedAt), 'Ngày tham gia');
    html += '</div></section>';

    if (learn) {
      html += '<section class="pf-card pf-section">';
      html += '<div class="pf-section-head"><h2>Hoạt động học tập CodeSkill</h2><a class="cm-link-btn" href="bai-tap.html">Làm thêm bài tập →</a></div>';
      html += '<div class="pf-stats-grid">';
      html += statBox(learn.exAc, 'Bài tập C++ giải đúng');
      html += statBox(learn.exDone, 'Bài tập đã nộp');
      html += statBox(learn.exXp + learn.arenaScore, 'Tổng điểm thực tế');
      html += statBox(learn.theoryDone, 'Bài lý thuyết hoàn thành');
      html += statBox(learn.arenaMatches, 'Trận Đấu trường');
      html += '</div></section>';
    }

    html += '<section class="pf-card pf-section">';
    html += '<div class="pf-section-head"><h2>Thành tích &amp; Huy hiệu</h2></div>';
    if (badges.length) {
      html += '<div class="pf-badges-grid">' + badges.map(function (b) {
        return '<div class="pf-badge-item"><span class="pf-badge-ico">★</span><div>' +
          '<div class="pf-badge-title">' + esc(b.title) + '</div>' +
          '<div class="pf-badge-desc">' + esc(b.desc) + '</div></div></div>';
      }).join('') + '</div>';
    } else {
      html += '<div class="cm-mini-sub">Chưa đạt huy hiệu nào. Hãy hoàn thiện hồ sơ, đăng bài chia sẻ hoặc giải bài tập để mở khóa huy hiệu!</div>';
    }
    html += '</section>';

    html += '<section class="pf-card pf-section">';
    html += '<div class="pf-section-head"><h2>' + (isOwner ? 'Bài viết của tôi' : 'Bài viết đã đăng') + ' (' + posts.length + ')</h2>' +
      '<a class="cm-link-btn" href="community.html">Mở Cộng đồng →</a></div>';
    if (posts.length) {
      html += '<div class="pf-posts-list">' + posts.map(function (post) {
        var imgAtt = (post.attachments || []).find(function (a) { return a.kind === 'image'; });
        var vidAtt = (post.attachments || []).find(function (a) { return a.kind === 'video'; });
        var thumbHtml = imgAtt
          ? '<div class="pf-post-thumb"><img src="' + esc(imgAtt.url) + '" alt="" loading="lazy" /></div>'
          : (vidAtt ? '<div class="pf-post-thumb">🎥 Video</div>' : '');
        return '<article class="pf-post-row">' + thumbHtml + '<div class="pf-post-main">' +
          '<a class="pf-post-link" href="community.html?post=' + encodeURIComponent(post.id) + '">' + esc(post.title) + '</a>' +
          '<p class="pf-post-excerpt">' + esc(post.content) + '</p>' +
          '<div class="pf-post-meta">' +
          '<span class="cm-badge-cat">' + esc(post.category) + '</span>' +
          '<span>' + fmtDate(post.createdAt) + '</span>' +
          '<span>❤ ' + (post.likesCount || 0) + '</span>' +
          '<span>💬 ' + (post.commentsCount || 0) + '</span>' +
          (isOwner ? '<button class="cm-link-btn" style="color:var(--c-danger);margin-left:auto;" type="button" data-del-post="' + esc(post.id) + '">Xóa bài</button>' : '') +
          '</div></div></article>';
      }).join('') + '</div>';
    } else {
      html += '<div class="cm-empty" style="padding:20px;">Thành viên chưa có bài viết công khai nào.</div>';
    }
    html += '</section>';

    html += '</div></div>';

    $('pfContainer').innerHTML = html;
    bindHeroEvents(data);
  }

  function infoRow(label, valHtml) {
    return '<div class="pf-info-row"><span class="pf-info-label">' + esc(label) + '</span><div class="pf-info-val">' + valHtml + '</div></div>';
  }

  function statBox(val, label) {
    return '<div class="pf-stat-box"><div class="pf-stat-num">' + esc(val) + '</div><div class="pf-stat-label">' + esc(label) + '</div></div>';
  }

  function bindHeroEvents(data) {
    var p = data.profile;
    var isOwner = Boolean(data.isOwner);

    var openLb = $('openAvatarLightbox');
    if (openLb) {
      openLb.addEventListener('click', function () {
        var box = $('avatarLightboxContent');
        box.innerHTML = p.avatarUrl
          ? '<img class="pf-lightbox-img" src="' + esc(p.avatarUrl) + '" alt="' + esc(p.name) + '" />'
          : '<div class="pf-lightbox-placeholder">' + esc(initials(p.name)) + '</div>';
        $('avatarLightboxOwnerActions').hidden = !isOwner;
        $('lbDeleteAvatarBtn').hidden = !p.avatarUrl;
        $('avatarLightboxModal').hidden = false;
      });
    }

    if (isOwner) {
      if ($('quickChangeAvatarBtn')) $('quickChangeAvatarBtn').addEventListener('click', openAvatarCropModal);
      if ($('openEditProfileBtn')) $('openEditProfileBtn').addEventListener('click', openEditModal);
      if ($('openPrivacyBtn')) $('openPrivacyBtn').addEventListener('click', openPrivacyModal);
      if ($('changeCoverBtn')) $('changeCoverBtn').addEventListener('click', function () { $('coverFileInput').click(); });
      if ($('deleteCoverBtn')) {
        $('deleteCoverBtn').addEventListener('click', async function () {
          if (!window.confirm('Xóa ảnh bìa hiện tại?')) return;
          try {
            await apiPost('/api/community/cover/delete', {});
            toast('Đã xóa ảnh bìa.');
            await loadAndRender();
          } catch (err) { toast(err.message, true); }
        });
      }
      document.querySelectorAll('[data-del-post]').forEach(function (btn) {
        btn.addEventListener('click', async function () {
          if (!window.confirm('Xóa bài viết này?')) return;
          try {
            await apiPost('/api/community/posts/delete', { postId: btn.getAttribute('data-del-post') });
            toast('Đã xóa bài viết.');
            await loadAndRender();
          } catch (err) { toast(err.message, true); }
        });
      });
    }
  }

  /* ---------- Chỉnh sửa hồ sơ & Quyền riêng tư ---------- */
  function openEditModal() {
    if (!state.data || !state.data.isOwner) return;
    var p = state.data.profile;
    $('epName').value = p.name || '';
    $('epStudentId').value = p.studentId || '';
    $('epClass').value = p.className || '';
    $('epSchool').value = p.schoolName || '';
    $('epEmail').value = p.email || '';
    $('epGithub').value = p.githubUrl || '';
    $('epBio').value = p.bio || '';
    $('epInterests').value = (p.interests || []).join(', ');
    $('editProfileModal').hidden = false;
    $('epName').focus();
  }

  function openPrivacyModal() {
    if (!state.data || !state.data.isOwner) return;
    var priv = state.data.profile.privacy || {};
    $('pvPublic').checked = priv.profilePublic !== false;
    $('pvStudentId').checked = priv.showStudentId !== false;
    $('pvClassSchool').checked = priv.showClassSchool !== false;
    $('pvGithub').checked = priv.showGithub !== false;
    $('pvEmail').checked = Boolean(priv.showEmail);
    $('privacyModal').hidden = false;
  }

  function handleHashAction() {
    if (!state.data || !state.data.isOwner) return;
    if (window.location.hash === '#edit') {
      openEditModal();
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } else if (window.location.hash === '#privacy') {
      openPrivacyModal();
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  /* ---------- Cắt & Phóng to Ảnh đại diện trên Canvas ---------- */
  function openAvatarCropModal() {
    state.crop.img = null;
    state.crop.zoom = 1;
    state.crop.offsetX = 0;
    state.crop.offsetY = 0;
    $('cropZoomSlider').value = '1';
    $('saveCroppedAvatarBtn').disabled = true;
    $('cropResetDefaultBtn').hidden = !(state.data && state.data.profile && state.data.profile.avatarUrl);
    drawCropCanvas();
    $('avatarCropModal').hidden = false;
  }

  function drawCropCanvas() {
    var canvas = $('cropCanvas');
    var ctx = canvas.getContext('2d');
    var size = canvas.width;
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = '#03120d';
    ctx.fillRect(0, 0, size, size);

    var img = state.crop.img;
    if (!img) {
      ctx.fillStyle = '#94a69c';
      ctx.font = '600 14px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Chọn ảnh JPG / PNG / WEBP', size / 2, size / 2);
      return;
    }

    var baseScale = Math.max(size / img.width, size / img.height);
    var scale = baseScale * state.crop.zoom;
    var dw = img.width * scale;
    var dh = img.height * scale;

    var maxShiftX = Math.max(0, (dw - size) / 2);
    var maxShiftY = Math.max(0, (dh - size) / 2);
    state.crop.offsetX = Math.max(-maxShiftX, Math.min(maxShiftX, state.crop.offsetX));
    state.crop.offsetY = Math.max(-maxShiftY, Math.min(maxShiftY, state.crop.offsetY));

    var dx = (size - dw) / 2 + state.crop.offsetX;
    var dy = (size - dh) / 2 + state.crop.offsetY;
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function exportCroppedBlob(callback) {
    var img = state.crop.img;
    if (!img) return;
    var out = document.createElement('canvas');
    out.width = 400;
    out.height = 400;
    var ctx = out.getContext('2d');
    var previewSize = 300;
    var ratio = out.width / previewSize;

    var baseScale = Math.max(previewSize / img.width, previewSize / img.height);
    var scale = baseScale * state.crop.zoom * ratio;
    var dw = img.width * scale;
    var dh = img.height * scale;
    var dx = (out.width - dw) / 2 + state.crop.offsetX * ratio;
    var dy = (out.height - dh) / 2 + state.crop.offsetY * ratio;

    ctx.fillStyle = '#06140e';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(img, dx, dy, dw, dh);
    out.toBlob(callback, 'image/webp', 0.9);
  }

  async function uploadProfileImage(fileOrBlob, filename, endpoint) {
    var res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/octet-stream',
        'X-File-Name': encodeURIComponent(filename),
        'X-User-Id': encodeURIComponent(state.viewer.id),
        'X-User-Role': encodeURIComponent(state.viewer.role),
        'X-User-Name': encodeURIComponent(state.viewer.name)
      },
      body: fileOrBlob
    });
    var data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Tải ảnh thất bại.');
    return data;
  }

  function bindGlobalModals() {
    var burger = $('navBurger');
    var nav = $('homeNav');
    if (burger && nav) {
      burger.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    /* Avatar Lightbox */
    $('closeAvatarLightboxBtn').addEventListener('click', function () { $('avatarLightboxModal').hidden = true; });
    $('avatarLightboxModal').addEventListener('click', function (e) {
      if (e.target === $('avatarLightboxModal')) $('avatarLightboxModal').hidden = true;
    });
    $('lbChangeAvatarBtn').addEventListener('click', function () {
      $('avatarLightboxModal').hidden = true;
      openAvatarCropModal();
    });
    $('lbDeleteAvatarBtn').addEventListener('click', async function () {
      if (!window.confirm('Xóa ảnh đại diện và trở về ảnh mặc định?')) return;
      try {
        await apiPost('/api/community/avatar/delete', {});
        $('avatarLightboxModal').hidden = true;
        toast('Đã xóa ảnh đại diện.');
        if (window.CSProfileSync) await window.CSProfileSync.refresh();
        await loadAndRender();
      } catch (err) { toast(err.message, true); }
    });

    /* Avatar Cropper */
    $('closeCropModalBtn').addEventListener('click', function () { $('avatarCropModal').hidden = true; });
    $('cancelCropBtn').addEventListener('click', function () { $('avatarCropModal').hidden = true; });
    $('cropShapeCircleBtn').addEventListener('click', function () {
      $('cropMask').className = 'pf-crop-mask is-circle';
    });
    $('cropShapeSquareBtn').addEventListener('click', function () {
      $('cropMask').className = 'pf-crop-mask is-square';
    });
    $('cropZoomSlider').addEventListener('input', function () {
      state.crop.zoom = Number($('cropZoomSlider').value) || 1;
      drawCropCanvas();
    });

    var stage = $('cropStage');
    stage.addEventListener('pointerdown', function (e) {
      if (!state.crop.img) return;
      state.crop.dragging = true;
      state.crop.lastX = e.clientX;
      state.crop.lastY = e.clientY;
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove', function (e) {
      if (!state.crop.dragging) return;
      state.crop.offsetX += e.clientX - state.crop.lastX;
      state.crop.offsetY += e.clientY - state.crop.lastY;
      state.crop.lastX = e.clientX;
      state.crop.lastY = e.clientY;
      drawCropCanvas();
    });
    stage.addEventListener('pointerup', function () { state.crop.dragging = false; });
    stage.addEventListener('pointercancel', function () { state.crop.dragging = false; });

    $('avatarFileInput').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!f) return;
      if (!/^image\/(jpeg|png|webp)$/i.test(f.type)) {
        toast('Chỉ hỗ trợ ảnh định dạng JPG, JPEG, PNG hoặc WEBP.', true);
        return;
      }
      if (f.size > 5 * 1024 * 1024) {
        toast('Ảnh quá lớn (tối đa 5 MB).', true);
        return;
      }
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () {
          state.crop.img = img;
          state.crop.filename = f.name.replace(/\.[^.]+$/, '') + '.webp';
          state.crop.zoom = 1;
          state.crop.offsetX = 0;
          state.crop.offsetY = 0;
          $('cropZoomSlider').value = '1';
          $('saveCroppedAvatarBtn').disabled = false;
          drawCropCanvas();
        };
        img.onerror = function () { toast('Không đọc được nội dung tệp ảnh.', true); };
        img.src = reader.result;
      };
      reader.readAsDataURL(f);
    });

    $('saveCroppedAvatarBtn').addEventListener('click', function () {
      $('saveCroppedAvatarBtn').disabled = true;
      exportCroppedBlob(async function (blob) {
        try {
          if (!blob) throw new Error('Không tạo được ảnh cắt.');
          await uploadProfileImage(blob, state.crop.filename || 'avatar.webp', '/api/community/avatar/upload');
          $('avatarCropModal').hidden = true;
          toast('Đã cập nhật ảnh đại diện!');
          if (window.CSProfileSync) await window.CSProfileSync.refresh();
          await loadAndRender();
        } catch (err) {
          toast(err.message, true);
        } finally {
          $('saveCroppedAvatarBtn').disabled = false;
        }
      });
    });

    $('cropResetDefaultBtn').addEventListener('click', async function () {
      if (!window.confirm('Xóa ảnh đại diện và dùng ảnh chữ cái mặc định?')) return;
      try {
        await apiPost('/api/community/avatar/delete', {});
        $('avatarCropModal').hidden = true;
        toast('Đã xóa ảnh đại diện.');
        if (window.CSProfileSync) await window.CSProfileSync.refresh();
        await loadAndRender();
      } catch (err) { toast(err.message, true); }
    });

    /* Cover upload */
    $('coverFileInput').addEventListener('change', async function (e) {
      var f = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!f) return;
      if (!/^image\/(jpeg|png|webp)$/i.test(f.type) || f.size > 8 * 1024 * 1024) {
        toast('Ảnh bìa phải là JPG/PNG/WEBP và nhỏ hơn 8 MB.', true);
        return;
      }
      try {
        await uploadProfileImage(f, f.name, '/api/community/cover/upload');
        toast('Đã cập nhật ảnh bìa!');
        await loadAndRender();
      } catch (err) { toast(err.message, true); }
    });

    /* Edit Profile Form */
    $('closeEditProfileBtn').addEventListener('click', function () { $('editProfileModal').hidden = true; });
    $('cancelEditProfileBtn').addEventListener('click', function () { $('editProfileModal').hidden = true; });
    $('editProfileForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      var name = $('epName').value.trim();
      var sid = $('epStudentId').value.trim();
      var email = $('epEmail').value.trim();
      var gh = $('epGithub').value.trim();
      if (!name || !sid) {
        toast('Vui lòng nhập đầy đủ Họ và tên và Mã sinh viên.', true);
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        toast('Địa chỉ email không hợp lệ.', true);
        return;
      }
      if (gh && !/^https?:\/\/(?:www\.)?github\.com\/[A-Za-z0-9._-]+/i.test(gh)) {
        toast('Liên kết GitHub phải có dạng https://github.com/ten-nguoi-dung.', true);
        return;
      }
      var interests = $('epInterests').value.split(/[\s,]+/).map(function (t) { return t.replace(/^#/, ''); }).filter(Boolean);
      $('saveEditProfileBtn').disabled = true;
      try {
        await apiPost('/api/community/profile', {
          name: name,
          studentId: sid,
          className: $('epClass').value.trim(),
          schoolName: $('epSchool').value.trim(),
          email: email,
          githubUrl: gh,
          bio: $('epBio').value.trim(),
          interests: interests
        });
        $('editProfileModal').hidden = true;
        toast('Đã lưu thông tin hồ sơ!');
        if (window.CSProfileSync) await window.CSProfileSync.refresh();
        await loadAndRender();
      } catch (err) {
        toast(err.message, true);
      } finally {
        $('saveEditProfileBtn').disabled = false;
      }
    });

    /* Privacy Form */
    $('closePrivacyBtn').addEventListener('click', function () { $('privacyModal').hidden = true; });
    $('cancelPrivacyBtn').addEventListener('click', function () { $('privacyModal').hidden = true; });
    $('privacyForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      try {
        await apiPost('/api/community/profile/privacy', {
          profilePublic: $('pvPublic').checked,
          showStudentId: $('pvStudentId').checked,
          showClassSchool: $('pvClassSchool').checked,
          showGithub: $('pvGithub').checked,
          showEmail: $('pvEmail').checked
        });
        $('privacyModal').hidden = true;
        toast('Đã lưu cài đặt quyền riêng tư.');
        await loadAndRender();
      } catch (err) {
        toast(err.message, true);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        ['avatarLightboxModal', 'avatarCropModal', 'editProfileModal', 'privacyModal'].forEach(function (id) {
          $(id).hidden = true;
        });
      }
    });
  }

  function init() {
    var ready = (window.AuthService && typeof window.AuthService.ready === 'function')
      ? window.AuthService.ready()
      : Promise.resolve();
    ready.then(function () {
      initSession();
      bindGlobalModals();
      loadAndRender();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
