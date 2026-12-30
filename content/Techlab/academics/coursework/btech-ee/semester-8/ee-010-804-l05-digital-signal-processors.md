---
title: "EE 010 804 L05 — Digital Signal Processors"
linkTitle: "Digital Signal Processors"
weight: 80
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 804 L05 — Digital Signal Processors (4 credits)."
tags: ["B.Tech EE", "Semester 8", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---

{{< katex >}}

- **Course Code:** `EE 010 804 L05`
- **Semester:** Semester 8
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** 2 hour Lecturer and 2hour Tutorial / week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 106–107)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

To introduce the students to various techniques of digital signal processing and the basic
architecture of digital signal processors

### Module I — (12 Hours)

Fundamentals of Programmable DSPs
Multiplier and Multiplier accumulator, Modified Bus Structures and Memory access in P-
DSPs, Multiple access memory, Multi-ported memory, VLIW architecture, Pipelining,
Special addressing modes in P-DSPs, On-chip Peripherals, Computational accuracy in DSP
processor

### Module II — (12 Hours)

ADSP Processors

Architecture of ADSP-21XX and ADSP-210XX series of DSP processors

### Module III — (12 Hours)

TMS320C5X Processor
Architecture, Assembly language syntax, Addressing modes, Assembly language instructions,
Pipeline structure, Operation Block Diagram of DSP starter kit, Application Programs for
processing real time signals.

### Module IV — (12 Hours)

Programmable Digital Signal Processors

Data Addressing modes of TMS320C54XX DSPs, Data Addressing Modes of
TMS320C54XX Processors, Memory space of TMS320C54XX Processors, Program Control,
On-chip peripherals, Interrupts of TMS320C54XX Processors, Pipeline Operation of
TMS320C54XX Processors.

### Module V — (12 Hours)

Advanced Processors
Code Composer studio, Architecture of TMS320C6X, Architecture of Motorola DSP563XX,
Comparison of the features of DSP family processors.

## Text Books

1. Digital Signal Processors, Architecture, Programming (B. Venkata Ramani and M. Bhaskar) TMH
2004.

## References

1. DSP Implementation using DSP microprocessor with Examples from TMS32C54XX (Avtar Singh, S.
Srinivasan) Thamson2004
2. Digital signal Processing A Practical approach (E.C. Ifeachor and B. W. Jervis) Pearson Publication
3. Digital signal Processing (Salivahanan Ganapriya) TMH, second Edition
4. DSP Processor Fundamentals. Architecture and Features (Lapsleyetal) S. Chand & co. 2000.
5. Digital signal Processing ( Jonathen Stein) John Wiley 2005
6. Digital signal Processing (S. K. Mitra) Tata McGraw-Hill Publication, 2001.

## Notes & Resources

---

### Module I Notes — Fundamentals of Programmable DSPs

#### 1.1 Why Programmable DSPs Differ from General-Purpose Microprocessors (GPPs)

Most real-time digital signal processing algorithms—FIR filtering, IIR filtering, convolution, correlation, and FFT—are dominated by the **sum-of-products (SOP)** kernel:

$$y[n] = \sum_{k=0}^{N-1} h[k]\, x[n - k]$$

Executing one tap of this equation requires **four concurrent operations** in a single clock cycle to meet hard real-time sampling deadlines (\(T_s = 1/f_s\)):

1. Fetch the instruction (`MAC`).
2. Read the filter coefficient \(h[k]\) from memory.
3. Read the input sample \(x[n-k]\) from memory and update data pointers (modulo/circular).
4. Multiply \(h[k] \cdot x[n-k]\) and accumulate into an extended-precision register.

Conventional Von Neumann microprocessors stall on the shared bus and require multi-cycle software multiply loops. Programmable DSPs (P-DSPs) integrate specialized hardware datapaths, parallel memory buses, deep pipelines, zero-overhead hardware loops, and dedicated addressing units to execute all four steps in **one instruction cycle**.

---

#### 1.2 Multiplier and Multiplier–Accumulator (MAC)

The **MAC unit** is the computational heart of every P-DSP. It performs:

$$A \leftarrow A + (X \times Y)$$

in a single clock cycle using combinational array/Booth multipliers paired with a high-speed carry-save/carry-propagate adder and an extended-width accumulator.

**Architectural features of a DSP MAC:**
- **Modified Booth Encoding + Wallace Tree:** Reduces partial products by half (radix-4 Booth) and sums them in \(\mathcal{O}(\log N)\) gate delays via carry-save adders.
- **Full-Width Product Register:** Multiplying two \(B\)-bit numbers produces a \((2B)\)-bit product (e.g., \(16 \times 16 \to 32\)-bit product; with fractional Q15 operands, a redundant sign bit is shifted out left by 1 to give Q31).
- **Guard Bits (Headroom):** Adding \(N\) products can grow the magnitude by up to \(\log_2 N\) bits. Accumulators therefore include \(G\) extra **guard bits** (typically 4 to 8 bits; e.g., \(2B + G = 32 + 8 = 40\)-bit accumulator on TMS320C54x, or \(48 + 8 = 56\)-bit on Motorola DSP563xx).
- **Saturation Logic:** When an accumulator overflows beyond the representable range, **wrap-around** flips a large positive signal to a large negative spike (catastrophic in control/audio), whereas **saturation (clipping)** clamps the result to \(+V_{\max}\) or \(-V_{\min}\).
- **Barrel Shifter:** Performs arbitrary \(k\)-bit left/right arithmetic or logical shifts in a **single cycle** for dynamic scaling, normalization, and Q-format alignment.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="390" y="22" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Fixed-Point DSP Multiplier–Accumulator (MAC) Datapath (16 × 16 → 40-bit)</text><!-- Operands X and Y --><rect x="28" y="62" width="90" height="36" rx="5" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.6"/><text x="73" y="79" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700" font-family="sans-serif">X Reg (16-b)</text><text x="73" y="92" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">x[n-k] (Q15)</text><rect x="28" y="138" width="90" height="36" rx="5" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/><text x="73" y="155" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700" font-family="sans-serif">Y Reg (16-b)</text><text x="73" y="168" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">h[k] (Q15)</text><!-- Arrows into multiplier --><line x1="118" y1="80" x2="155" y2="104" stroke="#3b82f6" stroke-width="1.6"/><polygon points="158,106 148,105 153,97" fill="#3b82f6"/><line x1="118" y1="156" x2="155" y2="132" stroke="#10b981" stroke-width="1.6"/><polygon points="158,130 153,139 148,131" fill="#10b981"/><!-- Multiplier --><rect x="160" y="78" width="112" height="80" rx="8" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/><text x="216" y="108" text-anchor="middle" fill="#8b5cf6" font-size="12" font-weight="700" font-family="sans-serif">17 × 17</text><text x="216" y="124" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="600" font-family="sans-serif">Multiplier</text><text x="216" y="140" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">Booth + Wallace</text><!-- Product Shift / Sign Ext --><line x1="272" y1="118" x2="298" y2="118" stroke="currentColor" stroke-width="1.6"/><polygon points="302,118 293,113 293,123" fill="currentColor"/><text x="285" y="110" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="sans-serif">32-b</text><rect x="304" y="90" width="76" height="56" rx="5" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" stroke-width="1.5"/><text x="342" y="112" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700" font-family="sans-serif">FRCT Shift</text><text x="342" y="126" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="sans-serif">«1 (Q30→Q31)</text><text x="342" y="138" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="sans-serif">+ Sign Ext</text><!-- Arrow into Adder --><line x1="380" y1="118" x2="408" y2="118" stroke="currentColor" stroke-width="1.6"/><polygon points="412,118 403,113 403,123" fill="currentColor"/><!-- 40-bit Adder --><circle cx="436" cy="118" r="24" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.8"/><text x="436" y="123" text-anchor="middle" fill="#ef4444" font-size="22" font-weight="700" font-family="sans-serif">+</text><text x="436" y="156" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="sans-serif">40-b ALU Adder</text><!-- Arrow into Accumulator --><line x1="460" y1="118" x2="486" y2="118" stroke="currentColor" stroke-width="1.6"/><polygon points="490,118 481,113 481,123" fill="currentColor"/><!-- 40-bit Accumulator segmented --><rect x="492" y="88" width="160" height="60" rx="5" fill="rgba(15,23,42,0.06)" stroke="currentColor" stroke-width="1.8"/><rect x="492" y="88" width="34" height="60" rx="4" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="1.4"/><text x="509" y="114" text-anchor="middle" fill="#ef4444" font-size="9" font-weight="700" font-family="sans-serif">AG</text><text x="509" y="127" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">39..32</text><text x="509" y="139" text-anchor="middle" fill="currentColor" font-size="7.5" font-family="sans-serif">8-b Guard</text><rect x="526" y="88" width="63" height="60" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.4"/><text x="557" y="114" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700" font-family="sans-serif">AH</text><text x="557" y="127" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">31..16</text><text x="557" y="139" text-anchor="middle" fill="currentColor" font-size="7.5" font-family="sans-serif">High Word</text><rect x="589" y="88" width="63" height="60" rx="3" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.4"/><text x="620" y="114" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700" font-family="sans-serif">AL</text><text x="620" y="127" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">15..0</text><text x="620" y="139" text-anchor="middle" fill="currentColor" font-size="7.5" font-family="sans-serif">Low Word</text><text x="572" y="79" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700" font-family="sans-serif">40-bit Accumulator (A / B)</text><!-- Feedback path --><path d="M 572 148 L 572 192 L 436 192 L 436 146" fill="none" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="5,3"/><polygon points="436,142 431,151 441,151" fill="#ef4444"/><text x="504" y="206" text-anchor="middle" fill="#ef4444" font-size="9" font-weight="600" font-family="sans-serif">Accumulate Feedback (40-b)</text><!-- Output Shifter/Saturation --><line x1="652" y1="118" x2="676" y2="118" stroke="currentColor" stroke-width="1.6"/><polygon points="680,118 671,113 671,123" fill="currentColor"/><rect x="682" y="82" width="76" height="72" rx="6" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" stroke-width="1.6"/><text x="720" y="106" text-anchor="middle" fill="#f59e0b" font-size="9.5" font-weight="700" font-family="sans-serif">Round /</text><text x="720" y="120" text-anchor="middle" fill="#f59e0b" font-size="9.5" font-weight="700" font-family="sans-serif">Saturate</text><text x="720" y="135" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="sans-serif">OVM + Shift</text><text x="720" y="147" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">→ 16-b y[n]</text><!-- Bottom Legend --><text x="390" y="236" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">8 guard bits prevent overflow for up to 2⁸ = 256 full-scale MAC accumulations before saturation/rounding.</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 1.1: Single-cycle fixed-point DSP MAC datapath showing 17×17 Booth multiplier, Q-format fractional shift (FRCT), 40-bit accumulator with 8 guard bits, feedback path, and saturation/rounding output stage.</figcaption></figure>

