---
title: "EE 010 706 L03 — Power Quality"
linkTitle: "Power Quality"
weight: 80
description: "MGU B.Tech EE (2010 Scheme) · Semester 7 · EE 010 706 L03 — Power Quality (4 credits)."
tags: ["B.Tech EE", "Semester 7", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 706 L03`
- **Semester:** Semester 7
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** As per MGU 2010 scheme
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 79–80)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

Lecture 2 hours and Tutorial 2 hours per week

## Objectives

- To impart the basic concepts of Power quality the various measures to improve power
quality

### Module 1 — (12 Hours)

Definition of power quality- power quality progression-power quality terminology –power
issues- susceptibility criteria-cause and effects – treatment criteria-PQ weak links-
interdependence – Stress-strain criteria –PQ Vs equipment immunity- classification of PQ
issues-PQ measures and standards .

### Module 2 — (12 Hours)

Power frequency disturbances.
Introduction –Common power frequency disturbances- voltage sags-voltage swells
Cures for low frequency disturbances:- Isolation transformers- voltage regulators-static
uninterruptible power source systems-Rotary uninterruptible power source units-voltage
tolerance criteria. Conclusions

### Module 3 — (12 Hours)

Electrical Transients:-
Impulsive transients-oscillatory transients-transient system model.
Sources of transient over voltages:- Capacitor switching-magnification of capacitor-
switching transients-Lightening –Ferro resonance- other switching transients-principles of
over voltage protection- Devices for over voltage protection:- surge arresters and transient
voltage surge suppressers- low pass filters- low impedance power conditioners- utility surge
arresters. Switching transient problems with loads:- transients from load switching-
transformer energizing :– Computer tool for transients analysis

### Module 4 — (12 Hours)

Harmonics:- Definition –harmonic distortion –voltage vs. current distortion- harmonics vs.
transients .
Power system quantities under non sinusoidal conditions:- Active, reactive and apparent
power- power factor- displacement and true harmonic phase sequences- triplen harmonics
.Effects of harmonics on power system devices- THD,TIF ,DIN .

### Module 5 — (12 Hours)

Power Quality monitoring (basic ideas only needed)-Power quality measurements
equipment:- Wiring & grounding testers-multimeters- Oscilloscope-disturbance analyzer-
spectrum analyzer and harmonic analyzer-combination disturbance & harmonic analyzer-
flicker meter-smart power quality monitors- transducer requirements.

## Text Books

1. Surya Santoso, H Wayne Beaty, Roger C Dugan, Mark F McGranaghan, Electrical Power
System Quality, McGraw Hill, 2002
2. C. Sankaran , Power Quality, CRC Press

## References

1 Fuchs,Power Quality in Power systems and Electrical Machines; Elsevier Publications, 2009
2.G T Heydt, Electric Power Quality, West Lafayette, Stars in a circle Publications,1991
3 Jose Arillaga and Newille R Watson, Power System Harmonics, John Wiely,2003
4. J Arrilaga Power System Quality Assessment, John Wiley,2000
5. Math H Bollen, Understanding Power Quality Problems, IEEE Press Standard Publishers,
Delhi,2001

## Notes & Resources

---

### Module 1 — Power Quality Fundamentals, Terminology & Standards

#### 1. Definition & Progression of Power Quality

According to IEEE Std 1159 / Dugan et al., a **Power Quality (PQ) problem** is *any power problem manifested in voltage, current, or frequency deviations that results in failure or misoperation of customer equipment*. Notice the distinction: utilities supply voltage, loads draw current — together, source impedance \(Z_s\) couples distorted load currents into voltage distortion (\(V_h = -Z_s(h) I_h\)).

**Progression of PQ concern:** Electro-mechanical loads (incandescent lamps, induction motors) tolerated large voltage swings; modern microprocessor-based controls, PLCs, VFDs, data centers, and SMPS power supplies are simultaneously **more sensitive** to disturbances *and* **major sources** of harmonic distortion.

#### 2. Susceptibility, Weak Links, Interdependence & Stress–Strain Criteria

- **PQ Weak Links:** Equipment performance is limited by the single weakest subsystem (e.g., an under-sized DC-link capacitor, ungrounded shield, sensitive PLC relay drop-out coil, or missing SPD).
- **Interdependence:** Fixing one disturbance may aggravate another (e.g., adding shunt capacitor banks to correct displacement PF can create parallel harmonic resonance!).
- **Stress–Strain Criteria:** *Stress* represents the electrical disturbance imposed by the supply (magnitude, duration, energy \(I^2 t\), \(dv/dt\)). *Strain* represents the equipment's physical degradation or malfunction (insulation breakdown, thermal overload, logic reset). Reliable design demands:
  $$\text{Equipment Immunity (Strength)} > \text{Supply Disturbance (Stress)}$$

#### 3. IEEE 1159 Classification of PQ Events & Key Standards

| Category | Typical Spectral Content | Typical Duration | Typical Voltage Magnitude |
| :--- | :--- | :--- | :--- |
| **Impulsive Transient** | 5 ns – 0.1 ms rise | \(<50\text{ ns}\) to \(>1\text{ ms}\) | — |
| **Oscillatory Transient** | \(<5\text{ kHz}\) to \(5\text{ MHz}\) | \(0.3\text{–}50\text{ ms}\) | 0 – 4 pu (up to 8 pu) |
| **Voltage Sag (Dip)** | Fundamental | 0.5 cycles – 1 min | **0.10 – 0.90 pu** |
| **Voltage Swell** | Fundamental | 0.5 cycles – 1 min | **1.10 – 1.80 pu** |
| **Interruption** | Fundamental | 0.5 cycles – \(>1\text{ min}\) | **\(< 0.10\text{ pu}\)** |
| **Undervoltage / Overvoltage** | Fundamental | \(> 1\text{ min}\) | 0.8–0.9 pu / 1.1–1.2 pu |
| **Waveform Distortion** | DC offset, harmonics, notches, noise | Steady state | 0 – 20% THD |
| **Voltage Fluctuations (Flicker)** | \(<25\text{ Hz}\) envelope | Intermittent | 0.1 – 7% |

**Major PQ Standards:**
- **IEEE 519:** Harmonic control limits at the Point of Common Coupling (PCC) (voltage THD \(\le 5\%\) for \(\le 69\text{ kV}\), TDD limits based on \(I_{\text{SC}}/I_L\)).
- **IEEE 1159:** Recommended practice for monitoring electric power quality.
- **IEC 61000-4-30 / 4-7 / 4-15:** PQ measurement accuracy, harmonic grouping, and flickermeter standards.
- **ITIC (formerly CBEMA) Curve:** Envelope of acceptable voltage magnitude vs duration for IT/sensitive equipment.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 305" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <text x="410" y="24" text-anchor="middle" font-weight="700" font-size="13">ITIC (CBEMA) Voltage Tolerance Curve — Equipment Immunity Envelope</text>
    <!-- Axes -->
    <line x1="90" y1="255" x2="760" y2="255" stroke="currentColor" stroke-width="1.8"/>
    <line x1="90" y1="255" x2="90" y2="42" stroke="currentColor" stroke-width="1.8"/>
    <text x="425" y="294" text-anchor="middle" font-weight="700">Disturbance Duration (log scale)</text>
    <text x="36" y="150" text-anchor="middle" font-weight="700" transform="rotate(-90 36 150)">RMS / Peak Voltage (% of Nominal)</text>
    <!-- Y gridlines & ticks: 0% at y=255, 100% at y=165, 200% at y=75 -->
    <line x1="90" y1="165" x2="760" y2="165" stroke="currentColor" stroke-opacity="0.25" stroke-dasharray="4,4"/>
    <text x="82" y="259" text-anchor="end" font-size="10">0%</text>
    <text x="82" y="196" text-anchor="end" font-size="10">70%</text>
    <text x="82" y="182" text-anchor="end" font-size="10">80%</text>
    <text x="82" y="169" text-anchor="end" font-size="10" font-weight="700">100%</text>
    <text x="82" y="156" text-anchor="end" font-size="10">110%</text>
    <text x="82" y="147" text-anchor="end" font-size="10">120%</text>
    <text x="82" y="132" text-anchor="end" font-size="10">140%</text>
    <text x="82" y="79" text-anchor="end" font-size="10">200%</text>
    <!-- X ticks -->
    <text x="115" y="272" text-anchor="middle" font-size="9.5">1 μs</text>
    <text x="200" y="272" text-anchor="middle" font-size="9.5">1 ms</text>
    <text x="290" y="272" text-anchor="middle" font-size="9.5">10 ms</text>
    <text x="360" y="272" text-anchor="middle" font-size="9.5">20 ms</text>
    <text x="455" y="272" text-anchor="middle" font-size="9.5">0.5 s</text>
    <text x="580" y="272" text-anchor="middle" font-size="9.5">10 s</text>
    <text x="720" y="272" text-anchor="middle" font-size="9.5">&gt;10 s</text>
    <!-- Shaded Prohibited Region (top) -->
    <path d="M90,42 L760,42 L760,154 L455,154 L455,146 L250,146 L250,128 L175,128 Q135,90 115,62 L90,62 Z" fill="rgba(239,68,68,0.13)"/>
    <!-- Shaded No-Damage / Drop-out Region (bottom) -->
    <path d="M360,255 L360,192 L455,192 L455,183 L580,183 L580,174 L760,174 L760,255 Z" fill="rgba(245,158,11,0.15)"/>
    <!-- Upper ITIC boundary (red) -->
    <path d="M120,60 Q145,100 185,128 L250,128 L250,146 L455,146 L455,154 L760,154" fill="none" stroke="#ef4444" stroke-width="2.6"/>
    <!-- Lower ITIC boundary (blue) -->
    <path d="M360,255 L360,192 L455,192 L455,183 L580,183 L580,174 L760,174" fill="none" stroke="#3b82f6" stroke-width="2.6"/>
    <!-- Zone Labels -->
    <text x="480" y="92" text-anchor="middle" fill="#ef4444" font-weight="700" font-size="12">PROHIBITED REGION (Damage Risk)</text>
    <text x="235" y="182" text-anchor="middle" fill="#10b981" font-weight="700" font-size="11.5">NO-INTERRUPTION</text>
    <text x="235" y="198" text-anchor="middle" fill="#10b981" font-weight="700" font-size="11.5">ZONE (Normal Operation)</text>
    <text x="645" y="167" text-anchor="middle" fill="#10b981" font-weight="600" font-size="9.5">±10% steady-state</text>
    <text x="580" y="226" text-anchor="middle" fill="#f59e0b" font-weight="700" font-size="11.5">NO-DAMAGE REGION (Trip / Reset Possible)</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: ITIC (CBEMA) voltage tolerance curve defining equipment immunity limits for sags, swells, and transients.</figcaption></figure>

#### Worked Example 1.1 — Disturbance Classification & SARFI Index Note
**Problem:** A sensitive facility monitored over one year records the following RMS events on its 415 V bus: (i) 0.65 pu for 120 ms, (ii) 1.22 pu for 80 ms, (iii) 0.04 pu for 2.5 s, and (iv) 0.86 pu for 4 minutes. Classify each event per IEEE 1159 and evaluate whether event (i) falls inside the ITIC no-interruption zone.

**Solution:**
- **(i) 0.65 pu (65%), 120 ms (6 cycles at 50 Hz):** **Instantaneous Voltage Sag (Dip)** (0.1–0.9 pu, 0.5–30 cycles). On the ITIC curve, at 120 ms the lower limit is **70%** (0.70 pu), so 65% falls inside the **No-Damage Region** (ride-through failure / PLC trip likely unless mitigated!).
- **(ii) 1.22 pu, 80 ms (4 cycles):** **Instantaneous Voltage Swell** (1.1–1.8 pu, 0.5–30 cycles).
- **(iii) 0.04 pu, 2.5 s:** **Momentary Interruption** (\(<0.1\) pu, 0.5 cycles–3 s).
- **(iv) 0.86 pu, 4 min:** **Undervoltage** (0.8–0.9 pu, \(>1\text{ min}\)).

---

### Module 2 — Power Frequency Disturbances & Mitigation

#### 1. Voltage Sags, Swells & Waveforms

- **Voltage Sag (Dip):** Sudden drop in RMS voltage to 10%–90% of nominal for 0.5 cycles to 1 min. Most common causes: remote **short-circuit faults**, large induction motor starting, and transformer energization.
- **Voltage Divider Model for Radial Feeder Sags:** When a fault occurs at a parallel feeder bus with fault impedance \(Z_f\) from the PCC and source impedance \(Z_s\):
  $$\mathbf{V}_{\text{sag}} = \frac{\mathbf{Z}_f}{\mathbf{Z}_s + \mathbf{Z}_f} \mathbf{E}_s$$
  Notice the sag causes both a **magnitude drop** and a **phase-angle jump** \(\Delta\psi = \arg(\mathbf{V}_{\text{sag}})\).
- **Voltage Swell:** Momentary rise to 110%–180% of nominal; commonly caused by **single-line-to-ground (SLG) faults** (healthy phase voltage rises on ungrounded/high-impedance-grounded systems), abrupt switching off of heavy loads, or over-sized capacitor switching.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 275" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10.5" fill="currentColor">
    <!-- 4 stacked waveform panels (2x2 grid) -->
    <!-- Top Left: Voltage Sag -->
    <rect x="16" y="16" width="388" height="118" rx="6" fill="rgba(59,130,246,0.04)" stroke="currentColor" stroke-opacity="0.25"/>
    <text x="210" y="34" text-anchor="middle" font-weight="700" fill="#3b82f6">Voltage Sag (Dip: 0.1–0.9 pu)</text>
    <line x1="30" y1="78" x2="390" y2="78" stroke="currentColor" stroke-opacity="0.35"/>
    <path d="M35,78 Q48,42 61,78 T87,78 T113,78 T139,78 Q152,62 165,78 T191,78 T217,78 T243,78 T269,78 Q282,42 295,78 T321,78 T347,78 T373,78" fill="none" stroke="#3b82f6" stroke-width="2.1"/>
    <rect x="139" y="54" width="130" height="48" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-dasharray="3,3" stroke-opacity="0.6"/>
    <text x="204" y="124" text-anchor="middle" font-size="9.5" opacity="0.85">Fault on adjacent feeder / motor start</text>

    <!-- Top Right: Voltage Swell -->
    <rect x="416" y="16" width="388" height="118" rx="6" fill="rgba(245,158,11,0.04)" stroke="currentColor" stroke-opacity="0.25"/>
    <text x="610" y="34" text-anchor="middle" font-weight="700" fill="#f59e0b">Voltage Swell (1.1–1.8 pu)</text>
    <line x1="430" y1="78" x2="790" y2="78" stroke="currentColor" stroke-opacity="0.35"/>
    <path d="M435,78 Q448,56 461,78 T487,78 T513,78 T539,78 Q552,36 565,78 T591,78 T617,78 T643,78 T669,78 Q682,56 695,78 T721,78 T747,78 T773,78" fill="none" stroke="#f59e0b" stroke-width="2.1"/>
    <text x="610" y="124" text-anchor="middle" font-size="9.5" opacity="0.85">Healthy phases during SLG fault / load rejection</text>

    <!-- Bottom Left: Impulsive Transient -->
    <rect x="16" y="146" width="388" height="118" rx="6" fill="rgba(239,68,68,0.04)" stroke="currentColor" stroke-opacity="0.25"/>
    <text x="210" y="164" text-anchor="middle" font-weight="700" fill="#ef4444">Impulsive Transient (Lightning / ESD)</text>
    <line x1="30" y1="210" x2="390" y2="210" stroke="currentColor" stroke-opacity="0.35"/>
    <path d="M35,210 Q55,176 75,210 T115,210 T155,210 Q168,192 178,184 L182,162 L187,196 Q197,208 205,210 T245,210 T285,210 T325,210 T365,210" fill="none" stroke="#ef4444" stroke-width="2.1"/>
    <text x="210" y="254" text-anchor="middle" font-size="9.5" opacity="0.85">Unidirectional, ns–μs rise, high peak energy</text>

    <!-- Bottom Right: Oscillatory Transient -->
    <rect x="416" y="146" width="388" height="118" rx="6" fill="rgba(139,92,246,0.04)" stroke="currentColor" stroke-opacity="0.25"/>
    <text x="610" y="164" text-anchor="middle" font-weight="700" fill="#8b5cf6">Oscillatory Transient (Cap Switching)</text>
    <line x1="430" y1="210" x2="790" y2="210" stroke="currentColor" stroke-opacity="0.35"/>
    <path d="M435,210 Q455,176 475,210 T515,210 Q522,160 529,218 Q536,168 543,214 Q550,180 558,206 Q566,188 575,204 Q590,192 610,210 T650,210 T690,210 T730,210 T770,210" fill="none" stroke="#8b5cf6" stroke-width="2.1"/>
    <text x="610" y="254" text-anchor="middle" font-size="9.5" opacity="0.85">Decaying ring wave (300 Hz–5 kHz typical)</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.2: Canonical Power Quality voltage waveforms — sag, swell, impulsive lightning transient, and oscillatory capacitor-switching transient.</figcaption></figure>

#### 2. Cures for Low-Frequency Disturbances

- **Isolation Transformers:** Shielded primary–secondary windings block common-mode noise and break ground loops (e.g., \(\Delta\)–Y isolates zero-sequence triplen harmonics).
- **Voltage Regulators:** OLTC transformers (slow, seconds), Ferroresonant / Constant Voltage Transformers (CVT, fast regulation + harmonic clipping), electronic tap changers.
- **Static UPS Systems:** *Offline/Standby* (transfer time 4–10 ms), *Line-Interactive*, and **Online Double-Conversion UPS** (zero transfer time; AC \(\to\) DC \(\to\) battery bus \(\to\) AC isolates load completely from sags, swells, transients, and frequency shifts).
- **Rotary UPS:** Motor–generator set with heavy flywheel or diesel backup; stores kinetic energy \(E = \frac{1}{2} J \omega^2\) for clean sinusoidal output and high fault-current capacity.
- **Custom Power Devices (DVR, Shunt APF, UPQC):** Modern inverter-based solutions injecting compensating series voltage (DVR) or shunt harmonic current (APF), or both (UPQC).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 275" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <text x="410" y="24" text-anchor="middle" font-weight="700" font-size="13">Unified Power Quality Conditioner (UPQC) = Series DVR + Shunt APF</text>
    <!-- Main feeder line -->
    <line x1="40" y1="88" x2="780" y2="88" stroke="#3b82f6" stroke-width="2.8"/>
    <circle cx="52" cy="88" r="14" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="52" y="92" text-anchor="middle" font-weight="700" fill="#3b82f6">Vs</text>
    <text x="98" y="76" text-anchor="middle" font-size="9.5" opacity="0.85">Grid (with sags/</text>
    <text x="98" y="108" text-anchor="middle" font-size="9.5" opacity="0.85">swells/harm.)</text>

    <!-- Injection transformer (Series DVR) -->
    <rect x="230" y="72" width="60" height="32" rx="4" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.8"/>
    <text x="260" y="92" text-anchor="middle" font-weight="700" fill="#f59e0b">Vinj</text>
    <line x1="260" y1="104" x2="260" y2="152" stroke="#f59e0b" stroke-width="1.8"/>

    <!-- Series Converter (DVR) -->
    <rect x="212" y="152" width="96" height="54" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="2"/>
    <text x="260" y="176" text-anchor="middle" font-weight="700" fill="#f59e0b">Series APF</text>
    <text x="260" y="192" text-anchor="middle" font-size="9.5">(DVR Function)</text>

    <!-- Common DC Link -->
    <line x1="308" y1="179" x2="492" y2="179" stroke="#8b5cf6" stroke-width="2.4"/>
    <line x1="396" y1="158" x2="396" y2="174" stroke="#8b5cf6" stroke-width="2.6"/>
    <line x1="404" y1="158" x2="404" y2="174" stroke="#8b5cf6" stroke-width="2.6"/>
    <rect x="366" y="186" width="68" height="22" rx="3" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.4"/>
    <text x="400" y="201" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8b5cf6">DC Link Cdc</text>

    <!-- Shunt Converter (APF) -->
    <rect x="492" y="152" width="96" height="54" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2"/>
    <text x="540" y="176" text-anchor="middle" font-weight="700" fill="#10b981">Shunt APF</text>
    <text x="540" y="192" text-anchor="middle" font-size="9.5">(Iharm + Q comp)</text>
    <line x1="540" y1="88" x2="540" y2="152" stroke="#10b981" stroke-width="1.8"/>
    <polygon points="535,105 540,94 545,105" fill="#10b981"/>
    <text x="562" y="122" font-size="9.5" fill="#10b981" font-weight="600">Icomp</text>

    <!-- Critical / Nonlinear Load -->
    <line x1="700" y1="88" x2="700" y2="155" stroke="currentColor" stroke-width="1.8"/>
    <rect x="652" y="155" width="110" height="52" rx="6" fill="rgba(239,68,68,0.1)" stroke="#ef4444" stroke-width="1.8"/>
    <text x="707" y="178" text-anchor="middle" font-weight="700" fill="#ef4444">Sensitive &amp;</text>
    <text x="707" y="193" text-anchor="middle" font-weight="700" fill="#ef4444">Nonlinear Load</text>

    <!-- Summary Bar -->
    <text x="260" y="238" text-anchor="middle" font-size="10" fill="#f59e0b" font-weight="600">Mitigates: sags, swells, unbalance</text>
    <text x="540" y="238" text-anchor="middle" font-size="10" fill="#10b981" font-weight="600">Mitigates: current harmonics, PF</text>
    <text x="410" y="260" text-anchor="middle" font-size="9.5" opacity="0.85">Note: Online Double-Conversion Static UPS also decouples load completely via Rectifier → DC Battery → Inverter.</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.3: UPQC architecture uniting a series Dynamic Voltage Restorer (DVR) and a shunt Active Power Filter (APF) over a shared DC link.</figcaption></figure>

#### Worked Example 2.1 — Voltage Sag Divider & Online UPS Battery Sizing
**Problem:** (a) A 3-phase fault occurs on an adjacent feeder where source impedance is \(\mathbf{Z}_s = 0.4 + j1.6\,\Omega\) and fault impedance from PCC is \(\mathbf{Z}_f = 1.2 + j2.4\,\Omega\). Calculate the sag voltage magnitude (pu) and phase-angle jump at the PCC. (b) Size the battery bank (Ah) for a 40 kW online UPS providing 15 minutes of backup at \(V_{\text{DC}} = 240\text{ V}\), inverter efficiency \(\eta = 92\%\), max depth of discharge \(\text{DoD} = 80\%\), and aging margin factor \(1.25\).

**Solution:**
- **(a) Radial voltage divider:**
  $$\mathbf{V}_{\text{sag}} = \frac{1.2 + j2.4}{(0.4 + 1.2) + j(1.6 + 2.4)} = \frac{1.2 + j2.4}{1.6 + j4.0}$$
  $$|\mathbf{V}_{\text{sag}}| = \frac{\sqrt{1.2^2 + 2.4^2}}{\sqrt{1.6^2 + 4.0^2}} = \frac{2.6833}{4.3081} = \mathbf{0.6228\text{ pu (62.28\%)}}$$
  $$\Delta\psi = \tan^{-1}\!\left(\frac{2.4}{1.2}\right) - \tan^{-1}\!\left(\frac{4.0}{1.6}\right) = 63.43^\circ - 68.20^\circ = \mathbf{-4.76^\circ}$$
- **(b) UPS battery sizing:**
  $$P_{\text{DC}} = \frac{40}{0.92} = 43.48\text{ kW}, \qquad E = 43.48\text{ kW} \times \frac{15}{60}\text{ h} = 10{,}869.6\text{ Wh}$$
  $$\text{Ah} = \frac{10{,}869.6}{240 \times 0.80} \times 1.25 = \mathbf{70.77\text{ Ah}}$$

---

### Module 3 — Electrical Transients & Overvoltage Protection

#### 1. Sources of Transient Overvoltages

- **Capacitor Switching:** Energizing a discharged shunt capacitor bank causes an inrush transient oscillating at \(f_0 = \frac{1}{2\pi\sqrt{L_s C}}\) with surge impedance \(Z_0 = \sqrt{L_s / C}\) and worst-case peak current \(I_{\text{pk}} = \frac{\sqrt{2} V_{\text{ph}}}{Z_0}\). Back-to-back switching produces even higher kHz peaks!
- **Capacitor-Switching Magnification:** When a utility capacitor bank \(C_1\) switches in, its oscillation can excite a secondary tuned loop formed by a step-down transformer \(L_t\) and a customer LV PF capacitor \(C_2\), magnifying the transient up to **3–4 pu** at customer terminals!
- **Lightning:** Steep-front unidirectional impulses (standard \(1.2/50\,\mu\text{s}\) voltage, \(8/20\,\mu\text{s}\) current wave) caused by direct strikes or nearby induced fields.
- **Ferroresonance:** Nonlinear series resonance between a saturable iron-core transformer inductance (e.g., lightly loaded, ungrounded wye VT or single-phase switched distribution transformer) and line/cable capacitance — produces chaotic sustained overvoltages and extreme core heating.
- **Transformer Energizing:** Magnetizing inrush current rich in 2nd harmonic (\(I_{\text{inrush}} \approx 6\text{–}10\times I_{\text{FL}}\)) can trigger temporary overvoltages (TOVs) and voltage sags.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 255" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <!-- Left: Two-loop capacitor magnification -->
    <text x="235" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Capacitor-Switching Transient Magnification Circuit</text>
    <circle cx="52" cy="105" r="16" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="52" y="109" text-anchor="middle" font-weight="700" fill="#3b82f6">Vs</text>
    <line x1="68" y1="105" x2="100" y2="105" stroke="currentColor" stroke-width="1.8"/>
    <path d="M100,105 C106,90 116,90 122,105 C128,90 138,90 144,105 C150,90 160,90 166,105" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
    <text x="133" y="84" text-anchor="middle" font-size="10" fill="#3b82f6" font-weight="700">Ls (Utility)</text>
    <line x1="166" y1="105" x2="295" y2="105" stroke="currentColor" stroke-width="1.8"/>
    <!-- Utility Cap C1 -->
    <line x1="210" y1="105" x2="210" y2="132" stroke="currentColor" stroke-width="1.6"/>
    <line x1="196" y1="132" x2="224" y2="132" stroke="#f59e0b" stroke-width="2.4"/>
    <line x1="196" y1="142" x2="224" y2="142" stroke="#f59e0b" stroke-width="2.4"/>
    <line x1="210" y1="142" x2="210" y2="195" stroke="currentColor" stroke-width="1.6"/>
    <text x="234" y="140" font-size="10" fill="#f59e0b" font-weight="700">C1 (HV)</text>
    <!-- Step-down Tx Lt -->
    <path d="M295,105 C301,90 311,90 317,105 C323,90 333,90 339,105 C345,90 355,90 361,105" fill="none" stroke="#10b981" stroke-width="2.2"/>
    <text x="328" y="84" text-anchor="middle" font-size="10" fill="#10b981" font-weight="700">Lt (Xfmr)</text>
    <line x1="361" y1="105" x2="415" y2="105" stroke="currentColor" stroke-width="1.8"/>
    <!-- Customer Cap C2 -->
    <line x1="400" y1="105" x2="400" y2="132" stroke="currentColor" stroke-width="1.6"/>
    <line x1="386" y1="132" x2="414" y2="132" stroke="#ef4444" stroke-width="2.4"/>
    <line x1="386" y1="142" x2="414" y2="142" stroke="#ef4444" stroke-width="2.4"/>
    <line x1="400" y1="142" x2="400" y2="195" stroke="currentColor" stroke-width="1.6"/>
    <text x="415" y="160" text-anchor="start" font-size="10" fill="#ef4444" font-weight="700">C2 (LV)</text>
    <text x="400" y="96" text-anchor="middle" font-size="9.5" fill="#ef4444" font-weight="700">3–4 pu!</text>
    <!-- Ground bus -->
    <line x1="52" y1="121" x2="52" y2="195" stroke="currentColor" stroke-width="1.6"/>
    <line x1="52" y1="195" x2="400" y2="195" stroke="currentColor" stroke-width="1.6"/>
    <text x="235" y="220" text-anchor="middle" font-size="10" font-weight="600">Worst magnification when f(Ls,C1) ≈ f(Lt,C2) and C1 ≫ C2</text>
    <text x="235" y="238" text-anchor="middle" font-size="9.5" opacity="0.8">Mitigate: pre-insertion resistors, synchronous closing, detuning reactors</text>
    <!-- Divider -->
    <line x1="478" y1="20" x2="478" y2="242" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: MOV Surge Arrester V-I curve -->
    <text x="645" y="24" text-anchor="middle" font-weight="700" font-size="12.5">ZnO MOV Surge Arrester V–I Curve</text>
    <line x1="520" y1="208" x2="778" y2="208" stroke="currentColor" stroke-width="1.6"/>
    <line x1="520" y1="208" x2="520" y2="48" stroke="currentColor" stroke-width="1.6"/>
    <text x="782" y="212" font-size="10" font-weight="600">log I</text>
    <text x="514" y="45" text-anchor="end" font-size="10" font-weight="600">V</text>
    <path d="M525,204 Q560,118 595,108 L765,92" fill="none" stroke="#8b5cf6" stroke-width="2.8"/>
    <line x1="520" y1="108" x2="595" y2="108" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="4,3"/>
    <text x="514" y="112" text-anchor="end" font-size="9.5" fill="#8b5cf6" font-weight="700">Vclamp</text>
    <text x="665" y="82" text-anchor="middle" font-size="9.5" fill="#8b5cf6" font-weight="600">I = k·V^α  (α ≈ 25–40)</text>
    <text x="560" y="176" font-size="9" opacity="0.8">μA leakage</text>
    <text x="720" y="140" text-anchor="middle" font-size="9" opacity="0.8">kA clamping</text>
    <text x="645" y="232" text-anchor="middle" font-size="9.5" opacity="0.8">Energy absorbed: E = ∫ v(t)·i(t) dt</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.4: Two-loop capacitor-switching transient magnification model and ZnO Metal-Oxide Varistor (MOV) nonlinear clamping characteristic.</figcaption></figure>

#### 2. Overvoltage Protection Devices & Analysis Tools
- **Surge arresters (utility ZnO MOV) & TVSS/SPDs:** Clamp overvoltage surges by diverting kA impulse currents to earth (coordinated across IEEE/IEC Zones: Service Entrance \(\to\) Distribution \(\to\) Point-of-Use).
- **Low-pass filters & low-impedance power conditioners:** Attenuate high-\(dv/dt\) spikes before they reach sensitive semiconductor loads.
- **Transient analysis tools:** **EMTP / ATP**, **PSCAD/EMTDC**, and **MATLAB/Simulink Simscape** solve differential equations of distributed-parameter lines and nonlinear saturable cores for insulation coordination.

#### Worked Example 3.1 — Capacitor Bank Switching Inrush Current & Frequency
**Problem:** A \(2.4\text{ MVAr}\), \(11\text{ kV}\), \(50\text{ Hz}\) three-phase wye-connected capacitor bank is switched onto a bus with source inductance \(L_s = 1.2\text{ mH/phase}\). Find: (a) capacitance per phase \(C\), (b) surge impedance \(Z_0\), (c) natural oscillation frequency \(f_0\), and (d) worst-case peak inrush current \(I_{\text{pk}}\) (switching at voltage peak).

**Solution:**
$$C = \frac{Q_c}{2\pi f V_{\text{LL}}^2} = \frac{2.4 \times 10^6}{2\pi (50)(11 \times 10^3)^2} = \mathbf{63.14\,\mu\text{F/phase}}$$
$$Z_0 = \sqrt{\frac{L_s}{C}} = \sqrt{\frac{1.2 \times 10^{-3}}{63.14 \times 10^{-6}}} = \mathbf{4.360\,\Omega}$$
$$f_0 = \frac{1}{2\pi\sqrt{L_s C}} = \frac{1}{2\pi\sqrt{1.2 \times 10^{-3} \times 63.14 \times 10^{-6}}} = \mathbf{578.2\text{ Hz}}$$
$$I_{\text{pk}} = \frac{\sqrt{2} (V_{\text{LL}}/\sqrt{3})}{Z_0} = \frac{\sqrt{2/3} \times 11{,}000}{4.360} = \mathbf{2060.1\text{ A}}$$

---

### Module 4 — Harmonics & Non-Sinusoidal Power Systems

#### 1. Harmonic Definitions, Distortion Indices & Triplen Harmonics

A periodic distorted waveform decomposes into a Fourier series of fundamental (\(f_1\)) plus integer harmonic orders (\(h f_1\)):
- **Total Harmonic Distortion (THD):**
  $$\text{THD}_I = \frac{\sqrt{\sum_{h=2}^{\infty} I_h^2}}{I_1} \times 100\%, \qquad \text{RMS current: } I_{\text{rms}} = \sqrt{I_1^2 + \sum_{h=2}^{\infty} I_h^2} = I_1\sqrt{1 + \text{THD}_I^2}$$
- **Harmonic Phase Sequences (balanced 3-phase system):**
  - Positive sequence (\(h = 3k + 1\): 1, 4, 7, 10, 13, ...): forward motor torque
  - Negative sequence (\(h = 3k + 2\): 2, 5, 8, 11, 14, ...): backward braking torque & rotor heating
  - **Zero sequence / Triplen (\(h = 3k\): 3, 9, 15, 21, ...):** All three phases are **in phase**, so they **sum in the neutral conductor**: \(I_N = 3 I_3\)! (They also circulate trapped inside delta transformer windings.)
- **Other indices:**
  - **TIF (Telephone Influence Factor):** Weights harmonic components by human-ear / telephone-circuit sensitivity curve: \(\text{TIF} = \frac{\sqrt{\sum (w_h V_h)^2}}{V_{\text{rms}}}\).
  - **DIN (Distortion Index):** Defined per IEC/German conventions using rms harmonic content relative to total rms value (i.e., \(\text{THD}_F = \sqrt{\sum_{h=2}^\infty I_h^2} / I_{\text{rms}}\)).
  - **K-Factor (transformer derating):** \(K = \frac{\sum h^2 I_h^2}{\sum I_h^2}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <!-- Left: 6-pulse Rectifier Distorted Current -->
    <text x="195" y="24" text-anchor="middle" font-weight="700" font-size="12.5">6-Pulse Converter Line Current Waveform</text>
    <line x1="30" y1="138" x2="365" y2="138" stroke="currentColor" stroke-width="1.4"/>
    <line x1="40" y1="52" x2="40" y2="225" stroke="currentColor" stroke-width="1.4"/>
    <!-- Pure fundamental sine reference -->
    <path d="M40,138 Q120,48 200,138 T360,138" fill="none" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="5,4" opacity="0.65"/>
    <!-- Quasi-square 120 deg pulses -->
    <polyline points="40,138 67,138 67,72 173,72 173,138 227,138 227,204 333,204 333,138 360,138" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="2.4"/>
    <text x="200" y="242" text-anchor="middle" font-size="9.5" opacity="0.85">Dashed blue = Fundamental I1 | Solid red = Actual distorted current</text>
    <!-- Divider -->
    <line x1="395" y1="20" x2="395" y2="250" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: Harmonic FFT Spectrum -->
    <text x="605" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Harmonic FFT Spectrum (Ideal Ih = I1/h)</text>
    <line x1="430" y1="215" x2="778" y2="215" stroke="currentColor" stroke-width="1.6"/>
    <line x1="430" y1="215" x2="430" y2="50" stroke="currentColor" stroke-width="1.6"/>
    <text x="424" y="64" text-anchor="end" font-size="9.5">100%</text>
    <!-- Bars: h=1 (150px), h=5 (30px), h=7 (21px), h=11 (14px), h=13 (11.5px), h=17 (9px), h=19 (8px) -->
    <rect x="452" y="65" width="28" height="150" rx="2" fill="#3b82f6"/>
    <text x="466" y="59" text-anchor="middle" font-size="9" font-weight="700" fill="#3b82f6">100%</text>
    <text x="466" y="230" text-anchor="middle" font-size="9.5" font-weight="600">1</text>

    <rect x="506" y="185" width="28" height="30" rx="2" fill="#ef4444"/>
    <text x="520" y="179" text-anchor="middle" font-size="9" font-weight="700" fill="#ef4444">20%</text>
    <text x="520" y="230" text-anchor="middle" font-size="9.5" font-weight="600">5</text>

    <rect x="556" y="194" width="28" height="21" rx="2" fill="#10b981"/>
    <text x="570" y="188" text-anchor="middle" font-size="9" font-weight="700" fill="#10b981">14.3%</text>
    <text x="570" y="230" text-anchor="middle" font-size="9.5" font-weight="600">7</text>

    <rect x="606" y="201" width="28" height="14" rx="2" fill="#f59e0b"/>
    <text x="620" y="195" text-anchor="middle" font-size="9" font-weight="700" fill="#f59e0b">9.1%</text>
    <text x="620" y="230" text-anchor="middle" font-size="9.5" font-weight="600">11</text>

    <rect x="656" y="203.5" width="28" height="11.5" rx="2" fill="#8b5cf6"/>
    <text x="670" y="197" text-anchor="middle" font-size="9" font-weight="700" fill="#8b5cf6">7.7%</text>
    <text x="670" y="230" text-anchor="middle" font-size="9.5" font-weight="600">13</text>

    <rect x="706" y="206" width="24" height="9" rx="2" fill="#3b82f6"/>
    <text x="718" y="200" text-anchor="middle" font-size="8.5">5.9%</text>
    <text x="718" y="230" text-anchor="middle" font-size="9.5">17</text>

    <rect x="742" y="207" width="24" height="8" rx="2" fill="#ef4444"/>
    <text x="754" y="201" text-anchor="middle" font-size="8.5">5.3%</text>
    <text x="754" y="230" text-anchor="middle" font-size="9.5">19</text>
    <text x="605" y="248" text-anchor="middle" font-size="9.5" opacity="0.85">Harmonic Order h (f = h × 50 Hz) — Theoretical THD ≈ 31.1%</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.5: Non-sinusoidal 6-pulse converter line current waveform and corresponding FFT harmonic spectrum.</figcaption></figure>

#### 2. Power Quantities Under Non-Sinusoidal Conditions

When voltage is sinusoidal (\(V = V_1\)) and current is distorted, harmonics produce zero average real power — they only inflate apparent power \(S\) through **Distortion Power \(D\)**:

$$S^2 = P^2 + Q_1^2 + D^2, \qquad P = V_1 I_1 \cos\phi_1, \quad Q_1 = V_1 I_1 \sin\phi_1, \quad D = V_1 \sqrt{\sum_{h=2}^{\infty} I_h^2}$$

$$\text{True Power Factor (TPF)} = \frac{P}{S} = \underbrace{\cos\phi_1}_{\text{Displacement PF}} \times \underbrace{\frac{1}{\sqrt{1 + \text{THD}_I^2}}}_{\text{Distortion PF}}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 800 245" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <!-- Left: Power Tetrahedron (P, Q1, D, S) -->
    <text x="200" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Non-Sinusoidal Power Cuboid (P, Q1, D, S)</text>
    <!-- Origin (80, 195) -->
    <!-- P axis right -->
    <line x1="80" y1="195" x2="265" y2="195" stroke="#10b981" stroke-width="2.6"/>
    <text x="172" y="216" text-anchor="middle" fill="#10b981" font-weight="700">Active Power P</text>
    <!-- Q1 axis back-right -->
    <line x1="265" y1="195" x2="325" y2="150" stroke="#3b82f6" stroke-width="2.6"/>
    <text x="315" y="182" fill="#3b82f6" font-weight="700">Q1</text>
    <!-- S1 diagonal -->
    <line x1="80" y1="195" x2="325" y2="150" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5,4"/>
    <text x="210" y="164" font-size="10" opacity="0.85">S1 = √(P²+Q1²)</text>
    <!-- D axis vertical up -->
    <line x1="325" y1="150" x2="325" y2="62" stroke="#f59e0b" stroke-width="2.6"/>
    <text x="335" y="108" fill="#f59e0b" font-weight="700">Distortion</text>
    <text x="335" y="122" fill="#f59e0b" font-weight="700">Power D</text>
    <!-- Apparent Power S -->
    <line x1="80" y1="195" x2="325" y2="62" stroke="#ef4444" stroke-width="3"/>
    <text x="180" y="114" fill="#ef4444" font-weight="700" font-size="12">S = √(P² + Q1² + D²)</text>
    <!-- Divider -->
    <line x1="418" y1="20" x2="418" y2="230" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: PQ Monitoring Signal Chain -->
    <text x="608" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Smart PQ Monitoring Signal Chain</text>
    <rect x="440" y="92" width="66" height="44" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="473" y="111" text-anchor="middle" font-weight="700" font-size="9.5" fill="#3b82f6">CT / PT</text>
    <text x="473" y="125" text-anchor="middle" font-size="8.5">Wide-BW</text>
    <line x1="506" y1="114" x2="528" y2="114" stroke="currentColor" stroke-width="1.6"/>
    <rect x="528" y="92" width="66" height="44" rx="5" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
    <text x="561" y="111" text-anchor="middle" font-weight="700" font-size="9.5" fill="#f59e0b">AA Filter</text>
    <text x="561" y="125" text-anchor="middle" font-size="8.5">&lt; fs/2</text>
    <line x1="594" y1="114" x2="616" y2="114" stroke="currentColor" stroke-width="1.6"/>
    <rect x="616" y="92" width="66" height="44" rx="5" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
    <text x="649" y="111" text-anchor="middle" font-weight="700" font-size="9.5" fill="#10b981">ADC</text>
    <text x="649" y="125" text-anchor="middle" font-size="8.5">16–24 bit</text>
    <line x1="682" y1="114" x2="704" y2="114" stroke="currentColor" stroke-width="1.6"/>
    <rect x="704" y="92" width="74" height="44" rx="5" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.6"/>
    <text x="741" y="111" text-anchor="middle" font-weight="700" font-size="9.5" fill="#8b5cf6">DSP / FFT</text>
    <text x="741" y="125" text-anchor="middle" font-size="8.5">THD / Sag</text>
    <text x="608" y="176" text-anchor="middle" font-size="10" font-weight="600">Δf = fs / N  |  Nyquist fmax = fs / 2</text>
    <text x="608" y="198" text-anchor="middle" font-size="9.5" opacity="0.8">IEC 61000-4-30 Class A: 10/12-cycle aggregation windows</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.6: Orthogonal power vector representation (P, Q1, D, S) under non-sinusoidal current and digital PQ monitoring signal chain.</figcaption></figure>

#### Worked Example 4.1 — Full Harmonic Power, TPF & K-Factor Analysis
**Problem:** A single-phase nonlinear load is supplied by a pure sinusoidal voltage \(V_1 = 230\text{ V}_{\text{rms}}\). The line current contains \(I_1 = 100\text{ A}\) lagging by \(30^\circ\), \(I_5 = 20\text{ A}\), \(I_7 = 14\text{ A}\), and \(I_{11} = 8\text{ A}\). Compute: \(I_{\text{rms}}\), \(\text{THD}_I\), DPF, Distortion PF, True PF, \(P\), \(Q_1\), \(D\), \(S\), and K-factor.

**Solution:**
- **RMS current & THD:**
  $$I_{\text{rms}} = \sqrt{100^2 + 20^2 + 14^2 + 8^2} = \sqrt{10{,}660} = \mathbf{103.247\text{ A}}$$
  $$\text{THD}_I = \frac{\sqrt{20^2 + 14^2 + 8^2}}{100} \times 100\% = \frac{\sqrt{660}}{100} \times 100\% = \mathbf{25.69\%}$$
- **Power factors:**
  $$\text{DPF} = \cos 30^\circ = \mathbf{0.8660}, \qquad \text{Distortion PF} = \frac{1}{\sqrt{1 + 0.2569^2}} = \mathbf{0.9685}$$
  $$\text{TPF} = 0.8660 \times 0.9685 = \mathbf{0.8388}$$
- **Power components:**
  $$P = 230 \times 100 \times 0.8660 = \mathbf{19.919\text{ kW}}, \qquad Q_1 = 230 \times 100 \times 0.500 = \mathbf{11.500\text{ kVAr}}$$
  $$S = 230 \times 103.247 = \mathbf{23.747\text{ kVA}}, \qquad D = \sqrt{23.747^2 - 19.919^2 - 11.500^2} = \mathbf{5.909\text{ kVAr}}$$
- **Transformer K-factor:**
  $$K = \frac{1^2(100^2) + 5^2(20^2) + 7^2(14^2) + 11^2(8^2)}{10{,}660} = \frac{10000 + 10000 + 9604 + 7744}{10660} = \mathbf{3.504}$$

---

### Module 5 — Power Quality Monitoring & Instrumentation

- **Wiring & grounding testers:** Check neutral-to-ground voltage, polarity reversal, earth loop impedance (cause of ~70–80% of site PQ complaints).
- **True-RMS multimeters:** Essential! Average-responding meters read up to **30–40% low** on peaky SMPS currents.
- **Oscilloscopes / Disturbance analyzers:** Capture sub-cycle spikes, notches, sags, swells, and RMS envelopes with pre-trigger memory.
- **Spectrum / harmonic analyzers & combination instruments:** Perform Fast Fourier Transform (FFT) for individual harmonic amplitudes, phase angles, THD, and power flow direction.
- **Flickermeter (IEC 61000-4-15):** Simulates the incandescent lamp–human eye–brain response chain to report short-term (\(P_{st}\)) and long-term (\(P_{lt}\)) flicker severity.
- **Transducer requirements:** Conventional magnetic CTs/PTs have good accuracy at 50 Hz but roll off and introduce phase error at kHz frequencies (especially iron-core saturation). Accurate PQ monitoring requires **Rogowski coils**, **Hall-effect probes**, or **wide-bandwidth resistive/capacitive voltage dividers** plus anti-aliasing filters.

#### Worked Example 5.1 — Smart PQ Monitor Sampling & FFT Parameters
**Problem:** A digital PQ analyzer samples a 50 Hz waveform at \(f_s = 6400\text{ Hz}\) and acquires \(N = 256\) samples per FFT frame. Find the Nyquist frequency, frequency resolution \(\Delta f\), and measurement window duration \(T_w\).

**Solution:**
$$f_{\text{Nyquist}} = \frac{f_s}{2} = \mathbf{3200\text{ Hz}} \quad (\text{captures up to the 64th harmonic!})$$
$$\Delta f = \frac{f_s}{N} = \frac{6400}{256} = \mathbf{25.0\text{ Hz}}, \qquad T_w = \frac{N}{f_s} = \frac{256}{6400} = \mathbf{40.0\text{ ms}} \quad (\text{2 exact 50 Hz cycles})$$

---

### Key Formula Summary

| Quantity | Formula |
| :--- | :--- |
| Voltage Sag Divider | \(\mathbf{V}_{\text{sag}} = \frac{\mathbf{Z}_f}{\mathbf{Z}_s + \mathbf{Z}_f}\mathbf{E}_s\) |
| Capacitor Switching Freq. | \(f_0 = \frac{1}{2\pi\sqrt{L_s C}}, \quad I_{\text{pk}} = \frac{\sqrt{2}V_{\text{ph}}}{\sqrt{L_s/C}}\) |
| Current THD | \(\text{THD}_I = \frac{\sqrt{\sum_{h=2}^\infty I_h^2}}{I_1}\) |
| True Power Factor | \(\text{TPF} = \cos\phi_1 \cdot \frac{1}{\sqrt{1 + \text{THD}_I^2}}\) |
| Non-Sinusoidal Power | \(S^2 = P^2 + Q_1^2 + D^2\) |
| Triplen Neutral Current | \(I_N = 3 I_3\) (in-phase zero sequence) |

---

### Practice Problems

1. A load current has \(I_1 = 80\text{ A}\), \(I_5 = 18\text{ A}\), \(I_7 = 12\text{ A}\), and \(I_{11} = 6\text{ A}\). Find \(\text{THD}_I\) and \(I_{\text{rms}}\).
   - **Answer:** \(\text{THD}_I = 28.06\%\), \(I_{\text{rms}} = 83.09\text{ A}\).
2. Compute the voltage sag magnitude (pu) at a PCC when \(\mathbf{Z}_s = 0.2 + j1.0\,\Omega\) and \(\mathbf{Z}_f = 0.8 + j1.6\,\Omega\).
   - **Answer:** \(|\mathbf{V}_{\text{sag}}| = 0.6422\text{ pu}\).
3. A balanced 3-phase 4-wire office load draws \(I_3 = 15\text{ A}\) of 3rd-harmonic current in each phase. What is the RMS 3rd-harmonic current flowing in the neutral conductor?
   - **Answer:** \(I_N = 45\text{ A}\).
4. A nonlinear load operates with displacement PF \(= 0.92\) and \(\text{THD}_I = 30\%\). Calculate its True Power Factor.
   - **Answer:** \(\text{TPF} = 0.8812\).
5. A \(1.2\text{ MVAr}\), \(11\text{ kV}\), \(50\text{ Hz}\) capacitor bank is energized from a bus with \(L_s = 0.8\text{ mH/phase}\). Find \(C/\text{phase}\) and the switching oscillation frequency \(f_0\).
   - **Answer:** \(C = 31.57\,\mu\text{F/phase}\), \(f_0 = 1001.5\text{ Hz}\).
