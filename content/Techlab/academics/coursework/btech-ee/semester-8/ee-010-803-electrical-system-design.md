---
title: "EE 010 803 — Electrical System Design"
linkTitle: "Electrical System Design"
weight: 30
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 803 — Electrical System Design (4 credits)."
tags: ["B.Tech EE", "Semester 8", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 803`
- **Semester:** Semester 8
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 3 hours Lecture and 2 hours Tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 97–98)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- Design of Electrical machines and transformers for the given specifications
- To impart sound knowledge in the design and estimation of electrical installations.

### Module I — (18 Hours)

Design of D.C Machines:
Magnetic system- Carter's coefficient – real and apparent flux density. Design specifications
– output equation – output Coefficient – specific loadings – choice of speed and number of
poles – calculation of D and L – Armature design – choice of type of winding – number of
slots –number of conductors per slot – current density – cross sectional area – slot insulation
– length of air gap – field winding design – field ampere turns – excitation voltage per coil –
conductor cross section – height of pole.

### Module II — (16 Hours)

Transformers: Design – single phase and three phase – output equation – specific magnetic
loading – core design – single, stepped core - windings – number of turns – current density –
area of cross section of conductors – types of coils – insulation – window area – window
space factor – overall dimensions-heating, cooling and temperature rise calculation –
continuous, short time and intermittent rating– design of cooling tank with tubes – design of
small transformers like 230V/6-0-6V.

### Module III — (11 Hours)

Design of Synchronous Machines: Specific loading – output equation – output coefficient –
main dimensions – types of winding – design of field system – turbo alternator – main
dimensions – stator design – rotor design – damper winding design – comparison of water
wheel and turbo alternators.
Design of three phase Induction motors: output equation – output coefficient –main
dimensions – rotor bar currents.

### Module IV — (15 Hours)

General awareness on standards of Bureau of Indian Standards (BIS) with special reference to
(1) Code of Practice for Medium Voltage Installations I.S .732, (2) Code of Practice for
Earthing I.S.3043, National Electrical Code, Bureau of Energy Efficiency (BEE) and its
labelling. Electrical wiring layout of a small residential building and preparation of schedule
of quantity of materials, Preparation of basic electrical schemes and layout drawings of a
high-rise building , Commercial building with rising main distribution to upper floors, Basic
design and layout of cinema theatres, Basic illumination design of a small seminar hall with
fluorescent lamps

### Module V — (15 Hours)

Selection of transformer and standby generator for High Tension consumers having one large
capacity motor and many small motors. Basic design and preparation of single line diagram
and layout drawings of an HT industrial consumer with a) outdoor and b) indoor 11kV
substation. Layout and estimation of over head and under ground power distribution system.
Design of earthing system for an HT consumer, Dimensions and drawings of typical earth
electrodes (1)Pipe Earthing, (2)Plate Earthing. Touch, Step and Transfer potentials at EHT
Sub-Stations, Earth-mat, installations of special equipment like X-Ray, Neon-Sign.

Internal Continuous Assessment (Maximum Marks-50)
60% - Tests (minimum 2)
20% - Assignments (minimum 2) such as home work, problem solving, group discussions, quiz,
literature survey, seminar, term-project, software exercises, etc.
20% - Regularity in the class

## Text Books

1. Electrical Machine Design- A. K. Sawhney & A. Chakrabarthi.Dhanapat Rai &Sons
2. Electrical Design Estimating and costing.- Raina & Bhatacharya, Wiley Eastern Limited,
New Delhi,
3. Electrical system Design: M K Giridharan ,I K International Publishing House Pvt.Ltd,
Bangalore.

## References

1.Design &Testing of electrical machines: Deshpande, Wheeler Publishing
2.Design of Electrical Machines: V N Mittle

Note: Relevant codes/ Data Sheets may be permitted for examinations

## Notes & Resources

---

## Module I: Design of D.C. Machines

### 1.1 Magnetic System, Carter's Coefficient & Real vs Apparent Flux Density

Slotting the armature periphery reduces the effective air-gap area and concentrates flux beneath the teeth, increasing effective reluctance. **Carter's gap contraction factor** \(k_g\) accounts for this without altering physical gap length \(l_g\):

$$k_g = \frac{y_s}{y_s - k_c w_o}, \qquad k_c = \frac{1}{1 + \frac{5 l_g}{w_o}} \quad (\text{approximate})$$
where \(y_s\) = slot pitch, \(w_o\) = slot opening width, and \(l_{ge} = k_g l_g\) is the effective air-gap length. (For open slots with both stator/armature slotted or ventilating ducts, total \(k_g = k_{gs} k_{gd}\).)

**Real vs Apparent Flux Density in Armature Teeth:** At high tooth saturation (\(B_t > 1.8\text{ T}\)), part of the tooth flux bypasses into parallel non-magnetic air paths (slot + insulation + ducts). Letting \(k_s = \frac{A_{\text{slot}}+A_{\text{duct}}}{A_{\text{iron}}}\) (specifically ratio of total slot pitch area to net iron area, \(K_s = \frac{y_s L}{w_t L_i}\)):
$$B_{\text{app}} = B_{\text{real}} + \mu_0 H (K_s - 1) \implies B_{\text{real}} = B_{\text{app}} - 4\pi \times 10^{-7} \text{at}_t (K_s - 1)$$
where \(\text{at}_t\) is tooth ampere-turns per meter (solved iteratively from the B-H curve).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 800 245" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Panel A: Slot pitch & Carter's fringing -->
  <text x="200" y="22" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(a) Slotted Armature Air Gap &amp; Carter's Fringing</text>
  <!-- Pole face -->
  <rect x="40" y="42" width="320" height="30" rx="3" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="200" y="61" fill="#3b82f6" font-size="11" font-weight="bold" text-anchor="middle">Main Field Pole Shoe (N)</text>
  <!-- Slotted armature -->
  <path d="M 40 120 L 105 120 L 105 190 L 165 190 L 165 120 L 235 120 L 235 190 L 295 190 L 295 120 L 360 120 L 360 208 L 40 208 Z" fill="rgba(148,163,184,0.18)" stroke="currentColor" stroke-width="1.8"/>
  <text x="72" y="160" fill="currentColor" font-size="10" text-anchor="middle">Tooth</text>
  <text x="200" y="160" fill="currentColor" font-size="10" text-anchor="middle">Tooth (w_t)</text>
  <text x="135" y="176" fill="#ef4444" font-size="9.5" text-anchor="middle">Slot (w_o)</text>
  <text x="265" y="176" fill="#ef4444" font-size="9.5" text-anchor="middle">Slot (w_o)</text>
  <!-- Flux lines with fringing -->
  <line x1="72" y1="72" x2="72" y2="120" stroke="#10b981" stroke-width="1.5"/>
  <line x1="92" y1="72" x2="92" y2="120" stroke="#10b981" stroke-width="1.5"/>
  <path d="M 112 72 Q 112 96 105 120" fill="none" stroke="#f59e0b" stroke-width="1.5"/>
  <path d="M 158 72 Q 158 96 165 120" fill="none" stroke="#f59e0b" stroke-width="1.5"/>
  <line x1="185" y1="72" x2="185" y2="120" stroke="#10b981" stroke-width="1.5"/>
  <line x1="215" y1="72" x2="215" y2="120" stroke="#10b981" stroke-width="1.5"/>
  <path d="M 242 72 Q 242 96 235 120" fill="none" stroke="#f59e0b" stroke-width="1.5"/>
  <path d="M 288 72 Q 288 96 295 120" fill="none" stroke="#f59e0b" stroke-width="1.5"/>
  <line x1="315" y1="72" x2="315" y2="120" stroke="#10b981" stroke-width="1.5"/>
  <line x1="340" y1="72" x2="340" y2="120" stroke="#10b981" stroke-width="1.5"/>
  <!-- Dimensions -->
  <line x1="105" y1="222" x2="235" y2="222" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="170" y="236" fill="#3b82f6" font-size="10" text-anchor="middle">y_s = w_t + w_o (slot pitch)</text>
  <line x1="372" y1="72" x2="372" y2="120" stroke="#ef4444" stroke-width="1.5"/>
  <text x="378" y="100" fill="#ef4444" font-size="9.5">l_g</text>

  <line x1="415" y1="12" x2="415" y2="238" stroke="currentColor" opacity="0.22" stroke-dasharray="4 4"/>

  <!-- Panel B: DC Machine Main Dimensions Cross-Section -->
  <text x="612" y="22" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(b) D.C. Machine Main Dimensions (4-Pole)</text>
  <!-- Yoke -->
  <circle cx="612" cy="134" r="96" fill="none" stroke="currentColor" stroke-width="8" opacity="0.7"/>
  <!-- 4 Poles -->
  <rect x="592" y="46" width="40" height="32" rx="3" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="592" y="190" width="40" height="32" rx="3" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="524" y="114" width="32" height="40" rx="3" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="668" y="114" width="32" height="40" rx="3" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="1.5"/>
  <text x="612" y="66" fill="#3b82f6" font-size="10" font-weight="bold" text-anchor="middle">N</text>
  <text x="612" y="210" fill="#3b82f6" font-size="10" font-weight="bold" text-anchor="middle">N</text>
  <text x="540" y="138" fill="#ef4444" font-size="10" font-weight="bold" text-anchor="middle">S</text>
  <text x="684" y="138" fill="#ef4444" font-size="10" font-weight="bold" text-anchor="middle">S</text>
  <!-- Armature core -->
  <circle cx="612" cy="134" r="49" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/>
  <circle cx="612" cy="134" r="14" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <!-- Diameter D arrow -->
  <line x1="563" y1="134" x2="661" y2="134" stroke="#8b5cf6" stroke-width="1.8" stroke-dasharray="4 2"/>
  <text x="612" y="112" fill="#8b5cf6" font-size="10.5" font-weight="bold" text-anchor="middle">D (bore)</text>
  <!-- h_p label -->
  <text x="722" y="68" fill="currentColor" font-size="9.5">Yoke (t_y)</text>
  <text x="722" y="96" fill="#3b82f6" font-size="9.5">Pole ht (h_p)</text>
  <text x="722" y="176" fill="#10b981" font-size="9.5">Core len (L)</text>
  <text x="722" y="190" fill="#10b981" font-size="9">(axial)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1: (a) Flux fringing across a slotted armature tooth pitch for Carter's coefficient calculation; (b) 4-pole DC machine cross-section showing armature diameter D, pole height h_p, and yoke.</figcaption>
</figure>

### 1.2 Output Equation, Specific Loadings & Separation of \(D\) and \(L\)

The armature power developed is \(P_a = E I_a \times 10^{-3}\text{ (kW)}\). Substituting \(E = \frac{\Phi Z n p}{a}\) and specific loadings:
- **Specific magnetic loading:** \(B_{av} = \frac{p \Phi}{\pi D L}\) (typical \(0.45\text{–}0.75\text{ T}\))
- **Specific electric loading:** \(ac = \frac{I_z Z}{\pi D}\) (typical \(15{,}000\text{–}50{,}000\text{ A/m}\))

$$P_a = C_0 D^2 L n, \qquad C_0 = \pi^2 B_{av}\,ac \times 10^{-3} \;\left(\frac{\text{kW}}{\text{m}^3\cdot\text{rps}}\right)$$
where \(n = N/60\) is speed in rps.

- **Choice of Poles \(p\):** Governed by (i) frequency of flux reversals \(f = \frac{pN}{120} \in [25, 50]\text{ Hz}\), (ii) current per parallel path \(I_a/a \le 200\text{ A}\) per brush arm, (iii) pole pitch \(\tau = \frac{\pi D}{p} \approx 0.35\text{–}0.55\text{ m}\). Always pick the smallest even \(p\) meeting limits.
- **Separation of \(D\) and \(L\):** Choose \(L/\tau \approx 0.6\text{–}1.0\) (square pole shoe ratio \(L/(\psi\tau) \approx 0.9\text{–}1.1\) minimizes field copper, where pole arc/pole pitch \(\psi \approx 0.66\text{–}0.72\)). Check peripheral velocity \(v = \pi D n \le 30\text{ m/s}\) (up to \(50\text{ m/s}\) with fans).

### 1.3 Armature Winding, Air Gap & Field Winding Design

- **Winding Type:** **Lap** (\(a = p\), high current / low voltage) or **Wave** (\(a = 2\), low current / high voltage). Current density \(J_a \approx 5\text{–}7\text{ A/mm}^2\); conductor area \(a_z = I_z / J_a\).
- **Slots:** Choose slot pitch \(y_s \approx 2.5\text{–}3.5\text{ cm}\); avoid integer multiples of \(p\) only if tooth pulsation matters; total conductors \(Z = \frac{a E}{p \Phi n}\) rounded to exact slot multiple (with dummy coil if wave winding requires). Verify **tooth flux density at 1/3 height** \(B_{t,1/3} \le 2.1\text{–}2.2\text{ T}\).
- **Air-Gap Length:** Determined by limiting armature reaction distortion (\(AT_g / AT_a \approx 0.6\text{–}1.0\)):
  $$l_g \approx \frac{AT_g}{800{,}000\,B_g\,k_g}$$
- **Shunt Field Winding Design:** Allow \(15\%\text{–}20\%\) voltage drop across field regulator: \(V_f = \frac{0.80\text{ to }0.85\,V}{p}\) per coil.
  - Conductor area: \(a_f = \dfrac{\rho L_{mt} AT_f}{V_f}\) (using hot copper \(\rho \approx 0.021\;\Omega\cdot\text{mm}^2/\text{m}\) at \(75^\circ\text{C}\)).
  - **Height of pole \(h_p\):** From allowable coil temperature rise \(\theta_m\) and cooling coefficient \(q_f\) (typically \(700\text{–}900\text{ W/m}^2\) total outer+inner surface): \(h_f = \dfrac{I_f^2 R_f}{2 q_f (L_b + W_b + 2 d_f)}\), plus shoe height \(\approx 10\text{–}15\%\) and clearance.

---

### Worked Numericals — Module I

#### Numerical 1.1: Main Dimensions & Armature Design of a DC Generator
Find \(D, L, p\), flux per pole, and number of armature conductors for a \(250\text{ kW}, 500\text{ V}, 4\text{-pole}, 600\text{ rpm}\) lap-wound DC shunt generator. Assume \(B_{av} = 0.6\text{ T}\), \(ac = 30{,}000\text{ A/m}\), \(\psi = 0.68\), and square pole shoe (\(L = \psi \tau\)).

**Solution:**
1. **Speed & Output Coefficient:**
   - \(n = 600/60 = 10\text{ rps}\); \(C_0 = \pi^2 (0.6)(30000) \times 10^{-3} = 177.65\text{ kW/m}^3\cdot\text{rps}\).
   - \(D^2 L = \frac{P_a}{C_0 n} = \frac{250}{177.65 \times 10} = 0.1407\text{ m}^3\).
2. **Separation of \(D\) and \(L\):**
   - \(L = \psi \tau = 0.68 \times \frac{\pi D}{4} = 0.5341 D\).
   - \(0.5341 D^3 = 0.1407 \implies D^3 = 0.2634 \implies \mathbf{D = 0.641\text{ m}}\) (say \(0.64\text{ m}\)).
   - \(\mathbf{L = 0.5341 \times 0.641 = 0.342\text{ m}}\) (say \(0.345\text{ m}\)).
   - Check peripheral speed: \(v = \pi(0.64)(10) = 20.1\text{ m/s} < 30\text{ m/s}\) (OK).
3. **Flux per pole & Conductors** (lap \(a = p = 4\), neglect \(I_f\) so \(I_a = 250{,}000/500 = 500\text{ A}\)):
   - \(\Phi = \frac{B_{av}\pi D L}{p} = \frac{0.6 \times \pi \times 0.64 \times 0.345}{4} = \mathbf{0.1041\text{ Wb}}\).
   - \(Z = \frac{E a}{p \Phi n} = \frac{500 \times 4}{4 \times 0.1041 \times 10} = \mathbf{480\text{ conductors}}\) (e.g., 60 slots × 8 conductors/slot, slot pitch \(y_s = \frac{\pi \times 64}{60} = 3.35\text{ cm}\)).

#### Numerical 1.2: Carter's Coefficient & Shunt Field Conductor Area
A DC machine has slot pitch \(y_s = 30\text{ mm}\), slot opening \(w_o = 12\text{ mm}\), physical air gap \(l_g = 4\text{ mm}\), and Carter's coefficient \(k_c = 0.38\). Find the effective gap length. Also calculate the field copper area if each of 4 poles requires \(AT_f = 6000\text{ AT}\), mean turn length \(L_{mt} = 1.4\text{ m}\), supply \(V = 220\text{ V}\) (15% regulator drop), and \(\rho = 0.021\;\Omega\cdot\text{mm}^2/\text{m}\).

**Solution:**
1. **Carter's Gap Contraction Factor:**
   $$k_g = \frac{y_s}{y_s - k_c w_o} = \frac{30}{30 - 0.38 \times 12} = \frac{30}{25.44} = \mathbf{1.179}$$
   $$l_{ge} = k_g l_g = 1.179 \times 4 = \mathbf{4.72\text{ mm}}$$
2. **Shunt Field Conductor Area:**
   - Voltage per coil: \(V_f = \frac{0.85 \times 220}{4} = 46.75\text{ V}\).
   - Copper cross-section:
     $$a_f = \frac{\rho L_{mt} AT_f}{V_f} = \frac{0.021 \times 1.4 \times 6000}{46.75} = \mathbf{3.77\text{ mm}^2}$$

---

## Module II: Design of Transformers

### 2.1 Output Equation & Core Design (Single-Phase & Three-Phase)

With EMF per turn \(E_t = 4.44 f \Phi_m = 4.44 f B_m A_i\) and total copper area in window \(A_c = K_w A_w\):
- **Single-phase (2-window or core):** \(Q = 2.22 f B_m \delta K_w A_w A_i \times 10^{-3}\text{ (kVA)}\)
- **Three-phase (core type, 2 windings per limb):** \(Q = 3.33 f B_m \delta K_w A_w A_i \times 10^{-3}\text{ (kVA)}\)
  *(Here \(B_m \approx 1.55\text{–}1.75\text{ T}\) for CRGO steel, \(\delta \approx 2.2\text{–}3.2\text{ A/mm}^2\), and empirical window space factor \(K_w \approx \frac{10}{30 + \text{kV}}\) for distribution / \(\frac{12}{30 + \text{kV}}\) for small ratings.)*

**EMF per Turn:** \(E_t = K\sqrt{Q}\) (where \(K \approx 0.45\) for 3-phase core-type distribution, \(0.60\text{–}0.70\) for 3-phase power, \(0.75\text{–}0.85\) for 1-phase core).

**Stepped Cores** (maximizes net iron area \(A_i = K_s d^2\) inside a circular coil of circumscribing diameter \(d\), stacking factor \(K_i \approx 0.90\)):
- Square (1-step): \(K_s = 0.45\)
- Cruciform (2-step): \(K_s = 0.56\)
- 3-step: \(K_s = 0.60\)
- 4-step: \(K_s = 0.62\)

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 800 245" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Panel A: 3-Stepped Core Cross-section -->
  <text x="155" y="22" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(a) 3-Stepped Cruciform Core (K_s=0.60)</text>
  <circle cx="155" cy="126" r="76" fill="none" stroke="#3b82f6" stroke-width="1.6" stroke-dasharray="5 3"/>
  <!-- 3 steps symmetric -->
  <rect x="131" y="54" width="48" height="144" fill="rgba(148,163,184,0.22)" stroke="currentColor" stroke-width="1.4"/>
  <rect x="103" y="76" width="104" height="100" fill="rgba(148,163,184,0.22)" stroke="currentColor" stroke-width="1.4"/>
  <rect x="83" y="102" width="144" height="48" fill="rgba(148,163,184,0.22)" stroke="currentColor" stroke-width="1.4"/>
  <line x1="80" y1="126" x2="230" y2="126" stroke="#ef4444" stroke-dasharray="3 2"/>
  <text x="155" y="120" fill="#ef4444" font-size="10" font-weight="bold" text-anchor="middle">d (circum. dia.)</text>
  <text x="155" y="225" fill="currentColor" font-size="9.5" text-anchor="middle">A_i = 0.60 d² (includes K_i = 0.9)</text>

  <line x1="295" y1="12" x2="295" y2="236" stroke="currentColor" opacity="0.22" stroke-dasharray="4 4"/>

  <!-- Panel B: 3-Phase Core-Type Overall Dimensions -->
  <text x="495" y="22" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(b) 3-Phase Core &amp; Window Dimensions</text>
  <!-- Top & bottom yokes + 3 limbs -->
  <path d="M 355 56 L 635 56 L 635 84 L 598 84 L 598 174 L 635 174 L 635 202 L 355 202 L 355 174 L 392 174 L 392 84 L 355 84 Z" fill="rgba(148,163,184,0.18)" stroke="currentColor" stroke-width="1.6"/>
  <!-- 2 windows -->
  <rect x="392" y="84" width="84" height="90" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" stroke-dasharray="3 2"/>
  <rect x="514" y="84" width="84" height="90" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" stroke-dasharray="3 2"/>
  <!-- Middle limb fills -->
  <rect x="476" y="84" width="38" height="90" fill="rgba(148,163,184,0.18)" stroke="currentColor" stroke-width="1.6"/>
  <!-- Dimensions -->
  <text x="434" y="128" fill="#3b82f6" font-size="10" text-anchor="middle" font-weight="bold">W_w</text>
  <text x="434" y="142" fill="#3b82f6" font-size="9" text-anchor="middle">H_w</text>
  <line x1="373" y1="216" x2="495" y2="216" stroke="#10b981" stroke-width="1.6"/>
  <text x="434" y="230" fill="#10b981" font-size="9.5" text-anchor="middle">D = W_w + d</text>
  <line x1="652" y1="56" x2="652" y2="202" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="660" y="133" fill="#f59e0b" font-size="9.5">H</text>
  <text x="495" y="45" fill="currentColor" font-size="9.5" text-anchor="middle">W = 2D + a (outer width)</text>

  <line x1="680" y1="12" x2="680" y2="236" stroke="currentColor" opacity="0.22" stroke-dasharray="4 4"/>

  <!-- Panel C: Tank Cooling Tubes Plan -->
  <text x="740" y="22" fill="currentColor" font-size="11" font-weight="bold" text-anchor="middle">(c) Tube Tank</text>
  <rect x="704" y="64" width="72" height="128" rx="6" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.8"/>
  <!-- Side tubes -->
  <circle cx="696" cy="84" r="5" fill="#10b981"/>
  <circle cx="696" cy="108" r="5" fill="#10b981"/>
  <circle cx="696" cy="132" r="5" fill="#10b981"/>
  <circle cx="696" cy="156" r="5" fill="#10b981"/>
  <circle cx="696" cy="178" r="5" fill="#10b981"/>
  <circle cx="784" cy="84" r="5" fill="#10b981"/>
  <circle cx="784" cy="108" r="5" fill="#10b981"/>
  <circle cx="784" cy="132" r="5" fill="#10b981"/>
  <circle cx="784" cy="156" r="5" fill="#10b981"/>
  <circle cx="784" cy="178" r="5" fill="#10b981"/>
  <text x="740" y="131" fill="currentColor" font-size="9" text-anchor="middle">Oil</text>
  <text x="740" y="143" fill="currentColor" font-size="9" text-anchor="middle">Tank</text>
  <text x="740" y="218" fill="currentColor" font-size="9" text-anchor="middle">50 mm tubes</text>
  <text x="740" y="230" fill="currentColor" font-size="8.5" text-anchor="middle">75 mm pitch</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2: (a) 3-stepped cruciform transformer core inside circumscribing circle d; (b) 3-phase core-type window geometry; (c) Plan view of oil tank with external cooling tubes.</figcaption>
</figure>

### 2.2 Windings, Heating/Cooling, Ratings & Cooling Tank Tubes

- **Window & Frame Dimensions:** Pick \(H_w / W_w \in [2, 4]\) (usually 2.5–3.0). Distance between adjacent core centers \(D = W_w + d\). Yoke area is increased \(15\%\text{–}20\%\) over limb area in distribution transformers to lower core loss and magnetizing current.
- **Types of Coils:** Concentric **cylindrical** (LV helical/layer inner, HV crossover/disc outer for easy insulation), **sandwich** (shell type).
- **Thermal Equations & Duty Ratings:**
  - Heating: \(\theta(t) = \theta_m \left(1 - e^{-t/\tau}\right)\) where thermal time constant \(\tau = \dfrac{c G}{S_t \lambda}\).
  - Cooling: \(\theta(t) = \theta_i e^{-t/\tau}\).
  - **Continuous (S1):** Rated indefinitely within \(\theta_{\max}\) (e.g., \(50^\circ\text{C}\) oil rise / \(55^\circ\text{C}\) winding rise for Class A).
  - **Short-Time (S2):** Higher power allowed for fixed time \(t_r\) before cooling back to ambient.
  - **Intermittent (S3–S6):** Cyclic ON/OFF duty characterized by cyclic duration factor.
- **Cooling Tank with Tubes:** Plain tank dissipates \(6.0\text{ W/m}^2\text{-}^\circ\text{C}\) (radiation) + \(6.5\text{ W/m}^2\text{-}^\circ\text{C}\) (convection) = \(12.5\text{ W/m}^2\text{-}^\circ\text{C}\). Adding tubes of total area \(x S_t\) improves convection by \(35\%\) (radiation unchanged because tubes shield each other):
  $$\theta_{\text{rise}} = \frac{P_{\text{loss}}}{S_t (12.5 + 8.8\,x)} \implies x = \frac{1}{8.8}\left(\frac{P_{\text{loss}}}{S_t \theta_{\text{rise}}} - 12.5\right)$$
  Number of tubes of outer diameter \(d_t\) (typically \(50\text{ mm}\)) and length \(l_t\): \(n_t = \dfrac{x S_t}{\pi d_t l_t}\).
- **Small Transformers (e.g., 230 V / 6-0-6 V):** Use empirical E-I stamping tables: core area \(A_i \approx 1.15\sqrt{\text{VA}}\;\text{cm}^2\), turns/volt \(= \frac{1}{4.44 f B_m A_i}\) (add 3–5% turns on secondary for IR drop regulation!), select SWG wire sizes for \(J \approx 2.5\text{–}3.0\text{ A/mm}^2\).

---

### Worked Numericals — Module II

#### Numerical 2.1: 3-Phase Distribution Transformer Main Dimensions & Cooling Tubes
Design core diameter \(d\), net iron area \(A_i\), window area \(A_w\), LV/HV turns, and number of cooling tubes (50 mm OD, 1.0 m length) for a \(250\text{ kVA}, 11\text{ kV}/433\text{ V}, 50\text{ Hz}, \Delta\text{-Y}\) distribution transformer. Given: \(K = 0.45\), \(B_m = 1.2\text{ T}\), \(\delta = 2.5\text{ A/mm}^2\), \(K_w = 0.25\), 3-step core (\(K_s = 0.60\)), \(H_w/W_w = 2.5\). Total full-load loss \(= 4.2\text{ kW}\); plain tank surface \(S_t = 3.6\text{ m}^2\); allowable oil temperature rise \(= 40^\circ\text{C}\).

**Solution:**
1. **EMF/turn & Core:**
   - \(E_t = K\sqrt{Q} = 0.45\sqrt{250} = \mathbf{7.115\text{ V}}\).
   - \(A_i = \frac{E_t}{4.44 f B_m} = \frac{7.115}{4.44 \times 50 \times 1.2} = \mathbf{0.0267\text{ m}^2}\).
   - \(d = \sqrt{\frac{A_i}{K_s}} = \sqrt{\frac{0.0267}{0.60}} = \mathbf{0.211\text{ m}}\) (\(211\text{ mm}\)).
2. **Window Dimensions:**
   - From \(Q = 3.33 f B_m \delta K_w A_w A_i \times 10^{-3}\):
     $$A_w = \frac{250 \times 10^3}{3.33 \times 50 \times 1.2 \times (2.5 \times 10^6) \times 0.25 \times 0.0267} = \mathbf{0.0750\text{ m}^2}$$
   - \(2.5 W_w^2 = 0.0750 \implies W_w = \mathbf{0.173\text{ m}}, \quad H_w = \mathbf{0.433\text{ m}}\).
3. **Turns per Phase (\(\Delta\text{-Y}\)):**
   - LV (star phase = \(433/\sqrt{3} = 250\text{ V}\)): \(N_2 = \frac{250}{7.115} = 35.1 \rightarrow \mathbf{36\text{ turns}}\).
   - Actual \(E_t = 250/36 = 6.944\text{ V}\).
   - HV (delta phase = \(11000\text{ V}\)): \(N_1 = \frac{11000}{6.944} = \mathbf{1584\text{ turns}}\).
4. **Cooling Tubes:**
   - Required dissipation/m²: \(\frac{4200}{3.6 \times 40} = 29.17\text{ W/m}^2\text{-}^\circ\text{C}\).
   - Tube area ratio: \(x = \frac{29.17 - 12.5}{8.8} = 1.894\).
   - Total tube area \(= 1.894 \times 3.6 = 6.819\text{ m}^2\).
   - Area per tube \(= \pi(0.05)(1.0) = 0.1571\text{ m}^2 \implies n_t = \frac{6.819}{0.1571} = 43.4 \rightarrow \mathbf{44\text{ tubes}}\).

#### Numerical 2.2: Small 230 V / 6-0-6 V, 2 A Center-Tapped Transformer
Design the core area, primary & secondary turns, and wire currents for a \(230\text{ V} / 6\text{-}0\text{-}6\text{ V}, 2\text{ A}, 50\text{ Hz}\) single-phase transformer (\(B_m = 1.0\text{ T}\), stacking factor \(0.9\), \(\eta = 85\%\), 4% regulation allowance on secondary).

**Solution:**
1. **VA Rating:** Output \(= 12\text{ V} \times 2\text{ A} = \mathbf{24\text{ VA}}\). Input \(= 24/0.85 = 28.2\text{ VA}\).
2. **Core Area:** Net iron area \(A_i \approx 1.15\sqrt{24} = \mathbf{5.63\text{ cm}^2}\) (gross \(\approx 6.26\text{ cm}^2\), e.g., EI-57 lamination stack of \(2.5\text{ cm} \times 2.5\text{ cm}\)).
3. **Turns per Volt:** \(T_v = \frac{1}{4.44 \times 50 \times 1.0 \times 5.63 \times 10^{-4}} = \mathbf{8.0\text{ turns/V}}\).
4. **Windings:**
   - Primary: \(N_1 = 230 \times 8.0 = \mathbf{1840\text{ turns}}\); \(I_1 = 28.2/230 = 0.123\text{ A}\) (SWG 32–34).
   - Secondary (with +4% voltage drop boost): \(N_2 = 12 \times 8.0 \times 1.04 = \mathbf{100\text{ turns}}\) tapped at **50–0–50 turns**; \(I_2 = 2.0\text{ A}\) (at \(J = 2.8\text{ A/mm}^2\), \(a_2 = 0.71\text{ mm}^2 \rightarrow\) SWG 19).

---

## Module III: Design of Synchronous Machines & 3-Phase Induction Motors

### 3.1 Synchronous Machines, Turbo-Alternators & Damper Windings

**Output Equation:**
$$Q = C_0 D^2 L n_s \;\text{(kVA)}, \qquad C_0 = 11 K_w B_{av}\,ac \times 10^{-3}$$
where \(K_w \approx 0.955\) is winding factor and \(n_s = 2f/p\) (rps). **Peripheral speed limits:** \(v \le 80\text{ m/s}\) (runaway speed, salient-pole hydro); \(v \le 175\text{ m/s}\) (turbo-alternator).

**Damper Winding Design (Salient-Pole):** Copper bars embedded in pole shoes and shorted by end rings damp hunting and suppress negative-sequence voltage distortion during unbalanced faults. Typical bar area \(\approx 20\%\) of armature copper per pole; bar pitch \(= 0.8\times\) stator slot pitch (minimizes harmonic tooth ripples).

| Parameter | Water-Wheel (Hydro / Salient-Pole) | Turbo-Alternator (Cylindrical Rotor) |
|---|---|---|
| **Speed & Poles** | Low/medium (50–750 rpm), \(p = 8\text{–}120\) | High (1500/3000 rpm), \(p = 2\text{ or } 4\) |
| **Shape (\(L/D\))** | **Large \(D\), short \(L\)** (pancake; \(L/\tau \approx 0.5\text{–}2.0\)) | **Small \(D\), very long \(L\)** (cigar; \(L/\tau \approx 3\text{–}5\)) |
| **Air Gap** | Non-uniform (larger at pole tips) | Uniform radial air gap (larger to reduce \(X_d\)) |
| **Rotor Construction** | Laminated bolted/dovetailed poles | Solid forged Cr-Ni-Mo steel cylinder |
| **Cooling** | Air cooling (natural/forced) | Hydrogen / direct water-cooled conductors |
| **Damper Winding** | Required explicitly (copper bars) | Inherent (solid rotor body & slot wedges) |

### 3.2 Three-Phase Induction Motor Design & Rotor Bar Current

**Output Equation:** Input kVA \(Q = \dfrac{P_{\text{out}}}{\eta \cos\phi} = C_0 D^2 L n_s\), with \(C_0 = 11 K_w B_{av}\,ac \times 10^{-3}\).
- **Choice of \(L/\tau\) ratio:** \(L/\tau = 1.0\) (minimum cost), \(1.5\) (best efficiency), \(1.5\text{–}2.0\) (best power factor — standard design rule: \(L/\tau \approx \sqrt{\frac{0.18}{\tau}}\) or \(\tau = \sqrt[3]{L/\tau}\)).

**Rotor Bar & End-Ring Current Derivation (Squirrel-Cage):**
Equating rotor MMF to stator MMF (with rotor power factor \(\cos\phi_r \approx 0.85\)–\(0.90\)):
$$I_b = \frac{2 m_1 K_{ws} T_s I_s}{S_2}\cos\phi_r = \frac{6 I_s T_s K_{ws} \cos\phi_r}{S_2}$$
Since bar currents distribute sinusoidally around the periphery, peak end-ring current integrates the positive half-wave of \(S_2/p\) bars:
$$I_{e,\max} = \frac{1}{2}\cdot\frac{2}{\pi}\cdot\frac{S_2}{p}\cdot I_{b,\max} \implies I_e = \frac{S_2 I_b}{\pi p}$$

---

### Worked Numericals — Module III

#### Numerical 3.1: Salient-Pole Alternator Main Dimensions
Calculate \(D, L\), and stator turns per phase for a \(1250\text{ kVA}, 3300\text{ V}, 50\text{ Hz}, 300\text{ rpm}\), 3-phase star-connected salient-pole alternator. Assume \(B_{av} = 0.55\text{ T}\), \(ac = 28{,}000\text{ A/m}\), \(K_w = 0.955\), and \(L/\tau = 0.65\).

**Solution:**
1. **Poles & speed:** \(p = \frac{120 \times 50}{300} = 20\text{ poles}\); \(n_s = 300/60 = 5\text{ rps}\).
2. **Output coefficient:** \(C_0 = 11(0.955)(0.55)(28000) \times 10^{-3} = 161.78\).
3. \(D^2 L = \frac{1250}{161.78 \times 5} = 1.5453\text{ m}^3\).
4. **Separation:** \(L = 0.65 \frac{\pi D}{20} = 0.1021 D \implies D^3 = \frac{1.5453}{0.1021} = 15.135 \implies \mathbf{D = 2.474\text{ m}}\) (say \(2.48\text{ m}\)), \(\mathbf{L = 0.253\text{ m}}\).
5. **Peripheral velocity check:** \(v = \pi(2.48)(5) = 38.96\text{ m/s} < 80\text{ m/s}\) (OK).
6. **Flux & stator turns/phase:**
   - \(\Phi = \frac{0.55 \pi (2.48)(0.253)}{20} = 0.0542\text{ Wb}\).
   - \(V_{\text{ph}} = \frac{3300}{\sqrt{3}} = 1905.3\text{ V}\).
   - \(T_{\text{ph}} = \frac{1905.3}{4.44 \times 50 \times 0.0542 \times 0.955} = \mathbf{165.8 \rightarrow 166\text{ turns/phase}}\).

#### Numerical 3.2: 3-Phase Induction Motor Rotor Bar & End-Ring Currents
A \(15\text{ kW}, 400\text{ V}, 4\text{-pole}, 50\text{ Hz}\), star-connected squirrel-cage induction motor has \(I_s = 28\text{ A}\), \(\cos\phi = 0.85\), \(K_{ws} = 0.955\), \(36\) stator slots with \(24\) conductors/slot (single-layer or equivalent \(T_s = 144\text{ turns/phase}\)), and \(S_2 = 28\) rotor bars. Find rotor bar current \(I_b\) and end-ring current \(I_e\).

**Solution:**
1. **Stator turns/phase:** \(T_s = \frac{36 \times 24}{2 \times 3} = 144\text{ turns/phase}\).
2. **Rotor bar current** (using power factor \(\cos\phi_r \approx 0.85\)):
   $$I_b = \frac{6 \times 28 \times 144 \times 0.955 \times 0.85}{28} = \mathbf{701.3\text{ A}}$$
3. **End-ring current:**
   $$I_e = \frac{S_2 I_b}{\pi p} = \frac{28 \times 701.3}{\pi \times 4} = \mathbf{1562.6\text{ A}}$$

---

## Module IV: BIS Standards, Wiring Layouts & Illumination Design

### 4.1 Key Indian Standards, NEC & BEE Energy Labeling

- **IS 732 (Code of Practice for Electrical Wiring Installations \(\le 1100\text{ V}\)):**
  - *Light & Fan sub-circuit:* Max **10 points** or **800 W** (1.5 mm² Cu wire, 6/10 A MCB).
  - *Power sub-circuit:* Max **2 outlets** or **3000 W** (2.5–4.0 mm² Cu wire, 16/20 A MCB).
  - *Permissible voltage drop:* \(\le \mathbf{3\%}\) (lighting) and \(\le \mathbf{5\%}\) (power/motors) from point of supply to farthest outlet.
  - *Mounting heights:* Main switch/DB \(1.5\text{ m}\), switches \(1.3\text{ m}\), socket outlets \(0.3\text{ m}\) (general) / \(1.3\text{ m}\) (kitchen/bath).
- **IS 3043 (Code of Practice for Earthing):** Earth electrode dimensions, soil resistivity, maximum earth resistance (\(\le 1\;\Omega\) major substation, \(\le 2\;\Omega\) minor, \(\le 5\;\Omega\) domestic/tower), double earthing for apparatus \(> 250\text{ V}\).
- **National Electrical Code (NEC):** Unified installation guideline linking BIS codes (safety, hospitals, cinemas, high-rises, lightning protection).
- **BEE Star Labeling:** Bureau of Energy Efficiency assigns 1-to-5 star ratings (e.g., ISEER for ACs, annual kWh for refrigerators, efficiency class IE2/IE3/IE4 for motors) driving lifecycle cost minimization.

### 4.2 Building Wiring Schemes, Cinema Theatres & Rising Mains

- **Small Residential Building:** Single-phase (230 V, \(\le 5\text{ kW}\)) or 3-phase (415 V, \(> 5\text{ kW}\)) \(\rightarrow\) Energy Meter \(\rightarrow\) Main Isolator + **RCCB (30 mA)** \(\rightarrow\) MCB Distribution Board (separate lighting & power sub-circuits) \(\rightarrow\) Schedule of Quantities (BOM: conduit, wires, DB, switches, earthing, labor + 10% contingencies).
- **High-Rise / Commercial Building:** Dual utility + AMF DG changeover in basement/ground LT room \(\rightarrow\) **Rising Main Bus-Trunking** (vertical Cu/Al insulated bars inside fire-stopped electrical shafts) \(\rightarrow\) Tap-off boxes per floor feeding Floor DBs. Dedicated fire-rated riser for lifts, fire pumps, smoke exhaust, and stairwell emergency lights.
- **Cinema Theatre Layout:** Separate feeds for (i) auditorium house lights (dimmer-controlled), (ii) **maintained emergency exit signs & aisle lights** (dedicated battery/UPS backup), (iii) projection room (clean regulated power, isolated earth), and (iv) HVAC chiller plant (separate power panel).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 800 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Panel A: Rising Main Commercial Building -->
  <text x="195" y="20" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(a) High-Rise Commercial Rising Main Scheme</text>
  <!-- Floor slabs -->
  <line x1="25" y1="230" x2="365" y2="230" stroke="currentColor" stroke-width="2"/>
  <line x1="25" y1="180" x2="365" y2="180" stroke="currentColor" opacity="0.3" stroke-dasharray="4 3"/>
  <line x1="25" y1="130" x2="365" y2="130" stroke="currentColor" opacity="0.3" stroke-dasharray="4 3"/>
  <line x1="25" y1="80" x2="365" y2="80" stroke="currentColor" opacity="0.3" stroke-dasharray="4 3"/>
  <text x="32" y="220" fill="currentColor" font-size="9.5">GF / LT Room</text>
  <text x="32" y="170" fill="currentColor" font-size="9.5">Floor 1</text>
  <text x="32" y="120" fill="currentColor" font-size="9.5">Floor 2</text>
  <text x="32" y="70" fill="currentColor" font-size="9.5">Top Floor</text>

  <!-- LT Panel -->
  <rect x="115" y="192" width="110" height="32" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="170" y="206" fill="#3b82f6" font-size="9.5" font-weight="bold" text-anchor="middle">Main LT + AMF</text>
  <text x="170" y="218" fill="currentColor" font-size="8.5" text-anchor="middle">(Utility + DG)</text>
  <!-- Vertical rising main bus-trunking -->
  <rect x="163" y="52" width="14" height="140" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="155" y="102" fill="#f59e0b" font-size="8.5" transform="rotate(-90,155,102)" text-anchor="middle" font-weight="bold">Rising Main Busbar</text>
  <!-- Tap-off boxes & floor DBs -->
  <rect x="180" y="150" width="32" height="18" fill="rgba(16,185,129,0.14)" stroke="#10b981"/>
  <line x1="212" y1="159" x2="245" y2="159" stroke="#10b981" stroke-width="1.5"/>
  <rect x="245" y="148" width="90" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="290" y="163" fill="currentColor" font-size="9" text-anchor="middle">F1 DB + RCCB</text>

  <rect x="180" y="100" width="32" height="18" fill="rgba(16,185,129,0.14)" stroke="#10b981"/>
  <line x1="212" y1="109" x2="245" y2="109" stroke="#10b981" stroke-width="1.5"/>
  <rect x="245" y="98" width="90" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="290" y="113" fill="currentColor" font-size="9" text-anchor="middle">F2 DB + RCCB</text>

  <rect x="180" y="50" width="32" height="18" fill="rgba(16,185,129,0.14)" stroke="#10b981"/>
  <line x1="212" y1="59" x2="245" y2="59" stroke="#10b981" stroke-width="1.5"/>
  <rect x="245" y="48" width="90" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="290" y="63" fill="currentColor" font-size="9" text-anchor="middle">Lift / HVAC DB</text>
  <!-- Emergency fire riser -->
  <line x1="125" y1="192" x2="125" y2="52" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 2"/>
  <text x="118" y="112" fill="#ef4444" font-size="8" transform="rotate(-90,118,112)" text-anchor="middle">Fire-Rated Riser</text>
  <text x="195" y="250" fill="currentColor" font-size="9" text-anchor="middle" opacity="0.8">Fire stops installed at every slab penetration</text>

  <line x1="396" y1="12" x2="396" y2="255" stroke="currentColor" opacity="0.22" stroke-dasharray="4 4"/>

  <!-- Panel B: Illumination Polar Curve & Seminar Hall Grid -->
  <text x="600" y="20" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(b) Polar Candlepower Curve &amp; Seminar Grid</text>
  <!-- Polar plot -->
  <circle cx="510" cy="70" r="6" fill="#f59e0b"/>
  <!-- concentric arcs -->
  <path d="M 465 70 A 45 45 0 0 0 555 70" fill="none" stroke="currentColor" opacity="0.2"/>
  <path d="M 435 70 A 75 75 0 0 0 585 70" fill="none" stroke="currentColor" opacity="0.2"/>
  <path d="M 405 70 A 105 105 0 0 0 615 70" fill="none" stroke="currentColor" opacity="0.2"/>
  <line x1="510" y1="70" x2="510" y2="188" stroke="currentColor" opacity="0.25" stroke-dasharray="3 2"/>
  <text x="510" y="201" fill="currentColor" font-size="9" text-anchor="middle">0° (Nadir)</text>
  <text x="414" y="64" fill="currentColor" font-size="9">90°</text>
  <text x="598" y="64" fill="currentColor" font-size="9">90°</text>
  <!-- Batwing (twin-tube louver) polar curve (blue) -->
  <path d="M 510 70 C 460 95 452 155 488 158 Q 510 144 532 158 C 568 155 560 95 510 70 Z" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="2"/>
  <!-- Cosine curve (green dashed) -->
  <path d="M 510 70 C 472 105 478 175 510 175 C 542 175 548 105 510 70 Z" fill="none" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3"/>
  <text x="510" y="220" fill="#3b82f6" font-size="9" text-anchor="middle">Blue: Batwing (wide SHR)</text>
  <text x="510" y="233" fill="#10b981" font-size="9" text-anchor="middle">Green: Lambertian (cos θ)</text>

  <!-- Seminar Hall Luminaire Grid (mini plan) -->
  <rect x="642" y="54" width="136" height="148" rx="4" fill="rgba(16,185,129,0.05)" stroke="currentColor" stroke-width="1.6"/>
  <text x="710" y="47" fill="currentColor" font-size="9.5" text-anchor="middle" font-weight="bold">Hall Plan (4 × 3)</text>
  <!-- 3 cols x 4 rows of fluorescent fixtures -->
  <rect x="656" y="70" width="24" height="6" fill="#f59e0b"/><rect x="698" y="70" width="24" height="6" fill="#f59e0b"/><rect x="740" y="70" width="24" height="6" fill="#f59e0b"/>
  <rect x="656" y="106" width="24" height="6" fill="#f59e0b"/><rect x="698" y="106" width="24" height="6" fill="#f59e0b"/><rect x="740" y="106" width="24" height="6" fill="#f59e0b"/>
  <rect x="656" y="142" width="24" height="6" fill="#f59e0b"/><rect x="698" y="142" width="24" height="6" fill="#f59e0b"/><rect x="740" y="142" width="24" height="6" fill="#f59e0b"/>
  <rect x="656" y="178" width="24" height="6" fill="#f59e0b"/><rect x="698" y="178" width="24" height="6" fill="#f59e0b"/><rect x="740" y="178" width="24" height="6" fill="#f59e0b"/>
  <text x="710" y="220" fill="currentColor" font-size="9" text-anchor="middle">End margin = S / 2</text>
  <text x="710" y="233" fill="currentColor" font-size="9" text-anchor="middle">SHR = S / H_m ≤ 1.5</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3: (a) Commercial high-rise rising main distribution with fire-rated riser; (b) Luminaire polar candlepower curve (batwing vs cosine) and seminar hall luminaire layout grid.</figcaption>
</figure>

### 4.3 Illumination Design (Lumen Method)

$$N = \frac{E \times A}{\Phi_{\text{lum}} \times \text{UF} \times \text{MF}}, \qquad \text{Room Index } RI = \frac{L \times W}{H_m (L + W)}$$
where \(E\) = required illuminance (lux, e.g., 300–400 lux for seminar halls), \(A = L\times W\), \(\Phi_{\text{lum}}\) = lumens per luminaire, \(\text{UF}\) = Utilization Factor (0.45–0.65), \(\text{MF}\) = Maintenance Factor (0.7–0.85), \(H_m\) = mounting height above working plane (\(\approx H_{\text{ceiling}} - 0.85\text{ m}\)), and **Spacing-to-Height Ratio** \(\text{SHR} = S/H_m \le 1.5\).

---

### Worked Numericals — Module IV

#### Numerical 4.1: Residential Building Load, Sub-Circuits & DB Sizing
A small residence has: 12 LED lamps (18 W each), 6 ceiling fans (75 W each), 8 general 6 A sockets (100 W each), two 16 A power sockets (1500 W each), and one 1.5 TR AC (1800 W). Divide into sub-circuits as per IS 732 and size the main breaker and cable (single-phase 230 V, PF = 0.85, diversity factor = 0.7).

**Solution:**
1. **Connected Load:**
   - Light & Fan: \(12(18) + 6(75) + 8(100) = 216 + 450 + 800 = \mathbf{1466\text{ W}}\) (26 points).
   - Power: \(2(1500) + 1800 = \mathbf{4800\text{ W}}\).
   - Total connected load \(= 6266\text{ W}\).
2. **Sub-circuit Division (IS 732: max 800 W / 10 pts L&F; 3000 W / 2 pts power):**
   - L&F: \(\ge 26/10 = 2.6 \rightarrow\) **3 sub-circuits** (each \(\le 800\text{ W}, \le 10\text{ pts}\), 1.5 mm² Cu, 6/10 A MCB).
   - Power: **3 dedicated sub-circuits** — P1 (two 16 A sockets = 3000 W, 4 mm² Cu, 20 A MCB) + P2 (AC = 1800 W, 4 mm² Cu, 20 A MCB) — or split P1 into kitchen/utility (2.5–4 mm² Cu, 16 A MCB).
3. **Maximum Demand & Main Switch:**
   - \(P_{\text{MD}} = 6266 \times 0.7 = 4386\text{ W}\).
   - \(I_{\text{MD}} = \frac{4386}{230 \times 0.85} = 22.4\text{ A}\). With 25% future margin \(\approx 28\text{ A} \rightarrow\) select **32 A DP Isolator + 40 A / 30 mA RCCB** and **6 mm² Cu** mains cable.

#### Numerical 4.2: Seminar Hall Illumination Design (Lumen Method)
A seminar hall measures \(12\text{ m} \times 8\text{ m} \times 4\text{ m}\) high. Working plane is \(0.8\text{ m}\) above floor; twin-tube fluorescent luminaires (each \(2 \times 36\text{ W}\), total \(5000\text{ lm}\)) are suspended \(0.2\text{ m}\) below the ceiling. Required illuminance \(E = 300\text{ lux}\), \(\text{UF} = 0.55\), \(\text{MF} = 0.80\). Calculate luminaire count, grid arrangement, and check SHR.

**Solution:**
1. Mounting height above working plane: \(H_m = 4.0 - 0.8 - 0.2 = 3.0\text{ m}\).
2. Room Index: \(RI = \frac{12 \times 8}{3.0(12 + 8)} = \frac{96}{60} = 1.60\).
3. Number of luminaires:
   $$N = \frac{300 \times (12 \times 8)}{5000 \times 0.55 \times 0.80} = \frac{28{,}800}{2200} = 13.09 \rightarrow \mathbf{15\text{ luminaires}}\; (5 \text{ along } 12\text{ m} \times 3 \text{ along } 8\text{ m})$$
   *(or 16 luminaires in 4×4 if preferred; 5×3 yields \(E_{\text{actual}} = 343.8\text{ lux}\)).*
4. **Spacing & SHR check (5 × 3 grid):**
   - Along length: \(S_L = 12/5 = 2.4\text{ m}\) (end margin \(1.2\text{ m}\)) \(\implies \text{SHR}_L = 2.4/3.0 = \mathbf{0.80} \le 1.5\) (OK).
   - Along width: \(S_W = 8/3 = 2.67\text{ m}\) (end margin \(1.33\text{ m}\)) \(\implies \text{SHR}_W = 2.67/3.0 = \mathbf{0.89} \le 1.5\) (OK).

---

## Module V: HT Consumer Design, Substations, Earthing & Special Installations

### 5.1 Selection of Transformer & Standby DG Set (Large + Small Motors)

1. **Normal Running Load:** Sum \(kW / (\eta \cos\phi)\) of all motors multiplied by diversity factor (typically 0.75–0.85) + lighting/utility load.
2. **Transformer kVA:** Must supply normal peak kVA with 15%–25% future margin AND keep starting voltage dip of the largest motor \(\Delta V\% \le 10\%\text{–}15\%\):
   $$\Delta V_{\text{Tx}}\% \approx \frac{\text{kVA}_{\text{start}}}{\text{kVA}_{\text{Tx}}} \times Z_{\text{Tx}}\%$$
   *(Use DOL starting \(\approx 6\times I_{\text{FL}}\), Star-Delta \(\approx 2\times I_{\text{FL}}\), Soft-Starter/VFD \(\approx 1.2\text{–}1.5\times I_{\text{FL}}\).)*
3. **Standby DG Sizing:** Check both continuous prime/standby kVA AND transient voltage dip during largest motor start using DG subtransient reactance \(X''_d\) (limit \(\Delta V \le 15\%\text{–}20\%\)): \(\text{kVA}_{\text{DG}} \ge \frac{X''_d \cdot \text{kVA}_{\text{start}}(1 - \Delta V)}{\Delta V}\).

### 5.2 11 kV HT Substation (Outdoor vs Indoor) & Distribution Systems

- **Outdoor 11 kV Substation** (pole-mounted \(\le 250\text{ kVA}\) or plinth-mounted \(> 250\text{ kVA}\)): Overhead 11 kV line \(\rightarrow\) Lightning Arrester (LA) \(\rightarrow\) Gang-Operated AB Switch \(\rightarrow\) DO Fuse / Outdoor VCB \(\rightarrow\) Oil-immersed Transformer (with oil soak pit & gravel bed) \(\rightarrow\) LT Kiosk / Main Panel. Lower civil cost, easy cooling, larger footprint, exposed to weather.
- **Indoor 11 kV Substation** (factories, malls, hospitals): Underground 11 kV XLPE cable \(\rightarrow\) Indoor RMU / VCB Switchgear Room \(\rightarrow\) Dry-type (cast-resin) or oil transformer (separate fire-rated room with 2-hour walls, baffle pit, ventilation) \(\rightarrow\) LT Switchgear & APFC Panel. Safe, weather-proof, compact, higher cost.
- **OH vs UG Distribution:** Overhead (ACSR conductors on PSC/tubular poles, pin/disc insulators, cross-arms, stay wires) is 3–5× cheaper and easier to fault-locate; Underground (XLPE armored cables in sand-cushioned trenches + protective bricks) offers high reliability, safety, and aesthetics in dense urban areas.

### 5.3 Earthing Systems (IS 3043), EHT Earth-Mat & Special Installations

**Two Standard Earth Electrodes (IS 3043):**
- **Pipe Earthing:** 38–40 mm dia. perforated GI pipe, 2.5 m long, driven vertically into pit filled with alternate charcoal & common salt layers (retains moisture), topped with watering funnel & cast-iron inspection cover.
- **Plate Earthing:** \(600\times 600\times 6.35\text{ mm}\) GI plate (or \(3.15\text{ mm}\) Cu plate) buried vertically at \(3.0\text{ m}\) depth with GI/Cu earthing strip + separate watering pipe.

**EHT Substation Potentials (IEEE 80 / IS 3043):**
- **Step Potential:** Voltage difference across a person's feet spaced \(1\text{ m}\) apart on the ground surface during an earth fault.
- **Touch Potential:** Voltage difference between a person's hand touching an earthed metal structure and feet standing \(1\text{ m}\) away.
- **Transfer Potential:** High ground potential rise (GPR \(= I_f R_g\)) carried out of the substation via remote neutral, metallic pipe, or telecom sheath.

Permissible limits (for 50 kg body weight, crushed-rock surface resistivity \(\rho_s \approx 3000\;\Omega\text{-m}\), derating factor \(C_s\), fault clearing time \(t_s\)):
$$E_{\text{step},50} = (1000 + 6 C_s \rho_s)\frac{0.116}{\sqrt{t_s}}, \qquad E_{\text{touch},50} = (1000 + 1.5 C_s \rho_s)\frac{0.116}{\sqrt{t_s}}$$
**Earth-Mat (Ground Grid) Resistance (Laurent-Niemann approximation):** \(R_g = \frac{\rho}{4}\sqrt{\frac{\pi}{A}} + \frac{\rho}{L_T}\), where \(A\) = grid area (\(\text{m}^2\)) and \(L_T\) = total buried conductor length (\(\text{m}\)).

**Special Equipment Installations:**
- **X-Ray Installations:** Very high momentary power (50–150 kVA for milliseconds) requiring strict line voltage drop **\(\le 2\%\)** — use a dedicated transformer or oversized feeder, dedicated low-impedance earth, and door-interlocked radiation warning beacon.
- **Neon-Sign Installations:** High-voltage leakage-reactance step-up transformer (5–15 kV, midpoint-earthed secondary), accessible **Fireman's Switch** mounted externally at 2.75 m height, HT glass-sleeve insulated supports, and weather-proof earthed enclosures.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 820 270" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Panel A: 11 kV HT Substation SLD -->
  <text x="160" y="20" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(a) 11 kV / 433 V HT Industrial SLD</text>
  <line x1="160" y1="32" x2="160" y2="232" stroke="currentColor" stroke-width="2"/>
  <text x="160" y="42" fill="#ef4444" font-size="9.5" font-weight="bold" text-anchor="middle">11 kV Utility Incomer</text>
  <!-- LA -->
  <line x1="160" y1="58" x2="112" y2="58" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="92" y="48" width="20" height="20" fill="rgba(245,158,11,0.16)" stroke="#f59e0b"/>
  <text x="102" y="61" fill="#f59e0b" font-size="8.5" text-anchor="middle" font-weight="bold">LA</text>
  <!-- AB Switch -->
  <rect x="130" y="76" width="60" height="20" rx="3" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/>
  <text x="160" y="90" fill="#3b82f6" font-size="9" text-anchor="middle">AB Switch</text>
  <!-- Metering CT/PT -->
  <rect x="128" y="106" width="64" height="20" rx="3" fill="none" stroke="currentColor"/>
  <text x="160" y="120" fill="currentColor" font-size="8.5" text-anchor="middle">TOD Meter</text>
  <!-- VCB -->
  <rect x="130" y="136" width="60" height="22" rx="3" fill="rgba(239,68,68,0.14)" stroke="#ef4444"/>
  <text x="160" y="151" fill="#ef4444" font-size="9" text-anchor="middle" font-weight="bold">11 kV VCB</text>
  <!-- Transformer -->
  <circle cx="160" cy="178" r="11" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <circle cx="160" cy="193" r="11" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <text x="225" y="189" fill="#10b981" font-size="9">11 kV / 433 V</text>
  <!-- LT Bus -->
  <line x1="65" y1="224" x2="255" y2="224" stroke="currentColor" stroke-width="3.5"/>
  <text x="160" y="242" fill="currentColor" font-size="9.5" text-anchor="middle">LT Busbar (ACB + APFC + DG AMF)</text>
  <!-- DG feeding bus -->
  <circle cx="242" cy="150" r="14" fill="none" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="242" y="154" fill="#8b5cf6" font-size="9.5" text-anchor="middle" font-weight="bold">DG</text>
  <line x1="242" y1="164" x2="242" y2="224" stroke="#8b5cf6" stroke-width="1.5" stroke-dasharray="3 2"/>

  <line x1="315" y1="12" x2="315" y2="258" stroke="currentColor" opacity="0.22" stroke-dasharray="4 4"/>

  <!-- Panel B: Pipe & Plate Earthing -->
  <text x="458" y="20" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(b) Pipe &amp; Plate Earthing (IS 3043)</text>
  <!-- Ground surface -->
  <line x1="335" y1="68" x2="580" y2="68" stroke="#10b981" stroke-width="2.5"/>
  <!-- Pipe earthing -->
  <rect x="384" y="68" width="12" height="145" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="366" y="100" width="48" height="122" fill="rgba(245,158,11,0.10)" stroke="#f59e0b" stroke-dasharray="3 2"/>
  <text x="390" y="56" fill="#3b82f6" font-size="9" text-anchor="middle" font-weight="bold">38 mm GI Pipe</text>
  <text x="390" y="240" fill="currentColor" font-size="8.5" text-anchor="middle">2.5 m deep</text>
  <text x="390" y="252" fill="#f59e0b" font-size="8" text-anchor="middle">Salt + Charcoal</text>
  <!-- Plate earthing -->
  <line x1="518" y1="68" x2="518" y2="178" stroke="#8b5cf6" stroke-width="2.5"/>
  <rect x="494" y="178" width="48" height="36" fill="rgba(139,92,246,0.24)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="518" y="56" fill="#8b5cf6" font-size="9" text-anchor="middle" font-weight="bold">GI/Cu Plate</text>
  <text x="518" y="240" fill="currentColor" font-size="8.5" text-anchor="middle">600×600 mm</text>
  <text x="518" y="252" fill="currentColor" font-size="8" text-anchor="middle">3.0 m deep</text>

  <line x1="598" y1="12" x2="598" y2="258" stroke="currentColor" opacity="0.22" stroke-dasharray="4 4"/>

  <!-- Panel C: EHT Step & Touch Potential -->
  <text x="710" y="20" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(c) EHT Touch &amp; Step Potentials</text>
  <!-- Ground + crushed rock -->
  <rect x="612" y="176" width="196" height="10" fill="rgba(148,163,184,0.35)"/>
  <line x1="612" y1="176" x2="808" y2="176" stroke="currentColor" stroke-width="1.8"/>
  <!-- GPR voltage curve -->
  <path d="M 616 244 Q 650 242 666 212 Q 686 196 710 198 Q 734 200 755 212 Q 774 242 804 244" fill="none" stroke="#ef4444" stroke-width="2"/>
  <text x="710" y="258" fill="#ef4444" font-size="8.5" text-anchor="middle">Surface Potential Profile (GPR)</text>
  <!-- Earth mat rods -->
  <line x1="635" y1="202" x2="785" y2="202" stroke="#10b981" stroke-width="2.5"/>
  <text x="710" y="216" fill="#10b981" font-size="8.5" text-anchor="middle">Buried Earth Mat</text>
  <!-- Structure -->
  <rect x="646" y="72" width="14" height="104" fill="currentColor" opacity="0.5"/>
  <!-- Touch figure -->
  <circle cx="688" cy="116" r="8" fill="none" stroke="#3b82f6" stroke-width="1.6"/>
  <line x1="688" y1="124" x2="688" y2="152" stroke="#3b82f6" stroke-width="1.8"/>
  <line x1="688" y1="132" x2="660" y2="128" stroke="#3b82f6" stroke-width="1.6"/>
  <line x1="688" y1="152" x2="682" y2="176" stroke="#3b82f6" stroke-width="1.6"/>
  <line x1="688" y1="152" x2="695" y2="176" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="678" y="96" fill="#3b82f6" font-size="9" text-anchor="middle" font-weight="bold">E_touch</text>
  <!-- Step figure -->
  <circle cx="762" cy="116" r="8" fill="none" stroke="#f59e0b" stroke-width="1.6"/>
  <line x1="762" y1="124" x2="762" y2="152" stroke="#f59e0b" stroke-width="1.8"/>
  <line x1="762" y1="152" x2="748" y2="176" stroke="#f59e0b" stroke-width="1.6"/>
  <line x1="762" y1="152" x2="776" y2="176" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="762" y="96" fill="#f59e0b" font-size="9" text-anchor="middle" font-weight="bold">E_step (1 m)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4: (a) 11 kV/433 V HT industrial consumer SLD with standby DG; (b) Pipe and Plate earth electrodes (IS 3043); (c) EHT substation Touch and Step potentials over buried earth-mat.</figcaption>
</figure>

---

### Worked Numericals — Module V

#### Numerical 5.1: HT Consumer Transformer & Standby DG Selection
An industrial plant has one **large 150 kW (200 HP) induction motor** (\(\eta = 0.92, \cos\phi = 0.85\), Star-Delta starting current = \(2.2\times I_{\text{FL}}\)) and ten small motors totaling **250 kW** (avg \(\eta = 0.88, \cos\phi = 0.80\), diversity = 0.75). Size the 11 kV/433 V transformer (allow 25% reserve, \(Z_{\text{Tx}} = 5\%\), check \(\Delta V\% \le 10\%\)) and a standby DG set (\(X''_d = 0.18\), allow \(\Delta V \le 20\%\) on starting).

**Solution:**
1. **Motor kVA:**
   - Large motor: \(\text{kVA}_L = \frac{150}{0.92 \times 0.85} = 191.8\text{ kVA}\) (starting kVA \(= 2.2 \times 191.8 = \mathbf{422.0\text{ kVA}}\)).
   - Small motors: \(\text{kVA}_S = \frac{250 \times 0.75}{0.88 \times 0.80} = 266.3\text{ kVA}\).
2. **Running Demand + Future Reserve:**
   - Total running kVA \(= 191.8 + 266.3 = 458.1\text{ kVA}\).
   - With 25% margin: \(458.1 \times 1.25 = 572.6\text{ kVA} \rightarrow\) select standard **630 kVA** (11 kV/433 V, ONAN) transformer.
3. **Transformer Starting Voltage Dip Check:**
   $$\Delta V_{\text{Tx}}\% = \frac{422.0}{630} \times 5\% = \mathbf{3.35\%} \le 10\% \quad (\text{SAFE!})$$
4. **Standby DG Sizing (for starting dip \(\le 20\%\)):**
   $$\text{kVA}_{\text{DG,start}} \ge \frac{0.18 \times 422.0 \times (1 - 0.20)}{0.20} = \mathbf{303.8\text{ kVA}}$$
   Because continuous demand is \(458.1\text{ kVA}\) (plus 10–15% headroom), pick a standard **500 kVA** (or **625 kVA**) prime-rated DG set.

#### Numerical 5.2: EHT Substation Permissible Touch/Step Potential & Earth-Mat Resistance
A \(132\text{ kV}\) substation earth-mat covers \(40\text{ m} \times 40\text{ m}\) with total buried conductor length \(L_T = 640\text{ m}\). Native soil resistivity \(\rho = 100\;\Omega\text{-m}\), crushed rock surface \(\rho_s = 3000\;\Omega\text{-m}\) (derating factor \(C_s = 0.75\)), fault clearing time \(t_s = 0.5\text{ s}\). Calculate \(R_g\), \(E_{\text{touch},50}\), and \(E_{\text{step},50}\).

**Solution:**
1. **Earth-Mat Resistance (Laurent's formula):**
   $$A = 40 \times 40 = 1600\text{ m}^2 \implies R_g = \frac{100}{4}\sqrt{\frac{\pi}{1600}} + \frac{100}{640} = 1.108 + 0.156 = \mathbf{1.264\;\Omega}$$
2. **Permissible Touch Potential (50 kg body):**
   $$E_{\text{touch},50} = (1000 + 1.5 \times 0.75 \times 3000)\frac{0.116}{\sqrt{0.5}} = 4375 \times 0.16405 = \mathbf{717.7\text{ V}}$$
3. **Permissible Step Potential (50 kg body):**
   $$E_{\text{step},50} = (1000 + 6 \times 0.75 \times 3000)\frac{0.116}{\sqrt{0.5}} = 14500 \times 0.16405 = \mathbf{2378.7\text{ V}}$$

---

## Practice Problems

1. *(Module I)* A \(100\text{ kW}, 250\text{ V}, 4\text{-pole}, 900\text{ rpm}\) DC generator has \(B_{av} = 0.55\text{ T}\), \(ac = 25{,}000\text{ A/m}\), and \(L/\tau = 0.70\). Find armature diameter \(D\) and core length \(L\). *(Ans: \(C_0 = 135.7, D = 0.448\text{ m}, L = 0.246\text{ m}\))*
2. *(Module II)* Calculate the core area, circumscribing diameter \(d\), and window area \(A_w\) of a \(100\text{ kVA}, 11\text{ kV}/415\text{ V}, 50\text{ Hz}\), 3-phase core-type transformer (\(K=0.45, B_m=1.25\text{ T}, \delta=2.4\text{ A/mm}^2, K_w=0.28\), 2-step cruciform core \(K_s=0.56\)). *(Ans: \(E_t = 4.5\text{ V}, A_i = 0.0162\text{ m}^2, d = 0.170\text{ m}, A_w = 0.0442\text{ m}^2\))*
3. *(Module III)* A 3-phase, 4-pole, 50 Hz induction motor has \(I_s = 16\text{ A}\), \(T_s = 180\) turns/phase, \(K_{ws} = 0.955\), \(\cos\phi_r = 0.86\), and \(S_2 = 34\) rotor bars. Find rotor bar and end-ring currents. *(Ans: \(I_b = 417.6\text{ A}, I_e = 1129.8\text{ A}\))*
4. *(Module IV)* An office room \(10\text{ m} \times 6\text{ m}\) needs \(400\text{ lux}\) using LED battens of \(3600\text{ lm}\) each (\(\text{UF}=0.60, \text{MF}=0.85\)). Find the minimum number of luminaires required. *(Ans: \(N = 13.07 \rightarrow 14\) or \(15\) luminaires)*
5. *(Module V)* Compute permissible \(E_{\text{touch},50}\) and \(E_{\text{step},50}\) for an EHT substation with \(\rho_s = 2500\;\Omega\text{-m}\), \(C_s = 0.80\), and backup clearing time \(t_s = 0.25\text{ s}\). *(Ans: \(E_{\text{touch},50} = 928\text{ V}, E_{\text{step},50} = 3016\text{ V}\))*
