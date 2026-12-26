// Netlist-Aware Engineering Content Generator for Dedicated Circuit Detail Pages (v38)
// Produces Key Equations, Extended Application Notes, Hardware Interfaces,
// Worked Numerical Problems with Interactive Animation presets, and GATE Interview Q&A.

(function () {
  function fEng(v, u) {
    if (!Number.isFinite(v)) return "—";
    const a = Math.abs(v);
    if (a === 0) return "0 " + u;
    if (a >= 1e6) return (v / 1e6).toFixed(2).replace(/\.00$/, "") + " M" + u;
    if (a >= 1e3) return (v / 1e3).toFixed(2).replace(/\.00$/, "") + " k" + u;
    if (a >= 1) return v.toFixed(2).replace(/\.00$/, "") + " " + u;
    if (a >= 1e-3) return (v * 1e3).toFixed(2).replace(/\.00$/, "") + " m" + u;
    if (a >= 1e-6) return (v * 1e6).toFixed(2).replace(/\.00$/, "") + " µ" + u;
    if (a >= 1e-9) return (v * 1e9).toFixed(2).replace(/\.00$/, "") + " n" + u;
    return (v * 1e12).toFixed(2).replace(/\.00$/, "") + " p" + u;
  }

  function escHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function analyzeNetlist(c, eng) {
    const parts = c.parts || [];
    const nl = eng && eng.buildNetlist ? eng.buildNetlist(c) : { labelToNode: new Map(), partNodes: [] };
    const res = [], caps = [], inds = [], vdcs = [], vsins = [], diodes = [], leds = [], opamps = [], comps = [], fets = [], bjts = [], gates = [];

    parts.forEach((p) => {
      if (p.t === "gnd" || p.t === "tp") return;
      if (p.t === "res") res.push(p);
      else if (p.t === "cap") caps.push(p);
      else if (p.t === "ind") inds.push(p);
      else if (p.t === "vdc" || p.t === "battery") vdcs.push(p);
      else if (p.t === "vsin") vsins.push(p);
      else if (p.t === "diode" || p.t === "zener") diodes.push(p);
      else if (p.t === "led") leds.push(p);
      else if (p.t === "opamp") opamps.push(p);
      else if (p.t === "comparator") comps.push(p);
      else if (p.t === "nmos" || p.t === "pmos") fets.push(p);
      else if (p.t === "npn" || p.t === "pnp") bjts.push(p);
      else if (["gate", "not", "and", "or", "nand", "nor", "xor", "dff", "counter4", "divider"].includes(p.t)) gates.push(p);
    });

    const vSupply = vdcs.length ? Math.max(...vdcs.map(v => Math.abs((v.p && v.p.v) || 5))) : (c.vRange || 5);
    const vInPk = vsins.length ? Math.abs((vsins[0].p && vsins[0].p.amp) || 1) : vSupply;
    const fIn = vsins.length ? ((vsins[0].p && vsins[0].p.freq) || 1000) : 1000;

    return { nl, res, caps, inds, vdcs, vsins, diodes, leds, opamps, comps, fets, bjts, gates, vSupply, vInPk, fIn };
  }

  function buildEquations(c, info) {
    const m = c.mode || "";
    const eqs = [];
    if (m === "buck") {
      eqs.push({ title: "Buck Conversion Ratio (CCM)", tex: "V_{\\text{out}} = D \\cdot V_{\\text{in}}, \\quad \\Delta I_L = \\frac{(V_{\\text{in}} - V_{\\text{out}}) D}{f_{\\text{sw}} L}" });
      eqs.push({ title: "Output Voltage Ripple", tex: "\\Delta V_{\\text{out}} = \\frac{\\Delta I_L}{8 f_{\\text{sw}} C_{\\text{out}}} + \\Delta I_L \\cdot R_{\\text{ESR}}" });
    } else if (m === "boost") {
      eqs.push({ title: "Boost Conversion Ratio (CCM)", tex: "V_{\\text{out}} = \\frac{V_{\\text{in}}}{1 - D}, \\quad I_{L,\\text{avg}} = \\frac{I_{\\text{out}}}{1 - D}" });
      eqs.push({ title: "Inductor Ripple & Capacitor Sizing", tex: "\\Delta I_L = \\frac{V_{\\text{in}} D}{f_{\\text{sw}} L}, \\quad \\Delta V_{\\text{out}} \\approx \\frac{I_{\\text{out}} D}{f_{\\text{sw}} C_{\\text{out}}}" });
    } else if (info.inds.length >= 1 && info.caps.length >= 1 && m !== "buck" && m !== "boost") {
      eqs.push({ title: "LC / RLC Resonant Frequency & Characteristic Impedance", tex: "f_0 = \\frac{1}{2\\pi\\sqrt{LC}}, \\quad Z_0 = \\sqrt{\\frac{L}{C}}" });
      eqs.push({ title: "Quality Factor & Damping Envelope", tex: "Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}, \\quad R_{\\text{crit}} = 2\\sqrt{\\frac{L}{C}}, \\quad v(t) = V_0 e^{-\\frac{R}{2L}t}\\cos(\\omega_d t)" });
    } else if (m === "opamp_inv") {
      eqs.push({ title: "Closed-Loop Inverting Gain", tex: "A_v = \\frac{V_{\\text{out}}}{V_{\\text{in}}} = -\\frac{R_f}{R_{\\text{in}}}, \\quad Z_{\\text{in}} = R_{\\text{in}}" });
      eqs.push({ title: "Closed-Loop Bandwidth", tex: "f_{-3\\text{dB}} = \\frac{\\text{GBW}}{1 + R_f / R_{\\text{in}}}" });
    } else if (m === "opamp_noninv") {
      eqs.push({ title: "Closed-Loop Non-Inverting Gain", tex: "A_v = 1 + \\frac{R_f}{R_1}, \\quad Z_{\\text{in}} \\to \\infty" });
      eqs.push({ title: "Gain-Bandwidth Trade-off", tex: "f_{-3\\text{dB}} = \\frac{\\text{GBW}}{A_v}" });
    } else if (m === "oscillator") {
      eqs.push({ title: "Barkhausen Oscillation Criterion", tex: "|A\\beta(j\\omega_0)| = 1, \\quad \\angle A\\beta(j\\omega_0) = 0^\\circ \\pmod{360^\\circ}" });
      eqs.push({ title: "Oscillation Frequency", tex: "f_0 = \\frac{1}{2\\pi R C} \\quad \\text{or} \\quad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}" });
    } else if (m === "lowpass" || m === "highpass" || m === "bandpass" || m === "notch" || (info.res.length >= 1 && info.caps.length >= 1)) {
      eqs.push({ title: "RC Time Constant & Corner Frequency", tex: "\\tau = R C, \\quad f_c = \\frac{1}{2\\pi R C}, \\quad |H(j\\omega)| = \\frac{1}{\\sqrt{1 + (\\omega / \\omega_c)^2}}" });
      eqs.push({ title: "Phase Shift & Step Settling", tex: "\\phi(\\omega) = -\\arctan\\!\\left(\\frac{f}{f_c}\\right), \\quad v_C(t) = V_{\\text{final}}(1 - e^{-t/\\tau})" });
    } else if (m === "class_ab" || m === "class_b") {
      eqs.push({ title: "Output Swing & Load Power", tex: "P_L = \\frac{V_{\\text{out,pk}}^2}{2 R_L}, \\quad \\eta_{\\max} = \\frac{\\pi}{4} \\approx 78.5\\%" });
      eqs.push({ title: "Quiescent Bias & Crossover Mitigation", tex: "V_{\\text{bias}} = V_{BE,N} + V_{BE,P} \\approx 1.3\\,\\text{V}" });
    } else if (info.comps.length >= 2) {
      eqs.push({ title: "Window Comparator Thresholds", tex: "V_{\\text{HI}} = V_{CC} \\frac{R_2}{R_1 + R_2}, \\quad V_{\\text{LO}} = V_{CC} \\frac{R_4}{R_3 + R_4}" });
      eqs.push({ title: "Alarm Output Current (LED / Load)", tex: "I_{\\text{LED}} = \\frac{V_{\\text{OH}} - V_F}{R_{\\text{limit}}}, \\quad P_R = I_{\\text{LED}}^2 R_{\\text{limit}}" });
    } else if (m === "digital" || info.gates.length >= 1) {
      eqs.push({ title: "Clock Period, Frequency & Duty Cycle", tex: "T_{\\text{clk}} = \\frac{1}{f_{\\text{clk}}}, \\quad D = \\frac{t_{\\text{high}}}{T_{\\text{clk}}}, \\quad t_{\\text{su}} + t_{\\text{pd}} + t_{\\text{skew}} \\le T_{\\text{clk}}" });
      eqs.push({ title: "CMOS Dynamic Switching Power", tex: "P_{\\text{dyn}} = \\alpha C_L V_{DD}^2 f_{\\text{clk}}" });
    } else if (info.res.length >= 2 && info.caps.length === 0) {
      eqs.push({ title: "Kirchhoff Nodal & Divider Relation", tex: "V_{\\text{out}} = V_{\\text{in}} \\cdot \\frac{R_{\\text{eq}}}{R_1 + R_{\\text{eq}}}, \\quad I = \\frac{V_{\\text{in}}}{R_{\\text{total}}}" });
      eqs.push({ title: "Power Dissipation & Efficiency", tex: "P = V \\cdot I = I^2 R = \\frac{V^2}{R}" });
    } else {
      eqs.push({ title: "Modified Nodal Analysis (KCL / KVL)", tex: "\\sum_{k} G_{ik}(V_i - V_k) + C\\frac{dV_i}{dt} = I_{\\text{src},i}(t)" });
      eqs.push({ title: "Instantaneous & RMS Power", tex: "P_{\\text{avg}} = \\frac{1}{T}\\int_0^T v(t) i(t)\\,dt, \\quad V_{\\text{rms}} = \\sqrt{\\frac{1}{T}\\int_0^T v^2(t)\\,dt}" });
    }
    return eqs;
  }

  function buildAppNotes(c, info) {
    const notes = [];
    const nameL = (c.name || "").toLowerCase();
    if (info.comps.length) {
      notes.push({
        head: "Real-World Device Selection",
        body: "Use dedicated fast comparators such as LM393 (open-collector dual), TLV3501 (push-pull rail-to-rail), or automotive-grade LM2903-Q1 rather than general-purpose op-amps to avoid output latch-up and slow slew recovery."
      });
    } else if (info.opamps.length) {
      notes.push({
        head: "Real-World Op-Amp Selection",
        body: "For precision low-noise operation select OPA2134 / NE5532 (dual-supply audio/analog) or OPA320 / MCP6002 (single-supply rail-to-rail). Place 100 nF X7R ceramic decoupling capacitors within 3 mm of VCC/VEE pins."
      });
    } else if (info.fets.length) {
      notes.push({
        head: "MOSFET & Gate-Drive Sizing",
        body: "Choose a logic-level MOSFET (e.g., IRLZ44N, AO3400, or automotive SQD50N06) with V_GS(th) well below the gate drive voltage, low R_DS(on) to cut conduction loss, and low Q_g to minimize switching transitions."
      });
    } else if (info.bjts.length) {
      notes.push({
        head: "BJT Thermal & Beta Spread",
        body: "Real BJTs (2N3904/2N3906, BC547/BC557, TIP31/TIP32) exhibit 3× variation in current gain β and −2 mV/°C V_BE drift. Stabilize the Q-point with emitter degeneration and thermal coupling for matched pairs."
      });
    } else if (info.gates.length || c.mode === "digital") {
      notes.push({
        head: "Logic Family & Fan-Out",
        body: "Match CMOS logic thresholds (74HC for 2–6 V, 74LVC/74AHC for 3.3 V with 5 V-tolerant inputs). Add 22–47 Ω series damping resistors on fast clock traces to suppress transmission-line ringing."
      });
    } else {
      notes.push({
        head: "Component Tolerance & Ratings",
        body: "Use 1% metal-film resistors (0603/0805 or 1/4 W axial) for precision ratios and C0G/NP0 ceramics for timing or filter capacitors to prevent DC-bias capacitance drop (X5R/X7R can lose 40–60% capacitance near rated voltage)."
      });
    }

    notes.push({
      head: "PCB Layout, Grounding & Parasitics",
      body: info.inds.length || /buck|boost|switch|osc|rf|tline/.test(c.mode || nameL)
        ? "Minimize the high-di/dt switching loop area (input cap → switch → diode/inductor → ground return). Use a continuous solid ground plane beneath signal traces and keep feedback nodes compact and shielded from switch-node dv/dt."
        : "Keep high-impedance summing/input nodes short with guard rings if needed, star-route high-current return paths (LEDs, loads, power stages) separately from sensitive reference dividers so ground bounce never corrupts thresholds."
    });

    notes.push({
      head: "Bench Verification & Diagnostics",
      body: "Verify DC bias rails first with a current-limited bench supply before injecting AC/sensor stimuli. Probe with a 10× oscilloscope probe (10 MΩ || 12 pF) to avoid loading high-impedance RC or feedback nodes and inducing spurious oscillation."
    });

    return notes;
  }

  function buildInterfaces(c, info) {
    const vcc = info.vSupply;
    const rMin = info.res.length ? Math.min(...info.res.map(r => (r.p && r.p.r) || 1000)) : 1000;
    const rMax = info.res.length ? Math.max(...info.res.map(r => (r.p && r.p.r) || 1000)) : 10000;
    return [
      {
        port: "Power Supply Bus",
        spec: `${vcc.toFixed(1)} V nominal (${info.vdcs.length > 1 ? "multi-rail / split supply" : "single-rail DC"})`,
        note: "Decouple with 100 nF ceramic + 10 µF bulk electrolytic; add reverse-polarity Schottky or P-MOSFET guard for field hardware."
      },
      {
        port: "Input / Stimulus Port",
        spec: info.vsins.length ? `${fEng(info.vInPk, "V")} pk @ ${fEng(info.fIn, "Hz")}` : `0 V to ${vcc.toFixed(1)} V analog/digital range`,
        note: `Estimated input loading ~${fEng(rMax, "Ω")}. Buffer with a unity-gain op-amp if driven by a high-impedance sensor (> ${fEng(rMax / 10, "Ω")}).`
      },
      {
        port: "Output / Probe Interface",
        spec: (c.probes && c.probes.length ? c.probes.join(", ") : "Vout") + ` (0 to ±${vcc.toFixed(1)} V swing)`,
        note: info.leds.length
          ? "Directly drives indicator LEDs or optocouplers; for 3.3 V MCU GPIO monitoring, clamp with a series resistor + Schottky to 3.3 V rail."
          : `For ADC sampling (e.g., 12-bit MCU ADC at 3.3 V), scale output into [0, 3.3 V] and keep source impedance < 10 kΩ (or add a 10 nF sample-hold cap).`
      },
      {
        port: "Protection & EMC",
        spec: `TVS diode > ${(vcc * 1.2).toFixed(1)} V, ESD IEC 61000-4-2`,
        note: `Current-limiting path (~${fEng(rMin, "Ω")} min branch) protects against accidental shorts; add 100 Ω–1 kΩ series input resistors on off-board harnesses.`
      }
    ];
  }

  function buildNumericalProblems(c, info, eng) {
    const problems = [];
    const sliders = c.sliders || [];
    const s0 = sliders[0];
    const m = c.mode || "";
    const mna = eng && eng.getCachedMna ? eng.getCachedMna(c, {}) : null;

    if (info.comps.length >= 2 && info.res.length >= 4) {
      const r1 = (info.res[0].p && info.res[0].p.r) || 10000;
      const r2 = (info.res[1].p && info.res[1].p.r) || 10000;
      const r3 = (info.res[2].p && info.res[2].p.r) || 10000;
      const r4 = (info.res[3].p && info.res[3].p.r) || 10000;
      const vcc = info.vSupply;
      const vHi = vcc * r2 / (r1 + r2);
      const vLo = vcc * r4 / (r3 + r4);
      const win = Math.abs(vHi - vLo);
      problems.push({
        id: "p1",
        title: "Problem 1 — Exact Window Comparator Thresholds & Safe Operating Band",
        statement: `Using the resistor network in this circuit (${info.res[0].id} = ${fEng(r1, "Ω")}, ${info.res[1].id} = ${fEng(r2, "Ω")}, ${info.res[2].id} = ${fEng(r3, "Ω")}, ${info.res[3].id} = ${fEng(r4, "Ω")}) with V_CC = ${vcc.toFixed(1)} V, calculate V_HI, V_LO, and the safe window ΔV_win.`,
        steps: [
          `V_{\\text{HI}} = V_{CC} \\cdot \\frac{${info.res[1].id}}{${info.res[0].id} + ${info.res[1].id}} = ${vcc.toFixed(1)} \\cdot \\frac{${fEng(r2, "\\Omega")}}{${fEng(r1 + r2, "\\Omega")}} = \\mathbf{${vHi.toFixed(3)}\\,\\text{V}}`,
          `V_{\\text{LO}} = V_{CC} \\cdot \\frac{${info.res[3].id}}{${info.res[2].id} + ${info.res[3].id}} = ${vcc.toFixed(1)} \\cdot \\frac{${fEng(r4, "\\Omega")}}{${fEng(r3 + r4, "\\Omega")}} = \\mathbf{${vLo.toFixed(3)}\\,\\text{V}}`,
          `\\Delta V_{\\text{win}} = |V_{\\text{HI}} - V_{\\text{LO}}| = \\mathbf{${win.toFixed(3)}\\,\\text{V}}`
        ],
        preset: { label: "Nominal Thresholds (V_HI / V_LO Sweep)", params: {}, phase: 0.48 }
      });

      if (info.leds.length && info.res.length >= 5) {
        const rLed = (info.res[4].p && info.res[4].p.r) || 470;
        const vf = 1.85;
        const iLed = Math.max(0, (vcc - 0.1 - vf) / rLed);
        const pRes = iLed * iLed * rLed;
        problems.push({
          id: "p2",
          title: "Problem 2 — Alarm LED Forward Current & Series Resistor Dissipation",
          statement: `When the alarm output pulls high (V_OH ≈ ${(vcc - 0.1).toFixed(1)} V) driving ${info.leds[0].id} (V_F = 1.85 V) through ${info.res[4].id} = ${fEng(rLed, "Ω")}, compute I_LED and resistor power P_R.`,
          steps: [
            `I_{\\text{LED}} = \\frac{V_{\\text{OH}} - V_F}{${info.res[4].id}} = \\frac{${(vcc - 0.1).toFixed(1)} - 1.85}{${rLed}} = \\mathbf{${fEng(iLed, "A")}}`,
            `P_R = I_{\\text{LED}}^2 \\cdot ${info.res[4].id} = (${(iLed * 1e3).toFixed(2)}\\,\\text{mA})^2 \\times ${rLed}\\,\\Omega = \\mathbf{${fEng(pRes, "W")}}`
          ],
          preset: { label: "High-Alarm Active (LED Conducting)", params: s0 ? { [s0.id + "." + s0.prop]: s0.val } : {}, phase: 0.50 }
        });
      }
    } else if (info.inds.length >= 1 && info.caps.length >= 1 && m !== "buck" && m !== "boost") {
      // LC / RLC resonance MUST be checked BEFORE RC!
      const l1 = (info.inds[0].p && info.inds[0].p.l) || 1e-3;
      const c1 = (info.caps[0].p && info.caps[0].p.c) || 1e-6;
      const r1 = info.res.length ? ((info.res[0].p && info.res[0].p.r) || 10) : 1;
      const f0 = 1 / (2 * Math.PI * Math.sqrt(l1 * c1));
      const z0 = Math.sqrt(l1 / c1);
      const q = z0 / Math.max(1e-6, r1);
      const rCrit = 2 * z0;
      const v0 = c.vRange || info.vSupply;
      const eStored = 0.5 * c1 * v0 * v0;
      problems.push({
        id: "p1",
        title: "Problem 1 — LC Resonant Frequency, Characteristic Impedance & Quality Factor",
        statement: `Using ${info.inds[0].id} = ${fEng(l1, "H")}, ${info.caps[0].id} = ${fEng(c1, "F")}, and series resistance ${info.res[0] ? info.res[0].id : "R"} = ${fEng(r1, "Ω")}, find the resonant frequency f₀, characteristic impedance Z₀, quality factor Q, and critical damping resistance R_crit.`,
        steps: [
          `f_0 = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{(${fEng(l1, "H")})(${fEng(c1, "F")})}} = \\mathbf{${fEng(f0, "Hz")}}`,
          `Z_0 = \\sqrt{\\frac{L}{C}} = \\sqrt{\\frac{${l1.toExponential(2)}}{${c1.toExponential(2)}}} = \\mathbf{${fEng(z0, "\\Omega")}}, \\quad R_{\\text{crit}} = 2 Z_0 = \\mathbf{${fEng(rCrit, "\\Omega")}}`,
          `Q = \\frac{Z_0}{R} = \\frac{${z0.toFixed(2)}}{${r1}} = \\mathbf{${q.toFixed(2)}}`
        ],
        preset: { label: "Nominal Resonant Ringing", params: {}, phase: 0.1 }
      });

      problems.push({
        id: "p2",
        title: "Problem 2 — Peak Stored Energy & Peak Inductor Current",
        statement: `Starting from peak capacitor voltage V₀ = ${v0.toFixed(1)} V, compute the initial stored electrostatic energy E_C and peak lossless circulating inductor current I_pk.`,
        steps: [
          `E_C = \\frac{1}{2} C V_0^2 = 0.5 \\times (${c1.toExponential(2)}) \\times (${v0.toFixed(1)})^2 = \\mathbf{${fEng(eStored, "J")}}`,
          `I_{\\text{pk}} \\approx \\frac{V_0}{Z_0} = \\frac{${v0.toFixed(1)}}{${z0.toFixed(2)}} = \\mathbf{${fEng(v0 / Math.max(1e-6, z0), "A")}}`
        ],
        preset: {
          label: s0 ? `Higher Damping (${s0.label})` : "Underdamped Ringing",
          params: s0 ? { [s0.id + "." + s0.prop]: s0.max } : {},
          phase: 0.25
        }
      });
    } else if (info.res.length >= 1 && info.caps.length >= 1) {
      const r1 = (info.res[0].p && info.res[0].p.r) || 1000;
      const c1 = (info.caps[0].p && info.caps[0].p.c) || 1e-6;
      const tau = r1 * c1;
      const fc = 1 / (2 * Math.PI * tau);
      const tSettle = 5 * tau;
      problems.push({
        id: "p1",
        title: "Problem 1 — RC Time Constant, Cutoff Frequency & 99.3% Settling Time",
        statement: `For ${info.res[0].id} = ${fEng(r1, "Ω")} and ${info.caps[0].id} = ${fEng(c1, "F")}, determine the RC time constant τ, the −3 dB corner frequency f_c, and the 5τ settling time.`,
        steps: [
          `\\tau = ${info.res[0].id} \\cdot ${info.caps[0].id} = (${fEng(r1, "\\Omega")})(${fEng(c1, "F")}) = \\mathbf{${fEng(tau, "s")}}`,
          `f_c = \\frac{1}{2\\pi\\tau} = \\frac{1}{2\\pi(${tau.toExponential(2)})} = \\mathbf{${fEng(fc, "Hz")}}`,
          `t_{99.3\\%} = 5\\tau = \\mathbf{${fEng(tSettle, "s")}}`
        ],
        preset: { label: "Nominal RC Response", params: {}, phase: 0.15 }
      });

      const rNew = r1 * 2;
      const fcNew = 1 / (2 * Math.PI * rNew * c1);
      problems.push({
        id: "p2",
        title: "Problem 2 — Sensitivity to Doubling Resistance (2× R)",
        statement: `If ${info.res[0].id} is doubled from ${fEng(r1, "Ω")} to ${fEng(rNew, "Ω")} while keeping ${info.caps[0].id} fixed, find the new corner frequency f_c' and reactance |X_C| at f_c'.`,
        steps: [
          `f_c' = \\frac{f_c}{2} = \\mathbf{${fEng(fcNew, "Hz")}}`,
          `|X_C(f_c')| = \\frac{1}{2\\pi f_c' C} = R' = \\mathbf{${fEng(rNew, "\\Omega")}}`
        ],
        preset: {
          label: `2× ${s0 ? s0.label : info.res[0].id} Stress Case`,
          params: s0 ? { [s0.id + "." + s0.prop]: Math.min(s0.max, s0.val * 1.8) } : {},
          phase: 0.25
        }
      });
    } else if (info.inds.length >= 1) {
      const l1 = (info.inds[0].p && info.inds[0].p.l) || 100e-6;
      const r1 = info.res.length ? ((info.res[0].p && info.res[0].p.r) || 50) : 50;
      const vcc = info.vSupply;
      const fSw = 50000;
      const d = 0.5;
      const dI = (vcc * d) / (fSw * l1);
      const tauL = l1 / r1;
      problems.push({
        id: "p1",
        title: "Problem 1 — Inductor Current Ripple & RL Time Constant",
        statement: `Given ${info.inds[0].id} = ${fEng(l1, "H")}, load/series resistance ${fEng(r1, "Ω")}, and input rail V_in = ${vcc.toFixed(1)} V at f_sw = 50 kHz (D = 0.5), find the inductor ripple ΔI_L and time constant τ_L = L/R.`,
        steps: [
          `\\Delta I_L = \\frac{V_{\\text{in}} D}{f_{\\text{sw}} L} = \\frac{${vcc.toFixed(1)} \\times 0.5}{50\\times 10^3 \\times ${l1.toExponential(2)}} = \\mathbf{${fEng(dI, "A")}}`,
          `\\tau_L = \\frac{L}{R} = \\frac{${l1.toExponential(2)}}{${r1}} = \\mathbf{${fEng(tauL, "s")}}`
        ],
        preset: { label: "Nominal Switching / RL Operating Point", params: {}, phase: 0.2 }
      });
    } else if (info.res.length >= 2) {
      const r1 = (info.res[0].p && info.res[0].p.r) || 1000;
      const r2 = (info.res[1].p && info.res[1].p.r) || 1000;
      const vcc = info.vSupply;
      const iSer = vcc / (r1 + r2);
      const vDiv = vcc * r2 / (r1 + r2);
      const pTot = vcc * iSer;
      problems.push({
        id: "p1",
        title: "Problem 1 — DC Operating Point, Branch Current & Power Budget",
        statement: `With V_S = ${vcc.toFixed(1)} V across ${info.res[0].id} = ${fEng(r1, "Ω")} and ${info.res[1].id} = ${fEng(r2, "Ω")}, calculate V_node, series branch current I, and total power P_total.`,
        steps: [
          `I = \\frac{V_S}{${info.res[0].id} + ${info.res[1].id}} = \\frac{${vcc.toFixed(1)}}{${fEng(r1 + r2, "\\Omega")}} = \\mathbf{${fEng(iSer, "A")}}`,
          `V_{\\text{node}} = I \\cdot ${info.res[1].id} = \\mathbf{${vDiv.toFixed(3)}\\,\\text{V}}`,
          `P_{\\text{total}} = V_S \\cdot I = \\mathbf{${fEng(pTot, "W")}}`
        ],
        preset: { label: "Nominal DC Operating Point", params: {}, phase: 0.1 }
      });
    }

    if (s0) {
      const hiVal = s0.max;
      problems.push({
        id: "p_sweep",
        title: `Problem ${problems.length + 1} — Interactive Parameter Sweep on ${s0.label}`,
        statement: `Vary ${s0.label} from its nominal value (${fEng(s0.val, s0.unit)}) to its upper limit (${fEng(hiVal, s0.unit)}) and observe how node voltages, branch currents, and waveform shape respond.`,
        steps: [
          `\\text{Nominal: } ${s0.id} = ${fEng(s0.val, s0.unit)} \\quad \\longrightarrow \\quad \\text{Upper test point: } ${s0.id}' = ${fEng(hiVal, s0.unit)}`,
          `\\text{Ratio } \\frac{${s0.id}'}{${s0.id}} = \\mathbf{${(hiVal / Math.max(1e-12, s0.val)).toFixed(2)}\\times}`
        ],
        preset: {
          label: `Max ${s0.label} (${fEng(hiVal, s0.unit)})`,
          params: { [s0.id + "." + s0.prop]: hiVal },
          phase: 0.35
        }
      });
    }

    if (mna && mna.nl && mna.nl.labelToNode.size > 0 && problems.length < 3) {
      const entries = [];
      for (const [lbl, nid] of mna.nl.labelToNode.entries()) {
        if (nid > 0 && entries.length < 4) {
          const arr = mna.nodeHistory[nid];
          const mid = arr[Math.floor(arr.length / 2)];
          entries.push(`V(\\text{${lbl}}) = ${mid.toFixed(2)}\\,\\text{V}`);
        }
      }
      if (entries.length) {
        problems.push({
          id: "p_mna",
          title: `Problem ${problems.length + 1} — Nodal Voltage Verification (KCL Check)`,
          statement: `Perform a Modified Nodal Analysis (KCL) check at mid-cycle on the labeled circuit nets and verify conventional current flows from higher to lower potential across passive branches.`,
          steps: [
            entries.join(", \\quad "),
            `\\sum I_{\\text{entering node}} = \\sum I_{\\text{leaving node}} = 0`
          ],
          preset: { label: "Live Node Voltage & Current Flow Check", params: {}, phase: 0.5 }
        });
      }
    }

    return problems;
  }

  function buildInterviewQA(c, info) {
    const m = c.mode || "";
    const qa = [];
    if (info.inds.length >= 1 && info.caps.length >= 1 && m !== "buck" && m !== "boost") {
      const l1 = (info.inds[0].p && info.inds[0].p.l) || 1e-3;
      const c1 = (info.caps[0].p && info.caps[0].p.c) || 1e-6;
      const r1 = info.res.length ? ((info.res[0].p && info.res[0].p.r) || 1) : 1;
      const f0 = 1 / (2 * Math.PI * Math.sqrt(l1 * c1));
      qa.push({
        q: `Why does the ${c.name} ring symmetrically around 0 V even with no DC voltage source?`,
        a: `Initial electrostatic energy $E = \\frac{1}{2}CV_0^2$ stored on ${info.caps[0].id} transfers into magnetic energy $\\frac{1}{2}LI^2$ in ${info.inds[0].id} every quarter cycle at $f_0 \\approx ${fEng(f0, "Hz")}$, reversing polarity each half-period while ${info.res[0] ? info.res[0].id : "winding resistance"} (${fEng(r1, "Ω")}) dissipates power as heat.`
      });
      qa.push({
        q: `What happens to the Q factor and ringing duration if series resistance doubles?`,
        a: `For a series RLC tank, $Q = \\frac{1}{R}\\sqrt{L/C}$. Doubling $R$ halves $Q$ and doubles the exponential decay rate $\\alpha = R/(2L)$, cutting the $1/e$ envelope time constant $\\tau = 2L/R$ in half.`
      });
      qa.push({
        q: `At what resistance value does the tank stop oscillating completely (critical damping)?`,
        a: `Critical damping occurs when $\\zeta = 1$, i.e., $R_{\\text{crit}} = 2\\sqrt{L/C} = ${fEng(2 * Math.sqrt(l1 / c1), "Ω")}$. Above $R_{\\text{crit}}$, both characteristic roots are real and negative (overdamped decay).`
      });
    } else if (info.comps.length >= 2) {
      qa.push({
        q: `Why are dedicated comparators preferred over general-purpose op-amps in window detectors?`,
        a: `Op-amps have internal Miller compensation capacitors that cause slow slew-rate recovery out of saturation and potential phase inversion, whereas comparators switch cleanly rail-to-rail without overdrive recovery lag.`
      });
      qa.push({
        q: `How do you prevent LED chatter when the sensor signal hovers right on a threshold?`,
        a: `Add positive feedback (Schmitt hysteresis) of a few tens of millivolts from the comparator output back to the non-inverting input so the rising and falling trip points separate by $\\Delta V_{\\text{hys}}$.`
      });
      qa.push({
        q: `What is the advantage of open-collector comparators when driving multiple alarm indicators?`,
        a: `Open-collector outputs (like LM393) can be wire-ANDed onto a single pull-up resistor to form a combined fault flag without output contention.`
      });
    } else if (m === "buck" || m === "boost") {
      qa.push({
        q: `What determines the inductor current ripple $\\Delta I_L$ and transition into Discontinuous Conduction Mode (DCM)?`,
        a: `$\\Delta I_L$ scales inversely with switching frequency $f_{\\text{sw}}$ and inductance $L$. When load current drops below $\\Delta I_L / 2$, inductor current hits zero during each period and the converter enters DCM, where the voltage conversion ratio becomes load-dependent.`
      });
      qa.push({
        q: `Why must the switching loop (input capacitor, MOSFET, diode/catch switch) be kept physically tiny on the PCB?`,
        a: `That loop carries pulsating $di/dt$ edges; stray trace inductance $L_{\\text{par}}$ generates high-frequency ringing spikes $L_{\\text{par}} \\frac{di}{dt}$ that stress switch breakdown ratings and radiate EMI.`
      });
      qa.push({
        q: `How does capacitor ESR affect output voltage ripple compared to ideal capacitance?`,
        a: `In switching converters, $\\Delta V_{\\text{ESR}} = \\Delta I_L \\cdot R_{\\text{ESR}}$ often dominates the capacitive ripple $\\frac{\\Delta I_L}{8 f_{\\text{sw}} C}$ (or $\\frac{I_{\\text{out}} D}{f_{\\text{sw}} C}$ in boost), which is why low-ESR ceramic or polymer capacitors are parallelled.`
      });
    } else if (info.opamps.length >= 1) {
      qa.push({
        q: `Under what conditions does the virtual-short assumption ($V_+ \\approx V_-$) break down?`,
        a: `It fails when negative feedback is broken (output saturated at the supply rail), at high frequencies where open-loop gain $A_{OL}(f)$ falls below loop gain, or when the input signal exceeds the op-amp's slew rate.`
      });
      qa.push({
        q: `Why does higher closed-loop gain reduce the usable bandwidth of an op-amp stage?`,
        a: `Dominant-pole compensated op-amps maintain a constant Gain-Bandwidth Product ($\\text{GBW} \\approx A_{CL} \\cdot f_{-3\\text{dB}}$), so doubling closed-loop gain halves the $-3\\,\\text{dB}$ cutoff frequency.`
      });
      qa.push({
        q: `What causes DC output offset error, and how can bias-current offset be cancelled?`,
        a: `Input offset voltage $V_{OS}$ is amplified by the noise gain $(1 + R_f/R_1)$, while input bias currents $I_B$ drop voltages across unequal source impedances. Placing a balancing resistor $R_1 \\parallel R_f$ on the non-inverting terminal matches DC drops.`
      });
    } else if (m === "digital" || info.gates.length >= 1) {
      qa.push({
        q: `Why should mechanical push-buttons never feed edge-triggered clock or counter inputs directly?`,
        a: `Mechanical contacts bounce for 1–10 ms, generating multiple unintended rising/falling edges. An RC low-pass filter paired with a Schmitt trigger (or SR latch) converts chatter into one clean transition.`
      });
      qa.push({
        q: `How do setup time ($t_{\\text{su}}$) and hold time ($t_h$) constrain synchronous digital stages?`,
        a: `Data must remain stable $t_{\\text{su}}$ before and $t_h$ after the active clock edge. Setup violations limit maximum clock frequency ($T_{\\text{clk}} \\ge t_{\\text{pd}} + t_{\\text{su}}$), whereas hold violations depend on minimum path delay and cannot be fixed by slowing the clock.`
      });
      qa.push({
        q: `What dominates CMOS dynamic power dissipation, and why does lowering $V_{DD}$ help quadratically?`,
        a: `Charging and discharging node capacitances dissipates $P_{\\text{dyn}} = \\alpha C_L V_{DD}^2 f_{\\text{clk}}$, so reducing logic supply $V_{DD}$ cuts dynamic power with the square of voltage.`
      });
    } else if (info.diodes.length >= 1 || info.leds.length >= 1) {
      qa.push({
        q: `Why does a diode or LED require a series current-limiting element when driven by a voltage source?`,
        a: `Above the knee voltage $V_F$, diode current grows exponentially ($I_D \\propto e^{V_D / nV_T}$). Without series resistance or active current regulation, small supply or temperature variations cause thermal runaway.`
      });
      qa.push({
        q: `What limits rectifier or clamping performance at high frequencies?`,
        a: `Standard PN junctions (e.g. 1N4007) store minority-carrier charge and exhibit reverse-recovery time $t_{rr}$ of microseconds, causing shoot-through spikes; Schottky or fast-recovery diodes avoid minority-carrier storage.`
      });
      qa.push({
        q: `How does temperature shift the forward voltage drop $V_F$ of a silicon diode?`,
        a: `At constant forward current, $V_F$ decreases by roughly $-2\\,\\text{mV}/^\\circ\\text{C}$ due to the rise in intrinsic carrier concentration $n_i(T)$.`
      });
    } else {
      qa.push({
        q: `How does load impedance affect a passive network's output voltage and Thévenin equivalent?`,
        a: `By Thévenin's theorem, the unloaded divider acts as $V_{\\text{th}}$ in series with $R_{\\text{th}} = R_1 \\parallel R_2$. Connecting load $R_L$ drops the output to $V_{\\text{th}} \\frac{R_L}{R_{\\text{th}} + R_L}$; keeping $R_L \\ge 10 R_{\\text{th}}$ holds loading sag under 10%.`
      });
      qa.push({
        q: `At what load resistance is maximum power transferred from a linear source to the load?`,
        a: `Maximum power transfer occurs when $R_L = R_{\\text{th}}$ (50% efficiency), though voltage-sensing stages instead choose $R_L \\gg R_{\\text{th}}$ to maximize voltage transfer and minimize source loading.`
      });
      qa.push({
        q: `How do KCL and KVL guarantee unique node voltages across any passive linear network?`,
        a: `Writing KCL at every non-reference node yields a symmetric positive-definite conductance matrix $G \\mathbf{v} = \\mathbf{i}$ whenever every node has a DC path to ground, ensuring a unique solution.`
      });
    }
    return qa;
  }

  window.__ECL_DETAIL_GEN = function (c, eng) {
    const info = analyzeNetlist(c, eng || window.__ECL_ENGINE);
    return {
      equations: buildEquations(c, info),
      appNotes: buildAppNotes(c, info),
      interfaces: buildInterfaces(c, info),
      problems: buildNumericalProblems(c, info, eng || window.__ECL_ENGINE),
      interviewQA: buildInterviewQA(c, info)
    };
  };

  window.buildCircuitDetailContent = function (c, eng) {
    const g = window.__ECL_DETAIL_GEN(c, eng || window.__ECL_ENGINE);

    const equationsHtml = (g.equations || []).map(eq =>
      `<div class="cd-eq-item"><div class="cd-eq-title">${escHtml(eq.title)}</div><div class="cd-eq-math">$$${eq.tex}$$</div></div>`
    ).join("");

    const appsHtml = `<ul class="cd-list">` + (g.appNotes || []).map(n =>
      `<li><strong>${escHtml(n.head)}:</strong> ${escHtml(n.body)}</li>`
    ).join("") + `</ul>`;

    const interfacesHtml = `<table class="cd-table"><thead><tr><th>Interface</th><th>Nominal Spec</th><th>Design &amp; Protection Guidance</th></tr></thead><tbody>` +
      (g.interfaces || []).map(r =>
        `<tr><td><strong>${escHtml(r.port)}</strong></td><td>${escHtml(r.spec)}</td><td>${escHtml(r.note)}</td></tr>`
      ).join("") + `</tbody></table>`;

    const problemsHtml = (g.problems || []).map((p, idx) => {
      const stepsHtml = (p.steps || []).map(st => `<div class="cd-step">$$${st}$$</div>`).join("");
      const presetJson = escHtml(JSON.stringify(p.preset || { params: {}, phase: 0.2 }));
      return `<div class="cd-problem">
        <div class="cd-prob-head">
          <strong>${escHtml(p.title)}</strong>
          <button type="button" class="cd-btn cd-btn-primary cd-anim-prob" data-preset="${presetJson}" data-label="${escHtml((p.preset && p.preset.label) || p.title)}">&#9654; Animate Problem on Simulator</button>
        </div>
        <p>${escHtml(p.statement)}</p>
        <div class="cd-steps">${stepsHtml}</div>
      </div>`;
    }).join("");

    const interviewHtml = (g.interviewQA || []).map((item, idx) =>
      `<details class="cd-qa"${idx === 0 ? " open" : ""}><summary>${escHtml(item.q)}</summary><div class="cd-qa-ans">${escHtml(item.a)}</div></details>`
    ).join("");

    return {
      equations: g.equations,
      appNotes: g.appNotes,
      interfaces: g.interfaces,
      problems: g.problems,
      interviewQA: g.interviewQA,
      equationsHtml,
      appsHtml,
      interfacesHtml,
      problemsHtml,
      interviewHtml
    };
  };
})();

