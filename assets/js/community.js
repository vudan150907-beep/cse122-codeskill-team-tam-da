/* ============================================================
   CodeSkill — Cộng đồng (Community Forum Frontend)
   Kết nối thực tế với backend SQLite + upload tệp qua server.py
   ============================================================ */
(function () {
  'use strict';

  var CATEGORIES = [
    'Tất cả',
    'C++',
    'C',
    'Java',
    'Python',
    'JavaScript',
    'HTML/CSS',
    'Cơ sở dữ liệu',
    'Cấu trúc dữ liệu và giải thuật',
    'Lập trình hướng đối tượng',
    'Phát triển Web',
    'Dự án cá nhân',
    'Hỏi đáp lập trình',
    'Chia sẻ tài liệu',
    'Kinh nghiệm học tập'
  ];

  var ROLE_LABELS = {
    student: 'Sinh viên',
    lecturer: 'Giảng viên',
    teacher: 'Giảng viên',
    admin: 'Quản trị',
    guest: 'Khách'
  };

  var state = {
    user: null, // { id, name, role } hoặc null nếu chưa đăng nhập / guest
    canWrite: false,
    isMod: false,
    tab: 'feed',
    sort: 'newest',
    category: 'Tất cả',
    tag: '',
    q: '',
    groupId: '',
    authorId: '',
    mediaOnly: false,
    filesOnly: false,
    deepPostId: '',
    offset: 0,
    limit: 10,
    hasMore: false,
    posts: [],
    groups: [],
    pendingAttachments: [],
    openComments: {},
    commentsByPost: {}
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
    toast._t = setTimeout(function () {
      el.hidden = true;
    }, 3600);
  }

  function initials(name) {
    var parts = String(name || '?').trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function fmtTime(ms) {
    var diff = Math.max(0, Date.now() - Number(ms || 0));
    var min = Math.floor(diff / 60000);
    if (min < 1) return 'Vừa xong';
    if (min < 60) return min + ' phút trước';
    var hr = Math.floor(min / 60);
    if (hr < 24) return hr + ' giờ trước';
    var d = Math.floor(hr / 24);
    if (d < 7) return d + ' ngày trước';
    return new Date(Number(ms)).toLocaleDateString('vi-VN');
  }

  function fmtBytes(n) {
    var num = Number(n || 0);
    if (num < 1024) return num + ' B';
    if (num < 1024 * 1024) return (num / 1024).toFixed(1) + ' KB';
    return (num / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function formatBody(raw) {
    var lines = String(raw || '').split(/\r?\n/);
    var html = [];
    var inList = false;

    function inlineFmt(text) {
      var s = esc(text);
      // Liên kết [nhãn](url)
      s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, function (_, label, url) {
        return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
      });
      // URL trần
      s = s.replace(/(^|[\s(>])(https?:\/\/[^\s<)]+)/g, function (_, pre, url) {
        return pre + '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + url + '</a>';
      });
      s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      s = s.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
      return s;
    }

    lines.forEach(function (line) {
      var trimmed = line.trim();
      if (/^[-*]\s+/.test(trimmed)) {
        if (!inList) {
          html.push('<ul>');
          inList = true;
        }
        html.push('<li>' + inlineFmt(trimmed.replace(/^[-*]\s+/, '')) + '</li>');
      } else {
        if (inList) {
          html.push('</ul>');
          inList = false;
        }
        if (trimmed) {
          html.push('<p>' + inlineFmt(line) + '</p>');
        }
      }
    });
    if (inList) html.push('</ul>');
    return html.join('') || '<p></p>';
  }

  function highlightCode(code) {
    var s = esc(code || '');
    s = s.replace(/(\/\/[^\n]*|#[^\n]*)/g, function (m) {
      return m.charAt(0) === '#'
        ? '<span class="cm-tok-pp">' + m + '</span>'
        : '<span class="cm-tok-com">' + m + '</span>';
    });
    s = s.replace(/(&quot;[^&]*?&quot;|&#39;[^&]*?&#39;)/g, '<span class="cm-tok-str">$1</span>');
    s = s.replace(/\b(int|long|double|float|char|bool|void|string|vector|return|if|else|for|while|do|switch|case|break|continue|class|struct|public|private|using|namespace|std|cout|cin|getline|def|import|from|function|const|let|var|async|await|try|catch|new|true|false|nullptr|NULL)\b/g, '<span class="cm-tok-kw">$1</span>');
    s = s.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="cm-tok-num">$1</span>');
    return s;
  }

  function apiUrl(path, params) {
    var qs = new URLSearchParams();
    if (params) {
      Object.keys(params).forEach(function (k) {
        if (params[k] !== undefined && params[k] !== null && params[k] !== '') {
          qs.set(k, String(params[k]));
        }
      });
    }
    var qStr = qs.toString();
    return path + (qStr ? '?' + qStr : '');
  }

  async function apiGet(path, params) {
    var p = Object.assign({}, params || {});
    if (state.user) {
      p.userId = state.user.id;
      p.userRole = state.user.role;
    }
    var res = await fetch(apiUrl(path, p), { cache: 'no-store' });
    var data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải dữ liệu (' + res.status + ')');
    return data;
  }

  async function apiPost(path, payload) {
    var body = Object.assign({}, payload || {});
    if (state.user) {
      body.userId = state.user.id;
      body.userName = state.user.name;
      body.userRole = state.user.role;
    }
    var res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    var data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Thao tác thất bại (' + res.status + ')');
    return data;
  }

  function initAuth() {
    var session = null;
    try {
      session = window.AuthService && window.AuthService.getSession();
    } catch (e) {
      session = null;
    }
    if (session && session.user && (session.user.user_id || session.user.identity) && session.user.role) {
      var role = String(session.user.role).toLowerCase();
      var uid = session.user.user_id || session.user.identity;
      state.user = {
        id: uid,
        name: session.user.full_name || session.user.name || uid,
        role: role
      };
      state.canWrite = role === 'student' || role === 'lecturer' || role === 'teacher' || role === 'admin';
      state.isMod = role === 'lecturer' || role === 'teacher' || role === 'admin';
    } else {
      state.user = null;
      state.canWrite = false;
      state.isMod = false;
    }

    if (state.user) {
      $('userInitials').textContent = initials(state.user.name);
      $('composerAvatar').textContent = initials(state.user.name);
      $('userName').textContent = state.user.name;
      $('userRole').textContent = ROLE_LABELS[state.user.role] || state.user.role;
      $('logoutBtn').hidden = false;
      $('loginCta').hidden = !state.canWrite ? false : true;
    } else {
      $('userInitials').textContent = '?';
      $('composerAvatar').textContent = '?';
      $('userName').textContent = 'Khách tham quan';
      $('userRole').textContent = 'Chế độ xem công khai';
      $('logoutBtn').hidden = true;
      $('loginCta').hidden = false;
    }

    $('modNavBtn').hidden = !state.isMod;
    $('notifWrap').hidden = !state.canWrite;

    $('logoutBtn').addEventListener('click', function () {
      var go = function () { window.location.href = 'login.html'; };
      if (window.AuthService) Promise.resolve(window.AuthService.logout()).then(go, go);
      else go();
    });

    $('userChip').addEventListener('click', function () {
      if (!state.canWrite) {
        if (window.AuthService) window.AuthService.redirectToLogin();
        else window.location.href = 'login.html';
      }
    });

    window.addEventListener('codeskill:profile-updated', function (ev) {
      var d = ev && ev.detail;
      if (d && state.user) {
        state.user.name = d.name || state.user.name;
        if (window.CSProfileSync) {
          window.CSProfileSync.setAvatarElement($('composerAvatar'), d.avatarUrl, state.user.name);
        }
      }
    });
  }

  function avatarInnerHtml(avatarUrl, name) {
    if (avatarUrl) {
      return '<img src="' + esc(avatarUrl) + '" alt="' + esc(name) + '" />';
    }
    return esc(initials(name));
  }

  function requireWrite(actionName) {
    if (state.canWrite) return true;
    toast('Vui lòng đăng nhập tài khoản học viên/giảng viên để ' + (actionName || 'thao tác') + '.', true);
    return false;
  }

  function renderCategories() {
    var html = CATEGORIES.map(function (cat) {
      var active = state.category === cat ? ' is-active' : '';
      return '<button class="cm-cat-pill' + active + '" type="button" data-cat="' + esc(cat) + '">' + esc(cat) + '</button>';
    }).join('');
    $('cmCategoryList').innerHTML = html;

    var opts = CATEGORIES.filter(function (c) { return c !== 'Tất cả'; }).map(function (cat) {
      return '<option value="' + esc(cat) + '">' + esc(cat) + '</option>';
    }).join('');
    $('postCategorySelect').innerHTML = opts;
  }

  function renderActiveFilters() {
    var chips = [];
    if (state.category !== 'Tất cả') {
      chips.push({ label: 'Chủ đề: ' + state.category, clear: function () { state.category = 'Tất cả'; } });
    }
    if (state.tag) {
      chips.push({ label: '#' + state.tag, clear: function () { state.tag = ''; } });
    }
    if (state.q) {
      chips.push({ label: 'Từ khóa: "' + state.q + '"', clear: function () { state.q = ''; $('cmSearchInput').value = ''; $('cmSearchClear').hidden = true; } });
    }
    if (state.authorId) {
      chips.push({ label: 'Tác giả: ' + state.authorId, clear: function () { state.authorId = ''; } });
    }
    if (state.mediaOnly) {
      chips.push({ label: 'Có ảnh / video', clear: function () { state.mediaOnly = false; } });
    }
    if (state.filesOnly) {
      chips.push({ label: 'Có tài liệu đính kèm', clear: function () { state.filesOnly = false; } });
    }

    var wrap = $('cmActiveFilters');
    if (!chips.length) {
      wrap.hidden = true;
      wrap.innerHTML = '';
      return;
    }
    wrap.hidden = false;
    wrap.innerHTML = chips.map(function (ch, idx) {
      return '<span class="cm-filter-chip">' + esc(ch.label) + '<button type="button" data-clear-chip="' + idx + '" aria-label="Bỏ lọc">✕</button></span>';
    }).join('') + '<button class="cm-link-btn" type="button" id="clearAllFiltersBtn">Xóa tất cả bộ lọc</button>';

    wrap.querySelectorAll('[data-clear-chip]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        chips[Number(btn.getAttribute('data-clear-chip'))].clear();
        syncFilterUI();
        loadPosts(true);
      });
    });
    $('clearAllFiltersBtn').addEventListener('click', function () {
      chips.forEach(function (c) { c.clear(); });
      syncFilterUI();
      loadPosts(true);
    });
  }

  function syncFilterUI() {
    renderCategories();
    document.querySelectorAll('#cmNavTabs .cm-nav-item').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-tab') === state.tab);
    });
    document.querySelectorAll('#cmSortTabs .cm-sort-tab').forEach(function (btn) {
      var s = btn.getAttribute('data-sort');
      var f = btn.getAttribute('data-filter');
      if (s) btn.classList.toggle('is-active', state.sort === s && !state.mediaOnly && !state.filesOnly);
      if (f === 'media') btn.classList.toggle('is-active', state.mediaOnly);
      if (f === 'files') btn.classList.toggle('is-active', state.filesOnly);
    });
    renderActiveFilters();
  }

  function renderBanner() {
    var banner = $('contextBanner');
    if (state.deepPostId) {
      banner.hidden = false;
      banner.innerHTML = '<div><h2>Đang xem bài viết được chia sẻ</h2><p>Hiển thị bài viết từ liên kết chia sẻ trực tiếp.</p></div>' +
        '<button class="cm-btn cm-btn-sm" type="button" id="exitDeepPostBtn">Quay lại toàn bộ bảng tin</button>';
      $('exitDeepPostBtn').addEventListener('click', function () {
        state.deepPostId = '';
        history.replaceState(null, '', 'community.html');
        loadPosts(true);
      });
      return;
    }
    if (state.groupId) {
      var g = state.groups.find(function (x) { return x.id === state.groupId; });
      if (g) {
        banner.hidden = false;
        banner.innerHTML = '<div><h2>Nhóm: ' + esc(g.name) + '</h2><p>' + esc(g.description) + ' · ' + g.membersCount + ' thành viên · ' + g.postsCount + ' bài viết</p></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button class="cm-btn cm-btn-sm ' + (g.joined ? '' : 'cm-btn-primary') + '" type="button" id="bannerJoinGroupBtn">' + (g.joined ? 'Đã tham gia (Rời nhóm)' : 'Tham gia nhóm') + '</button>' +
          '<button class="cm-btn cm-btn-sm" type="button" id="bannerPostGroupBtn">Đăng vào nhóm</button>' +
          '<button class="cm-btn cm-btn-ghost cm-btn-sm" type="button" id="exitGroupBtn">Thoát nhóm</button>' +
          '</div>';
        $('bannerJoinGroupBtn').addEventListener('click', function () { toggleGroup(g.id); });
        $('bannerPostGroupBtn').addEventListener('click', function () { openComposer(null, g.id); });
        $('exitGroupBtn').addEventListener('click', function () {
          state.groupId = '';
          state.tab = 'feed';
          syncFilterUI();
          loadPosts(true);
        });
        return;
      }
    }
    banner.hidden = true;
    banner.innerHTML = '';
  }

  function renderGroupsPage() {
    renderBanner();
    $('cmFilterBar').hidden = true;
    $('cmLoadMoreWrap').hidden = true;
    var feed = $('cmFeedList');
    if (!state.groups.length) {
      feed.innerHTML = '<div class="cm-panel cm-empty"><h3>Chưa có nhóm cộng đồng nào</h3></div>';
      return;
    }
    feed.innerHTML = '<div class="cm-groups-grid">' + state.groups.map(function (g) {
      return '<article class="cm-group-card">' +
        '<div>' +
        '<span class="cm-badge-cat" style="display:inline-block;margin-bottom:8px;">' + esc(g.topic) + '</span>' +
        '<h3>' + esc(g.name) + '</h3>' +
        '<p>' + esc(g.description) + '</p>' +
        '</div>' +
        '<div>' +
        '<div class="cm-mini-sub" style="margin-bottom:10px;">' + g.membersCount + ' thành viên · ' + g.postsCount + ' bài viết</div>' +
        '<div style="display:flex;gap:8px;">' +
        '<button class="cm-btn cm-btn-sm cm-btn-primary" type="button" data-open-group="' + esc(g.id) + '">Vào nhóm</button>' +
        '<button class="cm-btn cm-btn-sm" type="button" data-join-group="' + esc(g.id) + '">' + (g.joined ? 'Rời nhóm' : 'Tham gia') + '</button>' +
        '</div></div></article>';
    }).join('') + '</div>';

    feed.querySelectorAll('[data-open-group]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.groupId = btn.getAttribute('data-open-group');
        state.tab = 'feed';
        $('cmFilterBar').hidden = false;
        syncFilterUI();
        loadPosts(true);
      });
    });
    feed.querySelectorAll('[data-join-group]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleGroup(btn.getAttribute('data-join-group'));
      });
    });
  }

  async function renderModerationTab() {
    $('cmFilterBar').hidden = true;
    $('cmLoadMoreWrap').hidden = true;
    var feed = $('cmFeedList');
    feed.innerHTML = '<div class="cm-panel cm-empty">Đang tải danh sách báo cáo kiểm duyệt...</div>';
    try {
      var data = await apiGet('/api/community/reports');
      var reports = data.reports || [];
      if (!reports.length) {
        feed.innerHTML = '<div class="cm-panel cm-empty"><h3>Không có báo cáo nào cần xử lý</h3><p>Cộng đồng hiện đang sạch sẽ.</p></div>';
        return;
      }
      feed.innerHTML = reports.map(function (r) {
        var resolved = r.status === 'resolved';
        return '<div class="cm-panel">' +
          '<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px;">' +
          '<strong>[' + esc(r.targetType.toUpperCase()) + '] ' + esc(r.reason) + '</strong>' +
          '<span class="cm-role-badge ' + (resolved ? 'is-teacher' : '') + '">' + (resolved ? 'Đã xử lý bởi ' + esc(r.resolvedBy) : 'Chờ kiểm duyệt') + '</span>' +
          '</div>' +
          '<div class="cm-mini-sub">Người báo cáo: ' + esc(r.reporterName) + ' · ' + fmtTime(r.createdAt) + ' · ID: ' + esc(r.targetId) + '</div>' +
          (r.detail ? '<p style="margin:8px 0 0;font-size:0.86rem;">' + esc(r.detail) + '</p>' : '') +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">' +
          (r.targetType === 'post' ? '<button class="cm-btn cm-btn-sm" type="button" data-view-target="' + esc(r.targetId) + '">Xem bài viết</button>' : '') +
          (!resolved && r.targetType === 'post' ? '<button class="cm-btn cm-btn-sm" type="button" data-resolve="' + esc(r.id) + '" data-action="hide_post">Ẩn bài viết</button>' : '') +
          (!resolved ? '<button class="cm-btn cm-btn-danger cm-btn-sm" type="button" data-resolve="' + esc(r.id) + '" data-action="delete_target">Xóa nội dung</button>' : '') +
          (!resolved ? '<button class="cm-btn cm-btn-ghost cm-btn-sm" type="button" data-resolve="' + esc(r.id) + '" data-action="dismiss">Bỏ qua</button>' : '') +
          '</div></div>';
      }).join('');

      feed.querySelectorAll('[data-view-target]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.deepPostId = btn.getAttribute('data-view-target');
          state.tab = 'feed';
          $('cmFilterBar').hidden = false;
          loadPosts(true);
        });
      });
      feed.querySelectorAll('[data-resolve]').forEach(function (btn) {
        btn.addEventListener('click', async function () {
          try {
            await apiPost('/api/community/reports/resolve', {
              reportId: btn.getAttribute('data-resolve'),
              action: btn.getAttribute('data-action')
            });
            toast('Đã xử lý báo cáo kiểm duyệt.');
            renderModerationTab();
          } catch (err) {
            toast(err.message, true);
          }
        });
      });
    } catch (err) {
      feed.innerHTML = '<div class="cm-panel cm-empty">' + esc(err.message) + '</div>';
    }
  }

  function renderPosts() {
    renderBanner();
    $('cmFilterBar').hidden = Boolean(state.deepPostId);
    var feed = $('cmFeedList');
    if (!state.posts.length) {
      var hint = state.tab === 'mine' ? 'Bạn chưa đăng bài viết nào.'
        : state.tab === 'liked' ? 'Bạn chưa thích bài viết nào.'
        : state.tab === 'saved' ? 'Bạn chưa lưu bài viết nào.'
        : 'Chưa tìm thấy bài viết phù hợp.';
      feed.innerHTML = '<div class="cm-panel cm-empty"><h3>' + esc(hint) + '</h3><p>Hãy thử đổi bộ lọc hoặc tạo bài viết mới để đóng góp cho cộng đồng!</p></div>';
      $('cmLoadMoreWrap').hidden = true;
      return;
    }

    feed.innerHTML = state.posts.map(function (p) {
      var isOwner = state.user && p.authorId === state.user.id.toLowerCase();
      var canManage = isOwner || state.isMod;
      var roleCls = (p.authorRole === 'teacher' || p.authorRole === 'admin') ? ' is-teacher' : '';
      var images = (p.attachments || []).filter(function (a) { return a.kind === 'image'; });
      var videos = (p.attachments || []).filter(function (a) { return a.kind === 'video'; });
      var files = (p.attachments || []).filter(function (a) { return a.kind === 'file'; });

      var html = '<article class="cm-post' + (p.isHidden ? ' is-hidden-post' : '') + '" data-post-id="' + esc(p.id) + '">';
      html += '<div class="cm-post-head">';
      html += '<div class="cm-author-wrap">';
      html += '<button class="cm-avatar' + (p.authorAvatar ? ' has-img' : '') + '" type="button" data-open-profile="' + esc(p.authorId) + '" title="Xem hồ sơ ' + esc(p.authorName) + '">' + avatarInnerHtml(p.authorAvatar, p.authorName) + '</button>';
      html += '<div class="cm-author-meta">';
      html += '<div class="cm-author-row">';
      html += '<button class="cm-author-name" type="button" data-open-profile="' + esc(p.authorId) + '">' + esc(p.authorName) + '</button>';
      html += '<span class="cm-role-badge' + roleCls + '">' + esc(ROLE_LABELS[p.authorRole] || p.authorRole) + '</span>';
      if (p.groupName) html += '<span class="cm-role-badge">Nhóm: ' + esc(p.groupName) + '</span>';
      if (p.isHidden) html += '<span class="cm-role-badge" style="color:var(--c-danger);border-color:var(--c-danger);">Đang ẩn</span>';
      html += '</div>';
      html += '<div class="cm-submeta"><span>' + fmtTime(p.createdAt) + '</span>' + (p.updatedAt > p.createdAt + 2000 ? '<span>· Đã chỉnh sửa</span>' : '') + '</div>';
      html += '</div></div>';

      html += '<div class="cm-post-menu-wrap">';
      html += '<span class="cm-badge-type">' + esc(p.postType) + '</span>';
      html += '<button class="cm-badge-cat" type="button" data-filter-cat="' + esc(p.category) + '">' + esc(p.category) + '</button>';
      html += '<button class="cm-btn cm-btn-ghost cm-btn-sm" type="button" data-toggle-menu="' + esc(p.id) + '" aria-label="Tùy chọn bài viết">⋯</button>';
      html += '<div class="cm-dropdown" id="menu-' + esc(p.id) + '" hidden>';
      if (canManage) {
        html += '<button type="button" data-edit-post="' + esc(p.id) + '">Chỉnh sửa bài viết</button>';
        html += '<button type="button" class="is-danger" data-delete-post="' + esc(p.id) + '">Xóa bài viết</button>';
      }
      html += '<button type="button" data-report-post="' + esc(p.id) + '">Báo cáo vi phạm</button>';
      html += '</div></div></div>';

      html += '<h3 class="cm-post-title">' + esc(p.title) + '</h3>';
      html += '<div class="cm-post-body">' + formatBody(p.content) + '</div>';

      if (p.codeSnippet) {
        html += '<div class="cm-codebox">';
        html += '<div class="cm-codebox-head"><span>' + esc((p.codeLang || 'cpp').toUpperCase()) + '</span>';
        html += '<button class="cm-link-btn" type="button" data-copy-code="' + esc(p.id) + '">Sao chép code</button></div>';
        html += '<pre><code>' + highlightCode(p.codeSnippet) + '</code></pre></div>';
      }

      if (images.length) {
        html += '<div class="cm-media-grid' + (images.length === 1 ? ' is-single' : '') + '">';
        images.forEach(function (img) {
          html += '<div class="cm-img-tile" data-zoom-img="' + esc(img.url) + '"><img src="' + esc(img.url) + '" alt="' + esc(img.filename) + '" loading="lazy" /></div>';
        });
        html += '</div>';
      }

      videos.forEach(function (vid) {
        html += '<div class="cm-video-box"><div class="cm-video-head"><span>🎥 ' + esc(vid.filename) + '</span><span>' + fmtBytes(vid.sizeBytes) + '</span></div>';
        html += '<video controls preload="metadata" src="' + esc(vid.url) + '"></video></div>';
      });

      if (files.length) {
        html += '<div class="cm-att-list">';
        files.forEach(function (f) {
          var ext = (f.filename.split('.').pop() || 'FILE').slice(0, 6);
          html += '<div class="cm-att-item"><div class="cm-att-info"><span class="cm-att-ext">' + esc(ext) + '</span><div style="min-width:0;">';
          html += '<div class="cm-att-name">' + esc(f.filename) + '</div><div class="cm-att-size">' + fmtBytes(f.sizeBytes) + '</div>';
          html += '</div></div><a class="cm-btn cm-btn-sm" href="' + esc(f.url) + '?download=1" download="' + esc(f.filename) + '">Tải xuống</a></div>';
        });
        html += '</div>';
      }

      if (p.tags && p.tags.length) {
        html += '<div class="cm-tag-row">' + p.tags.map(function (t) {
          return '<button class="cm-tag" type="button" data-filter-tag="' + esc(t) + '">#' + esc(t) + '</button>';
        }).join('') + '</div>';
      }

      html += '<div class="cm-post-actions">';
      html += '<button class="cm-act-btn' + (p.liked ? ' is-liked' : '') + '" type="button" data-like-post="' + esc(p.id) + '">';
      html += '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
      html += '<span>' + p.likesCount + ' Thích</span></button>';

      html += '<button class="cm-act-btn" type="button" data-toggle-comments="' + esc(p.id) + '">';
      html += '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
      html += '<span>' + p.commentsCount + ' Bình luận</span></button>';

      html += '<button class="cm-act-btn' + (p.bookmarked ? ' is-saved' : '') + '" type="button" data-save-post="' + esc(p.id) + '">';
      html += '<svg width="16" height="16" viewBox="0 0 24 24" fill="' + (p.bookmarked ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';
      html += '<span>' + (p.bookmarked ? 'Đã lưu' : 'Lưu') + '</span></button>';

      html += '<button class="cm-act-btn" type="button" data-share-post="' + esc(p.id) + '">';
      html += '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>';
      html += '<span>Chia sẻ (' + (p.sharesCount || 0) + ')</span></button>';
      html += '</div>';

      var cmtOpen = Boolean(state.openComments[p.id] || state.deepPostId === p.id);
      html += '<div class="cm-comments" id="comments-box-' + esc(p.id) + '"' + (cmtOpen ? '' : ' hidden') + '></div>';
      html += '</article>';
      return html;
    }).join('');

    $('cmLoadMoreWrap').hidden = !state.hasMore || Boolean(state.deepPostId);
    bindFeedEvents();

    state.posts.forEach(function (p) {
      if (state.openComments[p.id] || state.deepPostId === p.id) {
        loadComments(p.id);
      }
    });
  }

  function bindFeedEvents() {
    var feed = $('cmFeedList');
    feed.querySelectorAll('[data-open-profile]').forEach(function (el) {
      el.addEventListener('click', function () {
        openProfileModal(el.getAttribute('data-open-profile'));
      });
    });
    feed.querySelectorAll('[data-filter-cat]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.category = el.getAttribute('data-filter-cat');
        state.tab = 'feed';
        state.deepPostId = '';
        syncFilterUI();
        loadPosts(true);
      });
    });
    feed.querySelectorAll('[data-filter-tag]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.tag = el.getAttribute('data-filter-tag');
        state.tab = 'feed';
        state.deepPostId = '';
        syncFilterUI();
        loadPosts(true);
      });
    });
    feed.querySelectorAll('[data-toggle-menu]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var id = btn.getAttribute('data-toggle-menu');
        var menu = $('menu-' + id);
        var wasHidden = menu.hidden;
        document.querySelectorAll('.cm-dropdown').forEach(function (d) { d.hidden = true; });
        menu.hidden = !wasHidden;
      });
    });
    feed.querySelectorAll('[data-edit-post]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var post = state.posts.find(function (x) { return x.id === btn.getAttribute('data-edit-post'); });
        if (post) openComposer(post);
      });
    });
    feed.querySelectorAll('[data-delete-post]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        var pid = btn.getAttribute('data-delete-post');
        if (!window.confirm('Bạn chắc chắn muốn xóa bài viết này?')) return;
        try {
          await apiPost('/api/community/posts/delete', { postId: pid });
          toast('Đã xóa bài viết.');
          state.posts = state.posts.filter(function (x) { return x.id !== pid; });
          renderPosts();
          loadExplore();
        } catch (err) {
          toast(err.message, true);
        }
      });
    });
    feed.querySelectorAll('[data-report-post]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openReportModal('post', btn.getAttribute('data-report-post'));
      });
    });
    feed.querySelectorAll('[data-copy-code]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var post = state.posts.find(function (x) { return x.id === btn.getAttribute('data-copy-code'); });
        if (post) copyText(post.codeSnippet, 'Đã sao chép đoạn mã.');
      });
    });
    feed.querySelectorAll('[data-zoom-img]').forEach(function (tile) {
      tile.addEventListener('click', function () {
        $('lightboxImg').src = tile.getAttribute('data-zoom-img');
        $('lightboxModal').hidden = false;
      });
    });
    feed.querySelectorAll('[data-like-post]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        if (!requireWrite('thả tim bài viết')) return;
        var pid = btn.getAttribute('data-like-post');
        try {
          var data = await apiPost('/api/community/posts/like', { postId: pid });
          var p = state.posts.find(function (x) { return x.id === pid; });
          if (p) {
            p.liked = data.liked;
            p.likesCount = data.likesCount;
            renderPosts();
          }
        } catch (err) {
          toast(err.message, true);
        }
      });
    });
    feed.querySelectorAll('[data-save-post]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        if (!requireWrite('lưu bài viết')) return;
        var pid = btn.getAttribute('data-save-post');
        try {
          var data = await apiPost('/api/community/posts/bookmark', { postId: pid });
          var p = state.posts.find(function (x) { return x.id === pid; });
          if (p) {
            p.bookmarked = data.bookmarked;
            toast(data.bookmarked ? 'Đã lưu bài viết.' : 'Đã bỏ lưu bài viết.');
            renderPosts();
          }
        } catch (err) {
          toast(err.message, true);
        }
      });
    });
    feed.querySelectorAll('[data-toggle-comments]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-toggle-comments');
        state.openComments[pid] = !state.openComments[pid];
        var box = $('comments-box-' + pid);
        if (box) {
          box.hidden = !state.openComments[pid];
          if (state.openComments[pid]) loadComments(pid);
        }
      });
    });
    feed.querySelectorAll('[data-share-post]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openShareModal(btn.getAttribute('data-share-post'));
      });
    });
  }

  async function loadComments(postId) {
    var box = $('comments-box-' + postId);
    if (!box) return;
    box.innerHTML = '<div class="cm-mini-sub">Đang tải bình luận...</div>';
    try {
      var data = await apiGet('/api/community/comments', { postId: postId });
      var list = data.comments || [];
      state.commentsByPost[postId] = list;
      renderCommentsBox(postId, list);
    } catch (err) {
      box.innerHTML = '<div class="cm-mini-sub">' + esc(err.message) + '</div>';
    }
  }

  function renderCommentsBox(postId, list) {
    var box = $('comments-box-' + postId);
    if (!box) return;
    var roots = list.filter(function (c) { return !c.parentId; });
    var byParent = {};
    list.filter(function (c) { return c.parentId; }).forEach(function (c) {
      byParent[c.parentId] = byParent[c.parentId] || [];
      byParent[c.parentId].push(c);
    });

    function cmtCard(c, isReply) {
      var isOwner = state.user && c.authorId === state.user.id.toLowerCase();
      var canManage = isOwner || state.isMod;
      var roleCls = (c.authorRole === 'teacher' || c.authorRole === 'admin') ? ' is-teacher' : '';
      var out = '<div class="cm-cmt-item" data-cmt-id="' + esc(c.id) + '">';
      out += '<button class="cm-avatar cm-avatar-sm' + (c.authorAvatar ? ' has-img' : '') + '" type="button" data-cmt-profile="' + esc(c.authorId) + '">' + avatarInnerHtml(c.authorAvatar, c.authorName) + '</button>';
      out += '<div style="flex:1;min-width:0;">';
      out += '<div class="cm-cmt-bubble">';
      out += '<div class="cm-cmt-top"><div><strong style="font-size:0.84rem;cursor:pointer;" data-cmt-profile="' + esc(c.authorId) + '">' + esc(c.authorName) + '</strong> ';
      out += '<span class="cm-role-badge' + roleCls + '">' + esc(ROLE_LABELS[c.authorRole] || c.authorRole) + '</span></div>';
      out += '<span class="cm-mini-sub">' + fmtTime(c.createdAt) + (c.updatedAt > c.createdAt + 2000 ? ' (đã sửa)' : '') + '</span></div>';
      out += '<div class="cm-cmt-text" id="cmt-text-' + esc(c.id) + '">' + esc(c.content) + '</div>';
      out += '<div class="cm-cmt-foot">';
      out += '<button type="button" class="' + (c.liked ? 'is-liked' : '') + '" data-cmt-like="' + esc(c.id) + '">❤ ' + (c.likesCount || 0) + ' Thích</button>';
      if (!isReply) out += '<button type="button" data-cmt-reply="' + esc(c.id) + '">Trả lời</button>';
      if (canManage) {
        out += '<button type="button" data-cmt-edit="' + esc(c.id) + '">Sửa</button>';
        out += '<button type="button" style="color:var(--c-danger);" data-cmt-del="' + esc(c.id) + '">Xóa</button>';
      }
      out += '<button type="button" data-cmt-report="' + esc(c.id) + '">Báo cáo</button>';
      out += '</div>';
      out += '<div id="reply-slot-' + esc(c.id) + '"></div>';
      out += '</div>';

      var children = byParent[c.id] || [];
      if (children.length) {
        out += '<div class="cm-cmt-replies">' + children.map(function (ch) { return cmtCard(ch, true); }).join('') + '</div>';
      }
      out += '</div></div>';
      return out;
    }

    var formHtml = '<form class="cm-cmt-form" data-new-cmt-form="' + esc(postId) + '">' +
      '<textarea class="cm-textarea" rows="1" required placeholder="' + (state.canWrite ? 'Viết bình luận của bạn...' : 'Đăng nhập để tham gia bình luận...') + '"></textarea>' +
      '<button class="cm-btn cm-btn-primary cm-btn-sm" type="submit">Gửi</button></form>';

    var itemsHtml = roots.length
      ? '<div class="cm-cmt-list">' + roots.map(function (r) { return cmtCard(r, false); }).join('') + '</div>'
      : '<div class="cm-mini-sub">Chưa có bình luận nào. Hãy mở đầu cuộc thảo luận!</div>';

    box.innerHTML = formHtml + itemsHtml;

    box.querySelector('[data-new-cmt-form]').addEventListener('submit', async function (e) {
      e.preventDefault();
      if (!requireWrite('bình luận')) return;
      var ta = e.target.querySelector('textarea');
      var txt = ta.value.trim();
      if (!txt) return;
      try {
        await apiPost('/api/community/comments', { postId: postId, content: txt });
        ta.value = '';
        var p = state.posts.find(function (x) { return x.id === postId; });
        if (p) p.commentsCount += 1;
        await loadComments(postId);
      } catch (err) {
        toast(err.message, true);
      }
    });

    box.querySelectorAll('[data-cmt-profile]').forEach(function (el) {
      el.addEventListener('click', function () {
        openProfileModal(el.getAttribute('data-cmt-profile'));
      });
    });

    box.querySelectorAll('[data-cmt-like]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        if (!requireWrite('thích bình luận')) return;
        try {
          await apiPost('/api/community/comments/like', { commentId: btn.getAttribute('data-cmt-like') });
          await loadComments(postId);
        } catch (err) {
          toast(err.message, true);
        }
      });
    });

    box.querySelectorAll('[data-cmt-reply]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!requireWrite('trả lời bình luận')) return;
        var cid = btn.getAttribute('data-cmt-reply');
        var slot = $('reply-slot-' + cid);
        if (!slot) return;
        slot.innerHTML = '<form class="cm-cmt-form" style="margin-top:8px;"><textarea class="cm-textarea" rows="1" required placeholder="Viết phản hồi..."></textarea>' +
          '<button class="cm-btn cm-btn-primary cm-btn-sm" type="submit">Trả lời</button></form>';
        slot.querySelector('textarea').focus();
        slot.querySelector('form').addEventListener('submit', async function (ev) {
          ev.preventDefault();
          var txt = slot.querySelector('textarea').value.trim();
          if (!txt) return;
          try {
            await apiPost('/api/community/comments', { postId: postId, parentId: cid, content: txt });
            var p = state.posts.find(function (x) { return x.id === postId; });
            if (p) p.commentsCount += 1;
            await loadComments(postId);
          } catch (err) {
            toast(err.message, true);
          }
        });
      });
    });

    box.querySelectorAll('[data-cmt-edit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cid = btn.getAttribute('data-cmt-edit');
        var cmt = list.find(function (x) { return x.id === cid; });
        var el = $('cmt-text-' + cid);
        if (!cmt || !el) return;
        el.innerHTML = '<form class="cm-cmt-form"><textarea class="cm-textarea" rows="2" required>' + esc(cmt.content) + '</textarea>' +
          '<button class="cm-btn cm-btn-primary cm-btn-sm" type="submit">Lưu</button></form>';
        el.querySelector('form').addEventListener('submit', async function (ev) {
          ev.preventDefault();
          var next = el.querySelector('textarea').value.trim();
          if (!next) return;
          try {
            await apiPost('/api/community/comments/update', { commentId: cid, content: next });
            await loadComments(postId);
          } catch (err) {
            toast(err.message, true);
          }
        });
      });
    });

    box.querySelectorAll('[data-cmt-del]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        if (!window.confirm('Xóa bình luận này?')) return;
        try {
          await apiPost('/api/community/comments/delete', { commentId: btn.getAttribute('data-cmt-del') });
          await loadComments(postId);
        } catch (err) {
          toast(err.message, true);
        }
      });
    });

    box.querySelectorAll('[data-cmt-report]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openReportModal('comment', btn.getAttribute('data-cmt-report'));
      });
    });
  }

  async function loadPosts(reset) {
    if (state.tab === 'groups') {
      renderGroupsPage();
      return;
    }
    if (state.tab === 'moderation') {
      renderModerationTab();
      return;
    }
    if (reset) {
      state.offset = 0;
      $('cmFeedList').innerHTML = '<div class="cm-panel cm-empty">Đang tải bảng tin...</div>';
    }
    try {
      var params = {
        tab: state.tab,
        sort: state.sort,
        category: state.category,
        tag: state.tag,
        q: state.q,
        groupId: state.groupId,
        authorId: state.authorId,
        media: state.mediaOnly ? '1' : '',
        files: state.filesOnly ? '1' : '',
        limit: state.limit,
        offset: state.offset
      };
      if (state.deepPostId) {
        params = { postId: state.deepPostId };
      }
      var data = await apiGet('/api/community/posts', params);
      state.posts = reset ? (data.posts || []) : state.posts.concat(data.posts || []);
      state.hasMore = Boolean(data.hasMore);
      state.offset = state.posts.length;
      renderPosts();
    } catch (err) {
      $('cmFeedList').innerHTML = '<div class="cm-panel cm-empty"><h3>Không tải được bảng tin</h3><p>' + esc(err.message) + '</p></div>';
    }
  }

  async function loadExplore() {
    try {
      var data = await apiGet('/api/community/explore');
      var tagsEl = $('cmTrendingTags');
      tagsEl.innerHTML = (data.trendingTags || []).map(function (t) {
        return '<button class="cm-tag" type="button" data-exp-tag="' + esc(t.tag) + '">#' + esc(t.tag) + ' (' + t.count + ')</button>';
      }).join('') || '<span class="cm-mini-sub">Chưa có thẻ chủ đề.</span>';

      tagsEl.querySelectorAll('[data-exp-tag]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.tag = b.getAttribute('data-exp-tag');
          state.tab = 'feed';
          state.deepPostId = '';
          syncFilterUI();
          loadPosts(true);
        });
      });

      var topEl = $('cmTopPosts');
      topEl.innerHTML = (data.topPosts || []).map(function (p) {
        return '<div class="cm-mini-row is-clickable" data-exp-post="' + esc(p.id) + '">' +
          '<div style="min-width:0;"><div class="cm-mini-title">' + esc(p.title) + '</div>' +
          '<div class="cm-mini-sub">' + esc(p.authorName) + ' · ❤ ' + p.likesCount + ' · 💬 ' + p.commentsCount + '</div></div></div>';
      }).join('') || '<span class="cm-mini-sub">Chưa có bài nổi bật.</span>';

      topEl.querySelectorAll('[data-exp-post]').forEach(function (row) {
        row.addEventListener('click', function () {
          state.deepPostId = row.getAttribute('data-exp-post');
          loadPosts(true);
        });
      });

      var memEl = $('cmActiveMembers');
      memEl.innerHTML = (data.activeMembers || []).map(function (m) {
        return '<div class="cm-mini-row is-clickable" data-exp-member="' + esc(m.userId) + '">' +
          '<div style="display:flex;align-items:center;gap:9px;min-width:0;">' +
          '<span class="cm-avatar cm-avatar-sm' + (m.avatarUrl ? ' has-img' : '') + '">' + avatarInnerHtml(m.avatarUrl, m.name) + '</span>' +
          '<div style="min-width:0;"><div class="cm-mini-title">' + esc(m.name) + '</div>' +
          '<div class="cm-mini-sub">' + m.posts + ' bài viết</div></div></div></div>';
      }).join('');

      memEl.querySelectorAll('[data-exp-member]').forEach(function (row) {
        row.addEventListener('click', function () {
          openProfileModal(row.getAttribute('data-exp-member'));
        });
      });
    } catch (e) {
      // Bỏ qua im lặng nếu sidebar khám phá chưa sẵn sàng
    }
  }

  async function loadGroups() {
    try {
      var data = await apiGet('/api/community/groups');
      state.groups = data.groups || [];
      renderGroupsWidget();
      renderGroupSelect();
      if (state.tab === 'groups') renderGroupsPage();
      if (state.groupId) renderBanner();
    } catch (e) {}
  }

  function renderGroupsWidget() {
    var el = $('cmGroupsWidget');
    el.innerHTML = state.groups.slice(0, 5).map(function (g) {
      return '<div class="cm-mini-row">' +
        '<div style="min-width:0;cursor:pointer;" data-w-open-group="' + esc(g.id) + '">' +
        '<div class="cm-mini-title">' + esc(g.name) + '</div>' +
        '<div class="cm-mini-sub">' + g.membersCount + ' thành viên</div></div>' +
        '<button class="cm-btn cm-btn-sm" type="button" data-w-join="' + esc(g.id) + '">' + (g.joined ? 'Đã vào' : 'Tham gia') + '</button>' +
        '</div>';
    }).join('');

    el.querySelectorAll('[data-w-open-group]').forEach(function (d) {
      d.addEventListener('click', function () {
        state.groupId = d.getAttribute('data-w-open-group');
        state.tab = 'feed';
        $('cmFilterBar').hidden = false;
        syncFilterUI();
        loadPosts(true);
      });
    });
    el.querySelectorAll('[data-w-join]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleGroup(btn.getAttribute('data-w-join'));
      });
    });
  }

  function renderGroupSelect() {
    var sel = $('postGroupSelect');
    if (!sel) return;
    sel.innerHTML = '<option value="">Bảng tin công khai</option>' +
      state.groups.map(function (g) {
        return '<option value="' + esc(g.id) + '">' + esc(g.name) + '</option>';
      }).join('');
  }

  async function toggleGroup(groupId) {
    if (!requireWrite('tham gia hoặc rời nhóm')) return;
    try {
      var data = await apiPost('/api/community/groups/toggle', { groupId: groupId });
      toast(data.joined ? 'Đã tham gia nhóm.' : 'Đã rời nhóm.');
      await loadGroups();
    } catch (err) {
      toast(err.message, true);
    }
  }

  async function loadNotifications() {
    if (!state.canWrite) return;
    try {
      var data = await apiGet('/api/community/notifications');
      var badge = $('notifBadge');
      var unread = Number(data.unread || 0);
      badge.textContent = unread > 99 ? '99+' : String(unread);
      badge.hidden = unread <= 0;
      var list = data.notifications || [];
      $('notifList').innerHTML = list.length ? list.map(function (n) {
        return '<button class="cm-notif-item' + (n.isRead ? '' : ' is-unread') + '" type="button" data-nid="' + esc(n.id) + '" data-npid="' + esc(n.postId) + '">' +
          '<div class="cm-notif-msg">' + esc(n.message) + '</div>' +
          '<div class="cm-notif-time">' + fmtTime(n.createdAt) + '</div></button>';
      }).join('') : '<div class="cm-empty" style="padding:20px;">Chưa có thông báo nào.</div>';

      $('notifList').querySelectorAll('[data-nid]').forEach(function (btn) {
        btn.addEventListener('click', async function () {
          var nid = btn.getAttribute('data-nid');
          var pid = btn.getAttribute('data-npid');
          await apiPost('/api/community/notifications/read', { notificationId: nid });
          $('notifPanel').hidden = true;
          loadNotifications();
          if (pid) {
            state.deepPostId = pid;
            state.tab = 'feed';
            loadPosts(true);
          }
        });
      });
    } catch (e) {}
  }

  /* ---------- Composer & Upload ---------- */
  function openComposer(postToEdit, defaultGroupId) {
    if (!requireWrite('đăng bài viết')) return;
    $('composerForm').reset();
    state.pendingAttachments = [];
    $('composerUploadStatus').textContent = '';

    if (postToEdit) {
      $('composerModalTitle').textContent = 'Chỉnh sửa bài viết';
      $('submitPostBtn').textContent = 'Lưu thay đổi';
      $('editPostId').value = postToEdit.id;
      $('postTitleInput').value = postToEdit.title;
      $('postTypeSelect').value = postToEdit.postType;
      $('postCategorySelect').value = postToEdit.category;
      $('postGroupSelect').value = postToEdit.groupId || '';
      $('postTagsInput').value = (postToEdit.tags || []).join(', ');
      $('postContentInput').value = postToEdit.content;
      $('postCodeInput').value = postToEdit.codeSnippet || '';
      $('postCodeLang').value = postToEdit.codeLang || 'cpp';
      state.pendingAttachments = (postToEdit.attachments || []).slice();
    } else {
      $('composerModalTitle').textContent = 'Tạo bài viết mới';
      $('submitPostBtn').textContent = 'Đăng bài viết';
      $('editPostId').value = '';
      if (defaultGroupId || state.groupId) {
        $('postGroupSelect').value = defaultGroupId || state.groupId;
      }
      if (state.category && state.category !== 'Tất cả') {
        $('postCategorySelect').value = state.category;
      }
    }
    renderUploadPreviews();
    $('composerModal').hidden = false;
    $('postTitleInput').focus();
  }

  function renderUploadPreviews() {
    var box = $('uploadPreviewList');
    box.innerHTML = state.pendingAttachments.map(function (att, idx) {
      var thumb = att.kind === 'image' ? '<img src="' + esc(att.url) + '" alt="" />' : '<span>' + (att.kind === 'video' ? '🎥' : '📎') + '</span>';
      return '<span class="cm-preview-chip">' + thumb + '<span>' + esc(att.filename) + ' (' + fmtBytes(att.sizeBytes) + ')</span>' +
        '<button type="button" data-rm-att="' + idx + '" aria-label="Xóa tệp">✕</button></span>';
    }).join('');
    box.querySelectorAll('[data-rm-att]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.pendingAttachments.splice(Number(btn.getAttribute('data-rm-att')), 1);
        renderUploadPreviews();
      });
    });
  }

  async function uploadFiles(fileList) {
    if (!requireWrite('tải tệp lên')) return;
    var files = Array.prototype.slice.call(fileList || []);
    if (!files.length) return;
    var status = $('composerUploadStatus');
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      status.textContent = 'Đang tải lên ' + f.name + '...';
      try {
        var res = await fetch('/api/community/upload', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/octet-stream',
            'X-File-Name': encodeURIComponent(f.name),
            'X-User-Id': encodeURIComponent(state.user.id),
            'X-User-Role': encodeURIComponent(state.user.role)
          },
          body: f
        });
        var data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Tải tệp thất bại');
        state.pendingAttachments.push(data.attachment);
        renderUploadPreviews();
      } catch (err) {
        toast('Lỗi tải "' + f.name + '": ' + err.message, true);
      }
    }
    status.textContent = '';
  }

  /* ---------- Profile, Share, Report Modals ---------- */
  function openProfileModal(targetId) {
    if (!targetId) return;
    window.location.href = 'profile.html?user=' + encodeURIComponent(targetId);
  }

  function openReportModal(targetType, targetId) {
    if (!requireWrite('báo cáo nội dung')) return;
    $('reportTargetType').value = targetType;
    $('reportTargetId').value = targetId;
    $('reportDetailInput').value = '';
    $('reportModal').hidden = false;
  }

  function openShareModal(postId) {
    var post = state.posts.find(function (p) { return p.id === postId; });
    var url = window.location.origin + window.location.pathname + '?post=' + encodeURIComponent(postId);
    $('shareLinkInput').value = url;
    var title = post ? post.title : 'Bài viết trên CodeSkill Cộng đồng';
    var encUrl = encodeURIComponent(url);
    var encTitle = encodeURIComponent(title);
    $('sharePlatformLinks').innerHTML =
      '<a class="cm-btn cm-btn-sm" target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/sharer/sharer.php?u=' + encUrl + '">Facebook</a>' +
      '<a class="cm-btn cm-btn-sm" target="_blank" rel="noopener noreferrer" href="https://t.me/share/url?url=' + encUrl + '&text=' + encTitle + '">Telegram</a>' +
      '<button class="cm-btn cm-btn-sm" type="button" id="openSharedLinkBtn">Mở liên kết trực tiếp</button>';
    $('openSharedLinkBtn').addEventListener('click', function () {
      $('shareModal').hidden = true;
      state.deepPostId = postId;
      history.replaceState(null, '', '?post=' + encodeURIComponent(postId));
      loadPosts(true);
    });
    $('shareModal').hidden = false;

    $('copyShareLinkBtn').onclick = async function () {
      await copyText(url, 'Đã sao chép liên kết bài viết.');
      try {
        var res = await apiPost('/api/community/posts/share', { postId: postId });
        if (post) {
          post.sharesCount = res.sharesCount;
          renderPosts();
        }
      } catch (e) {}
    };
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      toast(successMsg || 'Đã sao chép.');
    } catch (e) {
      var ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      toast(successMsg || 'Đã sao chép.');
    }
  }

  function insertWrap(textarea, before, after) {
    var s = textarea.selectionStart || 0;
    var e = textarea.selectionEnd || 0;
    var val = textarea.value;
    var sel = val.slice(s, e) || 'nội dung';
    textarea.value = val.slice(0, s) + before + sel + after + val.slice(e);
    textarea.focus();
    textarea.setSelectionRange(s + before.length, s + before.length + sel.length);
  }

  function bindGlobalEvents() {
    var burger = $('navBurger');
    var nav = $('homeNav');
    if (burger && nav) {
      burger.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    document.addEventListener('click', function () {
      document.querySelectorAll('.cm-dropdown').forEach(function (d) { d.hidden = true; });
    });

    $('toggleMobileDrawer').addEventListener('click', function () {
      $('cmLeftDrawer').classList.toggle('is-open');
    });
    $('mobileComposeBtn').addEventListener('click', function () { openComposer(); });
    $('openComposerBtn').addEventListener('click', function () { openComposer(); });
    $('composerTriggerBtn').addEventListener('click', function () { openComposer(); });

    document.querySelectorAll('[data-quick-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-quick-open');
        openComposer();
        if (mode === 'code') $('postCodeInput').focus();
        else if (mode === 'image') $('imageFileInput').click();
        else if (mode === 'video') $('videoFileInput').click();
        else if (mode === 'file') $('docFileInput').click();
      });
    });

    document.querySelectorAll('#cmNavTabs .cm-nav-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var t = btn.getAttribute('data-tab');
        if ((t === 'mine' || t === 'liked' || t === 'saved') && !requireWrite('xem mục cá nhân này')) return;
        state.tab = t;
        state.deepPostId = '';
        state.groupId = '';
        $('cmFilterBar').hidden = false;
        syncFilterUI();
        loadPosts(true);
      });
    });

    $('cmCategoryList').addEventListener('click', function (e) {
      var pill = e.target.closest('[data-cat]');
      if (!pill) return;
      state.category = pill.getAttribute('data-cat');
      state.tab = 'feed';
      state.deepPostId = '';
      syncFilterUI();
      loadPosts(true);
    });

    document.querySelectorAll('#cmSortTabs .cm-sort-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var s = btn.getAttribute('data-sort');
        var f = btn.getAttribute('data-filter');
        if (s) {
          state.sort = s;
          state.mediaOnly = false;
          state.filesOnly = false;
        } else if (f === 'media') {
          state.mediaOnly = !state.mediaOnly;
        } else if (f === 'files') {
          state.filesOnly = !state.filesOnly;
        }
        syncFilterUI();
        loadPosts(true);
      });
    });

    var searchTimer = null;
    $('cmSearchInput').addEventListener('input', function () {
      var val = $('cmSearchInput').value.trim();
      $('cmSearchClear').hidden = !val;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        state.q = val;
        state.tab = 'feed';
        state.deepPostId = '';
        syncFilterUI();
        loadPosts(true);
      }, 280);
    });

    $('cmSearchClear').addEventListener('click', function () {
      $('cmSearchInput').value = '';
      $('cmSearchClear').hidden = true;
      state.q = '';
      syncFilterUI();
      loadPosts(true);
    });

    $('cmLoadMoreBtn').addEventListener('click', function () {
      loadPosts(false);
    });

    /* Composer Modal & Form */
    $('closeComposerBtn').addEventListener('click', function () { $('composerModal').hidden = true; });
    $('cancelComposerBtn').addEventListener('click', function () { $('composerModal').hidden = true; });

    $('fmtToolbar').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-fmt]');
      if (!btn) return;
      var ta = $('postContentInput');
      var fmt = btn.getAttribute('data-fmt');
      if (fmt === 'bold') insertWrap(ta, '**', '**');
      else if (fmt === 'italic') insertWrap(ta, '*', '*');
      else if (fmt === 'bullet') insertWrap(ta, '\n- ', '');
      else if (fmt === 'link') insertWrap(ta, '[', '](https://)');
    });

    $('imageFileInput').addEventListener('change', function (e) { uploadFiles(e.target.files); e.target.value = ''; });
    $('videoFileInput').addEventListener('change', function (e) { uploadFiles(e.target.files); e.target.value = ''; });
    $('docFileInput').addEventListener('change', function (e) { uploadFiles(e.target.files); e.target.value = ''; });

    var dz = $('uploadDropzone');
    dz.addEventListener('dragover', function (e) { e.preventDefault(); dz.classList.add('is-dragover'); });
    dz.addEventListener('dragleave', function () { dz.classList.remove('is-dragover'); });
    dz.addEventListener('drop', function (e) {
      e.preventDefault();
      dz.classList.remove('is-dragover');
      if (e.dataTransfer && e.dataTransfer.files) uploadFiles(e.dataTransfer.files);
    });

    $('composerForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      if (!requireWrite('đăng bài')) return;
      var editId = $('editPostId').value;
      var tags = $('postTagsInput').value.split(/[\s,]+/).map(function (t) { return t.replace(/^#/, ''); }).filter(Boolean);
      var payload = {
        title: $('postTitleInput').value.trim(),
        postType: $('postTypeSelect').value,
        category: $('postCategorySelect').value,
        groupId: $('postGroupSelect').value,
        tags: tags,
        content: $('postContentInput').value.trim(),
        codeSnippet: $('postCodeInput').value,
        codeLang: $('postCodeLang').value,
        attachmentIds: state.pendingAttachments.map(function (a) { return a.id; })
      };
      $('submitPostBtn').disabled = true;
      try {
        if (editId) {
          payload.postId = editId;
          await apiPost('/api/community/posts/update', payload);
          toast('Đã cập nhật bài viết.');
        } else {
          await apiPost('/api/community/posts', payload);
          toast('Đã đăng bài viết mới thành công!');
        }
        $('composerModal').hidden = true;
        loadPosts(true);
        loadExplore();
        loadGroups();
      } catch (err) {
        toast(err.message, true);
      } finally {
        $('submitPostBtn').disabled = false;
      }
    });

    /* Notifications */
    $('notifBtn').addEventListener('click', function (e) {
      e.stopPropagation();
      var p = $('notifPanel');
      p.hidden = !p.hidden;
      $('notifBtn').setAttribute('aria-expanded', p.hidden ? 'false' : 'true');
      if (!p.hidden) loadNotifications();
    });
    $('markAllReadBtn').addEventListener('click', async function () {
      await apiPost('/api/community/notifications/read', {});
      loadNotifications();
    });

    /* Groups modal */
    $('openCreateGroupBtn').addEventListener('click', function () {
      if (!requireWrite('tạo nhóm cộng đồng')) return;
      $('groupForm').reset();
      $('groupModal').hidden = false;
    });
    $('closeGroupModalBtn').addEventListener('click', function () { $('groupModal').hidden = true; });
    $('cancelGroupModalBtn').addEventListener('click', function () { $('groupModal').hidden = true; });
    $('groupForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      try {
        await apiPost('/api/community/groups/create', {
          name: $('groupNameInput').value.trim(),
          topic: $('groupTopicInput').value.trim(),
          description: $('groupDescInput').value.trim()
        });
        $('groupModal').hidden = true;
        toast('Đã tạo nhóm mới!');
        await loadGroups();
      } catch (err) {
        toast(err.message, true);
      }
    });

    /* Report modal */
    $('closeReportModalBtn').addEventListener('click', function () { $('reportModal').hidden = true; });
    $('cancelReportModalBtn').addEventListener('click', function () { $('reportModal').hidden = true; });
    $('reportForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      try {
        await apiPost('/api/community/reports', {
          targetType: $('reportTargetType').value,
          targetId: $('reportTargetId').value,
          reason: $('reportReasonSelect').value,
          detail: $('reportDetailInput').value.trim()
        });
        $('reportModal').hidden = true;
        toast('Đã gửi báo cáo tới quản trị viên.');
      } catch (err) {
        toast(err.message, true);
      }
    });

    /* Share / Profile / Lightbox close */
    $('closeShareModalBtn').addEventListener('click', function () { $('shareModal').hidden = true; });
    $('closeProfileBtn').addEventListener('click', function () { $('profileModal').hidden = true; });
    $('closeLightboxBtn').addEventListener('click', function () { $('lightboxModal').hidden = true; });
    $('lightboxModal').addEventListener('click', function (e) {
      if (e.target === $('lightboxModal')) $('lightboxModal').hidden = true;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        ['composerModal', 'profileModal', 'groupModal', 'reportModal', 'shareModal', 'lightboxModal'].forEach(function (id) {
          $(id).hidden = true;
        });
        $('notifPanel').hidden = true;
      }
    });
  }

  function init() {
    var ready = (window.AuthService && typeof window.AuthService.ready === 'function')
      ? window.AuthService.ready()
      : Promise.resolve();
    ready.then(function () {
      initAuth();
      var params = new URLSearchParams(window.location.search);
      if (params.get('post')) {
        state.deepPostId = params.get('post');
      }
      syncFilterUI();
      bindGlobalEvents();
      loadGroups();
      loadExplore();
      loadPosts(true);
      loadNotifications();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
