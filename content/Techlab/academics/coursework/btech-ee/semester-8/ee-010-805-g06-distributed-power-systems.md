---
title: "EE 010 805 G06 — Distributed Power Systems"
linkTitle: "Distributed Power Systems"
weight: 150
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 805 G06 — Distributed Power Systems (4 credits)."
tags: ["B.Tech EE", "Semester 8", "Open / Global Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---

{{< katex >}}

- **Course Code:** `EE 010 805 G06`
- **Semester:** Semester 8
- **Category:** Open / Global Elective
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 120–121)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To impart introductory knowledge of distributed power systems
- To develop understanding of power generation systems using renewable energy
- To develop understanding of integrating the renewable energy systems to the grid.

### Module I — (12 Hours)

Photo-voltaic and Fuel cells: Basic characteristics of sunlight – solar energy resource –
photovoltaic cell – cell efficiency – characteristics – equivalent circuit – photo voltaic for
battery charging – charge regulators – PV modules – battery backup – limitations –
equipments and systems – types of fuel cells – losses in fuel cells.

### Module II — (12 Hours)

Wind Turbines and Embedded generation: Wind Source – wind statistics – energy in the
wind – aerodynamics – rotor types – forces developed by blades – aerodynamic models –
braking systems – tower – control and monitoring system – power performance – Wind
driven induction generators – power circle diagram – steady state performance – modeling –
integration issues – impact on central generation – transmission and distribution systems –
wind farm electrical design.

### Module III — (12 Hours)

Isolated generation: Wind – diesel systems – fuel savings – permanent magnet alternators –
modeling – steady state equivalent circuit – self excited induction generators – integrated
wind – solar systems.

### Module IV — (12 Hours)

Other Renewable Sources and Bio fuels: Micro- hydel electric systems – power potential –
scheme layout – generation efficiency and turbine part flow isolated and parallel operation of
generators – geothermal – tidal and OTEC systems – classification of bio fuels – Conversion
process – applications.

### Module V — (12 Hours)

Power Quality Issues: sustained interruptions – voltage regulation – harmonics – voltage sag
Operating conflicts: Fault clearing requirements – reclosing – interference with relaying –
voltage regulation issues – islanding – ferroresonance.
Distributed generators on low voltage networks: Network operation – interconnection
issues – integrating techniques

Internal Continuous Assessment (Maximum Marks-50)
60% - Tests (minimum 2)
20% - Assignments (minimum 2) such as home work, problem solving, group discussions, quiz,
literature survey, seminar, term-project, software exercises, etc.
20% - Regularity in the class

## Text Books

1. John F.Walker & Jenkins ,N., ` Wind Energy Technology', John Wiley and sons,
Chichester, U.K.,1997.
2. Sukhatme,S.P.,`Solar Energy- Principles of Thermal Collection and Storage' Tata Mc-
Graw-Hill, New Delhi.
3. S.L.Soo, 'Direct Energy Conversion', Prentice Hall Publication.
4. Roger.C.Dugan, Mark F McGranaghan, Surya Santoso, H.Wayne Beaty Electrical
Power Systems Quality, Tata McGraw Hill

## References

1. Freries L.L., 'Wind Energy Conversion Systems', Prentice Hall U .K., 1990.
2. Kreith,F., and Kreider,J.F., 'Principles of Solar engineering', Mc-Graw-Hill, Book Co.
3. Imamura M. S.et.al., 'Photo voltaic System Technology, European Hand Book',H S.,
Stephen and Associate, 1992.
4. James Larminie, Andrew Dicks,Fuel Cell Systems', John Wiley and Sons Ltd .

---

## Comprehensive Lecture Notes & Worked Problems

**Distributed Generation (DG)** deploys small-to-medium renewable and CHP power units (kW to tens of MW) directly on distribution feeders or at consumer premises — reducing transmission losses, improving energy resilience, and decarbonizing the grid, while introducing bidirectional power flows, voltage regulation challenges, and protection coordination conflicts.

---

### 1. Photovoltaic Systems & Fuel Cells (Syllabus Module I)

#### 1.1 Solar Resource & PV Single-Diode Equivalent Circuit

The **solar constant** outside Earth's atmosphere is \(G_{sc} = 1367\text{ W/m}^2\). At sea level under clear sky (**Standard Test Conditions, STC**: Air Mass **AM 1.5**, \(G = 1000\text{ W/m}^2\), cell temperature \(T = 25^\circ\text{C}\)), silicon PV cells directly convert photons (\(E = hc/\lambda \ge E_g \approx 1.12\text{ eV}\) for Si) into DC electricity.

**Single-Diode \(I\text{–}V\) Equation:**
$$I = I_{ph} - I_0\left[\exp\!\left(\frac{q(V + I R_s)}{n k T}\right) - 1\right] - \frac{V + I R_s}{R_{sh}}$$

where \(I_{ph}\) is photocurrent (\(\propto G\)), \(I_0\) is dark saturation current (strongly increases with \(T\)), \(R_s\) is series resistance (leads/bulk), and \(R_{sh}\) is shunt leakage resistance. Key performance figures:

