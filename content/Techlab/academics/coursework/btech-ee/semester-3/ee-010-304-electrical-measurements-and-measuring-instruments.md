---
title: "EE 010 304 — Electrical Measurements and Measuring Instruments"
linkTitle: "Electrical Measurements and Measuring Instruments"
weight: 40
description: "MGU B.Tech EE (2010 Scheme) · Semester 3 · EE 010 304 — Electrical Measurements and Measuring Instruments (4 credits)."
tags: ["B.Tech EE", "Semester 3", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 304`
- **Semester:** Semester 3
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 7–8)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To provide knowledge in the specific area of electrical measurements
- To expose students various measuring instruments

---

### Module 1 — (12 Hours)

*Syllabus Coverage:* General Principle of measurements: Absolute and working standards in Measurements, Classification of instruments: Essentials of indicating instruments – moving coil, Moving iron, dynamometer, Induction, Thermal, electrostatic and rectifier meter (Principles and concepts only) – shunts and multipliers.

#### 1.1 Standards & Classification of Instruments

- **Hierarchy of Standards:**
  - *International / Absolute Standards* (defined by SI physical constants, kept at BIPM).
  - *Primary Standards* (national metrology labs — e.g., NPL India).
  - *Secondary Standards* (basic reference standards used by calibration labs).
  - *Working Standards* (daily-use lab instruments/resistors/capacitors calibrated against secondary standards).
- **Instrument Classification:** *Absolute* (tangent galvanometer — give value via constants & deflection) vs. *Secondary* (pre-calibrated scales); *Analog* vs. *Digital*; *Indicating* (ammeter, voltmeter), *Recording* (strip-chart), and *Integrating* (energy meter).

#### 1.2 Essentials of Indicating Instruments

Every analog pointer instrument requires three torques:
1. **Deflecting Torque (\(T_d\)):** Produced by the measured electrical quantity (magnetic, electrodynamic, induction, thermal, or electrostatic effect).
2. **Controlling Torque (\(T_c\)):** Opposes \(T_d\) to yield a steady deflection (\(\theta\)) and returns pointer to zero.
   - *Spring control:* \(T_c = K_c \theta\) (linear scale if \(T_d \propto I\); works in any orientation).
   - *Gravity control:* \(T_c = K_g \sin\theta\) (must be vertical; non-uniform scale).
3. **Damping Torque (\(T_{\text{damp}}\)):** Eliminates pointer oscillation about final reading. Achieved by *air friction*, *fluid friction*, or *eddy-current damping* (preferred in PMMC — strong, lightweight, proportional to velocity).

#### 1.3 Comparison of Measuring Instruments

| Instrument Type | Principle / Torque Law | Supply | Scale | Key Advantage / Application |
|---|---|---|---|---|
| **PMMC (Moving Coil)** | \(T_d = NBIA \implies \theta \propto I\) | **DC only** | Uniform | High sensitivity, low power, eddy damping |
| **Moving Iron (MI)** | \(T_d = \frac{1}{2}I^2\frac{dL}{d\theta} \propto I_{\text{rms}}^2\) | DC & AC | Non-uniform (cramped near 0) | Rugged, cheap; panel AC meters |
| **Electrodynamometer** | \(T_d = I_1 I_2 \frac{dM}{d\theta}\) | DC & AC | Square-law (am/volt), uniform (wattmeter) | Transfer standard; **wattmeter** |
| **Induction** | Eddy currents in rotor disc | **AC only** | Uniform | **Single/3-phase energy meters** |
| **Thermal (Hot-wire / Thermocouple)** | Heating \(\propto I_{\text{rms}}^2 R\) | DC & AC (HF) | Square-law | True-RMS up to MHz; waveform-independent |
| **Electrostatic** | \(T_d = \frac{1}{2}V^2\frac{dC}{d\theta}\) | DC & AC | Square-law | High voltage, near-zero current draw |
| **Rectifier Meter** | Full-wave bridge + PMMC | AC (sinusoidal) | Nearly uniform | Sensitive AC voltmeter (calibrated for \(1.11\times I_{\text{avg}}\)) |

#### 1.4 Shunts and Multipliers (Range Extension)

- **Ammeter Shunt** (low \(R_s\) in parallel with meter \(R_m\)): Multiplying factor \(m = \dfrac{I}{I_m} \implies R_s = \dfrac{R_m}{m - 1}\). Use manganin shunt + **swamping resistor** in series with copper meter coil for temperature stability.
- **Voltmeter Multiplier** (high \(R_{se}\) in series with meter \(R_m\)): Multiplying factor \(m = \dfrac{V}{V_m} \implies R_{se} = R_m(m - 1)\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 650 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="155" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">Ammeter Range Extension (Shunt)</text><line x1="35" y1="92" x2="90" y2="92" stroke="currentColor" stroke-width="1.8"/><text x="48" y="84" font-size="11" fill="currentColor">I →</text><polyline points="90,92 90,62 128,62" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="155" cy="62" r="19" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/><text x="155" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">M</text><text x="155" y="38" text-anchor="middle" font-size="10" fill="currentColor">I_m, R_m</text><polyline points="174,62 215,62 215,92" fill="none" stroke="currentColor" stroke-width="1.6"/><polyline points="90,92 90,126 130,126" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="130" y="116" width="50" height="20" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.8"/><text x="155" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">R_s</text><text x="155" y="150" text-anchor="middle" font-size="10" fill="currentColor">I_s = I − I_m</text><polyline points="180,126 215,126 215,92" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="215" y1="92" x2="275" y2="92" stroke="currentColor" stroke-width="1.8"/><text x="155" y="172" text-anchor="middle" font-size="11" font-weight="600" fill="#10b981">R_s = R_m / (m − 1),  m = I / I_m</text><line x1="315" y1="18" x2="315" y2="170" stroke="rgba(148,163,184,0.4)" stroke-dasharray="4,4"/><text x="485" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#ef4444">Voltmeter Range Extension (Multiplier)</text><line x1="348" y1="92" x2="405" y2="92" stroke="currentColor" stroke-width="1.8"/><rect x="405" y="82" width="56" height="20" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/><text x="433" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f59e0b">R_se</text><line x1="461" y1="92" x2="500" y2="92" stroke="currentColor" stroke-width="1.8"/><circle cx="520" cy="92" r="20" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.8"/><text x="520" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#ef4444">M</text><text x="520" y="64" text-anchor="middle" font-size="10" fill="currentColor">V_m = I_m R_m</text><line x1="540" y1="92" x2="605" y2="92" stroke="currentColor" stroke-width="1.8"/><text x="478" y="132" text-anchor="middle" font-size="10.5" fill="currentColor">← Total Voltage V = I_m(R_se + R_m) →</text><text x="485" y="172" text-anchor="middle" font-size="11" font-weight="600" fill="#f59e0b">R_se = R_m(m − 1),  m = V / V_m</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 1.1: Ammeter shunt (parallel low resistance) and voltmeter multiplier (series high resistance) range-extension circuits.</figcaption></figure>

#### Worked Example — Module 1

**Example 1.1:** A PMMC movement has coil resistance \(R_m = 10\,\Omega\) and full-scale deflection current \(I_m = 5\text{ mA}\). Find the shunt resistance for a \(0\text{–}10\text{ A}\) ammeter and multiplier resistance for a \(0\text{–}250\text{ V}\) voltmeter.
- **Ammeter:** \(m = \frac{10}{0.005} = 2000 \implies R_s = \frac{10}{2000 - 1} = 0.005003\,\Omega = 5.00\text{ m}\Omega\).
- **Voltmeter:** \(V_m = 0.005 \times 10 = 0.05\text{ V}\), \(m = \frac{250}{0.05} = 5000 \implies R_{se} = 10(5000 - 1) = 49{,}990\,\Omega = 49.99\text{ k}\Omega\).
- **Answer:** \(R_s = 5.00\text{ m}\Omega\); \(R_{se} = 49.99\text{ k}\Omega\).

---

### Module 2 — (12 Hours)

*Syllabus Coverage:* Potentiometers – General principle – DC potentiometer and AC potentiometer – Applications of DC and AC potentiometer. Bridges: Wheatstone bridge – PO Box – Kelvin's double bridge, Maxwell's bridge – Schering Bridge, Anderson Bridge, Wien's bridge (Analysis and Phasor diagram required).

#### 2.1 DC and AC Potentiometers

- **Principle:** Null-deflection comparison — unknown EMF \(E_x\) is balanced against a known voltage drop \(V = k l\) along a uniform slide-wire (draws *zero current* from the source at balance).
- **DC Potentiometer (e.g., Crompton / Slide-wire):** First standardize with a Weston standard cell (\(E_s = 1.0186\text{ V}\)) to set volts/cm. Applications: calibration of voltmeters, ammeters (via standard shunt), wattmeters, and precise measurement of low resistance.
- **AC Potentiometer:** Must balance **both magnitude and phase** at identical frequency.
  - *Polar type (Drysdale):* Measures \(V\angle\theta\) using a phase-shifting transformer and vibration galvanometer.
  - *Coordinate type (Gall–Tinsley):* Uses two perpendicular slide-wires (in-phase \(V_p\) and quadrature \(V_q\) currents \(90^\circ\) apart).

#### 2.2 DC Resistance Bridges

- **Wheatstone Bridge & Post Office (PO) Box:** For medium resistances (\(1\,\Omega\text{–}100\text{ k}\Omega\)). At balance: \(R_x = \frac{P}{Q}S\).
- **Kelvin's Double Bridge:** For **low resistances (\(< 1\,\Omega\))**. Eliminates contact and lead resistance \(r\) by introducing inner ratio arms \(p, q\) connected across the lead \(r\). Balance equation:
  $$R_x = \frac{P}{Q}S + \frac{qr}{p+q+r}\left(\frac{P}{Q} - \frac{p}{q}\right)$$
  When made so that \(\dfrac{P}{Q} = \dfrac{p}{q}\), the error term vanishes identically: \(R_x = \dfrac{P}{Q}S\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><circle cx="300" cy="24" r="3.5" fill="currentColor"/><line x1="150" y1="24" x2="450" y2="24" stroke="currentColor" stroke-width="1.6"/><text x="300" y="16" text-anchor="middle" font-size="11" fill="currentColor">Supply E (high current)</text><line x1="150" y1="24" x2="150" y2="180" stroke="currentColor" stroke-width="1.8"/><line x1="450" y1="24" x2="450" y2="180" stroke="currentColor" stroke-width="1.8"/><rect x="139" y="50" width="22" height="36" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/><text x="128" y="72" text-anchor="end" font-size="11.5" font-weight="700" fill="#3b82f6">R_x (low)</text><rect x="439" y="50" width="22" height="36" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/><text x="472" y="72" font-size="11.5" font-weight="700" fill="#3b82f6">S (std)</text><rect x="275" y="170" width="50" height="20" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.8"/><text x="300" y="205" text-anchor="middle" font-size="10.5" fill="#ef4444">r (lead &amp; contact resistance)</text><line x1="150" y1="180" x2="275" y2="180" stroke="currentColor" stroke-width="1.8"/><line x1="325" y1="180" x2="450" y2="180" stroke="currentColor" stroke-width="1.8"/><polyline points="150,104 205,104" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="205" y="94" width="38" height="20" fill="none" stroke="#10b981" stroke-width="1.6"/><text x="224" y="88" text-anchor="middle" font-size="11" font-weight="600" fill="#10b981">P</text><line x1="243" y1="104" x2="357" y2="104" stroke="currentColor" stroke-width="1.4"/><rect x="357" y="94" width="38" height="20" fill="none" stroke="#10b981" stroke-width="1.6"/><text x="376" y="88" text-anchor="middle" font-size="11" font-weight="600" fill="#10b981">Q</text><line x1="395" y1="104" x2="450" y2="104" stroke="currentColor" stroke-width="1.4"/><polyline points="150,148 205,148" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="205" y="138" width="38" height="20" fill="none" stroke="#f59e0b" stroke-width="1.6"/><text x="224" y="169" text-anchor="middle" font-size="11" font-weight="600" fill="#f59e0b">p</text><line x1="243" y1="148" x2="357" y2="148" stroke="currentColor" stroke-width="1.4"/><rect x="357" y="138" width="38" height="20" fill="none" stroke="#f59e0b" stroke-width="1.6"/><text x="376" y="169" text-anchor="middle" font-size="11" font-weight="600" fill="#f59e0b">q</text><line x1="395" y1="148" x2="450" y2="148" stroke="currentColor" stroke-width="1.4"/><line x1="300" y1="104" x2="300" y2="112" stroke="currentColor" stroke-width="1.4"/><circle cx="300" cy="126" r="14" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/><text x="300" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#8b5cf6">G</text><line x1="300" y1="140" x2="300" y2="148" stroke="currentColor" stroke-width="1.4"/><text x="300" y="220" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">When P/Q = p/q:  R_x = (P/Q)·S  (lead resistance r cancels completely)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 2.1: Kelvin's Double Bridge schematic showing outer ratio arms (P, Q), inner ratio arms (p, q), standard resistor S, and lead resistance r.</figcaption></figure>

#### 2.3 AC Bridges — Balance Equations & Phasor Summary

| Bridge | Measures | Balance Equations (Real & Imaginary) | Notes / Best Range |
|---|---|---|---|
| **Maxwell's L–C Bridge** | Inductance \(L_1\), \(R_1\) (via std \(C_4\)) | \(R_1 = \dfrac{R_2 R_3}{R_4}\), \(\quad L_1 = R_2 R_3 C_4\), \(\quad Q = \omega R_4 C_4\) | Medium-\(Q\) coils (\(1 < Q < 10\)); frequency-independent |
| **Anderson's Bridge** | Precise \(L_1\), \(R_1\) (via fixed \(C\)) | \(R_1 = \dfrac{R_2 R_3}{R_4} - r_1\), \(\quad L_1 = \dfrac{C R_3}{R_4}\big[r(R_2 + R_4) + R_2 R_4\big]\) | Low-\(Q\) coils (\(Q < 1\)); uses fixed \(C\) |
| **Schering Bridge** | Capacitance \(C_1\), dissipation factor \(\tan\delta\) | \(C_1 = C_2 \dfrac{R_4}{R_3}\), \(\quad R_1 = R_3 \dfrac{C_4}{C_2}\), \(\quad \tan\delta = \omega C_4 R_4\) | High-voltage cable/insulator dielectric loss |
| **Wien's Bridge** | Frequency \(f\) (or \(C\)) | \(f = \dfrac{1}{2\pi\sqrt{R_1 R_2 C_1 C_2}}\), \(\quad \dfrac{C_2}{C_1} = \dfrac{R_4}{R_3} - \dfrac{R_1}{R_2}\) | If \(R_1=R_2=R,\; C_1=C_2=C\): \(f = \dfrac{1}{2\pi RC}\) & \(R_4 = 2R_3\) |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 650 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="brA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#3b82f6"/></marker></defs><text x="160" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">Maxwell's L–C Bridge</text><polygon points="160,38 75,112 160,186 245,112" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="160" y1="38" x2="160" y2="95" stroke="currentColor" stroke-width="1.3"/><circle cx="160" cy="112" r="14" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.7"/><text x="160" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8b5cf6">D</text><line x1="160" y1="126" x2="160" y2="186" stroke="currentColor" stroke-width="1.3"/><text x="90" y="64" font-size="10.5" fill="#3b82f6" font-weight="600">Z₁: R₁ + jωL₁</text><text x="200" y="64" font-size="10.5" fill="currentColor">Z₂: R₂</text><text x="90" y="164" font-size="10.5" fill="currentColor">Z₃: R₃</text><text x="195" y="164" font-size="10.5" fill="#10b981" font-weight="600">Z₄: R₄ ∥ C₄</text><text x="160" y="208" text-anchor="middle" font-size="10.5" fill="currentColor">L₁ = R₂R₃C₄,  R₁ = R₂R₃ / R₄</text><line x1="322" y1="18" x2="322" y2="205" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="485" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#f59e0b">Schering Bridge &amp; Phasor Hint</text><polygon points="465,38 380,112 465,186 550,112" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="465" cy="112" r="14" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.7"/><text x="465" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8b5cf6">D</text><line x1="465" y1="38" x2="465" y2="98" stroke="currentColor" stroke-width="1.3"/><line x1="465" y1="126" x2="465" y2="186" stroke="currentColor" stroke-width="1.3"/><text x="394" y="64" font-size="10.5" fill="#f59e0b" font-weight="600">Z₁: r₁, C₁</text><text x="506" y="64" font-size="10.5" fill="#10b981" font-weight="600">Z₂: C₂ (std)</text><text x="394" y="164" font-size="10.5" fill="currentColor">Z₃: R₃</text><text x="504" y="164" font-size="10.5" fill="#ef4444" font-weight="600">Z₄: R₄ ∥ C₄</text><line x1="565" y1="125" x2="625" y2="125" stroke="currentColor" stroke-width="1.3"/><line x1="565" y1="125" x2="565" y2="62" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#brA)"/><line x1="565" y1="125" x2="583" y2="64" stroke="#ef4444" stroke-width="1.5"/><text x="588" y="68" font-size="9.5" fill="#ef4444">δ</text><text x="615" y="139" font-size="9.5" fill="currentColor">V_AB</text><text x="465" y="208" text-anchor="middle" font-size="10.5" fill="currentColor">C₁ = C₂(R₄/R₃),  tan δ = ωC₄R₄</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 2.2: AC bridge configurations — Maxwell's L–C bridge (left) and Schering HV capacitance/dielectric-loss bridge with loss-angle δ phasor (right).</figcaption></figure>

#### Worked Example — Module 2

**Example 2.1 (Schering Bridge):** A Schering bridge at \(f = 50\text{ Hz}\) balances with \(C_2 = 100\text{ pF}\), \(R_3 = 1000\,\Omega\), \(R_4 = 318.3\,\Omega\), and \(C_4 = 0.5\,\mu\text{F}\). Find \(C_1\), equivalent series resistance \(r_1\), and loss tangent \(\tan\delta\).
- **Step-by-step:**
  1. \(\omega = 2\pi(50) = 314.16\text{ rad/s}\).
  2. \(C_1 = C_2 \dfrac{R_4}{R_3} = 100\text{ pF} \times \dfrac{318.3}{1000} = 31.83\text{ pF}\).
  3. \(r_1 = R_3 \dfrac{C_4}{C_2} = 1000 \times \dfrac{0.5 \times 10^{-6}}{100 \times 10^{-12}} = 5\text{ M}\Omega\).
  4. \(\tan\delta = \omega C_4 R_4 = 314.16 \times 0.5 \times 10^{-6} \times 318.3 = 0.050\).
- **Answer:** \(C_1 = 31.83\text{ pF},\; r_1 = 5\text{ M}\Omega,\; \tan\delta = 0.05\).

---

### Module 3 — (14 Hours)

*Syllabus Coverage:* Measurement of resistance, power & energy, Measurements of low, medium & high resistance, Measurement of earth resistance – Earth Megger – Dynamometer type Wattmeter, Error & compensation – single phase energy meter – errors & compensation – three phase Energy meter (construction only) – Electronic energy meter (block diagram) – Trivector meters, Maximum Demand meters and TOD meters (concepts only), Power factor Meters.

#### 3.1 Resistance Measurement Classification

- **Low (\(< 1\,\Omega\)):** Kelvin's Double Bridge, Ammeter–Voltmeter (careful connection), Potentiometer.
- **Medium (\(1\,\Omega\text{–}100\text{ k}\Omega\)):** Wheatstone Bridge, PO Box, Ohmmeter.
- **High (\(> 100\text{ k}\Omega\)):** Direct deflection (with guard ring to bypass surface leakage), Loss-of-Charge method, **Megger** (hand-cranked/electronic insulation tester).
- **Earth Resistance & Earth Megger:** Uses the **fall-of-potential** 3-electrode method (Earth electrode \(E\), Potential spike \(P\) at 62% distance, Current spike \(C\)) with an AC square-wave source to avoid earth electrolysis & stray DC bias.

#### 3.2 Power, Energy, Demand & Power Factor Meters

- **Electrodynamometer Wattmeter:** Fixed current coils (CC) + movable pressure coil (PC). Deflection \(\theta \propto VI\cos\phi\).
  - *Errors:* Pressure coil inductance error (corrected by a **compensation capacitor** in parallel with PC multiplier), PC capacitance, eddy currents, stray fields, and connection error (use **compensated wattmeter** for low-PF loads).
  - *Correction factor for PC inductance (\(\beta = \tan^{-1}(\omega L_{pc}/R_{pc})\)):*
    $$P_{\text{true}} = \frac{\cos\phi}{\cos\beta\cos(\phi - \beta)}\,P_{\text{indicated}}$$
- **Single-Phase Induction Energy Meter:** Shunt magnet (voltage coil, \(\approx 90^\circ\) lag), series magnet (current coil), rotating aluminum disc, permanent **brake magnet** (braking torque \(\propto \text{speed}\)), and cyclometer register.
  - *Errors & Compensation:* **Phase lag error** (lagging adjustment copper shading band so \(\Phi_v\) lags \(V\) by exactly \(90^\circ\)); **Friction error** (shading loop light-load compensator); **Creeping** (slow disc rotation at no load — stopped by drilling **two opposite holes** in disc); **Temperature & Voltage** compensation.
- **Three-Phase Energy Meter:** Two single-phase induction elements on a common shaft (two-wattmeter principle for 3-wire) or three elements (for 4-wire).
- **Electronic Energy Meter:** Voltage divider + CT/shunt → **Multiplier ADC / DSP** → Microcontroller → LCD & optical pulse LED (`imp/kWh`). Zero moving parts, high accuracy across wide dynamic range, tamper detection.
- **Trivector Meter:** Simultaneously measures kWh, kVARh, and kVAh (vector sum \(\sqrt{\text{kWh}^2 + \text{kVARh}^2}\)). **Maximum Demand (MD) Meter:** Integrates load over 15/30-min demand windows (Merz-Price pointer) to penalize peak spikes. **TOD (Time-of-Day) Meter:** Logs energy into peak/normal/off-peak tariff registers.
- **Power Factor Meters:** Electrodynamometer crossed-coil type (no control spring!) — pointer aligns along the resultant torque equilibrium indicating \(\cos\phi\) directly.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 650 170" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="em3a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs><text x="325" y="20" text-anchor="middle" font-size="12.5" font-weight="700" fill="#3b82f6">Electronic Energy Meter — Functional Block Diagram</text><rect x="20" y="45" width="96" height="40" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/><text x="68" y="69" text-anchor="middle" font-size="10.5" fill="currentColor">Voltage Sensor</text><rect x="20" y="102" width="96" height="40" rx="6" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.6"/><text x="68" y="126" text-anchor="middle" font-size="10.5" fill="currentColor">CT / Shunt (I)</text><line x1="116" y1="65" x2="152" y2="82" stroke="currentColor" stroke-width="1.5" marker-end="url(#em3a)"/><line x1="116" y1="122" x2="152" y2="105" stroke="currentColor" stroke-width="1.5" marker-end="url(#em3a)"/><rect x="155" y="62" width="110" height="62" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.8"/><text x="210" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">Signal Cond.</text><text x="210" y="104" text-anchor="middle" font-size="10" fill="currentColor">&amp; Dual ADC</text><line x1="265" y1="93" x2="298" y2="93" stroke="currentColor" stroke-width="1.5" marker-end="url(#em3a)"/><rect x="300" y="62" width="112" height="62" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.8"/><text x="356" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8b5cf6">DSP / Multiplier</text><text x="356" y="104" text-anchor="middle" font-size="10" fill="currentColor">Σ v[n]·i[n] → kWh</text><line x1="412" y1="93" x2="444" y2="93" stroke="currentColor" stroke-width="1.5" marker-end="url(#em3a)"/><rect x="446" y="45" width="96" height="97" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/><text x="494" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b82f6">MCU + NVM</text><text x="494" y="96" text-anchor="middle" font-size="9.5" fill="currentColor">RTC (TOD)</text><text x="494" y="112" text-anchor="middle" font-size="9.5" fill="currentColor">Tamper Log</text><line x1="542" y1="68" x2="564" y2="68" stroke="currentColor" stroke-width="1.5" marker-end="url(#em3a)"/><line x1="542" y1="118" x2="564" y2="118" stroke="currentColor" stroke-width="1.5" marker-end="url(#em3a)"/><rect x="566" y="48" width="68" height="38" rx="6" fill="rgba(148,163,184,0.12)" stroke="currentColor" stroke-width="1.4"/><text x="600" y="71" text-anchor="middle" font-size="10" fill="currentColor">LCD</text><rect x="566" y="99" width="68" height="38" rx="6" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.4"/><text x="600" y="116" text-anchor="middle" font-size="9.5" fill="#ef4444">Pulse LED</text><text x="600" y="129" text-anchor="middle" font-size="8.5" fill="currentColor">/ AMI</text><text x="325" y="159" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">Auxiliary DC SMPS powers ADC, DSP, MCU &amp; display continuously from line voltage.</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 3.1: Functional block diagram of a modern digital/electronic energy meter supporting kWh, TOD registers, and calibration pulses.</figcaption></figure>

#### Worked Example — Module 3

**Example 3.1 (Wattmeter PC Inductance Error):** A wattmeter with \(R_{pc} = 2000\,\Omega,\; L_{pc} = 10\text{ mH}\) reads \(500\text{ W}\) at \(50\text{ Hz}\) on a load with \(0.5\) lagging PF (\(\phi = 60^\circ\)). Find the true power and percentage error.
- **Step-by-step:**
  1. \(\omega L_{pc} = 2\pi(50)(0.01) = 3.1416\,\Omega \implies \tan\beta = \frac{3.1416}{2000} = 0.001571 \implies \beta = 0.090^\circ\).
  2. \(P_{\text{true}} = \dfrac{\cos 60^\circ}{\cos 0.09^\circ \cos(60^\circ - 0.09^\circ)} \times 500 = \dfrac{0.5}{1.0 \times 0.50136} \times 500 = 498.64\text{ W}\).
  3. Percentage error \(= \dfrac{500 - 498.64}{498.64}\times 100\% = +0.27\%\) (reads **high** on lagging PF!).
- **Answer:** \(P_{\text{true}} = 498.64\text{ W}\); error \(= +0.27\%\) (high).

---

### Module 4 — (10 Hours)

*Syllabus Coverage:* Instrument Transformers: Principle of Current and Potential transformers – ratio & phase angle error, applications – Measurement of speed – Measurement of frequency – Calibration of meters: Ammeters, voltmeters, wattmeters, energy meters.

#### 4.1 Current Transformer (CT) & Potential Transformer (PT)

Used to step down high AC currents/voltages to safe standard instrument ratings (**CT secondary: 5 A or 1 A; PT secondary: 110 V**) and provide galvanic isolation.
- **Nominal Ratio:** \(K_n = I_p/I_s\) (CT) or \(V_p/V_s\) (PT); **Actual Transformation Ratio:** \(R\).
- **CT Ratios & Errors** (with secondary phase angle \(\delta\), turns ratio \(n = N_s/N_p\), no-load components \(I_m, I_c\)):
  $$R \approx n + \frac{I_c\cos\delta + I_m\sin\delta}{I_s}, \qquad \theta \approx \frac{180^\circ}{\pi}\left(\frac{I_m\cos\delta - I_c\sin\delta}{n I_s}\right)$$
  $$\%\text{Ratio Error} = \frac{K_n - R}{R}\times 100\%$$
- **Critical Safety Rule:** **NEVER open-circuit an energized CT secondary!** Without opposing secondary ampere-turns, the entire primary current becomes magnetizing current, driving the core into deep saturation with dangerously high induced peak voltages (insulation breakdown & shock hazard) and residual magnetization errors.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ctP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker><marker id="ctB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#3b82f6"/></marker><marker id="ctR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#ef4444"/></marker><marker id="ctG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#10b981"/></marker></defs><line x1="170" y1="120" x2="310" y2="120" stroke="currentColor" stroke-width="1.5" marker-end="url(#ctP)"/><text x="316" y="124" font-size="11" fill="currentColor">Φ (flux ref.)</text><line x1="170" y1="120" x2="170" y2="30" stroke="currentColor" stroke-width="1.5" marker-end="url(#ctP)"/><text x="164" y="25" text-anchor="end" font-size="11" fill="currentColor">E_p (ref)</text><line x1="170" y1="120" x2="170" y2="195" stroke="currentColor" stroke-width="1.5" marker-end="url(#ctP)"/><text x="164" y="205" text-anchor="end" font-size="11" fill="currentColor">E_s</text><line x1="170" y1="120" x2="215" y2="120" stroke="#10b981" stroke-width="2" marker-end="url(#ctG)"/><text x="200" y="135" font-size="10.5" fill="#10b981">I_m</text><line x1="215" y1="120" x2="215" y2="92" stroke="#10b981" stroke-width="2" marker-end="url(#ctG)"/><text x="221" y="108" font-size="10.5" fill="#10b981">I_c</text><line x1="170" y1="120" x2="215" y2="92" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#ctP)"/><text x="193" y="88" font-size="10.5" fill="#f59e0b" font-weight="600">I₀</text><line x1="170" y1="120" x2="232" y2="178" stroke="#3b82f6" stroke-width="2" marker-end="url(#ctB)"/><text x="237" y="182" font-size="11" fill="#3b82f6" font-weight="600">I_s</text><line x1="170" y1="120" x2="108" y2="62" stroke="#3b82f6" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#ctB)"/><text x="72" y="64" font-size="11" fill="#3b82f6">n·I_s (rev)</text><line x1="108" y1="62" x2="153" y2="34" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="3,2"/><line x1="170" y1="120" x2="153" y2="34" stroke="#ef4444" stroke-width="2.2" marker-end="url(#ctR)"/><text x="148" y="34" text-anchor="end" font-size="11.5" font-weight="700" fill="#ef4444">I_p</text><path d="M 157 76 A 46 46 0 0 0 135 88" fill="none" stroke="#8b5cf6" stroke-width="1.6"/><text x="130" y="79" font-size="11" fill="#8b5cf6" font-weight="700">θ</text><rect x="360" y="35" width="220" height="150" rx="8" fill="rgba(59,130,246,0.05)" stroke="rgba(148,163,184,0.35)"/><text x="376" y="60" font-size="12" font-weight="700" fill="currentColor">Key CT Error Quantities</text><text x="376" y="86" font-size="11" fill="#ef4444">• θ = phase angle between I_p</text><text x="386" y="102" font-size="11" fill="#ef4444">  and reversed n·I_s</text><text x="376" y="126" font-size="11" fill="#10b981">• Minimize I₀ (high-μ core:</text><text x="386" y="142" font-size="11" fill="#10b981">  silicon steel / permalloy)</text><text x="376" y="166" font-size="11" fill="#3b82f6">• Low burden Z_b lowers errors</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 4.1: Simplified phasor diagram of a Current Transformer (CT) illustrating magnetizing current I_m, core-loss current I_c, phase angle error θ, and ratio error origin.</figcaption></figure>

#### 4.2 Speed, Frequency Measurement & Meter Calibration

- **Speed:** Mechanical/centrifugal tachometers, eddy-current drag-cup tachometers, DC/AC tachogenerators, optical/Hall proximity tachometers, and **stroboscopes** (non-contact optical freezing at \(f_s = N/60\) flashes/s).
- **Frequency:** Vibrating-reed (mechanical resonance), Weston moving-iron ratio meter, electrical resonance meter, Wien bridge, and digital counter-timer frequency meter.
- **Calibration Summary:** *Ammeter/Voltmeter* → DC potentiometer + standard shunt/volt-ratio box (or standard comparison). *Wattmeter* → phantom loading / DC potentiometer at zero phase. *Energy meter* → compare dial/pulse energy against precision wattmeter × stopwatch time (`% Error = (E_m − E_t)/E_t × 100%`).

#### Worked Example — Module 4

**Example 4.1 (CT Ratio & Phase Angle Error):** A 1000/5 A CT has \(n = 199\) turns ratio, secondary current \(I_s = 5\text{ A}\) at lagging secondary angle \(\delta = 30^\circ\), magnetizing current \(I_m = 6\text{ A}\), and core-loss current \(I_c = 2\text{ A}\). Find actual ratio \(R\), percentage ratio error, and phase angle error \(\theta\).
- **Step-by-step:**
  1. \(R = 199 + \dfrac{2\cos 30^\circ + 6\sin 30^\circ}{5} = 199 + \dfrac{1.732 + 3.0}{5} = 199 + 0.946 = 199.95\).
  2. \(\%\text{Ratio Error} = \dfrac{200 - 199.95}{199.95}\times 100\% = +0.025\%\).
  3. \(\theta = \dfrac{180^\circ}{\pi}\left(\dfrac{6\cos 30^\circ - 2\sin 30^\circ}{199 \times 5}\right) = 57.296\left(\dfrac{5.196 - 1.0}{995}\right) = +0.242^\circ\).
- **Answer:** \(R = 199.95,\; \text{Ratio Error} = +0.025\%,\; \theta = +0.242^\circ\) (secondary reversed leads primary).

---

### Module 5 — (12 Hours)

*Syllabus Coverage:* Magnetic Measurements: Measurement of flux and permeability – flux meters, BH Curve and permeability measurements. Digital Measurements: Electronic voltmeter, basic DC voltmeter and AC voltmeter using rectifiers. CRO – principle – measurement of voltage, current and frequency – multi channel oscilloscopes – digital storage oscilloscope (Concepts only).

#### 5.1 Magnetic Measurements

- **Ballistic Galvanometer (BG):** Measures transient charge \(q = \int i\,dt\) proportional to first throw \(\theta_1\), giving flux change \(\Delta\Phi = \dfrac{q R}{N}\).
- **Grassot Fluxmeter:** Heavily damped moving-coil instrument with **negligible control torque** — pointer remains stationary after flux change, reading \(\Delta\Phi\) directly regardless of speed of cutting flux.
- **B–H Curve (Method of Reversals):** Ring specimen wound with primary magnetizing coil (\(H = N_1 I / l\)) and secondary search coil (\(N_2\)) connected to BG/fluxmeter. Reversing current \(I\) flips flux by \(2\Phi\), giving \(B = \dfrac{\Phi}{A}\) and permeability \(\mu = \dfrac{B}{H}\).

#### 5.2 Electronic/Digital Voltmeters & Oscilloscopes (CRO / DSO)

- **Electronic Voltmeter (FET/Op-Amp VM):** Very high input impedance (\(10\text{ M}\Omega+\)), eliminating circuit loading errors; AC measurements rectify (half/full-wave precision rectifier) before DC readout.
- **Cathode Ray Oscilloscope (CRO):** Thermionic electron gun → focusing/accelerating anodes → vertical (Y) and horizontal (X) electrostatic deflection plates → phosphor screen.
  - **Electrostatic deflection:** \(D = \dfrac{L l_d V_d}{2 d V_a}\); **deflection sensitivity** \(S = D/V_d\) (m/V).
  - **Measurements:** \(V_{p\text{-}p} = (\text{div})\times(\text{V/div})\); \(I = V_R / R_{\text{shunt}}\); \(T = (\text{div})\times(\text{Time/div})\), \(f = 1/T\); **Lissajous patterns** for phase difference \(\sin\phi = y_1/y_2\) (intercept/max) and frequency ratio \(\dfrac{f_y}{f_x} = \dfrac{\text{horizontal tangencies}}{\text{vertical tangencies}}\).
- **Multi-Channel Oscilloscopes:** *Dual-trace* (single electron beam, alternate/chop mode) vs. *Dual-beam* (two independent electron guns, true simultaneous high-speed capture).
- **Digital Storage Oscilloscope (DSO):** Input attenuator → Sample-and-Hold → fast **ADC** → Digital Memory → Trigger/MCU → LCD display. Captures single-shot transients, supports pre-trigger viewing, FFT, and cursor math.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 650 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="325" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Lissajous Figures (f_x = f_y, Equal Amplitude) — Phase Shift φ</text><rect x="28" y="36" width="110" height="110" rx="6" fill="rgba(59,130,246,0.05)" stroke="rgba(148,163,184,0.35)"/><line x1="48" y1="126" x2="118" y2="56" stroke="#3b82f6" stroke-width="2.2"/><text x="83" y="164" text-anchor="middle" font-size="11" fill="#3b82f6">φ = 0°</text><rect x="150" y="36" width="110" height="110" rx="6" fill="rgba(16,185,129,0.05)" stroke="rgba(148,163,184,0.35)"/><ellipse cx="205" cy="91" rx="40" ry="18" transform="rotate(-45 205 91)" fill="none" stroke="#10b981" stroke-width="2.2"/><text x="205" y="164" text-anchor="middle" font-size="11" fill="#10b981">φ = 45° / 315°</text><rect x="272" y="36" width="110" height="110" rx="6" fill="rgba(239,68,68,0.05)" stroke="rgba(148,163,184,0.35)"/><circle cx="327" cy="91" r="34" fill="none" stroke="#ef4444" stroke-width="2.2"/><text x="327" y="164" text-anchor="middle" font-size="11" fill="#ef4444">φ = 90° / 270°</text><rect x="394" y="36" width="110" height="110" rx="6" fill="rgba(245,158,11,0.05)" stroke="rgba(148,163,184,0.35)"/><ellipse cx="449" cy="91" rx="40" ry="18" transform="rotate(45 449 91)" fill="none" stroke="#f59e0b" stroke-width="2.2"/><text x="449" y="164" text-anchor="middle" font-size="11" fill="#f59e0b">φ = 135° / 225°</text><rect x="516" y="36" width="110" height="110" rx="6" fill="rgba(139,92,246,0.05)" stroke="rgba(148,163,184,0.35)"/><line x1="536" y1="56" x2="606" y2="126" stroke="#8b5cf6" stroke-width="2.2"/><text x="571" y="164" text-anchor="middle" font-size="11" fill="#8b5cf6">φ = 180°</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 5.1: CRO Lissajous phase-angle patterns obtained by applying equal-frequency sine waves to X and Y inputs: sin φ = y₁ / y₂.</figcaption></figure>

#### Worked Example — Module 5

**Example 5.1 (CRO Deflection Sensitivity):** A CRT has \(V_a = 1500\text{ V}\), plate length \(l_d = 2\text{ cm}\), plate spacing \(d = 0.5\text{ cm}\), and screen distance \(L = 20\text{ cm}\). Calculate the deflection sensitivity and deflection factor.
- **Step-by-step:**
  1. \(S = \dfrac{D}{V_d} = \dfrac{L l_d}{2 d V_a} = \dfrac{0.20 \times 0.02}{2 \times 0.005 \times 1500} = \dfrac{0.004}{15} = 2.667 \times 10^{-4}\text{ m/V} = 0.267\text{ mm/V}\).
  2. Deflection factor \(G = 1/S = 3.75\text{ V/mm}\).
- **Answer:** Sensitivity \(= 0.267\text{ mm/V}\); Deflection factor \(= 3.75\text{ V/mm}\).

---

## Practice Problems

1. A moving-coil ammeter has \(R_m = 5\,\Omega\) and FSD current \(20\text{ mA}\). Find the shunt needed to measure \(0\text{–}5\text{ A}\).
   - *Final Answer:* \(R_s = 0.02008\,\Omega \approx 20.1\text{ m}\Omega\).
2. In a Maxwell L–C bridge, \(R_2 = 1\text{ k}\Omega,\; R_3 = 2\text{ k}\Omega,\; R_4 = 4\text{ k}\Omega,\; C_4 = 0.2\,\mu\text{F}\). Find \(R_1\), \(L_1\), and \(Q\) at \(f = 100\text{ Hz}\).
   - *Final Answer:* \(R_1 = 500\,\Omega,\; L_1 = 0.4\text{ H},\; Q \approx 0.503\).
3. A single-phase energy meter has meter constant \(1200\text{ rev/kWh}\). On a constant load of \(230\text{ V},\; 10\text{ A}\) at \(0.8\) PF, it makes \(35\) revolutions in \(60\text{ s}\). Find the percentage error.
   - *Final Answer:* True energy \(= 0.03067\text{ kWh}\), Measured \(= 0.02917\text{ kWh}\), Error \(= -4.89\%\) (slow).
4. A Lissajous ellipse shows y-intercept \(y_1 = 2.0\text{ div}\) and maximum y-amplitude \(y_2 = 4.0\text{ div}\) in the 1st/3rd quadrants. Find the phase angle \(\phi\).
   - *Final Answer:* \(\phi = 30^\circ\) (or \(330^\circ\)).
5. Explain why an analog meter with a high \(R_m/I_m\) specification (`20 kΩ/V`) introduces less loading error than a `1 kΩ/V` meter when measuring voltage across a \(100\text{ k}\Omega\) resistor.
   - *Final Answer:* On the 10 V range, the \(20\text{ k}\Omega/\text{V}\) meter presents \(200\text{ k}\Omega\) (smaller shunting effect) vs. only \(10\text{ k}\Omega\) for the \(1\text{ k}\Omega/\text{V}\) meter (severe voltage sag).

---

## Text Books

1. Golding E.W, Electrical Measurements and Measuring Instruments, Wheeler and Co.
2. Sawhney A.K, Electrical and Electronic Instrumentation and Measurements, Dhanpat Rai and Co.

## References

1. Albert D. Helfrick and William D. Cooper, Modern Electronic Instrumentation and measurement Technique, PHI,
2. JB Gupta, Electrical and Electronic Instrumentation and Measurements, S.K.Kataria &Sons
3. Deobelin, Measurement systems: Application and Design, 5e, Tata McGraw –Hill Education New Delhi
4. S.Kamakshaiah, Electrical Measurements and measuring instruments, I K international Publishing House.

## Notes & Resources

*Always remember the golden AC-bridge rule: equate real and imaginary parts of \(Z_1 Z_4 = Z_2 Z_3\) separately, and double-check units (mH, \(\mu\)F, pF, k\(\Omega\)).*