// === LTspice (.cir) & Python (.py) Code Generators ===
window.generateLtspiceNetlist = function(c) {
  if (!c) return '';
  const parts = c.parts || [];
  const wires = c.wires || [];
  const labels = c.labels || [];
  const parent = new Map();
  const key = (x, y) => `${x},${y}`;
  const find = (k) => {
    if (!parent.has(k)) parent.set(k, k);
    if (parent.get(k) !== k) parent.set(k, find(parent.get(k)));
    return parent.get(k);
  };
  const union = (a, b) => {
    const ra = find(a), rb = find(b);
    if (ra !== rb) parent.set(ra, rb);
  };
  for (const w of wires) {
    if (w.length >= 4) union(key(w[0], w[1]), key(w[2], w[3]));
  }
  const gndRoots = new Set();
  for (const p of parts) {
    if (p.t === 'gnd' && p.pins?.[0]) gndRoots.add(find(key(p.pins[0][0], p.pins[0][1])));
  }
  const labelMap = new Map();
  for (const lb of labels) {
    labelMap.set(find(key(lb[1], lb[2])), String(lb[0]).replace(/\s+/g, '_'));
  }
  let nIdx = 1;
  const nodeName = (pin) => {
    const r = find(key(pin[0], pin[1]));
    if (gndRoots.has(r)) return '0';
    if (!labelMap.has(r)) labelMap.set(r, `N${String(nIdx++).padStart(3, '0')}`);
    return labelMap.get(r);
  };
  const lines = [`* #${c.num} ${c.name} (${c.cat})`];
  for (const p of parts) {
    if (p.t === 'gnd' || p.t === 'tp') continue;
    const nodes = (p.pins || []).map(nodeName);
    const pr = p.p || {};
    if (p.t === 'res' && nodes.length >= 2) lines.push(`${p.id} ${nodes[0]} ${nodes[1]} ${pr.r ?? 1000}`);
    else if (p.t === 'cap' && nodes.length >= 2) lines.push(`${p.id} ${nodes[0]} ${nodes[1]} ${pr.c ?? 1e-6}${pr.ic !== undefined ? ` IC=${pr.ic}` : ''}`);
    else if (p.t === 'ind' && nodes.length >= 2) lines.push(`${p.id} ${nodes[0]} ${nodes[1]} ${pr.l ?? 1e-3}`);
    else if (p.t === 'vdc' && nodes.length >= 2) lines.push(`${p.id} ${nodes[0]} ${nodes[1]} DC ${pr.v ?? 5}`);
    else if (p.t === 'vsin' && nodes.length >= 2) lines.push(`${p.id} ${nodes[0]} ${nodes[1]} SIN(0 ${pr.amp ?? 1} ${pr.freq ?? 1000})`);
    else if (p.t === 'vpulse' && nodes.length >= 2) lines.push(`${p.id} ${nodes[0]} ${nodes[1]} PULSE(${pr.v1 ?? 0} ${pr.v2 ?? 5} 0 1n 1n ${pr.width ?? 5e-3} ${pr.period ?? 10e-3})`);
    else if (p.t === 'vsquare' && nodes.length >= 2) {
      const per = 1 / (pr.freq || 1000);
      lines.push(`${p.id} ${nodes[0]} ${nodes[1]} PULSE(${pr.vlo ?? 0} ${pr.vhi ?? 5} 0 1n 1n ${per / 2} ${per})`);
    } else if (p.t === 'diode' || p.t === 'led') lines.push(`${p.id} ${nodes[0] || '0'} ${nodes[1] || '0'} D1N4148`);
    else if (nodes.length >= 2) lines.push(`X_${p.id} ${nodes.join(' ')} ${p.t.toUpperCase()}`);
  }
  lines.push('.model D1N4148 D(Is=2.52n Rs=0.568 N=1.752)');
  lines.push(c.ac ? '.tran 0 10m 0 10u' : '.tran 0 20m 0 20u uic');
  lines.push('.end');
  return lines.join('\n');
};