---

#### 1.3 Modified Bus Structures, Memory Access & VLIW Architecture

| Architecture | Memory Space & Buses | Parallelism in 1 Cycle | Key Limitation / Strength |
| :--- | :--- | :--- | :--- |
| **Von Neumann** | Single shared memory, 1 address + 1 data bus | 1 fetch **or** 1 data access | Bus bottleneck limits MAC throughput to 3–4 cycles |
| **Harvard** | Separate Program (PM) and Data (DM) memories & buses | 1 instruction fetch + 1 data access | Doubles bandwidth; still needs extra bus for 2 operands |
| **Modified Harvard** | PM & DM separated, but data coefficients can also be read from PM | 1 instruction + 2 data accesses (with cache/DARAM) | Allows coefficients in PM & samples in DM (`MACD`/`MACP`) |
| **Super Harvard (SHARC)** | Modified Harvard + on-chip **Instruction Cache** + I/O controller | 1 cached instr. + 1 PM coeff. + 1 DM sample | Zero contention for inner loops (ADSP-2106x) |
| **VLIW** | Very Long Instruction Word (e.g., 128–256 bits) feeding parallel units | 4–8 independent operations simultaneously | Relies on compiler static scheduling (TMS320C6x) |

**Techniques to increase memory bandwidth:**
- **Multiple-Access Memory:** High-speed on-chip memory clocked at \(2\times\) (or higher) the core access requirement, such as **DARAM (Dual-Access RAM)**, permitting **two independent reads** (or 1 read + 1 write) within a **single CPU instruction cycle**. (Contrast with **SARAM**, Single-Access RAM, which allows 1 access per bank per cycle.)
- **Multi-Ported Memory:** Physically replicates address decoders, bitlines, and sense amplifiers per port (e.g., true dual-port or triple-port RAM). Enables simultaneous zero-wait-state accesses by CPU and DMA without time-multiplexing, at the expense of larger silicon area and higher power.
- **VLIW (Very Long Instruction Word):** Packs multiple orthogonal sub-instructions into a single wide fetch packet (e.g., eight 32-bit instructions = 256-bit fetch packet on TMS320C6x). Unlike superscalar CPUs that spend vast silicon on dynamic out-of-order hardware scheduling, VLIW shifts instruction-level parallelism (ILP) extraction to the compiler, keeping hardware deterministic and low-power.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="390" y="21" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">DSP Bus Evolution: Von Neumann vs. Super Harvard vs. VLIW</text><!-- Panel 1: Von Neumann --><rect x="16" y="38" width="215" height="208" rx="8" fill="rgba(148,163,184,0.06)" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2"/><text x="123" y="57" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700" font-family="sans-serif">Von Neumann</text><rect x="53" y="72" width="140" height="46" rx="5" fill="rgba(148,163,184,0.22)" stroke="currentColor" stroke-width="1.5"/><text x="123" y="93" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600" font-family="sans-serif">Shared Memory</text><text x="123" y="107" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">(Program + Data)</text><line x1="123" y1="118" x2="123" y2="162" stroke="#ef4444" stroke-width="2.4"/><polygon points="123,166 118,157 128,157" fill="#ef4444"/><polygon points="123,118 118,127 128,127" fill="#ef4444"/><text x="123" y="144" text-anchor="middle" fill="#ef4444" font-size="8.5" font-weight="700" font-family="sans-serif">  1 Bus</text><rect x="53" y="168" width="140" height="46" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"/><text x="123" y="190" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700" font-family="sans-serif">CPU Core</text><text x="123" y="204" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="sans-serif">Bottleneck: Serial Access</text><text x="123" y="233" text-anchor="middle" fill="#ef4444" font-size="9" font-weight="600" font-family="sans-serif">1 access / cycle</text><!-- Panel 2: Super Harvard --><rect x="249" y="38" width="256" height="208" rx="8" fill="rgba(16,185,129,0.05)" stroke="#10b981" stroke-opacity="0.5" stroke-width="1.2"/><text x="377" y="57" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="700" font-family="sans-serif">Super Harvard (SHARC)</text><rect x="266" y="72" width="102" height="46" rx="5" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.5"/><text x="317" y="92" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700" font-family="sans-serif">PM Memory</text><text x="317" y="106" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="sans-serif">Instr. + Coeff h[k]</text><rect x="386" y="72" width="102" height="46" rx="5" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.5"/><text x="437" y="92" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700" font-family="sans-serif">DM Memory</text><text x="437" y="106" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="sans-serif">Samples x[n-k]</text><line x1="317" y1="118" x2="317" y2="164" stroke="#3b82f6" stroke-width="2"/><polygon points="317,168 312,159 322,159" fill="#3b82f6"/><text x="292" y="144" text-anchor="middle" fill="#3b82f6" font-size="8" font-weight="700" font-family="sans-serif">PM Bus</text><line x1="437" y1="118" x2="437" y2="164" stroke="#10b981" stroke-width="2"/><polygon points="437,168 432,159 442,159" fill="#10b981"/><text x="462" y="144" text-anchor="middle" fill="#10b981" font-size="8" font-weight="700" font-family="sans-serif">DM Bus</text><rect x="266" y="168" width="222" height="48" rx="5" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.5"/><rect x="274" y="176" width="68" height="32" rx="4" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.2"/><text x="308" y="191" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-weight="700" font-family="sans-serif">I-Cache</text><text x="308" y="201" text-anchor="middle" fill="currentColor" font-size="7" font-family="sans-serif">Loop Instr.</text><text x="415" y="190" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700" font-family="sans-serif">ALU / MAC / Shifter</text><text x="415" y="203" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">+ DAG1 &amp; DAG2</text><text x="377" y="233" text-anchor="middle" fill="#10b981" font-size="9" font-weight="600" font-family="sans-serif">1 instr + 2 operands / cycle</text><!-- Panel 3: VLIW --><rect x="523" y="38" width="241" height="208" rx="8" fill="rgba(139,92,246,0.05)" stroke="#8b5cf6" stroke-opacity="0.5" stroke-width="1.2"/><text x="643" y="57" text-anchor="middle" fill="#8b5cf6" font-size="11.5" font-weight="700" font-family="sans-serif">VLIW (TMS320C6x)</text><rect x="537" y="72" width="212" height="30" rx="4" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.4"/><line x1="590" y1="72" x2="590" y2="102" stroke="#f59e0b" stroke-width="1"/><line x1="643" y1="72" x2="643" y2="102" stroke="#f59e0b" stroke-width="1"/><line x1="696" y1="72" x2="696" y2="102" stroke="#f59e0b" stroke-width="1"/><text x="563" y="91" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700" font-family="sans-serif">Op 1</text><text x="616" y="91" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700" font-family="sans-serif">Op 2</text><text x="669" y="91" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700" font-family="sans-serif">Op 3</text><text x="722" y="91" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700" font-family="sans-serif">..Op 8</text><text x="643" y="114" text-anchor="middle" fill="#f59e0b" font-size="8" font-family="sans-serif">256-bit Execute/Fetch Packet</text><!-- Dispatch arrows --><line x1="563" y1="118" x2="563" y2="142" stroke="#8b5cf6" stroke-width="1.5"/><line x1="616" y1="118" x2="616" y2="142" stroke="#8b5cf6" stroke-width="1.5"/><line x1="669" y1="118" x2="669" y2="142" stroke="#8b5cf6" stroke-width="1.5"/><line x1="722" y1="118" x2="722" y2="142" stroke="#8b5cf6" stroke-width="1.5"/><rect x="537" y="144" width="48" height="28" rx="4" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.3"/><text x="561" y="162" text-anchor="middle" fill="#3b82f6" font-size="8.5" font-weight="700" font-family="sans-serif">.L/.S</text><rect x="591" y="144" width="48" height="28" rx="4" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.3"/><text x="615" y="162" text-anchor="middle" fill="#10b981" font-size="8.5" font-weight="700" font-family="sans-serif">.M1</text><rect x="645" y="144" width="48" height="28" rx="4" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.3"/><text x="669" y="162" text-anchor="middle" fill="#10b981" font-size="8.5" font-weight="700" font-family="sans-serif">.M2</text><rect x="699" y="144" width="50" height="28" rx="4" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.3"/><text x="724" y="162" text-anchor="middle" fill="#ef4444" font-size="8.5" font-weight="700" font-family="sans-serif">.D1/.D2</text><rect x="537" y="184" width="212" height="32" rx="4" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="1.3"/><text x="643" y="204" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600" font-family="sans-serif">Dual Register Files (A &amp; B) + Cross Paths</text><text x="643" y="233" text-anchor="middle" fill="#8b5cf6" font-size="9" font-weight="600" font-family="sans-serif">Up to 8 parallel ops / cycle</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 1.2: Structural comparison of Von Neumann (single bottleneck bus), Super Harvard (parallel PM/DM buses with instruction cache), and VLIW (wide packet feeding multiple parallel execution units).</figcaption></figure>

---

#### 1.4 Pipelining

Pipelining overlaps execution stages of sequential instructions—just like an assembly line—increasing **throughput** (instructions/second) without reducing single-instruction **latency**.

For a \(k\)-stage balanced pipeline with stage clock \(T_p\) executing \(N\) instructions without hazards:

$$T_{\text{pipe}} = (k + N - 1)\, T_p, \qquad S = \frac{T_{\text{non-pipe}}}{T_{\text{pipe}}} = \frac{N k}{k + N - 1} \xrightarrow{N \to \infty} k$$

$$\text{Efficiency } \eta = \frac{S}{k} = \frac{N}{k + N - 1}$$