$$\text{Fill Factor: } FF = \frac{V_{mp} I_{mp}}{V_{oc} I_{sc}}, \qquad \text{Efficiency: } \eta = \frac{P_{mp}}{G \cdot A_{\text{cell}}} = \frac{FF \cdot V_{oc} I_{sc}}{G \cdot A_{\text{cell}}}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 235" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="190" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">PV Cell Single-Diode Equivalent Circuit</text>
  <line x1="40" y1="68" x2="310" y2="68" stroke="currentColor" stroke-width="1.8"/>
  <line x1="40" y1="168" x2="310" y2="168" stroke="currentColor" stroke-width="1.8"/>
  <line x1="40" y1="68" x2="40" y2="168" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="40" cy="118" r="18" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <line x1="40" y1="130" x2="40" y2="106" stroke="#3b82f6" stroke-width="1.6"/>
  <polygon points="35,112 40,104 45,112" fill="#3b82f6"/>
  <text x="64" y="122" font-size="10.5" font-weight="600" fill="#3b82f6">I&#8346;&#8341;</text>
  <line x1="120" y1="68" x2="120" y2="168" stroke="currentColor" stroke-width="1.6"/>
  <polygon points="109,108 131,108 120,128" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.6"/>
  <line x1="109" y1="128" x2="131" y2="128" stroke="#10b981" stroke-width="1.8"/>
  <text x="137" y="122" font-size="10" fill="#10b981">D</text>
  <line x1="185" y1="68" x2="185" y2="95" stroke="currentColor" stroke-width="1.6"/>
  <rect x="176" y="95" width="18" height="44" fill="none" stroke="#f59e0b" stroke-width="1.6"/>
  <line x1="185" y1="139" x2="185" y2="168" stroke="currentColor" stroke-width="1.6"/>
  <text x="200" y="122" font-size="10" fill="#f59e0b">R&#8347;&#8341;</text>
  <rect x="234" y="59" width="44" height="18" fill="none" stroke="#ef4444" stroke-width="1.6"/>
  <text x="256" y="51" text-anchor="middle" font-size="10" fill="#ef4444">R&#8347;</text>
  <circle cx="310" cy="68" r="4" fill="currentColor"/>
  <circle cx="310" cy="168" r="4" fill="currentColor"/>
  <text x="322" y="72" font-size="11" fill="currentColor">+</text>
  <text x="322" y="172" font-size="11" fill="currentColor">-</text>
  <text x="325" y="122" font-size="11" font-weight="600" fill="currentColor">V</text>
  <text x="580" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">I–V and P–V Characteristics (STC)</text>
  <line x1="425" y1="182" x2="745" y2="182" stroke="currentColor" stroke-width="1.4"/>
  <line x1="425" y1="42" x2="425" y2="182" stroke="currentColor" stroke-width="1.4"/>
  <path d="M 425,68 L 620,69 C 655,70 676,82 690,120 L 705,182" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <path d="M 425,182 L 620,90 C 652,74 662,64 670,78 C 685,105 696,150 705,182" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="5 3"/>
  <line x1="654" y1="68" x2="654" y2="182" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3 2"/>
  <line x1="425" y1="78" x2="654" y2="78" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3 2"/>
  <circle cx="654" cy="78" r="5" fill="#10b981"/>
  <circle cx="654" cy="68" r="4" fill="#ef4444"/>
  <text x="415" y="72" text-anchor="end" font-size="9.5" fill="#3b82f6">I&#8347;&#8336;</text>
  <text x="705" y="196" text-anchor="middle" font-size="9.5" fill="currentColor">V&#8338;&#8336;</text>
  <text x="654" y="196" text-anchor="middle" font-size="9.5" fill="#10b981">V&#8344;&#8346;</text>
  <text x="646" y="56" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ef4444">MPP (P&#8344;&#8336;&#8339;)</text>
  <text x="515" y="58" font-size="10" fill="#3b82f6">I–V curve</text>
  <text x="520" y="128" font-size="10" fill="#ef4444">P–V curve</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Single-diode equivalent circuit of a solar cell (left) and I–V / P–V characteristic curves identifying the Maximum Power Point (right).</figcaption></figure>

- **PV Battery Charging &amp; Charge Regulators:** Prevents overcharging and deep discharge. *PWM regulators* tie array voltage to battery voltage (lower cost); **MPPT (Maximum Power Point Tracking)** DC–DC converters (Perturb &amp; Observe / Incremental Conductance) track \(V_{mp}\) continuously, boosting daily harvest by 15–30%.
- **PV Limitations:** Intermittency (diurnal/weather), low area density (~15–22% commercial efficiency), high upfront battery storage cost, dust/temperature derating (\(\sim -0.4\%/^\circ\text{C}\) for crystalline Si).

#### 1.2 Fuel Cells: Types & Polarization Losses

