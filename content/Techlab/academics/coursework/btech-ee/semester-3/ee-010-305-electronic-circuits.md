---
title: "EE 010 305 — Electronic Circuits"
linkTitle: "Electronic Circuits"
weight: 50
description: "MGU B.Tech EE (2010 Scheme) · Semester 3 · EE 010 305 — Electronic Circuits (4 credits)."
tags: ["B.Tech EE", "Semester 3", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 305`
- **Semester:** Semester 3
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 9–10)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To impart sound knowledge and basic concepts of electronic circuits and applications to students.
- To develop the student's ability to design and analyse practical circuits.

---

### Module 1 — (14 hrs)

*Syllabus Coverage:* Wave shaping: Clipping and Clamping circuits using diodes – RC differentiating and Integrating Circuits. Transistor Biasing – Operating Point – Operating point instability – thermal runaway – bias stability – Stability factor – stabilization techniques – Fixed bias – Collector to Base bias – Emitter bias – Voltage divider bias – Stability against variation in \(I_{CO}\). FET: Principle of operation and characteristics of JFET and MOSFET – biasing of JFET – self bias – FET amplifier. UJT: Principle of operation and characteristics.

#### 1.1 Wave Shaping: Diode Clippers, Clampers & RC Circuits

- **Clippers (Limiters):** Remove portions of a waveform above/below a reference threshold \(V_R\) using diodes (series or shunt, biased positive/negative/dual).
- **Clampers (DC Restorers):** Shift the entire waveform up (positive clamper) or down (negative clamper) without distorting its shape, using a capacitor \(C\) and diode \(D\) with discharge time constant \(R_L C \gg T\).
- **RC High-Pass (Differentiator):** Requires \(\tau = RC \ll T\) (typically \(RC \le 0.01 T\)). Converts a square wave into sharp positive/negative spikes: \(v_o(t) \approx RC\frac{dv_i}{dt}\).
- **RC Low-Pass (Integrator):** Requires \(\tau = RC \gg T\) (typically \(RC \ge 10 T\)). Converts a square wave into a triangular ramp: \(v_o(t) \approx \frac{1}{RC}\int v_i\,dt\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 650 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="108" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">Positive Shunt Clipper (+V_R)</text><line x1="25" y1="95" x2="195" y2="95" stroke="currentColor" stroke-width="1"/><path d="M 32 95 Q 52 30 72 95 Q 92 160 112 95 Q 132 30 152 95 Q 172 160 192 95" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3" opacity="0.65"/><line x1="25" y1="68" x2="195" y2="68" stroke="#ef4444" stroke-width="1" stroke-dasharray="4,2"/><text x="197" y="71" font-size="9" fill="#ef4444">V_R</text><path d="M 32 95 Q 40 70 46 68 L 58 68 Q 64 70 72 95 Q 92 160 112 95 Q 120 70 126 68 L 138 68 Q 144 70 152 95 Q 172 160 192 95" fill="none" stroke="#3b82f6" stroke-width="2.2"/><text x="108" y="172" text-anchor="middle" font-size="9.5" fill="currentColor">Clips peaks above +V_R</text><line x1="218" y1="15" x2="218" y2="175" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="328" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">RC Differentiator (RC ≪ T)</text><line x1="238" y1="95" x2="418" y2="95" stroke="currentColor" stroke-width="1"/><polyline points="246,95 246,68 296,68 296,122 346,122 346,68 396,68 396,95" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3" opacity="0.6"/><path d="M 246 95 L 246 38 Q 258 92 296 95 L 296 152 Q 308 98 346 95 L 346 38 Q 358 92 396 95" fill="none" stroke="#10b981" stroke-width="2.2"/><text x="328" y="172" text-anchor="middle" font-size="9.5" fill="currentColor">Spikes at edges: v_o ≈ RC·dv_i/dt</text><line x1="436" y1="15" x2="436" y2="175" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="542" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f59e0b">RC Integrator (RC ≫ T)</text><line x1="454" y1="95" x2="634" y2="95" stroke="currentColor" stroke-width="1"/><polyline points="462,95 462,62 512,62 512,128 562,128 562,62 612,62 612,95" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3" opacity="0.6"/><polyline points="462,120 512,70 562,120 612,70" fill="none" stroke="#f59e0b" stroke-width="2.2"/><text x="542" y="172" text-anchor="middle" font-size="9.5" fill="currentColor">Triangular ramp: v_o ≈ (1/RC)∫v_i dt</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 1.1: Wave-shaping outputs (solid color) overlaid on input waveforms (dashed): biased shunt clipper, RC differentiator, and RC integrator.</figcaption></figure>

#### 1.2 BJT Biasing, Stability Factor & Thermal Runaway

To amplify without clipping, the quiescent **operating point (Q-point: \(I_{CQ}, V_{CEQ}\))** is fixed in the center of the active region along the DC load line:
$$V_{CE} = V_{CC} - I_C(R_C + R_E)$$
Because \(I_C = \beta I_B + (1+\beta)I_{CO}\) and \(I_{CO}\) doubles roughly every \(10^\circ\text{C}\), rising temperature causes **thermal runaway** unless prevented by bias stabilization (condition against thermal runaway: \(\frac{\partial P_C}{\partial T_J} < \frac{1}{\theta_{JA}}\), achieved in practice when \(V_{CE} \le \frac{1}{2}V_{CC}\)).

**Stability Factor against leakage current \(I_{CO}\):** \(S = \dfrac{\partial I_C}{\partial I_{CO}} = \dfrac{1 + \beta}{1 - \beta\frac{\partial I_B}{\partial I_C}}\) (ideal minimum is \(S = 1\)).

| Bias Circuit | Key Design Formula | Stability Factor \(S = \partial I_C/\partial I_{CO}\) | Remarks |
|---|---|---|---|
| **Fixed Bias** | \(I_B = \frac{V_{CC} - V_{BE}}{R_B}\) | \(S = 1 + \beta\) *(worst)* | No feedback; highly unstable |
| **Collector-to-Base Bias** | \(I_B = \frac{V_{CC} - V_{BE}}{R_B + (1+\beta)R_C}\) | \(S = \dfrac{1+\beta}{1 + \beta\frac{R_C}{R_C+R_B}}\) | Negative DC feedback; lowers \(A_v\) slightly |
| **Emitter Bias** | \(I_E = \frac{V_{EE} - V_{BE}}{R_E + R_B/(1+\beta)}\) | \(S = \dfrac{1+\beta}{1 + \beta\frac{R_E}{R_E+R_B}}\) | Dual supply needed |
| **Voltage Divider (Self) Bias** | \(V_{TH} = V_{CC}\frac{R_2}{R_1+R_2},\; R_{TH} = R_1\parallel R_2\) | \(S = (1+\beta)\dfrac{1 + R_{TH}/R_E}{1+\beta + R_{TH}/R_E}\) | **Best & most widely used**; keep \(R_{TH} \ll \beta R_E\) |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 650 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ecB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs><text x="145" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">Voltage-Divider Bias (CE)</text><line x1="100" y1="34" x2="215" y2="34" stroke="#ef4444" stroke-width="2"/><text x="158" y="29" text-anchor="middle" font-size="10" fill="#ef4444">+V_CC</text><line x1="100" y1="34" x2="100" y2="62" stroke="currentColor" stroke-width="1.5"/><rect x="92" y="62" width="16" height="32" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="86" y="82" text-anchor="end" font-size="10" fill="currentColor">R₁</text><line x1="100" y1="94" x2="100" y2="128" stroke="currentColor" stroke-width="1.5"/><rect x="92" y="128" width="16" height="32" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="86" y="148" text-anchor="end" font-size="10" fill="currentColor">R₂</text><line x1="100" y1="160" x2="100" y2="195" stroke="currentColor" stroke-width="1.5"/><line x1="190" y1="34" x2="190" y2="54" stroke="currentColor" stroke-width="1.5"/><rect x="182" y="54" width="16" height="32" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="204" y="74" font-size="10" fill="currentColor">R_C</text><line x1="190" y1="86" x2="190" y2="100" stroke="currentColor" stroke-width="1.5"/><circle cx="176" cy="112" r="19" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="1.7"/><line x1="168" y1="99" x2="168" y2="125" stroke="currentColor" stroke-width="2.2"/><line x1="100" y1="112" x2="168" y2="112" stroke="currentColor" stroke-width="1.5"/><line x1="168" y1="106" x2="190" y2="96" stroke="currentColor" stroke-width="1.5"/><line x1="168" y1="118" x2="190" y2="128" stroke="currentColor" stroke-width="1.5"/><polygon points="189,127 181,128 184,121" fill="currentColor"/><line x1="190" y1="128" x2="190" y2="146" stroke="currentColor" stroke-width="1.5"/><rect x="182" y="146" width="16" height="32" fill="none" stroke="#10b981" stroke-width="1.6"/><text x="204" y="166" font-size="10" fill="#10b981">R_E</text><line x1="190" y1="178" x2="190" y2="195" stroke="currentColor" stroke-width="1.5"/><line x1="78" y1="195" x2="215" y2="195" stroke="currentColor" stroke-width="2"/><text x="145" y="213" text-anchor="middle" font-size="9.5" fill="currentColor">Bypass C_E across R_E preserves AC gain</text><line x1="275" y1="18" x2="275" y2="215" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="465" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#ef4444">Output Characteristics &amp; DC Load Line</text><line x1="330" y1="185" x2="600" y2="185" stroke="currentColor" stroke-width="1.3" marker-end="url(#ecB)"/><line x1="330" y1="185" x2="330" y2="38" stroke="currentColor" stroke-width="1.3" marker-end="url(#ecB)"/><text x="580" y="203" font-size="10.5" fill="currentColor">V_CE (V)</text><text x="322" y="45" text-anchor="end" font-size="10.5" fill="currentColor">I_C</text><path d="M 330 185 Q 345 64 365 62 L 580 62" fill="none" stroke="#3b82f6" stroke-width="1.3" opacity="0.65"/><path d="M 330 185 Q 345 96 365 94 L 580 94" fill="none" stroke="#3b82f6" stroke-width="1.3" opacity="0.65"/><path d="M 330 185 Q 345 126 365 124 L 580 124" fill="none" stroke="#3b82f6" stroke-width="1.5"/><path d="M 330 185 Q 345 154 365 152 L 580 152" fill="none" stroke="#3b82f6" stroke-width="1.3" opacity="0.65"/><line x1="330" y1="54" x2="555" y2="185" stroke="#ef4444" stroke-width="2.2"/><text x="324" y="59" text-anchor="end" font-size="9.5" fill="#ef4444">V_CC/(R_C+R_E)</text><text x="555" y="198" text-anchor="middle" font-size="9.5" fill="#ef4444">V_CC</text><circle cx="450" cy="124" r="5" fill="#10b981"/><text x="462" y="118" font-size="11" font-weight="700" fill="#10b981">Q (V_CEQ, I_CQ)</text><line x1="450" y1="124" x2="450" y2="185" stroke="#10b981" stroke-width="1" stroke-dasharray="3,3"/><line x1="330" y1="124" x2="450" y2="124" stroke="#10b981" stroke-width="1" stroke-dasharray="3,3"/><text x="450" y="177" text-anchor="middle" font-size="9" fill="#10b981">V_CEQ ≈ V_CC/2</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 1.2: BJT voltage-divider biasing circuit and its DC load line intersecting the active-region I_B curve at the centered Q-point.</figcaption></figure>

#### 1.3 FET (JFET & MOSFET) and UJT

- **JFET** (voltage-controlled, high \(R_{\text{in}}\), depletion-only): Drain current obeys **Shockley's equation**:
  $$I_D = I_{DSS}\left(1 - \frac{V_{GS}}{V_P}\right)^2, \qquad g_m = g_{m0}\left(1 - \frac{V_{GS}}{V_P}\right), \quad g_{m0} = \frac{2I_{DSS}}{|V_P|}$$
  Self-bias uses source resistor \(R_S\) so \(V_{GS} = -I_D R_S\). Common-Source amplifier voltage gain: \(A_v = -g_m (r_d \parallel R_D \parallel R_L)\).
- **MOSFET:** Insulated \(\text{SiO}_2\) gate yields \(R_{\text{in}} \sim 10^{12}\text{–}10^{14}\,\Omega\). Exists in **Depletion-type (D-MOSFET)** and **Enhancement-type (E-MOSFET)** (\(I_D = k(V_{GS} - V_T)^2\)).
- **UJT (Unijunction Transistor):** Single PN junction on a silicon bar with two base contacts (`B1`, `B2`) and emitter (`E`). **Intrinsic stand-off ratio** \(\eta = \dfrac{R_{B1}}{R_{B1} + R_{B2}}\) (`0.5–0.8`). Fires at **peak point voltage** \(V_P = \eta V_{BB} + V_D\), then enters a **negative resistance region** down to valley point \((V_V, I_V)\) — ideal for SCR triggering and relaxation oscillators!

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ujtA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs><text x="140" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#8b5cf6">UJT Equivalent Circuit</text><line x1="185" y1="42" x2="185" y2="62" stroke="currentColor" stroke-width="1.6"/><text x="195" y="48" font-size="10.5" fill="currentColor">B₂ (+V_BB)</text><rect x="176" y="62" width="18" height="32" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="200" y="82" font-size="10" fill="currentColor">R_B2</text><line x1="185" y1="94" x2="185" y2="120" stroke="currentColor" stroke-width="1.6"/><circle cx="185" cy="108" r="3" fill="#ef4444"/><rect x="176" y="120" width="18" height="32" fill="none" stroke="#10b981" stroke-width="1.6"/><line x1="172" y1="146" x2="198" y2="126" stroke="#10b981" stroke-width="1.3"/><text x="201" y="140" font-size="10" fill="#10b981">R_B1 (var.)</text><line x1="185" y1="152" x2="185" y2="174" stroke="currentColor" stroke-width="1.6"/><text x="195" y="176" font-size="10.5" fill="currentColor">B₁ (GND)</text><line x1="78" y1="108" x2="118" y2="108" stroke="currentColor" stroke-width="1.6"/><text x="64" y="112" font-size="11" font-weight="700" fill="#3b82f6">E</text><polygon points="118,98 118,118 136,108" fill="#3b82f6"/><line x1="136" y1="98" x2="136" y2="118" stroke="#3b82f6" stroke-width="2"/><line x1="136" y1="108" x2="185" y2="108" stroke="currentColor" stroke-width="1.6"/><text x="128" y="92" text-anchor="middle" font-size="9.5" fill="#3b82f6">D (V_D ≈ 0.7V)</text><text x="140" y="195" text-anchor="middle" font-size="10" fill="currentColor">V_P = η·V_BB + V_D</text><line x1="275" y1="18" x2="275" y2="190" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="445" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#ef4444">V_E – I_E Characteristic</text><line x1="330" y1="168" x2="568" y2="168" stroke="currentColor" stroke-width="1.3" marker-end="url(#ujtA)"/><line x1="330" y1="168" x2="330" y2="38" stroke="currentColor" stroke-width="1.3" marker-end="url(#ujtA)"/><text x="556" y="184" font-size="10.5" fill="currentColor">I_E</text><text x="322" y="45" text-anchor="end" font-size="10.5" fill="currentColor">V_E</text><path d="M 330 168 L 352 62 C 378 86, 420 132, 462 132 C 505 132, 535 120, 558 104" fill="none" stroke="#ef4444" stroke-width="2.4"/><circle cx="352" cy="62" r="4" fill="#3b82f6"/><text x="358" y="57" font-size="10" font-weight="700" fill="#3b82f6">Peak (I_P, V_P)</text><circle cx="462" cy="132" r="4" fill="#10b981"/><text x="462" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#10b981">Valley (I_V, V_V)</text><text x="415" y="92" font-size="9.5" fill="#f59e0b" font-weight="600">Negative</text><text x="415" y="104" font-size="9.5" fill="#f59e0b" font-weight="600">Resistance</text><text x="530" y="96" font-size="9.5" fill="currentColor">Sat.</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 1.3: UJT internal equivalent circuit and emitter V_E–I_E curve highlighting the negative resistance region between peak and valley points.</figcaption></figure>

#### Worked Example — Module 1

**Example 1.1 (Voltage-Divider Bias Design):** A silicon BJT (\(\beta = 100,\; V_{BE} = 0.7\text{ V}\)) uses voltage-divider bias with \(V_{CC} = 12\text{ V},\; R_1 = 40\text{ k}\Omega,\; R_2 = 10\text{ k}\Omega,\; R_C = 2.2\text{ k}\Omega,\; R_E = 1\text{ k}\Omega\). Find \(I_{CQ}\), \(V_{CEQ}\), and stability factor \(S\).
- **Step-by-step:**
  1. Thevenin base equivalent: \(V_{TH} = 12 \times \frac{10}{40+10} = 2.4\text{ V}\); \(R_{TH} = 40 \parallel 10 = 8\text{ k}\Omega\).
  2. Base current: \(I_B = \dfrac{V_{TH} - V_{BE}}{R_{TH} + (1+\beta)R_E} = \dfrac{2.4 - 0.7}{8000 + 101(1000)} = \dfrac{1.7}{109{,}000} = 15.60\,\mu\text{A}\).
  3. Collector current: \(I_{CQ} = \beta I_B = 1.56\text{ mA}\); \(I_E = 101 I_B = 1.58\text{ mA}\).
  4. Collector-emitter voltage: \(V_{CEQ} = 12 - 1.56(2.2) - 1.58(1.0) = 12 - 3.43 - 1.58 = 6.99\text{ V}\).
  5. Stability factor: \(S = (1+100)\dfrac{1 + 8}{101 + 8} = 101 \times \dfrac{9}{109} = 8.34\) *(compare with fixed bias \(S = 101\)!)*.
- **Answer:** \(I_{CQ} = 1.56\text{ mA},\; V_{CEQ} = 6.99\text{ V},\; S = 8.34\).

---

### Module 2 — (12 hrs)

*Syllabus Coverage:* Small Signal Analysis: \(h\)-parameter equivalent circuit of a BJT – comparison of CB, CE, and CC configurations – Determination of \(h\)-parameters from static characteristics – current and voltage gains, input impedance and output admittance of a basic amplifier in \(h\)-parameters. Multi-stage Amplifiers: RC coupling – Frequency response characteristics – bandwidth – cascading of amplifiers – gain and bandwidth.

#### 2.1 Hybrid (\(h\)-Parameter) Model & Amplifier Equations

$$\begin{bmatrix} v_i \\ i_o \end{bmatrix} = \begin{bmatrix} h_i & h_r \\ h_f & h_o \end{bmatrix} \begin{bmatrix} i_i \\ v_o \end{bmatrix}$$
- \(h_i\) (`input impedance`, output shorted); \(h_r\) (`reverse voltage ratio`, input open); \(h_f\) (`forward current gain`, output shorted); \(h_o\) (`output admittance`, input open). Determined graphically as slopes of input & output static characteristics around the Q-point.
- **Exact Formulas** (load \(R_L\), source resistance \(R_S\)):
  $$A_i = \frac{-h_f}{1 + h_o R_L}, \qquad R_i = h_i + h_r A_i R_L, \qquad A_v = \frac{A_i R_L}{R_i}, \qquad A_{vs} = A_v\frac{R_i}{R_i + R_S}, \qquad Y_o = h_o - \frac{h_f h_r}{h_i + R_S}$$

| Parameter | Common Base (CB) | Common Emitter (CE) | Common Collector (CC / Emitter Follower) |
|---|---|---|---|
| Input resistance \(R_i\) | Very low (\(\sim 20\text{–}50\,\Omega\)) | Medium (\(\sim 1\text{–}2\text{ k}\Omega\)) | Very high (\(\sim 100\text{–}500\text{ k}\Omega\)) |
| Output resistance \(R_o\) | Very high (\(\sim 1\text{ M}\Omega\)) | High (\(\sim 40\text{–}80\text{ k}\Omega\)) | Very low (\(\sim 20\text{–}100\,\Omega\)) |
| Current gain \(A_i\) | \(< 1\) (\(\approx 0.98\)) | High (\(\approx 50\text{–}200\)) | High (\(\approx 1 + \beta\)) |
| Voltage gain \(A_v\) | High (non-inverting) | High (**\(180^\circ\) phase shift**) | \(\approx 1\) (non-inverting) |
| Typical use | High-frequency / impedance matching | General voltage amplifier | Buffer / impedance matching |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 650 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="160" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">CE h-Parameter Model</text><line x1="25" y1="62" x2="68" y2="62" stroke="currentColor" stroke-width="1.5"/><text x="34" y="54" font-size="10" fill="currentColor">i_b →</text><rect x="68" y="52" width="38" height="20" fill="none" stroke="#3b82f6" stroke-width="1.6"/><text x="87" y="46" text-anchor="middle" font-size="10" fill="#3b82f6">h_ie</text><line x1="106" y1="62" x2="128" y2="62" stroke="currentColor" stroke-width="1.5"/><line x1="128" y1="62" x2="128" y2="80" stroke="currentColor" stroke-width="1.5"/><circle cx="128" cy="96" r="16" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.6"/><text x="128" y="94" text-anchor="middle" font-size="9" fill="#f59e0b">+</text><text x="128" y="106" text-anchor="middle" font-size="10" fill="#f59e0b">−</text><text x="108" y="100" text-anchor="end" font-size="9" fill="#f59e0b">h_re v_ce</text><line x1="128" y1="112" x2="128" y2="140" stroke="currentColor" stroke-width="1.5"/><line x1="25" y1="140" x2="128" y2="140" stroke="currentColor" stroke-width="1.5"/><line x1="175" y1="62" x2="290" y2="62" stroke="currentColor" stroke-width="1.5"/><line x1="175" y1="140" x2="290" y2="140" stroke="currentColor" stroke-width="1.5"/><line x1="185" y1="62" x2="185" y2="80" stroke="currentColor" stroke-width="1.5"/><polygon points="185,80 169,96 185,112 201,96" fill="rgba(239,68,68,0.1)" stroke="#ef4444" stroke-width="1.6"/><text x="185" y="100" text-anchor="middle" font-size="12" fill="#ef4444">↓</text><text x="205" y="100" font-size="9" fill="#ef4444">h_fe i_b</text><line x1="185" y1="112" x2="185" y2="140" stroke="currentColor" stroke-width="1.5"/><line x1="252" y1="62" x2="252" y2="82" stroke="currentColor" stroke-width="1.5"/><rect x="242" y="82" width="20" height="36" fill="none" stroke="#10b981" stroke-width="1.6"/><text x="267" y="104" font-size="9" fill="#10b981">1/h_oe</text><line x1="252" y1="118" x2="252" y2="140" stroke="currentColor" stroke-width="1.5"/><text x="160" y="164" text-anchor="middle" font-size="10" fill="currentColor">E (common terminal)</text><line x1="316" y1="15" x2="316" y2="175" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="485" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">RC-Coupled Frequency Response</text><line x1="350" y1="152" x2="625" y2="152" stroke="currentColor" stroke-width="1.2"/><line x1="350" y1="152" x2="350" y2="36" stroke="currentColor" stroke-width="1.2"/><line x1="350" y1="78" x2="600" y2="78" stroke="#ef4444" stroke-width="1" stroke-dasharray="4,3"/><text x="345" y="59" text-anchor="end" font-size="9.5" fill="#10b981">A_vm</text><text x="345" y="82" text-anchor="end" font-size="9" fill="#ef4444">0.707 A_vm</text><path d="M 362 150 Q 388 60 420 56 L 542 56 Q 574 60 606 150" fill="none" stroke="#10b981" stroke-width="2.4"/><line x1="395" y1="78" x2="395" y2="152" stroke="#3b82f6" stroke-width="1" stroke-dasharray="3,3"/><line x1="569" y1="78" x2="569" y2="152" stroke="#3b82f6" stroke-width="1" stroke-dasharray="3,3"/><text x="395" y="166" text-anchor="middle" font-size="10" fill="#3b82f6">f_L</text><text x="569" y="166" text-anchor="middle" font-size="10" fill="#3b82f6">f_H</text><text x="482" y="102" text-anchor="middle" font-size="10" font-weight="600" fill="#3b82f6">← BW = f_H − f_L →</text><text x="482" y="128" text-anchor="middle" font-size="9" fill="currentColor">(−3 dB bandwidth)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 2.1: Exact CE h-parameter equivalent circuit (left) and RC-coupled amplifier frequency response defining midband gain and −3 dB bandwidth (right).</figcaption></figure>

#### 2.2 Multi-Stage RC-Coupled Amplifiers & Bandwidth Shrinkage

- Overall midband gain of \(n\) cascaded stages: \(A_v = A_{v1} A_{v2} \cdots A_{vn}\) (in dB: \(A_{\text{dB}} = \sum A_{vk,\text{dB}}\)).
- Coupling & bypass capacitors govern **low-frequency roll-off** (\(f_L\)); internal junction & stray capacitances (plus Miller effect) govern **high-frequency roll-off** (\(f_H\)).
- For \(n\) **identical** non-interacting stages:
  $$f_{H,n} = f_H\sqrt{2^{1/n} - 1}, \qquad f_{L,n} = \frac{f_L}{\sqrt{2^{1/n} - 1}}$$
  Cascading *increases gain* but **narrows bandwidth**!

#### Worked Example — Module 2

**Example 2.1:** A CE amplifier has \(h_{ie} = 1\text{ k}\Omega,\; h_{re} = 2.5\times 10^{-4},\; h_{fe} = 50,\; h_{oe} = 25\,\mu\text{S}\), and \(R_L = 5\text{ k}\Omega\). Find \(A_i,\; R_i,\; A_v\).
- \(A_i = \dfrac{-50}{1 + 25\times 10^{-6}\times 5000} = \dfrac{-50}{1.125} = -44.44\).
- \(R_i = 1000 + (2.5\times 10^{-4})(-44.44)(5000) = 1000 - 55.55 = 944.45\,\Omega\).
- \(A_v = \dfrac{-44.44 \times 5000}{944.45} = -235.27\).
- **Answer:** \(A_i = -44.44,\; R_i = 944.5\,\Omega,\; A_v = -235.3\) (180° inverted).

---

### Module 3 — (10 hrs)

*Syllabus Coverage:* Power Amplifiers: Class A, B, AB and C operation – Efficiency of Class A and B – Push-pull amplifier – Distortion in amplifiers – harmonic and crossover distortion – Complementary Symmetry amplifiers. Tuned Amplifiers: Single tuned and double tuned amplifiers – Frequency response – applications.

#### 3.1 Power Amplifier Classes & Efficiency Proofs

| Class | Conduction Angle | Q-Point Location | Max Theoretical Efficiency | Distortion / Use |
|---|---|---|---|---|
| **Class A** (direct-coupled) | \(360^\circ\) | Center of load line | **25%** | Lowest distortion; low power |
| **Class A** (transformer-coupled) | \(360^\circ\) | Center (\(V_{CEQ}=V_{CC}\)) | **50%** | Audio drivers |
| **Class B** (push-pull) | \(180^\circ\) each | Cutoff (\(I_{CQ}=0\)) | **\(\frac{\pi}{4} = 78.5\%\)** | **Crossover distortion** near zero-crossing |
| **Class AB** | \(180^\circ < \theta < 360^\circ\) | Slightly above cutoff | \(50\%\text{–}78.5\%\) | Eliminates crossover distortion (standard Hi-Fi!) |
| **Class C** | \(< 180^\circ\) | Below cutoff | \(> 85\text{–}90\%\) | High harmonic content; RF tuned transmitters |

**Key Efficiency Formula (Class B push-pull):**
- \(P_{dc} = \frac{2 V_{CC} I_m}{\pi}\), \(\; P_{ac} = \frac{V_m I_m}{2} \implies \eta = \frac{\pi}{4}\frac{V_m}{V_{CC}}\), maximum **78.5%** when \(V_m = V_{CC}\).
- **Harmonic Distortion:** Non-linearity produces harmonics \(2f, 3f, \dots\); Total Harmonic Distortion \(\text{THD} = \sqrt{D_2^2 + D_3^2 + \cdots}\). Push-pull symmetry cancels **even harmonics** (\(D_2, D_4\))!
- **Complementary Symmetry Amplifier:** Uses one NPN + one PNP matched pair (transformerless push-pull). Adding small diode bias gives Class AB operation, eliminating the \(\pm 0.7\text{ V}\) **crossover dead-band**.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 650 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="160" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">Complementary Symmetry Push-Pull</text><text x="152" y="42" font-size="10" fill="#ef4444">+V_CC</text><line x1="160" y1="48" x2="160" y2="66" stroke="currentColor" stroke-width="1.5"/><text x="176" y="79" font-size="9.5" fill="#3b82f6">Q₁ (NPN)</text><circle cx="150" cy="76" r="16" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="1.5"/><line x1="143" y1="67" x2="143" y2="85" stroke="currentColor" stroke-width="2"/><line x1="143" y1="72" x2="160" y2="66" stroke="currentColor" stroke-width="1.5"/><line x1="143" y1="80" x2="160" y2="86" stroke="currentColor" stroke-width="1.5"/><line x1="160" y1="86" x2="160" y2="112" stroke="currentColor" stroke-width="1.5"/><circle cx="150" cy="122" r="16" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.5"/><text x="176" y="126" font-size="9.5" fill="#10b981">Q₂ (PNP)</text><line x1="143" y1="113" x2="143" y2="131" stroke="currentColor" stroke-width="2"/><line x1="143" y1="118" x2="160" y2="112" stroke="currentColor" stroke-width="1.5"/><line x1="143" y1="126" x2="160" y2="132" stroke="currentColor" stroke-width="1.5"/><line x1="160" y1="132" x2="160" y2="152" stroke="currentColor" stroke-width="1.5"/><text x="152" y="168" font-size="10" fill="currentColor">−V_CC</text><polyline points="72,99 108,99 108,76 143,76" fill="none" stroke="currentColor" stroke-width="1.4"/><polyline points="108,99 108,122 143,122" fill="none" stroke="currentColor" stroke-width="1.4"/><text x="58" y="103" font-size="10" fill="currentColor">v_in</text><line x1="160" y1="99" x2="225" y2="99" stroke="#f59e0b" stroke-width="1.7"/><rect x="225" y="108" width="18" height="30" fill="none" stroke="#f59e0b" stroke-width="1.6"/><line x1="234" y1="99" x2="234" y2="108" stroke="currentColor" stroke-width="1.4"/><line x1="234" y1="138" x2="234" y2="155" stroke="currentColor" stroke-width="1.4"/><text x="249" y="126" font-size="10" fill="#f59e0b">R_L</text><text x="234" y="90" text-anchor="middle" font-size="9.5" fill="#f59e0b">v_out</text><line x1="305" y1="15" x2="305" y2="175" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="475" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ef4444">Class B Crossover Distortion</text><line x1="340" y1="99" x2="615" y2="99" stroke="currentColor" stroke-width="1.1"/><path d="M 355 99 Q 388 26 420 99 Q 452 172 485 99 Q 518 26 550 99 Q 582 172 610 99" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3,3" opacity="0.6"/><path d="M 355 99 L 366 99 Q 388 40 409 99 L 431 99 Q 452 158 474 99 L 496 99 Q 518 40 539 99 L 561 99 Q 582 158 601 99 L 610 99" fill="none" stroke="#ef4444" stroke-width="2.4"/><rect x="408" y="88" width="24" height="22" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1"/><text x="420" y="128" text-anchor="middle" font-size="9" fill="#f59e0b" font-weight="600">±0.7V deadband</text><text x="475" y="176" text-anchor="middle" font-size="9.5" fill="currentColor">Fix: diode biasing (Class AB) keeps Q₁, Q₂ slightly ON</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 3.1: Transformerless NPN/PNP complementary symmetry push-pull amplifier and resulting Class B crossover distortion waveform.</figcaption></figure>

#### 3.2 Tuned Voltage Amplifiers

Use parallel LC tank loads tuned to carrier \(f_0 = \dfrac{1}{2\pi\sqrt{LC}}\).
- **Single-Tuned:** High gain & narrow selectivity (\(\text{BW} = f_0/Q\)).
- **Double-Tuned:** Coupled primary/secondary LC tanks; critical/over-coupling gives a **flat-top wide passband** ideal for AM/FM IF amplifiers.

#### Worked Example — Module 3

**Example 3.1 (Class B Efficiency):** A Class B push-pull amplifier runs on \(\pm 15\text{ V}\) supplies driving an \(8\,\Omega\) speaker with peak output \(V_m = 12\text{ V}\). Find \(P_{ac},\; P_{dc},\; \eta,\) and power dissipated per transistor.
- \(P_{ac} = \dfrac{V_m^2}{2 R_L} = \dfrac{144}{16} = 9.0\text{ W}\).
- \(I_m = \dfrac{12}{8} = 1.5\text{ A} \implies P_{dc} = \dfrac{2 V_{CC} I_m}{\pi} = \dfrac{2(15)(1.5)}{\pi} = 14.32\text{ W}\).
- Efficiency: \(\eta = \dfrac{9.0}{14.32}\times 100\% = 62.83\%\).
- Total dissipation \(= 14.32 - 9.0 = 5.32\text{ W} \implies \mathbf{2.66\text{ W}}\) per transistor.
- **Answer:** \(P_{ac} = 9.0\text{ W},\; P_{dc} = 14.32\text{ W},\; \eta = 62.8\%,\; P_{D,\text{each}} = 2.66\text{ W}\).

---

### Module 4 — (12 hrs)

*Syllabus Coverage:* Feedback amplifiers: Positive and Negative feedback – types of negative feedback – Typical circuits – effect of negative feedback in amplifier performance. Oscillators: Barkhausen criterion – classification of oscillators – Principle of operation of RC phase-shift, Hartley and crystal oscillators. (Analysis not required).

#### 4.1 Negative Feedback Topologies

With open-loop gain \(A\) and feedback factor \(\beta\), closed-loop gain is \(A_f = \dfrac{A}{1 + A\beta}\) (negative feedback uses \(1 + A\beta = D\), the desensitivity factor):
- **Benefits:** Stabilizes gain (\(\frac{dA_f}{A_f} = \frac{1}{1+A\beta}\frac{dA}{A}\)), widens bandwidth (\(\text{BW}_f = \text{BW}(1+A\beta)\)), reduces nonlinear distortion & noise by factor \(D\) (at the cost of lower gain).

| Topology | Mixing (Input) | Sampling (Output) | \(R_{if}\) | \(R_{of}\) | Typical Circuit |
|---|---|---|---|---|---|
| **Voltage-Series** | Series | Shunt (Voltage) | **Increases** (\(\times D\)) | **Decreases** (\(\div D\)) | Emitter follower / Non-inv Op-Amp |
| **Current-Series** | Series | Series (Current) | **Increases** (\(\times D\)) | **Increases** (\(\times D\)) | CE with unbypassed \(R_E\) |
| **Voltage-Shunt** | Shunt | Shunt (Voltage) | **Decreases** (\(\div D\)) | **Decreases** (\(\div D\)) | Collector-to-base bias / Inv Op-Amp |
| **Current-Shunt** | Shunt | Series (Current) | **Decreases** (\(\div D\)) | **Increases** (\(\times D\)) | Two-stage CE current feedback |

#### 4.2 Sinusoidal Oscillators & Barkhausen Criterion

An oscillator uses **positive feedback** (\(A_f = \frac{A}{1-A\beta}\)) to sustain sinusoidal oscillations with *zero external input* when the **Barkhausen Criterion** holds:
$$|A\beta| = 1 \qquad \text{and} \qquad \angle(A\beta) = 0^\circ \text{ or } 360^\circ$$
- **RC Phase-Shift Oscillator** (audio, 20 Hz–100 kHz): CE/Op-Amp (\(180^\circ\)) + three cascaded RC sections (\(3 \times 60^\circ = 180^\circ\)) \(\implies f_0 = \dfrac{1}{2\pi RC\sqrt{6}}\) (requires \(|A| \ge 29\)).
- **Hartley Oscillator** (RF): Tapped inductor (\(L_1, L_2\)) + capacitor \(C\) tank \(\implies f_0 = \dfrac{1}{2\pi\sqrt{(L_1 + L_2 + 2M)C}}\).
- **Quartz Crystal Oscillator:** Piezoelectric crystal exhibits ultra-high \(Q\) (\(10^4\text{–}10^6\)) with closely spaced series (\(f_s\)) and parallel (\(f_p\)) resonant frequencies, yielding unmatched frequency stability (clocks, RF synthesizers).

#### Worked Example — Module 4

**Example 4.1:** An amplifier has open-loop gain \(A = 1000\) and bandwidth \(100\text{ kHz}\). Negative feedback with \(\beta = 0.009\) is applied. Find \(A_f\), \(\text{BW}_f\), and new gain stability if \(A\) drops by \(20\%\).
- \(D = 1 + A\beta = 1 + 1000(0.009) = 10\).
- \(A_f = \frac{1000}{10} = 100\); \(\quad \text{BW}_f = 100\text{ kHz} \times 10 = 1\text{ MHz}\).
- New \(A' = 800 \implies A_f' = \frac{800}{1 + 7.2} = 97.56\) (only a **2.44% drop** vs. 20% open-loop!).
- **Answer:** \(A_f = 100,\; \text{BW}_f = 1\text{ MHz}\), gain change \(= -2.44\%\).

---

### Module 5 — (12 hrs)

*Syllabus Coverage:* Multivibrators: Principle of Operation and Design of Astable multivibrator – principle of operation of Bi-stable and Mono-stable multivibrators. Sweep generators: Principle of Sweep generation – basic transistor sweep circuit – Equation for sweep amplitude. Miller and Bootstrap circuits. Sweep generation using UJT relaxation oscillator circuit. Voltage Regulators: Zener shunt regulator – transistor series regulator.

#### 5.1 Multivibrators (Astable, Monostable, Bistable)

- **Astable (Free-running):** Zero stable states; two quasi-stable states oscillate continuously as \(C_1, C_2\) alternately charge/discharge. Period (collector-coupled BJT):
  $$T = T_1 + T_2 = 0.693\,(R_1 C_1 + R_2 C_2), \qquad f = \frac{1}{T}$$
  *(Symmetric square wave if \(R_1=R_2=R,\; C_1=C_2=C\): \(f = \frac{1}{1.386 RC}\)).*
- **Monostable (One-shot):** One stable state; external trigger yields a single pulse of width \(T \approx 0.693\,RC\) (pulse stretching, delays).
- **Bistable (Flip-flop):** Two stable states; stays put until triggered (binary memory/counters).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 650 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="155" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">Astable Multivibrator (BJT)</text><line x1="65" y1="36" x2="245" y2="36" stroke="#ef4444" stroke-width="2"/><text x="155" y="31" text-anchor="middle" font-size="9.5" fill="#ef4444">+V_CC</text><rect x="65" y="48" width="14" height="24" fill="none" stroke="currentColor" stroke-width="1.4"/><text x="58" y="64" text-anchor="end" font-size="9" fill="currentColor">R_C1</text><line x1="72" y1="36" x2="72" y2="48" stroke="currentColor" stroke-width="1.4"/><line x1="72" y1="72" x2="72" y2="112" stroke="currentColor" stroke-width="1.4"/><rect x="118" y="48" width="14" height="24" fill="none" stroke="#10b981" stroke-width="1.4"/><text x="114" y="64" text-anchor="end" font-size="9" fill="#10b981">R₁</text><line x1="125" y1="36" x2="125" y2="48" stroke="currentColor" stroke-width="1.4"/><rect x="178" y="48" width="14" height="24" fill="none" stroke="#10b981" stroke-width="1.4"/><text x="197" y="64" font-size="9" fill="#10b981">R₂</text><line x1="185" y1="36" x2="185" y2="48" stroke="currentColor" stroke-width="1.4"/><rect x="231" y="48" width="14" height="24" fill="none" stroke="currentColor" stroke-width="1.4"/><text x="250" y="64" font-size="9" fill="currentColor">R_C2</text><line x1="238" y1="36" x2="238" y2="48" stroke="currentColor" stroke-width="1.4"/><line x1="238" y1="72" x2="238" y2="112" stroke="currentColor" stroke-width="1.4"/><line x1="72" y1="90" x2="185" y2="128" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="3,2"/><line x1="238" y1="90" x2="125" y2="128" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3,2"/><text x="118" y="96" font-size="9" fill="#3b82f6" font-weight="600">C₁</text><text x="184" y="96" font-size="9" fill="#f59e0b" font-weight="600">C₂</text><line x1="125" y1="72" x2="125" y2="132" stroke="currentColor" stroke-width="1.3"/><line x1="185" y1="72" x2="185" y2="132" stroke="currentColor" stroke-width="1.3"/><circle cx="72" cy="132" r="15" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.5"/><text x="72" y="136" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">Q₁</text><circle cx="238" cy="132" r="15" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.5"/><text x="238" y="136" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">Q₂</text><line x1="72" y1="147" x2="72" y2="168" stroke="currentColor" stroke-width="1.4"/><line x1="238" y1="147" x2="238" y2="168" stroke="currentColor" stroke-width="1.4"/><line x1="50" y1="168" x2="260" y2="168" stroke="currentColor" stroke-width="2"/><text x="155" y="186" text-anchor="middle" font-size="9.5" fill="currentColor">T = 0.693 (R₁C₁ + R₂C₂)</text><line x1="305" y1="15" x2="305" y2="190" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="475" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">Collector &amp; Base Waveforms</text><text x="322" y="58" font-size="9.5" fill="#3b82f6">V_C1</text><polyline points="355,80 355,44 435,44 435,80 515,80 515,44 595,44 595,80" fill="none" stroke="#3b82f6" stroke-width="2"/><line x1="350" y1="80" x2="615" y2="80" stroke="currentColor" stroke-width="0.9"/><text x="322" y="135" font-size="9.5" fill="#f59e0b">V_B2</text><line x1="350" y1="126" x2="615" y2="126" stroke="currentColor" stroke-width="0.9"/><path d="M 355 126 L 355 162 Q 395 140 435 120 L 435 120 L 515 120 L 515 162 Q 555 140 595 120" fill="none" stroke="#f59e0b" stroke-width="2"/><text x="395" y="176" text-anchor="middle" font-size="9.5" fill="currentColor">T₁ = 0.693 R₁C₁</text><text x="475" y="176" text-anchor="middle" font-size="9.5" fill="currentColor">T₂ = 0.693 R₂C₂</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 5.1: Collector-coupled BJT astable multivibrator and complementary square-wave collector / exponential base waveforms.</figcaption></figure>

#### 5.2 Sweep Generators & Voltage Regulators

- **Basic Transistor Sweep Circuit:** Switch transistor \(Q\) shorts capacitor \(C\) until a gate pulse turns \(Q\) OFF; \(C\) then charges exponentially through \(R\):
  $$v_o(t) = V_{CC}(1 - e^{-t/RC}) \implies \text{Sweep amplitude } V_s = V_{CC}(1 - e^{-T_s/RC})$$
  Slope error \(e_s \approx \frac{V_s}{V_{CC}}\) (smaller \(V_s/V_{CC}\) gives better linearity).
- **Miller Integrator Sweep:** High-gain inverting amplifier with feedback capacitor \(C\) multiplies effective time constant by \((1 + |A|)\), producing an **ultra-linear downward ramp**!
- **Bootstrap Sweep:** Unity-gain emitter follower feeds output back via capacitor \(C_2\) to maintain a *constant voltage* across charging resistor \(R\), hence constant charging current \(I = V_{CC}/R\) and linear **upward ramp**.
- **UJT Relaxation Oscillator:** Capacitor \(C\) charges through \(R\) until \(V_C = V_P\), then UJT snaps ON, rapidly discharging \(C\) to \(V_V\), giving a continuous sawtooth: \(T \approx RC\ln\!\left(\frac{1}{1-\eta}\right)\).
- **Voltage Regulators:**
  - *Zener Shunt Regulator:* Simple parallel Zener diode; keeps \(V_L = V_Z\) provided \(I_{Z,\min} \le I_Z \le I_{Z,\max}\).
  - *Transistor Series Regulator:* Pass transistor in series with load controlled by Zener reference + error amplifier for higher current efficiency and tight line/load regulation.

#### Worked Example — Module 5

**Example 5.1 (Astable Multivibrator Design):** Design a symmetric BJT astable multivibrator for \(f = 1\text{ kHz}\) with \(V_{CC} = 10\text{ V},\; I_C = 2\text{ mA},\; h_{FE} = 50\), using \(C_1 = C_2 = 0.01\,\mu\text{F}\).
- Collector resistors: \(R_C \approx \dfrac{V_{CC}}{I_C} = \dfrac{10}{2\text{ mA}} = 5\text{ k}\Omega\) (choose standard **\(4.7\text{ k}\Omega\)**).
- Timing resistors: \(T = \frac{1}{1000} = 1\text{ ms} = 1.386 R C \implies R = \dfrac{10^{-3}}{1.386 \times 10^{-8}} = 72.15\text{ k}\Omega\) (standard **\(75\text{ k}\Omega\)**; check saturation condition \(R < h_{FE} R_C = 50 \times 4.7 = 235\text{ k}\Omega\) ✓).
- **Answer:** \(R_{C1}=R_{C2}=4.7\text{ k}\Omega,\; R_1=R_2=72\text{ k}\Omega\) (std \(75\text{ k}\Omega\)), \(C_1=C_2=0.01\,\mu\text{F}\).

---

## Practice Problems

1. A JFET has \(I_{DSS} = 10\text{ mA}\) and \(V_P = -4\text{ V}\). Find \(I_D\) and \(g_m\) at \(V_{GS} = -1.5\text{ V}\).
   - *Final Answer:* \(I_D = 3.91\text{ mA},\; g_m = 3.125\text{ mS}\).
2. Three identical amplifier stages each have gain \(20\text{ dB}\) and upper cutoff \(f_H = 100\text{ kHz}\). Find the overall gain (dB) and cascaded \(f_{H,3}\).
   - *Final Answer:* Total gain \(= 60\text{ dB}\); \(f_{H,3} \approx 51.0\text{ kHz}\).
3. Calculate the maximum theoretical efficiency of a Class A transformer-coupled amplifier vs. a Class B push-pull amplifier.
   - *Final Answer:* Class A (transformer-coupled) \(= 50\%\); Class B push-pull \(= 78.5\%\).
4. An RC phase-shift oscillator uses three identical sections with \(R = 10\text{ k}\Omega\) and \(C = 0.01\,\mu\text{F}\). Find its frequency of oscillation.
   - *Final Answer:* \(f_0 \approx 650\text{ Hz}\).
5. A UJT relaxation oscillator has \(\eta = 0.63,\; R = 20\text{ k}\Omega,\; C = 0.1\,\mu\text{F}\). Find the approximate sawtooth frequency.
   - *Final Answer:* \(T \approx 2.0\text{ ms} \implies f \approx 502\text{ Hz}\).

---

## Text Books

1. Jacob Millman, Christos C. Halkias, Chetan Parikh Millman and Halkias, Millman's Integrated Electronics, 2e, Tata McGraw Hill Ediucation, New Delhi, 2010
2. Floyd, Electronic devices and circuits, Pearson Publications

## References

1. Robert L. Boylestad and Louis Nashelsky, Electronic Devices and Circuit Theory, Pearson Education Asia, LPE.
2. J.B.Gupta, Electronics Devices and Circuits , S.K Kataria and sons.
3. Albert Paul Malvino, Electronic Principles , TMH
4. Allen Mottershead, Electronic Devices and Circuits, An Introduction, PHI
5. G.K.Mithal, Electronic Devices and Circuits :
6. Robert T. Paynter, Introductory Electronic Devices and Circuits , Pearson Education Asia, LPE

## Notes & Resources

*Design tip: When sizing astable multivibrators, always verify \(R_B < \beta R_C\) so transistors reliably enter saturation, and when selecting feedback topologies remember: series mixing raises \(R_i\), shunt mixing lowers \(R_i\).*
