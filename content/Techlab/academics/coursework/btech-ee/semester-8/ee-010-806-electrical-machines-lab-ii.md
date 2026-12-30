---
title: "EE 010 806 — Electrical Machines Lab II"
linkTitle: "Electrical Machines Lab II"
weight: 160
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 806 — Electrical Machines Lab II (2 credits)."
tags: ["B.Tech EE", "Semester 8", "Lab", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 806`
- **Semester:** Semester 8
- **Category:** Lab
- **Credits:** 2
- **Teaching Scheme:** 3 hours practical per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (p. 122)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To conduct various tests on synchronous and induction machines and to study their
performance.

1. Alternator regulation by direct loading.
2. Alternator regulation by emf/mmf methods.
3. Alternator regulation by potier method.
4. Regulation of salient pole alternator – slip test.
5. Alternator V curves for constant input/output.
6. Synchronization of alternator to mains.
7. Study of induction motor starters and brake test on three phase induction motor.
8. Variation of starting torque with rotor resistance in slip ring induction motor.
9. Predetermination of performance characteristics of induction motor – circle diagram
and equivalent circuit.
10. Performance characteristics of pole changing induction motor.
11. Hysteresis loss calculation of induction machine.
12. Single-phasing of three phase induction motor - torque slip characteristics.
13. Induction generator characteristics
14. Performance characteristics of single phase induction motor.
15. Speed control of three phase induction motor using power electronic converters - V/f
control.

## References

1. The performance and Design of AC Machines: M.G. Say, CBS Publishers
2. Theory and performance of Electrical Machines: J.B Gupta, S. K. Kataria & Sons
3. Theory of Alternating Current Machinery: Alexander Langsdorf, Tata Mgraw Hill

Internal Continuous Assessment (Maximum Marks-50)
50%-Laboratory practical and record
30%- Test/s
20%- Regularity in the class

Note: Minimum of 12 experiments should be conducted.

End Semester Examination (Maximum Marks-100)
70% - Procedure, conducting experiment, results, tabulation, and inference
30% - Viva voce

## Notes & Resources

---

## Lab Safety, Instrument Rules & Report Standard

- **Pre-Start Checks:** Verify rated nameplate voltages/currents; start DC prime movers with **maximum field excitation & full starter resistance**; set autotransformers/variacs to **zero** before closing switches; confirm tachometer clearance and brake-drum cooling water.
- **Standard Lab Machines (Sample Tables Below):** 3-phase, 415 V, 50 Hz, 4-pole, 1500 rpm, 3.7 kW / 5 kVA synchronous & induction sets.
- **Effective Armature/Stator Resistance:** Measure DC resistance \(R_{dc}\) by voltmeter-ammeter method; apply skin/eddy factor \(R_{ac} = 1.2\text{–}1.5 \times R_{dc}\) (for star connection, \(R_{\text{ph}} = \frac{1}{2}R_{\text{line}}\); for delta, \(R_{\text{ph}} = \frac{3}{2}R_{\text{line}}\)).

---

## Experiment 1: Alternator Regulation by Direct Loading

- **Aim:** To determine the percentage voltage regulation of a 3-phase alternator by directly loading it (resistive, inductive, and capacitive loads) at constant speed and constant field current.
- **Governing Equations:**
  $$\%\text{Reg} = \frac{E_0 - V}{V} \times 100\%$$
  where \(E_0\) = no-load line voltage at rated speed and same \(I_f\); \(V\) = full-load terminal line voltage. *(Lagging PF gives positive regulation; leading PF can give zero or negative regulation.)*
- **Procedure:**
  1. Couple DC shunt motor to 3-phase star-connected alternator; run at rated synchronous speed (\(1500\text{ rpm}\)).
  2. Adjust alternator field rheostat until open-circuit voltage equals rated \(V_L = 415\text{ V}\) (keep \(I_f\) strictly constant throughout).
  3. Apply balanced resistive (lamp), inductive (choke), or capacitive loads in steps up to rated current \(I_a\), resetting speed to \(1500\text{ rpm}\) at every step.
  4. Record \(V_L, I_L\), and wattmeter readings \(W_1, W_2\) (for lagging/leading PF).
- **Sample Observation Table** (\(V_{NL} = 415\text{ V}, I_f = 0.62\text{ A}, N = 1500\text{ rpm}\)):

| Load Type | \(I_L\) (A) | \(V_L\) (V) | \(\cos\phi\) | % Regulation |
|---|---|---|---|---|
| Resistive (UPF) | 2.0 | 406 | 1.00 | +2.22% |
| Resistive (UPF) | 4.0 | 396 | 1.00 | +4.80% |
| Inductive (Lag) | 4.0 | 356 | 0.80 lag | +16.57% |
| Capacitive (Lead) | 4.0 | 438 | 0.80 lead | −5.25% |

- **Viva Q&A:**
  1. *Why is direct loading avoided for large alternators?* — Enormous power waste, impractical load bank size, and risk of machine damage.
  2. *When is voltage regulation negative?* — At sufficiently leading power factor when magnetizing armature reaction overcomes leakage reactance drop.
  3. *Why must speed stay constant?* — Because \(E_0 \propto \Phi N\) and synchronous reactance \(X_s = 2\pi f L_s \propto N\).

---

## Experiment 2: Alternator Regulation by EMF & MMF Methods

- **Aim:** To predetermine the voltage regulation of a 3-phase alternator at rated current and arbitrary power factor using **OCC**, **SCC**, and armature resistance tests via synchronous impedance (**EMF**) and ampere-turn (**MMF**) methods.
- **Governing Equations:**
  - *EMF (Pessimistic) Method:* \(Z_s = \dfrac{E_{\text{ph,OC}}}{I_{\text{sc}}}\Big|_{\text{same } I_f}\), \(X_s = \sqrt{Z_s^2 - R_a^2}\).
    $$E_0 = \sqrt{(V_{\text{ph}}\cos\phi + I_a R_a)^2 + (V_{\text{ph}}\sin\phi \pm I_a X_s)^2} \quad (+ \text{ lag},\; - \text{ lead})$$
  - *MMF (Optimistic) Method:* Find \(I_{f1}\) producing \(V + I_a R_a\cos\phi\) on OCC, and \(I_{f2}\) producing rated \(I_a\) on SCC:
    $$\mathbf{I}_{f0} = \sqrt{I_{f1}^2 + I_{f2}^2 + 2 I_{f1} I_{f2} \sin\phi} \quad (\text{lagging PF};\; -\sin\phi \text{ for leading})$$
    Read \(E_0\) corresponding to \(I_{f0}\) from the OCC.
- **Procedure:**
  1. **OCC:** Drive alternator at rated speed with armature open; increase \(I_f\) in steps from \(0\) to \(120\%\) rated voltage; record \(I_f\) vs \(V_{\text{OC}}\).
  2. **SCC:** Stop machine, short-circuit armature terminals through an ammeter (remove voltmeter); increase \(I_f\) gently until \(I_{\text{SC}}\) reaches \(120\%\) rated current.
  3. Measure \(R_{dc}\) across terminals; calculate \(R_a = 1.25 \times R_{dc,\text{ph}}\).
  4. Plot OCC and SCC on common \(I_f\) axis (see Figure 1); compute \(Z_s, E_0\), and %Reg.
- **Sample Observation Summary** (\(415\text{ V}\) star, \(V_{\text{ph}} = 240\text{ V}, I_{\text{rated}} = 6.95\text{ A}, R_a = 1.2\;\Omega\)):
  At \(I_f = 0.50\text{ A}\): \(V_{\text{OC,ph}} = 210\text{ V}\), \(I_{\text{SC}} = 7.0\text{ A} \implies Z_s = 30.0\;\Omega\), \(X_s = 29.98\;\Omega\).
  At 0.8 lag, \(6.95\text{ A}\): **EMF method** gives \(E_{0,\text{ph}} = \sqrt{(192+8.34)^2 + (144+208.36)^2} = 405.4\text{ V} \implies \text{\%Reg} = \mathbf{68.9\%}\) (pessimistic!); **MMF method** gives ~**24–28%** (optimistic).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 800 260" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr806" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Panel A: OCC, SCC, ZPF & Potier Triangle -->
  <text x="200" y="20" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(a) OCC, SCC, ZPF &amp; Potier Triangle</text>
  <line x1="55" y1="215" x2="365" y2="215" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr806)"/>
  <line x1="55" y1="215" x2="55" y2="32" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr806)"/>
  <text x="372" y="219" fill="currentColor" font-size="10">I_f (A)</text>
  <text x="48" y="38" fill="currentColor" font-size="10" text-anchor="end">V_ph</text>
  <!-- Air-gap line -->
  <line x1="55" y1="215" x2="238" y2="36" stroke="currentColor" stroke-dasharray="4 3" opacity="0.5"/>
  <!-- OCC (blue) -->
  <path d="M 55 215 Q 130 130 190 95 Q 250 66 340 52" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <text x="315" y="45" fill="#3b82f6" font-size="9.5" font-weight="bold">OCC</text>
  <!-- SCC (green) -->
  <line x1="55" y1="215" x2="325" y2="112" stroke="#10b981" stroke-width="1.8"/>
  <text x="330" y="110" fill="#10b981" font-size="9.5" font-weight="bold">SCC</text>
  <!-- ZPF (amber) shifted right by OA = If_sc -->
  <path d="M 118 215 Q 182 140 242 108 Q 285 88 345 78" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
  <text x="342" y="72" fill="#f59e0b" font-size="9.5" font-weight="bold">ZPF</text>
  <!-- Potier Triangle PQR -->
  <circle cx="290" cy="89" r="3.5" fill="#ef4444"/>
  <line x1="290" y1="89" x2="227" y2="89" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="3 2"/>
  <line x1="227" y1="89" x2="213" y2="62" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="3 2"/>
  <line x1="213" y1="62" x2="213" y2="89" stroke="#ef4444" stroke-width="2"/>
  <line x1="213" y1="89" x2="290" y2="89" stroke="#ef4444" stroke-width="2"/>
  <text x="202" y="78" fill="#ef4444" font-size="9" text-anchor="end" font-weight="bold">I_a X_L</text>
  <text x="252" y="102" fill="#ef4444" font-size="9" text-anchor="middle" font-weight="bold">I_f,AR</text>
  <text x="296" y="100" fill="currentColor" font-size="9">A (V_rated)</text>
  <text x="86" y="229" fill="currentColor" font-size="9" text-anchor="middle">O→B (I_fsc)</text>

  <line x1="402" y1="12" x2="402" y2="250" stroke="currentColor" opacity="0.22" stroke-dasharray="4 4"/>

  <!-- Panel B: Slip Test & V-Curves -->
  <text x="602" y="20" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(b) Alternator V-Curves (Const. Output)</text>
  <line x1="448" y1="215" x2="770" y2="215" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr806)"/>
  <line x1="448" y1="215" x2="448" y2="32" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr806)"/>
  <text x="774" y="219" fill="currentColor" font-size="10">I_f</text>
  <text x="442" y="38" fill="currentColor" font-size="10" text-anchor="end">I_a</text>
  <!-- Unity PF locus (dashed) -->
  <path d="M 556 215 Q 590 120 620 42" fill="none" stroke="#8b5cf6" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="625" y="45" fill="#8b5cf6" font-size="9" font-weight="bold">UPF Locus</text>
  <!-- V curves: no load, half load, full load -->
  <path d="M 480 48 Q 556 205 680 48" fill="none" stroke="#10b981" stroke-width="2"/>
  <path d="M 510 48 Q 582 162 710 48" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <path d="M 540 48 Q 608 124 740 48" fill="none" stroke="#ef4444" stroke-width="2"/>
  <text x="495" y="135" fill="currentColor" font-size="9.5" text-anchor="middle">Under-excited</text>
  <text x="495" y="147" fill="currentColor" font-size="8.5" text-anchor="middle">(Lead I_a for Gen)</text>
  <text x="720" y="135" fill="currentColor" font-size="9.5" text-anchor="middle">Over-excited</text>
  <text x="720" y="147" fill="currentColor" font-size="8.5" text-anchor="middle">(Lag I_a for Gen)</text>
  <text x="608" y="242" fill="currentColor" font-size="9" text-anchor="middle" opacity="0.8">Bottom (red): Full load | Middle (blue): Half load | Top (green): No load</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1: (a) OCC, SCC, and ZPF curves with the Potier triangle separating leakage reactance drop (I_a X_L) from armature reaction excitation (I_f,AR); (b) Alternator V-curves at constant real power output.</figcaption>
</figure>

- **Viva Q&A:**
  1. *Why is the EMF method pessimistic?* — It calculates \(Z_s\) on the unsaturated region (or low-saturation knee), overestimating synchronous reactance under rated saturation.
  2. *Why is the MMF method optimistic?* — It assumes saturation affects both leakage reactance and armature reaction identically.
  3. *Why do we multiply \(R_{dc}\) by 1.25–1.5?* — To account for skin effect, proximity effect, and eddy currents in conductors under AC operation.

---

## Experiment 3: Alternator Regulation by Potier (ZPF) Method

- **Aim:** To separate armature leakage reactance \(X_L\) from armature reaction MMF (\(I_{f,\text{AR}}\)) using the Zero Power Factor (ZPF) curve and accurately predict voltage regulation.
- **Governing Equations:**
  From the **Potier triangle** (Figure 1a): vertical leg \(= I_a X_L\), horizontal leg \(= I_{f,\text{AR}}\).
  1. Compute internal EMF behind leakage impedance: \(\mathbf{E}_1 = \mathbf{V} + \mathbf{I}_a(R_a + jX_L)\).
  2. Find \(I_{f1}\) corresponding to \(|E_1|\) on OCC.
  3. Add \(I_{f,\text{AR}}\) vectorially (at angle \(90^\circ + \psi\) ahead of \(I_a\) or using angle of \(E_1\) plus \(\phi\)):
     $$I_{f0} = \sqrt{(I_{f1}\cos\theta + I_{f,\text{AR}}\sin\phi)^2 + (I_{f1}\sin\theta + I_{f,\text{AR}}\cos\phi)^2}$$
     (exact vector sum \(\mathbf{I}_{f0} = \mathbf{I}_{f1} + \mathbf{I}_{f,\text{AR}}\), where \(\theta\) is the angle between \(V\) and \(E_1\)). Read \(E_0\) at \(I_{f0}\) on OCC.
- **Procedure:** Obtain OCC & SCC as in Exp 2. Connect a purely inductive load (synchronous motor running unexcited at zero PF lag, or low-PF inductive bank); maintain rated \(I_a\) while varying \(I_f\) to record rated-voltage point \(A\) (and lower points) to plot the ZPF curve. Construct the Potier triangle: shift \(OB = I_{f,\text{SC}}\) left from \(A\), draw parallel to air-gap line to intersect OCC, drop perpendicular to find \(I_a X_L\) and \(I_{f,\text{AR}}\).
- **Sample Result:** For a \(5\text{ kVA}, 415\text{ V}\) alternator at \(I_a = 6.95\text{ A}, 0.8\text{ lag}\): \(I_a X_L = 18\text{ V} \implies X_L = 2.59\;\Omega\), \(I_{f,\text{AR}} = 0.22\text{ A}\), predicted regulation **\(\approx 34\%\)** (between MMF 26% and EMF 68% — closely matches direct loading!).
- **Viva Q&A:**
  1. *Why is Potier called the "accurate" method?* — It separates true leakage reactance drop from demagnetizing armature reaction MMF.
  2. *Can you draw the Potier triangle with just two ZPF points?* — Yes: point at \(V = 0\) (from SCC) and point at rated \(V\) (from rated inductive load).

---

## Experiment 4: Regulation of Salient-Pole Alternator — Slip Test

- **Aim:** To determine direct-axis (\(X_d\)) and quadrature-axis (\(X_q\)) synchronous reactances of a salient-pole alternator and compute its voltage regulation using Blondel's two-reaction theory.
- **Governing Equations:**
  $$X_d = \frac{V_{\max}}{I_{\min}}, \qquad X_q = \frac{V_{\min}}{I_{\max}}$$
  Load angle \(\delta\) (for lagging PF \(\phi\)): \(\tan\delta = \dfrac{I_a X_q \cos\phi - I_a R_a \sin\phi}{V + I_a R_a \cos\phi + I_a X_q \sin\phi}\).
  $$E_0 = V\cos\delta + I_d X_d + I_q R_a, \qquad I_d = I_a\sin(\delta + \phi), \quad I_q = I_a\cos(\delta + \phi)$$
- **Procedure:** Keep rotor field winding **open-circuited** (connect voltmeter across it to check induced slip voltage!). Apply reduced balanced 3-phase voltage (\(\sim 20\text{–}30\%\) rated) to stator. Drive rotor with prime mover at speed **slightly below/above synchronous** (slip \(s \approx 1\text{–}2\%\)) so stator mmf sweeps slowly past d- and q-axes. Read oscillating swings of voltmeter (\(V_{\max}, V_{\min}\)) and ammeter (\(I_{\max}, I_{\min}\)).
- **Sample Observation Table** (\(V_{\text{applied}} \approx 80\text{ V}\) line, \(N = 1480\text{ rpm}\)):

| Reading | \(V_{\max}\) (Vph) | \(V_{\min}\) (Vph) | \(I_{\max}\) (A) | \(I_{\min}\) (A) | \(X_d\) (\(\Omega\)) | \(X_q\) (\(\Omega\)) |
|---|---|---|---|---|---|---|
| Set 1 | 49.0 | 44.5 | 2.15 | 1.38 | 35.51 | 20.70 |
| Set 2 | 58.2 | 53.0 | 2.58 | 1.65 | 35.27 | 20.54 |

- **Viva Q&A:**
  1. *Why is \(X_d > X_q\)?* — Along the d-axis (pole center), the air gap is minimal, giving lower reluctance and higher inductance/reactance than along the interpolar q-axis.
  2. *Why must the field winding remain open?* — Any induced current in a closed field winding creates damping flux that distorts the measured \(X_d\).
  3. *What happens if slip is too high?* — Mechanical meter inertia averages out the swings and field winding experiences dangerous high induced voltage.

---

## Experiment 5: Alternator V-Curves for Constant Input / Output

- **Aim:** To plot armature current \(I_a\) versus field current \(I_f\) (V-curves) for a synchronous machine connected to infinite busbars at constant real power (no-load, half-load, full-load).
- **Governing Equations:** \(P = \frac{3 V_{\text{ph}} E_f}{X_s}\sin\delta = \text{const} \implies E_f \sin\delta = \text{const}\). Minimum \(I_a\) occurs at **unity power factor** (\(\cos\phi = 1\)).
  *(Note: For a **synchronous motor**, under-excited = lagging PF, over-excited = leading PF. For an **alternator** exporting to mains, over-excited = **lagging** PF supplying VARs; under-excited = **leading** PF absorbing VARs.)*
- **Procedure:** Synchronize alternator to mains (see Exp 6). Hold prime-mover real power output \(P\) constant (e.g., 0, 1 kW, 2 kW via wattmeter). Vary field current \(I_f\) gradually from under-excited minimum (watch pull-out!) through UPF to over-excited maximum; record \(I_f, I_a, W_1, W_2\) and compute \(\cos\phi\). Plot \(I_a\) vs \(I_f\) (Figure 1b).
- **Sample Observation** (Constant \(P = 1.5\text{ kW}, V_L = 415\text{ V}\)):

| \(I_f\) (A) | 0.42 | 0.50 | 0.58 | 0.68 | 0.78 |
|---|---|---|---|---|---|
| \(I_a\) (A) | 3.15 | 2.40 | **2.09 (min)** | 2.45 | 3.22 |
| \(\cos\phi\) | 0.66 lead | 0.87 lead | **1.00** | 0.85 lag | 0.65 lag |

- **Viva Q&A:**
  1. *Why do V-curves shift right and upward as load increases?* — Higher real power raises the minimum \(I_a\) (vertical shift) and requires greater excitation to maintain unity PF against demagnetizing reactance drop (right shift).
  2. *What is an inverted V-curve?* — A plot of \(\cos\phi\) versus \(I_f\) (peaks at 1.0).

---

## Experiment 6: Synchronization of Alternator to Mains

- **Aim:** To synchronize an incoming 3-phase alternator with the infinite busbars using **Dark Lamp**, **Two-Bright One-Dark Lamp**, and **Synchroscope** methods, and then share active/reactive load.
- **Four Necessary Conditions:** (1) Equal voltage magnitude (\(V_G = V_B\)), (2) Equal frequency (\(f_G = f_B\)), (3) Identical phase sequence (RYB = RYB), (4) Zero phase angle difference (\(\delta = 0^\circ\)).
- **Procedure:** Bring alternator to rated speed and voltage. Observe lamp pulsation across synchronizing switch (Figure 2a):
  - *Three Dark Lamps:* All lamps pulse dark/bright together if phase sequence matches; close switch at middle of dark period.
  - *Two-Bright One-Dark (Siemens-Halske):* Cross-connect two outer phases (Y↔B). Correct sequence makes lamps glow/dim sequentially (rotates); close switch when **L1 is dark and L2, L3 are equally bright**.
  - *Synchroscope:* Close switch precisely when pointer rotates **slowly clockwise** ("FAST") approaching **12 o'clock**.
  - After synchronizing, increase prime-mover **input torque** to pick up **real power (MW)**; increase **field excitation** to supply **lagging reactive power (MVAR)**.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 800 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Panel A: 2-Bright 1-Dark Synchronization Schematic -->
  <text x="200" y="22" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(a) Two-Bright, One-Dark Lamp Synchronization</text>
  <!-- Infinite bus left -->
  <text x="48" y="64" fill="#3b82f6" font-size="10.5" font-weight="bold">R</text>
  <text x="48" y="114" fill="#f59e0b" font-size="10.5" font-weight="bold">Y</text>
  <text x="48" y="164" fill="#ef4444" font-size="10.5" font-weight="bold">B</text>
  <line x1="64" y1="60" x2="145" y2="60" stroke="#3b82f6" stroke-width="2.2"/>
  <line x1="64" y1="110" x2="145" y2="110" stroke="#f59e0b" stroke-width="2.2"/>
  <line x1="64" y1="160" x2="145" y2="160" stroke="#ef4444" stroke-width="2.2"/>
  <!-- Incoming Gen right -->
  <text x="348" y="64" fill="#3b82f6" font-size="10.5" font-weight="bold">R'</text>
  <text x="348" y="114" fill="#f59e0b" font-size="10.5" font-weight="bold">Y'</text>
  <text x="348" y="164" fill="#ef4444" font-size="10.5" font-weight="bold">B'</text>
  <line x1="255" y1="60" x2="342" y2="60" stroke="#3b82f6" stroke-width="2.2"/>
  <line x1="255" y1="110" x2="342" y2="110" stroke="#f59e0b" stroke-width="2.2"/>
  <line x1="255" y1="160" x2="342" y2="160" stroke="#ef4444" stroke-width="2.2"/>
  <!-- Lamp L1 straight R-R' (dark at sync) -->
  <line x1="145" y1="60" x2="255" y2="60" stroke="currentColor" stroke-dasharray="4 3"/>
  <circle cx="200" cy="60" r="14" fill="rgba(148,163,184,0.18)" stroke="currentColor" stroke-width="1.8"/>
  <text x="200" y="64" fill="currentColor" font-size="9.5" text-anchor="middle" font-weight="bold">L1</text>
  <text x="200" y="40" fill="currentColor" font-size="8.5" text-anchor="middle">Dark at 0°</text>
  <!-- Crossed lamps L2 (Y-B') and L3 (B-Y') -->
  <line x1="145" y1="110" x2="255" y2="160" stroke="currentColor" stroke-dasharray="4 3"/>
  <line x1="145" y1="160" x2="255" y2="110" stroke="currentColor" stroke-dasharray="4 3"/>
  <circle cx="172" cy="123" r="12" fill="rgba(245,158,11,0.35)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="172" y="127" fill="currentColor" font-size="9" text-anchor="middle" font-weight="bold">L2</text>
  <circle cx="172" cy="147" r="12" fill="rgba(245,158,11,0.35)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="172" y="151" fill="currentColor" font-size="9" text-anchor="middle" font-weight="bold">L3</text>
  <text x="200" y="195" fill="currentColor" font-size="9.5" text-anchor="middle">Close TPST switch when L1 = DARK, L2 = L3 = Equally Bright</text>
  <text x="200" y="210" fill="currentColor" font-size="8.5" text-anchor="middle" opacity="0.75">(Indicates f_G vs f_B direction — Fast/Slow!)</text>

  <line x1="402" y1="12" x2="402" y2="220" stroke="currentColor" opacity="0.22" stroke-dasharray="4 4"/>

  <!-- Panel B: Synchroscope -->
  <text x="602" y="22" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(b) Synchroscope Dial &amp; Sync Instant</text>
  <circle cx="602" cy="118" r="70" fill="rgba(16,185,129,0.06)" stroke="currentColor" stroke-width="2"/>
  <line x1="602" y1="48" x2="602" y2="64" stroke="#10b981" stroke-width="3"/>
  <text x="602" y="42" fill="#10b981" font-size="9.5" text-anchor="middle" font-weight="bold">SYNC (0°)</text>
  <text x="510" y="122" fill="#3b82f6" font-size="10" text-anchor="end" font-weight="bold">SLOW</text>
  <text x="694" y="122" fill="#ef4444" font-size="10" font-weight="bold">FAST</text>
  <!-- Curved direction arrows -->
  <path d="M 556 78 A 58 58 0 0 0 546 110" fill="none" stroke="#3b82f6" stroke-width="1.6"/>
  <path d="M 648 78 A 58 58 0 0 1 658 110" fill="none" stroke="#ef4444" stroke-width="1.6"/>
  <!-- Needle approaching 12 o'clock -->
  <line x1="602" y1="118" x2="588" y2="62" stroke="#10b981" stroke-width="3.2"/>
  <circle cx="602" cy="118" r="6" fill="currentColor"/>
  <text x="602" y="208" fill="currentColor" font-size="9.5" text-anchor="middle">Close slightly before 12 o'clock moving slowly in FAST direction</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2: (a) Two-bright, one-dark synchronizing lamp wiring showing cross-connected Y–B' and B–Y' lamps; (b) Synchroscope dial indicating ideal closing instant.</figcaption>
</figure>

- **Viva Q&A:**
  1. *Why is two-bright one-dark better than three-dark?* — Dark lamps cannot tell whether the incoming generator is running too fast or too slow, and filaments can remain dark up to ~30% rated voltage.
  2. *Why synchronize slightly FAST?* — So the machine immediately picks up a small positive load rather than motoring.

---

## Experiment 7: Induction Motor Starters & Brake Test on 3-Phase Induction Motor

- **Aim:** To study DOL, Star-Delta, Auto-transformer, and Rotor-Resistance starters, and conduct a direct brake test on a 3-phase squirrel-cage induction motor to plot efficiency, slip, PF, speed, and torque vs output power.
- **Governing Equations:**
  - *Brake Torque:* \(T = 9.81 (W_1 - W_2)(R + t/2)\;\text{(N}\cdot\text{m)}\) (where \(R\) = drum radius, \(t\) = belt thickness).
  - *Output Power:* \(P_{\text{out}} = \frac{2\pi N T}{60}\text{ (W)}\); *Input:* \(P_{\text{in}} = W_a + W_b\); *Efficiency:* \(\eta = \frac{P_{\text{out}}}{P_{\text{in}}} \times 100\%\); *Slip:* \(s = \frac{N_s - N}{N_s}\).
  - *Starter Comparison:* DOL (\(I_{\text{st}} = I_{sc}, T_{\text{st}} = T_{sc}\)); Star-Delta (\(I_{\text{st}} = \frac{1}{3}I_{sc}, T_{\text{st}} = \frac{1}{3}T_{sc}\)); Auto-transformer tap \(x\) (\(I_{\text{st}} = x^2 I_{sc}, T_{\text{st}} = x^2 T_{sc}\)).
- **Sample Brake Test Table** (3.7 kW, 415 V, 4-pole, drum \(R+t/2 = 0.15\text{ m}\)):

| \(W_1 - W_2\) (kg) | \(N\) (rpm) | \(T\) (N·m) | \(P_{\text{out}}\) (W) | \(P_{\text{in}}\) (W) | \(\eta\) (%) | Slip \(s\) (%) |
|---|---|---|---|---|---|---|
| 0.0 | 1492 | 0.00 | 0 | 320 | 0.0 | 0.53 |
| 6.0 | 1468 | 8.83 | 1357 | 1720 | 78.9 | 2.13 |
| 12.0 | 1438 | 17.66 | 2659 | 3160 | **84.1** | 4.13 |
| 16.5 | 1408 | 24.28 | 3580 | 4340 | 82.5 | 6.13 |

- **Viva Q&A:**
  1. *Why does Star-Delta starter reduce starting current to one-third?* — Phase voltage drops by \(1/\sqrt{3}\), so line current in star is \(1/3\) of delta line current.
  2. *When is a rotor-resistance starter mandatory?* — High-inertia heavy-starting loads (cranes, ball mills, compressors) needing high starting torque with low starting current.

---

## Experiment 8: Variation of Starting Torque with Rotor Resistance (Slip-Ring IM)

- **Aim:** To study how external rotor resistance \(R_{\text{ext}}\) varies the starting torque and speed-torque characteristic of a 3-phase wound-rotor (slip-ring) induction motor.
- **Governing Equations:**
  $$T = \frac{3}{\omega_s} \frac{s E_2^2 R_2'}{R_2'^2 + (s X_2)^2}, \qquad s_m = \frac{R_2'}{X_2}, \qquad T_{\max} = \frac{3 E_2^2}{2 \omega_s X_2}$$
  *(Adding \(R_{\text{ext}}\) raises \(s_m\) linearly toward \(1.0\), pushing peak torque to standstill without changing \(T_{\max}\)!)*
- **Procedure:** Connect a 3-phase star-connected rotor rheostat to slip rings. At reduced stator voltage (to protect winding) with rotor locked or brake-loaded, measure starting torque & starting current for 4–5 values of \(R_{\text{ext}}\). Notice peak starting torque occurs when \(R_2 + R_{\text{ext}} = X_2\).
- **Sample Result:** \(R_{\text{ext}} = 0\;\Omega \rightarrow T_{\text{st}} = 6.2\text{ N}\cdot\text{m}\) (\(I_s = 12.8\text{ A}\)); \(R_{\text{ext}} = 1.5\;\Omega \rightarrow T_{\text{st}} = 14.5\text{ N}\cdot\text{m}\) (\(I_s = 8.4\text{ A}\)); \(R_{\text{ext}} = 4.0\;\Omega \rightarrow T_{\text{st}} = 10.1\text{ N}\cdot\text{m}\) (\(I_s = 5.2\text{ A}\)).
- **Viva Q&A:**
  1. *Does rotor resistance change \(T_{\max}\)?* — No, \(T_{\max} \propto 1/X_2\) is independent of \(R_2\); only the slip \(s_m\) at which \(T_{\max}\) occurs increases.
  2. *Why cut out \(R_{\text{ext}}\) after starting?* — Leaving it in drastically degrades full-load efficiency and speed regulation.

---

## Experiment 9: Predetermination of IM Performance — Circle Diagram & Equivalent Circuit

- **Aim:** To conduct **No-Load** and **Blocked-Rotor** tests on a 3-phase induction motor and construct both the **equivalent circuit** and the **Heyland Circle Diagram** to predetermine efficiency, slip, torque, and PF at any load.
- **Governing Equations:**
  - *No-Load Test:* \(V_0 = V_L, I_0, W_0 \implies \cos\phi_0 = \frac{W_0}{\sqrt{3}V_0 I_0}\), \(R_c = \frac{V_{\text{ph}}}{I_0\cos\phi_0}\), \(X_m = \frac{V_{\text{ph}}}{I_0\sin\phi_0}\).
  - *Blocked-Rotor Test (reduced \(V_{sc}\)):* \(R_{01} = \frac{W_{sc}}{3 I_{sc}^2}\), \(Z_{01} = \frac{V_{sc,\text{ph}}}{I_{sc}}\), \(X_{01} = \sqrt{Z_{01}^2 - R_{01}^2}\). Scale short-circuit current to full voltage: \(I_{SN} = I_{sc} \frac{V_L}{V_{sc}}\).
- **Procedure:** Run unloaded at 415 V to record \((V_0, I_0, W_0)\). Lock rotor firmly; slowly raise voltage via autotransformer until \(I_{sc} \approx I_{\text{rated}}\); record \((V_{sc}, I_{sc}, W_{sc})\) quickly. Measure stator DC resistance \(R_1\). Construct circle diagram (Figure 3): plot vector \(OA = I_0\angle -\phi_0\), vector \(OS = I_{SN}\angle -\phi_{sc}\); draw perpendicular bisector of \(AS\) meeting horizontal line from \(A\) at center \(C\). Separate stator vs rotor copper loss vertically along \(SF\) using \(R_1 : R_2'\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 800 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Panel A: Circle Diagram -->
  <text x="200" y="20" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(a) Heyland Circle Diagram of 3-φ IM</text>
  <!-- Axes -->
  <line x1="45" y1="225" x2="365" y2="225" stroke="currentColor" stroke-width="1.5"/>
  <line x1="45" y1="225" x2="45" y2="36" stroke="currentColor" stroke-width="1.5"/>
  <text x="36" y="42" fill="currentColor" font-size="10" text-anchor="end">V</text>
  <text x="38" y="238" fill="currentColor" font-size="9.5">O</text>
  <!-- Horizontal base line through A -->
  <line x1="45" y1="184" x2="355" y2="184" stroke="currentColor" stroke-dasharray="3 2" opacity="0.5"/>
  <!-- Semicircle center (210, 184), r=128 -->
  <path d="M 82 184 A 128 128 0 0 1 338 184" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" stroke-width="2.2"/>
  <!-- OA (no load vector) -->
  <line x1="45" y1="225" x2="82" y2="184" stroke="#10b981" stroke-width="2.2"/>
  <text x="73" y="176" fill="#10b981" font-size="9.5" font-weight="bold">A</text>
  <text x="52" y="200" fill="#10b981" font-size="8.5">I₀</text>
  <!-- AS (Output line) -->
  <line x1="82" y1="184" x2="306" y2="98" stroke="#ef4444" stroke-width="2"/>
  <text x="315" y="96" fill="#ef4444" font-size="9.5" font-weight="bold">S (I_SN)</text>
  <!-- Torque line AE -->
  <line x1="82" y1="184" x2="306" y2="132" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5 3"/>
  <text x="316" y="135" fill="#f59e0b" font-size="9">E</text>
  <!-- Vertical drop SF -->
  <line x1="306" y1="98" x2="306" y2="225" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 2"/>
  <text x="306" y="238" fill="currentColor" font-size="9" text-anchor="middle">F</text>
  <text x="328" y="118" fill="#ef4444" font-size="8">R₂ loss</text>
  <text x="328" y="158" fill="#f59e0b" font-size="8">R₁ loss</text>
  <!-- Operating point P -->
  <circle cx="170" cy="63" r="4" fill="#8b5cf6"/>
  <text x="166" y="54" fill="#8b5cf6" font-size="10" font-weight="bold">P</text>
  <line x1="45" y1="225" x2="170" y2="63" stroke="#8b5cf6" stroke-width="1.8"/>
  <line x1="170" y1="63" x2="170" y2="225" stroke="#8b5cf6" stroke-width="1.4" stroke-dasharray="3 2"/>
  <text x="175" y="112" fill="#8b5cf6" font-size="8.5">Output</text>
  <text x="175" y="154" fill="#f59e0b" font-size="8">Slip</text>
  <text x="175" y="206" fill="currentColor" font-size="8">Core/F&amp;W</text>
  <text x="200" y="254" fill="currentColor" font-size="9" text-anchor="middle" opacity="0.8">η = P_out / P_in ;  cos φ = P_in / (√3 V I₁)</text>

  <line x1="395" y1="12" x2="395" y2="255" stroke="currentColor" opacity="0.22" stroke-dasharray="4 4"/>

  <!-- Panel B: Exact Equivalent Circuit (per phase) -->
  <text x="600" y="20" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(b) Per-Phase Equivalent Circuit of 3-φ IM</text>
  <!-- Input terminals -->
  <circle cx="426" cy="86" r="4" fill="currentColor"/>
  <circle cx="426" cy="196" r="4" fill="currentColor"/>
  <text x="426" y="146" fill="currentColor" font-size="10" text-anchor="middle" font-weight="bold">V₁</text>
  <line x1="430" y1="86" x2="462" y2="86" stroke="currentColor" stroke-width="1.6"/>
  <!-- R1, jX1 -->
  <rect x="462" y="76" width="36" height="20" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/>
  <text x="480" y="90" fill="#3b82f6" font-size="9.5" text-anchor="middle">R₁</text>
  <line x1="498" y1="86" x2="516" y2="86" stroke="currentColor" stroke-width="1.6"/>
  <rect x="516" y="76" width="36" height="20" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/>
  <text x="534" y="90" fill="#3b82f6" font-size="9.5" text-anchor="middle">jX₁</text>
  <line x1="552" y1="86" x2="622" y2="86" stroke="currentColor" stroke-width="1.6"/>
  <!-- Magnetizing branch -->
  <line x1="582" y1="86" x2="582" y2="112" stroke="currentColor" stroke-width="1.4"/>
  <line x1="564" y1="112" x2="600" y2="112" stroke="currentColor" stroke-width="1.4"/>
  <line x1="564" y1="112" x2="564" y2="128" stroke="#10b981"/>
  <rect x="550" y="128" width="28" height="36" fill="rgba(16,185,129,0.1)" stroke="#10b981"/>
  <text x="564" y="150" fill="#10b981" font-size="9" text-anchor="middle">R_c</text>
  <line x1="600" y1="112" x2="600" y2="128" stroke="#10b981"/>
  <rect x="586" y="128" width="28" height="36" fill="rgba(16,185,129,0.1)" stroke="#10b981"/>
  <text x="600" y="150" fill="#10b981" font-size="8.5" text-anchor="middle">jX_m</text>
  <line x1="564" y1="164" x2="564" y2="176" stroke="#10b981"/>
  <line x1="600" y1="164" x2="600" y2="176" stroke="#10b981"/>
  <line x1="564" y1="176" x2="600" y2="176" stroke="currentColor" stroke-width="1.4"/>
  <line x1="582" y1="176" x2="582" y2="196" stroke="currentColor" stroke-width="1.4"/>
  <!-- Rotor branch: jX2' and R2'/s -->
  <rect x="622" y="76" width="38" height="20" fill="rgba(245,158,11,0.12)" stroke="#f59e0b"/>
  <text x="641" y="90" fill="#f59e0b" font-size="9" text-anchor="middle">jX₂'</text>
  <line x1="660" y1="86" x2="682" y2="86" stroke="currentColor" stroke-width="1.6"/>
  <rect x="682" y="76" width="42" height="20" fill="rgba(239,68,68,0.12)" stroke="#ef4444"/>
  <text x="703" y="90" fill="#ef4444" font-size="9.5" text-anchor="middle">R₂'</text>
  <line x1="724" y1="86" x2="758" y2="86" stroke="currentColor" stroke-width="1.6"/>
  <line x1="758" y1="86" x2="758" y2="112" stroke="currentColor" stroke-width="1.6"/>
  <rect x="728" y="112" width="60" height="54" rx="4" fill="rgba(139,92,246,0.1)" stroke="#8b5cf6"/>
  <text x="758" y="135" fill="#8b5cf6" font-size="9" text-anchor="middle" font-weight="bold">Load</text>
  <text x="758" y="150" fill="#8b5cf6" font-size="8.5" text-anchor="middle">R₂'(1−s)/s</text>
  <line x1="758" y1="166" x2="758" y2="196" stroke="currentColor" stroke-width="1.6"/>
  <line x1="430" y1="196" x2="758" y2="196" stroke="currentColor" stroke-width="1.6"/>
  <text x="600" y="232" fill="currentColor" font-size="9.5" text-anchor="middle">Air-gap power P_g = 3 I₂'² (R₂'/s) ;  P_mech = P_g (1 − s)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3: (a) Heyland Circle Diagram separating output, slip, and fixed losses; (b) Exact per-phase equivalent circuit of a 3-phase induction motor.</figcaption>
</figure>

- **Sample Result:** \(V_0=415\text{ V}, I_0=2.2\text{ A}, W_0=280\text{ W}\); \(V_{sc}=78\text{ V}, I_{sc}=7.0\text{ A}, W_{sc}=340\text{ W} \implies R_{01}=2.31\;\Omega, X_{01}=6.00\;\Omega, I_{SN}=37.2\text{ A}\); predicted full-load \(\eta = 83.4\%\), \(\cos\phi = 0.86\), \(s = 4.2\%\).
- **Viva Q&A:**
  1. *Why is the no-load power factor so low (~0.15–0.2)?* — Almost all no-load current is reactive magnetizing current required to cross the air gap.
  2. *Why perform the blocked-rotor test at reduced voltage?* — Full voltage would draw 5–7× rated current and overheat the winding instantaneously.

---

## Experiment 10: Performance Characteristics of Pole-Changing Induction Motor

- **Aim:** To conduct load tests on a Dahlander (2:1 pole-changing) squirrel-cage induction motor in **low-speed (8-pole / series-star)** and **high-speed (4-pole / parallel-star)** configurations and compare efficiency, PF, and torque.
- **Governing Equations:** \(N_s = \frac{120 f}{p}\). Doubling poles halves synchronous speed.
  - *Constant-torque Dahlander:* \(\Delta\) (8-pole) \(\leftrightarrow\) YY (4-pole) (\(P_{\text{high}} \approx 2 P_{\text{low}}\)).
  - *Constant-power Dahlander:* YY (8-pole) \(\leftrightarrow\) \(\Delta\) (4-pole).
- **Procedure:** Wire stator terminals per nameplate (6 terminals: \(U_1V_1W_1, U_2V_2W_2\)). Run brake test in 8-pole mode (\(N_s = 750\text{ rpm}\)) and repeat in 4-pole mode (\(N_s = 1500\text{ rpm}\)). Record \((W_1-W_2, N, I_L, W_a, W_b)\) and compare curves.
- **Sample Result:** At rated torque 12 N·m: **8-pole mode** runs at \(715\text{ rpm}\) (\(\eta \approx 70\%\)); **4-pole mode** runs at \(1445\text{ rpm}\) (\(\eta \approx 82\%\)).
- **Viva Q&A:**
  1. *Why can't a wound-rotor motor easily use pole changing?* — Its rotor must be rewound for every pole count, whereas a squirrel-cage rotor automatically adopts the stator's pole number!

---

## Experiment 11: Hysteresis Loss Calculation of Induction Machine

- **Aim:** To separate no-load rotational loss into **friction & windage loss (\(P_{fw}\))**, **hysteresis loss (\(P_h\))**, and **eddy-current loss (\(P_e\))** using a variable-voltage, variable-frequency no-load test.
- **Governing Equations:**
  - *Variable-voltage (constant \(f\)):* \(W_0 - 3I_0^2 R_1 = P_{fw} + P_{\text{core}}\), where \(P_{\text{core}} \propto V^2\). Plot \((W_0 - 3I_0^2 R_1)\) vs \(V^2\) and extrapolate to \(V^2 = 0\) to get **\(P_{fw}\)**!
  - *Variable-frequency (constant \(V/f\), i.e., constant \(B_m\)):*
    $$\frac{P_h + P_e}{f} = A + B f \qquad (\text{since } P_h = A f,\; P_e = B f^2)$$
    Plotting \(\frac{P_{\text{core}}}{f}\) vs \(f\) yields a **straight line**: y-intercept \(= A\) (hence \(P_h = A f\)), slope \(= B\) (hence \(P_e = B f^2\)).
- **Sample Table** (constant \(V/f = 8.3\text{ V/Hz}\), \(P_{fw} = 95\text{ W}\) from \(V^2\) plot):

| \(f\) (Hz) | \(V_L\) (V) | \(P_{\text{core}}\) (W) | \(P_{\text{core}}/f\) (W/Hz) |
|---|---|---|---|
| 30 | 249 | 96 | 3.20 |
| 40 | 332 | 144 | 3.60 |
| 50 | 415 | 200 | 4.00 |

  From slope \(B = 0.04\text{ W/Hz}^2\) and intercept \(A = 2.0\text{ W/Hz}\): at \(50\text{ Hz}\), **\(P_h = 100\text{ W}\)** and **\(P_e = 100\text{ W}\)**.
- **Viva Q&A:**
  1. *Why keep \(V/f\) constant?* — So peak flux density \(B_m\) stays constant across frequencies, making \(P_h \propto f\) and \(P_e \propto f^2\) strictly valid.

---

## Experiment 12: Single-Phasing of 3-Phase Induction Motor — Torque-Slip Characteristics

- **Aim:** To run a 3-phase induction motor with one supply line intentionally disconnected while already running (**single-phasing**) and compare its torque-slip & current curves against balanced 3-phase operation.
- **Governing Equations (Double Revolving Field Theory):**
  A single-phase pulsating flux splits into forward (\(s_f = s\)) and backward (\(s_b = 2 - s\)) rotating components:
  $$T_{\text{net}}(s) = T_f(s) - T_b(2 - s)$$
  At standstill (\(s = 1\)), \(T_f = T_b \implies T_{\text{start}} = \mathbf{0}\) (cannot self-start!).
- **Procedure:** Start motor on balanced 3-phase supply at light load. Open one phase line switch (observe humming & vibration). Apply brake load cautiously while keeping healthy-line current within \(120\%\) rated (short duration!). Record \(I_L, N, W, T\) and plot \(T\) vs \(s\) (see Figure 4b).
- **Sample Result:** At \(T = 10\text{ N}\cdot\text{m}\): balanced 3-phase draws \(3.2\text{ A}\) (\(s = 2.5\%\)); single-phased draws **\(5.7\text{ A}\)** (\(\approx \sqrt{3}\times\) higher, \(s = 4.4\%\)) with heavy temperature rise!
- **Viva Q&A:**
  1. *What happens if a 3-phase motor stalls during single-phasing?* — Current surges to ~85% of locked-rotor value in two windings; without a single-phasing preventer (negative-sequence relay), windings burn out rapidly.

---

## Experiment 13: Induction Generator Characteristics

- **Aim:** To operate a 3-phase squirrel-cage induction machine as (a) **grid-connected induction generator** and (b) **self-excited induction generator (SEIG)** using terminal shunt capacitors, and plot terminal voltage & frequency vs load current.
- **Governing Equations:** When driven by a prime mover at **super-synchronous speed** (\(N > N_s\), slip \(s < 0\)), real power reverses back into the mains/load while the machine **always absorbs lagging reactive power \(Q\)** (from grid or shunt capacitor bank \(C \ge \frac{1}{\omega X_m}\)).
  - Terminal voltage buildup requires **residual magnetism** in the rotor core and \(X_c\) intersecting the saturated magnetization curve.
- **Procedure:** For SEIG, connect delta-connected capacitor bank (e.g., 3 × 25 \(\mu\)F) across stator terminals. Drive rotor above \(1500\text{ rpm}\) until voltage builds up to 415 V. Apply resistive load in steps, recording \(V_L, I_L, P, f\) and noting voltage droop and pull-out/collapse point.
- **Sample Table** (SEIG, \(C = 25\;\mu\text{F/ph}\), constant \(N = 1560\text{ rpm}\)):

| Load \(I_L\) (A) | 0.0 | 1.0 | 2.0 | 3.0 | 3.5 |
|---|---|---|---|---|---|
| \(V_L\) (V) | 418 | 396 | 364 | 312 | 240 (collapsing) |
| \(f\) (Hz) | 51.8 | 50.9 | 49.7 | 48.2 | 46.5 |

- **Viva Q&A:**
  1. *Why can't an induction generator supply a purely inductive load standalone?* — Inductive loads consume lagging VARs; the induction generator itself also needs lagging VARs, causing immediate voltage collapse.
  2. *Where are SEIGs used?* — Micro-hydro, wind turbines, and remote off-grid renewable systems (rugged, brushless, low cost).

---

## Experiment 14: Performance Characteristics of Single-Phase Induction Motor

- **Aim:** To conduct a brake load test on a single-phase capacitor-start/capacitor-run induction motor and plot efficiency, power factor, slip, speed, and current vs output power.
- **Governing Equations:** \(P_{\text{out}} = \frac{2\pi N T}{60}\); \(\eta = \frac{P_{\text{out}}}{W}\times 100\%\); \(\cos\phi = \frac{W}{V I}\). *(Starting capacitor creates phase shift \(\approx 90^\circ\) between main and auxiliary windings via centrifugal switch cutoff around 75% \(N_s\).)*
- **Sample Result** (0.75 kW, 230 V, 4-pole): No-load \(I=2.4\text{ A}, N=1485\text{ rpm}\); Full-load \(T=5.1\text{ N}\cdot\text{m}, N=1405\text{ rpm}, P_{\text{out}}=750\text{ W}, P_{\text{in}}=1040\text{ W}, \eta=\mathbf{72.1\%}, \cos\phi=\mathbf{0.82}\).
- **Viva Q&A:**
  1. *Why is a single-phase motor less efficient than a 3-phase motor of identical rating?* — Backward-rotating field generates opposing torque and extra rotor copper loss, raising slip and lowering PF.

---

## Experiment 15: Speed Control of 3-Phase Induction Motor — V/f Control

- **Aim:** To control the speed of a 3-phase squirrel-cage induction motor smoothly below base speed using a PWM Voltage Source Inverter (VSI) maintaining a constant **\(V/f\) ratio**.
- **Governing Equations:**
  $$E = 4.44 f N \Phi_m K_w \implies \Phi_m \propto \frac{V}{f} = \text{const}$$
  Holding \(V/f\) constant keeps **air-gap flux and maximum torque \(T_{\max}\) constant** across the entire constant-torque speed range (\(0 < f \le 50\text{ Hz}\)). Above base speed (\(f > 50\text{ Hz}\)), voltage is clamped at rated 415 V (**field-weakening / constant-power region**). Low-frequency voltage boost compensates stator \(I_1 R_1\) drop.
- **Procedure:** Connect 3-phase IM to commercial VFD/PWM inverter (DC-link + IGBT bridge). Set constant \(V/f\) mode with \(415/50 = 8.3\text{ V/Hz}\). Vary frequency from \(15\text{ Hz}\) to \(60\text{ Hz}\) in steps of \(5\text{ Hz}\) at constant brake torque; record \(f, V_L, I_L, N\), and verify linear \(N\) vs \(f\) (Figure 4a).
- **Sample Observation Table** (Constant Load \(T = 8\text{ N}\cdot\text{m}\)):

| \(f\) (Hz) | \(V_L\) (V) | \(V/f\) | \(N_s\) (rpm) | \(N_{\text{actual}}\) (rpm) | Slip \(\Delta N\) (rpm) |
|---|---|---|---|---|---|
| 20 | 172 (boosted) | 8.6 | 600 | 556 | 44 |
| 30 | 249 | 8.3 | 900 | 855 | 45 |
| 40 | 332 | 8.3 | 1200 | 1155 | 45 |
| 50 | 415 | 8.3 | 1500 | 1455 | 45 |
| 60 | 415 (clamped) | 6.9 | 1800 | 1732 | 68 |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 800 245" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr806b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Panel A: V/f Control Characteristics -->
  <text x="200" y="20" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(a) V/f Control: Constant Torque &amp; Field Weakening</text>
  <line x1="50" y1="205" x2="365" y2="205" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr806b)"/>
  <line x1="50" y1="205" x2="50" y2="36" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr806b)"/>
  <text x="372" y="209" fill="currentColor" font-size="10">f</text>
  <!-- Base frequency line -->
  <line x1="230" y1="205" x2="230" y2="38" stroke="currentColor" stroke-dasharray="4 3" opacity="0.45"/>
  <text x="230" y="220" fill="currentColor" font-size="9.5" text-anchor="middle">50 Hz (base)</text>
  <!-- Voltage V (blue) -->
  <path d="M 50 185 L 230 72 L 350 72" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <text x="128" y="106" fill="#3b82f6" font-size="9.5" font-weight="bold">V (boost at 0 Hz)</text>
  <!-- Max Torque Tmax (green) -->
  <path d="M 50 112 L 230 112 Q 290 120 350 156" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <text x="135" y="128" fill="#10b981" font-size="9.5" font-weight="bold">Const. Torque (Φ=const)</text>
  <!-- Power P (amber dashed) -->
  <path d="M 50 205 L 230 92 L 350 92" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5 3"/>
  <text x="296" y="85" fill="#f59e0b" font-size="9">Const. Power</text>
  <text x="296" y="168" fill="#10b981" font-size="8.5">T ∝ 1/f²</text>

  <line x1="400" y1="12" x2="400" y2="235" stroke="currentColor" opacity="0.22" stroke-dasharray="4 4"/>

  <!-- Panel B: Single-Phasing vs 3-Phase Torque-Slip Curve -->
  <text x="605" y="20" fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">(b) 3-Phase vs Single-Phased Torque–Speed</text>
  <line x1="448" y1="205" x2="770" y2="205" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr806b)"/>
  <line x1="448" y1="205" x2="448" y2="36" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr806b)"/>
  <text x="774" y="209" fill="currentColor" font-size="10">N</text>
  <text x="442" y="42" fill="currentColor" font-size="10" text-anchor="end">T</text>
  <text x="448" y="220" fill="currentColor" font-size="9" text-anchor="middle">0 (s=1)</text>
  <text x="740" y="220" fill="currentColor" font-size="9" text-anchor="middle">N_s (s=0)</text>
  <!-- 3-phase curve (blue) -->
  <path d="M 448 145 Q 560 112 645 55 Q 705 55 740 205" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <text x="615" y="48" fill="#3b82f6" font-size="9.5" font-weight="bold">Normal 3-φ IM</text>
  <!-- Single-phase net curve (red): starts at 0! -->
  <path d="M 448 205 Q 570 165 655 104 Q 710 108 740 205" fill="none" stroke="#ef4444" stroke-width="2.2"/>
  <text x="580" y="182" fill="#ef4444" font-size="9.5" font-weight="bold">Single-Phased (T_st = 0!)</text>
  <!-- Load torque horizontal line -->
  <line x1="448" y1="168" x2="740" y2="168" stroke="#10b981" stroke-dasharray="4 3"/>
  <text x="720" y="162" fill="#10b981" font-size="9" text-anchor="end">Load T_L</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4: (a) Constant-torque and field-weakening regions in V/f inverter control; (b) Torque–speed curve comparing normal 3-phase operation against single-phasing (zero starting torque).</figcaption>
</figure>

- **Viva Q&A:**
  1. *Why can't we reduce frequency without reducing voltage?* — Flux \(\Phi \propto V/f\) shoots up, saturating the stator core and drawing destructive magnetizing current.
  2. *Why add voltage boost at low frequency (\(f < 10\text{ Hz}\))?* — Stator resistance drop \(I_1 R_1\) becomes significant compared to small applied \(V\), starving the air-gap flux.
