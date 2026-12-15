/* ============================================================
   Hiệu ứng gõ code cho terminal panel trái (login.html)
   Giữ nguyên syntax highlight: tái tạo đúng các span token
   đã có trong markup rồi hiển thị dần từng ký tự.
   Gõ xong giữ vài giây rồi tự gõ lại.
   Kỹ thuật tham khảo hero code của home.js.
   ============================================================ */
(function () {
  'use strict';

  var codeEl = document.querySelector('.hero-terminal-code code');
  if (!codeEl) return;

  var mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (mqReduced.matches) return;

  var SPEED = 18;
  var START_DELAY = 220;
  var HOLD = 6000;

  var segments = [];

  Array.prototype.forEach.call(codeEl.childNodes, function (node) {
    if (node.nodeType === 3) {
      if (node.nodeValue) segments.push({ cls: '', text: node.nodeValue });
    } else if (node.nodeType === 1) {
      segments.push({ cls: node.className || '', text: node.textContent });
    }
  });
  if (!segments.length) return;

  var pre = codeEl.parentElement;
  var caret = document.createElement('span');
  caret.className = 'term-caret';
  caret.setAttribute('aria-hidden', 'true');

  var si = 0;
  var ci = 0;
  var span = null;
  var timer = 0;
  var phase = 'idle';
  var started = false;

  function clearCode() {
    while (codeEl.firstChild) codeEl.removeChild(codeEl.firstChild);
  }

  function restart() {
    if (phase === 'typing' || document.hidden) return;
    window.clearTimeout(timer);
    pre.style.minHeight = pre.scrollHeight + 'px';
    clearCode();
    codeEl.appendChild(caret);
    si = 0;
    ci = 0;
    span = null;
    phase = 'typing';
    timer = window.setTimeout(typeStep, START_DELAY);
  }

  function complete() {
    phase = 'hold';
    pre.style.minHeight = '';
    timer = window.setTimeout(restart, HOLD);
  }

  function typeStep() {
    if (phase !== 'typing') return;
    var seg = segments[si];
    if (!span) {
      span = document.createElement('span');
      if (seg.cls) span.className = seg.cls;
      span.appendChild(document.createTextNode(''));
      codeEl.insertBefore(span, caret);
    }
    if (ci < seg.text.length) {
      span.firstChild.appendData(seg.text.charAt(ci));
      ci++;
      timer = window.setTimeout(typeStep, SPEED);
    } else {
      si++;
      ci = 0;
      span = null;
      if (si >= segments.length) {
        complete();
      } else {
        timer = window.setTimeout(typeStep, SPEED);
      }
    }
  }

  function start() {
    if (started) return;
    started = true;
    pre.style.minHeight = pre.scrollHeight + 'px';
    clearCode();
    codeEl.appendChild(caret);
    phase = 'typing';
    if (!document.hidden) {
      timer = window.setTimeout(typeStep, START_DELAY);
    }
  }

  function buildStatic() {
    window.clearTimeout(timer);
    clearCode();
    segments.forEach(function (seg) {
      var el = document.createElement('span');
      if (seg.cls) el.className = seg.cls;
      el.textContent = seg.text;
      codeEl.appendChild(el);
    });
    pre.style.minHeight = '';
    phase = 'static';
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      window.clearTimeout(timer);
    } else if (phase === 'typing') {
      window.clearTimeout(timer);
      timer = window.setTimeout(typeStep, SPEED);
    } else if (phase === 'hold') {
      window.clearTimeout(timer);
      timer = window.setTimeout(restart, 600);
    }
  });

  mqReduced.addEventListener('change', function () {
    if (mqReduced.matches) {
      buildStatic();
    } else if (started) {
      restart();
    }
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(start);
  } else {
    start();
  }
})();
