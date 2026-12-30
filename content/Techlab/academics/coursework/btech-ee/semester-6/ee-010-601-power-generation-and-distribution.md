---
title: "EE 010 601 — Power Generation and Distribution"
linkTitle: "Power Generation and Distribution"
weight: 10
description: "MGU B.Tech EE (2010 Scheme) · Semester 6 · EE 010 601 — Power Generation and Distribution (4 credits)."
tags: ["B.Tech EE", "Semester 6", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 601`
- **Semester:** Semester 6
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hours tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 42–43)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To impart introductory knowledge of power systems
- To develop understanding of power generation systems and power distribution
  systems.

### Module I — (12 hours)

Steam power plants: Rankine cycle (ideal, actual and reheat) – layout – components –
alternators – excitation system – governing system.
Hydroelectric power plants: selection of site – mass curve – flow duration curve –
hydrograph – classification of hydro plants – layout – components – classification of hydro
turbines.
Nuclear power plants: layout – components – pressurized water reactor – boiling water
reactor – heavy water reactor – gas cooled reactor – fast breeder reactor.
Gas power plants: gas turbine cycle – layout – open cycle, closed cycle and combined cycle
gas power plants.
Diesel power plants: Thermal cycle – diesel plant equipment

### Module II — (8 hours)

Economic Aspects: Load Curve – Load duration curve – Energy load curve - Maximum
demand – demand factor – Diversity factor – coincidence factor – contribution factor – load
factor – Plant capacity factor – Plant use factor – Utilisation factor – power factor and
economics of power factor correction.
Tariffs: Flat rate tariff – Two part tariff – Block rate tariff – maximum demand tariff – power
factor tariff

### Module III — (10 hours)

Distribution Feeders: Primary and secondary distribution – Feeder loading – voltage drop in
feeder lines with different loadings – Ring and radial distribution – Transformer Application
factor – Design considerations of distribution Feeder – Kelvin's law

### Module IV — (15 hours)

Voltage drop in DC 2 wire system, DC 3 wire system, AC single phase 2 wire system, AC
three phase 3 wire and 4 wire systems – voltage drop computation based on load density –
voltage drop with underground cable system – power loss estimation in distribution systems –
power factor improvement using capacitors – sub harmonic oscillations and ferro resonance
due to capacitor banks – optimum power factor for distribution systems

### Module V — (15 hours)

Energy Management & Auditing: The need for energy management. – Demand side energy
management – auditing the use of energy – types of energy audit – electrical load
management and maximum demand control – distribution and transformer losses – energy
savings in motors and lighting systems

## Text Books

1. D P Kothari and I J Nagrath , Power System Engineering:, Tata McGraw Hill
2. S N Singh, Electric Power Generation, Transmission and Distribution, PHI

## References

1. V Kamaraju, Electrical Power Distribution Systems, Tata McGraw Hill
2. M V Deshpande, Elements of Electrical Power Station Design, PHI
3. A Chakrabarthi, M L Sony, P V Gupta, U S Bhatnagar, A Text Book on Power System
   Engg. , Dhanpat Rai & Co.
4. Lucas M. Faulkenberry, Walter Coffer, Electrical power Distribution and
   Transmission, Pearson Education
5. P.S. Pabla, Electric Power Distribution, Tata Mcgraw Hill
6. Course material for energy managers – Beaureau of energy efficiency, Government of
   India http://www.bee.gov.in

## Notes & Resources

---

### Module I: Power Generation Systems

Electric power generation converts primary energy (chemical, potential/kinetic of water, nuclear binding energy) into electrical energy via prime movers driving synchronous alternators. Modern grids combine **base-load** plants (thermal, nuclear, run-of-river hydro) with **peak-load** plants (pumped-storage hydro, gas turbines, diesel sets) to balance reliability, fuel cost, and dynamic ramping capability.

#### 1.1 Steam (Thermal) Power Plants

##### Rankine Cycle: Ideal, Actual, and Reheat
The **Rankine cycle** is the thermodynamic benchmark for vapor power plants, replacing the impractical Carnot wet-vapor compression with liquid pumping:

1. **\(1 \to 2\) (Turbine expansion):** High-pressure superheated steam expands to condenser pressure \(P_{\text{cond}}\). Ideal is isentropic (\(s_2 = s_1\)); actual experiences internal friction and entropy increase (\(s_2 > s_1\)).
2. **\(2 \to 3\) (Condensation):** Constant-pressure heat rejection to cooling water until saturated liquid at state 3 (\(h_3 = h_f\)).
3. **\(3 \to 4\) (Feed pump compression):** Liquid pressure is raised to boiler pressure \(P_b\). Ideal pump work is \(w_{p,s} = v_3 (P_b - P_{\text{cond}})\).
4. **\(4 \to 1\) (Boiler heat addition):** Constant-pressure heating across economizer (sensible), evaporator (latent), and superheater (superheat).

$$\eta_{\text{ideal}} = \frac{w_{t,s} - w_{p,s}}{q_{\text{in}}} = \frac{(h_1 - h_{2s}) - (h_{4s} - h_3)}{h_1 - h_{4s}}$$

With turbine isentropic efficiency \(\eta_t = \frac{h_1 - h_{2a}}{h_1 - h_{2s}}\) and pump isentropic efficiency \(\eta_p = \frac{h_{4s} - h_3}{h_{4a} - h_3}\):

$$\eta_{\text{actual}} = \frac{\eta_t (h_1 - h_{2s}) - \frac{w_{p,s}}{\eta_p}}{h_1 - h_{4a}}, \qquad \text{SSC} = \frac{3600}{w_{\text{net}}} \;\text{kg/kWh}$$

where **SSC** is the specific steam consumption (with \(w_{\text{net}}\) in kJ/kg).

**Reheat Rankine Cycle:** Expanding steam directly from very high boiler pressure causes excessive moisture (\(>12\%\)) in the low-pressure turbine blades, leading to blade erosion. In a reheat cycle, steam is partially expanded in the HP turbine (\(1 \to 2\)), returned to the boiler reheater at constant intermediate pressure \(P_{\text{rh}}\) (\(2 \to 3\)), and expanded through the IP/LP turbine (\(3 \to 4\)):

$$\eta_{\text{reheat}} = \frac{(h_1 - h_2) + (h_3 - h_4) - w_p}{(h_1 - h_6) + (h_3 - h_2)}$$

Reheating lowers exhaust moisture, increases net work output, and typically raises thermal efficiency by 3–5 percentage points. **Regenerative feed heating** (bleeding steam to feedwater heaters) further pushes efficiency toward the Carnot limit.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 270" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr601a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
    <marker id="arr601r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#ef4444"/></marker>
    <marker id="arr601b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#3b82f6"/></marker>
  </defs>
  <text x="380" y="22" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">Thermal (Steam) Power Plant Layout — Water-Steam, Flue Gas &amp; Electrical Loops</text>
  <!-- Coal & Boiler -->
  <rect x="30" y="65" width="160" height="125" rx="8" fill="rgba(239,68,68,0.08)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="110" y="88" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="700">Boiler / Furnace</text>
  <rect x="46" y="100" width="128" height="24" rx="4" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="110" y="116" text-anchor="middle" fill="currentColor" font-size="10">Superheater &amp; Reheater</text>
  <rect x="46" y="132" width="128" height="22" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="110" y="147" text-anchor="middle" fill="currentColor" font-size="10">Water-wall Evaporator</text>
  <rect x="46" y="161" width="128" height="20" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.2"/>
  <text x="110" y="175" text-anchor="middle" fill="currentColor" font-size="10">Economizer</text>
  <!-- Coal & Chimney -->
  <text x="110" y="218" text-anchor="middle" fill="currentColor" font-size="10">Coal → Pulverizer → Burner</text>
  <line x1="110" y1="205" x2="110" y2="192" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr601a)"/>
  <line x1="70" y1="65" x2="70" y2="40" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr601a)"/>
  <text x="128" y="48" fill="currentColor" font-size="9.5">ESP → ID Fan → Chimney</text>
  <!-- Turbine -->
  <polygon points="265,68 385,48 385,122 265,102" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="330" y="83" text-anchor="middle" fill="#8b5cf6" font-size="12" font-weight="700">Steam</text>
  <text x="330" y="98" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="600">Turbine</text>
  <!-- Governor box -->
  <rect x="285" y="128" width="90" height="24" rx="4" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="330" y="144" text-anchor="middle" fill="currentColor" font-size="10">Governor Valve</text>
  <line x1="330" y1="128" x2="330" y2="114" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3,2"/>
  <!-- Alternator -->
  <line x1="385" y1="85" x2="442" y2="85" stroke="currentColor" stroke-width="3"/>
  <circle cx="478" cy="85" r="34" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/>
  <text x="478" y="81" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">3-Φ</text>
  <text x="478" y="96" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">Alternator</text>
  <!-- Exciter -->
  <line x1="512" y1="85" x2="545" y2="85" stroke="currentColor" stroke-width="2.2"/>
  <rect x="545" y="69" width="66" height="32" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="578" y="89" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">Exciter</text>
  <!-- Grid Output -->
  <line x1="478" y1="51" x2="478" y2="34" stroke="#10b981" stroke-width="1.8"/>
  <line x1="478" y1="34" x2="640" y2="34" stroke="#10b981" stroke-width="1.8" marker-end="url(#arr601a)"/>
  <text x="692" y="38" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">Step-Up GSU → Grid</text>
  <!-- Steam line -->
  <path d="M190,108 L230,108 L230,85 L263,85" fill="none" stroke="#ef4444" stroke-width="2.2" marker-end="url(#arr601r)"/>
  <text x="226" y="75" text-anchor="middle" fill="#ef4444" font-size="9.5">HP Steam</text>
  <!-- Exhaust to condenser -->
  <path d="M365,119 L365,176" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#arr601r)"/>
  <text x="415" y="152" fill="#ef4444" font-size="9.5">Exhaust</text>
  <!-- Condenser -->
  <rect x="280" y="178" width="160" height="50" rx="7" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="360" y="199" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">Condenser</text>
  <text x="360" y="216" text-anchor="middle" fill="currentColor" font-size="9.5">Vacuum heat rejection</text>
  <!-- Cooling Tower -->
  <path d="M440,192 L555,192" fill="none" stroke="#3b82f6" stroke-width="1.5" marker-end="url(#arr601b)"/>
  <path d="M555,214 L442,214" fill="none" stroke="#3b82f6" stroke-width="1.5" marker-end="url(#arr601b)"/>
  <path d="M565,232 L582,162 L630,162 L647,232 Z" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="606" y="200" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">Cooling</text>
  <text x="606" y="214" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">Tower</text>
  <text x="498" y="185" text-anchor="middle" fill="#3b82f6" font-size="9">Hot CW</text>
  <text x="498" y="227" text-anchor="middle" fill="#3b82f6" font-size="9">Cold CW</text>
  <!-- Feed Pump & return -->
  <line x1="280" y1="203" x2="250" y2="203" stroke="#3b82f6" stroke-width="2"/>
  <circle cx="235" cy="203" r="14" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="235" y="207" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">BFP</text>
  <path d="M221,203 L205,203 L205,171 L192,171" fill="none" stroke="#3b82f6" stroke-width="2" marker-end="url(#arr601b)"/>
  <text x="235" y="232" text-anchor="middle" fill="currentColor" font-size="9">Boiler Feed Pump</text>
  <text x="380" y="258" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.75">Red: high-energy steam · Blue: condensate / feedwater / cooling water · Violet: prime mover · Emerald: electrical output</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Schematic layout of a condensing steam (thermal) power station showing boiler heat-recovery sections, turbine-alternator-exciter shaft, governor, condenser, and cooling tower loop.</figcaption></figure>

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 700 280" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax601" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="350" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Rankine Cycle on T–s Plane: Ideal, Actual Irreversibilities &amp; Reheat</text>
  <!-- Left Panel: Ideal vs Actual -->
  <line x1="65" y1="230" x2="320" y2="230" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax601)"/>
  <line x1="65" y1="230" x2="65" y2="42" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax601)"/>
  <text x="192" y="255" text-anchor="middle" fill="currentColor" font-size="11">Entropy, s →</text>
  <text x="36" y="136" text-anchor="middle" fill="currentColor" font-size="11" transform="rotate(-90 36 136)">Temperature, T →</text>
  <text x="192" y="45" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">(a) Ideal vs Actual Rankine</text>
  <!-- Vapor dome -->
  <path d="M95,215 Q165,68 205,72 Q255,78 295,215" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.45"/>
  <!-- Ideal cycle 3-4-a-b-1-2s-3 -->
  <path d="M112,202 L114,190 Q142,140 165,112 L225,112 Q245,86 258,64 L258,202 Z" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="2"/>
  <!-- Actual expansion 1-2a -->
  <line x1="258" y1="64" x2="278" y2="202" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Labels -->
  <circle cx="258" cy="64" r="3" fill="#3b82f6"/><text x="266" y="64" fill="#3b82f6" font-size="10" font-weight="700">1</text>
  <circle cx="258" cy="202" r="3" fill="#3b82f6"/><text x="249" y="216" fill="#3b82f6" font-size="10" font-weight="700">2s</text>
  <circle cx="278" cy="202" r="3" fill="#ef4444"/><text x="275" y="216" fill="#ef4444" font-size="10" font-weight="700">2a</text>
  <circle cx="112" cy="202" r="3" fill="#3b82f6"/><text x="98" y="206" fill="#3b82f6" font-size="10" font-weight="700">3</text>
  <circle cx="114" cy="190" r="3" fill="#3b82f6"/><text x="96" y="188" fill="#3b82f6" font-size="10" font-weight="700">4s</text>
  <text x="195" y="155" text-anchor="middle" fill="#3b82f6" font-size="9.5">P_boiler</text>
  <text x="195" y="198" text-anchor="middle" fill="currentColor" font-size="9.5">P_cond</text>
  <text x="283" y="138" fill="#ef4444" font-size="9">Δs &gt; 0</text>
  <!-- Right Panel: Reheat Cycle -->
  <line x1="395" y1="230" x2="655" y2="230" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax601)"/>
  <line x1="395" y1="230" x2="395" y2="42" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax601)"/>
  <text x="525" y="255" text-anchor="middle" fill="currentColor" font-size="11">Entropy, s →</text>
  <text x="525" y="45" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">(b) Reheat Rankine Cycle</text>
  <!-- Vapor dome -->
  <path d="M425,215 Q495,68 535,72 Q585,78 625,215" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.45"/>
  <!-- Reheat loop 5-6-1-2-3-4-5 -->
  <path d="M442,202 L444,188 Q472,138 495,112 L548,112 Q566,88 576,68 L576,125 Q595,92 612,72 L612,202 Z" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/>
  <circle cx="576" cy="68" r="3" fill="#10b981"/><text x="564" y="65" fill="#10b981" font-size="10" font-weight="700">1</text>
  <circle cx="576" cy="125" r="3" fill="#f59e0b"/><text x="561" y="131" fill="#f59e0b" font-size="10" font-weight="700">2</text>
  <circle cx="612" cy="72" r="3" fill="#10b981"/><text x="618" y="72" fill="#10b981" font-size="10" font-weight="700">3</text>
  <circle cx="612" cy="202" r="3" fill="#10b981"/><text x="618" y="213" fill="#10b981" font-size="10" font-weight="700">4</text>
  <circle cx="442" cy="202" r="3" fill="#10b981"/><text x="429" y="206" fill="#10b981" font-size="10" font-weight="700">5</text>
  <circle cx="444" cy="188" r="3" fill="#10b981"/><text x="430" y="186" fill="#10b981" font-size="10" font-weight="700">6</text>
  <text x="598" y="114" fill="#f59e0b" font-size="9">Reheat</text>
  <text x="633" y="140" fill="#10b981" font-size="9">LP</text>
  <text x="560" y="96" fill="#10b981" font-size="9">HP</text>
  <text x="528" y="200" text-anchor="middle" fill="currentColor" font-size="9.5">Drier exhaust</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.2: Rankine cycle on temperature–entropy coordinates comparing (a) ideal vs. actual expansion/pumping irreversibilities and (b) intermediate reheating to increase mean heat-addition temperature and reduce LP blade moisture.</figcaption></figure>

##### Major Components, Alternators, Excitation & Governing
- **Steam-side components:** Coal handling & pulverizer, boiler furnace, water-wall evaporator, superheater, reheater, economizer (preheats feedwater using flue gas), air preheater, electrostatic precipitator (ESP) for ash capture, FD/ID fans, condenser, cooling tower, boiler feed pump (BFP), and feedwater heaters.
- **Alternators:** Large thermal stations use **non-salient (cylindrical-rotor) 2-pole (3000 rpm)** or **4-pole (1500 rpm)** synchronous generators at 50 Hz, hydrogen- or water-cooled for high power density.
- **Excitation System:** Supplies regulated DC field current to the rotor winding to control terminal voltage \(V_t\) and reactive power \(Q\) via an Automatic Voltage Regulator (**AVR**). Types: DC rotating exciter, AC brushless exciter (with rotating diode rectifier), and **static thyristor exciter** (fastest dynamic response).
- **Governing System:** Controls active power \(P\) and system frequency \(f\) by modulating steam admission valves. Modern electro-hydraulic governors implement **speed droop** \(R\):
  $$R = -\frac{\Delta f / f_0}{\Delta P / P_{\text{rated}}} \quad (\text{typically } 4\%\text{–}5\%)$$
  Droop ensures stable parallel load sharing across interconnected generators without hunting.

#### 1.2 Hydroelectric Power Plants

- **Site selection:** Adequate water availability and catchment area, sufficient head, rocky foundation for dam safety, minimal land submergence/resettlement, low silting rate, and proximity to load centers/transmission corridors.
- **Hydrological curves:**
  - **Hydrograph:** Plot of stream discharge \(Q\) (\(\text{m}^3/\text{s}\)) vs. chronological time (days/months/years). Reveals seasonal peaks and dry-season base flow.
  - **Flow Duration Curve (FDC):** Streamflow rearranged in descending order of magnitude vs. percentage of time equaled or exceeded. The area under the FDC represents total available volume.
  - **Mass Curve:** Cumulative inflow volume \(V(t) = \int_0^t Q(\tau)\,d\tau\) plotted vs. time. Slope at any point equals inflow rate; the maximum vertical ordinate between a tangent demand line and the curve gives the **minimum required reservoir storage capacity**.
- **Power equation:**
  $$P = \rho g Q H_{\text{net}} \eta_t \eta_g \quad [\text{W}], \qquad \rho = 1000\;\text{kg/m}^3,\; g = 9.81\;\text{m/s}^2$$
- **Classification of hydro plants:** By head (low \(<30\text{ m}\), medium \(30\text{–}300\text{ m}\), high \(>300\text{ m}\)), by storage/nature of load (run-of-river, pondage, reservoir/storage, pumped-storage), and by capacity (micro, mini, small, large).
- **Classification of hydro turbines:**

| Turbine | Type | Head Range | Specific Speed \(N_s\) (SI) | Key Features |
| :--- | :--- | :--- | :--- | :--- |
| **Pelton** | Impulse (tangential) | High (\(>250\text{ m}\)) | 10–50 | Nozzle + spear valve; jet hits double-hemispherical buckets at atmospheric pressure |
| **Francis** | Reaction (mixed flow) | Medium (40–300 m) | 60–300 | Spiral casing + wicket gates + runner + draft tube |
| **Kaplan / Propeller** | Reaction (axial flow) | Low (\(<40\text{ m}\)) | 300–1000 | Adjustable runner blades (Kaplan) maintain high part-load efficiency |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 245" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="370" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Hydroelectric Power Plant Schematic — Storage, Surge Tank, Penstock &amp; Powerhouse</text>
  <!-- Reservoir -->
  <rect x="25" y="65" width="160" height="90" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.4"/>
  <line x1="25" y1="65" x2="185" y2="65" stroke="#3b82f6" stroke-width="2.5"/>
  <text x="105" y="102" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">Reservoir</text>
  <text x="105" y="118" text-anchor="middle" fill="currentColor" font-size="9.5">Headwater Level</text>
  <!-- Dam wall -->
  <polygon points="185,52 205,52 238,168 185,168" fill="rgba(148,163,184,0.35)" stroke="currentColor" stroke-width="1.8"/>
  <text x="208" y="142" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700" transform="rotate(-70 208 142)">Dam</text>
  <!-- Trash rack / intake -->
  <line x1="185" y1="120" x2="185" y2="148" stroke="#f59e0b" stroke-width="4" stroke-dasharray="3,2"/>
  <text x="148" y="142" text-anchor="middle" fill="#f59e0b" font-size="9">Intake &amp; Trash Rack</text>
  <!-- Headrace Tunnel -->
  <rect x="215" y="124" width="160" height="18" fill="rgba(59,130,246,0.25)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="295" y="116" text-anchor="middle" fill="currentColor" font-size="9.5">Pressure Tunnel</text>
  <!-- Surge Tank -->
  <rect x="355" y="45" width="32" height="82" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.8"/>
  <line x1="355" y1="67" x2="387" y2="67" stroke="#3b82f6" stroke-width="2" stroke-dasharray="4,2"/>
  <text x="371" y="38" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">Surge Tank</text>
  <text x="435" y="58" fill="currentColor" font-size="9">(Absorbs water</text>
  <text x="435" y="70" fill="currentColor" font-size="9">hammer)</text>
  <!-- Penstock -->
  <path d="M375,127 L502,190 L502,208 L375,143 Z" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="462" y="152" fill="#3b82f6" font-size="10.5" font-weight="700" transform="rotate(26 462 152)">Penstock</text>
  <!-- Powerhouse -->
  <rect x="498" y="120" width="128" height="96" rx="5" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.8"/>
  <text x="562" y="138" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">Powerhouse</text>
  <!-- Generator -->
  <rect x="528" y="146" width="68" height="24" rx="4" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.5"/>
  <text x="562" y="162" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600">Alternator</text>
  <!-- Shaft -->
  <line x1="562" y1="170" x2="562" y2="184" stroke="currentColor" stroke-width="3"/>
  <!-- Turbine -->
  <polygon points="532,184 592,184 580,206 544,206" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="562" y="199" text-anchor="middle" fill="#8b5cf6" font-size="9.5" font-weight="700">Turbine</text>
  <!-- Draft tube & Tailrace -->
  <path d="M562,206 L562,226 L695,226 L695,204 L626,204" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="665" y="196" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="600">Tailrace</text>
  <text x="595" y="238" text-anchor="middle" fill="currentColor" font-size="9">Draft tube</text>
  <!-- Gross Head dimension -->
  <line x1="25" y1="65" x2="25" y2="204" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="4,3"/>
  <line x1="626" y1="204" x2="25" y2="204" stroke="#ef4444" stroke-width="1" stroke-dasharray="3,4" opacity="0.5"/>
  <text x="68" y="182" fill="#ef4444" font-size="10" font-weight="700">Gross Head H_g</text>
  <!-- Transmission out -->
  <path d="M596,158 L645,158 L645,95 L700,95" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <text x="670" y="88" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">To Switchyard</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.3: General layout of a medium/high-head storage hydroelectric power plant illustrating the surge tank (water-hammer protection), penstock, reaction turbine, draft tube, and tailrace.</figcaption></figure>

#### 1.3 Nuclear Power Plants

Nuclear stations generate heat via controlled fission of \(\text{U}^{235}\) or \(\text{Pu}^{239}\) in a reactor core. Core components include **nuclear fuel**, **moderator** (slows fast neutrons to thermal energies: light water, heavy water \(\text{D}_2\text{O}\), or graphite), **control rods** (boron/cadmium to absorb neutrons and control reactivity), **coolant** (transfers heat to steam generator), **biological shielding** (thick concrete), and **containment vessel**.

| Reactor Type | Fuel | Moderator | Coolant | Key Distinguishing Feature |
| :--- | :--- | :--- | :--- | :--- |
| **PWR** (Pressurized Water) | Enriched \(\text{UO}_2\) | Light water | Light water (\(\approx 155\text{ bar}\)) | Two-loop system; primary never boils; turbine stays non-radioactive |
| **BWR** (Boiling Water) | Enriched \(\text{UO}_2\) | Light water | Light water (\(\approx 70\text{ bar}\)) | Single-loop; steam generated in core directly drives turbine (requires turbine shielding) |
| **HWR / PHWR** (CANDU) | Natural \(\text{UO}_2\) | Heavy water (\(\text{D}_2\text{O}\)) | Heavy water | No enrichment needed; on-power refueling; widely adopted in India |
| **GCR / Magnox / AGR** | Natural or slightly enriched U | Graphite | \(\text{CO}_2\) or Helium | High outlet temperature; good thermal efficiency; large core volume |
| **FBR** (Fast Breeder) | \(\text{PuO}_2/\text{UO}_2\) + fertile \(\text{U}^{238}\) | **None** (fast neutrons) | Liquid Sodium (Na) | Conversion ratio \(>1\) (breeds more fissile fuel than consumed); intermediate Na loop |

#### 1.4 Gas Turbine & Combined Cycle Power Plants

Gas turbines operate on the **Brayton cycle**: (1) isentropic air compression, (2) constant-pressure combustion, (3) isentropic turbine expansion, (4) constant-pressure heat rejection (ideal efficiency \(\eta = 1 - r_p^{-(\gamma-1)/\gamma}\), where \(r_p = P_2/P_1\)).

- **Open cycle:** Fresh ambient air is compressed, combusted with fuel, expanded, and exhausted to atmosphere. Quick start (5–15 min), ideal for peaking, lower efficiency (30–38%).
- **Closed cycle:** Working fluid (air/He) recirculates continuously through an external heat exchanger and cooler, avoiding combustion-product fouling and enabling high-pressure operation.
- **Combined Cycle Gas Turbine (CCGT):** Hot gas-turbine exhaust (\(500\text{–}600^\circ\text{C}\)) feeds a **Heat Recovery Steam Generator (HRSG)** supplying a bottoming Rankine steam turbine. Combined efficiency reaches **55–62%**:
  $$\eta_{\text{cc}} = \eta_g + \eta_s - \eta_g \eta_s$$

#### 1.5 Diesel Power Plants

Operate on the **Diesel cycle** (air compression, constant-pressure fuel-injection heat addition, expansion, constant-volume heat rejection). Equipment: air intake & filter, supercharger/turbocharger, fuel injection system, cooling water loop, lubrication oil circuit, compressed-air starting system, exhaust silencer, and synchronous generator. Used for **standby/emergency power**, isolated microgrids, and peak shaving (fast startup, compact, high fuel cost per kWh).

---

#### Module I Worked Numericals

##### Worked Example 1.1 — Hydroelectric Plant Power & Annual Energy
**Problem:** A hydroelectric plant has a gross head of \(120\text{ m}\) and average available discharge \(Q = 40\text{ m}^3/\text{s}\). Penstock friction losses consume \(5\%\) of the gross head. If turbine efficiency is \(88\%\), alternator efficiency is \(96\%\), and annual load factor is \(65\%\), calculate the electrical power output and annual energy generated.

**Solution:**
- **Given:** \(H_g = 120\text{ m}\), head loss \(= 5\%\), \(Q = 40\text{ m}^3/\text{s}\), \(\eta_t = 0.88\), \(\eta_g = 0.96\), \(\text{LF} = 0.65\).
- **Net head:**
  $$H_{\text{net}} = 120 \times (1 - 0.05) = 114.00\text{ m}$$
- **Electrical power output:**
  $$P = \rho g Q H_{\text{net}} \eta_t \eta_g = 1000 \times 9.81 \times 40 \times 114.00 \times 0.88 \times 0.96$$
  $$P = 37{,}790{,}950\text{ W} = 37.791\text{ MW}$$
- **Annual energy generated:**
  $$E = P \times \text{LF} \times 8760 = 37.791 \times 0.65 \times 8760 = 215{,}182\text{ MWh} = 215.182\text{ GWh}$$
- **Answer:** \(P = \mathbf{37.791\text{ MW}}\), \(E = \mathbf{215.182\text{ GWh/year}}\).

##### Worked Example 1.2 — Ideal vs. Actual Rankine Cycle Efficiency
**Problem:** A steam power plant operates between \(3\text{ MPa}, 400^\circ\text{C}\) (\(h_1 = 3231.7\text{ kJ/kg}\)) and condenser pressure \(10\text{ kPa}\) (\(h_3 = h_f = 191.8\text{ kJ/kg}\), \(v_3 = 0.00101\text{ m}^3/\text{kg}\)). After isentropic expansion, \(h_{2s} = 2214.0\text{ kJ/kg}\). Compute: (a) ideal Rankine efficiency, (b) actual efficiency and specific steam consumption if \(\eta_t = 85\%\) and \(\eta_p = 80\%\).

**Solution:**
- **Pump work (ideal):**
  $$w_{p,s} = v_3 (P_b - P_{\text{cond}}) = 0.00101 \times (3000 - 10) = 3.020\text{ kJ/kg}$$
  $$h_{4s} = h_3 + w_{p,s} = 191.8 + 3.020 = 194.820\text{ kJ/kg}$$
- **(a) Ideal Rankine cycle:**
  $$w_{t,s} = h_1 - h_{2s} = 3231.7 - 2214.0 = 1017.70\text{ kJ/kg}$$
  $$q_{\text{in,s}} = h_1 - h_{4s} = 3231.7 - 194.820 = 3036.88\text{ kJ/kg}$$
  $$\eta_{\text{ideal}} = \frac{1017.70 - 3.020}{3036.88} = \frac{1014.68}{3036.88} = \mathbf{33.41\%}$$
- **(b) Actual Rankine cycle:**
  $$w_{t,a} = 0.85 \times 1017.70 = 865.04\text{ kJ/kg}, \qquad w_{p,a} = \frac{3.020}{0.80} = 3.775\text{ kJ/kg}$$
  $$h_{4a} = 191.8 + 3.775 = 195.575\text{ kJ/kg}, \qquad q_{\text{in,a}} = 3231.7 - 195.575 = 3036.13\text{ kJ/kg}$$
  $$\eta_{\text{actual}} = \frac{865.04 - 3.775}{3036.13} = \mathbf{28.37\%}$$
  $$\text{SSC} = \frac{3600}{865.04 - 3.775} = \frac{3600}{861.265} = \mathbf{4.180\text{ kg/kWh}}$$

---

### Module II: Economic Aspects & Tariffs

#### 2.1 Load Curves & Key Economic Factors

- **Load Curve:** Chronological plot of system demand (kW or MW) vs. time (daily, monthly, or annual). The area under it equals total energy generated (kWh).
- **Load Duration Curve (LDC):** Same hourly loads rearranged in **descending order** vs. duration (hours or % of period). Directly shows base-load vs. peak-load energy blocks.
- **Energy Load Curve (Integrated Duration Curve):** Cumulative energy vs. load level, indicating energy supplied by machines operating below a given MW threshold.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 260" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax601b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="360" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Daily Load Curve &amp; Corresponding Load Duration Curve (LDC)</text>
  <!-- Left: Daily Load Curve -->
  <line x1="55" y1="215" x2="325" y2="215" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax601b)"/>
  <line x1="55" y1="215" x2="55" y2="42" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax601b)"/>
  <text x="190" y="240" text-anchor="middle" fill="currentColor" font-size="11">Time of Day (0–24 h)</text>
  <text x="26" y="130" text-anchor="middle" fill="currentColor" font-size="11" transform="rotate(-90 26 130)">Load (MW)</text>
  <text x="190" y="42" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">(a) Chronological Load Curve</text>
  <!-- Step curve (0-6: 40, 6-9: 65, 9-12: 80, 12-17: 70, 17-21: 100, 21-24: 55) y = 215 - 1.55*MW -->
  <path d="M55,215 L55,153 L120,153 L120,114 L152,114 L152,91 L185,91 L185,107 L239,107 L239,60 L282,60 L282,130 L315,130 L315,215 Z" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="2"/>
  <line x1="55" y1="153" x2="315" y2="153" stroke="#10b981" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="55" y1="108" x2="315" y2="108" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="50" y="64" text-anchor="end" fill="currentColor" font-size="9.5">100</text>
  <text x="50" y="111" text-anchor="end" fill="#f59e0b" font-size="9">69</text>
  <text x="50" y="156" text-anchor="end" fill="#10b981" font-size="9">40</text>
  <text x="55" y="227" text-anchor="middle" fill="currentColor" font-size="9">0</text>
  <text x="120" y="227" text-anchor="middle" fill="currentColor" font-size="9">6</text>
  <text x="185" y="227" text-anchor="middle" fill="currentColor" font-size="9">12</text>
  <text x="239" y="227" text-anchor="middle" fill="currentColor" font-size="9">17</text>
  <text x="282" y="227" text-anchor="middle" fill="currentColor" font-size="9">21</text>
  <text x="315" y="227" text-anchor="middle" fill="currentColor" font-size="9">24</text>
  <text x="260" y="75" text-anchor="middle" fill="#ef4444" font-size="9" font-weight="700">Peak</text>
  <text x="165" y="190" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">Base Load Region</text>
  <text x="200" y="102" fill="#f59e0b" font-size="9">Avg Load</text>
  <!-- Right: Load Duration Curve -->
  <line x1="400" y1="215" x2="675" y2="215" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax601b)"/>
  <line x1="400" y1="215" x2="400" y2="42" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax601b)"/>
  <text x="537" y="240" text-anchor="middle" fill="currentColor" font-size="11">Cumulative Duration (Hours)</text>
  <text x="537" y="42" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">(b) Load Duration Curve (Descending)</text>
  <!-- Sorted: 100(4h), 80(3h=7), 70(5h=12), 65(3h=15), 55(3h=18), 40(6h=24) -->
  <!-- x = 400 + h*10.83 -->
  <path d="M400,215 L400,60 L443,60 L443,91 L476,91 L476,107 L530,107 L530,114 L562,114 L562,130 L595,130 L595,153 L660,153 L660,215 Z" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="2"/>
  <rect x="400" y="60" width="43" height="31" fill="rgba(239,68,68,0.22)" stroke="none"/>
  <text x="421" y="79" text-anchor="middle" fill="#ef4444" font-size="8.5" font-weight="700">Peak</text>
  <text x="530" y="185" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">Base Load Plant (24 h)</text>
  <text x="395" y="64" text-anchor="end" fill="currentColor" font-size="9.5">100</text>
  <text x="395" y="156" text-anchor="end" fill="currentColor" font-size="9.5">40</text>
  <text x="400" y="227" text-anchor="middle" fill="currentColor" font-size="9">0</text>
  <text x="443" y="227" text-anchor="middle" fill="currentColor" font-size="9">4</text>
  <text x="530" y="227" text-anchor="middle" fill="currentColor" font-size="9">12</text>
  <text x="595" y="227" text-anchor="middle" fill="currentColor" font-size="9">18</text>
  <text x="660" y="227" text-anchor="middle" fill="currentColor" font-size="9">24</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Chronological daily load curve and corresponding sorted load duration curve (identical enclosed area = daily energy in MWh).</figcaption></figure>

| Factor | Formula | Typical Range & Significance |
| :--- | :--- | :--- |
| **Demand Factor (DF\(_d\))** | \(\frac{\text{Maximum Demand}}{\text{Connected Load}}\) | \(\le 1\); governs service/transformer sizing |
| **Diversity Factor (DF)** | \(\frac{\sum \text{Individual Max Demands}}{\text{Group Simultaneous Max Demand}}\) | \(\ge 1\); higher DF reduces required station capacity |
| **Coincidence Factor (CF)** | \(\frac{1}{\text{Diversity Factor}}\) | \(\le 1\); probability of simultaneous peaks |
| **Contribution Factor (\(c_i\))** | \(\frac{\text{Demand of consumer } i \text{ at system peak}}{\text{Individual MD of consumer } i}\) | \(\text{CF} = \frac{\sum c_i D_i}{\sum D_i}\) |
| **Load Factor (LF)** | \(\frac{\text{Average Load}}{\text{Maximum Demand}} = \frac{\text{kWh generated}}{\text{MD} \times T}\) | \(<1\); higher LF lowers fixed cost per kWh |
| **Plant Capacity Factor (PCF)** | \(\frac{\text{Energy Generated}}{\text{Installed Capacity} \times T}\) | Measures overall utilization of plant investment |
| **Plant Use Factor (PUF)** | \(\frac{\text{Energy Generated}}{\text{Installed Capacity} \times T_{\text{operated}}}\) | Ratio while plant actually runs |
| **Utilisation Factor (UF)** | \(\frac{\text{Maximum Demand}}{\text{Rated Plant Capacity}}\) | Shows peak loading vs. installed margin |

Note the fundamental link: \(\text{PCF} = \text{LF} \times \text{UF}\) when \(T_{\text{total}}\) matches.

#### 2.2 Economics of Power Factor Correction

For active power \(P\) improved from \(\cos\phi_1\) to \(\cos\phi_2\):
- Required capacitor reactive power: \(Q_c = P(\tan\phi_1 - \tan\phi_2)\)
- Annual kVA demand charge saving \(= A \cdot P\left(\sec\phi_1 - \sec\phi_2\right)\) (where \(A\) is annual charge per kVA of MD)
- Annual capacitor cost \(= B \cdot Q_c = B \cdot P(\tan\phi_1 - \tan\phi_2)\) (where \(B\) is annual capital/interest/depreciation cost per kVAR)

Maximizing net annual saving \(S = A P(\sec\phi_1 - \sec\phi_2) - B P(\tan\phi_1 - \tan\phi_2)\) by setting \(\frac{dS}{d\phi_2} = 0\):

$$A \sec\phi_2 \tan\phi_2 = B \sec^2\phi_2 \implies \boxed{\sin\phi_{2,\text{opt}} = \frac{B}{A}}, \qquad \cos\phi_{2,\text{opt}} = \sqrt{1 - \left(\frac{B}{A}\right)^2}$$

Because unity PF requires disproportionately large incremental kVAR for shrinking kVA gain, the **most economical PF is always slightly lagging** (typically 0.96–0.995).

#### 2.3 Electricity Tariffs

1. **Flat Rate Tariff:** Single rate per kWh for each consumer class (lighting vs. power). Simple, but ignores load factor and power factor.
2. **Block Rate Tariff:** Energy billed in slabs with decreasing (or inverted/increasing for conservation) unit rates (e.g., first 100 kWh, next 200 kWh, balance).
3. **Two-Part Tariff (Hopkinson):** \(\text{Bill} = b \cdot \text{kW}_{\text{MD}} + c \cdot \text{kWh}\). Separates fixed capital costs from variable fuel costs.
4. **Maximum Demand Tariff:** Like two-part, but MD is explicitly measured by a dedicated MD indicator over 15- or 30-minute integration windows.
5. **Power Factor Tariff:** Penalizes low PF via (i) **kVA maximum demand tariff**, (ii) **sliding scale PF tariff** (surcharge below benchmark e.g. 0.85/0.90, rebate above), or (iii) **kW + kVAR** pricing.

---

#### Module II Worked Numericals

##### Worked Example 2.1 — Power Station Economic Factors
**Problem:** A generating station of \(6500\text{ kW}\) capacity supplies four feeder groups with individual maximum demands of \(1200\text{ kW}\), \(1800\text{ kW}\), \(2000\text{ kW}\), and \(1500\text{ kW}\). The station simultaneous maximum demand is \(5000\text{ kW}\), annual energy output is \(26.28 \times 10^6\text{ kWh}\), and the plant runs \(8000\text{ hours/year}\). Determine DF, CF, LF, PCF, PUF, and UF.

**Solution:**
- \(\sum \text{MD}_i = 1200 + 1800 + 2000 + 1500 = 6500\text{ kW}\)
- Average demand: \(P_{\text{avg}} = \frac{26.28 \times 10^6}{8760} = 3000.0\text{ kW}\)
- **Diversity Factor:** \(\text{DF} = \frac{6500}{5000} = \mathbf{1.300}\)
- **Coincidence Factor:** \(\text{CF} = \frac{1}{1.300} = \mathbf{0.769}\)
- **Load Factor:** \(\text{LF} = \frac{3000}{5000} = \mathbf{60.00\%}\)
- **Plant Capacity Factor:** \(\text{PCF} = \frac{26.28 \times 10^6}{6500 \times 8760} = \mathbf{46.15\%}\)
- **Plant Use Factor:** \(\text{PUF} = \frac{26.28 \times 10^6}{6500 \times 8000} = \mathbf{50.54\%}\)
- **Utilisation Factor:** \(\text{UF} = \frac{5000}{6500} = \mathbf{76.92\%}\)

##### Worked Example 2.2 — Most Economical Power Factor
**Problem:** A factory draws \(800\text{ kW}\) at \(0.72\text{ pf lagging}\). The maximum demand tariff is `Rs. 1800/kVA/year`. Capacitor banks cost `Rs. 1200/kVAR` with annual interest and depreciation of \(12\%\). Find the most economical power factor, required kVAR, and net annual saving.

**Solution:**
- \(A = 1800\text{ Rs/kVA/yr}\), \(B = 1200 \times 0.12 = 144\text{ Rs/kVAR/yr}\)
- \(\sin\phi_{2,\text{opt}} = \frac{B}{A} = \frac{144}{1800} = 0.08000\)
- \(\cos\phi_{2,\text{opt}} = \sqrt{1 - 0.08^2} = \mathbf{0.9968\text{ lagging}}\), \(\tan\phi_2 = 0.0803\)
- Original: \(\cos\phi_1 = 0.72 \implies \tan\phi_1 = \frac{\sqrt{1-0.72^2}}{0.72} = 0.9639\)
- Required capacitor rating:
  $$Q_c = 800 \times (0.9639 - 0.0803) = \mathbf{706.88\text{ kVAR}}$$
- Annual MD saving: \(1800 \times 800 \times \left(\frac{1}{0.72} - \frac{1}{0.9968}\right) = \text{Rs. } 555{,}370\)
- Annual capacitor cost: \(144 \times 706.88 = \text{Rs. } 101{,}790\)
- **Net annual saving:** \(555{,}370 - 101{,}790 = \mathbf{\text{Rs. } 453{,}580/\text{year}}\).

---

### Module III: Distribution Feeders & Kelvin's Law

#### 3.1 Primary & Secondary Distribution and Topologies

- **Primary distribution:** High-voltage feeders (11 kV / 33 kV, 3-phase 3-wire) radiating from grid substations to distribution transformers.
- **Secondary distribution:** Low-voltage network (415 V line-to-line / 240 V phase, 3-phase 4-wire) supplying consumers via distributors and service mains.
- **Feeder** (current-carrying capacity governs design; no intermediate tappings) vs. **Distributor** (voltage drop governs design; multiple consumer tappings) vs. **Service mains** (final link to consumer meter).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 245" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="370" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Distribution System Topologies: Radial vs. Ring Main Feeder</text>
  <!-- Left: Radial -->
  <text x="180" y="46" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">(a) Radial Distribution</text>
  <rect x="140" y="58" width="80" height="32" rx="5" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="180" y="78" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">Substation</text>
  <line x1="180" y1="90" x2="180" y2="122" stroke="currentColor" stroke-width="2"/>
  <line x1="65" y1="122" x2="295" y2="122" stroke="currentColor" stroke-width="2"/>
  <!-- 3 branches -->
  <line x1="65" y1="122" x2="65" y2="178" stroke="#3b82f6" stroke-width="2"/>
  <line x1="180" y1="122" x2="180" y2="178" stroke="#3b82f6" stroke-width="2"/>
  <line x1="295" y1="122" x2="295" y2="178" stroke="#3b82f6" stroke-width="2"/>
  <circle cx="65" cy="186" r="10" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.5"/>
  <text x="65" y="190" text-anchor="middle" fill="currentColor" font-size="9">L1</text>
  <circle cx="180" cy="186" r="10" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.5"/>
  <text x="180" y="190" text-anchor="middle" fill="currentColor" font-size="9">L2</text>
  <circle cx="295" cy="186" r="10" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.5"/>
  <text x="295" y="190" text-anchor="middle" fill="currentColor" font-size="9">L3</text>
  <!-- Fault X -->
  <text x="180" y="150" text-anchor="middle" fill="#ef4444" font-size="13" font-weight="700">✕</text>
  <text x="180" y="218" text-anchor="middle" fill="currentColor" font-size="9.5">Lowest cost, simple protection</text>
  <text x="180" y="232" text-anchor="middle" fill="#ef4444" font-size="9.5">Single fault interrupts L2 completely</text>
  <!-- Divider -->
  <line x1="365" y1="42" x2="365" y2="232" stroke="currentColor" stroke-width="1" stroke-dasharray="4,4" opacity="0.3"/>
  <!-- Right: Ring Main -->
  <text x="555" y="46" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">(b) Ring Main Distribution</text>
  <rect x="515" y="58" width="80" height="32" rx="5" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.8"/>
  <text x="555" y="78" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">Substation</text>
  <!-- Closed ring -->
  <rect x="425" y="108" width="260" height="82" rx="18" fill="none" stroke="#10b981" stroke-width="2.4"/>
  <line x1="555" y1="90" x2="555" y2="108" stroke="currentColor" stroke-width="2"/>
  <!-- Distribution substations on ring -->
  <rect x="410" y="138" width="30" height="22" rx="3" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="425" y="153" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700">DT1</text>
  <rect x="540" y="179" width="30" height="22" rx="3" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="555" y="194" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700">DT2</text>
  <rect x="670" y="138" width="30" height="22" rx="3" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="685" y="153" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700">DT3</text>
  <!-- Sectionalizer -->
  <rect x="478" y="102" width="16" height="12" fill="rgba(245,158,11,0.35)" stroke="#f59e0b" stroke-width="1.2"/>
  <rect x="616" y="102" width="16" height="12" fill="rgba(245,158,11,0.35)" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="555" y="148" text-anchor="middle" fill="currentColor" font-size="9.5">Two-path supply</text>
  <text x="555" y="162" text-anchor="middle" fill="#f59e0b" font-size="8.5">Amber = Sectionalizers</text>
  <text x="555" y="218" text-anchor="middle" fill="currentColor" font-size="9.5">Higher reliability, less copper &amp; voltage drop</text>
  <text x="555" y="232" text-anchor="middle" fill="#10b981" font-size="9.5">Faulted section isolated; supply maintained</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Comparison of radial and ring main distribution topologies showing fault vulnerability vs. alternate feed continuity.</figcaption></figure>

- **Transformer Application Factor (TAF):** Measures optimum transformer utilization relative to feeder peak load, accounting for diversity, future load growth, and thermal overload capability.
- **Design considerations of distribution feeders:** Voltage regulation (statutory limits typically \(\pm 6\%\) LV, \(\pm 6\%\text{–}9\%\) HV), thermal ampacity, mechanical strength, fault level/short-circuit duty, reliability/contingency switching, and minimum total lifecycle cost.

#### 3.2 Voltage Drop in Feeders / Distributors with Different Loadings

For a distributor of length \(L\) and loop resistance \(r\) (\(\Omega/\text{m}\)):

| Loading Case | Maximum Voltage Drop \(V_{d,\max}\) | Location of Minimum Potential |
| :--- | :--- | :--- |
| Concentrated load \(I\) at end | \(I r L\) | Far end (\(x = L\)) |
| Uniform load \(i\) A/m, fed **one end** | \(\frac{i r L^2}{2}\) | Far end (\(x = L\)) |
| Uniform load \(i\) A/m, fed **both ends** (equal \(V\)) | \(\frac{i r L^2}{8}\) | Midpoint (\(x = L/2\)) |
| Uniform load \(i\) A/m, fed **both ends** (\(V_A > V_B\)) | \(I_A = \frac{iL}{2} + \frac{V_A - V_B}{rL}\) | \(x_{\min} = \frac{I_A}{i}\) |

Notice that feeding a uniformly loaded distributor from both ends at equal voltage cuts the maximum voltage drop to **one-fourth** that of a single-end feed!

#### 3.3 Kelvin's Law (Economical Conductor Cross-Section)

Total annual cost of a transmission/distribution line is the sum of:
1. **Fixed annual charge** (supports, insulators, right-of-way): \(p_1\)
2. **Variable annual capital charge** (interest + depreciation proportional to conductor area \(a\)): \(p_2 a\)
3. **Annual energy loss cost** (\(I^2 R\) loss, inversely proportional to \(a\)): \(\frac{p_3}{a}\)

$$C(a) = p_1 + p_2 a + \frac{p_3}{a}$$

Minimizing \(C(a)\) with respect to \(a\):

$$\frac{dC}{da} = p_2 - \frac{p_3}{a^2} = 0 \implies \boxed{p_2 a = \frac{p_3}{a}}, \qquad a_{\text{opt}} = \sqrt{\frac{p_3}{p_2}}$$

**Statement:** *The most economical conductor cross-section is the one for which the annual variable capital cost (interest and depreciation on conductor material) equals the annual cost of energy wasted in ohmic losses.*

**Limitations:** Ignores mechanical strength minimum, corona/voltage drop limits, changing interest rates/energy tariffs, and the fact that standard conductors come in discrete sizes.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 245" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax601k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="320" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Kelvin's Law — Graphical Determination of Economical Conductor Area</text>
  <line x1="80" y1="200" x2="575" y2="200" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax601k)"/>
  <line x1="80" y1="200" x2="80" y2="40" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax601k)"/>
  <text x="330" y="232" text-anchor="middle" fill="currentColor" font-size="11">Conductor Cross-Sectional Area, a (mm²)</text>
  <text x="38" y="120" text-anchor="middle" fill="currentColor" font-size="11" transform="rotate(-90 38 120)">Annual Cost</text>
  <!-- Fixed cost p1 -->
  <line x1="80" y1="176" x2="555" y2="176" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5,4" opacity="0.7"/>
  <text x="560" y="180" fill="currentColor" font-size="10">p₁ (fixed)</text>
  <!-- Variable capital cost p2*a -->
  <line x1="80" y1="200" x2="545" y2="75" stroke="#3b82f6" stroke-width="2"/>
  <text x="550" y="80" fill="#3b82f6" font-size="10.5" font-weight="700">p₂a (capital)</text>
  <!-- Energy loss cost p3/a -->
  <path d="M128,48 Q165,120 280,146 T545,180" fill="none" stroke="#ef4444" stroke-width="2"/>
  <text x="148" y="54" fill="#ef4444" font-size="10.5" font-weight="700">p₃/a (I²R loss)</text>
  <!-- Total cost curve -->
  <path d="M140,42 Q205,105 280,96 Q380,88 545,42" fill="none" stroke="#10b981" stroke-width="2.5"/>
  <text x="520" y="42" text-anchor="end" fill="#10b981" font-size="10.5" font-weight="700">Total Cost C(a)</text>
  <!-- Intersection point x=280 (capital = loss) -->
  <line x1="280" y1="200" x2="280" y2="96" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="4,3"/>
  <circle cx="280" cy="146" r="4.5" fill="#f59e0b"/>
  <circle cx="280" cy="96" r="4.5" fill="#10b981"/>
  <text x="280" y="216" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">a_opt</text>
  <text x="292" y="143" fill="#f59e0b" font-size="9.5">p₂a = p₃/a</text>
  <text x="280" y="85" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">Minimum C(a)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.2: Kelvin's law cost curves showing that total annual cost reaches its minimum where the variable capital line intersects the hyperbolic energy-loss curve.</figcaption></figure>

---

#### Module III Worked Numericals

##### Worked Example 3.1 — Kelvin's Law
**Problem:** A 3-phase, \(11\text{ kV}\) feeder carries \(2\text{ MW}\) at \(0.8\text{ pf lagging}\) for \(10\text{ hours/day}\), \(365\text{ days/year}\). Annual capital cost per km of 3-phase line is \(\text{Rs. } (15{,}000 + 25{,}000\,a)\) where \(a\) is in \(\text{cm}^2\). Resistivity of conductor is \(1.78 \times 10^{-8}\;\Omega\text{m}\) and energy costs \(\text{Rs. } 6/\text{kWh}\). Find the most economical cross-sectional area.

**Solution:**
- Line current: \(I = \frac{2 \times 10^6}{\sqrt{3} \times 11 \times 10^3 \times 0.8} = 131.216\text{ A}\)
- Resistance per phase per km: \(R = \frac{1.78 \times 10^{-8} \times 1000}{a \times 10^{-4}} = \frac{0.178}{a}\;\Omega/\text{km}\)
- Annual energy loss (3 phases) per km:
  $$E_{\text{loss}} = \frac{3 \times (131.216)^2 \times (0.178/a) \times 3650}{1000} = \frac{33{,}558.9}{a}\;\text{kWh/yr}$$
- Annual loss cost: \(\frac{p_3}{a} = 6 \times \frac{33{,}558.9}{a} = \frac{201{,}353.3}{a}\;\text{Rs/yr}\)
- Equating variable capital and loss cost (\(p_2 = 25{,}000\)):
  $$a_{\text{opt}} = \sqrt{\frac{201{,}353.3}{25{,}000}} = \mathbf{2.838\text{ cm}^2 = 283.8\text{ mm}^2}$$

##### Worked Example 3.2 — Uniformly Loaded Distributor Fed at Both Ends
**Problem:** A \(400\text{ m}\) DC 2-wire distributor has uniform loading of \(0.5\text{ A/m}\) and loop resistance \(0.25\;\Omega/\text{km}\). Find (a) max voltage drop when both ends are held at \(230\text{ V}\), (b) feeding currents and minimum voltage if \(V_A = 230\text{ V}\) and \(V_B = 227\text{ V}\).

**Solution:**
- Loop resistance per meter: \(r = 0.25 / 1000 = 0.00025\;\Omega/\text{m}\), total load \(iL = 200\text{ A}\).
- **(a) Equal feeding voltages:**
  $$V_{d,\max} = \frac{i r L^2}{8} = \frac{0.5 \times 0.00025 \times 400^2}{8} = \mathbf{2.500\text{ V}}$$
- **(b) Unequal feeding voltages (\(V_A = 230\text{ V}, V_B = 227\text{ V}\)):**
  $$I_A = \frac{200}{2} + \frac{230 - 227}{0.00025 \times 400} = 100 + 30 = \mathbf{130.00\text{ A}}, \qquad I_B = 200 - 130 = \mathbf{70.00\text{ A}}$$
  - Distance to minimum potential from end A: \(x_{\min} = \frac{I_A}{i} = \frac{130}{0.5} = \mathbf{260.0\text{ m}}\)
  - Minimum voltage:
    $$V_{\min} = 230 - \frac{0.5 \times 0.00025 \times 260^2}{2} = 230 - 4.225 = \mathbf{225.775\text{ V}}$$

---

### Module IV: Voltage Drop, Losses & Capacitor Compensation

#### 4.1 Voltage Drop Across Distribution Systems

| System | Voltage Drop Expression (per unit length \(r, x\)) | Power Loss |
| :--- | :--- | :--- |
| **DC 2-wire** | \(V_d = I(2r) = I R_{\text{loop}}\) | \(2 I^2 r\) |
| **DC 3-wire** | \(V_d^+ = I_+ r_o + (I_+ - I_-) r_n\); \(V_d^- = I_- r_o - (I_+ - I_-) r_n\) | \((I_+^2 + I_-^2)r_o + (I_+ - I_-)^2 r_n\) |
| **AC 1-phase 2-wire** | \(V_d \approx 2 I (r\cos\phi + x\sin\phi)\) | \(2 I^2 r\) |
| **AC 3-phase 3-wire (bal.)** | \(V_{d,\text{ph}} \approx I(r\cos\phi + x\sin\phi)\), \(V_{d,L} = \sqrt{3} V_{d,\text{ph}}\) | \(3 I^2 r\) |
| **AC 3-phase 4-wire** | Balanced: same as 3-wire; Unbalanced: include \(\mathbf{I}_N Z_N\) neutral drop | \(\sum_{a,b,c} I_k^2 r + I_N^2 r_n\) |

Note for **DC 3-wire unbalanced loads**: the heavier side experiences a lower terminal voltage while the lighter side can actually **rise** in voltage above the normal midpoint minus outer drop due to the neutral drop polarity.

#### 4.2 Load Density Method & Underground Cables
- **Uniform load density** (\(\sigma\) kVA/km² over a service area): For a rectangular strip of length \(L\) and width \(W\) fed from one end, total load \(S = \sigma W L\) acts effectively at \(L/2\) for voltage drop (`Vd` proportional to \(\sigma W L^2 / 2\)), and at \(L/\sqrt{3}\) for \(I^2 R\) losses (`Ploss` \(\propto L^3/3\)).
- **Underground cables vs. overhead lines:** Cables have closely spaced conductors, resulting in **lower series inductance/reactance \(X\)** (reducing reactive voltage drop \(IX\sin\phi\)) but **much higher shunt capacitance \(C\)** (generating leading charging current \(I_c = 2\pi f C V_{\text{ph}}\) that causes Ferranti-like voltage rise under light load).

#### 4.3 Capacitor Banks, Sub-Harmonic Oscillations & Ferroresonance

- **Shunt capacitors** supply local reactive power \(Q_c\), cutting line current from \(I_1\) to \(I_2 = I_1 \frac{\cos\phi_1}{\cos\phi_2}\) and reducing \(I^2 R\) losses by:
  $$\text{\% Loss Reduction} = \left[1 - \left(\frac{\cos\phi_1}{\cos\phi_2}\right)^2\right] \times 100\%$$
- **Series capacitors** cancel line reactance \(X_L\), improving voltage profile instantly, but can excite **sub-harmonic (sub-synchronous) oscillations** with lightly loaded induction motors or synchronous generators at \(f_{\text{sub}} = f \sqrt{X_C / X_{\text{total}}} < f_0\), producing shaft torque pulsations and severe lamp flicker.
- **Ferroresonance:** A nonlinear series resonance occurring between the **saturable magnetizing inductance** of a lightly loaded transformer and the **capacitance** of shunt banks or long underground cables (especially during single-phase switching). Produces sustained overvoltages (2–4 pu), distorted waveforms, overheating, and surge-arrester failure. Mitigated by 3-pole simultaneous switching, damping resistors, or avoiding isolated single-phase open-conductor conditions.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="pv601" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
    <marker id="pvb601" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#3b82f6"/></marker>
    <marker id="pvg601" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#10b981"/></marker>
    <marker id="pvr601" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#ef4444"/></marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Power Factor Correction — Power Triangle &amp; Capacitor Compensation</text>
  <!-- Power Triangle (left) -->
  <line x1="70" y1="185" x2="310" y2="185" stroke="currentColor" stroke-width="2.2" marker-end="url(#pv601)"/>
  <line x1="70" y1="185" x2="310" y2="55" stroke="#ef4444" stroke-width="2.2" marker-end="url(#pvr601)"/>
  <line x1="70" y1="185" x2="310" y2="128" stroke="#10b981" stroke-width="2.2" marker-end="url(#pvg601)"/>
  <!-- Vertical Q segments -->
  <line x1="312" y1="185" x2="312" y2="130" stroke="#10b981" stroke-width="2"/>
  <line x1="312" y1="126" x2="312" y2="57" stroke="#3b82f6" stroke-width="2.6" marker-end="url(#pvb601)"/>
  <text x="190" y="205" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">Active Power P (kW)</text>
  <text x="172" y="102" fill="#ef4444" font-size="11" font-weight="700" transform="rotate(-28 172 102)">S₁ = P / cos φ₁</text>
  <text x="200" y="152" fill="#10b981" font-size="10.5" font-weight="700" transform="rotate(-13 200 152)">S₂ = P / cos φ₂</text>
  <text x="322" y="160" fill="#10b981" font-size="10.5" font-weight="700">Q₂ = P tan φ₂</text>
  <text x="322" y="96" fill="#3b82f6" font-size="10.5" font-weight="700">Qc = P(tan φ₁ − tan φ₂)</text>
  <!-- Angle arcs -->
  <path d="M122,185 A52,52 0 0 0 116,160" fill="none" stroke="#ef4444" stroke-width="1.3"/>
  <text x="128" y="166" fill="#ef4444" font-size="10">φ₁</text>
  <path d="M148,185 A78,78 0 0 0 145,167" fill="none" stroke="#10b981" stroke-width="1.3"/>
  <text x="155" y="177" fill="#10b981" font-size="10">φ₂</text>
  <!-- Summary card (right) -->
  <rect x="468" y="54" width="190" height="135" rx="8" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="563" y="76" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">Key Effects of Shunt C</text>
  <text x="482" y="100" fill="currentColor" font-size="10">• Net Q drops: Q₂ = Q₁ − Qc</text>
  <text x="482" y="120" fill="currentColor" font-size="10">• Line current drops: I₂ &lt; I₁</text>
  <text x="482" y="140" fill="currentColor" font-size="10">• I²R loss drops as (cos φ₁/cos φ₂)²</text>
  <text x="482" y="160" fill="currentColor" font-size="10">• Voltage drop ΔV decreases</text>
  <text x="482" y="178" fill="#10b981" font-size="10" font-weight="600">• Frees transformer/feeder kVA</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: Power triangle demonstrating how a shunt capacitor bank supplies Qc locally to lower apparent power demand from S₁ to S₂ without changing real power P.</figcaption></figure>

---

#### Module IV Worked Numericals

##### Worked Example 4.1 — DC 3-Wire Unbalanced Distributor
**Problem:** A DC 3-wire system maintains \(250\text{ V}\) between each outer and neutral at the feeding point. Each outer conductor has resistance \(0.1\;\Omega\) and the neutral wire has resistance \(0.2\;\Omega\). The positive side supplies \(100\text{ A}\) and the negative side supplies \(80\text{ A}\). Find the neutral current and the voltages across each load.

**Solution:**
- Neutral current (flows back toward station): \(I_N = I_+ - I_- = 100 - 80 = \mathbf{20.0\text{ A}}\)
- Positive-side load voltage:
  $$V_+ = 250 - I_+ r_o - I_N r_n = 250 - 100(0.1) - 20(0.2) = 250 - 10 - 4 = \mathbf{236.00\text{ V}}$$
- Negative-side load voltage:
  $$V_- = 250 - I_- r_o + I_N r_n = 250 - 80(0.1) + 20(0.2) = 250 - 8 + 4 = \mathbf{246.00\text{ V}}$$

##### Worked Example 4.2 — 3-Phase Feeder Voltage Drop & Loss Reduction with Capacitors
**Problem:** A \(5\text{ km}\), 3-phase, \(11\text{ kV}\) feeder has \(R = 0.4\;\Omega/\text{km}\) and \(X = 0.35\;\Omega/\text{km}\) per phase. It delivers \(2500\text{ kW}\) at \(0.7\text{ pf lagging}\). A shunt capacitor bank improves the receiving-end PF to \(0.95\text{ lagging}\). Calculate: (a) required \(Q_c\), (b) line-to-line voltage drop before and after correction, (c) line power loss before and after, and percentage loss reduction.

**Solution:**
- Total feeder impedance: \(R_f = 0.4 \times 5 = 2.0\;\Omega\), \(X_f = 0.35 \times 5 = 1.75\;\Omega\). Phase voltage \(V_{\text{ph}} = \frac{11000}{\sqrt{3}} = 6350.85\text{ V}\).
- Angles: \(\tan\phi_1 = \tan(\cos^{-1} 0.7) = 1.0202\), \(\tan\phi_2 = \tan(\cos^{-1} 0.95) = 0.3287\).
- **(a) Required capacitor kVAR:**
  $$Q_c = 2500(1.0202 - 0.3287) = \mathbf{1728.80\text{ kVAR}}$$
- **(b) Voltage drop (approximate formula \(V_{d,L} = \frac{P R_f + Q X_f}{V_L}\)):**
  - Before: \(Q_1 = 2500 \times 1.0202 = 2550.5\text{ kVAR} \implies V_{d1,L} = \frac{2500(2.0) + 2550.5(1.75)}{11} = \mathbf{860.31\text{ V}\;(7.82\%)}\)
  - After: \(Q_2 = 2500 \times 0.3287 = 821.7\text{ kVAR} \implies V_{d2,L} = \frac{2500(2.0) + 821.7(1.75)}{11} = \mathbf{585.27\text{ V}\;(5.32\%)}\)
- **(c) Power loss & reduction:**
  - \(I_1 = \frac{2500}{\sqrt{3} \times 11 \times 0.7} = 187.45\text{ A} \implies P_{\text{loss},1} = 3(187.45)^2(2.0)/1000 = \mathbf{210.83\text{ kW}}\)
  - \(I_2 = \frac{2500}{\sqrt{3} \times 11 \times 0.95} = 138.12\text{ A} \implies P_{\text{loss},2} = 3(138.12)^2(2.0)/1000 = \mathbf{114.47\text{ kW}}\)
  - Loss reduction: \(\left(1 - \frac{114.47}{210.83}\right)\times 100\% = \mathbf{45.71\%}\)

---

### Module V: Energy Management & Auditing

#### 5.1 Need for Energy Management & Demand Side Management (DSM)
Rising fuel costs, grid peak stress, carbon targets, and tariff penalties make energy management an engineering imperative. **Demand Side Management (DSM)** reshapes consumer load profiles through six classic techniques: **peak clipping**, **valley filling**, **load shifting**, **strategic conservation**, **strategic load growth**, and **flexible load shape**.

#### 5.2 Types of Energy Audit (BEE India Framework)
1. **Preliminary (Walk-through) Audit:** Quick, low-cost survey using existing utility bills and visual checks to pinpoint obvious no-/low-cost wastage, establish baseline energy intensity, and prioritize areas for detailed study.
2. **Targeted (Mini) Audit:** Focused instrumentation and analysis on a specific energy-intensive utility (e.g., compressed air, lighting, or a motor line).
3. **Detailed (Comprehensive / Investment-Grade) Audit:** Exhaustive plant-wide energy balance using calibrated analyzers (power quality loggers, lux meters, ultrasonic flow meters, thermal cameras), quantifying baseline losses, **Energy Conservation Measures (ECMs)**, capital cost, annual savings, and financial metrics (simple payback, NPV, IRR).

#### 5.3 Electrical Load Management & Maximum Demand Control
- **Load factor improvement:** Rescheduling non-critical batch loads (compressors, arc furnaces, pumping) to off-peak hours.
- **Automatic Maximum Demand Controller (AMDC):** Continuously forecasts 15/30-min integrated kVA; sheds prioritized non-essential loads sequentially if projected demand approaches contract limit.
- **Transformer & distribution losses:** Distribution transformers run 24/7, so their performance is judged by **All-Day Efficiency**:
  $$\eta_{\text{all-day}} = \frac{\text{kWh output over 24 h}}{\text{kWh output} + 24 P_i + \sum_{k} t_k x_k^2 P_{cu,\text{FL}}}$$
  where \(x_k\) is the fractional kVA loading during duration \(t_k\).

#### 5.4 Energy Savings in Motors & Lighting Systems
- **Motors:** Right-sizing lightly loaded motors (\(<50\%\) load), replacing rewound/IE1 motors with **IE3/IE4 high-efficiency motors**, applying **Variable Frequency Drives (VFDs)** on centrifugal pumps/fans (where affinity law gives \(P \propto N^3\)), and minimizing voltage unbalance.
- **Lighting:** Replacing incandescent/T12/metal-halide lamps with **LED luminaires** (high luminous efficacy, lm/W), daylight harvesting, occupancy/PIR sensors, task lighting, and electronic ballasts/dimming.

---

#### Module V Worked Numericals

##### Worked Example 5.1 — High-Efficiency Motor Retrofit & Payback
**Problem:** A \(37\text{ kW}\) motor runs at \(80\%\) rated output for \(5000\text{ h/year}\). An old motor (\(\eta_1 = 88\%\)) is replaced by an IE3 motor (\(\eta_2 = 93.5\%\)) at an incremental cost of `Rs. 48,000`. If energy costs `Rs. 7.50/kWh`, compute annual energy savings, monetary savings, and simple payback period.

**Solution:**
- Output power: \(P_{\text{out}} = 37 \times 0.80 = 29.60\text{ kW}\)
- Demand reduction:
  $$\Delta P = P_{\text{out}}\left(\frac{1}{\eta_1} - \frac{1}{\eta_2}\right) = 29.60\left(\frac{1}{0.88} - \frac{1}{0.935}\right) = 29.60(0.06684) = \mathbf{1.979\text{ kW}}$$
- Annual energy saved: \(\Delta E = 1.979 \times 5000 = \mathbf{9893.0\text{ kWh/year}}\)
- Annual cost saving: \(9893.0 \times 7.50 = \mathbf{\text{Rs. } 74{,}198/\text{year}}\)
- Simple payback: \(\frac{48{,}000}{74{,}198} = \mathbf{0.65\text{ years}\;(7.8\text{ months})}\)

##### Worked Example 5.2 — Distribution Transformer All-Day Efficiency
**Problem:** A \(100\text{ kVA}\) distribution transformer has core loss \(P_i = 0.8\text{ kW}\) and full-load copper loss \(P_{cu,\text{FL}} = 1.6\text{ kW}\). Daily load cycle: 6 h at 100% load (0.8 pf), 10 h at 50% load (0.9 pf), 8 h no-load. Calculate its all-day efficiency.

**Solution:**
- Output energy: \(E_{\text{out}} = 6(100 \times 0.8) + 10(50 \times 0.9) = 480 + 450 = 930.0\text{ kWh}\)
- Core loss (24 h): \(E_i = 24 \times 0.8 = 19.2\text{ kWh}\)
- Copper loss: \(E_{cu} = 6(1.6 \times 1^2) + 10(1.6 \times 0.5^2) = 9.6 + 4.0 = 13.6\text{ kWh}\)
- **All-day efficiency:**
  $$\eta_{\text{all-day}} = \frac{930.0}{930.0 + 19.2 + 13.6} = \frac{930.0}{962.8} = \mathbf{96.59\%}$$

---

### Practice Problems

1. A hydroelectric station operates with \(25\text{ m}^3/\text{s}\) discharge under a net head of \(80\text{ m}\) with overall efficiency \(82\%\). Find the electrical output in MW.
   *Ans: \(16.09\text{ MW}\).*
2. A power station has installed capacity \(80\text{ MW}\), simultaneous MD \(60\text{ MW}\), diversity factor \(1.25\), and annual load factor \(55\%\). Compute the sum of individual MDs, annual energy generated, PCF, and UF.
   *Ans: \(75.0\text{ MW}\), \(289{,}080\text{ MWh}\), \(41.25\%\), \(75.0\%\).*
3. A \(300\text{ m}\) DC 2-wire distributor (loop resistance \(0.2\;\Omega/\text{km}\)) fed from one end carries \(40\text{ A}\) at \(100\text{ m}\), \(60\text{ A}\) at \(200\text{ m}\), and \(50\text{ A}\) at \(300\text{ m}\). Calculate the total voltage drop.
   *Ans: \(6.20\text{ V}\).*
4. A \(1000\text{ kW}\) load at \(0.75\text{ pf lagging}\) is billed at `Rs. 1500/kVA/year`. Annual cost of capacitor bank is `Rs. 90/kVAR/year`. Determine the optimum power factor and kVAR needed.
   *Ans: \(0.9982\text{ lagging}\), \(821.81\text{ kVAR}\).*
5. An industrial consumer has a steady load of \(1000\text{ kW}\) at \(0.8\text{ pf lagging}\) for \(4000\text{ h/year}\) on a two-part tariff of `Rs. 250/kVA` MD plus `Rs. 5.00/kWh`. Calculate the annual bill and average cost per kWh.
   *Ans: `Rs. 2,03,12,500`, `Rs. 5.08/kWh`.*
