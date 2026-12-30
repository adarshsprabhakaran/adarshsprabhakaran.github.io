---
title: "EE 010 602 — Induction Machines"
linkTitle: "Induction Machines"
weight: 20
description: "MGU B.Tech EE (2010 Scheme) · Semester 6 · EE 010 602 — Induction Machines (4 credits)."
tags: ["B.Tech EE", "Semester 6", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 602`
- **Semester:** Semester 6
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 44–45)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- Construction, principle of operation and performance of induction machines and
  special electrical machines

.

### Module 1 — (16 Hours)

Three phase induction motor: Construction-squirrel cage and slip ring motors-principle of
operation-slip and frequency of rotor current-mechanical power - developed torque- phasor
diagram-torque-slip curve-pull out torque-losses and efficiency.
No load and locked rotor tests-equivalent circuit-performance calculation from equivalent
circuit-circle diagram-operating characteristics from circle diagram-cogging and crawling and
methods of elimination.

### Module 2 — (14 Hours)

Starting of three phase squirrel cage induction motor-direct on line starting-auto transformer-
star delta starting- starting of slip ring motors-design of rotor rheostat-variation of starting
torque with rotor resistance.
Speed control-pole changing-rotor resistance control-frequency control-static frequency
conversion-Deep bar and double cage induction motor –equivalent circuit -applications of
induction machines-single phasing-analysis using symmetrical components.

### Module 3 — (10 Hours)

Induction Generator: Theory- phasor diagram-Equivalent circuit-Synchronous Induction
motor-construction-rotor winding connections-pulling into step
Single phase Induction motor: Revolving field theory- equivalent circuit- torque-slip curve-
starting methods-split phase, capacitor start-capacitor run and shaded pole motors.

### Module 4 — (10 Hours)

Commutator motors-principle and theory-emf induced in a commutator winding- Single
phase series motor :theory –phasor diagram-compensation and interpole winding-Universal
motor-Repulsion motor: torque production –phasor diagram-compensated type of motors-
repulsion start and repulsion run induction motor-applications-Reluctance motor-Hysterisis
motor.

### Module 5 — (10 Hours)

Construction-principle of operation, operating characteristics of stepper motor, switched
reluctance motor, BLDC motor, Permanent magnet synchronous motor, linear induction
motor-principle-application-magnetic levitation

## Text Books

1. Alexander Langsdorf A S, Theory of AC Machinery, Tata McGraw-Hill
2. Dr. P S Bimbhra, Electrical Machinery, Khanna Publishers

## References

1. Say M G, Performance and design of AC Machines, ELBS
2. J B Gupta, Electrical Machines , S K Kataria and Son
3. Nagarath I J and Kothari D P, Electrical Machines ,4e, Tata McGraw- Hill
   Education, New Delhi, 2010
4. Vincent Deltoro, Electrical Machines and Power System, Prentice Hall
5. Venketaratnam, Special Electrical Machines, Universal Press

## Notes & Resources

---

### Module 1: Three-Phase Induction Motor Fundamentals, Testing & Circle Diagram

#### 1.1 Construction & Principle of Operation
A three-phase induction motor (asynchronous motor) works on **electromagnetic induction** — it acts as a rotating transformer whose secondary is short-circuited and free to rotate.

- **Stator:** Laminated silicon-steel core with semi-closed inner slots carrying a balanced 3-phase distributed winding spaced \(120^\circ\) electrical apart. Energizing with balanced 3-phase AC produces a constant-magnitude rotating magnetic field (**RMF**) of peak flux density \(\frac{3}{2}\Phi_m\) revolving at **synchronous speed**:
  $$N_s = \frac{120 f}{P}\;\text{rpm}, \qquad \omega_s = \frac{2\pi N_s}{60}\;\text{rad/s}$$
- **Squirrel-Cage Rotor:** Uninsulated copper or aluminum bars skewed in laminated rotor slots and permanently short-circuited by end rings. Rugged, low maintenance, no brushes, low rotor resistance (high running efficiency, modest starting torque).
- **Slip-Ring (Wound) Rotor:** Insulated 3-phase winding wound for the same pole count as the stator, usually star-connected and brought out to 3 slip rings and brushes. Allows insertion of **external rotor resistance** for high starting torque and limited speed control.

**Slip & Rotor Frequency:** The RMF sweeps past the rotor at slip speed \(N_s - N\):
$$s = \frac{N_s - N}{N_s}, \qquad f_r = s f, \qquad E_{2s} = s E_2, \qquad X_{2s} = s X_2$$
- Standstill (\(N = 0\)): \(s = 1\), \(f_r = f\).
- Motoring: \(0 < s < 1\).
- Generating: \(s < 0\) (\(N > N_s\)).
- Braking (Plugging): \(s > 1\) (rotor runs opposite to RMF).

#### 1.2 Power Flow, Air-Gap Power, Developed Torque & Efficiency
Power crosses from stator to rotor across the air gap as \(P_{ag} = P_{\text{in}} - P_{\text{st,cu}} - P_{\text{core}}\):

$$P_{ag} : P_{r,\text{cu}} : P_{\text{mech}} = 1 : s : (1 - s)$$

$$P_{r,\text{cu}} = s P_{ag}, \qquad P_{\text{mech}} = (1 - s) P_{ag}, \qquad P_{\text{out}} = P_{\text{mech}} - P_{fw}$$

$$T_{\text{dev}} = \frac{P_{\text{mech}}}{\omega_r} = \frac{P_{ag}}{\omega_s} = \frac{3}{\omega_s} \cdot \frac{V_{\text{th}}^2 (R_2'/s)}{(R_{\text{th}} + R_2'/s)^2 + (X_{\text{th}} + X_2')^2}$$

Using the approximate equivalent circuit (\(V_{\text{th}} \approx V_1\), \(R_{\text{th}} \approx R_1\), \(X_{\text{th}} \approx X_1\)):
- **Maximum (Pull-Out / Breakdown) Torque & Slip:**
  $$s_m = \frac{R_2'}{\sqrt{R_1^2 + (X_1 + X_2')^2}}, \qquad T_{\max} = \frac{3 V_1^2}{2 \omega_s \left[R_1 + \sqrt{R_1^2 + (X_1 + X_2')^2}\right]}$$
  *Key insight:* \(T_{\max}\) is **independent of rotor resistance \(R_2'\)**, while \(s_m\) is directly proportional to \(R_2'\). Increasing \(R_2'\) shifts the peak toward \(s=1\) (high starting torque) without reducing \(T_{\max}\)!
- **Ratio relation (neglecting \(R_1\)):**
  $$\frac{T}{T_{\max}} = \frac{2}{\frac{s}{s_m} + \frac{s_m}{s}}$$

#### 1.3 Equivalent Circuit & Phasor Diagram
Referencing all rotor parameters to the stator by turns ratio \(a = N_{\text{st,eff}}/N_{\text{rot,eff}}\) (\(R_2' = a^2 R_2\), \(X_2' = a^2 X_2\)), the rotor branch impedance is \(\frac{R_2'}{s} + jX_2' = R_2' + jX_2' + R_2'\frac{1-s}{s}\), where \(R_L' = R_2'\frac{1-s}{s}\) models **mechanical power converted**.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="370" y="22" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Per-Phase Exact Equivalent Circuit of a 3-Phase Induction Motor (Referred to Stator)</text>
  <!-- Top rail -->
  <line x1="65" y1="75" x2="115" y2="75" stroke="currentColor" stroke-width="2"/>
  <circle cx="62" cy="75" r="4" fill="none" stroke="currentColor" stroke-width="2"/>
  <!-- R1 -->
  <rect x="115" y="65" width="56" height="20" rx="2" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="143" y="57" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700">R₁</text>
  <line x1="171" y1="75" x2="195" y2="75" stroke="currentColor" stroke-width="2"/>
  <!-- jX1 -->
  <path d="M195,75 Q204,58 213,75 Q222,58 231,75 Q240,58 249,75 Q258,58 267,75" fill="none" stroke="#8b5cf6" stroke-width="2"/>
  <text x="231" y="55" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="700">jX₁</text>
  <line x1="267" y1="75" x2="415" y2="75" stroke="currentColor" stroke-width="2"/>
  <!-- Shunt branch node -->
  <circle cx="325" cy="75" r="3.5" fill="currentColor"/>
  <line x1="325" y1="75" x2="325" y2="100" stroke="currentColor" stroke-width="1.8"/>
  <line x1="292" y1="100" x2="358" y2="100" stroke="currentColor" stroke-width="1.8"/>
  <!-- R0 -->
  <line x1="292" y1="100" x2="292" y2="115" stroke="currentColor" stroke-width="1.6"/>
  <rect x="282" y="115" width="20" height="44" rx="2" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="272" y="141" text-anchor="end" fill="#f59e0b" font-size="10.5" font-weight="700">R₀</text>
  <line x1="292" y1="159" x2="292" y2="176" stroke="currentColor" stroke-width="1.6"/>
  <!-- jXm -->
  <line x1="358" y1="100" x2="358" y2="115" stroke="currentColor" stroke-width="1.6"/>
  <path d="M358,115 Q372,123 358,131 Q372,139 358,147 Q372,155 358,163" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <text x="378" y="143" fill="#10b981" font-size="10.5" font-weight="700">jXₘ</text>
  <line x1="358" y1="163" x2="358" y2="176" stroke="currentColor" stroke-width="1.6"/>
  <line x1="292" y1="176" x2="358" y2="176" stroke="currentColor" stroke-width="1.8"/>
  <line x1="325" y1="176" x2="325" y2="195" stroke="currentColor" stroke-width="1.8"/>
  <!-- Rotor branch: jX2' -->
  <path d="M415,75 Q424,58 433,75 Q442,58 451,75 Q460,58 469,75 Q478,58 487,75" fill="none" stroke="#8b5cf6" stroke-width="2"/>
  <text x="451" y="55" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="700">jX₂′</text>
  <line x1="487" y1="75" x2="520" y2="75" stroke="currentColor" stroke-width="2"/>
  <!-- R2' -->
  <rect x="520" y="65" width="54" height="20" rx="2" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="547" y="57" text-anchor="middle" fill="#ef4444" font-size="11" font-weight="700">R₂′</text>
  <line x1="574" y1="75" x2="640" y2="75" stroke="currentColor" stroke-width="2"/>
  <line x1="640" y1="75" x2="640" y2="105" stroke="currentColor" stroke-width="2"/>
  <!-- Load resistance R2'(1-s)/s -->
  <rect x="625" y="105" width="30" height="62" rx="2" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="2"/>
  <text x="665" y="132" fill="#10b981" font-size="10.5" font-weight="700">R₂′(1−s)/s</text>
  <text x="665" y="148" fill="currentColor" font-size="9.5">(Mech. Load)</text>
  <line x1="640" y1="167" x2="640" y2="195" stroke="currentColor" stroke-width="2"/>
  <!-- Bottom rail -->
  <line x1="65" y1="195" x2="640" y2="195" stroke="currentColor" stroke-width="2"/>
  <circle cx="62" cy="195" r="4" fill="none" stroke="currentColor" stroke-width="2"/>
  <circle cx="325" cy="195" r="3.5" fill="currentColor"/>
  <!-- Labels for V1, I1, I0, I2', E1 -->
  <text x="54" y="140" text-anchor="end" fill="currentColor" font-size="12" font-weight="700">V₁</text>
  <text x="90" y="67" text-anchor="middle" fill="currentColor" font-size="10">I₁ →</text>
  <text x="394" y="67" text-anchor="middle" fill="currentColor" font-size="10">I₂′ →</text>
  <text x="342" y="93" fill="currentColor" font-size="9.5">I₀ ↓</text>
  <text x="278" y="160" text-anchor="end" fill="#f59e0b" font-size="9">I_w</text>
  <text x="374" y="160" fill="#10b981" font-size="9">I_m</text>
  <text x="415" y="216" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.8">Combined rotor branch = R₂′/s + jX₂′ (Air-gap power P_ag = 3 I₂′² R₂′/s)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Exact per-phase equivalent circuit of a 3-phase induction motor showing stator impedance, core-loss/magnetizing shunt branch, and split rotor resistance into copper loss (R₂′) and mechanical load output (R₂′(1−s)/s).</figcaption></figure>

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 270" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax602" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="360" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Torque–Slip Characteristics of a 3-Phase Induction Motor (All Operating Regions)</text>
  <!-- Axes: slip goes from -0.6 (left) to 2.0 (right). s=0 at x=210, scale 1.0 slip = 210 px -> s=1 at x=420, s=1.8 at x=588, s=-0.5 at x=105 -->
  <line x1="65" y1="145" x2="665" y2="145" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax602)"/>
  <line x1="210" y1="245" x2="210" y2="38" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax602)"/>
  <text x="655" y="162" text-anchor="end" fill="currentColor" font-size="10.5">Slip s →</text>
  <text x="200" y="48" text-anchor="end" fill="currentColor" font-size="10.5">Torque T</text>
  <!-- Shaded regions -->
  <rect x="75" y="45" width="135" height="190" fill="rgba(16,185,129,0.06)"/>
  <rect x="210" y="45" width="210" height="190" fill="rgba(59,130,246,0.06)"/>
  <rect x="420" y="45" width="210" height="190" fill="rgba(239,68,68,0.06)"/>
  <line x1="420" y1="45" x2="420" y2="235" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" opacity="0.6"/>
  <text x="142" y="60" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">Generating (s &lt; 0)</text>
  <text x="315" y="60" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">Motoring (0 &lt; s &lt; 1)</text>
  <text x="525" y="60" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">Braking / Plugging (s &gt; 1)</text>
  <!-- Normal R2 curve -->
  <path d="M90,192 Q145,232 175,205 Q195,180 210,145 Q232,78 258,72 Q305,80 420,115 Q520,130 615,134" fill="none" stroke="#3b82f6" stroke-width="2.5"/>
  <!-- High R2 curve (dashed amber) -->
  <path d="M210,145 Q275,92 340,72 Q400,72 420,82 Q510,108 615,126" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6,3"/>
  <!-- Pull out torque line -->
  <line x1="210" y1="72" x2="365" y2="72" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3" opacity="0.6"/>
  <circle cx="258" cy="72" r="4" fill="#3b82f6"/>
  <circle cx="340" cy="72" r="4" fill="#f59e0b"/>
  <text x="204" y="75" text-anchor="end" fill="currentColor" font-size="9.5" font-weight="700">T_max</text>
  <!-- Starting torque dots -->
  <circle cx="420" cy="115" r="3.5" fill="#3b82f6"/>
  <circle cx="420" cy="82" r="3.5" fill="#f59e0b"/>
  <text x="428" y="81" fill="#f59e0b" font-size="9">Higher T_st</text>
  <text x="428" y="113" fill="#3b82f6" font-size="9">Normal T_st</text>
  <!-- X ticks -->
  <text x="202" y="159" text-anchor="end" fill="currentColor" font-size="9.5">s=0</text>
  <text x="202" y="170" text-anchor="end" fill="currentColor" font-size="8.5">(N=Ns)</text>
  <text x="420" y="160" text-anchor="middle" fill="currentColor" font-size="9.5">s=1</text>
  <text x="420" y="171" text-anchor="middle" fill="currentColor" font-size="8.5">(N=0)</text>
  <text x="588" y="159" text-anchor="middle" fill="currentColor" font-size="9.5">s=1.8</text>
  <text x="260" y="159" text-anchor="middle" fill="#3b82f6" font-size="9">s_m1</text>
  <text x="340" y="159" text-anchor="middle" fill="#f59e0b" font-size="9">s_m2</text>
  <!-- Legend -->
  <line x1="435" y1="212" x2="462" y2="212" stroke="#3b82f6" stroke-width="2.5"/>
  <text x="468" y="216" fill="currentColor" font-size="9.5">Normal R₂</text>
  <line x1="540" y1="212" x2="567" y2="212" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6,3"/>
  <text x="573" y="216" fill="currentColor" font-size="9.5">Added R_ext</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.2: Torque–slip characteristic across generating, motoring, and plugging regions showing constant pull-out torque T_max and rightward shift of s_m with added rotor resistance.</figcaption></figure>

#### 1.4 No-Load & Blocked-Rotor Tests and Circle Diagram
- **No-Load (Open-Rotor) Test:** Rated voltage \(V_0\), rated frequency, shaft unloaded (\(s \approx 0 \implies R_2'/s \to \infty\)). Measures \(V_0, I_0, P_0\) (core loss + friction/windage + negligible \(3I_0^2 R_1\)):
  $$\cos\phi_0 = \frac{P_{0,\text{ph}}}{V_{0,\text{ph}} I_0}, \quad R_0 = \frac{V_{0,\text{ph}}}{I_0 \cos\phi_0}, \quad X_m = \frac{V_{0,\text{ph}}}{I_0 \sin\phi_0}$$
- **Blocked-Rotor (Locked-Rotor) Test:** Rotor held stationary (\(s=1\)), reduced voltage \(V_{sc}\) applied until rated current \(I_{sc}\) flows (typically at lower frequency 15–25 Hz for large cage motors to account for skin effect). Gives \(Z_{eq} = V_{sc,\text{ph}}/I_{sc}\), \(R_{eq} = P_{sc,\text{ph}}/I_{sc}^2\), \(X_{eq} = \sqrt{Z_{eq}^2 - R_{eq}^2}\). Using DC resistance \(R_1\), \(R_2' = R_{eq} - R_1\), and typically \(X_1 = X_2' = X_{eq}/2\).
- **Circle Diagram (Heyland Diagram):** Since the locus of stator current \(\mathbf{I}_1\) traces a semicircle as slip varies from 0 to \(\infty\), only **two test points** (no-load point \(O_1\) and rated-voltage scaled blocked-rotor point \(A\)) construct the complete diagram to read off **output line \(O_1 A\)**, **torque line \(O_1 B\)**, **maximum output**, **maximum torque**, **maximum PF**, **efficiency**, and **slip** at any load!

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 295" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax602c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Circle Diagram of a 3-Phase Induction Motor (Stator Current Locus)</text>
  <!-- Axes: O = (80, 255) -->
  <line x1="80" y1="255" x2="620" y2="255" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax602c)"/>
  <line x1="80" y1="255" x2="80" y2="35" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax602c)"/>
  <text x="72" y="45" text-anchor="end" fill="currentColor" font-size="10">V₁ (Ref)</text>
  <text x="615" y="272" text-anchor="end" fill="currentColor" font-size="10">Reactive Current (I sin φ)</text>
  <!-- Horizontal base line through O1=(170,215), center C=(340,215), R=170 -->
  <line x1="170" y1="215" x2="545" y2="215" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/>
  <path d="M170,215 A170,170 0 0 1 510,215" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" stroke-width="2.2"/>
  <circle cx="340" cy="215" r="2.5" fill="currentColor"/>
  <text x="340" y="229" text-anchor="middle" fill="currentColor" font-size="9">C (center)</text>
  <!-- No load vector OO1 -->
  <line x1="80" y1="255" x2="170" y2="215" stroke="#f59e0b" stroke-width="2"/>
  <circle cx="170" cy="215" r="3.5" fill="#f59e0b"/>
  <text x="155" y="211" text-anchor="end" fill="#f59e0b" font-size="10" font-weight="700">O₁ (NL)</text>
  <text x="115" y="248" fill="#f59e0b" font-size="9.5">I₀</text>
  <text x="72" y="266" text-anchor="end" fill="currentColor" font-size="9.5">O</text>
  <!-- Blocked rotor point A=(490, 135) -->
  <line x1="80" y1="255" x2="490" y2="135" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="4,3" opacity="0.65"/>
  <circle cx="490" cy="135" r="4" fill="#ef4444"/>
  <text x="500" y="133" fill="#ef4444" font-size="10.5" font-weight="700">A (BR)</text>
  <!-- Output line O1-A -->
  <line x1="170" y1="215" x2="490" y2="135" stroke="#10b981" stroke-width="2"/>
  <text x="378" y="148" fill="#10b981" font-size="9.5" font-weight="700">Output Line (O₁A)</text>
  <!-- Vertical A-D-E -->
  <line x1="490" y1="135" x2="490" y2="255" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
  <circle cx="490" cy="175" r="3.5" fill="#8b5cf6"/>
  <line x1="170" y1="215" x2="490" y2="175" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="415" y="198" fill="#8b5cf6" font-size="9.5" font-weight="700">Torque Line (O₁B)</text>
  <text x="498" y="179" fill="#8b5cf6" font-size="9.5">B</text>
  <text x="498" y="213" fill="currentColor" font-size="9.5">D</text>
  <text x="498" y="268" fill="currentColor" font-size="9.5">E</text>
  <text x="524" y="156" fill="currentColor" font-size="8.5">AB = R₂′ loss</text>
  <text x="524" y="196" fill="currentColor" font-size="8.5">BD = R₁ loss</text>
  <!-- Operating point P=(226, 89) -->
  <line x1="80" y1="255" x2="226" y2="89" stroke="#3b82f6" stroke-width="2"/>
  <line x1="226" y1="89" x2="226" y2="255" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
  <circle cx="226" cy="89" r="4" fill="#3b82f6"/>
  <text x="218" y="81" text-anchor="end" fill="#3b82f6" font-size="10.5" font-weight="700">P (Load)</text>
  <text x="148" y="155" fill="#3b82f6" font-size="9.5" font-weight="700">I₁</text>
  <!-- Intersection dots on vertical from P: x=226 -->
  <circle cx="226" cy="201" r="2.5" fill="#10b981"/>
  <text x="233" y="198" fill="#10b981" font-size="8.5">Output</text>
  <text x="233" y="145" fill="currentColor" font-size="8.5">PQ = P_out</text>
  <text x="233" y="212" fill="currentColor" font-size="8.5">s = QR/PR</text>
  <text x="226" y="268" text-anchor="middle" fill="currentColor" font-size="9">F</text>
  <!-- Max output / torque indicator -->
  <line x1="340" y1="45" x2="340" y2="215" stroke="#10b981" stroke-width="1" stroke-dasharray="3,4" opacity="0.5"/>
  <text x="340" y="39" text-anchor="middle" fill="#10b981" font-size="8.5">Peak of circle (s = 1→0)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.3: Heyland circle diagram constructed from no-load (O₁) and rated-voltage blocked-rotor (A) tests showing output line (O₁A), torque line (O₁B), and copper-loss division.</figcaption></figure>

#### 1.5 Cogging, Crawling & Methods of Elimination
- **Cogging (Magnetic Locking):** Occurs at standstill when the number of stator slots \(S_1\) equals (or is an integral multiple of) rotor slots \(S_2\). Teeth align face-to-face, producing minimum reluctance and zero starting torque. **Eliminated** by choosing prime/fractional-slot combinations (\(S_1 \neq S_2\)) and **skewing** rotor bars by one slot pitch.
- **Crawling:** Tendency of squirrel-cage motors to run stably at **sub-synchronous speed** (typically \(\approx N_s/7\)) due to space **7th harmonic** rotating forward at \(N_s/7\) (5th harmonic rotates backward and gives braking torque). **Eliminated** by short-pitching/distributing stator windings (fractional-slot coils) to suppress 5th & 7th space harmonics and skewing rotor bars.

*(Let's quickly note the exact corrected Circle Diagram figure right below — we will replace the placeholder cleanly in the next step!)*

---

#### Module 1 Worked Numericals

##### Worked Example 1.1 — Power Flow, Torque & Efficiency
**Problem:** A 4-pole, 50 Hz, 3-phase induction motor draws \(25\text{ kW}\) from the supply at \(1440\text{ rpm}\). Stator losses (core + copper) are \(1.2\text{ kW}\) and friction & windage losses are \(0.6\text{ kW}\). Calculate: (a) synchronous speed, slip, and rotor frequency, (b) air-gap power, rotor copper loss, and mechanical power developed, (c) developed torque, shaft torque, and efficiency.

**Solution:**
- **(a)** \(N_s = \frac{120 \times 50}{4} = \mathbf{1500\text{ rpm}}\), \(\quad s = \frac{1500 - 1440}{1500} = \mathbf{0.04\;(4\%)}\), \(\quad f_r = s f = 0.04 \times 50 = \mathbf{2.00\text{ Hz}}\).
- **(b)**
  $$P_{ag} = 25.0 - 1.2 = \mathbf{23.80\text{ kW}}$$
  $$P_{r,\text{cu}} = s P_{ag} = 0.04 \times 23{,}800 = \mathbf{952.0\text{ W}}$$
  $$P_{\text{mech}} = (1 - s) P_{ag} = 0.96 \times 23.80 = \mathbf{22.848\text{ kW}}$$
  $$P_{\text{out}} = 22.848 - 0.600 = \mathbf{22.248\text{ kW}}$$
- **(c)** \(\omega_s = \frac{2\pi \times 1500}{60} = 157.08\text{ rad/s}\), \(\omega_r = \frac{2\pi \times 1440}{60} = 150.80\text{ rad/s}\):
  $$T_{\text{dev}} = \frac{23{,}800}{157.08} = \mathbf{151.52\text{ N}\cdot\text{m}}, \qquad T_{\text{shaft}} = \frac{22{,}248}{150.80} = \mathbf{147.54\text{ N}\cdot\text{m}}$$
  $$\eta = \frac{22.248}{25.000} \times 100\% = \mathbf{88.99\%}$$

##### Worked Example 1.2 — Equivalent Circuit Parameters from NL & Blocked-Rotor Tests
**Problem:** A \(400\text{ V}\), 50 Hz, 3-phase star-connected, 4-pole IM gave:
- No-load test: \(V_L = 400\text{ V}, I_L = 5\text{ A}, P_0 = 800\text{ W}\)
- Blocked-rotor test: \(V_L = 100\text{ V}, I_L = 25\text{ A}, P_{sc} = 1500\text{ W}\)
Stator resistance per phase is \(R_1 = 0.35\;\Omega\). Find \(R_0, X_m, R_2', X_1 = X_2'\), slip at max torque \(s_m\), and approximate \(T_{\max}\).

**Solution:**
- **No-Load (per phase):** \(V_0 = 400/\sqrt{3} = 230.94\text{ V}\), \(P_{0,\text{ph}} = 800/3 = 266.67\text{ W}\).
  $$\cos\phi_0 = \frac{266.67}{230.94 \times 5} = 0.2309, \quad I_w = 5(0.2309) = 1.155\text{ A}, \quad I_m = 4.865\text{ A}$$
  $$R_0 = \frac{230.94}{1.155} = \mathbf{200.0\;\Omega}, \qquad X_m = \frac{230.94}{4.865} = \mathbf{47.47\;\Omega}$$
- **Blocked-Rotor (per phase):** \(V_{sc} = 100/\sqrt{3} = 57.735\text{ V}\), \(P_{sc,\text{ph}} = 500\text{ W}\).
  $$Z_{eq} = \frac{57.735}{25} = 2.309\;\Omega, \quad R_{eq} = \frac{500}{25^2} = 0.800\;\Omega, \quad X_{eq} = \sqrt{2.309^2 - 0.800^2} = 2.166\;\Omega$$
  $$R_2' = 0.800 - 0.35 = \mathbf{0.450\;\Omega}, \qquad X_1 = X_2' = \frac{2.166}{2} = \mathbf{1.083\;\Omega}$$
- **Maximum Torque:**
  $$s_m = \frac{0.450}{\sqrt{0.35^2 + 2.166^2}} = \mathbf{0.2051}, \qquad T_{\max} = \frac{3(230.94)^2}{2(157.08)(0.35 + 2.194)} = \mathbf{200.16\text{ N}\cdot\text{m}}$$

---

### Module 2: Starting, Speed Control, Double-Cage Motors & Single Phasing

#### 2.1 Starting Methods for Three-Phase Induction Motors

| Starter | Motor Type | Line Starting Current (\(I_{st}/I_{sc}\)) | Starting Torque (\(T_{st}/T_{\text{DOL}}\)) | Remarks |
| :--- | :--- | :--- | :--- | :--- |
| **DOL (Direct-On-Line)** | Small cage (\(<5\text{ kW}\)) | \(1\) (5–8× \(I_{\text{FL}}\)) | \(1\) | Full voltage; causes line dip on large units |
| **Star-Delta (\(Y\)-\(\Delta\))** | Medium cage (6 terminals) | \(\frac{1}{3}\) | \(\frac{1}{3}\) | Voltage reduced to \(1/\sqrt{3}\) during start; economical |
| **Autotransformer (tap \(x\))** | Large cage | \(x^2\) | \(x^2\) | Flexible tap selection (50%, 65%, 80%); higher cost |
| **Rotor Rheostat** | Slip-ring (wound) | Reduced | **Increased** (up to \(T_{\max}\)) | Ideal for heavy starting loads (hoists, mills) |

**Rotor Rheostat Design:** Maximum starting torque occurs when total rotor resistance equals standstill reactance: \(R_2 + R_{\text{ext}} = X_2\). For a stepped starter with \(n\) resistance sections cycling between currents \(I_{\max}\) and \(I_{\min}\) (ratio \(k = I_{\max}/I_{\min}\)):
$$R_1 = \frac{V_2}{I_{\max}}, \quad \text{successive total resistances form a geometric progression with ratio } \frac{1}{k} = \left(\frac{R_2}{R_{\text{total}}}\right)^{1/n}$$

#### 2.2 Speed Control Methods
From \(N = \frac{120f}{P}(1 - s)\):
1. **Pole changing:** Discrete speeds via consequent poles (2:1 ratio) or **PAM** (Pole Amplitude Modulation).
2. **Rotor resistance control (slip-ring only):** Shifts \(s_m\) rightward to reduce speed at constant torque, at the expense of \(s P_{ag}\) heat loss in external resistors (poor efficiency at low speed).
3. **Frequency control & Static Frequency Conversion (V/f Drive):** Varying supply frequency \(f\) via a rectifier + DC link + PWM inverter (**VSI/CSI** or cycloconverter). Maintaining constant **\(V/f\) ratio** keeps air-gap flux \(\Phi_m \propto V/f\) constant, avoiding magnetic saturation and yielding uniform pull-out torque from near-zero to base speed. Above base frequency, voltage stays constant (**field-weakening** region).

#### 2.3 Deep-Bar & Double-Cage Induction Motors
Standard squirrel-cage motors suffer low starting torque because of low \(R_2\). Using **skin effect** (since \(f_r = sf\) is 50 Hz at start and 1–2 Hz at run):
- **Deep-Bar Rotor:** Tall, narrow bars experience higher leakage flux at the bottom, forcing starting current into the top (smaller area → higher effective \(R_2\) → high \(T_{st}\)). At running slip, current distributes uniformly across the full depth (low \(R_2\) → high \(\eta\)).
- **Double-Cage Rotor:** Outer high-resistance, low-reactance cage dominates at **start** (high \(T_{st}\)); inner low-resistance, high-reactance cage dominates at **run** (low loss, high \(\eta\)). Modeled by two parallel rotor branches connected in parallel across the air-gap node.

#### 2.4 Single Phasing & Symmetrical Components Analysis
Opening one supply phase (**single phasing**) leaves a single-phase voltage across the remaining two lines. Decomposing the unbalanced stator currents into **positive-sequence** (\(I_1\)) and **negative-sequence** (\(I_2 = -I_1\)) components yields:
- Positive-sequence slip \(= s\) (motor torque \(T_+\))
- Negative-sequence slip \(= 2 - s\) (braking torque \(T_-\))
- Net torque \(T_{\text{net}} = T_+ - T_-\). At standstill (\(s=1\)), \(T_+ = T_- \implies T_{\text{net}} = 0\) (**cannot self-start**). If already running lightly loaded, it continues running while drawing \(\approx \sqrt{3}\times\) rated current in the remaining two phases, rapidly overheating unless protected by a **single-phase preventer**.

---

#### Module 2 Worked Numericals

##### Worked Example 2.1 — Starting Current & Torque Ratios + Rotor Rheostat
**Problem:** A 3-phase squirrel-cage motor draws \(6 I_{\text{FL}}\) at DOL starting and has full-load slip \(s_{\text{FL}} = 0.04\). Compute \(T_{st}/T_{\text{FL}}\) and \(I_{st}/I_{\text{FL}}\) for: (a) DOL, (b) Star-Delta, and (c) Autotransformer with \(60\%\) tap. Separately, a 6-pole slip-ring motor has \(R_2 = 0.12\;\Omega\) and \(X_2 = 0.96\;\Omega\) per phase; find external resistance needed for maximum starting torque.

**Solution:**
- **(a) DOL:** \(I_{st}/I_{\text{FL}} = \mathbf{6.00}\), \(\quad T_{st}/T_{\text{FL}} = \left(\frac{I_{sc}}{I_{\text{FL}}}\right)^2 s_{\text{FL}} = 6^2 \times 0.04 = \mathbf{1.44}\).
- **(b) Star-Delta:** \(I_{st}/I_{\text{FL}} = \frac{6}{3} = \mathbf{2.00}\), \(\quad T_{st}/T_{\text{FL}} = \frac{1.44}{3} = \mathbf{0.48}\).
- **(c) Autotransformer (\(x = 0.6\)):** \(I_{st}/I_{\text{FL}} = 0.6^2 \times 6 = \mathbf{2.16}\), \(\quad T_{st}/T_{\text{FL}} = 0.6^2 \times 1.44 = \mathbf{0.518}\).
- **External rotor resistance for \(T_{\max}\) at start:**
  $$R_2 + R_{\text{ext}} = X_2 \implies R_{\text{ext}} = 0.96 - 0.12 = \mathbf{0.84\;\Omega/\text{phase}}$$

##### Worked Example 2.2 — Speed Control by Rotor Resistance
**Problem:** A 4-pole, 50 Hz slip-ring IM has rotor resistance \(0.2\;\Omega/\text{phase}\) and runs at \(1440\text{ rpm}\) delivering rated torque. Find the external resistance per phase to drop its speed to \(1200\text{ rpm}\) at constant torque.

**Solution:**
- \(N_s = 1500\text{ rpm}\), \(s_1 = \frac{1500-1440}{1500} = 0.04\), \(s_2 = \frac{1500-1200}{1500} = 0.20\).
- In the low-slip linear region (\(T \propto s/R_2\)), constant torque requires \(\frac{s_1}{R_2} = \frac{s_2}{R_2 + R_{\text{ext}}}\):
  $$R_2 + R_{\text{ext}} = 0.2 \times \frac{0.20}{0.04} = 1.00\;\Omega \implies R_{\text{ext}} = 1.00 - 0.20 = \mathbf{0.80\;\Omega/\text{phase}}$$

---

### Module 3: Induction Generator, Synchronous Induction Motor & Single-Phase IM

#### 3.1 Induction Generator & Synchronous Induction Motor
- **Induction Generator:** Driving an IM above synchronous speed (\(N > N_s \implies s < 0\)) reverses the sign of \(R_2'/s\), turning mechanical input into electrical output. **Requires leading reactive power** (from the grid or parallel excitation capacitors in self-excited mode) to sustain air-gap flux. Widely used in fixed/variable-speed **wind turbines** and micro-hydro sets.
- **Synchronous Induction Motor:** Combines the high starting torque of a slip-ring IM with the constant-speed, unity/leading-PF operation of a synchronous motor. Started on rotor rheostat as an IM; once near synchronous speed, a **low-voltage DC exciter** is switched into the rotor windings (two phases in parallel, series with third), **pulling the rotor into step** with the RMF.

#### 3.2 Single-Phase Induction Motors: Double Revolving Field Theory
A single-phase pulsating stator MMF \(\Phi_m \cos\omega t\) decomposes into two equal, opposite-rotating fluxes of amplitude \(\Phi_m/2\):
- **Forward field** (\(+N_s\)): slip \(s_f = s\)
- **Backward field** (\(-N_s\)): slip \(s_b = 2 - s\)

Each induces torque independently: \(T_{\text{net}} = T_f - T_b\). At standstill (\(s = 1\)), \(s_f = s_b = 1 \implies T_f = T_b \implies \mathbf{T_{\text{net}} = 0}\). Hence a single-phase IM is **not inherently self-starting**, but develops net torque once nudged in either direction.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax602d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Double Revolving Field Theory — Forward, Backward &amp; Net Torque (1-Φ IM)</text>
  <!-- Horizontal axis: s from 0 (left x=80) to 2 (right x=600). s=1 at x=340. Horizontal speed = 1 - s -->
  <line x1="70" y1="130" x2="615" y2="130" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax602d)"/>
  <line x1="340" y1="225" x2="340" y2="38" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax602d)"/>
  <text x="330" y="46" text-anchor="end" fill="currentColor" font-size="10">Torque T</text>
  <text x="615" y="146" text-anchor="end" fill="currentColor" font-size="10">Slip s →</text>
  <!-- Forward Torque Tf (positive, peaks near s=0.18 at x=126) -->
  <path d="M80,130 Q105,62 135,58 Q210,72 340,104 Q480,118 600,122" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="155" y="54" fill="#10b981" font-size="10" font-weight="700">T_f (Forward)</text>
  <!-- Backward Torque Tb (negative, mirror of Tf, peaks near s=1.82 at x=554) -->
  <path d="M80,138 Q200,142 340,156 Q470,188 545,202 Q575,198 600,130" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="515" y="216" fill="#ef4444" font-size="10" font-weight="700">T_b (Backward)</text>
  <!-- Net Torque = Tf + Tb (zero at s=1!) -->
  <path d="M80,138 Q105,72 135,68 Q215,88 340,130 Q465,172 545,192 Q575,188 600,122" fill="none" stroke="#3b82f6" stroke-width="2.6"/>
  <circle cx="340" cy="130" r="4.5" fill="#f59e0b"/>
  <text x="348" y="122" fill="#f59e0b" font-size="9.5" font-weight="700">s=1: T_net = 0</text>
  <text x="200" y="96" fill="#3b82f6" font-size="10.5" font-weight="700">T_net = T_f − T_b</text>
  <!-- X ticks -->
  <text x="80" y="146" text-anchor="middle" fill="currentColor" font-size="9.5">s=0 (+Ns)</text>
  <text x="340" y="146" text-anchor="middle" fill="currentColor" font-size="9.5">s=1 (0 rpm)</text>
  <text x="600" y="146" text-anchor="middle" fill="currentColor" font-size="9.5">s=2 (−Ns)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Resolution of single-phase induction motor torque into forward (T_f) and backward (T_b) revolving-field components showing zero starting torque at s = 1.</figcaption></figure>

#### 3.3 Single-Phase IM Starting Methods
1. **Split-Phase (Resistance Start):** Main winding (low \(R\), high \(X\)) + auxiliary winding (high \(R\), low \(X\)) create \(\approx 30^\circ\) phase split. Centrifugal switch disconnects auxiliary winding at 75–80% speed. Moderate starting torque (fans, blowers).
2. **Capacitor-Start Induction-Run:** Series capacitor in auxiliary winding produces \(\approx 90^\circ\) shift → **very high starting torque** (compressors, pumps). Centrifugal switch cuts it out after start.
3. **Permanent Split Capacitor (PSC):** Single run capacitor stays continuously in circuit → quiet, high PF, no switch, lower starting torque (ceiling fans).
4. **Capacitor-Start Capacitor-Run (Two-Value):** Large electrolytic capacitor for starting + smaller oil/polypropylene capacitor continuously for high efficiency, PF, and low noise.
5. **Shaded-Pole Motor:** Copper shading ring on one side of each salient pole delays flux rise, producing a weak sweeping flux from unshaded to shaded portion. Extremely simple/cheap, very low starting torque and efficiency (small fans, timers).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 700 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="350" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Single-Phase IM: Double-Field Equivalent Circuit &amp; Capacitor-Start Schematic</text>
  <!-- Left: Equivalent Circuit -->
  <text x="175" y="42" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700">(a) Equivalent Circuit</text>
  <line x1="40" y1="75" x2="72" y2="75" stroke="currentColor" stroke-width="1.8"/>
  <rect x="72" y="65" width="46" height="20" rx="2" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="95" y="79" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">Z₁</text>
  <line x1="118" y1="75" x2="155" y2="75" stroke="currentColor" stroke-width="1.8"/>
  <!-- Zf box -->
  <rect x="155" y="55" width="125" height="42" rx="5" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.6"/>
  <text x="217" y="72" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">Z_f (Forward)</text>
  <text x="217" y="88" text-anchor="middle" fill="currentColor" font-size="8.5">(0.5R₂′/s + j0.5X₂′) || j0.5Xₘ</text>
  <!-- Connection down to Zb -->
  <path d="M280,75 L300,75 L300,150 L280,150" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <rect x="155" y="130" width="125" height="42" rx="5" fill="rgba(239,68,68,0.1)" stroke="#ef4444" stroke-width="1.6"/>
  <text x="217" y="147" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="700">Z_b (Backward)</text>
  <text x="217" y="163" text-anchor="middle" fill="currentColor" font-size="8.5">(0.5R₂′/(2−s) + j0.5X₂′) || j0.5Xₘ</text>
  <path d="M155,150 L40,150" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="38" cy="75" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="38" cy="150" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="32" y="116" text-anchor="end" fill="currentColor" font-size="11" font-weight="700">V₁</text>
  <text x="175" y="200" text-anchor="middle" fill="currentColor" font-size="9.5">T_net = I₁² (R_f − R_b) / ω_s</text>
  <!-- Divider -->
  <line x1="340" y1="38" x2="340" y2="210" stroke="currentColor" stroke-width="1" stroke-dasharray="4,4" opacity="0.3"/>
  <!-- Right: Capacitor-Start Winding Schematic -->
  <text x="520" y="42" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">(b) Capacitor-Start IM Schematic</text>
  <line x1="385" y1="78" x2="385" y2="178" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="385" cy="128" r="14" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="385" y="132" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700">AC</text>
  <!-- Main branch -->
  <line x1="385" y1="78" x2="480" y2="78" stroke="currentColor" stroke-width="1.8"/>
  <path d="M480,78 Q490,62 500,78 Q510,62 520,78 Q530,62 540,78 Q550,62 560,78" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="520" y="60" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">Main Winding (M)</text>
  <line x1="560" y1="78" x2="640" y2="78" stroke="currentColor" stroke-width="1.8"/>
  <!-- Rotor circle in middle -->
  <circle cx="520" cy="128" r="24" fill="rgba(148,163,184,0.14)" stroke="currentColor" stroke-width="1.8"/>
  <text x="520" y="132" text-anchor="middle" fill="currentColor" font-size="9" font-weight="700">Cage</text>
  <!-- Aux branch -->
  <line x1="385" y1="178" x2="430" y2="178" stroke="currentColor" stroke-width="1.8"/>
  <!-- Capacitor Cs -->
  <line x1="430" y1="168" x2="430" y2="188" stroke="#10b981" stroke-width="2.5"/>
  <line x1="440" y1="168" x2="440" y2="188" stroke="#10b981" stroke-width="2.5"/>
  <text x="435" y="203" text-anchor="middle" fill="#10b981" font-size="9" font-weight="700">C_s</text>
  <line x1="440" y1="178" x2="480" y2="178" stroke="currentColor" stroke-width="1.8"/>
  <path d="M480,178 Q490,162 500,178 Q510,162 520,178 Q530,162 540,178 Q550,162 560,178" fill="none" stroke="#8b5cf6" stroke-width="2"/>
  <text x="520" y="203" text-anchor="middle" fill="#8b5cf6" font-size="9.5" font-weight="700">Aux Winding (A)</text>
  <line x1="560" y1="178" x2="585" y2="178" stroke="currentColor" stroke-width="1.8"/>
  <!-- Centrifugal switch -->
  <line x1="585" y1="178" x2="612" y2="165" stroke="#ef4444" stroke-width="2"/>
  <circle cx="585" cy="178" r="2.5" fill="#ef4444"/>
  <circle cx="615" cy="178" r="2.5" fill="#ef4444"/>
  <text x="602" y="203" text-anchor="middle" fill="#ef4444" font-size="8.5" font-weight="700">Centrifugal Sw</text>
  <line x1="615" y1="178" x2="640" y2="178" stroke="currentColor" stroke-width="1.8"/>
  <line x1="640" y1="78" x2="640" y2="178" stroke="currentColor" stroke-width="1.8"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.2: (a) Double-revolving-field equivalent circuit of a single-phase induction motor and (b) capacitor-start wiring showing phase-shifting capacitor C_s and centrifugal switch.</figcaption></figure>

---

#### Module 3 Worked Numerical

##### Worked Example 3.1 — Single-Phase IM Performance via Double Revolving Field Theory
**Problem:** A \(230\text{ V}\), 50 Hz, 4-pole single-phase IM has \(Z_1 = 2 + j3\;\Omega\), \(R_2' = 4\;\Omega\), \(X_2' = 3\;\Omega\), and \(X_m = 60\;\Omega\). At slip \(s = 0.05\), compute \(Z_f, Z_b\), input current \(I_1\), power factor, net torque, and mechanical power developed.

**Solution:**
- Forward rotor impedance: \(\frac{0.5 R_2'}{s} + j0.5 X_2' = \frac{2}{0.05} + j1.5 = 40 + j1.5\;\Omega\) in parallel with \(j0.5 X_m = j30\;\Omega\):
  $$Z_f = \frac{j30(40 + j1.5)}{40 + j31.5} = \mathbf{13.888 + j19.064\;\Omega}$$
- Backward rotor impedance (\(2 - s = 1.95\)): \(\frac{2}{1.95} + j1.5 = 1.026 + j1.5\;\Omega\) in parallel with \(j30\;\Omega\):
  $$Z_b = \frac{j30(1.026 + j1.5)}{1.026 + j31.5} = \mathbf{0.929 + j1.459\;\Omega}$$
- Total impedance & current:
  $$Z_{\text{in}} = Z_1 + Z_f + Z_b = 16.817 + j23.522\;\Omega = 28.915 \angle 54.4^\circ\;\Omega$$
  $$|I_1| = \frac{230}{28.915} = \mathbf{7.954\text{ A}}, \qquad \text{PF} = \cos 54.4^\circ = \mathbf{0.582\text{ lagging}}$$
- Air-gap powers (\(\omega_s = 157.08\text{ rad/s}\)):
  $$P_f = I_1^2 R_f = (7.954)^2 (13.888) = 878.65\text{ W}, \qquad P_b = I_1^2 R_b = (7.954)^2 (0.929) = 58.80\text{ W}$$
- **Net developed torque & mechanical power:**
  $$T_{\text{net}} = \frac{878.65 - 58.80}{157.08} = \mathbf{5.219\text{ N}\cdot\text{m}}, \qquad P_m = (1 - 0.05)(878.65 - 58.80) = \mathbf{778.87\text{ W}}$$

---

### Module 4: Commutator, Reluctance & Hysteresis Motors

#### 4.1 EMF in Commutator Winding & Single-Phase AC Series Motor
- **Two EMFs induced in an AC commutator rotor:**
  1. **Rotational (Speed) EMF** \(E_r \propto \Phi N\) (in phase with field flux \(\Phi\), produces useful power).
  2. **Transformer EMF** \(E_t = 4.44 f N \Phi_m\) (lags \(\Phi\) by \(90^\circ\), causes severe sparking at brushes during commutation).
- **AC Series Motor Modifications over DC Series Motor:** Completely laminated yoke/poles (minimizes eddy losses), reduced field turns & air gap (lowers \(X_f\) to improve PF), high-resistance carbon brushes, **compensating winding** (cancels armature reaction reactance \(X_a\)), and **interpole winding** (shunted by resistor to inject a quadrature flux neutralizing transformer EMF \(E_t\) inside commutated coils).
- **Universal Motor:** Small non-compensated or conductively compensated series motor operating on both **AC and DC** at high speed (3000–20,000 rpm). Used in mixer-grinders, vacuum cleaners, power drills.

#### 4.2 Repulsion, Reluctance & Hysteresis Motors
- **Repulsion Motor:** Single-phase stator winding + commutator rotor whose brushes are **short-circuited and displaced by angle \(\alpha\)** from the stator magnetic axis. Torque \(T \propto \sin 2\alpha\) (zero at \(\alpha = 0^\circ\) or \(90^\circ\), max near \(45^\circ\)). Reversing brush shift reverses rotation. Variants: **compensated repulsion motor** (extra brush pair improves PF), **repulsion-start induction-run** (centrifugal short-circuits commutator bars at speed for high starting torque + constant induction run speed).
- **Reluctance Motor:** Synchronous motor with salient-pole/notched rotor cage (no DC field excitation). Starts as an induction motor; pulls into synchronism via **reluctance torque** \(T_{\text{rel}} \propto \sin 2\delta\) (minimum reluctance alignment). Used in timers, metering pumps, textile spindles.
- **Hysteresis Motor:** Smooth, cylindrical **hard-steel (chrome/cobalt)** rotor with no teeth or windings. Hysteresis lag angle \(\gamma\) between stator rotating flux \(\Phi_s\) and rotor magnetization \(B_r\) creates **constant torque from standstill right up to synchronous speed** — ultra-quiet and ripple-free (clocks, precision turntables, gyroscopes).

---

### Module 5: Special Electrical Machines & Linear Induction Motor

| Machine | Rotor / Moving Part | Excitation / Control | Key Characteristic & Applications |
| :--- | :--- | :--- | :--- |
| **Stepper Motor** (VR, PM, Hybrid) | Toothed soft-iron or PM + teeth | Digital sequential pulses | Step angle \(\theta_s = \frac{360^\circ}{m N_r}\) (VR) or \(\frac{360^\circ}{N_{\text{steps}}}\); open-loop digital positioning (CNC, 3D printers, robotics) |
| **Switched Reluctance Motor (SRM)** | Doubly salient soft-iron (no PM/winding) | Unipolar asymmetric bridge converter | Rugged, high-speed, fault-tolerant; torque \(T = \frac{1}{2} i^2 \frac{dL}{d\theta}\); higher torque ripple & acoustic noise |
| **BLDC Motor** | Permanent magnet (surface/interior) | 3-ph inverter with **Hall sensors** (120° trapezoidal) | Trapezoidal back-EMF, high power density, electronic commutation (drones, fans, e-bikes) |
| **PMSM** | Permanent magnet (usually IPM) | 3-ph sinusoidal inverter (**FOC** + encoder) | Sinusoidal back-EMF, ultra-low torque ripple, high efficiency (EV traction, servo drives) |
| **Linear Induction Motor (LIM)** | Flat secondary aluminum sheet + backing iron | 3-ph flat primary winding | Synchronous velocity \(v_s = 2\tau f\), thrust \(F = P_{ag}/v_s\); suffers **end effect** & large air gap (Maglev trains, conveyors) |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="370" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Special Electrical Machines: Rotor Cross-Sections &amp; Linear Induction Motor (LIM)</text>
  <!-- Panel 1: 4-phase / 6-tooth VR Stepper / SRM -->
  <text x="120" y="42" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700">(a) 8/6 SRM / VR Stepper</text>
  <circle cx="120" cy="118" r="60" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <circle cx="120" cy="118" r="46" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3" opacity="0.4"/>
  <!-- 4 salient stator poles drawn -->
  <rect x="108" y="58" width="24" height="20" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="1.3"/>
  <rect x="108" y="158" width="24" height="20" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="1.3"/>
  <rect x="60" y="106" width="20" height="24" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="1.3"/>
  <rect x="160" y="106" width="20" height="24" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="1.3"/>
  <!-- Salient rotor (6 lobes) -->
  <polygon points="120,83 128,97 148,97 137,118 148,139 128,139 120,153 112,139 92,139 103,118 92,97 112,97" fill="rgba(148,163,184,0.25)" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="120" cy="118" r="8" fill="currentColor" opacity="0.5"/>
  <text x="120" y="198" text-anchor="middle" fill="currentColor" font-size="9.5">No rotor PM or winding</text>
  <!-- Panel 2: BLDC / PMSM -->
  <text x="330" y="42" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">(b) PM Rotor (BLDC / PMSM)</text>
  <circle cx="330" cy="118" r="60" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <circle cx="330" cy="118" r="44" fill="rgba(148,163,184,0.12)" stroke="currentColor" stroke-width="1.5"/>
  <!-- Surface PM arcs (N red, S blue) -->
  <path d="M300,88 A42,42 0 0 1 360,88 L352,96 A30,30 0 0 0 308,96 Z" fill="rgba(239,68,68,0.45)" stroke="#ef4444" stroke-width="1.2"/>
  <text x="330" y="88" text-anchor="middle" fill="currentColor" font-size="9" font-weight="700">N</text>
  <path d="M300,148 A42,42 0 0 0 360,148 L352,140 A30,30 0 0 1 308,140 Z" fill="rgba(59,130,246,0.45)" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="330" y="153" text-anchor="middle" fill="currentColor" font-size="9" font-weight="700">S</text>
  <circle cx="330" cy="118" r="8" fill="currentColor" opacity="0.5"/>
  <text x="330" y="198" text-anchor="middle" fill="currentColor" font-size="9.5">Trapezoidal (BLDC) / Sine (PMSM)</text>
  <!-- Panel 3: Linear Induction Motor + Maglev -->
  <text x="580" y="42" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="700">(c) Linear Induction Motor (LIM)</text>
  <!-- Secondary reaction rail -->
  <rect x="455" y="138" width="250" height="14" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="455" y="152" width="250" height="16" fill="rgba(148,163,184,0.32)" stroke="currentColor" stroke-width="1.5"/>
  <text x="580" y="148" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700">Aluminum Conducting Sheet</text>
  <text x="580" y="164" text-anchor="middle" fill="currentColor" font-size="8.5">Backing Iron (Track)</text>
  <!-- Moving primary on vehicle -->
  <rect x="495" y="76" width="170" height="44" rx="4" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="580" y="95" text-anchor="middle" fill="#8b5cf6" font-size="10" font-weight="700">3-Φ Slotted Primary</text>
  <text x="580" y="110" text-anchor="middle" fill="currentColor" font-size="9">A · B · C · A′ · B′ · C′</text>
  <!-- Air gap label -->
  <text x="580" y="132" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-weight="700">Air Gap (Levitation + Thrust)</text>
  <!-- Motion arrow -->
  <line x1="510" y1="62" x2="645" y2="62" stroke="#10b981" stroke-width="2"/>
  <polygon points="645,57 658,62 645,67" fill="#10b981"/>
  <text x="580" y="56" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">v = (1−s)·2τf</text>
  <text x="580" y="198" text-anchor="middle" fill="currentColor" font-size="9.5">Unrolled rotary IM → Maglev thrust</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Comparison of (a) doubly-salient SRM/VR stepper, (b) surface permanent-magnet BLDC/PMSM rotor, and (c) single-sided Linear Induction Motor over a reaction rail.</figcaption></figure>

- **Magnetic Levitation (Maglev):** Uses either **Electromagnetic Suspension (EMS)** (controlled attractive electromagnets wrapping under a steel rail with active air-gap feedback) or **Electrodynamic Suspension (EDS)** (repulsive eddy currents induced in guideway coils by onboard superconducting magnets above a critical lift-off speed), combined with a LIM for frictionless propulsion.

#### Module 5 Worked Numerical
**Problem:** A single-sided Linear Induction Motor has pole pitch \(\tau = 0.25\text{ m}\) and operates at \(50\text{ Hz}\). At slip \(s = 0.12\) it transfers \(66\text{ kW}\) of air-gap power. Calculate synchronous linear speed, actual vehicle speed (in m/s and km/h), and electromagnetic thrust.

**Solution:**
- Synchronous velocity: \(v_s = 2\tau f = 2 \times 0.25 \times 50 = \mathbf{25.0\text{ m/s}\;(90.0\text{ km/h})}\)
- Actual linear speed: \(v = (1 - s) v_s = 0.88 \times 25.0 = \mathbf{22.0\text{ m/s}\;(79.2\text{ km/h})}\)
- Electromagnetic thrust: \(F = \frac{P_{ag}}{v_s} = \frac{66{,}000}{25.0} = \mathbf{2640\text{ N}}\)

---

### Practice Problems

1. A 6-pole, 50 Hz, 3-phase IM runs at \(960\text{ rpm}\) with air-gap power \(40\text{ kW}\). Compute slip, rotor frequency, rotor copper loss, and developed torque.
   *Ans: \(s = 0.04\), \(f_r = 2\text{ Hz}\), \(P_{r,\text{cu}} = 1600\text{ W}\), \(T_{\text{dev}} = 381.97\text{ N}\cdot\text{m}\).*
2. A squirrel-cage IM has \(I_{sc} = 5 I_{\text{FL}}\) and \(s_{\text{FL}} = 0.05\). Find \(T_{st}/T_{\text{FL}}\) with DOL and with a \(70\%\) tap autotransformer starter.
   *Ans: DOL: \(1.25\); Autotransformer: \(0.6125\).*
3. A 4-pole, 50 Hz IM has \(R_2' = 0.3\;\Omega\) and standstill reactance \(X_2' = 1.5\;\Omega\). Assuming \(R_1 \approx 0\), find \(s_m\) and the external rotor resistance needed to obtain maximum torque at starting.
   *Ans: \(s_m = 0.20\), \(R_{\text{ext}} = 1.20\;\Omega\).*
4. A 4-phase variable-reluctance stepper motor has \(60\) rotor teeth. Find the step angle and the shaft speed in rpm for a stepping pulse rate of \(480\text{ pulses/s}\).
   *Ans: \(\theta_s = 1.5^\circ\), \(N = 120\text{ rpm}\).*
5. A 50 Hz LIM has pole pitch \(0.30\text{ m}\) and operates at \(s = 0.10\). Find synchronous velocity and actual linear speed in km/h.
   *Ans: \(v_s = 108\text{ km/h}\), \(v = 97.2\text{ km/h}\).*
