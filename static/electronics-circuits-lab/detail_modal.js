(function () {
  if (window.__ECL_MODAL_INIT) return;
  window.__ECL_MODAL_INIT = true;

  const V = "42";
  const loadedScripts = new Map();
  let prevOverflow = "";
  let isOpen = false;

  // In-modal simulator state
  let modalCircuit = null;
  let modalParams = Object.create(null);
  let modalPlaying = false;
  let modalRaf = null;
  let modalPhase = 0;
  let modalLastTs = 0;
  let modalHoverIdx = -1;
  let modalLastSim = null;

  const PLAY_SVG = '<svg viewBox="0 0 12 12" width="11" height="11" fill="currentColor" aria-hidden="true"><polygon points="2.5,1.5 10.5,6 2.5,10.5"/></svg>';
  const PAUSE_SVG = '<svg viewBox="0 0 12 12" width="11" height="11" fill="currentColor" aria-hidden="true"><rect x="2" y="1.5" width="3" height="9" rx="0.5"/><rect x="7" y="1.5" width="3" height="9" rx="0.5"/></svg>';
  const STOP_SVG = '<svg viewBox="0 0 12 12" width="11" height="11" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="8" height="8" rx="0.8"/></svg>';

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

  function isDarkMode() {
    return document.documentElement.classList.contains("dark");
  }

  function stopModalAnim(resetPhase) {
    modalPlaying = false;
    if (modalRaf !== null) {
      cancelAnimationFrame(modalRaf);
      modalRaf = null;
    }
    if (resetPhase) modalPhase = 0;
    const playBtn = document.getElementById("ecl-m-playBtn");
    if (playBtn) {
      playBtn.innerHTML = PLAY_SVG + " Play";
      playBtn.setAttribute("aria-label", "Play");
    }
  }

  function startModalAnim() {
    if (modalPlaying || !isOpen || !modalCircuit) return;
    modalPlaying = true;
    modalLastTs = 0;
    const playBtn = document.getElementById("ecl-m-playBtn");
    if (playBtn) {
      playBtn.innerHTML = PAUSE_SVG + " Pause";
      playBtn.setAttribute("aria-label", "Pause");
    }
    modalRaf = requestAnimationFrame(modalTick);
  }

  function modalTick(ts) {
    if (!modalPlaying || !isOpen || !modalCircuit) {
      modalRaf = null;
      return;
    }
    if (!modalLastTs) modalLastTs = ts;
    const dt = Math.min(0.05, (ts - modalLastTs) / 1000);
    modalLastTs = ts;
    modalPhase = (modalPhase + dt * 0.55) % 1000;
    renderModalSim();
    modalRaf = requestAnimationFrame(modalTick);
  }

  function sizeModalCanvas(canvas, defaultW, defaultH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width || defaultW));
    const h = Math.max(220, Math.round(rect.height || defaultH));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function renderModalSim() {
    const eng = window.__ECL_ENGINE;
    const schCanvas = document.getElementById("ecl-m-schCanvas");
    const plotCanvas = document.getElementById("ecl-m-plotCanvas");
    if (!eng || !modalCircuit || !schCanvas || !plotCanvas || !isOpen) return;

    const dark = isDarkMode();
    const s = sizeModalCanvas(schCanvas, 560, 340);
    eng.drawBscSchematic(s.ctx, s.w, s.h, modalCircuit, modalParams, modalPhase, modalPlaying, dark);

    modalLastSim = eng.evalBscCircuit(modalCircuit, modalParams, modalPhase);
    const p = sizeModalCanvas(plotCanvas, 480, 340);
    eng.drawPlot(p.ctx, p.w, p.h, modalLastSim, dark, modalHoverIdx);

    const readoutsEl = document.getElementById("ecl-m-readouts");
    if (readoutsEl && modalLastSim && modalLastSim.kpis) {
      readoutsEl.innerHTML = modalLastSim.kpis
        .map(([k, v]) => `<span>${escapeHtml(k)}: <strong>${escapeHtml(v)}</strong></span>`)
        .join("");
    }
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
        font-size: 1rem;
        line-height: 1.55;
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
      html.focus-mode #ecl-modal-box canvas,
      #ecl-modal-box #ecl-m-schCanvas,
      #ecl-modal-box #ecl-m-plotCanvas {
        display: block !important;
        visibility: visible !important;
        width: 100% !important;
        height: 340px !important;
      }
      .ecl-m-header {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 0.75rem;
        padding: 0.7rem 1.05rem;
        border-bottom: 1px solid rgba(148, 163, 184, 0.28);
        background: #f8fafc;
        flex-shrink: 0;
      }
      html.dark .ecl-m-header { background: #020617; }
      .ecl-m-title-wrap {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.65rem;
        min-width: 0;
      }
      .ecl-m-title { font-weight: 700; font-size: 1.05rem; line-height: 1.3; }
      .ecl-m-cat { opacity: 0.72; font-weight: 500; font-size: 0.85rem; }
      .ecl-m-actions { display: flex; align-items: center; gap: 0.5rem; flex-shrink: 0; }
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
      .ecl-m-body { flex: 1 1 auto; overflow-y: auto; padding: 1rem 1.25rem 2rem; }
      .ecl-m-container { max-width: 1360px; width: 100%; margin: 0 auto; }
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
      .ecl-m-card h3 { margin: 0 0 0.75rem; font-size: 1.12rem; font-weight: 700; font-family: inherit; }
      .ecl-m-sim-grid { display: grid; grid-template-columns: 1fr; gap: 16px; align-items: start; }
      @media (min-width: 820px) {
        .ecl-m-sim-grid { grid-template-columns: 1.15fr 1fr; }
      }
      .ecl-m-panel-cap {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.88rem;
        font-weight: 600;
        margin-bottom: 0.45rem;
        gap: 0.5rem;
      }
      .ecl-m-sim-btns { display: inline-flex; align-items: center; gap: 0.38rem; }
      .ecl-m-sim-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.3rem;
        padding: 0.28rem 0.65rem;
        font-size: 0.85rem;
        font-weight: 600;
        border-radius: 6px;
        border: 1px solid rgba(148, 163, 184, 0.42);
        background: rgba(148, 163, 184, 0.08);
        color: inherit;
        cursor: pointer;
        font-family: inherit;
      }
      .ecl-m-sim-btn:hover { background: rgba(37, 99, 235, 0.14); border-color: #2563eb; }
      #ecl-m-schCanvas, #ecl-m-plotCanvas {
        width: 100%;
        height: 340px;
        display: block;
        background: transparent;
      }
      #ecl-m-plotCanvas { cursor: crosshair; }
      #ecl-m-hover { font-size: 0.82rem; font-weight: 400; opacity: 0.85; }
      .ecl-m-controls {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
        gap: 12px 20px;
        margin-top: 0.85rem;
        padding-top: 0.8rem;
        border-top: 1px solid rgba(148, 163, 184, 0.26);
      }
      .ecl-m-ctrl label {
        display: flex;
        justify-content: space-between;
        font-size: 0.88rem;
        margin-bottom: 3px;
      }
      .ecl-m-ctrl input[type="range"] {
        width: 100%;
        cursor: pointer;
        accent-color: #2563eb;
      }
      .ecl-m-readouts {
        display: flex;
        flex-wrap: wrap;
        gap: 8px 20px;
        margin-top: 0.75rem;
        padding-top: 0.65rem;
        border-top: 1px solid rgba(148, 163, 184, 0.24);
        font-size: 0.88rem;
        opacity: 0.92;
      }
      .ecl-m-banner {
        display: none;
        margin: 0 0 0.7rem;
        padding: 0.45rem 0.8rem;
        border-radius: 6px;
        font-size: 0.88rem;
        font-weight: 600;
        background: rgba(37, 99, 235, 0.14);
        border-left: 3px solid #2563eb;
      }
      #ecl-modal-box p, #ecl-modal-box li, #ecl-modal-box .cd-qa-ans, #ecl-modal-box .cd-qa summary {
        font-size: 0.96rem;
        line-height: 1.55;
      }
      #ecl-modal-box .cd-eq-grid { display: grid; grid-template-columns: 1fr; gap: 0.9rem; }
      @media (min-width: 820px) { #ecl-modal-box .cd-eq-grid { grid-template-columns: repeat(2, 1fr); } }
      #ecl-modal-box .cd-eq-item { padding: 0.85rem 1rem; border-radius: 8px; border: 1px solid rgba(148,163,184,0.28); background: #f8fafc; overflow-x: auto; }
      html.dark #ecl-modal-box .cd-eq-item { background: #1e293b; color: #ffffff; }
      #ecl-modal-box .cd-eq-title { font-weight: 600; font-size: 0.88rem; margin-bottom: 0.35rem; opacity: 0.9; }
      #ecl-modal-box .cd-two-col { display: grid; grid-template-columns: 1fr; gap: 1.25rem; }
      @media (min-width: 900px) { #ecl-modal-box .cd-two-col { grid-template-columns: 1fr 1.2fr; } }
      #ecl-modal-box .cd-list { margin: 0; padding-left: 1.2rem; }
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
      #ecl-modal-box .cd-prob-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.6rem; margin-bottom: 0.55rem; font-size: 0.95rem; }
      #ecl-modal-box .cd-btn { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.38rem 0.85rem; border-radius: 7px; font-size: 0.85rem; font-weight: 600; border: 1px solid rgba(148,163,184,0.4); cursor: pointer; background: transparent; color: inherit; font-family: inherit; }
      #ecl-modal-box .cd-btn-primary { background: #2563eb; color: #ffffff !important; border-color: #2563eb; }
      #ecl-modal-box .cd-step { margin: 0.35rem 0; overflow-x: auto; }
      #ecl-modal-box .cd-qa { margin-bottom: 0.7rem; padding: 0.7rem 0.95rem; border-radius: 8px; border: 1px solid rgba(148,163,184,0.3); background: #f8fafc; }
      html.dark #ecl-modal-box .cd-qa { background: #1e293b; color: #ffffff; }
      #ecl-modal-box .cd-qa summary { cursor: pointer; font-weight: 600; }
      #ecl-modal-box .cd-qa-ans { margin-top: 0.55rem; opacity: 0.95; }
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
    stopModalAnim(true);
    modalCircuit = null;
    modalLastSim = null;
    modalHoverIdx = -1;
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

  window.addEventListener("resize", () => {
    if (isOpen && modalCircuit && !modalPlaying) renderModalSim();
  });

  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(() => {
      if (isOpen && modalCircuit && !modalPlaying) {
        requestAnimationFrame(() => renderModalSim());
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  }

  async function openModalForSlug(slug) {
    stopModalAnim(true);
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

    modalCircuit = c;
    modalParams = Object.create(null);
    for (const sl of (c.sliders || [])) modalParams[sl.id + "." + sl.prop] = sl.val;
    modalPhase = 0;
    modalHoverIdx = -1;

    const eng = window.__ECL_ENGINE;
    const detailData = window.buildCircuitDetailContent ? window.buildCircuitDetailContent(c, eng || null) : {};
    const ltspiceCode = window.generateLtspiceNetlist ? window.generateLtspiceNetlist(c) : "";
    const pythonCode = window.generatePythonScript ? window.generatePythonScript(c) : "";
    const hasSliders = Array.isArray(c.sliders) && c.sliders.length > 0;

    contentEl.innerHTML = `
      <div class="ecl-m-card">
        <div id="ecl-m-banner" class="ecl-m-banner"></div>
        <div class="ecl-m-sim-grid">
          <div>
            <div class="ecl-m-panel-cap">
              <span>${c.num}. ${escapeHtml(c.name)}</span>
              <span class="ecl-m-sim-btns">
                <button type="button" id="ecl-m-playBtn" class="ecl-m-sim-btn" aria-label="Play">${PLAY_SVG} Play</button>
                <button type="button" id="ecl-m-stopBtn" class="ecl-m-sim-btn" aria-label="Stop and Reset">${STOP_SVG} Stop</button>
              </span>
            </div>
            <canvas id="ecl-m-schCanvas"></canvas>
          </div>
          <div>
            <div class="ecl-m-panel-cap">
              <span>Oscilloscope &amp; Response</span>
              <span id="ecl-m-hover"></span>
            </div>
            <canvas id="ecl-m-plotCanvas"></canvas>
          </div>
        </div>
        ${hasSliders ? '<div id="ecl-m-controls" class="ecl-m-controls"></div>' : ''}
        <div id="ecl-m-readouts" class="ecl-m-readouts"></div>
      </div>

      <div class="ecl-m-card">
        <h3>Working Principle &amp; Key Equations</h3>
        <p style="margin:0 0 0.9rem;">${escapeHtml(c.desc || "")}</p>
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

    // Build parameter adjustment sliders
    const sliderInputs = new Map();
    const ctrlsEl = document.getElementById("ecl-m-controls");
    if (ctrlsEl && hasSliders) {
      for (const sl of c.sliders) {
        const k = sl.id + "." + sl.prop;
        const div = document.createElement("div");
        div.className = "ecl-m-ctrl";
        const lbl = document.createElement("label");
        const valStrong = document.createElement("strong");
        valStrong.textContent = eng ? eng.fmtEng(sl.val, sl.unit) : `${sl.val} ${sl.unit || ""}`;
        lbl.appendChild(document.createTextNode(sl.label + " "));
        lbl.appendChild(valStrong);

        const inp = document.createElement("input");
        inp.type = "range";
        inp.min = sl.min;
        inp.max = sl.max;
        inp.step = sl.step;
        inp.value = sl.val;
        inp.addEventListener("input", () => {
          const nv = parseFloat(inp.value);
          modalParams[k] = nv;
          valStrong.textContent = eng ? eng.fmtEng(nv, sl.unit) : `${nv} ${sl.unit || ""}`;
          if (!modalPlaying) renderModalSim();
        });
        sliderInputs.set(k, { inp, valStrong, sl });
        div.appendChild(lbl);
        div.appendChild(inp);
        ctrlsEl.appendChild(div);
      }
    }

    // Play / Stop handlers
    const playBtn = document.getElementById("ecl-m-playBtn");
    const stopBtn = document.getElementById("ecl-m-stopBtn");
    if (playBtn) playBtn.addEventListener("click", () => { if (modalPlaying) stopModalAnim(false); else startModalAnim(); });
    if (stopBtn) stopBtn.addEventListener("click", () => { stopModalAnim(true); renderModalSim(); });

    // Plot hover crosshair
    const plotCanvas = document.getElementById("ecl-m-plotCanvas");
    const hoverEl = document.getElementById("ecl-m-hover");
    if (plotCanvas) {
      plotCanvas.addEventListener("mousemove", (e) => {
        if (!modalLastSim || !modalLastSim.xs || !modalLastSim.xs.length) return;
        const rect = plotCanvas.getBoundingClientRect();
        const u = Math.max(0, Math.min(1, (e.clientX - rect.left - 44) / Math.max(1, rect.width - 58)));
        modalHoverIdx = Math.round(u * (modalLastSim.xs.length - 1));
        if (hoverEl) {
          hoverEl.textContent = modalLastSim.traces.map(tr => tr.kind === "digital" ? `${tr.name}=${tr.y[modalHoverIdx] > 1.5 ? "H" : "L"}(${tr.y[modalHoverIdx].toFixed(1)}V)` : `${tr.name}=${tr.y[modalHoverIdx].toFixed(2)}V`).join("  ");
        }
        if (!modalPlaying) renderModalSim();
      });
      plotCanvas.addEventListener("mouseleave", () => {
        modalHoverIdx = -1;
        if (hoverEl) hoverEl.textContent = "";
        if (!modalPlaying) renderModalSim();
      });
    }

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

    // Direct Worked-Problem Preset Binding
    contentEl.querySelectorAll(".cd-anim-prob").forEach(btn => {
      btn.addEventListener("click", () => {
        const banner = document.getElementById("ecl-m-banner");
        let preset = { params: {}, phase: 0.2 };
        try { preset = JSON.parse(btn.getAttribute("data-preset") || "{}"); } catch (e) {}
        const p = preset.params || {};
        for (const [k, v] of Object.entries(p)) {
          modalParams[k] = Number(v);
          const entryCtrl = sliderInputs.get(k);
          if (entryCtrl) {
            entryCtrl.inp.value = modalParams[k];
            entryCtrl.valStrong.textContent = eng ? eng.fmtEng(modalParams[k], entryCtrl.sl.unit) : `${modalParams[k]} ${entryCtrl.sl.unit || ""}`;
          }
        }
        if (typeof preset.phase === "number") modalPhase = preset.phase;
        if (banner) {
          banner.textContent = "Active Problem Simulation: " + (btn.getAttribute("data-label") || "");
          banner.style.display = "block";
        }
        if (bodyEl) bodyEl.scrollTo({ top: 0, behavior: "smooth" });
        if (!modalPlaying) startModalAnim();
        else renderModalSim();
      });
    });

    // Guaranteed non-zero canvas render after mount
    requestAnimationFrame(() => renderModalSim());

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
  window.__ECL_RENDER_MODAL_SIM = renderModalSim;
})();
