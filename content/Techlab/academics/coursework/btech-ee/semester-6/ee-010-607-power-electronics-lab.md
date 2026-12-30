---
title: "EE 010 607 — Power Electronics Lab"
linkTitle: "Power Electronics Lab"
weight: 120
description: "MGU B.Tech EE (2010 Scheme) · Semester 6 · EE 010 607 — Power Electronics Lab (2 credits)."
tags: ["B.Tech EE", "Semester 6", "Lab", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 607`
- **Semester:** Semester 6
- **Category:** Lab
- **Credits:** 2
- **Teaching Scheme:** 3 hours practical per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (p. 64)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To provide experience on design and analysis of power electronic circuits used for
power electronic applications.

## Experiments

1. Study of VI characteristics of SCR and TRIAC.
2. Study of BJT, IGBT, GTO & MOSFET.
3. R, RC and UJT firing circuit for control of SCRs.
4. Design and Implementation of Ramp-Comparator and digital firing scheme for simple
SCR circuits.
5. Automatic lighting control with SCRs and optoelectronic components.
6. AC phase control using SCR and TRIAC.
7. Speed control of DC motor using choppers and converters.
8. Generation and study the PWM control signal for single phase dc to ac inverter.
9. Study and use of single phase half controlled and fully controlled AC to DC converter
and effect of firing angle control on load voltage waveforms.
10. Study and use of back to back connected SCR/TRIAC controlled AC voltage controller
and its waveforms with variations of firing angle.
11. Study and use of chopper circuit for the control of DC voltage using
(i) Pulse width control
(ii) Frequency control
12. Study of single phase inverter and its waveforms.
13. Study of 3 phase firing circuit with synchronization and testing with 3 phase AC to DC
bridge converter. Testing waveforms of digital firing modules.
14. Study and testing of 3 phase bridge inverter with different types of loads.
15. Simulation of gating circuits and simple converter circuits.
16. Harmonic Analysis of Power Electronic devices.
17. Simulation of firing circuits using Pspice.
18. Microprocessor based 3 phase fully controlled converter.

## References

1. Joseph Vithayathil , Power Electronics-Principles and applications, TMH, 2010
2. M.H. Rashid , Power Electronics – Circuits, Devices and Applications, PHI/Pearson
2005

## Notes & Resources

> **Lab Safety Note:** Always use an isolation transformer when probing mains-referenced converters on a CRO/DSO. Verify gate-drive isolation (pulse transformer or opto-isolator), confirm fuse ratings before energizing, and discharge DC-link capacitors before modifying wiring.

---

### Experiment 1: Study of V–I Characteristics of SCR and TRIAC

**Aim:** To plot the static \(V\text{–}I\) characteristics of a Silicon Controlled Rectifier (SCR, e.g., TYN612/2N1595) and a TRIAC (e.g., BT136) and determine latching current (\(I_L\)), holding current (\(I_H\)), and forward breakover voltage (\(V_{BO}\)) for different gate currents.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 240" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: Test circuit -->
  <text x="155" y="22" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">SCR Test Circuit</text>
  <rect x="28" y="88" width="44" height="58" rx="4" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="50" y="121" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">Vaa</text>
  <polyline points="50,88 50,54 115,54" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <polyline points="115,54 123,46 131,62 139,46 147,62 155,54" fill="none" stroke="#10b981" stroke-width="1.5"/>
  <text x="135" y="40" text-anchor="middle" fill="#10b981" font-size="9.5">RL</text>
  <line x1="155" y1="54" x2="215" y2="54" stroke="currentColor" stroke-width="1.4"/>
  <circle cx="192" cy="54" r="11" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <text x="192" y="58" text-anchor="middle" fill="currentColor" font-size="9" font-weight="700">A</text>
  <!-- SCR symbol -->
  <line x1="215" y1="54" x2="215" y2="105" stroke="currentColor" stroke-width="1.4"/>
  <polygon points="200,105 230,105 215,132" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.5"/>
  <line x1="200" y1="133" x2="230" y2="133" stroke="#ef4444" stroke-width="1.8"/>
  <line x1="215" y1="133" x2="215" y2="190" stroke="currentColor" stroke-width="1.4"/>
  <polyline points="222,133 242,148 268,148" fill="none" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="275" y="152" fill="#f59e0b" font-size="9.5" font-weight="700">Gate (Ig)</text>
  <line x1="50" y1="146" x2="50" y2="190" stroke="currentColor" stroke-width="1.4"/>
  <line x1="50" y1="190" x2="215" y2="190" stroke="currentColor" stroke-width="1.4"/>
  <text x="242" y="114" fill="#ef4444" font-size="9.5" font-weight="700">V_AK</text>

  <!-- Right: SCR & TRIAC V-I curves -->
  <text x="530" y="22" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">SCR (solid) &amp; TRIAC (dashed) V-I Curves</text>
  <line x1="365" y1="145" x2="710" y2="145" stroke="currentColor" stroke-width="1.3"/>
  <line x1="525" y1="220" x2="525" y2="38" stroke="currentColor" stroke-width="1.3"/>
  <!-- SCR forward curves -->
  <path d="M 525 145 L 650 140 C 668 139, 672 132, 668 122 C 655 112, 560 120, 548 100 L 552 44" fill="none" stroke="#3b82f6" stroke-width="2.1"/>
  <path d="M 525 145 L 605 139 C 618 138, 616 126, 560 112 L 552 44" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <!-- SCR reverse blocking -->
  <path d="M 525 145 L 395 152 L 385 205" fill="none" stroke="#ef4444" stroke-width="1.9"/>
  <!-- TRIAC Q3 conduction -->
  <path d="M 525 145 L 405 151 C 392 152, 420 165, 495 176 L 492 218" fill="none" stroke="#8b5cf6" stroke-width="1.8" stroke-dasharray="5,3"/>
  <text x="676" y="138" fill="#3b82f6" font-size="9">V_BO (Ig=0)</text>
  <text x="615" y="128" fill="#10b981" font-size="9">Ig2 &gt; Ig1</text>
  <text x="562" y="102" fill="currentColor" font-size="9">IL / IH</text>
  <text x="415" y="198" fill="#8b5cf6" font-size="9">TRIAC Q-III</text>
  <text x="706" y="138" text-anchor="end" fill="currentColor" font-size="9.5">+V</text>
  <text x="534" y="45" fill="currentColor" font-size="9.5">+I</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1: SCR characterization circuit and static <em>V–I</em> characteristics comparing unidirectional SCR blocking with bidirectional TRIAC Quadrant-I/III conduction.</figcaption></figure>

**Observation Table:**

| Gate Current \(I_g\) (mA) | Forward Breakover \(V_{BO}\) (V) | On-State Drop \(V_T\) (V) | Latching Current \(I_L\) (mA) | Holding Current \(I_H\) (mA) |
| :---: | :---: | :---: | :---: | :---: |
| \(0\) | | | | |
| \(I_{g1}\) | | | | |
| \(I_{g2} > I_{g1}\) | | | | |

**Viva-Voce Q&A:**
1. *Distinguish between \(I_L\) and \(I_H\).* — \(I_L\) is the minimum anode current required during **turn-on** to keep the SCR latched after removing gate pulse; \(I_H\) is the minimum anode current during **turn-off** below which it reverts to blocking (\(I_L > I_H\), typically \(2\text{–}3\times\)).
2. *Why does \(V_{BO}\) drop as \(I_g\) increases?* — Higher gate current injects carriers into the central p-base, increasing \(\alpha_1 + \alpha_2\) toward unity at a lower anode voltage.
3. *In which quadrants is a TRIAC most sensitive?* — Quadrants I+, II−, and III−; IV+ is the least sensitive and usually avoided.

---

### Experiment 2: Study of BJT, IGBT, GTO & MOSFET

**Aim:** To study and compare the output/transfer switching characteristics, gate/base drive requirements, and symbol/structure of Power BJT, Power MOSFET, IGBT, and GTO.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 165" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- BJT -->
  <rect x="20" y="20" width="155" height="125" rx="8" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="97" y="42" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">Power BJT (NPN)</text>
  <text x="97" y="66" text-anchor="middle" fill="currentColor" font-size="10">Current-controlled</text>
  <text x="97" y="84" text-anchor="middle" fill="currentColor" font-size="10">Low V_CE(sat)</text>
  <text x="97" y="102" text-anchor="middle" fill="currentColor" font-size="10">~10-20 kHz max</text>
  <text x="97" y="124" text-anchor="middle" fill="#ef4444" font-size="9.5">2nd breakdown risk</text>
  <!-- MOSFET -->
  <rect x="200" y="20" width="155" height="125" rx="8" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.4"/>
  <text x="277" y="42" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="700">Power MOSFET</text>
  <text x="277" y="66" text-anchor="middle" fill="currentColor" font-size="10">Voltage-controlled</text>
  <text x="277" y="84" text-anchor="middle" fill="currentColor" font-size="10">Majority carrier</text>
  <text x="277" y="102" text-anchor="middle" fill="currentColor" font-size="10">100 kHz - 1 MHz</text>
  <text x="277" y="124" text-anchor="middle" fill="#10b981" font-size="9.5">+ve Temp Coeff (easy ||)</text>
  <!-- IGBT -->
  <rect x="380" y="20" width="155" height="125" rx="8" fill="rgba(139,92,246,0.08)" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="457" y="42" text-anchor="middle" fill="#8b5cf6" font-size="11.5" font-weight="700">IGBT</text>
  <text x="457" y="66" text-anchor="middle" fill="currentColor" font-size="10">MOS gate + BJT output</text>
  <text x="457" y="84" text-anchor="middle" fill="currentColor" font-size="10">High V, Low V_CE(on)</text>
  <text x="457" y="102" text-anchor="middle" fill="currentColor" font-size="10">~2-50 kHz</text>
  <text x="457" y="124" text-anchor="middle" fill="#8b5cf6" font-size="9.5">Tail current turn-off</text>
  <!-- GTO -->
  <rect x="560" y="20" width="160" height="125" rx="8" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="640" y="42" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="700">GTO Thyristor</text>
  <text x="640" y="66" text-anchor="middle" fill="currentColor" font-size="10">+Ig ON / -Ig OFF</text>
  <text x="640" y="84" text-anchor="middle" fill="currentColor" font-size="10">Very high MW rating</text>
  <text x="640" y="102" text-anchor="middle" fill="currentColor" font-size="10">&lt; 1 kHz</text>
  <text x="640" y="124" text-anchor="middle" fill="#f59e0b" font-size="9.5">Needs big -Ig (20-30%)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2: Architectural and switching comparison of BJT, Power MOSFET, IGBT, and GTO devices.</figcaption></figure>

**Observation Table (Measured Static Parameters):**

| Device | Control Terminal Input | Threshold / \(V_{BE}\) (V) | On-State Drop (V) | Max Switching Freq. | Typical Application |
| :--- | :---: | :---: | :---: | :---: | :--- |
| BJT | \(I_B\) | | | | Low-freq linear / SMPS |
| MOSFET | \(V_{GS}\) | | | | High-freq SMPS, DC choppers |
| IGBT | \(V_{GE}\) | | | | Inverters, EV drives, UPS |
| GTO | \(+I_G / -I_G\) | | | | MW traction & HVDC |

**Viva-Voce Q&A:**
1. *Why are MOSFETs preferred for paralleling?* — Positive temperature coefficient of \(R_{DS(on)}\) causes hotter devices to carry less current, ensuring automatic current sharing.
2. *What causes the IGBT turn-off "tail current"?* — Slow recombination of stored minority carriers in the \(n^-\) drift region after the MOS channel turns off.
3. *Why does a GTO require a high negative gate current pulse?* — Turn-off gain \(\beta_{\text{off}}\) is typically only \(3\text{–}5\), so \(I_{G,\text{off}} \approx I_A / 4\).

---

### Experiment 3: R, RC, and UJT Firing Circuits for SCR Control

**Aim:** To construct and test Resistance (R), Resistance-Capacitance (RC), and UJT (2N2646) relaxation-oscillator firing circuits and measure the achievable firing angle (\(\alpha\)) range.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- R firing -->
  <rect x="18" y="20" width="215" height="175" rx="7" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <text x="125" y="40" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700">R-Triggering (0 to 90 deg)</text>
  <line x1="40" y1="68" x2="210" y2="68" stroke="currentColor" stroke-width="1.3"/>
  <text x="125" y="92" text-anchor="middle" fill="currentColor" font-size="10">R_min + R_var + Diode -&gt; G</text>
  <path d="M 40 165 Q 82 92, 125 165 T 210 165" fill="none" stroke="#3b82f6" stroke-width="1.4" stroke-dasharray="4,3"/>
  <path d="M 82 165 L 82 128 Q 104 128, 125 165" fill="none" stroke="#ef4444" stroke-width="2.1"/>
  <text x="125" y="182" text-anchor="middle" fill="#ef4444" font-size="9">Max alpha = 90 deg (peak)</text>

  <!-- RC firing -->
  <rect x="260" y="20" width="215" height="175" rx="7" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <text x="367" y="40" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">RC-Triggering (0 to 180 deg)</text>
  <text x="367" y="72" text-anchor="middle" fill="currentColor" font-size="10">Phase-shifted Vc across C</text>
  <text x="367" y="90" text-anchor="middle" fill="currentColor" font-size="10">D1 (charge) / D2 (reset)</text>
  <path d="M 282 165 Q 325 92, 368 165" fill="none" stroke="#10b981" stroke-width="1.4" stroke-dasharray="4,3"/>
  <path d="M 338 165 L 338 134 Q 353 142, 368 165" fill="none" stroke="#ef4444" stroke-width="2.1"/>
  <text x="367" y="182" text-anchor="middle" fill="#10b981" font-size="9">Phase shift: 0 to ~180 deg</text>

  <!-- UJT firing -->
  <rect x="502" y="20" width="220" height="175" rx="7" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <text x="612" y="40" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">UJT Relaxation (Sync Pulse)</text>
  <text x="612" y="68" text-anchor="middle" fill="currentColor" font-size="9.5">Full-wave rect -&gt; Zener clip (Vz)</text>
  <text x="612" y="84" text-anchor="middle" fill="currentColor" font-size="9.5">R-C ramp charges to Vp = eta*Vbb + Vd</text>
  <!-- Sawtooth + pulse -->
  <polyline points="524,142 572,108 572,142 620,108 620,142 668,108 668,142" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
  <polyline points="524,168 570,168 570,152 576,152 576,168 618,168 618,152 624,152 624,168 666,168 666,152 672,152 672,168" fill="none" stroke="#ef4444" stroke-width="1.9"/>
  <text x="612" y="184" text-anchor="middle" fill="#ef4444" font-size="9">Sharp pulses via Pulse Transformer</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3: Comparison of R, RC, and Zener-synchronized UJT relaxation-oscillator SCR firing schemes and output waveforms.</figcaption></figure>

**Key Formula (UJT):** Peak point voltage \(V_P = \eta V_{BB} + V_D\), where \(\eta\) is the intrinsic standoff ratio (typically \(0.55\text{–}0.82\)). Oscillation period \(T \approx RC\ln\!\left(\dfrac{1}{1-\eta}\right)\).

**Observation Table:**

| Firing Scheme | Potentiometer \(R\) (k\(\Omega\)) | Min \(\alpha\) (deg) | Max \(\alpha\) (deg) | Pulse Width / Shape | Load RMS Voltage (V) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| R-triggering | | | | Continuous half-sine | |
| RC-triggering | | | | Phase-shifted sine | |
| UJT-triggering | | | | Sharp exponential spike | |

**Viva-Voce Q&A:**
1. *Why can't R-triggering exceed \(90^\circ\)?* — Gate current is in phase with supply voltage; if it fails to reach \(I_{GT}\) by the peak (\(90^\circ\)), it never reaches \(I_{GT}\) on the falling slope.
2. *Why is a Zener diode used across the UJT supply?* — To clip the rectified AC into a trapezoidal waveform that resets capacitor \(C\) to zero at every zero-crossing for line synchronization.
3. *Why use a pulse transformer at B1?* — For galvanic isolation between the low-voltage firing circuit and the high-voltage SCR anode/cathode circuit.

---

### Experiment 4: Design and Implementation of Ramp-Comparator and Digital Firing Scheme

**Aim:** To design a linear cosine/ramp-comparator analog firing scheme and a counter-based digital firing scheme for an SCR circuit and verify \(\alpha\) linearity with control voltage \(V_c\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="rc-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <polygon points="0 0, 7 3.5, 0 7" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Block diagram -->
  <rect x="20" y="34" width="110" height="44" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="75" y="54" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">Zero-Cross</text>
  <text x="75" y="68" text-anchor="middle" fill="currentColor" font-size="9.5">Detector (ZCD)</text>

  <rect x="160" y="34" width="115" height="44" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="217" y="54" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">Ramp Gen /</text>
  <text x="217" y="68" text-anchor="middle" fill="currentColor" font-size="9.5">Reset Counter</text>

  <rect x="305" y="34" width="120" height="44" rx="6" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="365" y="54" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700">Comparator /</text>
  <text x="365" y="68" text-anchor="middle" fill="currentColor" font-size="9.5">Mag. Compare</text>

  <rect x="455" y="34" width="125" height="44" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="517" y="54" text-anchor="middle" fill="#8b5cf6" font-size="10" font-weight="700">AND + High-Freq</text>
  <text x="517" y="68" text-anchor="middle" fill="currentColor" font-size="9.5">Carrier (10 kHz)</text>

  <rect x="610" y="34" width="110" height="44" rx="6" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="665" y="54" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">Pulse Driver</text>
  <text x="665" y="68" text-anchor="middle" fill="currentColor" font-size="9.5">&amp; Isolation</text>

  <line x1="130" y1="56" x2="156" y2="56" stroke="currentColor" stroke-width="1.3" marker-end="url(#rc-arr)"/>
  <line x1="275" y1="56" x2="301" y2="56" stroke="currentColor" stroke-width="1.3" marker-end="url(#rc-arr)"/>
  <line x1="425" y1="56" x2="451" y2="56" stroke="currentColor" stroke-width="1.3" marker-end="url(#rc-arr)"/>
  <line x1="580" y1="56" x2="606" y2="56" stroke="currentColor" stroke-width="1.3" marker-end="url(#rc-arr)"/>
  <text x="365" y="102" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="700">Vc (0..Vmax) or Digital Word</text>
  <line x1="365" y1="92" x2="365" y2="80" stroke="#ef4444" stroke-width="1.3" marker-end="url(#rc-arr)"/>

  <!-- Waveforms -->
  <polyline points="80,165 260,118 260,165 440,118 440,165" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <line x1="70" y1="142" x2="460" y2="142" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="470" y="146" fill="#ef4444" font-size="9.5">Vc</text>
  <polyline points="500,165 560,165 560,126 635,126 635,165 690,165" fill="none" stroke="#8b5cf6" stroke-width="2"/>
  <text x="598" y="119" text-anchor="middle" fill="#8b5cf6" font-size="9.5">alpha = (Vc/Vp)*180 deg</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4: Block diagram of synchronized ramp-comparator / digital firing scheme with linear firing angle control.</figcaption></figure>

**Observation Table:**

| Control Voltage \(V_c\) (V) / Digital Count | Theoretical \(\alpha\) (deg) | Measured \(\alpha\) (deg) | Output \(V_{\text{dc}}\) (V) |
| :---: | :---: | :---: | :---: |
| \(0.2 V_p\) / 20% | \(36^\circ\) | | |
| \(0.5 V_p\) / 50% | \(90^\circ\) | | |
| \(0.8 V_p\) / 80% | \(144^\circ\) | | |

**Viva-Voce Q&A:**
1. *Why is the comparator output ANDed with a high-frequency carrier?* — Produces a **pulse train** (burst firing) that reduces pulse transformer core size (prevents saturation) and ensures reliable SCR latching with inductive loads.
2. *Advantage of cosine-wave crossing over ramp comparator?* — Gives a **linear** relation between \(V_{\text{dc}}\) and \(V_c\) because \(\alpha = \cos^{-1}(V_c/V_p) \implies V_{\text{dc}} \propto \cos\alpha \propto V_c\).
3. *Digital clock frequency for \(1^\circ\) resolution at \(50\ \mathrm{Hz}\)?* — \(f_{\text{clk}} = 360 \times 50 = 18\ \mathrm{kHz}\).

---

### Experiment 5: Automatic Lighting Control with SCRs and Optoelectronic Components

**Aim:** To implement a dusk-to-dawn automatic lighting controller using an LDR (or photodiode), op-amp/transistor threshold stage, opto-isolator/MOC3021, and SCR/TRIAC.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 165" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="l5-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0, 7 3.5, 0 7" fill="currentColor"/></marker></defs>
  <rect x="24" y="46" width="135" height="68" rx="7" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="91" y="75" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">LDR Divider</text>
  <text x="91" y="94" text-anchor="middle" fill="currentColor" font-size="9.5">Dark: R_LDR high</text>

  <rect x="196" y="46" width="145" height="68" rx="7" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="268" y="75" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700">Schmitt / Op-Amp</text>
  <text x="268" y="94" text-anchor="middle" fill="currentColor" font-size="9.5">Hysteresis stops flicker</text>

  <rect x="378" y="46" width="145" height="68" rx="7" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/>
  <text x="450" y="75" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">Opto-Coupler</text>
  <text x="450" y="94" text-anchor="middle" fill="currentColor" font-size="9.5">PC817 / MOC3021</text>

  <rect x="560" y="46" width="155" height="68" rx="7" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.5"/>
  <text x="637" y="75" text-anchor="middle" fill="#ef4444" font-size="11" font-weight="700">SCR / TRIAC +</text>
  <text x="637" y="94" text-anchor="middle" fill="currentColor" font-size="9.5">AC Lamp Load (230V)</text>

  <line x1="159" y1="80" x2="192" y2="80" stroke="currentColor" stroke-width="1.4" marker-end="url(#l5-arr)"/>
  <line x1="341" y1="80" x2="374" y2="80" stroke="currentColor" stroke-width="1.4" marker-end="url(#l5-arr)"/>
  <line x1="523" y1="80" x2="556" y2="80" stroke="currentColor" stroke-width="1.4" marker-end="url(#l5-arr)"/>
  <text x="370" y="142" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.8">Galvanic isolation between DC sensor stage and AC mains lamp circuit via optical link</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5: Opto-isolated automatic dusk-to-dawn lighting controller using LDR sensing, hysteresis comparator, and SCR/TRIAC switching.</figcaption></figure>

**Observation Table:**

| Ambient Light Condition | \(R_{\text{LDR}}\) (k\(\Omega\)) | Node Voltage \(V_{\text{sense}}\) (V) | Opto LED State | Lamp State |
| :--- | :---: | :---: | :---: | :---: |
| Bright daylight | | | OFF | OFF |
| Threshold twilight | | | Switching | Switching |
| Dark | | | ON | ON |

**Viva-Voce Q&A:**
1. *Why add hysteresis (Schmitt trigger)?* — Prevents rapid flickering/chattering when ambient light hovers near the threshold (e.g., passing clouds or car headlights).
2. *Difference between MOC3021 and MOC3041?* — MOC3021 is random-phase (supports phase dimming); MOC3041 has a built-in zero-cross detector (low EMI for pure ON/OFF lighting).

---

### Experiment 6: AC Phase Control Using SCR and TRIAC

**Aim:** To control the RMS AC voltage delivered to a lamp/resistive load using a DIAC–TRIAC phase controller (and single SCR half-wave/bridge phase control) and plot RMS voltage vs. firing angle \(\alpha\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="175" y="22" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">TRIAC-DIAC Lamp Dimmer</text>
  <rect x="28" y="42" width="290" height="122" rx="7" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <text x="173" y="72" text-anchor="middle" fill="currentColor" font-size="10.5">230V AC -&gt; Lamp Load -&gt; TRIAC (MT2/MT1)</text>
  <text x="173" y="96" text-anchor="middle" fill="#f59e0b" font-size="10">RC Phase-Shift Network (R_var + C)</text>
  <text x="173" y="118" text-anchor="middle" fill="#10b981" font-size="10">-&gt; DIAC (DB3, V_BO ~ 32V) -&gt; Gate</text>
  <text x="173" y="146" text-anchor="middle" fill="currentColor" font-size="9" opacity="0.75">Symmetrical firing on +ve &amp; -ve half-cycles</text>

  <text x="535" y="22" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">Output Voltage Waveform (alpha = 60 deg)</text>
  <line x1="365" y1="115" x2="710" y2="115" stroke="currentColor" stroke-width="1.2"/>
  <path d="M 380 115 Q 455 32, 530 115 Q 605 198, 680 115" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4,3" opacity="0.5"/>
  <path d="M 380 115 L 430 115 L 430 78 Q 478 46, 530 115 L 580 115 L 580 152 Q 628 184, 680 115" fill="none" stroke="#ef4444" stroke-width="2.4"/>
  <text x="405" y="108" text-anchor="middle" fill="#3b82f6" font-size="9">alpha</text>
  <text x="555" y="108" text-anchor="middle" fill="#3b82f6" font-size="9">alpha</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 6: Symmetrical DIAC–TRIAC AC phase control circuit and chopped sinusoidal load voltage waveform.</figcaption></figure>

**Formula (Full-Wave AC RMS Output, Resistive Load):**
$$V_{o,\text{rms}} = V_s\sqrt{\frac{1}{\pi}\left[(\pi - \alpha) + \frac{\sin 2\alpha}{2}\right]}$$

**Observation Table:**

| Firing Angle \(\alpha\) (deg) | Theoretical \(V_{o,\text{rms}}\) (V) | Measured \(V_{o,\text{rms}}\) (V) | Load Current (A) | Lamp Intensity |
| :---: | :---: | :---: | :---: | :---: |
| \(30^\circ\) | | | | Bright |
| \(60^\circ\) | | | | Medium-Bright |
| \(90^\circ\) | \(0.707\,V_s\) | | | Medium |
| \(120^\circ\) | | | | Dim |

**Viva-Voce Q&A:**
1. *Why is a DIAC connected in series with the TRIAC gate?* — Symmetrical breakover (\(\pm 32\ \mathrm{V}\)) delivers crisp, uniform pulses on both half-cycles and minimizes hysteresis.
2. *What is the "snap-on" effect?* — Asymmetric capacitor discharge when turning up from high \(\alpha\) causes the lamp to jump from off to moderate brightness; mitigated with a dual-time-constant network.

---

### Experiment 7: Speed Control of DC Motor Using Choppers and Converters

**Aim:** To control the speed of a separately excited DC motor using (a) a single-phase controlled rectifier and (b) a DC–DC buck chopper, and plot speed \(N\) vs. armature voltage \(V_a\) / duty cycle \(D\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 165" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="m7-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0, 7 3.5, 0 7" fill="currentColor"/></marker></defs>
  <rect x="28" y="38" width="125" height="62" rx="7" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="90" y="65" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">AC / DC Source</text>
  <text x="90" y="83" text-anchor="middle" fill="currentColor" font-size="9.5">230V AC or V_dc</text>

  <rect x="195" y="38" width="185" height="62" rx="7" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="287" y="65" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">SCR Converter (alpha)</text>
  <text x="287" y="83" text-anchor="middle" fill="#10b981" font-size="9.5">or DC Chopper (Duty D)</text>

  <rect x="422" y="38" width="115" height="62" rx="7" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/>
  <text x="479" y="65" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">Freewheeling</text>
  <text x="479" y="83" text-anchor="middle" fill="currentColor" font-size="9.5">Diode + Filter L</text>

  <circle cx="622" cy="69" r="34" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="622" y="66" text-anchor="middle" fill="#8b5cf6" font-size="11.5" font-weight="700">DC M</text>
  <text x="622" y="82" text-anchor="middle" fill="currentColor" font-size="9">Fixed If</text>

  <line x1="153" y1="69" x2="191" y2="69" stroke="currentColor" stroke-width="1.4" marker-end="url(#m7-arr)"/>
  <line x1="380" y1="69" x2="418" y2="69" stroke="currentColor" stroke-width="1.4" marker-end="url(#m7-arr)"/>
  <line x1="537" y1="69" x2="584" y2="69" stroke="currentColor" stroke-width="1.4" marker-end="url(#m7-arr)"/>
  <text x="370" y="138" text-anchor="middle" fill="currentColor" font-size="10">Speed N ~ (Va - Ia*Ra) / (k*phi) — Below rated speed via Va control (constant torque region)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 7: Armature-voltage speed control of a separately excited DC motor via controlled rectifier or DC chopper.</figcaption></figure>

**Observation Table:**

| \(\alpha\) (deg) / Duty \(D\) | Armature Voltage \(V_a\) (V) | Armature Current \(I_a\) (A) | Speed \(N\) (rpm) |
| :---: | :---: | :---: | :---: |
| \(30^\circ\) / \(0.8\) | | | |
| \(60^\circ\) / \(0.6\) | | | |
| \(90^\circ\) / \(0.4\) | | | |

**Viva-Voce Q&A:**
1. *Why is a chopper drive smoother than a phase-controlled rectifier?* — Higher switching frequency (kHz vs. 100 Hz) produces much lower armature current ripple and faster dynamic response.
2. *Which quadrants does a single-quadrant buck chopper support?* — Quadrant I only (motoring, \(V_a > 0, I_a > 0\)). Regenerative braking requires at least a 2-quadrant (Class C) or 4-quadrant (Class E) chopper.

---

### Experiment 8: Generation and Study of PWM Control Signal for Single-Phase DC–AC Inverter

**Aim:** To generate Sinusoidal Pulse Width Modulation (SPWM) gating signals by comparing a low-frequency sinusoidal reference (\(f_r = 50\ \mathrm{Hz}\)) with a high-frequency triangular carrier (\(f_c\)) and study modulation indices \(m_a\) and \(m_f\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 210" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="370" y="20" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">SPWM Carrier (Triangular) vs Reference (Sine) &amp; Gating Pulses</text>
  <!-- Top plot -->
  <line x1="40" y1="84" x2="700" y2="84" stroke="currentColor" stroke-width="1" opacity="0.5"/>
  <path d="M 40 84 Q 205 20, 370 84 T 700 84" fill="none" stroke="#ef4444" stroke-width="2.1"/>
  <polyline points="40,84 68,36 123,132 178,36 233,132 288,36 343,132 398,36 453,132 508,36 563,132 618,36 673,132 700,84" fill="none" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="706" y="88" fill="#ef4444" font-size="9">Vr</text>
  <text x="706" y="42" fill="#3b82f6" font-size="9">Vc</text>
  <!-- Bottom pulses -->
  <line x1="40" y1="184" x2="700" y2="184" stroke="currentColor" stroke-width="1.1"/>
  <polyline points="40,184 96,184 96,150 156,150 156,184 196,184 196,150 278,150 278,184 308,184 308,150 364,150 364,184 440,184 440,150 462,150 462,184 548,184 548,150 578,150 578,184 662,184 662,150 678,150 678,184 700,184" fill="none" stroke="#10b981" stroke-width="2"/>
  <text x="370" y="201" text-anchor="middle" fill="#10b981" font-size="9.5">Widest pulses near sine peak (90 deg); narrowest near zero crossings</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 8: Sinusoidal PWM generation comparing reference sine (<em>V<sub>r</sub></em>) and triangular carrier (<em>V<sub>c</sub></em>), yielding variable-width inverter gating pulses.</figcaption></figure>

**Key Definitions:** Amplitude modulation index \(m_a = V_r / V_c\); Frequency modulation index \(m_f = f_c / f_r\).

**Observation Table:**

| \(m_a = V_r/V_c\) | \(f_c\) (Hz) | \(m_f\) | Min Pulse Width (\(\mu\)s) | Max Pulse Width (\(\mu\)s) | Fundamental \(V_{o1,\text{rms}}\) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| \(0.5\) | | | | | |
| \(0.8\) | | | | | |
| \(1.0\) | | | | | |

**Viva-Voce Q&A:**
1. *What happens when \(m_a > 1\)?* — **Overmodulation**: fundamental increases beyond linear limit, but low-order harmonics (3rd, 5th, 7th) reappear sharply.
2. *Why choose an odd multiple for \(m_f\) in single-phase SPWM?* — Eliminates even harmonics and preserves half-wave symmetry.

---

### Experiment 9: Single-Phase Half-Controlled and Fully Controlled AC–DC Converter

**Aim:** To study single-phase half-controlled (semi-converter) and fully controlled bridge converters under R and RL loads and record \(V_{dc}\) vs. firing angle \(\alpha\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Full-controlled bridge summary -->
  <text x="175" y="22" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">1-ph Fully Controlled Bridge (4 SCRs)</text>
  <rect x="28" y="38" width="294" height="122" rx="7" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="175" y="68" text-anchor="middle" fill="currentColor" font-size="10">T1, T2 fired at alpha (+ve half)</text>
  <text x="175" y="90" text-anchor="middle" fill="currentColor" font-size="10">T3, T4 fired at pi + alpha (-ve half)</text>
  <text x="175" y="118" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">Semi-converter replaces T3,T4 with D3,D4 + FWD</text>
  <text x="175" y="142" text-anchor="middle" fill="#ef4444" font-size="9.5">2-Quadrant (+V/-V, +I) for Full Bridge</text>

  <!-- Continuous RL waveform -->
  <text x="535" y="22" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">Load Voltage (RL, Continuous, alpha=60 deg)</text>
  <line x1="365" y1="118" x2="710" y2="118" stroke="currentColor" stroke-width="1.2"/>
  <path d="M 380 118 L 430 148 L 430 82 Q 485 38, 530 118 L 580 148 L 580 82 Q 635 38, 680 118" fill="none" stroke="#ef4444" stroke-width="2.2"/>
  <path d="M 380 118 L 430 118 L 430 82 Q 485 38, 530 118 L 580 118 L 580 82 Q 635 38, 680 118" fill="none" stroke="#10b981" stroke-width="1.7" stroke-dasharray="5,3"/>
  <text x="416" y="164" fill="#ef4444" font-size="9">Full (-ve excursion)</text>
  <text x="570" y="64" fill="#10b981" font-size="9">Semi (clamped at 0)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 9: Single-phase full-converter (solid red, allowing inversion) vs. semi-converter (dashed green, freewheeling at zero) output voltage waveforms.</figcaption></figure>

**Formulas:**
- Full converter (continuous RL): \(V_{\text{dc}} = \dfrac{2V_m}{\pi}\cos\alpha\).
- Semi-converter (continuous RL): \(V_{\text{dc}} = \dfrac{V_m}{\pi}(1 + \cos\alpha)\).

**Observation Table:**

| \(\alpha\) (deg) | Semi: Calc \(V_{dc}\) (V) | Semi: Meas \(V_{dc}\) (V) | Full: Calc \(V_{dc}\) (V) | Full: Meas \(V_{dc}\) (V) |
| :---: | :---: | :---: | :---: | :---: |
| \(30^\circ\) | | | | |
| \(60^\circ\) | | | | |
| \(90^\circ\) | | | \(0\ \mathrm{V}\) | |
| \(120^\circ\) | | | \(< 0\ \mathrm{V}\) | |

**Viva-Voce Q&A:**
1. *Can a semi-converter operate in inverter mode?* — No; the freewheeling diode prevents negative average load voltage.
2. *Why is input power factor better for a semi-converter at large \(\alpha\)?* — During freewheeling, supply current is zero, eliminating reactive current circulation back into the mains.

---

### Experiment 10: Back-to-Back SCR / TRIAC Controlled AC Voltage Controller

**Aim:** To study an anti-parallel SCR (back-to-back) AC voltage controller and observe load voltage/current waveforms for resistive and inductive loads across varying firing angles \(\alpha\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 160" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Anti-parallel SCRs -->
  <line x1="60" y1="80" x2="180" y2="80" stroke="currentColor" stroke-width="1.5"/>
  <line x1="180" y1="45" x2="180" y2="115" stroke="currentColor" stroke-width="1.5"/>
  <line x1="180" y1="45" x2="310" y2="45" stroke="currentColor" stroke-width="1.5"/>
  <line x1="180" y1="115" x2="310" y2="115" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="230,31 230,59 258,45" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="1.5"/>
  <line x1="259" y1="31" x2="259" y2="59" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="245" y="25" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">SCR1 (alpha)</text>
  <polygon points="260,101 260,129 232,115" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.5"/>
  <line x1="231" y1="101" x2="231" y2="129" stroke="#10b981" stroke-width="1.8"/>
  <text x="245" y="143" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">SCR2 (pi+alpha)</text>
  <line x1="310" y1="45" x2="310" y2="115" stroke="currentColor" stroke-width="1.5"/>
  <line x1="310" y1="80" x2="405" y2="80" stroke="currentColor" stroke-width="1.5"/>
  <rect x="405" y="60" width="90" height="40" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="450" y="84" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">R / RL Load</text>
  <polyline points="495,80 560,80" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="640" y="68" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">For RL load:</text>
  <text x="640" y="86" text-anchor="middle" fill="currentColor" font-size="9.5">alpha must be &gt;= phi</text>
  <text x="640" y="104" text-anchor="middle" fill="currentColor" font-size="9.5">for symmetric control</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 10: Back-to-back (anti-parallel) SCR AC voltage controller schematic.</figcaption></figure>

**Observation Table:**

| \(\alpha\) (deg) | R-Load \(V_{o,\text{rms}}\) (V) | RL-Load \(V_{o,\text{rms}}\) (V) | Extinction Angle \(\beta\) (deg) |
| :---: | :---: | :---: | :---: |
| \(45^\circ\) | | | |
| \(90^\circ\) | | | |
| \(135^\circ\) | | | |

**Viva-Voce Q&A:**
1. *Why are two SCRs preferred over one TRIAC at high power?* — Higher \(dv/dt\) immunity, higher current/voltage ratings, and better thermal dissipation across separate heatsinks.
2. *What happens if \(\alpha < \phi\) on an RL load with a narrow gate pulse?* — One SCR remains conducting past \(\pi\), preventing the second SCR from turning on → asymmetric half-wave conduction and DC saturation.

---

### Experiment 11: Chopper Circuit Control Using (i) Pulse Width Control (ii) Frequency Control

**Aim:** To control the average DC output voltage of a step-down chopper using (i) **PWM** (constant \(T\), variable \(T_{\text{on}}\)) and (ii) **FM / Frequency Control** (constant \(T_{\text{on}}\), variable \(T\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 165" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="180" y="22" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700">(i) PWM: Constant T, Variable Ton</text>
  <polyline points="28,74 28,42 108,42 108,74 168,74 168,42 248,42 248,74 308,74" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <polyline points="28,128 28,96 58,96 58,128 168,128 168,96 198,96 198,128 308,128" fill="none" stroke="#10b981" stroke-width="2"/>
  <text x="315" y="62" fill="#3b82f6" font-size="9">High D</text>
  <text x="315" y="116" fill="#10b981" font-size="9">Low D</text>

  <text x="550" y="22" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">(ii) FM: Constant Ton, Variable T</text>
  <polyline points="390,74 390,42 435,42 435,74 490,74 490,42 535,42 535,74 590,74 590,42 635,42 635,74" fill="none" stroke="#f59e0b" stroke-width="2"/>
  <polyline points="390,128 390,96 435,96 435,128 590,128 590,96 635,96 635,128 690,128" fill="none" stroke="#ef4444" stroke-width="2"/>
  <text x="642" y="62" fill="#f59e0b" font-size="9">High f</text>
  <text x="642" y="116" fill="#ef4444" font-size="9">Low f</text>
  <text x="370" y="152" text-anchor="middle" fill="currentColor" font-size="10">Average Output Voltage: Vo = D * Vs = (Ton / T) * Vs = f * Ton * Vs</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 11: Comparison of constant-frequency PWM (left) and constant-on-time variable-frequency control (right) for DC choppers.</figcaption></figure>

**Observation Table:**

| Mode | \(T_{\text{on}}\) (ms) | \(T\) (ms) | Freq. \(f\) (Hz) | Duty \(D\) | Calc \(V_o = DV_s\) (V) | Meas \(V_o\) (V) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| PWM | | fixed | fixed | | | |
| FM | fixed | | | | | |

**Viva-Voce Q&A:**
1. *Why is PWM preferred over FM control?* — Fixed switching frequency simplifies output LC filter design and prevents low-frequency acoustic noise and discontinuous conduction at light loads.
2. *Role of the freewheeling diode?* — Provides an inductive current path when the main switch turns off, preventing destructive \(L\,di/dt\) voltage spikes.

---

### Experiment 12: Study of Single-Phase Inverter and Its Waveforms

**Aim:** To study a single-phase full-bridge (H-bridge) voltage source inverter (VSI) under R and RL loads and observe square-wave / quasi-square-wave output voltage and current waveforms.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="170" y="20" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">1-ph Full-Bridge (H-Bridge) VSI</text>
  <line x1="65" y1="42" x2="275" y2="42" stroke="currentColor" stroke-width="1.6"/>
  <line x1="65" y1="158" x2="275" y2="158" stroke="currentColor" stroke-width="1.6"/>
  <text x="48" y="102" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700">Vdc</text>
  <line x1="65" y1="42" x2="65" y2="158" stroke="#ef4444" stroke-width="1.5"/>
  <!-- Legs -->
  <line x1="125" y1="42" x2="125" y2="158" stroke="currentColor" stroke-width="1.4"/>
  <line x1="235" y1="42" x2="235" y2="158" stroke="currentColor" stroke-width="1.4"/>
  <rect x="111" y="56" width="28" height="24" rx="3" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="125" y="72" text-anchor="middle" fill="#3b82f6" font-size="9" font-weight="700">S1</text>
  <rect x="111" y="118" width="28" height="24" rx="3" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.4"/>
  <text x="125" y="134" text-anchor="middle" fill="#10b981" font-size="9" font-weight="700">S4</text>
  <rect x="221" y="56" width="28" height="24" rx="3" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.4"/>
  <text x="235" y="72" text-anchor="middle" fill="#10b981" font-size="9" font-weight="700">S3</text>
  <rect x="221" y="118" width="28" height="24" rx="3" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="235" y="134" text-anchor="middle" fill="#3b82f6" font-size="9" font-weight="700">S2</text>
  <line x1="125" y1="100" x2="156" y2="100" stroke="currentColor" stroke-width="1.4"/>
  <rect x="156" y="88" width="48" height="24" rx="4" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="180" y="104" text-anchor="middle" fill="#f59e0b" font-size="9.5" font-weight="700">Load</text>
  <line x1="204" y1="100" x2="235" y2="100" stroke="currentColor" stroke-width="1.4"/>

  <!-- Output waveform -->
  <text x="530" y="20" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">Square-Wave Output Vo &amp; RL Current Io</text>
  <line x1="365" y1="104" x2="705" y2="104" stroke="currentColor" stroke-width="1.2"/>
  <polyline points="380,104 380,52 530,52 530,156 680,156 680,104" fill="none" stroke="#ef4444" stroke-width="2.2"/>
  <path d="M 380 132 Q 445 64, 530 74 Q 605 144, 680 132" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="372" y="55" text-anchor="end" fill="#ef4444" font-size="9">+Vdc</text>
  <text x="372" y="159" text-anchor="end" fill="#ef4444" font-size="9">-Vdc</text>
  <text x="530" y="178" text-anchor="middle" fill="#8b5cf6" font-size="9.5">RL load produces exponential lagging current (feedback diodes conduct)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 12: Single-phase H-bridge voltage source inverter and square-wave output voltage with RL current waveform.</figcaption></figure>

**Formulas:** Square-wave \(V_{o,\text{rms}} = V_{dc}\); Fundamental RMS \(V_{o1,\text{rms}} = \dfrac{4V_{dc}}{\sqrt{2}\pi} \approx 0.90\,V_{dc}\); THD \(\approx 48.3\%\).

**Observation Table:**

| Load Type | \(V_{dc}\) (V) | \(f\) (Hz) | \(V_{o,\text{rms}}\) (V) | \(I_{o,\text{rms}}\) (A) | Waveform Shape |
| :--- | :---: | :---: | :---: | :---: | :--- |
| Resistive (R) | | 50 | | | Square \(V_o\), Square \(I_o\) |
| Inductive (RL) | | 50 | | | Square \(V_o\), Exp. \(I_o\) |

**Viva-Voce Q&A:**
1. *What is dead-time (blanking time) and why is it mandatory?* — Short delay between turning off the upper switch and turning on the lower switch of the same leg to prevent **shoot-through** shorting \(V_{dc}\).
2. *Purpose of antiparallel feedback diodes?* — Return reactive inductive energy to the DC source when current lags voltage.

---

### Experiment 13: Three-Phase Firing Circuit Synchronization & 3-Phase AC–DC Bridge Converter

**Aim:** To study a synchronized 3-phase digital firing module (60° spaced dual pulses) and test it with a 3-phase fully controlled bridge converter across firing angles \(\alpha\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 165" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="370" y="20" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">6-Pulse Firing Sequence (T1..T6, 60 deg Spacing) &amp; Double-Pulsing</text>
  <!-- 6 horizontal timing tracks -->
  <line x1="80" y1="42" x2="680" y2="42" stroke="currentColor" stroke-width="0.7" opacity="0.3"/>
  <line x1="80" y1="62" x2="680" y2="62" stroke="currentColor" stroke-width="0.7" opacity="0.3"/>
  <line x1="80" y1="82" x2="680" y2="82" stroke="currentColor" stroke-width="0.7" opacity="0.3"/>
  <line x1="80" y1="102" x2="680" y2="102" stroke="currentColor" stroke-width="0.7" opacity="0.3"/>
  <line x1="80" y1="122" x2="680" y2="122" stroke="currentColor" stroke-width="0.7" opacity="0.3"/>
  <line x1="80" y1="142" x2="680" y2="142" stroke="currentColor" stroke-width="0.7" opacity="0.3"/>
  <text x="58" y="45" text-anchor="end" fill="#ef4444" font-size="9.5" font-weight="700">T1 (R+)</text>
  <text x="58" y="65" text-anchor="end" fill="#f59e0b" font-size="9.5" font-weight="700">T2 (B-)</text>
  <text x="58" y="85" text-anchor="end" fill="#10b981" font-size="9.5" font-weight="700">T3 (Y+)</text>
  <text x="58" y="105" text-anchor="end" fill="#ef4444" font-size="9.5" font-weight="700">T4 (R-)</text>
  <text x="58" y="125" text-anchor="end" fill="#3b82f6" font-size="9.5" font-weight="700">T5 (B+)</text>
  <text x="58" y="145" text-anchor="end" fill="#10b981" font-size="9.5" font-weight="700">T6 (Y-)</text>
  <!-- Pulses every 100px = 60 deg -->
  <rect x="80" y="34" width="20" height="10" fill="#ef4444"/><rect x="180" y="34" width="20" height="10" fill="#ef4444" opacity="0.45"/>
  <rect x="180" y="54" width="20" height="10" fill="#f59e0b"/><rect x="280" y="54" width="20" height="10" fill="#f59e0b" opacity="0.45"/>
  <rect x="280" y="74" width="20" height="10" fill="#10b981"/><rect x="380" y="74" width="20" height="10" fill="#10b981" opacity="0.45"/>
  <rect x="380" y="94" width="20" height="10" fill="#ef4444"/><rect x="480" y="94" width="20" height="10" fill="#ef4444" opacity="0.45"/>
  <rect x="480" y="114" width="20" height="10" fill="#3b82f6"/><rect x="580" y="114" width="20" height="10" fill="#3b82f6" opacity="0.45"/>
  <rect x="580" y="134" width="20" height="10" fill="#10b981"/>
  <text x="380" y="158" text-anchor="middle" fill="currentColor" font-size="9">Each SCR receives a primary pulse and a +60 deg re-trigger pulse (for discontinuous startup)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 13: Six-pulse gating sequence for a 3-phase fully controlled bridge converter with 60° double-pulsing.</figcaption></figure>

**Formula (Continuous Conduction):** \(V_{\text{dc}} = \dfrac{3V_{mL}}{\pi}\cos\alpha = 1.35\,V_{L,\text{rms}}\cos\alpha\). Output ripple frequency is \(6f_s = 300\ \mathrm{Hz}\).

**Observation Table:**

| \(\alpha\) (deg) | Theoretical \(V_{dc}\) (V) | Measured \(V_{dc}\) (V) | Pulse Shift Confirmed? |
| :---: | :---: | :---: | :---: |
| \(0^\circ\) | \(1.35\,V_L\) | | |
| \(30^\circ\) | | | |
| \(60^\circ\) | | | |
| \(90^\circ\) | \(0\ \mathrm{V}\) | | |

**Viva-Voce Q&A:**
1. *Why is phase sequence (RYB) critical in a 3-phase converter?* — Incorrect phase sequence fires SCRs in the wrong order, preventing proper commutation or causing excessive current/short-circuit spikes.
2. *Why double-pulsing or \(120^\circ\)-wide pulses?* — Two SCRs must conduct simultaneously (one top, one bottom) to close the load circuit during startup or discontinuous conduction.

---

### Experiment 14: Study and Testing of 3-Phase Bridge Inverter with Different Loads

**Aim:** To test a 3-phase 6-step bridge inverter in **\(180^\circ\) conduction** (and/or \(120^\circ\) conduction) mode with star-connected R and RL loads and examine line and phase voltage waveforms.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="185" y="20" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">180 deg Mode: Line Voltage V_RY</text>
  <line x1="35" y1="102" x2="345" y2="102" stroke="currentColor" stroke-width="1.1"/>
  <polyline points="45,102 45,52 145,52 145,102 195,102 195,152 295,152 295,102 340,102" fill="none" stroke="#ef4444" stroke-width="2.2"/>
  <text x="38" y="54" text-anchor="end" fill="#ef4444" font-size="8.5">+Vdc</text>
  <text x="38" y="154" text-anchor="end" fill="#ef4444" font-size="8.5">-Vdc</text>
  <text x="185" y="172" text-anchor="middle" fill="currentColor" font-size="9">V_L,rms = sqrt(2/3)*Vdc = 0.816 Vdc</text>

  <text x="555" y="20" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">180 deg Mode: Phase Voltage V_RN (Star)</text>
  <line x1="400" y1="102" x2="710" y2="102" stroke="currentColor" stroke-width="1.1"/>
  <polyline points="410,102 410,74 460,74 460,46 510,46 510,74 560,74 560,130 610,130 610,158 660,158 660,130 705,130" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <text x="404" y="48" text-anchor="end" fill="#10b981" font-size="8.5">2/3</text>
  <text x="404" y="76" text-anchor="end" fill="#10b981" font-size="8.5">1/3</text>
  <text x="555" y="172" text-anchor="middle" fill="currentColor" font-size="9">6-step waveform; V_ph,rms = sqrt(2)/3*Vdc = 0.471 Vdc</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 14: Three-phase bridge inverter (180° conduction mode) line-to-line voltage (<em>V<sub>RY</sub></em>) and balanced star phase voltage (<em>V<sub>RN</sub></em>).</figcaption></figure>

**Observation Table:**

| Conduction Mode | \(V_{dc}\) (V) | Load | \(V_{L,\text{rms}}\) (V) | \(V_{ph,\text{rms}}\) (V) | Steps per Cycle |
| :---: | :---: | :---: | :---: | :---: | :---: |
| \(180^\circ\) | | R (Star) | | | 6-step phase, 3-level line |
| \(120^\circ\) | | RL (Star) | | | 3-level phase, 6-step line |

**Viva-Voce Q&A:**
1. *Why are triplen harmonics (3rd, 9th, 15th) absent in line voltage?* — They are cophasal across all three legs and cancel identically in \(V_{RY} = V_R - V_Y\).
2. *Compare dead-time safety in \(120^\circ\) vs \(180^\circ\) mode.* — \(120^\circ\) mode has a built-in \(60^\circ\) off-gap between upper and lower switches of the same leg, avoiding shoot-through risk at lower DC utilization.

---

### Experiment 15: Simulation of Gating Circuits and Simple Converter Circuits

**Aim:** To simulate SCR/MOSFET gating circuits, a single-phase controlled rectifier, and a buck chopper using MATLAB/Simulink (or LTspice/Scilab) and compare simulated waveforms against analytical formulas.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 130" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="s15-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0, 7 3.5, 0 7" fill="currentColor"/></marker></defs>
  <rect x="24" y="34" width="135" height="58" rx="7" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="91" y="60" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">Build Topology</text>
  <text x="91" y="77" text-anchor="middle" fill="currentColor" font-size="9">Rectifier / Chopper</text>
  <rect x="200" y="34" width="145" height="58" rx="7" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="272" y="60" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">Pulse Generator</text>
  <text x="272" y="77" text-anchor="middle" fill="currentColor" font-size="9">alpha delay / duty D</text>
  <rect x="386" y="34" width="145" height="58" rx="7" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="458" y="60" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">Solver &amp; Scope</text>
  <text x="458" y="77" text-anchor="middle" fill="currentColor" font-size="9">ode23tb / discrete</text>
  <rect x="572" y="34" width="142" height="58" rx="7" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="643" y="60" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700">Verify Metrics</text>
  <text x="643" y="77" text-anchor="middle" fill="currentColor" font-size="9">Vavg, Vrms, Ripple</text>
  <line x1="159" y1="63" x2="196" y2="63" stroke="currentColor" stroke-width="1.3" marker-end="url(#s15-arr)"/>
  <line x1="345" y1="63" x2="382" y2="63" stroke="currentColor" stroke-width="1.3" marker-end="url(#s15-arr)"/>
  <line x1="531" y1="63" x2="568" y2="63" stroke="currentColor" stroke-width="1.3" marker-end="url(#s15-arr)"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 15: Power electronics simulation workflow from schematic capture to metric validation.</figcaption></figure>

**Observation Table:**

| Simulated Circuit | Control Parameter | Analytical \(V_{\text{avg}}\) (V) | Simulated \(V_{\text{avg}}\) (V) | % Error |
| :--- | :---: | :---: | :---: | :---: |
| 1-ph Full Converter | \(\alpha = 45^\circ\) | | | |
| DC Buck Chopper | \(D = 0.6\) | | | |

**Viva-Voce Q&A:**
1. *Why are stiff ODE solvers (`ode23tb`/`ode15s`) preferred for power electronics?* — Rapid switching creates widely separated fast (commutation) and slow (LC filter) time constants.
2. *Why add a small RC snubber in simulation?* — Avoids numerical convergence errors when an inductive branch opens abruptly.

---

### Experiment 16: Harmonic Analysis of Power Electronic Devices

**Aim:** To measure/compute the harmonic spectrum, Total Harmonic Distortion (THD), and input Power Factor (PF) of a rectifier/inverter/AC phase controller using FFT on a DSO or Power Quality Analyzer.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 175" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="370" y="20" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">FFT Harmonic Spectrum of Square-Wave Inverter / Rectifier Input (Odd Harmonics)</text>
  <line x1="75" y1="142" x2="680" y2="142" stroke="currentColor" stroke-width="1.3"/>
  <line x1="75" y1="142" x2="75" y2="38" stroke="currentColor" stroke-width="1.3"/>
  <!-- Bars: 1st=100%, 3rd=33%, 5th=20%, 7th=14%, 9th=11%, 11th=9% -->
  <rect x="120" y="42" width="44" height="100" fill="#3b82f6"/>
  <rect x="215" y="109" width="44" height="33" fill="#ef4444"/>
  <rect x="310" y="122" width="44" height="20" fill="#f59e0b"/>
  <rect x="405" y="128" width="44" height="14" fill="#10b981"/>
  <rect x="500" y="131" width="44" height="11" fill="#8b5cf6"/>
  <rect x="595" y="133" width="44" height="9" fill="#3b82f6" opacity="0.65"/>
  <text x="142" y="158" text-anchor="middle" fill="currentColor" font-size="10">h=1 (100%)</text>
  <text x="237" y="158" text-anchor="middle" fill="currentColor" font-size="10">h=3 (33%)</text>
  <text x="332" y="158" text-anchor="middle" fill="currentColor" font-size="10">h=5 (20%)</text>
  <text x="427" y="158" text-anchor="middle" fill="currentColor" font-size="10">h=7 (14%)</text>
  <text x="522" y="158" text-anchor="middle" fill="currentColor" font-size="10">h=9 (11%)</text>
  <text x="617" y="158" text-anchor="middle" fill="currentColor" font-size="10">h=11 (9%)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 16: Normalized odd-harmonic amplitude spectrum (\(V_h/V_1 = 1/h\)) typical of single-phase square-wave waveforms.</figcaption></figure>

**Formulas:**
$$\mathrm{THD}_I = \frac{\sqrt{I_2^2 + I_3^2 + \dots}}{I_1}, \qquad \mathrm{PF} = \underbrace{\frac{I_1}{I_{\text{rms}}}}_{\text{CDF}} \cdot \underbrace{\cos\phi_1}_{\text{DPF}} = \frac{\cos\phi_1}{\sqrt{1 + \mathrm{THD}_I^2}}$$

**Observation Table:**

| Harmonic Order \(h\) | Frequency (Hz) | Measured \(V_h\) (V) | Measured \(I_h\) (A) | % of Fundamental |
| :---: | :---: | :---: | :---: | :---: |
| 1 | 50 | | | 100% |
| 3 | 150 | | | |
| 5 | 250 | | | |
| 7 | 350 | | | |

**Viva-Voce Q&A:**
1. *Why do diode bridge rectifiers draw poor PF despite \(\cos\phi_1 \approx 1\)?* — High harmonic distortion lowers the current distortion factor \(1/\sqrt{1+\mathrm{THD}^2}\).
2. *What is the IEEE 519 guideline for voltage THD at low voltage (\(\le 1\ \mathrm{kV}\))?* — Typically \(\le 8\%\) total (and \(\le 5\%\) per individual harmonic).

---

### Experiment 17: Simulation of Firing Circuits Using PSpice

**Aim:** To write and simulate a PSpice netlist for a UJT relaxation oscillator / RC SCR firing circuit and plot capacitor voltage \(V_C(t)\) and gate trigger pulse \(V_G(t)\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 140" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="28" y="20" width="684" height="100" rx="8" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="48" y="42" fill="#3b82f6" font-size="11" font-family="monospace" font-weight="700">* Sample PSpice Netlist: 1-ph Controlled Rectifier Pulse Trigger</text>
  <text x="48" y="62" fill="currentColor" font-size="10.5" font-family="monospace">VS  1 0  SIN(0 325 50)</text>
  <text x="48" y="79" fill="currentColor" font-size="10.5" font-family="monospace">VG  3 2  PULSE(0 10 3.33m 10u 10u 100u 20m)   ; alpha = 60 deg</text>
  <text x="48" y="96" fill="currentColor" font-size="10.5" font-family="monospace">.TRAN 50u 40m 0 50u   |   .PROBE   |   .END</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 17: Minimal PSpice transient simulation netlist structure for a phase-delayed SCR trigger at α = 60° (3.33 ms on a 50 Hz cycle).</figcaption></figure>

**Observation Table:**

| Target \(\alpha\) (deg) | Delay `TD` (ms) | Measured Pulse Peak (V) | Measured Onset Time (ms) | Simulated \(V_{\text{avg}}\) (V) |
| :---: | :---: | :---: | :---: | :---: |
| \(30^\circ\) | 1.67 | | | |
| \(60^\circ\) | 3.33 | | | |
| \(90^\circ\) | 5.00 | | | |

**Viva-Voce Q&A:**
1. *In PSpice `PULSE(V1 V2 TD TR TF PW PER)`, what sets firing angle \(\alpha\)?* — `TD` (initial delay time): `TD = (alpha / 360) * 20 ms` for a 50 Hz waveform.
2. *Difference between `.TRAN` and `.AC` analysis?* — `.TRAN` simulates nonlinear time-domain switching waveforms; `.AC` linearizes around a DC operating point and cannot model SCR switching.

---

### Experiment 18: Microprocessor-Based 3-Phase Fully Controlled Converter

**Aim:** To interface a microprocessor/microcontroller (8085/8051) with a zero-crossing detector (ZCD) and opto-isolated driver stage to generate synchronized 6-pulse firing signals for a 3-phase fully controlled bridge converter.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 165" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="mp18-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0, 7 3.5, 0 7" fill="currentColor"/></marker></defs>
  <rect x="18" y="42" width="120" height="68" rx="7" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="78" y="70" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">3-ph Sync</text>
  <text x="78" y="88" text-anchor="middle" fill="currentColor" font-size="9.5">ZCD -&gt; INT0</text>

  <rect x="174" y="34" width="150" height="84" rx="7" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="249" y="64" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="700">8085 / 8051</text>
  <text x="249" y="82" text-anchor="middle" fill="currentColor" font-size="9.5">Timer delay alpha</text>
  <text x="249" y="99" text-anchor="middle" fill="currentColor" font-size="9.5">+ 60 deg lookup</text>

  <rect x="360" y="42" width="155" height="68" rx="7" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="437" y="70" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">Buffer + Opto</text>
  <text x="437" y="88" text-anchor="middle" fill="currentColor" font-size="9.5">ULN2003 + Pulse Xfmr</text>

  <rect x="551" y="42" width="170" height="68" rx="7" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="636" y="70" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700">3-ph SCR Bridge</text>
  <text x="636" y="88" text-anchor="middle" fill="currentColor" font-size="9.5">T1..T6 -&gt; R/RL Load</text>

  <line x1="138" y1="76" x2="170" y2="76" stroke="currentColor" stroke-width="1.4" marker-end="url(#mp18-arr)"/>
  <line x1="324" y1="76" x2="356" y2="76" stroke="currentColor" stroke-width="1.4" marker-end="url(#mp18-arr)"/>
  <line x1="515" y1="76" x2="547" y2="76" stroke="currentColor" stroke-width="1.4" marker-end="url(#mp18-arr)"/>
  <text x="370" y="142" text-anchor="middle" fill="currentColor" font-size="9.5">Hex/Keypad sets alpha -&gt; ISR loads timer -&gt; outputs 6-bit pattern every 3.33 ms (60 deg @ 50 Hz)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 18: Microprocessor-based synchronized 6-pulse firing controller for a 3-phase fully controlled bridge converter.</figcaption></figure>

**Observation Table:**

| Digital Input \(\alpha\) (deg) | Timer Delay (ms) | Output Pattern (T6..T1) | Theoretical \(V_{dc}\) (V) | Measured \(V_{dc}\) (V) |
| :---: | :---: | :---: | :---: | :---: |
| \(30^\circ\) | 1.67 | `000011` → `000110` → … | | |
| \(60^\circ\) | 3.33 | `000011` → `000110` → … | | |
| \(90^\circ\) | 5.00 | `000011` → `000110` → … | \(0\ \mathrm{V}\) | |

**Viva-Voce Q&A:**
1. *What is the exact time interval between consecutive SCR firings at \(50\ \mathrm{Hz}\)?* — \(20\ \mathrm{ms} / 6 = 3.333\ \mathrm{ms}\) (\(60^\circ\)).
2. *Key advantage of microprocessor firing over analog UJT/RC firing?* — Drift-free precision, programmable ramp/soft-start, easy closed-loop PI control, and effortless frequency tracking if mains shifts from 50 Hz.
