(() => {
  const isDark = () => document.documentElement.classList.contains('dark');
  const pal = () => isDark() ? {
    bg: '#0f172a', box: '#1e293b', border: '#475569', grid: 'rgba(148,163,184,0.16)',
    text: '#e2e8f0', muted: '#94a3b8', primary: '#60a5fa', accent: '#f59e0b',
    green: '#4ade80', red: '#f87171', purple: '#c084fc', cyan: '#22d3ee',
    mics: ['#60a5fa', '#f87171', '#4ade80', '#fbbf24', '#c084fc', '#2dd4bf']
  } : {
    bg: '#ffffff', box: '#f1f5f9', border: '#94a3b8', grid: 'rgba(100,116,139,0.22)',
    text: '#0f172a', muted: '#475569', primary: '#2563eb', accent: '#d97706',
    green: '#15803d', red: '#dc2626', purple: '#7c3aed', cyan: '#0891b2',
    mics: ['#2563eb', '#dc2626', '#16a34a', '#d97706', '#7c3aed', '#0d9488']
  };

  function setupCanvas(id) {
    const cv = document.getElementById(id);
    if (!cv) return null;
    const rect = cv.parentElement.getBoundingClientRect();
    const W = Math.max(Math.floor(rect.width), 300);
    const H = Math.max(Math.floor(rect.height), 220);
    const dpr = window.devicePixelRatio || 1;
    cv.width = W * dpr; cv.height = H * dpr;
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    return { cv, ctx, W, H, p: pal() };
  }

  function interp(pts, x) {
    if (x <= pts[0][0]) return pts[0][1];
    if (x >= pts[pts.length - 1][0]) return pts[pts.length - 1][1];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      if (x >= x0 && x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
    }
    return pts[pts.length - 1][1];
  }

  function logGrid(start, stop, n) {
    const out = [], a = Math.log10(start), b = Math.log10(stop);
    for (let i = 0; i < n; i++) out.push(Math.pow(10, a + (b - a) * (i / (n - 1))));
    return out;
  }

  const plotRegistry = [];

  function drawChart(cfg) {
    const s = setupCanvas(cfg.id);
    if (!s) return;
    const { cv, ctx, W, H, p } = s;
    const pad = { l: 52, r: cfg.y2 ? 52 : 16, t: 30, b: 36 };
    const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;

    const mapX = (x) => cfg.logX
      ? pad.l + ((Math.log10(x) - Math.log10(cfg.xMin)) / (Math.log10(cfg.xMax) - Math.log10(cfg.xMin))) * pw
      : pad.l + ((x - cfg.xMin) / (cfg.xMax - cfg.xMin)) * pw;
    const mapY1 = (y) => pad.t + ((cfg.yMax - Math.max(cfg.yMin, Math.min(cfg.yMax, y))) / (cfg.yMax - cfg.yMin)) * ph;
    const mapY2 = (y) => pad.t + ((cfg.y2.max - Math.max(cfg.y2.min, Math.min(cfg.y2.max, y))) / (cfg.y2.max - cfg.y2.min)) * ph;

    ctx.fillStyle = p.bg; ctx.fillRect(pad.l, pad.t, pw, ph);

    // Title
    ctx.fillStyle = p.text; ctx.font = '600 12px ui-sans-serif, system-ui, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(cfg.title, pad.l, 18);

    // Y1 grid
    ctx.strokeStyle = p.grid; ctx.lineWidth = 1; ctx.fillStyle = p.muted; ctx.font = '10px ui-monospace, monospace';
    ctx.textAlign = 'right';
    for (let i = 0; i <= cfg.yTicks; i++) {
      const val = cfg.yMin + (cfg.yMax - cfg.yMin) * (i / cfg.yTicks);
      const y = mapY1(val);
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + pw, y); ctx.stroke();
      ctx.fillText(cfg.yFmt ? cfg.yFmt(val) : `${Math.round(val)}`, pad.l - 6, y + 3);
    }

    // Y2 labels
    if (cfg.y2) {
      ctx.textAlign = 'left';
      for (let i = 0; i <= cfg.y2.ticks; i++) {
        const val = cfg.y2.min + (cfg.y2.max - cfg.y2.min) * (i / cfg.y2.ticks);
        ctx.fillText(cfg.y2.fmt ? cfg.y2.fmt(val) : `${val.toFixed(0)}`, pad.l + pw + 6, mapY2(val) + 3);
      }
      ctx.save(); ctx.translate(W - 10, pad.t + ph / 2); ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center'; ctx.fillText(cfg.y2.label, 0, 0); ctx.restore();
    }

    // Y1 axis title
    ctx.save(); ctx.translate(12, pad.t + ph / 2); ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center'; ctx.fillText(cfg.yLabel, 0, 0); ctx.restore();

    // X grid
    ctx.textAlign = 'center';
    const xTicks = cfg.xTicks || (cfg.logX ? [20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000].filter(v => v >= cfg.xMin && v <= cfg.xMax) : [0, 3, 6, 9, 12, 15, 18]);
    xTicks.forEach((xv) => {
      const x = mapX(xv);
      ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, pad.t + ph); ctx.stroke();
      const lbl = cfg.logX ? (xv >= 1000 ? `${xv / 1000}k` : `${xv}`) : `${xv}s`;
      ctx.fillText(lbl, x, pad.t + ph + 14);
    });
    ctx.fillText(cfg.xLabel || 'Frequency (Hz)', pad.l + pw / 2, H - 5);

    // Curves
    cfg.series.forEach((ser) => {
      ctx.save();
      ctx.beginPath();
      ctx.strokeStyle = ser.color;
      ctx.lineWidth = ser.width || 2;
      if (ser.dash) ctx.setLineDash(ser.dash);
      const yFn = ser.axis === 2 ? mapY2 : mapY1;
      ser.data.forEach(([x, y], i) => {
        const px = mapX(x), py = yFn(y);
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      });
      ctx.stroke();
      if (ser.markers) {
        ctx.fillStyle = ser.color;
        ser.data.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(mapX(x), yFn(y), 2.8, 0, Math.PI * 2); ctx.fill(); });
      }
      ctx.restore();
    });

    // Optional badge (e.g. 103 dBC)
    if (cfg.badge) {
      ctx.fillStyle = p.box; ctx.strokeStyle = p.red; ctx.lineWidth = 1.2;
      ctx.fillRect(pad.l + pw - 112, pad.t + 8, 104, 34);
      ctx.strokeRect(pad.l + pw - 112, pad.t + 8, 104, 34);
      ctx.fillStyle = p.muted; ctx.font = '10px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(cfg.badge.top, pad.l + pw - 60, pad.t + 21);
      ctx.fillStyle = p.red; ctx.font = '700 13px ui-monospace, monospace';
      ctx.fillText(cfg.badge.val, pad.l + pw - 60, pad.t + 36);
    }

    // Compact legend top-right
    let lx = pad.l + pw - (cfg.badge ? 120 : 6);
    ctx.font = '10px ui-sans-serif, system-ui, sans-serif';
    for (let i = cfg.series.length - 1; i >= 0; i--) {
      const ser = cfg.series[i];
      if (!ser.legend) continue;
      const tw = ctx.measureText(ser.legend).width;
      lx -= (tw + 22);
      ctx.strokeStyle = ser.color; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(lx, 14); ctx.lineTo(lx + 12, 14); ctx.stroke();
      ctx.fillStyle = p.muted; ctx.textAlign = 'left';
      ctx.fillText(ser.legend, lx + 15, 17);
    }

    ctx.strokeStyle = p.border; ctx.lineWidth = 1; ctx.strokeRect(pad.l, pad.t, pw, ph);

    // Interactive hover tooltip
    if (!cv.dataset.bound) {
      cv.dataset.bound = '1';
      const tip = document.createElement('div');
      tip.className = 'aa-tip aa-hidden';
      cv.parentElement.appendChild(tip);
      cv.addEventListener('mousemove', (e) => {
        const r = cv.getBoundingClientRect(), mx = e.clientX - r.left;
        if (mx < pad.l || mx > pad.l + pw) { tip.classList.add('aa-hidden'); return; }
        const frac = (mx - pad.l) / pw;
        const xVal = cfg.logX ? Math.pow(10, Math.log10(cfg.xMin) + frac * (Math.log10(cfg.xMax) - Math.log10(cfg.xMin))) : cfg.xMin + frac * (cfg.xMax - cfg.xMin);
        const xTxt = cfg.logX ? (xVal >= 1000 ? `${(xVal / 1000).toFixed(2)} kHz` : `${Math.round(xVal)} Hz`) : `${xVal.toFixed(1)} s`;
        const lines = cfg.series.filter(sr => sr.legend).slice(0, 4).map(sr => `${sr.legend}: ${interp(sr.data, xVal).toFixed(1)}${sr.unit || ''}`);
        tip.innerHTML = `<strong>${xTxt}</strong> · ` + lines.join(' | ');
        tip.classList.remove('aa-hidden');
      });
      cv.addEventListener('mouseleave', () => tip.classList.add('aa-hidden'));
    }
  }

  // Figure 1: Signal Chain Block Diagram
  function drawFig1() {
    const s = setupCanvas('aa-fig1'); if (!s) return;
    const { ctx, W, H, p } = s;
    const box = (x, y, w, h, title, sub, col) => {
      ctx.fillStyle = p.box; ctx.strokeStyle = col || p.border; ctx.lineWidth = 1.4;
      ctx.fillRect(x, y, w, h); ctx.strokeRect(x, y, w, h);
      ctx.fillStyle = p.text; ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(title, x + w / 2, y + h / 2 - (sub ? 4 : -4));
      if (sub) { ctx.fillStyle = p.muted; ctx.font = '10px ui-monospace, monospace'; ctx.fillText(sub, x + w / 2, y + h / 2 + 12); }
    };
    const arrow = (x1, y1, x2, y2, lbl, dash) => {
      ctx.save(); ctx.strokeStyle = p.primary; ctx.fillStyle = p.primary; ctx.lineWidth = 1.5;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.setLineDash([]);
      const ang = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath(); ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 7 * Math.cos(ang - 0.4), y2 - 7 * Math.sin(ang - 0.4));
      ctx.lineTo(x2 - 7 * Math.cos(ang + 0.4), y2 - 7 * Math.sin(ang + 0.4)); ctx.closePath(); ctx.fill();
      if (lbl) { ctx.fillStyle = p.muted; ctx.font = '10px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.fillText(lbl, (x1 + x2) / 2, (y1 + y2) / 2 - 6); }
      ctx.restore();
    };
    const bw = Math.min(130, W * 0.16), bh = 50, yTop = 44, yBot = H - 84;
    const x1 = 18, x2 = W * 0.23, x3 = W * 0.47, x4 = W * 0.72;
    box(x1, (yTop + yBot) / 2, bw, bh, 'SoundCheck PC', 'Stimulus + Analysis', p.primary);
    box(x2, (yTop + yBot) / 2, bw, bh, 'AmpConnect 621', '6-Ch Audio Interface', p.primary);
    box(x3, yTop, bw, bh, 'BQC-4149 BT', 'A2DP Wireless', p.accent);
    box(x4, yTop, bw, bh, 'Vehicle Head Unit', 'Car Speakers', p.accent);
    box(x4, yBot, bw, bh, '6-Mic Array', 'Driver Seat (74 cm)', p.green);

    arrow(x1 + bw, (yTop + yBot) / 2 + bh / 2, x2, (yTop + yBot) / 2 + bh / 2, 'USB');
    arrow(x2 + bw, (yTop + yBot) / 2 + 12, x3, yTop + bh / 2, 'Out');
    arrow(x3 + bw, yTop + bh / 2, x4, yTop + bh / 2, 'Bluetooth', [4, 3]);
    arrow(x4 + bw / 2, yTop + bh, x4 + bw / 2, yBot, 'Acoustic', [3, 3]);
    arrow(x4, yBot + bh / 2, x2 + bw, (yTop + yBot) / 2 + bh - 12, '6x Mic In');
  }

  // Figure A: 6-Mic Array Arrangement & Numbering
  function drawFigA() {
    const s = setupCanvas('aa-figA'); if (!s) return;
    const { ctx, W, H, p } = s;
    const cx = W / 2, cy = H / 2;
    ctx.strokeStyle = p.border; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 120, cy + 45); ctx.lineTo(cx + 120, cy - 15); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy + 15); ctx.lineTo(cx, H - 24); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 40, H - 24); ctx.lineTo(cx + 40, H - 24); ctx.stroke();

    const pairs = [
      { x: cx - 95, y: cy + 38, a: '5', b: '6', lbl: 'Rearward' },
      { x: cx, y: cy + 14, a: '3', b: '4', lbl: 'Center' },
      { x: cx + 95, y: cy - 10, a: '1', b: '2', lbl: 'Forward' }
    ];
    pairs.forEach((pr) => {
      ctx.strokeStyle = p.muted; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(pr.x - 16, pr.y + 10); ctx.lineTo(pr.x + 16, pr.y - 10); ctx.stroke();
      [[pr.x - 16, pr.y + 10, pr.a], [pr.x + 16, pr.y - 10, pr.b]].forEach(([mx, my, num]) => {
        ctx.strokeStyle = p.primary; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx, my - 36); ctx.stroke();
        ctx.fillStyle = p.red; ctx.beginPath(); ctx.arc(mx, my - 46, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'center';
        ctx.fillText(num, mx, my - 42);
      });
      ctx.fillStyle = p.muted; ctx.font = '11px ui-sans-serif, system-ui, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(pr.lbl, pr.x, pr.y + 30);
    });
  }

  // Figure B: Array Dimensions (Side 30 deg + Top-Down 2x3)
  function drawFigB() {
    const s = setupCanvas('aa-figB'); if (!s) return;
    const { ctx, W, H, p } = s;
    // Left specs text
    ctx.fillStyle = p.text; ctx.font = '600 12px ui-sans-serif, system-ui, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('TC-AA Array Dimensions', 16, 36);
    ctx.fillStyle = p.muted; ctx.font = '11px ui-monospace, monospace';
    ['X = 13.2 cm (horizontal)', 'Z = 7.6 cm (vertical)', 'Y = 15.0 cm (width)', 'Tilt Angle = 30°', 'Height = 74 cm', 'Headrest Gap = 10 cm'].forEach((t, i) => ctx.fillText(t, 16, 62 + i * 22));

    // Center side-view (30 deg tilt)
    const sx = W * 0.44, sy = H * 0.65;
    ctx.strokeStyle = p.border; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(sx - 10, sy); ctx.lineTo(sx + 115, sy); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = p.primary; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 100, sy - 58); ctx.stroke();
    ctx.fillStyle = p.accent; ctx.font = '11px ui-monospace, monospace';
    ctx.fillText('30°', sx + 48, sy - 8); ctx.fillText('X = 13.2 cm', sx + 22, sy + 18); ctx.fillText('Z = 7.6 cm', sx + 108, sy - 26);
    ctx.fillStyle = p.muted; ctx.fillText('Side View', sx + 30, 32);

    // Right top-down 2x3 grid
    const tx = W * 0.76, ty = H * 0.42;
    ctx.fillStyle = p.muted; ctx.textAlign = 'center'; ctx.fillText('Top View (2×3 Grid)', tx + 35, 32);
    ctx.strokeStyle = p.border; ctx.lineWidth = 1.2; ctx.strokeRect(tx, ty, 70, 88);
    [[0, 0, '5'], [70, 0, '6'], [0, 44, '3'], [70, 44, '4'], [0, 88, '1'], [70, 88, '2']].forEach(([dx, dy, n]) => {
      ctx.fillStyle = p.primary; ctx.beginPath(); ctx.arc(tx + dx, ty + dy, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '700 9px ui-monospace, monospace'; ctx.fillText(n, tx + dx, ty + dy + 3);
    });
    ctx.fillStyle = p.accent; ctx.font = '11px ui-monospace, monospace'; ctx.fillText('Y = 15 cm', tx + 35, ty + 112);
  }

  function renderAll() {
    const p = pal();
    const freqs = logGrid(20, 20000, 90);
    const avgFR = [[20,76],[35,84.5],[50,83],[80,78],[125,74],[200,71],[315,69.5],[500,70.5],[1000,69],[2000,68],[4000,68.5],[8000,67.5],[12500,66],[16000,64],[20000,59]];

    drawFig1(); drawFigA(); drawFigB();

    // Fig 2: 6 mics + Power Average
    const micSeries = [0,1,2,3,4,5].map((m) => ({
      color: p.mics[m], width: 1.1, dash: [3, 3],
      data: freqs.map(f => [f, interp(avgFR, f) + Math.sin(Math.log10(f) * (7 + m * 1.3) + m) * (f > 150 && f < 600 ? 4.8 : 2.1)])
    }));
    drawChart({ id: 'aa-fig2', title: 'Frequency Response @ 80 dBA SPL', logX: true, xMin: 20, xMax: 20000, yMin: 40, yMax: 90, yTicks: 5, yLabel: 'SPL (dB re 20 µPa)',
      series: [...micSeries, { color: p.text, width: 2.4, legend: 'Power Avg', unit: ' dB', data: freqs.map(f => [f, interp(avgFR, f)]) }] });

    // Fig 3: CPN vs UPN
    const upnFR = [[20,71],[35,78],[50,80],[80,75],[125,72],[200,69.5],[500,69],[1000,68],[4000,67],[10000,65.5],[16000,63],[20000,58]];
    drawChart({ id: 'aa-fig3', title: 'Correlated (CPN) vs Uncorrelated (UPN) @ 80 dBA', logX: true, xMin: 20, xMax: 20000, yMin: 45, yMax: 90, yTicks: 5, yLabel: 'SPL (dB re 20 µPa)',
      series: [
        { color: p.accent, width: 2.2, legend: 'CPN Power Avg', unit: ' dB', data: freqs.map(f => [f, interp(avgFR, f)]) },
        { color: p.primary, width: 2.2, legend: 'UPN Power Avg', unit: ' dB', data: freqs.map(f => [f, interp(upnFR, f)]) }
      ] });

    // Fig 4: 4 Seats
    const s1L = avgFR;
    const s1R = [[20,75],[35,84],[50,82.5],[80,77.5],[160,72],[500,70],[1000,69.5],[4000,69],[10000,67],[20000,59.5]];
    const s2L = [[20,66],[40,76],[63,85.5],[100,75],[160,62.5],[315,69],[500,73.5],[1000,67.5],[4000,65.5],[12000,63],[20000,55]];
    const s2R = [[20,65],[40,75],[63,85],[100,74],[160,63.5],[315,68.5],[500,74],[1000,67],[4000,65],[12000,62.5],[20000,54.5]];
    drawChart({ id: 'aa-fig4', title: 'Power-Averaged Frequency Response by Seat @ 80 dBA', logX: true, xMin: 20, xMax: 20000, yMin: 45, yMax: 90, yTicks: 5, yLabel: 'SPL (dB re 20 µPa)',
      series: [
        { color: p.red, width: 2, legend: 'Seat 1L', unit: ' dB', data: freqs.map(f => [f, interp(s1L, f)]) },
        { color: p.primary, width: 2, legend: 'Seat 1R', unit: ' dB', data: freqs.map(f => [f, interp(s1R, f)]) },
        { color: p.accent, width: 2, legend: 'Seat 2L', unit: ' dB', data: freqs.map(f => [f, interp(s2L, f)]) },
        { color: p.green, width: 2, legend: 'Seat 2R', unit: ' dB', data: freqs.map(f => [f, interp(s2R, f)]) }
      ] });

    // Fig 5: Spectral Uniformity (20-200 Hz)
    const uFreqs = [20, 25, 31.5, 40, 50, 63, 80, 100, 125, 160, 200];
    const uMax = [[20,8.2],[25,9.1],[31.5,9.8],[40,10.6],[50,7.4],[63,4.2],[80,4.8],[100,5.2],[125,6.1],[160,5.4],[200,3.2]];
    drawChart({ id: 'aa-fig5', title: 'Seat-to-Seat Spectral Uniformity @ 80 dBA', logX: true, xMin: 20, xMax: 200, xTicks: [20, 40, 63, 100, 160, 200], yMin: 0, yMax: 12, yTicks: 6, yLabel: 'Spread (dB)',
      series: [
        { color: p.primary, width: 1.4, dash: [3, 3], legend: 'Diff from Max', unit: ' dB', data: uMax.map(([f, v]) => [f, v * 0.55]) },
        { color: p.accent, width: 1.4, dash: [3, 3], legend: 'Diff from Min', unit: ' dB', data: uMax.map(([f, v]) => [f, v * 0.45]) },
        { color: p.text, width: 2.5, markers: true, legend: 'Uniformity Max', unit: ' dB', data: uMax }
      ] });

    // Fig 6: THD @ 80 dBA
    const thdFR = [[20,82],[40,94],[80,91],[200,86],[1000,83],[5000,82],[15000,78],[20000,72]];
    const thdPct = [[20,14.0],[30,6.5],[50,2.2],[68,4.1],[100,1.9],[250,1.4],[1000,1.1],[3000,0.9],[10000,1.2],[20000,1.5]];
    drawChart({ id: 'aa-fig6', title: 'Total Harmonic Distortion (THD) @ 80 dBA', logX: true, xMin: 20, xMax: 20000, yMin: 60, yMax: 110, yTicks: 5, yLabel: 'SPL (dB)',
      y2: { min: 0, max: 15, ticks: 5, label: 'THD (%)', fmt: v => `${v.toFixed(0)}%` },
      series: [
        { color: p.text, width: 2, legend: 'Freq Resp', unit: ' dB', data: freqs.map(f => [f, interp(thdFR, f)]) },
        { color: p.accent, width: 2.2, axis: 2, legend: 'THD %', unit: '%', data: freqs.map(f => [f, interp(thdPct, f)]) }
      ] });

    // Fig 7: IMD @ 90 dBA
    const imFreqs = logGrid(150, 20000, 70);
    const imFund = [[150,97],[300,89],[600,86],[1500,83],[4000,81],[10000,78],[20000,68]];
    const imdPct = [[150,3.2],[400,4.5],[700,5.8],[1000,4.8],[1500,2.6],[2500,1.1],[5000,0.7],[10000,0.6],[20000,0.5]];
    drawChart({ id: 'aa-fig7', title: 'Intermodulation Distortion (50 Hz + Sweep) @ 90 dBA', logX: true, xMin: 20, xMax: 20000, yMin: 50, yMax: 100, yTicks: 5, yLabel: 'SPL (dB)',
      y2: { min: 0, max: 15, ticks: 5, label: 'IMD (%)', fmt: v => `${v.toFixed(0)}%` },
      series: [
        { color: p.text, width: 2, legend: 'IM Fund', unit: ' dB', data: imFreqs.map(f => [f, interp(imFund, f)]) },
        { color: p.primary, width: 2.2, axis: 2, legend: 'IMD %', unit: '%', data: imFreqs.map(f => [f, interp(imdPct, f)]) }
      ] });

    // Fig 8: Max SPL
    const maxSpl = [[20,82],[40,94],[63,97],[100,94],[200,90],[500,88],[1000,86],[4000,82],[10000,76],[16000,70],[20000,68]];
    const maxMics = [0,1,2,3,4,5].map(m => ({ color: p.mics[m], width: 1, dash: [3, 3], data: freqs.map(f => [f, interp(maxSpl, f) + Math.cos(Math.log10(f) * (6 + m) + m) * 2.5]) }));
    drawChart({ id: 'aa-fig8', title: 'Max SPL 1/3 Octave Spectrum @ Max Volume', logX: true, xMin: 20, xMax: 20000, yMin: 55, yMax: 105, yTicks: 5, yLabel: 'SPL (dB re 20 µPa)',
      badge: { top: 'Overall Max SPL', val: '103 dBC' },
      series: [...maxMics, { color: p.text, width: 2.4, legend: 'Max SPL', unit: ' dB', data: freqs.map(f => [f, interp(maxSpl, f)]) }] });

    // Fig 9: Max SPL @ 10% THD
    const bFreqs = [50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500];
    const bSpl = [[50,115],[63,116],[80,117],[100,116],[125,115],[160,91],[200,107],[250,90],[315,96],[400,110],[500,95]];
    const bThd = [[50,2.8],[63,2.2],[80,1.8],[100,1.5],[125,2.1],[160,2.9],[200,4.5],[250,10.0],[315,2.8],[400,1.9],[500,1.6]];
    drawChart({ id: 'aa-fig9', title: 'Max SPL & THD vs. Frequency (50-Cycle Tone Burst)', logX: true, xMin: 20, xMax: 1000, xTicks: [20, 50, 100, 200, 500, 1000], yMin: 70, yMax: 120, yTicks: 5, yLabel: 'Max SPL (dB)',
      y2: { min: 0, max: 10, ticks: 5, label: 'THD (%)', fmt: v => `${v.toFixed(0)}%` },
      series: [
        { color: p.green, width: 2.2, markers: true, legend: 'Max SPL', unit: ' dB', data: bSpl },
        { color: p.red, width: 2.2, axis: 2, markers: true, legend: 'THD %', unit: '%', data: bThd }
      ] });

    // Fig 10: Max Stimulus Level
    const stim = [[50,-10],[63,-0.5],[80,-4.5],[100,-0.5],[125,-0.5],[160,-0.5],[200,-6.0],[250,-15.0],[315,-15.0],[400,-0.5],[500,-0.5]];
    drawChart({ id: 'aa-fig10', title: 'Max Stimulus Level vs. Frequency', logX: true, xMin: 20, xMax: 1000, xTicks: [20, 50, 100, 200, 500, 1000], yMin: -16, yMax: 0, yTicks: 4, yLabel: 'Level (dBFS)',
      series: [{ color: p.primary, width: 2.3, markers: true, legend: 'Max Stim Level', unit: ' dBFS', data: stim }] });

    // Fig 11: Crest Factor @ 90 dBA
    const cfFreqs = logGrid(30, 2200, 70);
    const cfPts = [[30,4.5],[80,5.2],[150,6.0],[220,9.6],[260,10.2],[310,8.8],[450,5.8],[800,5.2],[1500,6.2],[2200,9.0]];
    drawChart({ id: 'aa-fig11', title: 'Crest Factor of Impulsive Distortion @ 90 dBA', logX: true, xMin: 20, xMax: 20000, yMin: 2, yMax: 14, yTicks: 6, yLabel: 'Crest Factor (dB)',
      series: [{ color: p.green, width: 2.2, legend: 'Crest Factor Avg', unit: ' dB', data: cfFreqs.map(f => [f, interp(cfPts, f)]) }] });

    // Fig 12: Fundamental & Perceptual Rub & Buzz
    const prbFR = [[20,92],[45,113],[100,105],[250,98],[600,94],[2000,90],[10000,85],[20000,76]];
    const prbPh = [[20,0],[120,1],[180,8],[240,24],[310,16],[420,2],[540,4],[600,11.2],[680,2],[1000,0],[20000,0]];
    drawChart({ id: 'aa-fig12', title: 'Fundamental Response & Perceptual Rub & Buzz @ 90 dBA', logX: true, xMin: 20, xMax: 20000, yMin: 60, yMax: 120, yTicks: 6, yLabel: 'SPL (dB)',
      y2: { min: 0, max: 25, ticks: 5, label: 'ePRB (phons)', fmt: v => `${v.toFixed(0)}` },
      series: [
        { color: p.primary, width: 2, legend: 'Fundamental', unit: ' dB', data: freqs.map(f => [f, interp(prbFR, f)]) },
        { color: p.accent, width: 2.3, axis: 2, legend: 'ePRB (phons)', unit: ' ph', data: freqs.map(f => [f, interp(prbPh, f)]) }
      ] });

    // Fig 13: Time Transients @ 90 dBA (0-18 s)
    const tAxis = Array.from({ length: 120 }, (_, i) => i * (18 / 119));
    const tSeries = [0,1,2,3,4,5].map((m) => ({
      color: p.mics[m], width: m === 3 || m === 4 ? 1.8 : 1.1,
      legend: m === 3 ? 'Mic 4 (Door)' : (m === 4 ? 'Mic 5 (Door)' : null), unit: ' dB',
      data: tAxis.map((t) => {
        let v = 2.5 + Math.abs(Math.sin(t * (3.7 + m) + m * 2)) * 3.8;
        if (m === 3 && t >= 10.3 && t <= 11.7) v += 10.5 * Math.sin(((t - 10.3) / 1.4) * Math.PI);
        if (m === 4 && t >= 11.4 && t <= 12.6) v += 9.5 * Math.sin(((t - 11.4) / 1.2) * Math.PI);
        return [t, v];
      })
    }));
    drawChart({ id: 'aa-fig13', title: 'Time Transients of Impulsive Distortion @ 90 dBA', logX: false, xMin: 0, xMax: 18, xLabel: 'Time (seconds)', yMin: 0, yMax: 25, yTicks: 5, yLabel: 'Prominence (dB)', series: tSeries });
  }

  new MutationObserver(renderAll).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('resize', renderAll);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderAll); else renderAll();
})();
