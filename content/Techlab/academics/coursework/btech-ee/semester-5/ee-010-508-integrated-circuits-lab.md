---
title: "EE 010 508 — Integrated Circuits Lab"
linkTitle: "Integrated Circuits Lab"
weight: 80
description: "MGU B.Tech EE (2010 Scheme) · Semester 5 · EE 010 508 — Integrated Circuits Lab (2 credits)."
tags: ["B.Tech EE", "Semester 5", "Lab", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 508`
- **Semester:** Semester 5
- **Category:** Lab
- **Credits:** 2
- **Teaching Scheme:** 3 hours practical per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (p. 41)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To expose the students to a variety of practical circuits using various ICs to prove the
theories behind them.

Digital IC

1. Study of TTL gates
2. Characteristics of TTL gates
3. Realisation of sequential circuits –Adder and Subtractor Circuits.
4. Study of SR, JK, D, T and JK Master-Slave Flip Flops
5. Interfacing of seven segment display.
6. Testing of different shift registers.
7. Design and Testing of decoders and encoders.
8. Design and testing of asynchronous counters and modulo N counter.
9. Design and testing of synchronous counters and specified sequence counter.
10. Design and testing of counters using shift registers

Linear IC

11. Design and Testing of Summer, Integrator and Differentiator Circuits.
12. Design and Testing of Inverting and Non-Inverting Amplifiers.
13. Design and testing of astable and mono-stable multi vibrator using IC 741
14. Realisation of ADC and DAC.
15. Design and testing of astable and mono-stable multi vibrator using 555
16. Study of IC Power Amplifier LM 380
17. Study of IC Voltage Regulator 723.
18. PLL as free running oscillator and frequency multiplier.

Optional
.
Any experiment relevant to EE 010 405 and EE 010 505 may be added.

## References

1. Digital Principles - Malvino & Leach.
2. Fundamentals of Digital Circuits - A.Anandakumar.
3. Op- Amps and Linear ICs - Ramakant Gayakwad
4. Linear IC - D.Roy Choudhury.

---

## Lab Manual & Complete Experiment Records

> **IC Trainer & Breadboard Safety:** Always verify DIP-14/DIP-16 notch orientation and power pins before energizing: **74xx TTL** requires strictly **+5.0 V ± 5%** (`Vcc` pin 14, `GND` pin 7 for 14-pin DIPs; pin 16/8 for 16-pin DIPs). **IC 741** op-amps use dual supply **±12 V or ±15 V** (`+V` pin 7, `-V` pin 4). Leave no unused TTL control pins (`PRE`, `CLR`, `EN`) floating — tie them to their inactive logic level via a resistor or direct rail.

---

## Part A — Digital IC Experiments (1–10)

### Experiment 1 — Study of TTL Gates

- **Aim:** To verify the truth tables of basic TTL logic gate ICs (`7408` AND, `7432` OR, `7404` NOT, `7400` NAND, `7402` NOR, `7486` XOR) and realize basic gates using universal `NAND`/`NOR` gates.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="150" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">IC 7400 (Quad 2-Input NAND) Pinout</text><rect x="64" y="34" width="172" height="58" rx="4" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.6"/><path d="M64,56 A8,8 0 0,1 64,72" fill="none" stroke="#3b82f6" stroke-width="1.6"/><text x="150" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">SN7400</text><text x="76" y="106" font-size="8.5" fill="currentColor">1  2  3  4  5  6  7(GND)</text><text x="76" y="29" font-size="8.5" fill="#ef4444">14(Vcc) 13 12 11 10 9 8</text><line x1="316" y1="12" x2="316" y2="112" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="498" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">Universal NAND Realization of AND</text><line x1="358" y1="48" x2="394" y2="48" stroke="currentColor" stroke-width="1.4"/><line x1="358" y1="72" x2="394" y2="72" stroke="currentColor" stroke-width="1.4"/><text x="348" y="52" font-size="9" fill="currentColor">A</text><text x="348" y="76" font-size="9" fill="currentColor">B</text><path d="M394,40 L416,40 A20,20 0 0,1 416,80 L394,80 Z" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/><circle cx="441" cy="60" r="4.5" fill="none" stroke="#10b981" stroke-width="1.5"/><line x1="446" y1="60" x2="486" y2="60" stroke="currentColor" stroke-width="1.4"/><line x1="486" y1="48" x2="486" y2="72" stroke="currentColor" stroke-width="1.4"/><line x1="486" y1="48" x2="506" y2="48" stroke="currentColor" stroke-width="1.4"/><line x1="486" y1="72" x2="506" y2="72" stroke="currentColor" stroke-width="1.4"/><path d="M506,40 L528,40 A20,20 0 0,1 528,80 L506,80 Z" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/><circle cx="553" cy="60" r="4.5" fill="none" stroke="#10b981" stroke-width="1.5"/><line x1="558" y1="60" x2="594" y2="60" stroke="currentColor" stroke-width="1.4"/><text x="602" y="64" font-size="9.5" fill="#10b981" font-weight="700">Y = A·B</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E1.1: DIP-14 pinout of IC 7400 (note 7402 NOR reverses input/output pin ordering) and NAND-to-AND realization.</figcaption></figure>

- **Procedure:** Insert IC on digital trainer kit, apply `Vcc=+5V` and `GND`, toggle logic inputs `A, B` through all 4 combinations (`00, 01, 10, 11`), record LED indicator outputs.
- **Sample Truth Table:**

| A | B | AND (`7408`) | OR (`7432`) | NAND (`7400`) | NOR (`7402`) | XOR (`7486`) |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 |

- **Viva Q&A:** *Q: Why is `7402` NOR pinout different from `7400` NAND?* **A:** On `7402`, pin 1 is the **output** and pins 2, 3 are inputs (reversed relative to `7400`/`7408`/`7432`/`7486`).

---

### Experiment 2 — Characteristics of TTL Gates

- **Aim:** To plot the Voltage Transfer Characteristic (VTC, \(V_{\text{out}}\) vs \(V_{\text{in}}\)) of a standard TTL NAND gate (`7400`), determine noise margins (\(NM_H, NM_L\)), and measure propagation delay (\(t_{PLH}, t_{PHL}\)).
- **Equations:** \(NM_H = V_{OH(\min)} - V_{IH(\min)}\), \(\quad NM_L = V_{IL(\max)} - V_{OL(\max)}\), \(\quad t_{pd} = \dfrac{t_{PLH} + t_{PHL}}{2}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 155" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="340" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8b5cf6">TTL NAND Gate Voltage Transfer Characteristic (V_out vs V_in)</text><line x1="70" y1="130" x2="586" y2="130" stroke="currentColor" stroke-width="1.3"/><line x1="70" y1="130" x2="70" y2="30" stroke="currentColor" stroke-width="1.3"/><path d="M70,46 L158,46 Q180,48 190,68 L228,118 L540,120" fill="none" stroke="#8b5cf6" stroke-width="2.2"/><line x1="158" y1="46" x2="158" y2="130" stroke="#10b981" stroke-dasharray="3,2"/><line x1="228" y1="118" x2="228" y2="130" stroke="#ef4444" stroke-dasharray="3,2"/><text x="158" y="144" text-anchor="middle" font-size="8.5" fill="#10b981">V_IL(0.8V)</text><text x="234" y="144" text-anchor="middle" font-size="8.5" fill="#ef4444">V_IH(2.0V)</text><text x="64" y="50" text-anchor="end" font-size="8.5" fill="currentColor">3.4V</text><text x="64" y="122" text-anchor="end" font-size="8.5" fill="currentColor">0.2V</text><text x="380" y="64" font-size="9" fill="#10b981" font-weight="600">Standard TTL Noise Margin = 0.4 V</text><text x="380" y="80" font-size="8.5" fill="currentColor">NM_H = 2.4 − 2.0 = 0.4 V; NM_L = 0.8 − 0.4 = 0.4 V</text><text x="582" y="144" text-anchor="end" font-size="8.5" fill="currentColor">V_in (V)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E2.1: Typical TTL VTC highlighting transition region between \(V_{IL}\) and \(V_{IH}\).</figcaption></figure>

- **Sample Observation (SN7400):** \(V_{OH}=3.42\text{ V},\; V_{OL}=0.22\text{ V},\; V_{IL}=0.85\text{ V},\; V_{IH}=1.95\text{ V}\), \(t_{PLH}=12\text{ ns},\; t_{PHL}=8\text{ ns} \Rightarrow t_{pd} = 10\text{ ns}\).
- **Viva Q&A:** *Q: What does a floating TTL input behave as?* **A:** Logic **HIGH (1)**, because of the internal multi-emitter transistor current path — still bad practice due to noise pickup.

---

### Experiment 3 — Adder and Subtractor Circuits

*(Note: Official syllabus lists "Realisation of sequential circuits –Adder and Subtractor Circuits" — standard binary adders/subtractors are combinational circuits; a serial adder uses a D flip-flop for carry storage.)*

- **Aim:** To design, build, and test Half/Full Adder and Half/Full Subtractor circuits using `7486`, `7408`, `7432`, and `7404` ICs.
- **Equations:**
  - **Full Adder:** \(S = A \oplus B \oplus C_{\text{in}}\), \(\quad C_{\text{out}} = AB + C_{\text{in}}(A \oplus B)\).
  - **Full Subtractor:** \(D = A \oplus B \oplus B_{\text{in}}\), \(\quad B_{\text{out}} = \bar{A}B + B_{\text{in}}(\overline{A \oplus B})\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="320" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">Full Adder Built from Two Half Adders + OR Gate</text><rect x="110" y="34" width="110" height="44" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="165" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#3b82f6">HA 1</text><line x1="60" y1="46" x2="110" y2="46" stroke="currentColor" stroke-width="1.4"/><line x1="60" y1="66" x2="110" y2="66" stroke="currentColor" stroke-width="1.4"/><text x="46" y="50" font-size="9" fill="currentColor">A</text><text x="46" y="70" font-size="9" fill="currentColor">B</text><line x1="220" y1="46" x2="290" y2="46" stroke="#10b981" stroke-width="1.4"/><line x1="220" y1="66" x2="430" y2="96" stroke="#f59e0b" stroke-width="1.4"/><rect x="290" y="34" width="110" height="44" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/><text x="345" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#10b981">HA 2</text><line x1="250" y1="88" x2="290" y2="66" stroke="currentColor" stroke-width="1.4"/><text x="234" y="92" font-size="9" fill="currentColor">C_in</text><line x1="400" y1="46" x2="540" y2="46" stroke="#10b981" stroke-width="1.5"/><text x="548" y="50" font-size="9.5" fill="#10b981" font-weight="700">Sum S</text><line x1="400" y1="66" x2="430" y2="82" stroke="#f59e0b" stroke-width="1.4"/><rect x="430" y="74" width="60" height="32" rx="14" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.5"/><text x="460" y="94" text-anchor="middle" font-size="9.5" fill="#f59e0b" font-weight="700">OR</text><line x1="490" y1="90" x2="540" y2="90" stroke="#f59e0b" stroke-width="1.5"/><text x="548" y="94" font-size="9.5" fill="#f59e0b" font-weight="700">C_out</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E3.1: Full Adder decomposition into two Half Adders and an OR gate.</figcaption></figure>

- **Sample Verification (Full Adder):** `1+1+1 → S=1, C_out=1`; `1+1+0 → S=0, C_out=1`; `0+1+0 → S=1, C_out=0`.
- **Viva Q&A:** *Q: How do you convert a Full Adder into a Full Subtractor using minimal extra hardware?* **A:** Complement `A` before feeding it to the `AND` borrow terms (since `XOR` remains identical for Sum and Difference).

---

### Experiment 4 — Study of SR, JK, D, T and JK Master-Slave Flip-Flops

- **Aim:** To verify the characteristic/truth tables of NAND SR latch, clocked D (`7474`), JK (`7476`), T (JK with `J=K=1`), and Master-Slave JK flip-flops.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="340" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#8b5cf6">Master-Slave JK Flip-Flop (Eliminates Race-Around Condition)</text><rect x="120" y="34" width="136" height="58" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/><text x="188" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#3b82f6">Master JK</text><text x="188" y="75" text-anchor="middle" font-size="8.5" fill="currentColor">Active on CLK = 1</text><line x1="66" y1="48" x2="120" y2="48" stroke="currentColor" stroke-width="1.4"/><text x="54" y="52" font-size="9" fill="currentColor">J</text><line x1="66" y1="76" x2="120" y2="76" stroke="currentColor" stroke-width="1.4"/><text x="54" y="80" font-size="9" fill="currentColor">K</text><line x1="256" y1="48" x2="366" y2="48" stroke="#10b981" stroke-width="1.4"/><line x1="256" y1="76" x2="366" y2="76" stroke="#10b981" stroke-width="1.4"/><text x="311" y="42" text-anchor="middle" font-size="8.5" fill="#10b981">Q_m, Q_m'</text><rect x="366" y="34" width="136" height="58" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6"/><text x="434" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#10b981">Slave SR</text><text x="434" y="75" text-anchor="middle" font-size="8.5" fill="currentColor">Active on CLK = 0</text><line x1="502" y1="48" x2="564" y2="48" stroke="currentColor" stroke-width="1.5"/><text x="572" y="52" font-size="9.5" fill="#10b981" font-weight="700">Q</text><line x1="502" y1="76" x2="564" y2="76" stroke="currentColor" stroke-width="1.5"/><text x="572" y="80" font-size="9.5" fill="currentColor">Q'</text><line x1="188" y1="92" x2="188" y2="108" stroke="#f59e0b" stroke-width="1.5"/><line x1="188" y1="108" x2="294" y2="108" stroke="#f59e0b" stroke-width="1.5"/><polygon points="294,99 294,117 314,108" fill="none" stroke="#f59e0b" stroke-width="1.4"/><circle cx="318" cy="108" r="3.5" fill="none" stroke="#f59e0b" stroke-width="1.4"/><polyline points="322,108 434,108 434,92" fill="none" stroke="#f59e0b" stroke-width="1.5"/><text x="150" y="112" font-size="8.5" fill="#f59e0b">CLK</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E4.1: Master-slave clocking isolates input sampling from output update to prevent race-around oscillation.</figcaption></figure>

- **Sample Characteristic Summary (JK FF):** `J=0, K=0 → Hold`; `0,1 → Reset (0)`; `1,0 → Set (1)`; `1,1 → Toggle (Q')`.
- **Viva Q&A:** *Q: When does race-around occur in a level-triggered JK flip-flop?* **A:** When `J=K=1` and the clock pulse width \(t_w\) exceeds the propagation delay \(t_{pd}\), causing multiple uncontrolled toggles within one clock pulse.

---

### Experiment 5 — Interfacing of Seven-Segment Display

- **Aim:** To interface a 4-bit BCD input to a common-anode 7-segment LED display (`FND507`) via IC `7447` BCD-to-7-segment decoder/driver and current-limiting resistors.
- **Design:** For red LED (\(V_f \approx 2.0\text{ V}, I_f \approx 10\text{ mA}\)): \(R = (5 - 2)/0.01 = 300\,\Omega\) (use **\(330\,\Omega\)** per segment).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="68" y="46" font-size="9" fill="currentColor">BCD</text><text x="60" y="60" font-size="8.5" fill="currentColor">D C B A</text><line x1="94" y1="54" x2="146" y2="54" stroke="#3b82f6" stroke-width="2"/><rect x="146" y="28" width="126" height="62" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/><text x="209" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b82f6">IC 7447</text><text x="209" y="70" text-anchor="middle" font-size="8.5" fill="currentColor">Active-LOW a'–g'</text><line x1="272" y1="58" x2="342" y2="58" stroke="#10b981" stroke-width="2"/><rect x="342" y="46" width="58" height="24" rx="3" fill="rgba(245,158,11,0.12)" stroke="#f59e0b"/><text x="371" y="62" text-anchor="middle" font-size="8.5" fill="#f59e0b">7 × 330Ω</text><line x1="400" y1="58" x2="454" y2="58" stroke="#ef4444" stroke-width="2"/><rect x="454" y="24" width="66" height="72" rx="5" fill="rgba(15,23,42,0.85)" stroke="#ef4444" stroke-width="1.6"/><line x1="472" y1="36" x2="502" y2="36" stroke="#ef4444" stroke-width="4"/><line x1="472" y1="60" x2="502" y2="60" stroke="#ef4444" stroke-width="4"/><line x1="472" y1="84" x2="502" y2="84" stroke="#ef4444" stroke-width="4"/><line x1="504" y1="38" x2="504" y2="58" stroke="#ef4444" stroke-width="4"/><line x1="504" y1="62" x2="504" y2="82" stroke="#ef4444" stroke-width="4"/><text x="536" y="42" font-size="8.5" fill="#ef4444">CA → +5V</text><text x="536" y="58" font-size="8.5" fill="currentColor">Shows 0–9</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E5.1: Common-anode 7-segment display interface with IC 7447 active-LOW open-collector outputs.</figcaption></figure>

- **Sample Observation:** `0000 → 0`, `0011 → 3`, `0101 → 5`, `1001 → 9`. Test `LT` (pin 3 = LOW) illuminates all 7 segments.
- **Viva Q&A:** *Q: Why use `7447` for common-anode and `7448` for common-cathode displays?* **A:** `7447` has active-LOW outputs that sink current from a common `+5V` anode, while `7448` has active-HIGH outputs sourcing current to a grounded cathode.

---

### Experiment 6 — Testing of Different Shift Registers

- **Aim:** To construct and verify **SISO**, **SIPO**, **PISO**, and **PIPO** 4-bit shift registers using `7474` D flip-flops or the universal shift register IC `7495`.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 110" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="340" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">4-Bit SISO / SIPO Shift Register (Cascade of D Flip-Flops)</text><text x="28" y="56" font-size="9" fill="#10b981" font-weight="700">D_in</text><line x1="58" y1="52" x2="96" y2="52" stroke="#10b981" stroke-width="1.5"/><rect x="96" y="34" width="84" height="44" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="138" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#3b82f6">FF0 (Q₀)</text><line x1="180" y1="52" x2="226" y2="52" stroke="currentColor" stroke-width="1.5"/><rect x="226" y="34" width="84" height="44" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="268" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#3b82f6">FF1 (Q₁)</text><line x1="310" y1="52" x2="356" y2="52" stroke="currentColor" stroke-width="1.5"/><rect x="356" y="34" width="84" height="44" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="398" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#3b82f6">FF2 (Q₂)</text><line x1="440" y1="52" x2="486" y2="52" stroke="currentColor" stroke-width="1.5"/><rect x="486" y="34" width="84" height="44" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="528" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#3b82f6">FF3 (Q₃)</text><line x1="570" y1="52" x2="622" y2="52" stroke="#10b981" stroke-width="1.5"/><text x="630" y="56" font-size="9" fill="#10b981" font-weight="700">Out</text><polyline points="68,94 528,94 528,78" fill="none" stroke="#f59e0b" stroke-width="1.4"/><line x1="138" y1="94" x2="138" y2="78" stroke="#f59e0b" stroke-width="1.4"/><line x1="268" y1="94" x2="268" y2="78" stroke="#f59e0b" stroke-width="1.4"/><line x1="398" y1="94" x2="398" y2="78" stroke="#f59e0b" stroke-width="1.4"/><text x="56" y="98" text-anchor="end" font-size="8.5" fill="#f59e0b">CLK</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E6.1: Synchronous 4-bit shift register where each clock shifts data one stage right.</figcaption></figure>

- **Sample Observation (Shifting `1011` LSB first into cleared register):** CLK1→`1000`, CLK2→`1100`, CLK3→`0110`, CLK4→`1011`.
- **Viva Q&A:** *Q: How many clock pulses are needed to load and completely read out an \(n\)-bit word in SISO mode?* **A:** \(n\) clocks to load and \(n-1\) more clocks to shift out the last bit (\(2n-1\) total to observe all bits serially).

---

### Experiment 7 — Design and Testing of Decoders and Encoders

- **Aim:** To test a 3-to-8 active-LOW decoder (`74138`) — also realizing a Boolean function via external NAND — and an 8-to-3 priority encoder (`74148`).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 110" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><rect x="70" y="24" width="144" height="66" rx="5" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.6"/><text x="142" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8b5cf6">74138 Decoder</text><text x="142" y="70" text-anchor="middle" font-size="8.5" fill="currentColor">3→8 (Active-LOW)</text><line x1="214" y1="57" x2="366" y2="57" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4,2"/><text x="290" y="48" text-anchor="middle" font-size="8.5" fill="currentColor">Y₀' .. Y₇' (one LOW)</text><rect x="366" y="24" width="154" height="66" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6"/><text x="443" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">74148 Encoder</text><text x="443" y="70" text-anchor="middle" font-size="8.5" fill="currentColor">8→3 Priority</text><text x="580" y="58" text-anchor="middle" font-size="9" fill="#10b981">A₂' A₁' A₀'</text><line x1="520" y1="57" x2="548" y2="57" stroke="#10b981" stroke-width="1.6"/></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E7.1: Functional pairing of 3-to-8 decoder (<code>74138</code>) and 8-to-3 priority encoder (<code>74148</code>).</figcaption></figure>

- **Sample Observation:** For `74138` (`G1=1, G2A'=G2B'=0`): input `CBA = 101` asserts only `Y5' = 0` (all others `1`). For `74148`: asserting both `I3'=0` and `I6'=0` outputs complement of highest priority `6` → `A2'A1'A0' = 001`.
- **Viva Q&A:** *Q: Why is a priority encoder superior to a simple encoder?* **A:** If multiple input lines activate simultaneously, a priority encoder cleanly encodes the highest-priority line rather than producing a corrupted code.

---

### Experiment 8 — Asynchronous Counters and Modulo-N Counter

- **Aim:** To design and test a 3-bit/4-bit ripple counter and a **Modulo-10 (Decade)** / **Modulo-6** asynchronous counter using `7476` JK flip-flops (resetting via NAND gate on terminal count \(N\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="340" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#ef4444">Mod-6 Ripple Counter (Resets at State 110₂ = 6 via NAND on Q₂, Q₁)</text><rect x="76" y="34" width="84" height="44" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="118" y="60" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">FF0 (Q₀)</text><text x="48" y="60" font-size="8.5" fill="#f59e0b">CLK→</text><line x1="160" y1="56" x2="210" y2="56" stroke="currentColor" stroke-width="1.5"/><rect x="210" y="34" width="84" height="44" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="252" y="60" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">FF1 (Q₁)</text><line x1="294" y1="56" x2="344" y2="56" stroke="currentColor" stroke-width="1.5"/><rect x="344" y="34" width="84" height="44" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="386" y="60" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">FF2 (Q₂)</text><rect x="490" y="40" width="90" height="32" rx="12" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.5"/><text x="535" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#ef4444">NAND(Q₂,Q₁)</text><polyline points="580,56 610,56 610,104 118,104 118,78" fill="none" stroke="#ef4444" stroke-width="1.4"/><line x1="252" y1="104" x2="252" y2="78" stroke="#ef4444" stroke-width="1.4"/><line x1="386" y1="104" x2="386" y2="78" stroke="#ef4444" stroke-width="1.4"/><text x="340" y="116" text-anchor="middle" font-size="8.5" fill="#ef4444">Active-LOW CLR' (all J=K=1)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E8.1: Mod-6 asynchronous counter using a NAND reset detector at binary state 6 (transient glitch resets to 000).</figcaption></figure>

- **Sample Observation:** Cycles `000 → 001 → 010 → 011 → 100 → 101 → 000` (output frequency at \(Q_2 = f_{\text{clk}}/6\)).
- **Viva Q&A:** *Q: What is the main drawback of ripple counters at high clock speeds?* **A:** Cumulative flip-flop propagation delay (\(N \cdot t_{pd}\)) causes transient decoding glitches and limits maximum clock frequency.

---

### Experiment 9 — Synchronous Counters and Specified Sequence Counter

- **Aim:** To design and test a synchronous 3-bit up counter and a specified-sequence counter (e.g., `0 → 2 → 5 → 7 → 0`) using JK flip-flops and K-map excitation equations.
- **K-Map Design** (unused states `1, 3, 4, 6` treated as don't-cares `X`): common clock drives all flip-flops simultaneously, eliminating ripple delay.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 100" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="320" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">State Diagram — Specified Sequence Counter (0 → 2 → 5 → 7 → 0)</text><circle cx="110" cy="60" r="24" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/><text x="110" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b82f6">000 (0)</text><line x1="134" y1="60" x2="218" y2="60" stroke="currentColor" stroke-width="1.5"/><polygon points="216,56 224,60 216,64" fill="currentColor"/><circle cx="248" cy="60" r="24" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6"/><text x="248" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">010 (2)</text><line x1="272" y1="60" x2="356" y2="60" stroke="currentColor" stroke-width="1.5"/><polygon points="354,56 362,60 354,64" fill="currentColor"/><circle cx="386" cy="60" r="24" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.6"/><text x="386" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f59e0b">101 (5)</text><line x1="410" y1="60" x2="494" y2="60" stroke="currentColor" stroke-width="1.5"/><polygon points="492,56 500,60 492,64" fill="currentColor"/><circle cx="524" cy="60" r="24" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.6"/><text x="524" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8b5cf6">111 (7)</text><path d="M524,84 Q317,104 114,84" fill="none" stroke="#10b981" stroke-width="1.5"/><polygon points="117,80 109,83 116,88" fill="#10b981"/></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E9.1: State transition graph for a 4-state synchronous sequence counter (always check self-recovery from unused states).</figcaption></figure>

- **Sample Result:** Verified exact synchronous transition `000 → 010 → 101 → 111 → 000` on every falling clock edge (`7476`).
- **Viva Q&A:** *Q: What is a lock-out condition in a synchronous counter?* **A:** If an unused state transitions only to other unused states without entering the main cycle, the counter becomes permanently trapped.

---

### Experiment 10 — Counters Using Shift Registers (Ring & Johnson Counters)

- **Aim:** To construct a 4-bit **Ring Counter** (\(Q_3 \to D_0\), Mod-4) and a 4-bit **Johnson (Twisted-Ring) Counter** (\(Q_3' \to D_0\), Mod-8) using `7474` flip-flops.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 100" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="320" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#8b5cf6">Feedback Connection: Ring (Q₃) vs Johnson / Twisted-Ring (Q₃')</text><rect x="130" y="34" width="380" height="36" rx="5" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.6"/><text x="320" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#8b5cf6">4-Bit Shift Register (Q₀ → Q₁ → Q₂ → Q₃)</text><polyline points="510,52 560,52 560,86 80,86 80,52 124,52" fill="none" stroke="#10b981" stroke-width="1.6"/><polygon points="122,48 130,52 122,56" fill="#10b981"/><text x="320" y="81" text-anchor="middle" font-size="8.5" fill="#10b981" font-weight="700">Ring: Q₃ → D₀ (Mod N = 4)  |  Johnson: Q₃' → D₀ (Mod 2N = 8)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E10.1: Shift-register feedback loop yielding Ring (one-hot) or Johnson (glitch-free Gray-adjacent) counters.</figcaption></figure>

- **Sample Sequences:** Ring (seed `1000`): `1000 → 0100 → 0010 → 0001`. Johnson (seed `0000`): `0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001`.
- **Viva Q&A:** *Q: What advantage does a Johnson counter have over a Ring counter?* **A:** It produces **double** the states (\(2N\) vs \(N\)) with the same number of flip-flops and needs only 2-input gates to decode every state glitch-free.

---

## Part B — Linear IC Experiments (11–18)

### Experiment 11 — Summer, Integrator and Differentiator Using IC 741

- **Aim:** To design and test an inverting summing amplifier, practical (lossy) integrator, and practical differentiator using op-amp `µA741`.
- **Equations:**
  - *Summer:* \(V_o = -\left(\dfrac{R_f}{R_1}V_1 + \dfrac{R_f}{R_2}V_2\right)\).
  - *Integrator:* \(V_o = -\dfrac{1}{R_1 C_f}\int V_{\text{in}}\,dt\) (add parallel \(R_f \approx 10 R_1\) to avoid DC saturation).
  - *Differentiator:* \(V_o = -R_f C_1 \dfrac{dV_{\text{in}}}{dt}\) (add series \(R_1\) to suppress high-frequency noise).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 155" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="165" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">Practical Op-Amp Integrator</text><polygon points="150,52 222,88 150,124" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/><text x="166" y="79" font-size="11" fill="currentColor">−</text><text x="166" y="109" font-size="11" fill="currentColor">+</text><line x1="150" y1="104" x2="118" y2="104" stroke="currentColor" stroke-width="1.3"/><line x1="118" y1="104" x2="118" y2="132" stroke="currentColor" stroke-width="1.3"/><line x1="106" y1="132" x2="130" y2="132" stroke="currentColor" stroke-width="1.5"/><text x="26" y="79" font-size="9" fill="currentColor">v_in</text><line x1="48" y1="75" x2="72" y2="75" stroke="currentColor" stroke-width="1.4"/><rect x="72" y="67" width="38" height="16" fill="none" stroke="currentColor"/><text x="91" y="61" text-anchor="middle" font-size="8.5" fill="currentColor">R₁ 10k</text><line x1="110" y1="75" x2="150" y2="75" stroke="currentColor" stroke-width="1.4"/><line x1="130" y1="75" x2="130" y2="38" stroke="#10b981" stroke-width="1.4"/><line x1="130" y1="38" x2="180" y2="38" stroke="#10b981" stroke-width="1.4"/><line x1="180" y1="28" x2="180" y2="48" stroke="#10b981" stroke-width="2"/><line x1="188" y1="28" x2="188" y2="48" stroke="#10b981" stroke-width="2"/><text x="184" y="23" text-anchor="middle" font-size="8" fill="#10b981">C_f (∥ R_f)</text><polyline points="188,38 242,38 242,88" fill="none" stroke="#10b981" stroke-width="1.4"/><line x1="222" y1="88" x2="278" y2="88" stroke="currentColor" stroke-width="1.5"/><text x="284" y="92" font-size="9.5" fill="#10b981" font-weight="700">v_o</text><line x1="334" y1="12" x2="334" y2="146" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="510" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">Square Input → Triangular Output</text><polyline points="366,64 366,38 430,38 430,64 494,64 494,38 558,38 558,64 622,64" fill="none" stroke="currentColor" stroke-width="1.5"/><polyline points="366,86 430,130 494,86 558,130 622,86" fill="none" stroke="#10b981" stroke-width="2.1"/><text x="628" y="54" font-size="8.5" fill="currentColor">v_in</text><text x="628" y="112" font-size="8.5" fill="#10b981" font-weight="700">v_o</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E11.1: Practical inverting integrator schematic (left) and inverted triangular output for a square input (right).</figcaption></figure>

- **Sample Observation:** Summer (\(R_1=R_2=R_f=10\text{ k}\Omega\)): \(V_1=1.0\text{ V}, V_2=2.0\text{ V} \Rightarrow V_o = -2.98\text{ V}\). Integrator (\(R_1=10\text{ k}\Omega, C_f=0.01\,\mu\text{F}, f=1\text{ kHz}\)): clean linear triangular wave.
- **Viva Q&A:** *Q: Why place a large resistor \(R_f\) in parallel with \(C_f\) in a practical integrator?* **A:** Without \(R_f\), input offset voltage integrates over time until the op-amp saturates at \(\pm V_{\text{sat}}\).

---

### Experiment 12 — Inverting and Non-Inverting Amplifiers

- **Aim:** To design and test inverting (\(A_v = -R_f/R_1\)) and non-inverting (\(A_v = 1 + R_f/R_1\)) amplifiers using IC `741` (target \(|A_v| = 10\)) and verify phase relationship and bandwidth.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 130" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="160" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">Inverting: A_v = −R_f / R₁ (180°)</text><polygon points="140,46 212,80 140,114" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/><text x="155" y="72" font-size="10" fill="currentColor">−</text><text x="155" y="100" font-size="10" fill="currentColor">+</text><line x1="60" y1="68" x2="140" y2="68" stroke="currentColor" stroke-width="1.4"/><text x="46" y="72" font-size="8.5" fill="currentColor">v_in</text><polyline points="122,68 122,34 228,34 228,80" fill="none" stroke="#10b981" stroke-width="1.4"/><text x="175" y="30" text-anchor="middle" font-size="8.5" fill="#10b981">R_f 10k</text><line x1="212" y1="80" x2="262" y2="80" stroke="currentColor" stroke-width="1.5"/><text x="270" y="84" font-size="9" fill="#10b981">v_o</text><line x1="320" y1="12" x2="320" y2="124" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="480" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">Non-Inverting: A_v = 1 + R_f / R₁ (0°)</text><polygon points="460,46 532,80 460,114" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6"/><text x="475" y="72" font-size="10" fill="currentColor">−</text><text x="475" y="100" font-size="10" fill="currentColor">+</text><line x1="382" y1="96" x2="460" y2="96" stroke="#3b82f6" stroke-width="1.4"/><text x="366" y="100" font-size="8.5" fill="#3b82f6">v_in</text><polyline points="442,68 442,34 548,34 548,80" fill="none" stroke="#f59e0b" stroke-width="1.4"/><text x="495" y="30" text-anchor="middle" font-size="8.5" fill="#f59e0b">R_f 10k</text><line x1="532" y1="80" x2="582" y2="80" stroke="currentColor" stroke-width="1.5"/><text x="590" y="84" font-size="9" fill="#10b981">v_o</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E12.1: Basic closed-loop op-amp amplifier configurations using virtual-short feedback.</figcaption></figure>

- **Sample Observation (\(R_f=10\text{ k}\Omega, R_1=1\text{ k}\Omega, v_{\text{in}}=0.5\text{ V}_{\text{pp}}\)):** Inverting: \(v_o = 4.96\text{ V}_{\text{pp}}\) (\(180^\circ\)). Non-inverting: \(v_o = 5.45\text{ V}_{\text{pp}}\) (\(0^\circ\)).
- **Viva Q&A:** *Q: What is the approximate bandwidth of a `741` configured for gain 10?* **A:** \(GBW / A_{CL} \approx 1\text{ MHz} / 10 = 100\text{ kHz}\).

---

### Experiment 13 — Astable and Monostable Multivibrator Using IC 741

- **Aim:** To design and test a free-running square-wave astable multivibrator and a triggered monostable multivibrator using op-amp `741`.
- **Equations:** \(\beta = \dfrac{R_1}{R_1 + R_2}\); Astable \(T = 2 R C \ln\!\left(\dfrac{1+\beta}{1-\beta}\right)\). For \(R_1=R_2\) (\(\beta=0.5\)): \(T \approx 2.2\,RC\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 140" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="340" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#f59e0b">Op-Amp Astable: Capacitor Exponential Ramp &amp; ±V_sat Square Wave</text><line x1="62" y1="74" x2="616" y2="74" stroke="currentColor" opacity="0.4" stroke-dasharray="3,2"/><polyline points="62,118 62,34 210,34 210,118 358,118 358,34 506,34 506,118 616,118" fill="none" stroke="#3b82f6" stroke-width="2"/><path d="M62,98 Q128,60 210,50 Q282,92 358,98 Q424,60 506,50 Q574,90 616,96" fill="none" stroke="#10b981" stroke-width="2.1"/><text x="622" y="38" font-size="8.5" fill="#3b82f6">+V_sat</text><text x="622" y="122" font-size="8.5" fill="#3b82f6">−V_sat</text><text x="218" y="54" font-size="8.5" fill="#10b981">+βV_sat</text><text x="364" y="102" font-size="8.5" fill="#10b981">−βV_sat</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E13.1: Output toggles cleanly whenever capacitor voltage \(v_C\) crosses \(\pm\beta V_{\text{sat}}\).</figcaption></figure>

- **Sample Observation (\(R_1=R_2=10\text{ k}\Omega, R=10\text{ k}\Omega, C=0.047\,\mu\text{F}\)):** \(T_{\text{theo}} = 1.03\text{ ms}\;(967\text{ Hz})\); measured \(f = 945\text{ Hz}\), \(V_o = \pm 10.6\text{ V}\).
- **Viva Q&A:** *Q: How do you convert the astable into a monostable multivibrator?* **A:** Clamp the capacitor voltage across a diode to prevent charging past \(+0.7\text{ V}\) and add a negative-edge trigger differentiator to the non-inverting input.

---

### Experiment 14 — Realization of ADC and DAC

- **Aim:** To build and test a 4-bit **R–2R Ladder DAC** using op-amp `741` and a 2-bit **Flash ADC** using op-amp comparators and a priority encoder.
- **Equation (4-bit R–2R DAC):** \(V_o = -V_{\text{ref}}\dfrac{R_f}{R}\left(\dfrac{b_3}{2} + \dfrac{b_2}{4} + \dfrac{b_1}{8} + \dfrac{b_0}{16}\right)\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="320" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">4-Bit R–2R Ladder DAC Staircase Transfer Characteristic</text><line x1="70" y1="100" x2="580" y2="100" stroke="currentColor" stroke-width="1.3"/><line x1="70" y1="100" x2="70" y2="30" stroke="currentColor" stroke-width="1.3"/><polyline points="70,100 100,100 100,95 130,95 130,90 160,90 160,85 190,85 190,80 220,80 220,75 250,75 250,70 280,70 280,65 310,65 310,60 340,60 340,55 370,55 370,50 400,50 400,45 430,45 430,40 460,40 460,35 490,35 490,30 520,30" fill="none" stroke="#3b82f6" stroke-width="2"/><text x="576" y="114" text-anchor="end" font-size="8.5" fill="currentColor">Digital Input (0000 to 1111)</text><text x="64" y="38" text-anchor="end" font-size="8.5" fill="currentColor">V_o</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E14.1: Monotonic staircase output of a 4-bit R–2R ladder DAC (16 discrete steps).</figcaption></figure>

- **Sample Observation (\(V_{\text{ref}}=5\text{ V}\), step \(= 0.3125\text{ V}\)):** `0001 → -0.31 V`, `0100 → -1.24 V`, `1000 → -2.49 V`, `1111 → -4.67 V`.
- **Viva Q&A:** *Q: Why is an R–2R ladder preferred over a weighted-resistor DAC?* **A:** It uses only **two** precision resistor values (`R` and `2R`), making IC fabrication and matching far simpler and more accurate.

---

### Experiment 15 — Astable and Monostable Multivibrator Using IC 555

- **Aim:** To design and test a **555 timer** configured as (a) an astable oscillator (\(f=1\text{ kHz}\)) and (b) a monostable one-shot pulse generator (\(T_p = 1.1\text{ ms}\)).
- **Equations:**
  - *Astable:* \(t_H = 0.693(R_A + R_B)C\), \(\quad t_L = 0.693 R_B C\), \(\quad f = \dfrac{1.44}{(R_A + 2 R_B)C}\).
  - *Monostable:* \(T_p = 1.1\,R C\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 140" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="165" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">IC 555 Pinout (DIP-8)</text><rect x="96" y="34" width="138" height="84" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6"/><text x="165" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#10b981">NE555</text><text x="88" y="49" text-anchor="end" font-size="8.5" fill="currentColor">1 GND</text><text x="88" y="69" text-anchor="end" font-size="8.5" fill="currentColor">2 TRIG</text><text x="88" y="89" text-anchor="end" font-size="8.5" fill="currentColor">3 OUT</text><text x="88" y="109" text-anchor="end" font-size="8.5" fill="currentColor">4 RST</text><text x="242" y="49" font-size="8.5" fill="#ef4444">8 VCC</text><text x="242" y="69" font-size="8.5" fill="currentColor">7 DIS</text><text x="242" y="89" font-size="8.5" fill="currentColor">6 THR</text><text x="242" y="109" font-size="8.5" fill="currentColor">5 CTRL</text><line x1="334" y1="12" x2="334" y2="132" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="510" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">Astable: V_C Oscillates (⅓V_CC to ⅔V_CC)</text><polyline points="366,112 366,46 472,46 472,112 522,112 522,46 628,46" fill="none" stroke="#3b82f6" stroke-width="2"/><path d="M366,94 Q414,68 472,62 Q502,88 522,94 Q570,68 628,62" fill="none" stroke="#10b981" stroke-width="2"/><text x="418" y="40" text-anchor="middle" font-size="8" fill="#3b82f6">t_H</text><text x="497" y="124" text-anchor="middle" font-size="8" fill="#3b82f6">t_L</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E15.1: NE555 DIP-8 pin configuration (left) and astable threshold/output timing waveforms (right).</figcaption></figure>

- **Sample Observation:** Astable (\(R_A=4.7\text{ k}\Omega, R_B=4.7\text{ k}\Omega, C=0.1\,\mu\text{F}\)): \(f_{\text{theo}}=1.02\text{ kHz}\), duty \(= 66.7\%\); measured \(f = 1.00\text{ kHz}\), duty \(= 66\%\). Monostable (\(R=10\text{ k}\Omega, C=0.1\,\mu\text{F}\)): \(T_p = 1.1\text{ ms}\) (measured \(1.08\text{ ms}\)).
- **Viva Q&A:** *Q: Why can't a basic 555 astable achieve 50% duty cycle without modification?* **A:** Because \(C\) charges through \(R_A + R_B\) and discharges only through \(R_B\), so \(t_H > t_L\) always; placing a bypass diode across \(R_B\) enables \(\le 50\%\) duty cycle.

---

### Experiment 16 — Study of IC Power Amplifier LM380

- **Aim:** To construct an audio power amplifier using `LM380` (fixed internal gain \(A_v = 50\), i.e., **34 dB**), measure its frequency response, and determine maximum undistorted output power across an \(8\,\Omega\) speaker/load.
- **Equation:** \(P_o = \dfrac{V_{o,\text{rms}}^2}{R_L}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 110" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="48" y="60" font-size="9" fill="currentColor">v_in (1kHz)</text><line x1="100" y1="56" x2="170" y2="56" stroke="#3b82f6" stroke-width="1.5"/><rect x="170" y="28" width="144" height="58" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/><text x="242" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">LM380</text><text x="242" y="70" text-anchor="middle" font-size="8.5" fill="currentColor">Av = 50 (34 dB)</text><line x1="314" y1="56" x2="368" y2="56" stroke="#10b981" stroke-width="1.5"/><line x1="368" y1="44" x2="368" y2="68" stroke="#10b981" stroke-width="2"/><line x1="376" y1="44" x2="376" y2="68" stroke="#10b981" stroke-width="2"/><text x="372" y="38" text-anchor="middle" font-size="8" fill="#10b981">470 μF</text><line x1="376" y1="56" x2="438" y2="56" stroke="#10b981" stroke-width="1.5"/><rect x="438" y="38" width="24" height="36" fill="none" stroke="#f59e0b" stroke-width="1.6"/><text x="470" y="60" font-size="9" fill="#f59e0b">R_L = 8 Ω</text><text x="242" y="102" text-anchor="middle" font-size="8.5" fill="#ef4444">Single supply +12 V..+18 V (Pin 14) • Heat-sink GND tabs (3,4,5,10,11,12)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E16.1: Simplified LM380 audio power amplifier hookup with AC output coupling capacitor to \(8\,\Omega\) load.</figcaption></figure>

- **Sample Observation (\(V_S=12\text{ V}, R_L=8\,\Omega\)):** Midband gain = **33.8 dB**, \(BW \approx 100\text{ Hz–100 kHz}\), max clean output \(V_{o,\text{rms}} = 3.2\text{ V} \Rightarrow P_o = 1.28\text{ W}\).
- **Viva Q&A:** *Q: Why is a large 470 μF capacitor placed in series with the 8 Ω speaker?* **A:** Single-supply operation biases the output pin at \(V_S/2\) (+6 V DC); the capacitor blocks DC from damaging the speaker while passing audio down to ~42 Hz.

---

### Experiment 17 — Study of IC Voltage Regulator 723

- **Aim:** To construct an adjustable low-voltage/high-voltage DC regulator using precision IC `µA723` (with internal 7.15 V temperature-compensated reference) and measure line and load regulation.
- **Equation (High-Voltage Config, \(V_o > 7\text{ V}\)):** \(V_o = V_{\text{ref}}\left(1 + \dfrac{R_1}{R_2}\right)\), where \(V_{\text{ref}} \approx 7.15\text{ V}\); current limit \(I_{sc} = \dfrac{0.65\text{ V}}{R_{sc}}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="320" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#8b5cf6">IC 723 Adjustable Regulator Block Flow</text><rect x="30" y="42" width="84" height="40" rx="4" fill="rgba(239,68,68,0.12)" stroke="#ef4444"/><text x="72" y="66" text-anchor="middle" font-size="9" fill="#ef4444">Unreg V_in</text><line x1="114" y1="62" x2="154" y2="62" stroke="currentColor" stroke-width="1.5"/><rect x="154" y="34" width="144" height="56" rx="5" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.6"/><text x="226" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#8b5cf6">µA723 Core</text><text x="226" y="74" text-anchor="middle" font-size="8.5" fill="currentColor">V_ref + Error Amp</text><line x1="298" y1="62" x2="344" y2="62" stroke="currentColor" stroke-width="1.5"/><rect x="344" y="42" width="90" height="40" rx="4" fill="rgba(245,158,11,0.12)" stroke="#f59e0b"/><text x="389" y="66" text-anchor="middle" font-size="9" fill="#f59e0b">R_sc (I_limit)</text><line x1="434" y1="62" x2="484" y2="62" stroke="#10b981" stroke-width="1.5"/><rect x="484" y="42" width="118" height="40" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981"/><text x="543" y="66" text-anchor="middle" font-size="9.5" font-weight="700" fill="#10b981">Regulated V_o</text><polyline points="543,82 543,104 226,104 226,90" fill="none" stroke="#3b82f6" stroke-width="1.3"/><text x="384" y="114" text-anchor="middle" font-size="8.5" fill="#3b82f6">R₁–R₂ feedback divider sets output voltage</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E17.1: µA723 closed-loop linear regulation with short-circuit current sensing resistor \(R_{sc}\).</figcaption></figure>

- **Sample Observation (Set for 12 V, \(V_{\text{in}}=18\text{ V}, R_{sc}=4.7\,\Omega\)):** \(V_{NL}=12.04\text{ V}\), \(V_{FL}=11.98\text{ V}\) at 100 mA → **Load Reg = 0.50%**, current limiting activates sharply at \(\approx 138\text{ mA}\).
- **Viva Q&A:** *Q: How do you boost `723` output current beyond 150 mA?* **A:** Add an external NPN pass transistor (`2N3055`) driven by pin 10 (`V_out`).

---

### Experiment 18 — PLL as Free-Running Oscillator and Frequency Multiplier

- **Aim:** To study the Phase-Locked Loop IC (`NE565` / `CD4046`), measure its free-running frequency (\(f_0\)), lock range (\(f_L\)), and capture range (\(f_C\)), and configure it as a **frequency multiplier** by inserting a divide-by-\(N\) counter in the feedback path.
- **Equations (NE565):** \(f_0 \approx \dfrac{0.3}{R_1 C_1}\), \(\quad f_L = \pm \dfrac{8 f_0}{V}\) (where \(V = +V_{CC} - (-V_{EE})\)); Multiplier output \(f_{\text{out}} = N \cdot f_{\text{in}}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 128" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="340" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">PLL Frequency Multiplier Block Diagram (f_out = N · f_in)</text><text x="26" y="60" font-size="9" fill="currentColor">f_in</text><line x1="48" y1="56" x2="88" y2="56" stroke="currentColor" stroke-width="1.5"/><rect x="88" y="36" width="110" height="40" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="143" y="60" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">Phase Det.</text><line x1="198" y1="56" x2="238" y2="56" stroke="currentColor" stroke-width="1.5"/><rect x="238" y="36" width="110" height="40" rx="5" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.5"/><text x="293" y="60" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8b5cf6">Low-Pass</text><line x1="348" y1="56" x2="388" y2="56" stroke="currentColor" stroke-width="1.5"/><rect x="388" y="36" width="110" height="40" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/><text x="443" y="60" text-anchor="middle" font-size="9.5" font-weight="700" fill="#10b981">VCO</text><line x1="498" y1="56" x2="584" y2="56" stroke="#10b981" stroke-width="1.6"/><text x="592" y="60" font-size="9.5" fill="#10b981" font-weight="700">N·f_in</text><polyline points="544,56 544,102 350,102" fill="none" stroke="#f59e0b" stroke-width="1.5"/><rect x="238" y="86" width="112" height="32" rx="4" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.5"/><text x="294" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#f59e0b">÷ N Counter</text><polyline points="238,102 143,102 143,76" fill="none" stroke="#f59e0b" stroke-width="1.5"/><polygon points="139,78 143,71 147,78" fill="#f59e0b"/></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E18.1: Inserting a divide-by-\(N\) counter (e.g., 7490) forces VCO to lock at \(f_{\text{out}} = N f_{\text{in}}\).</figcaption></figure>

- **Sample Observation (`NE565`, ±6 V, \(R_1=4.7\text{ k}\Omega, C_1=0.01\,\mu\text{F}\)):** \(f_0 = 6.38\text{ kHz}\) (measured \(6.25\text{ kHz}\)), lock range \(\approx \pm 4.1\text{ kHz}\), capture range \(\approx \pm 1.8\text{ kHz}\). With `7490` (÷10) in feedback and \(f_{\text{in}} = 600\text{ Hz}\), VCO locks precisely at **6.00 kHz**.
- **Viva Q&A:** *Q: Why is the capture range always smaller than or equal to the lock range?* **A:** When initially unlocked, the high-frequency difference signal is attenuated by the low-pass filter, so the VCO requires the input to be closer to \(f_0\) to acquire lock than to stay locked.
