---
title: "RF Design"
date: 2026-12-05
draft: false
summary: "Interactive Touchstone .s1p S11 viewer, Smith chart, and L/Pi antenna matching network workbench."
tags: ["RF", "Antenna", "Smith Chart", "TechLab"]
showTableOfContents: false
showZenMode: true
---

{{< katex >}}

<link rel="stylesheet" href="/tools/rf-design.css">
<div id="rf-app" class="not-prose">
  <div class="rf-bar">
    <select id="rf-preset" aria-label="Sample antenna preset">
      <option value="ble24">Sample: BLE 2.4 GHz (Detuned in Enclosure)</option>
      <option value="lora915">Sample: LoRa 915 MHz (US ISM)</option>
      <option value="lora868">Sample: LoRa 868 MHz (EU ISM)</option>
    </select>
    <label class="rf-file"><span>Load .s1p</span><input id="rf-file" type="file" accept=".s1p,.S1P,.txt" class="rf-hidden"></label>
    <button id="rf-openPaste" type="button">Paste .s1p</button>
    <span class="rf-spacer"></span>
    <button id="rf-export" type="button">Export Tuned .s1p</button>
  </div>
  <table class="rf-tbl">
    <thead><tr><th>State at \(f_0 =\) <span id="rf-tblFreq" class="rf-mono">2440 MHz</span></th><th>\(S_{11}\) (dB)</th><th>\(\text{VSWR}\)</th><th>Impedance \(Z\)</th><th>Mismatch Efficiency \(\eta_m\)</th><th>\(-10\,\text{dB}\) Bandwidth</th></tr></thead>
    <tbody class="rf-mono">
      <tr><td style="font-family:inherit;color:var(--rf-baseline);font-weight:600">Baseline (.s1p)</td><td id="rf-bS11">-5.5 dB</td><td id="rf-bVswr">3.27:1</td><td id="rf-bZ">40.4 + j55.6 Ω</td><td id="rf-bEff">72%</td><td id="rf-bBw">—</td></tr>
      <tr><td style="font-family:inherit;color:var(--rf-primary);font-weight:600">Matched (<span id="rf-topoLbl">L-Network</span>)</td><td id="rf-mS11" style="color:var(--rf-ok);font-weight:700">-51.0 dB</td><td id="rf-mVswr">1.01:1</td><td id="rf-mZ">50.0 - j0.3 Ω</td><td id="rf-mEff">100% (+1.44 dB)</td><td id="rf-mBw">185 MHz (7.6%)</td></tr>
    </tbody>
  </table>
  <h2 class="rf-h2">1. Smith Chart &amp; Frequency Sweep</h2>
  <div class="rf-plots">
    <div>
      <div class="rf-pbar"><span>Smith Chart (\(Z_0 = 50\,\Omega\))</span><span><label style="margin-right:8px;"><input id="rf-yGrid" type="checkbox"> \(Y\)-Grid</label><label><input id="rf-arc" type="checkbox" checked> Match Arc</label></span></div>
      <div id="rf-smithWrap" class="rf-smith"><canvas id="rf-smithCanvas"></canvas><div id="rf-smithTip" class="rf-tip rf-mono rf-hidden"></div></div>
      <div class="rf-leg"><span><span class="rf-sw" style="background:var(--rf-baseline)"></span>Baseline</span><span><span class="rf-sw" style="background:var(--rf-primary)"></span>Matched</span><span><span class="rf-sw" style="background:var(--rf-arc)"></span>Match Arc</span><span><span class="rf-sw" style="background:var(--rf-ok)"></span>\(\text{VSWR}=2:1\)</span></div>
    </div>
    <div>
      <div class="rf-pbar"><span id="rf-dsMeta">BLE 2.4 GHz Chip Antenna · 161 pts</span><span class="rf-btngrp"><button id="rf-modeS11" type="button" class="active">\(S_{11}\) (dB)</button><button id="rf-modeVswr" type="button">\(\text{VSWR}\)</button></span></div>
      <div id="rf-sweepWrap" class="rf-sweep"><canvas id="rf-sweepCanvas"></canvas><div id="rf-sweepTip" class="rf-tip rf-mono rf-hidden"></div></div>
      <div class="rf-params">
        <div><div class="rf-phead"><span>Target Frequency (\(f_0\))</span><strong id="rf-fLbl" class="rf-mono">2440 MHz</strong></div><input id="rf-fSlider" type="range" min="2000" max="2800" step="5" value="2440"></div>
        <div><div class="rf-phead"><span>Inductor Quality Factor (\(Q\))</span><strong id="rf-qLbl" class="rf-mono">Q = 45</strong></div><input id="rf-qSlider" type="range" min="15" max="200" step="5" value="45"></div>
      </div>
    </div>
  </div>
  <h2 class="rf-h2">2. Matching Network Synthesis</h2>
  <div class="rf-mctrl">
    <div class="rf-btngrp"><button id="rf-tabL" type="button" class="active">2-Element L</button><button id="rf-tabPi" type="button">3-Element \(\Pi\)</button><button id="rf-tabMan" type="button">Manual</button></div>
    <div class="rf-btngrp"><label style="font-size:14px;"><input id="rf-snap" type="checkbox"> Snap to E12 values</label><button id="rf-bypass" type="button">Bypass</button></div>
  </div>
  <div id="rf-viewL"><div id="rf-lGrid" class="rf-sols"></div></div>
  <div id="rf-viewPi" class="rf-hidden">
    <div class="rf-phead" style="max-width:420px;"><span>Loaded Network Quality Factor (\(Q_L\))</span><strong id="rf-piQLbl" class="rf-mono">Q = 3.0</strong></div>
    <input id="rf-piQSlider" type="range" min="1.2" max="10" step="0.2" value="3.0" style="max-width:420px;">
    <p id="rf-piQHint" style="font-size:13px;color:var(--rf-muted);margin:4px 0 10px 0;">Lower \(Q_L\) widens \(-10\,\text{dB}\) bandwidth.</p>
    <div id="rf-piGrid" class="rf-sols"></div>
  </div>
  <div id="rf-viewMan" class="rf-hidden">
    <div class="rf-man">
      <div><label for="rf-mS2T">Shunt 2 (Source)</label><select id="rf-mS2T"><option value="none">Open (DNP)</option><option value="C">Capacitor (pF)</option><option value="L">Inductor (nH)</option></select><input id="rf-mS2V" type="number" step="0.1" min="0.1" max="500" value="1.5" class="rf-mono"><input id="rf-mS2R" type="range" min="0.1" max="50" step="0.1" value="1.5"></div>
      <div><label for="rf-mSerT">Series Element</label><select id="rf-mSerT"><option value="none">0 Ω Short</option><option value="L">Inductor (nH)</option><option value="C">Capacitor (pF)</option></select><input id="rf-mSerV" type="number" step="0.1" min="0.1" max="500" value="3.3" class="rf-mono"><input id="rf-mSerR" type="range" min="0.1" max="50" step="0.1" value="3.3"></div>
      <div><label for="rf-mS1T">Shunt 1 (Antenna Load)</label><select id="rf-mS1T"><option value="none">Open (DNP)</option><option value="C">Capacitor (pF)</option><option value="L">Inductor (nH)</option></select><input id="rf-mS1V" type="number" step="0.1" min="0.1" max="500" value="2.2" class="rf-mono"><input id="rf-mS1R" type="range" min="0.1" max="50" step="0.1" value="2.2"></div>
    </div>
  </div>
  <h2 class="rf-h2">3. Topology Schematic &amp; 0402 BOM</h2>
  <div class="rf-sgrid">
    <div class="rf-sframe"><svg id="rf-schemSvg" viewBox="0 0 460 180" style="width:100%;height:auto;display:block;"></svg></div>
    <div><table class="rf-tbl" style="margin-top:0;"><thead><tr><th>Ref</th><th>Position</th><th>Value</th><th>\(X(f_0)\)</th></tr></thead><tbody id="rf-bomBody" class="rf-mono"></tbody></table></div>
  </div>
  <div id="rf-pasteModal" class="rf-modal-bg rf-hidden">
    <div class="rf-modal">
      <div class="rf-pbar" style="margin-bottom:8px;"><strong style="color:var(--rf-text);">Paste Touchstone (.s1p) Data</strong><button id="rf-closePaste" type="button">Close</button></div>
      <textarea id="rf-pasteArea" rows="8" class="rf-mono" style="width:100%;" placeholder="# MHz S RI R 50&#10;2400 -0.21 -0.58&#10;2440 -0.15 -0.60"></textarea>
      <div style="text-align:right;margin-top:10px;"><button id="rf-applyPaste" type="button" class="active">Parse &amp; Load</button></div>
    </div>
  </div>
  <div id="rf-toast" class="rf-toast rf-hidden"></div>