A **fuel cell** converts chemical energy of fuel (typically \(\text{H}_2\)) and oxidant (\(\text{O}_2\)) electrochemically to DC electricity without Carnot thermal limits: \(2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O} + \text{electricity} + \text{heat}\). Theoretical Nernst voltage at \(25^\circ\text{C}\) is \(E_{\text{rev}} = -\Delta G/(2F) \approx 1.229\text{ V}\) (HHV).

| Fuel Cell Type | Electrolyte | Temp (\(^\circ\text{C}\)) | Typical Efficiency | Application |
|---|---|---|---|---|
| **PEMFC** | Proton-exchange polymer membrane | 60–80 | 45–60% | EVs, portable/residential backup |
| **AFC** | Potassium hydroxide (KOH) | 60–90 | 55–60% | Spacecraft (Apollo/Shuttle) |
| **PAFC** | Liquid phosphoric acid | 180–200 | 40–45% (80% CHP) | Commercial buildings |
| **MCFC** | Molten lithium/potassium carbonate | 650 | 45–55% | Industrial baseload CHP |
| **SOFC** | Solid yttria-stabilized zirconia | 700–1000 | 50–65% | Utility DG / microgrids |

**Three Polarization Losses:**
1. **Activation loss** (slow electrode kinetics at low current density).
2. **Ohmic loss** (\(I R_{\text{int}}\) across electrolyte and interconnects — linear drop).
3. **Concentration / Mass-transport loss** (reactant depletion at high current density).

#### Worked Problem 1.1 — PV Cell Fill Factor, Efficiency & Fuel Cell Efficiency (Module I)

**Given:** (a) A \(12.5\text{ cm} \times 12.5\text{ cm}\) silicon solar cell under STC (\(G = 1000\text{ W/m}^2\)) delivers \(I_{sc} = 4.8\text{ A}\), \(V_{oc} = 0.62\text{ V}\), \(I_{mp} = 4.4\text{ A}\), \(V_{mp} = 0.50\text{ V}\). Compute \(P_{mp}\), \(FF\), and \(\eta\). (b) A PEM fuel cell has \(E_{\text{rev}} = 1.229\text{ V}\) (HHV) and operates at \(V_{\text{cell}} = 0.72\text{ V}\) under load due to activation (0.28 V), ohmic (0.16 V), and concentration (0.069 V) losses. Find its voltage efficiency.

**Step-by-Step:**
- **(a)** \(P_{mp} = 4.4 \times 0.50 = 2.200\text{ W}\).
  $$FF = \frac{2.200}{4.8 \times 0.62} = \frac{2.200}{2.976} = 0.7392 \;(73.9\%)$$
  $$A_{\text{cell}} = (0.125)^2 = 0.015625\text{ m}^2, \quad P_{\text{in}} = 1000 \times 0.015625 = 15.625\text{ W}$$
  $$\eta = \frac{2.200}{15.625} \times 100\% = 14.08\%$$
- **(b)** \(\eta_V = \dfrac{V_{\text{cell}}}{1.482\text{ V (thermoneutral HHV)}} \times 100\% = \dfrac{0.72}{1.482} \times 100\% = 48.58\%\) (relative to reversible Nernst \(1.229\text{ V}\): \(0.72/1.229 = 58.6\%\)).

**Answer:** (a) \(P_{mp} = 2.20\text{ W}\), \(FF = 0.739\), \(\eta = 14.08\%\); (b) fuel-cell HHV efficiency \(= 48.58\%\) (58.6% of reversible voltage).

---

### 2. Wind Turbines & Embedded Generation (Syllabus Module II)

#### 2.1 Wind Power, Statistics & Aerodynamics

Wind speeds typically follow a **Weibull distribution** \(f(v) = \frac{k}{c}(v/c)^{k-1}\exp[-(v/c)^k]\) (Rayleigh when \(k=2\)). Kinetic power crossing swept area \(A = \pi R^2\) is:

$$P_{\text{avail}} = \frac{1}{2}\rho A v^3, \qquad P_{\text{extracted}} = \frac{1}{2}\rho A v^3 C_p(\lambda, \beta), \qquad \lambda = \frac{\omega_r R}{v}$$

