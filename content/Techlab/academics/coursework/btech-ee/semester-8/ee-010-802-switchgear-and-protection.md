---
title: "EE 010 802 — Switchgear and Protection"
linkTitle: "Switchgear and Protection"
weight: 20
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 802 — Switchgear and Protection (4 credits)."
tags: ["B.Tech EE", "Semester 8", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 802`
- **Semester:** Semester 8
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hours Tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 95–96)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To develop the understanding of protection in power systems.

### Module I — (12 hours)

Switch Gear: Definition And Terminology, Protective Gear and Control Gear, Basics of
Switch Gear-Contactors, Isolators, Fuses, Earthling switches and Circuit Breakers
Circuit Breakers: Insulating fluid ,Properties of insulating and arc quenching medium
,initiation of arc in circuit breakers, arc interruption , current chopping and resistance
switching, capacitive current breaking, restriking and recovery voltage, main parts of a circuit
breaker, Rating of alternating current circuit breakers, DC circuit breakers. Bulk oil circuit
breakers – Minimum Oil circuit breakers -Vacuum circuit breakers- SF6 Gas circuit breakers
constructional details, principle of operation advantages and disadvantages

### Module II — (12 hours)

Structure of a power system, protective zone, primary and back up protection, basic
requirements, protective schemes. Classification of protective relays –Induction relays –
operating principle- constructional details and characteristics, thermal relays, transducer
relays, electronic relays, classification based on function.
Protective schemes-over current relaying, instantaneous over current relays, time delayed
relays ,definite time over current relays ,inverse time over current relays, IDMT relays and
relay coordination .Differential relays circulating current differential relays and voltage
balance differential relays, Biased percentage differential relays. Directional over current and
directional power relays. Distance relays –Impedance relays –reactance relays and mho type
relays- theory and applications.

### Module III — (12 hours)

Static relays –static relay components-static over current relays -static distance relays,-static
differential relays – static earth fault relays-static polyphase relays
Microprocessor based relays- over current, earth fault, impedance, reactance and Mho relay-
Application of microprocessor based relays. Relay testing

### Module IV — (12 hours)

Generator protection – faults in generators –stator protection –rotor protection –miscellaneous
protections .Conventional protection of generators. Motor Protection –stator protection- rotor
protection – overload protection –unbalance and single phasing protection-under voltage and
reverse phase protection-protection for loss of synchronism
Transformer protection-Faults in transformers-differential protection –over current and earth
fault protection –Bucholz relay. Protection of feeders - Radial feeders-parallel feeders - ring
mains-differential pilot protection –Merz price protection –Translay system. Protection of
transmission lines-definite time and time –distance protection-phase and earth fault
protection-carrier current protection

### Module V — (12 hours)

Over voltages in power systems –Power frequency over voltages-Switching over voltages
causes of over voltages
Protection against over voltages- surge arrestors .Wave propagation in Transmission lines and
cables- transmitted and reflected waves-surge impedance. Insulation coordination

Internal Continuous Assessment (Maximum Marks-50)
60% - Tests (minimum 2)
20% - Assignments (minimum 2) such as home work, problem solving, group discussions, quiz,
literature survey, seminar, term-project, software exercises, etc.
20% - Regularity in the class

## Text Books

1. Switch Gear and Power system Protection :Ravindra P Singh, Tata Mc Graw Hill
2. Switch Gear and Power System Protection : Badri Ram D N Viswakarma, Tata Mc Graw Hill

## References

1. Power System Protection and Switchgear: Ravindranath and Chander, New Age Int'l
2. Electrical Power Systems: C. L. Wadhwa, New Age Int'l
3. A Course in Electrical Power Systems: Sony, Gupta, Bhatnagar
4. Elements of Power System Analysis: William D. Stevenson, Tata Mc Graw Hill
5. Traveling Waves on Transmission Systems: Bewsley L. V.
6. Power System Protection: M. A Date, B. Oza and N.C Nair, Bharati Prakashan New Age
International

## Notes & Resources

---

## Module I: Switchgear & Circuit Breakers

### 1.1 Switchgear Fundamentals: Control Gear vs Protective Gear

**Switchgear** encompasses all devices used for switching, controlling, isolating, and protecting electrical circuits.
- **Control Gear:** Devices for normal operational switching, starting, regulating, and load transfer (e.g., switches, **contactors** designed for high mechanical/electrical endurance under rated current, motor starters).
- **Protective Gear:** Devices that detect abnormal conditions and isolate faulty sections automatically (e.g., **fuses**, protective relays, **circuit breakers**).

| Device | Load Breaking? | Fault Breaking? | Key Function & Interlock Note |
|---|---|---|---|
| **Contactor** | Yes (rated/overload) | No (use fuse/MCCB) | Frequent remote switching via electromagnetic coil |
| **Isolator (Disconnector)** | **No (no-load only!)** | No | Visible air-gap isolation for maintenance; interlocked with CB |
| **Earthing Switch** | No | Fault-making rated | Grounds isolated line/bus safely to discharge trapped charge |
| **HRC Fuse** | One-shot only | Yes (current-limiting) | Melts on \(I^2 t\) energy; low let-through energy, high rupturing capacity |
| **Circuit Breaker (CB)** | Yes | Yes (repeated) | Interrupts fault current under arc-control medium via relay trip |

**Standard Substation Isolation Sequence:** Open CB \(\rightarrow\) Verify open \(\rightarrow\) Open Isolators (Line then Bus) \(\rightarrow\) Close Earthing Switch. *(Reverse order for energizing.)*

### 1.2 Arc Phenomena, Interruption Theories & Insulating Fluids

When CB contacts separate under current, the electric field across the shrinking contact gap pulls electrons from the hot cathode (**thermionic emission** and **field emission**), ionizing the medium into a conducting plasma arc.

**Essential properties of an arc-quenching & insulating fluid:** high dielectric strength, high thermal conductivity, rapid dielectric recovery rate (de-ionization), electronegativity (electron capture, e.g., \(\text{SF}_6\)), chemical/thermal stability, non-flammability, and low arcing wear.

**Two Fundamental Arc Interruption Methods:**
1. **High-Resistance Interruption (used in DC CBs & low-voltage air CBs):** Lengthen, cool, and split the arc (arc chutes, magnetic blowout coils) until arc resistance exceeds system impedance, driving current to zero. Energy dissipated is \(\int v_{\text{arc}} i\,dt\).
2. **Low-Resistance (Current-Zero) Interruption (all HV AC CBs):** Exploits the natural AC current zero every half-cycle (\(10\text{ ms}\) at \(50\text{ Hz}\)). Two complementary theories describe the race between dielectric recovery and voltage buildup:
   - **Slepian's Recovery-Rate Theory:** Arc extinguishes if the **dielectric strength recovery** of the gap stays above the **restriking voltage** \(v_r(t)\) at all instants after current zero.
   - **Cassie / Mayr Energy-Balance Theory:** Arc clears if the rate of **power removal (cooling)** exceeds the rate of **ohmic heating** (\(v_{\text{arc}} i\)) in the arc column immediately after current zero.

### 1.3 Restriking Voltage, Recovery Voltage, Current Chopping & Resistance Switching

Immediately after current interruption at a natural zero (inductive fault, peak source voltage \(V_m\)), the source voltage tries to re-establish across the contact gap in series with system inductance \(L\) and stray capacitance \(C\):

$$v_r(t) = V_m\left(1 - \cos\omega_n t\right), \qquad \omega_n = \frac{1}{\sqrt{LC}}, \qquad f_n = \frac{1}{2\pi\sqrt{LC}}$$

- **Peak Restriking Voltage (undamped):** \(v_{r,\max} = 2V_m\) at \(t = \pi\sqrt{LC}\).
- **Rate of Rise of Restriking Voltage (RRRV):**
  $$\text{RRRV}(t) = \frac{dv_r}{dt} = V_m \omega_n \sin(\omega_n t)$$
  - \(\text{RRRV}_{\max} = V_m \omega_n = \dfrac{V_m}{\sqrt{LC}}\) (at \(t = \frac{\pi}{2}\sqrt{LC}\)).
  - \(\text{RRRV}_{\text{avg}} = \dfrac{2V_m}{\pi\sqrt{LC}} = 4 f_n V_m\).
- **Active Recovery Voltage:** Power-frequency RMS voltage across the contacts after transient oscillations die out; depends on power factor, grounding factor (first pole to clear factor \(1.5\) for ungrounded, \(1.3\) for grounded 3-phase systems), and armature reaction.

**Special Switching Transients:**
1. **Current Chopping:** In fast breakers (air-blast, VCB) interrupting low inductive magnetizing currents, the arc abruptly cuts off at instantaneous current \(i_0\) before natural zero. Stored magnetic energy converts to capacitive energy \(\frac{1}{2}Li_0^2 = \frac{1}{2}Cv^2\):
   $$v_{\text{chop}} = i_0 \sqrt{\frac{L}{C}}$$
2. **Resistance Switching:** A resistor \(R\) connected in parallel across CB contacts damps both TRV oscillations and current-chopping peaks. The transient natural frequency becomes \(\omega = \sqrt{\frac{1}{LC} - \frac{1}{4R^2 C^2}}\). For **critical damping** (no overshoot):
   $$R = \frac{1}{2}\sqrt{\frac{L}{C}}$$
3. **Capacitive Current Breaking:** Switching unloaded transmission lines or capacitor banks traps charge at \(+V_m\) on the load side. Half a cycle later the source reaches \(-V_m\), placing \(2V_m\) across the gap. A restrike rings the voltage up to \(-3V_m\), then \(+5V_m\) on successive restrikes!

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 800 255" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr802" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left Panel: LC + Shunt R equivalent circuit -->
  <text x="145" y="22" fill="currentColor" font-size="12.5" font-weight="bold" text-anchor="middle">(a) Resistance Switching Circuit</text>
  <!-- Source -->
  <circle cx="48" cy="120" r="18" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <path d="M 38 120 Q 43 110 48 120 Q 53 130 58 120" fill="none" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="48" y="152" fill="currentColor" font-size="9.5" text-anchor="middle">v(t)=Vm</text>
  <line x1="48" y1="102" x2="48" y2="66" stroke="currentColor" stroke-width="1.5"/>
  <line x1="48" y1="66" x2="88" y2="66" stroke="currentColor" stroke-width="1.5"/>
  <!-- L coil -->
  <path d="M 88 66 Q 94 52 100 66 Q 106 52 112 66 Q 118 52 124 66 Q 130 52 136 66" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="112" y="50" fill="#3b82f6" font-size="10.5" text-anchor="middle" font-weight="bold">L</text>
  <line x1="136" y1="66" x2="178" y2="66" stroke="currentColor" stroke-width="1.5"/>
  <!-- CB gap -->
  <line x1="178" y1="66" x2="210" y2="54" stroke="#ef4444" stroke-width="2"/>
  <circle cx="178" cy="66" r="3" fill="currentColor"/>
  <circle cx="212" cy="66" r="3" fill="currentColor"/>
  <text x="195" y="46" fill="#ef4444" font-size="10" text-anchor="middle" font-weight="bold">CB</text>
  <!-- Shunt resistor R across CB -->
  <line x1="178" y1="66" x2="178" y2="104" stroke="#10b981" stroke-width="1.4"/>
  <line x1="212" y1="66" x2="212" y2="104" stroke="#10b981" stroke-width="1.4"/>
  <rect x="178" y="96" width="34" height="16" rx="2" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/>
  <text x="195" y="108" fill="#10b981" font-size="9.5" text-anchor="middle" font-weight="bold">R</text>
  <!-- Line to fault and C -->
  <line x1="212" y1="66" x2="262" y2="66" stroke="currentColor" stroke-width="1.5"/>
  <line x1="262" y1="66" x2="262" y2="112" stroke="currentColor" stroke-width="1.5"/>
  <line x1="250" y1="112" x2="274" y2="112" stroke="#8b5cf6" stroke-width="2.2"/>
  <line x1="250" y1="122" x2="274" y2="122" stroke="#8b5cf6" stroke-width="2.2"/>
  <text x="242" y="121" fill="#8b5cf6" font-size="10.5" font-weight="bold" text-anchor="end">C</text>
  <line x1="262" y1="122" x2="262" y2="178" stroke="currentColor" stroke-width="1.5"/>
  <!-- Return -->
  <line x1="48" y1="138" x2="48" y2="178" stroke="currentColor" stroke-width="1.5"/>
  <line x1="48" y1="178" x2="262" y2="178" stroke="currentColor" stroke-width="1.5"/>
  <text x="155" y="205" fill="#10b981" font-size="10.5" text-anchor="middle">Critical damping: R = 0.5 √(L / C)</text>
  <text x="155" y="222" fill="currentColor" font-size="9.5" text-anchor="middle" opacity="0.8">Natural freq: f_n = 1 / (2π √(LC))</text>

  <line x1="305" y1="14" x2="305" y2="240" stroke="currentColor" opacity="0.22" stroke-dasharray="4 4"/>

  <!-- Right Panel: TRV waveforms -->
  <text x="555" y="22" fill="currentColor" font-size="12.5" font-weight="bold" text-anchor="middle">(b) Restriking Voltage (TRV) Waveforms</text>
  <!-- Axes -->
  <line x1="350" y1="205" x2="775" y2="205" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr802)"/>
  <line x1="350" y1="205" x2="350" y2="38" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr802)"/>
  <text x="780" y="209" fill="currentColor" font-size="10.5" font-weight="bold">t</text>
  <text x="342" y="45" fill="currentColor" font-size="10" text-anchor="end">v_r(t)</text>

  <!-- Vm & 2Vm lines -->
  <line x1="350" y1="130" x2="765" y2="130" stroke="#3b82f6" stroke-dasharray="4 3" opacity="0.7"/>
  <text x="344" y="134" fill="#3b82f6" font-size="10" text-anchor="end">V_m</text>
  <line x1="350" y1="55" x2="765" y2="55" stroke="#ef4444" stroke-dasharray="4 3" opacity="0.5"/>
  <text x="344" y="59" fill="#ef4444" font-size="10" text-anchor="end">2V_m</text>

  <!-- Undamped TRV (red): Vm(1 - cos(wt)) -->
  <path d="M 350 205 C 378 205 398 55 430 55 C 462 55 482 205 510 205 C 538 205 558 55 590 55 C 622 55 642 205 670 205 C 698 205 718 55 750 55" fill="none" stroke="#ef4444" stroke-width="2"/>
  <text x="432" y="47" fill="#ef4444" font-size="9.5" text-anchor="middle" font-weight="bold">Undamped (R=∞)</text>

  <!-- Critically damped TRV (green) -->
  <path d="M 350 205 Q 410 130 500 130 L 760 130" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <text x="645" y="122" fill="#10b981" font-size="9.5" text-anchor="middle" font-weight="bold">Critically Damped (R = 0.5√(L/C))</text>

  <!-- Dielectric strength recovery curve (amber dashed) -->
  <path d="M 350 198 Q 415 152 505 110 Q 595 75 745 62" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5 3"/>
  <text x="688" y="88" fill="#f59e0b" font-size="9.5" text-anchor="middle">Dielectric Recovery</text>

  <!-- Tangent for RRRV -->
  <line x1="362" y1="184" x2="424" y2="62" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.7"/>
  <text x="380" y="96" fill="currentColor" font-size="9" text-anchor="middle">Max RRRV</text>
  <text x="555" y="230" fill="currentColor" font-size="9.5" text-anchor="middle" opacity="0.8">If dielectric strength stays above v_r(t), the arc extinguishes permanently.</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1: (a) Equivalent LC circuit with shunt damping resistor R across CB contacts; (b) Undamped vs critically damped restriking voltage (TRV) waveforms compared against gap dielectric recovery.</figcaption>
</figure>

### 1.4 Circuit Breaker Ratings & Construction Types

**Main parts of a CB:** Fixed & moving contacts (Cu-W or Cu-Cr tips), arc-quenching chamber, operating mechanism (spring, pneumatic, hydraulic), insulating support & bushings, trip coil, and grading capacitors (for multi-break EHV CBs).

**AC Circuit Breaker Ratings (IEC 62271):**
- **Rated Voltage, Current & Frequency** (e.g., \(145\text{ kV}, 2000\text{ A}, 50\text{ Hz}\)).
- **Symmetrical Breaking Capacity:** \(I_{b,\text{sym}}\) (RMS AC component at instant of contact parting); MVA rating \(S_b = \sqrt{3}\,V_L\,I_{b,\text{sym}}\).
- **Asymmetrical Breaking Capacity:** \(\sqrt{I_{b,\text{sym}}^2 + I_{\text{DC}}^2}\) (includes decaying DC offset).
- **Rated Making Capacity (peak):** \(I_{\text{making}} = \sqrt{2} \times 1.8 \times I_{b,\text{sym}} = \mathbf{2.55 \times I_{b,\text{sym}}}\).
- **Short-Time Current Rating:** RMS current carried safely closed for \(1\text{ s}\) or \(3\text{ s}\) (thermal & electrodynamic withstand).

| Breaker Type | Voltage Range | Quenching Medium | Key Advantages | Limitations |
|---|---|---|---|---|
| **Bulk Oil (BOCB)** | Up to 132 kV (legacy) | Large volume mineral oil | Good cooling, self-restoring, CTs inside tank | Fire hazard, bulky, slow maintenance |
| **Minimum Oil (MOCB)** | 11–220 kV (legacy) | Small oil volume in interrupter | Less oil/cost/space than BOCB | Carbonization, still flammable, frequent service |
| **Vacuum (VCB)** | 3.3–36 kV (MV dominant) | High vacuum (\(10^{-5}\)–\(10^{-7}\) torr) | Compact, maintenance-free, fast recovery, safe | Current chopping on small inductive loads (use surge arresters) |
| **\(\text{SF}_6\) Gas (GCB)** | 36–800 kV (HV/EHV) | \(\text{SF}_6\) at 5–7 bar (puffer/self-blast) | Highest dielectric strength (2.5× air), silent, no fire | Global warming potential (GWP = 23,500), toxic arc byproducts |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 800 245" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Panel A: VCB Interrupter -->
  <text x="195" y="22" fill="#3b82f6" font-size="12.5" font-weight="bold" text-anchor="middle">(a) Vacuum Circuit Breaker (VCB) Bottle</text>
  <!-- Ceramic envelope -->
  <rect x="115" y="42" width="160" height="156" rx="10" fill="rgba(59,130,246,0.06)" stroke="currentColor" stroke-width="2"/>
  <text x="195" y="57" fill="#3b82f6" font-size="9" text-anchor="middle">High Vacuum (10⁻⁶ torr)</text>
  <!-- End caps -->
  <rect x="115" y="42" width="160" height="8" fill="currentColor" opacity="0.5"/>
  <rect x="115" y="190" width="160" height="8" fill="currentColor" opacity="0.5"/>
  <!-- Fixed stem & contact -->
  <rect x="184" y="28" width="22" height="72" fill="#f59e0b" opacity="0.7" stroke="#f59e0b"/>
  <rect x="164" y="98" width="62" height="14" rx="2" fill="#f59e0b" stroke="currentColor"/>
  <text x="104" y="75" fill="currentColor" font-size="9.5" text-anchor="end">Fixed</text>
  <text x="104" y="87" fill="currentColor" font-size="9.5" text-anchor="end">Contact</text>
  <!-- Vapor shield -->
  <line x1="133" y1="74" x2="133" y2="156" stroke="#8b5cf6" stroke-width="2.5"/>
  <line x1="257" y1="74" x2="257" y2="156" stroke="#8b5cf6" stroke-width="2.5"/>
  <text x="285" y="114" fill="#8b5cf6" font-size="9.5">Vapor</text>
  <text x="285" y="126" fill="#8b5cf6" font-size="9.5">Shield</text>
  <!-- Arc zone -->
  <path d="M 185 112 Q 195 120 185 128 M 205 112 Q 195 120 205 128" fill="none" stroke="#ef4444" stroke-width="1.8"/>
  <!-- Moving contact & bellows -->
  <rect x="164" y="128" width="62" height="14" rx="2" fill="#f59e0b" stroke="currentColor"/>
  <rect x="184" y="142" width="22" height="72" fill="#f59e0b" opacity="0.7" stroke="#f59e0b"/>
  <!-- Metallic bellows -->
  <path d="M 172 150 L 180 156 L 172 162 L 180 168 L 172 174 L 180 180 L 172 186" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <path d="M 218 150 L 210 156 L 218 162 L 210 168 L 218 174 L 210 180 L 218 186" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <text x="104" y="170" fill="#10b981" font-size="9.5" text-anchor="end">Metallic</text>
  <text x="104" y="182" fill="#10b981" font-size="9.5" text-anchor="end">Bellows</text>
  <text x="195" y="230" fill="currentColor" font-size="9.5" text-anchor="middle">Stroke ~6–12 mm; Cu-Cr spiral/AMF contacts</text>

  <line x1="395" y1="12" x2="395" y2="236" stroke="currentColor" opacity="0.22" stroke-dasharray="4 4"/>

  <!-- Panel B: SF6 Puffer CB -->
  <text x="600" y="22" fill="#10b981" font-size="12.5" font-weight="bold" text-anchor="middle">(b) SF₆ Puffer-Type Interrupter Chamber</text>
  <!-- Porcelain housing -->
  <rect x="440" y="54" width="320" height="126" rx="14" fill="rgba(16,185,129,0.06)" stroke="currentColor" stroke-width="2"/>
  <text x="600" y="72" fill="#10b981" font-size="9.5" text-anchor="middle">Pressurized SF₆ Gas (5–7 bar abs)</text>
  <!-- Fixed tulip contact (left) -->
  <line x1="420" y1="117" x2="495" y2="117" stroke="#f59e0b" stroke-width="8"/>
  <path d="M 495 104 L 526 108 M 495 130 L 526 126" fill="none" stroke="#f59e0b" stroke-width="3.5"/>
  <text x="485" y="96" fill="currentColor" font-size="9.5" text-anchor="middle">Fixed Tulip</text>
  <!-- PTFE Nozzle -->
  <path d="M 565 86 L 595 102 L 595 132 L 565 148" fill="none" stroke="#8b5cf6" stroke-width="3"/>
  <text x="580" y="164" fill="#8b5cf6" font-size="9.5" text-anchor="middle">PTFE Nozzle</text>
  <!-- Moving rod & puffer cylinder -->
  <line x1="556" y1="117" x2="780" y2="117" stroke="#f59e0b" stroke-width="6"/>
  <rect x="615" y="88" width="84" height="58" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.8"/>
  <line x1="658" y1="88" x2="658" y2="146" stroke="currentColor" stroke-width="3"/>
  <text x="658" y="82" fill="#3b82f6" font-size="9" text-anchor="middle">Puffer Cylinder + Piston</text>
  <!-- Arc + Gas blast arrows -->
  <path d="M 526 117 Q 540 107 556 117" fill="none" stroke="#ef4444" stroke-width="2.2"/>
  <path d="M 615 103 L 580 109 M 615 131 L 580 125" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="3 2"/>
  <text x="541" y="96" fill="#ef4444" font-size="9.5" text-anchor="middle" font-weight="bold">Arc</text>
  <text x="720" y="158" fill="currentColor" font-size="9.5" text-anchor="middle">→ Opening</text>
  <text x="720" y="170" fill="currentColor" font-size="9.5" text-anchor="middle">motion</text>
  <text x="600" y="230" fill="currentColor" font-size="9.5" text-anchor="middle">Compressed SF₆ blasts radially/axially through nozzle at current zero</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2: Constructional cross-sections of (a) Vacuum Circuit Breaker (VCB) interrupter bottle and (b) SF₆ puffer-type gas circuit breaker chamber.</figcaption>
</figure>

---

### Worked Numericals — Module I

#### Numerical 1.1: Restriking Voltage, RRRV & Critical Damping Resistance
In a \(132\text{ kV}, 50\text{ Hz}\) 3-phase system, the inductance and capacitance up to a circuit breaker location are \(L = 5\text{ mH}\) and \(C = 0.02\;\mu\text{F}\). Find: (a) peak restriking voltage, (b) natural oscillation frequency \(f_n\), (c) average and maximum RRRV, and (d) critical damping resistance.

**Solution:**
1. Peak phase voltage: \(V_m = \frac{\sqrt{2} \times 132}{\sqrt{3}} = 107.78\text{ kV}\).
2. **(a) Peak restriking voltage (undamped):** \(v_{r,\max} = 2V_m = \mathbf{215.56\text{ kV}}\).
3. **(b) Natural frequency:**
   $$f_n = \frac{1}{2\pi\sqrt{5\times 10^{-3} \times 0.02\times 10^{-6}}} = \frac{1}{2\pi\times 10^{-5}} = \mathbf{15.915\text{ kHz}}$$
4. **(c) RRRV:**
   - \(\text{RRRV}_{\max} = \dfrac{V_m}{\sqrt{LC}} = \dfrac{107.78\text{ kV}}{10^{-5}\text{ s}} = \mathbf{10.78\text{ kV/}\mu\text{s}}\).
   - \(\text{RRRV}_{\text{avg}} = 4 f_n V_m = 4 \times 15915.5 \times 107.78 = \mathbf{6.86\text{ kV/}\mu\text{s}}\).
5. **(d) Critical damping resistor:**
   $$R_c = \frac{1}{2}\sqrt{\frac{L}{C}} = 0.5\sqrt{\frac{5\times 10^{-3}}{0.02\times 10^{-6}}} = 0.5 \times 500 = \mathbf{250\;\Omega}$$

#### Numerical 1.2: AC Circuit Breaker Ratings
A \(33\text{ kV}\) circuit breaker is rated at \(1200\text{ A}, 1500\text{ MVA}, 3\text{ s}\). Find: (a) symmetrical breaking current, (b) rated making current (IEC), (c) short-time rating, and (d) asymmetrical breaking current if the DC component at contact separation is \(45\%\) of peak symmetrical current.

**Solution:**
- **(a) Symmetrical breaking current:** \(I_{b,\text{sym}} = \dfrac{1500}{\sqrt{3} \times 33} = \mathbf{26.24\text{ kA (rms)}}\).
- **(b) Making current:** \(I_{\text{making}} = 2.55 \times 26.24 = \mathbf{66.92\text{ kA (peak)}}\).
- **(c) Short-time current:** \(26.24\text{ kA for } 3\text{ s}\) (typical standard frame rating).
- **(d) Asymmetrical breaking current:** \(I_{\text{DC}} = 0.45 \times \sqrt{2}\,I_{b,\text{sym}} = 0.6364\,I_{b,\text{sym}}\).
  $$I_{b,\text{asym}} = I_{b,\text{sym}}\sqrt{1 + 0.6364^2} = 26.24 \times 1.1853 = \mathbf{31.11\text{ kA (rms)}}$$

---

## Module II: Protective Relaying & Relay Schemes

### 2.1 Protective Zones, Primary/Backup Protection & Basic Requirements

- **Five Fundamental Qualities of Protection:** **Selectivity** (discriminates faulty section only), **Sensitivity** (detects minimum fault levels), **Speed** (minimizes damage & preserves stability), **Reliability** (dependability = trip when needed; security = no false trips), **Economy** (cost balanced against asset risk).
- **Protective Zones:** Generators, transformers, busbars, transmission lines, and loads each lie in **overlapping zones** formed by placing CTs on both sides of circuit breakers so no blind spot exists.
- **Primary & Backup Protection:** Primary clears the fault first; backup (remote, local/separate panel, or Breaker Failure / LBB 50BF) operates after a coordination time delay only if primary fails.

### 2.2 Classification & Electromechanical Induction Relays

Relays are classified by **construction** (electromagnetic attraction, induction, thermal, static, numerical), **function** (overcurrent, directional, differential, distance, under/over-frequency, over/under-voltage), and **timing** (instantaneous, definite-time, inverse, IDMT).

**Induction Disc Relay Torque:** Two AC fluxes \(\Phi_1, \Phi_2\) displaced in space and in time by angle \(\theta\) induce eddy currents in a non-magnetic aluminum/copper disc:
$$T_d \propto \Phi_1 \Phi_2 \sin\theta$$
Because \(\Phi \propto I\), \(T_d = K_1 I^2 - K_2\) (net against spiral spring restraining torque \(K_2\)). In a **wattmetric** structure, upper and lower electromagnets create the flux phase shift; in a **shaded-pole** structure, a copper shading ring delays flux in one half of the pole face.

### 2.3 Overcurrent Relays, IDMT Coordination & Differential Relays

**Plug Setting Multiplier (PSM):**
$$\text{PSM} = \frac{\text{Fault Current in Relay Coil}}{\text{Pickup Current}} = \frac{I_f}{\text{CT Ratio} \times \text{PS} \times I_{\text{rated}}}$$

**IEC 60255 Standard IDMT Characteristic Equations** (where \(\text{TMS}\) is Time Multiplier Setting):
$$t = \text{TMS} \times \frac{k}{(\text{PSM})^\alpha - 1}$$

| Curve Type | \(k\) | \(\alpha\) | Typical Application |
|---|---|---|---|
| **Standard Inverse (SI)** | \(0.14\) | \(0.02\) | General feeder & line protection |
| **Very Inverse (VI)** | \(13.5\) | \(1.0\) | Steep drop in fault current along feeder |
| **Extremely Inverse (EI)** | \(80.0\) | \(2.0\) | Coordination with fuses & transformer thermal limit |

**Time Grading Coordination:** Upstream backup relay time \(t_{\text{backup}} = t_{\text{downstream}} + \text{CTI}\), where Coordination Time Interval \(\text{CTI} \approx 0.3\text{–}0.4\text{ s}\) (accounts for CB operating time + relay overtravel + safety margin).

**Differential Relays (Merz-Price):**
- *Circulating Current (current balance):* Used for generators/transformers; relay coil sees \(|I_1 - I_2|\).
- *Voltage Balance:* CTs connected in opposition across high-impedance relay; zero voltage under healthy through-load.
- *Biased Percentage Differential:* Restraining coil carries \(I_r = \frac{I_1 + I_2}{2}\) (or \(|I_1|+|I_2|/2\)); operating coil carries \(I_{\text{op}} = |I_1 - I_2|\). Trips when:
  $$|I_1 - I_2| > k\left(\frac{|I_1 + I_2|}{2}\right) + I_{p0}$$
  Bias slope \(k\) (typically \(15\%\)–\(40\%\)) prevents maloperation from CT saturation or tap mismatch on external through-faults!

### 2.4 Directional & Distance Relays (R-X Plane)

**Universal Relay Torque Equation:** \(T = K_1 I^2 + K_2 V^2 + K_3 VI \cos(\theta - \tau) - K_4\) (where \(\tau\) = Maximum Torque Angle, MTA).
- **Directional Overcurrent/Power:** \(K_1 = K_2 = 0 \implies T = K_3 VI \cos(\theta - \tau) - K_4\). Trips only for power/current flow in one half-plane (uses \(90^\circ\) quadrature connection: e.g., \(I_R\) polarized by \(V_{YB}\) for fault-voltage immunity).
- **Impedance Relay** (\(K_3 = 0\)): Trips when \(Z = V/I < Z_s\) (**circle centered at origin**; non-directional!).
- **Reactance Relay** (\(K_2 = 0\)): Trips when \(X = Z\sin\theta < X_s\) (**horizontal straight line**; immune to arc resistance \(R_{\text{arc}}\), ideal for short lines/earth faults; needs directional starter).
- **Mho (Admittance) Relay** (\(K_1 = 0\)): Trips when \(Z < Z_s \cos(\theta - \tau)\) (**circle passing through the origin**; **inherently directional**, best immunity to **power swings**, ideal for long EHV lines!).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr802b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Panel A: Overlapping Protective Zones -->
  <text x="200" y="20" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(a) Overlapping Protective Zones Around CBs</text>
  <!-- Line backbone -->
  <line x1="25" y1="88" x2="375" y2="88" stroke="currentColor" stroke-width="2.2"/>
  <!-- Gen -->
  <circle cx="48" cy="88" r="16" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="48" y="92" fill="currentColor" font-size="11" text-anchor="middle" font-weight="bold">G</text>
  <!-- CB1, CB2, CB3 -->
  <rect x="108" y="80" width="16" height="16" fill="#ef4444"/>
  <rect x="188" y="80" width="16" height="16" fill="#ef4444"/>
  <rect x="278" y="80" width="16" height="16" fill="#ef4444"/>
  <!-- Transformer -->
  <circle cx="152" cy="88" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="164" cy="88" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <!-- Busbar -->
  <line x1="238" y1="62" x2="238" y2="114" stroke="currentColor" stroke-width="4"/>
  <!-- Zones (overlapping dashed boxes) -->
  <rect x="20" y="54" width="108" height="68" rx="14" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-dasharray="4 2"/>
  <text x="64" y="48" fill="#3b82f6" font-size="9.5" text-anchor="middle">Gen Zone</text>
  <rect x="104" y="48" width="104" height="80" rx="14" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-dasharray="4 2"/>
  <text x="156" y="42" fill="#10b981" font-size="9.5" text-anchor="middle">Tx Zone</text>
  <rect x="184" y="54" width="114" height="68" rx="14" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" stroke-dasharray="4 2"/>
  <text x="241" y="48" fill="#f59e0b" font-size="9.5" text-anchor="middle">Bus Zone</text>
  <rect x="274" y="58" width="106" height="60" rx="14" fill="rgba(139,92,246,0.08)" stroke="#8b5cf6" stroke-dasharray="4 2"/>
  <text x="330" y="52" fill="#8b5cf6" font-size="9.5" text-anchor="middle">Line Zone</text>

  <!-- Panel A bottom: IDMT curves -->
  <text x="200" y="148" fill="currentColor" font-size="11.5" font-weight="bold" text-anchor="middle">(b) IEC IDMT Time–Current Curves (TMS = 1)</text>
  <line x1="48" y1="238" x2="365" y2="238" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr802b)"/>
  <line x1="48" y1="238" x2="48" y2="156" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr802b)"/>
  <text x="372" y="242" fill="currentColor" font-size="9.5">PSM</text>
  <text x="42" y="162" fill="currentColor" font-size="9.5" text-anchor="end">t(s)</text>
  <!-- SI (blue) -->
  <path d="M 65 170 Q 115 202 350 220" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="328" y="213" fill="#3b82f6" font-size="9">SI (k=0.14)</text>
  <!-- VI (amber) -->
  <path d="M 62 158 Q 100 205 350 230" fill="none" stroke="#f59e0b" stroke-width="2"/>
  <text x="218" y="220" fill="#f59e0b" font-size="9">VI (k=13.5)</text>
  <!-- EI (red) -->
  <path d="M 75 158 Q 105 218 350 235" fill="none" stroke="#ef4444" stroke-width="2"/>
  <text x="148" y="232" fill="#ef4444" font-size="9">EI (k=80)</text>

  <line x1="412" y1="12" x2="412" y2="255" stroke="currentColor" opacity="0.22" stroke-dasharray="4 4"/>

  <!-- Panel C: R-X Plane Distance Relays -->
  <text x="615" y="20" fill="currentColor" font-size="12.5" font-weight="bold" text-anchor="middle">(c) R–X Plane: Distance Relay Characteristics</text>
  <!-- R and X axes -->
  <line x1="440" y1="175" x2="790" y2="175" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr802b)"/>
  <line x1="595" y1="248" x2="595" y2="30" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr802b)"/>
  <text x="796" y="179" fill="currentColor" font-size="11" font-weight="bold">R</text>
  <text x="585" y="38" fill="currentColor" font-size="11" font-weight="bold" text-anchor="end">X</text>

  <!-- Impedance circle (blue dashed, centered at origin) -->
  <circle cx="595" cy="175" r="68" fill="none" stroke="#3b82f6" stroke-width="1.8" stroke-dasharray="5 3"/>
  <text x="502" y="128" fill="#3b82f6" font-size="9.5" font-weight="bold">Impedance</text>
  <text x="502" y="140" fill="#3b82f6" font-size="8.5">(non-dir)</text>

  <!-- Reactance horizontal line (amber) -->
  <line x1="448" y1="92" x2="778" y2="92" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 3"/>
  <text x="716" y="85" fill="#f59e0b" font-size="9.5" font-weight="bold">Reactance (X &lt; X_s)</text>

  <!-- Mho circle (emerald, passes through origin, tilted along line angle) -->
  <circle cx="622" cy="120" r="61" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2.2"/>
  <text x="692" y="128" fill="#10b981" font-size="9.5" font-weight="bold">Mho (Z1)</text>
  <text x="692" y="140" fill="#10b981" font-size="8.5">(inherently dir)</text>

  <!-- Line impedance vector Z_L -->
  <line x1="595" y1="175" x2="652" y2="62" stroke="#ef4444" stroke-width="2.4" marker-end="url(#arr802b)"/>
  <text x="664" y="64" fill="#ef4444" font-size="10" font-weight="bold">Z_L (line)</text>
  <!-- Load region -->
  <rect x="704" y="183" width="66" height="24" rx="4" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-dasharray="2 2"/>
  <text x="737" y="199" fill="#8b5cf6" font-size="8.5" text-anchor="middle">Load Zone</text>
  <text x="595" y="258" fill="currentColor" font-size="9" text-anchor="middle" opacity="0.8">Mho excludes load encroachment &amp; maximizes power-swing immunity</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3: (a) Overlapping protective zones around CBs; (b) IEC 60255 IDMT curves (SI, VI, EI); (c) Impedance, Reactance, and Mho relay characteristics on the R–X plane.</figcaption>
</figure>

---

### Worked Numericals — Module II

#### Numerical 2.1: IDMT Overcurrent Relay Coordination
Two radial feeder relays \(R_2\) (downstream) and \(R_1\) (upstream) use Standard Inverse IDMT relays (\(k=0.14, \alpha=0.02\)). Both have CT ratio \(400/5\text{ A}\) and \(100\%\) plug setting (\(I_{\text{pickup}} = 5\text{ A}\) secondary). For a fault just beyond \(R_2\) of \(4000\text{ A}\) primary, \(R_2\) has \(\text{TMS}_2 = 0.1\). Taking \(\text{CTI} = 0.35\text{ s}\), find \(\text{TMS}_1\) for \(R_1\).

**Solution:**
1. Secondary fault current: \(I_{f,\text{sec}} = 4000 \times \frac{5}{400} = 50\text{ A}\).
2. \(\text{PSM} = \frac{50}{5} = 10\).
3. Base curve time at \(\text{TMS} = 1\):
   $$t_{\text{base}} = \frac{0.14}{10^{0.02} - 1} = \frac{0.14}{1.04713 - 1} = \frac{0.14}{0.04713} = 2.971\text{ s}$$
4. Operating time of \(R_2\): \(t_2 = 0.1 \times 2.971 = \mathbf{0.297\text{ s}}\).
5. Required operating time of \(R_1\): \(t_1 = 0.297 + 0.35 = \mathbf{0.647\text{ s}}\).
6. Required \(\text{TMS}_1\):
   $$\text{TMS}_1 = \frac{0.647}{2.971} = \mathbf{0.218} \quad (\text{select next standard } 0.22)$$

#### Numerical 2.2: Biased Percentage Differential Relay
A generator differential relay has bias slope \(k = 20\%\) and minimum pickup \(I_{p0} = 0.2\text{ A}\) (secondary). For an external through-fault producing \(I_1 = 22.0\text{ A}\) and \(I_2 = 18.5\text{ A}\) (due to CT saturation error), determine whether the relay trips.

**Solution:**
1. Operating (spill) current: \(I_{\text{op}} = |22.0 - 18.5| = 3.50\text{ A}\).
2. Restraining current: \(I_r = \frac{22.0 + 18.5}{2} = 20.25\text{ A}\).
3. Trip threshold:
   $$I_{\text{thresh}} = k I_r + I_{p0} = 0.20(20.25) + 0.20 = 4.05 + 0.20 = 4.25\text{ A}$$
4. Since \(I_{\text{op}} = 3.50\text{ A} < 4.25\text{ A}\), the relay **RESTRAINS (does NOT maloperate)**.

---

## Module III: Static & Microprocessor-Based Relays

### 3.1 Static Relay Architecture & Comparators

A **static relay** replaces moving coils/discs with solid-state analog/digital electronics:
$$\text{CT/PT} \longrightarrow \text{Aux. Signal Conditioner/Filter} \longrightarrow \text{Rectifier/Phase Shifter} \longrightarrow \text{Comparator} \longrightarrow \text{Timer/Integrator} \longrightarrow \text{Output Thyristor/Reed Relay}$$

- **Amplitude Comparator:** Compares scalar magnitudes \(|S_1| \ge |S_2|\) (e.g., overcurrent, biased differential).
- **Phase Comparator:** Checks phase angle between \(S_1\) and \(S_2\) (coincidence angle \(\gamma \ge 90^\circ\) for a Mho relay where \(S_1 = I Z_r - V\) and \(S_2 = V\); produces block-average or sampling output).
- **Key Equivalence:** Any amplitude comparator comparing \(|S_A| > |S_B|\) converts to a phase comparator using \(S_1 = S_A + S_B\) and \(S_2 = S_A - S_B\).
- **Major Static Schemes:**
  - *Static Overcurrent:* Precision rectifier + RC inverse-time charging circuit + level detector.
  - *Static Distance:* Block-average / sampling phase comparator for Mho, Impedance, Reactance, or Quadrilateral characteristics.
  - *Static Differential:* Full-wave rectifier bridge + 2nd harmonic notch/restraint filter (prevents inrush tripping on transformers).
  - *Static Earth Fault & Polyphase:* Zero-sequence \(3I_0\) sensing; multi-input sine/cosine phase comparators covering all 3 phases simultaneously (eliminates separate single-phase relay sets).

### 3.2 Microprocessor-Based (Numerical) Relays

Modern **IEDs (Intelligent Electronic Devices)** digitize waveforms and execute all protection, metering, SCADA, and IEC 61850 GOOSE communications in software:
1. **Anti-aliasing Low-Pass Filter (LPF):** Analog filter removes frequencies above Nyquist \(f_s / 2\).
2. **Sample & Hold (S/H) + Multiplexer + ADC:** Samples at e.g. \(N = 8, 16,\text{ or } 32\) samples/cycle (12–16 bit resolution).
3. **Phasor Extraction (DSP):** **Full-cycle DFT** extracts exact fundamental magnitude & angle while rejecting DC offset & harmonics:
   $$X_c = \frac{2}{N}\sum_{k=0}^{N-1} x_k \cos\!\left(\frac{2\pi k}{N}\right), \qquad X_s = \frac{2}{N}\sum_{k=0}^{N-1} x_k \sin\!\left(\frac{2\pi k}{N}\right)$$
   $$\hat{X} = X_c - jX_s, \qquad |X| = \sqrt{X_c^2 + X_s^2}, \qquad \phi = \tan^{-1}(-X_s/X_c)$$
4. **Software Relay Logic:**
   - *Overcurrent / Earth Fault:* Compare \(|I_{\text{fund}}|\) or \(|3I_0|\) against pickup + accumulate inverse-time integral \(\sum \Delta t / t(I) \ge 1\).
   - *Impedance / Reactance / Mho:* Compute apparent impedance \(Z = \hat{V}/\hat{I} = R + jX\); test \(R^2 + X^2 < Z_s^2\) (Impedance), \(X < X_s\) (Reactance), or \((R - R_c)^2 + (X - X_c)^2 < r^2\) (Mho/Quadrilateral).
5. **Added Benefits:** Continuous self-diagnostics, disturbance recording (COMTRADE), Sequence of Events (SOE), adaptive settings, and reduced wiring/panel footprint.

### 3.3 Relay Testing

- **Secondary Injection Test:** Injects calibrated low-voltage/current signals directly into relay terminals (bypasses CT/PT) to verify pickup, dropout, operating time, phase angle, and reach.
- **Primary Injection Test:** Passes high test current through the actual primary CT conductor to verify CT ratio, polarity, burden, and complete wiring integrity up to the relay and trip coil.
- **Type Tests:** Rigorous design qualification (impulse withstand, EMC/RFI immunity, temperature/vibration).
- **Routine & Commissioning Tests:** Performed at factory and before energization using modern microprocessor test sets (dynamic fault playback).

---

### Worked Numericals — Module III

#### Numerical 3.1: Static Mho Relay Coincidence Time
A static block-average phase comparator implements a Mho relay at \(50\text{ Hz}\) using signals \(S_1 = \hat{I}Z_r - \hat{V}\) and \(S_2 = \hat{V}\). Trip occurs when the phase difference \(|\angle S_1 - \angle S_2| \le 90^\circ\) (coincidence \(\ge 90^\circ\)). What is the minimum coincidence duration per half-cycle (in ms) required to assert a trip?

**Solution:**
- Period of \(50\text{ Hz}\) wave: \(T = \frac{1}{50} = 20\text{ ms}\).
- Half-cycle (\(180^\circ\)) duration: \(10\text{ ms}\).
- For a threshold of \(90^\circ\) coincidence:
  $$t_{\text{coinc}} = \frac{90^\circ}{180^\circ} \times 10\text{ ms} = \mathbf{5.0\text{ ms}}$$
  *(Equivalently, integrating \(+1\) during coincidence and \(-1\) during non-coincidence yields net positive integrator output iff \(t_{\text{coinc}} > 5\text{ ms}\)).*

#### Numerical 3.2: Numerical Relay DFT Impedance Calculation
A digital distance relay samples voltage and current at \(N = 4\) samples/cycle (\(200\text{ Hz}\) at \(50\text{ Hz}\)). One cycle of samples gives:
- Voltage (kV): \(v = [0,\; +100,\; 0,\; -100]\)
- Current (kA): \(i = [-2.0,\; +2.0,\; +2.0,\; -2.0]\)
Compute the apparent impedance \(Z = R + jX\) seen by the relay and check whether a Reactance relay set at \(X_s = 40\;\Omega\) trips.

**Solution:**
Using \(X_c = \frac{2}{4}\sum x_k \cos(90^\circ k) = 0.5(x_0 - x_2)\) and \(X_s = 0.5(x_1 - x_3)\):
- **Voltage phasor:** \(V_c = 0.5(0 - 0) = 0\); \(V_s = 0.5(100 - (-100)) = +100 \implies \hat{V} = -j100 = 100\angle -90^\circ\text{ kV}\).
- **Current phasor:** \(I_c = 0.5(-2.0 - 2.0) = -2.0\); \(I_s = 0.5(2.0 - (-2.0)) = +2.0 \implies \hat{I} = -2.0 - j2.0 = 2\sqrt{2}\angle -135^\circ\text{ kA}\) (lagging \(V\) by \(45^\circ\)).
- **Apparent Impedance:**
  $$Z = \frac{-j100}{-2 - j2} = \frac{-j100(-2 + j2)}{4 + 4} = \frac{200 + j200}{8} = \mathbf{25 + j25\;\Omega}$$
- Since inductive reactance \(X = +25\;\Omega < X_s = 40\;\Omega\), the reactance relay **TRIPS**.

---

## Module IV: Apparatus & Line Protection

### 4.1 Generator & Motor Protection

**Generator Faults & Conventional Protection:**
- **Stator Faults:** Biased differential (87G) for phase-to-phase faults; stator earth fault (95% via neutral voltage/current 64G, 100% via 3rd-harmonic voltage or 20 Hz injection); inter-turn protection (split-phase differential).
- **Rotor Faults:** Rotor earth fault (64F — 1st fault alarms, 2nd fault risks severe magnetic unbalance); loss of field / excitation (40 — offset Mho relay looking into 4th quadrant).
- **Miscellaneous:** Reverse power (32 — prime-mover failure/motoring), negative-phase-sequence (46 — \(I_2^2 t\) rotor surface heating), over/under-frequency (81), overexcitation \(V/f\) (24), out-of-step (78).

**Motor Protection:**
- Stator short-circuit (instantaneous OC/differential for large motors), thermal overload (\(I^2 t\) thermal replica, 49), unbalance & single-phasing (negative-sequence 46), undervoltage (27), reverse phase sequence (47), locked rotor / long start (48/51LR), loss of synchronism (synchronous motors — power factor/field slip relay).

### 4.2 Transformer, Feeder & Transmission Line Protection

**Transformer Protection:**
- **Differential Protection (87T):** Must overcome three unique false-trip hazards:
  1. *Phase shift* (\(\Delta\text{-Y}\) \(30^\circ\) shift): compensated by connecting CTs in **Y on \(\Delta\) side** and **\(\Delta\) on Y side** (or software matrix in numerical IEDs).
  2. *CT ratio & tap-changer mismatch*: absorbed by bias slope \(20\%\)–\(40\%\).
  3. *Magnetizing inrush* (rich in **2nd harmonic**, 15%–60%): blocked via **2nd-harmonic restraint**; *overfluxing* blocked via **5th-harmonic restraint**.
- **Buchholz Relay** (gas-actuated, oil-immersed transformers, installed in pipe between tank and conservator at \(3^\circ\)–\(7^\circ\) tilt):
  - *Upper float* (slow gas accumulation from incipient arcing/overheating) \(\rightarrow\) **ALARM**.
  - *Lower flap* (violent oil surge from severe internal short circuit) \(\rightarrow\) **TRIP**.
- **Restricted Earth Fault (REF, 64REF):** Covers the entire grounded Y-winding down to ~5–10% from neutral; **Overcurrent/Earth Fault (50/51/51N)** acts as backup.

**Feeder Protection:**
- *Radial Feeders:* Time-graded IDMT relays (longest time at source end).
- *Parallel Feeders:* Non-directional OC at source end + **directional OC** at receiving end (isolates faulted line without interrupting healthy parallel line).
- *Ring Mains:* Directional graded relays looking into the ring from both sides (except non-directional at the single power source).
- *Pilot-Wire Differential:* **Merz-Price** circulating current & **Translay** system (balanced-voltage induction relay with built-in phase/capacitance compensation).

**Transmission Line Protection:**
- **Stepped 3-Zone Time-Distance Protection:**
  - *Zone 1:* \(80\%\) of line \(AB\) — **instantaneous** (\(t_1 \approx 0.02\text{–}0.05\text{ s}\); under-reaches to prevent overreach on CT/PT errors).
  - *Zone 2:* \(100\%\) of \(AB + 20\%\text{–}50\%\) of shortest adjacent line \(BC\) — **\(t_2 \approx 0.3\text{–}0.4\text{ s}\)**.
  - *Zone 3:* \(100\%\) of \(AB + 120\%\) of longest adjacent line \(BC\) — **\(t_3 \approx 0.8\text{–}1.2\text{ s}\)** (remote backup).
  - *Earth-fault residual compensation:* \(I_{\text{comp}} = I_{\text{phase}} + k_0 (3I_0)\) where \(k_0 = \frac{Z_0 - Z_1}{3Z_1}\).
- **Carrier Current Protection (PLCC):** Uses high-frequency carrier (\(50\text{–}500\text{ kHz}\)) injected via **coupling capacitor** and confined to the protected line by **wave traps** (line traps). Enables 100% instantaneous protection via POTT (permissive overreaching transfer trip), PUTT, DCB (blocking), or phase comparison.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Panel A: Transformer Differential + Buchholz -->
  <text x="200" y="20" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(a) Δ–Y Transformer Differential &amp; Buchholz</text>
  <!-- Main Tx -->
  <rect x="135" y="64" width="130" height="82" rx="6" fill="rgba(59,130,246,0.06)" stroke="currentColor" stroke-width="1.8"/>
  <text x="200" y="96" fill="currentColor" font-size="11" font-weight="bold" text-anchor="middle">Power Tx</text>
  <text x="200" y="114" fill="#3b82f6" font-size="10.5" text-anchor="middle">Δ  /  Y_g</text>
  <!-- Conservator & Buchholz -->
  <rect x="214" y="32" width="54" height="18" rx="4" fill="none" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="241" y="45" fill="#f59e0b" font-size="8.5" text-anchor="middle">Conserv.</text>
  <line x1="184" y1="64" x2="214" y2="41" stroke="#f59e0b" stroke-width="1.8"/>
  <circle cx="199" cy="52" r="7" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="155" y="46" fill="#f59e0b" font-size="9" text-anchor="end">Buchholz</text>
  <text x="155" y="57" fill="#f59e0b" font-size="8.5" text-anchor="end">(Gas/Surge)</text>
  <!-- Lines & CTs -->
  <line x1="35" y1="105" x2="135" y2="105" stroke="currentColor" stroke-width="2.2"/>
  <line x1="265" y1="105" x2="365" y2="105" stroke="currentColor" stroke-width="2.2"/>
  <!-- CT1 (Star on Delta side) -->
  <circle cx="88" cy="105" r="13" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <text x="88" y="84" fill="#10b981" font-size="9.5" text-anchor="middle" font-weight="bold">CT₁ (Y)</text>
  <!-- CT2 (Delta on Star side) -->
  <circle cx="312" cy="105" r="13" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <text x="312" y="84" fill="#10b981" font-size="9.5" text-anchor="middle" font-weight="bold">CT₂ (Δ)</text>
  <!-- Pilot wires to 87T relay -->
  <path d="M 88 118 L 88 202 L 156 202" fill="none" stroke="#10b981" stroke-width="1.5"/>
  <path d="M 312 118 L 312 202 L 244 202" fill="none" stroke="#10b981" stroke-width="1.5"/>
  <!-- 87T Relay -->
  <rect x="156" y="182" width="88" height="44" rx="6" fill="rgba(239,68,68,0.1)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="200" y="201" fill="#ef4444" font-size="11" font-weight="bold" text-anchor="middle">87T Relay</text>
  <text x="200" y="216" fill="currentColor" font-size="8.5" text-anchor="middle">2nd-Harm. Restraint</text>
  <text x="200" y="248" fill="currentColor" font-size="9" text-anchor="middle" opacity="0.8">Y-connected CT on Δ side, Δ-connected CT on Y side cancels 30° shift</text>

  <line x1="406" y1="12" x2="406" y2="255" stroke="currentColor" opacity="0.22" stroke-dasharray="4 4"/>

  <!-- Panel B: 3-Zone Stepped Distance Timing -->
  <text x="615" y="20" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(b) Stepped 3-Zone Distance Protection Timing</text>
  <!-- Buses A, B, C -->
  <line x1="450" y1="220" x2="780" y2="220" stroke="currentColor" stroke-width="2.2"/>
  <line x1="450" y1="196" x2="450" y2="228" stroke="currentColor" stroke-width="3"/>
  <line x1="600" y1="196" x2="600" y2="228" stroke="currentColor" stroke-width="3"/>
  <line x1="740" y1="196" x2="740" y2="228" stroke="currentColor" stroke-width="3"/>
  <text x="450" y="243" fill="currentColor" font-size="10.5" font-weight="bold" text-anchor="middle">Bus A (R_A)</text>
  <text x="600" y="243" fill="currentColor" font-size="10.5" font-weight="bold" text-anchor="middle">Bus B</text>
  <text x="740" y="243" fill="currentColor" font-size="10.5" font-weight="bold" text-anchor="middle">Bus C</text>
  <!-- Zone 1: 80% AB -->
  <line x1="450" y1="176" x2="570" y2="176" stroke="#10b981" stroke-width="3"/>
  <text x="510" y="169" fill="#10b981" font-size="9.5" text-anchor="middle" font-weight="bold">Zone 1 (80% AB)</text>
  <text x="510" y="191" fill="#10b981" font-size="8.5" text-anchor="middle">t₁ ≈ 0.02 s</text>
  <!-- Zone 2: 100% AB + 40% BC -->
  <line x1="450" y1="132" x2="656" y2="132" stroke="#3b82f6" stroke-width="3"/>
  <line x1="570" y1="176" x2="570" y2="132" stroke="#3b82f6" stroke-width="1.4" stroke-dasharray="3 2"/>
  <text x="553" y="125" fill="#3b82f6" font-size="9.5" text-anchor="middle" font-weight="bold">Zone 2 (100% AB + 20–50% BC)</text>
  <text x="615" y="146" fill="#3b82f6" font-size="8.5" text-anchor="middle">t₂ ≈ 0.35 s</text>
  <!-- Zone 3: 100% AB + 120% BC -->
  <line x1="450" y1="78" x2="770" y2="78" stroke="#ef4444" stroke-width="3"/>
  <line x1="656" y1="132" x2="656" y2="78" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="3 2"/>
  <text x="610" y="70" fill="#ef4444" font-size="9.5" text-anchor="middle" font-weight="bold">Zone 3 (Remote Backup: AB + 120% BC)</text>
  <text x="713" y="93" fill="#ef4444" font-size="8.5" text-anchor="middle">t₃ ≈ 1.0 s</text>
  <!-- Time axis label -->
  <text x="434" y="140" fill="currentColor" font-size="9.5" transform="rotate(-90,434,140)" text-anchor="middle">Operating Time (t)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4: (a) Δ–Y power transformer biased differential protection (with CT phase-shift compensation &amp; Buchholz relay); (b) Stepped 3-zone time-distance protection for transmission line AB.</figcaption>
</figure>

---

### Worked Numericals — Module IV

#### Numerical 4.1: Transformer Differential CT Ratio Selection
A \(20\text{ MVA}, 132/33\text{ kV}\) \(\Delta\text{-Y}\) power transformer is protected by a biased differential relay (secondary rating \(5\text{ A}\)). Select suitable CT ratios on HV (\(\Delta\)) and LV (Y) sides so secondary pilot currents balance at rated load.

**Solution:**
1. **Rated line currents:**
   - HV (\(\Delta\) side): \(I_{L,\text{HV}} = \frac{20\times 10^6}{\sqrt{3} \times 132\times 10^3} = 87.48\text{ A}\).
   - LV (Y side): \(I_{L,\text{LV}} = \frac{20\times 10^6}{\sqrt{3} \times 33\times 10^3} = 349.91\text{ A}\).
2. **CT Connection:** To cancel the \(30^\circ\) phase shift, connect CTs in **Y on HV (\(\Delta\)) side** and **\(\Delta\) on LV (Y) side**.
3. **Required pilot current:** Match pilot wire current to \(5\text{ A}\).
   - On HV side (Y-CT): \(I_{\text{ct,HV}} = I_{\text{pilot}} = 5.0\text{ A}\). Ideal CT ratio \(= 87.48 / 5 = 17.5 \rightarrow\) choose standard **\(100/5\text{ A}\)** (gives \(I_{\text{pilot}} = 87.48 \times 5/100 = 4.374\text{ A}\)).
   - On LV side (\(\Delta\)-CT): Line current into relay \(= \sqrt{3}\,I_{\text{ct,LV}} = 4.374\text{ A} \implies I_{\text{ct,LV}} = \frac{4.374}{\sqrt{3}} = 2.525\text{ A}\).
   - Ideal LV CT ratio \(= \frac{349.91}{2.525} = 138.6 \rightarrow\) choose standard **\(400/3\text{ A}\)** or **\(700/5\text{ A}\)** (with \(700/5\), \(I_{\text{ct,LV}} = 2.499\text{ A} \implies I_{\text{pilot}} = 4.329\text{ A}\), mismatch \(= \frac{4.374-4.329}{4.35} = \mathbf{1.03\%}\), easily absorbed by a \(20\%\) bias slope!).

#### Numerical 4.2: Three-Zone Distance Relay Reach Settings
A \(220\text{ kV}\) transmission line \(AB\) has length \(100\text{ km}\), \(Z_1 = 0.08 + j0.40\;\Omega/\text{km}\), \(Z_0 = 0.28 + j1.20\;\Omega/\text{km}\). Shortest adjacent line \(BC\) is \(60\text{ km}\); longest is \(140\text{ km}\) (same impedance/km). Find primary Zone 1, 2, 3 reach magnitudes and earth-fault residual compensation factor \(k_0\).

**Solution:**
1. Positive-sequence impedance per km: \(|z_1| = \sqrt{0.08^2 + 0.40^2} = 0.4079\;\Omega/\text{km}\).
2. **Line \(AB\) impedance:** \(Z_{AB} = 100 \times 0.4079 = 40.79\;\Omega\).
3. **Zone reaches (primary ohms):**
   - **Zone 1** (\(80\%\) of \(AB\)): \(0.80 \times 40.79 = \mathbf{32.63\;\Omega}\) (\(t_1 \approx 0.02\text{ s}\)).
   - **Zone 2** (\(100\%\) \(AB + 30\%\) shortest \(BC\)): \(40.79 + 0.30(60 \times 0.4079) = 40.79 + 7.34 = \mathbf{48.13\;\Omega}\) (\(t_2 \approx 0.35\text{ s}\)).
   - **Zone 3** (\(100\%\) \(AB + 120\%\) longest \(BC\)): \(40.79 + 1.20(140 \times 0.4079) = 40.79 + 68.53 = \mathbf{109.32\;\Omega}\) (\(t_3 \approx 1.0\text{ s}\)).
4. **Residual compensation factor \(k_0\):**
   $$k_0 = \frac{Z_0 - Z_1}{3Z_1} = \frac{(0.28 - 0.08) + j(1.20 - 0.40)}{3(0.08 + j0.40)} = \frac{0.20 + j0.80}{0.24 + j1.20} = \frac{0.8246\angle 75.96^\circ}{1.2238\angle 78.69^\circ} = \mathbf{0.674\angle -2.73^\circ}$$

---

## Module V: Overvoltages, Traveling Waves & Insulation Coordination

### 5.1 Causes of Overvoltages & Surge Arresters

- **Power-Frequency Overvoltages:** Ferranti effect (no-load/light-load long lines), sudden load rejection, ferroresonance, voltage rise on healthy phases during single-line-to-ground fault on ungrounded systems.
- **Switching Overvoltages:** Energization/reclosing of EHV lines, current chopping, capacitive switching restrikes (dominant for insulation design above \(300\text{ kV}\)).
- **Lightning Overvoltages:** Direct/induced strokes modeled by the **standard \(1.2/50\;\mu\text{s}\) impulse wave** (dominant below \(300\text{ kV}\)).

**Surge Arresters (Lightning Diverters):**
- *Rod Gap:* Cheap backup, slow flashover, cannot quench follow current.
- *Expulsion Type:* Fiber tube produces arc-quenching gas; limited breaking cycles.
- *Valve Type (SiC + series gaps):* Gaps block normal voltage; SiC diverts surge current.
- *Gapless Metal-Oxide (ZnO) Arrester:* Modern standard! Extremely steep nonlinear \(I = k V^\alpha\) (\(\alpha \approx 25\text{–}50\)). Conducts only \(\mu\text{A}\) at MCOV (Maximum Continuous Operating Voltage) and clamps surge voltage cleanly without spark gaps or follow current.

### 5.2 Traveling Waves, Surge Impedance & Reflection/Refraction

For a lossless transmission line with inductance \(L\) and capacitance \(C\) per unit length:
$$v = \frac{1}{\sqrt{LC}}, \qquad Z_0 = \sqrt{\frac{L}{C}}$$
Typical **surge impedances:** Overhead line \(Z_0 \approx 400\;\Omega\) (\(v \approx 3\times 10^8\text{ m/s}\)); Underground cable \(Z_0 \approx 40\;\Omega\) (\(v \approx 1.5\times 10^8\text{ m/s}\)).

When an incident voltage wave \(V_i\) hits a junction between surge impedances \(Z_1\) and \(Z_2\), the **reflection (\(\rho\))** and **refraction/transmission (\(\tau\))** coefficients are:
$$\rho_v = \frac{V_r}{V_i} = \frac{Z_2 - Z_1}{Z_2 + Z_1}, \qquad \tau_v = \frac{V_t}{V_i} = \frac{2Z_2}{Z_1 + Z_2} = 1 + \rho_v$$
Current waves satisfy \(I_r = -\rho_v I_i\) and \(I_t = \frac{2Z_1}{Z_1 + Z_2} I_i\).
- **Open-circuited end** (\(Z_2 = \infty\)): \(\rho_v = +1, \tau_v = +2\) (voltage doubles!).
- **Short-circuited end** (\(Z_2 = 0\)): \(\rho_v = -1, \tau_v = 0\) (voltage collapses; current doubles!).
- **Matched termination** (\(Z_2 = Z_1\)): \(\rho_v = 0, \tau_v = 1\) (no reflection!).

### 5.3 Insulation Coordination

**Insulation Coordination** correlates the electric strength of equipment (transformer, switchgear, bushings) with the protective characteristics of surge arresters so insulation flashes over externally (or discharges through the arrester) rather than puncturing internal winding insulation.
- **BIL (Basic Impulse Insulation Level):** Peak value of standard \(1.2/50\;\mu\text{s}\) impulse wave equipment must withstand.
- **BSL (Basic Switching Level):** Standard \(250/2500\;\mu\text{s}\) switching impulse withstand (for \(\ge 300\text{ kV}\)).
- **Protective Margin:** \(\text{PM} = \dfrac{\text{BIL} - V_{\text{prot}}}{V_{\text{prot}}} \times 100\% \ge \mathbf{20\%\text{–}25\%}\).
- **Volt-Time (V-t) Curve Hierarchy:** Surge Arrester V-t < Rod Gap / Line Insulator Flashover < Bushing Withstand < Transformer Winding BIL.

---

### Worked Numericals — Module V

#### Numerical 5.1: Traveling Wave at OHL–Cable Junction
A \(500\text{ kV}\) rectangular surge travels along an overhead line (\(Z_1 = 400\;\Omega\)) into an underground cable (\(Z_2 = 40\;\Omega\)). Find the transmitted and reflected voltage and current waves.

**Solution:**
1. **Voltage coefficients:**
   $$\tau_v = \frac{2Z_2}{Z_1 + Z_2} = \frac{2(40)}{400 + 40} = 0.1818, \qquad \rho_v = \frac{40 - 400}{400 + 40} = -0.8182$$
2. **Voltages:**
   - Transmitted (into cable): \(V_t = 0.1818 \times 500 = \mathbf{+90.91\text{ kV}}\).
   - Reflected (back along OHL): \(V_r = -0.8182 \times 500 = \mathbf{-409.09\text{ kV}}\). *(Check: \(V_i + V_r = 90.91 = V_t\))*
3. **Currents:**
   - Incident: \(I_i = \frac{500\text{ kV}}{400\;\Omega} = 1250\text{ A}\).
   - Transmitted: \(I_t = \frac{90.91\text{ kV}}{40\;\Omega} = \mathbf{+2272.7\text{ A}}\).
   - Reflected: \(I_r = -\frac{-409.09\text{ kV}}{400\;\Omega} = \mathbf{+1022.7\text{ A}}\). *(Check: \(I_i + I_r = 2272.7 = I_t\))*

#### Numerical 5.2: Insulation Coordination & Protective Margin Check
A \(132\text{ kV}\) transformer has a BIL of \(650\text{ kV}\). A gapless ZnO surge arrester protecting it has a residual discharge voltage \(V_{\text{res}} = 340\text{ kV}\) at \(10\text{ kA}\) (\(8/20\;\mu\text{s}\)). Because the arrester is \(12\text{ m}\) away from the transformer, inductive drop adds \(L\,di/dt\) (assume \(1\;\mu\text{H/m}\) and \(di/dt = 3\text{ kA/}\mu\text{s}\)). Verify whether a \(25\%\) protective margin is met.

**Solution:**
1. Inductive lead voltage drop: \(V_L = (12 \times 1\;\mu\text{H}) \times (3\text{ kA/}\mu\text{s}) = 36\text{ kV}\).
2. Total impulse voltage at transformer terminals (conservative addition):
   $$V_t = 340 + 36 = 376\text{ kV}$$
3. **Protective Margin:**
   $$\text{PM} = \frac{650 - 376}{376} \times 100\% = \mathbf{72.9\%} \gg 25\%$$
   The transformer is safely coordinated with abundant margin! *(Note: even accounting for doubling of fast-front waves over long lead separations, keeping arrester leads short is vital.)*

---

## Practice Problems

1. *(Module I)* A circuit breaker interrupts a \(11\text{ kV}\) (phase RMS) circuit with \(L = 2\text{ mH}, C = 0.01\;\mu\text{F}\). Find peak restriking voltage, \(f_n\), and critical damping resistance. *(Ans: \(v_{r,\max} = 31.11\text{ kV}, f_n = 35.59\text{ kHz}, R_c = 223.6\;\Omega\))*
2. *(Module II)* A Very Inverse IDMT relay (\(k=13.5, \alpha=1.0\)) has CT ratio \(200/5\text{ A}\), \(125\%\) plug setting, and \(\text{TMS} = 0.25\). Compute its operating time for a primary fault current of \(2500\text{ A}\). *(Ans: \(\text{PSM} = 10, t = 0.375\text{ s}\))*
3. *(Module III)* Derive the angular trip boundary of a phase comparator comparing \(S_1 = \hat{I}Z_r - \hat{V}\) and \(S_2 = \hat{V}\) when \(Z_r = 10\angle 70^\circ\;\Omega\). What is the maximum impedance seen along \(\theta = 40^\circ\)? *(Ans: Mho circle diameter \(10\;\Omega\) at \(70^\circ\); \(Z_{\max}(40^\circ) = 10\cos 30^\circ = 8.66\;\Omega\))*
4. *(Module IV)* A \(132\text{ kV}\) line of \(80\text{ km}\) has \(Z_1 = 0.4\angle 78^\circ\;\Omega/\text{km}\) and \(Z_0 = 1.2\angle 72^\circ\;\Omega/\text{km}\). Calculate Zone 1 reach and \(|k_0|\). *(Ans: \(Z_1 = 25.6\;\Omega\), \(|k_0| \approx 0.673\))*
5. *(Module V)* A \(200\text{ kV}\) surge enters a T-junction where a \(400\;\Omega\) overhead line splits into two parallel \(400\;\Omega\) lines. Find the transmitted and reflected voltages at the junction. *(Ans: \(Z_{\text{eq}} = 200\;\Omega\), \(V_t = 133.33\text{ kV}\), \(V_r = -66.67\text{ kV}\))*
