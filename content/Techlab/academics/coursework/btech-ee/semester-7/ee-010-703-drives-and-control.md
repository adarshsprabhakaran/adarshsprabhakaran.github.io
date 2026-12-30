---
title: "EE 010 703 — Drives and Control"
linkTitle: "Drives and Control"
weight: 30
description: "MGU B.Tech EE (2010 Scheme) · Semester 7 · EE 010 703 — Drives and Control (3 credits)."
tags: ["B.Tech EE", "Semester 7", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 703`
- **Semester:** Semester 7
- **Category:** Core
- **Credits:** 3
- **Teaching Scheme:** 2 hours lecture and 2 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 70–71)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To understand the characteristics of important types of electrical machines used in
industry and the loads they drive, the speed control using solid state drives for energy
efficient operation and the power electronics converters and control schemes
required for realizing the drive systems.

---

### Module I — (15 hours)

Concept of Electric Drives –parts of electrical drives – dynamics of electric drive – torque
equation –Four quadrant operation of electric drives– loads with rotational and translational
motion – Steady state stability- components of load torques – nature and classification of load
torques – load equalization.
DC motor drive systems: Methods of speed control – single phase half wave controlled drive,
half and fully controlled bridge rectifier drives-continuous and discontinuous conduction –
speed torque characteristics-motoring and inverter modes of operation- commutation failure-
source side power factor

#### 1.1 Parts, Dynamics, Four-Quadrant Operation & Stability
A modern electric drive comprises **Source → Power Modulator (converter) → Electric Motor → Mechanical Load** governed by a **Control Unit** with current/speed **Sensing Unit**.
- **Fundamental Torque Equation:**
  $$T = T_L + J\frac{d\omega_m}{dt}$$
- **Equivalent Inertia** (referred to motor shaft at \(\omega_m\)): for rotational loads coupled via gear ratios \(n_i = \omega_i/\omega_m\), \(J_{\text{eq}} = J_m + \sum J_i n_i^2/\eta_i\); for translational mass \(M\) moving at velocity \(v\), \(J_{\text{eq}} = J_m + M(v/\omega_m)^2/\eta\).
- **Steady-State Stability Criterion:** At equilibrium \(T = T_L\), the drive returns to steady speed after perturbation \(\Delta\omega_m\) if and only if:
  $$\frac{dT_L}{d\omega_m} > \frac{dT}{d\omega_m}$$
- **Load Torques:** Active (gravitational hoist, springs) vs passive (friction, fan). Classified as constant (hoist), linear \(T_L \propto \omega\) (calender), quadratic \(T_L \propto \omega^2\) (centrifugal pump/fan), or hyperbolic \(T_L \propto 1/\omega\) (lathe/winder constant power).
- **Load Equalization:** Adding a flywheel of inertia \(J\) dampens peak motor current during pulsating loads (rolling mills, presses).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 700 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: 4-quadrant -->
  <text x="175" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Four-Quadrant Drive Operation (T&#8211;&#969;)</text>
  <line x1="35" y1="115" x2="315" y2="115" stroke="currentColor" stroke-width="1.8"/>
  <line x1="175" y1="32" x2="175" y2="198" stroke="currentColor" stroke-width="1.8"/>
  <text x="322" y="119" font-size="11" fill="currentColor">T</text>
  <text x="175" y="212" font-size="10.5" fill="currentColor" text-anchor="middle">Torque (+ / &#8722;)</text>
  <text x="183" y="42" font-size="11" fill="currentColor">+&#969;</text>
  <!-- Q1, Q2, Q3, Q4 boxes -->
  <rect x="190" y="42" width="115" height="62" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.2"/>
  <text x="247" y="64" font-size="11" fill="#10b981" font-weight="700" text-anchor="middle">Q1: Fwd Motoring</text>
  <text x="247" y="82" font-size="9.5" fill="currentColor" text-anchor="middle">+&#969;, +T (P &gt; 0)</text>
  <text x="247" y="96" font-size="8.5" fill="currentColor" text-anchor="middle">Hoist lifting</text>

  <rect x="45" y="42" width="115" height="62" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="102" y="64" font-size="11" fill="#3b82f6" font-weight="700" text-anchor="middle">Q2: Fwd Braking</text>
  <text x="102" y="82" font-size="9.5" fill="currentColor" text-anchor="middle">+&#969;, &#8722;T (P &lt; 0)</text>
  <text x="102" y="96" font-size="8.5" fill="currentColor" text-anchor="middle">Regenerating</text>

  <rect x="45" y="126" width="115" height="62" rx="6" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="102" y="148" font-size="11" fill="#f59e0b" font-weight="700" text-anchor="middle">Q3: Rev Motoring</text>
  <text x="102" y="166" font-size="9.5" fill="currentColor" text-anchor="middle">&#8722;&#969;, &#8722;T (P &gt; 0)</text>
  <text x="102" y="180" font-size="8.5" fill="currentColor" text-anchor="middle">Power lowering</text>

  <rect x="190" y="126" width="115" height="62" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.2"/>
  <text x="247" y="148" font-size="11" fill="#8b5cf6" font-weight="700" text-anchor="middle">Q4: Rev Braking</text>
  <text x="247" y="166" font-size="9.5" fill="currentColor" text-anchor="middle">&#8722;&#969;, +T (P &lt; 0)</text>
  <text x="247" y="180" font-size="8.5" fill="currentColor" text-anchor="middle">Heavy load lowering</text>

  <!-- Right: Steady-state stability -->
  <text x="530" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Steady-State Stability</text>
  <line x1="395" y1="185" x2="665" y2="185" stroke="currentColor" stroke-width="1.8"/>
  <line x1="395" y1="35" x2="395" y2="185" stroke="currentColor" stroke-width="1.8"/>
  <text x="670" y="189" font-size="10.5" fill="currentColor">T</text>
  <text x="385" y="42" font-size="10.5" fill="currentColor" text-anchor="end">&#969;</text>
  <!-- Motor curve T_m -->
  <path d="M 410 155 Q 520 110 640 50" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <text x="620" y="44" font-size="9.5" fill="#3b82f6">Motor T</text>
  <!-- Load curve T_L -->
  <path d="M 465 180 Q 520 115 620 95" fill="none" stroke="#ef4444" stroke-width="2.2"/>
  <text x="630" y="99" font-size="9.5" fill="#ef4444">Load T<tspan dy="2" font-size="7">L</tspan></text>
  <circle cx="517" cy="112" r="4.5" fill="#10b981"/>
  <text x="530" y="132" font-size="9.5" fill="#10b981" font-weight="600">Stable (dT<tspan dy="2" font-size="7">L</tspan>/d&#969; &gt; dT/d&#969;)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1: Four-quadrant torque&#8211;speed operation (left) and steady-state operating point stability criterion (right).</figcaption></figure>

#### 1.2 Single-Phase Controlled Rectifier DC Motor Drives
Speed of a separately excited DC motor is \(\omega_m = \frac{V_a - I_a R_a}{K\phi}\), controlled via armature voltage (below base speed, constant torque) or field weakening (above base speed, constant power).
- **1-phase half-wave:** High ripple, discontinuous current, rarely used except fractional-kW loads.
- **1-phase half-controlled (semi-converter):** 1-quadrant only (motoring): \(V_a = \frac{V_m}{\pi}(1 + \cos\alpha)\).
- **1-phase fully controlled bridge:** 2-quadrant (\(V_a\) positive for \(0^\circ < \alpha < 90^\circ\) **motoring**; negative for \(90^\circ < \alpha < 180^\circ\) **inverter/regenerative braking**, requiring reversed \(E_b\) or armature connections). Under continuous conduction:
  $$V_a = \frac{2V_m}{\pi}\cos\alpha, \qquad \text{Source PF} = \frac{2\sqrt{2}}{\pi}\cos\alpha$$
- **Discontinuous conduction:** Occurs at light loads when \(I_a\) falls to zero before the next firing pulse; raises average \(V_a\) and yields steeper no-load speed regulation.
- **Commutation failure:** In inverter mode, if \(\alpha\) exceeds \(\pi - \gamma_{\min}\) (insufficient turn-off margin \(\beta = \pi - \alpha\)), the outgoing thyristor fails to block, causing a DC-side short circuit.

#### Worked Problem 1.1 — 1-Phase Fully Controlled Rectifier DC Drive
**Problem:** A \(230\text{ V},\ 50\text{ Hz}\) single-phase fully controlled bridge feeds a separately excited DC motor with \(R_a = 1.5\ \Omega,\ K\phi = 1.2\text{ V/(rad/s)}\), drawing continuous current \(I_a = 15\text{ A}\). Find speed, torque, and source PF at \(\alpha = 45^\circ\). Also find the required speed for regenerative braking at \(\alpha = 135^\circ\) with the same \(I_a\).

- **Step 1 — Motoring (\(\alpha = 45^\circ\)):**
  $$V_m = 230\sqrt{2} = 325.27\text{ V}, \qquad V_a = \frac{2(325.27)}{\pi}\cos 45^\circ = 146.42\text{ V}$$
  $$E_b = 146.42 - 15(1.5) = 123.92\text{ V}, \qquad \omega_m = \frac{123.92}{1.2} = 103.27\text{ rad/s} \quad (986.1\text{ rpm})$$
  $$T_e = K\phi I_a = 1.2 \times 15 = 18.0\text{ N}\cdot\text{m}, \qquad \text{PF} = \frac{2\sqrt{2}}{\pi}\cos 45^\circ = 0.637$$
- **Step 2 — Inverter/Braking (\(\alpha = 135^\circ\)):**
  $$V_a = \frac{2(325.27)}{\pi}\cos 135^\circ = -146.42\text{ V}, \qquad E_b = -146.42 - 22.5 = -168.92\text{ V} \implies N = -1{,}344.2\text{ rpm}$$
- **Answer:** Motoring: \(986.1\text{ rpm},\ 18.0\text{ N}\cdot\text{m},\ \text{PF}=0.637\); Braking: \(-1{,}344.2\text{ rpm}\) (reversed \(E_b\) or armature).

---

### Module II — (10 hours)

3 Phase fully controlled and half controlled bridge rectifier drives-motoring and inverter
modes of operation. Dual converter fed DC motor drives. Chopper fed drives –single, two and
four quadrant operation- motoring and regenerative breaking.

#### 2.1 Three-Phase Rectifier & Dual-Converter Drives
- **3-phase semi-converter (1-quadrant):** \(V_a = \frac{3V_{m,L}}{2\pi}(1 + \cos\alpha)\).
- **3-phase fully controlled bridge (2-quadrant, continuous):**
  $$V_a = \frac{3V_{m,L}}{\pi}\cos\alpha = 1.35\,V_{LL}\cos\alpha, \qquad \text{Source PF} = \frac{3}{\pi}\cos\alpha$$
- **Dual Converter (4-quadrant):** Two anti-parallel 3-phase full bridges share the armature. **Non-circulating current mode** locks out the idle converter until \(I_a = 0\); **circulating current mode** satisfies \(\alpha_1 + \alpha_2 = 180^\circ\) with inter-group reactors for fast zero-crossing torque reversal.

#### 2.2 DC Chopper Drives (1-, 2-, and 4-Quadrant)
- **Type-A (1-quadrant buck):** \(V_a = D V_s\) (motoring).
- **Type-B (1-quadrant boost):** \(V_a = (1 - D_b) V_s\) (regenerative braking).
- **Type-C / Class-D (2-quadrant):** Motoring + regenerative braking (Q1–Q2).
- **Type-E (4-quadrant H-bridge):** Full bipolar voltage and current control (Q1–Q4).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 200" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Four-Quadrant (Type-E / H-Bridge) Chopper DC Motor Drive</text>
  <!-- DC Bus -->
  <line x1="120" y1="45" x2="540" y2="45" stroke="#ef4444" stroke-width="2.5"/>
  <line x1="120" y1="168" x2="540" y2="168" stroke="currentColor" stroke-width="2.5"/>
  <text x="90" y="110" font-size="11.5" fill="#ef4444" font-weight="700" text-anchor="middle">V<tspan dy="2" font-size="8">s</tspan></text>
  <line x1="120" y1="45" x2="120" y2="95" stroke="currentColor" stroke-width="1.8"/>
  <line x1="108" y1="95" x2="132" y2="95" stroke="currentColor" stroke-width="2.2"/>
  <line x1="113" y1="105" x2="127" y2="105" stroke="currentColor" stroke-width="2.2"/>
  <line x1="120" y1="105" x2="120" y2="168" stroke="currentColor" stroke-width="1.8"/>
  <!-- Left leg S1, S4 -->
  <rect x="215" y="60" width="46" height="32" rx="4" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="238" y="80" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">S<tspan dy="2" font-size="7">1</tspan>/D<tspan dy="2" font-size="7">1</tspan></text>
  <rect x="215" y="122" width="46" height="32" rx="4" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="238" y="142" font-size="10.5" fill="#f59e0b" font-weight="600" text-anchor="middle">S<tspan dy="2" font-size="7">4</tspan>/D<tspan dy="2" font-size="7">4</tspan></text>
  <line x1="238" y1="45" x2="238" y2="60" stroke="currentColor" stroke-width="1.6"/>
  <line x1="238" y1="92" x2="238" y2="122" stroke="currentColor" stroke-width="1.6"/>
  <line x1="238" y1="154" x2="238" y2="168" stroke="currentColor" stroke-width="1.6"/>
  <!-- Right leg S3, S2 -->
  <rect x="405" y="60" width="46" height="32" rx="4" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="428" y="80" font-size="10.5" fill="#f59e0b" font-weight="600" text-anchor="middle">S<tspan dy="2" font-size="7">3</tspan>/D<tspan dy="2" font-size="7">3</tspan></text>
  <rect x="405" y="122" width="46" height="32" rx="4" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="428" y="142" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">S<tspan dy="2" font-size="7">2</tspan>/D<tspan dy="2" font-size="7">2</tspan></text>
  <line x1="428" y1="45" x2="428" y2="60" stroke="currentColor" stroke-width="1.6"/>
  <line x1="428" y1="92" x2="428" y2="122" stroke="currentColor" stroke-width="1.6"/>
  <line x1="428" y1="154" x2="428" y2="168" stroke="currentColor" stroke-width="1.6"/>
  <!-- Motor Armature -->
  <line x1="238" y1="107" x2="305" y2="107" stroke="currentColor" stroke-width="2"/>
  <circle cx="333" cy="107" r="28" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2.2"/>
  <text x="333" y="111" font-size="11.5" fill="#10b981" font-weight="700" text-anchor="middle">M</text>
  <line x1="361" y1="107" x2="428" y2="107" stroke="currentColor" stroke-width="2"/>
  <text x="580" y="75" font-size="10" fill="#3b82f6">Q1: S<tspan dy="2" font-size="7">1</tspan>,S<tspan dy="2" font-size="7">2</tspan> (+V,+I)</text>
  <text x="580" y="96" font-size="10" fill="#10b981">Q2: D<tspan dy="2" font-size="7">1</tspan>,D<tspan dy="2" font-size="7">2</tspan> (+V,&#8722;I)</text>
  <text x="580" y="117" font-size="10" fill="#f59e0b">Q3: S<tspan dy="2" font-size="7">3</tspan>,S<tspan dy="2" font-size="7">4</tspan> (&#8722;V,&#8722;I)</text>
  <text x="580" y="138" font-size="10" fill="#8b5cf6">Q4: D<tspan dy="2" font-size="7">3</tspan>,D<tspan dy="2" font-size="7">4</tspan> (&#8722;V,+I)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2: Type-E four-quadrant H-bridge DC chopper drive topology and quadrant switching states.</figcaption></figure>

#### Worked Problem 2.1 — 3-Phase Bridge & Regenerative Chopper Drive
**Problem:** (a) A 3-phase full bridge (\(V_{LL}=400\text{ V}\)) drives a DC motor (\(R_a=0.5\ \Omega,\ K\phi=2.0\text{ V/(rad/s)}\)) at \(I_a=40\text{ A},\ \alpha=60^\circ\). Find speed and source PF. (b) A \(220\text{ V}\) chopper drives a DC motor (\(R_a=1\ \Omega,\ K\phi=1.5\text{ V/(rad/s)}\)) at \(I_a=20\text{ A},\ D=0.6\). Find motoring speed, and find braking duty \(D_b\) to regenerate \(20\text{ A}\) when \(E_b = 140\text{ V}\).

- **Part (a):** \(V_a = \frac{3(400\sqrt{2})}{\pi}\cos 60^\circ = 270.09\text{ V}\); \(E_b = 270.09 - 20 = 250.09\text{ V}\); \(N = \frac{250.09/2.0\times 60}{2\pi} = 1{,}194.1\text{ rpm}\); \(\text{PF} = \frac{3}{\pi}\cos 60^\circ = 0.477\).
- **Part (b):** \(V_a = 0.6(220) = 132\text{ V}\); \(E_b = 132 - 20 = 112\text{ V}\); \(N = \frac{112/1.5\times 60}{2\pi} = 713.0\text{ rpm}\). In regen: \((1-D_b)(220) = 140 - 20 = 120\text{ V} \implies D_b = 1 - \frac{120}{220} = 0.4545\).
- **Answer:** (a) \(1{,}194.1\text{ rpm},\ \text{PF}=0.477\); (b) \(713.0\text{ rpm},\ D_b = 0.4545\).

---

### Module III — (10 hours)

Speed Control of three phase Induction motors: Stator voltage control – principle –controller
configurations –speed reversal- operation and applications-VSI based induction motor drives
– V/f control- Constant torque and constant power operation.

#### 3.1 Stator Voltage Control
Since \(T \propto s V^2\), anti-parallel SCR AC voltage controllers vary stator voltage to control speed over a narrow range. Simple and inexpensive for **fan/pump loads** (\(T_L \propto \omega^2\)) and soft-starters, but poor efficiency at low speeds because rotor copper loss equals \(s P_{\text{ag}}\). Speed reversal is achieved by swapping two phases electronically via extra thyristor pairs.

#### 3.2 VSI Drives & Constant \(V/f\) Control
Because air-gap flux \(\Phi \propto \frac{V}{f}\), keeping \(V/f\) constant below base frequency \(f_b\) maintains **rated flux and constant maximum torque**. Below \(\approx 5\text{–}10\text{ Hz}\), a **stator voltage boost** compensates the stator \(I_1 R_1\) drop. Above \(f_b\), \(V\) stays clamped at \(V_{\text{rated}}\) while \(f\) rises (**field weakening**, constant power, \(T_{\max} \propto 1/f^2\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <line x1="65" y1="180" x2="625" y2="180" stroke="currentColor" stroke-width="1.8"/>
  <line x1="65" y1="30" x2="65" y2="180" stroke="currentColor" stroke-width="1.8"/>
  <line x1="365" y1="30" x2="365" y2="180" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity="0.5"/>
  <text x="365" y="198" font-size="10.5" fill="currentColor" text-anchor="middle">Base Speed &#969;<tspan dy="2" font-size="8">b</tspan> (f<tspan dy="2" font-size="8">b</tspan>)</text>
  <text x="215" y="25" font-size="11.5" fill="#3b82f6" font-weight="700" text-anchor="middle">Constant Torque (V/f = const)</text>
  <text x="495" y="25" font-size="11.5" fill="#ef4444" font-weight="700" text-anchor="middle">Constant Power (V = V<tspan dy="2" font-size="8">rated</tspan>)</text>
  <!-- Torque curve -->
  <path d="M 65 82 L 365 82 Q 460 112 610 140" fill="none" stroke="#3b82f6" stroke-width="2.5"/>
  <text x="150" y="73" font-size="10.5" fill="#3b82f6" font-weight="600">Torque T<tspan dy="2" font-size="8">rated</tspan></text>
  <!-- Power curve -->
  <path d="M 65 180 L 365 55 L 610 55" fill="none" stroke="#ef4444" stroke-width="2.5"/>
  <text x="515" y="48" font-size="10.5" fill="#ef4444" font-weight="600">Power P<tspan dy="2" font-size="8">rated</tspan></text>
  <!-- Flux curve -->
  <path d="M 65 112 L 365 112 Q 450 135 610 156" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="150" y="128" font-size="10" fill="#10b981">Air-gap Flux &#934;</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3: Torque, power, and air-gap flux envelopes of a VSI-fed induction motor under constant V/f and field-weakening control.</figcaption></figure>

#### Worked Problem 3.1 — Constant \(V/f\) Speed Control
**Problem:** A \(400\text{ V},\ 50\text{ Hz}\), 4-pole IM runs at rated \(1{,}440\text{ rpm}\). If operated at \(25\text{ Hz}\) under constant \(V/f\) carrying rated load torque, find the supply voltage, rotor speed, slip, and output power ratio.

- **Step 1 — Voltage & Rated Slip:**
  $$V = 400 \times \frac{25}{50} = 200\text{ V}, \qquad N_{s,\text{rated}} = 1{,}500\text{ rpm}, \qquad \Delta N = 1500 - 1440 = 60\text{ rpm}$$
- **Step 2 — Operation at \(25\text{ Hz}\) (approx. constant slip speed at constant torque):**
  $$N_{s,\text{new}} = \frac{120\times 25}{4} = 750\text{ rpm}, \qquad N_{\text{new}} = 750 - 60 = 690\text{ rpm}, \qquad s = \frac{60}{750} = 0.08\ (8\%)$$
  $$\frac{P_{\text{new}}}{P_{\text{rated}}} = \frac{690}{1440} = 0.479$$
- **Answer:** \(V = 200\text{ V},\ N = 690\text{ rpm},\ s = 8\%,\ P_{\text{new}} = 47.9\%\) of rated power.

---

### Module IV — (12 hours)

Slip speed control: Slip power recovery scheme – principle – Static Kramer's drive – Static
Scherbius' drive. CSI fed induction motor drives– operation under fixed frequency –
operation under variable frequency – Dynamic and Regenerative Braking of CSI and VSI fed
Drives. Basic principle of Vector control.

#### 4.1 Slip Power Recovery: Static Kramer & Static Scherbius
In a wound-rotor induction motor, air-gap power splits into mechanical power \((1-s)P_{\text{ag}}\) and slip power \(s P_{\text{ag}}\). Instead of wasting slip power as heat in rotor resistors, **slip power recovery** returns it to the AC supply:
- **Static Kramer Drive:** Diode bridge rectifies slip-frequency rotor power → DC link inductor → line-commutated thyristor inverter feeds power **only back to grid** (**sub-synchronous** speeds only).
  $$s = -a\,n\,\cos\alpha_i \quad (\text{with } 90^\circ < \alpha_i < 180^\circ)$$
- **Static Scherbius Drive:** Replaces the diode bridge with a dual converter or cycloconverter, enabling bidirectional slip power flow for **both sub-synchronous and super-synchronous** speed control.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="arr703k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <!-- Left: Static Kramer -->
  <text x="195" y="20" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">Static Kramer Slip-Power Recovery</text>
  <rect x="20" y="55" width="76" height="52" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="58" y="79" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">3-&#966; WRIM</text>
  <text x="58" y="95" font-size="9" fill="#3b82f6" text-anchor="middle">s&#183;P<tspan dy="2" font-size="7">ag</tspan></text>
  <rect x="130" y="60" width="66" height="42" rx="5" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="163" y="85" font-size="10" fill="#10b981" font-weight="600" text-anchor="middle">Diode Rect</text>
  <rect x="228" y="60" width="72" height="42" rx="5" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="264" y="85" font-size="10" fill="#f59e0b" font-weight="600" text-anchor="middle">SCR Inv &#945;<tspan dy="2" font-size="7">i</tspan></text>
  <rect x="322" y="60" width="44" height="42" rx="5" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="344" y="85" font-size="10" fill="#8b5cf6" font-weight="600" text-anchor="middle">Xfmr</text>
  <line x1="96" y1="81" x2="130" y2="81" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr703k)"/>
  <line x1="196" y1="81" x2="228" y2="81" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr703k)"/>
  <line x1="300" y1="81" x2="322" y2="81" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr703k)"/>
  <!-- Return to AC mains -->
  <path d="M 344 102 L 344 155 L 58 155 L 58 107" fill="none" stroke="#ef4444" stroke-width="1.8" marker-end="url(#arr703k)"/>
  <text x="200" y="148" font-size="9.5" fill="#ef4444" text-anchor="middle">Recovered Slip Power &#8594; AC Grid</text>
  <text x="195" y="185" font-size="10" fill="currentColor" text-anchor="middle">Sub-synchronous only (Scherbius uses dual conv.)</text>

  <!-- Divider -->
  <line x1="392" y1="18" x2="392" y2="192" stroke="currentColor" stroke-opacity="0.25" stroke-dasharray="4 4"/>

  <!-- Right: Vector Control (FOC) -->
  <text x="565" y="20" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">Basic Vector Control (FOC)</text>
  <rect x="415" y="52" width="76" height="36" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="453" y="74" font-size="10" fill="#3b82f6" font-weight="600" text-anchor="middle">i<tspan dy="2" font-size="7">ds</tspan>*, i<tspan dy="2" font-size="7">qs</tspan>*</text>
  <rect x="520" y="52" width="74" height="36" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
  <text x="557" y="74" font-size="10" fill="#10b981" font-weight="600" text-anchor="middle">dq &#8594; abc</text>
  <rect x="622" y="52" width="90" height="36" rx="4" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="667" y="74" font-size="10" fill="#f59e0b" font-weight="600" text-anchor="middle">PWM VSI + IM</text>
  <line x1="491" y1="70" x2="520" y2="70" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr703k)"/>
  <line x1="594" y1="70" x2="622" y2="70" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr703k)"/>
  <path d="M 667 88 L 667 135 L 453 135 L 453 88" fill="none" stroke="#8b5cf6" stroke-width="1.6" marker-end="url(#arr703k)"/>
  <text x="560" y="128" font-size="9.5" fill="#8b5cf6" text-anchor="middle">&#952;<tspan dy="2" font-size="7">e</tspan>, i<tspan dy="2" font-size="7">abc</tspan> Feedback (Clark/Park)</text>
  <text x="565" y="168" font-size="9.5" fill="currentColor" text-anchor="middle">Decouples Flux (i<tspan dy="2" font-size="7">ds</tspan>) &amp; Torque (i<tspan dy="2" font-size="7">qs</tspan>)</text>
  <text x="565" y="185" font-size="9.5" fill="currentColor" text-anchor="middle">DC-motor-like fast dynamic response</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4: Static Kramer slip-power recovery drive (left) and Field-Oriented / Vector Control conceptual block diagram (right).</figcaption></figure>

#### 4.2 CSI Drives, Braking & Vector Control Principle
- **CSI (Current Source Inverter) Drives:** Large DC-link inductor creates stiff current pulses (quasi-square waves). Inherently short-circuit proof and capable of **natural regenerative braking** by reversing DC-link voltage polarity (no anti-parallel converter needed!). Disadvantage: torque pulsations at low speed, larger size.
- **Dynamic vs Regenerative Braking:** In **VSI drives**, DC-link voltage rises during regeneration unless a braking chopper dumps power into a resistor (dynamic braking) or an active front-end feeds power back to the grid.
- **Vector Control (Field-Oriented Control, FOC):** Transforms 3-phase stator currents into a synchronously rotating \(d\text{-}q\) reference frame aligned with rotor flux \(\psi_r\). Then \(i_{ds}\) controls flux independently (like DC field current \(I_f\)) and \(i_{qs}\) controls torque independently (like DC armature current \(I_a\)):
  $$T_e = \frac{3}{2}\frac{P}{2}\frac{L_m}{L_r}\,\psi_r\,i_{qs}$$

#### Worked Problem 4.1 — Static Kramer Drive Speed & Slip Power
**Problem:** A \(400\text{ V},\ 50\text{ Hz}\), 6-pole wound-rotor IM has stator-to-rotor turns ratio \(a = 2.0\). It feeds a Static Kramer drive with feedback transformer ratio \(n = 0.5\) (step-down to \(200\text{ V}\)) and inverter firing angle \(\alpha_i = 120^\circ\). Find rotor speed, and for \(P_{\text{ag}} = 50\text{ kW}\), find recovered slip power and mechanical power.

- **Step 1 — Slip & Speed:**
  $$s = -a n \cos\alpha_i = -(2.0)(0.5)\cos 120^\circ = 0.500$$
  $$N_s = \frac{120\times 50}{6} = 1{,}000\text{ rpm}, \qquad N = 1000(1 - 0.5) = 500\text{ rpm}$$
- **Step 2 — Power Split:** \(P_{\text{slip}} = 0.5 \times 50 = 25.0\text{ kW}\) (recovered); \(P_{\text{mech}} = 25.0\text{ kW}\).
- **Answer:** \(N = 500\text{ rpm},\ P_{\text{slip}} = 25.0\text{ kW},\ P_{\text{mech}} = 25.0\text{ kW}\).

---

### Module V — (13 hours)

Speed control of synchronous motors : Adjustable frequency operation of synchronous motors
– principles of synchronous motor control – Voltage Source Inverter Drive with open loop
control – self controlled synchronous motor drive using load commutated thyristor inverter.
Electric Traction: Important features of traction drives-Conventional DC and AC traction drives
– DC & AC traction using PWM VSI SCIM drives

#### 5.1 Adjustable-Frequency & Self-Controlled Synchronous Motor Drives
- **Open-loop VSI control:** Frequency ramped smoothly with \(V/f\) constant; susceptible to hunting/loss of synchronism on sudden load steps.
- **Self-controlled (LCI — Load Commutated Inverter) drive:** Rotor position sensor (or terminal voltage sensing) generates inverter firing pulses locked to rotor angle—making it behave like a **brushless DC motor** with zero pull-out! When the synchronous motor is **over-excited** (leading PF), its induced back-EMF naturally commutates the thyristors in the machine-side inverter (no forced commutation hardware needed), ideal for multi-MW compressor/mill drives.

#### 5.2 Electric Traction Drives & Speed–Time Curve
Required traction features: high starting torque, wide speed range, robust overload capacity, frequent start–stop regenerative braking, and high power-to-weight ratio.
- **Conventional DC traction:** DC series motors with series–parallel resistor starting (\(1.5\text{–}3\text{ kV}\) DC).
- **Conventional AC traction:** \(25\text{ kV},\ 50\text{ Hz}\) single-phase OHE → tap-changer transformer → diode rectifier → DC traction motors.
- **Modern PWM VSI SCIM traction:** Single-phase transformer → four-quadrant active PWM front-end (unity PF!) → DC link → 3-phase IGBT PWM VSI driving rugged **squirrel-cage induction motors** (low maintenance, smooth regenerative braking).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <line x1="60" y1="165" x2="625" y2="165" stroke="currentColor" stroke-width="1.8"/>
  <line x1="60" y1="30" x2="60" y2="165" stroke="currentColor" stroke-width="1.8"/>
  <text x="632" y="169" font-size="11" fill="currentColor">t</text>
  <text x="48" y="38" font-size="11" fill="currentColor" text-anchor="end">v</text>
  <!-- Trapezoidal profile -->
  <polygon points="60,165 210,55 470,55 590,165" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2.4"/>
  <!-- Vertical guides -->
  <line x1="210" y1="55" x2="210" y2="165" stroke="currentColor" stroke-dasharray="4 3" stroke-opacity="0.5"/>
  <line x1="470" y1="55" x2="470" y2="165" stroke="currentColor" stroke-dasharray="4 3" stroke-opacity="0.5"/>
  <text x="135" y="182" font-size="10.5" fill="#10b981" text-anchor="middle">t<tspan dy="2" font-size="8">1</tspan> (Accel &#945;)</text>
  <text x="340" y="182" font-size="10.5" fill="#3b82f6" text-anchor="middle">t<tspan dy="2" font-size="8">2</tspan> (Free-run V<tspan dy="2" font-size="8">m</tspan>)</text>
  <text x="530" y="182" font-size="10.5" fill="#ef4444" text-anchor="middle">t<tspan dy="2" font-size="8">3</tspan> (Braking &#946;)</text>
  <text x="340" y="45" font-size="11" fill="#3b82f6" font-weight="600" text-anchor="middle">Crest Speed V<tspan dy="2" font-size="8">m</tspan></text>
  <text x="340" y="122" font-size="10.5" fill="currentColor" text-anchor="middle">Area = Total Distance D = V<tspan dy="2" font-size="8">m</tspan>T &#8722; K&#183;V<tspan dy="2" font-size="8">m</tspan><tspan dy="-4" font-size="7">2</tspan></text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5: Trapezoidal speed&#8211;time curve for electric traction analysis (acceleration, free running, and braking phases).</figcaption></figure>

#### Worked Problem 5.1 — Trapezoidal Traction Speed–Time Curve
**Problem:** A train runs \(D = 1.5\text{ km}\) between stops in \(T = 90\text{ s}\) with acceleration \(\alpha = 0.8\text{ m/s}^2\) and braking retardation \(\beta = 1.2\text{ m/s}^2\). Find crest speed \(V_m\), phase durations \(t_1, t_2, t_3\), and average speed.

- **Step 1 — Quadratic for \(V_m\):**
  $$K = \frac{1}{2}\!\left(\frac{1}{\alpha} + \frac{1}{\beta}\right) = \frac{1}{2}(1.25 + 0.8333) = 1.0417\text{ s}^2/\text{m}$$
  $$K V_m^2 - T V_m + D = 0 \implies 1.0417\,V_m^2 - 90\,V_m + 1500 = 0$$
  $$V_m = \frac{90 - \sqrt{90^2 - 4(1.0417)(1500)}}{2(1.0417)} = 22.55\text{ m/s} \quad (81.20\text{ km/h})$$
- **Step 2 — Times & Average Speed:**
  $$t_1 = \frac{22.55}{0.8} = 28.19\text{ s}, \quad t_3 = \frac{22.55}{1.2} = 18.80\text{ s}, \quad t_2 = 90 - 28.19 - 18.80 = 43.01\text{ s}$$
  $$V_{\text{avg}} = \frac{1500}{90}\times 3.6 = 60.00\text{ km/h}$$
- **Answer:** \(V_m = 81.20\text{ km/h},\ t_1 = 28.19\text{ s},\ t_2 = 43.01\text{ s},\ t_3 = 18.80\text{ s},\ V_{\text{avg}} = 60.0\text{ km/h}\).

---

## Practice Problems

1. A motor drives a load with \(T = 100 - 0.5\omega\) and \(T_L = 40 + 0.1\omega\). Find the steady-state speed and check stability. *(Ans: \(\omega = 100\text{ rad/s}\); stable since \(0.1 > -0.5\))*
2. A 1-phase semi-converter (\(230\text{ V}\)) supplies a DC motor at \(\alpha = 60^\circ\). Compute average armature voltage \(V_a\) (continuous conduction). *(Ans: \(V_a = 155.3\text{ V}\))*
3. State why a Load Commutated Inverter (LCI) requires an over-excited synchronous motor. *(Ans: To supply leading reactive current so machine back-EMF naturally reverse-biases outgoing thyristors)*
4. A 4-pole IM runs at \(50\text{ Hz},\ 400\text{ V}\). If run at \(70\text{ Hz}\) under constant voltage, by what factor does its peak breakdown torque change (ignoring \(R_1\))? *(Ans: \((50/70)^2 = 0.51\times\) rated \(T_{\max}\))*

## Text Books

1. G.K Dubey, Power Semiconductor controlled Drives, Prentice hall, 1989
2. Mohammad A and E.L Sharkawi, Fundamentals of Electric Drives, Thomson Learning- 2005

## References

1. G.K. Dubey, Fundamentals of Electrical Drives, Narosa Publishing House, New Delhi, 2005.
2. R.Krishnan, Electric Motor Drives – Modeling, Analysis and Control, Prentice-Hall of India 2003.
3. W. Leonhard, Control of Electrical drives, Springer-Verlag, 2005
4. P.C. Sen, Thyristor DC Drives, Wiley-Interscience Publication 1984
5. Joseph Vithayathil, Power Electronics-Principles and applications, TMH, 2010
6. B. K. Bose, Modern Power Electronics and A.C. Drives, PHI, 2002.

## Notes & Resources

- Compare continuous vs discontinuous conduction boundaries carefully during rectifier drive problem solving.
