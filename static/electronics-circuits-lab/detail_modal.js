(function () {
  if (window.__ECL_MODAL_INIT) return;
  window.__ECL_MODAL_INIT = true;

  const V = "39";
  const loadedScripts = new Map();
  let prevOverflow = "";
  let isOpen = false;

  function loadScriptOnce(src) {
    if (loadedScripts.has(src)) return loadedScripts.get(src);
    const p = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error("Failed to load " + src));
      document.head.appendChild(s);
    });
    loadedScripts.set(src, p);
    return p;
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function injectStyles() {
    if (document.getElementById("ecl-modal-styles")) return;
    const style = document.createElement("style");
    style.id = "ecl-modal-styles";
    style.textContent = `
      #ecl-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 99998;
        background: rgba(2, 6, 23, 0.72);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        display: none;
      }
      #ecl-modal-backdrop.open { display: block; }
      #ecl-modal-box {
        position: fixed;
        inset: 0.2cm;
        width: calc(100vw - 0.4cm);
        height: calc(100vh - 0.4cm);
        z-index: 99999;
        border-radius: 12px;
        display: none;
        flex-direction: column;
        overflow: hidden;
        font-family: inherit;
        background: #ffffff;
        color: #000000;
        border: 1px solid rgba(148, 163, 184, 0.38);
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
      }
      #ecl-modal-box.open { display: flex; }
      html.dark #ecl-modal-box {
        background: #0f172a;
        color: #ffffff;
        border-color: rgba(148, 163, 184, 0.28);
      }
      .ecl-m-header {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 0.75rem;
        padding: 0.7rem 1rem;
        border-bottom: 1px solid rgba(148, 163, 184, 0.28);
        background: #f8fafc;
        flex-shrink: 0;
      }
      html.dark .ecl-m-header {
        background: #020617;
      }
      .ecl-m-title-wrap {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.65rem;
        min-width: 0;
      }
      .ecl-m-title {
        font-weight: 700;
        font-size: 1.05rem;
        line-height: 1.3;
      }
      .ecl-m-cat {
        opacity: 0.72;
        font-weight: 500;
        font-size: 0.85rem;
      }
      .ecl-m-actions {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex-shrink: 0;
      }
      .ecl-m-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.35rem;
        padding: 0.38rem 0.8rem;
        border-radius: 7px;
        font-size: 0.85rem;
        font-weight: 600;
        border: 1px solid rgba(148, 163, 184, 0.42);
        background: transparent;
        color: inherit;
        cursor: pointer;
        font-family: inherit;
      }
      .ecl-m-btn:hover { background: rgba(37, 99, 235, 0.14); border-color: #2563eb; }
      .ecl-m-btn-primary { background: #2563eb; color: #ffffff !important; border-color: #2563eb; }
      .ecl-m-btn-primary:hover { background: #1d4ed8; }
      .ecl-m-close {
        width: 34px;
        height: 34px;
        padding: 0;
        font-size: 1.35rem;
        line-height: 1;
        border-radius: 8px;
        font-weight: 700;
      }
      .ecl-m-close:hover { background: rgba(239, 68, 68, 0.18); border-color: #ef4444; color: #ef4444; }
      .ecl-m-body {
        flex: 1 1 auto;
        overflow-y: auto;
        padding: 1rem 1.25rem 2rem;
      }
      .ecl-m-container {
        max-width: 1360px;
        width: 100%;
        margin: 0 auto;
      }
      .ecl-m-card {
        margin: 1rem 0;
        padding: 1.15rem 1.25rem;
        border-radius: 12px;
        border: 1px solid rgba(148, 163, 184, 0.3);
        background: #ffffff;
        color: #000000;
      }
      html.dark .ecl-m-card {
        background: #0f172a;
        color: #ffffff;
        border-color: rgba(148, 163, 184, 0.25);
      }
      .ecl-m-card h3 { margin: 0 0 0.75rem; font-size: 1.12rem; font-family: inherit; }
      .ecl-m-iframe {
        width: 100%;
        height: 640px;
        border: 0;
        border-radius: 10px;
        display: block;
        background: transparent;
      }
      .ecl-m-banner {
        display: none;
        margin: 0 0 0.6rem;
        padding: 0.45rem 0.8rem;
        border-radius: 6px;
        font-size: 0.85rem;
        font-weight: 600;
        background: rgba(37, 99, 235, 0.14);
        border-left: 3px solid #2563eb;
      }
      #ecl-modal-box .cd-eq-grid { display: grid; grid-template-columns: 1fr; gap: 0.9rem; }
      @media (min-width: 820px) { #ecl-modal-box .cd-eq-grid { grid-template-columns: repeat(2, 1fr); } }
      #ecl-modal-box .cd-eq-item { padding: 0.85rem 1rem; border-radius: 8px; border: 1px solid rgba(148,163,184,0.28); background: #f8fafc; overflow-x: auto; }
      html.dark #ecl-modal-box .cd-eq-item { background: #1e293b; color: #ffffff; }
      #ecl-modal-box .cd-eq-title { font-weight: 600; font-size: 0.88rem; margin-bottom: 0.35rem; opacity: 0.9; }
      #ecl-modal-box .cd-two-col { display: grid; grid-template-columns: 1fr; gap: 1.25rem; }
      @media (min-width: 900px) { #ecl-modal-box .cd-two-col { grid-template-columns: 1fr 1.2fr; } }
      #ecl-modal-box .cd-list { margin: 0; padding-left: 1.2rem; line-height: 1.6; }
      #ecl-modal-box .cd-list li { margin-bottom: 0.6rem; }
      #ecl-modal-box .cd-tabs { display: flex; gap: 0.5rem; margin-bottom: 0.75rem; flex-wrap: wrap; align-items: center; }
      #ecl-modal-box .cd-tab { padding: 0.35rem 0.85rem; border-radius: 6px; font-size: 0.85rem; font-weight: 600; cursor: pointer; border: 1px solid rgba(148,163,184,0.4); background: transparent; color: inherit; font-family: inherit; }
      #ecl-modal-box .cd-tab.active { background: #2563eb; color: #ffffff; border-color: #2563eb; }
      #ecl-modal-box .cd-pre { padding: 1rem; border-radius: 8px; overflow-x: auto; font-size: 0.84rem; line-height: 1.5; background: #f8fafc; color: #000000; border: 1px solid rgba(148,163,184,0.28); margin: 0; }
      html.dark #ecl-modal-box .cd-pre { background: #020617; color: #ffffff; }
      #ecl-modal-box .cd-table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }
      #ecl-modal-box .cd-table th, #ecl-modal-box .cd-table td { padding: 0.55rem 0.65rem; border-bottom: 1px solid rgba(148,163,184,0.26); text-align: left; vertical-align: top; }
      #ecl-modal-box .cd-problem { padding: 1rem 1.1rem; border-radius: 9px; border: 1px solid rgba(148,163,184,0.3); margin-bottom: 0.9rem; background: #f8fafc; }
      html.dark #ecl-modal-box .cd-problem { background: #1e293b; color: #ffffff; }
      #ecl-modal-box .cd-prob-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.6rem; margin-bottom: 0.55rem; }
      #ecl-modal-box .cd-btn { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.38rem 0.85rem; border-radius: 7px; font-size: 0.85rem; font-weight: 600; border: 1px solid rgba(148,163,184,0.4); cursor: pointer; background: transparent; color: inherit; font-family: inherit; }
      #ecl-modal-box .cd-btn-primary { background: #2563eb; color: #ffffff !important; border-color: #2563eb; }
      #ecl-modal-box .cd-step { margin: 0.35rem 0; overflow-x: auto; }
      #ecl-modal-box .cd-qa { margin-bottom: 0.7rem; padding: 0.7rem 0.95rem; border-radius: 8px; border: 1px solid rgba(148,163,184,0.3); background: #f8fafc; }
      html.dark #ecl-modal-box .cd-qa { background: #1e293b; color: #ffffff; }
      #ecl-modal-box .cd-qa summary { cursor: pointer; font-weight: 600; line-height: 1.45; }
      #ecl-modal-box .cd-qa-ans { margin-top: 0.55rem; line-height: 1.55; opacity: 0.95; }
    `;
    document.head.appendChild(style);
  }

  function ensureModalDom() {
    injectStyles();
    let backdrop = document.getElementById("ecl-modal-backdrop");
    let box = document.getElementById("ecl-modal-box");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "ecl-modal-backdrop";
      backdrop.addEventListener("click", closeModal);
      document.body.appendChild(backdrop);
    }
    if (!box) {
      box = document.createElement("div");
      box.id = "ecl-modal-box";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.innerHTML = `
        <div class="ecl-m-header">
          <div class="ecl-m-title-wrap">
            <span id="ecl-m-title" class="ecl-m-title">Loading...</span>
            <span id="ecl-m-cat" class="ecl-m-cat"></span>
          </div>
          <div class="ecl-m-actions">
            <button type="button" id="ecl-m-prev" class="ecl-m-btn">&larr; Prev</button>
            <button type="button" id="ecl-m-next" class="ecl-m-btn">Next &rarr;</button>
            <button type="button" id="ecl-m-close" class="ecl-m-btn ecl-m-close" aria-label="Close detailed view" title="Close (Esc)">&times;</button>
          </div>
        </div>
        <div id="ecl-m-body" class="ecl-m-body">
          <div id="ecl-m-content" class="ecl-m-container">Loading circuit workbench...</div>
        </div>
      `;
      document.body.appendChild(box);
      document.getElementById("ecl-m-close").addEventListener("click", closeModal);
    }
    return { backdrop, box };
  }

  function closeModal() {
    const backdrop = document.getElementById("ecl-modal-backdrop");
    const box = document.getElementById("ecl-modal-box");
    if (backdrop) backdrop.classList.remove("open");
    if (box) box.classList.remove("open");
    const content = document.getElementById("ecl-m-content");
    if (content) content.innerHTML = "";
    if (isOpen) {
      document.body.style.overflow = prevOverflow;
      isOpen = false;
    }
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) closeModal();
  });

  async function openModalForSlug(slug) {
    const { backdrop, box } = ensureModalDom();
    if (!isOpen) {
      prevOverflow = document.body.style.overflow || "";
      document.body.style.overflow = "hidden";
      isOpen = true;
    }
    backdrop.classList.add("open");
    box.classList.add("open");

    const titleEl = document.getElementById("ecl-m-title");
    const catEl = document.getElementById("ecl-m-cat");
    const contentEl = document.getElementById("ecl-m-content");
    const prevBtn = document.getElementById("ecl-m-prev");
    const nextBtn = document.getElementById("ecl-m-next");

    titleEl.textContent = "Loading circuit...";
    catEl.textContent = "";
    contentEl.innerHTML = '<div style="padding:2rem;text-align:center;opacity:0.75;">Loading circuit engineering workbench...</div>';

    await Promise.all([
      loadScriptOnce(`/electronics-circuits-lab/db_manifest.js?v=${V}`),
      loadScriptOnce(`/electronics-circuits-lab/sim_engine.js?v=${V}`),
      loadScriptOnce(`/electronics-circuits-lab/detail_content.js?v=${V}`)
    ]);

    const manifest = window.__LAB_MANIFEST || [];
    const idx = manifest.findIndex(m => m[1] === slug);
    const entry = idx >= 0 ? manifest[idx] : manifest[0];
    if (!entry) {
      contentEl.textContent = "Circuit not found.";
      return;
    }

    const [num, cSlug, chId, name, cat] = entry;
    const prev = idx > 0 ? manifest[idx - 1] : null;
    const next = idx < manifest.length - 1 ? manifest[idx + 1] : null;

    titleEl.textContent = `#${num}. ${name}`;
    catEl.textContent = `(${cat})`;

    if (prev) {
      prevBtn.style.display = "inline-flex";
      prevBtn.onclick = () => openModalForSlug(prev[1]);
    } else {
      prevBtn.style.display = "none";
    }
    if (next) {
      nextBtn.style.display = "inline-flex";
      nextBtn.onclick = () => openModalForSlug(next[1]);
    } else {
      nextBtn.style.display = "none";
    }

    await loadScriptOnce(`/electronics-circuits-lab/db_${chId}.js?v=${V}`);
    const chList = (window.__LAB_CH && window.__LAB_CH[chId]) || [];
    const c = chList.find(x => x.slug === cSlug) || chList[0];
    if (!c) {
      contentEl.textContent = "Circuit data unavailable.";
      return;
    }

    const detailData = window.buildCircuitDetailContent ? window.buildCircuitDetailContent(c, window.__ECL_ENGINE || null) : {};
    const ltspiceCode = window.generateLtspiceNetlist ? window.generateLtspiceNetlist(c) : "";
    const pythonCode = window.generatePythonScript ? window.generatePythonScript(c) : "";

    contentEl.innerHTML = `
      <div class="ecl-m-card" style="padding:0.5rem;">
        <div id="ecl-m-banner" class="ecl-m-banner"></div>
        <iframe id="ecl-modal-iframe" class="ecl-m-iframe" src="/electronics-circuits-lab/index.html?ch=${chId}&circuit=${cSlug}&detail=1&v=${V}" allowtransparency="true" allowfullscreen></iframe>
      </div>

      <div class="ecl-m-card">
        <h3>Working Principle &amp; Key Equations</h3>
        <p style="margin:0 0 1rem; line-height:1.6;">${escapeHtml(c.desc || "")}</p>
        <div class="cd-eq-grid">${detailData.equationsHtml || ""}</div>
      </div>

      <div class="ecl-m-card">
        <h3>Simulation Code (Generated from Netlist)</h3>
        <div class="cd-tabs">
          <button type="button" class="cd-tab active" data-tab="cir">LTspice Netlist (.cir)</button>
          <button type="button" class="cd-tab" data-tab="py">Python Script (.py)</button>
          <button type="button" class="cd-btn" id="ecl-m-copy" style="margin-left:auto;">Copy Code</button>
        </div>
        <pre id="ecl-m-cir" class="cd-pre"><code>${escapeHtml(ltspiceCode)}</code></pre>
        <pre id="ecl-m-py" class="cd-pre" style="display:none;"><code>${escapeHtml(pythonCode)}</code></pre>
      </div>

      <div class="ecl-m-card">
        <h3>Practical Industry Applications &amp; Hardware Interfaces</h3>
        <div class="cd-two-col">
          <div>${detailData.appsHtml || ""}</div>
          <div style="overflow-x:auto;">${detailData.interfacesHtml || ""}</div>
        </div>
      </div>

      <div class="ecl-m-card">
        <h3>Worked Numerical Problems</h3>
        ${detailData.problemsHtml || ""}
      </div>

      <div class="ecl-m-card">
        <h3>GATE &amp; Core Technical Interview Questions</h3>
        ${detailData.interviewHtml || ""}
      </div>
    `;

    const bodyEl = document.getElementById("ecl-m-body");
    if (bodyEl) bodyEl.scrollTop = 0;

    // Tabs
    const tabs = contentEl.querySelectorAll(".cd-tab");
    tabs.forEach(btn => {
      btn.addEventListener("click", () => {
        tabs.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const t = btn.getAttribute("data-tab");
        document.getElementById("ecl-m-cir").style.display = t === "cir" ? "block" : "none";
        document.getElementById("ecl-m-py").style.display = t === "py" ? "block" : "none";
      });
    });

    // Copy button
    const copyBtn = document.getElementById("ecl-m-copy");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const activeTab = contentEl.querySelector(".cd-tab.active")?.getAttribute("data-tab") || "cir";
        const code = activeTab === "cir" ? ltspiceCode : pythonCode;
        navigator.clipboard?.writeText(code).then(() => {
          copyBtn.textContent = "Copied!";
          setTimeout(() => { copyBtn.textContent = "Copy Code"; }, 1500);
        });
      });
    }

    // Animate Problem on Simulator
    contentEl.querySelectorAll(".cd-anim-prob").forEach(btn => {
      btn.addEventListener("click", () => {
        const iframe = document.getElementById("ecl-modal-iframe");
        const banner = document.getElementById("ecl-m-banner");
        let preset = { params: {}, phase: 0.2 };
        try { preset = JSON.parse(btn.getAttribute("data-preset") || "{}"); } catch (e) {}
        if (banner) {
          banner.textContent = "Active Problem Simulation: " + (btn.getAttribute("data-label") || "");
          banner.style.display = "block";
        }
        if (iframe && iframe.contentWindow) {
          iframe.contentWindow.postMessage({
            type: "ECL_APPLY_PRESET",
            params: preset.params || {},
            phase: typeof preset.phase === "number" ? preset.phase : 0.2,
            play: true
          }, "*");
          iframe.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });

    // Render KaTeX
    function runKatex(tries) {
      if (window.renderMathInElement) {
        window.renderMathInElement(contentEl, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      } else if (tries > 0) {
        setTimeout(() => runKatex(tries - 1), 150);
      }
    }
    runKatex(20);
  }

  document.addEventListener("click", (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target && e.target.closest ? e.target.closest('a[href*="/techlab/electronics-circuits-detail/?c="]') : null;
    if (!link) return;
    try {
      const u = new URL(link.href, window.location.origin);
      const slug = u.searchParams.get("c");
      if (!slug) return;
      e.preventDefault();
      openModalForSlug(slug);
    } catch (err) {}
  });

  window.__ECL_OPEN_MODAL = openModalForSlug;
  window.__ECL_CLOSE_MODAL = closeModal;
})();
