/* ==========================================================================
   CodeSkill · Đấu trường C++ — Trình soạn thảo dùng chung
   Monaco Editor (tải cục bộ từ assets/vendor/monaco) + fallback textarea
   ========================================================================== */
window.ArenaEditor = (function () {
  'use strict';

  var monacoPromise = null;
  var themeReady = false;

  function loadMonaco() {
    if (monacoPromise) return monacoPromise;
    monacoPromise = new Promise(function (resolve) {
      if (!/^https?:$/i.test(window.location.protocol)) { resolve(null); return; }
      var base = new URL('assets/vendor/monaco/vs', document.baseURI).href.replace(/\/$/, '');
      var settled = false;
      var timer = window.setTimeout(function () { finish(null); }, 9000);
      function finish(m) {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        resolve(m && m.editor ? m : null);
      }
      function start() {
        try {
          if (!window.require || typeof window.require.config !== 'function') { finish(null); return; }
          window.require.config({ paths: { vs: base } });
          if (window.require.config && typeof window.require.config === 'object') {
            try { window.require.config({ paths: { vs: base } }); } catch (e) { /* bỏ qua */ }
          }
          window.require(['vs/editor/editor.main'], function () {
            finish(window.monaco || null);
          }, function () { finish(null); });
        } catch (e) { finish(null); }
      }
      if (window.require && typeof window.require.config === 'function') {
        start();
        return;
      }
      var script = document.createElement('script');
      script.src = base + '/loader.js';
      script.async = true;
      script.onload = start;
      script.onerror = function () { finish(null); };
      document.head.appendChild(script);
    });
    return monacoPromise;
  }

  function ensureTheme(monaco) {
    if (themeReady) return;
    themeReady = true;
    try {
      monaco.editor.defineTheme('arena-dark', {
        base: 'vs-dark',
        inherit: true,
        rules: [
          { token: 'keyword', foreground: '7dff5a' },
          { token: 'keyword.directive', foreground: 'f5b942' },
          { token: 'string', foreground: '2ee6a6' },
          { token: 'number', foreground: '56ccf2' },
          { token: 'comment', foreground: '638071', fontStyle: 'italic' },
          { token: 'type', foreground: 'f5b942' },
          { token: 'identifier', foreground: 'eaf6ee' }
        ],
        colors: {
          'editor.background': '#08110d',
          'editor.foreground': '#eaf6ee',
          'editorLineNumber.foreground': '#4d6a5a',
          'editorLineNumber.activeForeground': '#7dff5a',
          'editor.lineHighlightBackground': '#0e1c16',
          'editor.selectionBackground': '#1f4a36',
          'editorCursor.foreground': '#7dff5a',
          'editorIndentGuide.background1': '#14261d',
          'editorGutter.background': '#08110d'
        }
      });
    } catch (e) { /* theme lỗi không đáng kể */ }
  }

  function buildFallback(host, opts) {
    var wrap = document.createElement('div');
    wrap.className = 'arena-fallback';
    var gutter = document.createElement('pre');
    gutter.className = 'arena-fallback-gutter';
    gutter.setAttribute('aria-hidden', 'true');
    var ta = document.createElement('textarea');
    ta.className = 'arena-fallback-textarea';
    ta.spellcheck = false;
    ta.autocomplete = 'off';
    ta.setAttribute('autocapitalize', 'off');
    ta.setAttribute('wrap', 'off');
    ta.setAttribute('aria-label', opts.ariaLabel || 'Trình soạn thảo code C++');
    ta.value = opts.value || '';
    if (opts.lines && opts.lines > 6) ta.rows = opts.lines;
    wrap.appendChild(gutter);
    wrap.appendChild(ta);
    host.appendChild(wrap);

    var changeCbs = [];
    var suppress = false;
    function refreshGutter() {
      var n = ta.value.split('\n').length;
      var out = [];
      for (var i = 1; i <= n; i++) out.push(i);
      gutter.textContent = out.join('\n');
      gutter.scrollTop = ta.scrollTop;
    }
    ta.addEventListener('scroll', function () { gutter.scrollTop = ta.scrollTop; });
    ta.addEventListener('input', function () {
      refreshGutter();
      if (suppress) return;
      changeCbs.forEach(function (cb) { try { cb(); } catch (e) { /* bỏ qua */ } });
    });
    ta.addEventListener('keydown', function (ev) {
      if (ev.key === 'Tab') {
        ev.preventDefault();
        var start = ta.selectionStart;
        var end = ta.selectionEnd;
        var val = ta.value;
        ta.value = val.slice(0, start) + '  ' + val.slice(end);
        ta.selectionStart = ta.selectionEnd = start + 2;
        if (!suppress) changeCbs.forEach(function (cb) { try { cb(); } catch (e) { /* bỏ qua */ } });
      }
    });
    refreshGutter();

    return {
      engine: 'basic',
      getValue: function () { return ta.value; },
      setValue: function (v) {
        suppress = true;
        ta.value = v == null ? '' : String(v);
        refreshGutter();
        suppress = false;
      },
      onChange: function (cb) { changeCbs.push(cb); },
      getCursor: function () {
        var pos = ta.value.slice(0, ta.selectionStart).split('\n');
        return { line: pos.length, column: pos[pos.length - 1].length + 1 };
      },
      getLineCount: function () { return ta.value.split('\n').length; },
      focus: function () { ta.focus(); },
      layout: function () {},
      jumpTo: function (line, col) {
        var lines = ta.value.split('\n');
        var target = Math.max(1, Math.min(line, lines.length));
        var offset = 0;
        for (var i = 0; i < target - 1; i++) offset += lines[i].length + 1;
        offset += Math.max(0, (col || 1) - 1);
        ta.focus();
        ta.setSelectionRange(offset, offset);
      },
      setReadOnly: function (ro) { ta.readOnly = !!ro; },
      dispose: function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }
    };
  }

  function buildMonaco(host, monaco, opts) {
    ensureTheme(monaco);
    var el = document.createElement('div');
    el.className = 'arena-monaco-host';
    host.appendChild(el);
    var model = monaco.editor.createModel(opts.value || '', 'cpp');
    var editor = monaco.editor.create(el, {
      model: model,
      theme: 'arena-dark',
      automaticLayout: true,
      fontSize: opts.fontSize || 14,
      fontFamily: "'JetBrains Mono', Consolas, 'Courier New', monospace",
      fontLigatures: false,
      lineHeight: 21,
      minimap: { enabled: false },
      lineNumbers: 'on',
      glyphMargin: false,
      folding: true,
      scrollBeyondLastLine: false,
      scrollBeyondLastColumn: 8,
      tabSize: 4,
      insertSpaces: true,
      wordWrap: 'on',
      readOnly: !!opts.readOnly,
      renderLineHighlight: 'line',
      padding: { top: 10, bottom: 10 },
      fixedOverflowWidgets: true,
      contextmenu: true,
      quickSuggestions: false,
      suggestOnTriggerCharacters: false,
      wordBasedSuggestions: 'off',
      occurrencesHighlight: 'off'
    });
    var changeCbs = [];
    var suppress = false;
    editor.onDidChangeModelContent(function () {
      if (suppress) return;
      changeCbs.forEach(function (cb) { try { cb(); } catch (e) { /* bỏ qua */ } });
    });
    function onResize() { layout(); }
    window.addEventListener('resize', onResize);
    var raf = null;
    function layout() {
      if (raf) window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(function () {
        raf = null;
        try {
          if (host.offsetWidth > 0 && host.offsetHeight > 0) editor.layout();
        } catch (e) { /* bỏ qua */ }
      });
    }
    return {
      engine: 'monaco',
      getValue: function () { return model.getValue(); },
      setValue: function (v) {
        suppress = true;
        model.setValue(v == null ? '' : String(v));
        suppress = false;
      },
      onChange: function (cb) { changeCbs.push(cb); },
      getCursor: function () {
        var pos = editor.getPosition() || { lineNumber: 1, column: 1 };
        return { line: pos.lineNumber, column: pos.column };
      },
      getLineCount: function () { return model.getLineCount(); },
      focus: function () { editor.focus(); },
      layout: layout,
      jumpTo: function (line, col) {
        var target = Math.max(1, Math.min(line, model.getLineCount()));
        editor.revealLineInCenter(target);
        editor.setPosition({ lineNumber: target, column: col || 1 });
        editor.focus();
      },
      setReadOnly: function (ro) { editor.updateOptions({ readOnly: !!ro }); },
      dispose: function () {
        window.removeEventListener('resize', onResize);
        try { editor.dispose(); model.dispose(); } catch (e) { /* bỏ qua */ }
        if (el.parentNode) el.parentNode.removeChild(el);
      }
    };
  }

  function create(host, opts) {
    opts = opts || {};
    return loadMonaco().then(function (monaco) {
      if (monaco) return buildMonaco(host, monaco, opts);
      return buildFallback(host, opts);
    });
  }

  return { load: loadMonaco, create: create };
})();
