---
title: "EE 010 804 L01 — Advanced Power System"
linkTitle: "Advanced Power System"
weight: 40
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 804 L01 — Advanced Power System (4 credits)."
tags: ["B.Tech EE", "Semester 8", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---

{{< katex >}}

- **Course Code:** `EE 010 804 L01`
- **Semester:** Semester 8
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture & 2 hours tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 99–100)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

* To introduce a number of engineering and economic matters involved in planning,
operating and controlling power generation and transmission systems in electric utilities.
* To introduce students to the important "terminal" characteristics for thermal and hydro
electric power generation systems.

### Module 1 — ( 12 Hours)

Load frequency control-Necessity of maintaining frequency constant- Basic Generator
control Loops-Load Frequency Control (Single Area Case)-Turbine Speed Governing System-
Model of Speed Governing System-Turbine Model-Generator-Load Model-Block Diagram
model of LFC-Steady State Analysis-Dynamic Response-Control Area Concept-Proportional
Plus Integral Control-Two area Load Frequency Control-ACE

### Module 2 — ( 10 Hours)

Unit Commitment- Constraints in Unit Commitment- Spinning Reserve-Thermal Unit
Constraints- Other Constraints- Unit Commitment Solution Methods-Priority List Methods-
Dynamic Programming Solution.

### Module 3 — ( 14 Hours)

Hydrothermal Coordination-Long Range and Short Range Hydro-Scheduling-Hydro-Electric
Plant Models-Scheduling Problems-Scheduling Energy-The short-term Hydro-thermal
Scheduling Problem-Short Term Hydro-Scheduling: A Gradient Approach-Hydro –units in
series-Pumped Storage Hydro plants- Pumped Storage Hydro-Scheduling by λ-γ iteration and
gradient method-Dynamic Programming solution to the Hydrothermal scheduling Problem-
Dynamic –Programming solution to Multiple Hydroplant problem.

### Module 4 — ( 12 Hours)

Interchange of Power and Energy-Advantages of interconnected system-Economy interchange
between interconnected utilities-Inter utility-Economy Energy Evaluation-Interchange
Evaluation with Unit Commitment-Multiple-Utility Interchange Transactions-Wheeling-Other
Types of Interchange-Power Pools-The Energy –Broker System-Centralized Economic Dispatch
of a Power Pool-Allocating Pool savings

### Module 5 — ( 12 Hours)

Power system Security-Functions of System Security-SCADA-Factors affecting Power System
Security-Contingency Analysis: Detection of Network Problems-An overview of Security
Analysis-Linear Sensitivity Factors-Calculation of Network Sensitivity Factors-AC Power Flow
Methods-Contingency Solution-Concentric Relaxation-Bounding

## Text Books

1. Power Generation Operation and Control –Allen J Wood & Bruce F Wollenberg

2. Power System Engineering –I.J.Nagrath &D.P.Kothari

## References

1. Power System Analysis –Arthur R Bergen &Vijay Vittal

2. Elements of Power System Analysis- William D Stevenson

3. Power System Operation and Control- S.Sivanagaraju & G.Sreenivasan

## Notes & Resources

---

### Module 1 Notes — Load Frequency Control (LFC) & Automatic Generation Control (AGC)

#### 1.1 Necessity of Maintaining Constant Frequency & Basic Control Loops

In an AC power system, active power demand fluctuates continuously, while generated active power must match demand plus losses instantaneously. Any imbalance converts into a change in the kinetic energy stored in the rotating masses of synchronous generators and motors, directly shifting the system frequency \(f\):

- **Why frequency must stay nearly constant (e.g., \(50 \pm 0.2\,\text{Hz}\)):**
  1. Induction and synchronous motor speeds are proportional to \(f\); industrial process timing and textile/paper drives degrade when speed drifts.
  2. Power-plant auxiliary motors (boiler feed pumps, forced-draft fans) slow down at low frequency, reducing boiler output and risking a **frequency collapse cascade**.
  3. Large deviations cause electric clocks driven by synchronous motors to drift and degrade turbine blade life due to resonant vibrations (especially for steam turbines outside \(47.5\text{–}51.5\,\text{Hz}\)).
  4. Interconnected AC networks require exact synchronization and scheduled tie-line interchange.
  5. Transformer magnetizing current rises sharply if \(V/f\) increases (over-fluxing).

Every synchronous generator is equipped with **two largely decoupled control loops** (valid because \(P\)–\(\delta/f\) and \(Q\)–\(V\) sensitivities dominate in high-\(X/R\) transmission systems):
1. **Load Frequency Control (LFC) / Megawatt–Frequency (\(P\)–\(f\)) Loop:** Fast-acting (seconds) governor loop regulating steam/water valve opening to control active power \(P_g\) and frequency \(f\).
2. **Automatic Voltage Regulator (AVR) / Megavar–Voltage (\(Q\)–\(V\)) Loop:** Exciter loop regulating field current \(I_f\) to maintain terminal voltage \(V_t\) and reactive power \(Q\).

---

#### 1.2 Mathematical Models of Single-Area LFC Components

All quantities are linearized around a nominal operating point \((\Delta P, \Delta f)\) in per-unit (or MW and Hz).

1. **Speed Governing System:**
   The speed governor (flyball/electronic sensor + speed changer) compares the reference power setting \(\Delta P_{\text{ref}}(s)\) with the frequency droop feedback \(\frac{1}{R}\Delta F(s)\). The hydraulic amplifier (pilot valve + main servo piston) moves the steam valve \(\Delta X_E(s)\) with governor time constant \(T_g \approx 0.08\text{–}0.2\,\text{s}\):
   $$\Delta P_g(s) = \Delta P_{\text{ref}}(s) - \frac{1}{R}\Delta F(s), \qquad \Delta P_v(s) = \frac{1}{1 + sT_g}\Delta P_g(s)$$
   Here \(R\) is the **speed regulation (droop)** in \(\text{Hz/MW}\) (or pu):
   $$R = -\frac{\Delta f}{\Delta P_g}\bigg|_{\Delta P_{\text{ref}}=0}, \qquad R_{\text{Hz/MW}} = \frac{R_{\text{pu}} \cdot f_0}{P_{\text{rated}}}$$
   A typical droop of \(4\%\text{–}5\%\) ensures stable, proportional load sharing among multiple parallel generators.

2. **Turbine Model:**
   For a non-reheat steam turbine, the mechanical output power \(\Delta P_m(s)\) lags the steam valve position \(\Delta P_v(s)\) with turbine time constant \(T_t \approx 0.2\text{–}0.5\,\text{s}\):
   $$G_t(s) = \frac{\Delta P_m(s)}{\Delta P_v(s)} = \frac{1}{1 + sT_t}$$
   *(For a reheat turbine with high-pressure fraction \(F_{HP}\) and reheat time constant \(T_{RH}\), \(G_t(s) = \frac{1 + s F_{HP} T_{RH}}{(1 + sT_t)(1 + sT_{RH})}\).)*

