---
title: "EE 010 706 L04 — PLC Based Systems"
linkTitle: "PLC Based Systems"
weight: 90
description: "MGU B.Tech EE (2010 Scheme) · Semester 7 · EE 010 706 L04 — PLC Based Systems (4 credits)."
tags: ["B.Tech EE", "Semester 7", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 706 L04`
- **Semester:** Semester 7
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** As per MGU 2010 scheme
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 81–82)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

Lecture 2 hours and Tutorial 2 hours per week

## Objectives

- To impart the basic concepts of handling analog and discrete signal, by PLC for
industrial automation using Ladder programming.

### Module I — ( 12 Hours)

Configuration of PLC-Basic block diagram-Types of PLC- Open frame and Shoe box PLCs-
Discrete and analog I/O voltage levels-scan time, and scan rate and Scan cycle. Central
processing Unit, memory of PLC. Power supply to PLC – Interfacing I/O modules (module
layout)
Electromechanical relay-NO and NC contacts-time delay relays- Delay On timer relay-Delay
off timer relay. Realization of logic gates with relay contacts. AC motor control (ON/OFF)
using contactors.

### Module II — (14 Hours)

PLC programming-Programming formats. Ladder diagram basics - rail, rung, sub rung,
timer, contacts. Relation of digital gate logic to contact/coil logic. Process Scan-scan rate.
Internal relays - Oscillators in PLC- simple examples. Process Scan-scan rate. Discrete I/O
to PLC – Opto isolated inputs and outputs- Isolated inputs and non -isolated inputs. Output
wiring- Relay outputs - solid state output with sinking and sourcing
Mnemonic based programming of PLC- simple examples.

### Module III — (12 Hours)

Registers – General characteristics- input, output and holding registers. PLC arithmetic
functions- addition, subtraction, multiplication, division, square root, trigonometric and
logarithmic functions. PLC timer functions- process timing applications. PLC counter
functions. Shift register applications and sequencers in PLC.
Skip and Jump functions in PLC, Data move and FIFO functions. Bit operations- changing a
register bit status.

### Module IV — ( 10 Hours)

Sensors – output classification-Connecting discrete sensors to PLC. Sensors of physical
quantities- proximity sensors – Temperature sensors – Liquid level sensors – Force sensors –
Pressure sensors – Flow sensors – Acceleration sensors – Rotating speed sensors - linear
displacement sensors.

### Module V — (12 Hours)

Analog PLC operation – analog modules - voltage and current levels. PID control in PLC –
Importance of Proportional , Derivative and Integral components - Tuning methods – Adjust
and observe method , Ziegler-Nichols method , Auto tuning.
Networking of PLC – Distributed Control System(DCS) with PLCs. Speed control of DC
and AC motors using PLC.

## Text Books

1. Programmable Logic Controllers : John R. Hackworth, Pearson Education.
2. Programmable Logic Controllers – Principles and Applications : John W. Webb and
Ronald A. Reis , PHI learning ( Fifth edition)

## References

1. Programmable Logic Controllers : Petruzella , Mc Graw Hill Publication (Third edition)
2. Programmable Logic Controllers – Principles and Applications : NIIT , PHI learning

3 .Programmable Logic Controllers- Bolton, Elsevier Publications,Fifth edition

## Notes & Resources

---

### Module I — PLC Hardware, Architecture, Scan Cycle & Relay Logic

#### 1. Configuration, Types & Memory of a PLC

A **Programmable Logic Controller (PLC)** is a rugged, industrially hardened digital computer designed to execute real-time control logic in harsh environments (EMI, vibration, temperature, dust). Major blocks:
- **Power Supply:** Converts 110/230 V AC or 24 V DC into regulated internal logic rails (+5 V, ±15 V) and often isolated 24 V DC loop power for field sensors.
- **CPU (Processor) & Memory:**
  - *System ROM / Firmware:* Executive OS, I/O scan drivers, watchdog timer.
  - *RAM (Data Table):* Input image table (`I`), output image table (`Q`), internal bit relays (`M`), timer/counter presets & accumulators, holding registers.
  - *Non-volatile User Memory (Flash / EEPROM / battery-backed RAM):* Stores ladder program.
- **Types of PLCs:**
  - *Shoe-box / Fixed (Compact) PLC:* All-in-one housing (CPU, PS, fixed I/O); low cost, small machines (e.g., 10–40 I/O).
  - *Open-frame / Rack / Modular PLC:* Chassis backplane accepting hot-swappable CPU, discrete I/O, analog I/O, high-speed counter, and network cards (scalable to thousands of I/O).
- **Standard I/O Voltage Levels:** Discrete: **24 V DC**, 120 V AC, 230 V AC. Analog: **4–20 mA**, 0–20 mA, 0–10 V, ±10 V, 1–5 V.

#### 2. Scan Cycle, Scan Time & Scan Rate

The CPU executes an infinite deterministic loop called the **Scan Cycle**:
1. **Housekeeping & Self-Diagnostics:** Reset watchdog timer, check memory integrity, handle HMI/network comms.
2. **Input Scan:** Read status of all physical input modules into the **Input Image Table**.
3. **Program Execution:** Solve user ladder logic top-to-bottom, left-to-right using the frozen Input Image Table, updating internal bits and the **Output Image Table**.
4. **Output Update:** Transfer Output Image Table bits simultaneously to physical output terminals.

$$T_{\text{scan}} = T_{\text{house}} + T_{\text{in}} + T_{\text{prog}} + T_{\text{out}}, \qquad \text{Scan Rate} = \frac{1}{T_{\text{scan}}}$$

For reliable detection of a pulsing input without missing an ON/OFF transition (Nyquist-like sampling condition):
$$f_{\text{in,max}} \le \frac{1}{2 T_{\text{scan}}}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 275" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <!-- Left: PLC Block Diagram -->
    <text x="230" y="24" text-anchor="middle" font-weight="700" font-size="12.5">PLC Hardware Block Diagram</text>
    <rect x="30" y="65" width="76" height="54" rx="5" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
    <text x="68" y="89" text-anchor="middle" font-weight="700" fill="#f59e0b">Power</text>
    <text x="68" y="104" text-anchor="middle" font-weight="700" fill="#f59e0b">Supply</text>
    <rect x="30" y="150" width="76" height="84" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="68" y="182" text-anchor="middle" font-weight="700" fill="#3b82f6">Input</text>
    <text x="68" y="197" text-anchor="middle" font-weight="700" fill="#3b82f6">Modules</text>
    <text x="68" y="214" text-anchor="middle" font-size="8.5">Opto-isolated</text>
    <!-- CPU + Memory -->
    <rect x="148" y="65" width="164" height="170" rx="8" fill="rgba(139,92,246,0.08)" stroke="#8b5cf6" stroke-width="2"/>
    <text x="230" y="88" text-anchor="middle" font-weight="700" fill="#8b5cf6">Central Processing Unit</text>
    <rect x="166" y="104" width="128" height="36" rx="4" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.3"/>
    <text x="230" y="126" text-anchor="middle" font-size="10" font-weight="600">ALU + Control + Watchdog</text>
    <rect x="166" y="152" width="128" height="34" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.3"/>
    <text x="230" y="173" text-anchor="middle" font-size="10">RAM (I/Q Tables, Data)</text>
    <rect x="166" y="194" width="128" height="30" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.3"/>
    <text x="230" y="213" text-anchor="middle" font-size="10">Flash / ROM (Program)</text>
    <!-- Output module -->
    <rect x="354" y="150" width="76" height="84" rx="5" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
    <text x="392" y="182" text-anchor="middle" font-weight="700" fill="#10b981">Output</text>
    <text x="392" y="197" text-anchor="middle" font-weight="700" fill="#10b981">Modules</text>
    <text x="392" y="214" text-anchor="middle" font-size="8.5">Relay / SSR</text>
    <!-- Programming device -->
    <rect x="354" y="65" width="76" height="54" rx="5" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.8"/>
    <text x="392" y="89" text-anchor="middle" font-weight="700" fill="#ef4444">PC /</text>
    <text x="392" y="104" text-anchor="middle" font-weight="700" fill="#ef4444">HMI</text>
    <!-- Buses -->
    <line x1="106" y1="92" x2="148" y2="92" stroke="#f59e0b" stroke-width="2"/>
    <line x1="106" y1="192" x2="148" y2="192" stroke="#3b82f6" stroke-width="2"/>
    <line x1="312" y1="192" x2="354" y2="192" stroke="#10b981" stroke-width="2"/>
    <line x1="312" y1="92" x2="354" y2="92" stroke="#ef4444" stroke-width="2"/>
    <!-- Divider -->
    <line x1="458" y1="20" x2="458" y2="255" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: Scan Cycle -->
    <text x="635" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Continuous PLC Scan Cycle</text>
    <circle cx="635" cy="148" r="72" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="8"/>
    <!-- 4 quadrant nodes -->
    <rect x="572" y="54" width="126" height="36" rx="18" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.8"/>
    <text x="635" y="76" text-anchor="middle" font-weight="700" font-size="10" fill="#f59e0b">1. Housekeeping</text>
    <rect x="692" y="130" width="106" height="36" rx="18" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="745" y="152" text-anchor="middle" font-weight="700" font-size="10" fill="#3b82f6">2. Read Inputs</text>
    <rect x="572" y="206" width="126" height="36" rx="18" fill="rgba(139,92,246,0.18)" stroke="#8b5cf6" stroke-width="1.8"/>
    <text x="635" y="228" text-anchor="middle" font-weight="700" font-size="10" fill="#8b5cf6">3. Execute Logic</text>
    <rect x="472" y="130" width="106" height="36" rx="18" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.8"/>
    <text x="525" y="152" text-anchor="middle" font-weight="700" font-size="10" fill="#10b981">4. Update Out</text>
    <!-- Arrows hint -->
    <text x="635" y="146" text-anchor="middle" font-weight="700" font-size="10.5">Tscan ≈</text>
    <text x="635" y="160" text-anchor="middle" font-size="10" opacity="0.85">1–20 ms</text>
    <text x="635" y="260" text-anchor="middle" font-size="9.5" opacity="0.8">Clockwise loop — Watchdog trips on hung scan</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: Standard PLC hardware architecture and deterministic 4-phase continuous program scan cycle.</figcaption></figure>

#### 3. Electromechanical Relays, Time-Delay Relays & Contactor Control

- **NO (Normally Open) & NC (Normally Closed) contacts:** Spring-returned armature opens/closes contacts when coil is energized.
- **Time-Delay Relays:** *On-Delay (TON)* closes NO contact after delay \(T\) following coil energization; *Off-Delay (TOF)* keeps contact closed while energized and delays opening by \(T\) after coil de-energization.
- **Hardwired Logic Realizations:** Series NO = **AND**; Parallel NO = **OR**; NC contact = **NOT**; Parallel NC = **NAND**; Series NC = **NOR**.
- **DOL AC Motor Starter:** Start PB (NO) in parallel with auxiliary seal-in contact `K1`, in series with Stop PB (NC) and thermal Overload Relay (OL NC), driving contactor coil `K1`.

#### Worked Example 1.1 — Scan Time & Maximum Detectable Input Pulse Frequency
**Problem:** A PLC executes a program of 2,500 instructions averaging \(2.4\,\mu\text{s}\) per instruction. Input scan takes \(1.5\text{ ms}\), output update takes \(1.5\text{ ms}\), and housekeeping/communication takes \(1.0\text{ ms}\). Compute total scan time, scan rate, and the maximum input pulse frequency reliably detectable (50% duty cycle).

**Solution:**
$$T_{\text{prog}} = 2500 \times 2.4 \times 10^{-6} = 6.0\text{ ms}$$
$$T_{\text{scan}} = 1.0 + 1.5 + 6.0 + 1.5 = \mathbf{10.0\text{ ms}}, \qquad \text{Scan Rate} = \frac{1}{0.010} = \mathbf{100\text{ scans/s}}$$
$$f_{\text{in,max}} = \frac{1}{2 T_{\text{scan}}} = \frac{1}{2 \times 0.010} = \mathbf{50.0\text{ Hz}}$$

---

### Module II — Ladder Logic, Discrete I/O Wiring & Mnemonic Programming

#### 1. IEC 61131-3 Formats & Ladder Basics

Five standard PLC languages: **Ladder Diagram (LD)**, **Function Block Diagram (FBD)**, **Structured Text (ST)**, **Instruction List (IL / Mnemonic)**, and **Sequential Function Chart (SFC)**.
- A **Ladder Diagram** sits between left power rail (`L1`) and right neutral rail (`L2`), divided into horizontal **rungs** (and parallel branches / **sub-rungs**).
- **Internal relays** (`M` / `B3`) act as virtual coils holding intermediate states without consuming physical outputs.
- **PLC Oscillator (Flasher):** Pair of self-resetting `TON` timers toggling an internal coil ON for \(T_{\text{on}}\) and OFF for \(T_{\text{off}}\) (e.g., warning beacons).

#### 2. Discrete I/O Opto-Isolation, Sinking vs Sourcing & Output Modules

Every industrial discrete input uses an **optocoupler (LED + phototransistor)** to provide galvanic isolation (typically 1.5–2.5 kV) between noisy field wiring and the delicate 5 V CPU logic bus.
- **Sinking (NPN) input module:** Common connected to `0 V (−)`; accepts **sourcing (PNP)** field sensors that drive `+24 V` into the input terminal.
- **Sourcing (PNP) input module:** Common connected to `+24 V`; accepts **sinking (NPN)** field sensors that pull the terminal down to `0 V`.
- **Output module types:** *Electromechanical Relay* (handles AC or DC, isolated contacts, slow ~10 ms, mechanical wear), *Transistor (DC only)* (very fast, PWM capable, sinking/sourcing), *Triac (AC only)* (solid-state zero-crossing switch).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <!-- Left: Sinking Input Module + PNP Sensor -->
    <text x="200" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Opto-Isolated Sinking Input (PNP Sensor)</text>
    <rect x="40" y="65" width="102" height="125" rx="6" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="91" y="90" text-anchor="middle" font-weight="700" fill="#3b82f6">PNP Sensor</text>
    <text x="91" y="106" text-anchor="middle" font-size="9">(Sourcing)</text>
    <text x="91" y="150" text-anchor="middle" font-size="9">+24V → OUT</text>
    <!-- External 24V supply -->
    <line x1="91" y1="65" x2="91" y2="48" stroke="#ef4444" stroke-width="1.8"/>
    <line x1="91" y1="48" x2="350" y2="48" stroke="#ef4444" stroke-width="1.6"/>
    <text x="215" y="42" text-anchor="middle" font-size="9.5" fill="#ef4444" font-weight="700">+24 V DC</text>
    <line x1="91" y1="190" x2="91" y2="215" stroke="currentColor" stroke-width="1.8"/>
    <line x1="91" y1="215" x2="320" y2="215" stroke="currentColor" stroke-width="1.6"/>
    <text x="205" y="232" text-anchor="middle" font-size="9.5" font-weight="600">0 V DC (COM)</text>
    <!-- Signal wire into PLC Input card -->
    <line x1="142" y1="128" x2="218" y2="128" stroke="#10b981" stroke-width="2.2"/>
    <polygon points="184,123 196,128 184,133" fill="#10b981"/>
    <text x="178" y="118" text-anchor="middle" font-size="9" fill="#10b981" font-weight="600">I_in</text>
    <!-- PLC Input Card -->
    <rect x="218" y="65" width="160" height="162" rx="6" fill="rgba(139,92,246,0.08)" stroke="#8b5cf6" stroke-width="1.8" stroke-dasharray="5,3"/>
    <text x="298" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#8b5cf6">PLC Input Module</text>
    <rect x="236" y="117" width="38" height="22" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <text x="255" y="132" text-anchor="middle" font-size="8.5">R_in</text>
    <line x1="274" y1="128" x2="296" y2="128" stroke="currentColor" stroke-width="1.4"/>
    <!-- Optocoupler box -->
    <rect x="296" y="106" width="60" height="58" rx="4" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
    <text x="326" y="128" text-anchor="middle" font-size="8.5" font-weight="700" fill="#f59e0b">LED →</text>
    <text x="326" y="144" text-anchor="middle" font-size="8.5" font-weight="700" fill="#f59e0b">PhotoTr</text>
    <line x1="320" y1="164" x2="320" y2="215" stroke="currentColor" stroke-width="1.4"/>
    <text x="298" y="250" text-anchor="middle" font-size="9.5" opacity="0.85">2.5 kV galvanic barrier protects 5 V CPU logic</text>
    <!-- Divider -->
    <line x1="412" y1="20" x2="412" y2="255" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: Relay vs Solid State Output -->
    <text x="615" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Output Module Comparison: Relay vs Transistor</text>
    <!-- Relay Output box -->
    <rect x="440" y="54" width="350" height="84" rx="6" fill="rgba(16,185,129,0.06)" stroke="#10b981" stroke-width="1.6"/>
    <text x="456" y="74" font-weight="700" fill="#10b981">Relay Output (AC or DC Loads)</text>
    <line x1="460" y1="106" x2="530" y2="106" stroke="currentColor" stroke-width="1.8"/>
    <line x1="530" y1="106" x2="565" y2="90" stroke="#10b981" stroke-width="2.4"/>
    <circle cx="530" cy="106" r="3" fill="currentColor"/>
    <circle cx="568" cy="106" r="3" fill="currentColor"/>
    <line x1="568" y1="106" x2="640" y2="106" stroke="currentColor" stroke-width="1.8"/>
    <rect x="640" y="92" width="60" height="28" rx="4" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.5"/>
    <text x="670" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">Load</text>
    <line x1="700" y1="106" x2="765" y2="106" stroke="currentColor" stroke-width="1.8"/>
    <text x="615" y="130" text-anchor="middle" font-size="9" opacity="0.85">2–10 A rated · Slow (~10 ms) · Mechanical life limited</text>
    <!-- Transistor Output box -->
    <rect x="440" y="156" width="350" height="84" rx="6" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="456" y="176" font-weight="700" fill="#3b82f6">Solid-State Transistor Output (DC Loads Only)</text>
    <line x1="460" y1="206" x2="545" y2="206" stroke="currentColor" stroke-width="1.8"/>
    <rect x="545" y="190" width="46" height="32" rx="4" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="568" y="210" text-anchor="middle" font-size="9" font-weight="700" fill="#3b82f6">NPN/PNP</text>
    <line x1="591" y1="206" x2="640" y2="206" stroke="currentColor" stroke-width="1.8"/>
    <rect x="640" y="192" width="60" height="28" rx="4" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.5"/>
    <text x="670" y="210" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">DC Load</text>
    <line x1="700" y1="206" x2="765" y2="206" stroke="currentColor" stroke-width="1.8"/>
    <text x="615" y="230" text-anchor="middle" font-size="9" opacity="0.85">Very fast (&lt;1 ms) · PWM capable · Flyback diode for coils</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.2: Opto-isolated sinking PLC input wired to a PNP sensor, plus relay vs solid-state transistor output modules.</figcaption></figure>

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10.5" fill="currentColor">
    <text x="410" y="22" text-anchor="middle" font-weight="700" font-size="13">Classic Ladder Logic Diagrams (DOL Seal-In Starter &amp; Exclusive-OR Gate)</text>
    <!-- Power Rails -->
    <line x1="55" y1="42" x2="55" y2="245" stroke="#ef4444" stroke-width="3"/>
    <line x1="765" y1="42" x2="765" y2="245" stroke="#3b82f6" stroke-width="3"/>
    <text x="55" y="36" text-anchor="middle" font-weight="700" fill="#ef4444">L1 (+24V)</text>
    <text x="765" y="36" text-anchor="middle" font-weight="700" fill="#3b82f6">L2 (0V)</text>

    <!-- Rung 1: DOL Motor Starter with Seal-In -->
    <text x="72" y="64" font-size="9.5" opacity="0.8" font-weight="700">Rung 0 — DOL Motor Start/Stop with Latch (Seal-In)</text>
    <line x1="55" y1="90" x2="135" y2="90" stroke="currentColor" stroke-width="1.8"/>
    <!-- Stop I0.0 (NC) -->
    <line x1="135" y1="78" x2="135" y2="102" stroke="currentColor" stroke-width="2.2"/>
    <line x1="155" y1="78" x2="155" y2="102" stroke="currentColor" stroke-width="2.2"/>
    <line x1="131" y1="100" x2="159" y2="80" stroke="#ef4444" stroke-width="1.8"/>
    <text x="145" y="72" text-anchor="middle" font-size="9" font-weight="700">STOP (I0.0)</text>
    <line x1="155" y1="90" x2="255" y2="90" stroke="currentColor" stroke-width="1.8"/>
    <!-- Start I0.1 (NO) -->
    <line x1="255" y1="78" x2="255" y2="102" stroke="currentColor" stroke-width="2.2"/>
    <line x1="275" y1="78" x2="275" y2="102" stroke="currentColor" stroke-width="2.2"/>
    <text x="265" y="72" text-anchor="middle" font-size="9" font-weight="700">START (I0.1)</text>
    <!-- Parallel Seal-in Q0.0 -->
    <line x1="210" y1="90" x2="210" y2="136" stroke="#10b981" stroke-width="1.8"/>
    <line x1="210" y1="136" x2="255" y2="136" stroke="#10b981" stroke-width="1.8"/>
    <line x1="255" y1="124" x2="255" y2="148" stroke="#10b981" stroke-width="2.2"/>
    <line x1="275" y1="124" x2="275" y2="148" stroke="#10b981" stroke-width="2.2"/>
    <text x="265" y="159" text-anchor="middle" font-size="9" font-weight="700" fill="#10b981">Q0.0 (Latch)</text>
    <line x1="275" y1="136" x2="320" y2="136" stroke="#10b981" stroke-width="1.8"/>
    <line x1="320" y1="136" x2="320" y2="90" stroke="#10b981" stroke-width="1.8"/>
    <!-- Overload I0.2 (NC) -->
    <line x1="275" y1="90" x2="430" y2="90" stroke="currentColor" stroke-width="1.8"/>
    <line x1="430" y1="78" x2="430" y2="102" stroke="currentColor" stroke-width="2.2"/>
    <line x1="450" y1="78" x2="450" y2="102" stroke="currentColor" stroke-width="2.2"/>
    <line x1="426" y1="100" x2="454" y2="80" stroke="#ef4444" stroke-width="1.8"/>
    <text x="440" y="72" text-anchor="middle" font-size="9" font-weight="700">OL (I0.2)</text>
    <!-- Coil Q0.0 -->
    <line x1="450" y1="90" x2="640" y2="90" stroke="currentColor" stroke-width="1.8"/>
    <circle cx="660" cy="90" r="18" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2.2"/>
    <text x="660" y="94" text-anchor="middle" font-size="9.5" font-weight="700" fill="#10b981">Q0.0</text>
    <text x="660" y="65" text-anchor="middle" font-size="9" font-weight="700" fill="#10b981">MOTOR COIL</text>
    <line x1="678" y1="90" x2="765" y2="90" stroke="currentColor" stroke-width="1.8"/>

    <!-- Rung 2: XOR Gate -->
    <text x="72" y="176" font-size="9.5" opacity="0.8" font-weight="700">Rung 1 — XOR Logic Gate: Y = A·B' + A'·B</text>
    <line x1="55" y1="196" x2="180" y2="196" stroke="currentColor" stroke-width="1.8"/>
    <!-- A (NO) -->
    <line x1="180" y1="186" x2="180" y2="206" stroke="currentColor" stroke-width="2"/>
    <line x1="198" y1="186" x2="198" y2="206" stroke="currentColor" stroke-width="2"/>
    <text x="189" y="180" text-anchor="middle" font-size="9" font-weight="700">A</text>
    <line x1="198" y1="196" x2="290" y2="196" stroke="currentColor" stroke-width="1.8"/>
    <!-- B' (NC) -->
    <line x1="290" y1="186" x2="290" y2="206" stroke="currentColor" stroke-width="2"/>
    <line x1="308" y1="186" x2="308" y2="206" stroke="currentColor" stroke-width="2"/>
    <line x1="286" y1="205" x2="312" y2="187" stroke="#ef4444" stroke-width="1.6"/>
    <text x="299" y="180" text-anchor="middle" font-size="9" font-weight="700">B'</text>
    <!-- Lower branch A' B -->
    <line x1="130" y1="196" x2="130" y2="234" stroke="currentColor" stroke-width="1.6"/>
    <line x1="130" y1="234" x2="180" y2="234" stroke="currentColor" stroke-width="1.6"/>
    <line x1="180" y1="224" x2="180" y2="244" stroke="currentColor" stroke-width="2"/>
    <line x1="198" y1="224" x2="198" y2="244" stroke="currentColor" stroke-width="2"/>
    <line x1="176" y1="243" x2="202" y2="225" stroke="#ef4444" stroke-width="1.6"/>
    <text x="189" y="254" text-anchor="middle" font-size="9" font-weight="700">A'</text>
    <line x1="198" y1="234" x2="290" y2="234" stroke="currentColor" stroke-width="1.6"/>
    <line x1="290" y1="224" x2="290" y2="244" stroke="currentColor" stroke-width="2"/>
    <line x1="308" y1="224" x2="308" y2="244" stroke="currentColor" stroke-width="2"/>
    <text x="299" y="254" text-anchor="middle" font-size="9" font-weight="700">B</text>
    <line x1="308" y1="234" x2="365" y2="234" stroke="currentColor" stroke-width="1.6"/>
    <line x1="365" y1="234" x2="365" y2="196" stroke="currentColor" stroke-width="1.6"/>
    <line x1="308" y1="196" x2="640" y2="196" stroke="currentColor" stroke-width="1.8"/>
    <circle cx="660" cy="196" r="16" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="2"/>
    <text x="660" y="200" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8b5cf6">Q0.1</text>
    <line x1="676" y1="196" x2="765" y2="196" stroke="currentColor" stroke-width="1.8"/>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.3: Ladder logic diagrams for a standard DOL motor starter with seal-in latch (Rung 0) and XOR gate (Rung 1).</figcaption></figure>

#### Worked Example 2.1 — Optocoupler Resistor Sizing & Mnemonic (IL) Translation
**Problem:** (a) A 24 V DC discrete PLC input contains an optocoupler LED with \(V_F = 1.8\text{ V}\) requiring \(I_F = 10\text{ mA}\). Find the required series current-limiting resistor \(R_{\text{in}}\) and its power dissipation. (b) Write the Instruction List (mnemonic) code for Rung 0 (DOL Motor Starter) in Figure 4.3.

**Solution:**
- **(a) Current-limiting resistor:**
  $$R_{\text{in}} = \frac{V_{\text{in}} - V_F}{I_F} = \frac{24 - 1.8}{0.010} = \mathbf{2220\,\Omega} \quad (\text{nearest E24 standard: } 2.2\text{ k}\Omega)$$
  $$P_R = I_F (V_{\text{in}} - V_F) = 0.010 \times 22.2 = \mathbf{222.0\text{ mW}} \quad (\text{specify } 0.5\text{ W resistor for derating})$$
- **(b) Mnemonic (IL) code for DOL starter:**
  ```text
  LD   I0.1      ; Load START pushbutton (NO)
  OR   Q0.0      ; Parallel seal-in contact (latch)
  ANDN I0.0      ; Series STOP pushbutton (NC)
  ANDN I0.2      ; Series Overload relay (NC)
  ST   Q0.0      ; Drive Motor Contactor Coil
  ```

---

### Module III — Registers, Timers, Counters, Shift Registers & Program Flow

- **Registers:** *Input registers*, *Output registers*, *Holding registers* (16-bit/32-bit signed integers, BCD, IEEE-754 floats for math/PID/recipe data).
- **Arithmetic & bit functions:** `ADD`, `SUB`, `MUL`, `DIV`, `SQRT`, `SIN`/`COS`/`LOG`, bit-masking (`AND`/`OR`/`XOR`), `MOV` (data move), `FIFO` (`FFL`/`FFU` queues for palletizing/tracking).
- **Timers:**
  - **TON (On-Delay):** `ACC` counts up when `EN = 1`; `DN = 1` when `ACC == PRE`; resets to 0 when `EN = 0`.
  - **TOF (Off-Delay):** `DN = 1` immediately when `EN = 1`; begins timing down/up when `EN = 0`, resetting `DN = 0` after `PRE`.
  - **RTO (Retentive On-Delay):** Retains `ACC` even when `EN` drops to 0; requires explicit `RES` instruction to clear!
- **Counters:** **CTU (Count Up)**, **CTD (Count Down)** — triggered on rising edges (false-to-true transitions).
- **Shift Registers (`BSL`/`BSR`) & Sequencers (`SQO`):** Shift a 1/0 bit down an integer array synchronized to a conveyor encoder pulse (tracking good/defective bottles to a downstream ejector). **Skip/Jump (`JMP`/`LBL`)** bypass rungs conditionally to reduce scan time (careful: bypassed coils hold their last state!).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10.5" fill="currentColor">
    <text x="410" y="22" text-anchor="middle" font-weight="700" font-size="13">PLC Timer Timing Diagrams — TON (On-Delay) vs TOF (Off-Delay)</text>
    <!-- Time grid lines -->
    <line x1="150" y1="42" x2="150" y2="245" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
    <line x1="280" y1="42" x2="280" y2="245" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
    <line x1="410" y1="42" x2="410" y2="245" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
    <line x1="560" y1="42" x2="560" y2="245" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
    <line x1="690" y1="42" x2="690" y2="245" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
    <!-- Enable Input EN -->
    <text x="135" y="70" text-anchor="end" font-weight="700" fill="#3b82f6">Input EN</text>
    <polyline points="150,78 210,78 210,50 480,50 480,78 765,78" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
    <!-- TON TT -->
    <text x="135" y="114" text-anchor="end" font-weight="700" fill="#f59e0b">TON · TT</text>
    <polyline points="150,122 210,122 210,94 340,94 340,122 765,122" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
    <text x="275" y="112" text-anchor="middle" font-size="9" fill="#f59e0b">Timing (PRE)</text>
    <!-- TON DN -->
    <text x="135" y="158" text-anchor="end" font-weight="700" fill="#10b981">TON · DN</text>
    <polyline points="150,166 340,166 340,138 480,138 480,166 765,166" fill="none" stroke="#10b981" stroke-width="2.4"/>
    <!-- TOF DN -->
    <text x="135" y="202" text-anchor="end" font-weight="700" fill="#8b5cf6">TOF · DN</text>
    <polyline points="150,210 210,210 210,182 610,182 610,210 765,210" fill="none" stroke="#8b5cf6" stroke-width="2.4"/>
    <text x="545" y="200" text-anchor="middle" font-size="9" fill="#8b5cf6">Delay Off (PRE)</text>
    <!-- Brackets -->
    <line x1="210" y1="230" x2="340" y2="230" stroke="#f59e0b" stroke-width="1.6"/>
    <text x="275" y="246" text-anchor="middle" font-size="9.5" fill="#f59e0b" font-weight="700">On-Delay = PRE</text>
    <line x1="480" y1="230" x2="610" y2="230" stroke="#8b5cf6" stroke-width="1.6"/>
    <text x="545" y="246" text-anchor="middle" font-size="9.5" fill="#8b5cf6" font-weight="700">Off-Delay = PRE</text>
    <text x="765" y="246" text-anchor="end" font-size="9.5" font-weight="600">Time →</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.4: Timing waveforms for TON (On-Delay) and TOF (Off-Delay) PLC timers relative to input enable EN.</figcaption></figure>

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <text x="410" y="24" text-anchor="middle" font-weight="700" font-size="13">Bit Shift Left (BSL) Register — Conveyor Defect Inspection &amp; Rejection</text>
    <!-- Data-in bit -->
    <rect x="42" y="88" width="90" height="44" rx="5" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.8"/>
    <text x="87" y="106" text-anchor="middle" font-weight="700" fill="#ef4444" font-size="9.5">Vision Sensor</text>
    <text x="87" y="121" text-anchor="middle" font-size="9">1 = Reject</text>
    <line x1="132" y1="110" x2="170" y2="110" stroke="#ef4444" stroke-width="2"/>
    <polygon points="164,105 174,110 164,115" fill="#ef4444"/>
    <!-- 8-bit shift register array -->
    <g transform="translate(175,80)">
      <rect x="0" y="0" width="60" height="60" fill="rgba(239,68,68,0.18)" stroke="currentColor" stroke-width="1.5"/>
      <rect x="60" y="0" width="60" height="60" fill="rgba(16,185,129,0.12)" stroke="currentColor" stroke-width="1.5"/>
      <rect x="120" y="0" width="60" height="60" fill="rgba(16,185,129,0.12)" stroke="currentColor" stroke-width="1.5"/>
      <rect x="180" y="0" width="60" height="60" fill="rgba(239,68,68,0.18)" stroke="currentColor" stroke-width="1.5"/>
      <rect x="240" y="0" width="60" height="60" fill="rgba(16,185,129,0.12)" stroke="currentColor" stroke-width="1.5"/>
      <rect x="300" y="0" width="60" height="60" fill="rgba(16,185,129,0.12)" stroke="currentColor" stroke-width="1.5"/>
      <rect x="360" y="0" width="60" height="60" fill="rgba(239,68,68,0.18)" stroke="currentColor" stroke-width="1.5"/>
      <rect x="420" y="0" width="60" height="60" fill="rgba(16,185,129,0.12)" stroke="currentColor" stroke-width="1.5"/>
      <!-- Bit values -->
      <text x="30" y="36" text-anchor="middle" font-weight="700" font-size="16" fill="#ef4444">1</text>
      <text x="90" y="36" text-anchor="middle" font-weight="700" font-size="16" fill="#10b981">0</text>
      <text x="150" y="36" text-anchor="middle" font-weight="700" font-size="16" fill="#10b981">0</text>
      <text x="210" y="36" text-anchor="middle" font-weight="700" font-size="16" fill="#ef4444">1</text>
      <text x="270" y="36" text-anchor="middle" font-weight="700" font-size="16" fill="#10b981">0</text>
      <text x="330" y="36" text-anchor="middle" font-weight="700" font-size="16" fill="#10b981">0</text>
      <text x="390" y="36" text-anchor="middle" font-weight="700" font-size="16" fill="#ef4444">1</text>
      <text x="450" y="36" text-anchor="middle" font-weight="700" font-size="16" fill="#10b981">0</text>
      <!-- Bit indices -->
      <text x="30" y="-8" text-anchor="middle" font-size="9">B0</text>
      <text x="90" y="-8" text-anchor="middle" font-size="9">B1</text>
      <text x="150" y="-8" text-anchor="middle" font-size="9">B2</text>
      <text x="210" y="-8" text-anchor="middle" font-size="9">B3</text>
      <text x="270" y="-8" text-anchor="middle" font-size="9">B4</text>
      <text x="330" y="-8" text-anchor="middle" font-size="9">B5</text>
      <text x="390" y="-8" text-anchor="middle" font-size="9" fill="#f59e0b" font-weight="700">B6</text>
      <text x="450" y="-8" text-anchor="middle" font-size="9">B7</text>
    </g>
    <!-- Ejector tap at B6 -->
    <line x1="565" y1="140" x2="565" y2="170" stroke="#f59e0b" stroke-width="2"/>
    <rect x="505" y="170" width="120" height="32" rx="5" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.6"/>
    <text x="565" y="190" text-anchor="middle" font-weight="700" font-size="9.5" fill="#f59e0b">Reject Solenoid (B6=1)</text>
    <!-- Shift clock -->
    <rect x="700" y="88" width="90" height="44" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="745" y="106" text-anchor="middle" font-weight="700" fill="#3b82f6" font-size="9.5">Conveyor</text>
    <text x="745" y="121" text-anchor="middle" font-size="9">Clock Pulse</text>
    <text x="320" y="192" text-anchor="middle" font-size="9.5" opacity="0.85">Each encoder pulse shifts B0→B1→…→B7. FIFO queues use the same principle for full multi-bit words.</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.5: Shift register tracking defects along a conveyor from inspection sensor (B0) to downstream reject solenoid (B6).</figcaption></figure>

#### Worked Example 3.1 — Cascaded Timer + Counter for Long-Duration Batch Process
**Problem:** A PLC timer has a maximum preset of 32,767 counts with a \(0.1\text{ s}\) time base (~54.6 minutes). Configure a **2-hour (7,200 s)** batch curing timer using a `TON` timer and a `CTU` counter.

**Solution:**
- Choose a clean `TON` preset of \(1\text{ minute} = 60\text{ s}\) \(\implies \text{PRE}_{\text{timer}} = 60 / 0.1 = \mathbf{600}\).
- Self-reset the `TON` on every `DN` pulse (feeding `TON.DN` into `CTU` count-up input and using `NOT TON.DN` in series with `TON` enable).
- Required counter preset for 2 hours (\(120\text{ minutes}\)): \(\text{PRE}_{\text{counter}} = 7200 / 60 = \mathbf{120}\).

---

### Module IV — Industrial Sensors & PLC Interfacing

| Physical Quantity | Typical Sensors | Signal Output to PLC |
| :--- | :--- | :--- |
| **Proximity** | Inductive (metals), capacitive (all), photoelectric, ultrasonic | Discrete PNP/NPN 24 V DC |
| **Temperature** | Pt100 RTD, Type J/K thermocouple, thermistor | Resistance / mV \(\to\) 4–20 mA transmitter |
| **Liquid level** | Float switch, capacitive, ultrasonic, DP hydrostatic | Discrete switch or 4–20 mA |
| **Force / Weight** | Strain-gauge load cell, Pressductor | mV/V \(\to\) instrumentation amp \(\to\) 4–20 mA |
| **Pressure** | Piezoresistive/capacitive DP transmitter, pressure switch | 4–20 mA or dry contact |
| **Flow** | Orifice + DP, electromagnetic, vortex, Coriolis, turbine | 4–20 mA or pulse frequency |
| **Acceleration / Vibration** | Piezoelectric, MEMS capacitive accelerometer | Analog voltage / ICP / 4–20 mA |
| **Rotating speed** | Incremental optical encoder, inductive gear-tooth pick-up | High-speed pulse train (HSC input) |
| **Linear displacement** | LVDT, magnetostrictive rod, linear potentiometer | 0–10 V / 4–20 mA / SSI |

**4–20 mA Current Loop Advantages:** Immune to series voltage drop over long cable runs, high EMI noise immunity, and **live-zero fault detection** (\(0\text{ mA}\) indicates broken wire!).

---

### Module V — Analog PLC Operation, PID Control, Networking & Drives

#### 1. Analog I/O Scaling & Resolution
An \(n\)-bit unipolar ADC maps \(0\text{ to } (2^n - 1)\) raw counts across the input span:
$$\text{EU} = \text{EU}_{\min} + (\text{EU}_{\max} - \text{EU}_{\min}) \cdot \frac{\text{Raw}}{2^n - 1}$$
For a 4–20 mA loop across a precision \(250\,\Omega\) shunt resistor, the ADC sees \(1\text{–}5\text{ V}\) (matching `1 V = 4 mA`, `5 V = 20 mA`).

#### 2. PID Control in PLCs & Tuning Methods

$$u(t) = K_p \left[ e(t) + \frac{1}{T_i}\int_0^t e(\tau)\,d\tau + T_d \frac{de(t)}{dt} \right]$$

- **Proportional (P):** Immediate response proportional to error; reduces rise time, **leaves steady-state offset**.
- **Integral (I):** Accumulates past error to **eliminate steady-state offset**, but adds phase lag and can cause overshoot / windup (requires anti-windup clamping!).
- **Derivative (D):** Predicts error slope to **damp overshoot**, but amplifies high-frequency measurement noise (use derivative-on-measurement with filtering).
- **Tuning methods:** *Adjust-and-observe (trial & error)*, *Auto-tuning* (relay-feedback excitation built into modern PLCs), and **Ziegler–Nichols Closed-Loop (Ultimate Gain) Method**: Increase \(K_p\) until sustained constant-amplitude oscillation occurs at ultimate gain \(K_u\) and period \(P_u\):

| Controller | \(K_p\) | \(T_i\) | \(T_d\) |
| :--- | :---: | :---: | :---: |
| **P** | \(0.50\,K_u\) | — | — |
| **PI** | \(0.45\,K_u\) | \(P_u / 1.2\) | — |
| **PID** | \(0.60\,K_u\) | \(0.50\,P_u\) | \(0.125\,P_u\) |

#### 3. PLC Networking, DCS Integration & Motor Speed Control
- **Industrial hierarchy:** *Field level* (AS-i, HART, IO-Link, DeviceNet) \(\to\) *Control level* (Modbus RTU/TCP, Profibus/PROFINET, EtherNet/IP, ControlNet) \(\to\) *Supervisory level* (SCADA / DCS / OPC-UA).
- **DC & AC Motor Speed Control:** PLC writes analog setpoint (0–10 V / 4–20 mA) or fieldbus command word to a **DC drive (thyristor rectifier)** or **AC VFD (Variable Frequency Drive)** while reading encoder/tachometer feedback for closed-loop speed control.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10.5" fill="currentColor">
    <!-- Top: Analog 4-20 mA + PID Loop -->
    <text x="410" y="22" text-anchor="middle" font-weight="700" font-size="12.5">PLC Analog 4–20 mA PID Control Loop</text>
    <rect x="30" y="54" width="90" height="44" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="75" y="73" text-anchor="middle" font-weight="700" fill="#3b82f6">Setpoint</text>
    <text x="75" y="88" text-anchor="middle" font-size="9">SP (e.g. 90°C)</text>
    <line x1="120" y1="76" x2="152" y2="76" stroke="currentColor" stroke-width="1.6"/>
    <circle cx="166" cy="76" r="14" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <text x="166" y="80" text-anchor="middle" font-weight="700">Σ</text>
    <line x1="180" y1="76" x2="215" y2="76" stroke="currentColor" stroke-width="1.6"/>
    <text x="196" y="68" text-anchor="middle" font-size="9">e</text>
    <rect x="215" y="52" width="110" height="48" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
    <text x="270" y="73" text-anchor="middle" font-weight="700" fill="#8b5cf6">PLC PID Block</text>
    <text x="270" y="88" text-anchor="middle" font-size="9">Kp, Ti, Td</text>
    <line x1="325" y1="76" x2="365" y2="76" stroke="currentColor" stroke-width="1.6"/>
    <rect x="365" y="54" width="108" height="44" rx="5" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
    <text x="419" y="73" text-anchor="middle" font-weight="700" fill="#f59e0b">AO + VFD /</text>
    <text x="419" y="88" text-anchor="middle" font-size="9" fill="#f59e0b">Control Valve</text>
    <line x1="473" y1="76" x2="515" y2="76" stroke="currentColor" stroke-width="1.6"/>
    <rect x="515" y="54" width="105" height="44" rx="5" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
    <text x="567" y="73" text-anchor="middle" font-weight="700" fill="#10b981">Process /</text>
    <text x="567" y="88" text-anchor="middle" font-size="9" fill="#10b981">Motor Plant</text>
    <line x1="620" y1="76" x2="660" y2="76" stroke="currentColor" stroke-width="1.6"/>
    <text x="665" y="80" font-weight="700">PV</text>
    <!-- Feedback path through 250 ohm ADC -->
    <polyline points="642,76 642,130 515,130" fill="none" stroke="#ef4444" stroke-width="1.6"/>
    <rect x="365" y="110" width="150" height="36" rx="4" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.5"/>
    <text x="440" y="132" text-anchor="middle" font-size="9" font-weight="700" fill="#ef4444">4–20 mA → 250 Ω → 1–5 V ADC</text>
    <polyline points="365,130 166,130 166,90" fill="none" stroke="#ef4444" stroke-width="1.6"/>
    <text x="155" y="102" font-size="11" font-weight="700" fill="#ef4444">−</text>
    <!-- Bottom: PLC-DCS Pyramid -->
    <text x="410" y="176" text-anchor="middle" font-weight="700" font-size="12.5">PLC–DCS Industrial Automation Network Hierarchy</text>
    <rect x="40" y="196" width="160" height="46" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="120" y="216" text-anchor="middle" font-weight="700" fill="#3b82f6">Fieldbus / I/O</text>
    <text x="120" y="232" text-anchor="middle" font-size="9">HART · IO-Link · AS-i</text>
    <line x1="200" y1="219" x2="232" y2="219" stroke="currentColor" stroke-width="1.8"/>
    <rect x="232" y="196" width="160" height="46" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/>
    <text x="312" y="216" text-anchor="middle" font-weight="700" fill="#10b981">Control (PLCs)</text>
    <text x="312" y="232" text-anchor="middle" font-size="9">PROFINET · EtherNet/IP</text>
    <line x1="392" y1="219" x2="424" y2="219" stroke="currentColor" stroke-width="1.8"/>
    <rect x="424" y="196" width="165" height="46" rx="5" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.5"/>
    <text x="506" y="216" text-anchor="middle" font-weight="700" fill="#8b5cf6">DCS / SCADA</text>
    <text x="506" y="232" text-anchor="middle" font-size="9">OPC-UA · Modbus TCP</text>
    <line x1="589" y1="219" x2="621" y2="219" stroke="currentColor" stroke-width="1.8"/>
    <rect x="621" y="196" width="160" height="46" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/>
    <text x="701" y="216" text-anchor="middle" font-weight="700" fill="#f59e0b">MES / ERP</text>
    <text x="701" y="232" text-anchor="middle" font-size="9">Plant Analytics &amp; Cloud</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.6: Analog 4–20 mA closed-loop PID control architecture and multi-tier PLC–DCS industrial network hierarchy.</figcaption></figure>

#### Worked Example 5.1 — 12-Bit Analog Input Scaling & Ziegler–Nichols PID Tuning
**Problem:** (a) A 12-bit analog input module reads a 4–20 mA temperature transmitter calibrated for \(0\text{–}150^\circ\text{C}\). Calculate the current resolution (LSB), temperature resolution per count, current at \(90^\circ\text{C}\), and raw integer count. (b) During Ziegler–Nichols closed-loop tuning, sustained oscillations appear at \(K_u = 4.8\) with period \(P_u = 12\text{ s}\). Calculate P, PI, and PID settings.

**Solution:**
- **(a) 12-bit scaling (\(2^{12} - 1 = 4095\) counts):**
  $$\text{LSB}_I = \frac{20 - 4}{4095} = \mathbf{3.907\,\mu\text{A/count}}, \qquad \text{LSB}_T = \frac{150}{4095} = \mathbf{0.0366^\circ\text{C/count}}$$
  $$I(90^\circ\text{C}) = 4 + 16\left(\frac{90}{150}\right) = \mathbf{13.60\text{ mA}}, \qquad \text{Raw} = \text{round}\!\left(\frac{90}{150} \times 4095\right) = \mathbf{2457}$$
- **(b) Ziegler–Nichols tuning (\(K_u = 4.8\), \(P_u = 12\text{ s}\)):**
  - **P:** \(K_p = 0.50(4.8) = \mathbf{2.40}\)
  - **PI:** \(K_p = 0.45(4.8) = \mathbf{2.16}, \quad T_i = 12/1.2 = \mathbf{10.00\text{ s}}\)
  - **PID:** \(K_p = 0.60(4.8) = \mathbf{2.88}, \quad T_i = 0.5(12) = \mathbf{6.00\text{ s}}, \quad T_d = 0.125(12) = \mathbf{1.50\text{ s}}\)

---

### Key Formula Summary

| Quantity | Formula |
| :--- | :--- |
| Scan Time & Max Pulse Freq. | \(T_{\text{scan}} = T_{\text{house}} + T_{\text{in}} + T_{\text{prog}} + T_{\text{out}}, \quad f_{\max} = \frac{1}{2T_{\text{scan}}}\) |
| Analog Scaling (\(n\)-bit) | \(\text{EU} = \text{EU}_{\min} + (\text{EU}_{\max}-\text{EU}_{\min})\frac{\text{Raw}}{2^n - 1}\) |
| PID Control Law | \(u(t) = K_p\bigl[e + \frac{1}{T_i}\int e\,dt + T_d \dot{e}\bigr]\) |
| Z–N Closed-Loop PID | \(K_p = 0.6 K_u, \quad T_i = 0.5 P_u, \quad T_d = 0.125 P_u\) |

---

### Practice Problems

1. A PLC has \(T_{\text{in}} = 2.0\text{ ms}\), \(T_{\text{prog}} = 4.5\text{ ms}\), \(T_{\text{out}} = 2.0\text{ ms}\), and \(T_{\text{house}} = 1.5\text{ ms}\). Find the scan time and max detectable pulse frequency.
   - **Answer:** \(T_{\text{scan}} = 10.0\text{ ms}\), \(f_{\max} = 50.0\text{ Hz}\).
2. A 4–20 mA pressure transmitter covers \(0\text{–}10\text{ bar}\). Find its output current and voltage across a \(250\,\Omega\) resistor at \(2.5\text{ bar}\).
   - **Answer:** \(I = 8.00\text{ mA}\), \(V = 2.00\text{ V}\).
3. Calculate the LSB voltage resolution of a 10-bit unipolar \(0\text{–}10\text{ V}\) analog input module.
   - **Answer:** \(9.775\text{ mV/count}\).
4. Determine Ziegler–Nichols PID parameters for \(K_u = 6.0\), \(P_u = 8.0\text{ s}\).
   - **Answer:** \(K_p = 3.60\), \(T_i = 4.00\text{ s}\), \(T_d = 1.00\text{ s}\).
5. An inductive proximity sensor counts teeth on a 36-tooth gear spinning at \(1200\text{ rpm}\). What pulse frequency enters the PLC high-speed counter?
   - **Answer:** \(f = 720\text{ Hz}\).
