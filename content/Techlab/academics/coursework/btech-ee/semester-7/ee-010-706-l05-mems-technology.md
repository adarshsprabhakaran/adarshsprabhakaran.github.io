---
title: "EE 010 706 L05 — MEMS Technology"
linkTitle: "MEMS Technology"
weight: 100
description: "MGU B.Tech EE (2010 Scheme) · Semester 7 · EE 010 706 L05 — MEMS Technology (4 credits)."
tags: ["B.Tech EE", "Semester 7", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 706 L05`
- **Semester:** Semester 7
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** As per MGU 2010 scheme
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 83–84)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

Lecture 2 hours and Tutorial 2 hours per week

## Objectives

- Makes students conversant with unfamiliar concepts and practices that are needed to
solve MEMS problems.
- Presents exciting new opportunities for students to become involved in specific
application domain such as bio engineering, nanotechnology, optical engineering,
power & energy, wireless communication, etc…

### Module I — ( 12 Hours)

Micro Electro Mechanical Systems (MEMS) : History of MEMS development –
characteristics of MEMS.
Microfabrication – introduction – micro electro fabrication process – silicon based MEMS
process – new materials and fabrication process.

### Module II — ( 12 Hours)

Electrostatic sensors and actuators – introduction – parallel plate capacitors – applications
of parallel plate capacitors – interdigitated finger capacitors.
Thermal sensors and actuators – introduction - sensors and actuators based on thermal
expansion – thermal couples – thermal resistors – applications.

### Module III — ( 12 Hours)

Piezoresistive sensors – origin and expression of piezoresistivity - piezoresistive sensor
materials – applications of piezoresistive sensors.
Piezoelectric sensors and actuators – introduction – properties of piezoelectric materials –
applications.
Magnetic actuation – introduction – essential concepts and principles – fabrication of
micromagnetic components.

### Module IV — ( 12 Hours)

Micromachining and silicon anisotropic etching – introduction – anisotropic wet etching -
dry etching of silicon – plasma etching – Deep reactive ion etching (DRIE) – isotropic wet
etching.
Surface micromachining – basic surface micromachining process – structural and sacrificial
materials – acceleration of sacrificial etch.

### Module V — ( 12 Hours)

Instruments for scanning probe microscopy – introduction – general fabrication methods
for Tips – cantilevers with integrated Tips – SPM probes with sensors and actuators.
Optical MEMS – introduction – passive MEMS – optical components – actuators for active
optical MEMS.

## Text Books

1. Foundations of MEMS – Chang Liu ( University of Illinois at urbana – chapaign)

Reference

1 .MEMS and MOEMS Technology and applications – P. Rai-Choudhury ( PHI Learning
Private Limited, New Delhi )

## Notes & Resources

---

### Module I — MEMS Fundamentals, Scaling Laws & Silicon Microfabrication

#### 1. History, Characteristics & Scaling Laws

**Micro-Electro-Mechanical Systems (MEMS)** integrate micron-scale mechanical elements, sensors, actuators, and microelectronics on a common silicon substrate (feature sizes \(1\,\mu\text{m}\) to \(1\text{ mm}\)). Key milestones: Feynman's 1959 lecture *"There's Plenty of Room at the Bottom"*, silicon piezoresistive pressure sensors (1960s–70s), sacrificial polysilicon surface micromachining (1980s), TI DMD micromirror arrays & ADXL airbag accelerometers (1990s), modern IMU/RF/Bio-MEMS (2000s+).

**Intrinsic characteristics:** Miniaturization, multiplicity (batch fabrication lowers unit cost), and microelectronics integration. Because **surface-to-volume ratio** scales as \(A/V \propto L^{-1}\), surface forces (electrostatic, capillary, friction/stiction, surface tension) dominate over volume forces (gravity, inertia) at micro scale!

| Physical Quantity | Isometric Scaling (\(L \to L/S\)) | Practical Implication at Micro Scale |
| :--- | :---: | :--- |
| Surface Area / Volume | \(L^{-1}\) | Fast heat transfer; **stiction** becomes critical |
| Mass / Weight (\(m \propto L^3\)) | \(L^{-3}\) | Tiny inertia; ultra-high shock survivability |
| Electrostatic force (\(E\) const / \(V\) const) | \(L^2\) / \(L^0\) | **Dominates** over magnetic actuation at micro scale! |
| Electromagnetic force (const \(J\)) | \(L^4\) | Scales poorly below ~100 \(\mu\)m |
| Spring constant (\(k \propto Ewt^3/L^3\)) | \(L^1\) | Beams remain compliant |
| Resonant frequency (\(f_0 \propto \sqrt{k/m}\)) | \(L^{-1}\) | kHz–MHz fast response |

#### 2. Photolithography & Silicon Microfabrication Flow

Silicon is the dominant MEMS substrate due to single-crystal purity, excellent mechanical elasticity (zero hysteresis, high fracture strength), native thermal oxide (\(\text{SiO}_2\)), and mature IC infrastructure. Core unit processes:
1. **Thermal Oxidation / Thin-Film Deposition:** Thermal \(\text{SiO}_2\), LPCVD (polysilicon, \(\text{Si}_3\text{N}_4\)), PECVD, PVD (sputtering/evaporation), electroplating.
2. **Photolithography:** Spin-coat photoresist \(\to\) soft bake \(\to\) UV exposure through chrome/quartz photomask \(\to\) develop (**positive photoresist**: exposed regions dissolve; **negative photoresist**: exposed regions cross-link and stay).
3. **Etching & Doping:** Wet/dry etch transfers pattern into underlying layer; ion implantation / diffusion creates piezoresistors and etch-stop layers; strip photoresist.
4. **New materials:** Polymers (PDMS for microfluidics, SU-8 thick resist, polyimide), SiC (harsh high-temp MEMS), piezoelectric AlN/PZT, diamond, graphene/CNTs.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10.5" fill="currentColor">
    <text x="410" y="22" text-anchor="middle" font-weight="700" font-size="13">Silicon Photolithography &amp; Pattern Transfer Process (Positive Photoresist)</text>
    <!-- Step 1: Si + SiO2 -->
    <text x="80" y="50" text-anchor="middle" font-weight="700" fill="#3b82f6">1. Oxidize</text>
    <rect x="28" y="135" width="104" height="50" fill="rgba(148,163,184,0.38)" stroke="currentColor" stroke-width="1.3"/>
    <rect x="28" y="118" width="104" height="17" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.3"/>
    <text x="80" y="164" text-anchor="middle" font-size="9.5">Si Wafer</text>
    <text x="80" y="111" text-anchor="middle" font-size="8.5" fill="#3b82f6">SiO₂</text>
    <!-- Step 2: Spin PR -->
    <text x="212" y="50" text-anchor="middle" font-weight="700" fill="#f59e0b">2. Spin PR</text>
    <rect x="160" y="135" width="104" height="50" fill="rgba(148,163,184,0.38)" stroke="currentColor" stroke-width="1.3"/>
    <rect x="160" y="118" width="104" height="17" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.3"/>
    <rect x="160" y="102" width="104" height="16" fill="rgba(245,158,11,0.45)" stroke="#f59e0b" stroke-width="1.3"/>
    <text x="212" y="96" text-anchor="middle" font-size="8.5" fill="#f59e0b">Photoresist</text>
    <!-- Step 3: UV Expose -->
    <text x="344" y="50" text-anchor="middle" font-weight="700" fill="#8b5cf6">3. UV Expose</text>
    <line x1="295" y1="68" x2="322" y2="68" stroke="currentColor" stroke-width="4"/>
    <line x1="366" y1="68" x2="393" y2="68" stroke="currentColor" stroke-width="4"/>
    <text x="344" y="64" text-anchor="middle" font-size="8" fill="#8b5cf6">Mask Window</text>
    <line x1="335" y1="74" x2="335" y2="102" stroke="#8b5cf6" stroke-width="1.4" stroke-dasharray="3,2"/>
    <line x1="353" y1="74" x2="353" y2="102" stroke="#8b5cf6" stroke-width="1.4" stroke-dasharray="3,2"/>
    <rect x="292" y="135" width="104" height="50" fill="rgba(148,163,184,0.38)" stroke="currentColor" stroke-width="1.3"/>
    <rect x="292" y="118" width="104" height="17" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.3"/>
    <rect x="292" y="102" width="104" height="16" fill="rgba(245,158,11,0.45)" stroke="#f59e0b" stroke-width="1.3"/>
    <rect x="322" y="102" width="44" height="16" fill="rgba(139,92,246,0.4)" stroke="none"/>
    <!-- Step 4: Develop -->
    <text x="476" y="50" text-anchor="middle" font-weight="700" fill="#10b981">4. Develop</text>
    <rect x="424" y="135" width="104" height="50" fill="rgba(148,163,184,0.38)" stroke="currentColor" stroke-width="1.3"/>
    <rect x="424" y="118" width="104" height="17" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.3"/>
    <rect x="424" y="102" width="30" height="16" fill="rgba(245,158,11,0.45)" stroke="#f59e0b" stroke-width="1.3"/>
    <rect x="498" y="102" width="30" height="16" fill="rgba(245,158,11,0.45)" stroke="#f59e0b" stroke-width="1.3"/>
    <!-- Step 5: Etch SiO2 -->
    <text x="608" y="50" text-anchor="middle" font-weight="700" fill="#ef4444">5. Etch SiO₂</text>
    <rect x="556" y="135" width="104" height="50" fill="rgba(148,163,184,0.38)" stroke="currentColor" stroke-width="1.3"/>
    <rect x="556" y="118" width="30" height="17" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.3"/>
    <rect x="630" y="118" width="30" height="17" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.3"/>
    <rect x="556" y="102" width="30" height="16" fill="rgba(245,158,11,0.45)" stroke="#f59e0b" stroke-width="1.3"/>
    <rect x="630" y="102" width="30" height="16" fill="rgba(245,158,11,0.45)" stroke="#f59e0b" stroke-width="1.3"/>
    <!-- Step 6: Strip PR -->
    <text x="740" y="50" text-anchor="middle" font-weight="700" fill="#3b82f6">6. Strip PR</text>
    <rect x="688" y="135" width="104" height="50" fill="rgba(148,163,184,0.38)" stroke="currentColor" stroke-width="1.3"/>
    <rect x="688" y="118" width="30" height="17" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.3"/>
    <rect x="762" y="118" width="30" height="17" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.3"/>
    <text x="740" y="108" text-anchor="middle" font-size="8.5" fill="#10b981" font-weight="700">Patterned SiO₂</text>
    <!-- Footer note -->
    <text x="410" y="218" text-anchor="middle" font-size="9.5" opacity="0.85">Positive PR: exposed area dissolves in developer. Negative PR: exposed area cross-links and remains on wafer.</text>
    <text x="410" y="236" text-anchor="middle" font-size="9.5" opacity="0.8">Arrows: 1 → 2 → 3 → 4 → 5 → 6 (repeated per mask level to build multi-layer MEMS)</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Standard six-step silicon photolithography and pattern transfer sequence using positive photoresist.</figcaption></figure>

---

### Module II — Electrostatic & Thermal Sensors and Actuators

#### 1. Parallel-Plate Electrostatic Actuators & Pull-In Instability

For a parallel-plate capacitor with overlap area \(A\), initial gap \(g_0\), suspension stiffness \(k\), and bias voltage \(V\), displacement \(x\) toward the fixed electrode gives \(C(x) = \frac{\varepsilon_0 A}{g_0 - x}\). The electrostatic attraction force is:

$$F_e = \frac{1}{2} V^2 \frac{dC}{dx} = \frac{\varepsilon_0 A V^2}{2(g_0 - x)^2}$$

Equilibrating \(F_e = k x\) yields a nonlinear instability: as \(V\) rises, electrostatic force grows faster than linear spring restoring force. At exactly **one-third of the initial gap**, the movable plate snaps onto the fixed electrode (**pull-in instability**):

$$x_{\text{PI}} = \frac{g_0}{3}, \qquad V_{\text{PI}} = \sqrt{\frac{8 k g_0^3}{27 \varepsilon_0 A}}$$

Applications: RF MEMS switches, capacitive pressure sensors, microphones, accelerometers, DMD micromirrors.

#### 2. Interdigitated Comb-Drive Actuators

A **comb drive** interleaves \(N\) movable fingers of thickness \(t\) with fixed fingers separated by gap \(g\). As the rotor slides laterally by \(x\), capacitance changes **linearly** with overlap length (\(dC/dx = \text{const}\)), producing a **gap-independent, pull-in-free lateral force**:

$$F_x = N \frac{\varepsilon_0 t}{g} V^2 \quad (\text{double-sided gap per finger})$$

Widely used in resonant MEMS gyroscopes, micro-grippers, and optical phase shifters.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10.5" fill="currentColor">
    <!-- Left: Parallel-plate actuator -->
    <text x="195" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Parallel-Plate Actuator &amp; Pull-In</text>
    <rect x="85" y="54" width="220" height="12" fill="rgba(148,163,184,0.4)" stroke="currentColor" stroke-width="1.4"/>
    <!-- Spring k -->
    <polyline points="195,66 195,78 183,84 207,90 183,96 207,102 195,108 195,120" fill="none" stroke="#10b981" stroke-width="2"/>
    <text x="218" y="96" font-size="10" fill="#10b981" font-weight="700">k</text>
    <!-- Movable plate -->
    <rect x="110" y="120" width="170" height="18" rx="2" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="195" y="133" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">Movable Plate (Area A)</text>
    <!-- Gap g0 - x -->
    <line x1="295" y1="138" x2="295" y2="188" stroke="#ef4444" stroke-width="1.5"/>
    <text x="303" y="167" font-size="9.5" fill="#ef4444" font-weight="700">g0 − x</text>
    <!-- Fixed electrode -->
    <rect x="110" y="188" width="170" height="18" rx="2" fill="rgba(139,92,246,0.28)" stroke="#8b5cf6" stroke-width="1.8"/>
    <text x="195" y="201" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8b5cf6">Fixed Electrode (V)</text>
    <text x="195" y="228" text-anchor="middle" font-size="10" font-weight="600" fill="#ef4444">Pull-In at x = g0/3</text>
    <text x="195" y="246" text-anchor="middle" font-size="9.5" opacity="0.85">VPI = √(8 k g0³ / 27 ε0 A)</text>
    <!-- Divider -->
    <line x1="400" y1="20" x2="400" y2="255" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: Interdigitated Comb Drive -->
    <text x="610" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Interdigitated Comb-Drive Actuator</text>
    <!-- Fixed comb (left, blue) -->
    <rect x="445" y="58" width="18" height="150" fill="rgba(59,130,246,0.3)" stroke="#3b82f6" stroke-width="1.6"/>
    <rect x="463" y="66" width="145" height="14" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="1.4"/>
    <rect x="463" y="106" width="145" height="14" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="1.4"/>
    <rect x="463" y="146" width="145" height="14" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="1.4"/>
    <rect x="463" y="186" width="145" height="14" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="1.4"/>
    <!-- Movable comb (right, amber) -->
    <rect x="752" y="58" width="18" height="150" fill="rgba(245,158,11,0.3)" stroke="#f59e0b" stroke-width="1.6"/>
    <rect x="572" y="86" width="180" height="14" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="1.4"/>
    <rect x="572" y="126" width="180" height="14" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="1.4"/>
    <rect x="572" y="166" width="180" height="14" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="1.4"/>
    <!-- Force arrow -->
    <line x1="690" y1="224" x2="610" y2="224" stroke="#ef4444" stroke-width="2.2"/>
    <polygon points="618,219 606,224 618,229" fill="#ef4444"/>
    <text x="650" y="242" text-anchor="middle" font-size="9.5" fill="#ef4444" font-weight="700">Fx = N·ε0·t·V² / g (no pull-in!)</text>
    <text x="515" y="224" font-size="9" opacity="0.8">Gap g, thickness t</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.2: Parallel-plate electrostatic actuator (exhibiting pull-in at g0/3) and linear interdigitated comb-drive actuator.</figcaption></figure>

#### 3. Thermal Sensors & Actuators

- **Thermal expansion actuators:** *U-beam (hot-arm / cold-arm)* actuator passes current through a narrow hot arm and wide cold arm; Joule heating expands the hot arm more (\(\Delta L = \alpha_T L \Delta T\)), bending the tip sideways. *Bimorph/chevron (V-beam)* actuators stack dissimilar \(\alpha_T\) materials or angled beams for high force at low voltage (3–12 V).
- **Thermocouples / Thermopiles:** Series-connected micro-junctions generating Seebeck voltage \(\Delta V = N (\alpha_A - \alpha_B)\Delta T\) for IR thermal cameras and gas flow sensors.
- **Thermal resistors (bolometers / micro-hotplates):** Resistance changes with temperature for MEMS gas sensors and flow anemometers.

#### Worked Example 2.1 — Pull-In Voltage, Comb-Drive Force & Thermal Expansion
**Problem:** (a) A parallel-plate actuator has \(A = 200\,\mu\text{m} \times 200\,\mu\text{m}\), \(g_0 = 2.0\,\mu\text{m}\), and \(k = 10\text{ N/m}\). Find \(C_0\), pull-in displacement \(x_{\text{PI}}\), and pull-in voltage \(V_{\text{PI}}\). (b) A comb drive has \(N = 50\) movable fingers, thickness \(t = 10\,\mu\text{m}\), gap \(g = 2.0\,\mu\text{m}\), biased at \(V = 40\text{ V}\). Compute the lateral force \(F_x\). (c) Calculate linear expansion of a \(500\,\mu\text{m}\) silicon beam (\(\alpha_T = 2.6 \times 10^{-6}\text{ K}^{-1}\)) heated by \(\Delta T = 200\text{ K}\).

**Solution:**
- **(a) Parallel-plate pull-in (\(\varepsilon_0 = 8.854 \times 10^{-12}\text{ F/m}\), \(A = 4\times 10^{-8}\text{ m}^2\)):**
  $$C_0 = \frac{8.854\times 10^{-12} \times 4\times 10^{-8}}{2\times 10^{-6}} = \mathbf{177.08\text{ fF}}, \qquad x_{\text{PI}} = \frac{g_0}{3} = \mathbf{0.667\,\mu\text{m}}$$
  $$V_{\text{PI}} = \sqrt{\frac{8(10)(2\times 10^{-6})^3}{27(8.854\times 10^{-12})(4\times 10^{-8})}} = \mathbf{8.18\text{ V}}$$
- **(b) Comb-drive force:**
  $$F_x = \frac{N \varepsilon_0 t V^2}{g} = \frac{50(8.854\times 10^{-12})(10\times 10^{-6})(40^2)}{2\times 10^{-6}} = \mathbf{3.542\,\mu\text{N}}$$
- **(c) Linear thermal expansion:**
  $$\Delta L = \alpha_T L \Delta T = (2.6 \times 10^{-6})(500 \times 10^{-6})(200) = \mathbf{0.260\,\mu\text{m}} = \mathbf{260.0\text{ nm}}$$

---

### Module III — Piezoresistive, Piezoelectric & Magnetic Transduction

- **Piezoresistivity:** Mechanical stress alters semiconductor lattice spacing and carrier mobility, producing large fractional resistance changes (\(\approx 25\text{–}75\times\) stronger than metallic foil gauges!):
  $$\frac{\Delta R}{R} = \pi_l \sigma_l + \pi_t \sigma_t$$
  where \(\pi_l, \pi_t\) are longitudinal and transverse piezoresistive coefficients (for p-type Si along \(\langle 110\rangle\): \(\pi_l = +71.8 \times 10^{-11}\text{ Pa}^{-1}\), \(\pi_t = -66.3 \times 10^{-11}\text{ Pa}^{-1}\)). Four diffused resistors placed at maximum-stress diaphragm edges form a monolithic Wheatstone bridge!
- **Piezoelectric sensors & actuators:** Materials such as **PZT**, **ZnO**, **AlN**, and **PVDF** exhibit reversible electromechanical coupling:
  - Direct (sensor): \(D_3 = d_{33} \sigma_3 \implies Q = d_{33} F, \quad V_{\text{oc}} = \frac{d_{33} F}{C}\)
  - Converse (actuator): \(\Delta L = n_{\text{layers}} \, d_{33} V\) (fast sub-ms response, high force, zero static holding power; used in FBAR RF filters, micro-pumps, ultrasound transducers, energy harvesters).
- **Magnetic actuation:** Relies on Lorentz force (\(\mathbf{F} = I \mathbf{L} \times \mathbf{B}\)), reluctance force, or permanent-magnet coupling. Fabrication uses **LIGA / thick SU-8 electroplating** to form planar copper coils and Permalloy (NiFe) cores. Better for large strokes (mm-range) and low voltages, though integration with CMOS is harder than electrostatic MEMS.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10.5" fill="currentColor">
    <!-- Left: U-Beam Thermal Actuator -->
    <text x="195" y="24" text-anchor="middle" font-weight="700" font-size="12.5">U-Beam Electrothermal Actuator</text>
    <!-- Anchors -->
    <rect x="48" y="88" width="28" height="36" fill="rgba(148,163,184,0.45)" stroke="currentColor" stroke-width="1.5"/>
    <rect x="48" y="142" width="28" height="36" fill="rgba(148,163,184,0.45)" stroke="currentColor" stroke-width="1.5"/>
    <!-- Hot arm (thin, red) -->
    <rect x="76" y="100" width="235" height="10" fill="rgba(239,68,68,0.4)" stroke="#ef4444" stroke-width="1.5"/>
    <text x="195" y="92" text-anchor="middle" font-size="9.5" fill="#ef4444" font-weight="700">Hot Arm (narrow, high R → hotter)</text>
    <!-- Cold arm (wide, blue) + flexure -->
    <rect x="76" y="154" width="60" height="10" fill="rgba(59,130,246,0.3)" stroke="#3b82f6" stroke-width="1.4"/>
    <rect x="136" y="146" width="175" height="28" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="220" y="192" text-anchor="middle" font-size="9.5" fill="#3b82f6" font-weight="700">Cold Arm (wide, cooler)</text>
    <!-- Connecting tip -->
    <rect x="298" y="100" width="16" height="74" fill="rgba(245,158,11,0.35)" stroke="#f59e0b" stroke-width="1.5"/>
    <!-- Deflection arrow -->
    <line x1="326" y1="108" x2="326" y2="178" stroke="#10b981" stroke-width="2.2"/>
    <polygon points="321,170 326,182 331,170" fill="#10b981"/>
    <text x="336" y="148" font-size="9.5" fill="#10b981" font-weight="700">Δy</text>
    <text x="195" y="226" text-anchor="middle" font-size="9.5" opacity="0.85">Low voltage (3–12 V), high force, bends toward cold arm</text>
    <!-- Divider -->
    <line x1="400" y1="20" x2="400" y2="238" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: Piezoresistive Silicon Pressure Sensor (top view) -->
    <text x="610" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Piezoresistive Si Diaphragm (Top View)</text>
    <rect x="490" y="54" width="240" height="150" rx="4" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="1.8"/>
    <rect x="526" y="80" width="168" height="98" rx="3" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.8" stroke-dasharray="5,3"/>
    <text x="610" y="133" text-anchor="middle" font-size="9.5" opacity="0.85">Thin Si Diaphragm</text>
    <!-- 4 diffused piezoresistors at max-stress edges -->
    <rect x="592" y="72" width="36" height="14" rx="2" fill="#ef4444"/>
    <text x="610" y="65" text-anchor="middle" font-size="8.5" fill="#ef4444" font-weight="700">R1 (+ΔR)</text>
    <rect x="592" y="172" width="36" height="14" rx="2" fill="#ef4444"/>
    <text x="610" y="198" text-anchor="middle" font-size="8.5" fill="#ef4444" font-weight="700">R3 (+ΔR)</text>
    <rect x="518" y="112" width="14" height="34" rx="2" fill="#10b981"/>
    <text x="510" y="132" text-anchor="end" font-size="8.5" fill="#10b981" font-weight="700">R2 (−ΔR)</text>
    <rect x="688" y="112" width="14" height="34" rx="2" fill="#10b981"/>
    <text x="710" y="132" font-size="8.5" fill="#10b981" font-weight="700">R4 (−ΔR)</text>
    <text x="610" y="226" text-anchor="middle" font-size="9.5" opacity="0.85">Wired as full Wheatstone bridge: max stress at diaphragm edges</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.3: Electrothermal U-beam actuator and silicon diaphragm pressure sensor with four edge-diffused piezoresistors.</figcaption></figure>

#### Worked Example 3.1 — Piezoresistive Sensor & Piezoelectric PZT Actuator
**Problem:** (a) A p-type silicon piezoresistor along \(\langle 110\rangle\) (\(\pi_l = 71.8 \times 10^{-11}\text{ Pa}^{-1}\)) experiences longitudinal stress \(\sigma_l = 50\text{ MPa}\) (neglecting \(\sigma_t\)). Find \(\Delta R/R\) and the output voltage of a 5 V full bridge (and quarter bridge). (b) A PZT element has \(d_{33} = 300\text{ pC/N}\) and capacitance \(C = 100\text{ pF}\). Find its open-circuit voltage for a \(10\text{ mN}\) load and the free stroke of a 10-layer PZT stack driven at \(20\text{ V}\).

**Solution:**
- **(a) Piezoresistive bridge:**
  $$\frac{\Delta R}{R} = \pi_l \sigma_l = (71.8\times 10^{-11})(50\times 10^6) = 0.03590 = \mathbf{3.590\%}$$
  $$V_{o,\text{full}} = V_s \frac{\Delta R}{R} = 5 \times 0.03590 = \mathbf{179.50\text{ mV}}$$
  $$V_{o,\text{quarter,lin}} = \frac{5 \times 0.03590}{4} = \mathbf{44.88\text{ mV}} \quad \left(\text{exact: } \frac{5(0.0359)}{4 + 2(0.0359)} = 44.08\text{ mV}\right)$$
- **(b) Piezoelectric sensor & stack actuator:**
  $$V_{\text{oc}} = \frac{d_{33} F}{C} = \frac{(300\times 10^{-12})(10\times 10^{-3})}{100\times 10^{-12}} = \mathbf{0.030\text{ V}} = \mathbf{30.0\text{ mV}}$$
  $$\Delta L = n_{\text{layers}} d_{33} V = 10 \times (300\times 10^{-12}) \times 20 = \mathbf{60.0\text{ nm}}$$

---

### Module IV — Bulk Micromachining & Surface Micromachining

#### 1. Bulk Micromachining (Etching Inside the Wafer)

- **Isotropic wet etching (HNA: \(\text{HF}+\text{HNO}_3+\text{CH}_3\text{COOH}\)):** Etches equally in all crystallographic directions \(\implies\) rounded semicircular profiles with mask undercut.
- **Anisotropic wet etching (KOH, TMAH, EDP):** Etches \(\{100\}\) silicon **hundreds of times faster** than \(\{111\}\) stop planes! On a \(\langle 100\rangle\) wafer, the \(\{111\}\) sidewalls intersect the surface at exactly **\(\theta = 54.74^\circ\)**:
  $$w_m = w_b + \frac{2 d}{\tan 54.74^\circ} = w_b + \sqrt{2}\, d$$
  If etched to completion, a V-groove forms with maximum depth \(d_{\max} = \frac{w_m}{2}\tan 54.74^\circ = \frac{w_m}{\sqrt{2}}\).
- **Dry / Plasma Etching & DRIE (Bosch Process):** Achieves vertical, high-aspect-ratio walls independent of crystal orientation. **Deep Reactive Ion Etching (DRIE)** alternates rapid **passivation** (\(\text{C}_4\text{F}_8\) fluoropolymer coat) and **isotropic plasma etch** (\(\text{SF}_6\)) cycles, producing nearly vertical walls with tiny nanometer scallops (aspect ratio up to 30:1–50:1!).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 235" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10.5" fill="currentColor">
    <!-- 4 etch profiles -->
    <!-- 1. Isotropic Wet -->
    <text x="108" y="24" text-anchor="middle" font-weight="700" fill="#f59e0b">Isotropic Wet (HNA)</text>
    <path d="M22,68 L22,190 L194,190 L194,68 L142,68 A40,56 0 0 1 74,68 Z" fill="rgba(148,163,184,0.34)" stroke="currentColor" stroke-width="1.5"/>
    <rect x="22" y="56" width="54" height="12" fill="rgba(59,130,246,0.5)"/>
    <rect x="140" y="56" width="54" height="12" fill="rgba(59,130,246,0.5)"/>
    <text x="108" y="214" text-anchor="middle" font-size="9.5" opacity="0.85">Equal undercut all directions</text>

    <!-- 2. Anisotropic Wet KOH -->
    <text x="310" y="24" text-anchor="middle" font-weight="700" fill="#3b82f6">Anisotropic KOH ⟨100⟩</text>
    <polygon points="224,68 224,190 396,190 396,68 352,68 318,145 302,145 268,68" fill="rgba(148,163,184,0.34)" stroke="currentColor" stroke-width="1.5"/>
    <rect x="224" y="56" width="44" height="12" fill="rgba(59,130,246,0.5)"/>
    <rect x="352" y="56" width="44" height="12" fill="rgba(59,130,246,0.5)"/>
    <text x="275" y="122" text-anchor="end" font-size="9.5" fill="#3b82f6" font-weight="700">54.7°</text>
    <text x="310" y="214" text-anchor="middle" font-size="9.5" opacity="0.85">{111} slow-etch sidewalls</text>

    <!-- 3. Plasma RIE -->
    <text x="512" y="24" text-anchor="middle" font-weight="700" fill="#10b981">Anisotropic RIE (Plasma)</text>
    <polygon points="426,68 426,190 598,190 598,68 548,68 548,145 476,145 476,68" fill="rgba(148,163,184,0.34)" stroke="currentColor" stroke-width="1.5"/>
    <rect x="426" y="56" width="50" height="12" fill="rgba(59,130,246,0.5)"/>
    <rect x="548" y="56" width="50" height="12" fill="rgba(59,130,246,0.5)"/>
    <text x="512" y="214" text-anchor="middle" font-size="9.5" opacity="0.85">Vertical directional ion etch</text>

    <!-- 4. Bosch DRIE -->
    <text x="712" y="24" text-anchor="middle" font-weight="700" fill="#8b5cf6">Bosch DRIE (Scalloped)</text>
    <path d="M626,68 L626,190 L798,190 L798,68 L742,68 Q748,79 742,90 Q748,101 742,112 Q748,123 742,134 Q748,145 742,156 Q748,167 742,175 L682,175 Q676,167 682,156 Q676,145 682,134 Q676,123 682,112 Q676,101 682,90 Q676,79 682,68 Z" fill="rgba(148,163,184,0.34)" stroke="currentColor" stroke-width="1.5"/>
    <rect x="626" y="56" width="56" height="12" fill="rgba(59,130,246,0.5)"/>
    <rect x="742" y="56" width="56" height="12" fill="rgba(59,130,246,0.5)"/>
    <text x="712" y="214" text-anchor="middle" font-size="9.5" opacity="0.85">Alternating SF₆ etch / C₄F₈ passiv.</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.4: Comparison of bulk silicon etching profiles: isotropic wet, anisotropic KOH (54.7°), vertical RIE, and deep Bosch DRIE.</figcaption></figure>

#### 2. Surface Micromachining

Builds freestanding microstructures **on top of** the wafer using alternating **sacrificial layers** (usually PSG / \(\text{SiO}_2\), etched by HF) and **structural layers** (typically LPCVD polysilicon). Release etch is accelerated by adding **etch release holes** throughout wide plates and using **supercritical \(\text{CO}_2\) drying** or **anti-stiction dimples** to prevent capillary collapse (**stiction**).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="currentColor">
    <text x="410" y="22" text-anchor="middle" font-weight="700" font-size="12.5">Surface Micromachining — Freestanding Polysilicon Cantilever Release</text>
    <!-- 1. Deposit Sacrificial SiO2 -->
    <text x="95" y="48" text-anchor="middle" font-weight="700" fill="#3b82f6">1. Sacrificial Oxide</text>
    <rect x="25" y="130" width="140" height="35" fill="rgba(148,163,184,0.35)" stroke="currentColor" stroke-width="1.3"/>
    <rect x="25" y="108" width="140" height="22" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.3"/>
    <!-- 2. Etch Anchor Window -->
    <text x="252" y="48" text-anchor="middle" font-weight="700" fill="#f59e0b">2. Pattern Anchor</text>
    <rect x="182" y="130" width="140" height="35" fill="rgba(148,163,184,0.35)" stroke="currentColor" stroke-width="1.3"/>
    <rect x="220" y="108" width="102" height="22" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.3"/>
    <!-- 3. Deposit Polysilicon -->
    <text x="410" y="48" text-anchor="middle" font-weight="700" fill="#10b981">3. Structural Poly-Si</text>
    <rect x="340" y="130" width="140" height="35" fill="rgba(148,163,184,0.35)" stroke="currentColor" stroke-width="1.3"/>
    <rect x="378" y="108" width="102" height="22" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.3"/>
    <path d="M340,130 L340,90 L480,90 L480,108 L378,108 L378,130 Z" fill="rgba(16,185,129,0.42)" stroke="#10b981" stroke-width="1.3"/>
    <!-- 4. Pattern Beam -->
    <text x="568" y="48" text-anchor="middle" font-weight="700" fill="#8b5cf6">4. Pattern Beam</text>
    <rect x="498" y="130" width="140" height="35" fill="rgba(148,163,184,0.35)" stroke="currentColor" stroke-width="1.3"/>
    <rect x="536" y="108" width="102" height="22" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.3"/>
    <path d="M510,130 L510,90 L618,90 L618,108 L536,108 L536,130 Z" fill="rgba(16,185,129,0.42)" stroke="#10b981" stroke-width="1.3"/>
    <!-- 5. HF Sacrificial Release -->
    <text x="725" y="48" text-anchor="middle" font-weight="700" fill="#ef4444">5. HF Release Etch</text>
    <rect x="655" y="130" width="140" height="35" fill="rgba(148,163,184,0.35)" stroke="currentColor" stroke-width="1.3"/>
    <path d="M667,130 L667,90 L775,90 L775,108 L693,108 L693,130 Z" fill="rgba(16,185,129,0.42)" stroke="#10b981" stroke-width="1.5"/>
    <text x="734" y="122" text-anchor="middle" font-size="8.5" fill="#ef4444" font-weight="700">Air gap!</text>
    <text x="410" y="189" text-anchor="middle" font-size="9.5" opacity="0.85">Etch holes + supercritical CO₂ drying prevent capillary stiction during HF release of sacrificial SiO₂.</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.5: Five-step surface micromachining flow fabricating a freestanding polysilicon cantilever beam.</figcaption></figure>

#### Worked Example 4.1 — KOH Anisotropic Wet Etch Mask Opening
**Problem:** A cavity of depth \(d = 300\,\mu\text{m}\) and bottom width \(w_b = 200\,\mu\text{m}\) is etched into a \(\langle 100\rangle\) silicon wafer using KOH. Find the required photomask opening \(w_m\). Also find the maximum V-groove depth for a \(400\,\mu\text{m}\) wide mask window.

**Solution:**
$$w_m = w_b + \frac{2 d}{\tan 54.7356^\circ} = 200 + 2(300)(0.70711) = \mathbf{624.26\,\mu\text{m}}$$
$$d_{\max} = \frac{400}{2}\tan 54.7356^\circ = 200 \times 1.41421 = \mathbf{282.84\,\mu\text{m}}$$

---

### Module V — Scanning Probe Microscopy (SPM) & Optical MEMS

#### 1. SPM / AFM Probes & Integrated Cantilevers

**Scanning Probe Microscopy** (STM, AFM) images surfaces down to atomic resolution using a sharp tip (radius 5–20 nm) mounted at the end of a flexible micromachined silicon or \(\text{Si}_3\text{N}_4\) cantilever. Tips are formed by anisotropic wet etching, reactive ion sharpening, and thermal oxidation sharpening. Mechanical properties for a rectangular cantilever (\(L, w, t, E, \rho\)):

$$k = \frac{E w t^3}{4 L^3}, \qquad f_0 = \frac{1}{2\pi}\sqrt{\frac{k}{m_{\text{eff}}}}, \qquad m_{\text{eff}} \approx 0.24\,\rho L w t$$

Deflection sensing uses either an external **optical lever** (laser + quadrant photodiode) or **integrated piezoresistive / piezoelectric** sensors on the cantilever itself.

#### 2. Optical MEMS (MOEMS)

- **Passive Optical MEMS:** Fixed micromachined lenses, diffraction gratings, waveguides, fiber alignment V-grooves (etched cleanly using KOH!).
- **Active Optical MEMS:** Use electrostatic/thermal actuators to move micro-mirrors, shutters, or tunable cavities. Flagship example: **DMD (Digital Micromirror Device)** — millions of tilting aluminum micromirrors (\(\pm 12^\circ\)) driven electrostatically for projection displays, plus **optical cross-connect switches** and **tunable Fabry–Pérot filters**.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10.5" fill="currentColor">
    <!-- Left: AFM Cantilever & Optical Lever -->
    <text x="200" y="24" text-anchor="middle" font-weight="700" font-size="12.5">AFM Probe with Integrated Tip &amp; Optical Lever</text>
    <!-- Laser source -->
    <rect x="40" y="54" width="60" height="24" rx="4" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.5"/>
    <text x="70" y="70" text-anchor="middle" font-size="9" font-weight="700" fill="#ef4444">Laser</text>
    <!-- Quadrant photodiode -->
    <rect x="295" y="54" width="76" height="26" rx="4" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="333" y="71" text-anchor="middle" font-size="9" font-weight="700" fill="#3b82f6">Photodiode</text>
    <!-- Cantilever & chip body -->
    <rect x="42" y="138" width="52" height="26" fill="rgba(148,163,184,0.45)" stroke="currentColor" stroke-width="1.4"/>
    <rect x="94" y="148" width="128" height="8" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.4"/>
    <!-- Sharp tip -->
    <polygon points="200,156 220,156 210,192" fill="rgba(16,185,129,0.6)" stroke="#10b981" stroke-width="1.4"/>
    <!-- Laser beam reflection -->
    <line x1="100" y1="70" x2="210" y2="148" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="5,3"/>
    <line x1="210" y1="148" x2="320" y2="80" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="5,3"/>
    <!-- Sample surface -->
    <path d="M125,204 L182,204 Q205,190 228,204 L288,204 L288,224 L125,224 Z" fill="rgba(139,92,246,0.22)" stroke="#8b5cf6" stroke-width="1.5"/>
    <text x="206" y="218" text-anchor="middle" font-size="9" font-weight="700" fill="#8b5cf6">Sample Surface</text>
    <!-- Divider -->
    <line x1="400" y1="20" x2="400" y2="238" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: Active Optical MEMS Micromirror (DMD) -->
    <text x="610" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Active Optical MEMS — Tilting Micromirror (DMD)</text>
    <!-- Base electrodes -->
    <rect x="468" y="182" width="284" height="22" fill="rgba(148,163,184,0.35)" stroke="currentColor" stroke-width="1.4"/>
    <rect x="505" y="168" width="66" height="14" fill="rgba(59,130,246,0.38)" stroke="#3b82f6" stroke-width="1.4"/>
    <rect x="649" y="168" width="66" height="14" fill="rgba(245,158,11,0.38)" stroke="#f59e0b" stroke-width="1.4"/>
    <text x="538" y="160" text-anchor="middle" font-size="8.5" fill="#3b82f6" font-weight="700">Electrode A</text>
    <text x="682" y="160" text-anchor="middle" font-size="8.5" fill="#f59e0b" font-weight="700">Electrode B</text>
    <!-- Torsion post -->
    <rect x="604" y="128" width="12" height="54" fill="rgba(148,163,184,0.5)" stroke="currentColor" stroke-width="1.3"/>
    <!-- Tilted mirror -->
    <line x1="510" y1="146" x2="710" y2="108" stroke="#10b981" stroke-width="7" stroke-linecap="round"/>
    <text x="610" y="102" text-anchor="middle" font-size="9.5" fill="#10b981" font-weight="700">±12° Aluminum Mirror</text>
    <!-- Incident & reflected light -->
    <line x1="540" y1="48" x2="610" y2="124" stroke="#ef4444" stroke-width="1.8"/>
    <line x1="610" y1="124" x2="740" y2="54" stroke="#ef4444" stroke-width="1.8"/>
    <text x="515" y="64" font-size="8.5" fill="#ef4444">Incident</text>
    <text x="748" y="64" font-size="8.5" fill="#ef4444">Reflected</text>
    <text x="610" y="226" text-anchor="middle" font-size="9.5" opacity="0.85">Electrostatic torque tilts mirror pixel on/off at kHz rates</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.6: AFM cantilever probe with integrated sharp tip and optical-lever readout, alongside an electrostatic DMD tilting micromirror.</figcaption></figure>

#### Worked Example 5.1 — AFM Silicon Cantilever Stiffness & Resonant Frequency
**Problem:** A rectangular single-crystal silicon AFM cantilever has \(L = 200\,\mu\text{m}\), \(w = 30\,\mu\text{m}\), \(t = 2.0\,\mu\text{m}\), \(E = 169\text{ GPa}\), and \(\rho = 2330\text{ kg/m}^3\). Calculate its spring constant \(k\) and fundamental resonant frequency \(f_0\).

**Solution:**
$$k = \frac{E w t^3}{4 L^3} = \frac{(169\times 10^9)(30\times 10^{-6})(2\times 10^{-6})^3}{4(200\times 10^{-6})^3} = \mathbf{1.2675\text{ N/m}}$$
$$m_{\text{eff}} = 0.24 \times 2330 \times (200\times 10^{-6})(30\times 10^{-6})(2\times 10^{-6}) = 6.7104 \times 10^{-12}\text{ kg}$$
$$f_0 = \frac{1}{2\pi}\sqrt{\frac{1.2675}{6.7104\times 10^{-12}}} = \mathbf{69.17\text{ kHz}}$$

---

### Key Formula Summary

| Quantity | Formula |
| :--- | :--- |
| Parallel-Plate Pull-In | \(x_{\text{PI}} = g_0/3, \quad V_{\text{PI}} = \sqrt{\frac{8 k g_0^3}{27 \varepsilon_0 A}}\) |
| Comb-Drive Force | \(F_x = \frac{N \varepsilon_0 t V^2}{g}\) |
| Piezoresistivity | \(\Delta R/R = \pi_l \sigma_l + \pi_t \sigma_t\) |
| KOH Mask Width (\(\langle 100\rangle\) Si) | \(w_m = w_b + \sqrt{2}\, d\) |
| Cantilever Stiffness & \(f_0\) | \(k = \frac{Ewt^3}{4L^3}, \quad f_0 = \frac{1}{2\pi}\sqrt{\frac{k}{0.24\rho Lwt}}\) |

---

### Practice Problems

1. A parallel-plate actuator has \(A = 100\,\mu\text{m}\times 100\,\mu\text{m}\), \(g_0 = 1.5\,\mu\text{m}\), and \(k = 5\text{ N/m}\). Compute its pull-in voltage \(V_{\text{PI}}\).
   - **Answer:** \(V_{\text{PI}} = 7.51\text{ V}\).
2. Calculate the KOH etch mask width required to open a \(100\,\mu\text{m}\) wide flat bottom at a depth of \(500\,\mu\text{m}\) in \(\langle 100\rangle\) silicon.
   - **Answer:** \(w_m = 807.11\,\mu\text{m}\).
3. An AFM cantilever has \(L = 150\,\mu\text{m}\), \(w = 25\,\mu\text{m}\), \(t = 1.5\,\mu\text{m}\), and \(E = 169\text{ GPa}\). Find its spring constant \(k\).
   - **Answer:** \(k = 1.0563\text{ N/m}\).
4. When a MEMS device is isometrically scaled down by a factor \(S = 100\) (\(L \to L/100\)), by what factor do (a) mass, (b) electrostatic force at constant \(E\), and (c) electrostatic force at constant \(V\) scale?
   - **Answer:** (a) \(10^{-6}\), (b) \(10^{-4}\), (c) \(1\) (scale-invariant).
5. Compute the linear thermal expansion of a \(400\,\mu\text{m}\) aluminum micro-beam (\(\alpha_T = 23\times 10^{-6}\text{ K}^{-1}\)) for a temperature rise of \(100\text{ K}\).
   - **Answer:** \(\Delta L = 0.920\,\mu\text{m}\).