3. **Generator–Load (Swing) Model:**
   Linearizing the swing equation \(M\frac{d(\Delta f)}{dt} = \Delta P_m - \Delta P_e\) where electrical load changes both with step demand \(\Delta P_L\) and with frequency sensitivity \(D = \frac{\partial P_L}{\partial f}\) (\(\text{MW/Hz}\)):
   $$\Delta P_m(s) - \Delta P_L(s) = (2Hs + D)\Delta F(s) \implies G_p(s) = \frac{\Delta F(s)}{\Delta P_m(s) - \Delta P_L(s)} = \frac{K_{ps}}{1 + sT_{ps}}$$
   where \(K_{ps} = \frac{1}{D}\) (\(\text{Hz/MW}\)), \(T_{ps} = \frac{2H}{f_0 D}\) (\(\text{s}\)) when \(D\) is in pu MW/Hz (or \(T_{ps} = \frac{2 H P_{\text{rated}}}{f_0 D}\) when \(D\) is in MW/Hz and \(H\) is in seconds).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 260" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="l01a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker><marker id="l01b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/></marker></defs><text x="410" y="24" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Single-Area Load Frequency Control (LFC) with Supplementary Integral Loop</text><!-- ΔPref input --><text x="24" y="92" fill="currentColor" font-size="12" font-family="sans-serif">ΔP<tspan dy="3" font-size="9">ref</tspan><tspan dy="-3">(s)</tspan></text><line x1="68" y1="88" x2="108" y2="88" stroke="currentColor" stroke-width="1.6" marker-end="url(#l01a)"/><!-- Sum 1 --><circle cx="122" cy="88" r="14" fill="rgba(59,130,246,0.08)" stroke="currentColor" stroke-width="1.6"/><text x="111" y="84" fill="currentColor" font-size="11" font-family="sans-serif">+</text><text x="122" y="114" fill="#ef4444" font-size="13" font-weight="bold" font-family="sans-serif">−</text><line x1="136" y1="88" x2="180" y2="88" stroke="currentColor" stroke-width="1.6" marker-end="url(#l01a)"/><text x="157" y="80" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">ΔP<tspan dy="3" font-size="8">g</tspan></text><!-- Governor --><rect x="182" y="64" width="110" height="48" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/><text x="237" y="84" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">Speed Governor</text><text x="237" y="102" text-anchor="middle" fill="#3b82f6" font-size="12" font-family="serif">1 / (1 + sT<tspan dy="2" font-size="9">g</tspan><tspan dy="-2">)</tspan></text><line x1="292" y1="88" x2="340" y2="88" stroke="currentColor" stroke-width="1.6" marker-end="url(#l01a)"/><text x="316" y="80" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">ΔP<tspan dy="3" font-size="8">v</tspan></text><!-- Turbine --><rect x="342" y="64" width="108" height="48" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.8"/><text x="396" y="84" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">Turbine</text><text x="396" y="102" text-anchor="middle" fill="#10b981" font-size="12" font-family="serif">1 / (1 + sT<tspan dy="2" font-size="9">t</tspan><tspan dy="-2">)</tspan></text><line x1="450" y1="88" x2="496" y2="88" stroke="currentColor" stroke-width="1.6" marker-end="url(#l01a)"/><text x="473" y="80" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">ΔP<tspan dy="3" font-size="8">m</tspan></text><!-- Sum 2 --><circle cx="512" cy="88" r="14" fill="rgba(59,130,246,0.08)" stroke="currentColor" stroke-width="1.6"/><text x="500" y="84" fill="currentColor" font-size="11" font-family="sans-serif">+</text><text x="518" y="68" fill="#ef4444" font-size="13" font-weight="bold" font-family="sans-serif">−</text><!-- Disturbance ΔPL --><text x="512" y="42" text-anchor="middle" fill="#ef4444" font-size="11" font-weight="600" font-family="sans-serif">ΔP<tspan dy="3" font-size="8">L</tspan><tspan dy="-3">(s)</tspan></text><line x1="512" y1="48" x2="512" y2="73" stroke="#ef4444" stroke-width="1.6" marker-end="url(#l01a)"/><line x1="526" y1="88" x2="572" y2="88" stroke="currentColor" stroke-width="1.6" marker-end="url(#l01a)"/><!-- Generator-Load --><rect x="574" y="64" width="136" height="48" rx="6" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.8"/><text x="642" y="84" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">Generator &amp; Load</text><text x="642" y="102" text-anchor="middle" fill="#f59e0b" font-size="12" font-family="serif">K<tspan dy="2" font-size="9">ps</tspan><tspan dy="-2"> / (1 + sT</tspan><tspan dy="2" font-size="9">ps</tspan><tspan dy="-2">)</tspan></text><!-- Output ΔF --><line x1="710" y1="88" x2="770" y2="88" stroke="currentColor" stroke-width="1.6" marker-end="url(#l01a)"/><text x="792" y="92" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600" font-family="sans-serif">ΔF(s)</text><!-- Primary Droop Feedback --><circle cx="736" cy="88" r="3" fill="currentColor"/><polyline points="736,88 736,162 465,162" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#l01a)"/><rect x="380" y="142" width="82" height="40" rx="6" fill="rgba(239,68,68,0.10)" stroke="#ef4444" stroke-width="1.6"/><text x="421" y="166" text-anchor="middle" fill="#ef4444" font-size="13" font-weight="600" font-family="serif">1 / R</text><polyline points="380,162 122,162 122,104" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#l01a)"/><text x="255" y="154" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">Primary Droop Loop</text><!-- Secondary Integral Control Loop --><circle cx="736" cy="162" r="3" fill="#8b5cf6"/><polyline points="736,162 736,220 465,220" fill="none" stroke="#8b5cf6" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#l01a)"/><rect x="348" y="200" width="114" height="40" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.6"/><text x="405" y="218" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="600" font-family="sans-serif">Integral Control</text><text x="405" y="233" text-anchor="middle" fill="#8b5cf6" font-size="12" font-family="serif">−K<tspan dy="2" font-size="9">I</tspan><tspan dy="-2"> / s</tspan></text><polyline points="348,220 96,220 96,102 110,102" fill="none" stroke="#8b5cf6" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#l01a)"/><text x="220" y="212" text-anchor="middle" fill="#8b5cf6" font-size="10" font-family="sans-serif">Secondary (AGC) Loop → Δf<tspan dy="2" font-size="8">ss</tspan><tspan dy="-2"> = 0</tspan></text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 1.1: Linearized single-area LFC block diagram showing the fast primary droop loop (1/R) and the slower supplementary integral AGC loop (−K<sub>I</sub>/s) that restores steady-state frequency error to zero.</figcaption></figure>

#### 1.3 Steady-State Analysis, Area Frequency Response Characteristic (\(\beta\)), & Integral Control

For a **step load change** \(\Delta P_L(s) = \Delta P_L / s\) with **uncontrolled** \(\Delta P_{\text{ref}} = 0\) (primary loop only):
$$\Delta F(s) = \frac{-G_p(s)}{1 + \frac{1}{R} G_g(s) G_t(s) G_p(s)} \frac{\Delta P_L}{s}$$
Applying the Final Value Theorem \(\Delta f_{\text{ss}} = \lim_{s \to 0} s\Delta F(s)\):
$$\Delta f_{\text{ss}} = \frac{-K_{ps}}{1 + K_{ps}/R}\,\Delta P_L = \frac{-\Delta P_L}{D + 1/R} = \frac{-\Delta P_L}{\beta}$$
where \(\beta = D + \frac{1}{R}\) (\(\text{MW/Hz}\)) is the **Area Frequency Response Characteristic (AFRC)**.
- **Generation change:** \(\Delta P_{g,\text{ss}} = -\frac{\Delta f_{\text{ss}}}{R}\)
- **Frequency-dependent load relief:** \(D\,\Delta f_{\text{ss}}\)
- **Check:** \(\Delta P_{g,\text{ss}} - D\Delta f_{\text{ss}} = \Delta P_L\)

**Adding Proportional-Plus-Integral (PI) Control:**
Because pure proportional (droop) control always leaves a non-zero steady-state frequency offset \(\Delta f_{\text{ss}} \neq 0\), a secondary integral loop \(\Delta P_{\text{ref}}(s) = -\frac{K_I}{s}\Delta F(s)\) (or \(-(K_p + K_I/s)\Delta F(s)\)) is added. With integral action, the Final Value Theorem gives:
$$\Delta f_{\text{ss}} = \lim_{s \to 0} \frac{-s G_p(s)\Delta P_L}{s\left[1 + \left(\frac{1}{R} + \frac{K_I}{s}\right) G_g(s) G_t(s) G_p(s)\right]} = 0$$
Too large a \(K_I\) causes oscillatory instability; too small a \(K_I\) causes sluggish recovery.

---

#### 1.4 Two-Area Load Frequency Control & Area Control Error (ACE)

When two control areas (Area 1 and Area 2) are linked by a lossless AC tie-line of reactance \(X_{12}\) and voltage magnitudes \(|V_1|, |V_2|\), the linearized tie-line power flow from Area 1 to Area 2 is:
$$\Delta P_{12}(s) = \frac{2\pi T_{12}}{s}\left[\Delta F_1(s) - \Delta F_2(s)\right], \qquad T_{12} = \frac{|V_1||V_2|}{X_{12}}\cos(\delta_1^0 - \delta_2^0)$$
where \(T_{12}\) is the **synchronizing power coefficient** (\(\text{MW/rad}\)). Notice \(\Delta P_{21}(s) = -\Delta P_{12}(s)\) (or \(a_{12} \Delta P_{12}(s)\) with \(a_{12} = -P_{r1}/P_{r2}\) in per-unit on each area's own base).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 270" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="l01c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker></defs><text x="410" y="22" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Two-Area Interconnected LFC System with Tie-Line &amp; ACE Controllers</text><!-- Area 1 Box --><rect x="20" y="38" width="290" height="190" rx="10" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="6,3"/><text x="165" y="56" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700" font-family="sans-serif">CONTROL AREA 1 (B<tspan dy="2" font-size="9">1</tspan><tspan dy="-2"> = D</tspan><tspan dy="2" font-size="9">1</tspan><tspan dy="-2"> + 1/R</tspan><tspan dy="2" font-size="9">1</tspan><tspan dy="-2">)</tspan></text><!-- Area 1 Gov+Turb --><rect x="44" y="76" width="110" height="44" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"/><text x="99" y="96" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600" font-family="sans-serif">Gov + Turbine 1</text><text x="99" y="111" text-anchor="middle" fill="currentColor" font-size="10" font-family="serif">G<tspan dy="2" font-size="8">g1</tspan><tspan dy="-2">G</tspan><tspan dy="2" font-size="8">t1</tspan></text><line x1="154" y1="98" x2="184" y2="98" stroke="currentColor" stroke-width="1.5" marker-end="url(#l01c)"/><!-- Area 1 Gen-Load --><rect x="186" y="76" width="106" height="44" rx="5" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.5"/><text x="239" y="96" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600" font-family="sans-serif">Gen &amp; Load 1</text><text x="239" y="111" text-anchor="middle" fill="currentColor" font-size="10" font-family="serif">K<tspan dy="2" font-size="8">p1</tspan><tspan dy="-2">/(1+sT</tspan><tspan dy="2" font-size="8">p1</tspan><tspan dy="-2">)</tspan></text><!-- ΔPL1 --><text x="195" y="148" text-anchor="middle" fill="#ef4444" font-size="10" font-family="sans-serif">ΔP<tspan dy="2" font-size="8">L1</tspan></text><line x1="195" y1="138" x2="195" y2="122" stroke="#ef4444" stroke-width="1.4" marker-end="url(#l01c)"/><!-- ACE1 --><rect x="44" y="168" width="160" height="44" rx="5" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.5"/><text x="124" y="186" text-anchor="middle" fill="#8b5cf6" font-size="10" font-weight="700" font-family="sans-serif">AGC / Integral 1 (−K<tspan dy="2" font-size="8">I1</tspan><tspan dy="-2">/s)</tspan></text><text x="124" y="202" text-anchor="middle" fill="currentColor" font-size="10" font-family="serif">ACE<tspan dy="2" font-size="8">1</tspan><tspan dy="-2"> = ΔP</tspan><tspan dy="2" font-size="8">12</tspan><tspan dy="-2"> + B</tspan><tspan dy="2" font-size="8">1</tspan><tspan dy="-2">Δf</tspan><tspan dy="2" font-size="8">1</tspan></text><polyline points="44,190 32,190 32,98 42,98" fill="none" stroke="#8b5cf6" stroke-width="1.5" marker-end="url(#l01c)"/><!-- Tie-Line Block --><rect x="348" y="80" width="124" height="56" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/><text x="410" y="102" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700" font-family="sans-serif">Tie-Line Model</text><text x="410" y="122" text-anchor="middle" fill="currentColor" font-size="12" font-family="serif">2πT<tspan dy="2" font-size="9">12</tspan><tspan dy="-2"> / s</tspan></text><!-- Area 1 to Tie-line --><line x1="292" y1="98" x2="346" y2="98" stroke="currentColor" stroke-width="1.5" marker-end="url(#l01c)"/><text x="320" y="90" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">+Δf<tspan dy="2" font-size="8">1</tspan></text><!-- Tie-line feedback to Area 1 --><polyline points="380,136 380,190 206,190" fill="none" stroke="#10b981" stroke-width="1.5" marker-end="url(#l01c)"/><text x="330" y="182" text-anchor="middle" fill="#10b981" font-size="10" font-family="sans-serif">ΔP<tspan dy="2" font-size="8">12</tspan></text><!-- Area 2 Box --><rect x="510" y="38" width="290" height="190" rx="10" fill="rgba(239,68,68,0.06)" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="6,3"/><text x="655" y="56" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="700" font-family="sans-serif">CONTROL AREA 2 (B<tspan dy="2" font-size="9">2</tspan><tspan dy="-2"> = D</tspan><tspan dy="2" font-size="9">2</tspan><tspan dy="-2"> + 1/R</tspan><tspan dy="2" font-size="9">2</tspan><tspan dy="-2">)</tspan></text><!-- Area 2 Gen-Load --><rect x="528" y="76" width="106" height="44" rx="5" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.5"/><text x="581" y="96" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600" font-family="sans-serif">Gen &amp; Load 2</text><text x="581" y="111" text-anchor="middle" fill="currentColor" font-size="10" font-family="serif">K<tspan dy="2" font-size="8">p2</tspan><tspan dy="-2">/(1+sT</tspan><tspan dy="2" font-size="8">p2</tspan><tspan dy="-2">)</tspan></text><!-- Area 2 Gov+Turb --><rect x="666" y="76" width="110" height="44" rx="5" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.5"/><text x="721" y="96" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600" font-family="sans-serif">Gov + Turbine 2</text><text x="721" y="111" text-anchor="middle" fill="currentColor" font-size="10" font-family="serif">G<tspan dy="2" font-size="8">g2</tspan><tspan dy="-2">G</tspan><tspan dy="2" font-size="8">t2</tspan></text><line x1="666" y1="98" x2="636" y2="98" stroke="currentColor" stroke-width="1.5" marker-end="url(#l01c)"/><!-- ΔPL2 --><text x="625" y="148" text-anchor="middle" fill="#ef4444" font-size="10" font-family="sans-serif">ΔP<tspan dy="2" font-size="8">L2</tspan></text><line x1="625" y1="138" x2="625" y2="122" stroke="#ef4444" stroke-width="1.4" marker-end="url(#l01c)"/><!-- Area 2 to Tie-line --><line x1="528" y1="98" x2="474" y2="98" stroke="currentColor" stroke-width="1.5" marker-end="url(#l01c)"/><text x="500" y="90" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">−Δf<tspan dy="2" font-size="8">2</tspan></text><!-- ACE2 --><rect x="616" y="168" width="160" height="44" rx="5" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.5"/><text x="696" y="186" text-anchor="middle" fill="#8b5cf6" font-size="10" font-weight="700" font-family="sans-serif">AGC / Integral 2 (−K<tspan dy="2" font-size="8">I2</tspan><tspan dy="-2">/s)</tspan></text><text x="696" y="202" text-anchor="middle" fill="currentColor" font-size="10" font-family="serif">ACE<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> = −ΔP</tspan><tspan dy="2" font-size="8">12</tspan><tspan dy="-2"> + B</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">Δf</tspan><tspan dy="2" font-size="8">2</tspan></text><polyline points="776,190 788,190 788,98 778,98" fill="none" stroke="#8b5cf6" stroke-width="1.5" marker-end="url(#l01c)"/><polyline points="440,136 440,190 614,190" fill="none" stroke="#10b981" stroke-width="1.5" marker-end="url(#l01c)"/><text x="490" y="182" text-anchor="middle" fill="#10b981" font-size="10" font-family="sans-serif">−ΔP<tspan dy="2" font-size="8">12</tspan></text><text x="410" y="252" text-anchor="middle" fill="currentColor" font-size="11" font-family="sans-serif">Steady-State (uncontrolled): Δf<tspan dy="2" font-size="8">ss</tspan><tspan dy="-2"> = −(ΔP</tspan><tspan dy="2" font-size="8">L1</tspan><tspan dy="-2">+ΔP</tspan><tspan dy="2" font-size="8">L2</tspan><tspan dy="-2">)/(β</tspan><tspan dy="2" font-size="8">1</tspan><tspan dy="-2">+β</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">) &nbsp;|&nbsp; With Tie-Line Bias AGC: ACE</tspan><tspan dy="2" font-size="8">1</tspan><tspan dy="-2">=ACE</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">=0 ⇒ Δf=0, ΔP</tspan><tspan dy="2" font-size="8">12</tspan><tspan dy="-2">=0</tspan></text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 1.2: Two-area interconnected LFC schematic showing tie-line synchronizing power flow ΔP<sub>12</sub> and tie-line bias Area Control Error (ACE) feedback signals.</figcaption></figure>

**Uncontrolled steady-state response** (for step load changes \(\Delta P_{L1}, \Delta P_{L2}\)):
$$\Delta f_{\text{ss}} = -\frac{\Delta P_{L1} + \Delta P_{L2}}{\beta_1 + \beta_2}, \qquad \Delta P_{12,\text{ss}} = -\frac{\beta_2 \Delta P_{L1} - \beta_1 \Delta P_{L2}}{\beta_1 + \beta_2}$$
Note that if \(\Delta P_{L1} > 0\) and \(\Delta P_{L2} = 0\), then \(\Delta P_{12,\text{ss}} < 0\), meaning power flows **from Area 2 into Area 1** to help carry the disturbance.

**Area Control Error (ACE) — Tie-Line Bias Control:**
To ensure each area absorbs its **own** load changes in steady state while maintaining both frequency and scheduled tie-line flow:
$$\text{ACE}_1 = \Delta P_{12} + B_1 \Delta f_1, \qquad \text{ACE}_2 = \Delta P_{21} + B_2 \Delta f_2$$
Choosing the frequency bias constants \(B_1 = \beta_1\) and \(B_2 = \beta_2\) ensures non-interacting steady-state control: if a load step hits Area 1, \(\text{ACE}_2 = -\Delta P_{12} + \beta_2 \Delta f_2 = 0\) (so Area 2 does not needlessly adjust its reference), while Area 1 alone restores \(\Delta f_{\text{ss}} = 0\) and \(\Delta P_{12,\text{ss}} = 0\).

| Parameter / Quantity | Formula | Units |
| :--- | :--- | :--- |
| Speed droop \(R\) | \(R_{\text{pu}} f_0 / P_{\text{rated}}\) | \(\text{Hz/MW}\) |
| Damping constant \(D\) | \(\partial P_L / \partial f\) | \(\text{MW/Hz}\) |
| AFRC \(\beta\) | \(D + 1/R\) | \(\text{MW/Hz}\) |
| Single-area \(\Delta f_{\text{ss}}\) (no AGC) | \(-\Delta P_L / \beta\) | \(\text{Hz}\) |
| Two-area \(\Delta f_{\text{ss}}\) (no AGC) | \(-(\Delta P_{L1}+\Delta P_{L2})/(\beta_1+\beta_2)\) | \(\text{Hz}\) |
| Two-area \(\Delta P_{12,\text{ss}}\) | \(-(\beta_2 \Delta P_{L1} - \beta_1 \Delta P_{L2})/(\beta_1+\beta_2)\) | \(\text{MW}\) |
| Area Control Error | \(\text{ACE}_i = \Delta P_{\text{tie},i} + B_i \Delta f_i\) | \(\text{MW}\) |

#### Worked Example 1.1 — Single-Area LFC Steady-State Frequency Deviation
**Given:** A single-area power system rated at \(P_r = 2000\,\text{MW}\) operates at \(f_0 = 50\,\text{Hz}\). The generators have a speed regulation of \(R = 4\%\) (on the \(2000\,\text{MW}\) base). A \(1\%\) change in frequency causes a \(1\%\) change in load. A sudden load increase of \(\Delta P_L = 20\,\text{MW}\) occurs with no supplementary AGC. Find \(\Delta f_{\text{ss}}\), the increase in generation \(\Delta P_g\), and the load relief.

**Formula:**
$$D = \frac{\Delta P_L\% \cdot P_r}{\Delta f\% \cdot f_0}, \quad R = \frac{R_{\text{pu}} f_0}{P_r}, \quad \beta = D + \frac{1}{R}, \quad \Delta f_{\text{ss}} = \frac{-\Delta P_L}{\beta}$$

**Step-by-step calculation:**
1. Load damping coefficient: \(D = \frac{0.01 \times 2000}{0.01 \times 50} = \frac{20}{0.5} = 40\,\text{MW/Hz}\).
2. Governor droop: \(R = \frac{0.04 \times 50}{2000} = 0.001\,\text{Hz/MW}\), so \(\frac{1}{R} = 1000\,\text{MW/Hz}\).
3. Area frequency response characteristic: \(\beta = 40 + 1000 = 1040\,\text{MW/Hz}\).
4. Steady-state frequency drop:
   $$\Delta f_{\text{ss}} = \frac{-20}{1040} = -0.01923\,\text{Hz} \quad (f_{\text{new}} = 49.9808\,\text{Hz})$$
5. Additional generator output:
   $$\Delta P_g = -\frac{\Delta f_{\text{ss}}}{R} = \frac{0.019231}{0.001} = 19.23\,\text{MW}$$
6. Load relief due to frequency drop:
   $$D\Delta f_{\text{ss}} = 40 \times (-0.019231) = -0.77\,\text{MW} \quad (\text{check: } 19.23 + 0.77 = 20.00\,\text{MW})$$

**Answer:** \(\Delta f_{\text{ss}} = -0.01923\,\text{Hz}\), \(\Delta P_g = 19.23\,\text{MW}\), load relief \(= 0.77\,\text{MW}\).

#### Worked Example 1.2 — Two-Area LFC Tie-Line Power Interchange
**Given:** Two interconnected areas are each rated at \(1000\,\text{MW}\) at \(50\,\text{Hz}\). Area 1 has \(R_1 = 5\%\) and Area 2 has \(R_2 = 4\%\). Both have \(D = 1\%\text{ load change per } 1\%\text{ frequency change}\). A sudden load increase of \(\Delta P_{L1} = 100\,\text{MW}\) occurs in Area 1 (\(\Delta P_{L2} = 0\)). Compute steady-state \(\Delta f\), \(\Delta P_{12}\), \(\Delta P_{g1}\), and \(\Delta P_{g2}\).

**Step-by-step calculation:**
1. \(D_1 = D_2 = \frac{0.01 \times 1000}{0.01 \times 50} = 20\,\text{MW/Hz}\).
2. \(R_1 = \frac{0.05 \times 50}{1000} = 0.0025\,\text{Hz/MW} \implies \frac{1}{R_1} = 400\,\text{MW/Hz}\), so \(\beta_1 = 20 + 400 = 420\,\text{MW/Hz}\).
3. \(R_2 = \frac{0.04 \times 50}{1000} = 0.0020\,\text{Hz/MW} \implies \frac{1}{R_2} = 500\,\text{MW/Hz}\), so \(\beta_2 = 20 + 500 = 520\,\text{MW/Hz}\).
4. Steady-state frequency deviation:
   $$\Delta f_{\text{ss}} = -\frac{100 + 0}{420 + 520} = -\frac{100}{940} = -0.1064\,\text{Hz}$$
5. Tie-line power deviation (from Area 1 to Area 2):
   $$\Delta P_{12,\text{ss}} = -\frac{520 \times 100 - 420 \times 0}{940} = -55.32\,\text{MW}$$
   Thus \(55.32\,\text{MW}\) flows **from Area 2 to Area 1**.
6. Generation responses:
   $$\Delta P_{g1} = -\frac{-0.106383}{0.0025} = 42.55\,\text{MW}, \qquad \Delta P_{g2} = -\frac{-0.106383}{0.0020} = 53.19\,\text{MW}$$
   *(Check load relief: \(20 \times 0.106383 \times 2 = 4.26\,\text{MW}\); total \(42.55 + 53.19 + 4.26 = 100.00\,\text{MW}\).) *

**Answer:** \(\Delta f_{\text{ss}} = -0.1064\,\text{Hz}\), \(\Delta P_{12} = -55.32\,\text{MW}\) (55.32 MW from Area 2 to Area 1), \(\Delta P_{g1} = 42.55\,\text{MW}\), \(\Delta P_{g2} = 53.19\,\text{MW}\).

---

### Module 2 Notes — Unit Commitment (UC)

#### 2.1 Concept & Need for Unit Commitment

While **Economic Dispatch (ED)** optimizes the power split among *already online* generators for a single hour, **Unit Commitment (UC)** solves the larger multi-period combinatorial optimization problem over a 24-hour to 168-hour horizon: deciding **which units should be ON or OFF at each hour** to minimize total fuel + startup + shutdown cost while satisfying load and operational constraints. Because load varies cyclically (day vs. night, weekday vs. weekend), shutting down expensive peaking units during light-load hours saves enormous no-load fuel costs.

Objective function over \(T\) hours and \(N\) units:
$$\min \sum_{t=1}^{T} \sum_{i=1}^{N} \left[ u_i(t)\, F_i\big(P_i(t)\big) + S_i\big(x_i^{\text{off}}(t)\big)\, u_i(t)\big(1 - u_i(t-1)\big) + D_i\, u_i(t-1)\big(1 - u_i(t)\big) \right]$$
where \(u_i(t) \in \{0, 1\}\) is the commitment status, \(F_i(P_i) = a_i + b_i P_i + c_i P_i^2\) is the fuel cost, and \(S_i\) is the startup cost (either **hot-banking** or **cooling** exponential curve: \(S_i(t_{\text{off}}) = C_{c}\big(1 - e^{-t_{\text{off}}/\tau_i}\big) + C_f\)).

#### 2.2 Constraints in Unit Commitment

1. **Power Balance:** \(\sum_{i=1}^N u_i(t) P_i(t) = P_D(t) + P_{\text{loss}}(t)\)
2. **Spinning Reserve (SR):** Total synchronized generation capacity minus current load (plus losses) must cover the loss of the largest committed unit (or a specified fraction of load, e.g., \(5\%\text{–}10\%\)):
   $$\sum_{i=1}^N u_i(t)\, P_i^{\max} \ge P_D(t) + P_{\text{loss}}(t) + R_{\text{spin}}(t)$$
3. **Thermal Unit Constraints:**
   - **Generation limits:** \(P_i^{\min} \le P_i(t) \le P_i^{\max}\)
   - **Minimum up time (\(T_i^{\text{up}}\)):** Once started, a thermal unit must remain ON for at least \(T_i^{\text{up}}\) hours to prevent thermal fatigue.
   - **Minimum down time (\(T_i^{\text{down}}\)):** Once stopped, it must stay OFF for at least \(T_i^{\text{down}}\) hours.
   - **Crew constraints:** A single plant crew may be unable to start/stop two units simultaneously.
   - **Startup/shutdown ramp-rate limits:** \(|P_i(t) - P_i(t-1)| \le R_i^{\text{ramp}}\)
4. **Other Constraints:**
   - **Must-run units:** Required for voltage support, reactive power, or steam supply.
   - **Fuel constraints:** Limited coal/gas supply contracts or take-or-pay fuel quotas.
   - **Hydro constraints:** Reservoir limits, irrigation, and minimum downstream flow.
   - **Transmission security constraints** (line thermal limits / N-1 security).

#### 2.3 Solution Methods: Priority List & Dynamic Programming

1. **Priority List Method:**
   Ranks units by their **Full-Load Average Production Cost (FLAPC)**:
   $$\text{FLAPC}_i = \frac{F_i(P_i^{\max})}{P_i^{\max}} = \frac{a_i}{P_i^{\max}} + b_i + c_i P_i^{\max} \quad (\text{USD/MWh})$$
   Units are committed in ascending FLAPC order until \(\sum P_i^{\max} \ge P_D(t) + R_{\text{spin}}(t)\). It is extremely fast and practical, though it may miss the global optimum when startup costs or minimum up/down times dominate.

2. **Forward Dynamic Programming (DP):**
   For \(N\) units, there are up to \(2^N - 1\) states per hour. Bellman's Principle of Optimality yields the forward recursion:
   $$F_{\text{cost}}(t, K) = \min_{\{L\}} \left[ P_{\text{cost}}(t, K) + S_{\text{cost}}(t-1, L \to t, K) + F_{\text{cost}}(t-1, L) \right]$$
   where \(P_{\text{cost}}(t, K)\) is the minimum economic dispatch production cost of state \(K\) at hour \(t\), and \(S_{\text{cost}}\) is the transition/startup cost from state \(L\) at hour \(t-1\) to state \(K\) at hour \(t\). To prevent exponential state explosion, **restricted DP** keeps only the \(X\) cheapest states or uses a **priority-list ordering** (reducing states from \(2^N-1\) to just \(N\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 245" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="l01dp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/></marker><marker id="l01dpg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.45"/></marker></defs><text x="380" y="22" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Forward Dynamic Programming State Lattice for Unit Commitment</text><!-- Stage labels --><text x="90" y="48" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">t = 0 (Init)</text><text x="275" y="48" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">t = 1 (Off-Peak)</text><text x="470" y="48" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">t = 2 (Peak)</text><text x="660" y="48" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">t = 3 (Shoulder)</text><!-- Non-optimal edges --><line x1="115" y1="130" x2="245" y2="85" stroke="currentColor" stroke-width="1.2" opacity="0.35" marker-end="url(#l01dpg)"/><line x1="115" y1="130" x2="245" y2="180" stroke="currentColor" stroke-width="1.2" opacity="0.35" marker-end="url(#l01dpg)"/><line x1="305" y1="85" x2="438" y2="85" stroke="currentColor" stroke-width="1.2" opacity="0.35" marker-end="url(#l01dpg)"/><line x1="305" y1="180" x2="438" y2="132" stroke="currentColor" stroke-width="1.2" opacity="0.35" marker-end="url(#l01dpg)"/><line x1="305" y1="180" x2="438" y2="85" stroke="currentColor" stroke-width="1.2" opacity="0.35" marker-end="url(#l01dpg)"/><line x1="500" y1="132" x2="628" y2="132" stroke="currentColor" stroke-width="1.2" opacity="0.35" marker-end="url(#l01dpg)"/><line x1="500" y1="85" x2="628" y2="180" stroke="currentColor" stroke-width="1.2" opacity="0.35" marker-end="url(#l01dpg)"/><!-- Optimal path --><line x1="115" y1="130" x2="244" y2="132" stroke="#10b981" stroke-width="2.6" marker-end="url(#l01dp)"/><line x1="305" y1="132" x2="438" y2="86" stroke="#10b981" stroke-width="2.6" marker-end="url(#l01dp)"/><line x1="500" y1="85" x2="628" y2="130" stroke="#10b981" stroke-width="2.6" marker-end="url(#l01dp)"/><!-- Nodes t=0 --><rect x="65" y="114" width="50" height="32" rx="6" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.8"/><text x="90" y="134" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">{1,0,0}</text><!-- Nodes t=1 --><rect x="247" y="69" width="56" height="32" rx="6" fill="rgba(148,163,184,0.14)" stroke="currentColor" stroke-width="1.4"/><text x="275" y="89" text-anchor="middle" fill="currentColor" font-size="11" font-family="sans-serif">{1,1,1}</text><rect x="247" y="116" width="56" height="32" rx="6" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="2"/><text x="275" y="136" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">{1,1,0}</text><rect x="247" y="164" width="56" height="32" rx="6" fill="rgba(148,163,184,0.14)" stroke="currentColor" stroke-width="1.4"/><text x="275" y="184" text-anchor="middle" fill="currentColor" font-size="11" font-family="sans-serif">{1,0,1}</text><!-- Nodes t=2 --><rect x="441" y="69" width="56" height="32" rx="6" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="2"/><text x="469" y="89" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">{1,1,1}</text><rect x="441" y="116" width="56" height="32" rx="6" fill="rgba(148,163,184,0.14)" stroke="currentColor" stroke-width="1.4"/><text x="469" y="136" text-anchor="middle" fill="currentColor" font-size="11" font-family="sans-serif">{1,1,0}</text><!-- Nodes t=3 --><rect x="632" y="116" width="56" height="32" rx="6" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="2"/><text x="660" y="136" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">{1,1,0}</text><rect x="632" y="164" width="56" height="32" rx="6" fill="rgba(148,163,184,0.14)" stroke="currentColor" stroke-width="1.4"/><text x="660" y="184" text-anchor="middle" fill="currentColor" font-size="11" font-family="sans-serif">{1,0,0}</text><!-- Labels --><text x="180" y="124" text-anchor="middle" fill="#10b981" font-size="9" font-weight="600" font-family="sans-serif">Start U2</text><text x="372" y="99" text-anchor="middle" fill="#10b981" font-size="9" font-weight="600" font-family="sans-serif">Start U3</text><text x="565" y="99" text-anchor="middle" fill="#10b981" font-size="9" font-weight="600" font-family="sans-serif">Stop U3</text><text x="380" y="226" text-anchor="middle" fill="currentColor" font-size="11" font-family="sans-serif">Green trajectory: Optimal commitment schedule minimizing Σ(P<tspan dy="2" font-size="8">cost</tspan><tspan dy="-2"> + S</tspan><tspan dy="2" font-size="8">cost</tspan><tspan dy="-2">) subject to spinning reserve &amp; up/down times.</tspan></text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 2.1: Forward Dynamic Programming state transition lattice for a 3-unit system; state vector {u<sub>1</sub>, u<sub>2</sub>, u<sub>3</sub>} denotes ON (1) / OFF (0) commitment.</figcaption></figure>

#### Worked Example 2.1 — Priority List Ranking & Spinning Reserve Check
**Given:** Three thermal units have cost functions \(F_i(P_i) = a_i + b_i P_i + c_i P_i^2\) (in USD/h):
- Unit 1: \(P \in [150, 600]\,\text{MW}\), \(F_1 = 500 + 10.0 P_1 + 0.002 P_1^2\)
- Unit 2: \(P \in [100, 400]\,\text{MW}\), \(F_2 = 300 + 12.0 P_2 + 0.004 P_2^2\)
- Unit 3: \(P \in [50, 200]\,\text{MW}\), \(F_3 = 100 + 15.0 P_3 + 0.008 P_3^2\)

Construct the priority list and determine the committed units for a load of \(P_D = 750\,\text{MW}\) with a spinning reserve requirement of \(10\%\) of load.

**Step-by-step calculation:**
1. Compute \(\text{FLAPC}_i = \frac{a_i}{P_i^{\max}} + b_i + c_i P_i^{\max}\):
   - Unit 1: \(\frac{500}{600} + 10.0 + 0.002(600) = 0.8333 + 10.0 + 1.2 = 12.0333\,\text{USD/MWh}\)
   - Unit 2: \(\frac{300}{400} + 12.0 + 0.004(400) = 0.75 + 12.0 + 1.6 = 14.3500\,\text{USD/MWh}\)
   - Unit 3: \(\frac{100}{200} + 15.0 + 0.008(200) = 0.50 + 15.0 + 1.6 = 17.1000\,\text{USD/MWh}\)
2. **Priority Order:** Unit 1 → Unit 2 → Unit 3.
3. Required online capacity: \(P_{\text{req}} = 750 + 0.10(750) = 825\,\text{MW}\).
4. Check cumulative maximum capacity:
   - {U1}: \(600\,\text{MW} < 825\,\text{MW}\) (insufficient)
   - {U1, U2}: \(600 + 400 = 1000\,\text{MW} \ge 825\,\text{MW}\) (sufficient, reserve = \(250\,\text{MW}\))

**Answer:** Priority list is **U1, U2, U3**. Commit **{U1, U2}** (total capacity \(1000\,\text{MW}\), spinning reserve \(250\,\text{MW}\)).

---

### Module 3 Notes — Hydrothermal Coordination

#### 3.1 Long-Range vs. Short-Range Hydro Scheduling & Plant Models

Because water stored in a hydro reservoir has **zero direct fuel cost** yet limited total volume \(V_{\text{tot}}\) (fixed by rainfall/snowmelt and irrigation), hydrothermal coordination substitutes free water for the **most expensive thermal fuel** across time:
- **Long-Range Scheduling (1 week to 1 year):** Handles seasonal water inflows, multi-year storage, flood control, and thermal maintenance using statistical/stochastic inflows.
- **Short-Range Scheduling (1 day to 1 week, hourly steps):** Assumes fixed water volume \(V_{\text{tot}}\) allotted by the long-range plan and constant/variable head.

**Hydro Input–Output (Discharge) Model:**
The water discharge rate \(q(P_H)\) (in \(\text{m}^3/\text{s}\) or \(\text{acre-ft/h}\)) relates to electrical output \(P_H\) and effective net head \(h\):
$$P_H = \frac{\eta \rho g h q}{10^6}\;\text{MW} \quad \text{or for constant head:}\quad q(P_H) = a_H + b_H P_H + c_H P_H^2$$
When multiple **hydro plants are in series** on the same river cascade, downstream reservoir volume \(V_i(t)\) depends on upstream releases delayed by travel time \(\tau_{i-1}\):
$$V_i(t) = V_i(t-1) + r_i(t) - q_i(t) - s_i(t) + q_{i-1}(t - \tau_{i-1}) + s_{i-1}(t - \tau_{i-1})$$
where \(r_i\) is natural inflow and \(s_i\) is spillage.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="l01h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/></marker><marker id="l01hp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/></marker></defs><text x="390" y="22" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Cascaded (Series) Hydro Plants &amp; Pumped-Storage Operation</text><!-- Upper Reservoir --><polygon points="40,56 190,56 190,108 40,108" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.8"/><text x="115" y="79" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">Upper Reservoir (V<tspan dy="2" font-size="8">1</tspan><tspan dy="-2">)</tspan></text><text x="115" y="96" text-anchor="middle" fill="#3b82f6" font-size="10" font-family="sans-serif">Inflow r<tspan dy="2" font-size="8">1</tspan><tspan dy="-2">(t)</tspan></text><!-- Dam 1 --><polygon points="190,52 212,52 224,132 190,132" fill="rgba(148,163,184,0.45)" stroke="currentColor" stroke-width="1.5"/><!-- Penstock 1 --><line x1="205" y1="95" x2="292" y2="146" stroke="#3b82f6" stroke-width="4" marker-end="url(#l01h)"/><text x="266" y="112" text-anchor="middle" fill="#3b82f6" font-size="10" font-family="sans-serif">q<tspan dy="2" font-size="8">1</tspan><tspan dy="-2">(t)</tspan></text><!-- Head h1 --><line x1="168" y1="56" x2="168" y2="145" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3,2"/><text x="155" y="132" text-anchor="end" fill="currentColor" font-size="10" font-family="sans-serif">Head h<tspan dy="2" font-size="8">1</tspan></text><!-- Hydro Plant 1 --><rect x="295" y="128" width="94" height="44" rx="6" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.8"/><text x="342" y="148" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700" font-family="sans-serif">Hydro Plant 1</text><text x="342" y="163" text-anchor="middle" fill="#10b981" font-size="10" font-family="sans-serif">P<tspan dy="2" font-size="8">H1</tspan><tspan dy="-2">(t) Gen/Pump</tspan></text><!-- River delay to Lower Reservoir --><line x1="389" y1="150" x2="455" y2="150" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#l01h)"/><text x="422" y="140" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">delay τ<tspan dy="2" font-size="7">1</tspan></text><!-- Lower Reservoir --><polygon points="458,128 605,128 605,178 458,178" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.8"/><text x="531" y="150" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">Lower Reservoir (V<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">)</tspan></text><text x="531" y="167" text-anchor="middle" fill="#3b82f6" font-size="10" font-family="sans-serif">r<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">(t) + q</tspan><tspan dy="2" font-size="8">1</tspan><tspan dy="-2">(t−τ</tspan><tspan dy="2" font-size="8">1</tspan><tspan dy="-2">)</tspan></text><!-- Dam 2 + Plant 2 --><line x1="605" y1="160" x2="660" y2="188" stroke="#3b82f6" stroke-width="3.5" marker-end="url(#l01h)"/><rect x="662" y="168" width="94" height="42" rx="6" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.8"/><text x="709" y="187" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700" font-family="sans-serif">Hydro Plant 2</text><text x="709" y="201" text-anchor="middle" fill="#10b981" font-size="10" font-family="sans-serif">P<tspan dy="2" font-size="8">H2</tspan><tspan dy="-2">(t)</tspan></text><!-- Off-peak pumping return path --><polyline points="480,128 480,68 193,68" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6,4" marker-end="url(#l01hp)"/><text x="342" y="60" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="600" font-family="sans-serif">Off-Peak Pumping (P<tspan dy="2" font-size="8">pump</tspan><tspan dy="-2">, round-trip η</tspan><tspan dy="2" font-size="8">rt</tspan><tspan dy="-2"> ≈ 0.70–0.80)</tspan></text><text x="342" y="206" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">Coordination Rule: dF<tspan dy="2" font-size="8">T</tspan><tspan dy="-2">/dP</tspan><tspan dy="2" font-size="8">T</tspan><tspan dy="-2"> = λ = γ · (dq/dP</tspan><tspan dy="2" font-size="8">H</tspan><tspan dy="-2">) &nbsp;(γ = water conversion factor, USD/acre-ft)</tspan></text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 3.1: Series (cascaded) hydro plants with water travel delay τ<sub>1</sub> and reversible pumped-storage off-peak pumping path.</figcaption></figure>

#### 3.2 Coordination Equations (\(\lambda\)–\(\gamma\) Iteration), Gradient Method, & Pumped Storage

Minimize total thermal fuel cost over \(M\) intervals of duration \(n_j\) hours subject to load balance and total water constraint:
$$\mathcal{L} = \sum_{j=1}^M n_j F_T(P_{Tj}) + \sum_{j=1}^M \lambda_j \big(P_{Dj} + P_{\text{loss},j} - P_{Tj} - P_{Hj}\big) + \gamma\left(\sum_{j=1}^M n_j q_j(P_{Hj}) - V_{\text{tot}}\right)$$
Differentiating with respect to \(P_{Tj}\) and \(P_{Hj}\) gives the **hydrothermal coordination equations** (neglecting losses):
$$\frac{dF_T}{dP_{Tj}} = \lambda_j, \qquad \gamma \frac{dq_j}{dP_{Hj}} = \lambda_j \implies \frac{dF_T}{dP_{Tj}} = \gamma \frac{dq_j}{dP_{Hj}}$$
*(With transmission losses included, penalty factors appear: \(\frac{dF_T}{dP_{Tj}} + \lambda_j \frac{\partial P_{\text{loss},j}}{\partial P_{Tj}} = \lambda_j\) and \(\gamma\frac{dq_j}{dP_{Hj}} + \lambda_j \frac{\partial P_{\text{loss},j}}{\partial P_{Hj}} = \lambda_j\).)*

Here \(\gamma\) (in \(\text{USD/m}^3\) or \(\text{USD/acre-ft}\)) is the **Lagrange multiplier (shadow price) of water**:
- If total water used \(\sum n_j q_j > V_{\text{tot}}\), increase \(\gamma\) (make water more valuable so hydro generates less).
- If \(\sum n_j q_j < V_{\text{tot}}\), decrease \(\gamma\).

**Gradient Method (First-Order Steepest Descent):** When discharge depends on variable head/storage \(V_j\), update the release vector \(q\) in the negative gradient direction \(\Delta q = -\alpha \nabla \mathcal{L}\) while maintaining reservoir volume bounds \(V_j^{\min} \le V_j \le V_j^{\max}\).

**Pumped-Storage Hydro Plants:** Operate as a turbine during **peak hours** (displacing high-\(\lambda\) thermal units) and as a pump during **off-peak hours** (consuming low-\(\lambda\) thermal power). With round-trip efficiency \(\eta_{\text{rt}} = \frac{E_{\text{gen}}}{E_{\text{pump}}} \approx 0.70\text{–}0.80\), pumping is economical **if and only if**:
$$\frac{\lambda_{\text{off-peak}}}{\lambda_{\text{peak}}} < \eta_{\text{rt}}$$
**DP Solution to Multiple Hydroplants:** Discretize reservoir volumes \(V_1(t), V_2(t), \dots\) into finite grid levels; for each transition from \(V(t-1)\) to \(V(t)\), compute water release \(q(t)\), hydro generation \(P_H(t)\), residual thermal load \(P_T(t) = P_D(t) - P_H(t)\), and thermal cost \(F_T(P_T)\). Apply Bellman's recursion backwards or forwards to find the minimum-cost storage trajectory.

#### Worked Example 3.1 — Short-Term Hydrothermal Coordination (\(\lambda\)–\(\gamma\) Solution)
**Given:** A thermal plant and a hydro plant share load over two 12-hour intervals (\(P_{D1} = 1000\,\text{MW}\), \(P_{D2} = 600\,\text{MW}\)).
- Thermal cost: \(F_T(P_T) = 500 + 10 P_T + 0.01 P_T^2\;\text{USD/h}\)
- Hydro discharge: \(q(P_H) = 100 + 10 P_H + 0.02 P_H^2\;\text{acre-ft/h}\)
- Total water available over 24 hours: \(V_{\text{tot}} = 265{,}500\,\text{acre-ft}\). Neglect losses.

Verify the optimal schedule for \(\gamma = 0.50\,\text{USD/acre-ft}\).

**Step-by-step calculation:**
1. Incremental thermal cost: \(\frac{dF_T}{dP_T} = 10 + 0.02 P_T\).
2. Incremental water rate: \(\frac{dq}{dP_H} = 10 + 0.04 P_H\).
3. Coordination condition \(\frac{dF_T}{dP_T} = \gamma \frac{dq}{dP_H}\) with \(P_T = P_D - P_H\) and \(\gamma = 0.5\):
   $$10 + 0.02(P_D - P_H) = 0.5(10 + 0.04 P_H) = 5 + 0.02 P_H$$
   $$5 + 0.02 P_D = 0.04 P_H \implies P_H = 125 + 0.5 P_D$$
4. Interval 1 (\(P_{D1} = 1000\,\text{MW}\)):
   $$P_{H1} = 125 + 0.5(1000) = 625\,\text{MW}, \qquad P_{T1} = 1000 - 625 = 375\,\text{MW}$$
   $$\lambda_1 = 10 + 0.02(375) = 17.5\,\text{USD/MWh} \quad (\text{check: } 0.5 \times [10 + 0.04(625)] = 0.5 \times 35 = 17.5)$$
   $$q_1 = 100 + 10(625) + 0.02(625)^2 = 100 + 6250 + 7812.5 = 14{,}162.5\,\text{acre-ft/h}$$
5. Interval 2 (\(P_{D2} = 600\,\text{MW}\)):
   $$P_{H2} = 125 + 0.5(600) = 425\,\text{MW}, \qquad P_{T2} = 600 - 425 = 175\,\text{MW}$$
   $$\lambda_2 = 10 + 0.02(175) = 13.5\,\text{USD/MWh} \quad (\text{check: } 0.5 \times [10 + 0.04(425)] = 0.5 \times 27 = 13.5)$$
   $$q_2 = 100 + 10(425) + 0.02(425)^2 = 100 + 4250 + 3612.5 = 7{,}962.5\,\text{acre-ft/h}$$
6. Total water used:
   $$V = 12(q_1 + q_2) = 12(14{,}162.5 + 7{,}962.5) = 12 \times 22{,}125 = 265{,}500\,\text{acre-ft} = V_{\text{tot}}$$

**Answer:** Optimal schedule is \(P_{H1}=625\,\text{MW}, P_{T1}=375\,\text{MW}\) (\(\lambda_1 = 17.5\,\text{USD/MWh}\)) and \(P_{H2}=425\,\text{MW}, P_{T2}=175\,\text{MW}\) (\(\lambda_2 = 13.5\,\text{USD/MWh}\)).

#### Worked Example 3.2 — Pumped-Storage Economics
**Given:** A pumped-storage plant has round-trip efficiency \(\eta_{\text{rt}} = 0.72\). Off-peak thermal marginal cost is \(18\,\text{USD/MWh}\) and peak thermal marginal cost is \(36\,\text{USD/MWh}\). Determine whether pumping \(100\,\text{MWh}\) off-peak is profitable and compute the net savings.

**Step-by-step calculation:**
1. Break-even ratio check: \(\frac{\lambda_{\text{off-peak}}}{\lambda_{\text{peak}}} = \frac{18}{36} = 0.50 < \eta_{\text{rt}} = 0.72\) → **Economical**.
2. Pumping cost: \(C_{\text{pump}} = 100 \times 18 = 1800\,\text{USD}\).
3. Energy returned at peak: \(E_{\text{gen}} = 100 \times 0.72 = 72\,\text{MWh}\).
4. Avoided peak thermal cost: \(C_{\text{avoided}} = 72 \times 36 = 2592\,\text{USD}\).
5. Net savings: \(2592 - 1800 = 792\,\text{USD}\).

**Answer:** Profitable; net saving is **792 USD** per 100 MWh pumped.

---

### Module 4 Notes — Interchange of Power and Energy

#### 4.1 Advantages of Interconnected Systems & Types of Interchange

Interconnecting regional utilities offers major economic and reliability advantages:
- **Diversity factor** reduces combined peak demand.
- **Shared spinning reserve** lowers installed reserve margins.
- **Larger, more efficient generating units** become viable.
- **Emergency mutual support** prevents blackouts.
- **Economy interchange** exploits differences in marginal fuel costs.

**Types of Interchange Transactions:**
1. **Economy Interchange:** Utility A sells energy to Utility B whenever \(IC_A < IC_B\); savings are typically split **50–50** (split-savings rule).
2. **Capacity Interchange:** Long-term firm power capacity agreement to delay building new plants.
3. **Diversity Interchange:** Scheduled seasonal/diurnal exchange between utilities with non-coincident peaks.
4. **Energy Banking:** Storing surplus energy (e.g., hydro or off-peak thermal) in a neighbor's system to be returned later.
5. **Emergency Power Interchange:** Unscheduled assistance during generator/line outages.
6. **Inadvertent Power Exchange:** Unintended net energy drift from ACE errors, settled later in-kind.
7. **Wheeling:** Using Utility C's transmission network to transfer power from Seller A to Buyer B; Utility C charges a **wheeling fee** for losses and corridor usage.

#### 4.2 Power Pools, Energy Broker System, & Savings Allocation

- **Energy Broker System:** Utilities post **buy bids** (decremental cost) and **sell offers** (incremental cost) each hour. The broker matches the **lowest sell offer** with the **highest buy bid** while the price spread exceeds transmission/wheeling costs, splitting savings equally at the midpoint price \(P_{\text{mid}} = \frac{1}{2}(IC_{\text{buy}} + IC_{\text{sell}})\).
- **Centralized Power Pool Dispatch:** All member generators are pooled into a single economic dispatch optimizing \(\lambda_{\text{pool}}\) across the entire footprint. Total pool savings are:
  $$S_{\text{total}} = \sum_{i} \left[ C_i^{\text{isolated}}(P_{Di}) - C_i^{\text{pooled}}(P_{gi}^*) \right]$$
  Common **allocation methods** include: (a) equal split between net buyers and sellers, (b) allocation proportional to each utility's megawatt exchange \(|P_{gi}^* - P_{Di}|\), or (c) split-savings weighted by pre-pool cost differences.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="l01ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker></defs><text x="370" y="22" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Economy Interchange Between Area A (Seller) and Area B (Buyer)</text><!-- Axes --><line x1="80" y1="205" x2="670" y2="205" stroke="currentColor" stroke-width="1.6" marker-end="url(#l01ax)"/><line x1="80" y1="205" x2="80" y2="42" stroke="currentColor" stroke-width="1.6" marker-end="url(#l01ax)"/><text x="375" y="236" text-anchor="middle" fill="currentColor" font-size="11" font-family="sans-serif">Interchange Power Transfer P<tspan dy="2" font-size="8">int</tspan><tspan dy="-2"> from Area A to Area B (MW)</tspan></text><text x="30" y="125" text-anchor="middle" fill="currentColor" font-size="11" font-family="sans-serif" transform="rotate(-90,30,125)">Incremental Cost (USD/MWh)</text><!-- Shaded Savings Triangle --><polygon points="150,155 150,70 420,118" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.4" stroke-dasharray="4,2"/><text x="235" y="118" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700" font-family="sans-serif">Pool Savings</text><text x="235" y="133" text-anchor="middle" fill="#10b981" font-size="10" font-family="sans-serif">500 USD/h</text><!-- Area A IC (rising) --><line x1="150" y1="155" x2="540" y2="96" stroke="#3b82f6" stroke-width="2.4"/><text x="548" y="96" fill="#3b82f6" font-size="11" font-weight="600" font-family="sans-serif">IC<tspan dy="2" font-size="8">A</tspan><tspan dy="-2"> (Seller)</tspan></text><!-- Area B IC (falling as it buys more) --><line x1="150" y1="70" x2="520" y2="136" stroke="#ef4444" stroke-width="2.4"/><text x="528" y="139" fill="#ef4444" font-size="11" font-weight="600" font-family="sans-serif">IC<tspan dy="2" font-size="8">B</tspan><tspan dy="-2"> (Buyer)</tspan></text><!-- Dashed guide lines --><line x1="420" y1="118" x2="420" y2="205" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="80" y1="118" x2="420" y2="118" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="150" y1="70" x2="150" y2="205" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3"/><text x="72" y="159" text-anchor="end" fill="#3b82f6" font-size="10" font-family="sans-serif">26</text><text x="72" y="122" text-anchor="end" fill="currentColor" font-size="10" font-weight="700" font-family="sans-serif">λ*=30</text><text x="72" y="74" text-anchor="end" fill="#ef4444" font-size="10" font-family="sans-serif">36</text><text x="150" y="220" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">0</text><text x="420" y="220" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700" font-family="sans-serif">100 MW</text><circle cx="420" cy="118" r="5" fill="#10b981" stroke="currentColor" stroke-width="1.2"/><text x="420" y="64" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">Equilibrium: IC<tspan dy="2" font-size="8">A</tspan><tspan dy="-2"> = IC</tspan><tspan dy="2" font-size="8">B</tspan><tspan dy="-2"> = λ*</tspan></text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 4.1: Marginal cost intersection for Worked Example 4.1 showing optimal economy transfer (100 MW at λ* = 30 USD/MWh) and the shaded pool savings triangle (500 USD/h).</figcaption></figure>

#### Worked Example 4.1 — Economy Interchange & Pool Savings Allocation
**Given:** Two interconnected utilities have incremental fuel cost curves:
- Area A: \(IC_A = 10 + 0.04 P_A\;\text{USD/MWh}\), own load \(400\,\text{MW}\)
- Area B: \(IC_B = 18 + 0.06 P_B\;\text{USD/MWh}\), own load \(300\,\text{MW}\)

Find the isolated marginal costs, optimal interchange power, common pool \(\lambda^*\), total savings, and equal-split settlement price.

**Step-by-step calculation:**
1. **Isolated operation:**
   - \(IC_{A0} = 10 + 0.04(400) = 26\,\text{USD/MWh}\)
   - \(IC_{B0} = 18 + 0.06(300) = 36\,\text{USD/MWh}\)
   Since \(IC_{A0} < IC_{B0}\), Area A should **sell power** to Area B.
2. **Pooled dispatch** (\(P_A + P_B = 700\,\text{MW}\), \(IC_A = IC_B = \lambda^*\)):
   $$\frac{\lambda^* - 10}{0.04} + \frac{\lambda^* - 18}{0.06} = 700 \implies 3(\lambda^* - 10) + 2(\lambda^* - 18) = 84$$
   $$5\lambda^* - 66 = 84 \implies \lambda^* = 30\,\text{USD/MWh}$$
3. **New generations and interchange:**
   $$P_A^* = \frac{30 - 10}{0.04} = 500\,\text{MW}, \qquad P_B^* = \frac{30 - 18}{0.06} = 200\,\text{MW}$$
   Interchange power: \(P_{\text{int}} = 500 - 400 = 100\,\text{MW}\) (Area A → Area B).
4. **Production cost changes:**
   $$\Delta C_A = \int_{400}^{500} (10 + 0.04 P_A)\,dP_A = 10(100) + 0.02(500^2 - 400^2) = 1000 + 1800 = +2800\,\text{USD/h}$$
   $$\Delta C_B = \int_{300}^{200} (18 + 0.06 P_B)\,dP_B = 18(-100) + 0.03(200^2 - 300^2) = -1800 - 1500 = -3300\,\text{USD/h}$$
5. **Total pool savings & 50–50 split:**
   $$S_{\text{total}} = 3300 - 2800 = 500\,\text{USD/h} \quad (\text{triangle check: } \tfrac{1}{2}(36 - 26)(100) = 500\,\text{USD/h})$$
   Each utility saves \(250\,\text{USD/h}\). Area B pays Area A: \(2800 + 250 = 3050\,\text{USD/h}\) (effective price \(30.50\,\text{USD/MWh}\)).

**Answer:** \(P_{\text{int}} = 100\,\text{MW}\) (A → B), \(\lambda^* = 30\,\text{USD/MWh}\), total savings = **500 USD/h** (250 USD/h each), transaction price = **30.50 USD/MWh**.

---

### Module 5 Notes — Power System Security & SCADA

#### 5.1 Functions of System Security, SCADA, & Security States

**Power System Security** ensures the grid survives credible disturbances (*contingencies*, e.g., loss of a single transmission line or generator — the **\(N-1\) criterion**) without cascading outages, thermal overloads, or voltage violations. Its three major functions in an Energy Management System (EMS) are:
1. **System Monitoring:** Real-time telemetry via **SCADA** (Supervisory Control and Data Acquisition) — Remote Terminal Units (RTUs) / Phasor Measurement Units (PMUs) measure \(V, I, P, Q, f\), and breaker status, feeding a **State Estimator** to filter bad data.
2. **Contingency Analysis:** Simulates hundreds or thousands of postulated outages in real time to flag potential limit violations *before* they happen.
3. **Security-Constrained Corrective/Preventive Control:** Adjusts generator dispatch (SCED), phase-shifters, or topology to eliminate alarms.

**Factors Affecting Security:** Load growth near thermal/stability limits, equipment outages (forced/planned), severe weather, inadequate reactive power reserves, and hidden protection failures.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 800 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="l01s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker></defs><text x="400" y="22" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">SCADA / EMS Real-Time Power System Security &amp; Contingency Pipeline</text><!-- Blocks --><rect x="18" y="64" width="120" height="62" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/><text x="78" y="88" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700" font-family="sans-serif">Substations</text><text x="78" y="103" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">RTU / PMU / IEDs</text><text x="78" y="117" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">(V, I, P, Q, Status)</text><line x1="138" y1="95" x2="168" y2="95" stroke="currentColor" stroke-width="1.5" marker-end="url(#l01s)"/><rect x="170" y="64" width="118" height="62" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/><text x="229" y="88" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700" font-family="sans-serif">SCADA Master</text><text x="229" y="103" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">Telemetry &amp; DB</text><text x="229" y="117" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">Topology Processor</text><line x1="288" y1="95" x2="318" y2="95" stroke="currentColor" stroke-width="1.5" marker-end="url(#l01s)"/><rect x="320" y="64" width="118" height="62" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.6"/><text x="379" y="88" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="700" font-family="sans-serif">State Estimator</text><text x="379" y="103" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">WLS Filter &amp;</text><text x="379" y="117" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">Bad-Data Reject</text><line x1="438" y1="95" x2="468" y2="95" stroke="currentColor" stroke-width="1.5" marker-end="url(#l01s)"/><rect x="470" y="54" width="150" height="82" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/><text x="545" y="76" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700" font-family="sans-serif">Contingency Analysis</text><text x="545" y="92" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">1. DC / Linear Screening</text><text x="545" y="106" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">   (GSF, LODF Ranking)</text><text x="545" y="120" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">2. Full AC / Bounding</text><line x1="620" y1="95" x2="650" y2="95" stroke="currentColor" stroke-width="1.5" marker-end="url(#l01s)"/><rect x="652" y="64" width="130" height="62" rx="6" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.6"/><text x="717" y="88" text-anchor="middle" fill="#ef4444" font-size="11" font-weight="700" font-family="sans-serif">Security Control</text><text x="717" y="103" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">Operator Alarms,</text><text x="717" y="117" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">SCED &amp; Remedies</text><!-- Feedback Control Path --><polyline points="717,126 717,172 78,172 78,128" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="5,3" marker-end="url(#l01s)"/><text x="400" y="164" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="600" font-family="sans-serif">Supervisory Control Commands (Breaker Switching, Tap Changers, AGC Setpoints)</text><text x="400" y="200" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">Fast Screening uses DC Sensitivity Factors (~ms); Top-ranked severe outages undergo full AC Newton-Raphson / Fast-Decoupled verification.</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 5.1: Closed-loop SCADA/EMS architecture integrating field telemetry, state estimation, two-stage contingency analysis, and corrective control.</figcaption></figure>

#### 5.2 Linear Sensitivity Factors (GSF, PTDF, LODF) & Fast AC Methods

Using the DC power flow approximation (\(\mathbf{P} = \mathbf{B}'\boldsymbol{\theta} \implies \boldsymbol{\theta} = \mathbf{X}\mathbf{P}\), where \(\mathbf{X} = [\mathbf{B}']^{-1}\) with reference bus row/column removed), power flow on line \(\ell\) from bus \(i\) to bus \(j\) is \(f_\ell = \frac{\theta_i - \theta_j}{x_\ell}\).

1. **Generation Shift Factor (GSF, \(a_{\ell,k}\)):** Change in flow on line \(\ell\) per unit injection added at bus \(k\) (and withdrawn at the reference bus):
   $$a_{\ell,k} = \frac{\Delta f_\ell}{\Delta P_k} = \frac{X_{ik} - X_{jk}}{x_\ell}$$
2. **Power Transfer Distribution Factor (PTDF):** Flow sensitivity for transferring 1 MW from seller bus \(m\) to buyer bus \(n\):
   $$\text{PTDF}_{\ell, m \to n} = a_{\ell,m} - a_{\ell,n} = \frac{(X_{im} - X_{jm}) - (X_{in} - X_{jn})}{x_\ell}$$
3. **Line Outage Distribution Factor (LODF, \(d_{\ell, k}\)):** Fraction of the pre-outage flow \(f_k^0\) on outaged line \(k\) (connecting buses \(m\)–\(n\)) that shifts onto monitored line \(\ell\):
   $$d_{\ell, k} = \frac{\Delta f_\ell}{f_k^0} = \frac{\text{PTDF}_{\ell, m \to n}}{1 - \text{PTDF}_{k, m \to n}} = \frac{\frac{x_k}{x_\ell}(X_{im} - X_{in} - X_{jm} + X_{jn})}{x_k - (X_{mm} + X_{nn} - 2X_{mn})}$$
   Post-outage flow: \(f_\ell^{\text{post}} = f_\ell^0 + d_{\ell,k}\, f_k^0\).

**AC Power Flow & Acceleration Techniques for Contingency Analysis:**
Linear DC factors ignore reactive power and voltage magnitude violations. To perform rapid **AC contingency analysis**:
- **1P–1Q Fast-Decoupled Method:** Executes just one iteration of \(P\)–\(\theta\) and \(Q\)–\(V\) decoupled Newton-Raphson updates to catch severe voltage/VAR problems quickly.
- **Matrix Inversion Lemma (Sherman–Morrison):** Updates \(\mathbf{B}'\) and \(\mathbf{B}''\) for a line outage without re-factorizing the entire Jacobian.
- **Concentric Relaxation:** Since an outage's voltage/flow impact decays spatially away from the faulted line, buses are grouped into concentric "tiers" around the outaged line's endpoints. The network is solved accurately inside the inner tiers while outer tiers are held at base-case voltages/angles.
- **Bounding Method:** Uses exact upper bounds on angle differences \(\Delta \theta_{ij}\) outside a localized subnetwork to mathematically **prove** that far-away lines cannot overload, dramatically shrinking the set of branches requiring full calculation.

#### Worked Example 5.1 — DC Sensitivity Factors (GSF, PTDF, LODF)
**Given:** A 3-bus lossless ring network has branch reactances \(x_{12} = 0.1\,\text{pu}\), \(x_{23} = 0.2\,\text{pu}\), and \(x_{13} = 0.2\,\text{pu}\). Take bus 3 as reference. Base-case injections are \(P_1 = +150\,\text{MW}\), \(P_2 = -100\,\text{MW}\), \(P_3 = -50\,\text{MW}\). Compute \(\mathbf{X}\), base-case flows, \(\text{LODF}_{13,12}\), and post-contingency flows if line 1–2 trips.

**Step-by-step calculation:**
1. Form \(\mathbf{B}'\) (excluding reference bus 3):
   $$B_{11} = \frac{1}{0.1} + \frac{1}{0.2} = 15, \quad B_{22} = \frac{1}{0.1} + \frac{1}{0.2} = 15, \quad B_{12} = B_{21} = -\frac{1}{0.1} = -10$$
   $$\mathbf{B}' = \begin{bmatrix} 15 & -10 \\ -10 & 15 \end{bmatrix}, \quad \det(\mathbf{B}') = 225 - 100 = 125$$
   $$\mathbf{X} = \frac{1}{125}\begin{bmatrix} 15 & 10 \\ 10 & 15 \end{bmatrix} = \begin{bmatrix} 0.12 & 0.08 \\ 0.08 & 0.12 \end{bmatrix}\,\text{pu}$$
2. Base-case angles (scaled with \(P\) in MW, \(X\) in pu gives \(f\) directly in MW):
   $$\theta_1 = 0.12(150) + 0.08(-100) = 18 - 8 = 10.0, \qquad \theta_2 = 0.08(150) + 0.12(-100) = 12 - 12 = 0.0$$
   $$f_{12}^0 = \frac{10 - 0}{0.1} = 100\,\text{MW}, \quad f_{13}^0 = \frac{10 - 0}{0.2} = 50\,\text{MW}, \quad f_{23}^0 = \frac{0 - 0}{0.2} = 0\,\text{MW}$$
3. PTDFs for transfer \(1 \to 2\):
   $$\text{PTDF}_{12,1\to 2} = \frac{(0.12 - 0.08) - (0.08 - 0.12)}{0.1} = 0.80$$
   $$\text{PTDF}_{13,1\to 2} = \frac{0.12 - 0.08}{0.2} = 0.20, \qquad \text{PTDF}_{23,1\to 2} = \frac{0.08 - 0.12}{0.2} = -0.20$$
4. LODFs for outage of line 1–2:
   $$d_{13,12} = \frac{0.20}{1 - 0.80} = +1.00, \qquad d_{23,12} = \frac{-0.20}{1 - 0.80} = -1.00$$
5. Post-contingency flows:
   $$f_{13}^{\text{post}} = 50 + 1.00(100) = 150\,\text{MW}, \qquad f_{23}^{\text{post}} = 0 + (-1.00)(100) = -100\,\text{MW}$$

**Answer:** Post-contingency flows are \(f_{13} = 150\,\text{MW}\) (1 → 3) and \(f_{23} = -100\,\text{MW}\) (100 MW from 3 → 2), which matches radial KCL exactly.

---

### Practice Problems (with Final Answers)

1. A \(500\,\text{MW}\), \(50\,\text{Hz}\) single-area generator has \(R = 5\%\) and \(D = 1.5\%\) per \(1\%\) frequency change. Find the steady-state frequency drop for a \(50\,\text{MW}\) step load increase (no AGC).
   - **Answer:** \(\Delta f_{\text{ss}} = -0.2326\,\text{Hz}\) (\(f = 49.767\,\text{Hz}\)).
2. Two areas have \(\beta_1 = 600\,\text{MW/Hz}\) and \(\beta_2 = 400\,\text{MW/Hz}\). A load of \(80\,\text{MW}\) is suddenly dropped (\(\Delta P_{L2} = -80\,\text{MW}\)) in Area 2. Find \(\Delta f_{\text{ss}}\) and \(\Delta P_{12,\text{ss}}\).
   - **Answer:** \(\Delta f_{\text{ss}} = +0.08\,\text{Hz}\); \(\Delta P_{12,\text{ss}} = -48\,\text{MW}\) (48 MW from Area 2 to Area 1).
3. A thermal unit has \(F(P) = 400 + 8P + 0.005P^2\,\text{USD/h}\) with \(P^{\max} = 400\,\text{MW}\). Calculate its FLAPC.
   - **Answer:** \(11.00\,\text{USD/MWh}\).
4. A pumped-storage unit has \(\eta_{\text{rt}} = 0.75\) and peak marginal cost \(40\,\text{USD/MWh}\). What is the maximum off-peak marginal cost for economic pumping?
   - **Answer:** \(30.00\,\text{USD/MWh}\).
5. Area X (\(IC_X = 12 + 0.05 P_X\), load \(200\,\text{MW}\)) interconnects with Area Y (\(IC_Y = 20 + 0.05 P_Y\), load \(200\,\text{MW}\)). Find optimal interchange power and total pool savings.
   - **Answer:** \(P_{\text{int}} = 80\,\text{MW}\) (X → Y), \(\lambda^* = 26\,\text{USD/MWh}\), total savings = \(320\,\text{USD/h}\).
