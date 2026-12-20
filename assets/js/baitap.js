/* ==========================================================================
   CODESKILL · CSE122 — Engine Ngân hàng Bài tập (Ưu tiên C++, kèm Java/Python)
   Lưu trạng thái nộp bài + code nháp THEO TỪNG TÀI KHOẢN qua localStorage
   ========================================================================== */

(() => {
  const PROBLEMS = window.CODESKILL_BAITAP_DATA || [];
  const USER_KEY = "codeskill_active_user_v1";
  const SUB_PREFIX = "codeskill_submissions_cpp_v2_";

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
    langFilter: "Tất cả",
    diffFilter: "Tất cả",
    topicFilter: "Tất cả",
    search: "",
    activeProblem: null,
    activeTab: "desc",   // desc | hints | solution
    editorLang: "cpp",   // cpp | java | py
    solLang: "cpp"       // cpp | java | py
  };

  function getStarter(prob, lang) {
    if (lang === "java") return prob.starterJava;
    if (lang === "py") return prob.starterPY;
    return prob.starterCPP;
  }

  function getSolution(prob, lang) {
    if (lang === "java") return prob.solutionJava;
    if (lang === "py") return prob.solutionPY;
    return prob.solutionCPP;
  }

  function getLangLabel(lang) {
    if (lang === "java") return "Java (Hiểu thêm)";
    if (lang === "py") return "Python (Hiểu thêm)";
    return "C++ (Trọng tâm)";
  }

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
    const cppCount = PROBLEMS.filter((p) => p.primaryLang === "C++").length;
    $("bt-progress-text").textContent = `Tiến độ tài khoản: ${solved.length} / ${PROBLEMS.length} bài (${pct}%) · ${cppCount} bài C++ trọng tâm`;
    $("bt-progress-fill").style.width = `${pct}%`;
  }

  function getStatusMeta(probId) {
    const rec = loadSubs()[probId];
    if (!rec || !rec.status) return { cls: "cs-status-todo", text: "CHƯA LÀM" };
    if (rec.status === "done") return { cls: "cs-status-done", text: "✓ ĐÃ HOÀN THÀNH" };
    return { cls: "cs-status-tried", text: "ĐANG LÀM" };
  }

  function diffClass(d) {
    if (d === "Dễ") return "cs-chip-easy";
    if (d === "Khó") return "cs-chip-hard";
    return "cs-chip-medium";
  }

  function primaryLangChip(p) {
    if (p.primaryLang === "C++") {
      return `<span class="cs-chip cs-chip-easy">C++ · ${escapeHtml(p.langNote)}</span>`;
    }
    if (p.primaryLang === "Java") {
      return `<span class="cs-chip cs-chip-medium">Java · ${escapeHtml(p.langNote)}</span>`;
    }
    return `<span class="cs-chip cs-chip-lang">Python · ${escapeHtml(p.langNote)}</span>`;
  }

  function renderGrid() {
    const grid = $("bt-grid");
    const q = state.search.trim().toLowerCase();
    const filtered = PROBLEMS.filter((p) => {
      if (state.langFilter !== "Tất cả" && p.primaryLang !== state.langFilter) return false;
      if (state.diffFilter !== "Tất cả" && p.difficulty !== state.diffFilter) return false;
      if (state.topicFilter !== "Tất cả" && p.topic !== state.topicFilter) return false;
      if (q && !(`${p.title} ${p.summary} ${p.topic} ${p.primaryLang}`.toLowerCase().includes(q))) return false;
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="cs-card" style="grid-column:1/-1;text-align:center;color:var(--cs-text-muted);">Không tìm thấy bài tập khớp bộ lọc. Thử xóa bộ lọc nhé!</div>`;
      return;
    }

    const cardHtml = (p) => {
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
              ${primaryLangChip(p)}
              <span class="cs-chip">${p.samples.length} test mẫu</span>
              <span class="cs-chip">+${p.xp} XP</span>
            </div>
            <div class="bt-card-foot">
              <span class="cs-status ${st.cls}">${st.text}</span>
              <span style="font-size:13px;font-weight:700;color:var(--cs-neon);">Mở bài →</span>
            </div>
          </div>
        </article>
      `;
    };

    const cppList = filtered.filter((p) => p.primaryLang === "C++");
    const javaList = filtered.filter((p) => p.primaryLang === "Java");
    const pyList = filtered.filter((p) => p.primaryLang === "Python");

    if (state.langFilter === "Tất cả") {
      let html = "";
      if (cppList.length) {
        html += `<div style="grid-column:1/-1;margin:4px 0 -4px;"><span class="cs-eyebrow" style="margin:0;">PHẦN 1 · TRỌNG TÂM C++ (${cppList.length} BÀI · TỪ DỄ ĐẾN KHÓ)</span></div>` +
          cppList.map(cardHtml).join("");
      }
      if (javaList.length) {
        html += `<div style="grid-column:1/-1;margin:16px 0 -4px;"><span class="cs-eyebrow" style="margin:0;color:var(--cs-amber);">PHẦN 2 · MỞ RỘNG JAVA (${javaList.length} BÀI · TỪ DỄ ĐẾN KHÓ)</span></div>` +
          javaList.map(cardHtml).join("");
      }
      if (pyList.length) {
        html += `<div style="grid-column:1/-1;margin:16px 0 -4px;"><span class="cs-eyebrow" style="margin:0;color:var(--cs-info);">PHẦN 3 · MỞ RỘNG PYTHON (${pyList.length} BÀI · TỪ DỄ ĐẾN KHÓ)</span></div>` +
          pyList.map(cardHtml).join("");
      }
      grid.innerHTML = html;
    } else {
      grid.innerHTML = filtered.map(cardHtml).join("");
    }

    grid.querySelectorAll("[data-open-id]").forEach((el) => {
      el.addEventListener("click", () => openProblem(Number(el.dataset.openId)));
    });
  }

  function updateLineNumbers() {
    const lines = $("bt-code-input").value.split("\n").length;
    $("bt-gutter").textContent = Array.from({ length: Math.max(1, lines) }, (_, i) => i + 1).join("\n");
  }

  function syncEditorButtons() {
    ["cpp", "java", "py"].forEach((lang) => {
      const btn = $(`btn-lang-${lang}`);
      if (btn) btn.classList.toggle("active", state.editorLang === lang);
    });
    const note = $("ws-lang-note");
    if (state.editorLang === "cpp") {
      note.textContent = "C++ (Ngôn ngữ chính) · Web tĩnh kiểm tra cú pháp cơ bản & hiển thị bộ test để đối chiếu";
    } else if (state.editorLang === "java") {
      note.textContent = "Java (Hiểu thêm) · Tham khảo cú pháp OOP / Collections so sánh với C++";
    } else {
      note.textContent = "Python (Hiểu thêm) · Tham khảo cách viết ngắn gọn so sánh với C++";
    }
  }

  function openProblem(id) {
    const prob = PROBLEMS.find((p) => p.id === id);
    if (!prob) return;
    state.activeProblem = prob;
    state.activeTab = "desc";
    // Luôn ưu tiên mở C++ trước (chỉ gợi ý tab ngôn ngữ tương ứng nếu user bấm vào bài Java/Python)
    state.editorLang = "cpp";
    state.solLang = "cpp";

    $("view-list").classList.add("hidden");
    $("view-workspace").classList.remove("hidden");

    $("ws-code").textContent = `${prob.code} · ${prob.topic} · ${prob.primaryLang} (${prob.langNote})`;
    $("ws-title").textContent = prob.title;
    $("ws-xp").textContent = `+${prob.xp} XP`;
    const dEl = $("ws-diff");
    dEl.textContent = prob.difficulty;
    dEl.className = "cs-chip " + diffClass(prob.difficulty);

    updateWorkspaceStatusBadge();
    renderLeftTab();
    syncEditorButtons();

    const subs = loadSubs();
    const draft = subs[prob.id]?.drafts?.cpp;
    $("bt-code-input").value = draft !== undefined ? draft : getStarter(prob, "cpp");
    updateLineNumbers();
    $("bt-results").innerHTML = `<div style="font-size:13px;color:var(--cs-text-dim);padding:6px 2px;">Viết lời giải <strong>C++</strong> ở khung trên (hoặc xem tab <strong>Java / Python</strong> để hiểu thêm), rồi nhấn <strong>Kiểm tra test mẫu</strong> hoặc <strong>Nộp bài</strong>.</div>`;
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
        <h4 style="font-family:var(--cs-mono);font-size:12px;color:var(--cs-emerald);text-transform:uppercase;margin:16px 0 8px;">Bộ test mẫu (Input / Output)</h4>
        ${p.samples.map((s, idx) => `
          <div class="bt-sample-card">
            <div class="bt-sample-row">
              <span style="color:var(--cs-text-dim);">Test mẫu #${idx + 1}</span>
              <span style="color:var(--cs-amber);font-size:11px;">${escapeHtml(s.note || "")}</span>
            </div>
            <div><span style="color:var(--cs-text-muted);">Input:</span><pre style="margin:4px 0 6px;white-space:pre-wrap;color:#e4ffe9;">${escapeHtml(s.input)}</pre></div>
            <div><span style="color:var(--cs-text-muted);">Output:</span> <strong style="color:var(--cs-neon);">${escapeHtml(s.expected)}</strong></div>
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
      const solCode = getSolution(p, state.solLang);
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <div class="cs-filter-group">
            <button class="cs-pill-btn ${state.solLang === "cpp" ? "active" : ""}" id="sol-cpp">C++ (Chính)</button>
            <button class="cs-pill-btn ${state.solLang === "java" ? "active" : ""}" id="sol-java">Java</button>
            <button class="cs-pill-btn ${state.solLang === "py" ? "active" : ""}" id="sol-py">Python</button>
          </div>
          <button class="cs-btn cs-btn-sm cs-btn-ghost" id="btn-copy-sol">Sao chép</button>
        </div>
        <pre class="cs-code-box" style="margin:0;">${escapeHtml(solCode)}</pre>
        <p style="font-size:12.5px;color:var(--cs-text-dim);margin-top:10px;">Mẹo học nhanh: Nắm chắc bản <strong>C++</strong> trước, sau đó lướt qua bản <strong>Java</strong> và <strong>Python</strong> để hiểu cách tư duy đa ngôn ngữ.</p>
      `;
      $("sol-cpp").addEventListener("click", () => { state.solLang = "cpp"; renderLeftTab(); });
      $("sol-java").addEventListener("click", () => { state.solLang = "java"; renderLeftTab(); });
      $("sol-py").addEventListener("click", () => { state.solLang = "py"; renderLeftTab(); });
      $("btn-copy-sol").addEventListener("click", () => {
        navigator.clipboard?.writeText(solCode);
        $("btn-copy-sol").textContent = "✓ Đã chép";
        setTimeout(() => { if ($("btn-copy-sol")) $("btn-copy-sol").textContent = "Sao chép"; }, 1400);
      });
    }
  }

  function saveDraft(probId, lang, code) {
    const subs = loadSubs();
    subs[probId] = subs[probId] || {};
    subs[probId].drafts = subs[probId].drafts || {};
    subs[probId].drafts[lang] = code;
    saveSubs(subs);
  }

  function checkCodeStructure(code, lang, prob) {
    const issues = [];
    const trimmed = code.trim();
    const starter = getStarter(prob, lang).trim();

    if (!trimmed) {
      issues.push("Khung code đang trống.");
      return issues;
    }

    if (lang === "cpp" || lang === "java") {
      const open = (code.match(/\{/g) || []).length;
      const close = (code.match(/\}/g) || []).length;
      if (open !== close) {
        issues.push(`Cặp dấu ngoặc nhọn { } chưa cân bằng (mở: ${open}, đóng: ${close}).`);
      }
      if (lang === "cpp" && !code.includes("#include")) {
        issues.push("Thiếu `#include` ở đầu file C++.");
      }
      if (lang === "cpp" && !code.includes("main(") && !code.includes("main (")) {
        issues.push("Chưa có hàm `main()` để chạy chương trình C++.");
      }
    }

    if (trimmed === starter) {
      issues.push("Bạn chưa chỉnh sửa code mẫu — hãy viết lời giải của bạn trước khi nộp nhé!");
    }
    return issues;
  }

  function runCheck(isSubmit) {
    const p = state.activeProblem;
    if (!p) return;
    const code = $("bt-code-input").value;
    saveDraft(p.id, state.editorLang, code);

    const issues = checkCodeStructure(code, state.editorLang, p);
    const tests = isSubmit ? [...p.samples, ...p.hiddenTests] : p.samples;

    if (issues.length) {
      $("bt-results").innerHTML = `
        <div class="bt-test-row fail">
          <div class="bt-test-head"><span style="color:var(--cs-amber);">⚠ Cần kiểm tra lại (${getLangLabel(state.editorLang)})</span></div>
          ${issues.map((m) => `<div>• ${escapeHtml(m)}</div>`).join("")}
        </div>
      `;
      if (isSubmit) {
        const subs = loadSubs();
        if (subs[p.id]?.status !== "done") {
          subs[p.id] = subs[p.id] || {};
          subs[p.id].status = "tried";
          saveSubs(subs);
          updateWorkspaceStatusBadge();
        }
      }
      return;
    }

    const rows = tests.map((t, i) => {
      const isHidden = i >= p.samples.length;
      return `
        <div class="bt-test-row pass">
          <div class="bt-test-head">
            <span style="color:var(--cs-neon);">
              ${isHidden ? `Test kiểm tra #${i - p.samples.length + 1}` : `Test mẫu #${i + 1}`}
            </span>
            <span style="color:var(--cs-emerald);font-weight:400;">Đối chiếu thủ công</span>
          </div>
          <div><span style="color:var(--cs-text-dim);">Input:</span> <code>${escapeHtml(t.input.replace(/\n/g, " | "))}</code></div>
          <div><span style="color:var(--cs-text-dim);">Output mong đợi:</span> <strong style="color:var(--cs-neon);">${escapeHtml(t.expected)}</strong></div>
        </div>
      `;
    });

    const header = isSubmit
      ? `<div class="bt-test-row pass" style="font-family:var(--cs-sans);">
          <strong style="color:var(--cs-neon);">
            🎉 Đã lưu bài nộp ${escapeHtml(getLangLabel(state.editorLang))}! (+${p.xp} XP)
          </strong>
          <div style="font-size:12.5px;color:var(--cs-text-muted);margin-top:3px;">
            Cấu trúc code hợp lệ. Vì GitHub Pages là web tĩnh (không chạy trình biên dịch <code>g++</code> / <code>javac</code>), bạn có thể đối chiếu với các bộ test bên dưới hoặc mở tab <strong>Lời giải tham khảo</strong> để so chéo.
          </div>
        </div>`
      : `<div style="font-size:12.5px;color:var(--cs-text-muted);margin-bottom:4px;">✓ Cấu trúc code ổn! Dùng các bộ test mẫu dưới đây để kiểm tra lại logic (hoặc chạy với g++ / Dev-C++ / VS Code):</div>`;

    $("bt-results").innerHTML = header + rows.join("");

    if (isSubmit) {
      const subs = loadSubs();
      subs[p.id] = subs[p.id] || {};
      subs[p.id].status = "done";
      saveSubs(subs);
      updateWorkspaceStatusBadge();
      updateSummaryStats();
      launchConfetti();
    }
  }

  function switchEditorLang(lang) {
    if (!state.activeProblem) return;
    // lưu nháp ngôn ngữ cũ trước khi chuyển
    saveDraft(state.activeProblem.id, state.editorLang, $("bt-code-input").value);
    state.editorLang = lang;
    syncEditorButtons();
    const draft = loadSubs()[state.activeProblem.id]?.drafts?.[lang];
    $("bt-code-input").value = draft !== undefined ? draft : getStarter(state.activeProblem, lang);
    updateLineNumbers();
  }

  function init() {
    updateUserBadge();
    updateSummaryStats();
    renderGrid();

    // Language filters
    document.querySelectorAll("[data-lang-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.langFilter = btn.dataset.langFilter;
        document.querySelectorAll("[data-lang-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderGrid();
      });
    });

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

    $("btn-back-list").addEventListener("click", () => {
      $("view-workspace").classList.add("hidden");
      $("view-list").classList.remove("hidden");
      updateSummaryStats();
      renderGrid();
    });

    document.querySelectorAll("[data-ws-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.dataset.wsTab;
        renderLeftTab();
      });
    });

    $("btn-lang-cpp").addEventListener("click", () => switchEditorLang("cpp"));
    $("btn-lang-java").addEventListener("click", () => switchEditorLang("java"));
    $("btn-lang-py").addEventListener("click", () => switchEditorLang("py"));

    $("bt-code-input").addEventListener("input", () => {
      updateLineNumbers();
      if (state.activeProblem) {
        saveDraft(state.activeProblem.id, state.editorLang, $("bt-code-input").value);
      }
    });

    $("btn-reset-code").addEventListener("click", () => {
      if (!state.activeProblem) return;
      $("bt-code-input").value = getStarter(state.activeProblem, state.editorLang);
      updateLineNumbers();
    });

    $("btn-run-sample").addEventListener("click", () => runCheck(false));
    $("btn-submit").addEventListener("click", () => runCheck(true));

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
        if (state.activeProblem) openProblem(state.activeProblem.id);
        $("account-modal").classList.add("hidden");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
