(() => {
  const root = document.getElementById('rf-app');
  if (!root) return;
  const $ = (id) => document.getElementById(id);
  const cssVar = (name) => getComputedStyle(root).getPropertyValue(name).trim();

  const Z0 = 50;
  const E12 = [1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
  const C = {
    add: (a, b) => ({ r: a.r + b.r, i: a.i + b.i }),
    div: (a, b) => { const d = b.r * b.r + b.i * b.i || 1e-18; return { r: (a.r * b.r + a.i * b.i) / d, i: (a.i * b.r - a.r * b.i) / d }; },
    inv: (a) => { const d = a.r * a.r + a.i * a.i || 1e-18; return { r: a.r / d, i: -a.i / d }; },
    abs: (a) => Math.hypot(a.r, a.i),
    gammaFromZ: (z) => C.div({ r: z.r - Z0, i: z.i }, { r: z.r + Z0, i: z.i }),
    zFromGamma: (g) => { const n = C.div({ r: 1 + g.r, i: g.i }, { r: 1 - g.r, i: -g.i }); return { r: n.r * Z0, i: n.i * Z0 }; }
  };
  const s11Db = (g) => 20 * Math.log10(Math.max(C.abs(g), 1e-6));
  const vswr = (g) => { const m = Math.min(C.abs(g), 0.995); return (1 + m) / (1 - m); };
  const snapE12 = (val) => {
    if (!val || val <= 0 || !isFinite(val)) return val;
    const exp = Math.floor(Math.log10(val));
    let best = E12[0] * Math.pow(10, exp), err = Infinity;
    for (let e = exp - 1; e <= exp + 1; e++) {
      const p = Math.pow(10, e);
      for (const b of E12) { const c = b * p, d = Math.abs(val - c); if (d < err) { err = d; best = c; } }
    }
    return Number(best.toPrecision(3));
  };
  function genAnt({ name, fStart, fStop, n, fRes, rRad, qAnt, cPar, lFeed }) {
    const pts = [];
    for (let k = 0; k < n; k++) {
      const fMHz = fStart + (fStop - fStart) * (k / (n - 1));
      const w = 2 * Math.PI * fMHz * 1e6;
      const xAnt = qAnt * rRad * (fMHz / fRes - fRes / fMHz);
      const zWithC = C.inv(C.add(C.inv({ r: rRad, i: xAnt }), { r: 0, i: w * cPar * 1e-12 }));
      const z = C.add(zWithC, { r: 0.4, i: w * lFeed * 1e-9 });
      pts.push({ fMHz, z, gamma: C.gammaFromZ(z) });
    }
    return { name, points: pts };
  }
  const PRESETS = {
    ble24: { ...genAnt({ name: 'BLE 2.4 GHz Chip Antenna (Detuned in Enclosure)', fStart: 2000, fStop: 2800, n: 161, fRes: 2180, rRad: 22, qAnt: 8.0, cPar: 0.45, lFeed: 0.6 }), target: 2440 },
    lora915: { ...genAnt({ name: 'LoRa 915 MHz Helical (Near Battery)', fStart: 750, fStop: 1080, n: 166, fRes: 855, rRad: 24, qAnt: 8.5, cPar: 2.8, lFeed: 2.4 }), target: 915 },
    lora868: { ...genAnt({ name: 'LoRa 868 MHz PCB Trace (Short GND)', fStart: 720, fStop: 1020, n: 151, fRes: 930, rRad: 68, qAnt: 7.2, cPar: 0.7, lFeed: 4.8 }), target: 868 }
  };
  function parseS1P(text, name) {
    let mult = 1e3, fmt = 'MA', rRef = 50;
    const pts = [];
    for (const raw of text.split(/\r?\n/)) {
      const line = raw.split('!')[0].trim();
      if (!line) continue;
      if (line.startsWith('#')) {
        const t = line.slice(1).trim().toUpperCase().split(/\s+/);
        if (t.includes('HZ')) mult = 1e-6; else if (t.includes('KHZ')) mult = 1e-3; else if (t.includes('MHZ')) mult = 1; else if (t.includes('GHZ')) mult = 1e3;
        if (t.includes('RI')) fmt = 'RI'; else if (t.includes('DB')) fmt = 'DB'; else fmt = 'MA';
        const ri = t.indexOf('R'); if (ri >= 0 && Number(t[ri + 1]) > 0) rRef = Number(t[ri + 1]);
        continue;
      }
      const p = line.split(/\s+/).map(Number);
      if (p.length < 3 || p.some(Number.isNaN)) continue;
      let g;
      if (fmt === 'RI') g = { r: p[1], i: p[2] };
      else if (fmt === 'MA') { const a = (p[2] * Math.PI) / 180; g = { r: p[1] * Math.cos(a), i: p[1] * Math.sin(a) }; }
      else { const m = Math.pow(10, p[1] / 20), a = (p[2] * Math.PI) / 180; g = { r: m * Math.cos(a), i: m * Math.sin(a) }; }
      const z0 = C.zFromGamma(g), z = { r: z0.r * (rRef / Z0), i: z0.i * (rRef / Z0) };
      pts.push({ fMHz: p[0] * mult, z, gamma: C.gammaFromZ(z) });
    }
    if (pts.length < 2) throw new Error('Need at least 2 valid S11 points.');
    pts.sort((a, b) => a.fMHz - b.fMHz);
    return { name: name || 'Uploaded .s1p', points: pts, target: pts[Math.floor(pts.length / 2)].fMHz };
  }
  function elZ(el, fMHz, qInd) {
    if (!el || el.type === 'none' || !el.val || el.val <= 0) return null;
    const w = 2 * Math.PI * fMHz * 1e6;
    if (el.type === 'L') { const xl = w * el.val * 1e-9; return { r: qInd >= 200 ? 0 : xl / qInd, i: xl }; }
    const xc = 1 / (w * el.val * 1e-12);
    return { r: qInd >= 200 ? 0 : xc / Math.max(qInd * 2.5, 120), i: -xc };
  }
  function applyNet(zL, net, fMHz, qInd) {
    let z = { ...zL };
    const z1 = elZ(net.shunt1, fMHz, qInd); if (z1) z = C.inv(C.add(C.inv(z), C.inv(z1)));
    const zs = elZ(net.series, fMHz, qInd); if (zs) z = C.add(z, zs);
    const z2 = elZ(net.shunt2, fMHz, qInd); if (z2) z = C.inv(C.add(C.inv(z), C.inv(z2)));
    return z;
  }
  const xToEl = (x, f) => (!isFinite(x) || Math.abs(x) < 1e-6) ? { type: 'none', val: 0 } : (x > 0 ? { type: 'L', val: Number(((x / (2 * Math.PI * f * 1e6)) * 1e9).toPrecision(4)) } : { type: 'C', val: Number(((-1 / (2 * Math.PI * f * 1e6 * x)) * 1e12).toPrecision(4)) });
  const bToEl = (b, f) => (!isFinite(b) || Math.abs(b) < 1e-8) ? { type: 'none', val: 0 } : (b > 0 ? { type: 'C', val: Number(((b / (2 * Math.PI * f * 1e6)) * 1e12).toPrecision(4)) } : { type: 'L', val: Number(((-1 / (2 * Math.PI * f * 1e6 * b)) * 1e9).toPrecision(4)) });
  function solveL(zL, fMHz) {
    const sols = [], R = Math.max(zL.r, 0.5), X = zL.i;
    if (R < Z0 - 0.05) {
      const Q = Math.sqrt(Z0 / R - 1);
      [1, -1].forEach((s) => {
        const ser = xToEl(s * Q * R - X, fMHz), s2 = bToEl(s * (Q / Z0), fMHz);
        const lp = ser.type === 'L' && s2.type === 'C';
        sols.push({ id: `L1_${s}`, title: lp ? 'Low-Pass L (Series L · Shunt C)' : `L-Match (Series ${ser.type} · Source ${s2.type})`, net: { shunt1: { type: 'none', val: 0 }, series: ser, shunt2: s2 } });
      });
    }
    const yL = C.inv({ r: R, i: X }), Rp = 1 / Math.max(yL.r, 1e-6);
    if (Rp > Z0 + 0.05) {
      const Q = Math.sqrt(Rp / Z0 - 1);
      [1, -1].forEach((s) => {
        const s1 = bToEl(s * (Q / Rp) - yL.i, fMHz), ser = xToEl(s * Q * Z0, fMHz);
        const lp = ser.type === 'L' && s1.type === 'C';
        sols.push({ id: `L2_${s}`, title: lp ? 'Low-Pass L (Shunt C · Series L)' : `L-Match (Load ${s1.type} · Series ${ser.type})`, net: { shunt1: s1, series: ser, shunt2: { type: 'none', val: 0 } } });
      });
    }
    return sols;
  }
  function solvePi(zL, fMHz, qReq) {
    const yL = C.inv({ r: Math.max(zL.r, 0.5), i: zL.i }), Rp = 1 / Math.max(yL.r, 1e-6);
    const rMax = Math.max(Rp, Z0), rMin = Math.min(Rp, Z0);
    const qMin = Math.sqrt(Math.max(rMax / rMin - 1, 0)) + 0.25;
    const Q = Math.max(qReq, qMin), Rv = rMax / (1 + Q * Q);
    const Qa = Math.sqrt(Math.max(Rp / Rv - 1, 0.001)), Qb = Math.sqrt(Math.max(Z0 / Rv - 1, 0.001));
    return {
      qMin, Q,
      sols: [
        { id: 'Pi_LP', title: `Low-Pass Pi (Q = ${Q.toFixed(1)})`, net: { shunt1: bToEl(Qa / Rp - yL.i, fMHz), series: xToEl((Qa + Qb) * Rv, fMHz), shunt2: bToEl(Qb / Z0, fMHz) } },
        { id: 'Pi_HP', title: `High-Pass Pi (Q = ${Q.toFixed(1)})`, net: { shunt1: bToEl(-Qa / Rp - yL.i, fMHz), series: xToEl(-(Qa + Qb) * Rv, fMHz), shunt2: bToEl(-Qb / Z0, fMHz) } }
      ]
    };
  }
  const st = {
    ds: PRESETS.ble24, f0: PRESETS.ble24.target, qInd: 45, piQ: 3.0, snap: false,
    mode: 's11', tab: 'L', solId: null, badge: 'L-Network', yGrid: false, arc: true,
    net: { shunt1: { type: 'none', val: 0 }, series: { type: 'none', val: 0 }, shunt2: { type: 'none', val: 0 } },
    matched: []
  };
  const fmtEl = (el) => (!el || el.type === 'none' || !el.val) ? 'DNP' : (el.type === 'L' ? `${el.val.toFixed(2)} nH` : `${el.val.toFixed(2)} pF`);
  const fmtZ = (z) => `${z.r.toFixed(1)} ${z.i >= 0 ? '+' : '-'} j${Math.abs(z.i).toFixed(1)} Ω`;
  const effNet = () => {
    const c = (e) => ({ type: e.type, val: e.type === 'none' ? 0 : (st.snap ? snapE12(e.val) : e.val) });
    return { shunt1: c(st.net.shunt1), series: c(st.net.series), shunt2: c(st.net.shunt2) };
  };
  const closest = (pts, f) => { let bi = 0, md = Infinity; pts.forEach((p, i) => { const d = Math.abs(p.fMHz - f); if (d < md) { md = d; bi = i; } }); return { pt: pts[bi], idx: bi }; };
  let toastT;
  function toast(m) { $('rf-toast').textContent = m; $('rf-toast').classList.remove('rf-hidden'); clearTimeout(toastT); toastT = setTimeout(() => $('rf-toast').classList.add('rf-hidden'), 2600); }

  function drawSmith() {
    const cv = $('rf-smithCanvas'), rect = $('rf-smithWrap').getBoundingClientRect();
    const size = Math.max(Math.floor(rect.width), 240), dpr = window.devicePixelRatio || 1;
    cv.width = size * dpr; cv.height = size * dpr;
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, size, size);
    const cx = size / 2, cy = size / 2, R = size * 0.43;
    const px = (g) => ({ x: cx + g.r * R, y: cy - g.i * R });
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fillStyle = cssVar('--rf-bg'); ctx.fill(); ctx.clip();
    if (st.yGrid) {
      ctx.strokeStyle = 'rgba(124,58,237,0.20)'; ctx.lineWidth = 0.8;
      [0.2, 0.5, 1, 2, 5].forEach((g) => { ctx.beginPath(); ctx.arc(cx - (g / (1 + g)) * R, cy, R / (1 + g), 0, Math.PI * 2); ctx.stroke(); });
      [0.2, 0.5, 1, 2, 5].forEach((b) => { ctx.beginPath(); ctx.arc(cx - R, cy - R / b, R / b, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.arc(cx - R, cy + R / b, R / b, 0, Math.PI * 2); ctx.stroke(); });
    }
    ctx.strokeStyle = cssVar('--rf-grid'); ctx.lineWidth = 0.9;
    [0.2, 0.5, 1, 2, 5].forEach((r) => { ctx.beginPath(); ctx.arc(cx + (r / (1 + r)) * R, cy, R / (1 + r), 0, Math.PI * 2); ctx.stroke(); });
    [0.2, 0.5, 1, 2, 5].forEach((x) => { ctx.beginPath(); ctx.arc(cx + R, cy - R / x, R / x, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.arc(cx + R, cy + R / x, R / x, 0, Math.PI * 2); ctx.stroke(); });
    ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.strokeStyle = cssVar('--rf-axis'); ctx.stroke();
    ctx.beginPath(); ctx.setLineDash([4, 4]); ctx.arc(cx, cy, R / 3, 0, Math.PI * 2); ctx.strokeStyle = cssVar('--rf-ok'); ctx.lineWidth = 1.1; ctx.stroke(); ctx.setLineDash([]);
    const trace = (pts, col, w) => { ctx.beginPath(); pts.forEach((p, i) => { const pt = px(p.gamma); i ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y); }); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); };
    trace(st.ds.points, cssVar('--rf-baseline'), 1.9);
    trace(st.matched, cssVar('--rf-primary'), 2.2);
    const { pt: bPt, idx } = closest(st.ds.points, st.f0);
    if (st.arc && bPt) {
      const net = effNet(); let zC = { ...bPt.z };
      const stepArc = (el, shunt) => {
        if (!el || el.type === 'none' || !el.val) return;
        ctx.beginPath(); const p0 = px(C.gammaFromZ(zC)); ctx.moveTo(p0.x, p0.y);
        const zEl = elZ(el, bPt.fMHz, st.qInd);
        for (let s = 1; s <= 22; s++) {
          const f = s / 22;
          const zN = shunt ? C.inv(C.add(C.inv(zC), { r: C.inv(zEl).r * f, i: C.inv(zEl).i * f })) : C.add(zC, { r: zEl.r * f, i: zEl.i * f });
          const pt = px(C.gammaFromZ(zN)); ctx.lineTo(pt.x, pt.y);
          if (s === 22) zC = zN;
        }
        ctx.strokeStyle = cssVar('--rf-arc'); ctx.lineWidth = 2; ctx.stroke();
      };
      stepArc(net.shunt1, true); stepArc(net.series, false); stepArc(net.shunt2, true);
    }
    const dot = (g, fill) => { const p = px(g); ctx.beginPath(); ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); };
    dot(bPt.gamma, cssVar('--rf-baseline')); dot(st.matched[idx].gamma, cssVar('--rf-primary'));
    ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.strokeStyle = cssVar('--rf-border'); ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = cssVar('--rf-muted'); ctx.font = '10px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('0 Ω', cx - R - 13, cy + 3); ctx.fillText('∞', cx + R + 10, cy + 3); ctx.fillText('+j50', cx, cy - R - 6); ctx.fillText('-j50', cx, cy + R + 13);
  }
  function drawSweep() {
    const cv = $('rf-sweepCanvas'), rect = $('rf-sweepWrap').getBoundingClientRect();
    const W = Math.max(Math.floor(rect.width), 280), H = Math.max(Math.floor(rect.height), 220), dpr = window.devicePixelRatio || 1;
    cv.width = W * dpr; cv.height = H * dpr;
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const pad = { l: 42, r: 12, t: 12, b: 28 }, pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
    const pts = st.ds.points, fMin = pts[0].fMHz, fMax = pts[pts.length - 1].fMHz;
    const isS11 = st.mode === 's11', yMin = isS11 ? -35 : 1, yMax = isS11 ? 0 : 10;
    const mapX = (f) => pad.l + ((f - fMin) / (fMax - fMin || 1)) * pw;
    const mapY = (y) => pad.t + ((yMax - Math.max(yMin, Math.min(yMax, y))) / (yMax - yMin)) * ph;
    ctx.fillStyle = cssVar('--rf-bg'); ctx.fillRect(pad.l, pad.t, pw, ph);
    ctx.strokeStyle = cssVar('--rf-grid'); ctx.lineWidth = 1; ctx.fillStyle = cssVar('--rf-muted'); ctx.font = '10px ui-monospace, monospace';
    const yTicks = isS11 ? [0, -5, -10, -15, -20, -25, -30, -35] : [1, 2, 4, 6, 8, 10];
    ctx.textAlign = 'right';
    yTicks.forEach((yt) => { const y = mapY(yt); ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + pw, y); ctx.stroke(); ctx.fillText(isS11 ? `${yt}` : `${yt}:1`, pad.l - 5, y + 3); });
    ctx.textAlign = 'center';
    for (let i = 0; i <= 5; i++) { const f = fMin + (fMax - fMin) * (i / 5), x = mapX(f); ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, pad.t + ph); ctx.stroke(); ctx.fillText(`${Math.round(f)}`, x, pad.t + ph + 14); }
    ctx.fillText('Frequency (MHz)', pad.l + pw / 2, H - 2);
    const passY = mapY(isS11 ? -10 : 2);
    ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = cssVar('--rf-ok'); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pad.l, passY); ctx.lineTo(pad.l + pw, passY); ctx.stroke(); ctx.restore();
    const f0X = mapX(st.f0);
    ctx.save(); ctx.setLineDash([2, 3]); ctx.strokeStyle = cssVar('--rf-muted'); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(f0X, pad.t); ctx.lineTo(f0X, pad.t + ph); ctx.stroke(); ctx.restore();
    const plotLine = (arr, col, lw) => { ctx.beginPath(); arr.forEach((p, i) => { const x = mapX(p.fMHz), y = mapY(isS11 ? s11Db(p.gamma) : vswr(p.gamma)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); };
    plotLine(pts, cssVar('--rf-baseline'), 1.8); plotLine(st.matched, cssVar('--rf-primary'), 2.1);
    ctx.strokeStyle = cssVar('--rf-border'); ctx.lineWidth = 1; ctx.strokeRect(pad.l, pad.t, pw, ph);
  }
  function renderSchematic() {
    const net = effNet(), f = st.f0, colOn = cssVar('--rf-primary'), colOff = cssVar('--rf-muted'), colTxt = cssVar('--rf-text');
    const shunt = (x, el, lbl) => {
      const on = el.type !== 'none' && el.val > 0, c = on ? colOn : colOff;
      let s = '';
      if (el.type === 'C') s = `<line x1="${x}" y1="50" x2="${x}" y2="88" stroke="${c}" stroke-width="1.8"/><line x1="${x - 10}" y1="88" x2="${x + 10}" y2="88" stroke="${c}" stroke-width="2.2"/><line x1="${x - 10}" y1="97" x2="${x + 10}" y2="97" stroke="${c}" stroke-width="2.2"/><line x1="${x}" y1="97" x2="${x}" y2="134" stroke="${c}" stroke-width="1.8"/>`;
      else if (el.type === 'L') s = `<line x1="${x}" y1="50" x2="${x}" y2="70" stroke="${c}" stroke-width="1.8"/><path d="M ${x} 70 C ${x + 10} 70,${x + 10} 82,${x} 82 C ${x + 10} 82,${x + 10} 94,${x} 94 C ${x + 10} 94,${x + 10} 106,${x} 106 C ${x + 10} 106,${x + 10} 118,${x} 118" fill="none" stroke="${c}" stroke-width="1.8"/><line x1="${x}" y1="118" x2="${x}" y2="134" stroke="${c}" stroke-width="1.8"/>`;
      else s = `<line x1="${x}" y1="50" x2="${x}" y2="134" stroke="${c}" stroke-width="1.1" stroke-dasharray="3 3"/><text x="${x + 8}" y="95" fill="${colOff}" font-size="10" font-family="monospace">DNP</text>`;
      return `<circle cx="${x}" cy="50" r="2.5" fill="${c}"/>${s}<line x1="${x - 8}" y1="134" x2="${x + 8}" y2="134" stroke="${c}" stroke-width="1.6"/><line x1="${x - 4}" y1="139" x2="${x + 4}" y2="139" stroke="${c}" stroke-width="1.2"/><text x="${x}" y="160" text-anchor="middle" fill="${on ? colTxt : colOff}" font-size="11" font-family="monospace">${on ? fmtEl(el) : lbl}</text>`;
    };
    const ser = (el) => {
      const on = el.type !== 'none' && el.val > 0, c = on ? colOn : colOff;
      let s = '';
      if (el.type === 'L') s = `<line x1="148" y1="50" x2="194" y2="50" stroke="${colOff}" stroke-width="1.8"/><path d="M 194 50 C 194 37,210 37,210 50 C 210 37,226 37,226 50 C 226 37,242 37,242 50 C 242 37,258 37,258 50" fill="none" stroke="${c}" stroke-width="2"/><line x1="258" y1="50" x2="312" y2="50" stroke="${colOff}" stroke-width="1.8"/>`;
      else if (el.type === 'C') s = `<line x1="148" y1="50" x2="222" y2="50" stroke="${colOff}" stroke-width="1.8"/><line x1="222" y1="38" x2="222" y2="62" stroke="${c}" stroke-width="2.2"/><line x1="234" y1="38" x2="234" y2="62" stroke="${c}" stroke-width="2.2"/><line x1="234" y1="50" x2="312" y2="50" stroke="${colOff}" stroke-width="1.8"/>`;
      else s = `<line x1="148" y1="50" x2="312" y2="50" stroke="${colOff}" stroke-width="1.8"/><text x="230" y="40" text-anchor="middle" fill="${colOff}" font-size="10" font-family="monospace">0 Ω</text>`;
      return `${s}<text x="230" y="24" text-anchor="middle" fill="${on ? colTxt : colOff}" font-size="11" font-family="monospace">${on ? fmtEl(el) : '0 Ω Jumper'}</text>`;
    };
    $('rf-schemSvg').innerHTML = `
      <rect x="14" y="33" width="72" height="34" rx="4" fill="none" stroke="${colOn}" stroke-width="1.3"/>
      <text x="50" y="48" text-anchor="middle" fill="${colOn}" font-size="11" font-weight="600">RF Port</text>
      <text x="50" y="61" text-anchor="middle" fill="${colOff}" font-size="10" font-family="monospace">50 Ω</text>
      <line x1="86" y1="50" x2="148" y2="50" stroke="${colOff}" stroke-width="1.8"/>
      ${shunt(148, net.shunt2, 'Shunt 2')}${ser(net.series)}${shunt(312, net.shunt1, 'Shunt 1')}
      <line x1="312" y1="50" x2="372" y2="50" stroke="${colOff}" stroke-width="1.8"/>
      <rect x="372" y="33" width="74" height="34" rx="4" fill="none" stroke="${cssVar('--rf-baseline')}" stroke-width="1.3"/>
      <text x="409" y="48" text-anchor="middle" fill="${cssVar('--rf-baseline')}" font-size="11" font-weight="600">Antenna</text>
      <text x="409" y="61" text-anchor="middle" fill="${colOff}" font-size="10" font-family="monospace">Z_L (.s1p)</text>`;
    const rows = [
      { r: net.shunt2.type === 'L' ? 'L1' : net.shunt2.type === 'C' ? 'C1' : 'R1', s: 'Shunt 2 (Source)', e: net.shunt2 },
      { r: net.series.type === 'L' ? 'L2' : net.series.type === 'C' ? 'C2' : 'R2', s: 'Series', e: net.series },
      { r: net.shunt1.type === 'L' ? 'L3' : net.shunt1.type === 'C' ? 'C3' : 'R3', s: 'Shunt 1 (Load)', e: net.shunt1 }
    ];
    $('rf-bomBody').innerHTML = rows.map((x) => {
      const z = elZ(x.e, f, st.qInd);
      return `<tr><td style="color:var(--rf-primary);font-weight:600">${x.r}</td><td style="color:var(--rf-muted)">${x.s}</td><td>${x.e.type === 'none' ? (x.s === 'Series' ? '0 Ω' : 'DNP') : fmtEl(x.e)}</td><td>${z ? `${z.i >= 0 ? '+' : '-'}j${Math.abs(z.i).toFixed(1)} Ω` : '—'}</td></tr>`;
    }).join('');
  }
  function renderSolutions() {
    const { pt } = closest(st.ds.points, st.f0);
    const lSols = solveL(pt.z, pt.fMHz);
    $('rf-lGrid').innerHTML = lSols.map((s) => {
      const txt = [s.net.shunt2.type !== 'none' ? `S2: ${fmtEl(s.net.shunt2)}` : null, s.net.series.type !== 'none' ? `Ser: ${fmtEl(s.net.series)}` : null, s.net.shunt1.type !== 'none' ? `S1: ${fmtEl(s.net.shunt1)}` : null].filter(Boolean).join(' · ');
      return `<button type="button" class="rf-sol ${st.solId === s.id ? 'active' : ''}" data-sid="${s.id}" data-sk="L"><strong>${s.title}</strong><span class="rf-sol-sub rf-mono">${txt}</span></button>`;
    }).join('');
    const pi = solvePi(pt.z, pt.fMHz, st.piQ);
    $('rf-piQLbl').textContent = `Q = ${pi.Q.toFixed(1)}`;
    $('rf-piQHint').textContent = `Minimum Q at ${pt.fMHz.toFixed(0)} MHz is ${pi.qMin.toFixed(1)}. Lower Q widens -10 dB bandwidth.`;
    $('rf-piGrid').innerHTML = pi.sols.map((s) => {
      const txt = `S2: ${fmtEl(s.net.shunt2)} · Ser: ${fmtEl(s.net.series)} · S1: ${fmtEl(s.net.shunt1)}`;
      return `<button type="button" class="rf-sol ${st.solId === s.id ? 'active' : ''}" data-sid="${s.id}" data-sk="Pi"><strong>${s.title}</strong><span class="rf-sol-sub rf-mono">${txt}</span></button>`;
    }).join('');
    root.querySelectorAll('[data-sid]').forEach((b) => b.addEventListener('click', () => {
      const list = b.dataset.sk === 'L' ? lSols : pi.sols;
      const p = list.find((x) => x.id === b.dataset.sid);
      if (!p) return;
      st.solId = p.id; st.net = JSON.parse(JSON.stringify(p.net));
      st.badge = b.dataset.sk === 'L' ? 'L-Network' : `Pi Q=${pi.Q.toFixed(1)}`;
      syncManual(); renderAll();
    }));
  }
  function syncManual() {
    const n = st.net;
    $('rf-mS2T').value = n.shunt2.type; $('rf-mS2V').value = (n.shunt2.val || 0).toFixed(2); $('rf-mS2R').value = Math.min(Math.max(n.shunt2.val || 0.1, 0.1), 50);
    $('rf-mSerT').value = n.series.type; $('rf-mSerV').value = (n.series.val || 0).toFixed(2); $('rf-mSerR').value = Math.min(Math.max(n.series.val || 0.1, 0.1), 50);
    $('rf-mS1T').value = n.shunt1.type; $('rf-mS1V').value = (n.shunt1.val || 0).toFixed(2); $('rf-mS1R').value = Math.min(Math.max(n.shunt1.val || 0.1, 0.1), 50);
  }
  function calcBw(arr, idx) {
    if (s11Db(arr[idx].gamma) > -10) return '—';
    let lo = idx, hi = idx;
    while (lo > 0 && s11Db(arr[lo - 1].gamma) <= -10) lo--;
    while (hi < arr.length - 1 && s11Db(arr[hi + 1].gamma) <= -10) hi++;
    const bw = arr[hi].fMHz - arr[lo].fMHz;
    return `${bw.toFixed(0)} MHz (${((bw / arr[idx].fMHz) * 100).toFixed(1)}%)`;
  }
  function renderAll() {
    const net = effNet();
    st.matched = st.ds.points.map((p) => { const zM = applyNet(p.z, net, p.fMHz, st.qInd); return { fMHz: p.fMHz, z: zM, gamma: C.gammaFromZ(zM) }; });
    const { pt: bPt, idx } = closest(st.ds.points, st.f0), mPt = st.matched[idx];
    const bDb = s11Db(bPt.gamma), mDb = s11Db(mPt.gamma);
    const e0 = Math.max(1 - Math.pow(C.abs(bPt.gamma), 2), 0.01), e1 = Math.max(1 - Math.pow(C.abs(mPt.gamma), 2), 0.01);
    const gDb = 10 * Math.log10(e1 / e0);
    $('rf-tblFreq').textContent = `${bPt.fMHz.toFixed(0)} MHz`;
    $('rf-bS11').textContent = `${bDb.toFixed(1)} dB`; $('rf-bVswr').textContent = `${vswr(bPt.gamma).toFixed(2)}:1`;
    $('rf-bZ').textContent = fmtZ(bPt.z); $('rf-bEff').textContent = `${Math.round(e0 * 100)}%`; $('rf-bBw').textContent = calcBw(st.ds.points, idx);
    $('rf-topoLbl').textContent = st.snap ? `${st.badge}, E12` : st.badge;
    $('rf-mS11').textContent = `${mDb.toFixed(1)} dB`; $('rf-mS11').style.color = mDb <= -10 ? 'var(--rf-ok)' : 'var(--rf-baseline)';
    $('rf-mVswr').textContent = `${vswr(mPt.gamma).toFixed(2)}:1`; $('rf-mZ').textContent = fmtZ(mPt.z);
    $('rf-mEff').textContent = `${Math.round(e1 * 100)}% (${gDb >= 0 ? '+' : ''}${gDb.toFixed(2)} dB)`; $('rf-mBw').textContent = calcBw(st.matched, idx);
    drawSmith(); drawSweep(); renderSchematic(); renderSolutions();
  }
  function loadDS(ds) {
    st.ds = ds; st.f0 = ds.target;
    const fMin = ds.points[0].fMHz, fMax = ds.points[ds.points.length - 1].fMHz;
    $('rf-fSlider').min = fMin; $('rf-fSlider').max = fMax; $('rf-fSlider').step = Math.max(1, Math.round((fMax - fMin) / 160)); $('rf-fSlider').value = st.f0;
    $('rf-fLbl').textContent = `${st.f0.toFixed(0)} MHz`; $('rf-dsMeta').textContent = `${ds.name} · ${ds.points.length} pts`;
    const { pt } = closest(ds.points, st.f0), ls = solveL(pt.z, pt.fMHz);
    if (ls.length) { st.solId = ls[0].id; st.net = JSON.parse(JSON.stringify(ls[0].net)); st.badge = 'L-Network'; }
    syncManual(); renderAll();
  }
  $('rf-smithCanvas').addEventListener('mousemove', (e) => {
    const r = $('rf-smithCanvas').getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top, cx = r.width / 2, cy = r.height / 2, R = r.width * 0.43;
    let hit = null, bd = 18;
    st.matched.forEach((p) => { const d = Math.hypot(mx - (cx + p.gamma.r * R), my - (cy - p.gamma.i * R)); if (d < bd) { bd = d; hit = { p, k: 'Matched' }; } });
    if (!hit) st.ds.points.forEach((p) => { const d = Math.hypot(mx - (cx + p.gamma.r * R), my - (cy - p.gamma.i * R)); if (d < bd) { bd = d; hit = { p, k: 'Baseline' }; } });
    if (hit) { $('rf-smithTip').classList.remove('rf-hidden'); $('rf-smithTip').innerHTML = `<strong>${hit.k} · ${hit.p.fMHz.toFixed(1)} MHz</strong><br>S11: ${s11Db(hit.p.gamma).toFixed(2)} dB · VSWR ${vswr(hit.p.gamma).toFixed(2)}:1<br>Z: ${fmtZ(hit.p.z)}`; }
    else $('rf-smithTip').classList.add('rf-hidden');
  });
  $('rf-smithCanvas').addEventListener('mouseleave', () => $('rf-smithTip').classList.add('rf-hidden'));
  $('rf-sweepCanvas').addEventListener('mousemove', (e) => {
    const r = $('rf-sweepCanvas').getBoundingClientRect(), mx = e.clientX - r.left, padL = 42, pw = r.width - 54;
    if (mx < padL || mx > padL + pw) { $('rf-sweepTip').classList.add('rf-hidden'); return; }
    const fMin = st.ds.points[0].fMHz, fMax = st.ds.points[st.ds.points.length - 1].fMHz;
    const { pt: b, idx } = closest(st.ds.points, fMin + ((mx - padL) / pw) * (fMax - fMin)), m = st.matched[idx];
    $('rf-sweepTip').classList.remove('rf-hidden');
    $('rf-sweepTip').innerHTML = `<strong>${b.fMHz.toFixed(1)} MHz</strong><br>Baseline: ${s11Db(b.gamma).toFixed(2)} dB (${vswr(b.gamma).toFixed(2)}:1)<br>Matched: ${s11Db(m.gamma).toFixed(2)} dB (${vswr(m.gamma).toFixed(2)}:1)`;
  });
  $('rf-sweepCanvas').addEventListener('mouseleave', () => $('rf-sweepTip').classList.add('rf-hidden'));
  $('rf-preset').addEventListener('change', (e) => { if (PRESETS[e.target.value]) { loadDS(PRESETS[e.target.value]); toast(`Loaded ${PRESETS[e.target.value].name}`); } });
  $('rf-file').addEventListener('change', (e) => { const f = e.target.files[0]; if (!f) return; const fr = new FileReader(); fr.onload = () => { try { loadDS(parseS1P(String(fr.result), f.name)); toast(`Loaded ${f.name}`); } catch (err) { toast(err.message); } }; fr.readAsText(f); e.target.value = ''; });
  $('rf-openPaste').addEventListener('click', () => $('rf-pasteModal').classList.remove('rf-hidden'));
  $('rf-closePaste').addEventListener('click', () => $('rf-pasteModal').classList.add('rf-hidden'));
  $('rf-applyPaste').addEventListener('click', () => { try { loadDS(parseS1P($('rf-pasteArea').value, 'Pasted .s1p')); $('rf-pasteModal').classList.add('rf-hidden'); toast('Loaded pasted .s1p'); } catch (err) { toast(err.message); } });
  $('rf-export').addEventListener('click', () => {
    const net = effNet();
    const lines = [`! RF Design Export · ${st.ds.name}`, `! f0=${st.f0.toFixed(0)}MHz S2=${fmtEl(net.shunt2)} Ser=${fmtEl(net.series)} S1=${fmtEl(net.shunt1)}`, `# MHz S RI R 50`, ...st.matched.map((p) => `${p.fMHz.toFixed(3)} ${p.gamma.r.toFixed(6)} ${p.gamma.i.toFixed(6)}`)];
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain' })); a.download = `tuned_${Math.round(st.f0)}MHz.s1p`; a.click(); toast('Exported tuned .s1p');
  });
  $('rf-fSlider').addEventListener('input', (e) => {
    st.f0 = Number(e.target.value); $('rf-fLbl').textContent = `${st.f0.toFixed(0)} MHz`;
    if (st.solId && st.tab !== 'Man') {
      const { pt } = closest(st.ds.points, st.f0);
      if (st.solId.startsWith('L')) { const s = solveL(pt.z, pt.fMHz); const m = s.find((x) => x.id === st.solId) || s[0]; if (m) { st.solId = m.id; st.net = JSON.parse(JSON.stringify(m.net)); } }
      else { const p = solvePi(pt.z, pt.fMHz, st.piQ); const m = p.sols.find((x) => x.id === st.solId) || p.sols[0]; if (m) st.net = JSON.parse(JSON.stringify(m.net)); }
      syncManual();
    }
    renderAll();
  });
  $('rf-qSlider').addEventListener('input', (e) => { st.qInd = Number(e.target.value); $('rf-qLbl').textContent = st.qInd >= 200 ? 'Ideal (∞)' : `Q = ${st.qInd}`; renderAll(); });
  $('rf-piQSlider').addEventListener('input', (e) => {
    st.piQ = Number(e.target.value);
    if (st.solId && st.solId.startsWith('Pi')) {
      const { pt } = closest(st.ds.points, st.f0), p = solvePi(pt.z, pt.fMHz, st.piQ), m = p.sols.find((x) => x.id === st.solId) || p.sols[0];
      if (m) { st.net = JSON.parse(JSON.stringify(m.net)); st.badge = `Pi Q=${p.Q.toFixed(1)}`; syncManual(); }
    }
    renderAll();
  });
  $('rf-snap').addEventListener('change', (e) => { st.snap = e.target.checked; renderAll(); });
  $('rf-bypass').addEventListener('click', () => { st.solId = null; st.net = { shunt1: { type: 'none', val: 0 }, series: { type: 'none', val: 0 }, shunt2: { type: 'none', val: 0 } }; st.badge = 'Bypassed'; syncManual(); renderAll(); });
  $('rf-yGrid').addEventListener('change', (e) => { st.yGrid = e.target.checked; drawSmith(); });
  $('rf-arc').addEventListener('change', (e) => { st.arc = e.target.checked; drawSmith(); });
  $('rf-modeS11').addEventListener('click', () => { st.mode = 's11'; $('rf-modeS11').classList.add('active'); $('rf-modeVswr').classList.remove('active'); drawSweep(); });
  $('rf-modeVswr').addEventListener('click', () => { st.mode = 'vswr'; $('rf-modeVswr').classList.add('active'); $('rf-modeS11').classList.remove('active'); drawSweep(); });
  const setTab = (t) => { st.tab = t; $('rf-tabL').classList.toggle('active', t === 'L'); $('rf-tabPi').classList.toggle('active', t === 'Pi'); $('rf-tabMan').classList.toggle('active', t === 'Man'); $('rf-viewL').classList.toggle('rf-hidden', t !== 'L'); $('rf-viewPi').classList.toggle('rf-hidden', t !== 'Pi'); $('rf-viewMan').classList.toggle('rf-hidden', t !== 'Man'); };
  $('rf-tabL').addEventListener('click', () => setTab('L')); $('rf-tabPi').addEventListener('click', () => setTab('Pi')); $('rf-tabMan').addEventListener('click', () => { syncManual(); setTab('Man'); });
  const bindM = (k, t, v, r) => {
    const upd = (fromR) => { st.solId = null; st.badge = 'Manual'; const val = fromR ? Number(r.value) : Number(v.value); if (fromR) v.value = val.toFixed(2); else r.value = Math.min(Math.max(val || 0.1, 0.1), 50); st.net[k] = { type: t.value, val: t.value === 'none' ? 0 : Math.max(val || 0, 0.05) }; renderAll(); };
    t.addEventListener('change', () => upd(false)); v.addEventListener('input', () => upd(false)); r.addEventListener('input', () => upd(true));
  };
  bindM('shunt2', $('rf-mS2T'), $('rf-mS2V'), $('rf-mS2R'));
  bindM('series', $('rf-mSerT'), $('rf-mSerV'), $('rf-mSerR'));
  bindM('shunt1', $('rf-mS1T'), $('rf-mS1V'), $('rf-mS1R'));

  // Re-draw canvases when Blowfish toggles dark/light mode
  new MutationObserver(() => renderAll()).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('resize', () => { drawSmith(); drawSweep(); });
  loadDS(PRESETS.ble24);
})();
