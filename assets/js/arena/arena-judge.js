/* ==========================================================================
   CodeSkill · Đấu trường C++ — Client chấm bài thật
   Ưu tiên máy chủ cục bộ (/api/run, /api/judge với g++ thật).
   Khi trang chạy tĩnh không có server: tự chuyển sang API công khai Judge0 CE.
   Mọi yêu cầu được xếp hàng tuần tự để tránh khóa RUN_LOCK của server.
   ========================================================================== */
window.ArenaJudge = (function () {
  'use strict';

  var runtimeConfig = window.CODESKILL_CONFIG || {};
  var JUDGE0_API = runtimeConfig.judge0Url || 'https://ce.judge0.com';
  var provider = 'unknown';     // 'local' | 'judge0' | 'unknown'
  var detectPromise = null;
  var queue = Promise.resolve();

  function enqueue(task) {
    var run = queue.then(task, task);
    queue = run.then(function () {}, function () {});
    return run;
  }

  function sleep(ms) {
    return new Promise(function (resolve) { window.setTimeout(resolve, ms); });
  }

  function b64encodeUtf8(text) {
    var bytes = new TextEncoder().encode(text || '');
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function b64decodeUtf8(text) {
    if (!text) return '';
    try {
      var bin = atob(text);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder('utf-8').decode(bytes);
    } catch (e) { return ''; }
  }

  function detect() {
    if (detectPromise) return detectPromise;
    detectPromise = new Promise(function (resolve) {
      if (runtimeConfig.preferLocalRunner === false || !/^https?:$/i.test(window.location.protocol) || runtimeConfig.isRemoteStatic) {
        provider = 'judge0';
        resolve(provider);
        return;
      }
      var ctrl = window.AbortController ? new AbortController() : null;
      var timer = window.setTimeout(function () { if (ctrl) ctrl.abort(); provider = 'judge0'; resolve(provider); }, runtimeConfig.connectTimeoutMs || 3500);
      fetch('/api/health', { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (d) {
          window.clearTimeout(timer);
          if (d && d.ok && (d.judge === true || d.compiler)) { provider = 'local'; resolve('local'); }
          else { provider = 'judge0'; resolve('judge0'); }
        })
        .catch(function () {
          window.clearTimeout(timer);
          provider = 'judge0';
          resolve('judge0');
        });
    });
    return detectPromise;
  }

  function providerLabel() {
    if (provider === 'local') return 'Máy chủ cục bộ · g++ thật';
    if (provider === 'judge0') return 'API công khai Judge0 CE';
    return 'Đang kiểm tra máy chấm…';
  }

  function normalizeLocal(d) {
    d = d || {};
    if (d.compileOutput) d.compileOutput = d.compileOutput.replace(/\r\n/g, '\n');
    if (d.message) d.message = d.message.replace(/\r\n/g, '\n');
    return d;
  }

  /* ---------------- Chạy thử (một lần chạy, không chấm test) ---------------- */
  function runLocal(code, stdin, onPhase) {
    return fetch('/api/run?stream=1', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/x-ndjson' },
      body: JSON.stringify({ code: code, stdin: stdin || '' }),
      cache: 'no-store'
    }).then(function (res) {
      if (!res.ok) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          var err = new Error(data.message || ('Máy chủ trả về HTTP ' + res.status));
          err.statusCode = res.status;
          throw err;
        });
      }
      var ctype = (res.headers && res.headers.get('Content-Type')) || '';
      if (ctype.indexOf('ndjson') === -1 || !res.body || !res.body.getReader) {
        return res.json().then(function (data) {
          if (data && data.type === 'result') return normalizeLocal(data.result);
          if (data && data.result) return normalizeLocal(data.result);
          return normalizeLocal(data);
        });
      }
      var reader = res.body.getReader();
      var decoder = new TextDecoder('utf-8');
      var buf = '';
      var result = null;
      function handle(line) {
        line = line.trim();
        if (!line) return;
        var ev;
        try { ev = JSON.parse(line); } catch (e) { return; }
        if (ev.type === 'phase') { if (onPhase) onPhase(ev.phase); }
        else if (ev.type === 'result') { result = normalizeLocal(ev.result); }
      }
      function pump() {
        return reader.read().then(function (step) {
          if (step.done) {
            buf += decoder.decode();
            if (buf.trim()) handle(buf);
            if (!result) throw new Error('Máy chủ kết thúc mà không trả kết quả.');
            return result;
          }
          buf += decoder.decode(step.value, { stream: true });
          var idx;
          while ((idx = buf.indexOf('\n')) >= 0) {
            handle(buf.slice(0, idx));
            buf = buf.slice(idx + 1);
          }
          return pump();
        });
      }
      return pump();
    });
  }

  /* ---------------- Judge0 CE (dự phòng khi không có server cục bộ) ---------------- */
  function judge0SubmitWait(code, stdin) {
    var payload = {
      source_code: b64encodeUtf8(code),
      stdin: b64encodeUtf8(stdin || ''),
      language_id: 54,
      cpu_time_limit: 5,
      wall_time_limit: 10,
      memory_limit: 262144,
      compiler_options: '-std=c++17'
    };
    var headers = { 'Content-Type': 'application/json' };
    /* Never place Judge0/RapidAPI secrets in browser requests; configure proxy credentials server-side. */
    if (runtimeConfig.judge0Host) headers['X-RapidAPI-Host'] = runtimeConfig.judge0Host;
    return fetch(JUDGE0_API + '/submissions?base64_encoded=true', {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(payload)
    }).then(function (res) {
      if (res.status === 429) throw new Error('API công khai Judge0 đang giới hạn lượt chạy (HTTP 429).');
      return res.json().catch(function () { throw new Error('Judge0 không trả JSON hợp lệ (HTTP ' + res.status + ').'); });
    }).then(function (created) {
      if (!created || !created.token) throw new Error((created && (created.error || created.message)) || 'Judge0 không cấp token.');
      var token = created.token;
      var deadline = Date.now() + 45000;
      function poll() {
        return fetch(JUDGE0_API + '/submissions/' + token + '?base64_encoded=true&fields=status,stdout,stderr,compile_output,message,time,exit_code', { cache: 'no-store' })
          .then(function (res) {
            if (res.status === 429) throw new Error('API công khai Judge0 đang giới hạn lượt chạy (HTTP 429).');
            return res.json().catch(function () { throw new Error('Judge0 trả dữ liệu không hợp lệ.'); });
          })
          .then(function (d) {
            var sid = d && d.status && d.status.id;
            if (sid === 1 || sid === 2) {
              if (Date.now() > deadline) throw new Error('Judge0 quá thời gian chờ.');
              return sleep(650).then(poll);
            }
            return d;
          });
      }
      return poll();
    });
  }

  function mapJudge0(d, startedAt) {
    var st = (d && d.status) || {};
    var sid = st.id;
    var desc = st.description || 'Lỗi không xác định';
    var stdout = b64decodeUtf8(d && d.stdout).replace(/\r\n/g, '\n');
    var stderr = b64decodeUtf8(d && d.stderr).replace(/\r\n/g, '\n');
    var compileOut = b64decodeUtf8(d && d.compile_output).replace(/\r\n/g, '\n');
    var out = { runMs: d && d.time ? Math.round(parseFloat(d.time) * 1000) : Math.round(performance.now() - startedAt), memory: Number(d && d.memory) || 0, exitCode: d && d.exit_code };
    if (sid === 3) { out.status = 'success'; out.stdout = stdout; out.stderr = stderr; return out; }
    if (sid === 5) { out.status = 'timeout'; out.stdout = stdout; out.stderr = stderr; out.message = 'Vượt quá giới hạn thời gian 5 giây.'; return out; }
    if (sid === 6) { out.status = 'compile_error'; out.message = compileOut || desc; out.compileOutput = compileOut || desc; return out; }
    if (/memory limit|memory exceeded/i.test(desc)) { out.status = 'memory_limit_exceeded'; out.message = desc; return out; }
    if (sid >= 7 && sid <= 12) { out.status = 'runtime_error'; out.stdout = stdout; out.stderr = stderr; out.message = stderr || desc; return out; }
    out.status = 'error'; out.message = desc; return out;
  }

  function runJudge0(code, stdin) {
    var startedAt = performance.now();
    return judge0SubmitWait(code, stdin).then(function (d) { return mapJudge0(d, startedAt); });
  }

  function runNow(code, stdin, onPhase) {
    return detect().then(function (p) {
      if (p === 'local') {
        if (onPhase) onPhase('compiling');
        return runLocal(code, stdin, onPhase);
      }
      if (onPhase) onPhase('running');
      return runJudge0(code, stdin);
    });
  }

  /* ---------------- Chấm bộ test ---------------- */
  function localJudge(code, tests, opts) {
    var attempt = 0;
    function call() {
      attempt += 1;
      return fetch('/api/judge/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: code, language: (opts && opts.language) || 'cpp', userId: opts && opts.userId, scope: opts && opts.scope, problemId: opts && opts.problemId, problemXp: opts && opts.problemXp, includeHidden: !!(opts && opts.includeHidden), matchMode: (opts && opts.matchMode) || 'token_trim', tests: tests.map(function (t, i) { return { id: t.id || String(i + 1), input: t.input || '', expectedOutput: t.output || '', isHidden: !!(t.isHidden || t.hidden || t.sample === false) }; }) }),
        cache: 'no-store'
      }).then(function (res) {
        if (res.status === 429 && attempt <= 8) {
          return sleep(350 + attempt * 250).then(call);
        }
        return res.json().catch(function () { return {}; }).then(function (d) {
          if (!res.ok) {
            return { verdict: d.verdict === 'unavailable' ? 'unavailable' : 'error', message: d.message || ('HTTP ' + res.status), total: tests.length, passed: 0, failed: tests.length, tests: [] };
          }
          var map = { AC: 'accepted', WA: 'wrong_answer', CE: 'compilation_error', TLE: 'time_limit_exceeded', MLE: 'memory_limit_exceeded', RE: 'runtime_error', UNAVAILABLE: 'unavailable' };
          return { verdict: map[d.overallStatus || d.status] || 'error', total: d.totalCount || tests.length,
            passed: d.passedCount || 0, failed: Math.max(0, (d.totalCount || tests.length) - (d.passedCount || 0)),
            overallStatus: d.overallStatus || d.status, score: d.score, submission_id: d.submission_id, createdAt: d.createdAt,
            xpAwarded: d.xpAwarded || 0, savedToAccount: !!d.savedToAccount,
            maxTime: d.maxTime, maxMemory: d.maxMemory,
            compileOutput: d.compileOutput || '', durationMs: 0,
            tests: (d.results || []).map(function (r, i) { return { index: i, id: r.id, isHidden: r.isHidden, passed: !!r.passed,
              status: map[r.status] || r.status, stdout: r.actualOutput || '', stderr: r.stderr || '', compileOutput: r.compileOutput || '', exitCode: r.exitCode, runMs: Math.round((r.time || 0) * 1000), memory: r.memory || 0 }; }) };
        });
      });
    }
    return call();
  }

  function judge0Judge(code, tests) {
    var results = [];
    var passed = 0;
    var verdict = null;
    var compileOut = '';
    var idx = 0;
    function step() {
      if (idx >= tests.length) return Promise.resolve(null);
      if (verdict === 'compilation_error' || verdict === 'time_limit_exceeded' || verdict === 'memory_limit_exceeded' || verdict === 'runtime_error' || verdict === 'unavailable') {
        return Promise.resolve(null);
      }
      var i = idx;
      var tc = tests[i];
      return runJudge0(code, tc.input || '').then(function (r) {
        var ok = false;
        var tv = r.status;
        if (r.status === 'success') {
          ok = window.CodeskillArena.normText(r.stdout) === window.CodeskillArena.normText(tc.output);
          tv = ok ? 'accepted' : 'wrong_answer';
        } else if (r.status === 'timeout') { tv = 'time_limit_exceeded'; }
        else if (r.status === 'memory_limit_exceeded') { tv = 'memory_limit_exceeded'; }
        else if (r.status === 'runtime_error') { tv = 'runtime_error'; }
        else if (r.status === 'compile_error') { tv = 'compilation_error'; compileOut = r.compileOutput || r.message || ''; }
        else { tv = 'unavailable'; }
        results.push({ index: i, passed: ok, status: tv, stdout: r.stdout || '', stderr: r.stderr || '', runMs: r.runMs || 0, message: r.message || '' });
        if (ok) passed += 1;
        else if (!verdict) verdict = tv;
        if (tv === 'compilation_error' || tv === 'unavailable') return null;
        idx += 1;
        return step();
      });
    }
    return step().then(function () {
      return {
        verdict: verdict || 'accepted', total: tests.length, passed: passed, failed: tests.length - passed,
        skipped: tests.length - results.length, compileOutput: compileOut, tests: results, durationMs: 0
      };
    });
  }

  function judge(code, tests, opts) {
    opts = opts || {};
    var cleanTests = (tests || []).map(function (t) { return { id: t.id, input: t.input || '', output: t.output || t.expectedOutput || '', isHidden: !!(t.isHidden || t.hidden || t.sample === false) }; });
    if (!cleanTests.length) {
      return Promise.resolve({ verdict: 'error', message: 'Không có test nào để chấm.', total: 0, passed: 0, failed: 0, tests: [] });
    }
    return enqueue(function () {
      return detect().then(function (p) {
        if (p === 'local') return localJudge(code, cleanTests, opts);
        return judge0Judge(code, cleanTests);
      }).catch(function (err) {
        var msg = (err && err.message) || 'Không kết nối được máy chấm.';
        if (/failed to fetch|networkerror|load failed/i.test(msg)) {
          msg = (runtimeConfig && typeof runtimeConfig.backendHint === 'function')
            ? runtimeConfig.backendHint()
            : ('Lỗi mạng khi gọi máy chấm (' + (provider === 'local' ? '/api/judge/submit tại ' + window.location.origin : JUDGE0_API) + '). Hãy đảm bảo server/server.py đang chạy và tải lại trang.');
        }
        return { verdict: 'unavailable', message: msg, total: cleanTests.length, passed: 0, failed: cleanTests.length, tests: [] };
      });
    });
  }

  function run(code, stdin, opts) {
    opts = opts || {};
    return enqueue(function () {
      return runNow(code, stdin || '', opts.onPhase);
    });
  }

  return {
    detect: detect,
    provider: function () { return provider; },
    providerLabel: providerLabel,
    run: run,
    judge: judge
  };
})();
