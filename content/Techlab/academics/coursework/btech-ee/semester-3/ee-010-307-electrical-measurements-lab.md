---
title: "EE 010 307 — Electrical Measurements Lab"
linkTitle: "Electrical Measurements Lab"
weight: 70
description: "MGU B.Tech EE (2010 Scheme) · Semester 3 · EE 010 307 — Electrical Measurements Lab (2 credits)."
tags: ["B.Tech EE", "Semester 3", "Lab", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 307`
- **Semester:** Semester 3
- **Category:** Lab
- **Credits:** 2
- **Teaching Scheme:** 3 hours practical per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (p. 13)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To expose the students to a variety of practical electrical circuits and to prove the theories behind them.

## Official Experiment Index

1. Verification of superposition theorem in a dc circuit
2. Verification of Thevenin's theorem in a dc circuit.
3. RLC series and parallel circuit: measurement of current in various branches and verification by calculation – drawing of phasor diagram.
4. Measurement of single phase power – (a) Three ammeter method (b) Three voltmeter method and (c) Single wattmeter
5. Determination of Power and Power factor of a given single phase circuit using dynamometer watt meter and power factor meter – power factor improvement of the above circuit.
6. Measurement of 3 phase power using (a) Single watt meter (b) Two watt meters (c) Three-phase watt meters
7. Determination of BH characteristics
8. Calibration of flux meter using (a) Standard solenoid (b) Hibbertz magnetic standard
9. Determination of locus diagram of RL and RC circuit.
10. Measurement of resistance using-Wheatstone Bridge and Kelvin's Double bridge and extension of range of Voltmeter and Ammeter
11. Measurement of self inductance, mutual inductance and coupling coefficient.
12. Calibration of meters and measurement of resistance using slide-wire potentiometer
13. Calibration of single-phase Energy meter at various power factors by (a) Direct loading (b) Phantom loading (c) Phase shifting transformer
14. Calibration of three-phase Energy meter by Direct loading and Phantom loading
15. Extension of instrument range by using Instrument transformers (CT and PT)
16. Characteristics of LVDT.
17. Measurement of neutral shift voltage
18. Study and measurement of symmetrical Components for unbalanced system for an unbalanced star connected system.

> **General Lab Safety:** Verify meter range (always start on highest range), never break an energized CT secondary, double-check wattmeter `M–L` / `C–V` polarity before closing the main switch, and have every circuit inspected by the lab instructor before energizing.

---

### Experiment 1 — Verification of Superposition Theorem in a DC Circuit

- **Aim:** To verify experimentally that in a linear bilateral DC network with two independent sources, the branch current equals the algebraic sum of currents due to each source acting alone.
- **Governing Equation:** \(I_L = I_L' + I_L''\) (source 2 shorted while measuring \(I_L'\); source 1 shorted while measuring \(I_L''\); note \(P \ne P' + P''\)).
- **Procedure:** (1) Connect two DC RPSUs (\(V_1, V_2\)) to a T-network (\(R_1, R_2, R_L\)) with a center-zero ammeter in \(R_L\). (2) Record total current \(I_L\) with both sources active. (3) Turn \(V_2\) off and replace with a short link (matching its internal resistance); record \(I_L'\). (4) Restore \(V_2\), short \(V_1\); record \(I_L''\). (5) Compare \(I_L\) vs. \(I_L' + I_L''\).
- **Sample Observation & Calculation** (\(R_1=100\,\Omega,\; R_2=100\,\Omega,\; R_L=100\,\Omega\)):

| \(V_1\) (V) | \(V_2\) (V) | \(I_L'\) (mA) | \(I_L''\) (mA) | \(I_L'+I_L''\) (mA) | Measured \(I_L\) (mA) | % Error |
|---|---|---|---|---|---|---|
| 10 | 5 | 33.3 | 16.7 | 50.0 | 49.8 | −0.40% |
| 12 | 8 | 40.0 | 26.7 | 66.7 | 66.5 | −0.30% |

- **Viva Q&A:** *Q: Does superposition apply to power?* **A:** No, power (\(I^2 R\)) is quadratic (nonlinear). *Q: How do you deactivate a current source?* **A:** Open-circuit it.

---

### Experiment 2 — Verification of Thevenin's Theorem in a DC Circuit

- **Aim:** To determine \(V_{\text{th}}\) and \(R_{\text{th}}\) of a DC network experimentally and verify load current \(I_L\) matches the actual circuit.
- **Governing Equation:** \(I_L = \dfrac{V_{\text{th}}}{R_{\text{th}} + R_L}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 160" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="160" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">Original Two-Loop DC Circuit</text><circle cx="52" cy="88" r="16" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="52" y="92" text-anchor="middle" font-size="10" fill="currentColor">V_s</text><polyline points="52,72 52,50 92,50" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="92" y="42" width="38" height="16" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="111" y="37" text-anchor="middle" font-size="9.5" fill="currentColor">R₁</text><line x1="130" y1="50" x2="215" y2="50" stroke="currentColor" stroke-width="1.5"/><line x1="172" y1="50" x2="172" y2="70" stroke="currentColor" stroke-width="1.5"/><rect x="164" y="70" width="16" height="36" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="184" y="92" font-size="9.5" fill="currentColor">R₂</text><line x1="172" y1="106" x2="172" y2="128" stroke="currentColor" stroke-width="1.5"/><rect x="215" y="42" width="34" height="16" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="232" y="37" text-anchor="middle" font-size="9.5" fill="currentColor">R₃</text><line x1="249" y1="50" x2="275" y2="50" stroke="currentColor" stroke-width="1.5"/><rect x="267" y="70" width="16" height="36" fill="none" stroke="#10b981" stroke-width="1.7"/><text x="288" y="92" font-size="9.5" fill="#10b981" font-weight="600">R_L</text><line x1="275" y1="50" x2="275" y2="70" stroke="currentColor" stroke-width="1.5"/><line x1="275" y1="106" x2="275" y2="128" stroke="currentColor" stroke-width="1.5"/><polyline points="52,104 52,128 275,128" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="275" cy="50" r="3" fill="#ef4444"/><circle cx="275" cy="128" r="3" fill="#ef4444"/><text x="283" y="53" font-size="9.5" fill="#ef4444">A</text><text x="283" y="131" font-size="9.5" fill="#ef4444">B</text><line x1="330" y1="16" x2="330" y2="145" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="485" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">Thevenin Equivalent Setup</text><circle cx="385" cy="88" r="16" fill="none" stroke="#3b82f6" stroke-width="1.7"/><text x="385" y="92" text-anchor="middle" font-size="10" fill="#3b82f6">Vₜₕ</text><polyline points="385,72 385,50 432,50" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="432" y="42" width="44" height="16" fill="none" stroke="#f59e0b" stroke-width="1.7"/><text x="454" y="37" text-anchor="middle" font-size="9.5" fill="#f59e0b">Rₜₕ</text><line x1="476" y1="50" x2="520" y2="50" stroke="currentColor" stroke-width="1.5"/><circle cx="536" cy="50" r="13" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.5"/><text x="536" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8b5cf6">A</text><line x1="549" y1="50" x2="582" y2="50" stroke="currentColor" stroke-width="1.5"/><rect x="574" y="70" width="16" height="36" fill="none" stroke="#10b981" stroke-width="1.7"/><text x="595" y="92" font-size="9.5" fill="#10b981" font-weight="600">R_L</text><line x1="582" y1="50" x2="582" y2="70" stroke="currentColor" stroke-width="1.5"/><line x1="582" y1="106" x2="582" y2="128" stroke="currentColor" stroke-width="1.5"/><polyline points="385,104 385,128 582,128" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E2.1: Original bridge/T-network (left) and measured Thevenin equivalent circuit (right) across load terminals A–B.</figcaption></figure>

- **Procedure:** (1) Connect original circuit, measure \(I_L\) across \(A\text{–}B\) for 3 values of \(R_L\). (2) Remove \(R_L\), measure open-circuit \(V_{\text{th}}\) across \(A\text{–}B\) using high-impedance DVM. (3) Short \(V_s\) and measure \(R_{\text{th}}\) via ohmmeter (or compute \(V_{\text{th}}/I_{sc}\)). (4) Build Thevenin equivalent using RPSU = \(V_{\text{th}}\) and decade box = \(R_{\text{th}}\), re-measure \(I_L\).
- **Sample Observation:** \(V_s = 12\text{ V},\; R_1=R_2=100\,\Omega,\; R_3=50\,\Omega \implies V_{\text{th}} = 6.0\text{ V},\; R_{\text{th}} = 100\,\Omega\).

| \(R_L\) (\(\Omega\)) | Original \(I_L\) (mA) | Equivalent \(I_L\) (mA) | Theoretical \(I_L\) (mA) |
|---|---|---|---|
| 100 | 29.8 | 29.9 | 30.0 |
| 200 | 19.9 | 20.0 | 20.0 |

- **Viva Q&A:** *Q: Why prefer DVM over low-sensitivity analog voltmeter for \(V_{\text{th}}\)?* **A:** To minimize loading error so current drawn from A–B is negligible.

---

### Experiment 3 — RLC Series and Parallel Circuits & Phasor Diagrams

- **Aim:** To measure branch currents and voltages in AC RLC series and parallel circuits, verify by phasor calculation, and draw phasor diagrams.
- **Governing Equations:**
  - *Series:* \(Z = R + j(\omega L - \frac{1}{\omega C})\), \(\; V = \sqrt{V_R^2 + (V_L - V_C)^2}\).
  - *Parallel:* \(Y = G + j(\omega C - \frac{1}{\omega L})\), \(\; I = \sqrt{I_R^2 + (I_C - I_L)^2}\).
- **Procedure:** (1) Connect \(R, L, C\) in series across single-phase variac (50 Hz, 100 V). Record \(V, I, V_R, V_L, V_C\). (2) Rewire \(R, L, C\) in parallel with ammeters in main line and each branch; record \(I, I_R, I_L, I_C\). (3) Plot scaled phasor diagrams and verify vector sums.
- **Sample Data (Series at 100 V, 50 Hz):** \(V_R = 60\text{ V},\; V_L = 120\text{ V},\; V_C = 40\text{ V} \implies V_{\text{calc}} = \sqrt{60^2 + (120-40)^2} = 100.0\text{ V}\) (matches supply!), \(\phi = \tan^{-1}(80/60) = 53.1^\circ\) lagging.
- **Viva Q&A:** *Q: Why can \(V_L\) or \(V_C\) exceed supply voltage \(V\) in series RLC?* **A:** Because \(V_L\) and \(V_C\) are \(180^\circ\) out of phase and largely cancel each other; at resonance they equal \(QV\).

---

### Experiment 4 — Single-Phase Power: (a) 3-Ammeter, (b) 3-Voltmeter, (c) Single Wattmeter

- **Aim:** To measure real power \(P\) and power factor \(\cos\phi\) of an inductive load using all three methods and cross-compare.
- **Governing Equations:**
  - **(a) Three-Ammeter Method** (non-inductive \(R\) in parallel with load; \(I_1\) total, \(I_2\) through \(R\), \(I_3\) load):
    $$P = \frac{R}{2}\big(I_1^2 - I_2^2 - I_3^2\big), \qquad \cos\phi = \frac{I_1^2 - I_2^2 - I_3^2}{2 I_2 I_3}$$
  - **(b) Three-Voltmeter Method** (non-inductive \(R\) in series with load; \(V_1\) supply, \(V_2\) across \(R\), \(V_3\) across load):
    $$P = \frac{1}{2R}\big(V_1^2 - V_2^2 - V_3^2\big), \qquad \cos\phi = \frac{V_1^2 - V_2^2 - V_3^2}{2 V_2 V_3}$$
  - **(c) Single Wattmeter:** \(P = W \times \text{MF}\) (multiplying factor).
- **Procedure:** Wire each setup with an inductive choke/lamp load; record \(I_1,I_2,I_3\) or \(V_1,V_2,V_3\) or \(W\) along with \(V, I\). Verify agreement across methods.
- **Sample Verification (3-Voltmeter, \(R = 50\,\Omega\)):** \(V_1 = 230\text{ V},\; V_2 = 100\text{ V},\; V_3 = 160\text{ V} \implies P = \frac{230^2 - 100^2 - 160^2}{100} = \frac{17{,}300}{100} = 173\text{ W}\), \(\cos\phi = \frac{17{,}300}{2(100)(160)} = 0.541\).
- **Viva Q&A:** *Q: Why is the 3-ammeter/3-voltmeter method less accurate than a wattmeter?* **A:** Squaring small errors in measured magnitudes amplifies error sharply when subtracting nearly equal large terms.

---

### Experiment 5 — Power, Power Factor & Power Factor Improvement

- **Aim:** To measure \(P\) and \(\cos\phi\) of a single-phase inductive load using a dynamometer wattmeter and PF meter, and improve PF using a shunt capacitor bank.
- **Governing Equation:** Required capacitor rating to lift PF from \(\cos\phi_1\) to \(\cos\phi_2\):
  $$C = \frac{P\,(\tan\phi_1 - \tan\phi_2)}{2\pi f V^2}$$
- **Procedure:** (1) Apply 230 V, 50 Hz to inductive load; record \(V, I_1, W, \text{PF}_1\). (2) Add capacitors in parallel step by step; record reduced line current \(I\), near-constant \(W\), and improved \(\text{PF}\). (3) Compare measured vs. calculated \(C\) to reach \(\approx 0.95\) lagging.
- **Sample Calculation:** Load \(P = 600\text{ W}\) at \(230\text{ V},\; 50\text{ Hz}\), \(\cos\phi_1 = 0.60\) (\(\tan\phi_1 = 1.333\)), target \(\cos\phi_2 = 0.95\) (\(\tan\phi_2 = 0.329\)) \(\implies C = \frac{600(1.004)}{314.16 \times 52{,}900} = 36.2\,\mu\text{F}\). Line current drops from \(4.35\text{ A}\) to \(2.75\text{ A}\)!
- **Viva Q&A:** *Q: Does adding a parallel capacitor reduce the active power consumed by the load?* **A:** No, active power \(P\) stays nearly unchanged; only reactive current and line \(I^2R\) losses drop.

---

### Experiment 6 — Three-Phase Power Measurement: (a) 1-Wattmeter, (b) 2-Wattmeter, (c) 3-Phase Wattmeter

- **Aim:** To measure 3-phase power using single, two, and three-phase wattmeters and determine load power factor.
- **Governing Equations (Two-Wattmeter Method):**
  $$P_{\text{total}} = W_1 + W_2, \qquad \tan\phi = \sqrt{3}\,\frac{W_1 - W_2}{W_1 + W_2}, \qquad \cos\phi = \cos\!\left(\tan^{-1}\!\left[\sqrt{3}\,\frac{W_1 - W_2}{W_1 + W_2}\right]\right)$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 165" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="15" y="42" font-size="11.5" font-weight="700" fill="#ef4444">R</text><text x="15" y="88" font-size="11.5" font-weight="700" fill="#f59e0b">Y</text><text x="15" y="134" font-size="11.5" font-weight="700" fill="#3b82f6">B</text><line x1="34" y1="38" x2="105" y2="38" stroke="#ef4444" stroke-width="2"/><rect x="105" y="24" width="66" height="28" rx="4" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.7"/><text x="138" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ef4444">W₁ (CC)</text><line x1="171" y1="38" x2="365" y2="38" stroke="#ef4444" stroke-width="2"/><line x1="34" y1="84" x2="365" y2="84" stroke="#f59e0b" stroke-width="2"/><line x1="34" y1="130" x2="105" y2="130" stroke="#3b82f6" stroke-width="2"/><rect x="105" y="116" width="66" height="28" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.7"/><text x="138" y="134" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b82f6">W₂ (CC)</text><line x1="171" y1="130" x2="365" y2="130" stroke="#3b82f6" stroke-width="2"/><line x1="138" y1="52" x2="138" y2="84" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="3,2"/><circle cx="138" cy="84" r="3" fill="#f59e0b"/><text x="145" y="72" font-size="9" fill="#ef4444">PC₁</text><line x1="138" y1="116" x2="138" y2="84" stroke="#3b82f6" stroke-width="1.3" stroke-dasharray="3,2"/><text x="145" y="104" font-size="9" fill="#3b82f6">PC₂</text><rect x="365" y="22" width="110" height="122" rx="8" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="2"/><text x="420" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#10b981">3-Phase</text><text x="420" y="94" text-anchor="middle" font-size="11" fill="currentColor">3-Wire Load</text><text x="420" y="112" text-anchor="middle" font-size="9.5" fill="currentColor">(Bal. or Unbal.)</text><text x="558" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">PF Special Cases:</text><text x="558" y="84" text-anchor="middle" font-size="10" fill="#10b981">cos φ = 1.0 → W₁ = W₂</text><text x="558" y="102" text-anchor="middle" font-size="10" fill="#f59e0b">cos φ = 0.5 → W₂ = 0</text><text x="558" y="120" text-anchor="middle" font-size="10" fill="#ef4444">cos φ &lt; 0.5 → W₂ &lt; 0</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E6.1: Two-wattmeter connection for 3-phase 3-wire power measurement with common pressure-coil node on phase Y.</figcaption></figure>

- **Single-Wattmeter (Balanced 3-phase):** Measure one phase \(W_{\text{ph}}\) using artificial neutral (or shift PC across lines), \(P = 3W_{\text{ph}}\). **3-Phase Wattmeter:** Reads \(P_{\text{total}}\) directly.
- **Sample Data:** \(W_1 = 1200\text{ W},\; W_2 = 400\text{ W} \implies P = 1600\text{ W}\), \(\tan\phi = \sqrt{3}(800/1600) = 0.866 \implies \phi = 40.9^\circ,\; \cos\phi = 0.756\).
- **Viva Q&A:** *Q: What if one wattmeter reads negative?* **A:** Reverse its PC terminals (`M/C` or `V` link) and record the reading as **negative**.

---

### Experiment 7 — Determination of B–H Characteristics

- **Aim:** To plot the magnetization (B–H) curve of a ferromagnetic ring specimen using the **method of reversals** and compute relative permeability \(\mu_r\).
- **Governing Equations:** \(H = \dfrac{N_1 I}{l_m}\), \(\; \Delta\Phi = 2\Phi = \dfrac{K \theta}{N_2}\), \(\; B = \dfrac{\Phi}{A}\), \(\; \mu_r = \dfrac{B}{\mu_0 H}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><line x1="65" y1="158" x2="310" y2="158" stroke="currentColor" stroke-width="1.3"/><line x1="65" y1="158" x2="65" y2="25" stroke="currentColor" stroke-width="1.3"/><text x="300" y="176" font-size="10.5" fill="currentColor">H (AT/m)</text><text x="55" y="34" text-anchor="end" font-size="10.5" fill="currentColor">B (T)</text><path d="M 65 158 C 95 148, 125 66, 175 48 C 225 36, 265 34, 300 32" fill="none" stroke="#3b82f6" stroke-width="2.5"/><text x="160" y="39" font-size="10" fill="#3b82f6" font-weight="600">Knee (saturation)</text><text x="108" y="135" font-size="9.5" fill="currentColor">Linear</text><path d="M 65 158 Q 115 36 160 80 Q 210 128 300 142" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="5,3"/><text x="200" y="110" font-size="10" fill="#10b981" font-weight="600">μ_r = B/(μ₀H)</text><rect x="345" y="35" width="230" height="125" rx="8" fill="rgba(59,130,246,0.05)" stroke="rgba(148,163,184,0.35)"/><text x="362" y="59" font-size="11.5" font-weight="700" fill="currentColor">Observation Procedure</text><text x="362" y="82" font-size="10.5" fill="currentColor">1. Demagnetize specimen first.</text><text x="362" y="102" font-size="10.5" fill="currentColor">2. Set I via rheostat; reverse DPDT</text><text x="362" y="118" font-size="10.5" fill="currentColor">   switch → record BG/fluxmeter θ.</text><text x="362" y="138" font-size="10.5" fill="currentColor">3. Step I upward (never backtrack!)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E7.1: Typical ferromagnetic B–H magnetization curve (solid blue) showing saturation knee and corresponding μ_r peak (dashed green).</figcaption></figure>

- **Viva Q&A:** *Q: Why is the current reversed instead of just switched ON?* **A:** Reversing doubles flux change (\(2\Phi\)) for higher sensitivity and eliminates residual magnetism asymmetry.

---

### Experiment 8 — Calibration of Fluxmeter: (a) Standard Solenoid, (b) Hibbert's Magnetic Standard

- **Aim:** To find the fluxmeter constant \(K\) (Wb-turns/div) using both primary standards.
- **Governing Equations:**
  - **(a) Standard Solenoid:** \(M = \mu_0 n_1 N_2 A\), \(\; \Delta\Phi = 2 M I\), \(\; K = \dfrac{2 M I}{\theta}\).
  - **(b) Hibbert's Magnetic Standard** (known air-gap flux \(\Phi_H\)): \(K = \dfrac{N_2 \Phi_H}{\theta}\).
- **Procedure:** Connect search coil of \(N_2\) turns to fluxmeter. For solenoid, reverse known DC current \(I\) and note deflection \(\theta\); repeat for 4 currents. For Hibbert's standard, drop brass cylinder with \(N_2\) turns cleanly through the annular gap and note \(\theta\). Average \(K\).
- **Sample Result:** \(M = 2.5\text{ mH},\; I = 1.0\text{ A},\; \theta = 50\text{ div} \implies K = \frac{2(2.5\times 10^{-3})(1)}{50} = 1.0\times 10^{-4}\text{ Wb-turns/div}\).
- **Viva Q&A:** *Q: Why does a Grassot fluxmeter not return to zero?* **A:** It has negligible restoring spring torque and heavy electromagnetic damping.

---

### Experiment 9 — Locus Diagram of RL and RC Circuits

- **Aim:** To obtain the semicircular current locus of series RL (constant \(L\), varying \(R\)) and series RC (constant \(C\), varying \(R\)) circuits.
- **Governing Equation:** Constant \(X_L\) gives a semicircle of diameter \(V/X_L\) in the **4th quadrant** (lagging); constant \(X_C\) gives a semicircle in the **1st quadrant** (leading).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 180" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><line x1="120" y1="90" x2="480" y2="90" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="210" y1="168" x2="210" y2="14" stroke="currentColor" stroke-width="1.5"/><text x="202" y="24" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">V (ref)</text><path d="M 210 150 A 60 60 0 0 1 210 30" fill="none" stroke="#10b981" stroke-width="2.4"/><path d="M 210 150 A 60 60 0 0 0 210 30" fill="none" stroke="#3b82f6" stroke-width="2.4"/><circle cx="210" cy="90" r="3" fill="#ef4444"/><line x1="210" y1="150" x2="262" y2="62" stroke="#10b981" stroke-width="1.6" stroke-dasharray="3,2"/><text x="280" y="64" font-size="10.5" fill="#10b981" font-weight="600">RL (lagging, R↑ → 0)</text><text x="195" y="160" text-anchor="end" font-size="10" fill="currentColor">Origin</text><text x="218" y="28" font-size="10" fill="currentColor">I_max = V/X</text><text x="135" y="64" text-anchor="end" font-size="10.5" fill="#3b82f6" font-weight="600">RC (leading)</text><text x="415" y="84" text-anchor="middle" font-size="10" fill="currentColor">Diameter = V/X</text><text x="415" y="102" text-anchor="middle" font-size="10" fill="currentColor">Max Power at φ = 45°</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E9.1: Semicircular current locus diagrams with voltage V along vertical reference: RL (right, lagging) and RC (left, leading).</figcaption></figure>

- **Viva Q&A:** *Q: At what point on the RL locus is power absorbed maximum?* **A:** When \(R = X_L\) (\(\phi = 45^\circ\), tip of the horizontal radius).

---

### Experiment 10 — Wheatstone Bridge, Kelvin's Double Bridge & Range Extension

- **Aim:** To measure medium resistance (Wheatstone bridge), low resistance (Kelvin's double bridge), and extend meter ranges using shunts and multipliers.
- **Equations:** Wheatstone \(R_x = \frac{P}{Q}S\); Kelvin (when \(P/Q = p/q\)): \(R_x = \frac{P}{Q}S\); Shunt \(R_s = \frac{R_m}{m-1}\); Multiplier \(R_{se} = R_m(m-1)\).
- **Sample Data:** Kelvin's bridge with \(P=p=100\,\Omega,\; Q=q=1000\,\Omega,\; S=0.05\,\Omega \implies R_x = 0.005\,\Omega = 5\text{ m}\Omega\).
- **Viva Q&A:** *Q: Why does Wheatstone fail below \(1\,\Omega\)?* **A:** Lead and contact resistances become comparable to \(R_x\).

---

### Experiment 11 — Self-Inductance, Mutual Inductance & Coupling Coefficient

- **Aim:** To determine \(L_1, L_2, M\), and \(k\) of two magnetically coupled coils.
- **Equations:** \(Z = V/I,\; R = V_{dc}/I_{dc},\; L = \frac{1}{2\pi f}\sqrt{Z^2 - R^2}\). Series aiding \(L_A = L_1 + L_2 + 2M\), opposing \(L_O = L_1 + L_2 - 2M \implies M = \dfrac{L_A - L_O}{4}\), \(k = \dfrac{M}{\sqrt{L_1 L_2}}\).
- **Sample Data:** \(L_1 = 0.10\text{ H},\; L_2 = 0.16\text{ H},\; L_A = 0.42\text{ H},\; L_O = 0.10\text{ H} \implies M = 0.08\text{ H},\; k = 0.632\).
- **Viva Q&A:** *Q: Can \(k\) exceed 1?* **A:** Never; ideal complete flux linkage gives \(k=1\).

---

### Experiment 12 — Slide-Wire Potentiometer (Calibration & Resistance)

- **Aim:** To calibrate a DC voltmeter/ammeter and measure an unknown resistance using a slide-wire potentiometer.
- **Equations:** Potential gradient \(k = E_s / l_s\) (Weston cell \(1.0186\text{ V}\)); \(V_{\text{true}} = k l_x\); \(I_{\text{true}} = \frac{V_{\text{std}}}{R_{\text{std}}}\); \(R_x = R_{\text{std}}\frac{l_x}{l_s}\).
- **Procedure:** Standardize wire against standard cell. Compare test meter readings against null-balance lengths; plot calibration error curve \((V_{\text{true}} - V_{\text{meter}})\) vs. \(V_{\text{meter}}\).
- **Viva Q&A:** *Q: Why must potentiometer wire be made of manganin/constantan?* **A:** High resistivity and very low temperature coefficient of resistance.

---

### Experiment 13 — Calibration of Single-Phase Energy Meter: (a) Direct, (b) Phantom, (c) Phase-Shifting Transformer

- **Aim:** To compute \(\%\text{error}\) of a 1-phase energy meter across loads and power factors.
- **Equation:** \(E_t = \dfrac{V I \cos\phi \cdot t}{3600 \times 1000}\text{ kWh}\), \(\; E_m = \dfrac{N_{\text{rev}}}{K_{\text{meter}}}\), \(\; \%\text{Error} = \dfrac{E_m - E_t}{E_t}\times 100\%\).
- **Loading Modes:** *Direct* (actual resistive/inductive load consumes full power); *Phantom* (low-voltage high-current coil + full-voltage pressure coil — saves huge energy!); *Phase-shifting transformer* (varies \(\phi\) continuously from \(0^\circ\text{–}90^\circ\) lag/lead).
- **Sample Data (\(K = 1200\text{ rev/kWh},\; 230\text{ V},\; 5\text{ A},\; \cos\phi = 1\)):** Time for \(N=20\) rev \(= 52.0\text{ s} \implies E_t = 0.01661\text{ kWh},\; E_m = 0.01667\text{ kWh},\; \text{Error} = +0.36\%\).
- **Viva Q&A:** *Q: How do you test creeping?* **A:** Supply rated voltage to PC with zero load current; the disc must not rotate more than one complete revolution.

---

### Experiment 14 — Calibration of Three-Phase Energy Meter (Direct & Phantom Loading)

- **Aim:** To calibrate a 3-phase 3-wire/4-wire energy meter using both direct and phantom loading.
- **Equation:** \(E_t = \dfrac{\sqrt{3} V_L I_L \cos\phi \cdot t}{3600 \times 1000}\text{ kWh}\) (or \(\frac{(W_1 + W_2)t}{3600 \times 1000}\)), \(\; \%\text{Error} = \frac{E_m - E_t}{E_t}\times 100\%\).
- **Procedure:** Record stopwatch time \(t\) for fixed disc revolutions \(N\) at 25%, 50%, 75%, 100% rated load. Plot \(\%\text{Error}\) vs. Load current.
- **Viva Q&A:** *Q: Why is phantom loading mandatory for high-current meter calibration?* **A:** Full power dissipation in real load resistors would be prohibitively expensive and generate excessive heat.

---

### Experiment 15 — Extension of Instrument Range Using CT & PT

- **Aim:** To measure high AC current/voltage using a CT (e.g., 100/5 A) and PT (e.g., 440/110 V) and verify transformation ratio.
- **Equation:** \(I_p = K_{CT}\,I_s,\; V_p = K_{PT}\,V_s\). Compare clamp/primary meter against scaled secondary meter.
- **Safety Note:** Short-circuit CT secondary terminals with a link before disconnecting or swapping the ammeter!
- **Viva Q&A:** *Q: Why is a CT primary usually just 1 or 2 turns (bar type)?* **A:** To keep series impedance negligible and handle large rated currents safely.

---

### Experiment 16 — Characteristics of LVDT

- **Aim:** To plot the linear output voltage vs. core displacement curve of a Linear Variable Differential Transformer (LVDT) and find its sensitivity (mV/mm).
- **Equation:** \(V_{\text{out}} = |V_{s1} - V_{s2}|\); Sensitivity \(= \dfrac{\Delta V_{\text{out}}}{\Delta x}\) in linear zone.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><line x1="65" y1="150" x2="345" y2="150" stroke="currentColor" stroke-width="1.3"/><line x1="205" y1="160" x2="205" y2="25" stroke="currentColor" stroke-width="1.3"/><text x="350" y="154" font-size="10.5" fill="currentColor">Displacement x</text><text x="200" y="22" text-anchor="end" font-size="10.5" fill="currentColor">V_out</text><path d="M 75 56 Q 100 58 120 74 L 205 142 L 290 74 Q 310 58 335 56" fill="none" stroke="#3b82f6" stroke-width="2.5"/><text x="145" y="166" text-anchor="middle" font-size="10" fill="#ef4444">− (180° phase)</text><text x="265" y="166" text-anchor="middle" font-size="10" fill="#10b981">+ (0° phase)</text><circle cx="205" cy="142" r="4" fill="#f59e0b"/><text x="216" y="140" font-size="9.5" fill="#f59e0b" font-weight="600">Residual null</text><rect x="375" y="42" width="205" height="105" rx="8" fill="rgba(59,130,246,0.05)" stroke="rgba(148,163,184,0.35)"/><text x="392" y="66" font-size="11.5" font-weight="700" fill="currentColor">LVDT Key Facts</text><text x="392" y="88" font-size="10.5" fill="currentColor">• V_out = V_s1 − V_s2 (diff.)</text><text x="392" y="108" font-size="10.5" fill="currentColor">• Phase flips 180° at null</text><text x="392" y="128" font-size="10.5" fill="currentColor">• Non-zero null = stray cap.</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E16.1: LVDT differential AC output magnitude versus core displacement showing V-shaped curve and small residual null voltage.</figcaption></figure>

- **Viva Q&A:** *Q: How do you distinguish left vs. right displacement from an LVDT?* **A:** By using a phase-sensitive demodulator (the AC output flips phase by \(180^\circ\) across the null point).

---

### Experiment 17 — Measurement of Neutral Shift Voltage

- **Aim:** To measure neutral-to-ground voltage \(V_{NO}\) for an unbalanced 3-phase 3-wire star-connected load and verify Millman's theorem.
- **Equation:** \(V_{NO} = \dfrac{V_R Y_R + V_Y Y_Y + V_B Y_B}{Y_R + Y_Y + Y_B}\).
- **Procedure:** Connect unequal resistive/lamp loads in star (no neutral wire). Measure supply neutral-to-load neutral voltage \(V_{NO}\) and phase voltages \(V_{RN}, V_{YN}, V_{BN}\). Compare with Millman's calculation (note lamp brightness dims on heavily loaded phase and flares on lightly loaded phase!).
- **Sample Data:** Unbalanced \(R_R=100\,\Omega,\; R_Y=200\,\Omega,\; R_B=\infty\) (open) on \(230\text{ V}_{\text{ph}}\): neutral shifts drastically, driving \(V_{YN} > 230\text{ V}\) (overvoltage damage risk!).
- **Viva Q&A:** *Q: What happens to neutral shift when a solid neutral wire is connected?* **A:** \(V_{NO} \to 0\text{ V}\), restoring balanced phase voltages; neutral carries \(I_N = I_R + I_Y + I_B\).

---

### Experiment 18 — Study & Measurement of Symmetrical Components (Unbalanced Star System)

- **Aim:** To measure zero-, positive-, and negative-sequence currents/voltages of an unbalanced star-connected load using sequence filter networks (or phase-angle meter + phasor calculation).
- **Equations:**
  $$I_{a0} = \frac{1}{3}(I_a + I_b + I_c), \quad I_{a1} = \frac{1}{3}(I_a + a I_b + a^2 I_c), \quad I_{a2} = \frac{1}{3}(I_a + a^2 I_b + a I_c), \quad I_N = 3I_{a0}$$
- **Procedure:** Apply unbalanced star load to 3-phase 4-wire supply. Measure \(I_a, I_b, I_c, I_N\) and phase angles (via CRO/power analyzer/wattmeters). Compute \(I_{a0}, I_{a1}, I_{a2}\) and verify \(|I_N| = 3|I_{a0}|\) and \(I_a = I_{a0} + I_{a1} + I_{a2}\).
- **Viva Q&A:** *Q: Why is zero-sequence current absent in an ungrounded 3-wire star system?* **A:** There is no return path for neutral current, forcing \(I_a + I_b + I_c = 0 \implies I_{a0} = 0\).

---

## References

1. Golding E.W, Electrical Measurements and Measuring Instrument, Wheeler and Co
2. Sawhney A.K, Electrical and Electronic Instrumentation and Measurements, Dhanpat Rai and Co.
3. D. Ganesh Rao, R.V. Srinivasa Murthy, Network Analysis, A Simplified Approach, Sanguine Technical Publishers.

## Notes & Resources

*Lab record tip: Always include a neat circuit diagram, nameplate ratings of every instrument used (range, accuracy class, meter constant), one complete sample calculation showing units, and percentage error with brief error sources.*
