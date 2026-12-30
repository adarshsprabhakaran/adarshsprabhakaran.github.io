---
title: "EE 010 606 L06 — Renewable Energy Resources"
linkTitle: "Renewable Energy Resources"
weight: 110
description: "MGU B.Tech EE (2010 Scheme) · Semester 6 · EE 010 606 L06 — Renewable Energy Resources (4 credits)."
tags: ["B.Tech EE", "Semester 6", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 606 L06`
- **Semester:** Semester 6
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hours tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 62–63)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

Objective
- To understand the importance, scope, potential, theory and applications of
non conventional energy sources

### Module I — (10 hours)

Energy scenario in India, Environmental aspects of Electrical Energy Generation , Energy for
sustainable development, Renewable Energy sources-Advantages and limitations.
Renewable Hydro –Power Equation-Small, Mini and Micro hydro power-Types of turbines
and generators

### Module II — (11 hours)

Solar energy – Introduction to solar energy: solar radiation, availability, measurement and
estimation.
Solar Thermal systems- Solar collectors(fundamentals only)- Applications -Solar heating
system, Air conditioning and Refrigeration system ,Pumping system, solar cooker, Solar
Furnace, Solar Greenhouse -Design of solar water heater

### Module III — (11 hours)

Solar photovoltaic systems- Photovoltaic conversion- Solar Cell, module, Panel and Array
Solar cell- materials-characteristics- efficiency-Battery back up-PV system classification-
Design of stand-alone PV system.

### Module IV — (13 hours)

Wind energy –-Introduction – Basic principles of wind energy extraction – wind data and
energy estimation – site selection – Basic components of wind energy conversion system –
Modes of wind power generation.-Applications
Fuel cells –characteristics-types and applications

### Module V — (15 hours)

Biomass Energy - Resources - Biofuels- Biomass conversion process-applications
Tidal power-Energy estimation-site selection-Types-Important components of a tidal
power plants- Wave energy- characteristics-energy and power from the waves, wave energy
conversion devices
Geothermal energy – resources - estimation of geothermal power - geo thermal energy
conversion - Applications

## Text Books

1. D.P.Kothari, K.C.Singal, Rakesh Ranjan, Renewable Energy Sources and Emerging
Technologies, Prentice Hall of India, New Delhi, 2009
2. B.H. Khan, Non-Conventional Energy Resources, 2nd ,Tata McGraw Hill, New Delhi,
2010
3. Chetan Singh Solanki, Renewable Energy Technologies, Prentice Hall of India, New
Delhi, 2009

## References

1. Godfrey Boyle, Renewable Energy, Oxford
2. Tasneem Abbasi, S.A.Abbasi, Renewable Energy Sources, Prentice Hall of India,
New Delhi, 2010
3. Siraj Ahmed, Wind Energy- Theory and Practice, Prentice Hall of India, New Delhi,
2010

## Notes & Resources

### Module I: Energy Scenario, Sustainability & Small Hydro Power

#### 1.1 Energy Scenario in India & Sustainable Development

India is one of the fastest-growing electricity markets globally. Historically dominated by coal-fired thermal generation (base load), India's installed capacity mix has pivoted rapidly toward **solar PV**, **onshore/offshore wind**, **small/large hydro**, and **biomass** under Ministry of New and Renewable Energy (MNRE) and CEA decarbonization targets (targeting 500 GW of non-fossil capacity by 2030).

**Key sustainability indicators:**
- **Energy Intensity:** Primary energy consumed per unit of GDP (\(\mathrm{MJ}/\mathrm{INR}\)).
- **Per-Capita Electricity Consumption:** India's remains below the global average, driving sustained capacity expansion.
- **Environmental Aspects of Conventional Generation:**
  - *Thermal (coal/oil/gas):* \(\mathrm{CO_2}\) (greenhouse warming), \(\mathrm{SO_x}/\mathrm{NO_x}\) (acid rain, smog), particulate matter (\(\mathrm{PM}_{2.5}/\mathrm{PM}_{10}\)), fly ash, thermal pollution of rivers.
  - *Large Hydro:* Submergence of forests/biodiversity, population displacement, methane emissions from decaying biomass in tropical reservoirs.
  - *Nuclear:* Long-lived radioactive waste disposal, decommissioning liability, cooling-water stress.

**Renewable Energy — Advantages vs. Limitations:**

| Resource | Major Advantages | Key Limitations |
| :--- | :--- | :--- |
| Solar PV / Thermal | Modular, silent, zero fuel cost, abundant in India (~4–6 \(\mathrm{kWh/m^2/day}\)) | Diurnal/cloud intermittency, low areal power density, storage cost |
| Wind | Low LCOE, rapid deployment, dual land use (agriculture) | Site-specific, stochastic variability, noise/visual/avian impacts |
| Small/Micro Hydro | High capacity factor, dispatchable, long asset life (30–50 yrs) | Seasonal river flow, civil/environmental site constraints |
| Biomass / Biogas | Dispatchable, waste-to-energy, rural employment | Supply-chain logistics, feedstock moisture, \(\mathrm{NO_x}\)/particulate control |
| Tidal / Wave | Tidal is astronomically predictable | High capital cost, corrosive marine environment, niche coastal sites |
| Geothermal | Continuous 24×7 baseload power | Location-locked near tectonic/hot-spot belts, drilling risk |

#### 1.2 Renewable Hydro Power (Small, Mini & Micro Hydro)

The hydraulic power equation relates net head \(H\) (\(\mathrm{m}\)) and discharge \(Q\) (\(\mathrm{m^3/s}\)) to electrical output power \(P\):
$$P = \rho g Q H \eta_{\text{overall}} = 9.81 \, Q H \eta_{\text{overall}}\quad (\text{kW})$$
where \(\rho = 1000\ \mathrm{kg/m^3}\), \(g = 9.81\ \mathrm{m/s^2}\), and \(\eta_{\text{overall}} = \eta_t \eta_g \eta_{\text{tr}}\) (turbine × generator × gearbox/transformer efficiency).

**CEA / MNRE India Classification (by Installed Capacity):**

| Category | Station Capacity | Typical Head / Use |
| :--- | :--- | :--- |
| Pico Hydro | \(\le 5\ \mathrm{kW}\) | Remote homes, off-grid villages |
| Micro Hydro | \(5\ \mathrm{kW} - 100\ \mathrm{kW}\) | Isolated rural microgrids |
| Mini Hydro | \(101\ \mathrm{kW} - 2\ \mathrm{MW}\) | Local feeder/community supply |
| Small Hydro (SHP) | \(2\ \mathrm{MW} - 25\ \mathrm{MW}\) | Grid-connected run-of-river / canal-drop plants |

**Turbine Selection (by Specific Speed \(N_s = N\sqrt{P}/H^{5/4}\)):**
- **Pelton (Impulse):** High head (\(H > 100\ \mathrm{m}\)), low flow; \(N_s \approx 10\text{–}35\).
- **Cross-flow / Banki / Turgo (Impulse):** Medium head, flat efficiency curve at part load.
- **Francis (Reaction):** Medium head (\(20\text{–}300\ \mathrm{m}\)), moderate flow; \(N_s \approx 60\text{–}300\).
- **Kaplan / Bulb / Tubular (Reaction):** Low head (\(H < 30\ \mathrm{m}\)), high flow; \(N_s \approx 300\text{–}1000\).

**Generators:**
- **Synchronous generators** (with AVR and governor): Stand-alone or grid-connected; can supply/absorb reactive power.
- **Induction generators (IG):** Rugged, brushless, low cost; used in grid-tied SHP (or self-excited with capacitor banks for isolated micro-hydro with an electronic load controller, ELC).

#### 1.3 Worked Numerical — Module I (Micro-Hydro Sizing)

**Problem:** A run-of-river micro-hydro site has a gross head of \(36\ \mathrm{m}\), penstock head loss of \(3.5\ \mathrm{m}\), design flow rate \(Q = 0.28\ \mathrm{m^3/s}\), turbine efficiency \(\eta_t = 0.84\), gearbox efficiency \(\eta_{\text{gb}} = 0.96\), and generator efficiency \(\eta_g = 0.91\). Find: (a) net head, (b) electrical output power, and (c) annual energy generation if capacity factor is \(0.65\).

**Solution:**
- **(a) Net head:** \(H_{\text{net}} = 36 - 3.5 = 32.5\ \mathrm{m}\).
- **(b) Overall efficiency:** \(\eta = 0.84 \times 0.96 \times 0.91 = 0.7338\).
  $$P = 9.81 \times 0.28 \times 32.5 \times 0.7338 = 65.51\ \mathrm{kW}$$
- **(c) Annual energy:**
  $$E_{\text{annual}} = 65.51 \times 8760 \times 0.65 = 3.730 \times 10^5\ \mathrm{kWh} \approx 373.0\ \mathrm{MWh/yr}$$

---

### Module II: Solar Radiation Geometry & Solar Thermal Systems

#### 2.1 Solar Radiation, Angles & Measurement

- **Solar Constant (\(G_{sc}\)):** Extraterrestrial irradiance on a surface normal to sunlight at mean Earth–Sun distance: \(G_{sc} \approx 1367\ \mathrm{W/m^2}\).
- **Extraterrestrial irradiance on day \(n\) (\(n = 1\text{–}365\)):**
  $$G_{on} = G_{sc}\left[1 + 0.033\cos\!\left(\frac{360n}{365}\right)\right]$$
- **Solar Declination (\(\delta\)):**
  $$\delta = 23.45^\circ \sin\!\left[\frac{360}{365}(284 + n)\right]$$
- **Hour angle (\(\omega\)):** \(\omega = 15^\circ(\text{ST} - 12)\), where ST is solar time in hours (negative in morning, positive in afternoon).
- **Zenith angle (\(\theta_z\)) on a horizontal surface** at latitude \(\phi\):
  $$\cos\theta_z = \sin\phi\sin\delta + \cos\phi\cos\delta\cos\omega$$
- **Sunset hour angle (\(\omega_s\)) and Day length (\(N_d\)):**
  $$\omega_s = \cos^{-1}(-\tan\phi\tan\delta), \qquad N_d = \frac{2\omega_s}{15^\circ}\ \text{(hours)}$$
- **Components of solar radiation:** Global = Beam (Direct) + Diffuse: \(G_T = G_b + G_d\).
- **Air Mass (AM):** \(\mathrm{AM} = 1/\cos\theta_z\). Standard Test Condition (STC) uses **AM 1.5**, \(1000\ \mathrm{W/m^2}\), \(25^\circ\mathrm{C}\).
- **Instruments:**
  - *Pyranometer:* Measures **global** (beam + diffuse) horizontal irradiance (with shadow ring, measures diffuse only).
  - *Pyrheliometer:* Collimated tube tracking the Sun; measures **direct normal irradiance (DNI)**.
  - *Campbell-Stokes Sunshine Recorder:* Burns trace on card to record bright sunshine hours \(n_s\).
- **Ångström–Prescott Estimation:**
  $$\frac{\bar{H}}{\bar{H}_0} = a + b\left(\frac{\bar{n}_s}{\bar{N}_d}\right)$$
  where \(a, b\) are empirical site constants.

#### 2.2 Solar Thermal Collectors & Applications

| Collector Type | Concentration Ratio \(C\) | Typical Temperature | Use |
| :--- | :--- | :--- | :--- |
| Flat-Plate Collector (FPC) | \(1\) | \(40\text{–}90^\circ\mathrm{C}\) | Domestic water/space heating |
| Evacuated Tube Collector (ETC) | \(1\) | \(60\text{–}130^\circ\mathrm{C}\) | Cold-climate hot water, process heat |
| Parabolic Trough Collector (PTC) | \(15\text{–}45\) | \(200\text{–}400^\circ\mathrm{C}\) | Solar thermal steam power (CSP) |
| Parabolic Dish / Power Tower | \(300\text{–}2000\) | \(600\text{–}1200^\circ\mathrm{C}\) | Solar furnace, central receiver CSP |

**Hottel–Whillier–Bliss useful heat gain equation:**
$$Q_u = A_c F_R\left[G_T(\tau\alpha) - U_L(T_{in} - T_a)\right]$$
Collector efficiency \(\eta_c = Q_u / (A_c G_T) = F_R(\tau\alpha) - F_R U_L\dfrac{T_{in} - T_a}{G_T}\).

**Key Solar Thermal Applications:**
- *Solar Water Heating:* Thermosyphon (natural circulation) for domestic units; forced-circulation (pump + controller) for commercial/industrial systems.
- *Solar Air Conditioning & Refrigeration:* Vapor-absorption chillers (\(\mathrm{LiBr\text{–}H_2O}\) for AC down to \(5^\circ\mathrm{C}\); \(\mathrm{NH_3\text{–}H_2O}\) for refrigeration below \(0^\circ\mathrm{C}\)).
- *Solar Pumping:* Organic Rankine Cycle (low-boiling working fluid) or direct PV-driven brushless DC/AC pump.
- *Solar Cooker:* Insulated box-type (glazing + reflector, ~\(100\text{–}140^\circ\mathrm{C}\)) or parabolic dish (~250°C+).
- *Solar Furnace:* High-concentration parabolic mirrors generating >\(2500^\circ\mathrm{C}\) for clean metallurgical testing.
- *Solar Greenhouse:* Transparent enclosure trapping long-wave IR radiation to maintain crop microclimate.

#### 2.3 Worked Numerical — Module II (Solar Angles & Solar Water Heater Design)

**Problem:** (1) Compute solar declination \(\delta\), sunset hour angle \(\omega_s\), and day length \(N_d\) at Kochi (\(\phi = 10^\circ\ \mathrm{N}\)) on June 21 (\(n = 172\)).
(2) Design the required collector area for a solar water heater heating \(m = 200\ \mathrm{L/day}\) of water from \(25^\circ\mathrm{C}\) to \(60^\circ\mathrm{C}\) (\(c_p = 4186\ \mathrm{J/(kg\cdot K)}\)) at a site receiving \(H_T = 5.2\ \mathrm{kWh/(m^2\cdot day)}\) with average collector efficiency \(\eta_c = 45\%\).

**Solution:**
1. **Solar geometry:**
   $$\delta = 23.45^\circ \sin\!\left[\frac{360}{365}(284 + 172)\right] = 23.45^\circ \sin(449.75^\circ) \approx +23.45^\circ$$
   $$\omega_s = \cos^{-1}(-\tan 10^\circ \tan 23.45^\circ) = \cos^{-1}(-0.07647) = 94.39^\circ$$
   $$N_d = \frac{2 \times 94.39^\circ}{15^\circ} = 12.59\ \mathrm{hours}$$
2. **Solar water heater collector area:**
   $$Q_{\text{req}} = m c_p \Delta T = 200 \times 4186 \times (60 - 25) = 29.302\ \mathrm{MJ/day} = \frac{29.302}{3.6} = 8.14\ \mathrm{kWh/day}$$
   $$A_c = \frac{Q_{\text{req}}}{\eta_c \cdot H_T} = \frac{8.14}{0.45 \times 5.2} = 3.48\ \mathrm{m^2}$$
   Adopt **two** standard \(2\ \mathrm{m^2}\) flat-plate collectors (total \(4.0\ \mathrm{m^2}\)) tilted at \(\beta \approx \phi + (10^\circ\text{–}15^\circ) \approx 20^\circ\text{–}25^\circ\) facing South.

---

### Module III: Solar Photovoltaic (PV) Systems

#### 3.1 Photovoltaic Conversion, Hierarchy & Equivalent Circuit

A **solar cell** is a large-area p–n junction diode where incident photons with energy \(h\nu \ge E_g\) generate electron–hole pairs separated by the built-in electric field, producing DC current.
- **Cell** (~0.5–0.65 V) → **Module** (36/60/72 cells in series) → **Panel** (mechanically framed group) → **Array** (series-parallel strings for desired voltage and current).

**Single-diode equivalent model equation:**
$$I = I_{ph} - I_0\left[\exp\!\left(\frac{q(V + I R_s)}{n_d k T}\right) - 1\right] - \frac{V + I R_s}{R_{sh}}$$
Key parameters:
- **Short-circuit current (\(I_{sc}\)):** Scales nearly **linearly** with irradiance \(G\).
- **Open-circuit voltage (\(V_{oc}\)):** Depends logarithmically on \(G\) and **decreases** with rising temperature (typically \(-2.0\text{ to }-2.3\ \mathrm{mV/^\circ C}\) per Si cell).
- **Fill Factor (FF):**
  $$FF = \frac{P_m}{V_{oc} I_{sc}} = \frac{V_m I_m}{V_{oc} I_{sc}}$$
- **Conversion Efficiency (\(\eta\)):**
  $$\eta = \frac{P_m}{G \cdot A} = \frac{V_{oc} I_{sc} \cdot FF}{G \cdot A}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 280" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: Single-diode equivalent circuit -->
  <text x="165" y="24" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">PV Single-Diode Equivalent Model</text>
  <!-- Current source Iph -->
  <line x1="45" y1="68" x2="290" y2="68" stroke="currentColor" stroke-width="1.5"/>
  <line x1="45" y1="210" x2="290" y2="210" stroke="currentColor" stroke-width="1.5"/>
  <line x1="45" y1="68" x2="45" y2="118" stroke="currentColor" stroke-width="1.5"/>
  <line x1="45" y1="160" x2="45" y2="210" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="45" cy="139" r="21" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.6"/>
  <line x1="45" y1="152" x2="45" y2="128" stroke="#f59e0b" stroke-width="1.6"/>
  <polygon points="45,123 40,132 50,132" fill="#f59e0b"/>
  <text x="19" y="143" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">Iph</text>

  <!-- Diode -->
  <line x1="115" y1="68" x2="115" y2="124" stroke="currentColor" stroke-width="1.5"/>
  <line x1="115" y1="154" x2="115" y2="210" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="101,124 129,124 115,150" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.5"/>
  <line x1="101" y1="152" x2="129" y2="152" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="139" y="142" fill="#3b82f6" font-size="10.5" font-weight="600">ID</text>

  <!-- Shunt resistor Rsh -->
  <line x1="185" y1="68" x2="185" y2="108" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="185,108 176,115 194,125 176,135 194,145 176,155 194,165 185,172" fill="none" stroke="#10b981" stroke-width="1.6"/>
  <line x1="185" y1="172" x2="185" y2="210" stroke="currentColor" stroke-width="1.5"/>
  <text x="208" y="143" fill="#10b981" font-size="10.5" font-weight="600">Rsh</text>

  <!-- Series resistor Rs -->
  <polyline points="215,68 221,59 229,77 237,59 245,77 253,59 261,77 267,68" fill="none" stroke="#ef4444" stroke-width="1.6"/>
  <text x="241" y="50" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700">Rs</text>
  <circle cx="292" cy="68" r="3.5" fill="currentColor"/>
  <circle cx="292" cy="210" r="3.5" fill="currentColor"/>
  <text x="303" y="72" fill="currentColor" font-size="11" font-weight="700">+</text>
  <text x="304" y="214" fill="currentColor" font-size="12" font-weight="700">-</text>
  <text x="305" y="142" fill="currentColor" font-size="11" font-weight="700">V</text>
  <text x="282" y="60" fill="currentColor" font-size="10" font-weight="700">I -&gt;</text>

  <!-- Right: I-V and P-V curves -->
  <text x="550" y="24" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">Solar PV I-V and P-V Characteristics</text>
  <!-- Axes -->
  <line x1="385" y1="226" x2="720" y2="226" stroke="currentColor" stroke-width="1.5"/>
  <line x1="385" y1="226" x2="385" y2="42" stroke="currentColor" stroke-width="1.5"/>
  <line x1="712" y1="226" x2="712" y2="42" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>
  <text x="550" y="256" text-anchor="middle" fill="currentColor" font-size="11">Voltage V (Volts)</text>
  <text x="355" y="135" text-anchor="middle" fill="#3b82f6" font-size="10.5" transform="rotate(-90 355 135)">Current I (A)</text>
  <text x="740" y="135" text-anchor="middle" fill="#ef4444" font-size="10.5" transform="rotate(-90 740 135)">Power P (W)</text>

  <!-- I-V curve at 1000 W/m2 -->
  <path d="M 385 68 L 560 72 C 625 75, 650 100, 672 226" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <!-- I-V curve at 500 W/m2 -->
  <path d="M 385 147 L 555 149 C 618 151, 642 168, 660 226" fill="none" stroke="#3b82f6" stroke-width="1.6" stroke-dasharray="5,4"/>
  <!-- P-V curve at 1000 W/m2 -->
  <path d="M 385 226 Q 545 138, 608 70 Q 645 110, 672 226" fill="none" stroke="#ef4444" stroke-width="2.2"/>

  <!-- MPP markers -->
  <line x1="608" y1="70" x2="608" y2="226" stroke="#10b981" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="385" y1="86" x2="608" y2="86" stroke="#10b981" stroke-width="1.2" stroke-dasharray="4,3"/>
  <circle cx="608" cy="70" r="4.5" fill="#ef4444"/>
  <circle cx="608" cy="86" r="4.5" fill="#10b981"/>
  <text x="608" y="59" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">MPP (Pm)</text>
  <text x="378" y="72" text-anchor="end" fill="#3b82f6" font-size="9.5" font-weight="700">Isc</text>
  <text x="378" y="90" text-anchor="end" fill="#10b981" font-size="9.5" font-weight="700">Im</text>
  <text x="608" y="241" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">Vm</text>
  <text x="672" y="241" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">Voc</text>
  <text x="480" y="64" fill="#3b82f6" font-size="9.5">1000 W/m2</text>
  <text x="480" y="141" fill="#3b82f6" font-size="9.5">500 W/m2</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Single-diode solar PV equivalent circuit and characteristic <em>I–V</em> / <em>P–V</em> curves highlighting <em>I<sub>sc</sub></em>, <em>V<sub>oc</sub></em>, Maximum Power Point (MPP), and irradiance scaling.</figcaption></figure>

#### 3.2 Solar Cell Materials, Battery Backup & System Classification

| Technology | Typical Commercial \(\eta\) | Notes |
| :--- | :--- | :--- |
| Monocrystalline Si (c-Si) | 19–23% | Highest Si efficiency, dark uniform wafers, longer life |
| Polycrystalline Si (mc-Si) | 15–18% | Lower cost, lower efficiency |
| Amorphous Si (a-Si) | 6–9% | Thin-film, flexible, lower temperature coefficient |
| CdTe / CIGS (Thin-film) | 16–20% | Utility scale, low material use; Cd toxicity managed via recycling |
| Perovskite / Tandem | 25–33% (lab/pilot) | Emerging next-generation high-efficiency architecture |

- **Battery Backup:** Deep-cycle lead-acid (FLA/AGM/GEL, DoD ~50%) or LiFePO\(_4\) (DoD ~80–90%, higher cycle life).
- **PV System Classification:** (1) **Stand-alone (off-grid)** with battery bank + charge controller (MPPT/PWM) + inverter; (2) **Grid-tied (on-grid)** using anti-islanding string/micro-inverter; (3) **Hybrid** (PV + diesel/wind/grid + storage).

#### 3.3 Worked Numerical — Module III (Stand-Alone PV System Sizing)

**Problem:** Design a 24 V stand-alone PV system for a rural clinic with daily AC load \(E_L = 4.8\ \mathrm{kWh/day}\). Given: inverter efficiency \(\eta_{\text{inv}} = 0.90\), battery round-trip efficiency \(\eta_b = 0.85\), depth of discharge \(\mathrm{DoD} = 0.50\), days of autonomy \(D_{\text{aut}} = 2\), peak sun hours \(\mathrm{PSH} = 5.0\ \mathrm{h/day}\), system derating factor \(0.85\). Find battery bank capacity (Ah) and PV array rating (Wp).

**Solution:**
1. **DC energy required from battery per day:**
   $$E_{\text{DC}} = \frac{E_L}{\eta_{\text{inv}}} = \frac{4800}{0.90} = 5333\ \mathrm{Wh/day}$$
2. **Battery bank sizing (at 24 V):**
   $$C_{\text{Ah}} = \frac{E_{\text{DC}} \times D_{\text{aut}}}{V_{\text{sys}} \times \mathrm{DoD} \times \eta_b} = \frac{5333 \times 2}{24 \times 0.50 \times 0.85} = 1045.7\ \mathrm{Ah}$$
   Use **6 parallel strings** of two 12 V, 200 Ah batteries in series (gives \(24\ \mathrm{V},\ 1200\ \mathrm{Ah}\)).
3. **PV array sizing (accounting for derating & battery loss):**
   $$P_{\text{PV}} = \frac{E_{\text{DC}}}{\mathrm{PSH} \times \eta_b \times 0.85} = \frac{5333}{5.0 \times 0.85 \times 0.85} = 1476\ \mathrm{W_p}$$
   With 370 Wp modules (24 V-compatible MPPT), install **4 modules** (\(= 1480\ \mathrm{W_p}\)) or **5 modules** for margin.

---

### Module IV: Wind Energy Conversion Systems & Fuel Cells

#### 4.1 Wind Energy Physics, Betz Limit & WECS

Kinetic power of an air stream of density \(\rho\) (\(\approx 1.225\ \mathrm{kg/m^3}\) at sea level), velocity \(v\), passing through swept rotor area \(A = \pi R^2\):
$$P_{\text{wind}} = \frac{1}{2}\rho A v^3$$
**Betz Limit:** Applying linear momentum (actuator disc) theory with axial induction factor \(a = (v_1 - v)/v_1\):
$$C_p(a) = 4a(1 - a)^2 \implies \frac{dC_p}{da} = 0 \text{ at } a = \frac{1}{3} \implies C_{p,\max} = \frac{16}{27} \approx 0.5926$$
Actual shaft power: \(P_m = \frac{1}{2}\rho A v^3 C_p(\lambda, \beta)\), where **Tip-Speed Ratio** \(\lambda = \dfrac{\omega R}{v}\).

**Height Extrapolation (Hellmann Power Law):**
$$\frac{v_2}{v_1} = \left(\frac{h_2}{h_1}\right)^\alpha$$
(\(\alpha \approx 0.14\) over smooth terrain, \(0.25\text{–}0.40\) over rough/urban terrain).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: Cp vs TSR -->
  <text x="195" y="24" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">Power Coefficient (Cp) vs Tip-Speed Ratio</text>
  <line x1="48" y1="208" x2="348" y2="208" stroke="currentColor" stroke-width="1.4"/>
  <line x1="48" y1="208" x2="48" y2="42" stroke="currentColor" stroke-width="1.4"/>
  <text x="198" y="236" text-anchor="middle" fill="currentColor" font-size="10.5">Tip-Speed Ratio (lambda)</text>
  <text x="20" y="125" text-anchor="middle" fill="currentColor" font-size="10.5" transform="rotate(-90 20 125)">Cp</text>

  <!-- Betz limit -->
  <line x1="48" y1="58" x2="342" y2="58" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="5,4"/>
  <text x="338" y="52" text-anchor="end" fill="#ef4444" font-size="9.5" font-weight="700">Betz Limit = 0.593</text>
  <!-- 3-blade HAWT -->
  <path d="M 55 208 Q 145 100, 200 84 Q 260 112, 338 208" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <text x="242" y="96" fill="#3b82f6" font-size="9.5" font-weight="700">3-Blade HAWT</text>
  <!-- Darrieus -->
  <path d="M 65 208 Q 135 125, 165 112 Q 200 135, 240 208" fill="none" stroke="#10b981" stroke-width="1.9" stroke-dasharray="5,3"/>
  <text x="130" y="125" text-anchor="end" fill="#10b981" font-size="9.5">Darrieus</text>
  <!-- Savonius -->
  <path d="M 48 208 Q 75 158, 92 162 Q 112 175, 128 208" fill="none" stroke="#f59e0b" stroke-width="1.9"/>
  <text x="90" y="154" text-anchor="middle" fill="#f59e0b" font-size="9">Savonius</text>
  <text x="200" y="222" text-anchor="middle" fill="currentColor" font-size="9">7</text>
  <text x="330" y="222" text-anchor="middle" fill="currentColor" font-size="9">14</text>

  <!-- Right: Power Curve -->
  <text x="565" y="24" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">Wind Turbine Power Curve</text>
  <line x1="418" y1="208" x2="725" y2="208" stroke="currentColor" stroke-width="1.4"/>
  <line x1="418" y1="208" x2="418" y2="42" stroke="currentColor" stroke-width="1.4"/>
  <text x="572" y="236" text-anchor="middle" fill="currentColor" font-size="10.5">Wind Speed v (m/s)</text>
  <text x="392" y="125" text-anchor="middle" fill="currentColor" font-size="10.5" transform="rotate(-90 392 125)">Output P</text>

  <!-- Curve -->
  <path d="M 418 208 L 468 208 C 505 208, 535 125, 575 74 L 668 74 L 668 208 L 718 208" fill="none" stroke="#8b5cf6" stroke-width="2.5"/>
  <!-- Shaded rated region -->
  <rect x="575" y="74" width="93" height="134" fill="rgba(139,92,246,0.08)"/>
  <line x1="468" y1="208" x2="468" y2="62" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,3" opacity="0.5"/>
  <line x1="575" y1="208" x2="575" y2="62" stroke="#10b981" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="668" y1="208" x2="668" y2="62" stroke="#ef4444" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="412" y="78" text-anchor="end" fill="#8b5cf6" font-size="9.5" font-weight="700">Prated</text>
  <text x="468" y="222" text-anchor="middle" fill="currentColor" font-size="9">v_ci</text>
  <text x="575" y="222" text-anchor="middle" fill="#10b981" font-size="9">v_rated</text>
  <text x="668" y="222" text-anchor="middle" fill="#ef4444" font-size="9">v_co</text>
  <text x="520" y="138" text-anchor="middle" fill="#8b5cf6" font-size="9">P ~ v^3</text>
  <text x="621" y="66" text-anchor="middle" fill="currentColor" font-size="9">Pitch Control</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: Wind turbine power coefficient (<em>C<sub>p</sub></em>) versus tip-speed ratio (<em>λ</em>) showing the Betz limit (0.593), and ideal steady-state wind turbine power curve.</figcaption></figure>

**WECS Components & Generation Modes:** Rotor blades & hub → Nacelle (gearbox, generator, brake, yaw drive) → Tower → Power converter & transformer.
- *Mode 1:* Fixed-speed **Squirrel-Cage Induction Generator (SCIG)** directly grid-coupled (requires capacitor bank).
- *Mode 2:* Variable-speed **DFIG (Doubly-Fed Induction Generator)** with back-to-back partial-scale rotor converter (~30% rating).
- *Mode 3:* Gearless/variable-speed **PMSG (Permanent Magnet Synchronous Generator)** with full-scale converter.

#### 4.2 Fuel Cells

A fuel cell converts chemical energy of a fuel (typically \(\mathrm{H_2}\)) directly into DC electricity electrochemically, bypassing the Carnot limit:
- **Anode:** \(\mathrm{H_2 \to 2H^+ + 2e^-}\)
- **Cathode:** \(\frac{1}{2}\mathrm{O_2 + 2H^+ + 2e^- \to H_2O}\)
- **Ideal reversible voltage:** \(E^0 = -\dfrac{\Delta G^0}{n F} = \dfrac{237.2\times 10^3}{2 \times 96485} \approx 1.23\ \mathrm{V}\) (at 25 °C, liquid \(\mathrm{H_2O}\)).
- **Maximum thermodynamic efficiency:** \(\eta_{\max} = \dfrac{\Delta G}{\Delta H} = \dfrac{-237.2}{-285.8} \approx 83\%\) (HHV basis).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 245" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: PEMFC Schematic -->
  <text x="195" y="24" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">PEM Fuel Cell Schematic</text>
  <rect x="82" y="56" width="68" height="145" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="150" y="56" width="66" height="145" rx="2" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="216" y="56" width="68" height="145" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/>
  <text x="116" y="133" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">Anode</text>
  <text x="183" y="128" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700">PEM</text>
  <text x="183" y="143" text-anchor="middle" fill="#f59e0b" font-size="9">H+ ions -&gt;</text>
  <text x="250" y="133" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">Cathode</text>
  <!-- External Load circuit -->
  <polyline points="116,56 116,38 250,38 250,56" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="163" y="29" width="40" height="18" rx="3" fill="rgba(239,68,68,0.15)" stroke="#ef4444" stroke-width="1.3"/>
  <text x="183" y="42" text-anchor="middle" fill="#ef4444" font-size="9" font-weight="700">Load</text>
  <text x="135" y="34" fill="currentColor" font-size="9">e- -&gt;</text>
  <!-- Gas inlets/outlets -->
  <text x="42" y="92" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">H2 in -&gt;</text>
  <text x="42" y="182" text-anchor="middle" fill="currentColor" font-size="9">Excess H2</text>
  <text x="326" y="92" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">&lt;- O2 / Air</text>
  <text x="326" y="182" text-anchor="middle" fill="#10b981" font-size="9.5">H2O + Heat</text>
  <text x="183" y="224" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.8">Overall: H2 + 1/2 O2 -&gt; H2O + DC Power + Heat</text>

  <!-- Right: Polarization Curve -->
  <text x="570" y="24" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">Fuel Cell V-J Polarization Curve</text>
  <line x1="422" y1="204" x2="728" y2="204" stroke="currentColor" stroke-width="1.4"/>
  <line x1="422" y1="204" x2="422" y2="44" stroke="currentColor" stroke-width="1.4"/>
  <line x1="422" y1="62" x2="722" y2="62" stroke="#10b981" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="722" y="56" text-anchor="end" fill="#10b981" font-size="9">E0 = 1.23 V (Ideal)</text>
  <path d="M 422 80 C 435 104, 455 112, 488 120 L 620 144 C 668 152, 688 168, 704 202" fill="none" stroke="#ef4444" stroke-width="2.4"/>
  <text x="455" y="138" fill="#ef4444" font-size="9">Activation</text>
  <text x="556" y="124" text-anchor="middle" fill="#3b82f6" font-size="9">Ohmic Region</text>
  <text x="676" y="148" text-anchor="middle" fill="#f59e0b" font-size="9">Mass-Transport</text>
  <text x="575" y="226" text-anchor="middle" fill="currentColor" font-size="10.5">Current Density J (A/cm2)</text>
  <text x="398" y="125" text-anchor="middle" fill="currentColor" font-size="10.5" transform="rotate(-90 398 125)">Cell Voltage V</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.2: Proton Exchange Membrane Fuel Cell (PEMFC) operating schematic and <em>V–J</em> polarization curve showing activation, ohmic, and concentration losses.</figcaption></figure>

| Fuel Cell Type | Electrolyte | Operating Temp | Typical Efficiency / Use |
| :--- | :--- | :--- | :--- |
| **PEMFC** | Solid polymer membrane | \(60\text{–}90^\circ\mathrm{C}\) | 40–55%; EVs, portable, backup |
| **AFC** | Aqueous \(\mathrm{KOH}\) | \(60\text{–}120^\circ\mathrm{C}\) | 55–60%; spacecraft, pure \(\mathrm{H_2/O_2}\) |
| **PAFC** | Liquid \(\mathrm{H_3PO_4}\) | \(160\text{–}220^\circ\mathrm{C}\) | 40–45% (80% CHP); hospitals, commercial |
| **MCFC** | Molten carbonate salt | \(600\text{–}650^\circ\mathrm{C}\) | 45–55% (80% CHP); utility baseload |
| **SOFC** | Solid ceramic (\(\mathrm{YSZ}\)) | \(700\text{–}1000^\circ\mathrm{C}\) | 50–60% (85% CHP); grid/industrial CHP |

#### 4.3 Worked Numerical — Module IV (Wind Power & Fuel Cell Efficiency)

**Problem:** (1) A 3-blade wind turbine has rotor diameter \(D = 60\ \mathrm{m}\), air density \(\rho = 1.225\ \mathrm{kg/m^3}\), wind speed \(v = 10\ \mathrm{m/s}\), \(C_p = 0.42\), gearbox efficiency \(0.95\), and generator efficiency \(0.93\). Compute (a) available wind power, (b) Betz maximum extractable power, and (c) actual electrical output power.
(2) A PEMFC operates at \(V_{\text{cell}} = 0.68\ \mathrm{V}\) under load. Find its voltage efficiency relative to \(E^0 = 1.23\ \mathrm{V}\).

**Solution:**
1. Swept area \(A = \frac{\pi}{4}(60)^2 = 2827.4\ \mathrm{m^2}\).
   - (a) \(P_{\text{wind}} = \frac{1}{2}(1.225)(2827.4)(10)^3 = 1.732\ \mathrm{MW}\).
   - (b) \(P_{\text{Betz}} = \frac{16}{27} \times 1.732 = 1.026\ \mathrm{MW}\).
   - (c) \(P_{\text{elec}} = 1.732 \times 0.42 \times 0.95 \times 0.93 = 0.643\ \mathrm{MW} = 643\ \mathrm{kW}\).
2. Voltage efficiency: \(\eta_V = 0.68 / 1.23 = 55.3\%\).

---

### Module V: Biomass, Tidal, Wave & Geothermal Energy

#### 5.1 Biomass Energy & Anaerobic Biogas Digesters

Biomass stores solar energy chemically via photosynthesis. Conversion pathways:
- **Thermochemical:** Direct combustion (steam cycle), **Pyrolysis** (thermal decomposition without \(\mathrm{O_2}\) → biochar, bio-oil, syngas), **Gasification** (partial oxidation → producer gas: \(\mathrm{CO, H_2, CH_4}\)).
- **Biochemical:** **Fermentation** (sugar/starch → bioethanol), **Transesterification** (oils/fats + methanol → biodiesel + glycerol), **Anaerobic Digestion** (4 stages: *hydrolysis → acidogenesis → acetogenesis → methanogenesis* → biogas: ~55–65% \(\mathrm{CH_4}\), 35–45% \(\mathrm{CO_2}\)). Optimal C/N ratio ≈ 25–30:1.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: KVIC Floating Drum -->
  <text x="190" y="24" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">KVIC Floating-Drum Digester</text>
  <rect x="115" y="108" width="150" height="96" fill="rgba(16,185,129,0.10)" stroke="currentColor" stroke-width="1.6"/>
  <rect x="122" y="72" width="136" height="58" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="2"/>
  <line x1="122" y1="104" x2="258" y2="104" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4,2"/>
  <text x="190" y="92" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">Gas Holder (Moves Up/Down)</text>
  <text x="190" y="160" text-anchor="middle" fill="currentColor" font-size="10.5">Digester Slurry</text>
  <!-- Inlet / Outlet pipes -->
  <polyline points="55,105 90,105 115,172" fill="none" stroke="currentColor" stroke-width="6" opacity="0.25"/>
  <line x1="55" y1="105" x2="90" y2="105" stroke="currentColor" stroke-width="1.4"/>
  <text x="58" y="96" fill="currentColor" font-size="9.5">Inlet Mix</text>
  <line x1="265" y1="126" x2="318" y2="126" stroke="currentColor" stroke-width="1.5"/>
  <text x="310" y="118" text-anchor="middle" fill="currentColor" font-size="9.5">Slurry Out</text>
  <!-- Gas outlet -->
  <line x1="190" y1="72" x2="190" y2="42" stroke="#ef4444" stroke-width="2"/>
  <text x="190" y="38" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="700">CH4 Gas Outlet (Constant P)</text>

  <!-- Right: Fixed-Dome Deenbandhu -->
  <text x="570" y="24" text-anchor="middle" fill="#8b5cf6" font-size="12" font-weight="700">Fixed-Dome (Janata/Deenbandhu)</text>
  <path d="M 485 162 A 85 78 0 0 1 655 162 L 655 204 L 485 204 Z" fill="rgba(139,92,246,0.10)" stroke="currentColor" stroke-width="1.8"/>
  <path d="M 500 124 A 72 42 0 0 1 640 124 Z" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="570" y="113" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700">Fixed Gas Dome</text>
  <text x="570" y="168" text-anchor="middle" fill="currentColor" font-size="10.5">Digester Slurry</text>
  <line x1="430" y1="118" x2="492" y2="168" stroke="currentColor" stroke-width="1.6"/>
  <text x="442" y="108" fill="currentColor" font-size="9.5">Inlet Tank</text>
  <rect x="655" y="128" width="52" height="54" fill="rgba(16,185,129,0.10)" stroke="#10b981" stroke-width="1.4"/>
  <text x="681" y="158" text-anchor="middle" fill="#10b981" font-size="9">Displacement</text>
  <line x1="570" y1="84" x2="570" y2="42" stroke="#ef4444" stroke-width="2"/>
  <text x="570" y="38" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="700">Gas Outlet (Variable P)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Comparison of KVIC floating-drum (constant pressure, higher steel cost) and Deenbandhu/Janata fixed-dome (masonry, no moving parts, variable gas pressure) biogas digesters.</figcaption></figure>

#### 5.2 Tidal Power & Wave Energy

**Tidal Power:** Driven by lunar/solar gravitational pull (period \(12\ \mathrm{h}\ 25\ \mathrm{min}\)). For a basin of surface area \(A\) and tidal range \(R\):
$$E_{\text{per tide}} = \frac{1}{2}\rho g A R^2, \qquad P_{\text{avg}} = \frac{\rho g A R^2}{2 T}$$
where \(\rho \approx 1025\ \mathrm{kg/m^3}\) (seawater) and \(T \approx 44\,700\ \mathrm{s}\) (for single-basin ebb-only generation; double-effect doubles potential cycles).
- **Plant types:** Single-basin (ebb, flood, two-way) and double-basin (continuous output).
- **Components:** Barrage/dam, sluice gates, reversible bulb/Kaplan turbines, powerhouse.

**Wave Energy:** Deep-water power per unit wavefront crest width (\(W/m\)):
$$P_{\text{wave}} = \frac{\rho g^2 H_s^2 T}{64\pi} \approx 0.49\, H_s^2 T\quad (\mathrm{kW/m})$$
where \(H_s\) is significant wave height (\(\mathrm{m}\)) and \(T\) is wave period (\(\mathrm{s}\)). Devices: **Oscillating Water Column (OWC)** with Wells turbine, **Pelamis** attenuator, **Point Absorber**, and **Tapchan** overtopping ramp.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: Tidal Barrage -->
  <text x="190" y="24" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">Single-Basin Tidal Barrage</text>
  <!-- Basin water high -->
  <rect x="28" y="84" width="136" height="106" fill="rgba(59,130,246,0.18)"/>
  <text x="96" y="76" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">Basin (High Tide)</text>
  <!-- Sea water low -->
  <rect x="218" y="138" width="134" height="52" fill="rgba(16,185,129,0.16)"/>
  <text x="285" y="130" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">Open Sea (Low Tide)</text>
  <!-- Head arrow R -->
  <line x1="234" y1="84" x2="234" y2="138" stroke="#ef4444" stroke-width="1.5"/>
  <text x="247" y="114" fill="#ef4444" font-size="10" font-weight="700">R</text>
  <!-- Barrage wall -->
  <rect x="164" y="64" width="54" height="126" fill="rgba(148,163,184,0.35)" stroke="currentColor" stroke-width="1.5"/>
  <rect x="164" y="150" width="54" height="24" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="191" y="166" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-weight="700">Turbine</text>
  <text x="191" y="208" text-anchor="middle" fill="currentColor" font-size="9.5">Sluice + Reversible Bulb Turbine</text>

  <!-- Right: OWC Wave Converter -->
  <text x="565" y="24" text-anchor="middle" fill="#8b5cf6" font-size="12" font-weight="700">OWC Wave Energy Converter</text>
  <path d="M 420 144 Q 445 128, 470 144 T 520 144 L 520 190 L 420 190 Z" fill="rgba(59,130,246,0.18)"/>
  <rect x="520" y="68" width="120" height="122" fill="none" stroke="currentColor" stroke-width="2"/>
  <rect x="522" y="138" width="116" height="50" fill="rgba(59,130,246,0.18)"/>
  <line x1="520" y1="158" x2="520" y2="188" stroke="#3b82f6" stroke-width="4" opacity="0.3"/>
  <text x="580" y="114" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700">Oscillating Air</text>
  <text x="580" y="168" text-anchor="middle" fill="#3b82f6" font-size="10">Water Column</text>
  <!-- Wells Turbine duct -->
  <rect x="560" y="38" width="40" height="30" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="1.5"/>
  <text x="645" y="54" fill="#ef4444" font-size="9.5" font-weight="700">Wells Turbine + Gen</text>
  <text x="580" y="208" text-anchor="middle" fill="currentColor" font-size="9.5">Bi-directional air drives unidirectional rotor</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.2: Single-basin tidal barrage power plant (left) and shoreline Oscillating Water Column (OWC) wave energy converter with Wells turbine (right).</figcaption></figure>

#### 5.3 Geothermal Energy

Heat flows from Earth's interior via radioactive decay and primordial heat (average geothermal gradient ~\(25\text{–}30^\circ\mathrm{C/km}\)).
- **Resources:** Hydrothermal (vapor-dominated/dry steam, liquid-dominated/wet steam), Geopressured, Hot Dry Rock / Enhanced Geothermal Systems (EGS), Magma.
- **Conversion Plants:**
  1. *Dry Steam:* Steam directly drives turbine (e.g., The Geysers).
  2. *Flash Steam:* High-pressure hot brine flashes into steam in a separator.
  3. *Binary Cycle:* Moderate-temperature brine (\(100\text{–}170^\circ\mathrm{C}\)) heats a low-boiling secondary fluid (isobutane/pentane) in a closed Rankine loop.
- **Thermal Power Estimation:** \(Q_{\text{th}} = \dot{m} c_p (T_1 - T_2)\), Electrical output \(P_e = \eta_e Q_{\text{th}}\) (typical plant \(\eta_e \approx 10\text{–}18\%\)).

#### 5.4 Worked Numerical — Module V (Tidal, Wave & Geothermal)

**Problem:**
1. A tidal basin has area \(A = 12\ \mathrm{km^2}\) and tidal range \(R = 6\ \mathrm{m}\) (\(\rho = 1025\ \mathrm{kg/m^3}\), \(T = 44\,700\ \mathrm{s}\), turbine-generator \(\eta = 0.72\)). Find theoretical energy per tide and average electrical power (ebb-only).
2. Calculate wave power per metre crest width for \(H_s = 2.5\ \mathrm{m}\), \(T = 8\ \mathrm{s}\).
3. A geothermal reservoir delivers \(\dot{m} = 60\ \mathrm{kg/s}\) brine (\(c_p = 4.18\ \mathrm{kJ/(kg\cdot K)}\)) cooled from \(180^\circ\mathrm{C}\) to \(70^\circ\mathrm{C}\) with plant efficiency \(14\%\). Find electrical output.

**Solution:**
1. **Tidal:**
   $$E_{\text{theo}} = \frac{1}{2}(1025)(9.81)(12 \times 10^6)(6^2) = 2.172 \times 10^{12}\ \mathrm{J} = 603.3\ \mathrm{MWh}$$
   $$P_{\text{avg,elec}} = \frac{0.72 \times 2.172 \times 10^{12}}{44\,700} = 35.0\ \mathrm{MW}$$
2. **Wave:**
   $$P_{\text{wave}} = \frac{1025 \times 9.81^2 \times 2.5^2 \times 8}{64\pi} = 24.53\ \mathrm{kW/m}$$
3. **Geothermal:**
   $$Q_{\text{th}} = 60 \times 4.18 \times (180 - 70) = 27\,588\ \mathrm{kW_{\text{th}}}, \qquad P_e = 0.14 \times 27\,588 = 3.86\ \mathrm{MW_e}$$

---

### Practice Problems (with Answers)

1. A micro-hydro site has \(H_{\text{net}} = 20\ \mathrm{m}\), \(Q = 0.15\ \mathrm{m^3/s}\), and overall efficiency \(70\%\). Calculate output power.
   - **Answer:** \(9.81 \times 0.15 \times 20 \times 0.70 = 20.60\ \mathrm{kW}\).
2. Compute the day length at Thiruvananthapuram (\(\phi = 8.5^\circ\ \mathrm{N}\)) on December 21 (\(n = 355\), \(\delta \approx -23.44^\circ\)).
   - **Answer:** \(\omega_s = \cos^{-1}(+\tan 8.5^\circ \tan 23.44^\circ) = 86.28^\circ \implies N_d = 11.50\ \mathrm{hours}\).
3. A solar cell of area \(150\ \mathrm{cm^2}\) under \(1000\ \mathrm{W/m^2}\) gives \(V_{oc} = 0.62\ \mathrm{V}\), \(I_{sc} = 5.4\ \mathrm{A}\), \(V_m = 0.50\ \mathrm{V}\), \(I_m = 5.0\ \mathrm{A}\). Compute \(FF\) and efficiency \(\eta\).
   - **Answer:** \(P_m = 2.50\ \mathrm{W}\), \(FF = 2.50/(0.62 \times 5.4) = 0.747\), \(\eta = 2.50/(1000 \times 0.015) = 16.67\%\).
4. Wind speed at \(h_1 = 10\ \mathrm{m}\) is \(6.0\ \mathrm{m/s}\) with shear exponent \(\alpha = 0.20\). Estimate wind speed and power-density ratio at \(h_2 = 80\ \mathrm{m}\).
   - **Answer:** \(v_2 = 6.0 \times 8^{0.20} = 9.09\ \mathrm{m/s}\); power-density ratio \((v_2/v_1)^3 = 3.48\times\).
5. A double-effect tidal basin of area \(8\ \mathrm{km^2}\) has range \(R = 5\ \mathrm{m}\). Estimate theoretical energy per tidal cycle (\(T = 12.42\ \mathrm{h}\)).
   - **Answer:** \(2 \times \frac{1}{2}(1025)(9.81)(8 \times 10^6)(25) = 2.011 \times 10^{12}\ \mathrm{J} = 558.6\ \mathrm{MWh}\).
