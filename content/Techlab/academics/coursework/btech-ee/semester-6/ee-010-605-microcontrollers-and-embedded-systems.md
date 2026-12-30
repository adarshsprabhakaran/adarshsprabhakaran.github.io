---
title: "EE 010 605 — Microcontrollers and Embedded Systems"
linkTitle: "Microcontrollers and Embedded Systems"
weight: 50
description: "MGU B.Tech EE (2010 Scheme) · Semester 6 · EE 010 605 — Microcontrollers and Embedded Systems (4 credits)."
tags: ["B.Tech EE", "Semester 6", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 605`
- **Semester:** Semester 6
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 50–51)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To impart knowledge about 8051 microcontroller programming and interfacing.
- To introduce students to advanced PIC 16F877 microcontroller and embedded
  systems
- .

### Module 1 — (14hrs)

Introduction to Embedded Systems (block diagram description)- Microcontrollers and
Microprocessors - Comparison.
Intel 8051: Architecture–Block diagram-Oscillator and Clock-Internal Registers-Program
Counter-PSW-Register Banks-Input and Output ports-Internal and External memory,
Counters and Timers, Serial data I/O- Interrupts - SFRs.

### Module 2 — (14hrs)

Programming of 8051: Instruction syntax-Types of instructions–Moving data-Arithmetic
Instructions-Jump and Call Instructions-Logical Instructions-Single Bit Instructions.
Arithmetic programs. Timing subroutines –Software time delay- Software polled timer-
Addressing Modes – Application of Keil C in microcontroller programming.

### Module 3 — (10hrs)

I/O Programming: Timer/Counter Programming-Interrupts Programming- Timer and
external Interrupts- Serial Communication- Different character transmission techniques using
time delay, polling and interrupt driven-Receiving serial data – polling for received data,
interrupt driven data reception-RS232 Serial Bus standard.

### Module 4 — (10hrs)

Microcontroller system design: External memory and Memory Address Decoding for
EPROM and RAM. Interfacing keyboard. 7 segment display and LCD display. Interfacing of
ADC (0808) and DAC (808) to 8051- frequency measurement – Interfacing of stepper motor.

### Module 5 — (12hrs)

Introduction to RISC Microcontrollers: Architecture of PIC 16F877 microcontroller- FSR
– different Reset conditions – various oscillator connections- Internal RC, External RC,
Crystal Oscillator and external clock. PIC memory organization – Program (Code) memory
and memory map, Data memory and Data EEPROM.
Instruction set – Different addressing modes. Timers - Interrupt structure in PIC 16F877
microcontroller. Simple assembly language programs - square wave generation -
reading/writing with internal data EEPROM.

## Text Books

1. Muhammad Ali Mazidi and Janice Gillispie Mazidi, The 8051 Microcontroller and
   Embedded Systems, Pearson Education Asia.
2. Ajay V Deshmukh , Microcontrollers- Theory and Applications , Tata McGraw –
   Hill Education, New Delhi

## References

1. Kenneth J. Ayala, The 8051 Microcontroller – Architecture, Programming and
   Applications, Penram International Publishing (India), Second Ed.

2. K.V.Shibu, Introduction to Embedded Systems, 1e, Tata McGraw –Hill Education,
   New Delhi 2009

3. Dreamtech Software Team, Programming of Embedded Systems , Wiley Dreamtech

4. John B. Peatman, Design with PIC Microcontrollers , Pearson Education

5. Myke Predko, Programming and Customizing the 8051 Microcontroller, Tata
   McGraw Hill Education, New Delhi, 2009

6. Intel Data Book on MCS 51 family

## Notes & Resources

---

### Module 1: Embedded Systems & Intel 8051 Architecture

#### 1.1 Embedded Systems & Microprocessor vs. Microcontroller
An **embedded system** integrates a dedicated compute core (microcontroller/DSP/SoC), memory, sensors, actuators, and real-time firmware to perform a specific control function inside a larger product (EV inverter, smart meter, ABS controller, washing machine).

| Feature | Microprocessor (e.g., 8085/8086) | Microcontroller (e.g., 8051, PIC16F877) |
| :--- | :--- | :--- |
| **Integration** | CPU only; RAM, ROM, I/O, timers external | CPU + RAM + ROM + I/O + Timers + UART on **single chip** |
| **Architecture** | Usually Von Neumann (shared bus) | Mostly **Harvard** (separate code & data buses) |
| **System Cost / Size** | Higher PCB footprint, higher BOM | Compact, low power, minimal external parts |
| **Bit Handling** | Byte-oriented | Rich **single-bit Boolean processor** (ideal for control) |
| **Typical Use** | General-purpose computing | Dedicated real-time control & embedded appliances |

#### 1.2 Intel 8051 Architecture (MCS-51 Family)
- **8-bit CPU**, 16-bit address bus (**64 KB external program + 64 KB external data**), Harvard memory architecture.
- **On-chip resources:** 4 KB internal ROM, **128 bytes internal RAM**, **4 bidirectional 8-bit I/O ports (P0–P3)**, **two 16-bit Timer/Counters (T0, T1)**, **full-duplex UART**, **5 interrupt sources** (2 external, 2 timers, 1 serial) with 2 priority levels.
- **Oscillator & Machine Cycle:** Standard crystal \(f_{\text{osc}} = 11.0592\text{ MHz}\) (exact integer UART baud rates) or \(12\text{ MHz}\). One **machine cycle = 12 oscillator periods**:
  $$T_{\text{mc}} = \frac{12}{f_{\text{osc}}} \quad (\text{1.085 }\mu\text{s at 11.0592 MHz; 1.000 }\mu\text{s at 12 MHz})$$
- **Core Registers:** `A` (8-bit accumulator), `B` (mul/div), `PC` (16-bit program counter), `DPTR` (16-bit data pointer = `DPH:DPL`), `SP` (8-bit stack pointer, resets to `07H`), `PSW` (CY, AC, F0, RS1, RS0, OV, —, P).
- **Port Functions:**
  - **P0:** Open-drain (requires external 10 kΩ pull-up resistors); multiplexed `AD0–AD7` for external memory.
  - **P1:** Dedicated general-purpose I/O.
  - **P2:** High-order address `A8–A15` during external memory access.
  - **P3:** Dual function (`RXD`, `TXD`, `INT0̅`, `INT1̅`, `T0`, `T1`, `WR̅`, `RD̅`).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 280" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="370" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Intel 8051 Microcontroller — Internal Architecture Block Diagram</text>
  <!-- Main internal bus -->
  <line x1="55" y1="145" x2="685" y2="145" stroke="currentColor" stroke-width="4" opacity="0.6"/>
  <text x="370" y="137" text-anchor="middle" fill="currentColor" font-size="9" font-weight="700">Internal 8-bit Data / Address Bus</text>
  <!-- Top row blocks -->
  <rect x="45" y="45" width="115" height="65" rx="6" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.6"/>
  <text x="102" y="66" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">Interrupt Control</text>
  <text x="102" y="81" text-anchor="middle" fill="currentColor" font-size="8.5">IE, IP Registers</text>
  <text x="102" y="95" text-anchor="middle" fill="currentColor" font-size="8.5">5 Sources / 2 Pri.</text>
  <line x1="102" y1="110" x2="102" y2="145" stroke="currentColor" stroke-width="1.6"/>

  <rect x="180" y="45" width="110" height="65" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="235" y="68" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">4 KB ROM</text>
  <text x="235" y="84" text-anchor="middle" fill="currentColor" font-size="8.5">Program Memory</text>
  <text x="235" y="97" text-anchor="middle" fill="currentColor" font-size="8.5">0000H–0FFFH</text>
  <line x1="235" y1="110" x2="235" y2="145" stroke="currentColor" stroke-width="1.6"/>

  <rect x="310" y="45" width="115" height="65" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="367" y="66" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">CPU + ALU + SFRs</text>
  <text x="367" y="81" text-anchor="middle" fill="currentColor" font-size="8.5">A, B, PSW, SP</text>
  <text x="367" y="95" text-anchor="middle" fill="currentColor" font-size="8.5">PC, DPTR (16-bit)</text>
  <line x1="367" y1="110" x2="367" y2="145" stroke="currentColor" stroke-width="1.8"/>

  <rect x="445" y="45" width="110" height="65" rx="6" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="500" y="68" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700">128 B RAM</text>
  <text x="500" y="84" text-anchor="middle" fill="currentColor" font-size="8.5">Banks 0–3, Bit Area</text>
  <text x="500" y="97" text-anchor="middle" fill="currentColor" font-size="8.5">00H–7FH</text>
  <line x1="500" y1="110" x2="500" y2="145" stroke="currentColor" stroke-width="1.6"/>

  <rect x="575" y="45" width="115" height="65" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="632" y="68" text-anchor="middle" fill="#8b5cf6" font-size="10" font-weight="700">Oscillator &amp; Timing</text>
  <text x="632" y="84" text-anchor="middle" fill="currentColor" font-size="8.5">XTAL1 / XTAL2</text>
  <text x="632" y="97" text-anchor="middle" fill="currentColor" font-size="8.5">12 clk / MC</text>
  <line x1="632" y1="110" x2="632" y2="145" stroke="currentColor" stroke-width="1.6"/>

  <!-- Bottom row blocks -->
  <rect x="45" y="175" width="120" height="62" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="105" y="198" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">Timers / Counters</text>
  <text x="105" y="213" text-anchor="middle" fill="currentColor" font-size="8.5">T0 &amp; T1 (16-bit)</text>
  <text x="105" y="226" text-anchor="middle" fill="currentColor" font-size="8.5">TMOD, TCON</text>
  <line x1="105" y1="145" x2="105" y2="175" stroke="currentColor" stroke-width="1.6"/>

  <rect x="185" y="175" width="115" height="62" rx="6" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.6"/>
  <text x="242" y="198" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">Serial Port (UART)</text>
  <text x="242" y="213" text-anchor="middle" fill="currentColor" font-size="8.5">SBUF, SCON</text>
  <text x="242" y="226" text-anchor="middle" fill="currentColor" font-size="8.5">TXD / RXD (P3.1/0)</text>
  <line x1="242" y1="145" x2="242" y2="175" stroke="currentColor" stroke-width="1.6"/>

  <!-- I/O Ports P0-P3 -->
  <rect x="322" y="175" width="84" height="62" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6"/>
  <text x="364" y="199" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">Port 0</text>
  <text x="364" y="216" text-anchor="middle" fill="currentColor" font-size="8.2">I/O · AD0–AD7</text>
  <line x1="364" y1="145" x2="364" y2="175" stroke="currentColor" stroke-width="1.6"/>

  <rect x="420" y="175" width="80" height="62" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6"/>
  <text x="460" y="199" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">Port 1</text>
  <text x="460" y="216" text-anchor="middle" fill="currentColor" font-size="8.2">Pure I/O</text>
  <line x1="460" y1="145" x2="460" y2="175" stroke="currentColor" stroke-width="1.6"/>

  <rect x="514" y="175" width="84" height="62" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6"/>
  <text x="556" y="199" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">Port 2</text>
  <text x="556" y="216" text-anchor="middle" fill="currentColor" font-size="8.2">I/O · A8–A15</text>
  <line x1="556" y1="145" x2="556" y2="175" stroke="currentColor" stroke-width="1.6"/>

  <rect x="612" y="175" width="84" height="62" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6"/>
  <text x="654" y="199" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">Port 3</text>
  <text x="654" y="216" text-anchor="middle" fill="currentColor" font-size="8.2">Alt. Control</text>
  <line x1="654" y1="145" x2="654" y2="175" stroke="currentColor" stroke-width="1.6"/>

  <text x="370" y="262" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.8">Control signals: ALE · PSEN̅ · EA̅ · RST · External Memory Bus uses P0 (AD0–AD7) + P2 (A8–A15)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Internal block diagram of the Intel 8051 microcontroller showing CPU, on-chip memories, timers, UART, interrupt controller, and four I/O ports.</figcaption></figure>

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">8051 Internal RAM (00H–7FH) &amp; Special Function Registers (80H–FFH)</text>
  <!-- Left column: 00H-7FH -->
  <rect x="70" y="42" width="230" height="58" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="185" y="67" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">General-Purpose Scratchpad RAM</text>
  <text x="185" y="84" text-anchor="middle" fill="currentColor" font-size="9">80 Bytes (30H – 7FH)</text>
  <rect x="70" y="100" width="230" height="44" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
  <text x="185" y="120" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">Bit-Addressable RAM (16 Bytes)</text>
  <text x="185" y="135" text-anchor="middle" fill="currentColor" font-size="9">20H – 2FH (Bit Addr: 00H – 7FH)</text>
  <rect x="70" y="144" width="230" height="58" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="185" y="164" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700">Register Banks 0–3 (32 Bytes)</text>
  <text x="185" y="180" text-anchor="middle" fill="currentColor" font-size="8.6">B0: 00–07H · B1: 08–0FH · B2: 10–17H · B3: 18–1FH</text>
  <text x="185" y="194" text-anchor="middle" fill="currentColor" font-size="8.3">Selected by PSW.4 (RS1) &amp; PSW.3 (RS0)</text>
  <text x="62" y="54" text-anchor="end" fill="currentColor" font-size="9">7FH</text>
  <text x="62" y="103" text-anchor="end" fill="currentColor" font-size="9">30H</text>
  <text x="62" y="145" text-anchor="end" fill="currentColor" font-size="9">20H</text>
  <text x="62" y="200" text-anchor="end" fill="currentColor" font-size="9">00H</text>
  <!-- Right column: SFRs 80H-FFH -->
  <rect x="375" y="42" width="245" height="160" fill="rgba(139,92,246,0.08)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="497" y="61" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700">Key SFRs (80H – FFH, Direct Addr Only)</text>
  <text x="390" y="82" fill="currentColor" font-size="9">F0H: B       · E0H: A (ACC)*</text>
  <text x="390" y="100" fill="currentColor" font-size="9">D0H: PSW*    · B8H: IP*</text>
  <text x="390" y="118" fill="currentColor" font-size="9">B0H: P3*     · A8H: IE*      · A0H: P2*</text>
  <text x="390" y="136" fill="currentColor" font-size="9">99H: SBUF    · 98H: SCON*    · 90H: P1*</text>
  <text x="390" y="154" fill="currentColor" font-size="9">8DH–8AH: TH1, TH0, TL1, TL0</text>
  <text x="390" y="172" fill="currentColor" font-size="9">89H: TMOD    · 88H: TCON*    · 87H: PCON</text>
  <text x="390" y="190" fill="currentColor" font-size="9">83/82H: DPH/L · 81H: SP      · 80H: P0*</text>
  <text x="497" y="216" text-anchor="middle" fill="currentColor" font-size="8.8" opacity="0.8">* Addresses ending in 0H or 8H are bit-addressable.</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.2: Memory map of 8051 internal 128-byte RAM and key Special Function Registers (SFRs).</figcaption></figure>

---

### Module 2: 8051 Assembly Programming, Addressing Modes & Keil C

- **5 Addressing Modes:**
  1. **Immediate:** `MOV A, #55H`
  2. **Register:** `ADD A, R3`
  3. **Direct:** `MOV A, 40H` (accesses internal RAM & SFRs)
  4. **Register Indirect:** `MOV A, @R0` (only `R0`, `R1` for internal RAM; `DPTR` for external `MOVX`)
  5. **Indexed:** `MOVC A, @A+DPTR` (lookup tables in ROM)
- **Instruction Categories:** Data transfer (`MOV`, `MOVC`, `MOVX`, `PUSH`, `POP`, `XCH`), Arithmetic (`ADD`, `ADDC`, `SUBB`, `INC`, `DEC`, `MUL AB`, `DIV AB`, `DA A`), Logical (`ANL`, `ORL`, `XRL`, `CLR`, `CPL`, `RL`, `RLC`, `SWAP`), Branch/Call (`SJMP`, `LJMP`, `AJMP`, `ACALL`, `LCALL`, `RET`, `RETI`, `DJNZ`, `CJNE`), and Single-Bit Boolean (`SETB`, `CLR`, `CPL`, `JB`, `JNB`, `JBC`, `MOV C, bit`).
- **Software Time Delay Calculation:** Sum machine cycles inside nested `DJNZ` loops multiplied by \(T_{\text{mc}}\) (e.g., `DJNZ R2, L1` takes 2 MC per iteration).
- **Keil C Advantages:** Readable structured code, automatic bank/register allocation, `sbit` (`sbit LED = P1^0;`), `interrupt` keyword (`void timer0_isr(void) interrupt 1`), and built-in simulator/peripheral debugger.

---

### Module 3: Timers, Interrupts & RS-232 Serial Communication

#### 3.1 Timer/Counter Programming (`TMOD` & `TCON`)
- **Mode 0:** 13-bit timer.
- **Mode 1:** 16-bit timer (`THx:TLx` counts up to `FFFFH`, overflows to `0000H`, sets `TFx = 1`). Reload value:
  $$\text{TH:TL} = 65536 - \frac{t_{\text{delay}}}{T_{\text{mc}}}$$
- **Mode 2:** 8-bit **auto-reload** (`THx` reloads `TLx` automatically on overflow) — standard for UART baud-rate generation.
- **Mode 3:** Split timer (T0 becomes two 8-bit timers).

#### 3.2 Interrupt Vector Table (8051)
| Interrupt | Flag | Vector Address | Default Priority |
| :--- | :--- | :--- | :--- |
| Reset | `RST` | `0000H` | Highest (Reset) |
| External 0 (`INT0̅`) | `IE0` | `0003H` | 1 |
| Timer 0 (`TF0`) | `TF0` | `000BH` | 2 |
| External 1 (`INT1̅`) | `IE1` | `0013H` | 3 |
| Timer 1 (`TF1`) | `TF1` | `001BH` | 4 |
| Serial (`RI` / `TI`) | `RI` or `TI` | `0023H` | 5 |

#### 3.3 Serial Communication & RS-232 Standard
- **UART Modes:** Mode 1 (8-bit UART, variable baud via Timer 1 Mode 2) is most common. With `SMOD = 0` and \(f_{\text{osc}} = 11.0592\text{ MHz}\):
  $$\text{Baud Rate} = \frac{f_{\text{osc}} / 12}{32 \times (256 - \text{TH1})} \implies \mathbf{9600\text{ baud} \iff \text{TH1} = \text{FDH}\;(-3)}$$
- **Tx/Rx techniques:** (i) Time-delay paced (no flag check, unreliable), (ii) **Polling** (`JNB TI, HERE` / `JNB RI, HERE`), (iii) **Interrupt-driven** (`ES = 1, EA = 1`, non-blocking CPU execution).
- **RS-232 Standard:** Uses inverted bipolar voltage levels for noise immunity: **Logic `1` (Mark): \(-3\text{ V}\) to \(-15\text{ V}\)**; **Logic `0` (Space): \(+3\text{ V}\) to \(+15\text{ V}\)**. Requires a level shifter like **MAX232** (charge-pump ±10 V generator from +5 V).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax605" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">8051 to PC RS-232 Serial Interface via MAX232 Level Converter</text>
  <!-- 8051 -->
  <rect x="45" y="55" width="130" height="90" rx="7" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="110" y="80" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700">8051 MCU</text>
  <text x="110" y="96" text-anchor="middle" fill="currentColor" font-size="8.5">(0–5 V TTL)</text>
  <text x="166" y="114" text-anchor="end" fill="currentColor" font-size="9">TXD (P3.1)</text>
  <text x="166" y="133" text-anchor="end" fill="currentColor" font-size="9">RXD (P3.0)</text>
  <!-- MAX232 -->
  <rect x="275" y="50" width="135" height="100" rx="7" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="342" y="74" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="700">MAX232</text>
  <text x="342" y="89" text-anchor="middle" fill="currentColor" font-size="8.2">Charge Pump (±10 V)</text>
  <text x="285" y="114" fill="currentColor" font-size="8.5">T1IN (11)</text>
  <text x="285" y="133" fill="currentColor" font-size="8.5">R1OUT (12)</text>
  <text x="400" y="114" text-anchor="end" fill="currentColor" font-size="8.5">T1OUT (14)</text>
  <text x="400" y="133" text-anchor="end" fill="currentColor" font-size="8.5">R1IN (13)</text>
  <!-- DB9 -->
  <rect x="508" y="55" width="128" height="90" rx="7" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="572" y="80" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">DB-9 Connector</text>
  <text x="572" y="96" text-anchor="middle" fill="currentColor" font-size="8.5">(RS-232 ±12 V)</text>
  <text x="518" y="114" fill="currentColor" font-size="9">Pin 2 (RXD)</text>
  <text x="518" y="133" fill="currentColor" font-size="9">Pin 3 (TXD)</text>
  <!-- Lines -->
  <line x1="175" y1="110" x2="273" y2="110" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#ax605)"/>
  <line x1="275" y1="129" x2="177" y2="129" stroke="#ef4444" stroke-width="1.8" marker-end="url(#ax605)"/>
  <line x1="410" y1="110" x2="506" y2="110" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#ax605)"/>
  <line x1="508" y1="129" x2="412" y2="129" stroke="#ef4444" stroke-width="1.8" marker-end="url(#ax605)"/>
  <!-- GND -->
  <line x1="110" y1="145" x2="110" y2="164" stroke="currentColor" stroke-width="1.3"/>
  <line x1="342" y1="150" x2="342" y2="164" stroke="currentColor" stroke-width="1.3"/>
  <line x1="572" y1="145" x2="572" y2="164" stroke="currentColor" stroke-width="1.3"/>
  <line x1="110" y1="164" x2="572" y2="164" stroke="currentColor" stroke-width="1.3"/>
  <text x="342" y="177" text-anchor="middle" fill="currentColor" font-size="9">Common GND (DB-9 Pin 5)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Full-duplex RS-232 serial interface linking 8051 TTL pins to a PC DB-9 port through a MAX232 line driver/receiver.</figcaption></figure>

#### Module 3 Worked Numerical — Timer 0 Square Wave & UART Baud Rate
**Problem:** With \(f_{\text{osc}} = 11.0592\text{ MHz}\): (a) compute the Timer 0 Mode 1 reload value to generate a \(1\text{ kHz}\) square wave on `P1.0`; (b) find `TH1` for `9600` baud in Mode 2 (`SMOD = 0`).

**Solution:**
- Machine cycle: \(T_{\text{mc}} = \frac{12}{11.0592 \times 10^6} = 1.08507\;\mu\text{s}\) (\(f_{\text{mc}} = 921.6\text{ kHz}\)).
- **(a) 1 kHz square wave** \(\implies\) half-period \(= 500\;\mu\text{s}\):
  $$\text{Ticks} = \frac{500}{1.08507} \approx 461 \implies \text{Reload} = 65536 - 461 = 65075 = \mathbf{\text{FE33H}}$$
  Load `TH0 = 0FEH`, `TL0 = 33H` (actual freq \(= 999.57\text{ Hz}\)).
- **(b) 9600 baud (Timer 1 Mode 2):**
  $$\text{TH1} = 256 - \frac{921{,}600}{32 \times 9600} = 256 - 3 = 253 = \mathbf{\text{FDH}\;(-3)}$$

---

### Module 4: External Memory Decoding & Peripheral Interfacing

#### 4.1 External EPROM & RAM Interfacing
<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax605e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="360" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">8051 External Memory Interfacing: 8 KB EPROM (2764) &amp; 8 KB RAM (6264)</text>
  <!-- 8051 -->
  <rect x="35" y="48" width="128" height="145" rx="7" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="99" y="72" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">8051</text>
  <text x="155" y="92" text-anchor="end" fill="currentColor" font-size="9">P0 (AD0–AD7)</text>
  <text x="155" y="114" text-anchor="end" fill="currentColor" font-size="9">ALE</text>
  <text x="155" y="138" text-anchor="end" fill="currentColor" font-size="9">P2 (A8–A12)</text>
  <text x="155" y="160" text-anchor="end" fill="#ef4444" font-size="9">PSEN̅</text>
  <text x="155" y="180" text-anchor="end" fill="#10b981" font-size="9">RD̅ / WR̅</text>
  <!-- 74LS373 Latch -->
  <rect x="215" y="68" width="102" height="58" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="266" y="90" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700">74LS373</text>
  <text x="266" y="106" text-anchor="middle" fill="currentColor" font-size="8.5">Address Latch</text>
  <text x="266" y="119" text-anchor="middle" fill="currentColor" font-size="8">A0–A7 out</text>
  <line x1="163" y1="88" x2="213" y2="88" stroke="currentColor" stroke-width="2" marker-end="url(#ax605e)"/>
  <line x1="163" y1="110" x2="213" y2="110" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#ax605e)"/>
  <!-- EPROM 2764 -->
  <rect x="405" y="45" width="132" height="75" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.7"/>
  <text x="471" y="67" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700">2764 EPROM (8 KB)</text>
  <text x="471" y="83" text-anchor="middle" fill="currentColor" font-size="8.5">A0–A12 · D0–D7</text>
  <text x="471" y="100" text-anchor="middle" fill="#ef4444" font-size="8.5">OE̅ ← PSEN̅</text>
  <text x="471" y="113" text-anchor="middle" fill="currentColor" font-size="8">0000H–1FFFH (Code)</text>
  <!-- RAM 6264 -->
  <rect x="405" y="135" width="132" height="75" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.7"/>
  <text x="471" y="157" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">6264 SRAM (8 KB)</text>
  <text x="471" y="173" text-anchor="middle" fill="currentColor" font-size="8.5">A0–A12 · D0–D7</text>
  <text x="471" y="190" text-anchor="middle" fill="#10b981" font-size="8.5">OE̅ ← RD̅ · WE̅ ← WR̅</text>
  <text x="471" y="203" text-anchor="middle" fill="currentColor" font-size="8">0000H–1FFFH (Data)</text>
  <!-- Address & Control lines -->
  <path d="M317,96 L355,96 L355,70 L403,70" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#ax605e)"/>
  <path d="M355,96 L355,155 L403,155" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#ax605e)"/>
  <path d="M163,134 L368,134 L368,84 L403,84" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,2"/>
  <path d="M368,134 L368,169 L403,169" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,2"/>
  <path d="M163,156 L385,156 L385,100 L403,100" fill="none" stroke="#ef4444" stroke-width="1.6"/>
  <line x1="163" y1="176" x2="403" y2="176" stroke="#10b981" stroke-width="1.6"/>
  <!-- Data bus note box -->
  <rect x="565" y="75" width="128" height="90" rx="6" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="629" y="96" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">Separate Spaces</text>
  <text x="629" y="114" text-anchor="middle" fill="currentColor" font-size="8.4">MOVC asserts PSEN̅</text>
  <text x="629" y="129" text-anchor="middle" fill="currentColor" font-size="8.4">MOVX asserts RD̅/WR̅</text>
  <text x="629" y="148" text-anchor="middle" fill="currentColor" font-size="8.2">Both share D0–D7</text>
  <text x="629" y="160" text-anchor="middle" fill="currentColor" font-size="8.2">with zero contention</text>
  <line x1="537" y1="82" x2="563" y2="100" stroke="#3b82f6" stroke-width="1.1" stroke-dasharray="3,2"/>
  <line x1="537" y1="172" x2="563" y2="145" stroke="#10b981" stroke-width="1.1" stroke-dasharray="3,2"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: External memory interfacing of 8051 to 2764 EPROM and 6264 SRAM using a 74LS373 ALE latch and separate PSEN̅ vs. RD̅/WR̅ strobes.</figcaption></figure>

#### 4.2 Peripheral Interfacing Essentials
- **4×4 Matrix Keyboard:** Row-scanning (drive one row `0`, read columns; debounce 10–20 ms in software).
- **7-Segment LED Display:** Time-division multiplexing across 4 digits using transistor drivers & BCD/7-seg lookup table (`MOVC`).
- **16×2 Character LCD (HD44780):** `D0–D7` data bus (or 4-bit nibble mode), `RS` (0 = command, 1 = data), `RW` (0 = write), `EN` (high-to-low strobe). Key commands: `38H` (8-bit, 2-line), `0EH` (display on), `01H` (clear), `80H`/`C0H` (cursor row 1/2).
- **ADC0808:** 8-bit, 8-channel successive-approximation ADC. Select channel via `A,B,C`, latch with `ALE`, pulse `SC` (Start Conversion), poll `EOC`, then assert `OE` to read `D0–D7`. Resolution = \(V_{\text{ref}}/255\) (19.6 mV for 5 V).
- **DAC0808:** 8-bit current-output R-2R ladder DAC paired with an op-amp I-to-V converter (\(V_{\text{out}} = I_{\text{out}} R_f\)). Generates sine/triangular/sawtooth waveforms.
- **Frequency Measurement:** Configure Timer 0 as **Counter** (Mode 1, external pulses on `T0/P3.4`) and Timer 1 as **1-second gate timer**; pulse count in `TH0:TL0` directly equals frequency in Hz!
- **Stepper Motor:** Unipolar 4-phase motor driven through **ULN2003** Darlington array (provides 500 mA/channel + freewheeling flyback diodes). Wave drive / Full-step (`09H, 0CH, 06H, 03H`) / Half-step sequencing.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 700 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax605p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="350" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">8051 Peripheral Interfacing Overview: LCD, ADC0808 &amp; Stepper Motor</text>
  <!-- Center 8051 -->
  <rect x="275" y="48" width="150" height="130" rx="8" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="2"/>
  <text x="350" y="72" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">8051 MCU</text>
  <text x="285" y="96" fill="currentColor" font-size="9">P1.0–P1.7</text>
  <text x="285" y="122" fill="currentColor" font-size="9">P2.0–P2.2</text>
  <text x="285" y="156" fill="currentColor" font-size="9">P0.0–P0.7</text>
  <text x="415" y="96" text-anchor="end" fill="currentColor" font-size="9">P2.4–P2.7</text>
  <text x="415" y="148" text-anchor="end" fill="currentColor" font-size="9">P3.4 (T0)</text>
  <!-- Left Top: 16x2 LCD -->
  <rect x="40" y="44" width="155" height="60" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
  <text x="117" y="68" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">16×2 LCD (HD44780)</text>
  <text x="117" y="84" text-anchor="middle" fill="currentColor" font-size="8.5">D0–D7 ← P1 · RS, RW, EN ← P2</text>
  <line x1="275" y1="92" x2="197" y2="78" stroke="#10b981" stroke-width="1.6" marker-end="url(#ax605p)"/>
  <!-- Left Bottom: ADC0808 -->
  <rect x="40" y="122" width="155" height="62" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="117" y="146" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">ADC0808 (8-ch)</text>
  <text x="117" y="162" text-anchor="middle" fill="currentColor" font-size="8.5">D0–D7 → P0 · SC, EOC, OE</text>
  <text x="117" y="175" text-anchor="middle" fill="currentColor" font-size="8">Analog Vin (0–5 V) → IN0</text>
  <line x1="197" y1="152" x2="273" y2="152" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#ax605p)"/>
  <!-- Right Top: ULN2003 + Stepper -->
  <rect x="500" y="44" width="160" height="70" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="580" y="66" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700">ULN2003 → Stepper</text>
  <text x="580" y="83" text-anchor="middle" fill="currentColor" font-size="8.5">4-Phase Unipolar (12 V)</text>
  <text x="580" y="99" text-anchor="middle" fill="currentColor" font-size="8">Seq: 09H → 0CH → 06H → 03H</text>
  <line x1="425" y1="92" x2="498" y2="82" stroke="#8b5cf6" stroke-width="1.6" marker-end="url(#ax605p)"/>
  <!-- Right Bottom: Frequency Input -->
  <rect x="500" y="130" width="160" height="52" rx="6" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.6"/>
  <text x="580" y="152" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">Freq. Measurement</text>
  <text x="580" y="168" text-anchor="middle" fill="currentColor" font-size="8.5">Unknown pulse → T0 (1 s gate)</text>
  <line x1="498" y1="152" x2="427" y2="148" stroke="#ef4444" stroke-width="1.6" marker-end="url(#ax605p)"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.2: Multi-peripheral interfacing block diagram connecting 8051 ports to a 16×2 LCD, ADC0808, ULN2003 stepper driver, and counter-based frequency input.</figcaption></figure>

---

### Module 5: RISC Microcontrollers & PIC 16F877 Architecture

#### 5.1 PIC 16F877 Harvard RISC Features
- **35 single-word (14-bit) instructions**; almost every instruction executes in **1 instruction cycle = 4 oscillator clocks** (\(T_{cy} = 4/f_{\text{osc}} = 1\;\mu\text{s}\) at 4 MHz).
- **Memories:**
  - **Program Flash Memory:** `8K × 14-bit` (4 pages of 2K words), 8-level hardware stack (separate from RAM).
  - **Data RAM (File Registers):** **368 bytes** organized in **4 Banks (Bank 0–3)** selected by `RP1:RP0` bits in `STATUS`. `FSR` + `INDF` support indirect addressing.
  - **Data EEPROM:** **256 bytes** non-volatile byte-writable storage accessed via `EEADR`, `EEDATA`, `EECON1`, `EECON2` (special unlock sequence `55H` then `AAH` before setting `WR = 1`).
- **Oscillator Options:** `LP` (low-power crystal), `XT` (crystal up to 4 MHz), `HS` (high-speed crystal 4–20 MHz), `RC` (external RC), and internal RC (on newer variants).
- **Reset Conditions:** Power-On Reset (POR), `MCLR̅` external reset, Brown-Out Reset (BOR), Watchdog Timer (WDT) timeout.
- **Timers:** `TMR0` (8-bit + prescaler), `TMR1` (16-bit), `TMR2` (8-bit + period reg `PR2` for PWM/CCP).
- **Single Interrupt Vector:** All enabled interrupts jump to **`0004H`** (software polls `INTCON`, `PIR1`, `PIR2` flags to identify the source).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 700 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax605r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="350" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">PIC 16F877 Harvard RISC Architecture (Dual-Bus Pipelined Core)</text>
  <!-- Program side (left) -->
  <rect x="40" y="48" width="155" height="65" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="117" y="72" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">8K × 14-bit Flash</text>
  <text x="117" y="88" text-anchor="middle" fill="currentColor" font-size="8.5">Program Memory</text>
  <text x="117" y="101" text-anchor="middle" fill="currentColor" font-size="8">Reset: 0000H · ISR: 0004H</text>
  <rect x="40" y="130" width="155" height="48" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="117" y="151" text-anchor="middle" fill="#8b5cf6" font-size="9.5" font-weight="700">13-bit PC + 8-Level Stack</text>
  <text x="117" y="166" text-anchor="middle" fill="currentColor" font-size="8">Hardware LIFO</text>
  <line x1="117" y1="130" x2="117" y2="115" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax605r)"/>
  <!-- 14-bit bus arrow -->
  <line x1="195" y1="80" x2="275" y2="80" stroke="#3b82f6" stroke-width="2.4" marker-end="url(#ax605r)"/>
  <text x="235" y="72" text-anchor="middle" fill="#3b82f6" font-size="8.5" font-weight="700">14-bit Bus</text>
  <!-- Center ALU / W -->
  <rect x="278" y="48" width="144" height="130" rx="8" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/>
  <text x="350" y="72" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">RISC Core</text>
  <rect x="295" y="84" width="110" height="30" rx="4" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="350" y="103" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">W Register (8-bit)</text>
  <rect x="295" y="124" width="110" height="36" rx="4" fill="rgba(239,68,68,0.15)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="350" y="140" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">8-bit ALU + STATUS</text>
  <text x="350" y="153" text-anchor="middle" fill="currentColor" font-size="8">1 instr / 4 Tosc</text>
  <!-- 8-bit bus arrow -->
  <line x1="422" y1="112" x2="500" y2="112" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#ax605r)"/>
  <text x="461" y="104" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-weight="700">8-bit Data</text>
  <!-- Data side (right) -->
  <rect x="502" y="48" width="158" height="65" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.7"/>
  <text x="581" y="70" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700">368 B Data RAM (Banks 0–3)</text>
  <text x="581" y="86" text-anchor="middle" fill="currentColor" font-size="8.5">FSR / INDF Indirect</text>
  <text x="581" y="100" text-anchor="middle" fill="currentColor" font-size="8">Ports A–E · SFRs</text>
  <rect x="502" y="130" width="158" height="48" rx="6" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="581" y="150" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">256 B Data EEPROM</text>
  <text x="581" y="165" text-anchor="middle" fill="currentColor" font-size="8">TMR0/1/2 · 10-bit ADC · CCP</text>
  <text x="350" y="203" text-anchor="middle" fill="currentColor" font-size="9.2" opacity="0.8">Separate 14-bit instruction &amp; 8-bit data buses allow overlapped fetch/execute (2-stage pipeline).</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: PIC 16F877 Harvard RISC architecture emphasizing separate 14-bit program and 8-bit data buses, W register, banked file registers, and internal data EEPROM.</figcaption></figure>