**Pipeline Hazards in DSPs:**
1. **Structural Hazards:** Two instructions need the same bus or memory bank simultaneously (resolved via Harvard/DARAM/multi-port RAM).
2. **Data Hazards (RAW / WAR / WAW):** An instruction reads a register (e.g., an auxiliary register `ARx` modified in Execute) before the prior instruction finishes writing it (resolved by operand forwarding, hardware interlocks, or compiler `NOP` scheduling).
3. **Control Hazards (Branches/Interrupts):** Conditional branches invalidate prefetched instructions, creating a flush penalty of up to \(k-1\) cycles (mitigated via **delayed branches**, **zero-overhead hardware loops** `RPT`/`RPTB`/`DO UNTIL`, and **branch prediction/shadowing**).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="390" y="21" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Instruction Pipelining: TMS320C5x (4-Stage) vs. TMS320C54x (6-Stage)</text><!-- Cycle header C5x --><text x="16" y="47" fill="currentColor" font-size="10.5" font-weight="700" font-family="sans-serif">TMS320C5x (4-Stage: F · D · R · E)</text><g font-family="sans-serif" font-size="9" text-anchor="middle" fill="currentColor"><text x="115" y="64">T₁</text><text x="180" y="64">T₂</text><text x="245" y="64">T₃</text><text x="310" y="64">T₄</text><text x="375" y="64">T₅</text><text x="440" y="64">T₆</text><text x="505" y="64">T₇</text><text x="570" y="64">T₈</text><text x="635" y="64">T₉</text><text x="700" y="64">T₁₀</text></g><!-- C5x Row 1 I1 --><text x="48" y="84" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600" font-family="sans-serif">I₁</text><rect x="85" y="70" width="60" height="20" rx="3" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.2"/><text x="115" y="84" text-anchor="middle" fill="#3b82f6" font-size="9" font-weight="700" font-family="sans-serif">F</text><rect x="150" y="70" width="60" height="20" rx="3" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.2"/><text x="180" y="84" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="700" font-family="sans-serif">D</text><rect x="215" y="70" width="60" height="20" rx="3" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.2"/><text x="245" y="84" text-anchor="middle" fill="#10b981" font-size="9" font-weight="700" font-family="sans-serif">R</text><rect x="280" y="70" width="60" height="20" rx="3" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="1.2"/><text x="310" y="84" text-anchor="middle" fill="#ef4444" font-size="9" font-weight="700" font-family="sans-serif">E</text><!-- C5x Row 2 I2 --><text x="48" y="108" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600" font-family="sans-serif">I₂</text><rect x="150" y="94" width="60" height="20" rx="3" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.2"/><text x="180" y="108" text-anchor="middle" fill="#3b82f6" font-size="9" font-weight="700" font-family="sans-serif">F</text><rect x="215" y="94" width="60" height="20" rx="3" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.2"/><text x="245" y="108" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="700" font-family="sans-serif">D</text><rect x="280" y="94" width="60" height="20" rx="3" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.2"/><text x="310" y="108" text-anchor="middle" fill="#10b981" font-size="9" font-weight="700" font-family="sans-serif">R</text><rect x="345" y="94" width="60" height="20" rx="3" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="1.2"/><text x="375" y="108" text-anchor="middle" fill="#ef4444" font-size="9" font-weight="700" font-family="sans-serif">E</text><!-- C5x Row 3 I3 --><text x="48" y="132" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600" font-family="sans-serif">I₃</text><rect x="215" y="118" width="60" height="20" rx="3" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.2"/><text x="245" y="132" text-anchor="middle" fill="#3b82f6" font-size="9" font-weight="700" font-family="sans-serif">F</text><rect x="280" y="118" width="60" height="20" rx="3" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.2"/><text x="310" y="132" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="700" font-family="sans-serif">D</text><rect x="345" y="118" width="60" height="20" rx="3" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.2"/><text x="375" y="132" text-anchor="middle" fill="#10b981" font-size="9" font-weight="700" font-family="sans-serif">R</text><rect x="410" y="118" width="60" height="20" rx="3" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="1.2"/><text x="440" y="132" text-anchor="middle" fill="#ef4444" font-size="9" font-weight="700" font-family="sans-serif">E</text><!-- Full pipeline vertical marker --><rect x="278" y="67" width="64" height="74" rx="4" fill="none" stroke="#8b5cf6" stroke-width="1.5" stroke-dasharray="4,2"/><text x="310" y="150" text-anchor="middle" fill="#8b5cf6" font-size="7.5" font-weight="700" font-family="sans-serif">Full Pipe</text><!-- C54x 6-Stage --><text x="16" y="168" fill="currentColor" font-size="10.5" font-weight="700" font-family="sans-serif">TMS320C54x (6-Stage: PF · F · D · A · R · E)</text><!-- I1 --><text x="48" y="191" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600" font-family="sans-serif">I₁</text><rect x="85" y="177" width="60" height="20" rx="3" fill="rgba(139,92,246,0.18)" stroke="#8b5cf6" stroke-width="1.2"/><text x="115" y="191" text-anchor="middle" fill="#8b5cf6" font-size="8.5" font-weight="700" font-family="sans-serif">PF</text><rect x="150" y="177" width="60" height="20" rx="3" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.2"/><text x="180" y="191" text-anchor="middle" fill="#3b82f6" font-size="8.5" font-weight="700" font-family="sans-serif">F</text><rect x="215" y="177" width="60" height="20" rx="3" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.2"/><text x="245" y="191" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-weight="700" font-family="sans-serif">D</text><rect x="280" y="177" width="60" height="20" rx="3" fill="rgba(148,163,184,0.28)" stroke="currentColor" stroke-width="1.2"/><text x="310" y="191" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700" font-family="sans-serif">A</text><rect x="345" y="177" width="60" height="20" rx="3" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.2"/><text x="375" y="191" text-anchor="middle" fill="#10b981" font-size="8.5" font-weight="700" font-family="sans-serif">R</text><rect x="410" y="177" width="60" height="20" rx="3" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="1.2"/><text x="440" y="191" text-anchor="middle" fill="#ef4444" font-size="8.5" font-weight="700" font-family="sans-serif">E</text><!-- I2 --><text x="48" y="215" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600" font-family="sans-serif">I₂</text><rect x="150" y="201" width="60" height="20" rx="3" fill="rgba(139,92,246,0.18)" stroke="#8b5cf6" stroke-width="1.2"/><text x="180" y="215" text-anchor="middle" fill="#8b5cf6" font-size="8.5" font-weight="700" font-family="sans-serif">PF</text><rect x="215" y="201" width="60" height="20" rx="3" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.2"/><text x="245" y="215" text-anchor="middle" fill="#3b82f6" font-size="8.5" font-weight="700" font-family="sans-serif">F</text><rect x="280" y="201" width="60" height="20" rx="3" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.2"/><text x="310" y="215" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-weight="700" font-family="sans-serif">D</text><rect x="345" y="201" width="60" height="20" rx="3" fill="rgba(148,163,184,0.28)" stroke="currentColor" stroke-width="1.2"/><text x="375" y="215" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700" font-family="sans-serif">A</text><rect x="410" y="201" width="60" height="20" rx="3" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.2"/><text x="440" y="215" text-anchor="middle" fill="#10b981" font-size="8.5" font-weight="700" font-family="sans-serif">R</text><rect x="475" y="201" width="60" height="20" rx="3" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="1.2"/><text x="505" y="215" text-anchor="middle" fill="#ef4444" font-size="8.5" font-weight="700" font-family="sans-serif">E</text><!-- Flush illustration on right --><rect x="556" y="177" width="190" height="44" rx="5" fill="rgba(239,68,68,0.08)" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="4,2"/><text x="651" y="196" text-anchor="middle" fill="#ef4444" font-size="9" font-weight="700" font-family="sans-serif">Branch / Stall Hazard</text><text x="651" y="210" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">Flush PF..R or insert NOPs</text><!-- Bottom Key --><text x="390" y="240" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">PF: Prefetch · F: Fetch · D: Decode · A: Access (Addr Gen) · R: Read Operand · E: Execute / Write</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 1.3: Overlapped instruction pipelines for TMS320C5x (4-stage) and TMS320C54x (6-stage), showing steady-state 1 instruction/cycle throughput and branch flush penalty.</figcaption></figure>

---

#### 1.5 Special Addressing Modes in P-DSPs

In addition to standard **Immediate**, **Direct**, **Indirect**, and **Register** modes, P-DSPs provide hardware-accelerated addressing modes essential to real-time DSP kernels:

1. **Indirect Addressing with Auto-Increment/Decrement & Indexing:**
   - Modifies the address pointer (`ARx` or `Ix`) in the same cycle as the memory access without extra `ADD`/`SUB` instructions (e.g., `*AR2+`, `*AR3-`, `*AR2+0%`).
2. **Circular (Modulo) Addressing:**
   - Maintains a sliding window buffer of length \(L\) (e.g., delay line for an \(N\)-tap FIR filter) without physically shifting samples in RAM every sample period.
   - Pointer updates wrap automatically around `[Base, Base + L - 1]`:
     $$\text{ptr}_{\text{next}} = \text{Base} + \bigl((\text{ptr} - \text{Base} + \Delta) \bmod L\bigr)$$
