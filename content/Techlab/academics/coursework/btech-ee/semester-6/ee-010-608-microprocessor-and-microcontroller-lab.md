---
title: "EE 010 608 — Microprocessor and Microcontroller Lab"
linkTitle: "Microprocessor and Microcontroller Lab"
weight: 130
description: "MGU B.Tech EE (2010 Scheme) · Semester 6 · EE 010 608 — Microprocessor and Microcontroller Lab (2 credits)."
tags: ["B.Tech EE", "Semester 6", "Lab", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 608`
- **Semester:** Semester 6
- **Category:** Lab
- **Credits:** 2
- **Teaching Scheme:** 3 hours practical per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (p. 65)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To provide experience in the programming of 8085 microprocessor and 8051
microcontroller
- To familiarize with the interfacing applications of 8085 microprocessor and 8051
microcontroller.

1. 8085 assembly language programming experiments

a. 8-bit and 16 bit arithmetic operations
b. Sorting
c. BCD to binary and binary to BCD conversion
d. Finding square root of a number
e. Finding out square root of a number using look-up table
f. Setting up time delay and square wave generation
g. Interfacing of switch and LED
h. Traffic control signals

2. 8051 programming

a. Setting up time delay using timer and square wave generation
b. Interfacing LEDs
c. Interfacing Hex keyboard
d. Interfacing LCD display
e. Interfacing electromechanical and static relay
f. Interfacing DC motor with MOSFET switches and opto-isolator

3. Mini Project
The students are expected to do a mini project in the area of microprocessors
/microcontrollers and should be evaluated separately and considered for internal
assessment.

Reference:
Satish Shah, 8051 Microcontroller , Oxford Higher Education

Note : Internal assessment mark for the laboratory work ( Part 1 & Part2) is 60 %
and for the mini project (Part 3) is 40 %.

## Notes & Resources

> **Conventions:** All 8085 programs use Intel mnemonics with `H` suffix for hexadecimal (`4100H`) and typical lab kit RAM starting at `4100H` / `4200H`. All 8051 timer calculations assume an **`11.0592 MHz`** crystal (1 machine cycle = \(12/11.0592\ \mathrm{MHz} = 1.085\ \mu\mathrm{s}\)).

---

## Part 1: 8085 Assembly Language Programming Experiments

### Experiment 1a: 8-bit and 16-bit Arithmetic Operations

**Aim:** To write and execute 8085 ALP routines for 8-bit addition (with carry), 8-bit subtraction (with borrow), 8-bit multiplication (repeated addition), and 16-bit addition.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="mp1a" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0, 7 3.5, 0 7" fill="currentColor"/></marker></defs>
  <rect x="20" y="34" width="145" height="52" rx="7" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="92" y="57" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">Load Operands</text>
  <text x="92" y="73" text-anchor="middle" fill="currentColor" font-size="9.5">4200H, 4201H</text>
  <rect x="200" y="34" width="160" height="52" rx="7" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="280" y="57" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">ALU Operation</text>
  <text x="280" y="73" text-anchor="middle" fill="currentColor" font-size="9.5">ADD / SUB / DAD D</text>
  <rect x="395" y="34" width="150" height="52" rx="7" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="470" y="57" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">Check Carry CY</text>
  <text x="470" y="73" text-anchor="middle" fill="currentColor" font-size="9.5">INR C if CY = 1</text>
  <rect x="580" y="34" width="140" height="52" rx="7" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="650" y="57" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700">Store Result</text>
  <text x="650" y="73" text-anchor="middle" fill="currentColor" font-size="9.5">4202H (LSB), 4203H</text>
  <line x1="165" y1="60" x2="196" y2="60" stroke="currentColor" stroke-width="1.3" marker-end="url(#mp1a)"/>
  <line x1="360" y1="60" x2="391" y2="60" stroke="currentColor" stroke-width="1.3" marker-end="url(#mp1a)"/>
  <line x1="545" y1="60" x2="576" y2="60" stroke="currentColor" stroke-width="1.3" marker-end="url(#mp1a)"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1a: Execution flow for 8-bit and 16-bit 8085 arithmetic operations with carry handling.</figcaption></figure>

```asm
; --- 8-bit Addition with Carry (4200H + 4201H -> 4202H sum, 4203H carry) ---
        LXI H, 4200H    ; Point to first operand
        MOV A, M        ; A <- op1
        INX H           ; Point to second operand
        MVI C, 00H      ; Clear carry counter
        ADD M           ; A <- op1 + op2
        JNC SKIP        ; Jump if CY = 0
        INR C           ; Else C <- 01H
SKIP:   INX H
        MOV M, A        ; Store sum at 4202H
        INX H
        MOV M, C        ; Store carry at 4203H
        HLT

; --- 16-bit Addition ([4200H-4201H] + [4202H-4203H] -> [4204H-4205H], CY -> 4206H) ---
        LHLD 4200H      ; HL <- 16-bit op1 (little-endian)
        XCHG            ; DE <- op1
        LHLD 4202H      ; HL <- 16-bit op2
        MVI C, 00H
        DAD D           ; HL <- HL + DE (affects CY flag only)
        JNC SAVE16
        INR C
SAVE16: SHLD 4204H      ; Store 16-bit sum
        MOV A, C
        STA 4206H       ; Store carry byte
        HLT
```

**Observation Table:**

| Operation | Input 1 | Input 2 | Expected Result | Observed Result | Flags (CY/Z) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| 8-bit ADD | `95H` | `8AH` | `1FH`, CY=`01H` | | |
| 8-bit SUB | `32H` | `50H` | `E2H` (−1EH), CY=`01H` | | |
| 16-bit ADD | `4520H` | `C8E5H` | `0E05H`, CY=`01H` | | |

**Viva-Voce Q&A:**
1. *Which flags are affected by `DAD D`?* — Only the **Carry (`CY`)** flag.
2. *Why is `4200H` the low byte in `LHLD 4200H`?* — The 8085 uses **little-endian** byte ordering (LSB at lower address, MSB at higher address).
3. *How does the 8085 perform subtraction internally?* — Two's complement addition; `CY` acts as a borrow flag (set to 1 when result is negative).

---

### Experiment 1b: Sorting an Array (Ascending / Descending)

**Aim:** To sort an array of \(N\) 8-bit unsigned bytes stored in memory using bubble sort.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="mp1b" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0, 7 3.5, 0 7" fill="currentColor"/></marker></defs>
  <rect x="20" y="34" width="145" height="52" rx="7" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="92" y="57" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">Outer Pass (C)</text>
  <text x="92" y="73" text-anchor="middle" fill="currentColor" font-size="9.5">N - 1 passes</text>
  <rect x="200" y="34" width="160" height="52" rx="7" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="280" y="57" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">Compare Pair</text>
  <text x="280" y="73" text-anchor="middle" fill="currentColor" font-size="9.5">CMP M (A vs [HL+1])</text>
  <rect x="395" y="34" width="150" height="52" rx="7" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="470" y="57" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700">Swap if A &gt; M</text>
  <text x="470" y="73" text-anchor="middle" fill="currentColor" font-size="9.5">(Use JNC for Desc.)</text>
  <rect x="580" y="34" width="140" height="52" rx="7" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="650" y="57" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700">Loop Until C=0</text>
  <text x="650" y="73" text-anchor="middle" fill="currentColor" font-size="9.5">Array Sorted In-Place</text>
  <line x1="165" y1="60" x2="196" y2="60" stroke="currentColor" stroke-width="1.3" marker-end="url(#mp1b)"/>
  <line x1="360" y1="60" x2="391" y2="60" stroke="currentColor" stroke-width="1.3" marker-end="url(#mp1b)"/>
  <line x1="545" y1="60" x2="576" y2="60" stroke="currentColor" stroke-width="1.3" marker-end="url(#mp1b)"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1b: In-place bubble sort flowchart for 8085 (ascending order; invert <code>JC</code> to <code>JNC</code> for descending).</figcaption></figure>

```asm
; Count N at 4200H; array at 4201H .. 4200H+N (Ascending order)
        LXI H, 4200H
        MOV C, M        ; C = outer count (N)
        DCR C           ; N - 1 passes
OUTER:  MOV D, C        ; D = inner comparison count
        LXI H, 4201H    ; Start of array
INNER:  MOV A, M        ; A = arr[i]
        INX H
        CMP M           ; Compare arr[i] with arr[i+1]
        JC NOSWAP       ; If arr[i] < arr[i+1], no swap (change to JNC for descending)
        JZ NOSWAP       ; If equal, no swap
        MOV B, M        ; Swap arr[i] and arr[i+1]
        MOV M, A
        DCX H
        MOV M, B
        INX H
NOSWAP: DCR D
        JNZ INNER
        DCR C
        JNZ OUTER
        HLT
```

**Observation Table:**

| Array Length `N` | Unsorted Input (`4201H..`) | Expected Ascending | Observed Output |
| :---: | :---: | :---: | :---: |
| `05H` | `45, 12, 8A, 03, 2F` | `03, 12, 2F, 45, 8A` | |

**Viva-Voce Q&A:**
1. *Does `CMP M` alter the Accumulator?* — No; it performs a non-destructive `A - M` solely to update flags (`CY`, `Z`, `S`, `P`, `AC`).
2. *How many comparisons does bubble sort perform in total for \(N\) elements?* — \(N(N-1)/2\) comparisons (\(O(N^2)\)).

---

### Experiment 1c: BCD to Binary and Binary to BCD Conversion

**Aim:** To convert a 2-digit packed BCD number (`4200H`) to binary (`4201H`), and an 8-bit binary number (`4200H`) to unpacked BCD digits (`4201H`–`4203H`).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 115" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="28" y="26" width="320" height="62" rx="7" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="188" y="49" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700">BCD -&gt; Binary</text>
  <text x="188" y="70" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">bin = (MSB_nibble * 10) + LSB_nibble</text>
  <rect x="392" y="26" width="320" height="62" rx="7" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.4"/>
  <text x="552" y="49" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">Binary -&gt; Unpacked BCD</text>
  <text x="552" y="70" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">Count subtractions by 100 (64H), then 10 (0AH)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1c: Algorithmic mapping for packed BCD-to-binary and 8-bit binary-to-BCD conversions.</figcaption></figure>

```asm
; --- Packed BCD (4200H) -> Binary (4201H) ---
        LDA 4200H       ; e.g., 59H (BCD 59)
        MOV B, A
        ANI 0FH         ; Mask lower nibble (units = 9)
        MOV C, A
        MOV A, B
        ANI 0F0H        ; Mask upper nibble (tens << 4)
        RRC
        RRC
        RRC
        RRC             ; A = tens digit (5)
        MOV E, A
        MVI A, 00H
        MVI D, 0AH      ; Multiply tens by 10
MUL10:  ADD E
        DCR D
        JNZ MUL10
        ADD C           ; A = tens*10 + units = 3BH
        STA 4201H
        HLT

; --- Binary (4200H) -> Unpacked BCD (4201H=Hundreds, 4202H=Tens, 4203H=Units) ---
        LDA 4200H       ; e.g., FFH (255)
        MVI B, 00H      ; Hundreds counter
HUND:   CPI 64H         ; Compare with 100
        JC DO_TEN
        SUI 64H
        INR B
        JMP HUND
DO_TEN: MVI C, 00H      ; Tens counter
TENS:   CPI 0AH         ; Compare with 10
        JC DONE_BCD
        SUI 0AH
        INR C
        JMP TENS
DONE_BCD:
        STA 4203H       ; Units
        MOV A, C
        STA 4202H       ; Tens
        MOV A, B
        STA 4201H       ; Hundreds
        HLT
```

**Observation Table:**

| Conversion | Input (`4200H`) | Expected Output | Observed Output |
| :--- | :---: | :---: | :---: |
| BCD → Binary | `59H` | `3BH` | |
| BCD → Binary | `99H` | `63H` | |
| Binary → BCD | `FFH` (255) | `02H, 05H, 05H` | |

**Viva-Voce Q&A:**
1. *What is the maximum valid 8-bit packed BCD value?* — `99H` (decimal 99); nibbles `AH`–`FH` are invalid BCD digits.
2. *What is the purpose of the `DAA` instruction?* — Decimal Adjust Accumulator corrects binary addition results into valid packed BCD using the `AC` and `CY` flags.

---

### Experiment 1d: Finding Square Root of a Number (Iterative Odd Subtraction)

**Aim:** To compute the integer square root \(\lfloor\sqrt{N}\rfloor\) of an 8-bit number using the identity \(\sum_{k=1}^{m}(2k-1) = m^2\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 105" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="30" y="24" width="680" height="58" rx="7" fill="rgba(139,92,246,0.08)" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="370" y="48" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="700">Successive Odd Subtraction: N=25 -&gt; 25-1=24 (1) -&gt; 24-3=21 (2) -&gt; 21-5=16 (3) -&gt; 16-7=9 (4) -&gt; 9-9=0 (5)</text>
  <text x="370" y="68" text-anchor="middle" fill="currentColor" font-size="10">Subtract 1, 3, 5, 7, ... until A &lt; odd; count C = integer square root</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1d: Successive odd-number subtraction method for integer square root on 8085.</figcaption></figure>

```asm
; Input N at 4200H -> floor(sqrt(N)) at 4201H
        LDA 4200H
        MVI B, 01H      ; First odd number = 1
        MVI C, 00H      ; Root counter
SQRT_L: CMP B           ; Is A < B?
        JC SQ_END       ; Stop when remainder < next odd number
        SUB B           ; A = A - odd
        INR C           ; Root++
        INR B
        INR B           ; Next odd number (B += 2)
        JMP SQRT_L
SQ_END: MOV A, C
        STA 4201H
        HLT
```

**Observation Table:**

| Input `N` (Dec / Hex) | Expected \(\lfloor\sqrt{N}\rfloor\) | Observed (`4201H`) |
| :---: | :---: | :---: |
| 25 (`19H`) | `05H` | |
| 81 (`51H`) | `09H` | |
| 50 (`32H`) | `07H` | |

**Viva-Voce Q&A:**
1. *Why do we check `CMP B / JC` before `SUB B`?* — Prevents underflow for non-perfect squares (e.g., 50 → stops at root 7 with remainder 1).
2. *Maximum integer root for an 8-bit unsigned input (0–255)?* — `15` (`0FH`), since \(15^2 = 225 \le 255 < 16^2 = 256\).

---

### Experiment 1e: Finding Square Root Using a Look-Up Table

**Aim:** To find the integer square root of a number (e.g., `0`–`15` squared values or direct 16-entry table of roots) in \(O(1)\) or short table search using a pre-stored Look-Up Table (LUT) at `4300H`.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 110" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="30" y="24" width="210" height="62" rx="6" fill="rgba(59,130,246,0.10)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="135" y="48" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">Input X (00H..0FH)</text>
  <text x="135" y="68" text-anchor="middle" fill="currentColor" font-size="9.5">Base = 4300H, Offset = X</text>
  <rect x="290" y="24" width="420" height="62" rx="6" fill="rgba(16,185,129,0.10)" stroke="#10b981" stroke-width="1.4"/>
  <text x="500" y="48" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">LUT @ 4300H: Perfect Squares [00, 01, 04, 09, 10, 19, 24, 31, 40, ...]</text>
  <text x="500" y="68" text-anchor="middle" fill="currentColor" font-size="9.5">Match input N with M; index C gives exact sqrt(N) immediately</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1e: Look-Up Table (LUT) indexing trades small ROM/RAM storage for constant/fast execution speed.</figcaption></figure>

```asm
; Input perfect square at 4200H (0,1,4,9,...,225); LUT of 16 squares at 4300H..430FH
        LDA 4200H       ; Target square N
        LXI H, 4300H    ; LUT start address
        MVI C, 00H      ; Index (candidate root 0..15)
        MVI B, 10H      ; 16 table entries
LUT_S:  CMP M           ; Compare N with C^2
        JZ FOUND
        INX H
        INR C
        DCR B
        JNZ LUT_S
        MVI C, 0FFH     ; Not found marker
FOUND:  MOV A, C
        STA 4201H
        HLT
```

**Observation Table:**

| Input `N` (`4200H`) | LUT Address Matched | Root Output (`4201H`) |
| :---: | :---: | :---: |
| `24H` (36) | `4306H` | `06H` |
| `64H` (100) | `430AH` | `0AH` |
| `E1H` (225) | `430FH` | `0FH` |

**Viva-Voce Q&A:**
1. *Main advantage of a LUT over iterative computation?* — Deterministic, ultra-fast execution (ideal for real-time sine/PWM generation and protection relays).
2. *Main trade-off of LUTs?* — Consumes additional ROM/RAM memory proportional to input domain size.

---

### Experiment 1f: Setting Up Time Delay and Square Wave Generation

**Aim:** To generate a precise software time delay using nested register loops and output a square wave on the 8085 **SOD** pin (or 8255 Port A) for CRO measurement.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 125" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="370" y="20" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700">SOD Pin Square Wave Output (SIM: C0H = High, 40H = Low)</text>
  <polyline points="55,88 55,44 195,44 195,88 335,88 335,44 475,44 475,88 615,88 615,44 695,44" fill="none" stroke="#10b981" stroke-width="2.4"/>
  <text x="125" y="39" text-anchor="middle" fill="#10b981" font-size="9.5">T/2 (Delay)</text>
  <text x="265" y="104" text-anchor="middle" fill="#ef4444" font-size="9.5">T/2 (Delay)</text>
  <text x="585" y="108" fill="currentColor" font-size="9">Total Period T = 2 * T_delay</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1f: 50% duty-cycle square wave generated via the 8085 SOD pin using the <code>SIM</code> instruction.</figcaption></figure>

```asm
; Generate square wave on SOD pin (6 MHz crystal -> 3 MHz clock, T_state = 0.333 us)
START:  MVI A, 0C0H     ; D7=1 (SOD data), D6=1 (SOE enable)
        SIM             ; Set SOD = 1
        CALL DELAY
        MVI A, 40H      ; D7=0 (SOD data), D6=1 (SOE enable)
        SIM             ; Set SOD = 0
        CALL DELAY
        JMP START

DELAY:  LXI B, 01F4H    ; Count N = 500 (10 T)
DLOOP:  DCX B           ; 6 T
        MOV A, B        ; 4 T
        ORA C           ; 4 T
        JNZ DLOOP       ; 10 T (7 T on final)
        RET             ; 10 T  (~4.0 ms per half-cycle -> ~125 Hz)
```

**Observation Table:**

| Loop Count `BC` (Hex / Dec) | Calculated Half-Period \(T/2\) (ms) | Measured \(T\) on CRO (ms) | Measured Freq. (Hz) |
| :---: | :---: | :---: | :---: |
| `01F4H` (500) | ~4.0 ms | | |
| `04E2H` (1250) | ~10.0 ms | | |

**Viva-Voce Q&A:**
1. *Why do we use `MOV A, B / ORA C` after `DCX B`?* — `DCX B` is a 16-bit decrement that does **not** update the Zero flag (`Z`).
2. *Internal clock frequency of an 8085 with a \(6\ \mathrm{MHz}\) crystal?* — \(3\ \mathrm{MHz}\) (crystal frequency divided by 2 internally).

---

### Experiment 1g: Interfacing of Switch and LED (Using 8255 PPI)

**Aim:** To interface an 8-bit DIP switch bank to 8255 **Port A** (input) and 8 LEDs to **Port B** (output) in Mode 0 and mirror the switch status onto the LEDs.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 140" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="mp1g" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0, 7 3.5, 0 7" fill="currentColor"/></marker></defs>
  <rect x="24" y="34" width="130" height="72" rx="7" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="89" y="64" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">8x DIP Switches</text>
  <text x="89" y="83" text-anchor="middle" fill="currentColor" font-size="9">Pull-up 10k to +5V</text>

  <rect x="220" y="26" width="160" height="88" rx="7" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="300" y="54" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">8255A PPI</text>
  <text x="300" y="73" text-anchor="middle" fill="currentColor" font-size="9.5">PA = Input (80H)</text>
  <text x="300" y="90" text-anchor="middle" fill="currentColor" font-size="9.5">PB = Output (81H)</text>
  <text x="300" y="106" text-anchor="middle" fill="#8b5cf6" font-size="9">CWR = 83H (90H)</text>

  <rect x="446" y="34" width="130" height="72" rx="7" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="511" y="64" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">8x LEDs</text>
  <text x="511" y="83" text-anchor="middle" fill="currentColor" font-size="9">330 ohm series R</text>

  <rect x="612" y="34" width="106" height="72" rx="7" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="665" y="64" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700">8085 CPU</text>
  <text x="665" y="83" text-anchor="middle" fill="currentColor" font-size="9">AD0-AD7 Bus</text>

  <line x1="154" y1="70" x2="216" y2="70" stroke="currentColor" stroke-width="1.4" marker-end="url(#mp1g)"/>
  <line x1="380" y1="70" x2="442" y2="70" stroke="currentColor" stroke-width="1.4" marker-end="url(#mp1g)"/>
  <line x1="612" y1="70" x2="384" y2="70" stroke="#8b5cf6" stroke-width="1.2" stroke-dasharray="4,3"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1g: 8085 switch-and-LED interfacing through Intel 8255A PPI configured in Mode 0 (CWR = <code>90H</code>).</figcaption></figure>

```asm
; Example kit port addresses: PA=80H, PB=81H, PC=82H, CWR=83H
        MVI A, 90H      ; Mode 0: PA=Input, PB=Output, PC=Output
        OUT 83H         ; Write Control Word Register
POLL:   IN 80H          ; Read 8-bit switch bank
        OUT 81H         ; Drive LEDs on Port B
        JMP POLL
```

**Observation Table:**

| Switch Pattern (`PA`, Hex) | Binary (`D7..D0`) | Observed LED Pattern (`PB`) |
| :---: | :---: | :---: |
| `55H` | `0101 0101` | |
| `AAH` | `1010 1010` | |
| `FFH` | `1111 1111` | |

**Viva-Voce Q&A:**
1. *Decode control word `90H` for 8255A.* — `1001 0000`: I/O mode (`D7=1`), Group A Mode 0 (`D6D5=00`), PA Input (`D4=1`), PC upper Output (`D3=0`), Group B Mode 0 (`D2=0`), PB Output (`D1=0`), PC lower Output (`D0=0`).
2. *Why are pull-up resistors needed on mechanical switches?* — Prevent floating high-impedance inputs that cause erratic logic reads when switches are open.

---

### Experiment 1h: Traffic Control Signals (Using 8255 PPI)

**Aim:** To simulate a 4-way junction traffic light controller (North, South, East, West: Red/Yellow/Green) via 8255 Ports A and B with programmed state delays.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 130" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="24" y="34" width="150" height="58" rx="7" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.5"/>
  <text x="99" y="59" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">State 1 (NS Green)</text>
  <text x="99" y="76" text-anchor="middle" fill="currentColor" font-size="9">EW Red — 5 s</text>
  <rect x="206" y="34" width="150" height="58" rx="7" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="281" y="59" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">State 2 (NS Amber)</text>
  <text x="281" y="76" text-anchor="middle" fill="currentColor" font-size="9">EW Red — 2 s</text>
  <rect x="388" y="34" width="150" height="58" rx="7" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.5"/>
  <text x="463" y="59" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">State 3 (EW Green)</text>
  <text x="463" y="76" text-anchor="middle" fill="currentColor" font-size="9">NS Red — 5 s</text>
  <rect x="570" y="34" width="146" height="58" rx="7" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="643" y="59" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">State 4 (EW Amber)</text>
  <text x="643" y="76" text-anchor="middle" fill="currentColor" font-size="9">NS Red — 2 s</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1h: Finite-state machine (FSM) timing cycle for a 4-way traffic light controller.</figcaption></figure>

```asm
; PA bit mapping: D0=NS_G, D1=NS_Y, D2=NS_R, D3=EW_G, D4=EW_Y, D5=EW_R
        MVI A, 80H      ; All 8255 ports = Output
        OUT 83H
CYCLE:  MVI A, 21H      ; NS Green (D0=1), EW Red (D5=1)
        OUT 80H
        CALL DELAY_LONG
        MVI A, 22H      ; NS Yellow (D1=1), EW Red (D5=1)
        OUT 80H
        CALL DELAY_SHORT
        MVI A, 0CH      ; NS Red (D2=1), EW Green (D3=1)
        OUT 80H
        CALL DELAY_LONG
        MVI A, 14H      ; NS Red (D2=1), EW Yellow (D4=1)
        OUT 80H
        CALL DELAY_SHORT
        JMP CYCLE
```

**Observation Table:**

| State | Port A Hex | Active NS Lamp | Active EW Lamp | Duration (s) |
| :---: | :---: | :---: | :---: | :---: |
| 1 | `21H` | Green | Red | 5 s |
| 2 | `22H` | Yellow | Red | 2 s |
| 3 | `0CH` | Red | Green | 5 s |
| 4 | `14H` | Red | Yellow | 2 s |

**Viva-Voce Q&A:**
1. *Control word to configure all three 8255A ports as Mode 0 outputs?* — `80H`.
2. *How can you add a pedestrian crossing override?* — Connect a push-button to `TRAP` or `RST 7.5` interrupt to force all directions Red safely.

---

## Part 2: 8051 Microcontroller Programming Experiments

### Experiment 2a: Time Delay Using Timer and Square Wave Generation

**Aim:** To configure 8051 Timer 0 in Mode 1 (16-bit) to generate a precise \(1\ \mathrm{kHz}\) square wave on pin `P1.0` (\(0.5\ \mathrm{ms}\) HIGH, \(0.5\ \mathrm{ms}\) LOW).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="24" y="24" width="692" height="72" rx="7" fill="rgba(59,130,246,0.07)" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="370" y="48" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700">11.0592 MHz / 12 = 921.6 kHz (1.085 us/tick) -&gt; 0.5 ms = 461 ticks</text>
  <text x="370" y="70" text-anchor="middle" fill="currentColor" font-size="10.5" font-family="monospace">Reload = 65536 - 461 = 65075 = 0FE33H  (TH0 = 0FEH, TL0 = 33H)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2a: 8051 Timer 0 Mode 1 preload calculation for a 1 kHz square wave at 11.0592 MHz.</figcaption></figure>

```asm
; 8051 Assembly (Timer 0, Mode 1, 1 kHz on P1.0)
        ORG 0000H
        MOV TMOD, #01H      ; Timer 0, Mode 1 (16-bit timer)
LOOP:   CPL P1.0            ; Toggle P1.0
        MOV TH0, #0FEH      ; Load 0.5 ms reload value
        MOV TL0, #33H
        SETB TR0            ; Start Timer 0
WAIT:   JNB TF0, WAIT       ; Poll overflow flag
        CLR TR0             ; Stop timer
        CLR TF0             ; Clear overflow flag
        SJMP LOOP
        END
```

```c
// Keil C51 Equivalent
#include <reg51.h>
sbit WAVE = P1^0;

void delay_500us(void) {
    TMOD = (TMOD & 0xF0) | 0x01; // Timer 0 Mode 1
    TH0 = 0xFE; TL0 = 0x33;
    TR0 = 1;
    while (!TF0);
    TR0 = 0; TF0 = 0;
}
void main(void) {
    while (1) { WAVE = ~WAVE; delay_500us(); }
}
```

**Observation Table:**

| Target Frequency | Half-Period (ms) | Preload `TH0:TL0` | Measured Freq. on CRO (Hz) |
| :---: | :---: | :---: | :---: |
| 1 kHz | 0.5 ms | `0FE33H` | |
| 500 Hz | 1.0 ms | `0FC66H` | |
| 10 Hz (via 50× 50 ms) | 50 ms | `4C00H` | |

**Viva-Voce Q&A:**
1. *Why is `11.0592 MHz` the standard 8051 crystal?* — Divides cleanly by 12 and 32 to yield exact standard UART baud rates (9600, 19200, 4800 bps) with 0% error.
2. *Difference between Mode 1 and Mode 2?* — Mode 1 is 16-bit manual reload; Mode 2 is 8-bit auto-reload (`TH0` automatically reloads `TL0` on overflow).

---

### Experiment 2b: Interfacing LEDs

**Aim:** To interface 8 LEDs to Port 1 (`P1.0–P1.7`) of the 8051 and generate blinking / running-LED (ring counter) patterns.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 110" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="60" y="24" width="150" height="62" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="135" y="52" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700">8051 P1.0..P1.7</text>
  <text x="135" y="70" text-anchor="middle" fill="currentColor" font-size="9">Active-Low Sink (better drive)</text>
  <line x1="210" y1="55" x2="310" y2="55" stroke="currentColor" stroke-width="1.5"/>
  <rect x="310" y="42" width="110" height="26" rx="4" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="365" y="59" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700">330 ohm x 8</text>
  <line x1="420" y1="55" x2="520" y2="55" stroke="currentColor" stroke-width="1.5"/>
  <rect x="520" y="24" width="160" height="62" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/>
  <text x="600" y="52" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">8x LEDs -&gt; +5V</text>
  <text x="600" y="70" text-anchor="middle" fill="currentColor" font-size="9">Write 0 to turn LED ON</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2b: Active-low LED interfacing to 8051 Port 1 (sinking current avoids weak internal pull-up limitations).</figcaption></figure>

```c
// Keil C51: Running LEDs (Active-Low)
#include <reg51.h>
void delay_ms(unsigned int ms) {
    unsigned int i, j;
    for (i = 0; i < ms; i++)
        for (j = 0; j < 112; j++);
}
void main(void) {
    unsigned char pat = 0xFE; // 1111 1110 -> LED0 ON
    while (1) {
        P1 = pat;
        delay_ms(250);
        pat = (pat << 1) | (pat >> 7); // rotate left
    }
}
```

**Observation Table:**

| Step | `P1` Value (Hex) | Active-Low LED ON | Delay (ms) |
| :---: | :---: | :---: | :---: |
| 1 | `0FEH` | LED0 | 250 |
| 2 | `0FDH` | LED1 | 250 |
| 3 | `0FBH` | LED2 | 250 |

**Viva-Voce Q&A:**
1. *Why is current-sinking (active-low) preferred on 8051 ports?* — Ports 1–3 have weak internal pull-ups (source only ~50–100 \(\mu\)A) but strong pull-down transistors (sink several mA).
2. *Does Port 0 have internal pull-ups?* — No; Port 0 is open-drain and requires external 10 k\(\Omega\) pull-up resistors when used as general I/O.

---

### Experiment 2c: Interfacing a 4×4 Hex Keyboard

**Aim:** To interface a 4×4 matrix hex keypad (`0`–`F`) to Port 2 (rows on `P2.0–P2.3`, columns on `P2.4–P2.7`) using row-column scanning and software debouncing.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 160" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="40" y="24" width="175" height="112" rx="7" fill="rgba(59,130,246,0.10)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="127" y="48" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700">8051 Port 2</text>
  <text x="127" y="74" text-anchor="middle" fill="currentColor" font-size="10">P2.0..P2.3 -&gt; Rows (Out)</text>
  <text x="127" y="98" text-anchor="middle" fill="currentColor" font-size="10">P2.4..P2.7 &lt;- Cols (In)</text>
  <rect x="290" y="24" width="210" height="112" rx="7" fill="rgba(245,158,11,0.10)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="395" y="48" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">4x4 Matrix Keypad</text>
  <text x="395" y="72" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">0  1  2  3</text>
  <text x="395" y="88" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">4  5  6  7</text>
  <text x="395" y="104" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">8  9  A  B</text>
  <text x="395" y="120" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">C  D  E  F</text>
  <line x1="215" y1="68" x2="290" y2="68" stroke="#10b981" stroke-width="1.8"/>
  <line x1="215" y1="98" x2="290" y2="98" stroke="#ef4444" stroke-width="1.8"/>
  <text x="615" y="64" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">Scan Sequence:</text>
  <text x="615" y="82" text-anchor="middle" fill="currentColor" font-size="9.5">1. Ground 1 row at a time</text>
  <text x="615" y="98" text-anchor="middle" fill="currentColor" font-size="9.5">2. Debounce 15-20 ms</text>
  <text x="615" y="114" text-anchor="middle" fill="currentColor" font-size="9.5">3. Read cols -> LUT key</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2c: 4×4 matrix hex keypad connected to 8051 Port 2 using only 8 I/O pins instead of 16.</figcaption></figure>

```c
#include <reg51.h>
unsigned char code KEY[4][4] = {
    {'0','1','2','3'}, {'4','5','6','7'},
    {'8','9','A','B'}, {'C','D','E','F'}
};
unsigned char code ROW_MASK[4] = {0xFE, 0xFD, 0xFB, 0xF7};

unsigned char scan_key(void) {
    unsigned char r, c;
    while (1) {
        for (r = 0; r < 4; r++) {
            P2 = ROW_MASK[r] | 0xF0;       // Drive one row low, cols high (input)
            c = (P2 >> 4) & 0x0F;
            if (c != 0x0F) {               // Key pressed
                if (c == 0x0E) return KEY[r][0];
                if (c == 0x0D) return KEY[r][1];
                if (c == 0x0B) return KEY[r][2];
                if (c == 0x07) return KEY[r][3];
            }
        }
    }
}
void main(void) {
    while (1) { P1 = scan_key(); } // Send ASCII/code to Port 1 or LCD
}
```

**Observation Table:**

| Key Pressed | Row Active (`P2.3..0`) | Column Read (`P2.7..4`) | Decoded Value |
| :---: | :---: | :---: | :---: |
| `0` | `1110` | `1110` | `'0'` (`30H`) |
| `5` | `1101` | `1101` | `'5'` (`35H`) |
| `F` | `0111` | `0111` | `'F'` (`46H`) |

**Viva-Voce Q&A:**
1. *Why do we add a 15–20 ms software delay after detecting a keypress?* — Eliminates mechanical **contact bounce** so one press is not registered multiple times.
2. *How many I/O pins are saved by multiplexing a 4×4 matrix?* — Uses 8 pins instead of 16 (50% savings).

---

### Experiment 2d: Interfacing a 16×2 LCD Display

**Aim:** To interface an HD44780-compatible 16×2 character LCD in 8-bit mode (`D0–D7` on `P1`, `RS=P2.0`, `RW=P2.1`, `EN=P2.2`) and display text strings.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 135" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="40" y="24" width="160" height="86" rx="7" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="120" y="54" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">8051 MCU</text>
  <text x="120" y="74" text-anchor="middle" fill="currentColor" font-size="9.5">P1.0-P1.7 (Data)</text>
  <text x="120" y="92" text-anchor="middle" fill="currentColor" font-size="9.5">P2.0 RS, P2.1 RW, P2.2 EN</text>
  <line x1="200" y1="54" x2="365" y2="54" stroke="#10b981" stroke-width="2.2"/>
  <text x="282" y="47" text-anchor="middle" fill="#10b981" font-size="9.5">8-bit Bus D0..D7</text>
  <line x1="200" y1="84" x2="365" y2="84" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="282" y="100" text-anchor="middle" fill="#f59e0b" font-size="9.5">RS, RW (GND), EN strobe</text>
  <rect x="365" y="24" width="320" height="86" rx="7" fill="rgba(16,185,129,0.10)" stroke="#10b981" stroke-width="1.6"/>
  <text x="525" y="48" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="700">16x2 HD44780 LCD</text>
  <rect x="395" y="60" width="260" height="36" rx="4" fill="rgba(15,23,42,0.12)" stroke="currentColor" stroke-width="1.1"/>
  <text x="525" y="82" text-anchor="middle" fill="currentColor" font-size="11" font-family="monospace">MGU EE-010-608  </text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2d: 8-bit interfacing of a 16×2 HD44780 LCD module to 8051 (10 kΩ contrast pot connected to pin 3, <code>VEE</code>).</figcaption></figure>

```c
#include <reg51.h>
sbit RS = P2^0; sbit RW = P2^1; sbit EN = P2^2;

void lcd_delay(void) { unsigned int i; for (i = 0; i < 400; i++); }

void lcd_cmd(unsigned char c) {
    P1 = c; RS = 0; RW = 0; EN = 1; lcd_delay(); EN = 0;
}
void lcd_data(unsigned char d) {
    P1 = d; RS = 1; RW = 0; EN = 1; lcd_delay(); EN = 0;
}
void lcd_init(void) {
    lcd_cmd(0x38); // 8-bit, 2 lines, 5x7 matrix
    lcd_cmd(0x0C); // Display ON, cursor OFF
    lcd_cmd(0x01); // Clear display
    lcd_cmd(0x06); // Entry mode: increment cursor
}
void main(void) {
    char msg[] = "MGU EE-010-608";
    unsigned char i;
    lcd_init();
    lcd_cmd(0x80); // Row 1, Col 1
    for (i = 0; msg[i] != '\0'; i++) lcd_data(msg[i]);
    while (1);
}
```

**Observation Table:**

| Command Hex | Meaning | LCD Observed Behavior |
| :---: | :--- | :--- |
| `0x38` | 8-bit, 2-line, 5×7 font | Dual-line mode ready |
| `0x0C` | Display ON, Cursor OFF | Clean text display |
| `0x80` / `0xC0` | Cursor at Line 1 / Line 2 start | Row selection confirmed |

**Viva-Voce Q&A:**
1. *Function of the `RS` pin?* — `RS=0` selects the **command/instruction** register; `RS=1` selects the **data** register (character display).
2. *Which edge of `EN` latches data on HD44780 writes?* — The **falling (high-to-low)** edge.

---

### Experiment 2e: Interfacing Electromechanical and Static Relay

**Aim:** To control a high-power AC/DC load via (a) an electromechanical relay (driven by NPN transistor + flyback diode) and (b) a Solid-State Relay / static relay (opto-triac MOC3021 + TRIAC).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 140" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="22" width="335" height="96" rx="7" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="187" y="44" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700">Electromechanical Relay (EMR)</text>
  <text x="187" y="68" text-anchor="middle" fill="currentColor" font-size="9.5">P1.0 -&gt; 1k R -&gt; BC547 Base</text>
  <text x="187" y="86" text-anchor="middle" fill="#ef4444" font-size="9.5">1N4007 Flyback Diode across Coil</text>
  <text x="187" y="104" text-anchor="middle" fill="currentColor" font-size="9">COM / NO contacts switch AC Load</text>

  <rect x="385" y="22" width="335" height="96" rx="7" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.4"/>
  <text x="552" y="44" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">Static / Solid-State Relay (SSR)</text>
  <text x="552" y="68" text-anchor="middle" fill="currentColor" font-size="9.5">P1.1 -&gt; 330R -&gt; MOC3041 (Zero-Cross)</text>
  <text x="552" y="86" text-anchor="middle" fill="#f59e0b" font-size="9.5">BT136 TRIAC + RC Snubber</text>
  <text x="552" y="104" text-anchor="middle" fill="currentColor" font-size="9">Silent, zero contact bounce, fast switching</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2e: Electromechanical relay driver with flyback diode protection (left) vs. opto-isolated zero-cross static relay (right).</figcaption></figure>

```c
#include <reg51.h>
sbit EMR = P1^0;
sbit SSR = P1^1;
sbit SW  = P2^0; // Active-low toggle switch

void main(void) {
    while (1) {
        if (SW == 0) { EMR = 1; SSR = 0; } // EMR energized; SSR active-low LED ON
        else         { EMR = 0; SSR = 1; }
    }
}
```

**Observation Table:**

| Relay Type | Control Pin | Switching Noise | Contact Bounce | Zero-Cross Support | Observed Load State |
| :--- | :---: | :---: | :---: | :---: | :---: |
| EMR (5V/12V Coil) | `P1.0` | Audible click | Yes (~5–15 ms) | No | |
| SSR (MOC3041+TRIAC) | `P1.1` | Silent | None | Yes | |

**Viva-Voce Q&A:**
1. *Why is a freewheeling (flyback) diode mandatory across the EMR coil?* — Suppresses the high inductive back-EMF spike (\(-L\,di/dt\)) when the transistor switches off, protecting the transistor and MCU.
2. *Why can't an 8051 pin drive a relay coil directly?* — Relay coils draw 30–100 mA, far exceeding a single 8051 port pin's safe current limit.

---

### Experiment 2f: Interfacing DC Motor with MOSFET Switches and Opto-Isolator

**Aim:** To vary the speed of a DC motor using 8051-generated PWM signals routed through an opto-isolator (`PC817` / `4N25`) driving a power MOSFET (`IRLZ44N` / `IRF540`) with freewheeling diode protection.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 135" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="mp2f" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0, 7 3.5, 0 7" fill="currentColor"/></marker></defs>
  <rect x="20" y="34" width="130" height="66" rx="7" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="85" y="62" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">8051 PWM</text>
  <text x="85" y="80" text-anchor="middle" fill="currentColor" font-size="9">P1.0 (Duty 0-100%)</text>

  <rect x="190" y="34" width="145" height="66" rx="7" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/>
  <text x="262" y="62" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">Opto-Isolator</text>
  <text x="262" y="80" text-anchor="middle" fill="currentColor" font-size="9">PC817 / 4N25</text>

  <rect x="375" y="34" width="150" height="66" rx="7" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="450" y="62" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">MOSFET Stage</text>
  <text x="450" y="80" text-anchor="middle" fill="currentColor" font-size="9">IRF540 + 10k G-S R</text>

  <rect x="565" y="34" width="150" height="66" rx="7" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.5"/>
  <text x="640" y="62" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700">DC Motor (12V)</text>
  <text x="640" y="80" text-anchor="middle" fill="currentColor" font-size="9">+ Schottky FWD</text>

  <line x1="150" y1="67" x2="186" y2="67" stroke="currentColor" stroke-width="1.4" marker-end="url(#mp2f)"/>
  <line x1="335" y1="67" x2="371" y2="67" stroke="currentColor" stroke-width="1.4" marker-end="url(#mp2f)"/>
  <line x1="525" y1="67" x2="561" y2="67" stroke="currentColor" stroke-width="1.4" marker-end="url(#mp2f)"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2f: Galvanically isolated PWM DC motor drive using opto-coupler, low-side power MOSFET, and freewheeling diode.</figcaption></figure>

```c
#include <reg51.h>
sbit PWM_OUT = P1^0;
sbit BTN_UP  = P2^0;
sbit BTN_DN  = P2^1;

void delay_slot(void) { unsigned char i; for (i = 0; i < 15; i++); }

void main(void) {
    unsigned char duty = 50, k; // 0..100 %
    while (1) {
        if (!BTN_UP && duty < 95) duty += 5;
        if (!BTN_DN && duty > 10) duty -= 5;
        for (k = 0; k < 100; k++) {
            PWM_OUT = (k < duty) ? 1 : 0;
            delay_slot();
        }
    }
}
```

**Observation Table:**

| Duty Cycle `D` (%) | Avg. Motor Voltage \(V_m = D V_{dc}\) (V) | Measured Voltage (V) | Measured Speed (rpm) |
| :---: | :---: | :---: | :---: |
| 25% | 3.0 V | | |
| 50% | 6.0 V | | |
| 75% | 9.0 V | | |

**Viva-Voce Q&A:**
1. *Why use an opto-isolator between the 8051 and MOSFET?* — Provides complete galvanic isolation, preventing motor brush EMI, ground loops, and catastrophic drain-to-gate voltage faults from damaging the microcontroller.
2. *Purpose of the 10 k\(\Omega\) gate-to-source pull-down resistor?* — Discharges gate capacitance and keeps the MOSFET safely OFF during MCU reset/power-up.

---

## Part 3: Mini Project (40% Internal Assessment Weightage)

**Objective:** Design, build, test, and demonstrate a working microprocessor/microcontroller-based embedded system addressing a real electrical engineering problem.

**Evaluation Breakdown (Official MGU Note):**
- **Part 1 & Part 2 (Regular Lab Work & Record):** `60%`
- **Part 3 (Mini Project — Demo, Design, Viva & Report):** `40%`

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="mp3" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0, 7 3.5, 0 7" fill="currentColor"/></marker></defs>
  <rect x="20" y="30" width="145" height="60" rx="7" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="92" y="57" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">Sensors / Input</text>
  <text x="92" y="74" text-anchor="middle" fill="currentColor" font-size="9">CT, PT, LM35, Keypad</text>
  <rect x="202" y="30" width="150" height="60" rx="7" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="277" y="57" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">Signal Cond. / ADC</text>
  <text x="277" y="74" text-anchor="middle" fill="currentColor" font-size="9">Op-Amp, ADC0804</text>
  <rect x="389" y="30" width="150" height="60" rx="7" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="464" y="57" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700">8051 / MCU Core</text>
  <text x="464" y="74" text-anchor="middle" fill="currentColor" font-size="9">Control &amp; Protection</text>
  <rect x="576" y="30" width="144" height="60" rx="7" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/>
  <text x="648" y="57" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">Actuator / UI</text>
  <text x="648" y="74" text-anchor="middle" fill="currentColor" font-size="9">LCD, Relay, MOSFET</text>
  <line x1="165" y1="60" x2="198" y2="60" stroke="currentColor" stroke-width="1.3" marker-end="url(#mp3)"/>
  <line x1="352" y1="60" x2="385" y2="60" stroke="currentColor" stroke-width="1.3" marker-end="url(#mp3)"/>
  <line x1="539" y1="60" x2="572" y2="60" stroke="currentColor" stroke-width="1.3" marker-end="url(#mp3)"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3: Recommended generic architecture for the EE 010 608 embedded mini-project.</figcaption></figure>

**Recommended Electrical Engineering Mini-Project Ideas:**
1. **Digital Over-Voltage / Under-Voltage & Over-Current Protection Relay** (CT/PT + rectifier + ADC0804 + 8051 + 16×2 LCD + trip relay).
2. **Automatic Power Factor Monitor & Capacitor Bank Controller** (ZCD XOR phase detector + Timer 0 + multi-step relay switching).
3. **Closed-Loop Solar MPPT Charge Controller** (PV V/I sensing + Perturb & Observe algorithm + MOSFET buck stage).
4. **Dual-Axis Solar Tracker** (LDR differential sensing + stepper/DC motor H-bridge control).
5. **Password-Protected Smart Energy Meter with Theft Alert** (Pulse counter from energy meter IC + 4×4 keypad + LCD + buzzer/SSR cutoff).

**Project Submission Checklist:** Problem statement & block diagram · Complete circuit schematic with component ratings · Well-commented source code + flowchart · Hardware prototype verification table (expected vs. measured) · Power-supply & isolation safety audit.
