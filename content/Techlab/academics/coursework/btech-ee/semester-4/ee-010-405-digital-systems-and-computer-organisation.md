---
title: "EE 010 405 — Digital Systems and Computer Organisation"
linkTitle: "Digital Systems and Computer Organisation"
weight: 50
description: "MGU B.Tech EE (2010 Scheme) · Semester 4 · EE 010 405 — Digital Systems and Computer Organisation (4 credits)."
tags: ["B.Tech EE", "Semester 4", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 405`
- **Semester:** Semester 4
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 23–24)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To provide insight into design of Digital systems and Digital computer system
components and their organizational aspects.
- To provide a foundation for the advanced courses like Microprocessor Systems,
Microcontrollers & Embedded systems and Computer related elective courses.

### Module 1 — (12 hours)

Combinational Digital Circuits: Logic operations and Gates- De Morgan's Theorem -
Realization of combinational circuits using SOP and POS forms - K-map up to 4 variables.
Decoders: BCD to decimal, BCD to 7-segment - Encoders- Multiplexer- Demultiplexer.
Logic Families: TTL and CMOS families- TTL NAND gate internal circuit- TTL
characteristics- sinking and sourcing- fan-in and fan-out – CMOS characteristics – CMOS
NAND and NOR gates.

### Module 2 — (11 hours)

Sequential Circuits: Flip-Flops- SR, JK, T and D flip-flops- JK master-slave FF. Truth table
and excitation table- conversion of flip-flops from one type to another.
Asynchronous counters: Ripple counter- disadvantages-Decoding errors– modulo N ripple
counter using CLEAR and PRESET inputs. Asynchronous UP - DOWN counter.

### Module 3 — (13 hours)

Synchronous Counters: Synchronous counter design – modulo N counter design for
completely specified count sequence – lockout- design without lockout – Synchronous
UP/DOWN counters..
Shift Registers: SISO, SIPO, PISO, PIPO types -Universal shift register.
Counters using Shift Registers: Ring counter – twisted ring counter.

### Module 4 — (13 hours)

Computer Organisation
Processor Organization –Block diagram of a processor - typical operation cycle: fetch,
decode and execute –– processor bus structures.
Arithmetic and Logic unit: Adders- Half adder, full adder circuits. half subtraction and full
subtraction circuits. serial and parallel adders- fast adders- carry look ahead adder- 2's
complement adder / subtractor- design of Logic unit- one stage ALU.

### Module 5 — (11 hours)

Memory Organisation: Memory hierarchy- Semiconductor RAM – typical static RAM cell –
Dynamic RAM cell- Internal organization of memory chips -ROM – PROM – EPROM –
E2PROM – Flash Memory. Cache memory – Hit and miss – cache mapping functions ––
memory interleaving –– virtual memory organization – Address translation.
Input/Output Organisation: Buses- Single bus structure-I/O interfacing- Standard I/O
interfaces: PCI, SCSI and USB (block diagram description only)

## Text Books

1. Anandkumar, Fundamentals of digital circuits, PHI
2. V. Hamacher, Computer Organisation, Mc Graw Hill

## References

1. Thomas L. Floyd , Digital Fundamentals, Pearson Education
2. Malvino & Leach, Digital Principles and Applications, TMH
3. Taub & Schilling, Digital Integrated Electronics, McGraw Hill Intl.
4. Salivahanan, Digital circuits & design, Vikas
5. M.Morris Mano, Logic and Computer Design Fundamentals:, 2/e Pearson
6. P. Pal Chaudhari , Computer Organisation and Design, PHI

## Notes & Resources

### Lecture Notes: Module 1 — Combinational Logic & Logic Families

#### 1.1 Boolean Algebra, De Morgan's Theorems & Canonical Forms

- **De Morgan's Theorems:** \(\overline{A \cdot B} = \bar{A} + \bar{B}\) and \(\overline{A + B} = \bar{A} \cdot \bar{B}\).
- **SOP (Sum of Products):** Sum of minterms \(m_i\) where \(F = 1\) (realized with AND–OR or NAND–NAND).
- **POS (Product of Sums):** Product of maxterms \(M_i\) where \(F = 0\) (realized with OR–AND or NOR–NOR).
- **Universal Gates:** `NAND` and `NOR` can each synthesize any Boolean function.
- **Combinational MSI Blocks:**
  - *BCD-to-Decimal Decoder (7442):* 4-line BCD input to 10 active-LOW outputs.
  - *BCD-to-7-Segment Decoder (7447/7448):* Drives segments `a–g` for decimal digits 0–9 (common-anode or common-cathode).
  - *Encoder / Priority Encoder (74148):* \(2^n\) input lines \(\to n\) binary output lines.
  - *Multiplexer (MUX):* \(2^n:1\) data selector; any \(n+1\)-variable Boolean function can be implemented with a \(2^n:1\) MUX.
  - *Demultiplexer (DEMUX):* \(1:2^n\) data distributor (structurally identical to a decoder with Enable as data input).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: 4-var K-map -->
  <text x="155" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">4-Var K-Map: Σm(0,2,5,7,8,10,13,15)</text>
  <!-- Grid 4x4 starting x=75 y=48, cell 40x36 -->
  <rect x="75" y="48" width="160" height="144" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <line x1="115" y1="48" x2="115" y2="192" stroke="currentColor" stroke-width="1"/>
  <line x1="155" y1="48" x2="155" y2="192" stroke="currentColor" stroke-width="1"/>
  <line x1="195" y1="48" x2="195" y2="192" stroke="currentColor" stroke-width="1"/>
  <line x1="75" y1="84" x2="235" y2="84" stroke="currentColor" stroke-width="1"/>
  <line x1="75" y1="120" x2="235" y2="120" stroke="currentColor" stroke-width="1"/>
  <line x1="75" y1="156" x2="235" y2="156" stroke="currentColor" stroke-width="1"/>
  <!-- Axis labels -->
  <text x="64" y="40" font-size="9.5" fill="currentColor" text-anchor="end">AB\CD</text>
  <text x="95" y="41" font-size="10" fill="currentColor" text-anchor="middle">00</text>
  <text x="135" y="41" font-size="10" fill="currentColor" text-anchor="middle">01</text>
  <text x="175" y="41" font-size="10" fill="currentColor" text-anchor="middle">11</text>
  <text x="215" y="41" font-size="10" fill="currentColor" text-anchor="middle">10</text>
  <text x="65" y="70" font-size="10" fill="currentColor" text-anchor="end">00</text>
  <text x="65" y="106" font-size="10" fill="currentColor" text-anchor="end">01</text>
  <text x="65" y="142" font-size="10" fill="currentColor" text-anchor="end">11</text>
  <text x="65" y="178" font-size="10" fill="currentColor" text-anchor="end">10</text>
  <!-- Group 1: center quad (5,7,13,15) -> BD -->
  <rect x="119" y="88" width="72" height="64" rx="7" fill="#3b82f6" fill-opacity="0.18" stroke="#3b82f6" stroke-width="2"/>
  <!-- Corner indicators (0,2,8,10) -> B'D' -->
  <rect x="78" y="51" width="32" height="29" rx="5" fill="#10b981" fill-opacity="0.22" stroke="#10b981" stroke-width="1.8"/>
  <rect x="200" y="51" width="32" height="29" rx="5" fill="#10b981" fill-opacity="0.22" stroke="#10b981" stroke-width="1.8"/>
  <rect x="78" y="160" width="32" height="29" rx="5" fill="#10b981" fill-opacity="0.22" stroke="#10b981" stroke-width="1.8"/>
  <rect x="200" y="160" width="32" height="29" rx="5" fill="#10b981" fill-opacity="0.22" stroke="#10b981" stroke-width="1.8"/>
  <!-- 1 entries -->
  <text x="95" y="70" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">1</text>
  <text x="215" y="70" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">1</text>
  <text x="135" y="106" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">1</text>
  <text x="175" y="106" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">1</text>
  <text x="135" y="142" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">1</text>
  <text x="175" y="142" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">1</text>
  <text x="95" y="178" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">1</text>
  <text x="215" y="178" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">1</text>
  <text x="155" y="208" font-size="10.5" fill="currentColor" text-anchor="middle">F = <tspan fill="#3b82f6" font-weight="700">BD</tspan> + <tspan fill="#10b981" font-weight="700">B'D'</tspan> = B ⊙ D</text>
  <!-- Right: TTL 2-input NAND conceptual block -->
  <text x="468" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">TTL 2-Input NAND (Totem-Pole Output)</text>
  <rect x="315" y="34" width="305" height="162" rx="8" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35"/>
  <!-- Vcc rail -->
  <line x1="340" y1="50" x2="585" y2="50" stroke="#ef4444" stroke-width="2"/>
  <text x="333" y="54" font-size="10" font-weight="700" fill="#ef4444" text-anchor="end">+5V</text>
  <!-- Stages -->
  <rect x="335" y="84" width="76" height="54" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="373" y="106" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">Q₁ Multi-</text>
  <text x="373" y="119" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">Emitter</text>
  <text x="373" y="131" font-size="8.5" fill="currentColor" text-anchor="middle">Inputs A, B</text>
  <line x1="373" y1="50" x2="373" y2="84" stroke="currentColor" stroke-width="1.3"/>
  <rect x="430" y="84" width="66" height="54" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="463" y="106" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">Q₂ Phase</text>
  <text x="463" y="119" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">Splitter</text>
  <line x1="463" y1="50" x2="463" y2="84" stroke="currentColor" stroke-width="1.3"/>
  <line x1="411" y1="111" x2="430" y2="111" stroke="currentColor" stroke-width="1.5"/>
  <!-- Totem pole Q3/Q4 -->
  <rect x="516" y="64" width="52" height="32" rx="5" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/>
  <text x="542" y="84" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">Q₃+D₁</text>
  <rect x="516" y="122" width="52" height="32" rx="5" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="542" y="142" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">Q₄ Sink</text>
  <line x1="542" y1="50" x2="542" y2="64" stroke="currentColor" stroke-width="1.3"/>
  <line x1="542" y1="96" x2="542" y2="122" stroke="currentColor" stroke-width="1.6"/>
  <line x1="496" y1="94" x2="516" y2="80" stroke="currentColor" stroke-width="1.3"/>
  <line x1="496" y1="126" x2="516" y2="138" stroke="currentColor" stroke-width="1.3"/>
  <line x1="542" y1="109" x2="606" y2="109" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="542" cy="109" r="3" fill="currentColor"/>
  <text x="610" y="113" font-size="10.5" font-weight="700" fill="currentColor">Y</text>
  <!-- GND -->
  <line x1="340" y1="172" x2="585" y2="172" stroke="currentColor" stroke-width="1.8"/>
  <text x="333" y="176" font-size="9.5" fill="currentColor" text-anchor="end">GND</text>
  <line x1="463" y1="138" x2="463" y2="172" stroke="currentColor" stroke-width="1.3"/>
  <line x1="542" y1="154" x2="542" y2="172" stroke="currentColor" stroke-width="1.3"/>
  <text x="468" y="208" font-size="9.8" fill="currentColor" text-anchor="middle" opacity="0.85">Q₃ sources HIGH; Q₄ sinks LOW (low Z_out, fast switching)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: (Left) 4-variable K-map showing wrap-around corner quad and center quad; (Right) Internal stage architecture of a standard 7400-series TTL 2-input NAND gate.</figcaption></figure>

#### 1.2 TTL vs CMOS Logic Family Characteristics

- **Fan-in:** Maximum number of inputs a gate can accept.
- **Fan-out:** Maximum number of similar gate inputs driven reliably without leaving valid logic levels:
  $$\text{Fan-out} = \min\!\left(\left\lfloor\frac{I_{OH,\max}}{I_{IH,\max}}\right\rfloor,\;\left\lfloor\frac{I_{OL,\max}}{I_{IL,\max}}\right\rfloor\right)$$
- **Current Sinking vs Sourcing:** In a LOW output, the driving gate **sinks** current from the load into GND (`Q4` on). In a HIGH output, it **sources** current into the load (`Q3` on).

| Parameter | Standard TTL (74xx) | CMOS (74HC / 4000) |
|---|---|---|
| Supply Voltage | \(5\text{ V} \pm 5\%\) | \(3\text{–}15\text{ V}\) (HC: \(2\text{–}6\text{ V}\)) |
| Static Power / Gate | \(\approx 10\text{ mW}\) | \(\approx \text{nW–}\mu\text{W}\) (dynamic \(C V^2 f\)) |
| Fan-Out | 10 | \(> 50\) (DC, limited by capacitance/speed) |
| Noise Margin | \(\approx 0.4\text{ V}\) | \(\approx 30\text{–}45\%\) of \(V_{DD}\) |
| Prop. Delay | \(\approx 9\text{–}10\text{ ns}\) | \(\approx 8\text{ ns}\) (HC) / \(50\text{ ns}\) (4000) |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 165" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: CMOS NAND -->
  <text x="160" y="18" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">CMOS 2-Input NAND: PMOS Parallel, NMOS Series</text>
  <line x1="85" y1="34" x2="235" y2="34" stroke="#ef4444" stroke-width="2"/>
  <text x="78" y="38" font-size="10" fill="#ef4444" font-weight="700" text-anchor="end">V_DD</text>
  <rect x="102" y="46" width="44" height="28" rx="4" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="124" y="64" font-size="9.5" font-weight="600" fill="currentColor" text-anchor="middle">PMOS A</text>
  <rect x="174" y="46" width="44" height="28" rx="4" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="196" y="64" font-size="9.5" font-weight="600" fill="currentColor" text-anchor="middle">PMOS B</text>
  <line x1="124" y1="34" x2="124" y2="46" stroke="currentColor" stroke-width="1.3"/>
  <line x1="196" y1="34" x2="196" y2="46" stroke="currentColor" stroke-width="1.3"/>
  <line x1="124" y1="74" x2="124" y2="88" stroke="currentColor" stroke-width="1.3"/>
  <line x1="196" y1="74" x2="196" y2="88" stroke="currentColor" stroke-width="1.3"/>
  <line x1="124" y1="88" x2="255" y2="88" stroke="currentColor" stroke-width="1.6"/>
  <text x="262" y="92" font-size="10.5" font-weight="700" fill="currentColor">Y = (AB)'</text>
  <!-- NMOS series -->
  <rect x="138" y="98" width="44" height="22" rx="4" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/>
  <text x="160" y="113" font-size="9.5" font-weight="600" fill="currentColor" text-anchor="middle">NMOS A</text>
  <rect x="138" y="128" width="44" height="22" rx="4" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/>
  <text x="160" y="143" font-size="9.5" font-weight="600" fill="currentColor" text-anchor="middle">NMOS B</text>
  <line x1="160" y1="88" x2="160" y2="98" stroke="currentColor" stroke-width="1.3"/>
  <line x1="160" y1="120" x2="160" y2="128" stroke="currentColor" stroke-width="1.3"/>
  <line x1="160" y1="150" x2="160" y2="160" stroke="currentColor" stroke-width="1.5"/>
  <line x1="130" y1="160" x2="190" y2="160" stroke="currentColor" stroke-width="2"/>
  <!-- Right: CMOS NOR -->
  <text x="480" y="18" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">CMOS 2-Input NOR: PMOS Series, NMOS Parallel</text>
  <line x1="405" y1="34" x2="555" y2="34" stroke="#ef4444" stroke-width="2"/>
  <text x="398" y="38" font-size="10" fill="#ef4444" font-weight="700" text-anchor="end">V_DD</text>
  <rect x="458" y="42" width="44" height="22" rx="4" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="480" y="57" font-size="9.5" font-weight="600" fill="currentColor" text-anchor="middle">PMOS A</text>
  <rect x="458" y="70" width="44" height="22" rx="4" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="480" y="85" font-size="9.5" font-weight="600" fill="currentColor" text-anchor="middle">PMOS B</text>
  <line x1="480" y1="34" x2="480" y2="42" stroke="currentColor" stroke-width="1.3"/>
  <line x1="480" y1="64" x2="480" y2="70" stroke="currentColor" stroke-width="1.3"/>
  <line x1="480" y1="92" x2="480" y2="104" stroke="currentColor" stroke-width="1.3"/>
  <line x1="444" y1="104" x2="575" y2="104" stroke="currentColor" stroke-width="1.6"/>
  <text x="582" y="108" font-size="10.5" font-weight="700" fill="currentColor">Y = (A+B)'</text>
  <rect x="422" y="116" width="44" height="28" rx="4" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/>
  <text x="444" y="134" font-size="9.5" font-weight="600" fill="currentColor" text-anchor="middle">NMOS A</text>
  <rect x="494" y="116" width="44" height="28" rx="4" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/>
  <text x="516" y="134" font-size="9.5" font-weight="600" fill="currentColor" text-anchor="middle">NMOS B</text>
  <line x1="444" y1="104" x2="444" y2="116" stroke="currentColor" stroke-width="1.3"/>
  <line x1="516" y1="104" x2="516" y2="116" stroke="currentColor" stroke-width="1.3"/>
  <line x1="444" y1="144" x2="444" y2="160" stroke="currentColor" stroke-width="1.3"/>
  <line x1="516" y1="144" x2="516" y2="160" stroke="currentColor" stroke-width="1.3"/>
  <line x1="425" y1="160" x2="535" y2="160" stroke="currentColor" stroke-width="2"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.2: Dual pull-up (PMOS) and pull-down (NMOS) topologies for CMOS 2-input NAND and NOR gates — zero DC current path in either steady state.</figcaption></figure>

---

### Lecture Notes: Module 2 — Flip-Flops & Asynchronous Counters

#### 2.1 Flip-Flop Excitation Table & Master-Slave JK

| Transition \(Q_n \to Q_{n+1}\) | SR (`S, R`) | JK (`J, K`) | D (`D`) | T (`T`) |
|---|---|---|---|---|
| `0 → 0` | `0, X` | `0, X` | `0` | `0` |
| `0 → 1` | `1, 0` | `1, X` | `1` | `1` |
| `1 → 0` | `0, 1` | `X, 1` | `0` | `1` |
| `1 → 1` | `X, 0` | `X, 0` | `1` | `0` |

- **Race-around condition:** In a level-triggered JK FF with \(J=K=1\), if clock pulse width \(t_w > t_{pd}\), the output toggles repeatedly.
- **JK Master-Slave FF:** Master captures inputs when `CLK = 1`; Slave updates output when `CLK = 0` (inverted clock), eliminating race-around. Edge-triggered FFs achieve the same cleanly.
- **FF Conversion:** Express target FF's inputs in terms of available FF's excitation table + K-map (e.g., JK \(\to\) D: \(J = D, K = \bar{D}\); JK \(\to\) T: \(J = K = T\)).

#### 2.2 Asynchronous (Ripple) Counters

Only the LSB flip-flop receives the external clock; each subsequent stage is clocked by the output (`Q` for down-count or `Q̄` for up-count on positive-edge, inverted on negative-edge) of the previous stage.
- **Disadvantages:** Cumulative propagation delay \(T_{\max} = N t_{pd}\) limits max clock frequency \(f_{\max} = \frac{1}{N t_{pd}}\), and **decoding errors (glitches)** appear during ripple transitions when decoders momentarily sample intermediate states.
- **Modulo-N Ripple Counter:** Decode state \(N\) with a NAND gate wired to active-LOW `CLEAR` (asynchronously resets to `0000`). Use `PRESET` to initialize non-zero states.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 165" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="18" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">3-Bit Ripple Counter (Negative-Edge) &amp; Propagation Delay / Decoding Glitch</text>
  <!-- Labels -->
  <text x="64" y="48" font-size="10.5" font-weight="600" fill="currentColor" text-anchor="end">CLK</text>
  <text x="64" y="84" font-size="10.5" font-weight="600" fill="#3b82f6" text-anchor="end">Q₀</text>
  <text x="64" y="118" font-size="10.5" font-weight="600" fill="#10b981" text-anchor="end">Q₁</text>
  <text x="64" y="152" font-size="10.5" font-weight="600" fill="#8b5cf6" text-anchor="end">Q₂</text>
  <!-- CLK (8 cycles) -->
  <polyline points="75,52 105,52 105,36 135,36 135,52 165,52 165,36 195,36 195,52 225,52 225,36 255,36 255,52 285,52 285,36 315,36 315,52 345,52 345,36 375,36 375,52 405,52 405,36 435,36 435,52 465,52 465,36 495,36 495,52 525,52 525,36 555,36 555,52 585,52" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <!-- Q0 (delayed by +6px after falling edge) -->
  <polyline points="75,88 141,88 141,70 201,70 201,88 261,88 261,70 321,70 321,88 381,88 381,70 441,70 441,88 501,88 501,70 561,70 561,88 585,88" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <!-- Q1 (delayed +8px after Q0 falling edge) -->
  <polyline points="75,122 209,122 209,104 329,104 329,122 449,122 449,104 569,104 569,122 585,122" fill="none" stroke="#10b981" stroke-width="2"/>
  <!-- Q2 (delayed +8px after Q1 falling edge) -->
  <polyline points="75,156 337,156 337,138 577,138 577,156 585,156" fill="none" stroke="#8b5cf6" stroke-width="2"/>
  <!-- Glitch zone highlighted around 3->4 (x=321..337) -->
  <rect x="321" y="62" width="16" height="96" fill="#ef4444" fill-opacity="0.2" stroke="#ef4444" stroke-width="1" stroke-dasharray="2,2"/>
  <text x="329" y="31" font-size="9" font-weight="700" fill="#ef4444" text-anchor="middle">Glitch zone (t_pd skew)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Timing diagram of a 3-bit asynchronous ripple counter illustrating cumulative propagation delay skew causing transient decoding glitches (e.g., 011 → 010 → 000 → 100).</figcaption></figure>

---

### Lecture Notes: Module 3 — Synchronous Counters & Shift Registers

#### 3.1 Lockout-Free Synchronous Mod-5 Counter (Worked Problem 3.1)

**Problem:** Design a lockout-free synchronous Mod-5 counter (`000 → 001 → 010 → 011 → 100 → 000`) using JK flip-flops so unused states `101, 110, 111` reset cleanly to `000`.

- **State Transition & Excitation Table:**

| Present \(Q_2 Q_1 Q_0\) | Next \(Q_2^+ Q_1^+ Q_0^+\) | \(J_2 K_2\) | \(J_1 K_1\) | \(J_0 K_0\) |
|---|---|---|---|---|
| `000` | `001` | `0 X` | `0 X` | `1 X` |
| `001` | `010` | `0 X` | `1 X` | `X 1` |
| `010` | `011` | `0 X` | `X 0` | `1 X` |
| `011` | `100` | `1 X` | `X 1` | `X 1` |
| `100` | `000` | `X 1` | `0 X` | `0 X` |
| `101` *(unused)* | `000` | `X 1` | `0 X` | `X 1` |
| `110` *(unused)* | `000` | `X 1` | `X 1` | `0 X` |
| `111` *(unused)* | `000` | `X 1` | `X 1` | `X 1` |

- **Minimized Excitation Equations (K-map verified):**
  $$J_2 = Q_1 Q_0, \;\; K_2 = 1 \qquad J_1 = \bar{Q}_2 Q_0, \;\; K_1 = Q_2 + Q_0 \qquad J_0 = \bar{Q}_2, \;\; K_0 = 1$$
  Because every unused state transitions to `000` on the next clock edge, **lockout is completely eliminated**.

#### 3.2 Shift Registers & Shift-Register Counters

- **4 Modes:** **SISO** (serial delay line), **SIPO** (serial-to-parallel receiver), **PISO** (parallel-to-serial transmitter), **PIPO** (parallel buffer register).
- **Universal Shift Register (74194):** 4-bit bidirectional register with mode pins `(S₁, S₀)`: `00` Hold, `01` Shift Right, `10` Shift Left, `11` Parallel Load.
- **Ring Counter (\(N\) FFs):** Feedback \(Q_{N-1} \to D_0\) (initialized to `1000`); **\(N\) states** (1-hot, glitch-free decoding).
- **Twisted Ring / Johnson Counter (\(N\) FFs):** Feedback \(\bar{Q}_{N-1} \to D_0\); **\(2N\) states** (`0000→1000→1100→1110→1111→0111→0011→0001`).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 165" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="18" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">4-Bit Shift Register Configured as Ring / Johnson Counter</text>
  <!-- 4 D-FF blocks -->
  <rect x="85" y="48" width="76" height="58" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="123" y="72" font-size="11" font-weight="700" fill="currentColor" text-anchor="middle">FF₀</text>
  <text x="123" y="90" font-size="9.5" fill="#3b82f6" text-anchor="middle">D₀ → Q₀</text>
  <rect x="215" y="48" width="76" height="58" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="253" y="72" font-size="11" font-weight="700" fill="currentColor" text-anchor="middle">FF₁</text>
  <text x="253" y="90" font-size="9.5" fill="#3b82f6" text-anchor="middle">D₁ → Q₁</text>
  <rect x="345" y="48" width="76" height="58" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="383" y="72" font-size="11" font-weight="700" fill="currentColor" text-anchor="middle">FF₂</text>
  <text x="383" y="90" font-size="9.5" fill="#3b82f6" text-anchor="middle">D₂ → Q₂</text>
  <rect x="475" y="48" width="76" height="58" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="513" y="72" font-size="11" font-weight="700" fill="currentColor" text-anchor="middle">FF₃</text>
  <text x="513" y="90" font-size="9.5" fill="#3b82f6" text-anchor="middle">D₃ → Q₃ / Q₃'</text>
  <!-- Forward connections -->
  <line x1="161" y1="68" x2="215" y2="68" stroke="currentColor" stroke-width="1.8"/>
  <line x1="291" y1="68" x2="345" y2="68" stroke="currentColor" stroke-width="1.8"/>
  <line x1="421" y1="68" x2="475" y2="68" stroke="currentColor" stroke-width="1.8"/>
  <!-- Common CLK -->
  <polyline points="42,126 513,126 513,106" fill="none" stroke="#f59e0b" stroke-width="1.6"/>
  <line x1="123" y1="126" x2="123" y2="106" stroke="#f59e0b" stroke-width="1.6"/>
  <line x1="253" y1="126" x2="253" y2="106" stroke="#f59e0b" stroke-width="1.6"/>
  <line x1="383" y1="126" x2="383" y2="106" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="36" y="130" font-size="10" font-weight="700" fill="#f59e0b" text-anchor="end">CLK</text>
  <!-- Feedback line (Johnson vs Ring) -->
  <polyline points="551,68 588,68 588,33 52,33 52,68 85,68" fill="none" stroke="#10b981" stroke-width="2"/>
  <polygon points="79,64 87,68 79,72" fill="#10b981"/>
  <text x="320" y="152" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">Ring Counter: connect Q₃ → D₀ (Mod-4)   |   Johnson (Twisted Ring): connect Q₃' → D₀ (Mod-8)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Synchronous 4-bit shift register demonstrating common-clock operation and feedback wiring for Ring (Mod-N) and Johnson (Mod-2N) counters.</figcaption></figure>

---

### Lecture Notes: Module 4 — Processor Organization & ALU

#### 4.1 Fetch–Decode–Execute Cycle & Bus Structures

1. **Fetch:** `MAR ← PC`, read memory into `MDR`, `IR ← MDR`, `PC ← PC + 1`.
2. **Decode:** Control Unit interprets opcode bits inside `IR` and asserts control signals.
3. **Execute:** ALU performs operation on registers/memory operand, writes result, updates status flags (`Z, N, C, V`).

#### 4.2 Fast Adders: Carry Look-Ahead (CLA) & 2's Complement Subtractor

- **Half Adder:** \(S = A \oplus B\), \(C = AB\). **Full Adder:** \(S = A \oplus B \oplus C_{\text{in}}\), \(C_{\text{out}} = AB + C_{\text{in}}(A \oplus B)\).
- **Carry Look-Ahead (CLA):** Eliminates ripple-carry delay by computing carry **generate** \(G_i = A_i B_i\) and **propagate** \(P_i = A_i \oplus B_i\):
  $$C_{i+1} = G_i + P_i C_i \implies C_4 = G_3 + P_3 G_2 + P_3 P_2 G_1 + P_3 P_2 P_1 G_0 + P_3 P_2 P_1 P_0 C_0$$
  All carries resolve in **2 gate levels** independent of word width!
- **2's Complement Adder/Subtractor:** XOR each bit of `B` with control signal `M` and feed `M` into \(C_0\). When `M = 0`: \(A + B\); when `M = 1`: \(A + \bar{B} + 1 = A - B\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Single-Bus CPU Datapath -->
  <text x="195" y="18" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Single-Bus Processor Organization</text>
  <line x1="35" y1="98" x2="365" y2="98" stroke="#f59e0b" stroke-width="4.5"/>
  <text x="200" y="114" font-size="9.5" font-weight="700" fill="#f59e0b" text-anchor="middle">Internal Processor Data Bus</text>
  <!-- Top units -->
  <rect x="42" y="34" width="60" height="36" rx="5" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="72" y="56" font-size="10.5" font-weight="700" fill="currentColor" text-anchor="middle">PC</text>
  <rect x="122" y="34" width="68" height="36" rx="5" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="156" y="56" font-size="10.5" font-weight="700" fill="currentColor" text-anchor="middle">MAR / MDR</text>
  <rect x="210" y="34" width="62" height="36" rx="5" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="241" y="56" font-size="10.5" font-weight="700" fill="currentColor" text-anchor="middle">IR → CU</text>
  <rect x="292" y="34" width="64" height="36" rx="5" fill="rgba(16,185,129,0.15)" stroke="#10b981" stroke-width="1.6"/>
  <text x="324" y="56" font-size="10.5" font-weight="700" fill="currentColor" text-anchor="middle">R₀ – R_{n-1}</text>
  <line x1="72" y1="70" x2="72" y2="98" stroke="currentColor" stroke-width="1.5"/>
  <line x1="156" y1="70" x2="156" y2="98" stroke="currentColor" stroke-width="1.5"/>
  <line x1="241" y1="70" x2="241" y2="98" stroke="currentColor" stroke-width="1.5"/>
  <line x1="324" y1="70" x2="324" y2="98" stroke="currentColor" stroke-width="1.5"/>
  <!-- Bottom ALU -->
  <rect x="85" y="130" width="44" height="28" rx="4" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.5"/>
  <text x="107" y="148" font-size="10" font-weight="700" fill="currentColor" text-anchor="middle">Reg Y</text>
  <line x1="107" y1="98" x2="107" y2="130" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="155,126 155,172 225,158 225,140" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="188" y="153" font-size="11" font-weight="700" fill="#ef4444" text-anchor="middle">ALU</text>
  <line x1="129" y1="144" x2="155" y2="144" stroke="currentColor" stroke-width="1.5"/>
  <line x1="142" y1="98" x2="142" y2="160" stroke="currentColor" stroke-width="1.4"/>
  <line x1="142" y1="160" x2="155" y2="160" stroke="currentColor" stroke-width="1.4"/>
  <rect x="255" y="135" width="46" height="28" rx="4" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.5"/>
  <text x="278" y="153" font-size="10" font-weight="700" fill="currentColor" text-anchor="middle">Reg Z</text>
  <line x1="225" y1="149" x2="255" y2="149" stroke="currentColor" stroke-width="1.5"/>
  <line x1="278" y1="135" x2="278" y2="98" stroke="currentColor" stroke-width="1.5"/>
  <!-- Right: 1-stage ALU slice -->
  <text x="515" y="18" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">One-Stage ALU Slice (Bit i)</text>
  <rect x="420" y="38" width="84" height="44" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="462" y="58" font-size="10" font-weight="700" fill="currentColor" text-anchor="middle">Arithmetic Unit</text>
  <text x="462" y="72" font-size="8.5" fill="currentColor" text-anchor="middle">FA + B-mux</text>
  <rect x="420" y="106" width="84" height="44" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
  <text x="462" y="126" font-size="10" font-weight="700" fill="currentColor" text-anchor="middle">Logic Unit</text>
  <text x="462" y="140" font-size="8.5" fill="currentColor" text-anchor="middle">AND/OR/XOR/NOT</text>
  <polygon points="540,62 578,76 578,118 540,132" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="559" y="101" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">2:1</text>
  <line x1="504" y1="60" x2="540" y2="82" stroke="currentColor" stroke-width="1.5"/>
  <line x1="504" y1="128" x2="540" y2="112" stroke="currentColor" stroke-width="1.5"/>
  <line x1="578" y1="97" x2="612" y2="97" stroke="currentColor" stroke-width="1.8"/>
  <text x="617" y="101" font-size="10.5" font-weight="700" fill="currentColor">F_i</text>
  <line x1="559" y1="126" x2="559" y2="162" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="559" y="175" font-size="9" fill="#8b5cf6" font-weight="600" text-anchor="middle">S₂ (Arith/Logic)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: (Left) Single-bus processor datapath showing temporary registers Y and Z feeding the ALU; (Right) One-stage bit-slice ALU combining arithmetic and logic units via a selector MUX.</figcaption></figure>

---

### Lecture Notes: Module 5 — Memory & I/O Organisation

#### 5.1 Memory Hierarchy, Semiconductor RAM/ROM & Cache Mapping

- **SRAM Cell (6T):** Cross-coupled CMOS inverter latch + 2 access MOSFETs. Fast, no refresh, lower density (used in L1/L2/L3 cache).
- **DRAM Cell (1T1C):** 1 MOSFET + 1 tiny storage capacitor. High density, cheap, **requires periodic refresh** due to leakage (used in main memory).
- **ROM Family:** Mask ROM (factory), **PROM** (OTP fuse), **EPROM** (UV-erase quartz window), **EEPROM / E²PROM** (byte-wise electrical erase), **Flash** (block-wise electrical erase, SSDs/MCUs).
- **Cache Performance:** Average Access Time:
  $$t_{\text{avg}} = h \cdot t_c + (1 - h) \cdot (t_c + t_m) = t_c + (1 - h) t_m$$
- **Memory Interleaving:** Splits main memory across \(k\) banks so consecutive addresses reside in different banks, enabling overlapped burst reads.
- **Virtual Memory:** Translates Virtual Address (`Page Number | Offset`) \(\to\) Physical Address (`Frame Number | Offset`) using a **Page Table**, accelerated by a **TLB** (Translation Lookaside Buffer).
- **Standard I/O Interfaces:**
  - **PCI:** High-speed parallel local expansion bus (plug-and-play configuration space).
  - **SCSI:** Daisy-chained intelligent peripheral bus for servers/storage arrays (initiator–target protocol).
  - **USB:** Differential serial plug-and-play tiered-star bus (`D+`, `D-`, `+5V`, `GND`) with hot-swapping.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: Memory hierarchy pyramid -->
  <text x="155" y="18" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Memory Hierarchy (Speed ↑, Size ↓)</text>
  <polygon points="155,32 115,62 195,62" fill="#ef4444" fill-opacity="0.28" stroke="#ef4444" stroke-width="1.5"/>
  <text x="155" y="55" font-size="9" font-weight="700" fill="currentColor" text-anchor="middle">Registers</text>
  <polygon points="115,64 195,64 218,96 92,96" fill="#f59e0b" fill-opacity="0.25" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="155" y="84" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">Cache (SRAM)</text>
  <polygon points="92,98 218,98 242,130 68,130" fill="#3b82f6" fill-opacity="0.22" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="155" y="118" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">Main Memory (DRAM)</text>
  <polygon points="68,132 242,132 268,166 42,166" fill="#10b981" fill-opacity="0.2" stroke="#10b981" stroke-width="1.5"/>
  <text x="155" y="153" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">Secondary Storage (SSD / HDD)</text>
  <!-- Right: Cache Address Format -->
  <text x="468" y="18" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Cache Address Breakdown (32-bit, 64 KB, 32 B blk)</text>
  <!-- Direct -->
  <text x="330" y="52" font-size="9.5" font-weight="600" fill="currentColor">Direct-Mapped</text>
  <rect x="330" y="58" width="138" height="24" fill="rgba(239,68,68,0.2)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="399" y="74" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">Tag (16 bits)</text>
  <rect x="468" y="58" width="95" height="24" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="515" y="74" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">Line (11)</text>
  <rect x="563" y="58" width="52" height="24" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.4"/>
  <text x="589" y="74" font-size="9" font-weight="700" fill="currentColor" text-anchor="middle">Off (5)</text>
  <!-- 4-way set assoc -->
  <text x="330" y="103" font-size="9.5" font-weight="600" fill="currentColor">4-Way Set Associative</text>
  <rect x="330" y="109" width="156" height="24" fill="rgba(239,68,68,0.2)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="408" y="125" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">Tag (18 bits)</text>
  <rect x="486" y="109" width="77" height="24" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="524" y="125" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">Set (9)</text>
  <rect x="563" y="109" width="52" height="24" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.4"/>
  <text x="589" y="125" font-size="9" font-weight="700" fill="currentColor" text-anchor="middle">Off (5)</text>
  <!-- Fully associative -->
  <text x="330" y="152" font-size="9.5" font-weight="600" fill="currentColor">Fully Associative</text>
  <rect x="330" y="158" width="233" height="22" fill="rgba(239,68,68,0.2)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="446" y="173" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">Tag (27 bits)</text>
  <rect x="563" y="158" width="52" height="22" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.4"/>
  <text x="589" y="173" font-size="9" font-weight="700" fill="currentColor" text-anchor="middle">Off (5)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: (Left) Memory hierarchy balancing speed, cost, and capacity; (Right) 32-bit physical address partitioning across direct, 4-way set-associative, and fully associative cache mappings.</figcaption></figure>

#### Worked Problem 5.1 — Cache Address Bit-Field Calculation & Average Access Time

**Problem:** A 32-bit byte-addressed processor has a \(64\text{ KB}\) cache with \(32\text{-byte}\) blocks. (a) Find tag, index, and offset bits for direct, 4-way set-associative, and fully associative mapping. (b) If cache access takes \(4\text{ ns}\), main memory takes \(80\text{ ns}\), and hit ratio is \(0.95\), find \(t_{\text{avg}}\).
- **Block offset:** \(\log_2 32 = \mathbf{5\text{ bits}}\). Total cache lines \(= 64\text{ KB}/32\text{ B} = 2048\).
- **Direct-mapped:** Line index \(= \log_2 2048 = \mathbf{11\text{ bits}}\), Tag \(= 32 - 11 - 5 = \mathbf{16\text{ bits}}\).
- **4-way set-associative:** Sets \(= 2048/4 = 512 \implies\) Set index \(= \log_2 512 = \mathbf{9\text{ bits}}\), Tag \(= 32 - 9 - 5 = \mathbf{18\text{ bits}}\).
- **Fully associative:** Tag \(= 32 - 5 = \mathbf{27\text{ bits}}\), Index \(= 0\).
- **Average Access Time:** \(t_{\text{avg}} = 4 + (1 - 0.95)\times 80 = 4 + 4 = \mathbf{8\text{ ns}}\).

---

### Practice Problems (with Final Answers)

1. *(Module 1)* Simplify \(F(A,B,C,D) = \sum m(0,1,2,3,8,9,10,11)\) using a K-map.  
   **Answer:** \(F = \bar{B}\).
2. *(Module 2)* Convert a D flip-flop into a T flip-flop (express \(D\) in terms of \(T\) and \(Q\)).  
   **Answer:** \(D = T \oplus Q = T\bar{Q} + \bar{T}Q\).
3. *(Module 3)* A 4-bit ripple counter uses FFs each having \(t_{pd} = 15\text{ ns}\). What is its maximum safe operating clock frequency?  
   **Answer:** \(f_{\max} = \dfrac{1}{4 \times 15\text{ ns}} = \mathbf{16.67\text{ MHz}}\).
4. *(Module 4)* In a 4-bit Carry Look-Ahead adder with \(A = 1011\), \(B = 0101\), \(C_0 = 0\), compute \(P_i, G_i\) and \(C_4\).  
   **Answer:** \(P = 1110\), \(G = 0001 \implies C_4 = \mathbf{1}\).
5. *(Module 5)* How many `4K × 4` RAM chips are needed to build a `32K × 8` memory system?  
   **Answer:** \(\dfrac{32\text{K}}{4\text{K}} \times \dfrac{8}{4} = 8 \times 2 = \mathbf{16\text{ chips}}\).
