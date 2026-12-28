/* ==========================================================================
   CodeSkill · CSE122 — Engine Ngân hàng Bài tập & Chấm test trực tiếp
   Lưu trạng thái nộp bài + code nháp theo tài khoản đang đăng nhập (localStorage)
   ========================================================================== */

(() => {
  const session = window.AuthService && AuthService.getSession();
  const USER = (session && session.user) ? session.user : { user_id: "guest", identity: "guest", name: "Khách", role: "guest" };
  const IS_GUEST = !USER || USER.role === "guest" || !USER.user_id || USER.user_id === "guest";
  const ROLE_LABELS = window.CSValidation ? CSValidation.ROLE_LABELS : {};
  const RAW_CPP = window.CODESKILL_CPP_PROBLEMS || [];
  const PROBLEMS = RAW_CPP.length
    ? RAW_CPP.map((p, idx) => {
        const allTests = Array.isArray(p.tests) ? p.tests : [];
        const samples = allTests.filter((t) => t.sample).map((t) => ({
          input: t.input || "",
          output: t.output || "",
          args: [t.input || ""],
          expected: (t.output || "").trim(),
          note: ""
        }));
        const hiddenTests = allTests.filter((t) => !t.sample).map((t) => ({
          input: t.input || "",
          output: t.output || "",
          args: [t.input || ""],
          expected: (t.output || "").trim()
        }));
        return {
          id: p.id || `cpp_${idx + 1}`,
          code: p.code || `CPP-${String(idx + 1).padStart(2, "0")}`,
          title: p.title || "Bài tập C++",
          difficulty: p.difficulty || "Dễ",
          topic: p.topic || "Nhập xuất & Toán tử",
          xp: p.xp || 20,
          summary: p.summary || "",
          statement: p.description || "",
          story: p.description || p.summary || "Đọc dữ liệu đầu vào và in kết quả theo yêu cầu.",
          input: p.input || "",
          output: p.output || "",
          constraints: p.constraints || [],
          timeLimit: Number(p.time_limit || p.timeLimit || 1),
          memoryLimit: Number(p.memory_limit || p.memoryLimit || 256),
          hints: p.hints || [],
          samples: samples.length ? samples : allTests.slice(0, 2).map((t) => ({ input: t.input || "", output: t.output || "", args: [t.input || ""], expected: (t.output || "").trim(), note: "" })),
          hiddenTests,
          rawTests: allTests,
          starterJS: p.starter || "#include <iostream>\nusing namespace std;\n\nint main() {\n\n    return 0;\n}\n",
          solutionJS: p.solution || "",
          solutionPy: p.explanation || "Xem lời giải C++17 ở tab bên cạnh.",
          fnName: "main"
        };
      })
    : (window.CODESKILL_BAITAP_DATA || []);
  const SUB_PREFIX = "codeskill_submissions_v2_";
  const USER_KEY_PART = String(USER.user_id || USER.identity || "guest").trim().toLowerCase();

  const $ = (id) => document.getElementById(id);

  /* ---------- Shell CodeSkill: header, đăng xuất, menu mobile, toast ---------- */
  function initialsOf(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "?";
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  if ($("userName")) $("userName").textContent = USER.name;
  if ($("userRole")) $("userRole").textContent = ROLE_LABELS[USER.role] || USER.role;
  if ($("userInitials")) $("userInitials").textContent = initialsOf(USER.name);
  if ($("userChip")) $("userChip").title = USER.identity + " · " + (ROLE_LABELS[USER.role] || USER.role);

  if ($("logoutBtn")) {
    $("logoutBtn").addEventListener("click", () => {
      const go = () => window.location.replace("login.html");
      if (window.AuthService) Promise.resolve(AuthService.logout()).then(go, go);
      else go();
    });
  }

  const headEl = $("homeHead");
  function onHeadScroll() {
    if (headEl) headEl.classList.toggle("scrolled", window.scrollY > 8);
  }
  onHeadScroll();
  window.addEventListener("scroll", onHeadScroll, { passive: true });

  const burgerEl = $("navBurger");
  const navEl = $("homeNav");
  if (burgerEl && navEl) {
    burgerEl.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const open = !navEl.classList.contains("open");
      navEl.classList.toggle("open", open);
      burgerEl.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (ev) => {
      if (!navEl.classList.contains("open")) return;
      if (ev.target.closest("#homeNav") || ev.target.closest("#navBurger")) return;
      navEl.classList.remove("open");
      burgerEl.setAttribute("aria-expanded", "false");
    });
  }

  const toastEl = $("toast");
  const toastText = $("toastText");
  let toastTimer = 0;
  let toastHideTimer = 0;
  function toast(message, isError) {
    if (!toastEl) return;
    window.clearTimeout(toastTimer);
    window.clearTimeout(toastHideTimer);
    toastEl.classList.remove("is-leaving");
    toastEl.classList.toggle("is-error", !!isError);
    toastText.textContent = message;
    toastEl.hidden = false;
    toastTimer = window.setTimeout(() => {
      toastEl.classList.add("is-leaving");
      toastHideTimer = window.setTimeout(() => {
        toastEl.hidden = true;
        toastEl.classList.remove("is-leaving", "is-error");
      }, 230);
    }, 2600);
  }

  function getSubKey() {
    return SUB_PREFIX + USER_KEY_PART;
  }

  function loadSubs() {
    try {
      return JSON.parse(localStorage.getItem(getSubKey())) || {};
    } catch (_) {
      return {};
    }
  }

  function saveSubs(subs) {
    localStorage.setItem(getSubKey(), JSON.stringify(subs));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function formatVal(v) {
    return JSON.stringify(v);
  }

  function deepEqual(a, b) {
    return JSON.stringify(a) === JSON.stringify(b);
  }

  function launchConfetti() {
    const canvas = $("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#7dff5a", "#2ee6a6", "#f5b942", "#56ccf2", "#ffffff"];
    const pieces = Array.from({ length: 85 }, () => ({
      x: canvas.width * 0.5 + (Math.random() - 0.5) * 260,
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 10 - 3,
      size: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 12
    }));

    let frames = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.27;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      });
      frames += 1;
      if (frames < 110) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    tick();
  }

  const state = {
    diffFilter: "Tất cả",
    topicFilter: "Tất cả",
    search: "",
    activeProblem: null,
    activeTab: "desc",   // desc | hints | solution
    editorLang: "js",    // js | py
    solLang: "js"
  };

  function updateUserBadge() {
    const roleLabel = ROLE_LABELS[USER.role] || USER.role;
    $("bt-account-label").textContent = `${USER.name} (${roleLabel})`;
  }

  function updateSummaryStats() {
    const subs = loadSubs();
    const solved = PROBLEMS.filter((p) => subs[p.id]?.status === "done");
    const xp = solved.reduce((sum, p) => sum + p.xp, 0);
    const pct = Math.round((solved.length / PROBLEMS.length) * 100);

    $("stat-solved").textContent = `${solved.length}/${PROBLEMS.length}`;
    $("stat-xp").textContent = xp;
    $("bt-progress-text").textContent = `Tiến độ tài khoản: ${solved.length} / ${PROBLEMS.length} bài (${pct}%)`;
    $("bt-progress-fill").style.width = `${pct}%`;
  }

  function getStatusMeta(probId) {
    const rec = loadSubs()[probId];
    if (!rec || !rec.status) return { cls: "cs-status-todo", text: "CHƯA LÀM" };
    if (rec.status === "done") return { cls: "cs-status-done", text: "✓ ĐÃ ĐẠT" };
    return { cls: "cs-status-tried", text: "ĐÃ THỬ" };
  }

  function diffClass(d) {
    if (d === "Dễ") return "cs-chip-easy";
    if (d === "Khó") return "cs-chip-hard";
    return "cs-chip-medium";
  }

  function renderGrid() {
    const grid = $("bt-grid");
    const q = state.search.trim().toLowerCase();
    const filtered = PROBLEMS.filter((p) => {
      if (state.diffFilter !== "Tất cả" && p.difficulty !== state.diffFilter) return false;
      if (state.topicFilter !== "Tất cả" && p.topic !== state.topicFilter) return false;
      if (q && !(`${p.title} ${p.summary} ${p.topic}`.toLowerCase().includes(q))) return false;
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="cs-card bt-empty">Không tìm thấy bài tập khớp bộ lọc. Thử xóa bộ lọc nhé!</div>`;
      return;
    }

    grid.innerHTML = filtered.map((p) => {
      const st = getStatusMeta(p.id);
      return `
        <article class="cs-card cs-card-interactive bt-card" data-open-id="${p.id}">
          <div>
            <div class="bt-card-top">
              <div>
                <div class="bt-num">${p.code} · ${escapeHtml(p.topic)}</div>
                <h3 class="bt-title">${escapeHtml(p.title)}</h3>
              </div>
              <span class="cs-chip ${diffClass(p.difficulty)}">${p.difficulty}</span>
            </div>
            <p class="bt-desc">${escapeHtml(p.summary)}</p>
          </div>
          <div>
            <div class="bt-tags bt-card-tags">
              <span class="cs-chip">${p.samples.length} test mẫu</span>
              <span class="cs-chip">+${p.xp} XP</span>
              <span class="cs-chip cs-chip-lang">JS / Python</span>
            </div>
            <div class="bt-card-foot">
              <span class="cs-status ${st.cls}">${st.text}</span>
              <span class="bt-open">Mở bài →</span>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-open-id]").forEach((el) => {
      el.addEventListener("click", () => openProblem(el.dataset.openId));
    });
  }

  function updateLineNumbers() {
    const lines = $("bt-code-input").value.split("\n").length;
    $("bt-gutter").textContent = Array.from({ length: Math.max(1, lines) }, (_, i) => i + 1).join("\n");
  }

  function openProblem(id) {
    const prob = PROBLEMS.find((p) => p.id === id);
    if (!prob) return;
    state.activeProblem = prob;
    state.activeTab = "desc";
    state.editorLang = "js";

    $("view-list").classList.add("hidden");
    $("view-workspace").classList.remove("hidden");

    $("ws-code").textContent = `${prob.code} · ${prob.topic}`;
    $("ws-title").textContent = prob.title;
    $("ws-xp").textContent = `+${prob.xp} XP`;
    const dEl = $("ws-diff");
    dEl.textContent = prob.difficulty;
    dEl.className = "cs-chip " + diffClass(prob.difficulty);

    updateWorkspaceStatusBadge();
    renderLeftTab();

    $("btn-lang-js").classList.add("active");
    $("btn-lang-py").classList.remove("active");
    $("ws-lang-note").textContent = "Biên dịch & chấm trực tiếp bằng g++ (C++17) qua máy chủ cục bộ";
    $("btn-run-sample").disabled = false;
    $("btn-submit").disabled = false;

    const subs = loadSubs();
    const draft = subs[prob.id]?.draftJS;
    $("bt-code-input").value = draft !== undefined ? draft : prob.starterJS;
    updateLineNumbers();
    $("bt-results").innerHTML = `<div class="bt-results-hint">Nhấn <strong>Chạy test mẫu</strong> để kiểm tra nhanh, hoặc <strong>Nộp bài</strong> để chấm toàn bộ test mẫu + test ẩn.</div>`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateWorkspaceStatusBadge() {
    if (!state.activeProblem) return;
    const st = getStatusMeta(state.activeProblem.id);
    const el = $("ws-status");
    el.className = "cs-status " + st.cls;
    el.textContent = st.text;
  }

  function renderLeftTab() {
    const p = state.activeProblem;
    if (!p) return;

    document.querySelectorAll("[data-ws-tab]").forEach((b) => {
      b.classList.toggle("active", b.dataset.wsTab === state.activeTab);
    });

    const box = $("ws-tab-content");
    if (state.activeTab === "desc") {
      box.innerHTML = `
        <p class="bt-story">${escapeHtml(p.story).replace(/`([^`]+)`/g, '<code class="bt-code">$1</code>').replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")}</p>
        <h4 class="bt-h4">Ràng buộc</h4>
        <ul class="bt-constraints">
          ${p.constraints.map((c) => `<li>${escapeHtml(c).replace(/`([^`]+)`/g, '<code class="bt-code">$1</code>')}</li>`).join("")}
        </ul>
        <p class="bt-resource-limits">C++17 / Python 3 · Time limit: ${p.timeLimit}s · Memory limit: ${p.memoryLimit} MB</p>
        <h4 class="bt-h4">Bộ test mẫu</h4>
        ${p.samples.map((s, idx) => `
          <div class="bt-sample-card">
            <div class="bt-sample-row">
              <span class="bt-sample-label">Test mẫu #${idx + 1}</span>
              <span class="bt-sample-note">${escapeHtml(s.note || "")}</span>
            </div>
            <div><span class="bt-sample-key">Input:</span><pre class="bt-sample-value">${escapeHtml(s.input)}</pre></div>
            <div><span class="bt-sample-key">Output:</span><pre class="bt-sample-value bt-sample-out">${escapeHtml(s.output)}</pre></div>
          </div>
        `).join("")}
      `;
    } else if (state.activeTab === "hints") {
      box.innerHTML = `
        <p class="bt-hints-intro">Bí ý tưởng? Mở từng gợi ý để giữ trọn cảm giác tự giải được bài:</p>
        ${p.hints.map((h, i) => `
          <details class="bt-sample-card bt-hint">
            <summary class="bt-hint-summary">💡 Gợi ý bước ${i + 1}</summary>
            <div class="bt-hint-body">
              ${escapeHtml(h).replace(/`([^`]+)`/g, '<code class="bt-code">$1</code>')}
            </div>
          </details>
        `).join("")}
      `;
    } else {
      const solCode = state.solLang === "js" ? p.solutionJS : (p.solutionPy || p.solutionPY || "");
      box.innerHTML = `
        <div class="bt-sol-head">
          <div class="cs-filter-group">
            <button class="cs-pill-btn ${state.solLang === "js" ? "active" : ""}" id="sol-js">Code C++17</button>
            <button class="cs-pill-btn ${state.solLang === "py" ? "active" : ""}" id="sol-py">Giải thích</button>
          </div>
          <button class="cs-btn cs-btn-sm cs-btn-ghost" id="btn-copy-sol">Sao chép</button>
        </div>
        <pre class="cs-code-box bt-sol-pre">${escapeHtml(solCode)}</pre>
        <p class="bt-sol-note">Mẹo: Hãy đọc hiểu luồng xử lý rồi tự gõ lại thay vì chỉ copy — bạn sẽ nhớ lâu gấp 3 lần!</p>
      `;
      $("sol-js").addEventListener("click", () => { state.solLang = "js"; renderLeftTab(); });
      $("sol-py").addEventListener("click", () => { state.solLang = "py"; renderLeftTab(); });
      $("btn-copy-sol").addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(solCode).then(
            () => toast("Đã sao chép lời giải vào clipboard."),
            () => toast("Trình duyệt không cho phép sao chép tự động.", true)
          );
        } else {
          toast("Trình duyệt không hỗ trợ sao chép tự động.", true);
        }
        $("btn-copy-sol").textContent = "✓ Đã chép";
        setTimeout(() => { if ($("btn-copy-sol")) $("btn-copy-sol").textContent = "Sao chép"; }, 1400);
      });
    }
  }

  function runTests(includeHidden) {
    const p = state.activeProblem;
    if (!p || state.editorLang !== "js") return;
    const code = $("bt-code-input").value;

    // Auto-save draft scoped to current account/guest
    const subs = loadSubs();
    subs[p.id] = subs[p.id] || {};
    subs[p.id].draftJS = code;
    saveSubs(subs);

    if (includeHidden && IS_GUEST) {
      if (window.CSDraftVault) {
        window.CSDraftVault.stashPendingReturn("assignment", p.id, code);
      }
      toast("Vui lòng đăng nhập để nộp bài và lưu điểm XP (code của bạn đã được giữ nguyên).", true);
      $("bt-results").innerHTML = `
        <div class="bt-test-row fail">
          <div class="bt-test-head"><span class="bt-test-status is-fail">Yêu cầu đăng nhập để nộp bài</span></div>
          <p style="margin:6px 0 10px;">Khách có thể chạy thử test mẫu, nhưng cần đăng nhập tài khoản Sinh viên/Giảng viên để nộp bài chấm test ẩn và lưu XP. Code của bạn đã được bảo toàn.</p>
          <button type="button" class="cs-btn cs-btn-primary cs-btn-sm" id="btLoginToSubmit">Đăng nhập &amp; tiếp tục nộp bài →</button>
        </div>
      `;
      if ($("btLoginToSubmit")) {
        $("btLoginToSubmit").addEventListener("click", () => {
          if (window.CSDraftVault) window.CSDraftVault.stashPendingReturn("assignment", p.id, $("bt-code-input").value);
          if (window.AuthService) AuthService.redirectToLogin("bai-tap.html");
          else window.location.href = "login.html?next=bai-tap.html";
        });
      }
      return;
    }

    const tests = p.samples.map((t) => ({ ...t, isHidden: false }));
    if (!window.ArenaJudge || typeof window.ArenaJudge.judge !== "function") {
      $("bt-results").innerHTML = `
        <div class="bt-test-row fail">
          <div class="bt-test-head"><span class="bt-test-status is-fail">Chưa sẵn sàng máy chấm C++</span></div>
          <div>Không tìm thấy <code>ArenaJudge</code>. Hãy khởi động server biên dịch g++ (<code>server/server.py</code>) để chấm bài thật.</div>
        </div>
      `;
      return;
    }

    $("bt-results").innerHTML = `<div class="bt-quick-summary">Đang biên dịch &amp; chấm C++17 (${tests.length} test)…</div>`;
    $("btn-run-sample").disabled = true;
    $("btn-submit").disabled = true;

    window.ArenaJudge.judge(code, tests, { problemId: p.id, problemXp: p.xp, scope: 'assignment', includeHidden: !!includeHidden, matchMode: 'token_trim' }).then((res) => {
      $("btn-run-sample").disabled = false;
      $("btn-submit").disabled = false;
      res = res || {};

      if (res.verdict === "compilation_error") {
        $("bt-results").innerHTML = `
          <div class="bt-test-row fail">
            <div class="bt-test-head"><span class="bt-test-status is-fail">Lỗi biên dịch C++</span></div>
            <pre class="bt-runtime-err" style="white-space:pre-wrap;margin:6px 0 0">${escapeHtml(res.compileOutput || res.message || "Không biên dịch được.")}</pre>
          </div>
        `;
        return;
      }

      if (res.verdict === "unavailable" || res.verdict === "error") {
        const hint = (window.CODESKILL_CONFIG && typeof window.CODESKILL_CONFIG.backendHint === "function")
          ? window.CODESKILL_CONFIG.backendHint()
          : "Hãy kiểm tra backend server/server.py đang chạy.";
        $("bt-results").innerHTML = `
          <div class="bt-test-row fail">
            <div class="bt-test-head"><span class="bt-test-status is-fail">Không kết nối được máy chấm g++</span></div>
            <div>${escapeHtml(res.message || hint)}</div>
          </div>
        `;
        return;
      }

      const testResults = res.tests || [];
      let passed = 0;
      const rows = testResults.map((tr, i) => {
        const isHidden = i >= p.samples.length;
        const ok = !!tr.passed;
        if (ok) passed += 1;
        const t = tests[i] || {};
        const rcMeta = tr.exitCode !== undefined && tr.exitCode !== null ? ` · exit ${tr.exitCode}` : "";
        return `
          <div class="bt-test-row ${ok ? "pass" : "fail"}">
            <div class="bt-test-head">
              <span class="bt-test-status ${ok ? "is-pass" : "is-fail"}">
                ${ok ? "✓ PASS" : "✕ FAIL"} · ${isHidden ? `Test ẩn #${i - p.samples.length + 1}` : `Test mẫu #${i + 1}`}
              </span>
              <span class="bt-test-time">${tr.runMs || 0} ms${rcMeta}</span>
            </div>
            ${isHidden
              ? `<div class="bt-test-note">${ok ? "Đã vượt qua test ẩn." : "Test ẩn chưa đạt."}</div>`
              : tr.status === "runtime_error" || tr.status === "time_limit_exceeded"
              ? `
                  <div class="bt-runtime-err">${escapeHtml(tr.status === "time_limit_exceeded" ? "Chạy quá thời gian (TLE)" : "Lỗi khi chạy (Runtime Error)")}</div>
                  ${tr.stdout ? `<div><span class="bt-test-line">stdout:</span> <pre class="bt-runtime-err" style="display:inline;margin:0">${escapeHtml(tr.stdout)}</pre></div>` : ""}
                  ${tr.stderr || tr.message ? `<div><span class="bt-test-line">stderr:</span> <strong class="bt-test-actual is-fail">${escapeHtml(tr.stderr || tr.message)}</strong></div>` : ""}
                `
              : `
                  <div><span class="bt-test-line">Mong đợi:</span> ${escapeHtml((t.output || t.expected || "").trim())}</div>
                  <div><span class="bt-test-line">Thực tế (stdout):</span> <strong class="bt-test-actual ${ok ? "is-pass" : "is-fail"}">${escapeHtml((tr.stdout || "").trim() || "(trống)")}</strong></div>
                  ${tr.stderr ? `<div><span class="bt-test-line">stderr:</span> <span class="bt-runtime-err">${escapeHtml(tr.stderr.trim())}</span></div>` : ""}
                `
            }
          </div>
        `;
      });

      const totalCount = Number(res.total) || tests.length;
      const allPassed = passed === totalCount && totalCount > 0;
      const header = includeHidden
        ? `<div class="bt-test-row bt-summary-row ${allPassed ? "pass" : "fail"}">
            <strong class="bt-summary-text ${allPassed ? "is-pass" : "is-fail"}">
            ${allPassed ? `🎉 XUẤT SẮC! Đạt ${passed}/${totalCount} test — Nhận +${p.xp} XP!` : `Đạt ${passed}/${totalCount} test. Kiểm tra lại các case lỗi bên dưới nhé!`}
            </strong>
          </div>`
        : `<div class="bt-quick-summary">Kết quả chạy thử test mẫu: <strong>${passed}/${totalCount}</strong></div>`;

      $("bt-results").innerHTML = header + rows.join("");

      if (includeHidden) {
        const s2 = loadSubs();
        s2[p.id] = s2[p.id] || {};
        s2[p.id].submissions = Array.isArray(s2[p.id].submissions) ? s2[p.id].submissions : [];
        s2[p.id].submissions.unshift({
          submission_id: res.submission_id || `local-${Date.now()}`,
          problemId: p.id,
          language: 'cpp',
          code,
          status: res.overallStatus || res.verdict || 'error',
          score: Number.isFinite(Number(res.score)) ? Number(res.score) : (totalCount ? 100 * passed / totalCount : 0),
          passedCount: passed,
          totalCount,
          createdAt: res.createdAt || Date.now()
        });
        s2[p.id].submissions = s2[p.id].submissions.slice(0, 50);
        if (allPassed) {
          s2[p.id].status = "done";
          launchConfetti();
        } else if (s2[p.id].status !== "done") {
          s2[p.id].status = "tried";
        }
        saveSubs(s2);
        updateWorkspaceStatusBadge();
        updateSummaryStats();
      }
    });
  }

  function syncProgressFromBackend() {
    if (IS_GUEST) return Promise.resolve();
    if (window.AuthService && typeof window.AuthService.hasBackend === "function" && !window.AuthService.hasBackend()) {
      return Promise.resolve();
    }
    return fetch("/api/progress/me", { cache: "no-store", credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !data.ok) return;
        const subs = loadSubs();
        const serverSubs = Array.isArray(data.submissions) ? data.submissions : [];
        const solvedSet = new Set((data.progress && data.progress.solvedIds) || []);
        serverSubs.forEach((row) => {
          if (row.scope !== "assignment" || !row.problem_id) return;
          subs[row.problem_id] = subs[row.problem_id] || {};
          if (row.status === "AC" || solvedSet.has(row.problem_id)) {
            subs[row.problem_id].status = "done";
          } else if (subs[row.problem_id].status !== "done") {
            subs[row.problem_id].status = "tried";
          }
        });
        saveSubs(subs);
        updateSummaryStats();
        renderGrid();
      })
      .catch(() => {});
  }

  function init() {
    window.CSBeforeLoginStash = () => {
      if (state.activeProblem && state.editorLang === "js" && window.CSDraftVault) {
        window.CSDraftVault.stashPendingReturn("assignment", state.activeProblem.id, $("bt-code-input").value);
      }
    };

    updateUserBadge();
    updateSummaryStats();
    renderGrid();

    const pending = window.CSDraftVault && window.CSDraftVault.consumePendingReturn("assignment");
    if (pending && pending.problemId) {
      openProblem(pending.problemId);
      if (typeof pending.code === "string") {
        $("bt-code-input").value = pending.code;
        updateLineNumbers();
        const subs = loadSubs();
        subs[pending.problemId] = subs[pending.problemId] || {};
        subs[pending.problemId].draftJS = pending.code;
        saveSubs(subs);
        toast("Đã khôi phục bài code bạn đang viết trước khi đăng nhập.");
      }
    }

    syncProgressFromBackend();

    // Difficulty filters
    document.querySelectorAll("[data-diff]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.diffFilter = btn.dataset.diff;
        document.querySelectorAll("[data-diff]").forEach((b) => b.classList.toggle("active", b === btn));
        renderGrid();
      });
    });

    // Topic filters
    document.querySelectorAll("[data-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.topicFilter = btn.dataset.topic;
        document.querySelectorAll("[data-topic]").forEach((b) => b.classList.toggle("active", b === btn));
        renderGrid();
      });
    });

    $("bt-search").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderGrid();
    });

    // Back to list
    $("btn-back-list").addEventListener("click", () => {
      $("view-workspace").classList.add("hidden");
      $("view-list").classList.remove("hidden");
      updateSummaryStats();
      renderGrid();
    });

    // Left tabs
    document.querySelectorAll("[data-ws-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.dataset.wsTab;
        renderLeftTab();
      });
    });

    // Editor language switch
    $("btn-lang-js").addEventListener("click", () => {
      if (!state.activeProblem) return;
      state.editorLang = "js";
      $("btn-lang-js").classList.add("active");
      $("btn-lang-py").classList.remove("active");
      $("ws-lang-note").textContent = "Biên dịch & chấm trực tiếp bằng g++ (C++17) qua máy chủ cục bộ";
      $("btn-run-sample").disabled = false;
      $("btn-submit").disabled = false;
      const draft = loadSubs()[state.activeProblem.id]?.draftJS;
      $("bt-code-input").value = draft !== undefined ? draft : state.activeProblem.starterJS;
      updateLineNumbers();
    });

    $("btn-lang-py").addEventListener("click", () => {
      if (!state.activeProblem) return;
      state.editorLang = "py";
      $("btn-lang-py").classList.add("active");
      $("btn-lang-js").classList.remove("active");
      $("ws-lang-note").textContent = "Ghi chú thuật toán C++ (chuyển sang tab C++17 để biên dịch & chấm bài)";
      $("btn-run-sample").disabled = true;
      $("btn-submit").disabled = true;
      $("bt-code-input").value = state.activeProblem.starterPY;
      updateLineNumbers();
    });

    $("bt-code-input").addEventListener("input", () => {
      updateLineNumbers();
      if (state.activeProblem && state.editorLang === "js") {
        const subs = loadSubs();
        subs[state.activeProblem.id] = subs[state.activeProblem.id] || {};
        subs[state.activeProblem.id].draftJS = $("bt-code-input").value;
        saveSubs(subs);
      }
    });

    $("btn-reset-code").addEventListener("click", () => {
      if (!state.activeProblem) return;
      $("bt-code-input").value = state.editorLang === "js" ? state.activeProblem.starterJS : state.activeProblem.starterPY;
      updateLineNumbers();
    });

    $("btn-run-sample").addEventListener("click", () => runTests(false));
    $("btn-submit").addEventListener("click", () => runTests(true));
  }

  document.addEventListener("DOMContentLoaded", init);
})();
