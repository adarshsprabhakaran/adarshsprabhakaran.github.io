---
title: "EE 010 306 (ME) — Mechanical Technology"
linkTitle: "Mechanical Technology"
weight: 60
description: "MGU B.Tech EE (2010 Scheme) · Semester 3 · EE 010 306 (ME) — Mechanical Technology (4 credits)."
tags: ["B.Tech EE", "Semester 3", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 306 (ME)`
- **Semester:** Semester 3
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 11–12)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To impart the basic concepts of Fluid properties, hydraulic machines and pumping machinery
- To develop an idea about pressure measurements working and properties of hydraulic machines and various types of pumping machineries.

---

### Module 1 — (12 hours)

*Syllabus Coverage:* Properties of Fluids: Pressure, density, bulk modulus, dynamic and kinematic viscosity, surface tension, capillary – fluid at rest, Pascal's law, applications, pressure head, vapor pressure, pressure measurement, manometers, gauges and pressure on immersed surfaces – floating body.

#### 1.1 Fundamental Fluid Properties

| Property | Symbol & Unit | Defining Relation | Physical Insight |
|---|---|---|---|
| Density | \(\rho\) (\(\text{kg/m}^3\)) | \(\rho = m/V\) | Water \(\approx 1000\text{ kg/m}^3\) |
| Specific Weight / Gravity | \(\gamma, S\) | \(\gamma = \rho g,\; S = \rho/\rho_w\) | Weight per unit volume |
| Bulk Modulus | \(K\) (Pa) | \(K = -V\frac{dP}{dV} = \rho\frac{dP}{d\rho}\) | Compressibility \(\beta = 1/K\) |
| Dynamic Viscosity | \(\mu\) (\(\text{Pa}\cdot\text{s}\)) | \(\tau = \mu\frac{du}{dy}\) (Newton's law) | Internal shear resistance |
| Kinematic Viscosity | \(\nu\) (\(\text{m}^2/\text{s}\)) | \(\nu = \mu / \rho\) | \(1\text{ stoke} = 10^{-4}\text{ m}^2/\text{s}\) |
| Surface Tension | \(\sigma\) (N/m) | Droplet \(\Delta P = 4\sigma/d\); soap bubble \(\Delta P = 8\sigma/d\) | Cohesive interface energy |
| Capillary Rise | \(h\) (m) | \(h = \dfrac{4\sigma\cos\theta}{\rho g d}\) | Wetting (\(\theta<90^\circ\)): rise; Hg: fall |

- **Vapor Pressure:** Equilibrium pressure at which a liquid boils at a given temperature. If local fluid pressure drops below vapor pressure \(p_v\), **cavitation** vapor bubbles form and collapse violently.

#### 1.2 Fluid Statics, Manometers, Immersed Surfaces & Buoyancy

- **Pascal's Law:** Pressure applied to a confined static fluid transmits equally in all directions (\(F_2/A_2 = F_1/A_1\) — hydraulic press, jacks, brakes).
- **Hydrostatic Law:** \(p = \rho g h\), pressure head \(h = p/(\rho g)\). Absolute pressure \(p_{\text{abs}} = p_{\text{atm}} + p_{\text{gauge}} = p_{\text{atm}} - p_{\text{vac}}\).
- **Pressure Measurement:** Piezometer, simple U-tube & **differential U-tube manometers**, Bourdon tube pressure gauge.
- **Total Hydrostatic Force on Immersed Plane Surface** (inclined at angle \(\theta\) to free surface, area \(A\), centroid depth \(\bar{h}\)):
  $$F = \rho g A \bar{h}, \qquad h^* = \bar{h} + \frac{I_G \sin^2\theta}{A \bar{h}}$$
  Note that **center of pressure \(P\)** always lies *below* the centroid \(G\) (\(h^* > \bar{h}\)).
- **Floating Body Stability:** Archimedes' buoyant force \(F_B = \rho g V_{\text{displaced}}\). **Metacentric height** \(GM = \dfrac{I_{\text{waterline}}}{V_{\text{disp}}} - BG\). For stability: **\(M\) above \(G\) (\(GM > 0\))**.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 650 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="155" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">Differential U-Tube Manometer</text><circle cx="70" cy="68" r="22" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/><text x="70" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">A</text><circle cx="240" cy="84" r="22" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/><text x="240" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">B</text><path d="M 92 68 L 116 68 L 116 148 A 39 39 0 0 0 194 148 L 194 84 L 218 84" fill="none" stroke="currentColor" stroke-width="2"/><path d="M 118 128 L 118 148 A 37 37 0 0 0 192 148 L 192 108 L 180 108 L 180 148 A 25 25 0 0 1 130 148 L 130 128 Z" fill="rgba(239,68,68,0.45)"/><line x1="112" y1="128" x2="205" y2="128" stroke="#10b981" stroke-width="1" stroke-dasharray="3,2"/><text x="210" y="122" font-size="9.5" fill="#ef4444" font-weight="600">h_m</text><text x="155" y="176" text-anchor="middle" font-size="9.5" fill="currentColor">Hg manometric fluid (S_m)</text><line x1="315" y1="15" x2="315" y2="190" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="485" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">Immersed Inclined Plane</text><line x1="345" y1="54" x2="615" y2="54" stroke="#3b82f6" stroke-width="2"/><text x="368" y="47" font-size="9.5" fill="#3b82f6">Free Surface</text><line x1="400" y1="54" x2="545" y2="180" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="468" y1="113" x2="518" y2="156" stroke="#10b981" stroke-width="6"/><circle cx="493" cy="134" r="3.5" fill="#3b82f6"/><text x="502" y="131" font-size="10" fill="#3b82f6" font-weight="700">G (h̄)</text><circle cx="502" cy="143" r="3.5" fill="#ef4444"/><text x="513" y="148" font-size="10" fill="#ef4444" font-weight="700">P (h*)</text><line x1="493" y1="54" x2="493" y2="134" stroke="#3b82f6" stroke-width="1" stroke-dasharray="2,2"/><line x1="502" y1="54" x2="502" y2="143" stroke="#ef4444" stroke-width="1" stroke-dasharray="2,2"/><text x="424" y="69" font-size="10" fill="currentColor">θ</text><text x="485" y="196" text-anchor="middle" font-size="9.5" fill="currentColor">F = ρgAh̄;  h* = h̄ + I_G sin²θ / (Ah̄) &gt; h̄</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 1.1: Differential U-tube mercury manometer between pipes A and B (left), and centroid G vs. deeper center of pressure P on an immersed plane (right).</figcaption></figure>

#### Worked Example — Module 1

**Example 1.1:** A vertical rectangular sluice gate is \(2\text{ m}\) wide and \(3\text{ m}\) deep, with its top edge \(1\text{ m}\) below the free water surface. Find the total hydrostatic force \(F\) and depth of center of pressure \(h^*\).
- \(A = 2 \times 3 = 6\text{ m}^2\); \(\bar{h} = 1 + 1.5 = 2.5\text{ m}\); \(I_G = \frac{b d^3}{12} = \frac{2 \times 27}{12} = 4.5\text{ m}^4\).
- \(F = 1000 \times 9.81 \times 6 \times 2.5 = 147{,}150\text{ N} = \mathbf{147.15\text{ kN}}\).
- \(h^* = 2.5 + \dfrac{4.5 \times \sin^2 90^\circ}{6 \times 2.5} = 2.5 + 0.3 = \mathbf{2.8\text{ m}}\).

---

### Module II — (12 hours)

*Syllabus Coverage:* Fluid in Motion: Euler's equation in one dimension. One dimensional incompressible Bernoulli's equation. Flow through Orifices – measurement of fluid velocity, pitot tube – discharge measurement, venturimeter, orifice meter, Rotameter and notches. Flow of compressible fluids through pipes – types of flow – critical Reynolds number – friction factors for laminar and turbulent flow – minor losses – transmission of power through pipes.

#### 2.1 Euler's & Bernoulli's Equations + Flow Meters

**Euler's 1D equation along a streamline** (inviscid, steady): \(\dfrac{dp}{\rho} + v\,dv + g\,dz = 0\).
Integrating for incompressible flow yields **Bernoulli's Equation**:
$$\frac{p_1}{\rho g} + \frac{v_1^2}{2g} + z_1 = \frac{p_2}{\rho g} + \frac{v_2^2}{2g} + z_2 = \text{constant (Total Head)}$$
- **Orifice coefficients:** Contraction \(C_c = A_c/A_0\), Velocity \(C_v = v/\sqrt{2gH}\), Discharge \(C_d = C_c C_v\).
- **Pitot tube** (point velocity): \(v = C_v\sqrt{2gh}\).
- **Venturimeter & Orifice meter** (discharge):
  $$Q = \frac{C_d A_1 A_2}{\sqrt{A_1^2 - A_2^2}}\sqrt{2gh}$$
  (\(C_d \approx 0.96\text{–}0.98\) for Venturimeter — low head loss; \(C_d \approx 0.62\text{–}0.65\) for Orifice meter — compact/cheap).
- **Rotameter:** Variable-area tapered glass tube with float; vertical equilibrium gives linear scale vs. \(Q\).
- **Notches:** Rectangular: \(Q = \frac{2}{3}C_d b\sqrt{2g}\,H^{3/2}\); Triangular (V-notch, angle \(\theta\)): \(Q = \frac{8}{15}C_d\tan(\theta/2)\sqrt{2g}\,H^{5/2}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 200" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><line x1="60" y1="30" x2="580" y2="30" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="6,3"/><text x="585" y="34" font-size="10" fill="#ef4444" font-weight="700">TEL</text><path d="M 60 56 L 195 56 Q 270 100 300 100 Q 340 100 455 62 L 580 62" fill="none" stroke="#3b82f6" stroke-width="1.8"/><text x="585" y="66" font-size="10" fill="#3b82f6" font-weight="700">HGL</text><path d="M 60 112 L 195 112 L 285 130 L 315 130 L 455 112 L 580 112" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M 60 172 L 195 172 L 285 154 L 315 154 L 455 172 L 580 172" fill="none" stroke="currentColor" stroke-width="2.2"/><line x1="150" y1="56" x2="150" y2="112" stroke="#3b82f6" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="300" y1="100" x2="300" y2="130" stroke="#3b82f6" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="300" y1="56" x2="300" y2="100" stroke="#10b981" stroke-width="1.6"/><text x="308" y="80" font-size="10" fill="#10b981" font-weight="700">h (drop)</text><text x="145" y="146" text-anchor="middle" font-size="10.5" fill="currentColor">Inlet (1): A₁, v₁</text><text x="300" y="146" text-anchor="middle" font-size="10" fill="currentColor">Throat (2)</text><text x="485" y="146" text-anchor="middle" font-size="10.5" fill="currentColor">Diverging Cone</text><text x="320" y="191" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.85">Bernoulli trade-off: high velocity at throat drops static pressure head (p₂/ρg), driving manometer deflection h.</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 2.1: Venturimeter cross-section overlaid with Total Energy Line (TEL) and Hydraulic Grade Line (HGL) showing piezometric drop h at the throat.</figcaption></figure>

#### 2.2 Pipe Flow, Friction Factor, Minor Losses & Power Transmission

- **Reynolds Number:** \(Re = \dfrac{\rho v D}{\mu}\). Laminar: \(Re < 2000\); Critical/Transition: \(2000\text{–}4000\); Turbulent: \(Re > 4000\).
- **Darcy–Weisbach Friction Loss:** \(h_f = \dfrac{f L v^2}{2 g D}\) (using Darcy friction factor \(f = 4 f_{\text{Fanning}}\)):
  - Laminar: \(f = \dfrac{64}{Re}\).
  - Turbulent (smooth pipe, Blasius): \(f = \dfrac{0.3164}{Re^{1/4}}\).
- **Minor Losses:** Sudden expansion \(\frac{(v_1-v_2)^2}{2g}\), sudden contraction \(0.5\frac{v_2^2}{2g}\), entry \(0.5\frac{v^2}{2g}\), exit \(\frac{v^2}{2g}\), bends/valves \(K\frac{v^2}{2g}\).
- **Power Transmission through Pipes:** Supply head \(H\), delivered power \(P = \rho g Q (H - h_f)\). Maximum power is transmitted when **\(h_f = H/3\)**, yielding maximum transmission efficiency **\(\eta_{\max} = \dfrac{H - H/3}{H} = 66.67\%\)**.
- **Compressible pipe flow:** Account for density variation with pressure (isothermal \(p/\rho = C\) or adiabatic \(p/\rho^\gamma = C\)); choked flow occurs when Mach number reaches 1.

#### Worked Example — Module 2

**Example 2.1 (Power Transmission):** Water flows through a \(1\text{ km}\) pipe of diameter \(0.3\text{ m}\) (\(f = 0.02\)) under a supply head of \(H = 90\text{ m}\). Find maximum power transmitted and corresponding flow rate.
- For max power: \(h_f = \frac{H}{3} = 30\text{ m}\).
- \(30 = \dfrac{0.02 \times 1000 \times v^2}{2 \times 9.81 \times 0.3} \implies v^2 = \dfrac{30 \times 5.886}{20} = 8.829 \implies v = 2.971\text{ m/s}\).
- \(Q = A v = \frac{\pi}{4}(0.3)^2(2.971) = 0.210\text{ m}^3/\text{s}\).
- \(P_{\max} = 1000 \times 9.81 \times 0.210 \times (90 - 30) = \mathbf{123.6\text{ kW}}\).

---

### Module III — (12 hours)

*Syllabus Coverage:* Hydraulic Turbines: Evolution of present day hydraulic turbines from the water wheel – classification – degree of reaction – Pelton wheel, Francis and Kaplan Turbines – constructional details and characteristics only (no problems based on velocity triangles) – governing of turbines – draft tube – specific speed.

#### 3.1 Evolution, Classification & Turbine Comparison

From undershot/overshot water wheels to high-speed hydro turbines converting hydraulic head into shaft torque. **Degree of Reaction \(R = \dfrac{\text{Pressure head drop in runner}}{\text{Total head drop in runner}}\)**.

| Feature | **Pelton Wheel** | **Francis Turbine** | **Kaplan Turbine** |
|---|---|---|---|
| Type / Action | **Impulse** (\(R = 0\)) | **Reaction** (mixed flow, \(0<R<1\)) | **Reaction** (axial flow, \(R \approx 1\)) |
| Head Range | **High head** (\(> 200\text{ m}\)) | Medium head (\(30\text{–}200\text{ m}\)) | **Low head** (\(< 30\text{ m}\)) |
| Discharge | Low | Medium | **Very High** |
| Specific Speed \(N_s\) (SI) | \(10\text{–}50\) | \(60\text{–}300\) | \(300\text{–}1000\) |
| Control / Flow Regulation | Spear nozzle + deflector | Adjustable wicket/guide vanes | Guide vanes + **adjustable runner blades** |
| Draft Tube | Not required (atm. discharge) | **Essential** (recovers kinetic head) | **Essential** |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 650 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="160" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">Pelton Wheel (Impulse)</text><circle cx="170" cy="95" r="46" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="170" cy="95" r="10" fill="#3b82f6"/><path d="M 164 42 Q 170 30 176 42" fill="none" stroke="#3b82f6" stroke-width="2.5"/><path d="M 218 89 Q 230 95 218 101" fill="none" stroke="#3b82f6" stroke-width="2.5"/><path d="M 164 148 Q 170 160 176 148" fill="none" stroke="#3b82f6" stroke-width="2.5"/><path d="M 122 89 Q 110 95 122 101" fill="none" stroke="#3b82f6" stroke-width="2.5"/><polygon points="38,144 96,144 106,151 96,158 38,158" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.6"/><polygon points="90,151 74,147 74,155" fill="#ef4444"/><line x1="106" y1="151" x2="162" y2="151" stroke="#3b82f6" stroke-width="3"/><text x="68" y="136" text-anchor="middle" font-size="9.5" fill="#3b82f6">Nozzle &amp; Spear</text><text x="170" y="185" text-anchor="middle" font-size="9.5" fill="currentColor">High head, tangential jet, atm. casing</text><line x1="320" y1="15" x2="320" y2="190" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="485" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#10b981">Reaction Turbine + Draft Tube</text><rect x="405" y="48" width="160" height="44" rx="18" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/><rect x="452" y="56" width="66" height="28" rx="4" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="1.5"/><text x="485" y="74" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">Runner</text><line x1="485" y1="30" x2="485" y2="56" stroke="currentColor" stroke-width="3"/><text x="495" y="39" font-size="9.5" fill="currentColor">Shaft</text><polygon points="462,84 508,84 532,162 438,162" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/><text x="485" y="128" text-anchor="middle" font-size="10" fill="#f59e0b" font-weight="600">Draft Tube</text><line x1="395" y1="150" x2="575" y2="150" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="5,3"/><text x="548" y="144" font-size="9" fill="#3b82f6">Tailrace</text><text x="485" y="185" text-anchor="middle" font-size="9.5" fill="currentColor">Converts exit velocity head → suction head</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 3.1: Comparison of an atmospheric impulse Pelton wheel with spear nozzle (left) and a submerged reaction turbine with diverging draft tube (right).</figcaption></figure>

- **Governing of Turbines:** Oil-pressure governor maintains constant alternator speed \(N\) (hence 50 Hz frequency!) as electrical load fluctuates — moving the **spear + jet deflector** (Pelton) or **guide vanes** (Francis/Kaplan).
- **Specific Speed (Turbine):** \(N_s = \dfrac{N\sqrt{P}}{H^{5/4}}\) (with \(N\) in rpm, \(P\) in kW, \(H\) in m) — speed of a geometrically similar turbine developing 1 kW under 1 m head.
- **Draft Tube:** Expanding conduit from reaction turbine exit to tailrace; prevents wasting exit kinetic energy \(\frac{v_2^2}{2g}\) and enables turbine mounting above tailwater level without losing static head.

#### Worked Example — Module 3

**Example 3.1:** A turbine develops \(12\text{ MW}\) at \(300\text{ rpm}\) under a net head of \(64\text{ m}\). Find its specific speed and classify the turbine.
- \(N_s = \dfrac{300\sqrt{12{,}000}}{64^{5/4}} = \dfrac{300 \times 109.54}{181.02} = \mathbf{181.5}\).
- **Answer:** \(N_s \approx 181.5\) → **Francis turbine** (medium head, \(60 < N_s < 300\)).

---

### Module IV — (12 hours)

*Syllabus Coverage:* Pumping Machinery: General classification – Dynamic pumps – working of centrifugal pumps, priming, vapour pressure, wear rings, hydraulic balancing, Classification of impellers, single and double suction impellers – types of casings – effect of vapour pressure on lifting of liquid – specific speed – performance pump characteristics: main, operating, ISO efficiency characteristics curves – NPSH – multistage pumps – propeller pumps – pump in parallel & series operation – Theory, efficiency, performance curves & application of self-priming pump, jet pump, airlift pump, slurry pump & hydraulic ram (description only).

#### 4.1 Centrifugal Pumps & Performance Curves

- **Working & Components:** Rotating **impeller** accelerates fluid radially outward; **casing** (*volute*, *vortex*, or *diffuser*) converts kinetic energy into static pressure head. **Priming** fills casing & suction pipe before start (air cannot build head!). **Wear rings** curb internal recirculation leakage; **hydraulic balancing** (balance holes / opposing impellers) offsets axial thrust.
- **Impeller Types:** *Closed* (clean water, highest \(\eta\)), *Semi-open* (light solids), *Open* (slurry/sewage); *Single-suction* vs. *Double-suction* (balances axial thrust, doubles \(Q\)).
- **Specific Speed (Pump):** \(N_s = \dfrac{N\sqrt{Q}}{H^{3/4}}\) (`rpm`, `m³/s`, `m`).
- **NPSH (Net Positive Suction Head):** Must satisfy \(\text{NPSH}_{\text{available}} > \text{NPSH}_{\text{required}}\) to prevent cavitation:
  $$\text{NPSH}_a = \frac{p_{\text{atm}} - p_v}{\rho g} - h_s - h_{fs}$$
- **Series vs. Parallel Operation:**
  - **Series** (or multistage): **Adds heads** at same discharge (\(H = H_1 + H_2,\; Q\) constant) → deep borewells / boiler feed.
  - **Parallel:** **Adds discharges** at same head (\(Q = Q_1 + Q_2,\; H\) constant) → high-flow cooling/irrigation.
- **Special Pumps (brief):** *Self-priming* (internal recirculation trap), *Jet pump* (Venturi ejector, deep wells), *Airlift pump* (compressed air bubbles lower density — no submerged moving parts), *Slurry pump* (rubber/hard-iron open impeller), *Hydraulic ram* (water-hammer energy pumps small fraction to higher head with zero electricity).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="160" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">Main Characteristics (Const. N)</text><line x1="50" y1="170" x2="280" y2="170" stroke="currentColor" stroke-width="1.3"/><line x1="50" y1="170" x2="50" y2="35" stroke="currentColor" stroke-width="1.3"/><text x="275" y="187" font-size="10.5" fill="currentColor">Q</text><path d="M 50 58 Q 165 58 260 156" fill="none" stroke="#3b82f6" stroke-width="2.2"/><text x="108" y="54" font-size="10" fill="#3b82f6" font-weight="600">H (Head)</text><path d="M 50 170 Q 150 28 258 148" fill="none" stroke="#10b981" stroke-width="2.2"/><text x="155" y="64" font-size="10" fill="#10b981" font-weight="600">η (BEP)</text><path d="M 50 144 Q 165 110 265 76" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,3"/><text x="242" y="72" font-size="10" fill="#ef4444" font-weight="600">P (Shaft)</text><line x1="320" y1="15" x2="320" y2="190" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="485" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8b5cf6">Series vs. Parallel Operation</text><line x1="365" y1="170" x2="605" y2="170" stroke="currentColor" stroke-width="1.3"/><line x1="365" y1="170" x2="365" y2="35" stroke="currentColor" stroke-width="1.3"/><text x="600" y="187" font-size="10.5" fill="currentColor">Q</text><text x="357" y="42" text-anchor="end" font-size="10.5" fill="currentColor">H</text><path d="M 365 104 Q 430 106 475 168" fill="none" stroke="currentColor" stroke-width="2"/><text x="424" y="128" font-size="9.5" fill="currentColor">Single</text><path d="M 365 44 Q 430 46 475 168" fill="none" stroke="#ef4444" stroke-width="2.1"/><text x="422" y="54" font-size="10" fill="#ef4444" font-weight="600">Series (2H)</text><path d="M 365 104 Q 490 106 585 168" fill="none" stroke="#10b981" stroke-width="2.1"/><text x="530" y="116" font-size="10" fill="#10b981" font-weight="600">Parallel (2Q)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 4.1: Centrifugal pump constant-speed H–Q, η–Q, and P–Q characteristic curves (left), and combined H–Q curves for identical pumps in series vs. parallel (right).</figcaption></figure>

#### Worked Example — Module 4

**Example 4.1:** A centrifugal pump delivers \(0.05\text{ m}^3/\text{s}\) against a total head of \(24\text{ m}\) with overall efficiency \(75\%\). Find shaft input power.
- \(P_{\text{shaft}} = \dfrac{\rho g Q H}{\eta_o} = \dfrac{1000 \times 9.81 \times 0.05 \times 24}{0.75} = \dfrac{11{,}772}{0.75} = \mathbf{15.70\text{ kW}}\).

---

### Module V — (12 hours)

*Syllabus Coverage:* Positive Displacement Pumps: reciprocating pumps, effect of vapour pressure on lifting of liquid – indicator diagram – acceleration head – effect of friction – use of air vessels – work saved – slip – efficiency – pump characteristics – applications – Cavitation and its effects in fluid machines – Rotary pumps: Gear, Screw, vane, root pumps – rotary axial & rotary radial piston pumps – theory, efficiency, performance curves – applications (Description only).

#### 5.1 Reciprocating Pumps, Indicator Diagram & Air Vessels

- **Theoretical Discharge:** Single-acting \(Q_{\text{th}} = \dfrac{ALN}{60}\); Double-acting \(Q_{\text{th}} = \dfrac{2ALN}{60}\).
- **Slip:** \(S = Q_{\text{th}} - Q_{\text{act}}\); \(\%\text{Slip} = \dfrac{Q_{\text{th}} - Q_{\text{act}}}{Q_{\text{th}}}\times 100\%\) (negative slip can occur in short high-speed pipes due to inertia opening the delivery valve early).
- **Acceleration Head** (limits suction lift due to separation/vapor pressure!):
  $$h_a = \frac{l}{g}\frac{A}{a}\omega^2 r \cos\theta \implies (h_a)_{\max} = \frac{l}{g}\frac{A}{a}\omega^2 r$$
- **Air Vessels:** Fitted near suction and delivery valves to absorb flow pulsation, keep pipe velocity nearly steady, avoid separation, and drastically reduce friction head loss:
  - **Work saved against friction:** **84.8%** (single-acting) and **39.2%** (double-acting)!

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 195" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="320" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">Reciprocating Pump Indicator Diagram (With Acceleration &amp; Friction)</text><line x1="120" y1="98" x2="540" y2="98" stroke="currentColor" stroke-width="1" stroke-dasharray="5,4"/><text x="546" y="102" font-size="9.5" fill="currentColor">p_atm</text><line x1="145" y1="175" x2="145" y2="30" stroke="currentColor" stroke-width="1.3"/><line x1="145" y1="175" x2="530" y2="175" stroke="currentColor" stroke-width="1.3"/><text x="505" y="189" font-size="10" fill="currentColor">Stroke (L)</text><rect x="180" y="64" width="300" height="68" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4,3"/><path d="M 180 42 Q 330 28 480 86 L 480 156 Q 330 168 180 112 Z" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2.2"/><text x="330" y="54" text-anchor="middle" font-size="10" fill="#ef4444" font-weight="600">Delivery stroke (+h_ad, +h_fd parabola)</text><text x="330" y="148" text-anchor="middle" font-size="10" fill="#10b981" font-weight="600">Suction stroke (−h_as, −h_fs parabola)</text><text x="172" y="102" text-anchor="end" font-size="9.5" fill="currentColor">h_s</text><text x="172" y="72" text-anchor="end" font-size="9.5" fill="currentColor">h_d</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 5.1: Indicator diagram showing ideal rectangle (dashed) expanded by acceleration head diagonals and parabolic friction head losses (solid blue).</figcaption></figure>

#### 5.2 Rotary Positive Displacement Pumps

Provide near-constant discharge against varying pressure (no valves, handle viscous oils/fuels smoothly):
- **External Gear Pump:** Counter-rotating meshing gears carry fluid around casing periphery (lubrication/hydraulic oil).
- **Screw Pump:** Axial helical progression — ultra-quiet, pulse-free, high-viscosity fuel/marine transfer.
- **Sliding Vane Pump:** Rotor offset inside casing with spring-loaded sliding vanes (fuel dispensing, vacuum).
- **Roots Pump (Lobe Blower):** Synchronized figure-8 lobes (superchargers, gas boosting).
- **Axial & Radial Piston Pumps:** High-pressure hydraulic drives (`200–400 bar`, machine tools, excavators, aerospace).

#### Worked Example — Module 5

**Example 5.1 (Reciprocating Pump Slip):** A single-acting reciprocating pump has bore \(D = 0.2\text{ m}\), stroke \(L = 0.3\text{ m}\), runs at \(60\text{ rpm}\), and delivers \(0.0088\text{ m}^3/\text{s}\). Find \(Q_{\text{th}}\), slip, and \(\%\text{slip}\).
- \(A = \frac{\pi}{4}(0.2)^2 = 0.03142\text{ m}^2\).
- \(Q_{\text{th}} = \dfrac{0.03142 \times 0.3 \times 60}{60} = 0.009425\text{ m}^3/\text{s}\).
- Slip \(= 0.009425 - 0.0088 = 0.000625\text{ m}^3/\text{s} \implies \%\text{Slip} = \dfrac{0.000625}{0.009425}\times 100\% = \mathbf{6.63\%}\).

---

## Practice Problems

1. Calculate the capillary rise of water (\(\sigma = 0.073\text{ N/m},\; \theta = 0^\circ\)) in a clean glass tube of diameter \(2\text{ mm}\).
   - *Final Answer:* \(h = 14.88\text{ mm}\).
2. A Venturimeter (`d₁ = 200 mm, d₂ = 100 mm, C_d = 0.98`) shows a differential head of \(h = 0.5\text{ m}\) of water. Find discharge \(Q\).
   - *Final Answer:* \(Q \approx 0.0249\text{ m}^3/\text{s}\).
3. State why a Pelton wheel does not need a draft tube while a Francis turbine does.
   - *Final Answer:* Pelton wheel discharges freely at atmospheric pressure with negligible residual kinetic energy, whereas Francis turbine discharges submerged with significant kinetic energy that a diverging draft tube converts into useful suction head.
4. Two identical centrifugal pumps each deliver \(0.04\text{ m}^3/\text{s}\) at \(30\text{ m}\) head. Find ideal combined \((Q, H)\) for (a) series and (b) parallel operation.
   - *Final Answer:* (a) Series: \(0.04\text{ m}^3/\text{s},\; 60\text{ m}\); (b) Parallel: \(0.08\text{ m}^3/\text{s},\; 30\text{ m}\).
5. Why is the maximum theoretical suction lift of a water pump at sea level less than \(10.33\text{ m}\)?
   - *Final Answer:* Due to water vapor pressure (\(p_v\)), pipe friction loss (\(h_{fs}\)), velocity/acceleration head, and cavitation margin (\(\text{NPSH}_r\)), practical suction lift is limited to roughly \(6\text{–}7.5\text{ m}\).

---

## Text Books

1. Abdulla Sheriff, Fluid Mechanics & Hydraulic Machines: Standard Publ.
2. R.K Bansal, Fliud Machines and Hydraulic Machines , Lakshmi publications New Delhi

## References

1. K Subramanya , Fluid Machines and Hydraulic Machines , TMH.
2. Govinda Rao N.S, Fluid Flows Machines, TMH.
3. Shiv Kumar, Fluid Mechanics & Fluid machines , Ane books.
4. Massey B. S, Fluid Mechanics, ELBS
5. Stepanoff John A. J, Centrifugal and Axial Flow Pump, Wiley & Sons

## Notes & Resources

*Check units carefully in turbine & pump specific speed: \(N_s\) is NOT dimensionless in everyday engineering charts — always confirm \(P\) is in kW for turbines and \(Q\) is in \(\text{m}^3/\text{s}\) for pumps.*
