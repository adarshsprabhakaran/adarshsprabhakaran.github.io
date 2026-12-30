---
title: "EE 010 505 — Linear Integrated Circuits"
linkTitle: "Linear Integrated Circuits"
weight: 50
description: "MGU B.Tech EE (2010 Scheme) · Semester 5 · EE 010 505 — Linear Integrated Circuits (4 credits)."
tags: ["B.Tech EE", "Semester 5", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 505`
- **Semester:** Semester 5
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 36–37)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To impart the basic concepts of operational amplifiers and applications.
- To develop the student's ability to design and analyze a wide variety of Linear Integrated circuits.

## Official MGU Syllabus

### Module 1 — (14 hrs)

Operational Amplifiers: Differential amplifier-current mirror- block diagram of a typical op amp- characteristics of an ideal op-amp-definitions of CMRR -slew rate- input offset voltage - differential input resistance-input voltage range - SVRR - large signal voltage gain - output voltage swing - output resistance – single voltage biasing - open loop configurations - disadvantages-closed loop configurations –offset compensation-offset minimizing resistor- non inverting amplifier - voltage follower-inverting amplifier - summing and scaling amplifier - integrator -differentiator- V to I and I to V converter-log and antilog amplifier .

### Module 2 — (10 hrs)

Basic comparator- Astable multivibrator – mono stable multivibrator – Triangular wave generator-schmitt trigger - zero crossing detector - precision rectifier - peak detector - sample and hold circuit-RC Phase Shift Oscillator- Pulse width controller , voltage limiter. Function generator 8038.

### Module 3 — (12 hrs)

Active Filters - low pass filter, high pass filter, band pass filter, band reject filter (first and second order). D/A converter-binary weighted resistor type -ladder type.-DAC 0808- A/D converter – simultaneous (flash) A/D converter - counter type - successive approximation converter – sigma delta converter - dual slope converter -Digital voltmeter–ADC 0800

### Module 4 — (13 hrs)

Phase locked loop - basic principles of PLL –VCO, NE 566- block diagram - transfer characteristics –PLL NE 565- applications of PLL as frequency multiplier, frequency translator, AM demodulator, FM demodulator, FSK demodulator.
The 555 timer - functional block diagram. The 555 astable multivibrator and monostable multivibrator.

### Module 5 — (11 hrs)

Instrumentation Amplifier-LM 380 power amplifier-application of LM 380 as audio power amplifier-Intercom using LM 380.
Regulated power supplies - Series op-amp regulator-General purpose IC Voltage regulator 723 –low voltage regulator using 723 – 780X series. Switching regulator-SMPS.

## Text Books

1. Ramakant A. Gayakwad, Op- Amp and Linear I.C., PHI
2. Robert F Coughlin, Operational Amplifiers and Linear Integrated Circuits , PHI

## References

1. Bali, Linear Integrated Circuits (Sigma Series), 1e, Tata McGraw –Hill Education, New Delhi 2008
2. D.Roy Choudhury. Linear Integrated Circuits
3. S Salivahanan, Linear Integrated Circuits,2e, Tata McGraw –Hill Education New Delhi,2009
4. Botkar KR, Integrated circuits -
5. U.A.Bakshi, Linear Integrated Circuits, Technical Publishers
6. David L Terrell, Op-Amps, Design ,Application and Trouble shooting , Elsevier Publications

---

## Detailed Lecture Notes & Worked Problems

### Module 1 Notes — Operational Amplifiers & Linear Applications

#### Internal Architecture, Differential Amplifier & Current Mirror

A typical monolithic op-amp (e.g., **IC 741**) contains four cascaded stages:
1. **Input Stage:** Dual-input balanced-output **differential amplifier** (high \(R_i\), high CMRR, low offset) biased by a **current mirror** active load (duplicates a reference current \(I_{\text{ref}}\) with very high incremental resistance).
2. **Intermediate Gain Stage:** High-gain CE/dual-input unbalanced-output differential amplifier with internal Miller frequency compensation capacitor (30 pF).
3. **Level Shifter:** Emitter follower / DC shifter returning the quiescent output voltage to 0 V.
4. **Output Stage:** Class-AB complementary push–pull emitter follower (low \(R_o\), high current drive, crossover distortion minimized).

#### Ideal vs Practical Op-Amp Parameters (IC 741C)

| Parameter | Symbol | Ideal | Typical 741C | Definition |
|---|---|---|---|---|
| Open-loop voltage gain | \(A_{OL}\) | \(\infty\) | \(2 \times 10^5\) (106 dB) | Ratio \(V_o / (V_+ - V_-)\) |
| Input resistance | \(R_i\) | \(\infty\) | \(2\text{ M}\Omega\) | Resistance between inverting & non-inverting inputs |
| Output resistance | \(R_o\) | \(0\) | \(75\text{ }\Omega\) | Thévenin output impedance |
| Bandwidth | \(BW\) | \(\infty\) | \(1\text{ MHz}\) (GBW) | Frequency range where gain is useful |
| CMRR | \(\text{CMRR}\) | \(\infty\) | \(90\text{ dB}\) | \(20\log_{10}\!\left|\dfrac{A_d}{A_{cm}}\right|\) |
| Slew Rate | \(SR\) | \(\infty\) | \(0.5\text{ V/\mu s}\) | \(\left.\dfrac{dV_o}{dt}\right\|_{\max}\); max full-power freq. \(f_{\max} = \dfrac{SR}{2\pi V_p}\) |
| Input offset voltage | \(V_{io}\) | \(0\) | \(2\text{ mV}\) | Differential DC input needed to force \(V_o = 0\) |
| Supply Voltage Rejection Ratio | \(\text{SVRR}\) | \(0\) (\(\infty\) dB) | \(30\text{ }\mu\text{V/V}\) | Change in \(V_{io}\) per volt change in supply |
| Input voltage range / Output swing | — | Unlimited | \(\pm 13\text{ V}\) (on \(\pm 15\text{ V}\)) | Max linear input / peak saturation swing |

- **Why Open-Loop Fails for Linear Use:** Extremely high \(A_{OL}\) drives \(V_o\) into saturation (\(\pm V_{\text{sat}}\)) for inputs > ~70 \(\mu\)V, bandwidth is tiny (~5 Hz), and gain varies wildly with temperature.
- **Single-Supply Biasing:** Bias the non-inverting input to \(V_{CC}/2\) via a matched voltage divider with AC coupling capacitors at input and output.
- **Offset Compensation & \(R_{\text{comp}}\):** Insert an **offset-minimizing resistor** \(R_{\text{comp}} = R_1 \parallel R_f\) in series with the non-inverting input to cancel the output error caused by input bias currents \(I_B\).

#### Closed-Loop Linear Op-Amp Circuits

| Configuration | Output Equation (Virtual Ground \(V_+ = V_-\)) |
|---|---|
| **Inverting Amplifier** | \(V_o = -\dfrac{R_f}{R_1}V_{\text{in}}\) |
| **Non-Inverting Amplifier** | \(V_o = \left(1 + \dfrac{R_f}{R_1}\right)V_{\text{in}}\) |
| **Voltage Follower (Buffer)** | \(V_o = V_{\text{in}}\) (\(R_f = 0, R_1 = \infty\); \(Z_i \to \infty, Z_o \to 0\)) |
| **Summing / Scaling Amplifier** | \(V_o = -R_f\left(\dfrac{V_1}{R_1} + \dfrac{V_2}{R_2} + \dfrac{V_3}{R_3}\right)\) |
| **Ideal / Practical Integrator** | \(V_o = -\dfrac{1}{R_1 C_f}\int V_{\text{in}}\,dt\) *(add \(R_f\) in parallel with \(C_f\) to limit DC gain)* |
| **Ideal / Practical Differentiator** | \(V_o = -R_f C_1 \dfrac{dV_{\text{in}}}{dt}\) *(add \(R_1\) in series with \(C_1\) to curb HF noise)* |
| **I-to-V (Transimpedance) / V-to-I** | \(V_o = -I_{\text{in}} R_f\) / \(I_L = \dfrac{V_{\text{in}}}{R_1}\) (floating load) |
| **Log / Antilog Amplifier** | \(V_o = -n V_T \ln\!\left(\dfrac{V_{\text{in}}}{I_s R_1}\right)\) / \(V_o = -R_f I_s\, e^{V_{\text{in}}/(nV_T)}\) |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 700 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- 1. Inverting Amp -->
  <text x="115" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Inverting Amplifier</text>
  <polygon points="105,82 105,142 162,112" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="113" y="102" font-size="11" fill="currentColor">−</text>
  <text x="113" y="129" font-size="11" fill="currentColor">+</text>
  <line x1="22" y1="98" x2="48" y2="98" stroke="currentColor" stroke-width="1.5"/>
  <rect x="48" y="90" width="32" height="16" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="64" y="84" text-anchor="middle" font-size="9.5" fill="#f59e0b">R₁</text>
  <line x1="80" y1="98" x2="105" y2="98" stroke="currentColor" stroke-width="1.5"/>
  <text x="18" y="102" text-anchor="end" font-size="9.5" fill="currentColor">V_in</text>
  <!-- Rf feedback -->
  <polyline points="92,98 92,55 118,55" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="118" y="47" width="34" height="16" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.4"/>
  <text x="135" y="42" text-anchor="middle" font-size="9.5" fill="#10b981">R_f</text>
  <polyline points="152,55 178,55 178,112" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <line x1="162" y1="112" x2="202" y2="112" stroke="currentColor" stroke-width="1.5"/>
  <text x="206" y="116" font-size="9.5" fill="currentColor">Vₒ</text>
  <!-- Ground at + -->
  <polyline points="105,126 88,126 88,154" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <line x1="78" y1="154" x2="98" y2="154" stroke="currentColor" stroke-width="1.5"/>
  <line x1="82" y1="159" x2="94" y2="159" stroke="currentColor" stroke-width="1.3"/>
  <text x="115" y="185" text-anchor="middle" font-size="10" fill="#3b82f6">Vₒ = −(R_f / R₁) V_in</text>
  <!-- Divider -->
  <line x1="238" y1="16" x2="238" y2="200" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- 2. Non-Inverting Amp -->
  <text x="355" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Non-Inverting Amplifier</text>
  <polygon points="340,82 340,142 397,112" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="348" y="102" font-size="11" fill="currentColor">−</text>
  <text x="348" y="129" font-size="11" fill="currentColor">+</text>
  <line x1="265" y1="126" x2="340" y2="126" stroke="currentColor" stroke-width="1.5"/>
  <text x="262" y="130" text-anchor="end" font-size="9.5" fill="currentColor">V_in</text>
  <!-- Feedback divider -->
  <polyline points="340,98 318,98 318,55 352,55" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="352" y="47" width="34" height="16" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.4"/>
  <text x="369" y="42" text-anchor="middle" font-size="9.5" fill="#10b981">R_f</text>
  <polyline points="386,55 412,55 412,112" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <line x1="397" y1="112" x2="435" y2="112" stroke="currentColor" stroke-width="1.5"/>
  <text x="439" y="116" font-size="9.5" fill="currentColor">Vₒ</text>
  <line x1="318" y1="98" x2="318" y2="140" stroke="currentColor" stroke-width="1.4"/>
  <rect x="309" y="140" width="18" height="22" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="302" y="154" text-anchor="end" font-size="9.5" fill="#f59e0b">R₁</text>
  <line x1="318" y1="162" x2="318" y2="170" stroke="currentColor" stroke-width="1.4"/>
  <line x1="308" y1="170" x2="328" y2="170" stroke="currentColor" stroke-width="1.5"/>
  <text x="355" y="195" text-anchor="middle" font-size="10" fill="#10b981">Vₒ = (1 + R_f / R₁) V_in</text>
  <!-- Divider -->
  <line x1="468" y1="16" x2="468" y2="200" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- 3. Instrumentation Amplifier (compact 3 op-amp) -->
  <text x="585" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">3-Op-Amp Instrumentation Amp</text>
  <!-- A1 & A2 -->
  <polygon points="510,50 510,88 548,69" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.6"/>
  <polygon points="510,126 510,164 548,145" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="480" y="61" font-size="9" fill="currentColor">V₁</text>
  <line x1="494" y1="58" x2="510" y2="58" stroke="currentColor" stroke-width="1.3"/>
  <text x="480" y="159" font-size="9" fill="currentColor">V₂</text>
  <line x1="494" y1="156" x2="510" y2="156" stroke="currentColor" stroke-width="1.3"/>
  <!-- R1 - RG - R1 ladder -->
  <line x1="498" y1="80" x2="498" y2="134" stroke="#f59e0b" stroke-width="1.6"/>
  <rect x="491" y="96" width="14" height="22" fill="rgba(245,158,11,0.25)" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="486" y="111" text-anchor="end" font-size="9" fill="#f59e0b">R_G</text>
  <line x1="498" y1="80" x2="510" y2="80" stroke="currentColor" stroke-width="1.3"/>
  <line x1="498" y1="134" x2="510" y2="134" stroke="currentColor" stroke-width="1.3"/>
  <!-- A1/A2 feedback to RG nodes -->
  <polyline points="555,69 555,44 498,44 498,80" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <text x="526" y="40" text-anchor="middle" font-size="8.5" fill="#f59e0b">R₁</text>
  <polyline points="555,145 555,172 498,172 498,134" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <text x="526" y="182" text-anchor="middle" font-size="8.5" fill="#f59e0b">R₁</text>
  <!-- Difference stage A3 -->
  <line x1="548" y1="69" x2="594" y2="96" stroke="currentColor" stroke-width="1.3"/>
  <line x1="548" y1="145" x2="594" y2="118" stroke="currentColor" stroke-width="1.3"/>
  <polygon points="594,85 594,129 634,107" fill="rgba(239,68,68,0.15)" stroke="#ef4444" stroke-width="1.6"/>
  <text x="577" y="79" font-size="8.5" fill="currentColor">R₂</text>
  <text x="577" y="139" font-size="8.5" fill="currentColor">R₂</text>
  <line x1="634" y1="107" x2="668" y2="107" stroke="currentColor" stroke-width="1.4"/>
  <text x="671" y="111" font-size="9.5" fill="currentColor">Vₒ</text>
  <text x="588" y="199" text-anchor="middle" font-size="9.5" fill="#8b5cf6">Vₒ = (1 + 2R₁/R_G)(R₃/R₂)(V₂−V₁)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Core op-amp gain topologies — Inverting, Non-Inverting, and 3-Op-Amp Instrumentation Amplifier (also covered in Module 5).</figcaption>
</figure>

#### Worked Problem 1.1 — Slew Rate & Full-Power Bandwidth

**Problem:** An op-amp with \(SR = 0.5\text{ V/\mu s}\) amplifies a sine wave to a peak output of \(V_p = 5\text{ V}\). Find the maximum distortion-free output frequency.

- \(f_{\max} = \dfrac{SR}{2\pi V_p} = \dfrac{0.5 \times 10^6}{2\pi(5)} = \mathbf{15.92\text{ kHz}}\).

---

### Module 2 Notes — Non-Linear Op-Amp Applications, Oscillators & ICL 8038

- **Basic Comparator & Zero-Crossing Detector (ZCD):** Open-loop op-amp switches \(V_o\) to \(\pm V_{\text{sat}}\) when input crosses \(V_{\text{ref}}\) (or 0 V).
- **Schmitt Trigger (Regenerative Comparator):** Positive feedback introduces two thresholds—**Upper Trigger Point (UTP)** and **Lower Trigger Point (LTP)**—with hysteresis width \(V_H = V_{UTP} - V_{LTP} = \frac{2R_1}{R_1 + R_2}V_{\text{sat}}\) (for inverting Schmitt trigger), giving strong noise immunity.
- **Astable Multivibrator (Square-Wave Generator):** Combines Schmitt trigger + RC charging loop:
  $$T = 2RC\ln\!\left(\frac{1 + \beta}{1 - \beta}\right), \qquad \beta = \frac{R_1}{R_1 + R_2}$$
  For \(R_1 = 0.86 R_2\) (\(\beta = 0.462\)), \(T \approx 2RC \implies f \approx \frac{1}{2RC}\).
- **Monostable Multivibrator:** Single stable state; triggering emits a pulse of duration \(T = RC\ln\!\left(\frac{1 + V_D/V_{\text{sat}}}{1 - \beta}\right)\) (with clamping diode).
- **Triangular Wave Generator:** Schmitt trigger cascaded with an inverting integrator; \(f_o = \frac{R_2}{4 R_1 R C}\).
- **Precision Rectifier (Superdiode):** Places diode inside op-amp feedback loop, reducing cut-in threshold from \(0.7\text{ V}\) to \(0.7 / A_{OL} \approx 3.5\text{ }\mu\text{V}\)!
- **Peak Detector & Sample-and-Hold:** Superdiode charges a low-leakage hold capacitor \(C_H\) to peak input; S/H (e.g., LF398) uses an analog MOSFET switch + buffer op-amp to freeze analog voltage for ADC conversion.
- **RC Phase-Shift Oscillator:** Three RC lead/lag networks provide \(180^\circ\) phase shift + \(180^\circ\) from inverting amp:
  $$f_o = \frac{1}{2\pi R C \sqrt{6}}, \qquad \text{Barkhausen gain condition: } \frac{R_f}{R_1} \ge 29$$
- **Pulse-Width Controller & Voltage Limiter:** Comparator with adjustable threshold slices a triangular carrier to yield PWM; Zener/diode clamps in feedback bound output swing precisely.
- **ICL 8038 Function Generator:** Monolithic waveform generator simultaneously producing **sine, square, and triangular** waves over \(0.001\text{ Hz}\) to \(300\text{ kHz}\) (freq. set by \(f = \frac{0.3}{RC}\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr505b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left: Schmitt Trigger Hysteresis Loop -->
  <text x="155" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Inverting Schmitt Trigger Hysteresis</text>
  <line x1="35" y1="112" x2="275" y2="112" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr505b)"/>
  <line x1="155" y1="190" x2="155" y2="38" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr505b)"/>
  <text x="278" y="116" font-size="10.5" fill="currentColor">v_in</text>
  <text x="162" y="42" font-size="10.5" fill="currentColor">vₒ</text>
  <!-- Loop -->
  <polyline points="55,62 198,62 198,162 255,162" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <polyline points="255,162 112,162 112,62" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="5,3"/>
  <text x="198" y="176" text-anchor="middle" font-size="9.5" fill="#3b82f6">+V_UTP</text>
  <text x="112" y="54" text-anchor="middle" font-size="9.5" fill="#ef4444">−V_LTP</text>
  <text x="148" y="57" text-anchor="end" font-size="9.5" fill="currentColor">+V_sat</text>
  <text x="148" y="174" text-anchor="end" font-size="9.5" fill="currentColor">−V_sat</text>
  <text x="155" y="203" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">V_H = V_UTP − V_LTP = 2β·V_sat</text>
  <!-- Divider -->
  <line x1="312" y1="15" x2="312" y2="205" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- Right: Astable Multivibrator Waveforms -->
  <text x="500" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Op-Amp Astable Multivibrator Waveforms</text>
  <line x1="340" y1="112" x2="655" y2="112" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr505b)"/>
  <line x1="355" y1="185" x2="355" y2="38" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr505b)"/>
  <!-- Threshold dashed lines -->
  <line x1="355" y1="84" x2="645" y2="84" stroke="#f59e0b" stroke-width="1" stroke-dasharray="4,3"/>
  <line x1="355" y1="140" x2="645" y2="140" stroke="#f59e0b" stroke-width="1" stroke-dasharray="4,3"/>
  <text x="350" y="88" text-anchor="end" font-size="8.5" fill="#f59e0b">+βV_sat</text>
  <text x="350" y="143" text-anchor="end" font-size="8.5" fill="#f59e0b">−βV_sat</text>
  <!-- Output square wave -->
  <polyline points="355,54 455,54 455,170 555,170 555,54 640,54" fill="none" stroke="#3b82f6" stroke-width="2.1"/>
  <text x="405" y="48" text-anchor="middle" font-size="9.5" fill="#3b82f6">vₒ (+V_sat)</text>
  <!-- Capacitor exponential waveform -->
  <path d="M 355 140 Q 405 100 455 84 Q 505 124 555 140 Q 605 100 640 89" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <text x="515" y="102" font-size="9.5" font-weight="600" fill="#10b981">v_C(t)</text>
  <text x="500" y="203" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">T = 2RC·ln[(1+β)/(1−β)]</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Inverting Schmitt trigger hysteresis transfer curve and op-amp astable multivibrator output/capacitor waveforms.</figcaption>
</figure>

#### Worked Problem 2.1 — RC Phase-Shift Oscillator Design

**Problem:** Design an op-amp RC phase-shift oscillator for \(f_o = 1\text{ kHz}\) using \(C = 0.01\text{ }\mu\text{F}\) and \(R_1 = 10\text{ k}\Omega\).

- \(R = \dfrac{1}{2\pi f_o C \sqrt{6}} = \dfrac{1}{2\pi(1000)(0.01\times 10^{-6})(2.4495)} = \mathbf{6.50\text{ k}\Omega}\).
- Feedback resistor for sustained oscillations: \(R_f \ge 29 R_1 = 29 \times 10\text{ k}\Omega = \mathbf{290\text{ k}\Omega}\) (use \(330\text{ k}\Omega\) or a pot).

---

### Module 3 Notes — Active Filters, DACs & ADCs

#### Active Filters (1st & 2nd Order Butterworth)

- **1st-order LPF / HPF:** Cutoff \(f_c = \frac{1}{2\pi RC}\), passband gain \(A_F = 1 + \frac{R_f}{R_1}\), roll-off \(\pm 20\text{ dB/decade}\).
- **2nd-order Sallen–Key Butterworth LPF / HPF:** Roll-off \(\pm 40\text{ dB/decade}\). For equal components \(R_1=R_2=R,\; C_1=C_2=C\), Butterworth maximally flat response (\(Q = 0.7071\)) requires exact passband gain \(A_F = 3 - \frac{1}{Q} = \mathbf{1.586}\) (so \(R_f = 0.586\,R_1\)).
- **Band-Pass Filter (BPF):** Cascaded HPF + LPF (wideband, \(Q < 10\)) or single op-amp multiple-feedback (narrowband, \(Q > 10\)); center frequency \(f_0 = \sqrt{f_L f_H}\), bandwidth \(BW = f_H - f_L = f_0 / Q\).
- **Band-Reject (Notch) Filter:** Parallel combination of LPF + HPF (or Twin-T active notch network) rejecting a narrow band (e.g., 50 Hz mains hum).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr505c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left: 2nd-order Sallen-Key LPF -->
  <text x="175" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">2nd-Order Sallen–Key LPF</text>
  <text x="18" y="114" font-size="9.5" fill="currentColor">V_in</text>
  <line x1="40" y1="110" x2="55" y2="110" stroke="currentColor" stroke-width="1.4"/>
  <rect x="55" y="102" width="28" height="16" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.3"/><text x="69" y="96" text-anchor="middle" font-size="9" fill="#f59e0b">R</text>
  <line x1="83" y1="110" x2="115" y2="110" stroke="currentColor" stroke-width="1.4"/>
  <rect x="115" y="102" width="28" height="16" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.3"/><text x="129" y="96" text-anchor="middle" font-size="9" fill="#f59e0b">R</text>
  <line x1="143" y1="110" x2="180" y2="110" stroke="currentColor" stroke-width="1.4"/>
  <!-- Shunt C2 -->
  <line x1="162" y1="110" x2="162" y2="138" stroke="currentColor" stroke-width="1.3"/>
  <line x1="152" y1="138" x2="172" y2="138" stroke="#10b981" stroke-width="1.9"/>
  <line x1="152" y1="145" x2="172" y2="145" stroke="#10b981" stroke-width="1.9"/>
  <line x1="162" y1="145" x2="162" y2="165" stroke="currentColor" stroke-width="1.3"/>
  <line x1="154" y1="165" x2="170" y2="165" stroke="currentColor" stroke-width="1.4"/>
  <text x="176" y="144" font-size="9" fill="#10b981">C</text>
  <!-- Op-amp -->
  <polygon points="180,96 180,148 232,122" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="187" y="114" font-size="10" fill="currentColor">+</text>
  <text x="187" y="137" font-size="10" fill="currentColor">−</text>
  <line x1="232" y1="122" x2="275" y2="122" stroke="currentColor" stroke-width="1.4"/>
  <text x="279" y="126" font-size="9.5" fill="currentColor">Vₒ</text>
  <!-- Bootstrap C1 -->
  <polyline points="99,110 99,55 170,55" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <line x1="170" y1="45" x2="170" y2="65" stroke="#10b981" stroke-width="2"/>
  <line x1="177" y1="45" x2="177" y2="65" stroke="#10b981" stroke-width="2"/>
  <text x="173" y="40" text-anchor="middle" font-size="9" fill="#10b981">C</text>
  <polyline points="177,55 256,55 256,122" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <!-- Gain resistors Rf/R1 -->
  <polyline points="180,134 190,134 190,170 218,170" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <rect x="218" y="164" width="24" height="12" fill="rgba(139,92,246,0.18)" stroke="#8b5cf6" stroke-width="1.2"/>
  <polyline points="242,170 256,170 256,122" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <text x="230" y="187" text-anchor="middle" font-size="8.5" fill="#8b5cf6">R_f = 0.586 R₁</text>
  <text x="150" y="203" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">f꜀ = 1/(2πRC),  −40 dB/dec</text>
  <!-- Divider -->
  <line x1="312" y1="15" x2="312" y2="205" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- Right: Active Filter Bode Plot -->
  <text x="500" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Ideal &amp; Practical Magnitude Responses</text>
  <line x1="345" y1="170" x2="655" y2="170" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr505c)"/>
  <line x1="355" y1="185" x2="355" y2="38" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr505c)"/>
  <text x="658" y="174" font-size="10.5" fill="currentColor">f (log)</text>
  <text x="345" y="42" text-anchor="end" font-size="9.5" fill="currentColor">dB</text>
  <!-- LPF -->
  <path d="M 355 62 L 460 62 Q 495 62 515 95 L 575 168" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <text x="405" y="55" font-size="9.5" font-weight="600" fill="#3b82f6">LPF</text>
  <!-- HPF -->
  <path d="M 415 168 L 475 95 Q 495 62 530 62 L 640 62" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <text x="615" y="55" font-size="9.5" font-weight="600" fill="#10b981">HPF</text>
  <!-- BPF -->
  <path d="M 390 168 Q 455 75 495 75 Q 535 75 600 168" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="495" y="96" text-anchor="middle" font-size="9.5" font-weight="600" fill="#f59e0b">BPF</text>
  <!-- Notch -->
  <path d="M 355 76 L 462 76 L 495 160 L 528 76 L 640 76" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="3,2"/>
  <text x="495" y="185" text-anchor="middle" font-size="9.5" fill="#ef4444">Notch (f₀)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: 2nd-order Sallen–Key Butterworth LPF schematic and Bode magnitude responses for LPF, HPF, BPF, and Notch filters.</figcaption>
</figure>

#### D/A and A/D Converters

- **Binary-Weighted Resistor DAC:** Uses resistors \(R, 2R, 4R, \dots, 2^{n-1}R\); suffers from wide resistor spread for large \(n\).
- **R–2R Ladder DAC:** Uses only **two resistor values** (\(R\) and \(2R\)), easily fabricated monolithically; e.g., **DAC 0808** (8-bit current-output R–2R DAC).

| ADC Type | Comparators | Conversion Time (\(n\)-bit) | Speed | Accuracy / Notes |
|---|---|---|---|---|
| **Simultaneous (Flash)** | \(2^n - 1\) | 1 clock cycle | Fastest | Expensive; radar/video |
| **Counter-Type (Ramp)** | 1 | up to \(2^n\) cycles | Slow | Variable conversion time |
| **Successive Approx. (SAR)** | 1 | \(n\) clock cycles | Fast | Binary search; **ADC 0800** / 0808 |
| **Dual-Slope Integrating** | 1 | \(2^n + 1\) (fixed) | Slow | Best noise/hum rejection; **DVM** |
| **Sigma–Delta (\(\Sigma\Delta\))** | 1-bit + oversampling | High-latency | Audio/Low-freq | Ultra-high resolution (16–24 bit) |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr505d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Dual-Slope Integrating ADC Integrator Output Waveform</text>
  <line x1="65" y1="45" x2="615" y2="45" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr505d)"/>
  <line x1="75" y1="175" x2="75" y2="30" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr505d)"/>
  <text x="618" y="49" font-size="11" fill="currentColor">t</text>
  <text x="68" y="168" text-anchor="end" font-size="10" fill="currentColor">−V_int</text>
  <!-- Fixed T1 divider -->
  <line x1="315" y1="45" x2="315" y2="165" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3"/>
  <!-- Small Vin -->
  <polyline points="75,45 315,105 425,45" fill="none" stroke="#10b981" stroke-width="2.1"/>
  <text x="395" y="75" font-size="10" fill="#10b981">Small V_in (t₂a)</text>
  <!-- Large Vin -->
  <polyline points="75,45 315,155 545,45" fill="none" stroke="#3b82f6" stroke-width="2.3"/>
  <text x="485" y="110" font-size="10.5" font-weight="600" fill="#3b82f6">Large V_in (t₂b)</text>
  <text x="195" y="39" text-anchor="middle" font-size="10.5" font-weight="600" fill="#ef4444">Fixed Run-Up T₁ (integrate +V_in)</text>
  <text x="445" y="39" text-anchor="middle" font-size="10.5" font-weight="600" fill="#8b5cf6">De-integrate −V_ref (T₂ ∝ V_in)</text>
  <text x="315" y="180" text-anchor="middle" font-size="10" fill="currentColor">T₁ = 2ⁿ·T_clk</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.2: Dual-slope ADC waveform showing fixed run-up time T₁ and input-proportional de-integration time T₂ = T₁·(V_in / V_ref), independent of RC drift.</figcaption>
</figure>

#### Worked Problem 3.1 — Sallen–Key Butterworth LPF

**Problem:** Design a 2nd-order Sallen–Key Butterworth LPF with \(f_c = 1\text{ kHz}\) using \(C = 0.01\text{ }\mu\text{F}\).

- \(R = \dfrac{1}{2\pi f_c C} = \dfrac{1}{2\pi(1000)(0.01\times 10^{-6})} = \mathbf{15.92\text{ k}\Omega}\).
- Set \(R_1 = 10\text{ k}\Omega \implies R_f = 0.586 \times 10\text{ k}\Omega = \mathbf{5.86\text{ k}\Omega}\) (standard \(5.6\text{ k}\Omega\) or trim pot).

---

### Module 4 Notes — Phase-Locked Loop (PLL) & 555 Timer

#### PLL (NE 565) & VCO (NE 566)

A **PLL** is a closed-loop feedback system synchronizing an internal VCO frequency with an input signal frequency. It contains three blocks: **Phase Detector (multiplier)** → **Low-Pass Filter** → **Voltage-Controlled Oscillator (VCO)**.

- **Lock Range (\(f_L\)):** Range of frequencies over which the PLL maintains lock once captured.
- **Capture Range (\(f_C\)):** Narrower range of frequencies over which an unlocked PLL can acquire lock (\(f_C \le f_L\)).
- **IC NE 565 Formulas** (supply \(\pm V\)):
  $$f_o \approx \frac{1.2}{4 R_1 C_1} = \frac{0.3}{R_1 C_1}, \qquad f_L = \pm\frac{8 f_o}{V}, \qquad f_C = \pm\sqrt{\frac{f_L}{2\pi (3.6\times 10^3) C_2}}$$
- **Applications:** Frequency multiplier (insert \(\div N\) counter in feedback loop \(\implies f_{\text{out}} = N f_{\text{in}}\)), frequency translator, **AM demodulator** (synchronous detector), **FM demodulator** (VCO error voltage tracks frequency deviation directly), **FSK demodulator** (binary error voltage swings between two DC levels).

#### The 555 Timer

- Contains two comparators (thresholds \(\frac{1}{3}V_{CC}\) and \(\frac{2}{3}V_{CC}\) via internal triple \(5\text{ k}\Omega\) divider), an SR flip-flop, an inverting output buffer, and an open-collector discharge transistor.
- **Astable Multivibrator:** \(t_H = 0.693(R_A + R_B)C,\quad t_L = 0.693 R_B C,\quad f = \dfrac{1.44}{(R_A + 2R_B)C},\quad D = \dfrac{R_A + R_B}{R_A + 2R_B}\). *(Always \(> 50\%\); add a bypass diode across \(R_B\) to achieve \(D \le 50\%\).)*
- **Monostable Multivibrator (One-Shot):** \(t_p = 1.1\,R_A C\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr505e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left: PLL Block Diagram -->
  <text x="175" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">PLL Functional Block Diagram (NE 565)</text>
  <line x1="18" y1="84" x2="54" y2="84" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr505e)"/>
  <text x="18" y="76" font-size="9.5" fill="currentColor">f_in</text>
  <rect x="56" y="64" width="66" height="40" rx="5" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="89" y="81" text-anchor="middle" font-size="9.5" font-weight="600" fill="currentColor">Phase</text>
  <text x="89" y="94" text-anchor="middle" font-size="9.5" font-weight="600" fill="currentColor">Detector</text>
  <line x1="122" y1="84" x2="148" y2="84" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr505e)"/>
  <rect x="150" y="64" width="52" height="40" rx="5" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/>
  <text x="176" y="88" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">LPF</text>
  <line x1="202" y1="84" x2="228" y2="84" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr505e)"/>
  <rect x="230" y="64" width="52" height="40" rx="5" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="256" y="88" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">Amp</text>
  <line x1="282" y1="84" x2="318" y2="84" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr505e)"/>
  <text x="305" y="76" font-size="9" fill="#ef4444">V_err</text>
  <!-- Feedback VCO -->
  <polyline points="298,84 298,148 228,148" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr505e)"/>
  <rect x="156" y="128" width="70" height="40" rx="5" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="191" y="152" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">VCO</text>
  <polyline points="156,148 89,148 89,106" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr505e)"/>
  <text x="122" y="142" text-anchor="middle" font-size="9" fill="#8b5cf6">f_out</text>
  <text x="175" y="190" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">Add ÷N counter in feedback → f_out = N·f_in</text>
  <!-- Divider -->
  <line x1="336" y1="15" x2="336" y2="195" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- Right: 555 Astable Waveforms -->
  <text x="510" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">555 Timer Astable Waveforms</text>
  <line x1="365" y1="155" x2="655" y2="155" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr505e)"/>
  <line x1="375" y1="168" x2="375" y2="38" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr505e)"/>
  <line x1="375" y1="80" x2="645" y2="80" stroke="#f59e0b" stroke-width="1" stroke-dasharray="4,3"/>
  <line x1="375" y1="125" x2="645" y2="125" stroke="#f59e0b" stroke-width="1" stroke-dasharray="4,3"/>
  <text x="371" y="83" text-anchor="end" font-size="8.5" fill="#f59e0b">⅔V_CC</text>
  <text x="371" y="128" text-anchor="end" font-size="8.5" fill="#f59e0b">⅓V_CC</text>
  <!-- Output -->
  <polyline points="375,54 475,54 475,155 545,155 545,54 640,54" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <!-- Capacitor -->
  <path d="M 375 125 Q 425 94 475 80 Q 510 112 545 125 Q 595 94 640 81" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <text x="425" y="172" text-anchor="middle" font-size="9.5" fill="#3b82f6">t_H = 0.693(R_A+R_B)C</text>
  <text x="515" y="185" text-anchor="middle" font-size="9.5" fill="#10b981">t_L = 0.693·R_B·C</text>
  <text x="505" y="48" text-anchor="middle" font-size="9.5" fill="#3b82f6">Pin 3 (Out)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: Phase-Locked Loop (PLL) block diagram and NE555 astable multivibrator timing waveforms.</figcaption>
</figure>

#### Worked Problem 4.1 — 555 Timer Astable Design

**Problem:** For a 555 astable multivibrator with \(R_A = 4.7\text{ k}\Omega,\; R_B = 10\text{ k}\Omega,\; C = 0.01\text{ }\mu\text{F}\), find \(t_H\), \(t_L\), frequency \(f\), and duty cycle \(D\).

- \(t_H = 0.693(4.7 + 10)\times 10^3 \times 0.01\times 10^{-6} = \mathbf{101.87\text{ }\mu\text{s}}\).
- \(t_L = 0.693(10\times 10^3)(0.01\times 10^{-6}) = \mathbf{69.30\text{ }\mu\text{s}}\).
- \(f = \dfrac{1}{101.87 + 69.30\text{ }\mu\text{s}} = \mathbf{5.84\text{ kHz}}\).
- \(D = \dfrac{101.87}{171.17}\times 100\% = \mathbf{59.51\%}\).

---

### Module 5 Notes — Instrumentation Amp, LM 380 & Voltage Regulators

- **Instrumentation Amplifier (3-Op-Amp):** Exact gain \(A_v = \left(1 + \frac{2R_1}{R_G}\right)\frac{R_3}{R_2}\). Provides ultra-high input impedance, high CMRR (>100 dB), and single-resistor (\(R_G\)) gain tuning for weak differential transducer signals (strain gauges, thermocouples).
- **LM 380 Audio Power Amplifier:** Fixed internal voltage gain of **50 (34 dB)**, delivers up to 2.5 W into an 8 \(\Omega\) speaker (supply 10–22 V), quiescent output automatically biased at \(V_s/2\). Used in portable radios, TV audio, and **two-way intercom systems** (using DPDT talk/listen switch + input step-up transformer).
- **Series Op-Amp Regulator:** Op-amp compares feedback fraction of \(V_o\) to a Zener reference \(V_Z\), driving an NPN series pass transistor: \(V_o = \left(1 + \frac{R_1}{R_2}\right)V_Z\).
- **LM 723 General-Purpose IC Regulator:** Internal temperature-compensated reference (\(V_{\text{ref}} \approx 7.15\text{ V}\)), error amplifier, series pass transistor (150 mA, expandable with external transistor), and current-limiting transistor.
  - *Low-voltage (2–7 V):* \(V_o = V_{\text{ref}}\dfrac{R_2}{R_1 + R_2}\).
  - *High-voltage (7–37 V):* \(V_o = V_{\text{ref}}\dfrac{R_1 + R_2}{R_2}\).
- **78XX / 79XX Fixed Regulators:** Three-terminal fixed positive (`7805` → +5 V, `7812` → +12 V) and negative (`7905`, `7912`) regulators with built-in thermal shutdown and short-circuit protection.
- **Switching Regulator (SMPS):** Replaces the linear pass transistor operating in its dissipative active region with a high-frequency switch (PWM), achieving **80–95% efficiency** (vs. 30–60% for linear regulators) at smaller size/weight.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 640 195" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="20" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">LM 723 Low-Voltage Regulator Schematic (2 V – 7 V)</text>
  <!-- IC box -->
  <rect x="195" y="42" width="230" height="122" rx="6" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="310" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">IC LM 723</text>
  <!-- Internal blocks -->
  <rect x="215" y="72" width="68" height="28" rx="4" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="249" y="90" text-anchor="middle" font-size="9" fill="currentColor">V_ref (7.15V)</text>
  <polygon points="315,74 315,120 356,97" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.4"/>
  <text x="322" y="92" font-size="9" fill="currentColor">+</text>
  <text x="322" y="112" font-size="9" fill="currentColor">−</text>
  <rect x="372" y="78" width="38" height="36" rx="4" fill="rgba(139,92,246,0.18)" stroke="#8b5cf6" stroke-width="1.3"/>
  <text x="391" y="100" text-anchor="middle" font-size="9" fill="currentColor">Q₁</text>
  <line x1="356" y1="97" x2="372" y2="97" stroke="currentColor" stroke-width="1.3"/>
  <!-- External connections -->
  <line x1="70" y1="68" x2="195" y2="68" stroke="currentColor" stroke-width="1.5"/>
  <text x="64" y="72" text-anchor="end" font-size="10" fill="#ef4444">+V_in</text>
  <text x="188" y="64" text-anchor="end" font-size="8.5" fill="currentColor">11,12</text>
  <!-- R1, R2 divider on left from Pin 6 (Vref) -->
  <line x1="215" y1="86" x2="132" y2="86" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="189" y="82" text-anchor="end" font-size="8.5" fill="currentColor">6</text>
  <line x1="132" y1="86" x2="132" y2="100" stroke="currentColor" stroke-width="1.4"/>
  <rect x="123" y="100" width="18" height="22" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="116" y="114" text-anchor="end" font-size="9" fill="#f59e0b">R₁</text>
  <line x1="132" y1="122" x2="132" y2="136" stroke="currentColor" stroke-width="1.4"/>
  <rect x="123" y="136" width="18" height="22" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="116" y="150" text-anchor="end" font-size="9" fill="#f59e0b">R₂</text>
  <line x1="132" y1="158" x2="132" y2="174" stroke="currentColor" stroke-width="1.4"/>
  <line x1="122" y1="174" x2="142" y2="174" stroke="currentColor" stroke-width="1.5"/>
  <!-- Midpoint to Pin 5 (NI) -->
  <polyline points="132,128 315,128 315,87" fill="none" stroke="none"/>
  <polyline points="132,129 295,129 295,88 315,88" fill="none" stroke="#10b981" stroke-width="1.3"/>
  <!-- Output Pin 10 with Rsc to Vout -->
  <line x1="410" y1="96" x2="468" y2="96" stroke="currentColor" stroke-width="1.5"/>
  <text x="432" y="90" font-size="8.5" fill="currentColor">10</text>
  <rect x="468" y="88" width="38" height="16" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="1.3"/>
  <text x="487" y="82" text-anchor="middle" font-size="9" fill="#ef4444">R_sc</text>
  <line x1="506" y1="96" x2="575" y2="96" stroke="currentColor" stroke-width="1.5"/>
  <text x="580" y="100" font-size="10.5" font-weight="600" fill="#10b981">Vₒ</text>
  <!-- Load RL -->
  <line x1="550" y1="96" x2="550" y2="116" stroke="currentColor" stroke-width="1.4"/>
  <rect x="541" y="116" width="18" height="32" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="1.3"/>
  <line x1="550" y1="148" x2="550" y2="174" stroke="currentColor" stroke-width="1.4"/>
  <line x1="540" y1="174" x2="560" y2="174" stroke="currentColor" stroke-width="1.5"/>
  <text x="565" y="136" font-size="9" fill="currentColor">R_L</text>
  <!-- Feedback R3 from Vout to Inv Pin 4 -->
  <polyline points="526,96 526,154 305,154 305,108 315,108" fill="none" stroke="#8b5cf6" stroke-width="1.3"/>
  <text x="320" y="186" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">Vₒ = V_ref · R₂ / (R₁ + R₂)     |     I_limit ≈ 0.65 / R_sc</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: General-purpose IC LM 723 configured as a low-voltage regulated power supply (2 V – 7 V).</figcaption>
</figure>

#### Worked Problem 5.1 — LM 723 Low-Voltage Regulator

**Problem:** Design an LM 723 regulator for \(V_o = 5\text{ V}\) with current limit \(I_{\text{limit}} = 100\text{ mA}\) (\(V_{\text{ref}} = 7.15\text{ V}\), \(R_1 + R_2 \approx 10\text{ k}\Omega\)).

- **Current-sensing resistor:** \(R_{sc} = \frac{0.65}{0.100} = \mathbf{6.5\text{ }\Omega}\) (use \(6.8\text{ }\Omega\)).
- **Divider:** \(\frac{R_2}{R_1 + R_2} = \frac{5}{7.15} = 0.6993\). Choosing \(R_1 + R_2 = 10\text{ k}\Omega \implies R_2 = \mathbf{6.99\text{ k}\Omega}\) (\(6.8\text{ k}\Omega\)), \(R_1 = \mathbf{3.01\text{ k}\Omega}\) (\(3.0\text{ k}\Omega\)).

---

## Practice Problems

1. *(Module 1)* An inverting op-amp has \(R_1 = 10\text{ k}\Omega,\; R_f = 100\text{ k}\Omega\). Find its voltage gain and the optimal offset-minimizing resistor \(R_{\text{comp}}\).
   **Answer:** \(A_v = -10\); \(R_{\text{comp}} = 10 \parallel 100 = \mathbf{9.09\text{ k}\Omega}\).
2. *(Module 2)* An op-amp Schmitt trigger uses \(R_1 = 1\text{ k}\Omega,\; R_2 = 9\text{ k}\Omega\), and \(V_{\text{sat}} = \pm 12\text{ V}\). Find UTP, LTP, and hysteresis width.
   **Answer:** \(\text{UTP} = +1.2\text{ V},\; \text{LTP} = -1.2\text{ V},\; V_H = 2.4\text{ V}\).
3. *(Module 3)* Find the step size (resolution) and full-scale output of an 8-bit DAC with \(V_{\text{ref}} = 5.12\text{ V}\).
   **Answer:** Resolution = \(20\text{ mV/LSB}\); \(V_{\text{FS}} = 5.10\text{ V}\).
4. *(Module 4)* Calculate the pulse width of a 555 monostable multivibrator with \(R_A = 100\text{ k}\Omega,\; C = 10\text{ }\mu\text{F}\).
   **Answer:** \(t_p = 1.1\text{ s}\).
5. *(Module 5)* A 3-op-amp instrumentation amplifier has \(R_1 = 25\text{ k}\Omega,\; R_2 = R_3 = 10\text{ k}\Omega\), and \(R_G = 1\text{ k}\Omega\). Compute the differential gain \(A_v\).
   **Answer:** \(A_v = \left(1 + \frac{50}{1}\right)(1) = \mathbf{51}\).
