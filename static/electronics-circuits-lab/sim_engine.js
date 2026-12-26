// Shared Circuit Simulation, MNA Solver, KCL Current Flow & IEEE Schematic Renderer (v32)
function fmtEng(v, unit) {
  if (v === undefined || v === null || !isFinite(v)) return "";
  const a = Math.abs(v);
  if (a === 0) return "0" + (unit ? " " + unit : "");
  const pref = [[1e9,"G"],[1e6,"M"],[1e3,"k"],[1,""],[1e-3,"m"],[1e-6,"µ"],[1e-9,"n"],[1e-12,"p"]];
  for (const [m, p] of pref) {
    if (a >= m * 0.999) {
      const n = v / m;
      const s = Math.abs(n - Math.round(n)) < 0.01 ? String(Math.round(n)) : (Math.abs(n) < 10 ? n.toFixed(2).replace(/\.?0+$/,"") : n.toFixed(1).replace(/\.0$/,""));
      return s + (p || unit ? " " + p + (unit || "") : "");
    }
  }
  return v.toExponential(1) + (unit ? " " + unit : "");
}

function getLiveProp(part, liveParams, prop) {
  const k = part.id + "." + prop;
  if (liveParams && liveParams[k] !== undefined) return liveParams[k];
  return part.p ? part.p[prop] : undefined;
}

function partValText(part, liveParams) {
  const gp = pr => getLiveProp(part, liveParams, pr);
  switch (part.t) {
    case "res": { const r = gp("r"); return r !== undefined ? fmtEng(r, "Ω") : ""; }
    case "cap": { const c = gp("c"); return c !== undefined ? fmtEng(c, "F") : ""; }
    case "ind": { const l = gp("l"); return l !== undefined ? fmtEng(l, "H") : ""; }
    case "vdc": case "battery": { const v = gp("v"); return v !== undefined ? fmtEng(v, "V") : ""; }
    case "vsin": {
      const amp = gp("amp"), fr = gp("freq");
      return (amp !== undefined ? fmtEng(amp, "V") : "") + (fr ? " " + fmtEng(fr, "Hz") : "");
    }
    case "vpulse": { const v2 = gp("v2"); return v2 !== undefined ? fmtEng(v2, "V") : "PULSE"; }
    case "vsquare": { const vh = gp("vhi"); return vh !== undefined ? fmtEng(vh, "V") : "SQ"; }
    case "idc": case "isin": { const iv = gp("i"); return iv !== undefined ? fmtEng(iv, "A") : ""; }
    case "diode": return part.v === "zener" && gp("bv") ? fmtEng(gp("bv"), "V") : (part.v === "schottky" ? "Sch" : "");
    case "pot": { const r = gp("r"); return r !== undefined ? fmtEng(r, "Ω") : ""; }
    case "ldo": { const vs = gp("vset"); return vs !== undefined ? fmtEng(vs, "V") : "LDO"; }
    default: return "";
  }
}

// 2D Bounding-Box Collision Avoidance + Exact IEEE/IEC Schematic Renderer + Physics-Oriented Current Glow

// Real Modified Nodal Analysis (MNA) Transient Solver & KCL Wire-Current Flow Engine
// Solves netlist extracted directly from circuit parts, pins, wires, and net labels.

function buildNetlist(bsc) {
  const ptIdx = new Map();
  const pts = [];
  const getPt = (x, y) => {
    const k = x + "," + y;
    let id = ptIdx.get(k);
    if (id === undefined) {
      id = pts.length;
      pts.push([x, y]);
      ptIdx.set(k, id);
    }
    return id;
  };

  for (const w of (bsc.wires || [])) { getPt(w[0], w[1]); getPt(w[2], w[3]); }
  for (const p of (bsc.parts || [])) { for (const pin of (p.pins || [])) getPt(pin[0], pin[1]); }
  for (const l of (bsc.labels || [])) { getPt(l[1], l[2]); }

  const parent = new Int32Array(pts.length);
  for (let i = 0; i < pts.length; i++) parent[i] = i;
  const find = (a) => { while (parent[a] !== a) { parent[a] = parent[parent[a]]; a = parent[a]; } return a; };
  const union = (a, b) => { const ra = find(a), rb = find(b); if (ra !== rb) parent[ra] = rb; };

  // 1. Connect wire endpoints (and any points lying directly on a wire segment!)
  const wires = bsc.wires || [];
  for (const w of wires) {
    const u = getPt(w[0], w[1]), v = getPt(w[2], w[3]);
    union(u, v);
    const minx = Math.min(w[0], w[2]), maxx = Math.max(w[0], w[2]);
    const miny = Math.min(w[1], w[3]), maxy = Math.max(w[1], w[3]);
    if (w[0] === w[2] || w[1] === w[3]) {
      for (let i = 0; i < pts.length; i++) {
        const px = pts[i][0], py = pts[i][1];
        if (w[0] === w[2] && px === w[0] && py >= miny && py <= maxy) union(u, i);
        else if (w[1] === w[3] && py === w[1] && px >= minx && px <= maxx) union(u, i);
      }
    }
  }

  // 2. Connect identical net labels (e.g. VCC, VEE, VDD, GND, IN, OUT, etc.)
  const labelGroups = new Map();
  for (const l of (bsc.labels || [])) {
    const name = String(l[0] || "").trim().toUpperCase();
    if (!name) continue;
    const pid = getPt(l[1], l[2]);
    if (!labelGroups.has(name)) labelGroups.set(name, []);
    labelGroups.get(name).push(pid);
  }
  for (const [name, ids] of labelGroups.entries()) {
    for (let i = 1; i < ids.length; i++) union(ids[0], ids[i]);
  }

  // 3. Identify ground node (all gnd parts + GND/0/VSS labels)
  const gndRoots = new Set();
  for (const p of (bsc.parts || [])) {
    if (p.t === "gnd" && p.pins && p.pins.length) {
      gndRoots.add(find(getPt(p.pins[0][0], p.pins[0][1])));
    }
  }
  for (const gn of ["GND", "0", "VSS", "AGND", "DGND"]) {
    if (labelGroups.has(gn)) {
      for (const pid of labelGroups.get(gn)) gndRoots.add(find(pid));
    }
  }
  // Merge all ground roots together
  let gndRoot = -1;
  for (const r of gndRoots) {
    if (gndRoot === -1) gndRoot = r;
    else union(gndRoot, r);
  }
  if (gndRoot !== -1) gndRoot = find(gndRoot);

  // If no explicit ground part, pick negative terminal of first voltage source
  if (gndRoot === -1) {
    for (const p of (bsc.parts || [])) {
      if ((p.t === "vdc" || p.t === "vsin" || p.t === "vpulse" || p.t === "vsquare" || p.t === "battery") && p.pins && p.pins.length >= 2) {
        gndRoot = find(getPt(p.pins[1][0], p.pins[1][1]));
        break;
      }
    }
  }

  // 4. Assign compact node indices: 0 = ground, 1..numNodes = active nodes
  const rootToNode = new Map();
  if (gndRoot !== -1) rootToNode.set(gndRoot, 0);
  let numNodes = 0;
  for (let i = 0; i < pts.length; i++) {
    const r = find(i);
    if (!rootToNode.has(r)) {
      numNodes++;
      rootToNode.set(r, numNodes);
    }
  }

  const ptNode = new Int32Array(pts.length);
  for (let i = 0; i < pts.length; i++) ptNode[i] = rootToNode.get(find(i));

  const labelToNode = new Map();
  for (const [name, ids] of labelGroups.entries()) {
    labelToNode.set(name, ptNode[ids[0]]);
  }

  const partNodes = (bsc.parts || []).map(p => (p.pins || []).map(pin => ptNode[getPt(pin[0], pin[1])]));
  const partPtIds = (bsc.parts || []).map(p => (p.pins || []).map(pin => getPt(pin[0], pin[1])));

  return { pts, ptIdx, getPt, ptNode, numNodes, labelToNode, partNodes, partPtIds };
}

function solveLinearSystem(A, b, n) {
  // Gaussian elimination with partial pivoting (in-place on flat Float64Array A[n*n], b[n])
  for (let col = 0; col < n; col++) {
    let pivot = col;
    let maxVal = Math.abs(A[col * n + col]);
    for (let row = col + 1; row < n; row++) {
      const v = Math.abs(A[row * n + col]);
      if (v > maxVal) { maxVal = v; pivot = row; }
    }
    if (maxVal < 1e-14) {
      A[col * n + col] = 1e-12;
    } else if (pivot !== col) {
      for (let k = col; k < n; k++) {
        const tmp = A[col * n + k]; A[col * n + k] = A[pivot * n + k]; A[pivot * n + k] = tmp;
      }
      const tb = b[col]; b[col] = b[pivot]; b[pivot] = tb;
    }
    const diag = A[col * n + col];
    for (let row = col + 1; row < n; row++) {
      const factor = A[row * n + col] / diag;
      if (factor === 0) continue;
      for (let k = col + 1; k < n; k++) A[row * n + k] -= factor * A[col * n + k];
      b[row] -= factor * b[col];
    }
  }
  const x = new Float64Array(n);
  for (let row = n - 1; row >= 0; row--) {
    let sum = b[row];
    for (let k = row + 1; k < n; k++) sum -= A[row * n + k] * x[k];
    x[row] = sum / (A[row * n + row] || 1e-12);
    if (!Number.isFinite(x[row])) x[row] = 0;
  }
  return x;
}

function evalPartParam(part, liveParams, prop, fb) {
  const k = part.id + "." + prop;
  if (liveParams && liveParams[k] !== undefined && Number.isFinite(liveParams[k])) return liveParams[k];
  if (part.p && part.p[prop] !== undefined && Number.isFinite(part.p[prop])) return part.p[prop];
  return fb;
}

