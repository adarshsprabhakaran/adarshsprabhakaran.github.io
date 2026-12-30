---
title: "EE 010 606 L01 — High Voltage Engineering"
linkTitle: "High Voltage Engineering"
weight: 60
description: "MGU B.Tech EE (2010 Scheme) · Semester 6 · EE 010 606 L01 — High Voltage Engineering (4 credits)."
tags: ["B.Tech EE", "Semester 6", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 606 L01`
- **Semester:** Semester 6
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hours tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 52–53)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To impart the basic techniques of high voltage AC, DC and Impulse generation and
measurement.
- To develop understanding about different high voltage testing techniques
performed on electrical equipment.

## Syllabus Overview

### Module I — (14 hours)

Fundamentals of electric breakdown in gases
Gas as insulating medium - Types of ionization by collision - types of collision. Condition
for ionization by electron/ion collision - Collision cross section - Electric fields of low E/P
(electric field/pressure in a gas medium).
Ionization process in gaseous media - Townsend mechanism and criterion of breakdown in
gases - Paschen's law and its application- Streamer theory of breakdown- Corona discharges-
Different theories of breakdown in solid dielectrics- pure and commercial liquids.

### Module II — (12 hours)

Generation of High DC, AC and Impulse voltages
HVDC : Cockcroft Walton double circuits – Multipliers- Vande Graaff generator
HVAC : Generation of High AC voltages- Cascade connection of transformers – resonant
transformers - Tesla coil.
Impulse generation: Definition of impulse wave – B.I.S specification – single stage and multi
stage impulse generator circuits. Tripping methods of impulse generator circuits - Impulse
current generator.

### Module III — (12 hours)

Measurement of High DC and AC
Peak voltage- Sphere gap for measurement of DC,AC and impulse voltages. Measurement of
HVDC by generating voltmeter – Potential dividers. Measurement of HVAC - Series
impedance and Capacitor meters – Capacitance Potential Dividers – CVT

### Module IV — (10 hours)

Measurement of Impulse voltage and current
Measurement of impulse voltages and currents- Potential dividers - Measurement of impulse
current- Hall generators - Magnetic potentio devices – Low current resistive shunts (Peak)

### Module V — (12 hours)

High voltage testing techniques
Measurement of dielectric constant and loss angle – High voltage Schering Bridge – Partial
discharge measurements in high voltage equipment. Power frequency and impulse testing of
high voltage apparatus – B.I.S specification – HV testing of insulators, bushing, cables and
transformers.

## Text Books

1. Naidu & Kamaraju ,High voltage Engineering ,Tata Mc Graw Hill Publications.
2. E. Kuffel & W.S Zaengel ,High Voltage Engineering Fundamentals, Oxford Pergamon
Press

## References

1. L.Lalston , High voltage Technology , Oxford university press.
2. Ravindra Arora ,High voltage insulation engineering , New Age International (P) Ltd.
3. High voltage experimental Techniques, Dieter Kind, Vieweg &Sohn Verlagsgesellschaft
mbH, Braunschweig/ Wiesbaden, 1978

---

## Comprehensive Lecture Notes

> **Roadmap:** High Voltage Engineering studies how insulation fails under intense electric fields (Module I), how laboratory AC, DC, and lightning/switching impulse voltages are generated (Module II), how they are measured accurately without loading the source (Modules III–IV), and how power apparatus—insulators, bushings, cables, and transformers—are certified against BIS/IEC standards (Module V).

---

### Module I — Fundamentals of Electric Breakdown in Gases, Liquids & Solids

#### 1.1 Gas as an Insulating Medium & Collisions
Under normal ambient temperature and pressure (NTP), dry air and electronegative gases such as \(\text{SF}_6\) are excellent insulators because they contain virtually no free charge carriers (only about \(10^3\text{ ion pairs/cm}^3\) created by cosmic rays and natural radioactivity). Electrical breakdown occurs when a high electric field \(E\) accelerates these seed electrons enough to trigger a self-sustaining **avalanche** of ionization.

**Types of collisions** between particles (electrons, ions, neutral atoms/molecules):
- **Elastic collision:** Total kinetic energy and momentum are conserved. Energy transfer from an electron of mass \(m_e\) to a heavy neutral atom of mass \(M\) is very small, \(\Delta W / W \approx 2m_e / M\) (typically \(< 10^{-4}\)).
- **Inelastic collision:** Part of the kinetic energy converts into internal energy of the target atom/molecule:
  - *Excitation:* Bound electron jumps to a higher orbit (absorbs energy \(\Delta E = h\nu\)); photon emitted upon de-excitation.
  - *Ionization:* Electron is knocked completely free when kinetic energy exceeds the ionization potential \(V_i\) (for \(\text{N}_2\): 15.58 eV; \(\text{O}_2\): 12.06 eV; \(\text{SF}_6\): 15.3 eV).
  - *Electron attachment (in electronegative gases like \(\text{O}_2, \text{SF}_6\)):* Free electron attaches to a neutral molecule to form a heavy, slow negative ion: \(\text{SF}_6 + e^- \to \text{SF}_6^-\). This suppresses avalanches and raises dielectric strength (~2.5–3× air).
  - *Superelastic (second-kind) collision:* Excited metastable atom transfers its internal energy to an electron/atom.

**Condition for ionization by electron vs. ion collision:**
By conservation of momentum and energy during a head-on inelastic collision between a projectile of mass \(m_1\) (energy \(W_1\)) and a stationary target of mass \(m_2\), the maximum energy available for internal excitation/ionization is:
$$W_{\text{avail}} = \left(\frac{m_2}{m_1 + m_2}\right) W_1 \ge eV_i$$
- **Electron colliding with atom** (\(m_1 \ll m_2\)): \(\frac{m_2}{m_1 + m_2} \approx 1 \implies W_1 \ge eV_i\). Almost 100% of electron kinetic energy can ionize.
- **Ion colliding with like atom** (\(m_1 = m_2\)): \(\frac{m_2}{m_1 + m_2} = \frac{1}{2} \implies W_1 \ge 2eV_i\). Positive ions are therefore far less efficient ionizers by collision (and lose energy rapidly over short mean free paths).

**Collision Cross Section & Mean Free Path:**
For gas molecules modeled as hard spheres of effective radius \(r\), the **collision cross section** is \(\sigma = \pi r^2\) (or \(\pi(r_1 + r_2)^2\)). With gas number density \(N\) (molecules/\(\text{m}^3\)), the **mean free path** is:
$$\lambda = \frac{1}{N \sigma}$$
For an electron (radius negligible vs molecule, velocity \(\gg\) thermal velocity of neutrals), \(\lambda_e = 4\sqrt{2}\,\lambda_{\text{gas}} = \frac{1}{N\pi r_{\text{gas}}^2}\). Since \(N \propto p/T\), the reduced field parameter \(E/p\) (or \(E/N\), expressed in Townsend, \(1\text{ Td} = 10^{-21}\text{ V}\cdot\text{m}^2\)) governs average energy gained per mean free path:
$$\Delta W = e E \lambda_e \propto \frac{E}{p}$$

**Electric fields of low \(E/p\):**
When \(E/p\) is low (high pressure or weak field), electrons undergo mostly elastic collisions and gain very little energy per mean free path. Ionization is negligible; conduction is governed by drift velocity \(v_d = \mu_e E\), where mobility \(\mu_e = \frac{e \lambda_e}{m_e \bar{c}}\), and equilibrium electron energy stays close to thermal energy (\(\approx \frac{3}{2} k_B T\)). The current remains tiny (saturation/dark current region).

#### 1.2 Townsend Mechanism & Breakdown Criterion
Consider parallel-plate electrodes separated by gap \(d\) in a uniform field \(E\) with a steady photoelectric current \(I_0\) leaving the cathode:
1. **Primary ionization (\(\alpha\)):** The *Townsend first ionization coefficient* \(\alpha\) is the average number of ionizing collisions made by a single electron per unit length (cm or m) traveling along the field. Across a differential slice \(dx\), \(dn = \alpha n\,dx\). Integrating from \(0\) to \(d\):
   $$I = I_0 e^{\alpha d}$$
2. **Secondary ionization (\(\gamma\)):** Positive ions drift to the cathode and release secondary electrons (plus photons and metastable atoms hitting the cathode). Let \(\gamma\) be the *Townsend second ionization coefficient* (number of secondary electrons emitted from the cathode per incident positive ion). If \(I_0'\) is total electron current leaving the cathode:
   $$I = I_0' e^{\alpha d}, \qquad I_0' = I_0 + \gamma (I - I_0')$$
   Solving yields **Townsend's current growth equation**:
   $$I = \frac{I_0 e^{\alpha d}}{1 - \gamma\left(e^{\alpha d} - 1\right)}$$
3. **Townsend Breakdown Criterion:** As \(E\) or \(d\) increases, current becomes self-sustaining (independent of \(I_0\)) when the denominator vanishes:
   $$\gamma\left(e^{\alpha d} - 1\right) = 1 \iff \alpha d = \ln\!\left(1 + \frac{1}{\gamma}\right)$$
   Typically \(\gamma \approx 10^{-4}\) to \(10^{-2}\), so \(\alpha d \approx 5\) to \(9\).

In **electronegative gases** (with attachment coefficient \(\eta\)):
$$I = I_0 \frac{\frac{\alpha}{\alpha - \eta} e^{(\alpha - \eta)d} - \frac{\eta}{\alpha - \eta}}{1 - \frac{\gamma\alpha}{\alpha - \eta}\left(e^{(\alpha - \eta)d} - 1\right)}$$
When \(\alpha = \eta\), the *critical field* \((E/p)_{\text{crit}}\) is reached (for \(\text{SF}_6\): \(\approx 89\text{ kV/(cm}\cdot\text{bar)}\); for air: \(\approx 24\text{ kV/(cm}\cdot\text{bar)}\)).

#### 1.3 Paschen's Law & Its Applications
Experimentally, \(\alpha/p = f(E/p) = A e^{-Bp/E}\) where \(A, B\) are gas constants and \(E = V_b/d\) for a uniform field. Substituting into the Townsend criterion gives **Paschen's Law**:
$$V_b = f(pd) = \frac{B (pd)}{\ln(A pd) - \ln\!\left[\ln\!\left(1 + \frac{1}{\gamma}\right)\right]}$$
Differentiating \(V_b\) with respect to \((pd)\) and setting \(\frac{dV_b}{d(pd)} = 0\) yields the **Paschen minimum**:
$$(pd)_{\min} = \frac{e}{A}\ln\!\left(1 + \frac{1}{\gamma}\right), \qquad V_{b,\min} = \frac{e B}{A}\ln\!\left(1 + \frac{1}{\gamma}\right) = B (pd)_{\min}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 320" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Grid & Axes -->
  <g stroke="currentColor" stroke-opacity="0.16" stroke-width="1" stroke-dasharray="4 4">
    <line x1="80" y1="60" x2="640" y2="60"/>
    <line x1="80" y1="115" x2="640" y2="115"/>
    <line x1="80" y1="170" x2="640" y2="170"/>
    <line x1="80" y1="225" x2="640" y2="225"/>
    <line x1="170" y1="30" x2="170" y2="265"/>
    <line x1="270" y1="30" x2="270" y2="265"/>
    <line x1="380" y1="30" x2="380" y2="265"/>
    <line x1="500" y1="30" x2="500" y2="265"/>
    <line x1="610" y1="30" x2="610" y2="265"/>
  </g>
  <line x1="80" y1="265" x2="645" y2="265" stroke="currentColor" stroke-width="1.8"/>
  <line x1="80" y1="265" x2="80" y2="25" stroke="currentColor" stroke-width="1.8"/>
  <polygon points="645,261 656,265 645,269" fill="currentColor"/>
  <polygon points="76,25 80,14 84,25" fill="currentColor"/>
  <!-- Labels -->
  <text x="360" y="302" text-anchor="middle" fill="currentColor" font-size="13" font-weight="600">Product  p · d  (torr · cm, logarithmic scale)</text>
  <text x="24" y="148" text-anchor="middle" fill="currentColor" font-size="13" font-weight="600" transform="rotate(-90 24 148)">Breakdown Voltage  V_b (V)</text>
  <!-- Y ticks -->
  <g fill="currentColor" font-size="11" text-anchor="end">
    <text x="72" y="268">0</text>
    <text x="72" y="229">300</text>
    <text x="72" y="174">600</text>
    <text x="72" y="119">1000</text>
    <text x="72" y="64">3000</text>
  </g>
  <!-- X ticks -->
  <g fill="currentColor" font-size="11" text-anchor="middle">
    <text x="170" y="282">0.1</text>
    <text x="270" y="282">0.5</text>
    <text x="380" y="282">1.0</text>
    <text x="500" y="282">10</text>
    <text x="610" y="282">100</text>
  </g>
  <!-- Shaded regions -->
  <rect x="80" y="30" width="215" height="235" fill="#ef4444" fill-opacity="0.06"/>
  <rect x="295" y="30" width="345" height="235" fill="#10b981" fill-opacity="0.05"/>
  <text x="180" y="47" text-anchor="middle" fill="#ef4444" font-size="11" font-weight="600">Vacuum Region (too few collisions)</text>
  <text x="485" y="47" text-anchor="middle" fill="#10b981" font-size="11" font-weight="600">High-Pressure / GIS Region (short mean free path)</text>
  <!-- SF6 curve (higher strength) -->
  <path d="M 105 72 Q 185 182 238 188 Q 310 192 430 120 Q 520 75 618 38" fill="none" stroke="#8b5cf6" stroke-width="2.5"/>
  <text x="595" y="70" fill="#8b5cf6" font-size="12" font-weight="700">SF₆</text>
  <!-- Air curve -->
  <path d="M 118 85 Q 230 222 315 220 Q 410 218 505 142 Q 565 102 630 58" fill="none" stroke="#3b82f6" stroke-width="2.8"/>
  <text x="605" y="102" fill="#3b82f6" font-size="12" font-weight="700">Air</text>
  <!-- H2 curve (lower minimum) -->
  <path d="M 150 95 Q 275 236 378 232 Q 485 225 568 165 Q 608 138 635 112" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="6 3"/>
  <text x="615" y="152" fill="#f59e0b" font-size="12" font-weight="700">H₂</text>
  <!-- Minimum marker for Air -->
  <circle cx="315" cy="220" r="5" fill="#ef4444"/>
  <line x1="315" y1="220" x2="315" y2="265" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="315" y="207" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="600">Paschen min (Air)</text>
  <text x="315" y="253" text-anchor="middle" fill="#ef4444" font-size="10">≈ 327 V @ 0.57–0.8 torr·cm</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Paschen's Law breakdown voltage curves for SF₆, Air, and H₂ showing the minimum breakdown voltage and the two insulating regimes (high vacuum and high-pressure GIS).</figcaption>
</figure>

**Applications of Paschen's Law:**
- **Vacuum circuit breakers** operate far to the *left* of \((pd)_{\min}\) (extremely long \(\lambda_e\), electrons cross without ionizing collisions).
- **GIS (Gas-Insulated Switchgear)** operates far to the *right* of \((pd)_{\min}\) using pressurized \(\text{SF}_6\) (very short \(\lambda_e\), high \(V_b\)).
- **Limitations:** Fails at very high pressures (\(> 10\text{ bar}\)) due to electrode surface roughness/field emission, and for very small gaps (\(< 10\,\mu\text{m}\)) where cold-field emission dominates.

#### 1.4 Streamer (Kanal) Theory of Breakdown
Townsend theory fails at high \(pd\) (\(> 200\text{ torr}\cdot\text{cm}\) or atmospheric gaps \(> 1\text{ cm}\)) because:
- Observed breakdown lags are ~\(10^{-8}\text{ s}\) (far faster than positive-ion transit time of ~\(10^{-5}\text{ s}\)).
- Breakdown develops as filamentary, branched channels rather than diffuse glows.
- Breakdown voltage becomes independent of cathode material (\(\gamma\)).

**Meek–Raether Streamer Mechanism:**
1. A single electron creates an avalanche of \(N_e = e^{\alpha x}\) electrons moving rapidly toward the anode, leaving behind a slower positive-ion tail.
2. When \(N_e \approx 10^8\) (i.e., \(\alpha x \approx 18\text{–}20\)), the **radial space-charge field** \(E_r\) of the avalanche head approaches the applied field \(E_0\):
   $$E_r = \frac{e\,\alpha e^{\alpha x}}{4\pi\varepsilon_0 r} \approx E_0 \quad \text{(Meek's criterion)}$$
3. Photo-ionization ahead of and behind the avalanche creates secondary electrons that are immediately pulled into the high-field head, forming a rapidly advancing conductive plasma channel (**streamer**) propagating at \(10^6\text{ m/s}\).
4. Once the streamer bridges the gap, high current heats the plasma into a bright, low-resistance **spark channel**.

#### 1.5 Corona Discharges
In **non-uniform fields** (sharp points, thin wires, transmission line conductors), the local electric field exceeds air's breakdown strength (\(\approx 30\text{ kV/cm}\) peak at NTP) near the conductor before the whole gap breaks down. A localized luminous, hissing violet discharge called **corona** forms.
- **Disruptive critical voltage** (Peek's formula for parallel conductors of radius \(r\), spacing \(D\)):
  $$V_d = m_0 g_0 \delta r \ln\!\left(\frac{D}{r}\right) \text{ kV (rms)}$$
  where \(g_0 = 21.2\text{ kV/cm}\) (rms), \(m_0\) = irregularity factor (0.8–1.0), and air density factor \(\delta = \frac{0.386\,p\text{ (mmHg)}}{273 + t\,({}^\circ\text{C})}\).
- **Effects:** Power loss (\(P_c \propto (f+25)\sqrt{r/D}\,(V - V_d)^2/\delta\)), audible noise, radio interference, ozone generation, and chemical erosion of insulation. Mitigated by **bundle conductors** and smooth corona grading rings.

#### 1.6 Theories of Breakdown in Liquid & Solid Dielectrics

| Medium | Breakdown Theory | Core Physical Mechanism |
|---|---|---|
| **Pure Liquids** | Electronic breakdown | Field-emitted electrons gain energy from \(E\) to cause impact ionization inside liquid. |
| **Pure Liquids** | Electroconvection | Space-charge-induced hydrodynamic vortex motion destabilizes the gap. |
| **Commercial Liquids** (transformer oil) | Suspended-particle theory | Particles with \(\varepsilon_2 > \varepsilon_1\) experience dielectrophoretic force toward high-\(E\) regions, align as conductive **bridges**. |
| **Commercial Liquids** | Cavitation & bubble theory | Gas pockets/vapor bubbles (from heating or dissolved gases) have lower \(\varepsilon\) and lower breakdown strength, experience higher \(E\), ionize first, and propagate streamers. |
| **Commercial Liquids** | Stressed oil volume theory | Breakdown strength decreases as stressed volume increases (weakest-link statistics). |
| **Solid Dielectrics** | Intrinsic (electronic) | At \(E \sim 10^6\text{–}10^7\text{ V/cm}\) (fast pulses), electrons accelerate faster than lattice phonon scattering losses (Fröhlich/von Hippel). |
| **Solid Dielectrics** | Electromechanical | Electrostatic compressive stress \(\frac{1}{2}\varepsilon_0 \varepsilon_r E^2\) exceeds mechanical compressive strength (Young's modulus \(Y\)), collapsing thickness: \(E_{\max} = \sqrt{Y / (\varepsilon_0 \varepsilon_r e)}\). |
| **Solid Dielectrics** | Thermal breakdown | Dielectric loss heat \(P = \omega C V^2 \tan\delta\) (or \(\sigma E^2\)) exceeds thermal dissipation, causing runaway temperature rise. |
| **Solid Dielectrics** | Erosion / Partial Discharge | Internal voids ionize repeatedly, chemically pitting walls and growing **electrical trees** until puncture. |
| **Solid Dielectrics** | Electrochemical / Tracking | Moisture and pollution form carbonized conductive paths across the surface. |

#### Worked Problems — Module I

**Problem 1.1 (Townsend Ionization & Breakdown Distance):**
In a uniform-field air gap held at constant \(E/p\), the steady-state current is \(1.0\text{ nA}\) at \(d_1 = 0.2\text{ cm}\) and rises to \(10.0\text{ nA}\) at \(d_2 = 0.5\text{ cm}\). (a) Find Townsend's primary coefficient \(\alpha\) and initial photoelectric current \(I_0\). (b) If \(\gamma = 0.01\), find the gap distance \(d_b\) at which breakdown occurs.

*Solution:*
- **Given:** \(d_1 = 0.2\text{ cm}\), \(I_1 = 10^{-9}\text{ A}\); \(d_2 = 0.5\text{ cm}\), \(I_2 = 10^{-8}\text{ A}\); \(\gamma = 0.01\).
- **Formula:** \(I = I_0 e^{\alpha d}\) and breakdown criterion \(\gamma(e^{\alpha d_b} - 1) = 1\).
- **Step 1 (Solve for \(\alpha\)):**
  $$\frac{I_2}{I_1} = e^{\alpha(d_2 - d_1)} \implies \ln(10) = \alpha(0.5 - 0.2)$$
  $$\alpha = \frac{2.3026}{0.3} = 7.6753\text{ cm}^{-1}$$
- **Step 2 (Solve for \(I_0\)):**
  $$I_0 = I_1 e^{-\alpha d_1} = 10^{-9} \times e^{-7.6753 \times 0.2} = 10^{-9} \times 0.21544 = 2.154 \times 10^{-10}\text{ A}$$
- **Step 3 (Breakdown distance \(d_b\)):**
  $$d_b = \frac{1}{\alpha}\ln\!\left(1 + \frac{1}{\gamma}\right) = \frac{\ln(101)}{7.6753} = \frac{4.6151}{7.6753} = 0.6013\text{ cm}$$
- **Answer:** \(\alpha = 7.68\text{ cm}^{-1}\), \(I_0 = 0.215\text{ nA}\), \(d_b = 0.601\text{ cm}\).

**Problem 1.2 (Paschen's Law Minimum & Breakdown Voltage):**
For air, take \(A = 15\text{ cm}^{-1}\text{torr}^{-1}\), \(B = 365\text{ V/(cm}\cdot\text{torr)}\), and \(\gamma = 0.01\). Find (a) \((pd)_{\min}\) and \(V_{b,\min}\), and (b) the uniform-field breakdown voltage for a \(1\text{ cm}\) gap at atmospheric pressure (\(760\text{ torr}\)).

*Solution:*
- **Given:** \(A = 15\), \(B = 365\), \(\gamma = 0.01\), \(p = 760\text{ torr}\), \(d = 1\text{ cm}\).
- **Step 1 (Paschen minimum):**
  $$(pd)_{\min} = \frac{e}{A}\ln\!\left(1 + \frac{1}{\gamma}\right) = \frac{2.7183}{15}\ln(101) = 0.18122 \times 4.6151 = 0.8363\text{ torr}\cdot\text{cm}$$
  $$V_{b,\min} = B\,(pd)_{\min} = 365 \times 0.8363 = 305.27\text{ V}$$
- **Step 2 (At \(pd = 760\text{ torr}\cdot\text{cm}\)):**
  $$V_b = \frac{365 \times 760}{\ln(15 \times 760) - \ln(\ln 101)} = \frac{277400}{\ln(11400) - \ln(4.6151)} = \frac{277400}{9.3414 - 1.5293} = \frac{277400}{7.8121} = 35509\text{ V}$$
- **Answer:** \((pd)_{\min} = 0.836\text{ torr}\cdot\text{cm}\), \(V_{b,\min} = 305.3\text{ V}\); at \(1\text{ cm}\) and 1 atm, \(V_b \approx 35.51\text{ kV}\). *(Note: real air gives ~30–31 kV/cm peak due to humidity and exact \(A, B, \gamma\) parameters.)*

---

### Module II — Generation of High DC, AC & Impulse Voltages

#### 2.1 High DC Generation

**1. Cockcroft–Walton Voltage Doubler & Multi-Stage Multiplier:**
A Greinacher voltage doubler uses two capacitors and two diodes fed by peak AC voltage \(V_{\max}\) to produce \(2V_{\max}\) DC. Cascading \(n\) identical stages gives an ideal no-load output of \(2n V_{\max}\) without increasing individual diode or capacitor PIV ratings beyond \(2V_{\max}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 700 280" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Ground rail -->
  <line x1="65" y1="225" x2="630" y2="225" stroke="currentColor" stroke-width="2"/>
  <!-- AC source -->
  <circle cx="65" cy="145" r="24" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <path d="M 52 145 Q 58 131 65 145 T 78 145" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <line x1="65" y1="169" x2="65" y2="225" stroke="currentColor" stroke-width="2"/>
  <line x1="65" y1="121" x2="65" y2="75" stroke="currentColor" stroke-width="2"/>
  <text x="65" y="252" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="600">V_max sin(ωt)</text>
  <!-- Ground symbol -->
  <line x1="55" y1="225" x2="75" y2="225" stroke="currentColor" stroke-width="2"/>
  <line x1="59" y1="232" x2="71" y2="232" stroke="currentColor" stroke-width="1.8"/>
  <line x1="63" y1="238" x2="67" y2="238" stroke="currentColor" stroke-width="1.6"/>
  <!-- Top AC rail & bottom DC rail -->
  <!-- Stage 1 -->
  <line x1="65" y1="75" x2="170" y2="75" stroke="currentColor" stroke-width="2"/>
  <!-- C1 (coupling) -->
  <line x1="170" y1="60" x2="170" y2="90" stroke="#3b82f6" stroke-width="3"/>
  <line x1="184" y1="60" x2="184" y2="90" stroke="#3b82f6" stroke-width="3"/>
  <text x="177" y="50" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="600">C₁</text>
  <line x1="184" y1="75" x2="310" y2="75" stroke="currentColor" stroke-width="2"/>
  <!-- C3 -->
  <line x1="310" y1="60" x2="310" y2="90" stroke="#3b82f6" stroke-width="3"/>
  <line x1="324" y1="60" x2="324" y2="90" stroke="#3b82f6" stroke-width="3"/>
  <text x="317" y="50" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="600">C₃</text>
  <line x1="324" y1="75" x2="450" y2="75" stroke="currentColor" stroke-width="2"/>
  <!-- C5 -->
  <line x1="450" y1="60" x2="450" y2="90" stroke="#3b82f6" stroke-width="3"/>
  <line x1="464" y1="60" x2="464" y2="90" stroke="#3b82f6" stroke-width="3"/>
  <text x="457" y="50" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="600">C₅</text>
  <line x1="464" y1="75" x2="545" y2="75" stroke="currentColor" stroke-width="2"/>

  <!-- Diodes (vertical/diagonal ladder) -->
  <!-- D1: bottom (140,225) up to (140,75)? No: from ground node to right of C1 (215,75) -->
  <line x1="130" y1="225" x2="215" y2="75" stroke="currentColor" stroke-width="1.8"/>
  <polygon points="164,166 177,142 184,158" fill="#ef4444" transform="rotate(-18 173 153)"/>
  <line x1="170" y1="139" x2="188" y2="149" stroke="#ef4444" stroke-width="2.2"/>
  <text x="150" y="148" fill="#ef4444" font-size="11" font-weight="600">D₁</text>
  <!-- D2: from (215,75) to C2 top (265,120)? Better classic vertical smoothing capacitors! -->
  <line x1="215" y1="75" x2="260" y2="148" stroke="currentColor" stroke-width="1.8"/>
  <polygon points="228,100 245,108 232,120" fill="#10b981"/>
  <text x="255" y="102" fill="#10b981" font-size="11" font-weight="600">D₂</text>
  <!-- Smoothing column: C2, C4, C6 along y=225 -> y=148 -> y=75? Use clean ladder! -->
  <!-- Node A (140,225) to B (215,225) via C2 (wait vertical!) -->
  <rect x="0" y="0" width="0" height="0"/>
  <!-- Redraw clean vertical smoothing branch at x=260, x=400, x=545 -->
  <line x1="260" y1="148" x2="260" y2="180" stroke="currentColor" stroke-width="1.8"/>
  <line x1="246" y1="180" x2="274" y2="180" stroke="#10b981" stroke-width="3"/>
  <line x1="246" y1="194" x2="274" y2="194" stroke="#10b981" stroke-width="3"/>
  <line x1="260" y1="194" x2="260" y2="225" stroke="currentColor" stroke-width="1.8"/>
  <text x="282" y="191" fill="#10b981" font-size="11" font-weight="600">C₂ (2Vₘ)</text>

  <!-- Horizontal DC node at y=148 -->
  <!-- D3: from (260,148) up to (355,75) -->
  <line x1="260" y1="148" x2="355" y2="75" stroke="currentColor" stroke-width="1.8"/>
  <polygon points="300,108 318,104 310,121" fill="#ef4444"/>
  <text x="295" y="100" fill="#ef4444" font-size="11" font-weight="600">D₃</text>
  <!-- D4: from (355,75) down to (400,148) -->
  <line x1="355" y1="75" x2="400" y2="148" stroke="currentColor" stroke-width="1.8"/>
  <polygon points="368,100 385,108 372,120" fill="#10b981"/>
  <text x="392" y="102" fill="#10b981" font-size="11" font-weight="600">D₄</text>
  <!-- C4 -->
  <line x1="400" y1="148" x2="400" y2="180" stroke="currentColor" stroke-width="1.8"/>
  <line x1="386" y1="180" x2="414" y2="180" stroke="#10b981" stroke-width="3"/>
  <line x1="386" y1="194" x2="414" y2="194" stroke="#10b981" stroke-width="3"/>
  <line x1="400" y1="194" x2="400" y2="225" stroke="currentColor" stroke-width="1.8"/>
  <text x="422" y="191" fill="#10b981" font-size="11" font-weight="600">C₄ (4Vₘ)</text>

  <!-- D5: from (400,148) up to (495,75) -->
  <line x1="400" y1="148" x2="495" y2="75" stroke="currentColor" stroke-width="1.8"/>
  <polygon points="440,108 458,104 450,121" fill="#ef4444"/>
  <text x="435" y="100" fill="#ef4444" font-size="11" font-weight="600">D₅</text>
  <!-- D6: from (495,75) down to (545,148) -->
  <line x1="495" y1="75" x2="545" y2="148" stroke="currentColor" stroke-width="1.8"/>
  <polygon points="512,100 529,108 516,120" fill="#10b981"/>
  <text x="536" y="102" fill="#10b981" font-size="11" font-weight="600">D₆</text>
  <!-- C6 -->
  <line x1="545" y1="148" x2="545" y2="180" stroke="currentColor" stroke-width="1.8"/>
  <line x1="531" y1="180" x2="559" y2="180" stroke="#10b981" stroke-width="3"/>
  <line x1="531" y1="194" x2="559" y2="194" stroke="#10b981" stroke-width="3"/>
  <line x1="545" y1="194" x2="545" y2="225" stroke="currentColor" stroke-width="1.8"/>
  <text x="567" y="191" fill="#10b981" font-size="11" font-weight="600">C₆ (6Vₘ)</text>

  <!-- Output terminals -->
  <line x1="545" y1="148" x2="630" y2="148" stroke="#f59e0b" stroke-width="2.4"/>
  <circle cx="630" cy="148" r="4" fill="#f59e0b"/>
  <circle cx="630" cy="225" r="4" fill="currentColor"/>
  <text x="642" y="152" fill="#f59e0b" font-size="12" font-weight="700">+2n Vₘ</text>
  <text x="642" y="229" fill="currentColor" font-size="12" font-weight="700">0 V</text>
  <!-- Load annotation -->
  <text x="350" y="24" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">3-Stage Cockcroft–Walton Multiplier (No-Load Output = 6 V_max)</text>
  <text x="350" y="264" text-anchor="middle" fill="currentColor" font-size="11" opacity="0.8">Stage-1 (left) = Greinacher Voltage Doubler | Capacitors C₁–C₆ shown with cumulative DC node potentials</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: 3-stage Cockcroft–Walton HVDC voltage multiplier. Red diodes conduct during negative AC half-cycles to charge oscillating capacitors; green diodes transfer charge to smoothing capacitors during positive half-cycles.</figcaption>
</figure>

Under load current \(I\) at supply frequency \(f\), assuming equal capacitances \(C\) across all \(n\) stages:
- **Peak-to-peak ripple voltage:**
  $$\delta V = \frac{I}{fC}\cdot\frac{n(n+1)}{2}$$
- **Mean voltage drop below no-load value:**
  $$\Delta V = \frac{I}{fC}\left(\frac{2}{3}n^3 + \frac{1}{2}n^2 - \frac{1}{6}n\right) \approx \frac{2}{3}\frac{I n^3}{fC} \quad (\text{for large } n)$$
- **Optimum number of stages** (maximizing output voltage \(V_{\text{out}} = 2nV_{\max} - \Delta V\)):
  $$n_{\text{opt}} \approx \sqrt{\frac{V_{\max} f C}{I}}$$
  Using high-frequency sources (kHz) dramatically lowers \(\delta V\) and \(\Delta V\).

**2. Van de Graaff Electrostatic Generator:**
An insulating belt (rubber/fabric) driven by a motor carries positive charge sprayed from lower **corona comb needles** (fed by a 10–100 kV DC source) upward into a hollow spherical metal **high-voltage dome**. Inside the dome, an upper collector comb drains the charge onto the *outer surface* of the sphere (Faraday's ice-pail principle).
- Charging current: \(I_s = \sigma_s b u\) (surface charge density × belt width × belt speed).
- Steady dome voltage: \(V = Q/C = I_s R_{\text{leak}}\).
- Produces ultra-smooth, ripple-free DC up to **10–20 MV** (when enclosed in pressurized \(\text{SF}_6\)), though output current is limited to a few hundred \(\mu\text{A}\) to a few mA.

#### 2.2 High AC Generation

1. **Cascade Connection of Transformers:** To reach 500 kV–1.5 MV without building a single prohibitively large high-insulation transformer, \(n\) identical lower-voltage units are mounted on insulating pedestals and stacked in series. Each stage (except the last) includes a **tertiary/excitation winding** at the high-voltage end of its HV winding to feed the primary of the next stage. Drawback: lower stages carry progressively heavier power burdens (\(nP, (n-1)P, \dots, P\)), increasing leakage reactance and losses.
2. **Series Resonant Transformer:** A test object (cable, GIS, capacitor) is purely capacitive (\(C_x\)). Inserting a variable high-voltage reactor \(L\) in series so that \(\omega L = \frac{1}{\omega C_x}\) produces resonance:
   $$V_C = Q_{\text{factor}}\,V_{\text{supply}}, \qquad Q_{\text{factor}} = \frac{\omega L}{R} = \frac{1}{\omega C_x R}$$
   Requires only \(\frac{1}{Q_{\text{factor}}}\) of the reactive kVA from the source (typical \(Q = 40\text{–}80\)), yields a pure sinusoidal wave (filters harmonics), and prevents sustained power-arc damage upon specimen flashover.
3. **Tesla Coil:** An air-cored, high-frequency (10 kHz–500 kHz) doubly tuned resonant transformer. A HV source charges capacitor \(C_1\), which discharges through a spark gap into primary coil \(L_1\), inducing damped high-frequency HV oscillations in tightly tuned secondary \(L_2 C_2\). Peak output (ignoring damping):
   $$V_{2,\max} = V_1 \sqrt{\frac{C_1}{C_2}}$$
   Used for testing line insulators against high-frequency switching/lightning transients.

#### 2.3 Impulse Voltage Generation & BIS Specification

A lightning or switching surge is modeled as a **double-exponential wave**:
$$v(t) = V_0 \left(e^{-\alpha t} - e^{-\beta t}\right), \qquad \beta \gg \alpha$$

**BIS (IS 2071) / IEC 60060-1 Standard Waveshapes:**
- **Standard Lightning Impulse:** **\(1.2 / 50\,\mu\text{s}\)**
  - Virtual front time \(T_1 = 1.67\,(t_{90} - t_{30}) = 1.2\,\mu\text{s} \pm 30\%\)
  - Virtual tail time (time to 50% on tail from virtual origin \(O_1\)) \(T_2 = 50\,\mu\text{s} \pm 20\%\)
- **Standard Switching Impulse:** **\(250 / 2500\,\mu\text{s}\)** (time to peak \(T_p = 250\,\mu\text{s} \pm 20\%\), tail \(T_2 = 2500\,\mu\text{s} \pm 60\%\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 280" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Axes -->
  <line x1="70" y1="230" x2="640" y2="230" stroke="currentColor" stroke-width="1.8"/>
  <line x1="70" y1="230" x2="70" y2="25" stroke="currentColor" stroke-width="1.8"/>
  <polygon points="640,226 652,230 640,234" fill="currentColor"/>
  <polygon points="66,25 70,13 74,25" fill="currentColor"/>
  <text x="645" y="250" text-anchor="end" fill="currentColor" font-size="12" font-weight="600">Time t (µs)</text>
  <text x="24" y="130" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600" transform="rotate(-90 24 130)">Voltage v(t) (% of Peak)</text>
  <!-- Horizontal reference lines -->
  <g stroke="currentColor" stroke-opacity="0.22" stroke-dasharray="4 4" stroke-width="1">
    <line x1="70" y1="50" x2="620" y2="50"/>
    <line x1="70" y1="68" x2="620" y2="68"/>
    <line x1="70" y1="140" x2="620" y2="140"/>
    <line x1="70" y1="176" x2="620" y2="176"/>
  </g>
  <g fill="currentColor" font-size="10.5" text-anchor="end">
    <text x="63" y="54">100%</text>
    <text x="63" y="72">90%</text>
    <text x="63" y="144">50%</text>
    <text x="63" y="180">30%</text>
    <text x="63" y="234">0</text>
  </g>
  <!-- Impulse wave (exaggerated front for clarity) -->
  <path d="M 70 230 C 82 225, 92 175, 108 115 C 122 68, 138 50, 158 50 C 215 50, 315 110, 410 140 C 500 168, 570 190, 628 205" fill="none" stroke="#3b82f6" stroke-width="3"/>
  <!-- 30% point A and 90% point B -->
  <circle cx="94" cy="176" r="4.5" fill="#ef4444"/>
  <circle cx="127" cy="68" r="4.5" fill="#ef4444"/>
  <text x="103" y="189" fill="#ef4444" font-size="11" font-weight="700">A (0.3 Vₚ)</text>
  <text x="135" y="74" fill="#ef4444" font-size="11" font-weight="700">B (0.9 Vₚ)</text>
  <!-- Straight line through A-B down to O1 and up to 100% -->
  <line x1="77.5" y1="230" x2="132.5" y2="50" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="78" cy="230" r="4" fill="#ef4444"/>
  <text x="80" y="248" text-anchor="middle" fill="#ef4444" font-size="11" font-weight="700">O₁</text>
  <!-- T1 marker -->
  <line x1="132.5" y1="50" x2="132.5" y2="230" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="78" y1="36" x2="132.5" y2="36" stroke="#f59e0b" stroke-width="2"/>
  <polygon points="78,36 86,32 86,40" fill="#f59e0b"/>
  <polygon points="132.5,36 124.5,32 124.5,40" fill="#f59e0b"/>
  <text x="105" y="28" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">T₁ = 1.2 µs</text>
  <!-- Peak marker -->
  <text x="172" y="42" fill="#3b82f6" font-size="11" font-weight="700">Peak Vₚ</text>
  <!-- 50% tail point -->
  <circle cx="410" cy="140" r="4.5" fill="#10b981"/>
  <line x1="410" y1="140" x2="410" y2="230" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="418" y="132" fill="#10b981" font-size="11" font-weight="700">0.5 Vₚ (tail)</text>
  <!-- T2 dimension bar -->
  <line x1="78" y1="262" x2="410" y2="262" stroke="#10b981" stroke-width="2"/>
  <polygon points="78,262 86,258 86,266" fill="#10b981"/>
  <polygon points="410,262 402,258 402,266" fill="#10b981"/>
  <text x="244" y="256" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="700">T₂ = 50 µs (from virtual origin O₁ to 50% tail)</text>
  <text x="515" y="65" fill="currentColor" font-size="10.5" opacity="0.85">T₁ = 1.67 (t₉₀ − t₃₀)</text>
  <text x="515" y="81" fill="currentColor" font-size="10.5" opacity="0.85">Front time distorted?</text>
  <text x="515" y="96" fill="currentColor" font-size="10.5" opacity="0.85">Use 30%–90% line!</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.2: BIS / IEC standard 1.2/50 µs lightning impulse waveform definition (time axis expanded on the front to illustrate virtual origin O₁, T₁, and T₂).</figcaption>
</figure>

**Single-Stage & Multi-Stage Marx Impulse Generator:**
In a **Marx generator**, \(n\) capacitors (each of capacitance \(C\)) are charged in **parallel** to voltage \(V_0\) through high charging resistors \(R_s\) from a DC supply, and then discharged simultaneously in **series** across trigger sphere gaps \(G_1, G_2, \dots, G_n\) to produce an effective voltage of \(nV_0\) with reduced equivalent capacitance \(C_1 = C/n\). Wave-shaping resistors \(R_1\) (front-control/damping) and \(R_2\) (tail-control/discharge) with load capacitance \(C_2\) shape the \(1.2/50\,\mu\text{s}\) pulse.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 700 290" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Vertical rails for charging -->
  <line x1="80" y1="255" x2="640" y2="255" stroke="currentColor" stroke-width="2"/>
  <text x="48" y="258" text-anchor="end" fill="currentColor" font-size="11" font-weight="600">0 V</text>
  <!-- DC Input -->
  <text x="48" y="210" text-anchor="end" fill="#3b82f6" font-size="11" font-weight="700">+V₀ DC</text>
  <line x1="54" y1="206" x2="115" y2="206" stroke="#3b82f6" stroke-width="2"/>
  <!-- Charging Rs on bottom rail -->
  <rect x="115" y="199" width="40" height="14" fill="none" stroke="#f59e0b" stroke-width="2"/>
  <text x="135" y="227" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="600">R_s</text>
  <!-- Stage 1 Cap -->
  <line x1="155" y1="206" x2="175" y2="206" stroke="currentColor" stroke-width="2"/>
  <line x1="175" y1="206" x2="175" y2="225" stroke="currentColor" stroke-width="2"/>
  <line x1="160" y1="225" x2="190" y2="225" stroke="#3b82f6" stroke-width="3"/>
  <line x1="160" y1="236" x2="190" y2="236" stroke="#3b82f6" stroke-width="3"/>
  <line x1="175" y1="236" x2="175" y2="255" stroke="currentColor" stroke-width="2"/>
  <text x="148" y="235" text-anchor="end" fill="#3b82f6" font-size="10.5" font-weight="700">C</text>
  <!-- Gap G1 -->
  <line x1="175" y1="206" x2="215" y2="206" stroke="currentColor" stroke-width="2"/>
  <circle cx="222" cy="206" r="5" fill="#ef4444"/>
  <circle cx="238" cy="206" r="5" fill="#ef4444"/>
  <text x="230" y="193" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700">G₁</text>
  <line x1="245" y1="206" x2="265" y2="206" stroke="currentColor" stroke-width="2"/>
  <line x1="265" y1="206" x2="265" y2="255" stroke="currentColor" stroke-width="1.6"/>
  <!-- Rs ground side between Stage 1 & 2 -->
  <rect x="195" y="248" width="40" height="14" fill="rgba(255,255,255,0)" stroke="#f59e0b" stroke-width="2"/>
  <line x1="215" y1="145" x2="265" y2="145" stroke="currentColor" stroke-width="1.6"/>
  <line x1="215" y1="145" x2="215" y2="155" stroke="currentColor" stroke-width="1.6"/>
  <!-- Diagonal Rs connecting stage 1 charging to stage 2 -->
  <line x1="175" y1="206" x2="245" y2="145" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 2"/>
  <text x="193" y="168" fill="#f59e0b" font-size="10" font-weight="600">R_s</text>
  <line x1="265" y1="206" x2="265" y2="145" stroke="currentColor" stroke-width="1.6"/>
  <!-- Wait: redraw clean vertical 3-stage Marx stack (classic Naidu layout!) -->
  <rect x="0" y="0" width="700" height="290" fill="none"/>
  <!-- Overlay clean Stage 2 & 3 -->
  <line x1="265" y1="145" x2="285" y2="145" stroke="currentColor" stroke-width="2"/>
  <line x1="285" y1="145" x2="285" y2="165" stroke="currentColor" stroke-width="2"/>
  <line x1="270" y1="165" x2="300" y2="165" stroke="#3b82f6" stroke-width="3"/>
  <line x1="270" y1="176" x2="300" y2="176" stroke="#3b82f6" stroke-width="3"/>
  <line x1="285" y1="176" x2="285" y2="206" stroke="currentColor" stroke-width="2"/>
  <line x1="265" y1="206" x2="285" y2="206" stroke="currentColor" stroke-width="2"/>
  <text x="307" y="175" fill="#3b82f6" font-size="10.5" font-weight="700">C</text>
  <!-- Gap G2 -->
  <line x1="285" y1="145" x2="325" y2="145" stroke="currentColor" stroke-width="2"/>
  <circle cx="332" cy="145" r="5" fill="#ef4444"/>
  <circle cx="348" cy="145" r="5" fill="#ef4444"/>
  <text x="340" y="132" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700">G₂</text>
  <line x1="355" y1="145" x2="375" y2="145" stroke="currentColor" stroke-width="2"/>
  <!-- Rs up to Stage 3 -->
  <line x1="285" y1="145" x2="355" y2="85" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 2"/>
  <text x="303" y="108" fill="#f59e0b" font-size="10" font-weight="600">R_s</text>
  <line x1="375" y1="145" x2="375" y2="85" stroke="currentColor" stroke-width="1.6"/>
  <!-- Stage 3 Cap -->
  <line x1="375" y1="85" x2="395" y2="85" stroke="currentColor" stroke-width="2"/>
  <line x1="395" y1="85" x2="395" y2="105" stroke="currentColor" stroke-width="2"/>
  <line x1="380" y1="105" x2="410" y2="105" stroke="#3b82f6" stroke-width="3"/>
  <line x1="380" y1="116" x2="410" y2="116" stroke="#3b82f6" stroke-width="3"/>
  <line x1="395" y1="116" x2="395" y2="145" stroke="currentColor" stroke-width="2"/>
  <line x1="375" y1="145" x2="395" y2="145" stroke="currentColor" stroke-width="2"/>
  <text x="417" y="114" fill="#3b82f6" font-size="10.5" font-weight="700">C</text>
  <!-- Gap G3 -->
  <line x1="395" y1="85" x2="435" y2="85" stroke="currentColor" stroke-width="2"/>
  <circle cx="442" cy="85" r="5" fill="#ef4444"/>
  <circle cx="458" cy="85" r="5" fill="#ef4444"/>
  <text x="450" y="72" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700">G₃</text>
  <!-- Wave-shaping network: R2 tail across gap side, R1 front in series, C2 load -->
  <line x1="465" y1="85" x2="505" y2="85" stroke="currentColor" stroke-width="2"/>
  <!-- R2 vertical -->
  <line x1="490" y1="85" x2="490" y2="135" stroke="currentColor" stroke-width="1.8"/>
  <rect x="482" y="135" width="16" height="55" fill="none" stroke="#8b5cf6" stroke-width="2"/>
  <line x1="490" y1="190" x2="490" y2="255" stroke="currentColor" stroke-width="1.8"/>
  <text x="475" y="166" text-anchor="end" fill="#8b5cf6" font-size="11" font-weight="700">R₂</text>
  <!-- R1 horizontal -->
  <rect x="505" y="77" width="52" height="16" fill="none" stroke="#10b981" stroke-width="2"/>
  <text x="531" y="69" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">R₁ (front)</text>
  <line x1="557" y1="85" x2="625" y2="85" stroke="currentColor" stroke-width="2"/>
  <!-- C2 load -->
  <line x1="590" y1="85" x2="590" y2="155" stroke="currentColor" stroke-width="1.8"/>
  <line x1="572" y1="155" x2="608" y2="155" stroke="#3b82f6" stroke-width="3"/>
  <line x1="572" y1="169" x2="608" y2="169" stroke="#3b82f6" stroke-width="3"/>
  <line x1="590" y1="169" x2="590" y2="255" stroke="currentColor" stroke-width="1.8"/>
  <text x="564" y="166" text-anchor="end" fill="#3b82f6" font-size="10.5" font-weight="700">C₂</text>
  <!-- Output -->
  <circle cx="625" cy="85" r="4" fill="#ef4444"/>
  <text x="633" y="89" fill="#ef4444" font-size="11.5" font-weight="700">v₀(t) ≈ nV₀</text>
  <text x="350" y="25" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">3-Stage Marx Impulse Generator (Parallel Charge → Series Discharge)</text>
  <text x="350" y="278" text-anchor="middle" fill="currentColor" font-size="10.5" opacity="0.8">R_s = charging resistors | G₁–G₃ = trigger sphere gaps | R₁ = wave-front resistor | R₂ = wave-tail resistor | C₂ = load capacitance</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.3: Schematic of a 3-stage Marx impulse voltage generator. When G₁ triggers, voltage doubling flashes over G₂ and G₃ rapidly, placing all three charged capacitors in series across R₁, R₂, and C₂.</figcaption>
</figure>

**Wave-shaping approximations** (when \(C_1 \gg C_2\) and \(R_2 \gg R_1\)):
- Front time: \(T_1 \approx 3.0\,R_1 \dfrac{C_1 C_2}{C_1 + C_2}\)
- Tail time: \(T_2 \approx 0.7\,(R_1 + R_2)(C_1 + C_2)\) *(or \(0.7 R_2 (C_1 + C_2)\) for circuit with \(R_2\) across \(C_1\))*
- Voltage efficiency: \(\eta \approx \dfrac{C_1}{C_1 + C_2}\) (for \(R_2 \gg R_1\))

**Tripping Methods of Impulse Generators:**
1. **Three-electrode (Trigatron) spark gap:** A trigger pulse (5–20 kV) applied to a concentric pin inside one main sphere distorts the field and produces UV irradiation, firing \(G_1\) precisely with nanosecond jitter.
2. **Double-gap / UV-irradiation triggering:** A pulsed laser or UV flash triggers the lowest gap reliably.
3. **Polytron / thyratron electronic triggering:** Used for fast synchronization with CROs.

**Impulse Current Generator:**
Used for testing surge arresters (lightning arresters) with standard \(8/20\,\mu\text{s}\) or \(4/10\,\mu\text{s}\) currents up to 100–250 kA. Capacitors are charged in **parallel** to moderate voltage (50–100 kV) and discharged in **parallel** (to minimize inductance \(L\)) through the test specimen, forming an underdamped RLC ring:
$$i(t) = \frac{V_0}{\omega L} e^{-\alpha t} \sin(\omega t), \qquad \alpha = \frac{R}{2L}, \quad \omega = \sqrt{\frac{1}{LC} - \frac{R^2}{4L^2}}$$

#### Worked Problems — Module II

**Problem 2.1 (Cockcroft–Walton Voltage Multiplier):**
A 6-stage Cockcroft–Walton multiplier uses \(C = 0.1\,\mu\text{F}\) capacitors, supplied by \(V_{\max} = 100\text{ kV}\) at \(50\text{ Hz}\), supplying a steady load of \(I = 5\text{ mA}\). Find (a) no-load output voltage, (b) peak-to-peak ripple \(\delta V\), (c) mean voltage drop \(\Delta V\), (d) actual output voltage, and (e) optimum number of stages \(n_{\text{opt}}\).

*Solution:*
- **Given:** \(n = 6\), \(C = 0.1 \times 10^{-6}\text{ F}\), \(V_{\max} = 100\text{ kV}\), \(f = 50\text{ Hz}\), \(I = 5 \times 10^{-3}\text{ A}\).
- **Step 1 (No-load output):**
  $$V_{\text{nl}} = 2 n V_{\max} = 2 \times 6 \times 100 = 1200\text{ kV}$$
- **Step 2 (Ripple \(\delta V\)):**
  $$\frac{I}{fC} = \frac{5 \times 10^{-3}}{50 \times 0.1 \times 10^{-6}} = 1000\text{ V} = 1.0\text{ kV}$$
  $$\delta V = 1.0 \times \frac{6 \times 7}{2} = 21.0\text{ kV}$$
- **Step 3 (Mean voltage drop \(\Delta V\)):**
  $$\Delta V = 1.0 \times \left(\frac{2}{3}(216) + \frac{1}{2}(36) - \frac{1}{6}(6)\right) = 1.0 \times (144 + 18 - 1) = 161.0\text{ kV}$$
- **Step 4 (Actual output & optimum stages):**
  $$V_{\text{out}} = 1200 - 161 = 1039\text{ kV}$$
  $$n_{\text{opt}} = \sqrt{\frac{V_{\max} f C}{I}} = \sqrt{\frac{100 \times 10^3 \times 50 \times 0.1 \times 10^{-6}}{5 \times 10^{-3}}} = \sqrt{100} = 10\text{ stages}$$
- **Answer:** \(V_{\text{nl}} = 1200\text{ kV}\), \(\delta V = 21.0\text{ kV}\), \(\Delta V = 161.0\text{ kV}\), \(V_{\text{out}} = 1039\text{ kV}\), \(n_{\text{opt}} = 10\).

**Problem 2.2 (Impulse Generator Sizing & Multi-Stage Energy):**
(a) A single-stage impulse generator has \(C_1 = 0.125\,\mu\text{F}\) and load \(C_2 = 1000\text{ pF}\). Estimate \(R_1\) (wave-front) and \(R_2\) (wave-tail) to generate a standard \(1.2/50\,\mu\text{s}\) lightning impulse, and find the ideal efficiency \(\eta\).
(b) A 10-stage Marx generator has \(0.2\,\mu\text{F}\) per stage charged to \(150\text{ kV}\). Find its effective discharge capacitance, peak open-circuit voltage, and total stored energy.

*Solution:*
- **Part (a):**
  $$C_{\text{eq}} = \frac{C_1 C_2}{C_1 + C_2} = \frac{0.125 \times 10^{-6} \times 10^{-9}}{0.126 \times 10^{-6}} = 992.06\text{ pF}$$
  $$R_1 \approx \frac{T_1}{3.0\,C_{\text{eq}}} = \frac{1.2 \times 10^{-6}}{3.0 \times 992.06 \times 10^{-12}} \approx 403\,\Omega \quad (\text{use } 400\,\Omega)$$
  $$R_2 \approx \frac{T_2}{0.7\,(C_1 + C_2)} = \frac{50 \times 10^{-6}}{0.7 \times 0.126 \times 10^{-6}} \approx 567\,\Omega \quad (\text{use } 550\text{–}560\,\Omega)$$
  $$\eta \approx \frac{C_1}{C_1 + C_2} = \frac{125}{126} = 99.21\% \quad (\text{exact double-exp: } \approx 96.3\%)$$
- **Part (b):**
  $$C_{\text{eff}} = \frac{C}{n} = \frac{0.2}{10} = 0.02\,\mu\text{F}, \qquad V_{\text{out}} = nV_0 = 10 \times 150 = 1500\text{ kV}$$
  $$W = \frac{1}{2} C_{\text{eff}} V_{\text{out}}^2 = \frac{1}{2}(0.02 \times 10^{-6})(1.5 \times 10^6)^2 = 22.5\text{ kJ}$$
- **Answer:** (a) \(R_1 \approx 400\,\Omega\), \(R_2 \approx 560\,\Omega\), \(\eta \approx 96\text{–}99\%\). (b) \(C_{\text{eff}} = 0.02\,\mu\text{F}\), \(V_{\text{out}} = 1500\text{ kV}\), \(W = 22.5\text{ kJ}\).

---

### Module III — Measurement of High DC and AC Voltages

#### 3.1 Peak Voltage Measurement — Sphere Gap
A **standard sphere gap** (two identical metal spheres of diameter \(D\) separated by gap \(S\)) is the primary reference standard for measuring **peak** values of HVDC, HVAC, and impulse voltages (accuracy \(\pm 3\%\)).
- **Why spheres?** Ensures a nearly uniform field when \(S \le 0.5 D\), so flashover occurs immediately at the peak without corona distortion.
- **Polarity & mounting:** Vertical arrangement preferred for high voltages (lower sphere grounded); horizontal used for lower voltages. A series damping resistor (\(1\text{–}10\,\text{k}\Omega/\text{kV}\) for AC/DC) limits arc current.
- **Atmospheric correction:** Standard tables (IEC 60052 / IS 1876) apply at \(20^\circ\text{C}\), \(101.3\text{ kPa}\) (\(760\text{ mmHg}\)). At ambient temperature \(t\) (\({}^\circ\text{C}\)) and pressure \(p\) (\(\text{mmHg}\)):
  $$\delta = \frac{0.386\,p}{273 + t}, \qquad V_{\text{actual}} = k_d \cdot V_{\text{std}}$$
  (where \(k_d \approx \delta\) for \(\delta\) close to 1, tabulated precisely in IS 1876).

#### 3.2 Measurement of HVDC

**1. Generating Voltmeter (GVM):**
A variable-capacitor, non-loading electrostatic device ideal for HVDC (zero DC current drawn from source). A grounded **motor-driven rotor** with shaped metallic vanes periodically shields and exposes fixed **insulated stator sectors** to the high-voltage electrode. The changing capacitance \(C(t) = \frac{C_{\max}}{2}(1 + \sin \omega_e t)\) induces an alternating current proportional to \(V\):
$$i(t) = V \frac{dC}{dt} = \frac{1}{2} V \omega_e C_{\max} \cos(\omega_e t)$$
where \(\omega_e = 2\pi \left(\frac{N}{60}\right) p_{\text{sec}}\) for rotor speed \(N\) (rpm) and \(p_{\text{sec}}\) rotor sectors. Thus:
$$I_{\text{rms}} = \frac{V \omega_e C_{\max}}{2\sqrt{2}}, \qquad I_{\text{avg (rectified)}} = \frac{V \omega_e C_{\max}}{\pi} = 2 f_e C_{\max} V$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- HV Electrode -->
  <rect x="60" y="38" width="220" height="22" rx="11" fill="#ef4444" fill-opacity="0.18" stroke="#ef4444" stroke-width="2.2"/>
  <text x="170" y="53" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="700">HVDC Electrode (+V)</text>
  <!-- E-field lines -->
  <g stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="4 3">
    <line x1="95" y1="60" x2="95" y2="128"/>
    <line x1="130" y1="60" x2="130" y2="105"/>
    <line x1="170" y1="60" x2="170" y2="128"/>
    <line x1="210" y1="60" x2="210" y2="105"/>
    <line x1="245" y1="60" x2="245" y2="128"/>
  </g>
  <!-- Rotor vanes (grounded) -->
  <rect x="108" y="96" width="44" height="10" rx="2" fill="#3b82f6" fill-opacity="0.7" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="188" y="96" width="44" height="10" rx="2" fill="#3b82f6" fill-opacity="0.7" stroke="#3b82f6" stroke-width="1.5"/>
  <line x1="170" y1="101" x2="170" y2="172" stroke="currentColor" stroke-width="2.2"/>
  <line x1="130" y1="101" x2="210" y2="101" stroke="#3b82f6" stroke-width="1.5"/>
  <!-- Motor -->
  <circle cx="170" cy="186" r="18" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="170" y="190" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">M</text>
  <text x="170" y="218" text-anchor="middle" fill="currentColor" font-size="10.5">Sync Motor (ω)</text>
  <!-- Stator sectors -->
  <rect x="70" y="128" width="60" height="12" rx="2" fill="#10b981" fill-opacity="0.25" stroke="#10b981" stroke-width="2"/>
  <rect x="210" y="128" width="60" height="12" rx="2" fill="#10b981" fill-opacity="0.25" stroke="#10b981" stroke-width="2"/>
  <!-- Rotor ground -->
  <line x1="192" y1="101" x2="295" y2="101" stroke="#3b82f6" stroke-width="1.4" stroke-dasharray="3 2"/>
  <text x="302" y="105" fill="#3b82f6" font-size="10.5" font-weight="600">Grounded Rotor Vanes</text>
  <!-- Output wire from Stator to Amplifier -->
  <path d="M 270 134 L 355 134" fill="none" stroke="#10b981" stroke-width="2"/>
  <polygon points="355,112 355,156 405,134" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="2"/>
  <text x="373" y="138" fill="#10b981" font-size="10" font-weight="700">Amp</text>
  <line x1="405" y1="134" x2="455" y2="134" stroke="#10b981" stroke-width="2"/>
  <!-- Rectifier & Meter -->
  <rect x="455" y="114" width="80" height="40" rx="6" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="2"/>
  <text x="495" y="131" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700">Rectifier</text>
  <text x="495" y="145" text-anchor="middle" fill="#8b5cf6" font-size="10">&amp; Filter</text>
  <line x1="535" y1="134" x2="575" y2="134" stroke="currentColor" stroke-width="2"/>
  <circle cx="598" cy="134" r="22" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="598" y="138" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">V</text>
  <text x="598" y="172" text-anchor="middle" fill="currentColor" font-size="10.5">Calibrated kV</text>
  <!-- Equation callout -->
  <rect x="340" y="34" width="305" height="46" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.2"/>
  <text x="492" y="54" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">i(t) = V · dC/dt  (Zero DC load current!)</text>
  <text x="492" y="71" text-anchor="middle" fill="currentColor" font-size="10.5" opacity="0.85">Linear scale:  I_avg = 2 · f_e · C_max · V</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Operating principle of a rotating-vane Generating Voltmeter (GVM) for non-contact HVDC measurement.</figcaption>
</figure>

**2. Resistive Potential Dividers:** Series stack of precision high-ohmic resistors (\(R_1 \gg R_2\), total \(10^8\text{–}10^9\,\Omega\)) limits current to \(< 1\text{ mA}\). Must control self-heating (temperature coefficient) and corona leakage along the column using grading rings.

#### 3.3 Measurement of HVAC
1. **Series Impedance Voltmeter:** A high resistance \(R\) (wire-wound) or capacitance \(C\) in series with a low-range microammeter/rectifier meter. For capacitive series meter: \(I_{\text{rms}} = \omega C V_{\text{rms}}\) (zero ohmic loss, but frequency-sensitive and affected by harmonics).
2. **Capacitance Potential Divider:** Two HV capacitors \(C_1\) (high-voltage arm) and \(C_2\) (low-voltage arm, \(C_2 \gg C_1\)) in series:
   $$V_2 = V_1 \frac{C_1}{C_1 + C_2}$$
   Used directly with an electrostatic voltmeter or Chubb–Fortescue peak voltmeter (\(I_{\text{avg}} = 4 f C V_{\text{peak}}\)).
3. **Capacitive Voltage Transformer (CVT):** Combines a capacitive divider (\(C_1, C_2\)) with a **tuning reactor \(L\)** and a medium-voltage **inductive step-down transformer** (typically 11 kV/110 V) to drive power meters and protective relays. Resonance tuning \(\omega L = \frac{1}{\omega(C_1 + C_2)}\) eliminates phase-angle error at fundamental frequency (50 Hz). Also doubles as a coupling capacitor for **Power Line Carrier Communication (PLCC)**.

#### Worked Problems — Module III

**Problem 3.1 (Generating Voltmeter):**
A rotating-vane generating voltmeter has a 2-sector rotor spinning at \(1500\text{ rpm}\), producing a sinusoidal capacitance variation from \(0\) to \(C_{\max} = 5\text{ pF}\). If it measures \(V = 200\text{ kV}\) DC, calculate the induced (a) peak current, (b) RMS current, and (c) average rectified current.

*Solution:*
- **Given:** \(p_{\text{sec}} = 2\), \(N = 1500\text{ rpm}\), \(C_{\max} = 5 \times 10^{-12}\text{ F}\), \(V = 200 \times 10^3\text{ V}\).
- **Step 1 (Electrical frequency):**
  $$f_e = \frac{N}{60}\times p_{\text{sec}} = \frac{1500}{60}\times 2 = 50\text{ Hz}, \qquad \omega_e = 2\pi(50) = 314.16\text{ rad/s}$$
- **Step 2 (Currents):**
  $$I_{\text{pk}} = \frac{1}{2} V \omega_e C_{\max} = 0.5 \times 200 \times 10^3 \times 314.16 \times 5 \times 10^{-12} = 157.08\,\mu\text{A}$$
  $$I_{\text{rms}} = \frac{I_{\text{pk}}}{\sqrt{2}} = \frac{157.08}{1.4142} = 111.07\,\mu\text{A}$$
  $$I_{\text{avg}} = \frac{2}{\pi} I_{\text{pk}} = 2 f_e C_{\max} V = 2 \times 50 \times 5 \times 10^{-12} \times 200 \times 10^3 = 100.00\,\mu\text{A}$$
- **Answer:** \(I_{\text{pk}} = 157.1\,\mu\text{A}\), \(I_{\text{rms}} = 111.1\,\mu\text{A}\), \(I_{\text{avg}} = 100.0\,\mu\text{A}\).

**Problem 3.2 (Sphere Gap Correction & Capacitive Divider):**
(a) A standard sphere gap shows a breakdown voltage of \(300\text{ kV}\) (peak) under NTP reference tables. Estimate the actual breakdown voltage at \(p = 750\text{ mmHg}\) and \(t = 35^\circ\text{C}\).
(b) A capacitive divider uses \(C_1 = 100\text{ pF}\) and \(C_2 = 0.1\,\mu\text{F}\) to measure a \(220\text{ kV}\) (rms) line voltage. What voltage appears across the low-voltage arm?

*Solution:*
- **Part (a):** \(\delta = \dfrac{0.386 \times 750}{273 + 35} = \dfrac{289.5}{308} = 0.9399\). Using \(k_d \approx \delta\):
  $$V_{\text{actual}} \approx 0.9399 \times 300 = 281.98\text{ kV (peak)}$$
- **Part (b):**
  $$V_2 = V_1 \frac{C_1}{C_1 + C_2} = 220 \times 10^3 \times \frac{100 \times 10^{-12}}{100 \times 10^{-12} + 0.1 \times 10^{-6}} = 220 \times 10^3 \times \frac{100}{100100} = 219.78\text{ V (rms)}$$
- **Answer:** (a) \(\approx 282.0\text{ kV (peak)}\); (b) \(219.78\text{ V (rms)}\).

---

### Module IV — Measurement of Impulse Voltages and Currents

#### 4.1 Impulse Potential Dividers
Because lightning impulses contain frequency components up to several MHz, standard transformers fail completely. Voltage dividers feed a fast **Cathode Ray Oscilloscope (CRO) / Digital Impulse Analyzer** via a matched **coaxial delay cable** (characteristic impedance \(Z_0 = 50\text{ or }75\,\Omega\)):

| Divider Type | Key Construction | Response Time & Strength | Major Limitation |
|---|---|---|---|
| **Resistive Divider** | Low-inductance woven wire / film resistors | Fast (< 10 ns) for low \(R\) | Stray earth capacitance \(C_e\) causes phase lag / droop if \(R\) too high; large thermal loading |
| **Capacitive Divider** | Series HV capacitor stack | Excellent for switching impulses & chopped waves | Oscillations from lead inductance \(L\) & stray \(C\); requires damping resistor |
| **Mixed (Damped Capacitive)** | Series \(R\) + \(C\) in each unit | Best broadband response (DC to tens of MHz); standard for **MV+ UHV lightning impulses** | Bulkier and more expensive |

To prevent cable reflections on the measuring coaxial cable, the matching resistor at the cable entry satisfies \(R_m = Z_0\) (sending-end matching) or receiving-end termination equals \(Z_0\). The **unit-step response time** of a resistive divider with total stray earth capacitance \(C_g\) is approximately:
$$T_R \approx \frac{R C_g}{6}$$

#### 4.2 Measurement of High Impulse Currents
1. **Low-Resistance, Low-Inductance Shunts:** Measured voltage \(v(t) = i(t) R_s + L_s \frac{di}{dt}\). For fast surges where \(\frac{di}{dt} \sim 10^{10}\text{ A/s}\), even a tiny \(L_s\) ruins accuracy! Therefore shunts use **bifilar flat-strip** or **coaxial tubular (Park's) squirrel-cage** construction so magnetic fields cancel (\(L_s \to \text{nH}\)). Peak resistance \(R_s \sim 0.1\text{–}10\,\text{m}\Omega\).
2. **Hall Generators:** A semiconductor slab carrying control current \(I_c\) placed perpendicular to the magnetic field \(B\) produced by the impulse conductor generates a Hall voltage:
   $$V_H = \frac{R_H I_c B}{d} \propto i(t)$$
   Provides full **galvanic isolation**, measures DC and fast AC/impulse currents without saturation, though sensitive to temperature.
3. **Magnetic Potentiometer (Rogowski Coil):** An air-cored toroidal coil wrapped around the current-carrying conductor. Output induced voltage is proportional to the *rate of change* of current:
   $$e(t) = M \frac{di}{dt} \implies i(t) = \frac{1}{M}\int e(t)\,dt$$
   Followed by a passive RC or active op-amp integrator to recover \(i(t)\). Air core guarantees **zero magnetic saturation** even at 500 kA peak!
4. **Magnetic Links:** Small remanent steel strips placed near transmission towers; the residual magnetization left by a lightning stroke measures peak lightning current (post-event field measurement).

#### Worked Problem — Module IV

**Problem 4.1 (Coaxial Impulse Current Shunt Design):**
A coaxial tubular resistive shunt is used to measure a \(25\text{ kA}\) peak \(8/20\,\mu\text{s}\) lightning current using an oscilloscope rated for \(100\text{ V}\) maximum input. (a) Find the required shunt resistance \(R_s\). (b) Calculate the instantaneous peak power dissipated. (c) If stray inductance were \(L_s = 10\text{ nH}\) and the current rises linearly to \(25\text{ kA}\) in \(8\,\mu\text{s}\), estimate the inductive error voltage relative to the resistive drop.

*Solution:*
- **Given:** \(I_{\text{pk}} = 25\text{ kA}\), \(V_{\max} = 100\text{ V}\), \(L_s = 10\text{ nH}\), \(t_{\text{rise}} = 8\,\mu\text{s}\).
- **Step 1 (Shunt resistance):**
  $$R_s = \frac{V_{\max}}{I_{\text{pk}}} = \frac{100}{25 \times 10^3} = 0.004\,\Omega = 4.0\text{ m}\Omega$$
- **Step 2 (Instantaneous peak power):**
  $$P_{\text{pk}} = I_{\text{pk}}^2 R_s = (25 \times 10^3)^2 \times 0.004 = 2.50\text{ MW}$$
  *(Because the pulse lasts only \(\sim 20\,\mu\text{s}\), energy is only tens of joules, easily absorbed thermally.)*
- **Step 3 (Inductive error voltage):**
  $$v_L = L_s \frac{di}{dt} = (10 \times 10^{-9}) \times \frac{25 \times 10^3}{8 \times 10^{-6}} = 31.25\text{ V} \quad (31.25\% \text{ error!})$$
  *This illustrates why coaxial/bifilar cancellation reducing \(L_s\) below \(0.1\text{ nH}\) is mandatory for accurate impulse shunts.*
- **Answer:** \(R_s = 4.0\text{ m}\Omega\), \(P_{\text{pk}} = 2.50\text{ MW}\), inductive error \(= 31.25\text{ V}\) (31.25%).

---

### Module V — High Voltage Testing Techniques

#### 5.1 Dielectric Constant, Loss Angle & High Voltage Schering Bridge
Any real solid/liquid dielectric behaves as an ideal capacitance \(C_1\) in series with an equivalent loss resistance \(R_1\). The **loss angle** \(\delta\) (complement of power-factor angle \(\theta\)) quantifies dielectric dissipation:
$$\tan\delta = \omega C_1 R_1 \qquad (\text{series model}), \qquad P_{\text{loss}} = \omega C_1 V^2 \tan\delta$$

The **High Voltage Schering Bridge** measures \(C_1\) (hence \(\varepsilon_r\)) and \(\tan\delta\) accurately at high voltage. Arms 1 and 2 (HV specimen \(C_1\text{–}R_1\) and loss-free pressurized \(\text{SF}_6\)/air **standard capacitor** \(C_2\)) withstand full HV, while arms 3 and 4 (\(R_3\) and parallel \(R_4 \parallel C_4\)) remain near earth potential for safe operator adjustment. A **Wagner earthing device** or guard ring eliminates stray capacitance to ground.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 640 310" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Diamond vertices: Top (320,38), Left (140,160), Right (500,160), Bottom (320,280) -->
  <!-- Top-Left: Z1 (C1 + R1 series) -->
  <line x1="320" y1="38" x2="262" y2="77" stroke="currentColor" stroke-width="2"/>
  <rect x="242" y="71" width="32" height="14" fill="none" stroke="#ef4444" stroke-width="2" transform="rotate(-34 258 78)"/>
  <line x1="242" y1="91" x2="214" y2="110" stroke="currentColor" stroke-width="2"/>
  <!-- C1 tilted plates -->
  <line x1="201" y1="98" x2="219" y2="124" stroke="#3b82f6" stroke-width="3"/>
  <line x1="191" y1="105" x2="209" y2="131" stroke="#3b82f6" stroke-width="3"/>
  <line x1="198" y1="120" x2="140" y2="160" stroke="currentColor" stroke-width="2"/>
  <text x="168" y="82" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">Test Specimen</text>
  <text x="168" y="96" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="600">C₁, R₁</text>
  <!-- Top-Right: Z2 (Standard lossless C2) -->
  <line x1="320" y1="38" x2="405" y2="96" stroke="currentColor" stroke-width="2"/>
  <line x1="400" y1="112" x2="418" y2="85" stroke="#10b981" stroke-width="3"/>
  <line x1="410" y1="119" x2="428" y2="92" stroke="#10b981" stroke-width="3"/>
  <line x1="418" y1="105" x2="500" y2="160" stroke="currentColor" stroke-width="2"/>
  <text x="468" y="82" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">Standard Cap</text>
  <text x="468" y="96" text-anchor="middle" fill="#10b981" font-size="11" font-weight="600">C₂ (loss-free)</text>
  <!-- Bottom-Left: Z3 (R3) -->
  <line x1="140" y1="160" x2="215" y2="210" stroke="currentColor" stroke-width="2"/>
  <rect x="212" y="210" width="38" height="14" fill="none" stroke="#f59e0b" stroke-width="2" transform="rotate(34 231 217)"/>
  <line x1="247" y1="232" x2="320" y2="280" stroke="currentColor" stroke-width="2"/>
  <text x="196" y="246" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="700">R₃ (variable)</text>
  <!-- Bottom-Right: Z4 (R4 || C4) -->
  <line x1="500" y1="160" x2="452" y2="192" stroke="currentColor" stroke-width="2"/>
  <line x1="368" y1="248" x2="320" y2="280" stroke="currentColor" stroke-width="2"/>
  <!-- Parallel split -->
  <line x1="452" y1="192" x2="440" y2="178" stroke="currentColor" stroke-width="1.6"/>
  <line x1="452" y1="192" x2="464" y2="208" stroke="currentColor" stroke-width="1.6"/>
  <line x1="368" y1="248" x2="356" y2="234" stroke="currentColor" stroke-width="1.6"/>
  <line x1="368" y1="248" x2="380" y2="264" stroke="currentColor" stroke-width="1.6"/>
  <!-- R4 branch (upper) -->
  <line x1="440" y1="178" x2="412" y2="197" stroke="currentColor" stroke-width="1.6"/>
  <rect x="380" y="199" width="36" height="13" fill="none" stroke="#8b5cf6" stroke-width="2" transform="rotate(-34 398 205)"/>
  <line x1="383" y1="216" x2="356" y2="234" stroke="currentColor" stroke-width="1.6"/>
  <!-- C4 branch (lower) -->
  <line x1="464" y1="208" x2="428" y2="232" stroke="currentColor" stroke-width="1.6"/>
  <line x1="418" y1="222" x2="432" y2="242" stroke="#3b82f6" stroke-width="3"/>
  <line x1="410" y1="228" x2="424" y2="248" stroke="#3b82f6" stroke-width="3"/>
  <line x1="416" y1="240" x2="380" y2="264" stroke="currentColor" stroke-width="1.6"/>
  <text x="456" y="256" fill="#8b5cf6" font-size="11.5" font-weight="700">R₄ ∥ C₄</text>
  <!-- Detector D -->
  <line x1="140" y1="160" x2="292" y2="160" stroke="currentColor" stroke-width="2"/>
  <circle cx="320" cy="160" r="24" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="2"/>
  <text x="320" y="165" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">D</text>
  <line x1="348" y1="160" x2="500" y2="160" stroke="currentColor" stroke-width="2"/>
  <!-- HV supply & ground -->
  <text x="320" y="24" text-anchor="middle" fill="#ef4444" font-size="12.5" font-weight="700">HV AC Supply (V, f = 50 Hz)</text>
  <circle cx="320" cy="38" r="4" fill="#ef4444"/>
  <!-- LV Ground -->
  <line x1="320" y1="280" x2="320" y2="292" stroke="currentColor" stroke-width="2"/>
  <line x1="308" y1="292" x2="332" y2="292" stroke="currentColor" stroke-width="2"/>
  <line x1="313" y1="298" x2="327" y2="298" stroke="currentColor" stroke-width="1.8"/>
  <line x1="317" y1="304" x2="323" y2="304" stroke="currentColor" stroke-width="1.5"/>
  <!-- Balance equations box -->
  <text x="530" y="164" fill="currentColor" font-size="10.5" font-weight="600">LV Side (Protected)</text>
  <text x="16" y="164" fill="currentColor" font-size="10.5" font-weight="600">Spark Gap</text>
  <text x="16" y="178" fill="currentColor" font-size="10" opacity="0.75">Protection</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: High Voltage Schering Bridge for measuring dielectric capacitance C₁, series loss resistance R₁, and dissipation factor tan δ = ωC₄R₄.</figcaption>
</figure>

**Balance Derivation:**
At null on detector \(D\), \(Z_1 Z_4 = Z_2 Z_3 \implies Z_1 = Z_2 Z_3 Y_4\):
$$\left(R_1 + \frac{1}{j\omega C_1}\right) = \left(\frac{1}{j\omega C_2}\right) R_3 \left(\frac{1}{R_4} + j\omega C_4\right) = \frac{R_3 C_4}{C_2} + \frac{R_3}{j\omega C_2 R_4}$$
Equating real and imaginary parts yields the classic Schering Bridge equations:
$$C_1 = C_2 \frac{R_4}{R_3}, \qquad R_1 = R_3 \frac{C_4}{C_2}, \qquad \tan\delta = \omega C_1 R_1 = \omega C_4 R_4$$
*(Notice \(\tan\delta\) is completely independent of \(C_2\) and \(R_3\)!)*

#### 5.2 Partial Discharge (PD) Measurement
A **partial discharge** is a localized electrical breakdown confined to an internal gas cavity (void), crack, or sharp inclusion that does *not* completely bridge the main electrodes. Modeled by the classic **abc-equivalent circuit**:
- \(C_c\): capacitance of the void
- \(C_b\): capacitance of solid insulation in series with the void
- \(C_a\): capacitance of remaining healthy insulation

When applied voltage exceeds the **inception voltage** \(V_i\), the void breaks down, creating a tiny voltage dip \(\Delta V_x\) across the whole specimen terminals. Because internal void charge cannot be measured directly, IEC 60270 defines the **apparent charge**:
$$q_a = C_x \Delta V_x \approx \left(C_a + \frac{C_b C_c}{C_b + C_c}\right) \Delta V_x \approx C_b \Delta V_c \quad (\text{expressed in pC})$$
Measured using a PD-free HV transformer, blocking impedance \(Z_m\), coupling capacitor \(C_k\) (in parallel with specimen \(C_x\)), measuring impedance \(Z_d\), bandpass filter/amplifier, and digital phase-resolved PD (PRPD) oscilloscope.

#### 5.3 High Voltage Testing of Power Apparatus (BIS Specifications)

| Apparatus | Key BIS Standard | Principal HV Tests Performed |
|---|---|---|
| **Insulators** (pin, disc, string) | IS 731 / IS 2099 | Power-frequency dry & wet flashover/withstand, 50% impulse flashover (\(1.2/50\,\mu\text{s}\)), puncture test (under oil), mechanical failing load, thermal shock, porosity, corona/RIV. |
| **Bushings** | IS 2099 / IEC 60137 | Dry & wet 1-min power-frequency withstand, impulse withstand (full wave), \(\tan\delta\) & capacitance vs voltage (tip-up test), partial discharge test, oil tightness, thermal stability. |
| **Power Cables** | IS 7098 / IS 1554 | HV AC/DC routine withstand, \(\tan\delta\) vs voltage (ionization factor check), PD test (\(< 5\text{–}10\text{ pC}\) for XLPE), impulse withstand (type test), bending/thermal cycling. |
| **Power Transformers** | IS 2026 / IEC 60076 | Separate-source 1-min PF withstand, induced overvoltage (double voltage at 100–400 Hz to avoid core saturation!), lightning impulse test (full + chopped waves), switching impulse (for EHV), PD measurement, oil BDV & DGA. |

*(Definitions: **Type tests** validate design on a prototype; **Routine tests** are performed on every manufactured unit; **Acceptance/Commissioning tests** verify performance before customer handover.)*

#### Worked Problems — Module V

**Problem 5.1 (HV Schering Bridge on a 33 kV Cable):**
A High Voltage Schering Bridge tests a \(33\text{ kV}\), \(50\text{ Hz}\) power cable sample using a loss-free standard capacitor \(C_2 = 100\text{ pF}\). Balance is obtained with \(R_3 = 1.0\,\Omega\), \(R_4 = 1000\,\Omega\), and \(C_4 = 0.04\,\mu\text{F}\). Calculate (a) cable capacitance \(C_1\), (b) equivalent series loss resistance \(R_1\), (c) dissipation factor \(\tan\delta\), and (d) dielectric power loss at \(33\text{ kV}\).

*Solution:*
- **Given:** \(f = 50\text{ Hz}\) (\(\omega = 314.16\text{ rad/s}\)), \(C_2 = 100\text{ pF}\), \(R_3 = 1.0\,\Omega\), \(R_4 = 1000\,\Omega\), \(C_4 = 0.04\,\mu\text{F}\), \(V = 33\text{ kV}\).
- **Step 1 (Cable capacitance \(C_1\)):**
  $$C_1 = C_2 \frac{R_4}{R_3} = 100 \times 10^{-12} \times \frac{1000}{1.0} = 100\text{ nF} = 0.10\,\mu\text{F}$$
- **Step 2 (Loss resistance \(R_1\)):**
  $$R_1 = R_3 \frac{C_4}{C_2} = 1.0 \times \frac{0.04 \times 10^{-6}}{100 \times 10^{-12}} = 400.0\,\Omega$$
- **Step 3 (Loss tangent \(\tan\delta\)):**
  $$\tan\delta = \omega C_4 R_4 = 314.16 \times 0.04 \times 10^{-6} \times 1000 = 0.01257$$
  *(Verify: \(\omega C_1 R_1 = 314.16 \times 10^{-7} \times 400 = 0.01257\). Exact match!)*
- **Step 4 (Dielectric power loss):**
  $$P_{\text{loss}} = \omega C_1 V^2 \tan\delta = 314.16 \times (100 \times 10^{-9}) \times (33 \times 10^3)^2 \times 0.01257 = 429.9\text{ W}$$
- **Answer:** \(C_1 = 100\text{ nF}\), \(R_1 = 400\,\Omega\), \(\tan\delta = 0.01257\), \(P_{\text{loss}} = 429.9\text{ W}\).

**Problem 5.2 (Partial Discharge Apparent Charge & Energy):**
A solid insulation test object of capacitance \(C_x = 1000\text{ pF}\) shows a terminal voltage step \(\Delta V_x = 5\text{ mV}\) when an internal void discharges at an inception voltage of \(V_i = 12\text{ kV}\). Compute the apparent charge \(q_a\) and discharge energy \(W\).

*Solution:*
- **Given:** \(C_x = 1000\text{ pF} = 10^{-9}\text{ F}\), \(\Delta V_x = 5 \times 10^{-3}\text{ V}\), \(V_i = 12 \times 10^3\text{ V}\).
- **Step 1 (Apparent charge):**
  $$q_a = C_x \Delta V_x = 10^{-9} \times 5 \times 10^{-3} = 5.0 \times 10^{-12}\text{ C} = 5.0\text{ pC}$$
- **Step 2 (Discharge energy):**
  $$W = \frac{1}{2} q_a V_i = 0.5 \times 5 \times 10^{-12} \times 12 \times 10^3 = 3.0 \times 10^{-8}\text{ J} = 0.03\,\mu\text{J}$$
- **Answer:** \(q_a = 5.0\text{ pC}\), \(W = 0.03\,\mu\text{J}\).

---

## Practice Problems

1. In a Townsend experiment at constant \(E/p\), the current doubles from \(2.5\text{ nA}\) at \(d_1 = 0.4\text{ cm}\) to \(5.0\text{ nA}\) at \(d_2 = 0.6\text{ cm}\). Compute \(\alpha\) and the breakdown gap \(d_b\) if \(\gamma = 0.005\).
   - **Answer:** \(\alpha = 3.466\text{ cm}^{-1}\); \(d_b = 1.530\text{ cm}\).
2. An 8-stage Cockcroft–Walton voltage multiplier operates at \(f = 100\text{ Hz}\) with \(C = 0.2\,\mu\text{F}\) per capacitor, \(V_{\max} = 80\text{ kV}\), and load current \(I = 4\text{ mA}\). Find the peak-to-peak ripple \(\delta V\), mean voltage drop \(\Delta V\), and output DC voltage.
   - **Answer:** \(\delta V = 7.20\text{ kV}\); \(\Delta V = 74.40\text{ kV}\); \(V_{\text{out}} = 565.6\text{ kV}\).
3. A 12-stage Marx impulse generator has \(0.18\,\mu\text{F}\) per stage charged to \(125\text{ kV}\). Find its effective discharge capacitance, peak no-load voltage, and stored energy.
   - **Answer:** \(C_{\text{eff}} = 0.015\,\mu\text{F}\); \(V_{\text{out}} = 1500\text{ kV}\); \(W = 16.875\text{ kJ}\).
4. A rotating-vane generating voltmeter has a 4-sector rotor driven at \(900\text{ rpm}\) with \(C_{\max} = 8\text{ pF}\). If the rectified average current is \(160\,\mu\text{A}\), determine the measured HVDC voltage.
   - **Answer:** \(f_e = 60\text{ Hz}\); \(V = 166.7\text{ kV}\).
5. A \(50\text{ Hz}\) HV Schering bridge balances with \(C_2 = 100\text{ pF}\), \(R_3 = 318.3\,\Omega\), \(R_4 = 1000\,\Omega\), and \(C_4 = 0.1\,\mu\text{F}\) at \(V = 10\text{ kV}\). Compute \(C_1\), \(R_1\), \(\tan\delta\), and dielectric loss \(P_{\text{loss}}\).
   - **Answer:** \(C_1 = 314.2\text{ pF}\); \(R_1 = 318.3\,\text{k}\Omega\); \(\tan\delta = 0.03142\); \(P_{\text{loss}} = 310.1\text{ mW}\).

## Quick Exam Checklist & Notes

- Memorize **Townsend current growth** and **Paschen's minimum** derivations (very common 10-mark question).
- Always sketch the **3-stage Cockcroft–Walton**, **Marx generator**, **1.2/50 µs wave**, and **Schering bridge** with every component labeled.
- Remember the **BIS impulse tolerances**: lightning \(1.2/50\,\mu\text{s}\) (\(\pm 30\% / \pm 20\%\)) and switching \(250/2500\,\mu\text{s}\) (\(\pm 20\% / \pm 60\%\)).
- For transformer testing, always state **why** the induced overvoltage test runs at **higher frequency (100–400 Hz)**: to double the volts without doubling flux density \(B_{\max} \propto V/f\) and saturating the core.