3. **Bit-Reversed Addressing:**
   - Dedicated to **Radix-2 FFT** butterfly input/output unscrambling. Instead of propagating carry from LSB to MSB, hardware propagates the carry from **MSB to LSB** (adding `AR0 = N/2` with reverse carry).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 235" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="390" y="21" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Special DSP Addressing Modes: Circular Buffer (L = 8) &amp; Bit-Reversed FFT Indexing</text><!-- Left: Circular Buffer Ring --><text x="195" y="45" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700" font-family="sans-serif">Circular Buffer (Base = 0x0200, L = 8)</text><circle cx="195" cy="130" r="66" fill="none" stroke="currentColor" stroke-opacity="0.3" stroke-width="1.5" stroke-dasharray="4,3"/><!-- 8 nodes around circle (r=66, cx=195, cy=130) --><g font-family="sans-serif" text-anchor="middle"><circle cx="195" cy="64" r="16" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="1.6"/><text x="195" y="67" fill="#3b82f6" font-size="8.5" font-weight="700">200</text><circle cx="242" cy="83" r="16" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="1.2"/><text x="242" y="86" fill="currentColor" font-size="8.5">201</text><circle cx="261" cy="130" r="16" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="1.2"/><text x="261" y="133" fill="currentColor" font-size="8.5">202</text><circle cx="242" cy="177" r="16" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="1.2"/><text x="242" y="180" fill="currentColor" font-size="8.5">203</text><circle cx="195" cy="196" r="16" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="1.2"/><text x="195" y="199" fill="currentColor" font-size="8.5">204</text><circle cx="148" cy="177" r="16" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.6"/><text x="148" y="180" fill="#10b981" font-size="8.5" font-weight="700">205</text><circle cx="129" cy="130" r="16" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="1.2"/><text x="129" y="133" fill="currentColor" font-size="8.5">206</text><circle cx="148" cy="83" r="16" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="1.6"/><text x="148" y="86" fill="#ef4444" font-size="8.5" font-weight="700">207</text></g><!-- Wrap arc arrow 207 -> 200 --><path d="M 160 72 Q 171 58 180 61" fill="none" stroke="#ef4444" stroke-width="2"/><polygon points="183,63 174,64 178,56" fill="#ef4444"/><text x="195" y="126" text-anchor="middle" fill="currentColor" font-size="9" font-weight="700" font-family="sans-serif">Modulo L</text><text x="195" y="139" text-anchor="middle" fill="#10b981" font-size="8" font-family="sans-serif">Zero-copy</text><text x="195" y="150" text-anchor="middle" fill="#10b981" font-size="8" font-family="sans-serif">wrap-around</text><text x="108" y="75" text-anchor="end" fill="#ef4444" font-size="8" font-weight="600" font-family="sans-serif">End</text><text x="220" y="55" text-anchor="start" fill="#3b82f6" font-size="8" font-weight="600" font-family="sans-serif">Base (newest)</text><!-- Divider --><line x1="378" y1="38" x2="378" y2="215" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.2"/><!-- Right: Bit-Reversed Addressing Table (N = 8) --><text x="580" y="45" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="700" font-family="sans-serif">8-Point Radix-2 FFT Bit-Reversed Indexing</text><text x="458" y="68" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700" font-family="sans-serif">Natural Order</text><text x="580" y="68" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700" font-family="sans-serif">Binary Mirror</text><text x="702" y="68" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700" font-family="sans-serif">Bit-Rev Index</text><!-- Rows --><g font-family="sans-serif" font-size="9"><text x="458" y="88" text-anchor="middle" fill="#3b82f6">0 (000)</text><line x1="490" y1="85" x2="665" y2="85" stroke="#3b82f6" stroke-width="1.3" stroke-dasharray="3,2"/><text x="702" y="88" text-anchor="middle" fill="#3b82f6" font-weight="700">0 (000)</text><text x="458" y="106" text-anchor="middle" fill="#ef4444">1 (001)</text><line x1="490" y1="103" x2="665" y2="103" stroke="#ef4444" stroke-width="1.3"/><text x="702" y="106" text-anchor="middle" fill="#ef4444" font-weight="700">4 (100)</text><text x="458" y="124" text-anchor="middle" fill="currentColor">2 (010)</text><line x1="490" y1="121" x2="665" y2="121" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2" stroke-dasharray="3,2"/><text x="702" y="124" text-anchor="middle" fill="currentColor">2 (010)</text><text x="458" y="142" text-anchor="middle" fill="#f59e0b">3 (011)</text><line x1="490" y1="139" x2="665" y2="139" stroke="#f59e0b" stroke-width="1.3"/><text x="702" y="142" text-anchor="middle" fill="#f59e0b" font-weight="700">6 (110)</text><text x="458" y="160" text-anchor="middle" fill="#ef4444">4 (100)</text><line x1="490" y1="157" x2="665" y2="157" stroke="#ef4444" stroke-width="1.3"/><text x="702" y="160" text-anchor="middle" fill="#ef4444" font-weight="700">1 (001)</text><text x="458" y="178" text-anchor="middle" fill="currentColor">5 (101)</text><line x1="490" y1="175" x2="665" y2="175" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2" stroke-dasharray="3,2"/><text x="702" y="178" text-anchor="middle" fill="currentColor">5 (101)</text><text x="458" y="196" text-anchor="middle" fill="#f59e0b">6 (110)</text><line x1="490" y1="193" x2="665" y2="193" stroke="#f59e0b" stroke-width="1.3"/><text x="702" y="196" text-anchor="middle" fill="#f59e0b" font-weight="700">3 (011)</text><text x="458" y="214" text-anchor="middle" fill="#10b981">7 (111)</text><line x1="490" y1="211" x2="665" y2="211" stroke="#10b981" stroke-width="1.3" stroke-dasharray="3,2"/><text x="702" y="214" text-anchor="middle" fill="#10b981" font-weight="700">7 (111)</text></g><text x="580" y="96" text-anchor="middle" fill="#8b5cf6" font-size="8" font-weight="600" font-family="sans-serif">Reverse Carry</text><text x="580" y="186" text-anchor="middle" fill="#8b5cf6" font-size="8" font-weight="600" font-family="sans-serif">AR0 = N/2 = 4</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 1.4: Circular buffer modulo wrap-around for zero-copy FIR delay lines (left) and 8-point Radix-2 DIT FFT bit-reversed address generation via reverse-carry addition of N/2 (right).</figcaption></figure>

---

#### 1.6 On-Chip Peripherals in P-DSPs

- **On-Chip Clock Generator / PLL:** Multiplies a low-frequency crystal oscillator up to high internal core frequencies while keeping EMI low.
- **Hardware Timers / Watchdog Timers:** Periodic sampling interrupts (ADC trigger) and fault recovery.
- **Synchronous Serial Ports (SPORT / BSP / McBSP):** Direct glueless interfacing to ADCs, DACs, CODECs, and TDM/I²S audio streams with hardware companding (\(\mu\)-law / A-law).
- **DMA (Direct Memory Access) Controller:** Transfers blocks between peripherals/external memory and internal RAM concurrently without halting the CPU.
- **Host Port Interface (HPI):** Allows an external host microcontroller/PC to read/write DSP on-chip memory directly.
- **Software-Programmable Wait-State Generator:** Inserts wait states when accessing slower external SRAM/EPROM/I/O devices.

---

#### 1.7 Computational Accuracy in DSP Processors

**1. Fixed-Point Representation (Q-Format):**
A \(B\)-bit signed two's-complement number in **Q\(m\).\(n\)** format (with \(m\) integer bits including sign, and \(n\) fractional bits; \(m + n = B\)) represents:

$$x = -b_{B-1}2^{m-1} + \sum_{i=0}^{B-2} b_i\, 2^{i - n}$$

For the ubiquitous **Q15 format** (\(B=16, m=1, n=15\)):
- **Range:** \([-1,\; 1 - 2^{-15}] = [-1,\; +0.9999695]\)
- **Resolution (LSB / step size):** \(\Delta = 2^{-15} \approx 3.0518 \times 10^{-5}\)

**2. Quantization Error, Dynamic Range & SQNR:**
- For uniform rounding with step \(\Delta = 2^{-(B-1)}\), error \(e \in [-\Delta/2, +\Delta/2]\) has variance \(\sigma_e^2 = \Delta^2 / 12\).
- **Dynamic Range (DR):**
  $$\text{DR} = 20 \log_{10}(2^B) \approx 6.02\, B \text{ dB}$$
- **Signal-to-Quantization-Noise Ratio (SQNR)** for a full-scale sine wave:
  $$\text{SQNR} = 6.02\, B + 1.76 \text{ dB}$$