#### Sample PIC 16F877 Assembly — Internal Data EEPROM Read Sequence
```asm
; Read byte from internal EEPROM address 0x10 into W
        BSF     STATUS, RP1     ; Select Bank 2
        BCF     STATUS, RP0
        MOVLW   0x10
        MOVWF   EEADR           ; Load target EEPROM address
        BSF     STATUS, RP0     ; Select Bank 3
        BCF     EECON1, EEPGD   ; Point to Data EEPROM (not Flash)
        BSF     EECON1, RD      ; Start read cycle
        BCF     STATUS, RP0     ; Back to Bank 2
        MOVF    EEDATA, W       ; W now holds stored EEPROM byte
```

---

### Practice Problems

1. What is the machine-cycle duration of an 8051 clocked at `12 MHz` vs `11.0592 MHz`?
   *Ans: `1.000 µs` (12 MHz); `1.085 µs` (11.0592 MHz).*
2. Find the `TH0:TL0` Mode 1 reload value for a `50 ms` timer delay using a `12 MHz` crystal on 8051.
   *Ans: `65536 - 50000 = 15536 = 3CB0H`.*
3. What `TH1` value configures UART Mode 1 for `4800` baud (`SMOD = 0`, `11.0592 MHz`)?
   *Ans: `256 - 921600 / (32 × 4800) = 250 = FAH`.*
4. How many address lines are needed to interface a `16 KB` EPROM (`27128`) and an `8 KB` RAM (`6264`)?
   *Ans: 14 lines (`A0–A13`) for 16 KB; 13 lines (`A0–A12`) for 8 KB.*
5. A PIC 16F877 uses a `4 MHz` crystal (`Tcy = 1 µs`) with `TMR0` prescaler `1:256`. Find the approximate delay if `TMR0` is loaded with `61`.
   *Ans: `(256 - 61) × 256 × 1 µs = 49.92 ms`.*
