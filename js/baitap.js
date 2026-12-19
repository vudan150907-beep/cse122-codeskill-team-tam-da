/* ==========================================================================
   CODESKILL · CSE122 — Engine Ngân hàng Bài tập & Chấm test trực tiếp
   Lưu trạng thái nộp bài + code nháp THEO TỪNG TÀI KHOẢN qua localStorage
   ========================================================================== */

(() => {
  const PROBLEMS = window.CODESKILL_BAITAP_DATA || [];
  const USER_KEY = "codeskill_active_user_v1";
  const SUB_PREFIX = "codeskill_submissions_v1_";

  const $ = (id) => document.getElementById(id);

  function loadUser() {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY)) || { name: "Phạm Thị Dung", role: "SINH VIÊN", initials: "PD" };
    } catch (_) {
      return { name: "Phạm Thị Dung", role: "SINH VIÊN", initials: "PD" };
    }
  }

  function saveUser(u) {
    localStorage.setItem(USER_KEY, JSON.stringify(u));
  }

  function getSubKey() {
    const u = loadUser();
    return SUB_PREFIX + u.name.toLowerCase().replace(/\s+/g, "_");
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
    const u = loadUser();
    $("nav-user-name").textContent = u.name;
    $("nav-user-role").textContent = u.role;
    $("nav-user-avatar").textContent = u.initials;
    $("bt-account-label").textContent = `${u.name} (${u.role})`;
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
      grid.innerHTML = `<div class="cs-card" style="grid-column:1/-1;text-align:center;color:var(--cs-text-muted);">Không tìm thấy bài tập khớp bộ lọc. Thử xóa bộ lọc nhé!</div>`;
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
            <div class="bt-tags" style="margin-bottom:12px;">
              <span class="cs-chip">${p.samples.length} test mẫu</span>
              <span class="cs-chip">+${p.xp} XP</span>
              <span class="cs-chip cs-chip-lang">JS / Python</span>
            </div>
            <div class="bt-card-foot">
              <span class="cs-status ${st.cls}">${st.text}</span>
              <span style="font-size:13px;font-weight:700;color:var(--cs-neon);">Mở bài →</span>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-open-id]").forEach((el) => {
      el.addEventListener("click", () => openProblem(Number(el.dataset.openId)));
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
    $("ws-lang-note").textContent = "JavaScript chạy & chấm trực tiếp trên trình duyệt";
    $("btn-run-sample").disabled = false;
    $("btn-submit").disabled = false;

    const subs = loadSubs();
    const draft = subs[prob.id]?.draftJS;
    $("bt-code-input").value = draft !== undefined ? draft : prob.starterJS;
    updateLineNumbers();
    $("bt-results").innerHTML = `<div style="font-size:13px;color:var(--cs-text-dim);padding:6px 2px;">Nhấn <strong>Chạy test mẫu</strong> để kiểm tra nhanh, hoặc <strong>Nộp bài</strong> để chấm toàn bộ test mẫu + test ẩn.</div>`;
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
        <p style="margin-top:0;color:var(--cs-text);font-size:14.5px;">${escapeHtml(p.story).replace(/`([^`]+)`/g, '<code style="color:var(--cs-neon);font-family:var(--cs-mono);font-size:13px;">$1</code>')}</p>
        <h4 style="font-family:var(--cs-mono);font-size:12px;color:var(--cs-emerald);text-transform:uppercase;margin:16px 0 8px;">Ràng buộc</h4>
        <ul style="margin:0 0 16px;padding-left:18px;color:var(--cs-text-muted);font-size:13.5px;">
          ${p.constraints.map((c) => `<li>${escapeHtml(c).replace(/`([^`]+)`/g, '<code style="color:var(--cs-info);">$1</code>')}</li>`).join("")}
        </ul>
        <h4 style="font-family:var(--cs-mono);font-size:12px;color:var(--cs-emerald);text-transform:uppercase;margin:16px 0 8px;">Bộ test mẫu</h4>
        ${p.samples.map((s, idx) => `
          <div class="bt-sample-card">
            <div class="bt-sample-row">
              <span style="color:var(--cs-text-dim);">Test mẫu #${idx + 1}</span>
              <span style="color:var(--cs-amber);font-size:11px;">${escapeHtml(s.note || "")}</span>
            </div>
            <div><span style="color:var(--cs-text-muted);">Input:</span> ${escapeHtml(p.fnName)}(${s.args.map((a) => escapeHtml(formatVal(a))).join(", ")})</div>
            <div><span style="color:var(--cs-text-muted);">Output:</span> <strong style="color:var(--cs-neon);">${escapeHtml(formatVal(s.expected))}</strong></div>
          </div>
        `).join("")}
      `;
    } else if (state.activeTab === "hints") {
      box.innerHTML = `
        <p style="margin-top:0;color:var(--cs-text-muted);font-size:13.5px;">Bí ý tưởng? Mở từng gợi ý để giữ trọn cảm giác tự giải được bài:</p>
        ${p.hints.map((h, i) => `
          <details class="bt-sample-card" style="cursor:pointer;">
            <summary style="color:var(--cs-amber);font-weight:700;">💡 Gợi ý bước ${i + 1}</summary>
            <div style="margin-top:8px;color:var(--cs-text);font-family:var(--cs-sans);font-size:13.5px;">
              ${escapeHtml(h).replace(/`([^`]+)`/g, '<code style="color:var(--cs-neon);font-family:var(--cs-mono);">$1</code>')}
            </div>
          </details>
        `).join("")}
      `;
    } else {
      const solCode = state.solLang === "js" ? p.solutionJS : p.solutionPY;
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
          <div class="cs-filter-group">
            <button class="cs-pill-btn ${state.solLang === "js" ? "active" : ""}" id="sol-js">JavaScript</button>
            <button class="cs-pill-btn ${state.solLang === "py" ? "active" : ""}" id="sol-py">Python</button>
          </div>
          <button class="cs-btn cs-btn-sm cs-btn-ghost" id="btn-copy-sol">Sao chép</button>
        </div>
        <pre class="cs-code-box" style="margin:0;">${escapeHtml(solCode)}</pre>
        <p style="font-size:12.5px;color:var(--cs-text-dim);margin-top:10px;">Mẹo: Hãy đọc hiểu luồng xử lý rồi tự gõ lại thay vì chỉ copy — bạn sẽ nhớ lâu gấp 3 lần!</p>
      `;
      $("sol-js").addEventListener("click", () => { state.solLang = "js"; renderLeftTab(); });
      $("sol-py").addEventListener("click", () => { state.solLang = "py"; renderLeftTab(); });
      $("btn-copy-sol").addEventListener("click", () => {
        navigator.clipboard?.writeText(solCode);
        $("btn-copy-sol").textContent = "✓ Đã chép";
        setTimeout(() => { if ($("btn-copy-sol")) $("btn-copy-sol").textContent = "Sao chép"; }, 1400);
      });
    }
  }

  function runTests(includeHidden) {
    const p = state.activeProblem;
    if (!p || state.editorLang !== "js") return;
    const code = $("bt-code-input").value;

    // Auto-save draft
    const subs = loadSubs();
    subs[p.id] = subs[p.id] || {};
    subs[p.id].draftJS = code;

    const tests = includeHidden ? [...p.samples, ...p.hiddenTests] : p.samples;
    let fn;
    try {
      fn = new Function(`${code}\nreturn typeof ${p.fnName} === "function" ? ${p.fnName} : null;`)();
      if (typeof fn !== "function") {
        throw new Error(`Không tìm thấy hàm \`${p.fnName}\`. Hãy giữ nguyên tên hàm nhé!`);
      }
    } catch (err) {
      $("bt-results").innerHTML = `
        <div class="bt-test-row fail">
          <div class="bt-test-head"><span style="color:var(--cs-danger);">Lỗi cú pháp / biên dịch</span></div>
          <div>${escapeHtml(err.message)}</div>
        </div>
      `;
      saveSubs(subs);
      return;
    }

    let passed = 0;
    const rows = tests.map((t, i) => {
      const isHidden = i >= p.samples.length;
      const t0 = performance.now();
      let actual, ok = false, errMsg = "";
      try {
        // clone args to avoid mutation issues
        const clonedArgs = JSON.parse(JSON.stringify(t.args));
        actual = fn(...clonedArgs);
        ok = deepEqual(actual, t.expected);
      } catch (e) {
        errMsg = e.message;
      }
      const ms = (performance.now() - t0).toFixed(2);
      if (ok) passed += 1;

      return `
        <div class="bt-test-row ${ok ? "pass" : "fail"}">
          <div class="bt-test-head">
            <span style="color:${ok ? "var(--cs-neon)" : "var(--cs-danger)"}">
              ${ok ? "✓ PASS" : "✕ FAIL"} · ${isHidden ? `Test ẩn #${i - p.samples.length + 1}` : `Test mẫu #${i + 1}`}
            </span>
            <span style="color:var(--cs-text-dim);font-weight:400;">${ms} ms</span>
          </div>
          ${errMsg
            ? `<div style="color:#ff9bab;">Lỗi runtime: ${escapeHtml(errMsg)}</div>`
            : isHidden && ok
              ? `<div style="color:var(--cs-text-dim);">Đã vượt qua test ẩn!</div>`
              : `
                <div><span style="color:var(--cs-text-dim);">Mong đợi:</span> ${escapeHtml(formatVal(t.expected))}</div>
                <div><span style="color:var(--cs-text-dim);">Thực tế:</span> <strong style="color:${ok ? "var(--cs-neon)" : "var(--cs-danger)"}">${escapeHtml(formatVal(actual))}</strong></div>
              `
          }
        </div>
      `;
    });

    const allPassed = passed === tests.length;
    const header = includeHidden
      ? `<div class="bt-test-row ${allPassed ? "pass" : "fail"}" style="font-family:var(--cs-sans);">
          <strong style="color:${allPassed ? "var(--cs-neon)" : "var(--cs-amber)"}">
            ${allPassed ? `🎉 XUẤT SẮC! Đạt ${passed}/${tests.length} test — Nhận +${p.xp} XP!` : `Đạt ${passed}/${tests.length} test. Kiểm tra lại các case lỗi bên dưới nhé!`}
          </strong>
        </div>`
      : `<div style="font-size:12.5px;color:var(--cs-text-muted);margin-bottom:4px;">Kết quả chạy nhanh test mẫu: <strong>${passed}/${tests.length}</strong></div>`;

    $("bt-results").innerHTML = header + rows.join("");

    if (includeHidden) {
      if (allPassed) {
        subs[p.id].status = "done";
        launchConfetti();
      } else if (subs[p.id].status !== "done") {
        subs[p.id].status = "tried";
      }
      saveSubs(subs);
      updateWorkspaceStatusBadge();
      updateSummaryStats();
    } else {
      saveSubs(subs);
    }
  }

  function init() {
    updateUserBadge();
    updateSummaryStats();
    renderGrid();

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
      $("ws-lang-note").textContent = "JavaScript chạy & chấm trực tiếp trên trình duyệt";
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
      $("ws-lang-note").textContent = "Chế độ Python tham khảo (chuyển sang JS để chấm test trực tiếp)";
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

    // Switch demo account modal
    $("btn-open-account").addEventListener("click", () => {
      $("account-modal").classList.remove("hidden");
    });
    $("btn-close-account").addEventListener("click", () => {
      $("account-modal").classList.add("hidden");
    });
    document.querySelectorAll("[data-demo-user]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [name, role, initials] = btn.dataset.demoUser.split("|");
        saveUser({ name, role, initials });
        updateUserBadge();
        updateSummaryStats();
        renderGrid();
        if (state.activeProblem) {
          openProblem(state.activeProblem.id);
        }
        $("account-modal").classList.add("hidden");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