function solveMnaCircuit(bsc, liveParams, numSteps = 120) {
  const nl = buildNetlist(bsc);
  const N = nl.numNodes;
  if (N <= 0 || N > 120) return null; // guard extreme digital matrices

  const parts = bsc.parts || [];
  // Determine simulation time span T_sim from sources or RC/RL constants
  let maxFreq = 0, minTau = 1e9;
  let hasTimeVarying = false;
  let maxSupply = 5;
  for (const p of parts) {
    if (p.t === "vdc" || p.t === "battery") {
      const v = Math.abs(evalPartParam(p, liveParams, "v", 5));
      if (v > maxSupply) maxSupply = v;
    } else if (p.t === "vsin") {
      hasTimeVarying = true;
      const f = evalPartParam(p, liveParams, "freq", 1000);
      if (f > maxFreq) maxFreq = f;
    } else if (p.t === "vsquare" || p.t === "vpulse") {
      hasTimeVarying = true;
      const f = evalPartParam(p, liveParams, "freq", 0);
      const per = evalPartParam(p, liveParams, "period", f > 0 ? 1 / f : 1e-3);
      if (per > 0 && (1 / per) > maxFreq) maxFreq = 1 / per;
    } else if (p.t === "vpwl" || p.t === "asensor" || p.t === "vfunc") {
      hasTimeVarying = true;
    }
  }
  let rRef = 1000, cRef = 0, lRef = 0;
  for (const p of parts) {
    if (p.t === "res") rRef = Math.max(10, evalPartParam(p, liveParams, "r", 1000));
    if (p.t === "cap") cRef = Math.max(cRef, evalPartParam(p, liveParams, "c", 1e-6));
    if (p.t === "ind") lRef = Math.max(lRef, evalPartParam(p, liveParams, "l", 1e-3));
  }
  if (cRef > 0) minTau = Math.min(minTau, rRef * cRef);
  if (lRef > 0) minTau = Math.min(minTau, lRef / Math.max(1, rRef));

  const T_sim = maxFreq > 0 ? (2.0 / maxFreq) : (minTau < 1e8 ? Math.max(1e-6, Math.min(0.2, minTau * 6)) : 0.02);
  const dt = T_sim / numSteps;

  // State arrays for capacitors (prev voltage) and inductors (prev current)
  const capV = new Float64Array(parts.length);
  const hasSource = parts.some(pt => ['vdc','vsin','vpulse','vsquare','vpwl','idc','isin','ifunc','vfunc'].includes(pt.t));
  for (let pi = 0; pi < parts.length; pi++) {
    if (parts[pi].t === 'cap') {
      if (parts[pi].p && Number.isFinite(parts[pi].p.ic)) capV[pi] = parts[pi].p.ic;
      else if (!hasSource && Number.isFinite(bsc.vRange)) capV[pi] = bsc.vRange;
    }
  }
  const indI = new Float64Array(parts.length);
  const nodeHistory = Array.from({ length: N + 1 }, () => new Float64Array(numSteps));
  const V = new Float64Array(N + 1); // V[0] = 0 always
  const A = new Float64Array(N * N);
  const b = new Float64Array(N);

  const stampG = (n1, n2, g) => {
    if (!Number.isFinite(g) || g === 0) return;
    if (n1 > 0) A[(n1 - 1) * N + (n1 - 1)] += g;
    if (n2 > 0) A[(n2 - 1) * N + (n2 - 1)] += g;
    if (n1 > 0 && n2 > 0) {
      A[(n1 - 1) * N + (n2 - 1)] -= g;
      A[(n2 - 1) * N + (n1 - 1)] -= g;
    }
  };
  const stampI = (nFrom, nTo, curr) => {
    // Current flowing FROM nFrom TO nTo: leaves nFrom (-curr), enters nTo (+curr)
    if (!Number.isFinite(curr) || curr === 0) return;
    if (nFrom > 0) b[nFrom - 1] -= curr;
    if (nTo > 0) b[nTo - 1] += curr;
  };
  const stampVSource = (nPos, nNeg, val, rSer = 0.02) => {
    const g = 1 / rSer;
    stampG(nPos, nNeg, g);
    stampI(nNeg, nPos, g * val);
  };

  // Detect if circuit has nonlinear elements
  let hasNonlinear = false;
  for (const p of parts) {
    if (["diode", "led", "zener", "opamp", "comparator", "npn", "pnp", "nmos", "pmos", "vswitch", "gate", "not", "and", "or", "xor", "nand", "nor", "ldo"].includes(p.t)) {
      hasNonlinear = true;
      break;
    }
  }
  const maxIter = hasNonlinear ? 6 : 1;

  for (let step = 0; step < numSteps; step++) {
    const t = step * dt;
    const u = step / Math.max(1, numSteps - 1);

    for (let iter = 0; iter < maxIter; iter++) {
      A.fill(0);
      b.fill(0);
      // Small gmin to ground for guaranteed invertibility
      for (let i = 0; i < N; i++) A[i * N + i] += 1e-8;

      for (let pi = 0; pi < parts.length; pi++) {
        const p = parts[pi];
        const ns = nl.partNodes[pi];
        if (!ns || !ns.length) continue;
        const ttype = p.t;

        if (ttype === "gnd" || ttype === "tp") continue;

        if (ttype === "res" || ttype === "ntc" || ttype === "lamp" || ttype === "fuse") {
          const r = Math.max(0.05, evalPartParam(p, liveParams, "r", ttype === "fuse" ? 0.1 : (ttype === "lamp" ? 100 : 1000)));
          if (ns.length >= 2) stampG(ns[0], ns[1], 1 / r);
        } else if (ttype === "pot" && ns.length >= 3) {
          const rTot = Math.max(10, evalPartParam(p, liveParams, "r", 10000));
          const pos = Math.max(0.02, Math.min(0.98, evalPartParam(p, liveParams, "pos", 0.5)));
          stampG(ns[0], ns[2], 1 / (rTot * pos));
          stampG(ns[2], ns[1], 1 / (rTot * (1 - pos)));
        } else if (ttype === "cap" && ns.length >= 2) {
          const c = Math.max(1e-12, evalPartParam(p, liveParams, "c", 1e-6));
          const geq = Math.min(1e4, c / dt);
          stampG(ns[0], ns[1], geq);
          stampI(ns[1], ns[0], geq * capV[pi]);
        } else if (ttype === "ind" && ns.length >= 2) {
          const l = Math.max(1e-9, evalPartParam(p, liveParams, "l", 1e-3));
          const geq = Math.min(1e4, dt / l);
          stampG(ns[0], ns[1], geq);
          stampI(ns[0], ns[1], indI[pi]);
        } else if ((ttype === "vdc" || ttype === "battery") && ns.length >= 2) {
          const v = evalPartParam(p, liveParams, "v", 5);
          stampVSource(ns[0], ns[1], v, 0.02);
        } else if (ttype === "vsin" && ns.length >= 2) {
          const amp = evalPartParam(p, liveParams, "amp", 1);
          const freq = evalPartParam(p, liveParams, "freq", 1000);
          const dc = evalPartParam(p, liveParams, "dc", 0);
          const ph = evalPartParam(p, liveParams, "phase", 0) * Math.PI / 180;
          const v = dc + amp * Math.sin(2 * Math.PI * freq * t + ph);
          stampVSource(ns[0], ns[1], v, 0.02);
        } else if ((ttype === "vsquare" || ttype === "vpulse") && ns.length >= 2) {
          const v1 = evalPartParam(p, liveParams, "v1", 0);
          const v2 = evalPartParam(p, liveParams, "v2", evalPartParam(p, liveParams, "amp", 5));
          const freq = evalPartParam(p, liveParams, "freq", 0);
          const per = evalPartParam(p, liveParams, "period", freq > 0 ? 1 / freq : T_sim / 2);
          const duty = evalPartParam(p, liveParams, "duty", 0.5);
          const cyc = ((t % per) + per) % per;
          const v = (cyc < per * duty) ? v2 : v1;
          stampVSource(ns[0], ns[1], v, 0.05);
        } else if (ttype === "vpwl" && ns.length >= 2) {
          const isDig = isDigitalCircuit(bsc);
          const v = isDig
            ? (u >= 0.15 && u < 0.85 ? maxSupply : 0)
            : maxSupply * (0.1 + 0.8 * (0.5 - 0.5 * Math.cos(2 * Math.PI * u)));
          stampVSource(ns[0], ns[1], v, 0.05);
        } else if (ttype === "asensor" && ns.length >= 3) {
          // 3-pin analog sensor: pin0=VCC, pin1=GND, pin2=OUT (sweeps 10%..90% of supply so window detectors trigger both alarms!)
          const vcc = Math.max(1, V[ns[0]] || maxSupply);
          const vgnd = V[ns[1]] || 0;
          // Draw realistic quiescent sensor current from VCC to GND (1 mA)
          stampG(ns[0], ns[1], 1 / 5000);
          const vOut = vgnd + (vcc - vgnd) * (0.12 + 0.78 * (0.5 - 0.5 * Math.cos(2 * Math.PI * u)));
          stampVSource(ns[2], ns[1], vOut, 20);
        } else if ((ttype === "diode" || ttype === "led" || ttype === "zener") && ns.length >= 2) {
          const vd = V[ns[0]] - V[ns[1]];
          const vf = ttype === "led" ? 1.85 : (p.p && /schottky/i.test(String(p.p.model || p.p.variant || "")) ? 0.3 : 0.65);
          const vz = ttype === "zener" ? evalPartParam(p, liveParams, "vz", 5.1) : 1e6;
          if (vd >= vf) {
            const gOn = 1 / 8;
            stampG(ns[0], ns[1], gOn);
            stampI(ns[0], ns[1], -gOn * vf);
          } else if (ttype === "zener" && vd <= -vz) {
            const gOn = 1 / 10;
            stampG(ns[0], ns[1], gOn);
            stampI(ns[0], ns[1], gOn * vz);
          } else {
            stampG(ns[0], ns[1], 1e-7);
          }
        } else if ((ttype === "opamp" || ttype === "comparator") && ns.length >= 3) {
          // pins: [in+, in-, out] or 5-pin [in+, in-, out, vcc, vee]
          const vp = V[ns[0]], vn = V[ns[1]];
          let vHi = maxSupply, vLo = -maxSupply;
          if (ns.length >= 5) {
            vHi = V[ns[3]] || maxSupply;
            vLo = V[ns[4]] || 0;
            if (vHi < vLo) { const tmp = vHi; vHi = vLo; vLo = tmp; }
            // Quiescent supply current from VCC to VEE/GND
            stampG(ns[3], ns[4], 1 / 5000);
          } else if (ttype === "comparator") {
            vLo = 0;
          }
          const aol = ttype === "comparator" ? 5000 : 2000;
          const vDiff = vp - vn;
          const vTarget = Math.max(vLo + 0.05, Math.min(vHi - 0.05, aol * vDiff));
          // High-Z inputs
          stampG(ns[0], ns[1], 1e-7);
          // Output stage
          if (Math.abs(aol * vDiff) >= (vHi - vLo) * 0.48 || ttype === "comparator") {
            stampVSource(ns[2], 0, vTarget, 40);
          } else {
            // Linear region VCVS stamp: V(out) - aol*(V(in+)-V(in-)) = 0 via Norton with rOut=40
            const gOut = 1 / 40;
            stampG(ns[2], 0, gOut);
            if (ns[2] > 0) {
              if (ns[0] > 0) A[(ns[2] - 1) * N + (ns[0] - 1)] -= gOut * aol;
              if (ns[1] > 0) A[(ns[2] - 1) * N + (ns[1] - 1)] += gOut * aol;
            }
          }
        } else if ((ttype === "nmos" || ttype === "pmos") && ns.length >= 3) {
          // Common pin orders: [D, G, S] or [G, D, S] -> handle both safely via p.pins
          // In netlist .bsc, MOSFET pins are typically [G, D, S] (pin0=G, pin1=D, pin2=S)
          const nG = ns[0], nD = ns[1], nS = ns[2];
          const vgs = V[nG] - V[nS];
          const on = ttype === "nmos" ? (vgs > 1.8) : (vgs < -1.8);
          stampG(nD, nS, on ? (1 / 0.5) : 1e-7);
          stampG(nG, nS, 1e-8);
        } else if ((ttype === "npn" || ttype === "pnp") && ns.length >= 3) {
          // netlist .bsc BJT pins: [B, C, E]
          const nB = ns[0], nC = ns[1], nE = ns[2];
          const sgn = ttype === "npn" ? 1 : -1;
          const vbe = sgn * (V[nB] - V[nE]);
          if (vbe > 0.62) {
            const gBe = 1 / 200;
            stampG(nB, nE, gBe);
            stampI(nB, nE, -sgn * gBe * 0.62);
            const ib = Math.max(0, (vbe - 0.62) / 200);
            const vce = sgn * (V[nC] - V[nE]);
            const ic = Math.min(100 * ib, Math.max(0, vce / 2));
            stampI(nC, nE, sgn * ic);
            stampG(nC, nE, 1 / 5000);
          } else {
            stampG(nB, nE, 1e-7);
            stampG(nC, nE, 1e-7);
          }
        } else if ((ttype === "vswitch" || ttype === "sw") && ns.length >= 2) {
          const closed = ns.length >= 4 ? ((V[ns[2]] - V[ns[3]]) > 1.5) : (u < 0.5);
          stampG(ns[0], ns[1], closed ? 2.0 : 1e-7);
        } else if (ttype === "ldo" && ns.length >= 3) {
          const vReg = evalPartParam(p, liveParams, "vout", 3.3);
          const vin = V[ns[0]] || maxSupply;
          stampVSource(ns[2], ns[1], Math.min(Math.max(0, vin - 0.3), vReg), 1.0);
        } else if (["gate", "not", "and", "or", "xor", "nand", "nor"].includes(ttype) && ns.length >= 2) {
          const vdd = Math.max(3.3, Math.min(5, maxSupply));
          const outN = ns[ns.length - 1];
          const inA = V[ns[0]] > vdd * 0.5;
          const inB = ns.length >= 3 ? (V[ns[1]] > vdd * 0.5) : false;
          let outBit = !inA;
          if (ttype === "and") outBit = inA && inB;
          else if (ttype === "nand") outBit = !(inA && inB);
          else if (ttype === "or") outBit = inA || inB;
          else if (ttype === "nor") outBit = !(inA || inB);
          else if (ttype === "xor") outBit = inA !== inB;
          stampVSource(outN, 0, outBit ? vdd : 0, 50);
        } else if (ns.length >= 2) {
          // Passive fallback impedance for unmodeled black-box blocks so nodes don't float
          for (let k = 1; k < ns.length; k++) stampG(ns[0], ns[k], 1e-5);
        }
      }

      const sol = solveLinearSystem(A, b, N);
      for (let i = 0; i < N; i++) {
        // Damped update for nonlinear convergence stability
        V[i + 1] = hasNonlinear && iter > 0 ? (0.4 * V[i + 1] + 0.6 * sol[i]) : sol[i];
      }
    }

    // Record step history and advance reactive states
    for (let i = 0; i <= N; i++) nodeHistory[i][step] = V[i];
    for (let pi = 0; pi < parts.length; pi++) {
      const p = parts[pi], ns = nl.partNodes[pi];
      if (!ns || ns.length < 2) continue;
      if (p.t === "cap") {
        capV[pi] = V[ns[0]] - V[ns[1]];
      } else if (p.t === "ind") {
        const l = Math.max(1e-9, evalPartParam(p, liveParams, "l", 1e-3));
        indI[pi] += ((V[ns[0]] - V[ns[1]]) * dt) / l;
      }
    }
  }

  return { nl, nodeHistory, numSteps, T_sim, dt };
}

// Compute exact branch current injected into each point (ptId) at a given simulation step,
// then solve KCL flow across every wire segment to determine TRUE conventional current direction & magnitude!
function computeWireCurrents(bsc, liveParams, mna, stepIdx) {
  if (!mna || !mna.nl) return null;
  const { nl, nodeHistory, dt } = mna;
  const s = Math.max(0, Math.min(mna.numSteps - 1, stepIdx));
  const sPrev = Math.max(0, s - 1);
  const V = new Float64Array(nl.numNodes + 1);
  for (let i = 0; i <= nl.numNodes; i++) V[i] = nodeHistory[i][s];

  // Current injected INTO the wire network at each grid point ptId (+ = leaving component into wire)
  const ptInj = new Float64Array(nl.pts.length);
  const parts = bsc.parts || [];

  for (let pi = 0; pi < parts.length; pi++) {
    const p = parts[pi];
    const ns = nl.partNodes[pi];
    const pids = nl.partPtIds[pi];
    if (!ns || ns.length < 2) continue;
    let iBranch = 0; // positive = flows FROM pin0 TO pin1 INSIDE component -> leaves pin1 into wire, enters pin0 from wire
    if (p.t === "res" || p.t === "ntc" || p.t === "lamp" || p.t === "fuse") {
      const r = Math.max(0.05, evalPartParam(p, liveParams, "r", 1000));
      iBranch = (V[ns[0]] - V[ns[1]]) / r;
      ptInj[pids[0]] -= iBranch;
      ptInj[pids[1]] += iBranch;
    } else if (p.t === "cap") {
      const c = Math.max(1e-12, evalPartParam(p, liveParams, "c", 1e-6));
      const vNow = V[ns[0]] - V[ns[1]];
      const vPrev = nodeHistory[ns[0]][sPrev] - nodeHistory[ns[1]][sPrev];
      iBranch = c * (vNow - vPrev) / Math.max(1e-12, dt);
      ptInj[pids[0]] -= iBranch;
      ptInj[pids[1]] += iBranch;
    } else if (p.t === "ind") {
      const l = Math.max(1e-9, evalPartParam(p, liveParams, "l", 1e-3));
      iBranch = ((V[ns[0]] - V[ns[1]]) * dt) / l;
      ptInj[pids[0]] -= iBranch;
      ptInj[pids[1]] += iBranch;
    } else if (p.t === "diode" || p.t === "led" || p.t === "zener") {
      const vd = V[ns[0]] - V[ns[1]];
      const vf = p.t === "led" ? 1.85 : 0.65;
      if (vd > vf) iBranch = (vd - vf) / 8;
      else if (p.t === "zener" && vd < -evalPartParam(p, liveParams, "vz", 5.1)) iBranch = (vd + evalPartParam(p, liveParams, "vz", 5.1)) / 10;
      ptInj[pids[0]] -= iBranch;
      ptInj[pids[1]] += iBranch;
    } else if (p.t === "vdc" || p.t === "vsin" || p.t === "vpulse" || p.t === "vsquare" || p.t === "battery") {
      // Source pushes current OUT of pin0 (+) and pulls INTO pin1 (-)
      const vNow = V[ns[0]] - V[ns[1]];
      const iEst = Math.sign(vNow || 1) * 0.01;
      ptInj[pids[0]] += iEst;
      ptInj[pids[1]] -= iEst;
    } else if ((p.t === "opamp" || p.t === "comparator") && ns.length >= 3) {
      // Output pin sources current when V(out) > 0.3V, sinks when < -0.3V
      const vOut = V[ns[2]];
      ptInj[pids[2]] += vOut / 200;
      if (ns.length >= 5) {
        ptInj[pids[3]] -= Math.abs(vOut) / 400 + 0.001;
        ptInj[pids[4]] += 0.001;
      }
    } else if (p.t === "asensor" && ns.length >= 3) {
      ptInj[pids[0]] -= 0.001;
      ptInj[pids[1]] += 0.001;
      ptInj[pids[2]] += (V[ns[2]] - V[ns[1]]) / 1000;
    }
  }

  // Group wire segments into connected physical wire graphs and solve tiny Laplacian L * phi = ptInj
  const wires = bsc.wires || [];
  const wireCurrents = new Float64Array(wires.length);
  const adj = new Map();
  for (let wi = 0; wi < wires.length; wi++) {
    const u = nl.getPt(wires[wi][0], wires[wi][1]);
    const v = nl.getPt(wires[wi][2], wires[wi][3]);
    if (!adj.has(u)) adj.set(u, []);
    if (!adj.has(v)) adj.set(v, []);
    adj.get(u).push([v, wi, 1]);
    adj.get(v).push([u, wi, -1]);
  }

  const visited = new Set();
  for (const startPt of adj.keys()) {
    if (visited.has(startPt)) continue;
    const comp = [];
    const q = [startPt];
    visited.add(startPt);
    while (q.length) {
      const cur = q.shift();
      comp.push(cur);
      for (const [nxt] of (adj.get(cur) || [])) {
        if (!visited.has(nxt)) { visited.add(nxt); q.push(nxt); }
      }
    }
    const m = comp.length;
    if (m < 2) continue;
    const localIdx = new Map();
    comp.forEach((p, idx) => localIdx.set(p, idx));
    // Ground-reference last vertex phi[m-1] = 0 so (m-1)x(m-1) system is SPD
    const k = m - 1;
    const L = new Float64Array(k * k);
    const rhs = new Float64Array(k);
    for (let i = 0; i < k; i++) {
      const pid = comp[i];
      rhs[i] = ptInj[pid];
      for (const [nxt] of (adj.get(pid) || [])) {
        const j = localIdx.get(nxt);
        L[i * k + i] += 1;
        if (j < k) L[i * k + j] -= 1;
      }
    }
    const phi = solveLinearSystem(L, rhs, k);
    const getPhi = (pid) => { const idx = localIdx.get(pid); return idx < k ? phi[idx] : 0; };

    for (const pid of comp) {
      for (const [nxt, wi, dir] of (adj.get(pid) || [])) {
        if (dir === 1) {
          wireCurrents[wi] = getPhi(pid) - getPhi(nxt);
        }
      }
    }
  }

  return { wireCurrents, nodeVoltages: V };
}