</div>
<script src="/tools/rf-design.js" defer></script>

## 4. Governing RF Matching Equations

**Reflection Coefficient, Return Loss, and VSWR**

$$\Gamma(f) = \frac{Z_{\text{in}}(f) - Z_0}{Z_{\text{in}}(f) + Z_0}, \qquad S_{11\,(\text{dB})} = 20\log_{10}|\Gamma(f)|, \qquad \text{VSWR} = \frac{1 + |\Gamma(f)|}{1 - |\Gamma(f)|}$$

**Mismatch Efficiency and Power Gain**

$$\eta_m = 1 - |\Gamma|^2, \qquad \Delta G_{\text{dB}} = 10\log_{10}\!\left(\frac{1 - |\Gamma_{\text{matched}}|^2}{1 - |\Gamma_{\text{base}}|^2}\right)$$

**2-Element L-Network Synthesis (\(R_L < Z_0\))**

$$Q = \sqrt{\frac{Z_0}{R_L} - 1}, \qquad X_{\text{ser}} = \pm Q R_L - X_L, \qquad B_{\text{shunt}} = \pm \frac{Q}{Z_0}$$

**3-Element \(\Pi\)-Network Virtual Resistance Synthesis (\(Q_L > Q_{\min}\))**

$$R_v = \frac{\max(R_p, Z_0)}{1 + Q_L^2}, \qquad Q_a = \sqrt{\frac{R_p}{R_v} - 1}, \qquad Q_b = \sqrt{\frac{Z_0}{R_v} - 1}$$

**Finite-\(Q\) Component Impedances**

$$Z_L(\omega) = \frac{\omega L}{Q_L} + j\omega L, \qquad Z_C(\omega) = \frac{1}{\omega C Q_C} - \frac{j}{\omega C}$$