- **Betz Limit:** Theoretical maximum power coefficient \(C_{p,\max} = \dfrac{16}{27} \approx 0.593\). Modern 3-blade HAWTs reach \(C_p \approx 0.40\text{–}0.48\).
- **Rotor Types:** **HAWT** (high efficiency, dominant for utility power) vs **VAWT** (Darrieus/Savonius — omnidirectional, lower efficiency).
- **Blade Forces:** Axial **lift** \(F_L\) drives rotation; **drag** \(F_D\) creates thrust loading on the tower. **Braking systems:** aerodynamic pitch/stall feathering + mechanical disc brakes on high-speed shaft.
- **Wind-Driven Induction Generators (IG):** Self-robust **SCIG** (fixed speed, draws reactive power \(Q\), needs capacitor banks; represented by **power circle diagram** where negative slip \(s &lt; 0\) generates active power) vs **DFIG** (variable speed, ±30% slip, back-to-back converters handle only slip power) vs **PMSG** (full-scale converter, gearless direct drive).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="195" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Wind Turbine Power Curve (v&#8336;&#7522;, v&#7523;, v&#8336;&#8338;)</text>
  <line x1="45" y1="175" x2="355" y2="175" stroke="currentColor" stroke-width="1.4"/>
  <line x1="45" y1="42" x2="45" y2="175" stroke="currentColor" stroke-width="1.4"/>
  <polyline points="45,175 95,175" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M 95,175 Q 145,168 188,62" fill="none" stroke="#3b82f6" stroke-width="2.5"/>
  <line x1="188" y1="62" x2="300" y2="62" stroke="#10b981" stroke-width="2.6"/>
  <line x1="300" y1="62" x2="300" y2="175" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="95" y="190" text-anchor="middle" font-size="9.5" fill="currentColor">v&#8336;&#7522; (3 m/s)</text>
  <text x="188" y="190" text-anchor="middle" font-size="9.5" fill="#3b82f6">v&#7523; (12 m/s)</text>
  <text x="300" y="190" text-anchor="middle" font-size="9.5" fill="#ef4444">v&#8336;&#8338; (25 m/s)</text>
  <text x="244" y="54" text-anchor="middle" font-size="10" font-weight="600" fill="#10b981">P rated (Pitch limit)</text>
  <text x="128" y="114" font-size="9.5" fill="#3b82f6">&#8733; v&#179;</text>
  <text x="590" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Power Coefficient C&#8346;(&#955;) &amp; Betz Limit</text>
  <line x1="430" y1="175" x2="740" y2="175" stroke="currentColor" stroke-width="1.4"/>
  <line x1="430" y1="42" x2="430" y2="175" stroke="currentColor" stroke-width="1.4"/>
  <line x1="430" y1="62" x2="730" y2="62" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="5 3"/>
  <text x="678" y="55" font-size="9.5" font-weight="600" fill="#ef4444">Betz = 0.593</text>
  <path d="M 435,174 Q 470,120 535,84 Q 595,62 645,174" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="2.3"/>
  <path d="M 435,174 Q 455,148 475,144 Q 505,146 540,174" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="565" y="108" font-size="9.5" font-weight="600" fill="#8b5cf6">3-blade HAWT</text>
  <text x="488" y="138" font-size="9" fill="#f59e0b">Savonius</text>
  <text x="585" y="196" text-anchor="middle" font-size="9.5" fill="currentColor">Tip-Speed Ratio &#955; = &#969;R / v</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Typical pitch-regulated wind turbine power curve (left) and power coefficient Cₚ vs tip-speed ratio λ compared with the Betz limit (right).</figcaption></figure>

#### Worked Problem 2.1 — Wind Turbine Power & Betz Limit (Module II)

**Given:** A 3-blade HAWT has rotor diameter \(D = 40\text{ m}\), air density \(\rho = 1.225\text{ kg/m}^3\), wind speed \(v = 10\text{ m/s}\), and power coefficient \(C_p = 0.42\). Calculate swept area, available wind power, Betz maximum power, and mechanical shaft power.

**Step-by-Step Arithmetic:**
- \(A = \dfrac{\pi D^2}{4} = \dfrac{\pi (40)^2}{4} = 1{,}256.64\text{ m}^2\).
- \(P_{\text{avail}} = \frac{1}{2}(1.225)(1256.64)(10)^3 = 769.69\text{ kW}\).
- \(P_{\text{Betz}} = \frac{16}{27}(769.69) = 456.11\text{ kW}\).
- \(P_{\text{mech}} = 0.42 \times 769.69 = 323.27\text{ kW}\).

**Answer:** \(A = 1{,}256.6\text{ m}^2\), \(P_{\text{avail}} = 769.7\text{ kW}\), \(P_{\text{Betz}} = 456.1\text{ kW}\), \(P_{\text{mech}} = 323.3\text{ kW}\).

---

### 3. Isolated Generation & Hybrid Microgrids (Syllabus Module III)

Isolated (islanded/stand-alone) power systems supply remote villages, islands, and telecom towers without a main utility grid:
- **Wind–Diesel Systems:** Diesel generator sets grid voltage &amp; frequency; wind turbine offsets fuel burn. Because diesel engines suffer poor efficiency and carbon fouling below ~30–40% rated load, **dump loads**, battery storage, or **flywheels** stabilize minimum loading and allow temporary **diesel-off** operation at high wind speeds.
- **Permanent Magnet Alternators (PMAs):** Rotor houses NdFeB/ferrite magnets — zero rotor copper loss and no brush maintenance; steady-state equivalent circuit is \(E = V_t + I(R_s + jX_s)\) with \(E = k\phi\omega\).
- **Self-Excited Induction Generators (SEIG):** Squirrel-cage IM rotated above synchronous speed with a **delta/star capacitor bank** providing leading VARs for magnetization. Voltage builds up from residual rotor flux until the capacitor line \(V = I_m X_c\) intersects the machine's saturated magnetizing curve.
- **Integrated Wind–Solar Hybrid:** Complementary diurnal/seasonal profiles (solar peaks midday/summer; wind often stronger nights/monsoon) markedly shrink battery bank autonomy requirements.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="390" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Isolated Hybrid Wind–Solar–Diesel Microgrid Architecture</text>
  <rect x="24" y="42" width="104" height="44" rx="5" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="76" y="62" text-anchor="middle" font-size="10.5" font-weight="600" fill="#f59e0b">PV Array</text>
  <text x="76" y="77" text-anchor="middle" font-size="9" fill="currentColor">MPPT DC–DC</text>
  <rect x="24" y="128" width="104" height="44" rx="5" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
  <text x="76" y="148" text-anchor="middle" font-size="10.5" font-weight="600" fill="#10b981">Battery Bank</text>
  <text x="76" y="163" text-anchor="middle" font-size="9" fill="currentColor">Bi-dir Charge</text>
  <line x1="128" y1="64" x2="210" y2="64" stroke="#f59e0b" stroke-width="2"/>
  <line x1="128" y1="150" x2="210" y2="150" stroke="#10b981" stroke-width="2"/>
  <line x1="210" y1="42" x2="210" y2="178" stroke="#f59e0b" stroke-width="4"/>
  <text x="210" y="196" text-anchor="middle" font-size="10" font-weight="600" fill="#f59e0b">DC Bus</text>
  <line x1="210" y1="108" x2="275" y2="108" stroke="currentColor" stroke-width="1.8"/>
  <rect x="275" y="84" width="110" height="48" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="330" y="106" text-anchor="middle" font-size="10.5" font-weight="600" fill="#8b5cf6">Bi-dir Inverter</text>
  <text x="330" y="121" text-anchor="middle" font-size="9" fill="currentColor">DC &#8596; AC</text>
  <line x1="385" y1="108" x2="462" y2="108" stroke="currentColor" stroke-width="1.8"/>
  <line x1="462" y1="38" x2="462" y2="180" stroke="#3b82f6" stroke-width="4"/>
  <text x="462" y="198" text-anchor="middle" font-size="10" font-weight="600" fill="#3b82f6">AC Bus (415V, 50Hz)</text>
  <line x1="462" y1="62" x2="546" y2="62" stroke="#3b82f6" stroke-width="2"/>
  <rect x="546" y="40" width="112" height="42" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="602" y="59" text-anchor="middle" font-size="10.5" font-weight="600" fill="#3b82f6">Wind (SEIG)</text>
  <text x="602" y="73" text-anchor="middle" font-size="9" fill="currentColor">+ Cap Bank</text>
  <line x1="462" y1="112" x2="546" y2="112" stroke="#ef4444" stroke-width="2"/>
  <rect x="546" y="92" width="112" height="42" rx="5" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.6"/>
  <text x="602" y="111" text-anchor="middle" font-size="10.5" font-weight="600" fill="#ef4444">Diesel Gen</text>
  <text x="602" y="125" text-anchor="middle" font-size="9" fill="currentColor">(Grid-Forming)</text>
  <line x1="462" y1="160" x2="546" y2="160" stroke="currentColor" stroke-width="2"/>
  <rect x="546" y="142" width="112" height="40" rx="5" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="1.4"/>
  <text x="602" y="160" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">Local AC Load</text>
  <text x="602" y="174" text-anchor="middle" font-size="9" fill="currentColor">+ Dump Load</text>
  <rect x="680" y="92" width="76" height="42" rx="5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 2"/>
  <text x="718" y="111" text-anchor="middle" font-size="9" fill="currentColor">SCADA /</text>
  <text x="718" y="124" text-anchor="middle" font-size="9" fill="currentColor">EMS</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Isolated hybrid Wind–Solar–Diesel microgrid linking DC-coupled PV/storage to an AC-coupled SEIG wind turbine, backup diesel generator, and dump load.</figcaption></figure>

#### Worked Problem 3.1 — Wind–Diesel Fuel Savings Calculation (Module III)

**Given:** A remote island consumes \(1{,}200\text{ MWh/year}\). Pure diesel generation burns \(0.28\text{ L/kWh}\) at ₹95/L. Adding a wind–battery hybrid supplies **45%** of annual energy, allowing the remaining diesel portion to run at optimal \(0.26\text{ L/kWh}\). Compute annual fuel saved (L) and cost savings (₹ lakh).

**Step-by-Step:**
- Pure diesel fuel: \(1{,}200{,}000 \times 0.28 = 336{,}000\text{ L/yr}\).
- Hybrid diesel energy: \(0.55 \times 1{,}200{,}000 = 660{,}000\text{ kWh/yr}\); fuel: \(660{,}000 \times 0.26 = 171{,}600\text{ L/yr}\).
- Fuel saved: \(336{,}000 - 171{,}600 = 164{,}400\text{ L/yr}\) (**48.9% reduction**).
- Cost saved: \(164{,}400 \times 95 = ₹1{,}56{,}18{,}000 = ₹156.18\text{ lakh/yr}\).

**Answer:** **164,400 L/year** saved, yielding **₹1.56 crore/year** in fuel savings.

---

### 4. Micro-Hydel, Geothermal, Tidal, OTEC & Biofuels (Syllabus Module IV)

#### 4.1 Micro-Hydel Electric Systems

Typically run-of-river plants (\(&lt;100\text{ kW}\); mini up to 2 MW; small up to 25 MW) requiring no large reservoir:

$$P_{\text{elec}} = \rho\,g\,Q\,H_{\text{net}}\,\eta_t\,\eta_g \qquad (\text{W}), \qquad H_{\text{net}} = H_{\text{gross}} - h_{\text{friction}}$$

**Part-Flow Turbine Efficiency:** **Pelton** (high head, flat curve) and **Crossflow / Banki** retain high efficiency down to 20–30% flow, whereas **Francis** drops steeply below 50% flow. Isolated micro-hydel plants typically govern frequency via an **Electronic Load Controller (ELC)** diverting excess power to ballast water heaters (faster and cheaper than hydraulic governor valves).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="195" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Run-of-River Micro-Hydel Scheme Layout</text>
  <polygon points="35,58 95,58 105,82 35,82" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="65" y="50" text-anchor="middle" font-size="9.5" fill="#3b82f6">Weir / Intake</text>
  <line x1="100" y1="68" x2="155" y2="68" stroke="#3b82f6" stroke-width="4"/>
  <rect x="155" y="52" width="46" height="30" rx="3" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="178" y="45" text-anchor="middle" font-size="9.5" fill="currentColor">Forebay</text>
  <line x1="196" y1="78" x2="275" y2="152" stroke="#10b981" stroke-width="6"/>
  <text x="218" y="128" font-size="9.5" font-weight="600" fill="#10b981">Penstock</text>
  <rect x="272" y="138" width="76" height="42" rx="4" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="310" y="157" text-anchor="middle" font-size="9.5" font-weight="600" fill="#8b5cf6">Turbine +</text>
  <text x="310" y="170" text-anchor="middle" font-size="9" fill="currentColor">Gen / ELC</text>
  <line x1="348" y1="168" x2="386" y2="168" stroke="#3b82f6" stroke-width="3.5"/>
  <text x="366" y="183" text-anchor="middle" font-size="9" fill="#3b82f6">Tailrace</text>
  <line x1="25" y1="68" x2="25" y2="168" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="3 2"/>
  <text x="32" y="122" font-size="9" fill="#ef4444">H</text>
  <text x="580" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Turbine Part-Flow Efficiency Curves</text>
  <line x1="430" y1="175" x2="740" y2="175" stroke="currentColor" stroke-width="1.4"/>
  <line x1="430" y1="42" x2="430" y2="175" stroke="currentColor" stroke-width="1.4"/>
  <path d="M 455,105 Q 505,54 720,62" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <path d="M 455,120 Q 520,76 720,86" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <path d="M 470,170 Q 560,72 645,56 Q 695,62 720,96" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="5 3"/>
  <text x="678" y="54" font-size="9.5" fill="#3b82f6">Pelton</text>
  <text x="688" y="81" font-size="9.5" fill="#10b981">Crossflow</text>
  <text x="598" y="138" font-size="9.5" fill="#ef4444">Francis</text>
  <text x="585" y="196" text-anchor="middle" font-size="9.5" fill="currentColor">Fraction of Rated Flow (Q / Q&#7523;)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: Run-of-river micro-hydel layout (left) and part-flow efficiency characteristics showing superior turndown of Pelton and Crossflow turbines (right).</figcaption></figure>

#### 4.2 Geothermal, Tidal, OTEC & Biofuels

- **Geothermal:** Taps Earth's internal heat via dry-steam, flash-steam, or binary-cycle Rankine plants (high capacity factor &gt;85%).
- **Tidal Power:** Barrage (head \(\propto \frac{1}{2}\rho g A R^2\) per tide cycle) or tidal-stream underwater turbines.
- **OTEC (Ocean Thermal Energy Conversion):** Exploits \(\Delta T \approx 20^\circ\text{C}\) between warm surface (\(\sim 28^\circ\text{C}\)) and deep cold water (\(\sim 5^\circ\text{C}\)) — Carnot limit \(\eta_{\text{Carnot}} = 1 - T_C/T_H \approx 7.6\%\) (net practical ~2–3%).
- **Biofuels Classification &amp; Conversion:** *Solid* (wood pellets, bagasse — combustion/gasification), *Liquid* (bioethanol via fermentation, biodiesel via transesterification), *Gaseous* (biogas \(\text{CH}_4/\text{CO}_2\) via anaerobic digestion; syngas via pyrolysis/gasification).

#### Worked Problem 4.1 — Micro-Hydel Power & OTEC Carnot Limit (Module IV)

**Given:** (a) A micro-hydel site has flow \(Q = 0.40\text{ m}^3/\text{s}\), net head \(H_{\text{net}} = 25\text{ m}\), turbine efficiency \(82\%\), generator efficiency \(92\%\). Compute electrical output and annual energy at 70% capacity factor. (b) An OTEC plant operates between \(28^\circ\text{C}\) and \(5^\circ\text{C}\). Find the Carnot efficiency.

**Step-by-Step:**
- **(a)** \(P_{\text{elec}} = 1000 \times 9.81 \times 0.40 \times 25 \times 0.82 \times 0.92 = 74{,}006\text{ W} = 74.01\text{ kW}\).
  $$\text{Annual Energy} = 74.01 \times 8760 \times 0.70 = 453.81\text{ MWh/yr}$$
- **(b)** Convert to Kelvin: \(T_H = 301.15\text{ K},\; T_C = 278.15\text{ K}\):
  $$\eta_{\text{Carnot}} = \left(1 - \frac{278.15}{301.15}\right) \times 100\% = 7.64\%$$

**Answer:** (a) **74.01 kW** (**453.8 MWh/year**); (b) OTEC Carnot efficiency = **7.64%**.

---

### 5. Power Quality, Operating Conflicts & LV Grid Integration (Syllabus Module V)

#### 5.1 Power Quality Issues & Interconnection Conflicts

- **Sustained Interruptions:** Outages exceeding 1 minute (IEEE 1159).
- **Voltage Sags (Dips):** 10–90% RMS voltage drop lasting 0.5 cycles to 1 minute (faults, large motor starts).
- **Harmonics:** Non-linear inverters inject odd harmonics (5th, 7th, 11th); IEEE 519 limits \(\text{THD}_I = \dfrac{\sqrt{\sum_{h=2}^\infty I_h^2}}{I_1} \times 100\%\).
- **Voltage Regulation / Rise:** Real/reactive power injected by a DG raises end-of-feeder voltage approximately by:
  $$\Delta V \approx \frac{R\,P_{\text{DG}} + X\,Q_{\text{DG}}}{V_{\text{nom}}}$$
- **Operating Conflicts:**
  1. **Protection Blinding:** DG contributes fault current downstream, *reducing* current seen by the substation feeder relay.
  2. **Sympathetic (False) Tripping:** DG feeds reverse fault current into an *adjacent* faulted feeder, falsely tripping its healthy feeder breaker.
  3. **Reclosing Conflicts:** Unsynchronized DG keeps a temporary fault arc alive or recloses out of phase with the utility.
  4. **Unintentional Islanding:** DG continues energizing an isolated feeder section (life-safety hazard for linemen!). Mitigated via passive (RoCoF, over/under frequency/voltage) and active (slip-mode frequency shift, impedance jump) anti-islanding per **IEEE 1547**.
  5. **Ferroresonance:** Nonlinear transformer core inductance resonates with feeder capacitance during single-phase switching under light load, causing severe overvoltages.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="190" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Parallel DG P–f &amp; Q–V Droop Curves</text>
  <line x1="45" y1="168" x2="345" y2="168" stroke="currentColor" stroke-width="1.4"/>
  <line x1="45" y1="44" x2="45" y2="168" stroke="currentColor" stroke-width="1.4"/>
  <line x1="45" y1="112" x2="335" y2="112" stroke="#10b981" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="45" y1="58" x2="295" y2="152" stroke="#3b82f6" stroke-width="2.3"/>
  <line x1="45" y1="58" x2="188" y2="152" stroke="#ef4444" stroke-width="2.3"/>
  <text x="190" y="106" text-anchor="middle" font-size="9.5" fill="#10b981">f&#8347;&#7527;&#8347; = 48.38 Hz</text>
  <text x="275" y="130" font-size="9.5" font-weight="600" fill="#3b82f6">DG1 (4%)</text>
  <text x="115" y="142" font-size="9.5" font-weight="600" fill="#ef4444">DG2 (5%)</text>
  <text x="36" y="62" text-anchor="end" font-size="9.5" fill="currentColor">50Hz</text>
  <text x="195" y="190" text-anchor="middle" font-size="9.5" fill="currentColor">Active Power P (kW) [P&#8321; = 405, P&#8322; = 195 kW]</text>
  <line x1="395" y1="15" x2="395" y2="205" stroke="currentColor" stroke-width="1" opacity="0.25" stroke-dasharray="4 4"/>
  <text x="585" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">LV Feeder Voltage Rise with DG</text>
  <line x1="435" y1="168" x2="745" y2="168" stroke="currentColor" stroke-width="1.4"/>
  <line x1="435" y1="44" x2="435" y2="168" stroke="currentColor" stroke-width="1.4"/>
  <line x1="435" y1="62" x2="735" y2="62" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="435" y1="108" x2="735" y2="108" stroke="currentColor" stroke-width="1" opacity="0.4"/>
  <line x1="435" y1="146" x2="735" y2="146" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="4 3"/>
  <polyline points="435,108 585,126 725,138" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <polyline points="435,108 585,84 725,52" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
  <polyline points="435,108 585,95 725,78" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <text x="720" y="45" text-anchor="end" font-size="9" fill="#f59e0b">Unity PF (+8.7%)</text>
  <text x="720" y="92" text-anchor="end" font-size="9" fill="#10b981">Q-absorb (+5.2%)</text>
  <text x="720" y="132" text-anchor="end" font-size="9" fill="#3b82f6">No DG (load drop)</text>
  <text x="585" y="190" text-anchor="middle" font-size="9.5" fill="currentColor">Distance Along LV Feeder (Substation &#8594; End)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Droop-based proportional load sharing between parallel DGs (left) and LV feeder voltage profile showing overvoltage mitigation via inductive Q absorption (right).</figcaption></figure>

#### Worked Problem 5.1 — LV Feeder Voltage Rise & Harmonic THD (Module V)

**Given:** (a) A 3-phase 415 V (L–L) LV feeder has \(R = 0.15\,\Omega\), \(X = 0.10\,\Omega\). A 100 kW DG injects power at unity PF (\(Q = 0\)), and then absorbs \(Q = -60\text{ kVAR}\) (inductive). Calculate percentage voltage rise in both cases. (b) An inverter outputs \(I_1 = 100\text{ A}\), \(I_5 = 18\text{ A}\), \(I_7 = 12\text{ A}\), \(I_{11} = 6\text{ A}\). Find \(\text{THD}_I\).

**Step-by-Step Arithmetic:**
- **(a)** \(\%\Delta V \approx \dfrac{R P + X Q}{V_{LL}^2}\times 100\%\):
  - Unity PF (\(Q=0\)): \(\dfrac{0.15(100\times 10^3)}{415^2}\times 100\% = 8.71\%\) (**36.1 V L–L** — exceeds ±6% limit!).
  - Absorbing \(60\text{ kVAR}\) (\(Q = -60\text{ kVAR}\)): \(\dfrac{15000 - 6000}{172225}\times 100\% = 5.23\%\) (now within ±6%!).
- **(b)** \(\text{THD}_I = \dfrac{\sqrt{18^2 + 12^2 + 6^2}}{100}\times 100\% = \sqrt{324 + 144 + 36} = \sqrt{504} = 22.45\%\).

**Answer:** (a) Voltage rise drops from **8.71%** to **5.23%** by absorbing 60 kVAR; (b) **\(\text{THD}_I = 22.45\%\)**.

#### Worked Problem 5.2 — Parallel DG Frequency-Droop Load Sharing (Module V)

**Given:** Two microgrid DGs operate in parallel sharing a 600 kW load: DG1 rated 500 kW with 4% droop (\(50 \to 48\text{ Hz}\)); DG2 rated 300 kW with 5% droop (\(50 \to 47.5\text{ Hz}\)). No-load frequency \(f_0 = 50\text{ Hz}\). Find \(P_1\), \(P_2\), and operating frequency \(f\).

**Step-by-Step:**
- \(f = 50 - \dfrac{2.0}{500}P_1 = 50 - 0.004 P_1\)
- \(f = 50 - \dfrac{2.5}{300}P_2 = 50 - \dfrac{P_2}{120}\)
- Equating frequency drops: \(0.004 P_1 = P_2/120 \implies P_2 = 0.48 P_1\).
- Using \(P_1 + P_2 = 600\text{ kW}\): \(1.48 P_1 = 600 \implies P_1 = 405.41\text{ kW}\), \(P_2 = 194.59\text{ kW}\).
- System frequency: \(f = 50 - 0.004(405.41) = 48.378\text{ Hz}\).

**Answer:** \(P_1 = 405.41\text{ kW}\), \(P_2 = 194.59\text{ kW}\), \(f = 48.38\text{ Hz}\).

---

## Practice Problems

1. **(Module I)** A PV module rated \(300\text{ W}_p\) supplies a \(12\text{ V}\) DC load requiring \(1.8\text{ kWh/day}\). With 2 days of autonomy, battery depth-of-discharge (DoD) of 60%, and system efficiency 90%, calculate required battery bank capacity (in Ah).  
   *Answer:* \(\dfrac{1800 \times 2}{12 \times 0.6 \times 0.9} = \mathbf{555.6\text{ Ah}}\) (select 600 Ah at 12 V).
2. **(Module II)** If wind speed doubles from \(6\text{ m/s}\) to \(12\text{ m/s}\) (below rated speed), by what factor does available wind power increase?  
   *Answer:* **\(8\times\)** (since \(P \propto v^3\)).
3. **(Module III)** Why does an **SEIG** fail to build up voltage if connected to a heavy resistive load during start-up?  
   *Answer:* Heavy resistive load shunts away the lagging excitation current needed from the capacitor bank, collapsing terminal voltage below the saturation knee.
4. **(Module IV)** A micro-hydel plant has gross head \(30\text{ m}\), penstock head loss \(3\text{ m}\), flow \(0.25\text{ m}^3/\text{s}\), and overall efficiency 75%. Find output power in kW.  
   *Answer:* \(1000 \times 9.81 \times 0.25 \times 27 \times 0.75 / 1000 = \mathbf{49.66\text{ kW}}\).
5. **(Module V)** State two primary safety/operational hazards caused by **unintentional islanding** of distributed generators.  
   *Answer:* (1) Electrocution hazard to line crews assuming the isolated line is de-energized; (2) out-of-phase auto-reclosing causing severe mechanical torque spikes and transformer/equipment damage.
