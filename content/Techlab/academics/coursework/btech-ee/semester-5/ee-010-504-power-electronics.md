---
title: "EE 010 504 — Power Electronics"
linkTitle: "Power Electronics"
weight: 40
description: "MGU B.Tech EE (2010 Scheme) · Semester 5 · EE 010 504 — Power Electronics (4 credits)."
tags: ["B.Tech EE", "Semester 5", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 504`
- **Semester:** Semester 5
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 34–35)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

To understand the characteristics and operational features of important power electronic devices and circuit topologies that are useful in applications demanding high energy efficiency and compact power conversion stages

## Official MGU Syllabus

### Module 1 — (17 hours)

Static switches: Uncontrolled and controlled switches. Directional voltage and current properties. Loss calculation and selection of heat sink, Snubbers. Power diodes - reverse recovery characteristics and its effects, Current and Voltage ratings. Power Transistors, Power Darlingtons, Power MOSFETS, IGBTs- Principle of operation, Static and Dynamic Performance, Safe operating area, Drive circuits.

SCRs- Static and dynamic characteristics, two transistor analogy, ratings and specifications, Device protection, Gate circuit requirements, timing control and firing of thyristors, amplification and isolation of SCR gate pulses, Timing and synchronization, R, RC, UJT based firing, Diac based triggering circuit for TRIAC, Firing circuits incorporating pulse transformers and opto couplers, Single pulse and multi pulse triggering.

### Module 2 — (15 hours)

Phase controlled rectifiers: single phase half wave controlled rectifier circuit – single phase full wave controlled rectifier circuit – R, RL Loads – free wheeling – half controlled and fully controlled bridge with continuous current – Expression for output voltage – wave forms – active and reactive power – Line current distortion, displacement power factor and distortion factor, THD, effect of source inductance – line commutated inverter . Generation of gate timing pulses for single phase controlled rectifiers. 3-phase half wave and full wave controlled rectifier – expression for output voltage.

### Module 3 — (10 hours)

Choppers and cyclo converters: Voltage step down chopper- Power circuit configuration and working principle, Voltage and current relationships. Choice of filter inductance and/frequency. Voltage step up chopper- Basic principle of operation, Two quadrant and four quadrant choppers (Analysis not required). Generation of timing pulses for a single phase chopper. Voltage and current commutation.
Basic Principle of Cyclo converters: single phase and three phase. (Analysis not required).

### Module 4 — (10 hours)

Inverters: Types of Inverters-Voltage source inverters, Current Source inverters - Half bridge inverter-analysis with inductive load. Full bridge inverter- adjustment of ac frequency and ac voltage, Harmonic analysis - Principle of Sinusoidal PWM- Unipolar and Bipolar schemes - Three phase VSI-circuit configuration and switching sequence, square wave mode of operation, phase and line voltage waveforms, Sine triangle PWM.

### Module 5 — (8 hours)

Switch Mode Power Supply Systems: Switch mode regulators- Buck, Boost and Buck boost topologies- voltage and current relationships- output voltage ripple. Isolated converters (Analysis not required) Forward, fly back, push pull, half bridge and full bridge converters- basic principle of operation.

## Text Books

1. Joseph Vithayathil, Power Electronics-Principles and applications, TMH, 2010
2. M.H. Rashid , Power Electronics – Circuits, Devices and Applications, PHI/Pearson 2005

## References

1. Mohan, Undeland, Robins, Power Electronics- Converters, Applications and Design, 3rd Edition, John Wiley India, 2003.
2. M. S. Jamil Asghar, Power Electronics, PHI, 2009.
3. M. D. Singh, K.B Kanchandani, Power Electronics, TMH-2007
4. Philip T Krein, Elements of Power Electronics, Oxford University Press, 2008.
5. Jai P. Agrawal , Power Electronic Systems – Theory and Design, Pearson Education Asia, LPE, 2002
6. L. Umanand, Power Electronics- Essentials and Applications, Wiley India 2009

---

## Detailed Lecture Notes & Worked Problems

### Module 1 Notes — Power Semiconductor Devices, Heat Sinks & Firing Circuits

#### Static Switches, Losses & Heat Sink Selection

- **Uncontrolled:** Power diode (state determined by external circuit). **Semi-controlled:** SCR, TRIAC (controlled turn-on, natural/forced turn-off). **Fully controlled:** BJT, Power MOSFET, IGBT, GTO (controlled turn-on and turn-off).
- **Conduction & switching losses:**
  $$P_{\text{cond}} = V_{\text{on}} I_{\text{avg}} + r_{\text{on}} I_{\text{rms}}^2, \qquad P_{\text{sw}} = f_s\,(E_{\text{on}} + E_{\text{off}}) \approx \frac{1}{2}V_{dc}I_L(t_{\text{on}} + t_{\text{off}})f_s$$
- **Thermal equivalent circuit (Ohm's law of heat transfer):**
  $$T_j - T_a = P_{\text{loss}}\left(R_{\theta jc} + R_{\theta cs} + R_{\theta sa}\right) \implies R_{\theta sa} \le \frac{T_{j,\max} - T_a}{P_{\text{loss}}} - R_{\theta jc} - R_{\theta cs}$$
- **Snubbers:** An RC snubber placed in parallel with an SCR/switch limits \(dv/dt\) and suppresses turn-off voltage spikes; a series inductor limits \(di/dt\) (preventing localized hot spots near the gate).

#### Power Diodes, BJTs, Darlingtons, MOSFETs & IGBTs

- **Reverse Recovery of Power Diodes:** When forward-biased current drops at rate \(di/dt\), stored minority charge delays turn-off by **reverse recovery time** \(t_{rr} = t_a + t_b\), reaching peak reverse current \(I_{RM} \approx \sqrt{\frac{2Q_{rr}\,di}{dt}}\). **Softness factor** \(S = t_b / t_a\) (\(S \approx 1\) soft recovery minimizes \(L\,di/dt\) ringing; \(S \ll 1\) snappy).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 210" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr504a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left: Reverse recovery -->
  <text x="195" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Power Diode Reverse Recovery</text>
  <line x1="30" y1="95" x2="365" y2="95" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr504a)"/>
  <line x1="45" y1="180" x2="45" y2="35" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr504a)"/>
  <text x="368" y="99" font-size="11" fill="currentColor">t</text>
  <text x="52" y="42" font-size="11" fill="currentColor">i_D</text>
  <path d="M 45 55 L 120 55 L 205 152 Q 230 140 285 95 L 350 95" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <!-- Shade Qrr -->
  <polygon points="155,95 205,152 245,120 285,95" fill="rgba(239,68,68,0.16)"/>
  <text x="208" y="118" text-anchor="middle" font-size="10.5" font-weight="600" fill="#ef4444">Q_rr</text>
  <line x1="155" y1="95" x2="155" y2="170" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,2"/>
  <line x1="205" y1="152" x2="205" y2="170" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,2"/>
  <line x1="285" y1="95" x2="285" y2="170" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,2"/>
  <text x="180" y="167" text-anchor="middle" font-size="10" fill="currentColor">tₐ</text>
  <text x="245" y="167" text-anchor="middle" font-size="10" fill="currentColor">t_b</text>
  <text x="220" y="184" text-anchor="middle" font-size="10" font-weight="600" fill="#10b981">t_rr = tₐ + t_b</text>
  <text x="195" y="159" text-anchor="end" font-size="9.5" fill="#ef4444">−I_RM</text>
  <text x="78" y="50" font-size="10" fill="#3b82f6">I_F</text>
  <!-- Divider -->
  <line x1="392" y1="15" x2="392" y2="195" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- Right: Thermal equivalent circuit -->
  <text x="535" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Thermal Equivalent Circuit</text>
  <!-- P_loss current source -->
  <line x1="422" y1="145" x2="422" y2="112" stroke="#f59e0b" stroke-width="1.8"/>
  <circle cx="422" cy="95" r="17" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
  <line x1="422" y1="106" x2="422" y2="84" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#arr504a)"/>
  <line x1="422" y1="78" x2="422" y2="55" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="422" y="164" text-anchor="middle" font-size="10" fill="#f59e0b">P_loss (W)</text>
  <!-- Resistors R_jc, R_cs, R_sa -->
  <line x1="422" y1="55" x2="455" y2="55" stroke="currentColor" stroke-width="1.6"/>
  <rect x="455" y="47" width="46" height="16" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="478" y="40" text-anchor="middle" font-size="9.5" fill="#3b82f6">R_θjc</text>
  <line x1="501" y1="55" x2="528" y2="55" stroke="currentColor" stroke-width="1.6"/>
  <rect x="528" y="47" width="46" height="16" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.5"/>
  <text x="551" y="40" text-anchor="middle" font-size="9.5" fill="#10b981">R_θcs</text>
  <line x1="574" y1="55" x2="601" y2="55" stroke="currentColor" stroke-width="1.6"/>
  <rect x="601" y="47" width="46" height="16" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="624" y="40" text-anchor="middle" font-size="9.5" fill="#8b5cf6">R_θsa</text>
  <line x1="647" y1="55" x2="660" y2="55" stroke="currentColor" stroke-width="1.6"/>
  <line x1="660" y1="55" x2="660" y2="145" stroke="currentColor" stroke-width="1.6"/>
  <line x1="422" y1="145" x2="660" y2="145" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="436" cy="55" r="2.8" fill="#ef4444"/><text x="436" y="74" text-anchor="middle" font-size="9.5" fill="#ef4444">Tⱼ</text>
  <circle cx="514" cy="55" r="2.8" fill="currentColor"/><text x="514" y="74" text-anchor="middle" font-size="9.5" fill="currentColor">T_c</text>
  <circle cx="587" cy="55" r="2.8" fill="currentColor"/><text x="587" y="74" text-anchor="middle" font-size="9.5" fill="currentColor">T_s</text>
  <text x="660" y="164" text-anchor="middle" font-size="9.5" fill="currentColor">Tₐ (ambient)</text>
  <text x="535" y="186" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">Tⱼ = Tₐ + P_loss (R_θjc + R_θcs + R_θsa)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Power diode reverse recovery waveform and steady-state thermal resistance model for heat sink sizing.</figcaption>
</figure>

| Device | Drive Type | Switching Speed | Voltage / Current Rating | SOA / Key Feature |
|---|---|---|---|---|
| **Power BJT** | Current-driven (low \(\beta\)) | Moderate | Medium (≤ 1.2 kV) | Secondary breakdown limits FBSOA |
| **Darlington** | Current-driven (high \(\beta^2\)) | Slow | Medium | Higher \(V_{CE(\text{sat})}\) |
| **Power MOSFET** | Voltage-driven (\(V_{GS}\)) | Very fast (>100 kHz) | Low–Med (≤ 1 kV) | Square SOA; positive temp. coeff. (easy paralleling) |
| **IGBT** | Voltage-driven (\(V_{GE}\)) | Fast (5–50 kHz) | High (up to 6.5 kV) | Combines MOSFET gate + BJT low \(V_{\text{on}}\) |
| **SCR (Thyristor)** | Current pulse trigger | Slow (line freq.) | Very high (> 6 kV, kA) | Latching; turned off by commutation |

#### SCR Static V–I Characteristics & Two-Transistor Analogy

Modeling a four-layer PNPN SCR as coupled PNP (\(\alpha_1\)) and NPN (\(\alpha_2\)) transistors yields:

$$I_A = \frac{\alpha_2 I_G + I_{CO1} + I_{CO2}}{1 - (\alpha_1 + \alpha_2)}$$

When gate current \(I_G\) raises \(\alpha_1 + \alpha_2 \to 1\), regenerative latching drives \(I_A\) sharply upward (limited by external load).
- **Latching current (\(I_L\)):** Minimum anode current to stay ON immediately after removing gate pulse (turn-on phenomenon).
- **Holding current (\(I_H\)):** Minimum anode current to maintain conduction; below \(I_H\) the SCR turns OFF (\(I_L \approx 2\text{–}3\,I_H\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 640 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr504b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="65" y1="150" x2="585" y2="150" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr504b)"/>
  <line x1="305" y1="230" x2="305" y2="25" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr504b)"/>
  <text x="588" y="154" font-size="11.5" fill="currentColor">+V_AK</text>
  <text x="35" y="154" font-size="11.5" fill="currentColor">−V_AK</text>
  <text x="313" y="30" font-size="11.5" fill="currentColor">+I_A</text>
  <text x="313" y="232" font-size="11.5" fill="currentColor">−I_A</text>
  <!-- Forward conduction & blocking (IG = 0) -->
  <path d="M 305 150 Q 470 148 525 130 C 535 124 440 120 355 110 L 368 42" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <!-- Gate current triggered paths -->
  <path d="M 420 146 Q 450 135 355 115" fill="none" stroke="#10b981" stroke-width="1.6" stroke-dasharray="5,3"/>
  <path d="M 360 148 Q 375 136 355 122" fill="none" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="5,3"/>
  <!-- Reverse blocking & breakdown -->
  <path d="M 305 150 Q 170 152 135 162 L 122 222" fill="none" stroke="#ef4444" stroke-width="2.2"/>
  <!-- Key markers -->
  <circle cx="355" cy="112" r="3.5" fill="#8b5cf6"/>
  <line x1="305" y1="112" x2="355" y2="112" stroke="#8b5cf6" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="299" y="115" text-anchor="end" font-size="10.5" fill="#8b5cf6">I_L</text>
  <circle cx="353" cy="126" r="3.5" fill="#f59e0b"/>
  <text x="299" y="130" text-anchor="end" font-size="10.5" fill="#f59e0b">I_H</text>
  <text x="526" y="166" text-anchor="middle" font-size="10.5" fill="#3b82f6">V_BO (I_G=0)</text>
  <text x="430" y="166" text-anchor="middle" font-size="9.5" fill="#10b981">I_G1 &gt; 0</text>
  <text x="368" y="166" text-anchor="middle" font-size="9.5" fill="#f59e0b">I_G2 &gt; I_G1</text>
  <text x="378" y="54" font-size="10.5" font-weight="600" fill="#3b82f6">Forward Conduction</text>
  <text x="455" y="192" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">Forward Blocking</text>
  <text x="135" y="142" text-anchor="middle" font-size="10.5" fill="#ef4444">−V_BR (avalanche)</text>
  <text x="200" y="192" text-anchor="middle" font-size="10" fill="#ef4444">Reverse Blocking</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.2: Static V–I characteristics of an SCR showing breakover voltage shift with gate current, I_L, I_H, and reverse breakdown.</figcaption>
</figure>

**Firing & Isolation Circuits:** R firing (\(0^\circ < \alpha < 90^\circ\)), RC firing (\(0^\circ < \alpha < 180^\circ\)), UJT relaxation oscillator (sharp pulse, line-synchronized via Zener-clipped rectified AC), DIAC–TRIAC triggering (symmetric AC phase control). Gate pulses are amplified and galvanically isolated via **pulse transformers** (high-frequency carrier modulation avoids core saturation for wide pulses) or **optocouplers**.

#### Worked Problem 1.1 — Heat Sink Selection

**Problem:** An IGBT dissipates \(P_{\text{loss}} = 40\text{ W}\) at maximum ambient temperature \(T_a = 45^\circ\text{C}\). Given \(T_{j,\max} = 150^\circ\text{C}\), \(R_{\theta jc} = 0.6^\circ\text{C/W}\), and mica insulator \(R_{\theta cs} = 0.4^\circ\text{C/W}\), determine the maximum allowable heat sink thermal resistance \(R_{\theta sa}\).

- \(R_{\theta sa} \le \dfrac{150 - 45}{40} - 0.6 - 0.4 = 2.625 - 1.0 = \mathbf{1.625^\circ\text{C/W}}\).
- **Answer:** Select a heat sink with \(R_{\theta sa} \le 1.625^\circ\text{C/W}\) (e.g., \(1.5^\circ\text{C/W}\) standard extrusion).

---

### Module 2 Notes — Phase-Controlled Rectifiers

For supply \(v_s = V_m\sin\omega t\) (RMS \(V_s = V_m/\sqrt{2}\)) and firing angle \(\alpha\):

| Converter Topology | Load / Mode | Average Output Voltage \(V_o\) |
|---|---|---|
| **1-\(\phi\) Half-Wave** | R load | \(\dfrac{V_m}{2\pi}(1 + \cos\alpha)\) |
| **1-\(\phi\) Full-Wave Bridge** | R load | \(\dfrac{V_m}{\pi}(1 + \cos\alpha)\) |
| **1-\(\phi\) Full-Wave Bridge** | RL (continuous \(I_o\)) | \(\dfrac{2V_m}{\pi}\cos\alpha\) *(inverter if \(\alpha > 90^\circ\))* |
| **1-\(\phi\) Half-Controlled Bridge** | RL (continuous \(I_o\)) | \(\dfrac{V_m}{\pi}(1 + \cos\alpha)\) *(no inversion)* |
| **3-\(\phi\) Half-Wave (3-Pulse)** | RL (continuous \(I_o\)) | \(\dfrac{3V_{ml}}{2\pi}\cos\alpha\) |
| **3-\(\phi\) Full-Wave (6-Pulse)** | RL (continuous \(I_o\)) | \(\dfrac{3V_{ml}}{\pi}\cos\alpha\) |

*(Here \(V_{ml} = \sqrt{3}\,V_{m,\text{ph}}\) is the peak line-to-line voltage.)*

**Input Power Quality Metrics (1-\(\phi\) Full Bridge, constant \(I_o\)):**
- Fundamental RMS current: \(I_{s1} = \frac{2\sqrt{2}}{\pi}I_o\); Total RMS: \(I_s = I_o\).
- **Displacement Power Factor (DPF):** \(\cos\phi_1 = \cos\alpha\).
- **Distortion Factor (DF):** \(\frac{I_{s1}}{I_s} = \frac{2\sqrt{2}}{\pi} \approx 0.9003\).
- **Input Power Factor:** \(\text{PF} = \text{DF}\cdot\text{DPF} = 0.9003\cos\alpha\).
- **THD:** \(\sqrt{\frac{1}{\text{DF}^2} - 1} \times 100\% \approx \mathbf{48.34\%}\).
- **Source Inductance (\(L_s\)) Effect:** Finite \(L_s\) prevents instantaneous commutation, introducing overlap angle \(\mu\):
  $$\cos(\alpha + \mu) = \cos\alpha - \frac{2\omega L_s I_o}{V_m}, \qquad V_o = \frac{2V_m}{\pi}\cos\alpha - \frac{2\omega L_s I_o}{\pi}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr504c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left: 1-ph full bridge schematic -->
  <text x="155" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">1-φ Fully Controlled Bridge</text>
  <!-- AC source -->
  <circle cx="45" cy="115" r="18" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <path d="M 35 115 Q 40 106 45 115 Q 50 124 55 115" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="45" y="148" text-anchor="middle" font-size="10" fill="currentColor">vₛ(t)</text>
  <!-- Top & bottom rails -->
  <line x1="108" y1="48" x2="268" y2="48" stroke="currentColor" stroke-width="1.6"/>
  <line x1="108" y1="182" x2="268" y2="182" stroke="currentColor" stroke-width="1.6"/>
  <!-- Two legs with SCR symbols -->
  <line x1="108" y1="48" x2="108" y2="182" stroke="currentColor" stroke-width="1.6"/>
  <line x1="180" y1="48" x2="180" y2="182" stroke="currentColor" stroke-width="1.6"/>
  <!-- T1, T4, T3, T2 triangles -->
  <polygon points="99,88 117,88 108,71" fill="rgba(59,130,246,0.25)" stroke="#3b82f6" stroke-width="1.5"/><line x1="99" y1="71" x2="117" y2="71" stroke="#3b82f6" stroke-width="1.8"/><text x="90" y="84" font-size="9.5" fill="#3b82f6" text-anchor="end">T₁</text>
  <polygon points="99,158 117,158 108,141" fill="rgba(59,130,246,0.25)" stroke="#3b82f6" stroke-width="1.5"/><line x1="99" y1="141" x2="117" y2="141" stroke="#3b82f6" stroke-width="1.8"/><text x="90" y="154" font-size="9.5" fill="#3b82f6" text-anchor="end">T₄</text>
  <polygon points="171,88 189,88 180,71" fill="rgba(16,185,129,0.25)" stroke="#10b981" stroke-width="1.5"/><line x1="171" y1="71" x2="189" y2="71" stroke="#10b981" stroke-width="1.8"/><text x="195" y="84" font-size="9.5" fill="#10b981">T₃</text>
  <polygon points="171,158 189,158 180,141" fill="rgba(16,185,129,0.25)" stroke="#10b981" stroke-width="1.5"/><line x1="171" y1="141" x2="189" y2="141" stroke="#10b981" stroke-width="1.8"/><text x="195" y="154" font-size="9.5" fill="#10b981">T₂</text>
  <!-- AC connections -->
  <line x1="45" y1="97" x2="45" y2="115" stroke="none"/>
  <polyline points="45,97 45,108 108,108" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <polyline points="45,133 45,122 180,122" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <!-- Load R-L -->
  <line x1="268" y1="48" x2="268" y2="85" stroke="currentColor" stroke-width="1.6"/>
  <rect x="258" y="85" width="20" height="28" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="284" y="103" font-size="9.5" fill="#f59e0b">R</text>
  <path d="M 268 113 Q 279 119 268 125 Q 279 131 268 137 Q 279 143 268 149" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="284" y="135" font-size="9.5" fill="#f59e0b">L</text>
  <line x1="268" y1="149" x2="268" y2="182" stroke="currentColor" stroke-width="1.6"/>
  <text x="242" y="116" text-anchor="end" font-size="10" fill="currentColor">+vₒ−</text>
  <!-- Divider -->
  <line x1="312" y1="15" x2="312" y2="205" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- Right: Waveforms for alpha = 60 deg -->
  <text x="495" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Output vₒ &amp; Source iₛ (α = 60°, Continuous Iₒ)</text>
  <!-- v_o axis -->
  <line x1="340" y1="88" x2="655" y2="88" stroke="currentColor" stroke-width="1.1" marker-end="url(#arr504c)"/>
  <text x="333" y="50" text-anchor="end" font-size="9.5" fill="#3b82f6">vₒ</text>
  <!-- Reference sine faint -->
  <path d="M 350 88 Q 395 20 440 88 Q 485 156 530 88 Q 575 20 620 88" fill="none" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,2" opacity="0.45"/>
  <!-- v_o thick curve (switched at alpha=60° -> +30px offset from 0) -->
  <path d="M 350 112 L 380 48 Q 410 38 440 88 L 470 112 L 470 48 Q 500 38 530 88 L 560 112 L 560 48 Q 590 38 620 88" fill="none" stroke="#3b82f6" stroke-width="2.3"/>
  <text x="440" y="128" text-anchor="middle" font-size="9.5" fill="#ef4444">negative dip (RL)</text>
  <!-- i_s axis -->
  <line x1="340" y1="176" x2="655" y2="176" stroke="currentColor" stroke-width="1.1" marker-end="url(#arr504c)"/>
  <text x="333" y="156" text-anchor="end" font-size="9.5" fill="#10b981">iₛ</text>
  <polyline points="350,196 380,196 380,152 470,152 470,196 560,196 560,152 620,152" fill="none" stroke="#10b981" stroke-width="2.1"/>
  <text x="380" y="210" text-anchor="middle" font-size="9.5" fill="currentColor">α</text>
  <text x="440" y="210" text-anchor="middle" font-size="9.5" fill="currentColor">π</text>
  <text x="470" y="210" text-anchor="middle" font-size="9.5" fill="currentColor">π+α</text>
  <text x="530" y="210" text-anchor="middle" font-size="9.5" fill="currentColor">2π</text>
  <text x="425" y="147" text-anchor="middle" font-size="9.5" fill="#10b981">T₁,T₂</text>
  <text x="515" y="147" text-anchor="middle" font-size="9.5" fill="#10b981">T₃,T₄</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Single-phase fully controlled bridge rectifier with RL load showing output voltage vₒ and quasi-square source current iₛ at α = 60°.</figcaption>
</figure>

#### Worked Problem 2.1 — Single-Phase Full Bridge with Source Inductance

**Problem:** A 1-\(\phi\) fully controlled bridge operates from 230 V, 50 Hz AC with \(\alpha = 45^\circ\) and constant load current \(I_o = 10\text{ A}\). Find \(V_o\), output power \(P\), input PF, and THD. Also find the overlap angle \(\mu\) and new \(V_o\) if total AC source inductance is \(L_s = 5\text{ mH}\).

- **Ideal case (\(L_s = 0\)):** \(V_m = 230\sqrt{2} = 325.27\text{ V}\).
  - \(V_o = \frac{2(325.27)}{\pi}\cos 45^\circ = \mathbf{146.42\text{ V}}\); \(P = V_o I_o = \mathbf{1464.23\text{ W}}\).
  - \(\text{PF} = \frac{2\sqrt{2}}{\pi}\cos 45^\circ = \mathbf{0.6366}\) lagging; \(\text{THD} = \mathbf{48.34\%}\).
- **With \(L_s = 5\text{ mH}\):** \(\omega = 2\pi(50) = 314.16\text{ rad/s}\).
  - \(\cos(45^\circ + \mu) = 0.7071 - \frac{2(314.16)(0.005)(10)}{325.27} = 0.7071 - 0.0966 = 0.6105\).
  - \(\alpha + \mu = 52.37^\circ \implies \mu = \mathbf{7.37^\circ}\).
  - \(V_o = 146.42 - \frac{2(314.16)(0.005)(10)}{\pi} = 146.42 - 10.00 = \mathbf{136.42\text{ V}}\).

---

### Module 3 Notes — Choppers & Cycloconverters

- **Step-Down (Buck) Chopper:** \(V_o = D V_s\), where duty cycle \(D = \frac{T_{\text{on}}}{T} = f_s T_{\text{on}}\).
- **Step-Up (Boost) Chopper:** \(V_o = \frac{V_s}{1 - D}\) (\(V_o \ge V_s\)).
- **Inductor selection (Buck):** Peak-to-peak current ripple \(\Delta I_L = \frac{V_s D(1-D)}{f_s L}\); maximum ripple occurs at \(D = 0.5\): \(\Delta I_{L,\max} = \frac{V_s}{4 f_s L}\).
- **Chopper Quadrants:** Class A (Q1: motoring), Class B (Q2: regenerative braking), Class C (Q1+Q2: 2-quadrant motoring/regen), Class D (Q1+Q4: reversible voltage), Class E (Q1–Q4: 4-quadrant full H-bridge).
- **Commutation:** *Voltage commutation* applies a reverse capacitor voltage across the SCR; *current commutation* injects a reverse resonant pulse exceeding load current.
- **Cycloconverters:** Direct AC-to-AC frequency conversion without an intermediate DC link (typically step-down \(f_o < f_s\)); composed of antiparallel positive & negative phase-controlled converter banks toggled at the desired output frequency.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr504d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left: Buck Chopper Schematic -->
  <text x="200" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Step-Down (Buck) Chopper</text>
  <!-- V_s -->
  <circle cx="48" cy="108" r="18" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="48" y="106" text-anchor="middle" font-size="10" fill="currentColor">+</text>
  <text x="48" y="120" text-anchor="middle" font-size="10" fill="currentColor">−</text>
  <text x="24" y="112" text-anchor="end" font-size="10.5" fill="currentColor">Vₛ</text>
  <polyline points="48,90 48,55 110,55" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <!-- Switch S -->
  <rect x="110" y="42" width="42" height="26" rx="4" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="131" y="59" text-anchor="middle" font-size="10.5" font-weight="600" fill="#3b82f6">SW</text>
  <line x1="152" y1="55" x2="215" y2="55" stroke="currentColor" stroke-width="1.6"/>
  <!-- Freewheeling diode D -->
  <line x1="185" y1="162" x2="185" y2="55" stroke="currentColor" stroke-width="1.6"/>
  <polygon points="175,118 195,118 185,99" fill="rgba(239,68,68,0.25)" stroke="#ef4444" stroke-width="1.6"/>
  <line x1="175" y1="99" x2="195" y2="99" stroke="#ef4444" stroke-width="1.8"/>
  <text x="167" y="113" text-anchor="end" font-size="10" fill="#ef4444">D</text>
  <!-- Inductor L -->
  <path d="M 215 55 Q 223 41 231 55 Q 239 41 247 55 Q 255 41 263 55 Q 271 41 279 55" fill="none" stroke="#10b981" stroke-width="2.1"/>
  <text x="247" y="38" text-anchor="middle" font-size="10.5" fill="#10b981">L</text>
  <line x1="279" y1="55" x2="352" y2="55" stroke="currentColor" stroke-width="1.6"/>
  <!-- Capacitor C -->
  <line x1="305" y1="55" x2="305" y2="103" stroke="currentColor" stroke-width="1.5"/>
  <line x1="292" y1="103" x2="318" y2="103" stroke="#8b5cf6" stroke-width="2"/>
  <line x1="292" y1="112" x2="318" y2="112" stroke="#8b5cf6" stroke-width="2"/>
  <line x1="305" y1="112" x2="305" y2="162" stroke="currentColor" stroke-width="1.5"/>
  <text x="288" y="111" text-anchor="end" font-size="10" fill="#8b5cf6">C</text>
  <!-- Load R -->
  <line x1="352" y1="55" x2="352" y2="85" stroke="currentColor" stroke-width="1.6"/>
  <rect x="342" y="85" width="20" height="44" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="369" y="111" font-size="10.5" fill="#f59e0b">R</text>
  <line x1="352" y1="129" x2="352" y2="162" stroke="currentColor" stroke-width="1.6"/>
  <polyline points="48,126 48,162 352,162" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="200" y="185" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">Vₒ = D·Vₛ   |   ΔI_L = Vₛ·D(1−D) / (fₛ·L)</text>
  <!-- Divider -->
  <line x1="408" y1="15" x2="408" y2="195" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- Right: 4-Quadrant Chopper Map -->
  <text x="540" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Chopper Quadrants (Classes A–E)</text>
  <line x1="435" y1="108" x2="645" y2="108" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr504d)"/>
  <line x1="540" y1="180" x2="540" y2="36" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr504d)"/>
  <text x="649" y="112" font-size="10.5" fill="currentColor">+Iₒ</text>
  <text x="546" y="40" font-size="10.5" fill="currentColor">+Vₒ</text>
  <rect x="546" y="48" width="84" height="52" rx="4" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.2"/>
  <text x="588" y="69" text-anchor="middle" font-size="10" font-weight="600" fill="#10b981">Q1: Class A</text>
  <text x="588" y="84" text-anchor="middle" font-size="9" fill="currentColor">Fwd Motor</text>
  <rect x="450" y="48" width="84" height="52" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="492" y="69" text-anchor="middle" font-size="10" font-weight="600" fill="#3b82f6">Q2: Class B</text>
  <text x="492" y="84" text-anchor="middle" font-size="9" fill="currentColor">Fwd Regen</text>
  <rect x="450" y="116" width="84" height="52" rx="4" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.2"/>
  <text x="492" y="137" text-anchor="middle" font-size="10" font-weight="600" fill="#8b5cf6">Q3</text>
  <text x="492" y="152" text-anchor="middle" font-size="9" fill="currentColor">Rev Motor</text>
  <rect x="546" y="116" width="84" height="52" rx="4" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="588" y="137" text-anchor="middle" font-size="10" font-weight="600" fill="#f59e0b">Q4</text>
  <text x="588" y="152" text-anchor="middle" font-size="9" fill="currentColor">Rev Regen</text>
  <text x="540" y="191" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">Class C: Q1+Q2 | Class D: Q1+Q4 | Class E: All 4</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Step-down (Buck) chopper schematic and 4-quadrant Vₒ–Iₒ classification of DC choppers.</figcaption>
</figure>

#### Worked Problem 3.1 — Buck Chopper Filter Sizing

**Problem:** A buck chopper steps \(48\text{ V}\) down to \(12\text{ V}\) at \(f_s = 50\text{ kHz}\) supplying \(5\text{ A}\). If \(L = 100\text{ }\mu\text{H}\) and \(C = 47\text{ }\mu\text{F}\), find duty cycle \(D\), \(\Delta I_L\), and peak-to-peak output voltage ripple \(\Delta V_o\).

- \(D = \frac{V_o}{V_s} = \frac{12}{48} = \mathbf{0.25}\).
- \(\Delta I_L = \frac{(48 - 12)(0.25)}{(50\times 10^3)(100\times 10^{-6})} = \frac{9}{5} = \mathbf{1.80\text{ A}}\).
- \(\Delta V_o = \frac{\Delta I_L}{8 f_s C} = \frac{1.80}{8(50\times 10^3)(47\times 10^{-6})} = \mathbf{95.74\text{ mV}}\).

---

### Module 4 Notes — Inverters (VSI, CSI & PWM)

- **VSI (Voltage Source Inverter):** Stiff DC voltage input (large capacitor); output voltage independent of load.
- **CSI (Current Source Inverter):** Stiff DC current input (large inductor); output current independent of load.
- **1-\(\phi\) Half-Bridge Square Wave:** Output alternates \(\pm V_{dc}/2\). **1-\(\phi\) Full-Bridge Square Wave:** Output alternates \(\pm V_{dc}\), with Fourier series:
  $$v_o(t) = \sum_{n=1,3,5,\dots}^{\infty} \frac{4V_{dc}}{n\pi}\sin(n\omega t) \implies V_{o1,\text{rms}} = \frac{2\sqrt{2}}{\pi}V_{dc} \approx 0.90\,V_{dc}$$
- **Sinusoidal PWM (SPWM):** Compares a sinusoidal reference \(v_r\) (\(f_1\)) with a high-frequency triangular carrier \(v_c\) (\(f_c\)).
  - Amplitude modulation index \(m_a = \frac{V_r}{V_c}\) controls fundamental voltage (\(V_{o1} = m_a V_{dc}\) for \(m_a \le 1\)).
  - Frequency modulation ratio \(m_f = \frac{f_c}{f_1}\) pushes harmonics out to \(m_f \pm 2, 2m_f \pm 1,\dots\) (far easier to filter!).
  - **Bipolar SPWM:** Output switches directly between \(+V_{dc}\) and \(-V_{dc}\). **Unipolar SPWM:** Output switches between \(+V_{dc}, 0, -V_{dc}\), effectively **doubling the switching frequency** in the output spectrum and lowering THD.
- **3-\(\phi\) VSI:** In **\(180^\circ\) conduction mode** (3 switches ON simultaneously), line-to-line RMS is \(V_{L,\text{rms}} = \sqrt{\frac{2}{3}}V_{dc} \approx 0.816\,V_{dc}\), with **no triplen harmonics** (\(3, 9, 15\dots\)). In **\(120^\circ\) conduction mode** (2 switches ON simultaneously), dead time reduces shoot-through risk, and \(V_{L,\text{rms}} = \frac{V_{dc}}{\sqrt{2}}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: Full Bridge Inverter -->
  <text x="145" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">1-φ Full-Bridge VSI</text>
  <line x1="65" y1="45" x2="235" y2="45" stroke="currentColor" stroke-width="1.6"/>
  <line x1="65" y1="180" x2="235" y2="180" stroke="currentColor" stroke-width="1.6"/>
  <text x="58" y="49" text-anchor="end" font-size="10" fill="#ef4444">+V_dc</text>
  <text x="58" y="184" text-anchor="end" font-size="10" fill="currentColor">0</text>
  <!-- Legs -->
  <line x1="100" y1="45" x2="100" y2="180" stroke="currentColor" stroke-width="1.5"/>
  <line x1="205" y1="45" x2="205" y2="180" stroke="currentColor" stroke-width="1.5"/>
  <!-- 4 switches -->
  <rect x="88" y="64" width="24" height="30" rx="3" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.5"/><text x="82" y="83" text-anchor="end" font-size="9.5" fill="#3b82f6">S₁,D₁</text>
  <rect x="88" y="130" width="24" height="30" rx="3" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.5"/><text x="82" y="149" text-anchor="end" font-size="9.5" fill="#3b82f6">S₄,D₄</text>
  <rect x="193" y="64" width="24" height="30" rx="3" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.5"/><text x="223" y="83" font-size="9.5" fill="#10b981">S₃,D₃</text>
  <rect x="193" y="130" width="24" height="30" rx="3" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.5"/><text x="223" y="149" font-size="9.5" fill="#10b981">S₂,D₂</text>
  <!-- Load between midpoints -->
  <line x1="100" y1="112" x2="128" y2="112" stroke="currentColor" stroke-width="1.5"/>
  <rect x="128" y="102" width="48" height="20" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="152" y="116" text-anchor="middle" font-size="9.5" fill="#f59e0b">Load</text>
  <line x1="176" y1="112" x2="205" y2="112" stroke="currentColor" stroke-width="1.5"/>
  <text x="152" y="198" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">S₁,S₂ → +V_dc  |  S₃,S₄ → −V_dc</text>
  <!-- Divider -->
  <line x1="275" y1="15" x2="275" y2="205" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- Right: Bipolar SPWM generation -->
  <text x="475" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Bipolar SPWM Generation (v_r vs v_c)</text>
  <!-- Top axis: sine vs triangle -->
  <line x1="305" y1="74" x2="650" y2="74" stroke="currentColor" stroke-width="1"/>
  <polyline points="305,74 322,36 339,112 356,36 373,112 390,36 407,112 424,36 441,112 458,36 475,112 492,36 509,112 526,36 543,112 560,36 577,112 594,36 611,112 628,36 645,74" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.6"/>
  <path d="M 305 74 Q 390 12 475 74 Q 560 136 645 74" fill="none" stroke="#ef4444" stroke-width="2.2"/>
  <text x="395" y="34" font-size="9.5" fill="#ef4444">v_r (sine)</text>
  <text x="580" y="34" font-size="9.5" fill="currentColor">v_c (carrier)</text>
  <!-- Bottom axis: PWM output -->
  <line x1="305" y1="164" x2="650" y2="164" stroke="currentColor" stroke-width="1"/>
  <polyline points="305,186 320,186 320,142 332,142 332,186 350,186 350,142 372,142 372,186 382,186 382,142 414,142 414,186 424,186 424,142 448,142 448,186 462,186 462,142 474,142 474,186 498,186 498,142 508,142 508,186 536,186 536,142 544,142 544,186 576,186 576,142 586,142 586,186 614,186 614,142 628,142 628,186 645,186" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="301" y="145" text-anchor="end" font-size="9" fill="#3b82f6">+V_dc</text>
  <text x="301" y="189" text-anchor="end" font-size="9" fill="#3b82f6">−V_dc</text>
  <text x="475" y="203" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">Wide positive pulses near sine crest → smooth fundamental after LC filter</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: Single-phase full-bridge VSI and bipolar sinusoidal PWM (SPWM) synthesis.</figcaption>
</figure>

#### Worked Problem 4.1 — Square-Wave Full-Bridge Inverter Harmonics

**Problem:** A 1-\(\phi\) full-bridge inverter is fed from \(V_{dc} = 200\text{ V}\). Calculate total RMS output voltage, fundamental RMS voltage, 3rd harmonic RMS voltage, and THD.

- Total RMS voltage: \(V_{o,\text{rms}} = V_{dc} = \mathbf{200\text{ V}}\).
- Fundamental RMS: \(V_{1,\text{rms}} = \frac{4(200)}{\pi\sqrt{2}} = \mathbf{180.06\text{ V}}\).
- 3rd harmonic RMS: \(V_{3,\text{rms}} = \frac{V_{1,\text{rms}}}{3} = \mathbf{60.02\text{ V}}\).
- \(\text{THD} = \sqrt{\left(\frac{200}{180.06}\right)^2 - 1} \times 100\% = \mathbf{48.34\%}\).

---

### Module 5 Notes — Switch Mode Power Supplies (SMPS)

By **inductor volt-second balance** over one switching period \(T_s\) (\(\langle v_L \rangle = 0\)) in continuous conduction mode (CCM):

| Non-Isolated Topology | Conversion Ratio \(V_o / V_s\) | Output Polarity | Inductor Ripple \(\Delta I_L\) | Output Ripple \(\Delta V_o\) |
|---|---|---|---|---|
| **Buck** | \(D\) | Positive (step-down) | \(\dfrac{V_s D(1-D)}{f_s L}\) | \(\dfrac{\Delta I_L}{8 f_s C}\) |
| **Boost** | \(\dfrac{1}{1 - D}\) | Positive (step-up) | \(\dfrac{V_s D}{f_s L}\) | \(\dfrac{I_o D}{f_s C}\) |
| **Buck–Boost** | \(-\dfrac{D}{1 - D}\) | **Inverted** (up/down) | \(\dfrac{V_s D}{f_s L}\) | \(\dfrac{I_o D}{f_s C}\) |

#### Isolated SMPS Converters (Principle of Operation)

- **Flyback:** Isolated buck–boost; coupled inductor stores energy during ON time and transfers it to the secondary during OFF time (low power < 150 W, lowest parts count).
- **Forward:** Isolated buck; transformer transfers energy directly during ON time (needs demagnetizing/reset winding; 100–500 W).
- **Push–Pull:** Center-tapped primary with two switches driven alternately; bidirectional core flux utilization (needs tight volt-second symmetry to avoid flux walking).
- **Half-Bridge & Full-Bridge:** High-power topologies (500 W–10 kW); bidirectional core excitation, reduced switch voltage stress (equal to \(V_s\), not \(2V_s\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 195" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: Buck-Boost SMPS -->
  <text x="165" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Buck–Boost SMPS (Inverted Output)</text>
  <circle cx="42" cy="108" r="16" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="42" y="106" text-anchor="middle" font-size="9.5" fill="currentColor">+</text><text x="42" y="118" text-anchor="middle" font-size="9.5" fill="currentColor">−</text>
  <polyline points="42,92 42,56 80,56" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="80" y="45" width="36" height="22" rx="3" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="98" y="60" text-anchor="middle" font-size="9.5" fill="#3b82f6">Q</text>
  <line x1="116" y1="56" x2="178" y2="56" stroke="currentColor" stroke-width="1.5"/>
  <!-- Shunt inductor L -->
  <path d="M 145 56 L 145 78 Q 159 85 145 92 Q 159 99 145 106 Q 159 113 145 120 Q 159 127 145 134 L 145 156" fill="none" stroke="#10b981" stroke-width="2"/>
  <text x="164" y="109" font-size="10" fill="#10b981">L</text>
  <!-- Diode pointing LEFT toward L -->
  <polygon points="186,47 186,65 204,56" fill="none" stroke="none"/>
  <polygon points="205,47 205,65 186,56" fill="rgba(239,68,68,0.25)" stroke="#ef4444" stroke-width="1.5"/>
  <line x1="186" y1="47" x2="186" y2="65" stroke="#ef4444" stroke-width="1.8"/>
  <line x1="178" y1="56" x2="186" y2="56" stroke="currentColor" stroke-width="1.5"/>
  <line x1="205" y1="56" x2="285" y2="56" stroke="currentColor" stroke-width="1.5"/>
  <!-- Cap C -->
  <line x1="238" y1="56" x2="238" y2="100" stroke="currentColor" stroke-width="1.4"/>
  <line x1="226" y1="100" x2="250" y2="100" stroke="#8b5cf6" stroke-width="2"/>
  <line x1="226" y1="109" x2="250" y2="109" stroke="#8b5cf6" stroke-width="2"/>
  <line x1="238" y1="109" x2="238" y2="156" stroke="currentColor" stroke-width="1.4"/>
  <!-- Load R -->
  <line x1="285" y1="56" x2="285" y2="84" stroke="currentColor" stroke-width="1.5"/>
  <rect x="276" y="84" width="18" height="44" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.5"/>
  <line x1="285" y1="128" x2="285" y2="156" stroke="currentColor" stroke-width="1.5"/>
  <text x="301" y="109" font-size="10" fill="#f59e0b">R</text>
  <polyline points="42,124 42,156 285,156" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="273" y="70" text-anchor="end" font-size="9.5" fill="#ef4444">−Vₒ</text>
  <text x="273" y="150" text-anchor="end" font-size="9.5" fill="currentColor">+</text>
  <text x="165" y="180" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">Vₒ = −D/(1−D)·Vₛ</text>
  <!-- Divider -->
  <line x1="335" y1="15" x2="335" y2="188" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- Right: Flyback Isolated Converter -->
  <text x="510" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Flyback Isolated Converter</text>
  <polyline points="365,92 365,56 445,56" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="365" cy="108" r="16" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="365" y="112" text-anchor="middle" font-size="9.5" fill="currentColor">V_in</text>
  <!-- Coupled inductor primary -->
  <path d="M 445 56 Q 459 64 445 72 Q 459 80 445 88 Q 459 96 445 104" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <circle cx="436" cy="60" r="2.5" fill="#3b82f6"/>
  <!-- Core lines -->
  <line x1="467" y1="54" x2="467" y2="108" stroke="currentColor" stroke-width="1.6"/>
  <line x1="473" y1="54" x2="473" y2="108" stroke="currentColor" stroke-width="1.6"/>
  <!-- Secondary (opposite dot!) -->
  <path d="M 492 56 Q 478 64 492 72 Q 478 80 492 88 Q 478 96 492 104" fill="none" stroke="#10b981" stroke-width="2"/>
  <circle cx="502" cy="100" r="2.5" fill="#10b981"/>
  <!-- Primary switch -->
  <line x1="445" y1="104" x2="445" y2="118" stroke="currentColor" stroke-width="1.5"/>
  <rect x="429" y="118" width="32" height="22" rx="3" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="445" y="133" text-anchor="middle" font-size="9.5" fill="#3b82f6">Q</text>
  <polyline points="445,140 445,156 365,156 365,124" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <!-- Secondary diode + C + Load -->
  <line x1="492" y1="56" x2="528" y2="56" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="528,47 528,65 546,56" fill="rgba(239,68,68,0.25)" stroke="#ef4444" stroke-width="1.5"/>
  <line x1="546" y1="47" x2="546" y2="65" stroke="#ef4444" stroke-width="1.8"/>
  <line x1="546" y1="56" x2="635" y2="56" stroke="currentColor" stroke-width="1.5"/>
  <line x1="585" y1="56" x2="585" y2="96" stroke="currentColor" stroke-width="1.4"/>
  <line x1="573" y1="96" x2="597" y2="96" stroke="#8b5cf6" stroke-width="2"/>
  <line x1="573" y1="105" x2="597" y2="105" stroke="#8b5cf6" stroke-width="2"/>
  <line x1="585" y1="105" x2="585" y2="156" stroke="currentColor" stroke-width="1.4"/>
  <line x1="635" y1="56" x2="635" y2="84" stroke="currentColor" stroke-width="1.5"/>
  <rect x="626" y="84" width="18" height="44" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.5"/>
  <line x1="635" y1="128" x2="635" y2="156" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="492,104 492,156 635,156" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="510" y="180" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">Galvanic isolation + energy storage in air gap (N₂/N₁)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Non-isolated Buck–Boost SMPS regulator and its isolated counterpart, the Flyback converter.</figcaption>
</figure>

#### Worked Problem 5.1 — Boost Regulator Design

**Problem:** A boost converter converts \(V_s = 12\text{ V}\) to \(V_o = 36\text{ V}\) feeding a \(36\text{ }\Omega\) load at \(f_s = 25\text{ kHz}\), with \(L = 200\text{ }\mu\text{H}\) and \(C = 100\text{ }\mu\text{F}\). Find \(D\), \(I_o\), average input current \(I_s\), \(\Delta I_L\), and \(\Delta V_o\).

- \(D = 1 - \frac{V_s}{V_o} = 1 - \frac{12}{36} = \mathbf{0.6667}\).
- \(I_o = \frac{36}{36} = \mathbf{1.00\text{ A}}\); \(I_s = \frac{I_o}{1-D} = \frac{1}{1/3} = \mathbf{3.00\text{ A}}\).
- \(\Delta I_L = \frac{12 \times 0.6667}{(25\times 10^3)(200\times 10^{-6})} = \mathbf{1.60\text{ A}}\).
- \(\Delta V_o = \frac{1.00 \times 0.6667}{(25\times 10^3)(100\times 10^{-6})} = \mathbf{0.267\text{ V}}\).

---

## Practice Problems

1. *(Module 1)* A power diode has \(Q_{rr} = 10\text{ }\mu\text{C}\) and turn-off rate \(di/dt = 20\text{ A/\mu s}\). Estimate \(t_{rr}\) and \(I_{RM}\) (assuming triangular recovery).
   **Answer:** \(t_{rr} = 1.0\text{ }\mu\text{s},\; I_{RM} = 20\text{ A}\).
2. *(Module 2)* A 3-\(\phi\) fully controlled bridge rectifier is fed from 400 V (line-to-line), 50 Hz AC. Find \(V_o\) at \(\alpha = 30^\circ\) and \(\alpha = 60^\circ\) for continuous conduction.
   **Answer:** \(467.8\text{ V}\) at \(30^\circ\); \(270.1\text{ V}\) at \(60^\circ\).
3. *(Module 3)* Find the minimum inductance \(L\) in a buck chopper (\(V_s = 100\text{ V},\; D = 0.4,\; f_s = 20\text{ kHz}\)) to keep \(\Delta I_L \le 1.2\text{ A}\).
   **Answer:** \(L \ge 1.0\text{ mH}\).
4. *(Module 4)* A 3-\(\phi\) VSI operates in \(180^\circ\) conduction mode from \(V_{dc} = 400\text{ V}\). Compute the RMS line voltage and RMS phase voltage.
   **Answer:** \(V_{L,\text{rms}} = 326.6\text{ V},\; V_{\text{ph,rms}} = 188.6\text{ V}\).
5. *(Module 5)* A buck–boost regulator operates at \(D = 0.4\) with \(V_s = 24\text{ V}\). Find \(V_o\) (magnitude and polarity).
   **Answer:** \(V_o = \mathbf{-16\text{ V}}\).
