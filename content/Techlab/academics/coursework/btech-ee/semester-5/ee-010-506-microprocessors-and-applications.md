---
title: "EE 010 506 — Microprocessors and Applications"
linkTitle: "Microprocessors and Applications"
weight: 60
description: "MGU B.Tech EE (2010 Scheme) · Semester 5 · EE 010 506 — Microprocessors and Applications (4 credits)."
tags: ["B.Tech EE", "Semester 5", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 506`
- **Semester:** Semester 5
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 38–39)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To provide in-depth knowledge about 8085 microprocessor architecture, programming and interfacing.
- To introduce the 16-bit microprocessor 8086.

## Official MGU Syllabus

### Module 1 — (10 hours)

Evolution of Processors – single chip microcomputer – Intel 8085 Microprocessor – signals architecture of 8085 – ALU – register organization – timing and control unit – microprocessor operations – instruction cycle – fetch, decode and execute operation – T-state, machine cycle and instruction cycle – timing diagram of opcode fetch, memory read, I/O read, memory write and I/O write cycles – wait state

### Module 2 — ( 13 hours)

Instruction set of 8085: Classification of instructions – different addressing modes – writing assembly language programs – typical examples like 8 bit and 16 bit arithmetic operations, finding the sum of a data array, finding the largest and smallest number in a data array, arranging a data array in ascending and descending order, finding square from look-up table.

### Module 3 — (11 hours)

Stack and Subroutines: Stack pointer – stack operations – call-return sequence – examples - Counters and time delays
Interrupts of 8085: Software and hardware interrupts- restart instructions – interrupt structure of 8085 – interrupt procedure- vectored and non-vectored interrupts – SIM and RIM instructions

### Module 4 — ( 12 hours)

Interfacing: Memory interfacing - ROM and RAM – interfacing I/O devices – address space partitioning – memory mapped I/O and I/O mapped I/O schemes – interfacing I/Os using decoders –programmable peripheral devices –8255 block diagram, programming simple input and output ports- DMA controller 8257-– interfacing of 8279 keyboard /display controller- 8275 CRT controller

### Module 5 — (14 hours)

Intel 8086: Logical Pin diagram –Internal Architecture- pipelining- registers and flags - Operating modes: Minimum mode and Maximum mode.
Physical address generation – memory segmentation –even and odd memory banks.
Addressing modes- instruction set classification – writing simple programs : arithmetic operations.

## Text Books

1. Ramesh Gaonkar, Microprocessor Architecture, Programming and Applications with 8085, Penram Intl.
2. A.K. Ray and K.M. Burchand , Advanced Microprocessors and Peripherals , TMH

## References

1. B.Ram, Fundamentals of Microprocessors and Microcomputers, Dhanpat Rai and Sons
2. A.Nagoor Kani , Microprocessor(8085) and its Applications , RBA Publications
3. Douglas V. Hall, Microprocessors and Digital Systems, McGraw Hill
4. A.P Mathur, Introduction to Microprocessors, TMH
5. Douglas V. Hall , Microprocessors and Interfacing: Programming and Hardware, TMH
6. A. Nagoor Kani , Microprocessor 8086 Programming and Interfacing, RBA Publications

---

## Detailed Lecture Notes & Worked Problems

### Module 1 Notes — Evolution, Intel 8085 Architecture & Timing Diagrams

- **Processor Evolution:** 4-bit (4004, 1971) → 8-bit (8008, 8080, **8085**) → 16-bit (**8086**, 80286) → 32-bit (80386, Pentium) → 64-bit multicore. A **single-chip microcomputer (microcontroller)** integrates CPU, RAM, ROM, timers, and I/O ports on one IC (e.g., 8051).
- **Intel 8085 Key Specs:** 8-bit data bus, 16-bit address bus (64 KB memory), 40-pin DIP, single +5 V supply, internal clock ÷2 (6.144 MHz crystal → 3.072 MHz operating frequency, 1 T-state = 325.5 ns).
- **Multiplexed Bus (`AD0–AD7`):** Lower address byte (`A0–A7`) is multiplexed with data (`D0–D7`); the **ALE (Address Latch Enable)** pulse in T1 latches `A0–A7` into an external 74LS373 latch.
- **Flag Register (8-bit):** `| S | Z | × | AC | × | P | × | CY |` (Sign, Zero, Auxiliary Carry, Parity, Carry).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr506a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Intel 8085 Internal Architecture Block Diagram</text>
  <!-- Top control blocks -->
  <rect x="40" y="34" width="130" height="32" rx="4" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="105" y="54" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">Interrupt Control</text>
  <rect x="200" y="34" width="130" height="32" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.4"/>
  <text x="265" y="54" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">Serial I/O (SID/SOD)</text>
  <!-- 8-bit Internal Data Bus -->
  <rect x="40" y="80" width="600" height="16" rx="3" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="340" y="92" text-anchor="middle" font-size="10" font-weight="600" fill="#3b82f6">8-Bit Internal Data Bus</text>
  <!-- Connections from top -->
  <line x1="105" y1="66" x2="105" y2="80" stroke="currentColor" stroke-width="1.3"/>
  <line x1="265" y1="66" x2="265" y2="80" stroke="currentColor" stroke-width="1.3"/>
  <!-- Left: Accumulator, Temp, Flags, ALU -->
  <rect x="40" y="114" width="66" height="28" rx="4" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="73" y="132" text-anchor="middle" font-size="9.5" fill="currentColor">Acc (A)</text>
  <rect x="116" y="114" width="62" height="28" rx="4" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="1.2"/>
  <text x="147" y="132" text-anchor="middle" font-size="9.5" fill="currentColor">Temp</text>
  <rect x="188" y="114" width="58" height="28" rx="4" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.3"/>
  <text x="217" y="132" text-anchor="middle" font-size="9.5" fill="currentColor">Flags</text>
  <polygon points="56,158 100,158 112,174 124,158 168,158 142,202 82,202" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="112" y="187" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">ALU</text>
  <line x1="73" y1="96" x2="73" y2="114" stroke="currentColor" stroke-width="1.2"/>
  <line x1="147" y1="96" x2="147" y2="114" stroke="currentColor" stroke-width="1.2"/>
  <line x1="217" y1="96" x2="217" y2="114" stroke="currentColor" stroke-width="1.2"/>
  <line x1="73" y1="142" x2="73" y2="158" stroke="currentColor" stroke-width="1.2"/>
  <line x1="147" y1="142" x2="147" y2="158" stroke="currentColor" stroke-width="1.2"/>
  <line x1="168" y1="178" x2="217" y2="178" stroke="#ef4444" stroke-width="1.2"/>
  <line x1="217" y1="178" x2="217" y2="142" stroke="#ef4444" stroke-width="1.2" marker-end="url(#arr506a)"/>
  <!-- Center: IR, Decoder, Timing & Control -->
  <rect x="266" y="114" width="110" height="28" rx="4" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.3"/>
  <text x="321" y="132" text-anchor="middle" font-size="9.5" fill="currentColor">Instr. Reg (IR)</text>
  <rect x="266" y="156" width="110" height="38" rx="4" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="321" y="173" text-anchor="middle" font-size="9.5" font-weight="600" fill="currentColor">Instr. Decoder &amp;</text>
  <text x="321" y="186" text-anchor="middle" font-size="9.5" font-weight="600" fill="currentColor">Timing &amp; Control</text>
  <line x1="321" y1="96" x2="321" y2="114" stroke="currentColor" stroke-width="1.2"/>
  <line x1="321" y1="142" x2="321" y2="156" stroke="currentColor" stroke-width="1.2"/>
  <text x="321" y="216" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.8">CLK, RD, WR, ALE, IO/M, S₀, S₁, READY, HOLD, HLDA</text>
  <!-- Right: Register Array -->
  <rect x="404" y="114" width="236" height="84" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/>
  <text x="522" y="130" text-anchor="middle" font-size="10" font-weight="600" fill="#10b981">Register Array</text>
  <text x="522" y="146" text-anchor="middle" font-size="9.5" fill="currentColor">B (8)  |  C (8)     ·     D (8)  |  E (8)</text>
  <text x="522" y="162" text-anchor="middle" font-size="9.5" fill="currentColor">H (8)  |  L (8)     ·     W / Z (temp)</text>
  <text x="522" y="180" text-anchor="middle" font-size="9.5" font-weight="600" fill="currentColor">SP (16-bit)    |    PC (16-bit)</text>
  <line x1="522" y1="96" x2="522" y2="114" stroke="currentColor" stroke-width="1.2"/>
  <!-- External Address / Data buffers -->
  <rect x="404" y="212" width="110" height="24" rx="4" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="459" y="228" text-anchor="middle" font-size="9.5" fill="currentColor">A₈–A₁₅ (Addr)</text>
  <rect x="530" y="212" width="110" height="24" rx="4" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="585" y="228" text-anchor="middle" font-size="9.5" fill="currentColor">AD₀–AD₇ (Mux)</text>
  <line x1="459" y1="198" x2="459" y2="212" stroke="currentColor" stroke-width="1.3"/>
  <line x1="585" y1="198" x2="585" y2="212" stroke="currentColor" stroke-width="1.3"/>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Intel 8085 internal architecture block diagram showing ALU, register array, timing/control unit, and multiplexed bus interface.</figcaption>
</figure>

#### Machine Cycles, T-States & Timing Diagrams

- **T-state:** One clock period (\(1/f_{\text{clk}}\)). **Machine Cycle:** Basic bus transfer (3 to 6 T-states). **Instruction Cycle:** Total time to fetch, decode, and execute an instruction (1 to 5 machine cycles).
- **Status Signals (`IO/\(\overline{\text{M}}\)`, `S1`, `S0`):**

| Machine Cycle | `IO/\(\overline{\text{M}}\)` | `S1` | `S0` | Control Strobe | T-States |
|---|---|---|---|---|---|
| **Opcode Fetch (OF)** | `0` | `1` | `1` | \(\overline{\text{RD}} = 0\) | 4T (or 6T) |
| **Memory Read (MR)** | `0` | `1` | `0` | \(\overline{\text{RD}} = 0\) | 3T |
| **Memory Write (MW)** | `0` | `0` | `1` | \(\overline{\text{WR}} = 0\) | 3T |
| **I/O Read (IOR)** | `1` | `1` | `0` | \(\overline{\text{RD}} = 0\) | 3T |
| **I/O Write (IOW)** | `1` | `0` | `1` | \(\overline{\text{WR}} = 0\) | 3T |

- **Wait State:** If a slow peripheral pulls **`READY` LOW** during T2, the 8085 inserts one or more idle **\(T_{\text{WAIT}}\)** states until `READY` goes HIGH again.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Vertical T-state guides -->
  <g stroke="currentColor" stroke-width="0.6" stroke-dasharray="3,3" opacity="0.35">
    <line x1="110" y1="30" x2="110" y2="210"/>
    <line x1="185" y1="30" x2="185" y2="210"/>
    <line x1="260" y1="30" x2="260" y2="210"/>
    <line x1="335" y1="30" x2="335" y2="210"/>
    <line x1="410" y1="30" x2="410" y2="210"/>
    <line x1="485" y1="30" x2="485" y2="210"/>
    <line x1="560" y1="30" x2="560" y2="210"/>
    <line x1="635" y1="30" x2="635" y2="210"/>
  </g>
  <!-- Cycle banners -->
  <text x="260" y="18" text-anchor="middle" font-size="11.5" font-weight="600" fill="#3b82f6">Opcode Fetch (4 T-States)</text>
  <text x="522" y="18" text-anchor="middle" font-size="11.5" font-weight="600" fill="#10b981">Memory Read (3 T-States)</text>
  <g font-size="10" text-anchor="middle" fill="currentColor" opacity="0.8">
    <text x="147" y="34">T₁</text><text x="222" y="34">T₂</text><text x="297" y="34">T₃</text><text x="372" y="34">T₄</text>
    <text x="447" y="34">T₁</text><text x="522" y="34">T₂</text><text x="597" y="34">T₃</text>
  </g>
  <!-- Row labels -->
  <g font-size="10" font-weight="600" fill="currentColor" text-anchor="end">
    <text x="98" y="60">CLK</text>
    <text x="98" y="92">A₈–A₁₅</text>
    <text x="98" y="126">AD₀–AD₇</text>
    <text x="98" y="158">ALE</text>
    <text x="98" y="190">RD̅</text>
  </g>
  <!-- CLK -->
  <polyline points="110,64 110,46 147,46 147,64 185,64 185,46 222,46 222,64 260,64 260,46 297,46 297,64 335,64 335,46 372,46 372,64 410,64 410,46 447,46 447,64 485,64 485,46 522,46 522,64 560,64 560,46 597,46 597,64 635,64" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <!-- A8-A15 -->
  <polygon points="110,89 120,79 400,79 410,89 400,99 120,99" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="260" y="93" text-anchor="middle" font-size="9.5" fill="#3b82f6">PC High Byte (PCH)</text>
  <polygon points="410,89 420,79 625,79 635,89 625,99 420,99" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.3"/>
  <text x="522" y="93" text-anchor="middle" font-size="9.5" fill="#10b981">High Addr Byte</text>
  <!-- AD0-AD7 -->
  <polygon points="110,122 118,112 177,112 185,122 177,132 118,132" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="147" y="126" text-anchor="middle" font-size="9" fill="#f59e0b">PCL</text>
  <polygon points="200,122 208,112 315,112 323,122 315,132 208,132" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.3"/>
  <text x="262" y="126" text-anchor="middle" font-size="9" fill="#8b5cf6">Opcode</text>
  <polygon points="410,122 418,112 477,112 485,122 477,132 418,132" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="447" y="126" text-anchor="middle" font-size="9" fill="#f59e0b">Low Addr</text>
  <polygon points="500,122 508,112 615,112 623,122 615,132 508,132" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.3"/>
  <text x="562" y="126" text-anchor="middle" font-size="9" fill="#10b981">Data Byte</text>
  <!-- ALE -->
  <polyline points="110,164 114,146 162,146 166,164 410,164 414,146 462,146 466,164 635,164" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
  <!-- RDbar (active low) -->
  <polyline points="110,178 195,178 200,196 315,196 320,178 495,178 500,196 615,196 620,178 635,178" fill="none" stroke="#ef4444" stroke-width="1.8"/>
  <text x="372" y="213" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">Decode in T₄</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.2: Intel 8085 timing diagram for Opcode Fetch (4T, IO/M=0, S₁=1, S₀=1) followed by Memory Read (3T, IO/M=0, S₁=1, S₀=0).</figcaption>
</figure>

---

### Module 2 Notes — 8085 Instruction Set & Assembly Language Programs

- **5 Functional Groups:** Data Transfer (`MOV`, `MVI`, `LXI`, `LDA`, `STA`, `LHLD`), Arithmetic (`ADD`, `SUB`, `INR`, `DCR`, `DAD`, `DAA`), Logical (`ANA`, `ORA`, `XRA`, `CMP`, `RLC`, `RAR`), Branching (`JMP`, `JC/JNZ`, `CALL`, `RET`, `RST`), Stack/I/O/Control (`PUSH`, `POP`, `IN`, `OUT`, `SIM`, `RIM`, `HLT`).
- **5 Addressing Modes:** Immediate (`MVI A, 35H`), Register (`MOV B, C`), Direct (`LDA 2500H`), Register Indirect (`MOV A, M` via HL), Implicit (`CMA`, `RLC`).

#### Core Assembly Language Programs (8085)

**1. 16-bit Addition (`2000H–2001H` + `2002H–2003H` → `2004H–2005H`):**
```asm
LHLD 2000H      ; Load first 16-bit number into HL
XCHG            ; Move it to DE
LHLD 2002H      ; Load second 16-bit number into HL
DAD D           ; HL <- HL + DE (updates CY flag)
SHLD 2004H      ; Store 16-bit sum
HLT
```

**2. Sum of an 8-bit Data Array (count at `2100H`, data from `2101H`, store sum/carry at `2200H–2201H`):**
```asm
LXI H, 2100H    ; HL points to array length
MOV C, M        ; C <- count
XRA A           ; A <- 00H (sum low)
MOV B, A        ; B <- 00H (carry high)
LOOP: INX H
ADD M           ; A <- A + element
JNC SKIP
INR B           ; Increment carry byte if CY = 1
SKIP: DCR C
JNZ LOOP
STA 2200H       ; Store sum low byte
MOV A, B
STA 2201H       ; Store carry byte
HLT
```

**3. Largest Number in an Array (count at `2100H`, max stored at `2200H`; replace `JNC` with `JC` for Smallest!):**
```asm
LXI H, 2100H
MOV C, M        ; Count
INX H
MOV A, M        ; Assume first element is max
DCR C
NEXT: INX H
CMP M           ; Compare A with M (sets CY if A < M)
JNC NO_UPD      ; If A >= M, keep A
MOV A, M        ; Else update max
NO_UPD: DCR C
JNZ NEXT
STA 2200H
HLT
```

**4. Sort Array in Ascending Order (Bubble Sort, count at `2100H`; change `JC` to `JNC` for Descending):**
```asm
LXI H, 2100H
MOV B, M        ; Outer loop count
DCR B
OUTER: LXI H, 2100H
MOV C, M
DCR C           ; Inner loop count
INX H
INNER: MOV A, M
INX H
CMP M           ; Compare current with next
JC NO_SWAP      ; If A < next, already ascending
JZ NO_SWAP
MOV D, M        ; Swap M and (HL-1)
MOV M, A
DCX H
MOV M, D
INX H
NO_SWAP: DCR C
JNZ INNER
DCR B
JNZ OUTER
HLT
```

**5. Square of a Number (`00H–09H`) via Look-Up Table (table at `2500H`, input at `2400H`, output at `2401H`):**
```asm
LDA 2400H       ; Load input index (0–9)
LXI H, 2500H    ; Base address of LUT: {00,01,04,09,16,25,36,49,64,81}
MOV L, A        ; Offset into low byte (page-aligned at 2500H)
MOV A, M        ; Read square directly
STA 2401H
HLT
```

---

### Module 3 Notes — Stack, Subroutines, Delays & 8085 Interrupts

- **Stack (LIFO):** `SP` points to the top of stack; **`PUSH`** decrements `SP` by 2 and stores register pair; **`POP`** reads and increments `SP` by 2. `CALL addr` pushes the return `PC` onto the stack and jumps; `RET` pops `PC`.
- **Hardware & Software Interrupts:**

| Interrupt | Type | Vector Address | Maskable? | Triggering | Priority |
|---|---|---|---|---|---|
| **`TRAP`** | Hardware | `0024H` | No (NMI) | Edge + Level | 1 (Highest) |
| **`RST 7.5`** | Hardware | `003CH` | Yes | Rising Edge | 2 |
| **`RST 6.5`** | Hardware | `0034H` | Yes | High Level | 3 |
| **`RST 5.5`** | Hardware | `002CH` | Yes | High Level | 4 |
| **`INTR`** | Hardware | External (non-vectored) | Yes | High Level | 5 (Lowest) |
| **`RST 0–7`** | Software | `n × 0008H` | — | Instruction | — |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- SIM Format -->
  <text x="340" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="#3b82f6">SIM Instruction — Accumulator Bit Format (Set Interrupt Mask &amp; Serial Out)</text>
  <g transform="translate(80,30)">
    <g stroke="#3b82f6" stroke-width="1.3" fill="rgba(59,130,246,0.10)">
      <rect x="0" y="0" width="65" height="32"/><rect x="65" y="0" width="65" height="32"/>
      <rect x="130" y="0" width="65" height="32"/><rect x="195" y="0" width="65" height="32"/>
      <rect x="260" y="0" width="65" height="32"/><rect x="325" y="0" width="65" height="32"/>
      <rect x="390" y="0" width="65" height="32"/><rect x="455" y="0" width="65" height="32"/>
    </g>
    <g font-size="9.5" text-anchor="middle" font-weight="600" fill="currentColor">
      <text x="32" y="20">SOD</text><text x="97" y="20">SDE</text><text x="162" y="20">×</text><text x="227" y="20">R7.5</text>
      <text x="292" y="20">MSE</text><text x="357" y="20">M7.5</text><text x="422" y="20">M6.5</text><text x="487" y="20">M5.5</text>
    </g>
    <g font-size="8.5" text-anchor="middle" fill="currentColor" opacity="0.7">
      <text x="32" y="45">D₇</text><text x="97" y="45">D₆</text><text x="162" y="45">D₅</text><text x="227" y="45">D₄</text>
      <text x="292" y="45">D₃</text><text x="357" y="45">D₂</text><text x="422" y="45">D₁</text><text x="487" y="45">D₀</text>
    </g>
  </g>
  <!-- RIM Format -->
  <text x="340" y="106" text-anchor="middle" font-size="12" font-weight="600" fill="#10b981">RIM Instruction — Accumulator Bit Format (Read Interrupt Mask &amp; Serial In)</text>
  <g transform="translate(80,116)">
    <g stroke="#10b981" stroke-width="1.3" fill="rgba(16,185,129,0.10)">
      <rect x="0" y="0" width="65" height="32"/><rect x="65" y="0" width="65" height="32"/>
      <rect x="130" y="0" width="65" height="32"/><rect x="195" y="0" width="65" height="32"/>
      <rect x="260" y="0" width="65" height="32"/><rect x="325" y="0" width="65" height="32"/>
      <rect x="390" y="0" width="65" height="32"/><rect x="455" y="0" width="65" height="32"/>
    </g>
    <g font-size="9.5" text-anchor="middle" font-weight="600" fill="currentColor">
      <text x="32" y="20">SID</text><text x="97" y="20">I7.5</text><text x="162" y="20">I6.5</text><text x="227" y="20">I5.5</text>
      <text x="292" y="20">IE</text><text x="357" y="20">M7.5</text><text x="422" y="20">M6.5</text><text x="487" y="20">M5.5</text>
    </g>
    <g font-size="8.5" text-anchor="middle" fill="currentColor" opacity="0.7">
      <text x="32" y="45">D₇</text><text x="97" y="45">D₆</text><text x="162" y="45">D₅</text><text x="227" y="45">D₄</text>
      <text x="292" y="45">D₃</text><text x="357" y="45">D₂</text><text x="422" y="45">D₁</text><text x="487" y="45">D₀</text>
    </g>
  </g>
  <text x="340" y="177" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">Mᵢ = 1 masks interrupt; Mᵢ = 0 enables interrupt (requires MSE = 1 in SIM).</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Exact 8-bit accumulator bit layouts for Intel 8085 SIM and RIM instructions.</figcaption>
</figure>

#### Worked Problem 3.1 — Exact 8085 Time Delay Calculation

**Problem:** Compute the delay count `N` for a register-pair loop at \(f_{\text{clk}} = 2\text{ MHz}\) (\(T = 0.5\text{ }\mu\text{s}\)) to produce a **50 ms** delay:
```asm
LXI B, N        ; 10 T
LOOP: DCX B     ; 6 T
MOV A, C        ; 4 T
ORA B           ; 4 T
JNZ LOOP        ; 10 T (taken) / 7 T (last)
```

- **Loop T-states:** \(T_{\text{loop}} = 6 + 4 + 4 + 10 = 24\text{ T}\) per iteration.
- **Total delay:** \(T_d \approx (10 + 24N - 3) \times 0.5\text{ }\mu\text{s} = 0.05\text{ s}\).
- \(24N + 7 = 100{,}000 \implies N = \frac{99{,}993}{24} \approx \mathbf{4166} = \mathbf{1046\text{H}}\).

---

### Module 4 Notes — Memory, I/O Interfacing & Peripheral Controllers

| Feature | Memory-Mapped I/O | I/O-Mapped I/O (Isolated I/O) |
|---|---|---|
| Address width | 16-bit (`0000H–FFFFH`) | 8-bit (`00H–FFH`, 256 ports) |
| Control signals | \(\overline{\text{MEMR}},\; \overline{\text{MEMW}}\) | \(\overline{\text{IOR}},\; \overline{\text{IOW}}\) |
| Instructions | All memory instructions (`MOV`, `LDA`, `ADD M`) | Only `IN` and `OUT` |
| Decoding hardware | More complex (16 lines) | Simpler (8 lines) |
| Memory space | Shared (reduces RAM/ROM space) | Separate full 64 KB memory |

- **8255A Programmable Peripheral Interface (PPI):** 24 programmable I/O pins split into **Port A (8-bit)**, **Port B (8-bit)**, **Port C Upper (4-bit)**, and **Port C Lower (4-bit)**; grouped as Group A and Group B. Modes: **Mode 0** (simple I/O), **Mode 1** (strobed/handshaking I/O), **Mode 2** (bidirectional Port A).
  - Control word (I/O Mode, `D7=1`): `| 1 | ModeA(2) | PA | PCU | ModeB | PB | PCL |` (`1` = Input, `0` = Output).
- **8257 DMA Controller:** 4-channel controller enabling high-speed direct memory–peripheral transfers via `HOLD`/`HLDA` bus takeover without CPU intervention.
- **8279 Keyboard/Display Controller:** Offloads matrix keyboard scanning (debounce, 2-key lockout / N-key rollover, 8-byte FIFO) and multiplexed 7-segment display refreshing (16×8 display RAM).
- **8275 CRT Controller:** Interfaces CPU with raster-scan CRT displays using row buffers, character attribute logic, and DMA transfers.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: 74LS138 Decoder to Memory -->
  <text x="160" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">74LS138 Decoder Memory Interfacing</text>
  <rect x="42" y="42" width="84" height="122" rx="5" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="84" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#f59e0b">74LS138</text>
  <text x="84" y="80" text-anchor="middle" font-size="9" fill="currentColor">3-to-8</text>
  <text x="84" y="94" text-anchor="middle" font-size="9" fill="currentColor">Decoder</text>
  <text x="48" y="122" font-size="8.5" fill="currentColor">A₁₅,A₁₄,A₁₃</text>
  <text x="48" y="148" font-size="8.5" fill="currentColor">IO/M̅=0</text>
  <!-- Outputs to ROM/RAM -->
  <line x1="126" y1="68" x2="178" y2="68" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="150" y="62" text-anchor="middle" font-size="8.5" fill="#3b82f6">Y₀ (CS̅)</text>
  <rect x="178" y="42" width="110" height="52" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="233" y="64" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">8 KB EPROM</text>
  <text x="233" y="80" text-anchor="middle" font-size="8.5" fill="#3b82f6">0000H–1FFFH</text>
  <line x1="126" y1="138" x2="178" y2="138" stroke="#10b981" stroke-width="1.5"/>
  <text x="150" y="132" text-anchor="middle" font-size="8.5" fill="#10b981">Y₁ (CS̅)</text>
  <rect x="178" y="112" width="110" height="52" rx="5" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
  <text x="233" y="134" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">8 KB RAM</text>
  <text x="233" y="150" text-anchor="middle" font-size="8.5" fill="#10b981">2000H–3FFFH</text>
  <text x="160" y="186" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">A₀–A₁₂ connect to both chips (2¹³ = 8 KB each)</text>
  <!-- Divider -->
  <line x1="316" y1="15" x2="316" y2="195" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- Right: 8255A Block Diagram -->
  <text x="500" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">8255A PPI Internal Block Diagram</text>
  <rect x="342" y="42" width="314" height="128" rx="6" fill="rgba(139,92,246,0.08)" stroke="#8b5cf6" stroke-width="1.6"/>
  <rect x="358" y="58" width="84" height="44" rx="4" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="400" y="77" text-anchor="middle" font-size="9" font-weight="600" fill="currentColor">Data Bus</text>
  <text x="400" y="90" text-anchor="middle" font-size="8.5" fill="currentColor">Buffer D₀–D₇</text>
  <rect x="358" y="114" width="84" height="44" rx="4" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.3"/>
  <text x="400" y="133" text-anchor="middle" font-size="9" font-weight="600" fill="currentColor">R/W Control</text>
  <text x="400" y="146" text-anchor="middle" font-size="8.5" fill="currentColor">RD,WR,CS,A₁,A₀</text>
  <!-- Ports -->
  <rect x="522" y="52" width="118" height="28" rx="4" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.3"/>
  <text x="581" y="70" text-anchor="middle" font-size="9.5" font-weight="600" fill="currentColor">Port A (PA₀–PA₇)</text>
  <rect x="522" y="90" width="118" height="28" rx="4" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="581" y="108" text-anchor="middle" font-size="9.5" font-weight="600" fill="currentColor">Port C (PC₀–PC₇)</text>
  <rect x="522" y="128" width="118" height="28" rx="4" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.3"/>
  <text x="581" y="146" text-anchor="middle" font-size="9.5" font-weight="600" fill="currentColor">Port B (PB₀–PB₇)</text>
  <!-- Internal bus line -->
  <line x1="442" y1="80" x2="500" y2="80" stroke="currentColor" stroke-width="1.4"/>
  <line x1="442" y1="136" x2="500" y2="136" stroke="currentColor" stroke-width="1.4"/>
  <line x1="500" y1="66" x2="500" y2="142" stroke="#8b5cf6" stroke-width="1.8"/>
  <line x1="500" y1="66" x2="522" y2="66" stroke="currentColor" stroke-width="1.3"/>
  <line x1="500" y1="104" x2="522" y2="104" stroke="currentColor" stroke-width="1.3"/>
  <line x1="500" y1="142" x2="522" y2="142" stroke="currentColor" stroke-width="1.3"/>
  <text x="500" y="186" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">A₁A₀: 00=PA, 01=PB, 10=PC, 11=Control Word Reg</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: 74LS138 address decoder interfacing 8 KB EPROM/RAM and internal block diagram of the 8255A PPI.</figcaption>
</figure>

#### Worked Problem 4.1 — 8255A Control Word & Port Setup

**Problem:** Configure an 8255A (base address `80H`) in **Mode 0** with Port A as **output**, Port B as **input**, and Port C as **output**.

- Control word bits: `D7=1` (I/O mode), `D6D5=00` (Mode 0 Grp A), `D4=0` (PA out), `D3=0` (PCU out), `D2=0` (Mode 0 Grp B), `D1=1` (PB in), `D0=0` (PCL out).
- Binary: `1000 0010` = **`82H`**. Control register address (`A1A0=11`) = `83H`.
```asm
MVI A, 82H
OUT 83H         ; Initialize 8255A
IN  81H         ; Read Port B
OUT 80H         ; Write to Port A
```

---

### Module 5 Notes — Intel 8086 (16-Bit Microprocessor)

- **Key Features:** 16-bit ALU/data bus, **20-bit address bus** (1 MB physical memory), 6-byte instruction prefetch queue enabling **pipelining** (fetch overlaps execution!).
- **Dual Internal Units:**
  - **BIU (Bus Interface Unit):** Handles external bus transfers, 4 segment registers (`CS, DS, SS, ES`), `IP`, 20-bit physical address adder, and 6-byte queue.
  - **EU (Execution Unit):** Decodes/executes instructions from the queue; holds general registers (`AX, BX, CX, DX`), pointers/indices (`SP, BP, SI, DI`), ALU, and 16-bit Flag Register (`OF, DF, IF, TF, SF, ZF, AF, PF, CF`).
- **Physical Address Generation:**
  $$\text{PA} = (\text{Segment Register} \times 10\text{H}) + \text{Effective Offset}$$
- **Minimum vs Maximum Mode:** Controlled by `MN/\(\overline{\text{MX}}\)` pin. *Minimum mode* (`+5 V`): single-processor system, 8086 generates all control signals directly. *Maximum mode* (`GND`): multiprocessor system (e.g., with 8087), requires external **8288 Bus Controller**.
- **Even & Odd Memory Banks:** 1 MB memory is split into **Even bank** (512 KB, `D0–D7`, selected when `A0 = 0`) and **Odd bank** (512 KB, `D8–D15`, selected when \(\overline{\text{BHE}} = 0\)), enabling single-cycle 16-bit word reads from even addresses!

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr506b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left: 8086 BIU & EU -->
  <text x="200" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Intel 8086 Pipelined Architecture (BIU &amp; EU)</text>
  <!-- BIU box -->
  <rect x="28" y="34" width="160" height="156" rx="6" fill="rgba(59,130,246,0.10)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="108" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b82f6">BIU</text>
  <rect x="42" y="60" width="132" height="36" rx="4" fill="rgba(16,185,129,0.15)" stroke="#10b981" stroke-width="1.2"/>
  <text x="108" y="76" text-anchor="middle" font-size="9" fill="currentColor">CS, DS, SS, ES, IP</text>
  <text x="108" y="90" text-anchor="middle" font-size="8.5" fill="currentColor">20-bit Addr Adder</text>
  <rect x="42" y="110" width="132" height="62" rx="4" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="108" y="128" text-anchor="middle" font-size="9.5" font-weight="600" fill="#f59e0b">6-Byte Prefetch</text>
  <text x="108" y="142" text-anchor="middle" font-size="9.5" font-weight="600" fill="#f59e0b">Queue (FIFO)</text>
  <text x="108" y="160" text-anchor="middle" font-size="8.5" fill="currentColor">1 | 2 | 3 | 4 | 5 | 6</text>
  <!-- Arrow from queue to EU -->
  <line x1="174" y1="141" x2="210" y2="141" stroke="#f59e0b" stroke-width="2" marker-end="url(#arr506b)"/>
  <!-- EU box -->
  <rect x="212" y="34" width="160" height="156" rx="6" fill="rgba(139,92,246,0.10)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="292" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8b5cf6">EU</text>
  <rect x="226" y="60" width="132" height="44" rx="4" fill="rgba(148,163,184,0.15)" stroke="currentColor" stroke-width="1.2"/>
  <text x="292" y="78" text-anchor="middle" font-size="9" fill="currentColor">AX, BX, CX, DX</text>
  <text x="292" y="93" text-anchor="middle" font-size="9" fill="currentColor">SP, BP, SI, DI</text>
  <rect x="226" y="114" width="132" height="30" rx="4" fill="rgba(239,68,68,0.15)" stroke="#ef4444" stroke-width="1.2"/>
  <text x="292" y="133" text-anchor="middle" font-size="9.5" font-weight="600" fill="currentColor">16-bit ALU + Flags</text>
  <rect x="226" y="152" width="132" height="26" rx="4" fill="rgba(139,92,246,0.18)" stroke="#8b5cf6" stroke-width="1.2"/>
  <text x="292" y="169" text-anchor="middle" font-size="9" fill="currentColor">Control System</text>
  <!-- Divider -->
  <line x1="395" y1="15" x2="395" y2="205" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- Right: Even/Odd Memory Banks -->
  <text x="538" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">8086 Even &amp; Odd Memory Banks (1 MB)</text>
  <rect x="424" y="48" width="102" height="122" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.5"/>
  <text x="475" y="67" text-anchor="middle" font-size="10" font-weight="700" fill="#10b981">ODD BANK</text>
  <text x="475" y="83" text-anchor="middle" font-size="9" fill="currentColor">512 KB (D₈–D₁₅)</text>
  <text x="475" y="102" text-anchor="middle" font-size="9" fill="currentColor">FFFFFH</text>
  <text x="475" y="132" text-anchor="middle" font-size="9" fill="currentColor">00003H</text>
  <text x="475" y="152" text-anchor="middle" font-size="9" fill="currentColor">00001H</text>
  <text x="475" y="186" text-anchor="middle" font-size="9.5" fill="#10b981">CS̅ = BHE̅ = 0</text>
  <rect x="550" y="48" width="102" height="122" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="601" y="67" text-anchor="middle" font-size="10" font-weight="700" fill="#3b82f6">EVEN BANK</text>
  <text x="601" y="83" text-anchor="middle" font-size="9" fill="currentColor">512 KB (D₀–D₇)</text>
  <text x="601" y="102" text-anchor="middle" font-size="9" fill="currentColor">FFFFEH</text>
  <text x="601" y="132" text-anchor="middle" font-size="9" fill="currentColor">00002H</text>
  <text x="601" y="152" text-anchor="middle" font-size="9" fill="currentColor">00000H</text>
  <text x="601" y="186" text-anchor="middle" font-size="9.5" fill="#3b82f6">CS̅ = A₀ = 0</text>
  <text x="538" y="203" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.8">Both = 0 → 16-bit even-aligned word in 1 bus cycle!</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Intel 8086 BIU/EU pipelined architecture and Even/Odd 512 KB memory bank selection.</figcaption>
</figure>

#### Worked Problem 5.1 — 8086 Physical Address & Segment Range

**Problem:** If `CS = 348AH` and `IP = 4214H`, compute the physical address and the starting/ending addresses of this code segment.

- Shift `CS` left by 4 bits: `348A0H`.
- Add `IP`: `348A0H + 4214H` = **`38AB4H`**.
- **Segment range:** `348A0H` (`IP = 0000H`) to `348A0H + FFFFH` = **`4489FH`** (`64 KB`).

---

## Practice Problems

1. *(Module 1)* How many T-states does the 8085 instruction `STA 2500H` (3 bytes: OF + MR + MR + MW) take, and how long is it at 3 MHz?
   **Answer:** \(4 + 3 + 3 + 3 = \mathbf{13\text{ T}}\); \(13 / 3\text{ MHz} = \mathbf{4.33\text{ }\mu\text{s}}\).
2. *(Module 2)* Distinguish between `CMP M` and `SUB M` in the 8085 instruction set.
   **Answer:** Both subtract `M` from `A` and update all flags, but `CMP M` leaves the accumulator `A` **unchanged**.
3. *(Module 3)* Write the `SIM` accumulator byte to **enable `RST 6.5`**, **mask `RST 7.5` and `RST 5.5`**, and reset the `RST 7.5` flip-flop.
   **Answer:** `0001 1101B` = **`1DH`**.
4. *(Module 4)* How many address lines are needed to interface a `4 KB × 8` RAM chip?
   **Answer:** \(2^{12} = 4096 \implies \mathbf{12\text{ address lines}}\) (`A0–A11`).
5. *(Module 5)* State the values of \(\overline{\text{BHE}}\) and `A0` in the 8086 when writing a single byte to an **odd** memory address `12005H`.
   **Answer:** \(\overline{\text{BHE}} = 0,\; A_0 = 1\) (Odd bank active, data on `D8–D15`).
