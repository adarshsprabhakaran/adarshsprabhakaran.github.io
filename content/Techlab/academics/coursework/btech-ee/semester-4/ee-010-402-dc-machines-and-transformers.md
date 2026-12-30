---
title: "EE 010 402 — DC Machines and Transformers"
linkTitle: "DC Machines and Transformers"
weight: 20
description: "MGU B.Tech EE (2010 Scheme) · Semester 4 · EE 010 402 — DC Machines and Transformers (4 credits)."
tags: ["B.Tech EE", "Semester 4", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 402`
- **Semester:** Semester 4
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 17–18)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- Understanding the basic working principles of DC machines and Transformers
- Analysing the performance of DC machines and Transformers

### Module I — (10 hours)

DC Machines: Constructional features – principle of operation of DC generator - armature
winding - types - e.m.f. equation - armature reaction – effects of armature reaction -
demagnetizing and cross magnetizing ampere- turns - compensating winding -
commutation – methods to improve commutation – e.m.f. in coil undergoing commutation –
reactance e.m.f.- effect of brush shift- inter poles.

### Module II — (12 hours)

DC Generator: Types of excitation – separately excited- self excited shunt, series and
compound machines – the magnetization curve – condition for self excitation- field critical
resistance- critical speed- load characteristics of generators – load critical resistance – voltage
regulation - parallel operation of shunt, series and compound generators – power flow
diagram- losses and efficiency- condition for maximum efficiency- applications.

### Module III — (15 hours)

DC Motors: principle of operation of DC motor – developed torque - performance
characteristics and operating characteristics of shunt, series and compound motors.
Starting – three point and four point starters – design of starter resistance for shunt motor -
methods of speed control of shunt , series and compound motors – solid state speed control
(block diagram) – power flow diagram- losses and efficiency- testing of D C machines –
Swinburne's test - Hopkinson's test - Field's test – retardation test- applications

### Module IV — (14 hours)

Single Phase transformers: Principle of operation - constructional details - e.m.f equation -
operation on no load - magnetizing current wave form - load operation - phasor diagram -
equivalent circuit – per unit impedance - losses and efficiency - condition for maximum
efficiency – voltage regulation- approximate expression for voltage regulation- harmonics in
single phase transformers - OC and SC tests - Sumpner's tests - parallel operation –
applications.

### Module V — (9 hours)

Three phase transformers: Constructional details- choice of transformer connections- Scott
connection (three phase to two phase only) - oscillating neutral- tertiary winding - vector
groups- equivalent circuits- tap changing transformers- no load tap changing – on load tap
changing- cooling of transformers.
Distribution transformers- all day efficiency- auto transformers- saving of copper-
applications.

## Text Books

1. Dr. P S Bimbhra, Electrical Machinery, Khanna Publishers
2. Clayton and Hancock, The Performance and design of DC Machines, ELBS/CBS
Publishers,Delhi

## References

1. Alexander Langsdorf A S, Theory of AC Machinery, Tata McGraw-Hill
2. J B Gupta, Electrical Machines , S K Kataria and Son
3. Fitzgerald, Kingsley, Electric machinery, 6e, Tata McGraw – Hill Education, New
Delhi, 2003
4. Say M G, Performance and design of AC Machines, ELBS
5. Nagarath I J and Kothari D P, Electrical Machines ,4e, Tata McGraw- Hill
Education, New Delhi, 2010
6. Vincent Deltoro, Electrical Machines and Power System, Prentice Hall

## Notes & Resources

### Lecture Notes: Module I — DC Machine Construction, Armature Reaction & Commutation

A DC machine is a doubly-excited rotating electromechanical energy converter: the **stator (field)** produces stationary magnetic poles, and the **rotor (armature)** carries current-conducting coils connected to a **commutator** that rectifies induced AC into unidirectional DC (generator mode) or reverses coil current under each pole (motor mode).

#### 1.1 Constructional Features & Armature Windings

- **Yoke (Frame):** Cast iron (small machines) or rolled/cast steel (large machines); provides mechanical protection and the return path for magnetic flux.
- **Pole Cores & Pole Shoes:** Laminated silicon steel shoes spread flux uniformly across the air gap and reduce reluctance and eddy-current loss.
- **Armature Core:** Slotted cylinder built of 0.35–0.5 mm silicon-steel laminations insulated with varnish to suppress eddy currents.
- **Commutator & Brushes:** Hard-drawn copper segments separated by mica insulation; carbon/graphite brushes collect current with controlled contact drop (\(\approx 1\text{ V}\) per brush, \(2\text{ V}\) total).

| Feature | Lap Winding | Wave Winding |
|---|---|---|
| Parallel paths \(A\) | \(A = P\) | \(A = 2\) |
| Brush pairs needed | \(P\) brushes | 2 (can use \(P\) to reduce current/brush) |
| Application | Low-voltage, high-current machines | High-voltage, low-current machines |
| Equalizer rings | Required (prevents circulating currents) | Not required |

#### 1.2 EMF Equation

If \(\Phi\) = flux per pole (Wb), \(P\) = number of poles, \(Z\) = total armature conductors, \(A\) = number of parallel paths, and \(N\) = speed (rpm):
- Flux cut by one conductor per revolution \(= P\Phi\).
- Time per revolution \(= 60/N\text{ s}\).
- Average EMF per conductor \(= \dfrac{P\Phi N}{60}\text{ V}\).
- Conductors in series per parallel path \(= Z/A\).

$$E_g = \frac{\Phi Z N P}{60 A}\text{ V}$$

#### 1.3 Armature Reaction & Compensating Windings

Current flowing in the armature conductors establishes its own MMF (\(\vec{F}_a\)) directed along the **brush axis (quadrature axis)**, orthogonal to the main field MMF (\(\vec{F}_f\)). Combining \(\vec{F}_a\) and \(\vec{F}_f\) produces two effects:
1. **Cross-magnetizing effect:** Distorts main air-gap flux (strengthens trailing pole tip, weakens leading pole tip), shifting the **Magnetic Neutral Axis (MNA)** forward in a generator and backward in a motor.
2. **Demagnetizing effect:** Reduces total net flux per pole due to saturation at the trailing pole tip and when brushes are shifted by mechanical angle \(\theta_m = \frac{2\theta_e}{P}\) to track the MNA.

For total armature current \(I_a\) and conductor current \(I = I_a/A\):

$$\text{AT}_{\text{total/pole}} = \frac{Z I}{2 P}, \qquad \text{AT}_{d/\text{pole}} = Z I \cdot \frac{\theta_m}{360^\circ}, \qquad \text{AT}_{c/\text{pole}} = Z I \left(\frac{1}{2P} - \frac{\theta_m}{360^\circ}\right)$$

**Compensating windings** are embedded in pole-shoe slots and connected in series with the armature to carry current opposite to the armature conductors under the pole face, canceling cross-magnetization:

$$\text{AT}_{\text{comp/pole}} = \frac{Z I}{2P} \times \frac{\text{Pole Arc}}{\text{Pole Pitch}}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: field + armature MMF vectors & MNA shift -->
  <circle cx="160" cy="110" r="82" fill="none" stroke="currentColor" stroke-width="2" opacity="0.5"/>
  <!-- N and S poles -->
  <path d="M52,65 L86,78 A82,82 0 0,0 86,142 L52,155 Z" fill="#ef4444" fill-opacity="0.2" stroke="#ef4444" stroke-width="1.6"/>
  <text x="68" y="115" font-size="14" font-weight="700" fill="#ef4444" text-anchor="middle">N</text>
  <path d="M268,65 L234,78 A82,82 0 0,1 234,142 L268,155 Z" fill="#3b82f6" fill-opacity="0.2" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="252" y="115" font-size="14" font-weight="700" fill="#3b82f6" text-anchor="middle">S</text>
  <!-- GNA vertical -->
  <line x1="160" y1="16" x2="160" y2="204" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5,4" opacity="0.65"/>
  <text x="160" y="12" font-size="10.5" fill="currentColor" text-anchor="middle">GNA</text>
  <!-- Shifted MNA -->
  <line x1="128" y1="22" x2="192" y2="198" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="6,3"/>
  <text x="116" y="26" font-size="10.5" font-weight="600" fill="#f59e0b" text-anchor="end">MNA (shift θ)</text>
  <!-- Main flux -->
  <line x1="94" y1="110" x2="224" y2="110" stroke="#10b981" stroke-width="2"/>
  <polygon points="222,105 232,110 222,115" fill="#10b981"/>
  <text x="195" y="102" font-size="10.5" fill="#10b981" font-weight="600">Φₘ</text>
  <!-- Armature flux vector downward -->
  <line x1="160" y1="110" x2="160" y2="168" stroke="#8b5cf6" stroke-width="2"/>
  <polygon points="155,166 160,176 165,166" fill="#8b5cf6"/>
  <text x="168" y="166" font-size="10.5" fill="#8b5cf6" font-weight="600">Φₐ</text>
  <!-- Armature circle & commutator -->
  <circle cx="160" cy="110" r="46" fill="rgba(148,163,184,0.12)" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="160" cy="110" r="14" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="160" y="214" font-size="11" fill="currentColor" text-anchor="middle" opacity="0.85">Generator rotation: CW → MNA shifts forward</text>
  <!-- Right: Commutation current reversal -->
  <line x1="340" y1="108" x2="610" y2="108" stroke="currentColor" stroke-width="1.2" opacity="0.7"/>
  <line x1="375" y1="28" x2="375" y2="188" stroke="currentColor" stroke-width="1.2" opacity="0.7"/>
  <text x="490" y="20" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Current Reversal During Commutation (t_c)</text>
  <!-- +I and -I levels -->
  <line x1="375" y1="54" x2="575" y2="54" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,3" opacity="0.4"/>
  <line x1="375" y1="162" x2="575" y2="162" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,3" opacity="0.4"/>
  <text x="368" y="58" font-size="10.5" fill="currentColor" text-anchor="end">+I</text>
  <text x="368" y="166" font-size="10.5" fill="currentColor" text-anchor="end">-I</text>
  <!-- Linear (ideal) commutation -->
  <polyline points="375,54 415,54 545,162 595,162" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <!-- Under-commutation (delayed) -->
  <path d="M415,54 Q515,58 545,162" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Over-commutation -->
  <path d="M415,54 Q438,145 545,162" fill="none" stroke="#3b82f6" stroke-width="1.9" stroke-dasharray="4,3"/>
  <text x="495" y="72" font-size="10" fill="#ef4444" font-weight="600">Under-commutation (sparking)</text>
  <text x="424" y="138" font-size="10" fill="#3b82f6" font-weight="600">Over-commutation</text>
  <text x="488" y="122" font-size="10" fill="#10b981" font-weight="600">Linear (ideal)</text>
  <text x="480" y="198" font-size="10.5" fill="currentColor" text-anchor="middle" opacity="0.85">Time t (0 to t_c)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: (Left) Armature reaction MMF shifts the MNA in the direction of rotation in a generator; (Right) Ideal linear vs under- and over-commutation coil current reversal.</figcaption></figure>

#### 1.4 Commutation & Interpoles

During the brief commutation period \(t_c = \dfrac{W_b - W_m}{v_c}\), current in a short-circuited armature coil reverses from \(+I\) to \(-I\). The coil self-inductance \(L\) generates a **reactance voltage**:

$$e_r = L \frac{2I}{t_c}\text{ (linear commutation)}, \qquad e_r = 1.11 \cdot L \frac{2I}{t_c}\text{ (sinusoidal commutation)}$$

**Methods to improve commutation:**
1. **Resistance commutation:** High-resistance carbon brushes force linear reversal.
2. **Voltage commutation (Interpoles / Commutating Poles):** Narrow poles placed midway between main poles on the GNA, connected in series with the armature, induce a **commutating EMF** equal and opposite to \(e_r\) across all loads. In a **generator**, an interpole has the same polarity as the **next** main pole ahead; in a **motor**, the same polarity as the **previous** main pole behind.
3. **Brush shift** (older method, fixed load only; introduces demagnetization).

#### Worked Problem 1.1 — EMF & Armature Reaction Ampere-Turns

**Problem:** A 4-pole, wave-wound DC generator has 480 armature conductors and runs at \(1000\text{ rpm}\) with a flux per pole of \(0.02\text{ Wb}\). If it delivers \(100\text{ A}\) with brushes shifted \(12^\circ\text{ electrical}\) ahead of the GNA, calculate (a) generated EMF, (b) demagnetizing AT/pole, and (c) cross-magnetizing AT/pole.

- **Given:** \(P = 4\), \(Z = 480\), \(A = 2\) (wave), \(\Phi = 0.02\text{ Wb}\), \(N = 1000\text{ rpm}\), \(I_a = 100\text{ A}\), \(\theta_e = 12^\circ\).
- **Step 1 — Generated EMF:**
  $$E_g = \frac{0.02 \times 480 \times 1000 \times 4}{60 \times 2} = \frac{38{,}400}{120} = 320\text{ V}$$
- **Step 2 — Conductor current & mechanical shift:**
  $$I = \frac{I_a}{A} = \frac{100}{2} = 50\text{ A}, \qquad \theta_m = \frac{2\theta_e}{P} = \frac{2 \times 12^\circ}{4} = 6^\circ$$
- **Step 3 — Demagnetizing & Cross-magnetizing AT/pole:**
  $$\text{AT}_{d/\text{pole}} = Z I \frac{\theta_m}{360^\circ} = 480 \times 50 \times \frac{6}{360} = 400\text{ AT/pole}$$
  $$\text{AT}_{\text{total/pole}} = \frac{Z I}{2P} = \frac{480 \times 50}{8} = 3000\text{ AT/pole}$$
  $$\text{AT}_{c/\text{pole}} = 3000 - 400 = 2600\text{ AT/pole}$$
- **Answer:** \(E_g = 320\text{ V}\), \(\text{AT}_{d/\text{pole}} = 400\text{ AT}\), \(\text{AT}_{c/\text{pole}} = 2600\text{ AT}\).

---

### Lecture Notes: Module II — DC Generators

#### 2.1 Excitation Types & Steady-State Equations

| Generator Type | Field Connection | Voltage Equation (neglecting brush drop \(V_b\)) |
|---|---|---|
| **Separately Excited** | External DC supply | \(V_t = E_g - I_a R_a\) |
| **Shunt** | Across armature | \(I_a = I_L + I_f,\;\; I_f = V_t/R_f,\;\; V_t = E_g - I_a R_a\) |
| **Series** | In series with armature | \(I_a = I_L = I_{se},\;\; V_t = E_g - I_a(R_a + R_{se})\) |
| **Long-Shunt Compound** | Shunt across \(R_a + R_{se}\) | \(I_a = I_L + I_f,\;\; V_t = E_g - I_a(R_a + R_{se})\) |
| **Short-Shunt Compound** | Shunt across armature only | \(I_a = I_L + I_f,\;\; V_t = E_g - I_a R_a - I_L R_{se}\) |

#### 2.2 Open-Circuit Characteristic (OCC), Self-Excitation & Critical Parameters

The **magnetization curve (OCC)** plots no-load EMF \(E_0\) vs field current \(I_f\) at constant speed \(N\). It starts slightly above zero due to **residual magnetism**.

**Conditions for self-excitation (voltage build-up):**
1. Residual magnetism must be present in the poles.
2. Field winding polarity must **aid** residual flux (correct connection).
3. Total field resistance \(R_f\) must be **less than the critical field resistance \(R_{fc}\)** (the slope of the tangent to the linear part of the OCC).
4. Speed \(N\) must exceed the **critical speed \(N_c\)** for the given \(R_f\): \(N_c = N \cdot \dfrac{R_f}{R_{fc}}\).
5. On load, load resistance must exceed **critical load resistance \(R_{Lc}\)** (otherwise the shunt generator collapses its voltage).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: OCC & critical resistance -->
  <text x="160" y="20" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">OCC &amp; Self-Excitation Build-up</text>
  <line x1="45" y1="180" x2="290" y2="180" stroke="currentColor" stroke-width="1.3" opacity="0.8"/>
  <line x1="45" y1="180" x2="45" y2="30" stroke="currentColor" stroke-width="1.3" opacity="0.8"/>
  <!-- OCC curve -->
  <path d="M45,168 Q115,105 160,72 Q210,48 282,42" fill="none" stroke="#3b82f6" stroke-width="2.5"/>
  <!-- Critical field resistance line (tangent) -->
  <line x1="45" y1="180" x2="205" y2="28" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="6,3"/>
  <text x="195" y="42" font-size="10.5" fill="#ef4444" font-weight="600">R_fc (critical)</text>
  <!-- Normal Rf line -->
  <line x1="45" y1="180" x2="275" y2="48" stroke="#10b981" stroke-width="1.9"/>
  <circle cx="268" cy="52" r="3.5" fill="#10b981"/>
  <text x="275" y="64" font-size="10" fill="#10b981" font-weight="600">E₀ (settled)</text>
  <!-- Build-up staircase -->
  <polyline points="45,168 68,168 68,149 98,149 98,125 140,125 140,92" fill="none" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="170" y="198" font-size="10.5" fill="currentColor" text-anchor="middle">Field Current I_f</text>
  <text x="22" y="105" font-size="10.5" fill="currentColor" text-anchor="middle" transform="rotate(-90 22 105)">E₀ (V)</text>
  <text x="36" y="166" font-size="9" fill="currentColor" text-anchor="end">E_res</text>
  <!-- Right: External characteristics -->
  <text x="480" y="20" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">External Load Characteristics (V_t vs I_L)</text>
  <line x1="360" y1="180" x2="610" y2="180" stroke="currentColor" stroke-width="1.3" opacity="0.8"/>
  <line x1="360" y1="180" x2="360" y2="30" stroke="currentColor" stroke-width="1.3" opacity="0.8"/>
  <!-- Over-compound -->
  <path d="M360,72 Q465,60 570,56" fill="none" stroke="#8b5cf6" stroke-width="2"/>
  <text x="568" y="49" font-size="9.5" fill="#8b5cf6" font-weight="600" text-anchor="end">Over-compound</text>
  <!-- Flat-compound -->
  <path d="M360,72 Q465,68 570,73" fill="none" stroke="#10b981" stroke-width="2"/>
  <text x="595" y="76" font-size="9.5" fill="#10b981" font-weight="600" text-anchor="end">Flat</text>
  <!-- Separately excited -->
  <line x1="360" y1="72" x2="570" y2="108" stroke="#3b82f6" stroke-width="2"/>
  <text x="596" y="106" font-size="9.5" fill="#3b82f6" font-weight="600" text-anchor="end">Sep. exc.</text>
  <!-- Shunt droop -->
  <path d="M360,72 Q475,86 525,118 Q548,142 505,162" fill="none" stroke="#ef4444" stroke-width="2.1"/>
  <text x="530" y="150" font-size="9.5" fill="#ef4444" font-weight="600">Shunt</text>
  <!-- Series rising -->
  <path d="M360,168 Q415,120 465,78 Q505,58 535,66" fill="none" stroke="#f59e0b" stroke-width="1.9" stroke-dasharray="5,3"/>
  <text x="418" y="144" font-size="9.5" fill="#f59e0b" font-weight="600">Series</text>
  <text x="485" y="198" font-size="10.5" fill="currentColor" text-anchor="middle">Load Current I_L</text>
  <text x="342" y="105" font-size="10.5" fill="currentColor" text-anchor="middle" transform="rotate(-90 342 105)">V_t (V)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: (Left) Magnetization curve showing voltage build-up to the intersection of the field-resistance line and critical resistance tangent; (Right) External V_t–I_L characteristics of DC generators.</figcaption></figure>

#### 2.3 Losses, Power Flow, Efficiency & Parallel Operation

- **Voltage Regulation:** \(\%\text{VR} = \dfrac{V_{\text{NL}} - V_{\text{FL}}}{V_{\text{FL}}} \times 100\%\).
- **Power Flow (Generator):**
  $$P_{\text{mech,in}} \xrightarrow{-\text{rotational (iron+mech)}} P_{\text{elec,dev}} = E_g I_a \xrightarrow{-\text{copper }(I_a^2 R_a + V_b I_a + V_t I_f)} P_{\text{out}} = V_t I_L$$
- **Maximum Efficiency Condition:** Variable copper loss equals constant loss (\(P_c = P_{\text{iron}} + P_{\text{mech}} + P_{\text{shunt field}}\)):
  $$I_a^2 R_a = P_c \implies I_a = \sqrt{\frac{P_c}{R_a}}$$
- **Parallel Operation:**
  - *Shunt generators* have naturally drooping \(V_t\text{–}I_L\) curves, so load sharing is **inherently stable**.
  - *Series & over-compound generators* have rising curves, so an **equalizer bar** connecting series field terminals in parallel is mandatory to prevent runaway load transfer.

#### Worked Problem 2.1 — DC Shunt Generator Efficiency

**Problem:** A \(250\text{ V}\), \(100\text{ A}\) DC shunt generator has \(R_a = 0.08\text{ }\Omega\), \(R_f = 125\text{ }\Omega\), total brush drop \(2\text{ V}\), and rotational (stray) losses of \(1200\text{ W}\). Find (a) \(E_g\), (b) full-load efficiency, and (c) armature current for maximum efficiency.

- **Step 1 — Currents & EMF:**
  $$I_f = \frac{250}{125} = 2\text{ A}, \qquad I_a = I_L + I_f = 102\text{ A}$$
  $$E_g = V_t + I_a R_a + V_b = 250 + 102(0.08) + 2 = 260.16\text{ V}$$
- **Step 2 — Losses & Efficiency:**
  - \(P_{\text{out}} = 250 \times 100 = 25{,}000\text{ W}\)
  - \(P_{\text{cu},a} = 102^2 \times 0.08 = 832.32\text{ W}\)
  - \(P_{\text{cu},f} = 250 \times 2 = 500\text{ W}\)
  - \(P_{\text{brush}} = 2 \times 102 = 204\text{ W}\)
  - \(P_{\text{in}} = 25{,}000 + 832.32 + 500 + 204 + 1200 = 27{,}736.32\text{ W}\)
  $$\eta = \frac{25{,}000}{27{,}736.32} \times 100\% = 90.13\%$$
- **Step 3 — Max Efficiency Current:**
  $$P_c = 1200 + 500 = 1700\text{ W} \implies I_a = \sqrt{\frac{1700}{0.08}} = 145.77\text{ A}$$

---

### Lecture Notes: Module III — DC Motors, Starters, Speed Control & Testing

#### 3.1 Back EMF, Torque & Speed Equations

When armature conductors carry current \(I_a\) in a magnetic field \(\Phi\), the Lorentz force develops electromagnetic torque \(T_e\). Simultaneously, rotation induces **back EMF** \(E_b = \dfrac{\Phi Z N P}{60 A}\) opposing the supply voltage \(V\):

$$V = E_b + I_a R_a, \qquad T_e = \frac{E_b I_a}{\omega} = \frac{P Z}{2\pi A}\Phi I_a = K_t \Phi I_a, \qquad N \propto \frac{V - I_a R_a}{\Phi}$$

- **DC Shunt Motor:** Constant \(\Phi \implies T_e \propto I_a\), nearly constant speed from no-load to full-load (lathes, blowers, pumps).
- **DC Series Motor:** \(\Phi \propto I_a\) (unsaturated) \(\implies T_e \propto I_a^2\), huge starting torque, dangerously high no-load speed — **never start unloaded!** (traction, cranes, hoists).
- **Cumulative Compound Motor:** High starting torque plus safe no-load speed limit (rolling mills, presses).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: Shunt motor equivalent circuit -->
  <text x="155" y="19" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">DC Shunt Motor Model</text>
  <!-- Supply V -->
  <line x1="32" y1="54" x2="170" y2="54" stroke="currentColor" stroke-width="1.8"/>
  <line x1="32" y1="168" x2="170" y2="168" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="32" cy="54" r="3" fill="currentColor"/>
  <circle cx="32" cy="168" r="3" fill="currentColor"/>
  <text x="24" y="58" font-size="11" fill="currentColor" text-anchor="end">+</text>
  <text x="24" y="172" font-size="11" fill="currentColor" text-anchor="end">−</text>
  <text x="20" y="114" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">V</text>
  <!-- Current arrow IL -->
  <polygon points="78,50 88,54 78,58" fill="#3b82f6"/>
  <text x="82" y="45" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">I_L</text>
  <!-- Shunt field branch -->
  <line x1="115" y1="54" x2="115" y2="85" stroke="currentColor" stroke-width="1.6"/>
  <rect x="105" y="85" width="20" height="48" fill="none" stroke="#10b981" stroke-width="1.9" rx="3"/>
  <text x="97" y="113" font-size="10.5" fill="#10b981" font-weight="600" text-anchor="end">R_f</text>
  <line x1="115" y1="133" x2="115" y2="168" stroke="currentColor" stroke-width="1.6"/>
  <!-- Armature branch -->
  <line x1="210" y1="54" x2="210" y2="72" stroke="currentColor" stroke-width="1.6"/>
  <line x1="170" y1="54" x2="210" y2="54" stroke="currentColor" stroke-width="1.8"/>
  <line x1="170" y1="168" x2="210" y2="168" stroke="currentColor" stroke-width="1.8"/>
  <rect x="200" y="72" width="20" height="28" fill="none" stroke="#ef4444" stroke-width="1.8" rx="2"/>
  <text x="228" y="90" font-size="10.5" fill="#ef4444" font-weight="600">R_a</text>
  <line x1="210" y1="100" x2="210" y2="111" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="210" cy="131" r="20" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2"/>
  <text x="210" y="135" font-size="11.5" font-weight="700" fill="#3b82f6" text-anchor="middle">E_b</text>
  <line x1="210" y1="151" x2="210" y2="168" stroke="currentColor" stroke-width="1.6"/>
  <text x="168" y="198" font-size="10.5" fill="currentColor" text-anchor="middle" opacity="0.85">V = E_b + I_a R_a,  I_L = I_a + I_f</text>
  <!-- Right: Speed-Torque Characteristics -->
  <text x="480" y="19" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Speed–Torque Characteristics (N vs T_e)</text>
  <line x1="355" y1="176" x2="610" y2="176" stroke="currentColor" stroke-width="1.3" opacity="0.8"/>
  <line x1="355" y1="176" x2="355" y2="30" stroke="currentColor" stroke-width="1.3" opacity="0.8"/>
  <!-- Shunt -->
  <line x1="355" y1="88" x2="585" y2="108" stroke="#3b82f6" stroke-width="2.3"/>
  <text x="588" y="112" font-size="10" fill="#3b82f6" font-weight="600">Shunt</text>
  <!-- Cum. compound -->
  <path d="M355,66 Q455,105 585,134" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <text x="590" y="140" font-size="10" fill="#10b981" font-weight="600" text-anchor="end">Cum. comp.</text>
  <!-- Diff. compound -->
  <path d="M355,88 Q465,78 545,42" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="550" y="46" font-size="10" fill="#8b5cf6" font-weight="600">Diff. comp.</text>
  <!-- Series -->
  <path d="M372,36 Q388,125 460,152 Q525,164 590,168" fill="none" stroke="#ef4444" stroke-width="2.3"/>
  <text x="416" y="156" font-size="10" fill="#ef4444" font-weight="600">Series (N ∝ 1/√T)</text>
  <text x="482" y="198" font-size="10.5" fill="currentColor" text-anchor="middle">Electromagnetic Torque T_e</text>
  <text x="338" y="105" font-size="10.5" fill="currentColor" text-anchor="middle" transform="rotate(-90 338 105)">Speed N</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: (Left) DC shunt motor steady-state equivalent circuit; (Right) Speed–torque characteristics comparing shunt, series, cumulative, and differential compound motors.</figcaption></figure>

#### 3.2 Starting, Starter Design & Solid-State Speed Control

At standstill \(N = 0 \implies E_b = 0\), so direct-on-line starting causes destructive inrush current \(I_{\text{start}} = V/R_a\) (often 10–20× rated current).
- **3-Point Starter:** Terminals `L`, `F`, `A`; **No-Volt Coil (NVC)** in series with shunt field trips handle on supply loss or field-open; **Overload Coil (OLC)** shorts NVC on overcurrent. *Limitation:* field-weakening speed control drops NVC current, causing nuisance tripping.
- **4-Point Starter:** Separates NVC onto its own current-limited branch across `L` and `N`, permitting wide field-weakening speed control safely.
- **Graded Starter Resistance Design (\(n\) sections):** Current oscillates between \(I_1 = I_{\max}\) and \(I_2 = I_{\min}\) with geometric ratio \(\alpha = I_1/I_2\):
  $$R_1 = \frac{V}{I_1}, \qquad \frac{R_1}{R_a} = \alpha^n, \qquad r_k = R_k - R_{k+1}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: 3-point starter concept -->
  <text x="165" y="19" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">3-Point Shunt Motor Starter (Simplified)</text>
  <rect x="35" y="34" width="265" height="122" rx="8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.5"/>
  <!-- Studs -->
  <rect x="95" y="60" width="26" height="14" fill="none" stroke="#ef4444" stroke-width="1.6"/>
  <rect x="135" y="60" width="26" height="14" fill="none" stroke="#ef4444" stroke-width="1.6"/>
  <rect x="175" y="60" width="26" height="14" fill="none" stroke="#ef4444" stroke-width="1.6"/>
  <rect x="215" y="60" width="26" height="14" fill="none" stroke="#ef4444" stroke-width="1.6"/>
  <line x1="121" y1="67" x2="135" y2="67" stroke="#ef4444" stroke-width="1.5"/>
  <line x1="161" y1="67" x2="175" y2="67" stroke="#ef4444" stroke-width="1.5"/>
  <line x1="201" y1="67" x2="215" y2="67" stroke="#ef4444" stroke-width="1.5"/>
  <text x="168" y="52" font-size="10" fill="#ef4444" font-weight="600" text-anchor="middle">Graded resistors r₁, r₂, r₃, r₄</text>
  <!-- Terminals L, F, A -->
  <circle cx="58" cy="156" r="4" fill="#3b82f6"/>
  <text x="58" y="173" font-size="11" font-weight="700" fill="#3b82f6" text-anchor="middle">L</text>
  <circle cx="170" cy="156" r="4" fill="#10b981"/>
  <text x="170" y="173" font-size="11" font-weight="700" fill="#10b981" text-anchor="middle">F</text>
  <circle cx="268" cy="156" r="4" fill="#ef4444"/>
  <text x="268" y="173" font-size="11" font-weight="700" fill="#ef4444" text-anchor="middle">A</text>
  <!-- Handle + OLC + NVC -->
  <rect x="44" y="106" width="28" height="22" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="58" y="121" font-size="9" font-weight="700" fill="#f59e0b" text-anchor="middle">OLC</text>
  <line x1="58" y1="156" x2="58" y2="128" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="58,106 58,92 108,92 108,74" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="108" cy="92" r="3.5" fill="currentColor"/>
  <text x="116" y="100" font-size="9" fill="currentColor">Handle</text>
  <!-- NVC on F path -->
  <rect x="155" y="108" width="30" height="22" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/>
  <text x="170" y="123" font-size="9" font-weight="700" fill="#10b981" text-anchor="middle">NVC</text>
  <polyline points="95,67 88,67 88,119 155,119" fill="none" stroke="#10b981" stroke-width="1.4"/>
  <line x1="170" y1="130" x2="170" y2="156" stroke="#10b981" stroke-width="1.5"/>
  <polyline points="241,67 268,67 268,156" fill="none" stroke="#ef4444" stroke-width="1.5"/>
  <!-- Right: Solid-state speed control block diagram -->
  <text x="482" y="19" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Closed-Loop Solid-State DC Drive</text>
  <rect x="342" y="54" width="66" height="36" rx="5" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="375" y="70" font-size="9.5" font-weight="600" fill="currentColor" text-anchor="middle">Speed</text>
  <text x="375" y="82" font-size="9.5" font-weight="600" fill="currentColor" text-anchor="middle">Ctrl (PI)</text>
  <rect x="430" y="54" width="84" height="36" rx="5" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="472" y="70" font-size="9.5" font-weight="600" fill="currentColor" text-anchor="middle">SCR Rectifier /</text>
  <text x="472" y="82" font-size="9.5" font-weight="600" fill="currentColor" text-anchor="middle">DC Chopper</text>
  <circle cx="570" cy="72" r="24" fill="rgba(16,185,129,0.15)" stroke="#10b981" stroke-width="2"/>
  <text x="570" y="70" font-size="10.5" font-weight="700" fill="#10b981" text-anchor="middle">DC</text>
  <text x="570" y="82" font-size="9.5" font-weight="700" fill="#10b981" text-anchor="middle">Motor</text>
  <rect x="436" y="128" width="76" height="28" rx="5" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="474" y="146" font-size="9.5" font-weight="600" fill="currentColor" text-anchor="middle">Tacho / Enc.</text>
  <!-- Arrows -->
  <line x1="316" y1="72" x2="342" y2="72" stroke="currentColor" stroke-width="1.6"/>
  <line x1="408" y1="72" x2="430" y2="72" stroke="currentColor" stroke-width="1.6"/>
  <line x1="514" y1="72" x2="546" y2="72" stroke="currentColor" stroke-width="1.6"/>
  <polyline points="570,96 570,142 512,142" fill="none" stroke="#8b5cf6" stroke-width="1.5"/>
  <polyline points="436,142 328,142 328,72" fill="none" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="322" y="64" font-size="9" fill="currentColor" text-anchor="middle">ω_ref</text>
  <text x="336" y="136" font-size="9" fill="#8b5cf6" font-weight="600">−</text>
  <text x="472" y="110" font-size="9.5" fill="currentColor" text-anchor="middle" opacity="0.8">Firing angle α / duty cycle D</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.2: (Left) Functional layout of a 3-point DC shunt motor starter; (Right) Block diagram of closed-loop solid-state speed control using a controlled rectifier or chopper.</figcaption></figure>

#### 3.3 Speed Control Methods & Testing of DC Machines

- **Armature-voltage control** (Ward-Leonard or thyristor/chopper): Constant-torque drive **below base speed**.
- **Field-flux control** (field rheostat): Constant-power drive **above base speed**.
- **Armature-resistance control:** Inefficient; used only for short-time speed reduction below base speed.

| Test | Type | Applicable To | Key Advantage / Limitation |
|---|---|---|---|
| **Swinburne's Test** | Indirect (no-load) | Shunt/compound motors | Very economical; cannot detect stray-load loss or commutation issues; **not for series motors** |
| **Hopkinson's Test** | Regenerative (back-to-back) | Two identical shunt machines | Full-load thermal & commutation test drawing only losses from supply |
| **Field's Test** | Direct load | Two identical series motors | Full-load series test without regenerative coupling |
| **Retardation Test** | Coast-down | Shunt machines | Separates iron/windage/friction rotational losses from \(J\omega \frac{d\omega}{dt}\) |

#### Worked Problem 3.1 — Field-Weakening & 4-Section Starter Design

**Part (a):** A \(220\text{ V}\) DC shunt motor has \(R_a = 0.4\text{ }\Omega\), \(I_a = 40\text{ A}\) at \(1200\text{ rpm}\). If field flux is weakened by \(20\%\) at constant load torque, find the new speed.
- Initially: \(E_{b1} = 220 - 40(0.4) = 204\text{ V}\), \(\;T = \dfrac{204 \times 40}{2\pi(1200)/60} = 64.94\text{ N}\cdot\text{m}\).
- Constant torque \(\implies \Phi_2 I_{a2} = \Phi_1 I_{a1} \implies I_{a2} = \dfrac{40}{0.8} = 50\text{ A}\).
- \(E_{b2} = 220 - 50(0.4) = 200\text{ V}\).
- New speed: \(N_2 = N_1 \dfrac{E_{b2}}{E_{b1}} \dfrac{\Phi_1}{\Phi_2} = 1200 \times \dfrac{200}{204} \times \dfrac{1}{0.8} = 1470.6\text{ rpm}\).

**Part (b):** Design a 4-section (5-stud) starter for a \(220\text{ V}\) shunt motor with \(R_a = 0.5\text{ }\Omega\) limiting peak current to \(44\text{ A}\).
- Total starting resistance: \(R_1 = \dfrac{220}{44} = 5.00\text{ }\Omega\).
- Ratio: \(\alpha = \left(\dfrac{R_1}{R_a}\right)^{1/4} = \left(\dfrac{5.0}{0.5}\right)^{0.25} = 1.7783\).
- Successive total resistances: \(R_1 = 5.000,\; R_2 = 2.812,\; R_3 = 1.581,\; R_4 = 0.889,\; R_5 = 0.500\text{ }\Omega\).
- Section resistances: \(r_1 = 2.188\text{ }\Omega,\; r_2 = 1.231\text{ }\Omega,\; r_3 = 0.692\text{ }\Omega,\; r_4 = 0.389\text{ }\Omega\) (sum \(= 4.50\text{ }\Omega\)).

---

### Lecture Notes: Module IV — Single-Phase Transformers

A **single-phase transformer** is a static electromagnetic device that transfers AC power between magnetically coupled circuits at constant frequency.

#### 4.1 EMF Equation, No-Load Current & Harmonics

With sinusoidal flux \(\phi(t) = \Phi_m \sin(\omega t)\) linking \(N_1\) primary and \(N_2\) secondary turns:

$$E_1 = \sqrt{2}\pi f N_1 \Phi_m = 4.44 f N_1 \Phi_m, \qquad E_2 = 4.44 f N_2 \Phi_m, \qquad K = \frac{N_2}{N_1} = \frac{E_2}{E_1} = \frac{I_1}{I_2}$$

- **No-load current \(I_0\):** Composed of core-loss component \(I_w = I_0\cos\phi_0\) (in phase with \(V_1\)) and magnetizing component \(I_\mu = I_0\sin\phi_0\) (lagging \(V_1\) by \(90^\circ\)).
- **Harmonics:** Because the core \(B\text{–}H\) curve saturates, maintaining sinusoidal flux demands a **peaky non-sinusoidal magnetizing current** dominated by the **3rd harmonic** (plus smaller 5th, 7th).

#### 4.2 Equivalent Circuit, Phasor Diagram & Per-Unit Impedance

Referring secondary quantities to the primary (turns ratio \(a = N_1/N_2 = 1/K\)): \(R_2' = a^2 R_2\), \(X_2' = a^2 X_2\), \(I_2' = I_2/a\). Approximate lumped series impedance: \(R_{01} = R_1 + R_2'\), \(X_{01} = X_1 + X_2'\).

**Per-unit impedance:**
$$Z_{\text{pu}} = \frac{Z_{\text{ohms}}}{Z_{\text{base}}}, \qquad Z_{\text{base}} = \frac{V_{\text{rated}}^2}{S_{\text{rated}}}$$
Remarkably, \(Z_{\text{pu}}\) is **identical** whether computed on the HV side or the LV side!

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: Exact equivalent circuit referred to primary -->
  <text x="175" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Equivalent Circuit (Referred to Primary)</text>
  <line x1="25" y1="68" x2="55" y2="68" stroke="currentColor" stroke-width="1.6"/>
  <rect x="55" y="59" width="30" height="18" fill="none" stroke="#ef4444" stroke-width="1.6"/>
  <text x="70" y="52" font-size="9.5" fill="#ef4444" text-anchor="middle">R₁</text>
  <path d="M85,68 Q92,55 99,68 Q106,55 113,68 Q120,55 127,68" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="106" y="52" font-size="9.5" fill="#3b82f6" text-anchor="middle">jX₁</text>
  <line x1="127" y1="68" x2="215" y2="68" stroke="currentColor" stroke-width="1.6"/>
  <!-- Shunt branch R0 || jX0 -->
  <line x1="168" y1="68" x2="168" y2="90" stroke="currentColor" stroke-width="1.4"/>
  <line x1="145" y1="90" x2="191" y2="90" stroke="currentColor" stroke-width="1.4"/>
  <rect x="137" y="102" width="16" height="32" fill="none" stroke="#ef4444" stroke-width="1.4"/>
  <line x1="145" y1="90" x2="145" y2="102" stroke="currentColor" stroke-width="1.3"/>
  <line x1="145" y1="134" x2="145" y2="148" stroke="currentColor" stroke-width="1.3"/>
  <text x="128" y="122" font-size="9.5" fill="#ef4444" text-anchor="end">R₀</text>
  <path d="M191,102 Q201,109 191,116 Q201,123 191,130" fill="none" stroke="#3b82f6" stroke-width="1.6"/>
  <line x1="191" y1="90" x2="191" y2="102" stroke="currentColor" stroke-width="1.3"/>
  <line x1="191" y1="130" x2="191" y2="148" stroke="currentColor" stroke-width="1.3"/>
  <text x="206" y="122" font-size="9.5" fill="#3b82f6">jX₀</text>
  <line x1="145" y1="148" x2="191" y2="148" stroke="currentColor" stroke-width="1.4"/>
  <line x1="168" y1="148" x2="168" y2="170" stroke="currentColor" stroke-width="1.4"/>
  <!-- Secondary referred -->
  <rect x="215" y="59" width="30" height="18" fill="none" stroke="#ef4444" stroke-width="1.6"/>
  <text x="230" y="52" font-size="9.5" fill="#ef4444" text-anchor="middle">R₂'</text>
  <path d="M245,68 Q252,55 259,68 Q266,55 273,68 Q280,55 287,68" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="266" y="52" font-size="9.5" fill="#3b82f6" text-anchor="middle">jX₂'</text>
  <line x1="287" y1="68" x2="322" y2="68" stroke="currentColor" stroke-width="1.6"/>
  <line x1="25" y1="170" x2="322" y2="170" stroke="currentColor" stroke-width="1.6"/>
  <text x="19" y="122" font-size="11" font-weight="600" fill="currentColor" text-anchor="end">V₁</text>
  <text x="328" y="122" font-size="11" font-weight="600" fill="#10b981">V₂'</text>
  <text x="175" y="196" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">R₀₁ = R₁ + R₂',  X₀₁ = X₁ + X₂' (Cantilever approx.)</text>
  <!-- Right: Lagging PF Phasor Diagram -->
  <text x="495" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Phasor Diagram (Lagging PF Load)</text>
  <!-- Flux reference -->
  <line x1="395" y1="125" x2="515" y2="125" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="520" y="128" font-size="10" fill="currentColor">Φ</text>
  <!-- E1 = E2' upward (rotated for clarity) -->
  <line x1="395" y1="125" x2="395" y2="45" stroke="#10b981" stroke-width="2"/>
  <polygon points="391,47 395,37 399,47" fill="#10b981"/>
  <text x="387" y="45" font-size="10.5" fill="#10b981" font-weight="600" text-anchor="end">V₂'</text>
  <!-- I2' lagging V2' -->
  <line x1="395" y1="125" x2="455" y2="85" stroke="#3b82f6" stroke-width="1.9"/>
  <text x="462" y="88" font-size="10" fill="#3b82f6" font-weight="600">I₂'</text>
  <!-- I2'R01 parallel to I2' -->
  <line x1="395" y1="45" x2="435" y2="18" stroke="#ef4444" stroke-width="1.8" opacity="0"/>
  <!-- Better drawn V2' along tilted angle -->
  <rect x="372" y="30" width="248" height="158" fill="none" stroke="none"/>
  <line x1="410" y1="158" x2="575" y2="158" stroke="currentColor" stroke-width="1.3" opacity="0.6"/>
  <text x="582" y="162" font-size="10" fill="currentColor">Φ (ref)</text>
  <line x1="410" y1="158" x2="515" y2="75" stroke="#10b981" stroke-width="2.2"/>
  <text x="470" y="128" font-size="10" fill="#10b981" font-weight="600">V₂'</text>
  <line x1="515" y1="75" x2="555" y2="66" stroke="#ef4444" stroke-width="2"/>
  <text x="536" y="61" font-size="9.5" fill="#ef4444" font-weight="600">I₂'R₀₁</text>
  <line x1="555" y1="66" x2="544" y2="34" stroke="#8b5cf6" stroke-width="2"/>
  <text x="554" y="48" font-size="9.5" fill="#8b5cf6" font-weight="600">jI₂'X₀₁</text>
  <line x1="410" y1="158" x2="544" y2="34" stroke="#f59e0b" stroke-width="2.4"/>
  <text x="462" y="80" font-size="11" fill="#f59e0b" font-weight="700">V₁</text>
  <text x="495" y="196" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">V₁ = V₂' + I₂'(R₀₁ + jX₀₁) (approx.)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: (Left) Exact equivalent circuit of a 1-phase transformer referred to primary; (Right) Simplified Kapp/approximate phasor diagram for lagging power-factor load.</figcaption></figure>

#### 4.3 Efficiency, Voltage Regulation & Testing

$$\eta = \frac{x S \cos\phi}{x S \cos\phi + P_i + x^2 P_{cu,\text{fl}}}, \qquad x_{\max\eta} = \sqrt{\frac{P_i}{P_{cu,\text{fl}}}}$$

$$\%\text{VR} \approx \frac{I_1 (R_{01}\cos\phi \pm X_{01}\sin\phi)}{V_1} \times 100\% \qquad (+ \text{ lagging, } - \text{ leading})$$

- **OC Test** (LV side energized at rated \(V\), HV open): measures **core (iron) loss** \(P_i = W_0\), \(R_0 = V_0/I_w\), \(X_0 = V_0/I_\mu\).
- **SC Test** (HV side energized at reduced \(V_{sc}\) for rated \(I_{sc}\), LV shorted): measures **full-load copper loss** \(P_{cu,\text{fl}} = W_{sc}\), \(R_{01} = W_{sc}/I_{sc}^2\), \(X_{01} = \sqrt{(V_{sc}/I_{sc})^2 - R_{01}^2}\).
- **Sumpner's (Back-to-Back) Test:** Uses two identical transformers; primaries in parallel at rated \(V_1\) (supplying \(2P_i\)), secondaries in series opposition injected with \(2V_{sc}\) (supplying \(2P_{cu,\text{fl}}\)) to determine temperature rise at full load.
- **Parallel Operation Conditions:** (1) Equal voltage ratio (mandatory), (2) Same polarity (mandatory), (3) Identical phase sequence (3-ph), (4) Equal % impedance (for proportional load sharing), (5) Equal \(X/R\) ratio.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 165" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- OC Test -->
  <text x="155" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Open-Circuit (OC) Test — LV Side</text>
  <rect x="30" y="45" width="44" height="72" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="52" y="78" font-size="9.5" fill="currentColor" text-anchor="middle">Auto-</text>
  <text x="52" y="90" font-size="9.5" fill="currentColor" text-anchor="middle">xfmr</text>
  <line x1="74" y1="54" x2="108" y2="54" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="122" cy="54" r="14" fill="none" stroke="#10b981" stroke-width="1.6"/>
  <text x="122" y="58" font-size="10.5" font-weight="700" fill="#10b981" text-anchor="middle">A</text>
  <line x1="136" y1="54" x2="155" y2="54" stroke="currentColor" stroke-width="1.5"/>
  <rect x="155" y="42" width="32" height="24" fill="none" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="171" y="58" font-size="10.5" font-weight="700" fill="#f59e0b" text-anchor="middle">W₀</text>
  <line x1="187" y1="54" x2="232" y2="54" stroke="currentColor" stroke-width="1.5"/>
  <line x1="74" y1="110" x2="232" y2="110" stroke="currentColor" stroke-width="1.5"/>
  <!-- Voltmeter -->
  <circle cx="206" cy="82" r="13" fill="none" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="206" y="86" font-size="10.5" font-weight="700" fill="#8b5cf6" text-anchor="middle">V</text>
  <line x1="206" y1="54" x2="206" y2="69" stroke="currentColor" stroke-width="1.2"/>
  <line x1="206" y1="95" x2="206" y2="110" stroke="currentColor" stroke-width="1.2"/>
  <!-- Transformer -->
  <path d="M232,54 Q244,62 232,70 Q244,78 232,86 Q244,94 232,102 L232,110" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <line x1="248" y1="50" x2="248" y2="114" stroke="currentColor" stroke-width="1.4"/>
  <line x1="252" y1="50" x2="252" y2="114" stroke="currentColor" stroke-width="1.4"/>
  <path d="M268,54 Q256,62 268,70 Q256,78 268,86 Q256,94 268,102 L268,110" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="282" y="86" font-size="9.5" fill="#ef4444" font-weight="600">HV Open</text>
  <text x="155" y="146" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">Rated V₀, f → measures Iron Loss P_i</text>
  <!-- SC Test -->
  <text x="485" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Short-Circuit (SC) Test — HV Side</text>
  <rect x="355" y="45" width="44" height="72" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="377" y="78" font-size="9.5" fill="currentColor" text-anchor="middle">Variac</text>
  <text x="377" y="90" font-size="8.5" fill="currentColor" text-anchor="middle">(low V)</text>
  <line x1="399" y1="54" x2="432" y2="54" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="446" cy="54" r="14" fill="none" stroke="#10b981" stroke-width="1.6"/>
  <text x="446" y="58" font-size="10.5" font-weight="700" fill="#10b981" text-anchor="middle">A</text>
  <line x1="460" y1="54" x2="478" y2="54" stroke="currentColor" stroke-width="1.5"/>
  <rect x="478" y="42" width="32" height="24" fill="none" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="494" y="58" font-size="10.5" font-weight="700" fill="#f59e0b" text-anchor="middle">W_sc</text>
  <line x1="510" y1="54" x2="556" y2="54" stroke="currentColor" stroke-width="1.5"/>
  <line x1="399" y1="110" x2="556" y2="110" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="530" cy="82" r="13" fill="none" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="530" y="86" font-size="10.5" font-weight="700" fill="#8b5cf6" text-anchor="middle">V</text>
  <line x1="530" y1="54" x2="530" y2="69" stroke="currentColor" stroke-width="1.2"/>
  <line x1="530" y1="95" x2="530" y2="110" stroke="currentColor" stroke-width="1.2"/>
  <path d="M556,54 Q568,62 556,70 Q568,78 556,86 Q568,94 556,102 L556,110" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <line x1="572" y1="50" x2="572" y2="114" stroke="currentColor" stroke-width="1.4"/>
  <line x1="576" y1="50" x2="576" y2="114" stroke="currentColor" stroke-width="1.4"/>
  <path d="M592,54 Q580,62 592,70 Q580,78 592,86 Q580,94 592,102 L592,110" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <line x1="592" y1="54" x2="612" y2="54" stroke="#ef4444" stroke-width="2.2"/>
  <line x1="612" y1="54" x2="612" y2="110" stroke="#ef4444" stroke-width="2.2"/>
  <line x1="592" y1="110" x2="612" y2="110" stroke="#ef4444" stroke-width="2.2"/>
  <text x="602" y="45" font-size="9" fill="#ef4444" font-weight="600" text-anchor="middle">LV Short</text>
  <text x="485" y="146" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">Rated I_sc (5–10% V₁) → measures Copper Loss P_cu</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.2: Standard Open-Circuit (OC) and Short-Circuit (SC) test connections for extracting equivalent-circuit parameters and losses.</figcaption></figure>

#### Worked Problem 4.1 — OC/SC Test Analysis

**Problem:** A \(10\text{ kVA},\; 2000/200\text{ V},\; 50\text{ Hz}\) single-phase transformer yields:
- **OC Test (LV side):** \(200\text{ V},\; 1.5\text{ A},\; 120\text{ W}\)
- **SC Test (HV side):** \(100\text{ V},\; 5\text{ A},\; 150\text{ W}\)

Calculate shunt parameters referred to LV, series parameters referred to HV, full-load efficiency and voltage regulation at \(0.8\) lagging PF, and maximum efficiency.

- **OC Test (LV):**
  $$\cos\phi_0 = \frac{120}{200 \times 1.5} = 0.40, \qquad \sin\phi_0 = 0.9165$$
  $$I_w = 0.600\text{ A}, \quad I_\mu = 1.375\text{ A}, \quad R_0 = \frac{200}{0.600} = 333.33\text{ }\Omega, \quad X_0 = \frac{200}{1.375} = 145.48\text{ }\Omega$$
- **SC Test (HV):** Rated \(I_{1,\text{fl}} = 10{,}000/2000 = 5\text{ A}\).
  $$R_{01} = \frac{150}{5^2} = 6.00\text{ }\Omega, \qquad Z_{01} = \frac{100}{5} = 20.00\text{ }\Omega, \qquad X_{01} = \sqrt{20^2 - 6^2} = 19.08\text{ }\Omega$$
- **Full-load efficiency & regulation at \(0.8\) lagging PF:**
  $$\eta_{\text{fl}} = \frac{10{,}000 \times 0.8}{8000 + 120 + 150} \times 100\% = 96.74\%$$
  $$\%\text{VR} = \frac{5(6.00 \times 0.8 + 19.08 \times 0.6)}{2000} \times 100\% = 4.06\%$$
- **Maximum efficiency:** \(x_{\max} = \sqrt{120/150} = 0.894\) (\(8.94\text{ kVA}\)),
  $$\eta_{\max} = \frac{8944.3 \times 0.8}{8944.3 \times 0.8 + 2(120)} \times 100\% = 96.75\%$$

---

### Lecture Notes: Module V — Three-Phase Transformers & Autotransformers

#### 5.1 Three-Phase Connections, Vector Groups & Special Phenomena

| Connection | Phase Shift (Group) | Key Properties |
|---|---|---|
| `Yy0` / `Dd0` | \(0^\circ\) | No phase shift; `Yy` suffers **oscillating neutral** & 3rd-harmonic voltage without tertiary |
| `Yd1` / `Dy1` | \(-30^\circ\) (lag) | `Dy11`/`Dy1` standard in **distribution substations** (delta blocks 3rd-harmonic circulating current; star provides neutral) |
| `Yd11` / `Dy11` | \(+30^\circ\) (lead) | Standard step-up (`Yd11`) / step-down (`Dy11`) power systems |
| **Tertiary Winding** | Delta third winding | Provides closed path for 3rd-harmonic currents, stabilizes neutral, supplies station auxiliaries |

- **Scott Connection (3-ph to 2-ph):** Uses a **Main Transformer** (center-tapped primary) and a **Teaser Transformer** (primary tapped at \(\frac{\sqrt{3}}{2} = 86.6\%\) of main turns). Produces two balanced output voltages displaced by \(90^\circ\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Scott Connection Primary Triangle -->
  <text x="165" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Scott Connection (3-φ to 2-φ)</text>
  <!-- Main winding horizontal -->
  <line x1="65" y1="138" x2="265" y2="138" stroke="#3b82f6" stroke-width="2.5"/>
  <circle cx="65" cy="138" r="4" fill="#3b82f6"/>
  <circle cx="265" cy="138" r="4" fill="#3b82f6"/>
  <circle cx="165" cy="138" r="4" fill="#f59e0b"/>
  <text x="53" y="142" font-size="11" font-weight="700" fill="#3b82f6" text-anchor="end">B</text>
  <text x="277" y="142" font-size="11" font-weight="700" fill="#3b82f6">C</text>
  <text x="165" y="156" font-size="10" fill="#f59e0b" font-weight="600" text-anchor="middle">Center tap D (50%)</text>
  <!-- Teaser winding vertical -->
  <line x1="165" y1="138" x2="165" y2="42" stroke="#10b981" stroke-width="2.5"/>
  <circle cx="165" cy="42" r="4" fill="#10b981"/>
  <text x="165" y="34" font-size="11" font-weight="700" fill="#10b981" text-anchor="middle">A (Teaser = 0.866 V_L)</text>
  <!-- Dashed triangle lines -->
  <line x1="65" y1="138" x2="165" y2="42" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" opacity="0.45"/>
  <line x1="265" y1="138" x2="165" y2="42" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" opacity="0.45"/>
  <!-- 90 deg marker -->
  <rect x="165" y="126" width="12" height="12" fill="none" stroke="#ef4444" stroke-width="1.3"/>
  <text x="220" y="96" font-size="10" fill="#10b981" font-weight="600">V_AD = (√3/2) V_BC</text>
  <!-- Autotransformer right -->
  <text x="485" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Step-Down Autotransformer (K = V₂/V₁)</text>
  <line x1="405" y1="42" x2="465" y2="42" stroke="currentColor" stroke-width="1.6"/>
  <line x1="465" y1="42" x2="465" y2="152" stroke="#3b82f6" stroke-width="3"/>
  <line x1="405" y1="152" x2="555" y2="152" stroke="currentColor" stroke-width="1.6"/>
  <line x1="465" y1="92" x2="555" y2="92" stroke="#10b981" stroke-width="2"/>
  <circle cx="465" cy="92" r="4" fill="#10b981"/>
  <text x="398" y="101" font-size="11" font-weight="600" fill="currentColor" text-anchor="end">V₁, I₁</text>
  <text x="562" y="126" font-size="11" font-weight="600" fill="#10b981">V₂, I₂</text>
  <text x="454" y="68" font-size="9.5" fill="#3b82f6" text-anchor="end">N₁−N₂</text>
  <text x="454" y="126" font-size="9.5" fill="#3b82f6" text-anchor="end">N₂</text>
  <text x="510" y="84" font-size="9.5" fill="#ef4444" font-weight="600" text-anchor="middle">I₂ − I₁</text>
  <text x="485" y="176" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">Cu saving = K × 100%  |  S_cond = K·S,  S_ind = (1−K)·S</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: (Left) Scott-connected 3-phase to 2-phase transformer primary geometry; (Right) Single-winding step-down autotransformer showing conductive vs inductive power transfer.</figcaption></figure>

#### 5.2 Tap Changing, Cooling & All-Day Efficiency

- **Tap Changing:** Adjusts HV turns to regulate voltage. **Off-load tap changers** require de-energization; **On-load tap changers (OLTC)** use transition resistors/reactors with make-before-break diverter switches to change taps without interrupting load.
- **Cooling Methods:** `ONAN` (Oil Natural Air Natural — small/dist. transformers), `ONAF` (forced air fans), `OFAF` (forced oil + air), `OFWF` (large generating stations), `AN` (dry-type indoor).
- **All-Day Efficiency (Distribution Transformers):** Primaries stay energized 24 hours continuously, so core loss is minimized by design:
  $$\eta_{\text{all-day}} = \frac{\text{Energy Output in kWh over 24 h}}{\text{Energy Output} + 24 P_i + \sum_k t_k P_{cu,k}} \times 100\%$$
- **Autotransformer:** Single winding with galvanic connection between primary and secondary; **saving of copper \(= K \times 100\%\)** where \(K = V_L/V_H < 1\). Power transferred **conductively** \(= K S\), **inductively** \(= (1 - K)S\).

#### Worked Problem 5.1 — All-Day Efficiency & Autotransformer Copper Saving

**Part (a) All-Day Efficiency:** A \(100\text{ kVA}\) distribution transformer has iron loss \(P_i = 1\text{ kW}\) and full-load copper loss \(P_{cu,\text{fl}} = 1.5\text{ kW}\). Daily load cycle: \(6\text{ h}\) at \(100\text{ kVA}\) (\(0.8\) PF), \(8\text{ h}\) at \(60\text{ kVA}\) (\(0.8\) PF), \(10\text{ h}\) at no load.
- Energy output (24 h): \(E_{\text{out}} = 6(100\times 0.8) + 8(60\times 0.8) + 0 = 480 + 384 = 864\text{ kWh}\).
- Iron loss (24 h): \(E_i = 24 \times 1.0 = 24.0\text{ kWh}\).
- Copper loss (24 h): \(E_{cu} = 6(1.0^2)(1.5) + 8(0.6^2)(1.5) = 9.0 + 4.32 = 13.32\text{ kWh}\).
- All-day efficiency: \(\eta_{\text{all-day}} = \dfrac{864}{864 + 24.0 + 13.32} \times 100\% = \mathbf{95.86\%}\).

**Part (b) Autotransformer:** A \(10\text{ kVA},\; 2000/1500\text{ V}\) autotransformer has \(K = 1500/2000 = 0.75\).
- **Saving of copper** compared to a two-winding transformer \(= K \times 100\% = \mathbf{75\%}\).
- **Conductively transferred power** \(= 0.75 \times 10 = \mathbf{7.50\text{ kVA}}\); **Inductively transferred power** \(= (1-0.75)\times 10 = \mathbf{2.50\text{ kVA}}\).

---

### Practice Problems (with Final Answers)

1. *(Module I)* A 6-pole lap-wound DC generator has 600 conductors, flux \(0.03\text{ Wb/pole}\), and runs at \(750\text{ rpm}\). Find the generated EMF.  
   **Answer:** \(E_g = 225\text{ V}\).
2. *(Module II)* A \(220\text{ V}\) DC shunt generator delivers \(50\text{ A}\) with \(R_a = 0.1\text{ }\Omega\) and \(R_f = 110\text{ }\Omega\). Neglecting brush drop, find \(E_g\) and armature copper loss.  
   **Answer:** \(I_f = 2\text{ A},\; I_a = 52\text{ A},\; E_g = 225.2\text{ V},\; P_{cu,a} = 270.4\text{ W}\).
3. *(Module III)* A \(250\text{ V}\) shunt motor runs at \(1000\text{ rpm}\) taking \(I_a = 30\text{ A}\) with \(R_a = 0.5\text{ }\Omega\). Compute its developed torque.  
   **Answer:** \(E_b = 235\text{ V},\; T_e = 67.32\text{ N}\cdot\text{m}\).
4. *(Module IV)* A \(20\text{ kVA}\) transformer has \(P_i = 200\text{ W}\) and \(P_{cu,\text{fl}} = 800\text{ W}\). Find the kVA load for maximum efficiency.  
   **Answer:** \(x_{\max} = 0.5 \implies 10\text{ kVA}\).
5. *(Module V)* What is the percentage copper saving when a \(2200/1800\text{ V}\) transformer is built as an autotransformer instead of a two-winding transformer?  
   **Answer:** \(81.8\%\).