window.generatePythonScript = function(c) {
  if (!c) return '';
  const parts = c.parts || [];
  const res = parts.filter(p => p.t === 'res');
  const caps = parts.filter(p => p.t === 'cap');
  const inds = parts.filter(p => p.t === 'ind');
  const vdcs = parts.filter(p => p.t === 'vdc' || p.t === 'battery');
  const vsins = parts.filter(p => p.t === 'vsin');
  const probeName = (c.probes && c.probes[0]) || 'V_out';
  const sliders = (c.sliders || []).map(s => `${s.id}_${s.prop} = ${s.val}  # ${s.label} (${s.unit || 'unitless'})`).join('\n');

  let body;
  if (inds.length >= 1 && caps.length >= 1 && c.mode !== 'buck' && c.mode !== 'boost') {
    const L = (inds[0].p && inds[0].p.l) || 1e-3;
    const C = (caps[0].p && caps[0].p.c) || 1e-6;
    const R = res.length ? ((res[0].p && res[0].p.r) || 1) : 1;
    const V0 = c.vRange || 5;
    body = `L, C, R, V0 = ${L}, ${C}, ${R}, ${V0}
alpha = R / (2.0 * L)
omega_0 = 1.0 / np.sqrt(L * C)
omega_d = np.sqrt(max(1.0, omega_0**2 - alpha**2))
t = np.linspace(0, 10.0 / (omega_0 / (2 * np.pi)), 1000)
y = V0 * np.exp(-alpha * t) * np.cos(omega_d * t)`;
  } else if (res.length >= 1 && caps.length >= 1) {
    const R = (res[0].p && res[0].p.r) || 1000;
    const C = (caps[0].p && caps[0].p.c) || 1e-6;
    const V0 = vdcs.length ? ((vdcs[0].p && vdcs[0].p.v) || 5) : (c.vRange || 5);
    body = `R, C, V_in = ${R}, ${C}, ${V0}
tau = R * C
t = np.linspace(0, 5.0 * tau, 1000)
y = V_in * (1.0 - np.exp(-t / tau))`;
  } else if (vsins.length >= 1) {
    const amp = (vsins[0].p && vsins[0].p.amp) || 1;
    const freq = (vsins[0].p && vsins[0].p.freq) || 1000;
    body = `amp, freq = ${amp}, ${freq}
t = np.linspace(0, 3.0 / freq, 1000)
y = amp * np.sin(2.0 * np.pi * freq * t)`;
  } else {
    const vcc = vdcs.length ? ((vdcs[0].p && vdcs[0].p.v) || 5) : (c.vRange || 5);
    body = `v_range = ${vcc}
t = np.linspace(0, 0.02, 1000)
y = np.full_like(t, v_range)`;
  }

  return `import numpy as np
import matplotlib.pyplot as plt

# Circuit #${c.num}: ${c.name} (${c.cat})
${sliders || '# Component values extracted from netlist'}

${body}

plt.figure(figsize=(8, 4))
plt.plot(t * 1e3, y, label="${probeName}")
plt.title("#${c.num} ${c.name}")
plt.xlabel("Time (ms)")
plt.ylabel("Voltage (V)")
plt.grid(True, alpha=0.3)
plt.legend()
plt.tight_layout()
plt.show()
`;
};