- **Truncation vs. Rounding:** Truncation introduces a negative DC bias (\(-\Delta/2\)) and variance \(\Delta^2/12\) (2's complement); rounding is zero-mean with identical variance \(\Delta^2/12\) (max error \(\Delta/2\) vs \(\Delta\)).

**3. Floating-Point Representation (IEEE 754 Single Precision — 32-bit):**
- 1 sign bit (\(S\)), 8 exponent bits (\(E\), bias 127), 23 mantissa/fraction bits (\(M\)):
  $$x = (-1)^S \cdot (1.M)_2 \cdot 2^{E - 127}$$
- Provides **huge dynamic range** (\(\approx 1528\text{ dB}\), from \(\pm 1.18\times 10^{-38}\) to \(\pm 3.40\times 10^{38}\)) and **24-bit mantissa precision** (\(\text{SQNR} \approx 146\text{ dB}\)), eliminating most manual scaling headaches.

**4. Overflow, Guard Bits & Finite Word-Length Effects:**
- **Coefficient Quantization:** Shifts FIR/IIR pole–zero locations; sensitive narrowband IIR filters can become unstable (poles crossing the unit circle).
- **Limit Cycles:** Small periodic oscillations in zero-input IIR filters caused by rounding/truncation (deadband effect) or large oscillations from overflow.
- **Required Guard Bits** for \(N\) worst-case full-scale accumulations: \(G = \lceil \log_2 N \rceil\).

---

#### Worked Examples — Module I

**Example 1.1 — Q15 Arithmetic, SQNR & Guard Bits**
> (a) Convert \(x = 0.625\) and \(h = -0.375\) to Q15 hexadecimal. Compute their fractional product.
> (b) Find the SQNR of a 16-bit fixed-point DSP and the minimum guard bits for a 128-tap FIR filter.

**Solution:**
- **(a)** \(x_{\text{int}} = 0.625 \times 2^{15} = 0.625 \times 32768 = 20480 = \texttt{0x5000}\).
  \(h_{\text{int}} = -0.375 \times 32768 = -12288\). In 16-bit two's complement: \(65536 - 12288 = 53248 = \texttt{0xD000}\).
  Raw product (Q30): \(20480 \times (-12288) = -251,658,240\).
  Shift left by 1 (`FRCT=1`) to obtain Q31: \(2 \times (-251,658,240) = -503,316,480 = \texttt{0xE2000000}\).
  Value check: \(-503,316,480 / 2^{31} = -0.234375 = 0.625 \times (-0.375)\). Upper 16 bits (`0xE200` = \(-7680\)) give Q15 value \(-7680 / 32768 = -0.234375\) (exact!).
- **(b)** \(\text{SQNR} = 6.02(16) + 1.76 = 98.08\text{ dB}\).
  Guard bits for \(N = 128\) worst-case accumulations: \(G = \lceil \log_2 128 \rceil = \mathbf{7\text{ bits}}\). (An 8-bit guard register accommodates up to 256 taps.)

**Example 1.2 — Pipelining Speedup with Branch Flushes**
> A 4-stage pipelined DSP runs at 100 MHz (\(T_p = 10\text{ ns}\)); a non-pipelined equivalent takes 40 ns per instruction. For a program of \(N = 100\) instructions:
> (a) Find execution time, speedup, and efficiency with zero hazards.
> (b) Recompute if 10 instructions are taken branches causing a 3-cycle pipeline flush each.

**Solution:**
- **(a)** \(T_{\text{non-pipe}} = 100 \times 40 = 4000\text{ ns}\).
  \(T_{\text{pipe}} = (k + N - 1) T_p = (4 + 100 - 1) \times 10 = 1030\text{ ns}\).
  $$S = \frac{4000}{1030} = \mathbf{3.884}, \qquad \eta = \frac{3.884}{4} = \mathbf{97.09\%}$$
- **(b)** Total flush cycles \(= 10 \times 3 = 30\).
  \(T_{\text{pipe,branch}} = (103 + 30) \times 10 = 1330\text{ ns}\).
  $$S_{\text{actual}} = \frac{4000}{1330} = \mathbf{3.008}, \qquad \text{CPI} = \frac{133}{100} = \mathbf{1.33}$$

#### Practice Problems — Module I
1. Find the Q15 hex representation of \(0.4\) and \(-0.8\), and compute the quantization error for \(0.4\). *(Ans: `0x3333` (13107), error \(= 1.22 \times 10^{-5}\); `-0.8` = `0x999A`)*
2. How many guard bits are needed to guarantee zero overflow during a 1024-tap FIR filter using Q15 operands with \(\sum |h[k]| \le 4\)? *(Ans: \(\lceil \log_2 4 \rceil = 2\) guard bits if scaling uses L1-norm; 10 bits worst-case if unscaled)*
3. A 6-stage pipeline with \(T_p = 8\text{ ns}\) executes 500 instructions. Compute steady-state CPI and total execution time with no hazards. *(Ans: 4040 ns, effective CPI = 1.01)*

---

### Module II Notes — ADSP Processors

Analog Devices produces two landmark DSP families covered in the MGU syllabus: the **ADSP-21xx** (16-bit fixed-point) and the **ADSP-210xx / SHARC** (32-bit/40-bit floating-point Super Harvard).

#### 2.1 Architecture of the ADSP-21xx Series (16-bit Fixed-Point)

The **ADSP-21xx** family (e.g., ADSP-2101, ADSP-2181, ADSP-2189) uses a **Modified Harvard Architecture** with three separate internal computational units sharing a common 16-bit Result (`R`) bus:

- **ALU (Arithmetic Logic Unit):** 16-bit arithmetic, logic, division primitives, saturation, and status flags (`AZ`, `AN`, `AV`, `AC`, `AS`).
- **MAC (Multiplier–Accumulator):** \(16 \times 16\)-bit multiplier feeding a **40-bit accumulator** (`MR2:MR1:MR0` = 8 guard bits + 16 MSBs + 16 LSBs), with rounding, saturation, and fractional/integer mode.
- **Barrel Shifter:** 16-bit input to **32-bit output** (`SR1:SR0`), supporting arithmetic/logical shifts, normalization, denormalization, and **block floating-point exponent tracking**.
- **Two Data Address Generators (`DAG1` & `DAG2`):**
  - `DAG1` generates **Data Memory (DM)** addresses using Index (`I0–I3`), Modify (`M0–M3`), and Length (`L0–L3`) registers (modulo wrap-around + bit-reversal on `I0`).
  - `DAG2` generates **Program Memory (PM)** addresses (`I4–I7`, `M4–M7`, `L4–L7`) so coefficients stored in PM can be fetched simultaneously with DM samples!
- **Program Sequencer & Instruction Cache:** Supports **zero-overhead `DO ... UNTIL`** hardware looping (4-level loop stack, 16-level PC stack) and a small 16-word **on-chip instruction cache** so the PM bus is freed for coefficient fetches during tight loops.
- **Buses:** Four internal buses — **PMA** (Program Memory Address, 14-bit), **PMD** (Program Memory Data, 24-bit instruction word), **DMA** (Data Memory Address, 14-bit), **DMD** (Data Memory Data, 16-bit), plus **R-bus** (16-bit feedback between computational units).
- **On-Chip Memory & Peripherals (ADSP-2181):** 16K × 24-bit PM RAM, 16K × 16-bit DM RAM, two full-duplex synchronous serial ports (`SPORT0`, `SPORT1` with hardware \(\mu\)-law/A-law companding), programmable timer, Byte DMA (BDMA), and Internal DMA (IDMA) port.
- **Algebraic Assembly Syntax:** Highly readable, C-like syntax (e.g., `MR = MR + MX0 * MY0 (SS), MX0 = DM(I0, M0), MY0 = PM(I4, M4);` — a complete dual-fetch MAC in one instruction!).

---

#### 2.2 Architecture of the ADSP-210xx Series (SHARC — 32-bit Floating-Point)

The **ADSP-210xx** series (e.g., ADSP-21020, ADSP-21060, ADSP-21062 — **SHARC: Super Harvard Architecture Computer**) extends the ADSP-21xx philosophy to high-dynamic-range **32-bit IEEE 754 floating-point** and **40-bit extended floating-point** arithmetic.

**Core Subsystems of ADSP-2106x (SHARC):**
- **32-bit / 40-bit Floating-Point Computational Units (ALU, Multiplier, Barrel Shifter):**
  - Supports 32-bit fixed-point, 32-bit IEEE floating-point, and 40-bit extended IEEE floating-point (8-bit exponent + 32-bit mantissa).
  - **16-word × 40-bit Multi-Ported Data Register File (`R0–R15` / `F0–F15`):** Feeds operands directly to ALU, Multiplier, and Shifter in parallel with a **Secondary (Shadow) Register File** for single-cycle interrupt context switching!
- **48-bit Wide Instruction Word:** Enables simultaneous multi-function instructions (e.g., parallel ALU + Multiplier + two memory transfers + DAG updates).
- **32-entry Two-Way Set-Associative Instruction Cache:** Automatically caches instructions whose execution conflicts with PM data fetches, enabling sustained **single-cycle dual-operand fetches**.
- **Dual-Ported On-Chip SRAM (up to 4 Mbits on ADSP-21060):** Split into two independent blocks (Block 0 and Block 1) accessible simultaneously by the core (PM & DM buses) and the I/O processor (DMA) at full speed.
- **Data Address Generators (`DAG1`, `DAG2`):** 32-bit addressing with 8 Index (`I0–I7` / `I8–I15`), 8 Modify, 8 Length, and 8 Base (`B0–B7` / `B8–B15`) registers — supporting arbitrary-base circular buffers without power-of-2 alignment restrictions!
- **Multiprocessing & I/O Processor:**
  - **6 × 4-bit Link Ports** for glueless point-to-point inter-processor mesh/hypercube arrays.
  - **Unified Global Memory Map** supporting up to **6 SHARCs** sharing a common external bus with built-in distributed bus arbitration.
  - **10-channel DMA controller**, **2 SPORTs**, **JTAG**, and **Host Processor Interface**.

---

#### 2.3 ADSP-21xx vs. ADSP-210xx (SHARC) Comparison

| Feature | ADSP-21xx (e.g., 2181) | ADSP-210xx / SHARC (e.g., 21062) |
| :--- | :--- | :--- |
| **Data Format** | 16-bit fixed-point (40-bit MAC acc.) | 32-bit fixed / 32-bit & 40-bit IEEE float |
| **Instruction Width** | 24-bit | 48-bit |
| **Register File** | Separate input/output regs (`AX, AY, MX, MY, MR`) | Unified 16 × 40-bit multi-ported (`R0–R15`) + shadow set |
| **On-Chip RAM** | 80 KB (16K PM + 16K DM) | 2 Mbits (ADSP-21062) / 4 Mbits (ADSP-21060) dual-port |
| **Instruction Cache** | 16-word conflict cache | 32-word 2-way set-associative conflict cache |
| **Circular Buffer** | Fixed base alignment by length | Explicit Base (`B`), Index (`I`), Length (`L`), Modify (`M`) |
| **Multiprocessing** | Limited (BDMA/IDMA) | Glueless 6-CPU cluster + 6 Link Ports |
| **Typical Applications** | Voice codecs, motor control, modems | Radar/sonar, 3D audio, medical imaging, beamforming |

---

#### Worked Example — Module II

**Example 2.1 — Real-Time FIR Budget on ADSP-2181**
> An ADSP-2181 operates at 33.33 MHz (\(T_c = 30\text{ ns}\)) processing audio at \(f_s = 48\text{ kHz}\) using a 64-tap FIR filter. Assume 6 overhead cycles per sample for interrupt/setup and 1 MAC/cycle using `DO ... UNTIL CE`. Find: (a) available cycles per sample, (b) CPU utilization, and (c) maximum filter length achievable.

**Solution:**
- **(a)** Cycles per sample:
  $$C_{\text{avail}} = \frac{f_{\text{clk}}}{f_s} = \frac{33.33 \times 10^6}{48000} = \mathbf{694.4 \approx 694\text{ cycles}}$$
- **(b)** Cycles used \(= 64 + 6 = 70\text{ cycles}\). Execution time \(= 70 \times 30\text{ ns} = 2.10\ \mu\text{s}\).
  $$\text{CPU Utilization} = \frac{70}{694} \times 100\% = \mathbf{10.09\%}$$
- **(c)** Maximum taps: \(N_{\max} = 694 - 6 = \mathbf{688\text{ taps}}\).

#### Practice Problems — Module II
1. Explain why a 40-bit extended floating-point mode exists on the ADSP-210xx when IEEE 754 single precision is 32 bits. *(Ans: 8 extra mantissa bits preserve 32-bit fixed-point accuracy inside floating-point arithmetic and cut rounding noise by ~48 dB.)*
2. An ADSP-21062 executes a 1024-point complex Radix-2 FFT (\(5N \log_2 N\) real MACs/adds approximated as ~10 cycles per butterfly, with 5120 butterflies). At 40 MHz, estimate the FFT execution time. *(Ans: 51,200 cycles × 25 ns = 1.28 ms)*

---

### Module III Notes — TMS320C5X Processor

The **TMS320C5x** (Texas Instruments, 3rd-generation 16-bit fixed-point DSP, e.g., TMS320C50 / C51 / C53) builds on the C2x core with hardware looping, dual data RAM, bit-manipulation logic, and a 4-stage pipeline.

#### 3.1 Architecture of TMS320C5x

**Major Functional Blocks:**
1. **Central Arithmetic Logic Unit (CALU):**
   - 32-bit ALU, **32-bit Accumulator (`ACC`)** (`ACCH`: 31–16, `ACCL`: 15–0) and 32-bit Accumulator Buffer (`ACCB`).
   - \(16 \times 16\)-bit parallel hardware multiplier with 32-bit Product Register (`PREG`) and temporary input register (`TREG0`).
   - 0-to-16-bit left **Input Scaling Shifter**, output shift register (0–7 bits left on `SACH`), and product shift modes (`PM` bits: 0, +1, +4, −6).
2. **Auxiliary Register Arithmetic Unit (ARAU):**
   - Dedicated 16-bit unsigned ALU operating on **8 Auxiliary Registers (`AR0–AR7`)** pointed to by the 3-bit Auxiliary Register Pointer (`ARP`).
   - Performs indirect address generation, indexing (`AR0`), circular buffering (`CBSR1/2`, `CBER1/2`, `CBCR`), and bit-reversed updates in parallel with the CALU.
3. **Parallel Logic Unit (PLU):**
   - Performs bit-level logic (`AND`, `OR`, `XOR`, bit set/clear/test) directly on memory/status registers **without disturbing the Accumulator**.
4. **Control & Status Registers:**
   - `ST0` (DP, OVM, OV, ARP, INTM), `ST1` (ARB, CNF, TC, SXM, C, XF, HM, PM), `PMST` (IPTR, MP/MC, OVLY, AVIS, DROM, CLKOFF, NDX, TRM).
5. **Memory Organization (64K × 16-bit in each of Program, Data, I/O):**
   - On-chip **DARAM** (1056 words, blocks B0, B1, B2; B0 can be mapped as Program or Data via `CNF` bit).
   - On-chip **SARAM** (e.g., 9K words on C50, mapped into Program and/or Data via `OVLY`).
   - On-chip **Boot ROM / Program ROM**.
6. **On-Chip Peripherals:** Hardware Timer, TDM/Standard Serial Ports, Wait-State Generator, Parallel I/O, and PLL clock generator.

---

#### 3.2 Assembly Language Syntax & Addressing Modes

**General syntax:** `[label:]   mnemonic   operand1[, operand2][, ...]   ; comment`
(Note: TI assembly uses **lowercase/uppercase insensitive** mnemonics, `#` for immediate constants, `*` for indirect addressing, and `;` for comments.)

**Six Addressing Modes of TMS320C5x:**
1. **Direct Addressing:** 16-bit data address formed by concatenating the **9-bit Data Page pointer (`DP`)** in `ST0` with the **7-bit offset (`dma`)** from the instruction word (each page = 128 words). Example: `ADD 25h` adds contents of `(DP << 7) | 0x25`.
2. **Indirect Addressing:** Effective address comes from the current auxiliary register `AR(ARP)`.
   - Modifiers: `*` (no change), `*+` (post-inc), `*-` (post-dec), `*0+` (add `AR0`), `*0-` (sub `AR0`), `*BR0+` / `*BR0-` (bit-reversed add/sub `AR0`).
   - Optional next-ARP field updates `ARP` in the same instruction (e.g., `MACD coeff, *-`, next ARP = `AR3`).
3. **Immediate Addressing:** Constant embedded in the instruction.
   - Short (8/9-bit, single-word): `LACC #5` or `LDP #4h`.
   - Long (16-bit, two-word): `LACC #1234h` or `RPT #63`.
4. **Dedicated-Register Addressing:** Uses internal block/pointer registers (`BADDR`, `CBCR`, `GREG`) for block moves without tying up `ARx` (e.g., `BLDD`, `BLDP`, `BLPD`).
5. **Memory-Mapped Register Addressing:** Directly accesses the first 96 addresses (`0x0000–0x005F`) on **Page 0** (CPU registers like `AR0–AR7`, `TREG0`, `PMST`, `IMR`) regardless of the current `DP` value (e.g., `LAMM AR1`, `SAMM PREG`).
6. **Circular Addressing:** Managed via two independent circular buffers using `CBSR1/CBER1` and `CBSR2/CBER2`, enabled in `CBCR`. Whenever `ARx` increments past `CBER`, hardware reloads `CBSR` automatically.

---

#### 3.3 Key Assembly Instructions & Pipeline Structure

| Category | Mnemonics | Operation |
| :--- | :--- | :--- |
| **Load / Store** | `LACC`, `LT`, `LTP`, `SACH`, `SACL`, `LDP`, `LAR` | Move data between memory, `ACC`, `TREG0`, `DP`, `ARx` |
| **Arithmetic / Logic** | `ADD`, `SUB`, `ADDC`, `SUBB`, `ABS`, `AND`, `OR`, `XOR` | 32-bit ALU operations |
| **Multiply / MAC** | `MPY`, `MAC`, `MACD`, `MACP`, `SQRA`, `MADS`, `LTD` | Single-cycle multiply-accumulate (`MACD` also shifts data +1!) |
| **Repeat / Loop** | `RPT`, `RPTZ`, `BANZ`, `XC` | Hardware zero-overhead repeat of next instruction |
| **Branch / Call** | `B`, `BCND`, `BD`, `CALL`, `CALLD`, `RET`, `RETD` | Standard & delayed (`D`) branches/calls |
| **Block Move** | `BLDD`, `BLPD`, `BLDP`, `TBLR`, `TBLW` | Copy blocks between DM/PM memory spaces |

**TMS320C5x 4-Stage Pipeline:**
1. **Fetch (F):** Reads instruction word from Program Memory using `PC`; increments `PC`.
2. **Decode (D):** Decodes opcode and generates control signals.
3. **Read (R):** Reads operand(s) from Data Memory (or PM for `MACD`/`MACP`) using `DP` or `ARAU`.
4. **Execute (E):** Executes ALU/MAC/PLU operation and writes results back to registers/memory.

*Repeat shortcut:* When `RPT #N` precedes `MACD`, the pipeline executes the same `MACD` instruction **\(N+1\) times** automatically in single cycles with zero fetch conflicts!

---

#### 3.4 DSP Starter Kit (DSK) Block Diagram & Real-Time Application Programs

The classic **TMS320C5x DSK** board enables rapid lab prototyping by pairing the processor with an analog front-end and host PC link:

- **TMS320C50 DSP** (40 MHz / 20 MIPS) with internal DARAM/SARAM/ROM.
- **TLC32040 Analog Interface Circuit (AIC):** Integrated 14-bit ADC + 14-bit DAC, programmable switched-capacitor anti-aliasing and reconstruction filters, programmable sampling rate (e.g., 8–19.2 kHz), connected to the DSP's synchronous serial port (`DR/DX/FSR/FSX/CLKR/CLKX`).
- **Host PC Interface:** RS-232 serial port (or parallel port on later kits) communicating with the DSK debugger/loader to download `.dsk`/`.out` executables and inspect registers/memory.
- **Expansion Headers:** Expose address/data/control buses and `XF` / `BIO` GPIO pins.

**Real-Time \(N\)-Tap FIR Filter Program (TMS320C5x Assembly):**
```asm
; Assumes: x[n] samples in B1 (DM), h[k] coeffs in B0 (PM, CNF=1)
; Taps N = 16; x_newest at X_BASE, AR2 points to oldest sample
        LDP     #0h
        SPLK    #0001h, PMST      ; Configure memory map
        SETC    SXM               ; Sign extension mode ON
        SETC    OVM               ; Overflow saturation mode ON
        SPM     1                 ; Product shift left by 1 (Q30 -> Q31)
        LAR     AR2, #X_END       ; Point AR2 to oldest sample x[n-15]
        MAR     *, AR2            ; Select AR2 as current ARP
        ZAC                       ; Clear ACC = 0
        MPY     #0                ; Clear PREG = 0
        RPT     #15               ; Repeat next instruction 16 times
        MACD    H_BASE, *-        ; ACC+=PREG; PREG=x*h; shift x[k]->x[k+1]; AR2--
        APAC                      ; Add final product into ACC
        SACH    Y_OUT, 1          ; Store Q15 result (round/shift left 1)
```
*(Notice why `MACD` is celebrated on the C5x: in one cycle per tap, it accumulates the previous product, multiplies the current sample and coefficient, **and** copies `x[n-k]` to `x[n-k+1]` automatically inside DARAM to maintain the delay line!)*

---

#### Worked Example — Module III

**Example 3.1 — Circular Buffer Wrap-Around & Bit-Reversed Address Generation**
> (a) A circular buffer occupies addresses `0x0200` to `0x0207` (\(L = 8\)). Starting at `AR2 = 0x0205` with stride \(\Delta = +3\), list the next four addresses.
> (b) Verify that reverse-carry addition of `AR0 = 4` generates the 8-point Radix-2 FFT bit-reversed sequence starting at `0`.

**Solution:**
- **(a)** Using \(\text{ptr}_{k+1} = \text{0x0200} + ((\text{ptr}_k - \text{0x0200} + 3) \bmod 8)\):
  - Step 1: `0x0200` \(+ ((5+3) \bmod 8) =\) **`0x0200`**
  - Step 2: `0x0200` \(+ ((0+3) \bmod 8) =\) **`0x0203`**
  - Step 3: `0x0200` \(+ ((3+3) \bmod 8) =\) **`0x0206`**
  - Step 4: `0x0200` \(+ ((6+3) \bmod 8) =\) **`0x0201`**
- **(b)** Binary reverse-carry addition adds `100₂` (4) starting from the **MSB** and propagating carry **rightward**:
  `000` (0) → `100` (4) → `010` (2) → `110` (6) → `001` (1) → `101` (5) → `011` (3) → `111` (7).
  Exact match with the bit-reversal of 0, 1, 2, 3, 4, 5, 6, 7!

#### Practice Problems — Module III
1. How many instruction cycles does an \(N = 64\)-tap FIR filter loop (`RPT #63` + `MACD` + `APAC`) take on a 40 MHz TMS320C50? Find the execution time. *(Ans: 1 + 64 + 1 = 66 cycles → 1.65 µs; 3.30 µs if counting 20 MHz instruction cycle clock / 50 ns)*
2. In TMS320C5x direct addressing, if `DP = 0x0006` and the 7-bit offset `dma = 0x1A`, what is the 16-bit data memory address? *(Ans: `(6 × 128) + 26 = 794 = 0x031A`)*

---

### Module IV Notes — Programmable Digital Signal Processors (TMS320C54XX)

The **TMS320C54xx** family (TI's upgraded 16-bit fixed-point workhorse for wireless/telecom) adds a **second 40-bit accumulator**, **dedicated Viterbi hardware (CSSU)**, **three parallel data buses**, and a **6-stage pipeline**.

#### 4.1 Core Architectural Enhancements Over C5x

- **Multi-Bus Architecture (4 Buses: 1 Program + 3 Data):** `PB` (Program Bus), `CB` & `DB` (two Data Read buses), and `EB` (Data Write bus) — enabling two operand reads **plus** one write **plus** one instruction fetch concurrently!
- **40-bit ALU & Dual 40-bit Accumulators (`A`, `B`):** Each split into Guard (`AG/BG`: 39–32), High (`AH/BH`: 31–16), and Low (`AL/BL`: 15–0) for double-precision/adaptive filtering (LMS).
- **17 × 17-bit Multiplier + 40-bit Dedicated Adder:** Supports signed/unsigned mixed multiplies (`MAC`, `MACU`, `MACSU`) and single-cycle MAC with rounding (`MACR`).
- **40-bit Barrel Shifter:** Shifts −16 to +31 bits in a single cycle; includes `EXP` encoder for block floating point.
- **Compare, Select, and Store Unit (CSSU):** Executes an add-compare-select (ACS) Viterbi butterfly step in just **2 cycles** (critical for GSM/CDMA decoders).

---

#### 4.2 Data Addressing Modes of TMS320C54XX

The C54x offers **7 primary data addressing modes** (with 16 indirect sub-modes):

1. **Immediate Addressing:** Constant in instruction (`#k`, 3/5/8/9/16-bit). Example: `LD #24h, A`.
2. **Absolute Addressing:** Full 16-bit address encoded explicitly in the second word:
   - `dmad` (Data-Memory), `pmad` (Program-Memory), `PA` (I/O Port), and `*(lk)` (long constant address).
3. **Accumulator Addressing:** Uses the 24 LSBs of `A` or `B` as a program-memory address (e.g., `READA`, `WRITA` for table lookups).
4. **Direct Addressing:** Uses 7-bit `dma` offset with either **`DP`** (9-bit Data Page Pointer, `CPL=0`) or **`SP`** (16-bit Stack Pointer, `CPL=1` — **C-compiler friendly** stack frames!).
5. **Indirect Addressing:** Uses `AR0–AR7` with **no `ARP` overhead** — each instruction encodes its own 3-bit `ARx` field directly!
   - Key modes: `*ARx` (no mod), `*ARx+` / `*ARx-`, `*ARx+0` / `*ARx-0`, **`*ARx+%` / `*ARx-%`** (circular buffer via **`BK`** size register), **`*ARx+0B` / `*ARx-0B`** (bit-reversed), `*+ARx(lk)` (16-bit offset), `*(ARx+0%)`.
   - **Dual-Operand Indirect (`Xmem`, `Ymem`):** Simultaneously addresses two independent operands (restricted to `AR2–AR5`) over `CB` and `DB` buses in one cycle (e.g., `MAC *AR2+, *AR3+, A`).
6. **Memory-Mapped Register (MMR) Addressing:** Direct access to `0x0000–0x005F` on Page 0 regardless of `DP`/`SP` (`LDM`, `STM`, `MVMM`).
7. **Stack Addressing:** Hardware stack grown downward via 16-bit `SP` (`PSHD`, `POPD`, `CALL`, `RET`, interrupts).

---

#### 4.3 Memory Space of TMS320C54XX

Each C54x provides **192K words** of addressable space partitioned into three 64K × 16-bit spaces (extended program space up to 8M words on devices with `XPC`):
- **Program Space (`0x0000–0xFFFF`):** Controlled by `MP/MC` (Microprocessor vs Microcomputer ROM boot), `OVLY` (maps on-chip DARAM/SARAM into both program and data spaces), and `DROM` (maps on-chip ROM into data space).
- **Data Space (`0x0000–0xFFFF`):** `0x0000–0x005F` reserved for MMRs; `0x0060–0x007F` scratch-pad DARAM; remaining DARAM/SARAM for buffers/stack; external SRAM.
- **I/O Space (`0x0000–0xFFFF`):** Addressed by `PORTR`/`PORTW` and `PA` absolute mode.

---

#### 4.4 Program Control, On-Chip Peripherals & Interrupts

**Program Control Mechanisms:**
- **Program Counter (`PC`)** & **Extended PC (`XPC`)**, **Program Counter Extension** for far calls/branches.
- **Hardware Repeating:**
  - Single-instruction repeat: **`RPT`** (uses `RC` register, repeats next instruction up to 65,536 times).
  - Block repeat: **`RPTB`** (uses **`BRC`**, `RSA` Start Address, `REA` End Address — zero-overhead multi-instruction loops!).
  - Repeat-and-zero: **`RPTZ`** (clears accumulator before repeating `MAC`).
- **Conditional Execution:** `B`, `BC`, `BD` (delayed, executes 2 words after branch with zero flush!), `CALL`, `CC`, `FCALL`, `XC` (executes 1–2 instructions conditionally without branching).

**On-Chip Peripherals:**
- **Software-Programmable Wait-State Generator (`SWWSR`)** & **Bank-Switching Control (`BSCR`)**.
- **Clock Generator / PLL** (programmable multiplier `×1` to `×31`).
- **16-bit Hardware Timer** with 4-bit prescaler (`TIM`, `PRD`, `TCR`).
- **Host Port Interface (HPI-8 / HPI-16)** — multiplexed/non-multiplexed host access to internal RAM.
- **Buffered / Multichannel Buffered Serial Ports (BSP / McBSP)** — auto-buffering DMA-like serial transfer, 128-channel TDM support.
- **6-Channel DMA Controller** — background memory-to-memory and peripheral-to-memory transfers.

**Interrupts on TMS320C54XX:**
- **Sources:** Reset (`RS`), Non-Maskable (`NMI`), External (`INT0–INT3`), Timer (`TINT`), Serial (`BRINT/BXINT`), DMA, HPI, plus 16 Software Interrupts (`INTR k`, `TRAP k`).
- **Control Registers:**
  - **`IFR` (Interrupt Flag Register):** Latches pending maskable interrupts.
  - **`IMR` (Interrupt Mask Register):** Individually enables/masks interrupts.
  - **`INTM` bit in `ST1`:** Global interrupt enable/disable (0 = enabled, 1 = disabled).
  - **`IPTR` bits in `PMST`:** Relocates the 128-word Interrupt Vector Table (`IVT`) on any 128-word page boundary.
- **Interrupt Sequence:** Latch in `IFR` → verify `IMR=1` & `INTM=0` → finish current instruction → push `PC` to stack → set `INTM=1` → jump to `IVT + 4×vector_num` (4 words/vector allows short ISRs or branch) → restore via `RETE` (re-enables `INTM`). Typical hardware latency: **6–8 cycles**.

---

#### 4.5 Pipeline Operation of TMS320C54XX (6 Stages)

| Stage | Name | Activity |
| :---: | :--- | :--- |
| **1** | **Prefetch (`PF`)** | Put `PC` on `PAB` (Program Address Bus) |
| **2** | **Fetch (`F`)** | Read instruction opcode from Program Memory via `PB` |
| **3** | **Decode (`D`)** | Decode opcode, determine addressing mode & operands |
| **4** | **Access (`A`)** | Put operand read address(es) on `CAB`/`DAB` (auto-inc/circular `ARx`!) |
| **5** | **Read (`R`)** | Read operand(s) from memory via `CB`/`DB` (and write address on `EAB`) |
| **6** | **Execute (`E`)** | ALU/MAC/Shifter compute; write result via `EB` |

**Pipeline Protection:** The C54x automatically inserts hardware stall bubbles when a `DB`/`EB` conflict, `MMR` write-then-read, or `ARx` modification immediately precedes an indirect read using that `ARx` (avoiding silent data corruption while keeping code compact).

---

#### Worked Example — Module IV

**Example 4.1 — C54x Circular Buffer `BK` Alignment & External Wait States**
> (a) On a TMS320C54x, `BK = 0x0020` (32 words) and `AR2 = 0x0834`. Determine the circular buffer base address, end address, and the address produced by `*AR2+%`.
> (b) A 100 MHz C54x (\(T_c = 10\text{ ns}\)) accesses external SRAM with \(t_{\text{acc}} = 25\text{ ns}\) and setup margin \(t_m = 5\text{ ns}\). Find the minimum `SWWSR` wait states and compare throughput against zero-wait-state DARAM.

**Solution:**
- **(a)** For \(BK = 32 = 2^5\), the lowest \(k = 5\) bits of `AR2` define the offset inside the buffer and are masked to `0` to form the start address:
  - `AR2 = 0x0834` \(= \texttt{0000 1000 0011 0100}_2\).
  - Mask bottom 5 bits → **`Base = 0x0820`** (`0000 1000 0010 0000`₂).
  - **`End = 0x0820 + 31 = 0x083F`**.
  - Increment `*AR2+%` → `0x0835` (wraps back to `0x0820` after `0x083F`).
- **(b)** Required access window \(= 25 + 5 = 30\text{ ns}\).
  $$W = \left\lceil \frac{t_{\text{acc}} + t_m}{T_c} \right\rceil - 1 = \left\lceil \frac{30}{10} \right\rceil - 1 = 3 - 1 = \mathbf{2\text{ wait states}}$$
  Effective cycle time on external SRAM \(= (1 + 2) \times 10\text{ ns} = 30\text{ ns}\) (**3× slower** than 10 ns zero-wait-state on-chip DARAM).

#### Practice Problems — Module IV
1. What are the circular buffer boundaries if `BK = 0x0010` (16 words) and `AR3 = 0x042B`? *(Ans: Base = `0x0420`, End = `0x042F`)*
2. Why does the C54x support **delayed branches (`BD`)** and how many delay slots follow it? *(Ans: 2 instruction words execute while the branch target is fetched through the 6-stage pipeline, eliminating flush penalties.)*

---

### Module V Notes — Advanced Processors

#### 5.1 Code Composer Studio (CCS)

**Code Composer Studio (CCS)** is Texas Instruments' Eclipse-based **Integrated Development Environment (IDE)** for the TMS320 DSP family (C54x, C55x, C6x, etc.).

**Key Features & Real-Time Debug Workflow:**
- **Toolchain Integration:** Editor, optimizing C/C++ compiler, assembler, linker (`.cmd` memory placement), and library manager.
- **JTAG Emulation & RTDX (Real-Time Data Exchange):** Streams live variables, signals, and host-to-target control data over JTAG **without halting** the DSP.
- **DSP/BIOS (Real-Time Kernel):** Lightweight preemptive RTOS providing threads (HWI, SWI, TSK, IDL), periodic functions, memory pools, and instrumentation logs.
- **Debugging & Visualization:** Breakpoints, **probe points** (inject/extract PC files on the fly into running buffers), **time/frequency-domain FFT plotting**, **memory/register windows**, and **code-coverage/cycle-count profiler**.
- **GEL (General Extension Language):** Scriptable menus for initializing PLLs, EMIF wait states, and memory maps automatically at target connect.

---

#### 5.2 Architecture of TMS320C6X (VelociTI VLIW)

The **TMS320C6x** family (**C62x** fixed-point, **C67x** IEEE floating-point, **C64x** high-speed fixed-point) pioneers TI's **VelociTI VLIW** architecture—executing up to **8 instructions per clock cycle**.

**Core Components:**
- **256-bit Fetch Packet:** Eight 32-bit instructions fetched every cycle from program memory/L1P cache.
  - The LSB (`p`-bit) of each instruction marks whether the next instruction executes **in parallel** (`p = 1`) as part of the same **Execute Packet** (1 to 8 instructions).
- **Dual Symmetric Data Paths (Side A & Side B):**
  - Each side contains a **Register File** of **16 × 32-bit registers** (`A0–A15`, `B0–B15`; 32 total on C62x/C67x, 64 on C64x) — odd/even pairs hold 40-bit fixed or 64-bit double-precision values.
  - **8 Functional Units (4 per side):**
    - **`.L1, .L2`:** 32/40-bit ALU, saturation, compare, norm, floating-point add/sub (C67x).
    - **`.S1, .S2`:** 32-bit shifts, branches, bit manipulation, 32-bit ALU, float reciprocal/branch (C67x).
    - **`.M1, .M2`:** \(16 \times 16\)-bit multiply (fixed) and 32/64-bit float multiply (C67x).
    - **`.D1, .D2`:** 32-bit add/sub, address calculations, circular/linear load/store.
  - **Two Cross-Paths (`1X`, `2X`):** Allow Side A units to read one operand per cycle from Register File B, and vice versa.
- **Pipeline Depth (C62x/C67x = 11 Stages):**
  - **Program Fetch (4):** `PG` (Generate), `PS` (Send), `PW` (Wait), `PR` (Receive).
  - **Program Decode (2):** `DP` (Dispatch), `DC` (Decode).
  - **Execute (5):** `E1–E5` (most instructions finish in `E1`; multiplies take `E1–E2`; branches `E1–E6`; loads `E1–E5` — compiler schedules explicit **delay slots**!).
- **Memory Hierarchy:** Separate L1P/L1D caches, unified L2 SRAM/cache, and External Memory Interface (EMIF) + multi-channel EDMA.
- **Conditional Execution:** Almost every instruction can be **predicated** on `A1, A2, B0, B1, B2` (avoiding branch stalls in short `if/else` blocks!).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 262" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="390" y="21" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">TMS320C6x VelociTI VLIW Architecture (Dual Data Paths &amp; 8 Functional Units)</text><!-- Top: Fetch & Dispatch --><rect x="145" y="34" width="490" height="32" rx="6" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.6"/><text x="390" y="54" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700" font-family="sans-serif">256-bit Program Fetch Packet → Instruction Dispatch (PG·PS·PW·PR·DP·DC)</text><!-- Arrows to Side A & Side B --><line x1="250" y1="66" x2="205" y2="88" stroke="#f59e0b" stroke-width="1.6"/><polygon points="202,90 211,90 207,82" fill="#f59e0b"/><line x1="530" y1="66" x2="575" y2="88" stroke="#f59e0b" stroke-width="1.6"/><polygon points="578,90 573,82 569,90" fill="#f59e0b"/><!-- Side A Container --><rect x="26" y="92" width="332" height="142" rx="8" fill="rgba(59,130,246,0.05)" stroke="#3b82f6" stroke-width="1.5"/><text x="192" y="110" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700" font-family="sans-serif">Data Path A (Side A)</text><!-- Reg File A --><rect x="44" y="122" width="296" height="28" rx="4" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="1.3"/><text x="192" y="140" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700" font-family="sans-serif">Register File A (A0–A15, 16 × 32-bit)</text><!-- 4 Units Side A --><rect x="44" y="168" width="66" height="50" rx="5" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.4"/><text x="77" y="191" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="700" font-family="sans-serif">.L1</text><text x="77" y="206" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">ALU / Norm</text><rect x="120" y="168" width="66" height="50" rx="5" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.4"/><text x="153" y="191" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700" font-family="sans-serif">.S1</text><text x="153" y="206" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">Shift / Br</text><rect x="196" y="168" width="66" height="50" rx="5" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.4"/><text x="229" y="191" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700" font-family="sans-serif">.M1</text><text x="229" y="206" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">Multiply</text><rect x="272" y="168" width="68" height="50" rx="5" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.4"/><text x="306" y="191" text-anchor="middle" fill="#ef4444" font-size="11" font-weight="700" font-family="sans-serif">.D1</text><text x="306" y="206" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">Load / Store</text><!-- Bus connectors A --><line x1="77" y1="150" x2="77" y2="168" stroke="currentColor" stroke-width="1.3"/><line x1="153" y1="150" x2="153" y2="168" stroke="currentColor" stroke-width="1.3"/><line x1="229" y1="150" x2="229" y2="168" stroke="currentColor" stroke-width="1.3"/><line x1="306" y1="150" x2="306" y2="168" stroke="currentColor" stroke-width="1.3"/><!-- Cross Paths 1X / 2X --><line x1="358" y1="136" x2="422" y2="136" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4,2"/><polygon points="422,136 413,131 413,141" fill="#f59e0b"/><polygon points="358,136 367,131 367,141" fill="#f59e0b"/><text x="390" y="128" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-weight="700" font-family="sans-serif">1X / 2X</text><text x="390" y="150" text-anchor="middle" fill="currentColor" font-size="7.5" font-family="sans-serif">Cross-Paths</text><!-- Side B Container --><rect x="422" y="92" width="332" height="142" rx="8" fill="rgba(16,185,129,0.05)" stroke="#10b981" stroke-width="1.5"/><text x="588" y="110" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="700" font-family="sans-serif">Data Path B (Side B)</text><!-- Reg File B --><rect x="440" y="122" width="296" height="28" rx="4" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.3"/><text x="588" y="140" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700" font-family="sans-serif">Register File B (B0–B15, 16 × 32-bit)</text><!-- 4 Units Side B --><rect x="440" y="168" width="68" height="50" rx="5" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.4"/><text x="474" y="191" text-anchor="middle" fill="#ef4444" font-size="11" font-weight="700" font-family="sans-serif">.D2</text><text x="474" y="206" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">Load / Store</text><rect x="518" y="168" width="66" height="50" rx="5" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.4"/><text x="551" y="191" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700" font-family="sans-serif">.M2</text><text x="551" y="206" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">Multiply</text><rect x="594" y="168" width="66" height="50" rx="5" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.4"/><text x="627" y="191" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700" font-family="sans-serif">.S2</text><text x="627" y="206" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">Shift / Br</text><rect x="670" y="168" width="66" height="50" rx="5" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.4"/><text x="703" y="191" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="700" font-family="sans-serif">.L2</text><text x="703" y="206" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">ALU / Norm</text><!-- Bus connectors B --><line x1="474" y1="150" x2="474" y2="168" stroke="currentColor" stroke-width="1.3"/><line x1="551" y1="150" x2="551" y2="168" stroke="currentColor" stroke-width="1.3"/><line x1="627" y1="150" x2="627" y2="168" stroke="currentColor" stroke-width="1.3"/><line x1="703" y1="150" x2="703" y2="168" stroke="currentColor" stroke-width="1.3"/><!-- Bottom Legend --><text x="390" y="251" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">At 200 MHz (C6201): 8 × 200 = 1600 MIPS peak | 2 × 200 = 400 MMACS | .D1/.D2 feed L1D Cache/RAM &amp; L2/EMIF</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 1.5: TMS320C6x VelociTI VLIW architecture with 256-bit fetch packet dispatching up to 8 instructions simultaneously across dual register files (A and B) and 8 functional units (.L, .S, .M, .D).</figcaption></figure>

---

#### 5.3 Architecture of Motorola DSP563XX (24-bit Fixed-Point)

The **Motorola (now NXP) DSP563xx** family (e.g., DSP56301, DSP56303, DSP56309) targets **high-fidelity audio** (24-bit dynamic range = **144 dB**!), wireless base stations, and telecom modems.

**Key Architectural Features:**
- **True 24-bit Fixed-Point Data Word:** Eliminates the 16-bit audio noise floor without requiring full floating-point silicon overhead.
- **Triple Independent Memory Spaces (`P`, `X`, `Y`) + Separate Buses:** Program (`P`), Data `X`, and Data `Y` (all 24-bit wide, each with dedicated 24-bit address/data buses — **full 3-bus Harvard**!), ideal for storing complex FFT real/imaginary parts or FIR samples/coefficients concurrently.
- **56-bit Accumulators (`A` and `B`):** \(24 \times 24 \to 48\)-bit product + **8 extension/guard bits** (`A2:A1:A0` = 8 + 24 + 24 = 56 bits!).
- **7-Stage Instruction Pipeline:** Prefetch → Fetch → Decode → Address Gen → Operand Read → Execute → Writeback; supports `DO`/`REP` zero-overhead hardware loops and **16-bit hardware Barrel Shifter / Bit-field unit**.
- **Address Generation Unit (`AGU`):** 8 × 24-bit address (`R0–R7`), offset (`N0–N7`), and modifier (`M0–M7`) registers supporting linear, **modulo (arbitrary non-power-of-2 length)**, and bit-reversed addressing.
- **Rich Peripherals:** **6-channel DMA**, **OnCE (On-Chip Emulation)** JTAG debug port, **ESSI** (Enhanced Synchronous Serial Interface), **HI08/PCI** host interface, **SCI**, and triple timers. Certain variants (e.g., DSP56307) add an **EFCOP** (Enhanced Filter Coprocessor) executing FIR/IIR filtering completely off-core!

---

#### 5.4 Comprehensive Comparison of DSP Family Processors

| Parameter | TMS320C5x | TMS320C54xx | TMS320C62x / C67x | ADSP-21xx | ADSP-210xx (SHARC) | Motorola DSP563xx |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Word Width & Type** | 16-b Fixed | 16-b Fixed | 32-b Fixed / Float | 16-b Fixed | 32/40-b Float | 24-b Fixed |
| **Architecture** | Modified Harvard | Adv. Harvard (4-bus) | **VelociTI VLIW** | Modified Harvard | **Super Harvard** | 3-Space Harvard (`P,X,Y`) |
| **Accumulator Width** | 32-bit (1) | 40-bit (2: A, B) | 40-b (pair) / 64-b | 40-bit (MR) | 32/40-b Reg File | **56-bit (2: A, B)** |
| **Pipeline Stages** | 4 | 6 | 11 | 3 | 3 | 7 |
| **MAC Units / Cycle** | 1 | 1 (+CSSU) | **2 (`.M1, .M2`)** | 1 | 1 (+ALU parallel) | 1 (+EFCOP opt.) |
| **Instruction Width** | 16-bit | 16-bit | 32-b (256-b pkt) | 24-bit | 48-bit | 24-bit |
| **Key Differentiator** | Low cost, `MACD` | Low power, telecom | Extreme throughput | Algebraic asm, I-cache | Multiprocessing, links | 24-b audio (144 dB DR) |

---

#### Worked Example — Module V

**Example 5.1 — TMS320C6201 VLIW Dot Product & C67x Peak Performance**
> (a) A TMS320C6201 runs at 200 MHz (\(T_c = 5\text{ ns}\)). Compute its peak MIPS and peak 16-bit MMACS.
> (b) A 256-tap dot product \(\sum_{k=0}^{255} x[k] h[k]\) is split across Side A (even indices) and Side B (odd indices) via software pipelining so the 1-cycle loop kernel performs 2 MACs/cycle. Estimate total time assuming 10 prolog/epilog cycles. Compare against a 100 MHz single-MAC C54x (1 MAC/cycle).

**Solution:**
- **(a)** With 8 functional units and 2 multipliers (`.M1`, `.M2`):
  $$\text{Peak MIPS} = 8 \times 200 = \mathbf{1600\text{ MIPS}}, \qquad \text{Peak MMACS} = 2 \times 200 = \mathbf{400\text{ MMACS}}$$
  *(Note: On a floating-point C67x at 200 MHz, 6 units `.L1,.L2,.S1,.S2,.M1,.M2` execute FP ops → \(6 \times 200 = \mathbf{1200\text{ MFLOPS}}\).)*
- **(b)** Steady-state loop cycles \(= 256 / 2 = 128\text{ cycles}\).
  Total C6201 cycles \(= 128 + 10 = 138\text{ cycles}\) → \(138 \times 5\text{ ns} = \mathbf{0.69\ \mu\text{s}}\).
  Single-MAC C54x (100 MHz, \(T_c = 10\text{ ns}\)): \(256 \times 10\text{ ns} = \mathbf{2.56\ \mu\text{s}}\) (ignoring loop overhead).
  Speedup \(= 2.56 / 0.69 = \mathbf{3.71\times}\) faster on the C6201!

#### Practice Problems — Module V
1. What is the dynamic range (in dB) of the Motorola DSP563xx's 24-bit data path versus a 16-bit TMS320C54x? *(Ans: \(6.02 \times 24 = 144.48\text{ dB}\) vs \(6.02 \times 16 = 96.32\text{ dB}\); a 48.16 dB advantage)*
2. In the TMS320C6x fetch packet, explain the purpose of the `p`-bit (bit 0) in each 32-bit instruction word. *(Ans: If `p = 1`, the next instruction executes in parallel in the same execute packet; `p = 0` ends the current execute packet.)*
