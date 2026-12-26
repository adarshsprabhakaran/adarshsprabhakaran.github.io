// Netlist-Aware Engineering Content Generator for Dedicated Circuit Detail Pages (v32)
// Produces BOM, Theory & Equations, Extended Application Notes, Hardware Interfaces,
// and Worked Numerical Problems with Interactive Animation presets from real .bsc netlists.

(function () {
  const TYPE_NAMES = {
    res: "Resistor", cap: "Capacitor", ind: "Inductor", vdc: "DC Voltage Source",
    vsin: "AC Sine Source", vsquare: "Square-Wave Source", vpulse: "Pulse Generator",
    vpwl: "Piecewise-Linear Source", battery: "Battery Cell", diode: "Rectifier Diode",
    led: "Light-Emitting Diode (LED)", zener: "Zener Diode", opamp: "Operational Amplifier",
    comparator: "Voltage Comparator", npn: "NPN BJT", pnp: "PNP BJT", nmos: "N-Channel MOSFET",
    pmos: "P-Channel MOSFET", gnd: "Circuit Ground Reference", asensor: "Analog Sensor Module",
    pot: "Potentiometer", vswitch: "Voltage-Controlled Switch", sw: "Mechanical Switch",
    gate: "Logic Gate", not: "Inverter (NOT)", and: "AND Gate", or: "OR Gate", xor: "XOR Gate",
    dff: "D Flip-Flop", mcu: "Microcontroller", ldo: "Linear Voltage Regulator",
    timer555: "555 Timer IC", xfmr: "Transformer", relay: "Electromechanical Relay",
    tline: "Transmission Line", ntc: "NTC Thermistor", lamp: "Indicator Lamp",
    fuse: "Overcurrent Fuse", vcvs: "Voltage-Controlled Voltage Source", dcmotor: "DC Motor"
  };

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

  function analyzeNetlist(c, eng) {
    const parts = c.parts || [];
    const nl = eng.buildNetlist(c);
    const nodeToLabels = new Map();
    for (const [lbl, nid] of nl.labelToNode.entries()) {
      if (!nodeToLabels.has(nid)) nodeToLabels.set(nid, []);
      nodeToLabels.get(nid).push(lbl);
    }
    nodeToLabels.set(0, ["GND (0 V)"]);

    const res = [], caps = [], inds = [], vdcs = [], vsins = [], diodes = [], leds = [], opamps = [], comps = [], fets = [], bjts = [];
    const bom = [];

    parts.forEach((p, idx) => {
      if (p.t === "gnd" || p.t === "tp") return;
      const ns = nl.partNodes[idx] || [];
      const netNames = [...new Set(ns.map(n => (nodeToLabels.get(n) || ["N" + n])[0]))];
      const val = eng.partValText(p, {}) || (p.p && (p.p.model || p.p.variant)) || "—";
      bom.push({
        id: p.id,
        type: TYPE_NAMES[p.t] || p.t.toUpperCase(),
        rawType: p.t,
        val,
        nets: netNames.join(", ")
      });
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
    });

    const vSupply = vdcs.length ? Math.max(...vdcs.map(v => Math.abs((v.p && v.p.v) || 5))) : (c.vRange || 5);
    const vInPk = vsins.length ? Math.abs((vsins[0].p && vsins[0].p.amp) || 1) : vSupply;
    const fIn = vsins.length ? ((vsins[0].p && vsins[0].p.freq) || 1000) : 1000;

    return { nl, bom, res, caps, inds, vdcs, vsins, diodes, leds, opamps, comps, fets, bjts, vSupply, vInPk, fIn };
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
    } else if (m === "opamp_inv") {
      eqs.push({ title: "Closed-Loop Inverting Gain", tex: "A_v = \\frac{V_{\\text{out}}}{V_{\\text{in}}} = -\\frac{R_f}{R_{\\text{in}}}, \\quad Z_{\\text{in}} = R_{\\text{in}}" });
      eqs.push({ title: "Closed-Loop Bandwidth", tex: "f_{-3\\text{dB}} = \\frac{\\text{GBW}}{1 + R_f / R_{\\text{in}}}" });
    } else if (m === "opamp_noninv") {
      eqs.push({ title: "Closed-Loop Non-Inverting Gain", tex: "A_v = 1 + \\frac{R_f}{R_1}, \\quad Z_{\\text{in}} \\to \\infty" });
      eqs.push({ title: "Gain-Bandwidth Trade-off", tex: "f_{-3\\text{dB}} = \\frac{\\text{GBW}}{A_v}" });
    } else if (m === "oscillator") {
      eqs.push({ title: "Barkhausen Oscillation Criterion", tex: "|A\\beta(j\\omega_0)| = 1, \\quad \\angle A\\beta(j\\omega_0) = 0^\\circ \\pmod{360^\\circ}" });
      eqs.push({ title: "RC / LC Oscillation Frequency", tex: "f_0 = \\frac{1}{2\\pi R C} \\quad \\text{or} \\quad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}" });
    } else if (m === "lowpass" || m === "highpass" || m === "bandpass" || m === "notch") {
      eqs.push({ title: "Corner / Resonant Frequency", tex: "f_c = \\frac{1}{2\\pi R C}, \\quad |H(j\\omega)| = \\frac{1}{\\sqrt{1 + (\\omega / \\omega_c)^2}}" });
      eqs.push({ title: "Phase Shift & Group Delay", tex: "\\phi(\\omega) = -\\arctan\\!\\left(\\frac{f}{f_c}\\right), \\quad \\tau_g = -\\frac{d\\phi}{d\\omega}" });
    } else if (m === "class_ab" || m === "class_b") {
      eqs.push({ title: "Output Swing & Load Power", tex: "P_L = \\frac{V_{\\text{out,pk}}^2}{2 R_L}, \\quad \\eta_{\\max} = \\frac{\\pi}{4} \\approx 78.5\\%" });
      eqs.push({ title: "Quiescent Bias & Crossover Mitigation", tex: "V_{\\text{bias}} = V_{BE,N} + V_{BE,P} \\approx 1.3\\,\\text{V}" });
    } else if (info.comps.length >= 2) {
      eqs.push({ title: "Window Comparator Thresholds", tex: "V_{\\text{HI}} = V_{CC} \\frac{R_2}{R_1 + R_2}, \\quad V_{\\text{LO}} = V_{CC} \\frac{R_4}{R_3 + R_4}" });
      eqs.push({ title: "Alarm Output Current (LED / Load)", tex: "I_{\\text{LED}} = \\frac{V_{\\text{OH}} - V_F}{R_{\\text{limit}}}, \\quad P_R = I_{\\text{LED}}^2 R_{\\text{limit}}" });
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
    // 1. Recommended real-world ICs / components
    if (info.comps.length) {
      notes.push({
        head: "Real-World Device Selection",
        body: "Use dedicated fast comparators such as LM393 (open-collector dual), TLV3501 (push-pull rail-to-rail), or automotive-grade LM2903-Q1 rather than general-purpose op-amps to avoid output latch-up and slow slew recovery."
      });
    } else if (info.opamps.length) {
      notes.push({
        head: "Real-World Op-Amp Selection",
        body: "For precision low-noise operation select OPA2134 / NE5532 (dual-supply audio/analog) or OPA320 / MCP6002 (single-supply rail-to-rail). Always place 100 nF X7R ceramic decoupling capacitors within 3 mm of VCC/VEE pins."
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
    } else {
      notes.push({
        head: "Component Tolerance & Ratings",
        body: "Use 1% metal-film resistors (0603/0805 or 1/4 W axial) for precision ratios and C0G/NP0 ceramics for timing or filter capacitors to prevent DC-bias capacitance drop (X5R/X7R can lose 40–60% capacitance near rated voltage)."
      });
    }

    // 2. PCB Layout & Parasitics
    notes.push({
      head: "PCB Layout, Grounding & Parasitics",
      body: info.inds.length || /buck|boost|switch|osc|rf|tline/.test(c.mode || nameL)
        ? "Minimize the high-di/dt switching loop area (input cap → switch → diode/inductor → ground return). Use a continuous solid ground plane beneath signal traces and keep feedback nodes compact and shielded from switch-node dv/dt."
        : "Keep high-impedance summing/input nodes short with guard rings if needed, star-route high-current return paths (LEDs, loads, power stages) separately from sensitive reference dividers so ground bounce never corrupts thresholds."
    });

    // 3. Failure Modes & Diagnostics
    notes.push({
      head: "Failure Modes & Bench Verification",
      body: "Verify DC bias rails first with a current-limited bench supply before injecting AC/sensor stimuli. Probe with a 10× oscilloscope probe (10 MΩ || 12 pF) to avoid loading high-impedance RC or feedback nodes and inducing spurious oscillation."
    });

    return notes;
  }

  function buildInterfaces(c, info) {
    const vcc = info.vSupply;
    const rMin = info.res.length ? Math.min(...info.res.map(r => (r.p && r.p.r) || 1000)) : 1000;
    const rMax = info.res.length ? Math.max(...info.res.map(r => (r.p && r.p.r) || 1000)) : 10000;
    const rows = [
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
    return rows;
  }

  function buildNumericalProblems(c, info, eng) {
    const problems = [];
    const sliders = c.sliders || [];
    const s0 = sliders[0];
    const s1 = sliders[1];
    const mna = eng.getCachedMna(c, {});

    // Problem 1: Tailored directly to real component values from the circuit!
    if (info.comps.length >= 2 && info.res.length >= 4) {
      // Window detector / dual-comparator exact calculation (e.g., #237!)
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
        statement: `Using the exact resistor network in this circuit (${info.res[0].id} = ${fEng(r1, "Ω")}, ${info.res[1].id} = ${fEng(r2, "Ω")}, ${info.res[2].id} = ${fEng(r3, "Ω")}, ${info.res[3].id} = ${fEng(r4, "Ω")}) with V_CC = ${vcc.toFixed(1)} V, calculate the upper alarm threshold V_HI, lower alarm threshold V_LO, and the safe window width ΔV_win.`,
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
          statement: `When the upper alarm triggers (V_OH ≈ ${(vcc - 0.1).toFixed(1)} V) and drives ${info.leds[0].id} (V_F = 1.85 V) through ${info.res[4].id} = ${fEng(rLed, "Ω")}, compute the LED forward current I_LED and resistor power dissipation P_R.`,
          steps: [
            `I_{\\text{LED}} = \\frac{V_{\\text{OH}} - V_F}{${info.res[4].id}} = \\frac{${(vcc - 0.1).toFixed(1)} - 1.85}{${rLed}} = \\mathbf{${fEng(iLed, "A")}}`,
            `P_R = I_{\\text{LED}}^2 \\cdot ${info.res[4].id} = (${(iLed * 1e3).toFixed(2)}\\,\\text{mA})^2 \\times ${rLed}\\,\\Omega = \\mathbf{${fEng(pRes, "W")}}`
          ],
          preset: { label: "High-Alarm Active (LED Conducting)", params: s0 ? { [s0.id + "." + s0.prop]: s0.val } : {}, phase: 0.50 }
        });
      }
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
        statement: `If ${info.res[0].id} is doubled from ${fEng(r1, "Ω")} to ${fEng(rNew, "Ω")} while keeping ${info.caps[0].id} fixed, what is the new corner frequency f_c' and reactance |X_C| at f_c'?`,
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
        statement: `Given ${info.inds[0].id} = ${fEng(l1, "H")}, load/series resistance ${fEng(r1, "Ω")}, and input rail V_in = ${vcc.toFixed(1)} V at f_sw = 50 kHz (D = 0.5), find the inductor ripple ΔI_L and natural time constant τ_L = L/R.`,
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
        statement: `With V_S = ${vcc.toFixed(1)} V across ${info.res[0].id} = ${fEng(r1, "Ω")} and ${info.res[1].id} = ${fEng(r2, "Ω")}, calculate the divider node voltage V_node, series branch current I, and total power dissipated P_total.`,
        steps: [
          `I = \\frac{V_S}{${info.res[0].id} + ${info.res[1].id}} = \\frac{${vcc.toFixed(1)}}{${fEng(r1 + r2, "\\Omega")}} = \\mathbf{${fEng(iSer, "A")}}`,
          `V_{\\text{node}} = I \\cdot ${info.res[1].id} = \\mathbf{${vDiv.toFixed(3)}\\,\\text{V}}`,
          `P_{\\text{total}} = V_S \\cdot I = \\mathbf{${fEng(pTot, "W")}}`
        ],
        preset: { label: "Nominal DC Operating Point", params: {}, phase: 0.1 }
      });
    }

    // Add a live parameter-sweep interactive problem for every circuit that has sliders
    if (s0) {
      const hiVal = s0.max;
      const loVal = s0.min;
      problems.push({
        id: "p_sweep",
        title: `Problem ${problems.length + 1} — Interactive Parameter Sweep on ${s0.label}`,
        statement: `Vary ${s0.label} from its nominal value (${fEng(s0.val, s0.unit)}) to its upper limit (${fEng(hiVal, s0.unit)}) and observe how node voltages, branch current magnitude, and waveform shape respond in real time.`,
        steps: [
          `\\text{Nominal: } ${s0.id} = ${fEng(s0.val, s0.unit)} \\quad \\longrightarrow \\quad \\text{Upper test point: } ${s0.id}' = ${fEng(hiVal, s0.unit)}`,
          `\\text{Ratio } \\frac{${s0.id}'}{${s0.id}} = \\mathbf{${(hiVal / Math.max(1e-12, s0.val)).toFixed(2)}\\times} \\text{ (click Animate below to verify on live oscilloscope)}`
        ],
        preset: {
          label: `Max ${s0.label} (${fEng(hiVal, s0.unit)})`,
          params: { [s0.id + "." + s0.prop]: hiVal },
          phase: 0.35
        }
      });
    }

    // Add a verified MNA Node-Voltage check problem if MNA returned labeled nets
    if (mna && mna.nl.labelToNode.size > 0 && problems.length < 3) {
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
          statement: `Perform a Modified Nodal Analysis (KCL) check at mid-cycle on the labeled circuit nets and verify that conventional current flows strictly from higher-potential to lower-potential nodes across every passive branch.`,
          steps: [
            entries.join(", \\quad "),
            `\\sum I_{\\text{entering node}} = \\sum I_{\\text{leaving node}} = 0 \\;\\text{(verified by live KCL solver)}`
          ],
          preset: { label: "Live Node Voltage & Current Flow Check", params: {}, phase: 0.5 }
        });
      }
    }

    return problems;
  }

  window.__ECL_DETAIL_GEN = function (c, eng) {
    const info = analyzeNetlist(c, eng);
    return {
      bom: info.bom,
      equations: buildEquations(c, info),
      appNotes: buildAppNotes(c, info),
      interfaces: buildInterfaces(c, info),
      problems: buildNumericalProblems(c, info, eng)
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
    else if (p.t === 'cap' && nodes.length >= 2) lines.push(`${p.id} ${nodes[0]} ${nodes[1]} ${pr.c ?? 1e-6}`);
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
  lines.push(c.ac ? '.tran 0 10m 0 10u' : '.tran 0 20m 0 20u');
  lines.push('.end');
  return lines.join('\n');
};

window.generatePythonScript = function(c) {
  if (!c) return '';
  const probes = (c.probes || ['V_out']).map(p => `"${p}"`).join(', ');
  const sliders = (c.sliders || []).map(s => `${s.id}_${s.prop} = ${s.val}  # ${s.label} (${s.unit || 'unitless'})`).join('\n');
  return `import numpy as np
import matplotlib.pyplot as plt

# Circuit #${c.num}: ${c.name} (${c.cat})
${sliders || '# No tunable parameters'}

t = np.linspace(0, 0.02, 1000)
# Representative transient response for ${c.slug}
v_range = ${c.vRange || 5}
${c.ac ? `y = v_range * 0.5 * np.sin(2 * np.pi * 1000 * t)` : `y = v_range * (1 - np.exp(-t / 0.002))`}

plt.figure(figsize=(8, 4))
plt.plot(t * 1e3, y, label=${probes.split(',')[0] || '"Signal"'})
plt.title("#${c.num} ${c.name}")
plt.xlabel("Time (ms)")
plt.ylabel("Voltage (V)")
plt.grid(True, alpha=0.3)
plt.legend()
plt.tight_layout()
plt.show()
`;
};