function drawBscSchematic(ctx, W, H, bsc, liveParams, phase, playing, dark, auditBoxes, opts) {
  // Strict high-contrast theme colors: dark mode = pure white text; light mode = pure black text
  const INK = dark ? "#ffffff" : "#000000";
  const VALINK = dark ? "#e2e8f0" : "#111827";
  const WIRE = dark ? "#e2e8f0" : "#111827";
  const ACC = dark ? "#93c5fd" : "#1d4ed8";
  const GRN = dark ? "#86efac" : "#15803d";
  const RED = dark ? "#fca5a5" : "#dc2626";
  const BGFILL = dark ? "#0f172a" : "#ffffff";
  const FLOW_CORE = dark ? "#fde047" : "#2563eb";
  const FLOW_GLOW = dark ? "rgba(250, 204, 21, 0.36)" : "rgba(37, 99, 235, 0.28)";

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  for (let gx = 16; gx < W; gx += 20) for (let gy = 16; gy < H; gy += 20) ctx.fillRect(gx, gy, 1.1, 1.1);

  let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
  const expand = (x, y) => { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; };
  for (const w of (bsc.wires || [])) { expand(w[0], w[1]); expand(w[2], w[3]); }
  for (const p of (bsc.parts || [])) { for (const pin of (p.pins || [])) expand(pin[0], pin[1]); }
  for (const l of (bsc.labels || [])) { expand(l[1], l[2]); }
  if (minX > maxX) return;

  const padX = 38, padY = 26;
  const spanX = Math.max(4, maxX - minX);
  const spanY = Math.max(4, maxY - minY);
  const scale = Math.min((W - 2 * padX) / spanX, (H - 2 * padY) / spanY, 26);
  const fs = Math.max(7.6, Math.min(10.2, scale * 0.66));
  const fsVal = Math.max(7.0, fs - 0.8);
  const offX = (W - spanX * scale) / 2 - minX * scale;
  const offY = (H - spanY * scale) / 2 - minY * scale;
  const X = gx => offX + gx * scale;
  const Y = gy => offY + gy * scale;

  // Obstacle & label collision registry
  const obsBoxes = [];   // component bodies & wires
  const lblBoxes = [];   // placed text & badges
  const addObs = (x1, y1, x2, y2) => obsBoxes.push([Math.min(x1,x2), Math.min(y1,y2), Math.max(x1,x2), Math.max(y1,y2)]);
  const ovArea = (a, b) => {
    const ix = Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0]));
    const iy = Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
    return ix * iy;
  };
  const scoreBox = (box) => {
    let pen = 0;
    if (box[0] < 3) pen += (3 - box[0]) * 50;
    if (box[1] < 3) pen += (3 - box[1]) * 50;
    if (box[2] > W - 3) pen += (box[2] - (W - 3)) * 50;
    if (box[3] > H - 3) pen += (box[3] - (H - 3)) * 50;
    for (const lb of lblBoxes) pen += ovArea(box, lb) * 120;
    for (const ob of obsBoxes) pen += ovArea(box, ob) * 4.0;
    return pen;
  };
  const pickBestSlot = (candidates) => {
    let best = candidates[0], bestScore = Infinity;
    for (const c of candidates) {
      const s = scoreBox(c.box);
      if (s < bestScore) { bestScore = s; best = c; if (s === 0) break; }
    }
    lblBoxes.push(best.box);
    // Optional live node voltage pills (used on detailed circuit page)
  if (opts && opts.showVoltages && mnaCache && flowData && flowData.nodeVoltages) {
    const nv = flowData.nodeVoltages;
    const seenLbl = new Set();
    ctx.save();
    ctx.font = "600 " + Math.max(7.2, fsVal - 0.3).toFixed(1) + "px 'KaTeX_Main', Georgia, serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    for (const l of (bsc.labels || [])) {
      const name = String(l[0] || "").trim().toUpperCase();
      if (!name || seenLbl.has(name) || name === "GND") continue;
      const nid = mnaCache.nl.labelToNode.get(name);
      if (nid === undefined || nid === 0) continue;
      seenLbl.add(name);
      const val = nv[nid];
      if (!Number.isFinite(val)) continue;
      const vStr = (Math.abs(val) < 0.005 ? "0.00" : val.toFixed(2)) + " V";
      const lx = X(l[1]) + 8, ly = Y(l[2]) + 11;
      const tw = ctx.measureText(vStr).width + 6;
      ctx.fillStyle = dark ? "rgba(37,99,235,0.88)" : "rgba(29,78,216,0.92)";
      ctx.fillRect(lx, ly - 5.5, tw, 11);
      ctx.fillStyle = "#ffffff";
      ctx.fillText(vStr, lx + 3, ly);
    }
    ctx.restore();
  }

  if (auditBoxes) auditBoxes.push({ box: best.box, text: best.text || '' });
    return best;
  };

  // Register wire segments as slim obstacles so labels avoid crossing wires
  for (const w of (bsc.wires || [])) {
    const x1 = X(w[0]), y1 = Y(w[1]), x2 = X(w[2]), y2 = Y(w[3]);
    addObs(x1 - 2.5, y1 - 2.5, x2 + 2.5, y2 + 2.5);
  }
  // Pre-register net label anchor zones so part labels prefer the open side away from net flags
  for (const l of (bsc.labels || [])) {
    const lx = X(l[1]), ly = Y(l[2]);
    addObs(lx - 14, ly - 10, lx + 14, ly + 10);
  }
  // Pre-register component body bounding boxes BEFORE placing any text
  for (const part of (bsc.parts || [])) {
    const ps = part.pins || [];
    if (!ps.length) continue;
    let bx1 = 1e9, bx2 = -1e9, by1 = 1e9, by2 = -1e9;
    for (const q of ps) { const px = X(q[0]), py = Y(q[1]); if (px < bx1) bx1 = px; if (px > bx2) bx2 = px; if (py < by1) by1 = py; if (py > by2) by2 = py; }
    const pad = (part.t === "opamp" || part.t === "comparator") ? 10 : (part.t === "gnd" ? 10 : 7);
    addObs(bx1 - pad, by1 - pad, bx2 + pad, by2 + pad);
  }

  const deg = new Map();
  const addNode = (gx, gy) => { const k = gx + "," + gy; deg.set(k, (deg.get(k) || 0) + 1); };
  for (const w of (bsc.wires || [])) { addNode(w[0], w[1]); addNode(w[2], w[3]); }
  for (const p of (bsc.parts || [])) { for (const pin of (p.pins || [])) addNode(pin[0], pin[1]); }

  // 1. Wires
  ctx.strokeStyle = WIRE;
  ctx.lineWidth = 1.6;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  for (const w of (bsc.wires || [])) {
    ctx.moveTo(X(w[0]), Y(w[1]));
    ctx.lineTo(X(w[2]), Y(w[3]));
  }
  ctx.stroke();

  // 2. Physically-oriented glowing current flow along topological wire paths (only when playing!)
  // TRUE physics-based MNA + KCL directional current flow & energized wire glow
  const mnaCache = (opts && opts.mna) ? opts.mna : getCachedMna(bsc, liveParams);
  const stepIdx = mnaCache ? (Math.floor((((phase % 1) + 1) % 1) * mnaCache.numSteps) % mnaCache.numSteps) : 0;
  const flowData = mnaCache ? computeWireCurrents(bsc, liveParams, mnaCache, stepIdx) : null;

  if (playing) {
    const wires = bsc.wires || [];
    const wc = flowData ? flowData.wireCurrents : null;
    let maxI = 0;
    if (wc) {
      for (let i = 0; i < wc.length; i++) maxI = Math.max(maxI, Math.abs(wc[i]));
    }
    const useMnaFlow = wc && maxI > 1e-6;
    const isAc = !!bsc.ac;
    const acSign = isAc ? (Math.sin(phase * 2 * Math.PI) >= 0 ? 1 : -1) : 1;

    ctx.save();
    for (let wi = 0; wi < wires.length; wi++) {
      const w = wires[wi];
      let x1 = X(w[0]), y1 = Y(w[1]), x2 = X(w[2]), y2 = Y(w[3]);
      let curr = 0, dir = 1, relMag = 0;
      if (useMnaFlow) {
        curr = wc[wi];
        const absI = Math.abs(curr);
        if (absI < maxI * 0.015) continue; // skip dead / reverse-biased / open branches!
        dir = curr >= 0 ? 1 : -1;
        relMag = Math.min(1, Math.max(0.28, Math.log10(1 + 9 * (absI / maxI))));
      } else {
        // Fallback for autonomous oscillators / black-box blocks: orient from high-potential or top-left
        dir = acSign;
        relMag = 0.72;
      }
      if (dir < 0) { const tx = x1; x1 = x2; x2 = tx; const ty = y1; y1 = y2; y2 = ty; }

      // Subtle energized wire glow proportional to actual branch current
      ctx.strokeStyle = FLOW_GLOW;
      ctx.lineWidth = 2.4 + 2.4 * relMag;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      const dx = x2 - x1, dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      if (len < 12) continue;
      const ang = Math.atan2(dy, dx);
      const speed = 0.45 + 0.45 * relMag;
      const fPhase = (phase * speed) % 1;
      const nDots = Math.max(1, Math.floor(len / 34));
      for (let i = 0; i < nDots; i++) {
        let u = ((i / nDots) + fPhase) % 1;
        if (u < 0) u += 1;
        const px = x1 + dx * u;
        const py = y1 + dy * u;
        // Soft outer halo
        ctx.fillStyle = FLOW_GLOW;
        ctx.beginPath();
        ctx.arc(px, py, 3.6 + 1.4 * relMag, 0, Math.PI * 2);
        ctx.fill();
        // Crisp directional current chevron pointing strictly in conventional current direction (+ -> -)
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(ang);
        ctx.fillStyle = FLOW_CORE;
        ctx.beginPath();
        ctx.moveTo(3.6, 0);
        ctx.lineTo(-2.4, -2.5);
        ctx.lineTo(-1.1, 0);
        ctx.lineTo(-2.4, 2.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  // Junction dots
  ctx.fillStyle = INK;
  for (const [k, c] of deg.entries()) {
    if (c >= 3) {
      const [gx, gy] = k.split(",").map(Number);
      ctx.beginPath();
      ctx.arc(X(gx), Y(gy), 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function withTwoPin(p1, p2, fn) {
    const x1 = X(p1[0]), y1 = Y(p1[1]), x2 = X(p2[0]), y2 = Y(p2[1]);
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
    const ang = Math.atan2(dy, dx);
    ctx.save(); ctx.translate(x1, y1); ctx.rotate(ang); fn(L); ctx.restore();
    return { mx: (x1 + x2) / 2, my: (y1 + y2) / 2, horiz: Math.abs(dx) >= Math.abs(dy), L };
  }

  // Collision-free component label placement with dynamic font scaling
  function placePartLabel(mx, my, horiz, id, val, offset = 11) {
    const txt = val ? (id + " " + val) : id;
    ctx.save();
    ctx.font = "600 " + fs.toFixed(1) + "px 'KaTeX_Main', Georgia, serif";
    const tw1 = ctx.measureText(id).width;
    const tw2 = val ? ctx.measureText(val).width * (fsVal / fs) : 0;
    const twInline = ctx.measureText(txt).width;
    const hh = fs * 0.62;
    const h2 = val ? (fs + fsVal + 3) : (fs + 2);
    const off = Math.max(9, Math.min(offset, scale * 0.72 + 4));

    const cands = [];
    if (horiz) {
      for (const dy of [-off, off + 1, -off - 10, off + 11]) {
        cands.push({ mode: "inline", x: mx, y: my + dy, align: "center", text: txt, box: [mx - twInline/2 - 2, my + dy - hh, mx + twInline/2 + 2, my + dy + hh] });
      }
      for (const dx of [-18, 18]) {
        cands.push({ mode: "inline", x: mx + dx, y: my - off, align: "center", text: txt, box: [mx + dx - twInline/2 - 2, my - off - hh, mx + dx + twInline/2 + 2, my - off + hh] });
      }
    } else {
      const mw = Math.max(tw1, tw2);
      for (const [sx, al, dy] of [[mx + off, "left", 0], [mx - off, "right", 0], [mx + off, "left", -9], [mx - off, "right", -9], [mx + off, "left", 9], [mx - off, "right", 9], [mx + off + 8, "left", 0], [mx - off - 8, "right", 0]]) {
        const bx1 = al === "left" ? sx - 1 : sx - mw - 2;
        const bx2 = al === "left" ? sx + mw + 2 : sx + 1;
        cands.push({ mode: "stack", x: sx, y: my + dy, align: al, text: txt, box: [bx1, my + dy - h2/2, bx2, my + dy + h2/2] });
      }
    }
    const chosen = pickBestSlot(cands);
    ctx.textAlign = chosen.align;
    ctx.textBaseline = "middle";
    if (chosen.mode === "inline") {
      ctx.fillStyle = INK;
      ctx.fillText(txt, chosen.x, chosen.y);
    } else {
      ctx.fillStyle = INK;
      ctx.fillText(id, chosen.x, val ? chosen.y - fsVal * 0.55 : chosen.y);
      if (val) {
        ctx.font = fsVal.toFixed(1) + "px 'KaTeX_Main', Georgia, serif";
        ctx.fillStyle = VALINK;
        ctx.fillText(val, chosen.x, chosen.y + fs * 0.55);
      }
    }
    ctx.restore();
  }

  // 3. Draw all parts
  for (const part of (bsc.parts || [])) {
    const pins = part.pins || [];
    const tp = part.t;
    const val = partValText(part, liveParams);

    if (tp === "gnd" && pins.length >= 1) {
      const gx = X(pins[0][0]), gy = Y(pins[0][1]);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + 7);
      ctx.moveTo(gx - 8, gy + 7); ctx.lineTo(gx + 8, gy + 7);
      ctx.moveTo(gx - 5, gy + 10.5); ctx.lineTo(gx + 5, gy + 10.5);
      ctx.moveTo(gx - 2, gy + 14); ctx.lineTo(gx + 2, gy + 14);
      ctx.stroke();
      continue;
    }

    if (tp === "res" && pins.length >= 2) {
      const info = withTwoPin(pins[0], pins[1], L => {
        const bw = Math.min(L * 0.56, 28), s = (L - bw) / 2, step = bw / 6, amp = Math.min(5, scale * 0.34);
        ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s, 0);
        for (let i = 0; i < 6; i++) ctx.lineTo(s + step * (i + 0.5), i % 2 === 0 ? -amp : amp);
        ctx.lineTo(s + bw, 0); ctx.lineTo(L, 0); ctx.stroke();
      });
      placePartLabel(info.mx, info.my, info.horiz, part.id, val, 11);
      continue;
    }

    if (tp === "cap" && pins.length >= 2) {
      const info = withTwoPin(pins[0], pins[1], L => {
        const gap = Math.min(5.5, L * 0.2), h = Math.min(10, scale * 0.6), m = L / 2;
        ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(m - gap / 2, 0);
        ctx.moveTo(m - gap / 2, -h); ctx.lineTo(m - gap / 2, h);
        ctx.moveTo(m + gap / 2, -h); ctx.lineTo(m + gap / 2, h);
        ctx.moveTo(m + gap / 2, 0); ctx.lineTo(L, 0);
        ctx.stroke();
      });
      placePartLabel(info.mx, info.my, info.horiz, part.id, val, 13);
      continue;
    }

    if (tp === "ind" && pins.length >= 2) {
      const info = withTwoPin(pins[0], pins[1], L => {
        const bw = Math.min(L * 0.62, 32), s = (L - bw) / 2, r = bw / 8;
        ctx.strokeStyle = INK; ctx.lineWidth = 1.55;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s, 0);
        for (let i = 0; i < 4; i++) ctx.arc(s + r * (2 * i + 1), 0, r, Math.PI, 0, false);
        ctx.lineTo(L, 0); ctx.stroke();
      });
      placePartLabel(info.mx, info.my, info.horiz, part.id, val, 13);
      continue;
    }

    if ((tp === "diode" || tp === "led" || tp === "photodiode") && pins.length >= 2) {
      const info = withTwoPin(pins[0], pins[1], L => {
        const sz = Math.min(8.5, L * 0.28), m = L / 2;
        ctx.strokeStyle = tp === "led" ? RED : INK; ctx.lineWidth = 1.55;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(m - sz * 0.6, 0); ctx.moveTo(m + sz * 0.6, 0); ctx.lineTo(L, 0); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(m - sz * 0.6, -sz * 0.7); ctx.lineTo(m - sz * 0.6, sz * 0.7); ctx.lineTo(m + sz * 0.6, 0); ctx.closePath(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(m + sz * 0.6, -sz * 0.72); ctx.lineTo(m + sz * 0.6, sz * 0.72);
        if (part.v === "schottky") {
          ctx.moveTo(m + sz * 0.6, -sz * 0.72); ctx.lineTo(m + sz * 0.92, -sz * 0.72); ctx.lineTo(m + sz * 0.92, -sz * 0.44);
          ctx.moveTo(m + sz * 0.6, sz * 0.72); ctx.lineTo(m + sz * 0.28, sz * 0.72); ctx.lineTo(m + sz * 0.28, sz * 0.44);
        } else if (part.v === "zener" || part.v === "tvs") {
          ctx.moveTo(m + sz * 0.6, -sz * 0.72); ctx.lineTo(m + sz * 0.9, -sz * 0.98);
          ctx.moveTo(m + sz * 0.6, sz * 0.72); ctx.lineTo(m + sz * 0.3, sz * 0.98);
        }
        ctx.stroke();
      });
      placePartLabel(info.mx, info.my, info.horiz, part.id, val, 12);
      continue;
    }

    if ((tp === "vdc" || tp === "vsin" || tp === "vpulse" || tp === "vsquare" || tp === "vpwl" || tp === "vfunc" || tp === "battery" || tp === "idc" || tp === "isin" || tp === "ifunc") && pins.length >= 2) {
      const x1 = X(pins[0][0]), y1 = Y(pins[0][1]), x2 = X(pins[1][0]), y2 = Y(pins[1][1]);
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1) || 1;
      const r = Math.min(12, L * 0.32), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
      ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(mx - ux * r, my - uy * r); ctx.moveTo(mx + ux * r, my + uy * r); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.fillStyle = BGFILL; ctx.beginPath(); ctx.arc(mx, my, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = INK; ctx.strokeStyle = INK; ctx.lineWidth = 1.25;
      if (tp === "vsin" || tp === "isin") {
        ctx.beginPath();
        for (let i = -8; i <= 8; i++) {
          const px = mx + (i / 8) * (r * 0.56), py = my - Math.sin((i / 8) * Math.PI) * (r * 0.34);
          if (i === -8) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      } else if (tp === "vpulse" || tp === "vsquare" || tp === "vpwl") {
        const s = r * 0.44;
        ctx.beginPath();
        ctx.moveTo(mx - s, my + s * 0.5); ctx.lineTo(mx - s * 0.3, my + s * 0.5);
        ctx.lineTo(mx - s * 0.3, my - s * 0.5); ctx.lineTo(mx + s * 0.3, my - s * 0.5);
        ctx.lineTo(mx + s * 0.3, my + s * 0.5); ctx.lineTo(mx + s, my + s * 0.5); ctx.stroke();
      } else {
        ctx.font = "bold 9.5px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("+", mx - ux * (r * 0.42), my - uy * (r * 0.42));
        ctx.fillText("−", mx + ux * (r * 0.42), my + uy * (r * 0.42));
      }
      placePartLabel(mx, my, Math.abs(x2 - x1) >= Math.abs(y2 - y1), part.id, val, r + 5);
      continue;
    }

    if ((tp === "npn" || tp === "pnp") && pins.length >= 3) {
      const [pC, pB, pE] = pins.map(p => [X(p[0]), Y(p[1])]);
      const midX = (pC[0] + pE[0]) / 2, midY = (pC[1] + pE[1]) / 2;
      const vx = midX - pB[0], vy = midY - pB[1], vL = Math.hypot(vx, vy) || 1;
      const ux = vx / vL, uy = vy / vL, px = -uy, py = ux;
      const barX = pB[0] + ux * (vL * 0.55), barY = pB[1] + uy * (vL * 0.55);
      const barHalf = Math.min(10, Math.hypot(pC[0] - pE[0], pC[1] - pE[1]) * 0.32);
      const cx = pB[0] + ux * (vL * 0.72), cy = pB[1] + uy * (vL * 0.72);
      const cr = Math.min(13, Math.hypot(pC[0] - pE[0], pC[1] - pE[1]) * 0.42);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pB[0], pB[1]); ctx.lineTo(barX, barY); ctx.stroke();
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(barX - px * barHalf, barY - py * barHalf); ctx.lineTo(barX + px * barHalf, barY + py * barHalf); ctx.stroke();
      const sC = ((pC[0] - barX) * px + (pC[1] - barY) * py) >= 0 ? 1 : -1;
      const c0x = barX + px * (barHalf * 0.45 * sC), c0y = barY + py * (barHalf * 0.45 * sC);
      const e0x = barX - px * (barHalf * 0.45 * sC), e0y = barY - py * (barHalf * 0.45 * sC);
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(c0x, c0y); ctx.lineTo(pC[0], pC[1]); ctx.moveTo(e0x, e0y); ctx.lineTo(pE[0], pE[1]); ctx.stroke();
      const edx = pE[0] - e0x, edy = pE[1] - e0y, eL = Math.hypot(edx, edy) || 1;
      const eux = edx / eL, euy = edy / eL;
      const tipX = tp === "npn" ? e0x + eux * (eL * 0.68) : e0x + eux * (eL * 0.26);
      const tipY = tp === "npn" ? e0y + euy * (eL * 0.68) : e0y + euy * (eL * 0.26);
      const dir = tp === "npn" ? 1 : -1, ah = 5, aw = 3;
      ctx.fillStyle = INK;
      ctx.beginPath(); ctx.moveTo(tipX, tipY);
      ctx.lineTo(tipX - dir * eux * ah - euy * aw, tipY - dir * euy * ah + eux * aw);
      ctx.lineTo(tipX - dir * eux * ah + euy * aw, tipY - dir * euy * ah - eux * aw);
      ctx.closePath(); ctx.fill();
      placePartLabel(cx, cy, false, part.id, "", cr + 4);
      continue;
    }

    if ((tp === "nmos" || tp === "pmos" || tp === "njf" || tp === "pjf" || tp === "igbt") && pins.length >= 3) {
      const [pD, pG, pS] = pins.map(p => [X(p[0]), Y(p[1])]);
      const midX = (pD[0] + pS[0]) / 2, midY = (pD[1] + pS[1]) / 2;
      const vx = midX - pG[0], vy = midY - pG[1], vL = Math.hypot(vx, vy) || 1;
      const ux = vx / vL, uy = vy / vL;
      const dsx = pS[0] - pD[0], dsy = pS[1] - pD[1], dsL = Math.hypot(dsx, dsy) || 1;
      const px = dsx / dsL, py = dsy / dsL;
      const gBarX = pG[0] + ux * (vL * 0.52), gBarY = pG[1] + uy * (vL * 0.52);
      const chBarX = pG[0] + ux * (vL * 0.70), chBarY = pG[1] + uy * (vL * 0.70);
      const bh = Math.min(11, dsL * 0.34);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(pG[0], pG[1]); ctx.lineTo(gBarX, gBarY);
      ctx.moveTo(gBarX - px * bh, gBarY - py * bh); ctx.lineTo(gBarX + px * bh, gBarY + py * bh); ctx.stroke();
      ctx.lineWidth = 1.9;
      for (const frac of [-0.75, 0, 0.75]) {
        ctx.beginPath();
        ctx.moveTo(chBarX + px * (bh * (frac - 0.2)), chBarY + py * (bh * (frac - 0.2)));
        ctx.lineTo(chBarX + px * (bh * (frac + 0.2)), chBarY + py * (bh * (frac + 0.2))); ctx.stroke();
      }
      ctx.lineWidth = 1.5;
      const dConnX = chBarX - px * (bh * 0.75), dConnY = chBarY - py * (bh * 0.75);
      const sConnX = chBarX + px * (bh * 0.75), sConnY = chBarY + py * (bh * 0.75);
      ctx.beginPath();
      ctx.moveTo(pD[0], pD[1]); ctx.lineTo(dConnX + ux * (vL * 0.3), dConnY + uy * (vL * 0.3)); ctx.lineTo(dConnX, dConnY);
      ctx.moveTo(pS[0], pS[1]); ctx.lineTo(sConnX + ux * (vL * 0.3), sConnY + uy * (vL * 0.3)); ctx.lineTo(sConnX, sConnY);
      ctx.stroke();
      placePartLabel(midX, midY, Math.abs(dsx) >= Math.abs(dsy), part.id, "", 13);
      continue;
    }

    if ((tp === "opamp" || tp === "comparator" || tp === "inamp" || tp === "ota") && pins.length >= 3) {
      const [pP, pM, pO] = pins.map(p => [X(p[0]), Y(p[1])]);
      const bx = (pP[0] + pM[0]) / 2, by = (pP[1] + pM[1]) / 2;
      const vx = pO[0] - bx, vy = pO[1] - by, vL = Math.hypot(vx, vy) || 1;
      const ux = vx / vL, uy = vy / vL;
      const inSep = Math.hypot(pP[0] - pM[0], pP[1] - pM[1]) || 18;
      const px = (pP[0] - pM[0]) / inSep, py = (pP[1] - pM[1]) / inSep;
      const lead = Math.min(9, vL * 0.14);
      const b1x = bx + ux * lead, b1y = by + uy * lead;
      const tipX = pO[0] - ux * lead, tipY = pO[1] - uy * lead;
      const halfH = inSep * 0.9;
      // Draw ALL leads (including 5-pin supply leads) BEFORE filling the triangle so they stop cleanly at the triangle edge!
      ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pP[0], pP[1]); ctx.lineTo(pP[0] + ux * lead, pP[1] + uy * lead);
      ctx.moveTo(pM[0], pM[1]); ctx.lineTo(pM[0] + ux * lead, pM[1] + uy * lead);
      ctx.moveTo(tipX, tipY); ctx.lineTo(pO[0], pO[1]);
      for (let k = 3; k < pins.length; k++) {
        const sp = [X(pins[k][0]), Y(pins[k][1])];
        ctx.moveTo(sp[0], sp[1]); ctx.lineTo(b1x + ux * (vL * 0.35), b1y + uy * (vL * 0.35));
      }
      ctx.stroke();
      // Now fill & stroke triangle cleanly on top of supply stubs
      ctx.fillStyle = BGFILL; ctx.lineWidth = 1.65;
      ctx.beginPath(); ctx.moveTo(b1x + px * halfH, b1y + py * halfH); ctx.lineTo(b1x - px * halfH, b1y - py * halfH); ctx.lineTo(tipX, tipY); ctx.closePath(); ctx.fill(); ctx.stroke();
      const opFs = Math.max(7.2, Math.min(10, inSep * 0.45));
      ctx.fillStyle = INK; ctx.font = "bold " + opFs.toFixed(1) + "px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("+", pP[0] + ux * (lead + opFs * 0.55), pP[1] + uy * (lead + opFs * 0.55));
      ctx.fillText("−", pM[0] + ux * (lead + opFs * 0.55), pM[1] + uy * (lead + opFs * 0.55));
      if (vL >= 42) {
        ctx.font = "600 " + Math.max(7.2, opFs - 0.5).toFixed(1) + "px 'KaTeX_Main', Georgia, serif";
        ctx.fillText(part.id, b1x + ux * (vL * 0.48), b1y + uy * (vL * 0.48));
      } else {
        placePartLabel(b1x + ux * (vL * 0.4), b1y + uy * (vL * 0.4), true, part.id, "", halfH + 8);
      }
      continue;
    }

    if (tp === "xfmr" && pins.length >= 4) {
      const [p1, p2, s1, s2] = pins.map(p => [X(p[0]), Y(p[1])]);
      const drawCoil = (a, b, rightSide) => {
        const dy = b[1] - a[1], n = 4, r = Math.abs(dy) / (2 * n);
        for (let i = 0; i < n; i++) {
          const cy = a[1] + (i + 0.5) * (dy / n);
          ctx.beginPath();
          ctx.arc(a[0], cy, r, rightSide ? -Math.PI / 2 : Math.PI / 2, rightSide ? Math.PI / 2 : -Math.PI / 2, false);
          ctx.stroke();
        }
      };
      ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
      const midX = (p1[0] + s1[0]) / 2;
      drawCoil(p1, p2, true); drawCoil(s1, s2, false);
      ctx.beginPath();
      ctx.moveTo(midX - 2.2, Math.min(p1[1], p2[1])); ctx.lineTo(midX - 2.2, Math.max(p1[1], p2[1]));
      ctx.moveTo(midX + 2.2, Math.min(p1[1], p2[1])); ctx.lineTo(midX + 2.2, Math.max(p1[1], p2[1]));
      ctx.stroke();
      placePartLabel(midX, Math.min(p1[1], p2[1]) - 3, true, part.id, "", 7);
      continue;
    }

    if ((tp === "gate" || tp === "not" || tp === "and" || tp === "or" || tp === "nand" || tp === "nor" || tp === "xor") && pins.length >= 2) {
      const pts = pins.map(p => [X(p[0]), Y(p[1])]);
      const outP = pts[pts.length - 1], inPts = pts.slice(0, -1);
      let minPx = 1e9, maxPx = -1e9, minPy = 1e9, maxPy = -1e9;
      for (const q of pts) { minPx = Math.min(minPx, q[0]); maxPx = Math.max(maxPx, q[0]); minPy = Math.min(minPy, q[1]); maxPy = Math.max(maxPy, q[1]); }
      const gKind = (part.v || tp).toLowerCase();
      const isInv = gKind.includes("inv") || gKind.includes("not") || gKind.includes("nand") || gKind.includes("nor") || gKind.includes("xnor");
      const bx1 = minPx + 8, bx2 = maxPx - (isInv ? 12 : 8);
      const by1 = Math.min(minPy, outP[1]) - 7, by2 = Math.max(maxPy, outP[1]) + 7;
      ctx.strokeStyle = INK; ctx.fillStyle = BGFILL; ctx.lineWidth = 1.5;
      for (const ip of inPts) { ctx.beginPath(); ctx.moveTo(ip[0], ip[1]); ctx.lineTo(bx1, ip[1]); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(bx2 + (isInv ? 5 : 0), outP[1]); ctx.lineTo(outP[0], outP[1]); ctx.stroke();
      if (gKind.includes("inv") || gKind === "not" || gKind.includes("buf")) {
        ctx.beginPath(); ctx.moveTo(bx1, by1); ctx.lineTo(bx1, by2); ctx.lineTo(bx2, outP[1]); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.roundRect(bx1, by1, Math.max(16, bx2 - bx1), Math.max(18, by2 - by1), [2, 10, 10, 2]); ctx.fill(); ctx.stroke();
      }
      if (isInv) { ctx.beginPath(); ctx.arc(bx2 + 2.8, outP[1], 2.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      ctx.fillStyle = INK; ctx.font = "600 8.5px 'KaTeX_Main', Georgia, serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      const tag = gKind.replace(/[0-9]/g, "").toUpperCase();
      ctx.fillText(tag === "INV" ? "1" : tag.slice(0, 4), (bx1 + bx2) / 2, (by1 + by2) / 2);
      continue;
    }

    if (tp === "pot" && pins.length >= 3) {
      const info = withTwoPin(pins[0], pins[1], L => {
        const bw = Math.min(L * 0.56, 28), s = (L - bw) / 2, step = bw / 6, amp = 4.5;
        ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s, 0);
        for (let i = 0; i < 6; i++) ctx.lineTo(s + step * (i + 0.5), i % 2 === 0 ? -amp : amp);
        ctx.lineTo(s + bw, 0); ctx.lineTo(L, 0); ctx.stroke();
      });
      const wp = [X(pins[2][0]), Y(pins[2][1])];
      ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(wp[0], wp[1]); ctx.lineTo(info.mx, info.my); ctx.stroke();
      placePartLabel(info.mx, info.my, info.horiz, part.id, val, 13);
      continue;
    }

    if ((tp === "sw" || tp === "switch") && pins.length >= 2) {
      const info = withTwoPin(pins[0], pins[1], L => {
        const m1 = L * 0.28, m2 = L * 0.72;
        ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(m1, 0); ctx.moveTo(m1, 0); ctx.lineTo(m2, -8); ctx.moveTo(m2, 0); ctx.lineTo(L, 0); ctx.stroke();
      });
      placePartLabel(info.mx, info.my, info.horiz, part.id, "", 13);
      continue;
    }

    if (pins.length >= 2) {
      const pts = pins.map(p => [X(p[0]), Y(p[1])]);
      let bx1 = 1e9, bx2 = -1e9, by1 = 1e9, by2 = -1e9;
      for (const q of pts) { bx1 = Math.min(bx1, q[0]); bx2 = Math.max(bx2, q[0]); by1 = Math.min(by1, q[1]); by2 = Math.max(by2, q[1]); }
      const shortTag = (val || (tp === "asensor" ? "SENS" : tp)).toUpperCase().slice(0, 6);
      const minW = Math.max(28, shortTag.length * (fs * 0.62) + 8);
      const bw = Math.max(minW, bx2 - bx1 - 10), bh = Math.max(22, by2 - by1 - 8);
      const cx = (bx1 + bx2) / 2, cy = (by1 + by2) / 2, rx = cx - bw / 2, ry = cy - bh / 2;
      ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
      for (const q of pts) {
        ctx.beginPath(); ctx.moveTo(q[0], q[1]);
        ctx.lineTo(Math.max(rx, Math.min(rx + bw, q[0])), Math.max(ry, Math.min(ry + bh, q[1]))); ctx.stroke();
      }
      ctx.fillStyle = BGFILL; ctx.beginPath(); ctx.roundRect(rx, ry, bw, bh, 3); ctx.fill(); ctx.stroke();
      const icFs = Math.max(7.0, Math.min(fs, (bw - 6) / Math.max(3, shortTag.length) * 1.55));
      ctx.fillStyle = INK; ctx.font = "600 " + icFs.toFixed(1) + "px 'KaTeX_Main', Georgia, serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(part.id, cx, cy - icFs * 0.55);
      ctx.font = Math.max(6.5, icFs - 0.8).toFixed(1) + "px 'KaTeX_Main', Georgia, serif"; ctx.fillStyle = VALINK;
      ctx.fillText(shortTag, cx, cy + icFs * 0.6);
    }
  }

  // 4. Net Labels with full 2D collision avoidance (top / bottom / left / right)
  const seenLbl = new Set();
  for (const l of (bsc.labels || [])) {
    const name = l[0], gx = l[1], gy = l[2];
    const key = name + "@" + gx + "," + gy;
    if (seenLbl.has(key)) continue;
    seenLbl.add(key);
    const lx = X(gx), ly = Y(gy);
    const isRail = /^(VP|VN|VCC|VDD|VEE|VSS|\+|-)/i.test(name);
    ctx.save();
    const nfs = Math.max(7.2, fs - 0.9);
    ctx.font = "bold " + nfs.toFixed(1) + "px 'KaTeX_Main', Georgia, serif";
    const tw = ctx.measureText(name).width;
    const bw = tw + 6, bh = Math.max(10, nfs + 3);
    const cands = [
      { bx: lx - bw/2, by: ly - bh - 4, text: name, box: [lx - bw/2, ly - bh - 4, lx + bw/2, ly - 4] },
      { bx: lx - bw/2, by: ly + 4,      text: name, box: [lx - bw/2, ly + 4,      lx + bw/2, ly + 4 + bh] },
      { bx: lx + 5,    by: ly - bh/2,   text: name, box: [lx + 5,    ly - bh/2,   lx + 5 + bw, ly + bh/2] },
      { bx: lx - bw - 5, by: ly - bh/2, text: name, box: [lx - bw - 5, ly - bh/2, lx - 5, ly + bh/2] },
      { bx: lx + 5,    by: ly - bh - 4, text: name, box: [lx + 5,    ly - bh - 4, lx + 5 + bw, ly - 4] },
      { bx: lx - bw - 5, by: ly - bh - 4, text: name, box: [lx - bw - 5, ly - bh - 4, lx - 5, ly - 4] },
      { bx: lx + 5,    by: ly + 4,      text: name, box: [lx + 5,    ly + 4,      lx + 5 + bw, ly + 4 + bh] },
      { bx: lx - bw - 5, by: ly + 4,    text: name, box: [lx - bw - 5, ly + 4,    lx - 5, ly + 4 + bh] },
      { bx: lx - bw/2, by: ly - bh - 14, text: name, box: [lx - bw/2, ly - bh - 14, lx + bw/2, ly - 14] },
      { bx: lx - bw/2, by: ly + 14,      text: name, box: [lx - bw/2, ly + 14,      lx + bw/2, ly + 14 + bh] }
    ];
    const chosen = pickBestSlot(cands);
    const cxB = chosen.bx + bw / 2, cyB = chosen.by + bh / 2;
    if (Math.hypot(cxB - lx, cyB - ly) > Math.max(bw, bh) * 0.72) {
      ctx.strokeStyle = isRail ? ACC : GRN; ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(Math.max(chosen.bx, Math.min(chosen.bx + bw, lx)), Math.max(chosen.by, Math.min(chosen.by + bh, ly))); ctx.stroke();
    }
    ctx.fillStyle = isRail ? (dark ? "rgba(30, 58, 138, 0.88)" : "rgba(219, 234, 254, 0.96)") : (dark ? "rgba(20, 83, 45, 0.88)" : "rgba(220, 252, 231, 0.96)");
    ctx.strokeStyle = isRail ? ACC : GRN;
    ctx.lineWidth = 0.95;
    ctx.beginPath(); ctx.roundRect(chosen.bx, chosen.by, bw, bh, 2.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = dark ? "#ffffff" : (isRail ? "#1e3a8a" : "#14532d");
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(name, chosen.bx + bw / 2, chosen.by + bh / 2 + 0.4);
    ctx.restore();
  }
}


function evalBehavioralFallback(bsc, liveParams, phase) {
  const N = 220;
  const xs = [], y1 = [], y2 = [], y3 = [];
  const pMap = Object.create(null);
  for (const part of bsc.parts) pMap[part.id] = part;
  const gp = (id, prop, fb) => {
    const k = id + "." + prop;
    if (liveParams && liveParams[k] !== undefined) return liveParams[k];
    const pt = pMap[id];
    if (pt && pt.p && pt.p[prop] !== undefined) return pt.p[prop];
    return fb;
  };
  const findFirst = (type, prop, fb) => {
    for (const pt of bsc.parts) {
      if (pt.t === type) {
        const v = gp(pt.id, prop, undefined);
        if (v !== undefined && isFinite(v)) return v;
      }
    }
    return fb;
  };

  const vsinAmp = findFirst("vsin", "amp", 1);
  const vsinFreq = findFirst("vsin", "freq", 1000);
  const vdcVal = findFirst("vdc", "v", 12);
  const rFirst = findFirst("res", "r", 1000);
  const cFirst = findFirst("cap", "c", 1e-6);
  const vRange = Math.max(1, bsc.vRange || Math.max(vdcVal, vsinAmp * 2, 5));

  const s0 = bsc.sliders[0];
  const s0Val = s0 ? (liveParams[s0.id + "." + s0.prop] ?? s0.val) : 1;
  const s0Ratio = s0 && s0.val ? (s0Val / s0.val) : 1;
  const s1 = bsc.sliders[1];
  const s1Val = s1 ? (liveParams[s1.id + "." + s1.prop] ?? s1.val) : 1;
  const s1Ratio = s1 && s1.val ? (s1Val / s1.val) : 1;

  const t1Name = bsc.probes[0] || "V in";
  const t2Name = bsc.probes[1] || "V out";
  const t3Name = bsc.probes[2] || "";
  const ph = phase * 2 * Math.PI;
  const mode = bsc.mode;

  for (let i = 0; i < N; i++) {
    const u = i / (N - 1);
    const th = u * 4 * Math.PI + ph;
    xs.push(u * 2);

    if (mode === "class_ab") {
      const vp = gp("VP", "v", 12), rl = gp("RL", "r", 8), r1 = gp("R1", "r", 1000);
      const vinPk = gp("VS", "amp", gp("V1", "amp", 1));
      const vin = vinPk * Math.sin(th);
      const maxOut = Math.max(0.5, vp - 1.2 - (rl < 6 ? 1.5 : 0));
      const vout = Math.max(-maxOut, Math.min(maxOut, vin * (rl / (rl + 0.94)) * (r1 > 5000 ? 0.92 : 0.96)));
      const iq = Math.max(0.002, (vp - 0.65) / (r1 * 20));
      const iLoad = vout / Math.max(1, rl);
      y1.push(vin); y2.push(vout); y3.push((Math.max(0, iLoad) - Math.max(0, -iLoad) + iq * 0.1) * Math.min(rl, 4));
    } else if (mode === "class_b") {
      const vin = Math.max(2, vsinAmp) * Math.sin(th);
      y1.push(vin); y2.push(Math.abs(vin) < 0.65 ? 0 : (vin > 0 ? vin - 0.65 : vin + 0.65));
    } else if (mode === "buck") {
      const vin = vdcVal, duty = Math.max(0.15, Math.min(0.85, 0.435 * Math.pow(s1Ratio, 0.15)));
      const cyc = (u * 3 + phase) % 1, voutDc = vin * duty * 0.95;
      const rip = 0.04 * voutDc / Math.max(0.3, s0Ratio * 0.5 + 0.5);
      const iL = (voutDc / Math.max(1, rFirst)) * (1 + 0.35 * (cyc < duty ? (cyc / duty - 0.5) : ((1 - cyc) / (1 - duty) - 0.5)));
      y1.push(cyc < duty ? vin : -0.4); y2.push(voutDc + rip * Math.sin(cyc * 2 * Math.PI)); y3.push(iL * 2);
    } else if (mode === "boost") {
      const vin = vdcVal, duty = Math.max(0.2, Math.min(0.78, 0.58 * Math.pow(s1Ratio, 0.1)));
      const voutDc = Math.min(vin * 4, vin / (1 - duty) * 0.94), cyc = (u * 3 + phase) % 1;
      y1.push(cyc < duty ? 0.2 : voutDc + 0.5); y2.push(voutDc + 0.03 * voutDc * Math.cos(cyc * 2 * Math.PI));
    } else if (mode === "buck_boost") {
      const vin = vdcVal, duty = 0.35, voutDc = -vin * (duty / (1 - duty)), cyc = (u * 3 + phase) % 1;
      y1.push(cyc < duty ? vin : voutDc); y2.push(voutDc + 0.04 * Math.abs(voutDc) * Math.sin(cyc * 2 * Math.PI));
    } else if (mode === "full_rect") {
      const vp = Math.min(vRange, Math.max(5, vsinAmp * 0.06 > 5 ? vsinAmp * 0.052 : vsinAmp));
      const vac = vp * Math.sin(th), tau = Math.max(0.3, rFirst * cFirst * vsinFreq * 4);
      const rip = Math.min(0.35, 1 / (1 + tau));
      y1.push(vac); y2.push(Math.max(0, (vp - 1.4) * (1 - rip * 0.5 * (1 - Math.abs(Math.sin(th))))));
    } else if (mode === "half_rect") {
      const vp = Math.max(2, vsinAmp), vac = vp * Math.sin(th);
      y1.push(vac); y2.push(Math.max(0, vac - 0.7));
    } else if (mode === "clamper") {
      const vp = Math.max(2, vsinAmp), vin = vp * Math.sin(th);
      y1.push(vin); y2.push(vin + vp - 0.7);
    } else if (mode === "clipper") {
      const vp = Math.max(3, vsinAmp), lim = Math.min(vp * 0.65, Math.max(1.2, vRange * 0.45)), vin = vp * Math.sin(th);
      y1.push(vin); y2.push(Math.max(-lim, Math.min(lim, vin)));
    } else if (mode === "opamp_inv") {
      const rin = gp("RIN", "r", gp("R1", "r", 1000)), rf = gp("RF", "r", gp("R2", "r", 10000));
      const vin = Math.max(0.1, vsinAmp) * Math.sin(th), rail = Math.max(10, vdcVal - 1.5);
      y1.push(vin); y2.push(Math.max(-rail, Math.min(rail, vin * (-(rf / Math.max(1, rin))))));
    } else if (mode === "opamp_noninv") {
      const r1 = gp("R1", "r", gp("RIN", "r", 1000)), rf = gp("RF", "r", gp("R2", "r", 10000));
      const vin = Math.max(0.1, vsinAmp) * Math.sin(th), rail = Math.max(10, vdcVal - 1.5);
      y1.push(vin); y2.push(Math.max(-rail, Math.min(rail, vin * Math.min(1 + rf / Math.max(1, r1), 20))));
    } else if (mode === "integrator") {
      const amp = Math.max(1, vsinAmp);
      y1.push((Math.sin(th) >= 0 ? 1 : -1) * amp);
      y2.push(-((2 / Math.PI) * Math.asin(Math.sin(th + Math.PI / 2))) * amp * 1.4 / Math.max(0.3, s0Ratio));
    } else if (mode === "differentiator") {
      const amp = Math.max(1, vsinAmp);
      y1.push(((2 / Math.PI) * Math.asin(Math.sin(th))) * amp);
      y2.push(-(Math.cos(th) >= 0 ? 1 : -1) * amp * 1.2 * Math.min(2.5, s0Ratio));
    } else if (mode === "schmitt") {
      const vin = Math.max(2, vsinAmp) * Math.sin(th), hyst = Math.max(0.4, vRange * 0.12 * s0Ratio);
      const prev = i > 0 ? y2[i - 1] : vRange * 0.4;
      y1.push(vin); y2.push(vin > hyst ? -vRange * 0.4 : (vin < -hyst ? vRange * 0.4 : prev));
    } else if (mode === "ce_amp") {
      const vin = Math.max(0.01, vsinAmp) * Math.sin(th);
      const rc = gp("RC", "r", 4700), re = gp("RE", "r", 1000);
      const gain = -Math.min(180, (rc / Math.max(20, re * 0.05 + 25))), rail = Math.max(5, vdcVal * 0.45);
      const vout = Math.max(-rail, Math.min(rail, vin * gain));
      y1.push(vin * (Math.abs(vout) / Math.max(1e-4, Math.abs(vin)) > 20 ? 20 : 1)); y2.push(vout);
    } else if (mode === "follower") {
      const vin = Math.max(0.5, vsinAmp) * Math.sin(th);
      y1.push(vin); y2.push(vin * 0.96);
    } else if (mode === "diff_pair") {
      const vin = Math.max(0.05, vsinAmp) * Math.sin(th), gain = 12 * Math.pow(s0Ratio, 0.3);
      y1.push(vin * 5); y2.push(Math.tanh(vin * gain * 0.3) * (vdcVal * 0.35)); y3.push(-Math.tanh(vin * gain * 0.3) * (vdcVal * 0.35));
    } else if (mode === "oscillator") {
      const fScale = 1 / Math.max(0.35, Math.sqrt(s0Ratio)), amp = Math.max(2, vRange * 0.4);
      const isSine = /wien|phase|colpitts|hartley|pierce|crystal|bubba|quadrature/i.test(bsc.name);
      y1.push(amp * Math.sin(th * fScale));
      y2.push(isSine ? (amp * 0.33 * Math.sin(th * fScale)) : (amp * 0.7 * (Math.sin(th * fScale) >= 0 ? 1 : -1)));
    } else if (mode === "lowpass" || mode === "highpass" || mode === "bandpass" || mode === "notch") {
      const fc = 1 / (2 * Math.PI * Math.max(1e-9, rFirst * cFirst));
      const ratio = Math.max(0.1, (vsinFreq / Math.max(1, fc)) * s0Ratio);
      let mag = 1, phi = 0;
      if (mode === "lowpass") { mag = 1 / Math.hypot(1, ratio); phi = -Math.atan(ratio); }
      else if (mode === "highpass") { mag = ratio / Math.hypot(1, ratio); phi = Math.PI / 2 - Math.atan(ratio); }
      else if (mode === "bandpass") { mag = 1 / Math.hypot(1, 2 * (ratio - 1 / ratio)); phi = -Math.atan(2 * (ratio - 1 / ratio)); }
      else { const d = Math.abs(ratio - 1); mag = d / Math.hypot(d, 0.4); phi = 0; }
      const amp = Math.max(1, vsinAmp);
      y1.push(amp * Math.sin(th)); y2.push(amp * mag * Math.sin(th + phi));
    } else if (mode === "tline") {
      const step = u > 0.15 ? vRange * 0.5 : 0;
      const refl = u > 0.55 ? (bsc.name.toLowerCase().includes("open") ? vRange * 0.5 : (bsc.name.toLowerCase().includes("short") ? -vRange * 0.5 : 0)) : 0;
      y1.push(step); y2.push(Math.max(-vRange, Math.min(vRange, step + refl * s0Ratio * 0.85)));
    } else if (mode === "regulator") {
      const vin = vdcVal + 1.2 * Math.sin(th);
      const vreg = Math.min(vdcVal - 1.2, Math.max(1.25, vRange * 0.45 * Math.pow(s0Ratio, 0.2)));
      y1.push(vin); y2.push(vreg + 0.02 * Math.sin(th));
    } else if (mode === "digital") {
      const vdd = Math.max(1.8, vdcVal || 5);
      const dutySl = (bsc.sliders || []).find(s => s.prop === "duty");
      const duty = dutySl ? Math.max(0.1, Math.min(0.9, liveParams[dutySl.id + ".duty"] ?? dutySl.val)) : 0.5;
      const fScale = Math.max(0.3, Math.min(3.5, s0Ratio));
      y1.push((((u * 4 * fScale + phase) % 1) + 1) % 1 < duty ? vdd : 0);
      y2.push((((u * 2 * fScale + phase * 0.5) % 1) + 1) % 1 < 0.5 ? vdd : 0);
    } else if (mode === "dac_adc") {
      const steps = 8, idx = Math.floor(((u + phase * 0.2) % 1) * steps);
      y1.push((idx / (steps - 1)) * 5); y2.push(((u + phase * 0.2) % 1) * 5);
    } else if (mode === "rf_net") {
      const amp = Math.max(1, vsinAmp), atten = Math.max(0.25, Math.min(1.5, 0.7 / Math.pow(s0Ratio, 0.2)));
      y1.push(amp * Math.sin(th * 1.5)); y2.push(amp * atten * Math.sin(th * 1.5 - 0.45));
    } else if (mode === "rlc_step") {
      const zeta = Math.max(0.15, Math.min(1.8, 0.35 * s0Ratio));
      y1.push(vdcVal); y2.push(vdcVal * (1 - Math.exp(-zeta * u * 5) * Math.cos(u * 12 + phase * 2)));
    } else {
      const amp = Math.max(1, vsinAmp || vdcVal), att = 1 / (1 + Math.max(0.2, s0Ratio));
      y1.push(amp * Math.sin(th)); y2.push(amp * att * Math.sin(th - 0.25));
    }
  }

  const pk1 = Math.max(...y1.map(Math.abs));
  const pk2 = Math.max(...y2.map(Math.abs));
  const rms2 = Math.sqrt(y2.reduce((a, b) => a + b * b, 0) / N);
  const kpis = [
    [t1Name + " pk", fmtEng(pk1, "V")],
    [t2Name + " pk", fmtEng(pk2, "V")],
    [t2Name + " RMS", fmtEng(rms2, "V")],
    ["Gain / Ratio", (pk1 > 1e-6 ? (pk2 / pk1).toFixed(2) + "×" : "—")]
  ];
  const traces = [
    { name: t1Name, y: y1, color: "trace1" },
    { name: t2Name, y: y2, color: "trace2" }
  ];
  if (y3.length === N) traces.push({ name: t3Name || "I / Ch3", y: y3, color: "trace3" });
  return { xs, traces, kpis };
}



const __mnaCacheMap = new Map();
function getCachedMna(bsc, liveParams) {
  if (!bsc) return null;
  const key = (bsc.slug || bsc.num || "") + "|" + JSON.stringify(liveParams || {});
  if (__mnaCacheMap.has(key)) return __mnaCacheMap.get(key);
  const res = solveMnaCircuit(bsc, liveParams, 120);
  if (__mnaCacheMap.size > 24) __mnaCacheMap.clear();
  __mnaCacheMap.set(key, res);
  return res;
}

function isDigitalCircuit(bsc) {
  if (!bsc) return false;
  if (bsc.chId === "ch8" || bsc.mode === "digital") return true;
  const cat = String(bsc.cat || "");
  return /Digital|Mixed-signal|Combinational|Gate-level|Counters|Flip|Register|Interface|Converter|ADC|DAC|Latches|State machines|Logic families/i.test(cat);
}

function isDigitalCircuit(bsc) {
  if (!bsc) return false;
  if (bsc.chId === "ch8" || bsc.mode === "digital") return true;
  const cat = String(bsc.cat || "");
  return /Digital|Mixed-signal|Combinational|Gate-level|Counters|Flip|Register|Interface|Converter|ADC|DAC|Latches|State machines|Logic families/i.test(cat);
}

function isDigitalCircuit(bsc) {
  if (!bsc) return false;
  if (bsc.chId === "ch8" || bsc.mode === "digital") return true;
  const cat = String(bsc.cat || "");
  return /Digital|Mixed-signal|Combinational|Gate-level|Counters|Flip|Register|Interface|Converter|ADC|DAC|Latches|State machines|Logic families/i.test(cat);
}

function matchProbeNode(probeName, labelToNode) {
  if (!probeName || !labelToNode) return -1;
  const clean = String(probeName).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").trim().toUpperCase()
    .replace(/^V\s*\(/, "").replace(/\)$/, "")
    .replace(/^V\s+/, "").replace(/^I\s+/, "")
    .replace(/[^A-Z0-9_+\-]/g, "");
  if (labelToNode.has(clean)) return labelToNode.get(clean);
  if (labelToNode.has("V" + clean)) return labelToNode.get("V" + clean);
  if (labelToNode.has(clean + "N")) return labelToNode.get(clean + "N");
  if (clean.startsWith("V") && labelToNode.has(clean.slice(1))) return labelToNode.get(clean.slice(1));
  for (const [k, v] of labelToNode.entries()) {
    if (k === clean || k.endsWith(clean) || clean.endsWith(k)) return v;
  }
  return -1;
}

function classifyDigitalRole(name) {
  const u = String(name || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9_]/g, "");
  if (/^(VCC|VDD|VEE|VSS|GND|V33|V5|V9|5V|12V|3V3|REF|RAIL.*)$/.test(u)) return "rail";
  if (/^(CLK|CLOCK|CP|SCL|SCL33|SCK|SCLK|TCLK)$/.test(u) || /CLK|CLOCK/.test(u) && !/GCLK|SCL5/.test(u)) return "clk";
  if (/^(IN|A|B|C|D|J|K|S|R|SN|RN|EN|ENABLE|SET|RST|RESET|SEL|SDA|SDA33|SER|DIN|HIN|LIN|VIN|AIN|CONTROL|TRIANGLE|DATA|RX|TX|TRIG|TRIGGER|BTN|SW|DELAYED|CONTACT|VRAW)$/.test(u)) return "in";
  return "out";
}

function evalDigitalCh8(bsc, liveParams, phase) {
  const N = 240;
  const parts = bsc.parts || [];
  const pMap = Object.create(null);
  for (const pt of parts) pMap[pt.id] = pt;

  const gp = (id, prop, fb) => {
    const k = id + "." + prop;
    if (liveParams && liveParams[k] !== undefined && Number.isFinite(liveParams[k])) return liveParams[k];
    const pt = pMap[id];
    if (pt && pt.p && pt.p[prop] !== undefined && Number.isFinite(pt.p[prop])) return pt.p[prop];
    return fb;
  };
  const findFirst = (types, prop, fb) => {
    for (const pt of parts) {
      if (types.includes(pt.t)) {
        const v = gp(pt.id, prop, undefined);
        if (v !== undefined && Number.isFinite(v)) return v;
      }
    }
    return fb;
  };

  let vdd = findFirst(["vdc", "battery"], "v", 0);
  if (!vdd) vdd = findFirst(["vsquare", "vpulse"], "vhi", findFirst(["vsquare", "vpulse"], "v2", 5));
  if (!vdd || vdd < 1.5) vdd = Math.max(3.3, Math.min(12, bsc.vRange || 5));
  vdd = Math.max(1.8, Math.min(12, vdd));

  const dutySl = (bsc.sliders || []).find(s => s.prop === "duty");
  const duty = dutySl ? Math.max(0.1, Math.min(0.9, liveParams[dutySl.id + ".duty"] ?? dutySl.val)) : 0.5;
  const freqSl = (bsc.sliders || []).find(s => s.prop === "freq");
  const fRatio = freqSl && freqSl.val ? ((liveParams[freqSl.id + ".freq"] ?? freqSl.val) / freqSl.val) : 1;
  const fScale = Math.max(0.4, Math.min(2.8, fRatio));

  const nm = String(bsc.name || "").toLowerCase();
  const hasSeqPart = parts.some(p => ["counter4", "dff", "tff", "dlatch", "logic", "adc", "dac", "mcu"].includes(p.t));
  const needsClk = hasSeqPart || /counter|flip|divider|shift|sar|r-2r|i2c|spi|clock|cd4017|74hc|ws2812|lcd|oled|uart/.test(nm);

  // Gather candidate channels from probes + labels (excluding power/ground rails)
  const rawNames = [];
  const seenKey = new Set();
  const pushName = (raw) => {
    const clean = String(raw || "").trim();
    if (!clean) return;
    let norm = clean.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    norm = norm.replace(/(33|5)V$/, "$1");
    const role = classifyDigitalRole(norm);
    if (role === "rail") return;
    if (seenKey.has(norm)) return;
    seenKey.add(norm);
    rawNames.push({ name: clean, norm, role });
  };
  for (const pr of (bsc.probes || [])) pushName(pr);
  for (const lb of (bsc.labels || [])) pushName(lb[0]);

  const clks = rawNames.filter(x => x.role === "clk");
  const ins = rawNames.filter(x => x.role === "in");
  const outs = rawNames.filter(x => x.role === "out");

  // Guarantee CLK as Lane 1 when clocked
  if (needsClk && clks.length === 0) {
    clks.push({ name: "CLK", norm: "CLK", role: "clk" });
  }
  // Ensure at least one input and one output exist so Clock+Input+Output layout stays informative
  if (ins.length === 0 && /sr latch|nand|nor|and|or|xor|mux|gate|latch|level|i2c|spi|uart|debounce|edge|button|switch|shift/.test(nm)) {
    ins.push({ name: "IN", norm: "IN", role: "in" });
  }
  if (outs.length === 0) {
    outs.push({ name: "OUT", norm: "OUT", role: "out" });
  }

  // Order strictly: Clock -> up to 2 Inputs -> up to 3 Outputs (max 5 channels)
  outs.sort((a, b) => {
    if (a.norm === "GCLK") return -1;
    if (b.norm === "GCLK") return 1;
    if (/^(VDAC|VREC)$/.test(a.norm) && !/^(VDAC|VREC)$/.test(b.norm)) return -1;
    if (/^(VDAC|VREC)$/.test(b.norm) && !/^(VDAC|VREC)$/.test(a.norm)) return 1;
    return 0;
  });
  const ordered = [
    ...clks.slice(0, 1),
    ...ins.slice(0, 2),
    ...outs.slice(0, ins.length === 0 ? 3 : 2)
  ].slice(0, 5);
  // Put analog converter outputs last so digital lanes stay together at top
  ordered.sort((a, b) => {
    const rScore = (x) => x.role === "clk" ? 0 : (x.role === "in" ? 1 : (/^(VDAC|VREC)$/.test(x.norm) ? 3 : 2));
    return rScore(a) - rScore(b);
  });

  const xs = new Array(N);
  for (let i = 0; i < N; i++) xs[i] = (i / (N - 1)) * 20; // ms

  const phShift = ((phase % 1) + 1) % 1;
  const clkCycles = 8 * fScale;

  // Topology flags
  const isPwm = /pwm/.test(nm) || ordered.some(c => c.norm === "PWM");
  const isR2R = /r-2r|r2r/.test(nm) || (ordered.some(c => /VDAC/.test(c.norm)) && parts.some(p => p.t === "counter4"));
  const isSar = /sar|adc/.test(nm) && !isR2R;
  const isSrLatch = /sr latch/.test(nm) || (seenKey.has("SN") && seenKey.has("RN")) || (seenKey.has("S") && seenKey.has("R"));
  const isEdgeDet = /edge detector|frequency doubler/.test(nm) || (parts.some(p => p.t === "xor") && parts.some(p => p.t === "cap"));
  const isClockGate = /clock gate|gclk/.test(nm) || seenKey.has("GCLK");
  const is4017 = /4017|decade/.test(nm);
  const isLevelShift = /level shifter|txs0102|bss138|i2c/.test(nm);
  const isDebounce = /debounce|button|bounce/.test(nm);

  const traces = ordered.map((ch, idx) => {
    const uName = ch.norm;
    const y = new Array(N);
    let kind = "digital";
    const color = ch.role === "clk" ? "trace1" : (ch.role === "in" ? (idx === 1 ? "trace3" : "trace4") : (idx % 2 === 0 ? "trace2" : "trace5"));

    for (let i = 0; i < N; i++) {
      const u = i / (N - 1);
      const uPh = (u + phShift) % 1;
      const clkPos = (uPh * clkCycles) % 1;
      const clkIdx = Math.floor(uPh * clkCycles);
      const clkVal = clkPos < duty ? vdd : 0;

      if (ch.role === "clk") {
        if (isLevelShift && /SCL5/.test(uName)) {
          y[i] = clkPos < duty ? 5.0 : 0;
        } else if (isLevelShift && /SCL33|SCL/.test(uName)) {
          y[i] = clkPos < duty ? 3.3 : 0;
        } else if (isSar) {
          // SAR clock burst
          const sarSlot = (uPh * 4) % 1;
          y[i] = sarSlot < 0.8 ? (((uPh * 32 * fScale) % 1) < duty ? vdd : 0) : 0;
        } else {
          y[i] = clkVal;
        }
      } else if (isPwm) {
        if (/CONTROL|VCTRL|MOD/.test(uName)) {
          kind = "analog";
          y[i] = vdd * (0.2 + 0.6 * u);
        } else if (/TRIANGLE|CARRIER|RAMP/.test(uName)) {
          kind = "analog";
          const tri = (uPh * 6 * fScale) % 1;
          y[i] = vdd * (tri < 0.5 ? tri * 2 : 2 * (1 - tri));
        } else {
          const ctrl = vdd * (0.2 + 0.6 * u);
          const tri = (uPh * 6 * fScale) % 1;
          const triV = vdd * (tri < 0.5 ? tri * 2 : 2 * (1 - tri));
          y[i] = ctrl > triV ? vdd : 0;
        }
      } else if (isR2R) {
        const cnt = Math.floor(uPh * 16 * fScale) % 16;
        if (/VDAC|OUT/.test(uName)) {
          kind = "analog";
          y[i] = (cnt / 15) * vdd;
        } else if (/LSB|Q0/.test(uName)) {
          y[i] = (cnt & 1) ? vdd : 0;
        } else if (/Q1/.test(uName)) {
          y[i] = (cnt & 2) ? vdd : 0;
        } else if (/Q2/.test(uName)) {
          y[i] = (cnt & 4) ? vdd : 0;
        } else {
          y[i] = (cnt & 8) ? vdd : 0;
        }
      } else if (isSar) {
        const vinV = 2.5 + 1.8 * Math.sin(uPh * 2 * Math.PI);
        const slot = Math.floor(uPh * 4);
        const sub = (uPh * 4) % 1;
        const sampleVal = 2.5 + 1.8 * Math.sin((slot / 4) * 2 * Math.PI);
        if (/VIN|IN/.test(uName)) {
          kind = "analog";
          y[i] = vinV;
        } else if (/VDAC/.test(uName)) {
          kind = "analog";
          // Binary search approximation steps converging toward sampleVal
          const stepIdx = Math.min(7, Math.floor(sub * 8));
          let approx = 0;
          for (let b = 0; b <= stepIdx; b++) {
            const bitVal = 5.0 / Math.pow(2, b + 1);
            if (approx + bitVal <= sampleVal) approx += bitVal;
          }
          y[i] = approx;
        } else if (/VREC|REC|OUT/.test(uName)) {
          kind = "analog";
          y[i] = sampleVal;
        } else {
          y[i] = (Math.floor(uPh * 16) % 2) ? vdd : 0;
        }
      } else if (isSrLatch) {
        // Active-low SN & RN inputs, Q output
        const snLow = uPh >= 0.12 && uPh < 0.25;
        const rnLow = uPh >= 0.58 && uPh < 0.72;
        if (/^S/.test(uName)) y[i] = snLow ? 0 : vdd;
        else if (/^R/.test(uName)) y[i] = rnLow ? 0 : vdd;
        else if (/QN|QBAR/.test(uName)) y[i] = (uPh >= 0.12 && uPh < 0.58) ? 0 : vdd;
        else y[i] = (uPh >= 0.12 && uPh < 0.58) ? vdd : 0;
      } else if (isEdgeDet) {
        const sq = ((uPh * 3 * fScale) % 1) < 0.5;
        const edgeDist = Math.min(((uPh * 3 * fScale) % 0.5), 0.5 - ((uPh * 3 * fScale) % 0.5));
        if (/DELAY/.test(uName)) {
          kind = "analog";
          const cyc = (uPh * 3 * fScale) % 1;
          y[i] = cyc < 0.5 ? vdd * (1 - Math.exp(-cyc * 14)) : vdd * Math.exp(-(cyc - 0.5) * 14);
        } else if (/EDGE|PULSE|OUT/.test(uName)) {
          const cyc = (uPh * 3 * fScale) % 1;
          y[i] = (cyc < 0.08 || (cyc >= 0.5 && cyc < 0.58)) ? vdd : 0;
        } else {
          y[i] = sq ? vdd : 0;
        }
      } else if (isClockGate) {
        const enHigh = uPh >= 0.18 && uPh < 0.82;
        if (/ENL/.test(uName)) {
          y[i] = (uPh >= 0.22 && uPh < 0.84) ? vdd : 0;
        } else if (/EN/.test(uName)) {
          y[i] = enHigh ? vdd : 0;
        } else if (/RAW/.test(uName)) {
          // Shows runt glitch right at enable turn-off
          const glitch = uPh >= 0.82 && uPh < 0.845;
          y[i] = ((enHigh && clkPos < duty) || glitch) ? vdd : 0;
        } else {
          y[i] = (enHigh && clkPos < duty) ? vdd : 0;
        }
      } else if (is4017) {
        const c10 = clkIdx % 10;
        const bitMatch = uName.match(/Q(\d)/);
        const target = bitMatch ? parseInt(bitMatch[1], 10) : 0;
        y[i] = c10 === target ? vdd : 0;
      } else if (isLevelShift) {
        const bit = ((Math.floor(uPh * 16) >> (idx % 2)) & 1) ? 1 : 0;
        const is5v = /5|ACK|OUT5/.test(uName);
        const hi = /NO_PULL_UP|MISSING/.test(nm) && !is5v ? 2.0 : (is5v ? 5.0 : 3.3);
        if (/SCL5/.test(uName)) y[i] = clkPos < duty ? 5.0 : 0;
        else if (/SCL/.test(uName)) y[i] = clkPos < duty ? 3.3 : 0;
        else y[i] = bit ? hi : 0;
      } else if (isDebounce) {
        if (/RAW|CONTACT|IN/.test(uName)) {
          const bounce = (uPh >= 0.20 && uPh < 0.28) ? (((Math.floor(uPh * 140) % 2) === 0) ? vdd : 0) : (uPh >= 0.28 ? vdd : 0);
          y[i] = bounce;
        } else if (/FILT|RC/.test(uName)) {
          kind = "analog";
          y[i] = uPh < 0.20 ? 0 : vdd * (1 - Math.exp(-(uPh - 0.20) * 18));
        } else {
          y[i] = uPh >= 0.29 ? vdd : 0;
        }
      } else {
        // General digital logic, counters, shift registers, gates, MCU/SPI/LCD/display
        const bitA = Math.floor(uPh * 4 * fScale) % 2 === 1;
        const bitB = Math.floor(uPh * 2 * fScale) % 2 === 1;
        if (/Q0|DIV2|LSB|QA/.test(uName)) y[i] = (clkIdx % 2 === 1) ? vdd : 0;
        else if (/Q1|DIV4|QB/.test(uName)) y[i] = (Math.floor(clkIdx / 2) % 2 === 1) ? vdd : 0;
        else if (/Q2|DIV8|QC/.test(uName)) y[i] = (Math.floor(clkIdx / 4) % 2 === 1) ? vdd : 0;
        else if (/Q3|MSB|QD/.test(uName)) y[i] = (Math.floor(clkIdx / 8) % 2 === 1) ? vdd : 0;
        else if (/NQ1|QN/.test(uName)) y[i] = (clkIdx % 2 === 0) ? vdd : 0;
        else if (/NQ2/.test(uName)) y[i] = (Math.floor(clkIdx / 2) % 2 === 0) ? vdd : 0;
        else if (/^(A|IN|SER|DIN|SDA|MOSI|DATA)$/.test(uName)) y[i] = bitA ? vdd : 0;
        else if (/^(B|EN|SEL|RS|D1)$/.test(uName)) y[i] = bitB ? vdd : 0;
        else if (/AIN|VIN/.test(uName)) { kind = "analog"; y[i] = vdd * (0.15 + 0.7 * (0.5 - 0.5 * Math.cos(uPh * 2 * Math.PI))); }
        else if (/nand/i.test(nm)) y[i] = !(bitA && bitB) ? vdd : 0;
        else if (/nor/i.test(nm)) y[i] = !(bitA || bitB) ? vdd : 0;
        else if (/xor/i.test(nm)) y[i] = (bitA !== bitB) ? vdd : 0;
        else if (/and/i.test(nm)) y[i] = (bitA && bitB) ? vdd : 0;
        else if (/or/i.test(nm)) y[i] = (bitA || bitB) ? vdd : 0;
        else if (/not|invert/i.test(nm)) y[i] = !bitA ? vdd : 0;
        else y[i] = (Math.floor(uPh * 8 * fScale + idx) % 2 === 1) ? vdd : 0;
      }
    }
    return { name: ch.name, y, color, kind, role: ch.role };
  });

  const tr0 = traces[0];
  const trLast = traces[traces.length - 1];
  const highFrac = (tr) => {
    let cnt = 0;
    const thr = vdd * 0.5;
    for (const val of tr.y) if (val >= thr) cnt++;
    return Math.round((cnt / tr.y.length) * 100) + "%";
  };
  const kpis = [
    ["Logic VDD", fmtEng(vdd, "V")],
    [tr0.name + " Duty", tr0.kind === "digital" ? highFrac(tr0) : fmtEng(Math.max(...tr0.y), "V")],
    [trLast.name + " Peak", fmtEng(Math.max(...trLast.y), "V")],
    ["Channels", String(traces.length)]
  ];

  return { xs, traces, kpis, plotMode: "digital", solver: "Logic" };
}

function evalBscCircuit(bsc, liveParams, phase) {
  if (isDigitalCircuit(bsc)) {
    return evalDigitalCh8(bsc, liveParams, phase);
  }
  const mna = getCachedMna(bsc, liveParams);
  const skipMnaModes = { oscillator: 1, buck: 1, boost: 1, buck_boost: 1, tline: 1, rf_net: 1 };
  if (mna && !skipMnaModes[bsc.mode]) {
    const N = mna.numSteps;
    const matched = [];
    const probeList = (bsc.probes && bsc.probes.length) ? bsc.probes : [];
    for (const pr of probeList) {
      const nid = matchProbeNode(pr, mna.nl.labelToNode);
      if (nid > 0) matched.push({ name: pr, nid });
    }
    if (matched.length === 0) {
      for (const [lbl, nid] of mna.nl.labelToNode.entries()) {
        if (nid > 0 && !/^(VCC|VDD|VEE|VSS|GND|V33|V5|V9|5V|12V|3V3|REF)$/.test(lbl)) {
          matched.push({ name: "V(" + lbl + ")", nid });
          if (matched.length >= 3) break;
        }
      }
    }
    let maxSig = 0;
    for (const m of matched) {
      const arr = mna.nodeHistory[m.nid];
      for (let i = 0; i < N; i++) maxSig = Math.max(maxSig, Math.abs(arr[i]));
    }
    if (matched.length >= 1 && maxSig > 1e-3 && Number.isFinite(maxSig)) {
      const xs = [];
      const shift = Math.floor((((phase % 1) + 1) % 1) * N);
      const colors = ["trace1", "trace2", "trace3"];
      const traces = matched.slice(0, 3).map((m, idx) => {
        const src = mna.nodeHistory[m.nid];
        const y = new Array(N);
        for (let i = 0; i < N; i++) {
          y[i] = src[(i + shift) % N];
        }
        return { name: m.name, y, color: colors[idx % 3], kind: "analog" };
      });
      for (let i = 0; i < N; i++) xs.push((i / (N - 1)) * (mna.T_sim * 1000));
      const tr0 = traces[0], tr1 = traces[1] || traces[0];
      const pk0 = Math.max(...tr0.y.map(Math.abs));
      const pk1 = Math.max(...tr1.y.map(Math.abs));
      const rms1 = Math.sqrt(tr1.y.reduce((a, b) => a + b * b, 0) / N);
      const avg1 = tr1.y.reduce((a, b) => a + b * b, 0) / N;
      const mean1 = tr1.y.reduce((a, b) => a + b, 0) / N;
      const kpis = [
        [tr0.name + " pk", fmtEng(pk0, "V")],
        [tr1.name + " pk", fmtEng(pk1, "V")],
        [tr1.name + " RMS", fmtEng(rms1, "V")],
        [traces.length > 1 && pk0 > 1e-4 ? "Ratio" : "DC Avg", traces.length > 1 && pk0 > 1e-4 ? (pk1 / pk0).toFixed(2) + "×" : fmtEng(mean1, "V")]
      ];
      return { xs, traces, kpis, plotMode: "analog", solver: "MNA" };
    }
  }
  const fb = evalBehavioralFallback(bsc, liveParams, phase);
  fb.plotMode = "analog";
  fb.solver = "Behavioral";
  return fb;
}

function drawDigitalPlot(ctx, W, H, sim, dark, hoverIdx) {
  const INK = dark ? "#ffffff" : "#000000";
  const MUTED = dark ? "#cbd5e1" : "#334155";
  const COLS = {
    trace1: dark ? "#60a5fa" : "#2563eb",
    trace2: dark ? "#f87171" : "#dc2626",
    trace3: dark ? "#34d399" : "#059669",
    trace4: dark ? "#fbbf24" : "#d97706",
    trace5: dark ? "#c084fc" : "#7c3aed"
  };
  ctx.clearRect(0, 0, W, H);
  const traces = sim.traces || [];
  const K = Math.max(1, traces.length);
  const mL = 82, mR = 14, mT = 10, mB = 18;
  const pw = Math.max(60, W - mL - mR);
  const ph = Math.max(80, H - mT - mB);
  const laneH = ph / K;
  const px = i => mL + (i / Math.max(1, sim.xs.length - 1)) * pw;

  // Faint vertical clock-edge guide lines from Lane 0 rising edges
  const clkTr = traces[0];
  if (clkTr && clkTr.y && clkTr.y.length > 2) {
    const midV = (Math.max(...clkTr.y) + Math.min(...clkTr.y)) * 0.5;
    ctx.strokeStyle = dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.10)";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    for (let i = 1; i < clkTr.y.length; i++) {
      if (clkTr.y[i - 1] <= midV && clkTr.y[i] > midV) {
        const gx = px(i);
        ctx.moveTo(gx, mT);
        ctx.lineTo(gx, mT + ph);
      }
    }
    ctx.stroke();
    ctx.setLineDash([]);
  }

  for (let li = 0; li < K; li++) {
    const tr = traces[li];
    const top = mT + li * laneH;
    const padY = Math.max(5, laneH * 0.16);
    const yHi = top + padY;
    const yLo = top + laneH - padY;
    const col = COLS[tr.color] || INK;

    // Alternating lane band & baseline
    if (li % 2 === 1) {
      ctx.fillStyle = dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.025)";
      ctx.fillRect(mL, top, pw, laneH);
    }
    ctx.strokeStyle = dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.10)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(mL, top + laneH);
    ctx.lineTo(W - mR, top + laneH);
    ctx.stroke();

    let vMin = Math.min(...tr.y), vMax = Math.max(...tr.y);
    if (!Number.isFinite(vMin) || !Number.isFinite(vMax) || vMax - vMin < 1e-4) {
      vMin = 0; vMax = Math.max(1, vMax || 5);
    }
    const mapY = (v) => {
      const norm = (v - (tr.kind === "digital" ? 0 : vMin)) / Math.max(1e-4, (tr.kind === "digital" ? vMax : vMax - vMin));
      return yLo - Math.max(0, Math.min(1, norm)) * (yLo - yHi);
    };

    // High-state fill tint for digital lanes
    if (tr.kind === "digital") {
      ctx.fillStyle = dark ? "rgba(96,165,250,0.10)" : "rgba(37,99,235,0.07)";
      if (tr.color === "trace2") ctx.fillStyle = dark ? "rgba(248,113,113,0.10)" : "rgba(220,38,38,0.07)";
      if (tr.color === "trace3") ctx.fillStyle = dark ? "rgba(52,211,153,0.10)" : "rgba(5,150,105,0.07)";
      const thr = vMax * 0.5;
      for (let i = 0; i < tr.y.length - 1; i++) {
        if (tr.y[i] >= thr) {
          const x0 = px(i), x1 = px(i + 1);
          ctx.fillRect(x0, yHi, Math.max(1, x1 - x0), yLo - yHi);
        }
      }
    }

    // Draw trace path (vertical edges for digital, smooth/stepped for analog)
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    let prevY = mapY(tr.y[0]);
    ctx.moveTo(px(0), prevY);
    for (let i = 1; i < tr.y.length; i++) {
      const x = px(i);
      const y = mapY(tr.y[i]);
      if (tr.kind === "digital" && Math.abs(y - prevY) > 1) {
        ctx.lineTo(x, prevY);
      }
      ctx.lineTo(x, y);
      prevY = y;
    }
    ctx.stroke();

    // Left lane label + H/L markers
    ctx.fillStyle = col;
    ctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    const lbl = tr.name.length > 10 ? tr.name.slice(0, 9) + "…" : tr.name;
    ctx.fillText(lbl, mL - 8, (yHi + yLo) * 0.5);

    ctx.fillStyle = MUTED;
    ctx.font = "500 9.5px ui-sans-serif, system-ui, sans-serif";
    ctx.fillText(tr.kind === "digital" ? (vMax.toFixed(vMax % 1 ? 1 : 0) + "V") : vMax.toFixed(1), mL - 8, yHi + 2);
    ctx.fillText(tr.kind === "digital" ? "0V" : vMin.toFixed(1), mL - 8, yLo - 2);
  }

  // Hover cursor across all lanes
  if (hoverIdx >= 0 && hoverIdx < sim.xs.length) {
    const hx = px(hoverIdx);
    ctx.strokeStyle = MUTED;
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(hx, mT);
    ctx.lineTo(hx, mT + ph);
    ctx.stroke();
    ctx.setLineDash([]);
    for (let li = 0; li < K; li++) {
      const tr = traces[li];
      const top = mT + li * laneH;
      const padY = Math.max(5, laneH * 0.16);
      const yHi = top + padY, yLo = top + laneH - padY;
      let vMin = Math.min(...tr.y), vMax = Math.max(...tr.y);
      if (vMax - vMin < 1e-4) { vMin = 0; vMax = Math.max(1, vMax || 5); }
      const norm = (tr.y[hoverIdx] - (tr.kind === "digital" ? 0 : vMin)) / Math.max(1e-4, (tr.kind === "digital" ? vMax : vMax - vMin));
      const hy = yLo - Math.max(0, Math.min(1, norm)) * (yLo - yHi);
      ctx.fillStyle = COLS[tr.color] || INK;
      ctx.beginPath();
      ctx.arc(hx, hy, 3.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawPlot(ctx, W, H, sim, dark, hoverIdx) {
  if (sim && sim.plotMode === "digital") {
    return drawDigitalPlot(ctx, W, H, sim, dark, hoverIdx);
  }
  const INK = dark ? "#ffffff" : "#000000";
  const TICK = dark ? "#f1f5f9" : "#111827";
  const GRID = dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.12)";
  const COLS = { trace1: dark ? "#60a5fa" : "#003f88", trace2: dark ? "#f87171" : "#b91c1c", trace3: dark ? "#4ade80" : "#15803d" };
  ctx.clearRect(0, 0, W, H);
  const mL = 44, mR = 14, mT = 22, mB = 26, pw = W - mL - mR, ph = H - mT - mB;
  let yMin = Infinity, yMax = -Infinity;
  for (const tr of sim.traces) for (const v of tr.y) { if (v < yMin) yMin = v; if (v > yMax) yMax = v; }
  if (!isFinite(yMin) || !isFinite(yMax) || yMax - yMin < 1e-6) { yMin = -1; yMax = 1; }
  const pad = (yMax - yMin) * 0.14; yMin -= pad; yMax += pad;
  const px = i => mL + (i / (sim.xs.length - 1)) * pw;
  const py = v => mT + ph - ((v - yMin) / (yMax - yMin)) * ph;

  ctx.strokeStyle = GRID; ctx.lineWidth = 1; ctx.beginPath();
  for (let k = 0; k <= 4; k++) { const gy = mT + (ph * k) / 4; ctx.moveTo(mL, gy); ctx.lineTo(W - mR, gy); }
  for (let k = 0; k <= 4; k++) { const gx = mL + (pw * k) / 4; ctx.moveTo(gx, mT); ctx.lineTo(gx, H - mB); }
  ctx.stroke();

  if (yMin < 0 && yMax > 0) {
    ctx.strokeStyle = dark ? "rgba(255,255,255,0.34)" : "rgba(0,0,0,0.28)";
    ctx.beginPath(); ctx.moveTo(mL, py(0)); ctx.lineTo(W - mR, py(0)); ctx.stroke();
  }

  ctx.fillStyle = TICK; ctx.font = "10.5px 'KaTeX_Main', Georgia, serif"; ctx.textAlign = "right"; ctx.textBaseline = "middle";
  for (let k = 0; k <= 4; k++) {
    const val = yMax - ((yMax - yMin) * k) / 4;
    ctx.fillText(val.toFixed(Math.abs(val) < 10 ? 1 : 0), mL - 6, mT + (ph * k) / 4);
  }

  for (const tr of sim.traces) {
    ctx.strokeStyle = COLS[tr.color] || INK; ctx.lineWidth = 1.85; ctx.beginPath();
    for (let i = 0; i < tr.y.length; i++) { const x = px(i), y = py(tr.y[i]); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
    ctx.stroke();
  }

  let lx = mL + 4;
  ctx.font = "600 10.5px 'KaTeX_Main', Georgia, serif"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
  for (const tr of sim.traces) {
    const col = COLS[tr.color] || INK;
    ctx.fillStyle = col; ctx.fillRect(lx, 8, 12, 2.5);
    ctx.fillStyle = INK; ctx.fillText(tr.name, lx + 16, 9.5);
    lx += ctx.measureText(tr.name).width + 30;
  }

  if (hoverIdx >= 0 && hoverIdx < sim.xs.length) {
    const hx = px(hoverIdx);
    ctx.strokeStyle = TICK; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(hx, mT); ctx.lineTo(hx, H - mB); ctx.stroke(); ctx.setLineDash([]);
    for (const tr of sim.traces) {
      ctx.fillStyle = COLS[tr.color] || INK;
      ctx.beginPath(); ctx.arc(hx, py(tr.y[hoverIdx]), 3.2, 0, Math.PI * 2); ctx.fill();
    }
  }
}

// App State (STOPPED BY DEFAULT — true zero-CPU idle loop!)

window.__ECL_ENGINE = { fmtEng, getLiveProp, partValText, buildNetlist, solveMnaCircuit, computeWireCurrents, getCachedMna, drawBscSchematic, evalBscCircuit, drawPlot };
