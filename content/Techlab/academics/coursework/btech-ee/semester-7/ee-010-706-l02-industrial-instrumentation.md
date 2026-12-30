---
title: "EE 010 706 L02 — Industrial Instrumentation"
linkTitle: "Industrial Instrumentation"
weight: 70
description: "MGU B.Tech EE (2010 Scheme) · Semester 7 · EE 010 706 L02 — Industrial Instrumentation (4 credits)."
tags: ["B.Tech EE", "Semester 7", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 706 L02`
- **Semester:** Semester 7
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** As per MGU 2010 scheme
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 77–78)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

Lecture 2 Hours Tutorial 2 Hours / Week

## Objectives

- To describe the construction and operation of measurement and calibration instruments for
pressure, level and temperature.
- To select a suitable measurement instrument for a given process measurement.
- To describe the installation procedure for a selected measurement instrument in a particular
industrial situation, and correctly interpret measurements obtained.
- To provide latest knowledge of Industrial Instrumentation systems.

### Module 1 — [12Hours]

Displacement, Torque and speed measurement
Transducers-Classification- Measurement of displacement- Resistance potentiometer-
Resistance Strain gauge-LVDT- Capacitive transducer-Piezoelectric transducer
Measurement of force- Hydraulic force meter- Pneumatic force meter-Electric force
transducer-Pressductor load cells- Measurement of torque- Inline rotating Torque sensor-
Inline stationary Torque sensor- Proximity Torque sensor- Measurement of speed-
Revolution counter-Resonance Tachometer-Eddy current tachometer- Tachometer
Generators-D.C. Tachometer- Contactless Tachometer

### Module 2 — [12Hours]

Density, Viscosity and pH Measurement
Density Measurement- Types-Solid-Liquid-Gas- Magnetic methods-Vibrational
methods-Weigh methods-Hydrometers-Radiation Densitometer- Refractometric
Densitometer-Viscosity Measurement- Types-Capillary-Efflux cup-Rotational-
Industrial-Applications of Viscometers- pH Measurement- Working Principle-
Construction of electrodes-Glass electrode pH Measurement.

### Module 3 — [12Hours]

Level Measurement
Direct Methods-Hook type Level Indicator-Sight Glass- Float type- Displacer type Level
Indicator- Indirect Methods-Hydrostatic pressure type- Pressure gauge Method- Air
Bellows- Air purge system- Liquid purge system- Electrical Methods- Capacitance Level
Indicator- Radiation Level Detectors- Laser level sensors-- Microwave Level switches-
Optical Level Detectors- Ultrasonic Level Detectors- Eddy current Level Measurement
sensors- Servicing of Level Measuring Instruments- Selection of Level sensors

### Module 4 — [12Hours]

Pressure Measurement
Different types of Pressure- Methods of Pressure Measurement-Manometers-Elastic
Pressure Transducers- Measurement of vacuum- Force balance Pressure gauges-
Electrical Pressure Transducers- Pressure switches- Calibration of Pressure Measuring
Instruments- Maintenance and repair of Pressure Measuring Instruments-Troubleshooting

### Module 5 — [12Hours]

Temperature measurement
Thermocouple-RTD-Thermistor-LDR-Optical transducers Temperature scales-Methods
of Temperature measurement- Expansion Thermometer – Filled system Thermometer-
Electrical Temperature Instruments-Pyrometers-Fiber optic Temperature measurement
systems- Ultrasonic Thermometer – Calibration of Thermometers- Temperature
measurement considerations-

## Text Books

1. S K Singh , Industrial instrumentation and control, Tata McGraw Hill Publishing
Ltd., New Delhi.
2. Arun K.Ghosh , Introduction to Measurements and Instrumentation , PHI
Learning Private Limited , New Delhi.

## References

1. D.Patranabis, Principles of Industrial Instrumentation, Tata McGraw Hill Publishing
Ltd., New Delhi.
2. A.K.Sawhney, A course in Electrical and Electronic Measurement and
Instrumentation – Dhanpat Raj and Sons, New Delhi
3. P.Holman, Experimental Methods for Engineers International Student Edition,
McGraw Hill Book Company
4. B.C.Nakra and K.K.Chaudary, Instrumentation Measurement and Analysis, Tata
McGraw Hill Publishing Company Ltd., New Delhi

## Notes & Resources

---

### Module 1 — Displacement, Force, Torque & Speed Measurement

#### 1. Classification of Transducers

Transducers convert a physical measurand into a usable electrical (or pneumatic/hydraulic) signal. They are classified by:
- **Energy requirement:** *Active* (self-generating: thermocouple, piezoelectric crystal, tachogenerator) vs *Passive* (require external excitation: RTD, strain gauge, LVDT, capacitive transducer).
- **Transduction principle:** Resistive, inductive, capacitive, piezoelectric, photoelectric, Hall-effect.
- **Output type:** Analog (continuous voltage/current, e.g., 4–20 mA) vs Digital (pulse train, frequency, Gray code).
- **Primary vs Secondary:** e.g., Bourdon tube (primary: pressure \(\to\) displacement) coupled to an LVDT (secondary: displacement \(\to\) voltage).

#### 2. Displacement Transducers

1. **Resistance Potentiometer:** Linear/rotary wiper moves across wire-wound or conductive-plastic element; \(V_o = V_s (x/L)\). Simple and cheap, but suffers wiper wear, friction, and loading error if \(R_L\) is not \(\gg R_p\).
2. **Resistance Strain Gauge:** Based on the change in electrical resistance of a conductor under mechanical strain \(\varepsilon = \Delta L / L\):
   $$\frac{\Delta R}{R} = G_F \varepsilon, \qquad G_F = 1 + 2\nu + \frac{\Delta \rho / \rho}{\varepsilon}$$
   where \(G_F\) is the **Gauge Factor** (\(\approx 2.0\text{–}2.1\) for metallic foil gauges; \(\approx 50\text{–}150\) for semiconductor gauges) and \(\nu\) is Poisson's ratio (\(\approx 0.3\)). Connected in a Wheatstone bridge for temperature compensation and high sensitivity:
   - Quarter bridge (1 active): \(V_o = V_s \frac{\Delta R/R}{4 + 2(\Delta R/R)} \approx \frac{V_s}{4} G_F \varepsilon\)
   - Half bridge (2 active, opposite strain): \(V_o \approx \frac{V_s}{2} G_F \varepsilon\)
   - Full bridge (4 active): \(V_o = V_s G_F \varepsilon\)
3. **LVDT (Linear Variable Differential Transformer):** Primary winding \(P\) energized by AC excitation (\(1\text{–}10\text{ kHz}\)) couples flux through a movable ferromagnetic core to two identical, series-opposing secondary windings \(S_1, S_2\). Output \(V_o = V_1 - V_2\):
   - At null (\(x=0\)): \(V_1 = V_2 \implies V_o \approx 0\) (small residual voltage from harmonics/quadrature capacitance).
   - For \(x > 0\): \(V_o \propto x\) in phase (\(0^\circ\)); for \(x < 0\): \(V_o \propto |x|\) with \(180^\circ\) phase reversal.
   - Advantages: frictionless, infinite resolution, rugged, electrically isolated.
4. **Capacitive Transducers:** Change plate area \(A\), gap \(d\), or permittivity \(\varepsilon\) via \(C = \frac{\varepsilon_0 \varepsilon_r A}{d}\). High sensitivity and negligible loading; sensitive to stray capacitance and humidity (requires guarded cables).
5. **Piezoelectric Transducers:** Asymmetric crystals (quartz, PZT, Rochelle salt) develop surface charge \(Q = d \cdot F\) when stressed, giving open-circuit voltage \(V = \frac{d \cdot F}{C_p}\). Ideal for **dynamic** vibration/shock measurements; poor for static forces due to leakage through finite amplifier input resistance.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 275" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <!-- Left: LVDT Cross-Section -->
    <text x="205" y="24" text-anchor="middle" font-weight="700" font-size="12.5">LVDT Construction &amp; Differential Connection</text>
    <!-- Bobbin outline -->
    <rect x="65" y="75" width="280" height="90" rx="4" fill="none" stroke="currentColor" stroke-opacity="0.4" stroke-dasharray="4,3"/>
    <!-- S1 coil -->
    <rect x="78" y="83" width="66" height="24" rx="3" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/>
    <text x="111" y="99" text-anchor="middle" font-weight="700" fill="#10b981">S1</text>
    <rect x="78" y="133" width="66" height="24" rx="3" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/>
    <!-- P coil -->
    <rect x="172" y="83" width="66" height="24" rx="3" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="205" y="99" text-anchor="middle" font-weight="700" fill="#3b82f6">Primary P</text>
    <rect x="172" y="133" width="66" height="24" rx="3" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.6"/>
    <!-- S2 coil -->
    <rect x="266" y="83" width="66" height="24" rx="3" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/>
    <text x="299" y="99" text-anchor="middle" font-weight="700" fill="#10b981">S2</text>
    <rect x="266" y="133" width="66" height="24" rx="3" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/>
    <!-- Movable ferromagnetic core -->
    <rect x="135" y="113" width="140" height="14" rx="2" fill="rgba(245,158,11,0.45)" stroke="#f59e0b" stroke-width="1.8"/>
    <line x1="275" y1="120" x2="365" y2="120" stroke="#f59e0b" stroke-width="2.4"/>
    <text x="368" y="124" font-size="9.5" fill="#f59e0b" font-weight="700">x ↔</text>
    <!-- AC excitation -->
    <line x1="205" y1="157" x2="205" y2="195" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="205" y="210" text-anchor="middle" fill="#3b82f6" font-weight="600" font-size="10">AC Excitation (1–10 kHz)</text>
    <!-- Series-opposing output -->
    <line x1="111" y1="157" x2="111" y2="232" stroke="#10b981" stroke-width="1.6"/>
    <line x1="299" y1="157" x2="299" y2="232" stroke="#10b981" stroke-width="1.6"/>
    <line x1="111" y1="232" x2="299" y2="232" stroke="#10b981" stroke-width="1.6" stroke-dasharray="5,3"/>
    <text x="205" y="250" text-anchor="middle" fill="#10b981" font-weight="700">Vo = V1 − V2 (Phase-Sensitive)</text>
    <!-- Divider -->
    <line x1="412" y1="20" x2="412" y2="260" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: LVDT Output vs Displacement -->
    <text x="615" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Output Voltage Magnitude vs Core Position</text>
    <line x1="450" y1="215" x2="780" y2="215" stroke="currentColor" stroke-width="1.6"/>
    <line x1="615" y1="230" x2="615" y2="50" stroke="currentColor" stroke-width="1.6"/>
    <text x="786" y="219" font-weight="600">+x</text>
    <text x="444" y="219" text-anchor="end" font-weight="600">−x</text>
    <text x="615" y="42" text-anchor="middle" font-weight="600">|Vo|</text>
    <!-- V-shaped magnitude characteristic -->
    <path d="M465,112 Q495,92 525,115 L615,208 L705,115 Q735,92 765,112" fill="none" stroke="#ef4444" stroke-width="2.6"/>
    <!-- Linear region dashed markers -->
    <line x1="525" y1="215" x2="525" y2="115" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="3,3"/>
    <line x1="705" y1="215" x2="705" y2="115" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="3,3"/>
    <text x="545" y="138" text-anchor="end" fill="#8b5cf6" font-weight="700" font-size="10">180° phase</text>
    <text x="685" y="138" fill="#10b981" font-weight="700" font-size="10">0° phase</text>
    <text x="615" y="246" text-anchor="middle" font-size="9.5" opacity="0.85">Residual null voltage (small non-zero minimum)</text>
    <text x="615" y="262" text-anchor="middle" font-size="9.5" fill="#3b82f6" font-weight="600">← Linear operating range →</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: LVDT cross-section showing differential opposing secondaries and magnitude/phase characteristic across the linear range.</figcaption></figure>

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <!-- Left: Full Wheatstone Strain Gauge Bridge -->
    <text x="200" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Full Wheatstone Strain Gauge Bridge</text>
    <!-- Diamond vertices: Top(200,58), Right(305,140), Bot(200,222), Left(95,140) -->
    <line x1="200" y1="58" x2="305" y2="140" stroke="currentColor" stroke-width="1.8"/>
    <line x1="305" y1="140" x2="200" y2="222" stroke="currentColor" stroke-width="1.8"/>
    <line x1="200" y1="222" x2="95" y2="140" stroke="currentColor" stroke-width="1.8"/>
    <line x1="95" y1="140" x2="200" y2="58" stroke="currentColor" stroke-width="1.8"/>
    <!-- Resistor badges -->
    <rect x="115" y="84" width="60" height="26" rx="4" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="145" y="101" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">R + ΔR</text>
    <rect x="225" y="84" width="60" height="26" rx="4" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.5"/>
    <text x="255" y="101" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">R − ΔR</text>
    <rect x="115" y="170" width="60" height="26" rx="4" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.5"/>
    <text x="145" y="187" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">R − ΔR</text>
    <rect x="225" y="170" width="60" height="26" rx="4" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="255" y="187" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">R + ΔR</text>
    <!-- Vs & Vo -->
    <text x="200" y="48" text-anchor="middle" font-weight="700" fill="#f59e0b">+Vs</text>
    <text x="200" y="242" text-anchor="middle" font-weight="700">GND</text>
    <circle cx="95" cy="140" r="3.5" fill="#10b981"/>
    <circle cx="305" cy="140" r="3.5" fill="#10b981"/>
    <line x1="95" y1="140" x2="160" y2="140" stroke="#10b981" stroke-width="1.6"/>
    <line x1="305" y1="140" x2="240" y2="140" stroke="#10b981" stroke-width="1.6"/>
    <rect x="160" y="126" width="80" height="28" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
    <text x="200" y="144" text-anchor="middle" font-weight="700" fill="#10b981">Vo = Vs·GF·ε</text>
    <text x="200" y="258" text-anchor="middle" font-size="9.5" opacity="0.85">Blue = Tension (+ΔR), Red = Compression (−ΔR)</text>
    <!-- Divider -->
    <line x1="412" y1="20" x2="412" y2="255" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: Piezoelectric Charge Amplifier -->
    <text x="615" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Piezoelectric Sensor &amp; Charge Amplifier</text>
    <!-- Charge source -->
    <circle cx="485" cy="145" r="24" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
    <text x="485" y="143" text-anchor="middle" font-weight="700" fill="#8b5cf6">Q</text>
    <text x="485" y="156" text-anchor="middle" font-size="9" fill="#8b5cf6">d·F</text>
    <line x1="485" y1="121" x2="485" y2="95" stroke="currentColor" stroke-width="1.6"/>
    <line x1="485" y1="169" x2="485" y2="205" stroke="currentColor" stroke-width="1.6"/>
    <line x1="485" y1="95" x2="625" y2="95" stroke="currentColor" stroke-width="1.6"/>
    <line x1="485" y1="205" x2="555" y2="205" stroke="currentColor" stroke-width="1.6"/>
    <!-- Cp and Rp in parallel -->
    <line x1="535" y1="95" x2="535" y2="140" stroke="currentColor" stroke-width="1.4"/>
    <line x1="523" y1="140" x2="547" y2="140" stroke="#3b82f6" stroke-width="2.2"/>
    <line x1="523" y1="148" x2="547" y2="148" stroke="#3b82f6" stroke-width="2.2"/>
    <line x1="535" y1="148" x2="535" y2="205" stroke="currentColor" stroke-width="1.4"/>
    <text x="535" y="182" text-anchor="middle" font-size="9.5" fill="#3b82f6">Cp</text>
    <!-- Op-Amp -->
    <polygon points="625,85 625,165 705,125" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="2"/>
    <text x="635" y="106" font-weight="700">−</text>
    <text x="635" y="150" font-weight="700">+</text>
    <line x1="625" y1="146" x2="600" y2="146" stroke="currentColor" stroke-width="1.4"/>
    <line x1="600" y1="146" x2="600" y2="205" stroke="currentColor" stroke-width="1.4"/>
    <path d="M590,205 L610,205 M594,211 L606,211 M597,217 L603,217" stroke="currentColor" stroke-width="1.4"/>
    <!-- Feedback Cf || Rf -->
    <line x1="605" y1="95" x2="605" y2="58" stroke="#10b981" stroke-width="1.5"/>
    <line x1="605" y1="58" x2="652" y2="58" stroke="#10b981" stroke-width="1.5"/>
    <line x1="652" y1="48" x2="652" y2="68" stroke="#10b981" stroke-width="2.2"/>
    <line x1="660" y1="48" x2="660" y2="68" stroke="#10b981" stroke-width="2.2"/>
    <text x="656" y="43" text-anchor="middle" font-size="9.5" fill="#10b981" font-weight="700">Cf</text>
    <line x1="660" y1="58" x2="725" y2="58" stroke="#10b981" stroke-width="1.5"/>
    <line x1="725" y1="58" x2="725" y2="125" stroke="#10b981" stroke-width="1.5"/>
    <line x1="705" y1="125" x2="745" y2="125" stroke="currentColor" stroke-width="1.8"/>
    <text x="748" y="129" font-weight="700" fill="#ef4444">Vo</text>
    <text x="615" y="236" text-anchor="middle" font-weight="600" fill="#10b981">Vo = −Q / Cf  (independent of cable capacitance!)</text>
    <text x="615" y="254" text-anchor="middle" font-size="9.5" opacity="0.8">High-value Rf across Cf prevents DC saturation</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.2: Temperature-compensated full Wheatstone strain gauge bridge and charge-mode conditioning amplifier for piezoelectric transducers.</figcaption></figure>

#### 3. Force, Torque & Speed Measurement

- **Force:** *Hydraulic force meter* (load cell piston pressurizes oil; \(P = F/A\)); *pneumatic force meter* (force-balance nozzle-flapper regulates backpressure); *electric load cells* (strain-gauge bonded beam); **Pressductor (magnetoelastic) load cell** (uses the Villari effect — mechanical stress changes magnetic permeability of laminated silicon steel, shifting mutual coupling between crossed primary and secondary coils).
- **Torque:** *Inline rotating torque sensor* (strain gauges bonded at \(\pm 45^\circ\) on shaft with slip rings or wireless telemetry); *inline stationary torque sensor* (measures reaction torque on machine housing); *proximity (phase-shift) torque sensor* (two toothed wheels on shaft twist by \(\theta = \frac{T L}{G J}\), producing a phase lag proportional to torque).
- **Speed:** *Revolution counter*, *resonance (vibrating-reed) tachometer*, *eddy-current (drag-cup) tachometer* (drag torque \(\propto \omega\)), *DC tachogenerator* (\(E = K_e \omega\); beware ripple and brush wear), and *contactless tachometers* (optical encoder, inductive proximity pick-up, Hall-effect sensor, stroboscope).

#### Worked Example 1.1 — Strain Gauge Bridge & LVDT Sensitivity
**Problem:** (a) A steel bar (\(E = 200\text{ GPa}\)) experiences an axial tensile stress of \(\sigma = 120\text{ MPa}\). Strain gauges with gauge factor \(G_F = 2.1\) are excited by \(V_s = 10\text{ V}\). Compute the strain \(\varepsilon\), fractional resistance change \(\Delta R/R\), quarter-bridge output voltage (exact and linearized), and full-bridge output voltage (2 tension + 2 compression). (b) An LVDT has sensitivity \(8\text{ mV/mm/V}\) at \(V_{\text{exc}} = 5\text{ V}_{\text{rms}}\). Find its output at \(+6\text{ mm}\) and \(-4\text{ mm}\), and the displacement resolution if the readout detects \(0.2\text{ mV}\).

**Solution:**
- **(a) Strain gauge calculations:**
  $$\varepsilon = \frac{\sigma}{E} = \frac{120 \times 10^6}{200 \times 10^9} = 600 \times 10^{-6} = \mathbf{600\,\mu\varepsilon}$$
  $$\frac{\Delta R}{R} = G_F \varepsilon = 2.1 \times 600 \times 10^{-6} = \mathbf{1.260 \times 10^{-3}}$$
  $$V_{o,\text{quarter,exact}} = \frac{10 \times 0.00126}{4 + 2(0.00126)} = \mathbf{3.148\text{ mV}}, \qquad V_{o,\text{quarter,lin}} = \frac{10 \times 0.00126}{4} = \mathbf{3.150\text{ mV}}$$
  $$V_{o,\text{full}} = V_s G_F \varepsilon = 10 \times 0.00126 = \mathbf{12.60\text{ mV}}$$
- **(b) LVDT output & resolution:**
  - Effective sensitivity \(S = 8 \times 5 = 40\text{ mV/mm}\).
  - At \(+6\text{ mm}\): \(V_o = 40 \times 6 = \mathbf{240.0\text{ mV}_{\text{rms}}}\) (phase \(0^\circ\)).
  - At \(-4\text{ mm}\): \(V_o = 40 \times 4 = \mathbf{160.0\text{ mV}_{\text{rms}}}\) (phase \(180^\circ\)).
  - Resolution: \(\Delta x_{\min} = \frac{0.2\text{ mV}}{40\text{ mV/mm}} = \mathbf{5.00\,\mu\text{m}}\).

---

### Module 2 — Density, Viscosity & pH Measurement

#### 1. Density Measurement

Density \(\rho = m/V\) (and specific gravity \(\text{SG} = \rho/\rho_{\text{water,4}^\circ\text{C}}\)) is measured via:
- **Hydrometers:** Buoyant weighted glass float; submerged depth inversely reflects liquid density (simple, fragile, batch/in-line).
- **Weighing methods:** Fixed-volume U-loop or flow tube continuously weighed by load cells / force-balance mechanism.
- **Vibrational methods (Coriolis / vibrating U-tube):** Resonant frequency depends on mass per unit length: \(\rho = A / f^2 - B\) (or \(f \propto 1/\sqrt{m_0 + \rho V}\)). High accuracy (\(\pm 0.0001\text{ g/cm}^3\)).
- **Magnetic methods:** Buoyant magnetic float stabilized by feedback electromagnet coil current (for corrosive/pressurized liquids).
- **Radiation densitometer:** Gamma-ray attenuation follows Beer–Lambert law \(I = I_0 e^{-\mu \rho x}\); non-contact, ideal for slurries and hazardous pipes.
- **Refractometric densitometer:** Measures refractive index \(n\) (critical angle shift) correlated to dissolved solids / density.

#### 2. Viscosity Measurement

Dynamic viscosity \(\eta\) relates shear stress to velocity gradient (\(\tau = \eta \frac{dv}{dy}\); SI unit \(\text{Pa}\cdot\text{s}\), common unit \(1\text{ cP} = 1\text{ mPa}\cdot\text{s}\)). Kinematic viscosity \(\nu = \eta / \rho\) (\(\text{m}^2/\text{s}\) or centistokes).
- **Capillary viscometer:** Uses **Hagen–Poiseuille law** for laminar flow:
  $$\eta = \frac{\pi \Delta P r^4}{8 Q L}$$
- **Efflux cup (Saybolt / Redwood / Zahn):** Measures time (seconds) for a calibrated cup volume to drain through an orifice (industrial paints/oils).
- **Rotational viscometer (Brookfield / Couette):** Measures torque needed to spin a cylinder/spindle at constant \(\omega\) inside the fluid; works well for non-Newtonian fluids.

#### 3. pH Measurement (Glass Electrode Cell)

\(\text{pH} = -\log_{10}[a_{H^+}]\) spans \(0\) (strongly acidic) to \(14\) (strongly alkaline), with neutral pure water at \(\text{pH} = 7.0\) at \(25^\circ\text{C}\). The electrochemical cell pairs a **pH-sensitive glass sensing electrode** (thin hydrated silicate glass bulb containing pH 7 buffer + Ag/AgCl internal wire) with a **reference electrode** (Ag/AgCl or calomel with saturated KCl salt bridge). The EMF obeys the **Nernst Equation**:

$$E = E_0 - 2.303 \frac{R T}{F} \cdot \text{pH}$$

At \(25^\circ\text{C}\) (\(298.15\text{ K}\)), the ideal Nernst slope is **\(59.17\text{ mV/pH}\)**. Because glass bulbs have ultra-high impedance (\(10^7\text{–}10^9\,\Omega\)), pH meters require electrometer-grade amplifiers (\(R_{\text{in}} > 10^{12}\,\Omega\)) and **automatic temperature compensation (ATC)** via an integrated RTD.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <!-- Left: Vibrating U-Tube Densitometer -->
    <text x="195" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Vibrating U-Tube Densitometer</text>
    <rect x="65" y="80" width="22" height="125" rx="3" fill="rgba(148,163,184,0.3)" stroke="currentColor" stroke-width="1.5"/>
    <path d="M87,100 L265,100 A42,42 0 0 1 265,184 L87,184" fill="none" stroke="#3b82f6" stroke-width="14" stroke-opacity="0.28"/>
    <path d="M87,100 L265,100 A42,42 0 0 1 265,184 L87,184" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
    <text x="175" y="146" text-anchor="middle" font-size="10" fill="#3b82f6" font-weight="700">Oscillating Fluid Tube</text>
    <text x="48" y="104" text-anchor="end" font-size="9.5">Inlet</text>
    <text x="48" y="188" text-anchor="end" font-size="9.5">Outlet</text>
    <rect x="190" y="62" width="52" height="22" rx="3" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.4"/>
    <text x="216" y="77" text-anchor="middle" font-size="9.5" fill="#ef4444" font-weight="700">Drive</text>
    <rect x="190" y="200" width="52" height="22" rx="3" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.4"/>
    <text x="216" y="215" text-anchor="middle" font-size="9.5" fill="#10b981" font-weight="700">Pickup</text>
    <text x="195" y="248" text-anchor="middle" font-size="10" font-weight="600">ρ = A/f² − B  (Resonant Frequency)</text>
    <!-- Divider -->
    <line x1="395" y1="20" x2="395" y2="255" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: Glass Electrode pH Probe -->
    <text x="610" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Glass Electrode pH Measurement Cell</text>
    <!-- Beaker -->
    <path d="M475,115 L475,222 L745,222 L745,115" fill="none" stroke="currentColor" stroke-width="2"/>
    <rect x="477" y="138" width="266" height="82" fill="rgba(59,130,246,0.08)"/>
    <text x="610" y="212" text-anchor="middle" font-size="9.5" opacity="0.85">Process Solution (Unknown pH)</text>
    <!-- High-Z Meter -->
    <rect x="540" y="42" width="140" height="34" rx="5" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
    <text x="610" y="63" text-anchor="middle" font-weight="700" fill="#8b5cf6">mV Meter (&gt;10¹² Ω)</text>
    <!-- Glass Electrode -->
    <line x1="560" y1="76" x2="560" y2="178" stroke="#10b981" stroke-width="2"/>
    <rect x="540" y="92" width="40" height="72" fill="rgba(16,185,129,0.08)" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="560" cy="178" r="18" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2"/>
    <text x="560" y="132" text-anchor="middle" font-size="8.5">pH 7</text>
    <text x="560" y="144" text-anchor="middle" font-size="8.5">buffer</text>
    <text x="502" y="182" text-anchor="end" font-size="9.5" fill="#10b981" font-weight="600">Glass</text>
    <text x="502" y="194" text-anchor="end" font-size="9.5" fill="#10b981" font-weight="600">bulb</text>
    <!-- Reference Electrode -->
    <line x1="660" y1="76" x2="660" y2="165" stroke="#ef4444" stroke-width="2"/>
    <rect x="640" y="92" width="40" height="86" fill="rgba(239,68,68,0.08)" stroke="currentColor" stroke-width="1.4"/>
    <text x="660" y="128" text-anchor="middle" font-size="8.5">KCl</text>
    <text x="660" y="140" text-anchor="middle" font-size="8.5">Ag/AgCl</text>
    <rect x="652" y="176" width="16" height="6" fill="#f59e0b"/>
    <text x="720" y="182" font-size="9.5" fill="#f59e0b" font-weight="600">Porous</text>
    <text x="720" y="194" font-size="9.5" fill="#f59e0b" font-weight="600">junction</text>
    <text x="610" y="248" text-anchor="middle" font-size="10" font-weight="600">E = E0 − (2.303 RT/F)·pH  (59.17 mV/pH at 25°C)</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.3: Resonant vibrating U-tube densitometer and complete glass-electrode pH measurement cell.</figcaption></figure>

#### Worked Example 2.1 — Nernst pH Electrode & Poiseuille Viscometer
**Problem:** (a) Calculate the theoretical Nernst slope (in mV/pH) of a glass pH electrode at \(25^\circ\text{C}\) and \(45^\circ\text{C}\), and find the EMF shift between pH 7.0 and pH 4.0 at both temperatures. (b) In a capillary viscometer (\(r = 1.0\text{ mm}\), \(L = 0.20\text{ m}\)), a pressure drop of \(\Delta P = 12\text{ kPa}\) produces a laminar flow rate \(Q = 2.5 \times 10^{-6}\text{ m}^3/\text{s}\). Find the dynamic viscosity.

**Solution:**
- **(a) Nernst equation (\(R = 8.31446\text{ J/mol}\cdot\text{K}\), \(F = 96485.33\text{ C/mol}\)):**
  - At \(25^\circ\text{C}\) (\(298.15\text{ K}\)): \(S = 2.303 \times \frac{8.31446 \times 298.15}{96485.33} = \mathbf{59.170\text{ mV/pH}}\) \(\implies \Delta E = 3 \times 59.170 = \mathbf{177.51\text{ mV}}\).
  - At \(45^\circ\text{C}\) (\(318.15\text{ K}\)): \(S = 2.303 \times \frac{8.31446 \times 318.15}{96485.33} = \mathbf{63.139\text{ mV/pH}}\) \(\implies \Delta E = 3 \times 63.139 = \mathbf{189.42\text{ mV}}\).
- **(b) Capillary viscosity:**
  $$\eta = \frac{\pi \Delta P r^4}{8 Q L} = \frac{\pi \times 12000 \times (10^{-3})^4}{8 \times 2.5 \times 10^{-6} \times 0.20} = \frac{3.7699 \times 10^{-8}}{4.0 \times 10^{-6}} = \mathbf{9.425 \times 10^{-3}\text{ Pa}\cdot\text{s}} = \mathbf{9.425\text{ cP}}$$

---

### Module 3 — Level Measurement

- **Direct methods:** *Hook-type gauge*, *sight glass* (transparent tube tied to vessel top/bottom), *float & tape* (buoyant float tracks surface), *displacer type* (Archimedes principle: buoyant force \(F_b = \rho g A_{\text{disp}} h\) sensed by a torque tube without moving much).
- **Indirect (Hydrostatic) methods:** Measure bottom pressure \(P = \rho g h\). Includes *pressure gauge method*, *air bellows*, *air purge (bubbler) system* (continuous slow air flow exits dip tube at tank bottom; backpressure equals hydrostatic head \(\rho g h\) — ideal for corrosive/viscous liquids!), and *liquid purge*.
- **Electrical & non-contact methods:**
  - *Capacitance level probe:* Coaxial probe capacitance varies linearly with dielectric level:
    $$C = \frac{2\pi \varepsilon_0}{\ln(r_2/r_1)}\bigl[\varepsilon_r h + (H - h)\bigr]$$
  - *Ultrasonic:* Time-of-flight \(h = H - \frac{v_{\text{sound}} t}{2}\); affected by foam, vapor, and temperature.
  - *Radar / Microwave & Laser:* Unaffected by pressure, temperature, or dust; microwave switches detect point levels reliably.
  - *Radiation (Nucleonic):* Gamma source and detector mounted **externally** on thick-walled or high-temperature vessels.
  - *Optical & Eddy-current switches:* Compact point-level detection (optical uses TIR loss when submerged; eddy-current detects metallic target/float).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 270" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <!-- Panel 1: Air Purge Bubbler -->
    <text x="140" y="24" text-anchor="middle" font-weight="700" font-size="12">Air Purge (Bubbler)</text>
    <rect x="65" y="65" width="150" height="150" fill="none" stroke="currentColor" stroke-width="2"/>
    <rect x="67" y="120" width="146" height="93" fill="rgba(59,130,246,0.16)"/>
    <!-- Dip tube -->
    <line x1="150" y1="45" x2="150" y2="205" stroke="#ef4444" stroke-width="2.4"/>
    <line x1="150" y1="45" x2="90" y2="45" stroke="#ef4444" stroke-width="2"/>
    <text x="86" y="49" text-anchor="end" font-size="9" fill="#ef4444" font-weight="600">Air</text>
    <!-- Bubbles -->
    <circle cx="148" cy="192" r="2.5" fill="none" stroke="#3b82f6" stroke-width="1.2"/>
    <circle cx="154" cy="176" r="2.5" fill="none" stroke="#3b82f6" stroke-width="1.2"/>
    <circle cx="146" cy="158" r="2.5" fill="none" stroke="#3b82f6" stroke-width="1.2"/>
    <!-- DP Gauge -->
    <circle cx="195" cy="52" r="16" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
    <text x="195" y="56" text-anchor="middle" font-size="9" font-weight="700" fill="#10b981">PT</text>
    <line x1="150" y1="52" x2="179" y2="52" stroke="#10b981" stroke-width="1.4"/>
    <text x="140" y="240" text-anchor="middle" font-size="10" font-weight="600">P = ρ·g·h</text>
    <text x="140" y="255" text-anchor="middle" font-size="9" opacity="0.8">Corrosive/viscous safe</text>

    <!-- Panel 2: Capacitance Probe -->
    <text x="410" y="24" text-anchor="middle" font-weight="700" font-size="12">Coaxial Capacitance Probe</text>
    <rect x="335" y="65" width="150" height="150" fill="none" stroke="currentColor" stroke-width="2"/>
    <rect x="337" y="130" width="146" height="83" fill="rgba(139,92,246,0.16)"/>
    <line x1="410" y1="52" x2="410" y2="205" stroke="#8b5cf6" stroke-width="6"/>
    <rect x="394" y="42" width="32" height="22" rx="3" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" stroke-width="1.5"/>
    <text x="410" y="56" text-anchor="middle" font-size="8.5" font-weight="700" fill="#8b5cf6">C→I</text>
    <text x="372" y="106" text-anchor="middle" font-size="9.5" opacity="0.85">Air (εr≈1)</text>
    <text x="372" y="176" text-anchor="middle" font-size="9.5" fill="#8b5cf6" font-weight="600">Liq (εr)</text>
    <text x="410" y="240" text-anchor="middle" font-size="10" font-weight="600">C ∝ εr·h + (H−h)</text>
    <text x="410" y="255" text-anchor="middle" font-size="9" opacity="0.8">Linear for uniform dielectric</text>

    <!-- Panel 3: Ultrasonic Time-of-Flight -->
    <text x="680" y="24" text-anchor="middle" font-weight="700" font-size="12">Ultrasonic / Radar Level</text>
    <rect x="605" y="65" width="150" height="150" fill="none" stroke="currentColor" stroke-width="2"/>
    <rect x="607" y="140" width="146" height="73" fill="rgba(16,185,129,0.16)"/>
    <rect x="664" y="46" width="32" height="22" rx="3" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="1.5"/>
    <text x="680" y="60" text-anchor="middle" font-size="8.5" font-weight="700" fill="#f59e0b">TX/RX</text>
    <!-- Wave arcs -->
    <path d="M666,80 Q680,88 694,80 M660,95 Q680,106 700,95 M654,112 Q680,126 706,112" fill="none" stroke="#f59e0b" stroke-width="1.6"/>
    <!-- Height label -->
    <line x1="772" y1="68" x2="772" y2="215" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
    <text x="778" y="145" font-size="9.5">H</text>
    <text x="680" y="240" text-anchor="middle" font-size="10" font-weight="600">h = H − (c·t / 2)</text>
    <text x="680" y="255" text-anchor="middle" font-size="9" opacity="0.8">Non-contact measurement</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.4: Three principal industrial level measurement methods: air purge bubbler, coaxial capacitance probe, and ultrasonic/radar time-of-flight.</figcaption></figure>

#### Worked Example 3.1 — Bubbler Level Transmitter & Capacitive Level Sensor
**Problem:** (a) An open tank holds a liquid with \(\text{SG} = 0.92\) monitored by an air-purge DP transmitter calibrated from \(h_{\min} = 0.5\text{ m}\) (4 mA) to \(h_{\max} = 4.5\text{ m}\) (20 mA). Calculate LRV, URV, span, and the output current at \(h = 3.1\text{ m}\). (b) A coaxial capacitive level sensor (\(r_1 = 10\text{ mm}\), \(r_2 = 25\text{ mm}\), \(H = 2.0\text{ m}\)) measures oil with \(\varepsilon_r = 3.2\). Find its capacitance when empty, full, and at \(h = 1.2\text{ m}\).

**Solution:**
- **(a) Air-purge DP transmitter:**
  $$\text{LRV} = 0.92 \times 1000 \times 9.81 \times 0.5 = \mathbf{4.513\text{ kPa}}, \qquad \text{URV} = 0.92 \times 1000 \times 9.81 \times 4.5 = \mathbf{40.613\text{ kPa}}$$
  $$\text{Span} = 40.613 - 4.513 = \mathbf{36.101\text{ kPa}}$$
  $$P(3.1\text{ m}) = 0.92 \times 9810 \times 3.1 = 27.978\text{ kPa} \implies I = 4 + 16\left(\frac{27.978 - 4.513}{36.101}\right) = \mathbf{14.40\text{ mA}}$$
- **(b) Capacitive level sensor:**
  $$C_{\text{air/m}} = \frac{2\pi(8.854 \times 10^{-12})}{\ln(25/10)} = \mathbf{60.71\text{ pF/m}}$$
  $$C_{\text{empty}} = 60.71 \times 2.0 = \mathbf{121.43\text{ pF}}, \qquad C_{\text{full}} = 60.71 \times 3.2 \times 2.0 = \mathbf{388.57\text{ pF}}$$
  $$C(1.2\text{ m}) = 60.71 \times (3.2 \times 1.2 + 1.0 \times 0.8) = \mathbf{281.71\text{ pF}}$$

---

### Module 4 — Pressure Measurement

- **Pressure references:** \(P_{\text{abs}} = P_{\text{gauge}} + P_{\text{atm}}\); *differential pressure* \(\Delta P = P_1 - P_2\); *vacuum* refers to pressures below local atmospheric pressure (\(1\text{ atm} = 101.325\text{ kPa} = 760\text{ mmHg} = 1.01325\text{ bar}\)).
- **Manometers:** U-tube, well-type, inclined-tube (magnifies small \(\Delta P\) readings by \(1/\sin\theta\)); \(P = \rho g h\).
- **Elastic pressure transducers:** *C-type / helical / spiral Bourdon tube*, *diaphragm* (flat or corrugated), *bellows*, and *capsules*. Deflection is converted to electrical signal via LVDT, strain gauge, capacitance, or piezoelectric element.
- **Vacuum measurement:** *McLeod gauge* (primary standard, compresses gas to measurable volume), *Pirani gauge* (thermal conductivity of gas filament changes with pressure), *Thermocouple vacuum gauge*, and *Ionization gauge* (ultra-high vacuum down to \(10^{-10}\text{ torr}\)).
- **Calibration:** **Dead-Weight Tester (DWT)** is the primary industrial calibration standard; known precision weights \(m\) sit on a rotating frictionless piston of area \(A\), generating exact pressure \(P = m g / A\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <!-- Left: C-Type Bourdon Tube -->
    <text x="195" y="24" text-anchor="middle" font-weight="700" font-size="12.5">C-Type Bourdon Tube Pressure Gauge</text>
    <path d="M180,210 L180,175 A68,68 0 1 1 256,112" fill="none" stroke="#3b82f6" stroke-width="14" stroke-opacity="0.22"/>
    <path d="M180,210 L180,175 A68,68 0 1 1 256,112" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
    <rect x="166" y="205" width="28" height="22" fill="rgba(148,163,184,0.3)" stroke="currentColor" stroke-width="1.4"/>
    <text x="180" y="244" text-anchor="middle" font-size="9.5" font-weight="600">Process Pressure Pin</text>
    <!-- Tip linkage & pointer -->
    <circle cx="256" cy="112" r="4" fill="#ef4444"/>
    <line x1="256" y1="112" x2="225" y2="150" stroke="#ef4444" stroke-width="1.8"/>
    <circle cx="205" cy="145" r="14" fill="none" stroke="#10b981" stroke-width="1.8"/>
    <line x1="205" y1="145" x2="152" y2="108" stroke="#10b981" stroke-width="2.4"/>
    <polygon points="148,105 158,106 153,115" fill="#10b981"/>
    <text x="275" y="106" font-size="9.5" fill="#ef4444" font-weight="600">Tip motion</text>
    <text x="142" y="96" text-anchor="end" font-size="9.5" fill="#10b981" font-weight="700">Pointer</text>
    <!-- Divider -->
    <line x1="395" y1="20" x2="395" y2="255" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: Dead-Weight Tester -->
    <text x="610" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Dead-Weight Tester (Primary Calibration)</text>
    <!-- Weights -->
    <rect x="478" y="65" width="68" height="16" rx="2" fill="rgba(245,158,11,0.3)" stroke="#f59e0b" stroke-width="1.5"/>
    <rect x="488" y="81" width="48" height="16" rx="2" fill="rgba(245,158,11,0.3)" stroke="#f59e0b" stroke-width="1.5"/>
    <text x="512" y="56" text-anchor="middle" font-size="9.5" fill="#f59e0b" font-weight="700">Known Masses (m)</text>
    <!-- Piston -->
    <rect x="502" y="97" width="20" height="58" fill="rgba(148,163,184,0.45)" stroke="currentColor" stroke-width="1.5"/>
    <text x="546" y="128" font-size="9">Area A</text>
    <!-- Oil chamber & manifold -->
    <rect x="492" y="148" width="40" height="52" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.8"/>
    <rect x="532" y="176" width="175" height="24" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.8"/>
    <!-- Test gauge -->
    <line x1="655" y1="176" x2="655" y2="144" stroke="currentColor" stroke-width="2"/>
    <circle cx="655" cy="122" r="24" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.8"/>
    <text x="655" y="120" text-anchor="middle" font-size="9" font-weight="700" fill="#10b981">DUT</text>
    <text x="655" y="132" text-anchor="middle" font-size="8.5" fill="#10b981">Gauge</text>
    <!-- Hand pump screw -->
    <rect x="707" y="178" width="38" height="20" fill="rgba(148,163,184,0.3)" stroke="currentColor" stroke-width="1.4"/>
    <line x1="745" y1="188" x2="770" y2="188" stroke="currentColor" stroke-width="2.5"/>
    <text x="738" y="218" text-anchor="middle" font-size="9" opacity="0.8">Screw Pump</text>
    <text x="610" y="246" text-anchor="middle" font-size="10" font-weight="600">P = (m·g) / A  (rotate piston to cancel static friction)</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.5: C-type Bourdon tube pressure gauge linkage and dead-weight piston gauge calibration setup.</figcaption></figure>

#### Worked Example 4.1 — Dead-Weight Tester Pressure Calculation
**Problem:** A dead-weight tester has a piston diameter \(d = 16\text{ mm}\) and carries a total calibrated mass (piston + weights) of \(m = 25\text{ kg}\). Find the generated gauge pressure (in kPa and bar) and absolute pressure assuming \(P_{\text{atm}} = 101.325\text{ kPa}\).

**Solution:**
$$A = \frac{\pi d^2}{4} = \frac{\pi (0.016)^2}{4} = 2.0106 \times 10^{-4}\text{ m}^2 = \mathbf{2.0106\text{ cm}^2}$$
$$P_{\text{gauge}} = \frac{m g}{A} = \frac{25 \times 9.81}{2.0106 \times 10^{-4}} = \mathbf{1219.77\text{ kPa}} = \mathbf{12.198\text{ bar}}$$
$$P_{\text{abs}} = 1219.77 + 101.325 = \mathbf{1321.10\text{ kPa}}$$

---

### Module 5 — Temperature Measurement

- **Expansion & Filled-System Thermometers:** Liquid-in-glass, bimetallic strips (differential \(\Delta \alpha\)), gas/vapor/liquid-filled bulb + capillary + Bourdon tube.
- **RTD (Resistance Temperature Detector):** Typically Pt100 (\(R_0 = 100\,\Omega\) at \(0^\circ\text{C}\), \(\alpha = 0.00385\,/^\circ\text{C}\)). Linear approximation \(R(T) = R_0(1 + \alpha T)\); accurate **Callendar–Van Dusen equation** (for \(T \ge 0^\circ\text{C}\)):
  $$R(T) = R_0\bigl(1 + A T + B T^2\bigr), \quad A = 3.9083\times 10^{-3}, \quad B = -5.775\times 10^{-7}$$
  Uses **3-wire or 4-wire Wheatstone bridges** to cancel lead-wire resistance errors!
- **Thermocouple:** Based on the **Seebeck effect** (two dissimilar metals produce EMF \(E \propto (T_h - T_c)\)). Governed by the laws of homogeneous metals, intermediate metals, and intermediate temperatures:
  $$E(T_h, 0) = E(T_h, T_{\text{ref}}) + E(T_{\text{ref}}, 0)$$
  Requires **Cold-Junction Compensation (CJC)** at terminal block temperature \(T_{\text{ref}}\). Common types: Type J (Fe/Constantan), Type K (Chromel/Alumel), Type T (Cu/Constantan), Type S/R (Pt–Rh).
- **Thermistors:** NTC/PTC ceramic semiconductors with high sensitivity; Steinhart–Hart / exponential model \(R(T) = R_0 e^{\beta(1/T - 1/T_0)}\). Narrow range, fast response.
- **Pyrometers & Non-Contact Systems:** *Total radiation pyrometer* uses Stefan–Boltzmann law \(P = \varepsilon \sigma A T^4\); *optical (disappearing-filament) pyrometer* matches brightness at \(\lambda \approx 0.65\,\mu\text{m}\). *Fiber-optic* sensors resist extreme EMI (e.g., transformer windings), and *ultrasonic thermometers* measure speed of sound vs temperature in gases/high-temp furnaces.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <!-- Left: 3-Wire RTD Bridge -->
    <text x="200" y="24" text-anchor="middle" font-weight="700" font-size="12.5">3-Wire RTD Bridge (Lead-Resistance Cancellation)</text>
    <line x1="120" y1="68" x2="210" y2="68" stroke="currentColor" stroke-width="1.6"/>
    <line x1="120" y1="68" x2="120" y2="120" stroke="currentColor" stroke-width="1.6"/>
    <rect x="108" y="120" width="24" height="36" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="98" y="142" text-anchor="end" font-size="9.5" fill="#3b82f6" font-weight="600">R1</text>
    <line x1="120" y1="156" x2="120" y2="212" stroke="currentColor" stroke-width="1.6"/>
    <!-- Right branch R2 & RL1/RTD/RL2 -->
    <line x1="210" y1="68" x2="290" y2="68" stroke="currentColor" stroke-width="1.6"/>
    <rect x="278" y="88" width="24" height="30" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="310" y="106" font-size="9.5" fill="#3b82f6" font-weight="600">R2</text>
    <line x1="290" y1="68" x2="290" y2="88" stroke="currentColor" stroke-width="1.6"/>
    <line x1="290" y1="118" x2="290" y2="152" stroke="currentColor" stroke-width="1.6"/>
    <!-- Lead wire 1 (RL) -->
    <line x1="290" y1="152" x2="335" y2="152" stroke="#f59e0b" stroke-width="1.6"/>
    <text x="312" y="146" text-anchor="middle" font-size="8.5" fill="#f59e0b">RL1</text>
    <!-- RTD element -->
    <rect x="335" y="144" width="28" height="68" rx="4" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.8"/>
    <text x="349" y="182" text-anchor="middle" font-size="9" fill="#ef4444" font-weight="700" transform="rotate(-90 349 182)">Pt100 RTD</text>
    <!-- Lead wire 2 (RL) -->
    <line x1="290" y1="212" x2="335" y2="212" stroke="#f59e0b" stroke-width="1.6"/>
    <text x="312" y="226" text-anchor="middle" font-size="8.5" fill="#f59e0b">RL2</text>
    <!-- Lead wire 3 (sense) -->
    <line x1="120" y1="212" x2="290" y2="212" stroke="#10b981" stroke-width="1.6" stroke-dasharray="5,3"/>
    <text x="200" y="228" text-anchor="middle" font-size="9" fill="#10b981" font-weight="600">3rd lead (RL3 → high-Z meter)</text>
    <rect x="180" y="132" width="76" height="26" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.5"/>
    <text x="218" y="149" text-anchor="middle" font-size="9.5" font-weight="700" fill="#10b981">Vo (mV)</text>
    <line x1="120" y1="145" x2="180" y2="145" stroke="#10b981" stroke-width="1.4"/>
    <line x1="256" y1="145" x2="290" y2="145" stroke="#10b981" stroke-width="1.4"/>
    <text x="200" y="58" text-anchor="middle" font-weight="700" fill="#f59e0b">+Vs</text>
    <text x="200" y="250" text-anchor="middle" font-size="9.5" opacity="0.85">Equal RL1 and RL2 in opposite bridge legs cancel out!</text>
    <!-- Divider -->
    <line x1="400" y1="20" x2="400" y2="255" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: Thermocouple with CJC -->
    <text x="610" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Thermocouple Loop with Cold-Junction Compensation</text>
    <!-- Hot junction -->
    <circle cx="458" cy="138" r="12" fill="rgba(239,68,68,0.2)" stroke="#ef4444" stroke-width="2"/>
    <text x="458" y="142" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">Th</text>
    <text x="458" y="168" text-anchor="middle" font-size="9" opacity="0.85">Hot Junction</text>
    <!-- Metal A & B wires -->
    <line x1="468" y1="130" x2="598" y2="105" stroke="#3b82f6" stroke-width="2.4"/>
    <text x="530" y="106" text-anchor="middle" font-size="9.5" fill="#3b82f6" font-weight="600">Metal A (+)</text>
    <line x1="468" y1="146" x2="598" y2="171" stroke="#8b5cf6" stroke-width="2.4"/>
    <text x="530" y="176" text-anchor="middle" font-size="9.5" fill="#8b5cf6" font-weight="600">Metal B (−)</text>
    <!-- Isothermal terminal block (Tref) -->
    <rect x="598" y="88" width="44" height="100" rx="5" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4,2"/>
    <text x="620" y="142" text-anchor="middle" font-size="9" fill="#f59e0b" font-weight="700">Tref</text>
    <!-- Copper leads to instrument -->
    <line x1="642" y1="105" x2="700" y2="105" stroke="currentColor" stroke-width="1.8"/>
    <line x1="642" y1="171" x2="700" y2="171" stroke="currentColor" stroke-width="1.8"/>
    <rect x="700" y="92" width="84" height="92" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.8"/>
    <text x="742" y="124" text-anchor="middle" font-weight="700" fill="#10b981">DAQ /</text>
    <text x="742" y="139" text-anchor="middle" font-weight="700" fill="#10b981">CJC</text>
    <text x="742" y="158" text-anchor="middle" font-size="8.5">+ E(Tref, 0)</text>
    <text x="610" y="220" text-anchor="middle" font-size="10" font-weight="600">E(Th, 0) = Emeasured(Th, Tref) + E(Tref, 0)</text>
    <text x="610" y="242" text-anchor="middle" font-size="9.5" opacity="0.8">Isothermal block temperature Tref measured by RTD/IC sensor</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.6: Three-wire RTD bridge cancelling lead-wire resistance and thermocouple circuit with cold-junction compensation (CJC).</figcaption></figure>

#### Worked Example 5.1 — Pt100 RTD, Type-K Thermocouple CJC & Radiation Pyrometer
**Problem:** (a) A Pt100 RTD (\(R_0 = 100\,\Omega\), \(\alpha = 0.00385\,/^\circ\text{C}\)) is at \(T = 180^\circ\text{C}\). Find \(R(T)\) using both linear and Callendar–Van Dusen equations, and its bridge output voltage at \(V_s = 1.0\text{ V}\) (equal arms \(100\,\Omega\)). (b) A Type-K thermocouple reads \(15.194\text{ mV}\) with reference junction at \(30^\circ\text{C}\) (where \(E_K(30^\circ\text{C}, 0^\circ\text{C}) = 1.203\text{ mV}\)). Find the total equivalent EMF relative to \(0^\circ\text{C}\). (c) Calculate the total power radiated by a target of area \(2\text{ cm}^2\), emissivity \(\varepsilon = 0.82\), at \(1200\text{ K}\) (\(\sigma = 5.6704 \times 10^{-8}\text{ W/m}^2\text{K}^4\)).

**Solution:**
- **(a) Pt100 RTD at \(180^\circ\text{C}\):**
  $$R_{\text{lin}} = 100\bigl(1 + 0.00385 \times 180\bigr) = \mathbf{169.30\,\Omega}$$
  $$R_{\text{CVD}} = 100\bigl(1 + 3.9083\times 10^{-3}(180) - 5.775\times 10^{-7}(180)^2\bigr) = \mathbf{168.48\,\Omega}$$
  $$V_o = 1.0\left(\frac{169.30}{100 + 169.30} - 0.5\right) = \mathbf{128.67\text{ mV}}$$
- **(b) Type-K CJC:**
  $$E(T_h, 0) = 15.194 + 1.203 = \mathbf{16.397\text{ mV}} \quad (\text{corresponds to } 400^\circ\text{C in NIST Type-K tables})$$
- **(c) Radiation pyrometer:**
  $$P_{\text{rad}} = \varepsilon \sigma A T^4 = 0.82 \times (5.6704 \times 10^{-8}) \times (2 \times 10^{-4}) \times (1200)^4 = \mathbf{19.28\text{ W}}$$

---

### Key Formula Summary

| Measurement | Core Relation |
| :--- | :--- |
| Strain Gauge | \(\Delta R/R = G_F \varepsilon, \quad V_{o,\text{full}} = V_s G_F \varepsilon\) |
| Piezoelectric Charge | \(Q = d \cdot F, \quad V_o = -Q / C_f\) |
| Poiseuille Viscosity | \(\eta = \frac{\pi \Delta P r^4}{8 Q L}\) |
| Glass Electrode pH | \(E = E_0 - 2.303\frac{RT}{F}\,\text{pH}\) (\(59.17\text{ mV/pH}\) at \(25^\circ\text{C}\)) |
| Hydrostatic Level | \(P = \rho g h\) |
| Pt100 RTD | \(R(T) = R_0(1 + AT + BT^2)\) |

---

### Practice Problems

1. A Pt100 RTD (\(\alpha = 0.00385\,/^\circ\text{C}\)) reads \(138.5\,\Omega\). Determine the temperature (linear approximation).
   - **Answer:** \(T = 100.0^\circ\text{C}\).
2. A half-bridge strain gauge circuit (\(G_F = 2.0\), \(V_s = 12\text{ V}\)) measures a strain of \(500\,\mu\varepsilon\). Find the output voltage.
   - **Answer:** \(V_o = 6.00\text{ mV}\).
3. Calculate the hydrostatic pressure at the bottom of a \(3.2\text{ m}\) deep tank containing brine of specific gravity \(\text{SG} = 1.15\).
   - **Answer:** \(P = 36.101\text{ kPa}\).
4. A vacuum gauge reads \(150\text{ mmHg}\) below atmospheric pressure (\(760\text{ mmHg}\)). Convert the absolute pressure to kPa.
   - **Answer:** \(P_{\text{abs}} = 81.33\text{ kPa}\).
5. Compute the theoretical Nernst slope of a glass pH electrode operating at \(35^\circ\text{C}\).
   - **Answer:** \(61.155\text{ mV/pH}\).
