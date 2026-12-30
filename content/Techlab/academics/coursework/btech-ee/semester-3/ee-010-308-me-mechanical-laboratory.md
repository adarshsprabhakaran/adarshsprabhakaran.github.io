---
title: "EE 010 308 (ME) — Mechanical Laboratory"
linkTitle: "Mechanical Laboratory"
weight: 80
description: "MGU B.Tech EE (2010 Scheme) · Semester 3 · EE 010 308 (ME) — Mechanical Laboratory (2 credits)."
tags: ["B.Tech EE", "Semester 3", "Lab", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 308 (ME)`
- **Semester:** Semester 3
- **Category:** Lab
- **Credits:** 2
- **Teaching Scheme:** 3 hours practical per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (p. 14)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

To impart practical knowledge in heat engines and hydraulics laboratories

> **Safety Note:** Prime centrifugal pumps before starting; open delivery valve *gradually* on centrifugal pumps (start closed) and start reciprocating pumps with delivery valve **fully open** (never dead-head!). In Heat Engines lab, check lubricating oil, cooling water flow, and exhaust ventilation before cranking any IC engine.

---

## Hydraulics Laboratory

### H1 — Study of Centrifugal Pumps and Components

- **Aim:** To dismantle/inspect a centrifugal pump and identify its mechanical and hydraulic components and functions.
- **Key Components & Functions:**
  - *Impeller* (closed/semi-open/open blades — adds kinetic energy to fluid).
  - *Volute / Diffuser Casing* (expanding passage converting velocity head → static pressure).
  - *Eye & Wear Rings* (minimize high-to-low pressure internal recirculation leakage).
  - *Stuffing Box / Mechanical Seal & Gland Packing* (prevent air ingress on suction & liquid leakage).
  - *Shaft, Sleeves & Bearings*; *Foot Valve with Strainer* (retains priming water & blocks debris).
- **Viva Q&A:** *Q: Why is priming required before starting?* **A:** Because head generated is independent of density in meters, air produces negligible pressure difference (\(\rho_{\text{air}} \ll \rho_{\text{water}}\)) and cannot lift water.

---

### H2 — Study of Reciprocating Pump and Components (Single & Multicylinder)

- **Aim:** To study the constructional details, valve action, and flow pulsation behavior of single-cylinder and multicylinder reciprocating pumps.
- **Key Components:** Cylinder liner, piston/plunger with sealing rings, suction & delivery non-return valves, crank-connecting-rod mechanism, crosshead, and **air vessels**.
- **Multicylinder Advantage:** Duplex/triplex cylinders phased \(180^\circ\)/\(120^\circ\) apart dramatically smooth out discharge pulsation, lowering peak acceleration head and friction loss.
- **Viva Q&A:** *Q: Why must the delivery valve be open during startup?* **A:** Positive displacement pumps push fixed volume per stroke regardless of pressure; a closed valve causes catastrophic pressure surge!

---

### H3 — Study of Impulse and Reaction Turbines

- **Aim:** To compare the construction, energy conversion, and flow path of impulse (Pelton) and reaction (Francis, Kaplan) turbines.
- **Summary Comparison:**
  - **Pelton (Impulse):** Tangential high-velocity jet hits double-hemispherical splitter buckets at atmospheric pressure; spear nozzle & deflector regulate speed.
  - **Francis (Mixed-flow Reaction):** Spiral casing → stay ring → adjustable wicket/guide vanes → radial-inward/axial-out runner → diverging draft tube.
  - **Kaplan (Axial Reaction):** Low-head high-flow propeller runner with **pitch-adjustable blades** + guide vanes (maintains flat high efficiency across partial loads!).
- **Viva Q&A:** *Q: Why are Pelton buckets double-hemispherical with a central splitter?* **A:** To split the jet symmetrically, cancelling axial thrust on bearings and deflecting water through \(\approx 165^\circ\text{–}170^\circ\).

---

### H4 — Performance Characteristics of Centrifugal Pump

- **Aim:** To conduct a constant-speed test on a centrifugal pump and plot Head (\(H\)), Output Power (\(P_o\)), Input Power (\(P_i\)), and Overall Efficiency (\(\eta_o\)) against Discharge (\(Q\)).
- **Governing Equations:**
  $$H = H_d + H_s + Z_g, \quad Q = \frac{A_{\text{tank}}\,h}{t}, \quad P_o = \rho g Q H, \quad P_i = \frac{N_{\text{rev}} \times 3600}{K_{\text{em}}\,t}\cdot \eta_m \text{ (kW)}, \quad \eta_o = \frac{P_o}{P_i}\times 100\%$$
- **Procedure:** (1) Prime pump, close delivery valve, start motor. (2) Open valve in 5–6 steps to full discharge. (3) Record suction vacuum \(H_s\), delivery pressure \(H_d\), collecting-tank rise time \(t\) for \(h = 10\text{ cm}\), energy-meter pulse time, and speed \(N\). (4) Compute \(H, Q, P_o, P_i, \eta_o\) and locate BEP (Best Efficiency Point).
- **Sample Observation & Calculation:**

| Trial | \(H\) (m) | \(Q\) (L/s) | \(P_o\) (kW) | \(P_i\) (kW) | \(\eta_o\) (%) |
|---|---|---|---|---|---|
| 1 (shut-off) | 28.0 | 0.0 | 0.00 | 1.15 | 0.0 |
| 3 (near BEP) | 23.5 | 4.8 | 1.11 | 1.85 | **60.0** |
| 5 (max flow) | 15.0 | 7.2 | 1.06 | 2.35 | 45.1 |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><line x1="65" y1="155" x2="345" y2="155" stroke="currentColor" stroke-width="1.3"/><line x1="65" y1="155" x2="65" y2="25" stroke="currentColor" stroke-width="1.3"/><text x="335" y="172" font-size="10.5" fill="currentColor">Discharge Q (L/s)</text><path d="M 65 44 Q 185 48 320 112" fill="none" stroke="#3b82f6" stroke-width="2.3"/><text x="115" y="42" font-size="10" fill="#3b82f6" font-weight="600">Head H (m)</text><path d="M 65 155 Q 190 22 320 120" fill="none" stroke="#10b981" stroke-width="2.3"/><circle cx="204" cy="70" r="4" fill="#ef4444"/><text x="204" y="60" text-anchor="middle" font-size="9.5" fill="#10b981" font-weight="700">BEP (~60%)</text><path d="M 65 130 Q 195 108 320 82" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5,3"/><text x="292" y="79" font-size="9.5" fill="#f59e0b" font-weight="600">P_input</text><rect x="375" y="34" width="205" height="120" rx="8" fill="rgba(59,130,246,0.05)" stroke="rgba(148,163,184,0.35)"/><text x="392" y="58" font-size="11.5" font-weight="700" fill="currentColor">Expected Trends</text><text x="392" y="80" font-size="10.5" fill="#3b82f6">• H drops smoothly as Q rises</text><text x="392" y="100" font-size="10.5" fill="#10b981">• η peaks once at BEP</text><text x="392" y="120" font-size="10.5" fill="#f59e0b">• P_input rises monotonically</text><text x="392" y="140" font-size="10" fill="currentColor">  (non-zero at shut-off!)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig H4.1: Typical constant-speed centrifugal pump characteristic curves showing Head, Efficiency (BEP), and Shaft Input Power vs. Discharge.</figcaption></figure>

---

### H5 — Performance Characteristics of Reciprocating Pump

- **Aim:** To conduct a test on a reciprocating pump and plot \(Q_{\text{act}}\), \(\%\text{slip}\), and \(\eta_o\) against delivery head \(H\).
- **Equations:** \(Q_{\text{th}} = \dfrac{A L N}{60}\) (single-acting), \(\; \%\text{Slip} = \dfrac{Q_{\text{th}} - Q_{\text{act}}}{Q_{\text{th}}}\times 100\%\), \(\; \eta_o = \dfrac{\rho g Q_{\text{act}} H}{P_i}\times 100\%\).
- **Procedure:** Keep delivery valve **fully open** at start. Gradually throttle in 5 steps (staying within safe pressure relief limit). Record \(H_d, H_s, N\), tank rise time, and energy-meter time.
- **Expected Result:** \(Q_{\text{act}}\) stays nearly **flat/constant** as head rises (vertical \(H\text{–}Q\) characteristic!); slip increases slightly at high heads due to valve leakage.
- **Viva Q&A:** *Q: What causes negative slip?* **A:** High inertia in a short suction pipe at high speed forces the delivery valve open before the end of the suction stroke.

---

### H6 — Performance Characteristics of Pelton Wheel

- **Aim:** To test a Pelton wheel at constant head/speed and plot Brake Power (\(P_b\)) and Efficiency (\(\eta_o\)) against discharge/load (or speed ratio).
- **Equations:** Brake drum torque \(T = (W_1 - W_2 + W_s) R_e\), \(\; P_b = \dfrac{2\pi N T}{60\times 1000}\text{ kW}\), \(\; P_{\text{in}} = \dfrac{\rho g Q H}{1000}\text{ kW}\), \(\; \eta_o = \dfrac{P_b}{P_{\text{in}}}\times 100\%\).
- **Procedure:** Open spear nozzle to set constant head; vary rope-brake deadweight \(W\) (or speed) in 5–6 steps; record spring balance, tachometer RPM, Venturi/notch \(Q\), and inlet pressure gauge \(H\).
- **Sample Point:** \(H = 35\text{ m},\; Q = 0.012\text{ m}^3/\text{s} \implies P_{\text{in}} = 4.12\text{ kW}\). At \(N = 1000\text{ rpm},\; T = 29.8\text{ N}\cdot\text{m} \implies P_b = 3.12\text{ kW},\; \eta_o = 75.7\%\).
- **Viva Q&A:** *Q: What is the theoretical optimum speed ratio \(u/v_1\) for a Pelton wheel?* **A:** \(0.45\text{–}0.48\) (ideal \(0.5\)).

---

### H7 — Performance Characteristics of Francis Turbine

- **Aim:** To conduct constant-speed (and variable-speed) tests on a Francis turbine and plot \(\eta_o\), \(P_b\), and unit quantities (\(Q_u, N_u, P_u\)) vs. load/guide-vane opening.
- **Unit Quantities (for constant-head comparison):** \(N_u = \dfrac{N}{\sqrt{H}}\), \(\; Q_u = \dfrac{Q}{\sqrt{H}}\), \(\; P_u = \dfrac{P_b}{H^{3/2}}\).
- **Expected Result:** Efficiency peaks sharply around the design guide-vane opening (~75–88%) and drops more noticeably at very low part-load compared to Kaplan.
- **Viva Q&A:** *Q: Why is a Francis turbine fitted inside a spiral scroll casing?* **A:** Decreasing cross-section keeps water velocity uniform as water enters radially inward all around the guide-vane ring.

---

### H8 — Performance Characteristics of Kaplan Turbine

- **Aim:** To test a Kaplan turbine at different guide-vane & runner-blade angles and plot overall efficiency curves.
- **Procedure:** Fix blade angle, run constant-speed load sweep recording \(H, Q, N, T\). Repeat for 2–3 blade pitch angles and plot the envelope curve.
- **Expected Result:** **Flat-topped high-efficiency envelope** across a wide discharge range (superior part-load performance due to double regulation!).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 180" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><line x1="65" y1="148" x2="540" y2="148" stroke="currentColor" stroke-width="1.3"/><line x1="65" y1="148" x2="65" y2="22" stroke="currentColor" stroke-width="1.3"/><text x="530" y="166" text-anchor="end" font-size="10.5" fill="currentColor">% of Rated Discharge (Load)</text><text x="55" y="34" text-anchor="end" font-size="10.5" fill="currentColor">η (%)</text><path d="M 95 144 C 130 40, 185 38, 490 42" fill="none" stroke="#10b981" stroke-width="2.5"/><path d="M 95 146 C 170 46, 280 42, 490 52" fill="none" stroke="#3b82f6" stroke-width="2.2" stroke-dasharray="6,3"/><path d="M 95 146 C 210 108, 300 40, 490 82" fill="none" stroke="#ef4444" stroke-width="2.2"/><text x="200" y="34" font-size="10.5" fill="#10b981" font-weight="700">Kaplan (flat envelope)</text><text x="415" y="64" font-size="10.5" fill="#3b82f6" font-weight="700">Pelton</text><text x="335" y="96" font-size="10.5" fill="#ef4444" font-weight="700">Francis (narrower peak)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig H8.1: Part-load efficiency comparison of Kaplan, Pelton, and Francis hydraulic turbines at rated head.</figcaption></figure>

---

## Heat Engines Laboratory

### E1 — Load Test (Constant Speed) on Petrol Engine

- **Aim:** To conduct a constant-speed load test on a spark-ignition (petrol) engine coupled to a rope/hydraulic/eddy-current dynamometer and plot \(\eta_{bth}\), \(\eta_{ith}\), \(\eta_m\), and BSFC vs. Brake Power (BP).
- **Governing Equations:**
  - Brake Power: \(\text{BP} = \dfrac{2\pi N T}{60\times 1000}\text{ kW}\) (or electrical dynamometer: \(V I / \eta_{\text{gen}}\)).
  - Fuel mass flow: \(\dot{m}_f = \dfrac{V_f \cdot \rho_f}{t_f}\) (\(\text{kg/s}\); petrol \(\rho_f \approx 740\text{ kg/m}^3\), CV \(\approx 44\text{ MJ/kg}\)).
  - Brake Specific Fuel Consumption: \(\text{BSFC} = \dfrac{\dot{m}_f \times 3600}{\text{BP}}\) (\(\text{kg/kWh}\)).
  - Brake Thermal Efficiency: \(\eta_{bth} = \dfrac{\text{BP}}{\dot{m}_f \cdot \text{CV}}\times 100\%\).
  - Frictional Power (Willan's line or Morse test for multi-cylinder) → \(\text{IP} = \text{BP} + \text{FP}\), \(\; \eta_m = \text{BP}/\text{IP}\).
- **Procedure:** Warm up engine; adjust throttle to keep \(N\) constant as load increases from 0% to 100% in 5 steps. Record \(T\), time for 10/20 cc fuel, cooling water \(\Delta T\), exhaust temp, and air manometer head.

---

### E2 — Load Test (Constant Speed) on Diesel Engine

- **Aim:** To evaluate performance curves (\(\text{BSFC}, \eta_{bth}, \eta_m\)) of a compression-ignition (diesel) engine at constant speed (\(\rho_f \approx 830\text{ kg/m}^3\), CV \(\approx 42.5\text{ MJ/kg}\)).
- **Sample Observation & Calculation (5 kW, 1500 rpm, 4-stroke diesel):**

| Load | BP (kW) | Fuel 10 cc time \(t_f\) (s) | \(\dot{m}_f\) (kg/h) | BSFC (kg/kWh) | \(\eta_{bth}\) (%) |
|---|---|---|---|---|---|
| 25% | 1.25 | 49.0 | 0.610 | 0.488 | 17.4 |
| 50% | 2.50 | 38.0 | 0.786 | 0.314 | 27.0 |
| 75% | 3.75 | 28.0 | 1.067 | 0.285 | **29.7** |
| 100% | 5.00 | 21.8 | 1.371 | 0.274 | **30.9** |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><line x1="65" y1="150" x2="345" y2="150" stroke="currentColor" stroke-width="1.3"/><line x1="65" y1="150" x2="65" y2="25" stroke="currentColor" stroke-width="1.3"/><text x="330" y="168" text-anchor="end" font-size="10.5" fill="currentColor">Brake Power BP (kW)</text><path d="M 65 150 Q 170 46 325 44" fill="none" stroke="#10b981" stroke-width="2.4"/><text x="245" y="39" font-size="10" fill="#10b981" font-weight="700">η_bth (%)</text><path d="M 90 36 Q 170 112 285 112 L 325 106" fill="none" stroke="#ef4444" stroke-width="2.3"/><text x="128" y="46" font-size="10" fill="#ef4444" font-weight="700">BSFC (kg/kWh)</text><path d="M 65 150 Q 150 40 325 32" fill="none" stroke="#3b82f6" stroke-width="2" stroke-dasharray="5,3"/><text x="145" y="88" font-size="9.5" fill="#3b82f6" font-weight="600">η_mech</text><rect x="375" y="34" width="205" height="118" rx="8" fill="rgba(16,185,129,0.05)" stroke="rgba(148,163,184,0.35)"/><text x="392" y="58" font-size="11.5" font-weight="700" fill="currentColor">Diesel vs. Petrol</text><text x="392" y="80" font-size="10" fill="currentColor">• Higher compression ratio (16–22)</text><text x="392" y="98" font-size="10" fill="currentColor">• Better peak η_bth &amp; lower BSFC</text><text x="392" y="116" font-size="10" fill="currentColor">• Fuel-governed (unthrottled air)</text><text x="392" y="134" font-size="10" fill="currentColor">• Willan's line finds FP at BP=0</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E2.1: Constant-speed IC engine load test curves — BSFC minimum coincides with peak brake thermal efficiency near 80–100% load.</figcaption></figure>

- **Viva Q&A:** *Q: What is the Willan's line method?* **A:** Plotting fuel flow rate \(\dot{m}_f\) (y-axis) vs. BP (x-axis) yields a straight line whose negative x-intercept estimates frictional power (FP).

---

### E3 — Variable Speed Test on Petrol Engine

- **Aim:** To run a full-throttle variable-speed test on a petrol engine and plot Torque (\(T\)), BP, and BSFC vs. Engine Speed (\(N\)).
- **Procedure:** Keep throttle fixed (e.g., 75% or 100% WOT); vary dynamometer load to step speed from minimum stable RPM to rated max RPM. Record \(T\), fuel time, and \(N\).
- **Expected Curve:** Torque peaks at mid-RPM (maximum volumetric efficiency); BP rises to a peak at higher RPM before friction & breathing drop off; BSFC forms a U-shaped trough around peak torque speed.

---

### E4 — Variable Speed Test on Diesel Engine

- **Aim:** To evaluate Torque, BP, Volumetric Efficiency, and BSFC across operating speeds for a diesel engine at fixed rack/fuel setting.
- **Equation (Volumetric Efficiency):** \(\eta_{\text{vol}} = \dfrac{\dot{V}_{a,\text{actual}}}{\dot{V}_{\text{swept}}}\times 100\%\), where \(\dot{V}_{\text{swept}} = \frac{\pi}{4}D^2 L \cdot \frac{N}{120}\cdot n_{\text{cyl}}\) (4-stroke).
- **Viva Q&A:** *Q: Why is diesel torque curve flatter than petrol across speed?* **A:** Unthrottled intake air maintains higher volumetric efficiency across mid-range speeds.

---

### E5 — Cooling Curve of I.C. Engine (Retardation / Cooling Test)

- **Aim:** To determine the rate of cooling / thermal loss characteristics (and jacket heat balance or oil/cylinder cooling curve) after shutting off an IC engine (or plotting coolant/exhaust temperature decay vs. time).
- **Governing Relation (Newton's Law of Cooling):** \(T(t) = T_{\text{amb}} + (T_0 - T_{\text{amb}})e^{-kt}\); Heat carried away by jacket cooling water during run: \(Q_w = \dot{m}_w c_{p,w} (T_{\text{out}} - T_{\text{in}})\).
- **Procedure:** Run engine to steady thermal equilibrium. Record jacket water/lubrication/cylinder-head temperature every 1–2 min after stopping fuel supply until near ambient. Plot \(T\) vs. \(t\) and \(\ln(T - T_{\text{amb}})\) vs. \(t\) to verify slope \(-k\).
- **Viva Q&A:** *Q: Why is over-cooling an IC engine undesirable?* **A:** Excess heat loss lowers thermal efficiency, thickens lube oil (raising friction), and causes acidic condensate corrosion.

---

### E6 — Performance Test on Air Compressors and Blowers

- **Aim:** To evaluate volumetric efficiency, isothermal efficiency, and discharge vs. delivery pressure for a reciprocating air compressor (and static/velocity head curve for a centrifugal blower).
- **Governing Equations:**
  - Free Air Delivered (FAD) via orifice tank: \(Q_a = C_d A_o \sqrt{2 g h_{\text{air}}}\).
  - Volumetric Efficiency: \(\eta_{\text{vol}} = \dfrac{Q_a}{V_s \cdot N/60}\times 100\%\).
  - Isothermal Power: \(P_{\text{iso}} = P_1 Q_a \ln\!\left(\dfrac{P_2}{P_1}\right)\); \(\quad \eta_{\text{iso}} = \dfrac{P_{\text{iso}}}{P_{\text{shaft}}}\times 100\%\).
- **Procedure:** Charge receiver tank to 5–6 pressure levels (e.g., 2, 4, 6 bar). At steady state, record orifice manometer \(h_w\), motor energy-meter time, receiver pressure \(P_2\), suction/delivery temperatures, and speed.
- **Expected Result:** \(\eta_{\text{vol}}\) **decreases** as delivery pressure ratio \(P_2/P_1\) rises (clearance air expands further before suction opens!).

---

### E7 — Performance Test on Refrigeration Unit (Vapour Compression Cycle)

- **Aim:** To determine the actual and theoretical Coefficient of Performance (COP) of a Vapour Compression Refrigeration (VCR) test rig.
- **Governing Equations:**
  $$\text{Cooling Effect } Q_L = \frac{m_w c_{p,w}\Delta T_w}{t} \text{ (or heater load)}, \qquad W_{\text{comp}} = \frac{N_{\text{rev}}\times 3600}{K_{\text{em}}\,t}$$
  $$\text{COP}_{\text{actual}} = \frac{Q_L}{W_{\text{comp}}}, \qquad \text{COP}_{\text{th}} = \frac{h_1 - h_4}{h_2 - h_1}, \qquad \text{COP}_{\text{Carnot}} = \frac{T_L}{T_H - T_L}$$
- **Procedure:** Switch ON compressor, circulate evaporator water bath / heater, wait for steady pressure-gauge readings (\(P_{\text{evap}}, P_{\text{cond}}\)), record temperatures \(T_1, T_2, T_3, T_4\), rotameter refrigerant flow, and compressor power.
- **Sample Result:** \(Q_L = 1.8\text{ kW},\; W_{\text{comp}} = 0.65\text{ kW} \implies \text{COP}_{\text{actual}} = 2.77\).
- **Viva Q&A:** *Q: Why is COP usually greater than 1 while heat-engine efficiency is always less than 1?* **A:** A refrigerator *moves* ambient thermal energy using work rather than converting heat into work.

---

### E8 — Performance Test on Air Conditioning Unit

- **Aim:** To determine the cooling capacity (in Tons of Refrigeration, TR), COP, and psychrometric process (DBT, WBT, Relative Humidity) of an AC test rig.
- **Governing Equations:**
  - \(1\text{ TR} = 3.517\text{ kW}\).
  - Air mass flow rate: \(\dot{m}_a = \rho_a A_d v_a\).
  - Cooling Capacity: \(Q_c = \dot{m}_a (h_{\text{in}} - h_{\text{out}})\), reading enthalpies \(h_{\text{in}}, h_{\text{out}}\) from a **psychrometric chart** using measured DBT & WBT.
  - \(\text{COP} = \dfrac{Q_c}{W_{\text{in}}}\), \(\; \text{TR} = \dfrac{Q_c}{3.517}\).
- **Procedure:** Run AC duct unit at constant blower speed to steady state. Record inlet & outlet Dry-Bulb (DBT) and Wet-Bulb (WBT) temperatures, duct anemometer velocity, condensate drip rate, and compressor/blower energy meter power.
- **Viva Q&A:** *Q: What psychrometric process occurs over a cooling coil whose surface temperature is below the air's dew point?* **A:** **Cooling and dehumidification** (both sensible heat and latent moisture drop!).

---

## References

1. Hydraulic Machines-Jagadishlal
2. Thermal Engineering- P.L Ballaney

## Notes & Resources

*Always record ambient room temperature, barometric pressure, collecting tank area, brake drum radius, fuel density/calorific value, and energy-meter constant at the top of each observation sheet.*
