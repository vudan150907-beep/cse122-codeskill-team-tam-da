/* ============================================================
   Trang chủ — phiên đăng nhập, điều hướng, hiệu ứng nền
   Không chứa nghiệp vụ học tập: chỉ hiển thị tổng quan hệ thống.
   ============================================================ */
(function () {
  'use strict';

  var session = window.AuthService && AuthService.getSession();
  var user = (session && session.user) ? session.user : { user_id: 'guest', identity: 'guest', name: 'Khách', role: 'guest' };
  var ROLE_LABELS = CSValidation.ROLE_LABELS;

  /* ---------- Thông tin người dùng ---------- */
  function initialsOf(name) {
    var parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  var userName = document.getElementById('userName');
  var userRole = document.getElementById('userRole');
  var userInitials = document.getElementById('userInitials');
  var userChip = document.getElementById('userChip');

  userName.textContent = user.name;
  userRole.textContent = ROLE_LABELS[user.role] || user.role;
  userInitials.textContent = initialsOf(user.name);
  if (userChip) userChip.title = user.identity + ' · ' + (ROLE_LABELS[user.role] || user.role);

  /* ---------- Toast ---------- */
  var toast = document.getElementById('toast');
  var toastText = document.getElementById('toastText');
  var toastTimer = 0;
  var toastHideTimer = 0;

  function showToast(message) {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    window.clearTimeout(toastHideTimer);
    toast.classList.remove('is-leaving');
    toastText.textContent = message;
    toast.hidden = false;
    toastTimer = window.setTimeout(function () {
      toast.classList.add('is-leaving');
      toastHideTimer = window.setTimeout(function () {
        toast.hidden = true;
        toast.classList.remove('is-leaving');
      }, 230);
    }, 3200);
  }

  /* ---------- Đăng xuất ---------- */
  var logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      var go = function () { window.location.replace('login.html'); };
      if (window.AuthService) Promise.resolve(AuthService.logout()).then(go, go);
      else go();
    });
  }

  /* ---------- Header khi cuộn ---------- */
  var head = document.getElementById('homeHead');
  function onScroll() {
    if (head) head.classList.toggle('scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  var burger = document.getElementById('navBurger');
  var nav = document.getElementById('homeNav');
  var navLinks = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));

  function closeNav() {
    if (!nav || !burger) return;
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }

  if (burger && nav) {
    burger.addEventListener('click', function (event) {
      event.stopPropagation();
      var open = !nav.classList.contains('open');
      nav.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('open')) return;
      if (event.target.closest('#homeNav') || event.target.closest('#navBurger')) return;
      closeNav();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeNav();
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', closeNav);
    });
  }

  /* ---------- CTA cuối trang ---------- */
  var ctaExplore = document.getElementById('ctaExplore');
  if (ctaExplore) {
    ctaExplore.addEventListener('click', function () {
      var target = document.getElementById('chuc-nang');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---------- Chọn ngôn ngữ lập trình (mặc định C++, dễ mở rộng) ---------- */
  var LANG_STORAGE_KEY = 'baitaplon.codeskill.lang';
  var CODESKILL_LANGUAGES = [
    { id: 'cpp', name: 'C++', badge: 'C++17 · g++', available: true }
  ];
  var langCards = Array.prototype.slice.call(document.querySelectorAll('.lang-card[data-lang]'));

  function selectLanguage(langId, notify) {
    var chosen = CODESKILL_LANGUAGES.some(function (l) { return l.id === langId && l.available; }) ? langId : 'cpp';
    try { window.localStorage.setItem(LANG_STORAGE_KEY, chosen); } catch (e) {}
    document.documentElement.setAttribute('data-codeskill-lang', chosen);
    langCards.forEach(function (card) {
      var active = card.getAttribute('data-lang') === chosen;
      card.classList.toggle('is-selected', active);
      card.setAttribute('aria-checked', active ? 'true' : 'false');
    });
    if (notify) showToast('Đã chọn ngôn ngữ C++17 làm lộ trình học tập.');
  }

  var initialLang = 'cpp';
  try { initialLang = window.localStorage.getItem(LANG_STORAGE_KEY) || 'cpp'; } catch (e) {}
  selectLanguage(initialLang, false);

  langCards.forEach(function (card) {
    card.addEventListener('click', function () {
      selectLanguage(card.getAttribute('data-lang'), true);
    });
  });

  /* ---------- Box chức năng: chỉ nút mũi tên Tra cứu nhanh mở rộng / thu gọn ---------- */
  var funcBoxes = Array.prototype.slice.call(document.querySelectorAll('.func-box.has-panel'));
  var panelLock = false;

  function setFuncOpen(box, open) {
    if (!box) return;
    box.classList.toggle('is-open', open);
    var head = box.querySelector('.func-head');
    if (head) head.setAttribute('aria-expanded', String(open));
    var panel = box.querySelector('.func-panel');
    if (panel) panel.setAttribute('aria-hidden', String(!open));
  }

  funcBoxes.forEach(function (box) {
    var head = box.querySelector('.func-head');
    if (!head) return;
    head.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (panelLock) return;
      panelLock = true;
      var willOpen = !box.classList.contains('is-open');
      funcBoxes.forEach(function (other) {
        if (other !== box) setFuncOpen(other, false);
      });
      setFuncOpen(box, willOpen);
      window.setTimeout(function () { panelLock = false; }, 220);
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    funcBoxes.forEach(function (box) { setFuncOpen(box, false); });
  });

  /* ---------- Nội dung xuất hiện khi cuộn (nhẹ, không chớp nháy) ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  revealItems.forEach(function (el, idx) {
    if (el.classList.contains('fc-card')) {
      el.style.transitionDelay = Math.min(idx * 45, 220) + 'ms';
    }
  });
  if ('IntersectionObserver' in window) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('revealed');
        reveal.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

    revealItems.forEach(function (el) { reveal.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('revealed'); });
  }

  /* ---------- Scrollspy nhẹ ---------- */
  if ('IntersectionObserver' in window) {
    var targets = [];
    var seen = {};
    navLinks.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      if (!id || seen[id]) return;
      var el = document.getElementById(id);
      if (!el) return;
      seen[id] = 1;
      targets.push({ el: el, id: id });
    });

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-42% 0px -52% 0px' });

    targets.forEach(function (t) {
      spy.observe(t.el);
    });
  }

  /* ---------- Cửa sổ code tự gõ (giữ syntax highlight) ---------- */
  var codePre = document.getElementById('heroCode');
  var codeEl = document.getElementById('heroCodeText');
  var outText = document.getElementById('heroOutText');
  var replayBtn = document.getElementById('heroReplay');

  var OUT = 'Tong: 12\nCodeSkill\nCodeSkill\nCodeSkill\n\n[chuong trinh ket thuc voi ma 0]';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var typeTimer = 0;
  var segments = [];
  var si = 0;
  var ci = 0;
  var currentSpan = null;
  var outIndex = 0;
  var heroPhase = 'idle';
  var codeHeight = 0;
  var heroStarted = false;

  if (codeEl) {
    Array.prototype.forEach.call(codeEl.childNodes, function (node) {
      if (node.nodeType === 3 && node.nodeValue) {
        segments.push({ cls: '', text: node.nodeValue });
      } else if (node.nodeType === 1) {
        segments.push({ cls: node.className || '', text: node.textContent });
      }
    });
  }

  function clearCode() {
    while (codeEl.firstChild) codeEl.removeChild(codeEl.firstChild);
  }

  function renderStaticCode() {
    clearCode();
    segments.forEach(function (seg) {
      var el = document.createElement('span');
      if (seg.cls) el.className = seg.cls;
      el.textContent = seg.text;
      codeEl.appendChild(el);
    });
  }

  function finishHero() {
    window.clearTimeout(typeTimer);
    renderStaticCode();
    if (outText) outText.textContent = OUT;
    if (codePre) codePre.style.minHeight = '';
    heroPhase = 'static';
  }

  function restartHeroTyping() {
    if (!codePre || !codeEl) return;
    window.clearTimeout(typeTimer);
    si = 0;
    ci = 0;
    currentSpan = null;
    outIndex = 0;
    clearCode();
    if (outText) outText.textContent = '';
    if (codeHeight) codePre.style.minHeight = codeHeight + 'px';
    heroPhase = 'code';
    typeTimer = window.setTimeout(typeStep, 180);
  }

  function typeStep() {
    if (heroPhase !== 'code' && heroPhase !== 'out') return;

    if (document.hidden) {
      typeTimer = window.setTimeout(typeStep, 420);
      return;
    }

    if (heroPhase === 'code') {
      if (si < segments.length) {
        var seg = segments[si];
        if (!currentSpan) {
          currentSpan = document.createElement('span');
          if (seg.cls) currentSpan.className = seg.cls;
          currentSpan.appendChild(document.createTextNode(''));
          codeEl.appendChild(currentSpan);
        }
        var take = Math.min(2, seg.text.length - ci);
        currentSpan.firstChild.appendData(seg.text.slice(ci, ci + take));
        ci += take;
        if (ci >= seg.text.length) {
          si += 1;
          ci = 0;
          currentSpan = null;
        }
        typeTimer = window.setTimeout(typeStep, 24);
      } else {
        heroPhase = 'out';
        typeTimer = window.setTimeout(typeStep, 180);
      }
    } else if (outIndex < OUT.length) {
      outIndex = Math.min(OUT.length, outIndex + 2);
      outText.textContent = OUT.slice(0, outIndex);
      typeTimer = window.setTimeout(typeStep, 28);
    } else {
      heroPhase = 'hold';
      codePre.style.minHeight = '';
      typeTimer = window.setTimeout(restartHeroTyping, 6000);
    }
  }

  function startHeroTyping() {
    if (!codePre || !codeEl || !outText || heroStarted) return;
    heroStarted = true;

    if (reduceMotion) {
      finishHero();
      return;
    }

    codeHeight = Math.ceil(codePre.getBoundingClientRect().height);
    restartHeroTyping();
  }

  if (codePre && codeEl && outText) {
    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        if (reduceMotion || !heroStarted) {
          finishHero();
        } else {
          restartHeroTyping();
        }
      });
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        window.clearTimeout(typeTimer);
      } else if (heroPhase === 'code' || heroPhase === 'out') {
        typeTimer = window.setTimeout(typeStep, 200);
      } else if (heroPhase === 'hold') {
        typeTimer = window.setTimeout(restartHeroTyping, 800);
      }
    });

    if (window.matchMedia) {
      var mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
      var onReducedChange = function () {
        if (mqReduced.matches) {
          finishHero();
        } else if (heroStarted) {
          restartHeroTyping();
        }
      };
      if (mqReduced.addEventListener) {
        mqReduced.addEventListener('change', onReducedChange);
      } else if (mqReduced.addListener) {
        mqReduced.addListener(onReducedChange);
      }
    }
  }

  /* ---------- Bắt đầu gõ code ngay khi trang sẵn sàng ---------- */
  startHeroTyping();
})();
