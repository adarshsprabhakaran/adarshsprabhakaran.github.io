---
title: "EE 010 507 — Electrical Machines Lab I"
linkTitle: "Electrical Machines Lab I"
weight: 70
description: "MGU B.Tech EE (2010 Scheme) · Semester 5 · EE 010 507 — Electrical Machines Lab I (2 credits)."
tags: ["B.Tech EE", "Semester 5", "Lab", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 507`
- **Semester:** Semester 5
- **Category:** Lab
- **Credits:** 2
- **Teaching Scheme:** 3 hours practical per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (p. 40)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To conduct various tests on DC machines and transformers and to study their
performance

1. Study of 3-point and 4-point starters for D.C machines – mode of connection –
Protective arrangements
2. OCC of self and separately excited D.C machines – critical resistances of various
speeds. Voltage built-up with a given field circuit resistance. Critical speed for a
given field circuit resistance
3. Load test on shunt and compound generator – deduce external, internal and armature
reaction characteristics. Find load critical resistance.
4. Characteristics of D.C series machine as motor and generator.
5. Swinburne's and retardation test on D.C machines.
6. Brake test on D.C shunt, compound motors and determination of characteristics.
7. Hopkinson's test on a pair of D.C machines.
8. Separation of losses in a D.C machine.
9. Field's test on D.C machine.
10. Polarity, transformation ratio tests of single phase transformers
11. O.C and S.C tests on single phase transformers – calculation of performance using
equivalent circuit – efficiency, regulation at unity, lagging and leading power factors.
Verification by direct loading.
12. Sumpner's test on single phase transformers.
13. O.C and S.C tests on three-phase transformers.
14. Scott connection – check for 2 phase – predetermination of primary current for
balanced and unbalanced secondary currents – verification by actual loading.
15. Parallel operation and load sharing of two single phase dissimilar transformers.
16. Separation of losses of single phase transformer into hysteresis and eddy current
losses.

## References

1. Dr. P S Bimbra, Electrical Machinery, Khanna Publishers
2. R K Rajput, A text book of Electrical Machines, Laxmi publishers

---

## Lab Manual & Complete Experiment Records

> **Electrical Machines Lab Safety:** Before energizing **any** DC motor, keep the field rheostat at **minimum resistance** (full field) and the armature starter handle at OFF. Never start a **DC series motor** at no load. Always reduce autotransformer/variac to zero before closing an AC supply switch, and check instrument ranges against nameplate current/voltage ratings.

---

### Experiment 1 — Study of 3-Point and 4-Point Starters for DC Machines

- **Aim:** To study the internal wiring, terminal markings (`L`, `F`, `A` / `L`, `F`, `A`, `N`), and protective devices (**No-Volt Coil — NVC** and **Overload Release Coil — OLC**) of 3-point and 4-point DC motor starters.
- **Starting Current Equation:** At standstill \(E_b = 0 \Rightarrow I_{a,\text{start}} = \dfrac{V}{R_a + R_{\text{ext}}}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 155" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="165" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">3-Point Starter (NVC in series with Field)</text><text x="26" y="70" font-size="9" fill="#ef4444">+L</text><line x1="42" y1="66" x2="72" y2="66" stroke="#ef4444" stroke-width="1.5"/><rect x="72" y="54" width="38" height="24" fill="rgba(239,68,68,0.12)" stroke="#ef4444"/><text x="91" y="70" text-anchor="middle" font-size="8.5" fill="currentColor">OLC</text><line x1="110" y1="66" x2="136" y2="66" stroke="currentColor" stroke-width="1.5"/><rect x="136" y="42" width="128" height="20" fill="rgba(245,158,11,0.12)" stroke="#f59e0b"/><text x="200" y="56" text-anchor="middle" font-size="8.5" fill="currentColor">Studs 1..N (R_start)</text><line x1="136" y1="62" x2="136" y2="96" stroke="#10b981" stroke-width="1.4"/><rect x="136" y="96" width="54" height="22" fill="rgba(16,185,129,0.12)" stroke="#10b981"/><text x="163" y="111" text-anchor="middle" font-size="8.5" fill="#10b981">NVC</text><line x1="190" y1="107" x2="294" y2="107" stroke="#10b981" stroke-width="1.4"/><text x="302" y="111" font-size="9" fill="#10b981">F</text><line x1="264" y1="52" x2="294" y2="52" stroke="#3b82f6" stroke-width="1.4"/><text x="302" y="56" font-size="9" fill="#3b82f6">A</text><text x="165" y="142" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.8">Weakening field trips NVC (limits speed control range)</text><line x1="340" y1="12" x2="340" y2="148" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="510" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#8b5cf6">4-Point Starter (Independent NVC)</text><text x="366" y="66" font-size="9" fill="#ef4444">+L</text><line x1="382" y1="62" x2="410" y2="62" stroke="#ef4444" stroke-width="1.5"/><rect x="410" y="50" width="38" height="24" fill="rgba(239,68,68,0.12)" stroke="#ef4444"/><text x="429" y="66" text-anchor="middle" font-size="8.5" fill="currentColor">OLC</text><rect x="470" y="38" width="128" height="20" fill="rgba(245,158,11,0.12)" stroke="#f59e0b"/><text x="534" y="52" text-anchor="middle" font-size="8.5" fill="currentColor">Studs 1..N (R_start)</text><line x1="448" y1="62" x2="470" y2="48" stroke="currentColor" stroke-width="1.4"/><line x1="598" y1="48" x2="628" y2="48" stroke="#3b82f6" stroke-width="1.4"/><text x="636" y="52" font-size="9" fill="#3b82f6">A</text><line x1="470" y1="58" x2="470" y2="86" stroke="#10b981" stroke-width="1.4"/><line x1="470" y1="86" x2="628" y2="86" stroke="#10b981" stroke-width="1.4"/><text x="636" y="90" font-size="9" fill="#10b981">F</text><line x1="448" y1="62" x2="448" y2="114" stroke="#8b5cf6" stroke-width="1.4"/><rect x="470" y="103" width="60" height="22" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6"/><text x="500" y="118" text-anchor="middle" font-size="8.5" fill="#8b5cf6">R_p+NVC</text><line x1="448" y1="114" x2="470" y2="114" stroke="#8b5cf6" stroke-width="1.4"/><line x1="530" y1="114" x2="628" y2="114" stroke="#8b5cf6" stroke-width="1.4"/><text x="636" y="118" font-size="9" fill="#8b5cf6">N</text><text x="510" y="142" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.8">Constant NVC current allows wide field-control speeds</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E1.1: Internal terminal schematic comparing 3-point starter (left) and 4-point starter with independent NVC branch (right).</figcaption></figure>

- **Procedure:** Inspect continuity between terminals (`L–F`, `L–A`, `L–N`), identify brass arc ring, soft-iron keeper, helical spring, NVC electromagnet, and OLC plunger shorting NVC during overcurrent.
- **Comparison Table:**

| Feature | 3-Point Starter | 4-Point Starter |
|---|---|---|
| Terminals | `L, F, A` | `L, F, A, N` |
| NVC connection | In series with shunt field | Independent across `L–N` via protective \(R_p\) |
| Wide field weakening | Trips handle prematurely | Suitable for high-speed field control |

- **Viva Q&A:** *Q: What happens if the NVC trips when supply fails?* **A:** The spring snaps the handle back to OFF, preventing the motor from restarting directly across full line voltage when power returns.

---

### Experiment 2 — OCC of Self and Separately Excited DC Machines

- **Aim:** To obtain the Open-Circuit Characteristic (\(E_0\) vs \(I_f\)) at rated speed, determine critical field resistance (\(R_c\)) at multiple speeds, and find critical speed (\(N_c\)) for a given \(R_f\).
- **Equations:** \(E_0 \propto \Phi N\); \(\dfrac{E_{02}}{E_{01}} = \dfrac{N_2}{N_1}\); \(R_c = \text{slope of tangent from origin to OCC}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 160" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="340" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">Open-Circuit Characteristic (OCC), Critical Resistance &amp; Build-Up</text><line x1="70" y1="136" x2="606" y2="136" stroke="currentColor" stroke-width="1.4"/><line x1="70" y1="136" x2="70" y2="28" stroke="currentColor" stroke-width="1.4"/><path d="M70,126 C140,86 240,56 360,46 L560,40" fill="none" stroke="#3b82f6" stroke-width="2.2"/><line x1="70" y1="136" x2="360" y2="26" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4,3"/><line x1="70" y1="136" x2="540" y2="38" stroke="#10b981" stroke-width="1.6"/><circle cx="516" cy="43" r="4" fill="#10b981"/><text x="518" y="60" font-size="8.5" fill="#10b981" font-weight="700">Operating Pt (E_build)</text><text x="366" y="34" font-size="8.5" fill="#ef4444" font-weight="700">R_c line (tangent)</text><text x="82" y="122" font-size="8" fill="#f59e0b">E_res</text><text x="598" y="150" text-anchor="end" font-size="9" fill="currentColor">Field Current I_f (A)</text><text x="78" y="38" font-size="9" fill="currentColor">E_0 (V)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E2.1: OCC showing residual voltage \(E_{\text{res}}\), tangent critical resistance line \(R_c\), and self-excitation equilibrium point.</figcaption></figure>

- **Procedure:** Drive DC generator at rated speed (e.g., 1500 rpm) with prime mover. Excite field separately via potential divider; increase \(I_f\) monotonically from 0 until \(E_0 \approx 1.2\,V_{\text{rated}}\) (do not backtrack to avoid hysteresis loop mismatch). Record \(E_0, I_f\). Draw tangent for \(R_c\) and scale curve by \(N_2/N_1\) for other speeds.
- **Sample Observation (1500 rpm, 220 V machine):**

| \(I_f\) (A) | 0.0 | 0.2 | 0.4 | 0.6 | 0.8 | 1.0 | 1.2 |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| \(E_0\) (V) | 8 | 74 | 138 | 184 | 212 | 228 | 238 |

  Critical resistance \(R_c \approx 340\,\Omega\). If \(R_f = 220\,\Omega\), \(E_{\text{build}} \approx 224\text{ V}\); \(N_c = 1500 \times (220/340) = 971\text{ rpm}\).
- **Viva Q&A:** *Q: List the four conditions for self-excitation.* **A:** (1) Residual magnetism present, (2) field winding connected to reinforce residual flux, (3) \(R_f < R_c\), and (4) speed \(N > N_c\) (and load \(R_L > R_{L,\text{crit}}\)).

---

### Experiment 3 — Load Test on Shunt and Compound Generator

- **Aim:** To perform load tests on DC shunt and cumulatively/differentially compound generators, deduce **external** (\(V\) vs \(I_L\)), **internal** (\(E_g\) vs \(I_a\)), and **armature reaction** curves, and find load critical resistance.
- **Equations:** \(I_a = I_L + I_f\); \(E_g = V + I_a R_a\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 160" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="340" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">DC Generator External Characteristics (V vs I_L)</text><line x1="66" y1="136" x2="610" y2="136" stroke="currentColor" stroke-width="1.3"/><line x1="66" y1="136" x2="66" y2="30" stroke="currentColor" stroke-width="1.3"/><path d="M66,76 Q260,64 460,54" fill="none" stroke="#10b981" stroke-width="2"/><path d="M66,76 L460,76" fill="none" stroke="#f59e0b" stroke-width="1.7" stroke-dasharray="4,2"/><path d="M66,76 Q280,82 430,104 C446,116 408,128 310,136" fill="none" stroke="#3b82f6" stroke-width="2"/><path d="M66,76 Q190,94 270,136" fill="none" stroke="#ef4444" stroke-width="1.8"/><text x="470" y="54" font-size="8.5" fill="#10b981" font-weight="600">Over-compound</text><text x="470" y="79" font-size="8.5" fill="#f59e0b">Flat-compound</text><text x="444" y="106" font-size="8.5" fill="#3b82f6" font-weight="600">Shunt (droops back)</text><text x="278" y="128" font-size="8.5" fill="#ef4444">Diff. compound</text><text x="606" y="150" text-anchor="end" font-size="9" fill="currentColor">I_L (A)</text><text x="74" y="42" font-size="9" fill="currentColor">V (V)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E3.1: External characteristics comparing shunt, over/flat-compound, and differentially compound DC generators.</figcaption></figure>

- **Sample Observation (220 V, 10 A Shunt, \(R_a=1.2\,\Omega\)):** At \(I_L=0\): \(V=220\text{ V}\). At \(I_L=10\text{ A}, I_f=0.8\text{ A}\): \(V=198\text{ V}\), \(E_g = 198 + (10.8)(1.2) = 211.0\text{ V}\) (drop from 220 to 211 V = **9 V armature reaction drop**).
- **Viva Q&A:** *Q: Why does a shunt generator's external curve bend backward past maximum load?* **A:** Heavy load drop reduces terminal voltage \(V\), weakening shunt field current \(I_f\) and collapsing flux until voltage drops toward residual value.

---

### Experiment 4 — Characteristics of DC Series Machine as Motor and Generator

- **Aim:** To plot the characteristic curves of a DC series **motor** (\(N\) vs \(I_a\), \(T\) vs \(I_a\), \(N\) vs \(T\)) under mechanical load and as a DC series **generator** (\(V\) vs \(I_L\)).
- **Equations:** \(\Phi \propto I_a\); \(N \propto \dfrac{E_b}{\Phi} \propto \dfrac{V - I_a(R_a + R_{se})}{I_a}\); \(T \propto \Phi I_a \propto I_a^2\) (below saturation).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 155" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="165" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#ef4444">DC Series Motor (N &amp; T vs I_a)</text><line x1="40" y1="132" x2="296" y2="132" stroke="currentColor" stroke-width="1.3"/><line x1="40" y1="132" x2="40" y2="30" stroke="currentColor" stroke-width="1.3"/><path d="M58,36 C80,96 140,112 280,116" fill="none" stroke="#ef4444" stroke-width="2"/><path d="M40,132 Q110,126 170,84 L280,34" fill="none" stroke="#10b981" stroke-width="2"/><text x="108" y="64" font-size="8.5" fill="#ef4444" font-weight="600">Speed N ∝ 1/I_a</text><text x="208" y="54" font-size="8.5" fill="#10b981" font-weight="600">Torque T ∝ I_a²</text><text x="292" y="146" text-anchor="end" font-size="8.5" fill="currentColor">I_a (A)</text><line x1="336" y1="12" x2="336" y2="148" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="510" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">DC Series Generator (V vs I_L)</text><line x1="372" y1="132" x2="646" y2="132" stroke="currentColor" stroke-width="1.3"/><line x1="372" y1="132" x2="372" y2="30" stroke="currentColor" stroke-width="1.3"/><path d="M372,126 C440,86 500,38 560,40 Q602,44 636,80" fill="none" stroke="#3b82f6" stroke-width="2.1"/><text x="505" y="68" font-size="8.5" fill="#3b82f6">Rising V (series booster)</text><text x="642" y="146" text-anchor="end" font-size="8.5" fill="currentColor">I_L (A)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E4.1: Hyperbolic speed and parabolic torque curves of a DC series motor (left) and rising external curve of a series generator (right).</figcaption></figure>

- **Sample Observation (Motor, 220 V):** At \(I_a = 4\text{ A}\): \(N=1680\text{ rpm}, T=6.8\text{ N·m}\). At \(I_a = 8\text{ A}\): \(N=1120\text{ rpm}, T=21.4\text{ N·m}\).
- **Viva Q&A:** *Q: Why must a DC series motor never be started at no load?* **A:** At near-zero load, \(I_a \to 0 \Rightarrow \Phi \to 0 \Rightarrow N \propto 1/\Phi\) shoots to dangerously high speeds, destroying the rotor mechanically.

---

### Experiment 5 — Swinburne's and Retardation Test on DC Machines

- **Aim:** To predetermine the efficiency of a DC shunt machine at any load using (a) **Swinburne's no-load test** (constant losses \(W_c\)) and (b) **Retardation (running-down) test** to measure moment of inertia \(J\) and stray losses.
- **Equations:**
  - *Swinburne's:* \(W_c = V I_0 - I_{a0}^2 R_a\); Motor \(\eta_m = \dfrac{V I_L - (W_c + I_a^2 R_a)}{V I_L}\); Gen \(\eta_g = \dfrac{V I_L}{V I_L + W_c + I_a^2 R_a}\).
  - *Retardation:* \(P_s = \dfrac{4\pi^2}{3600}\,J\,N\,\dfrac{dN}{dt} \approx 0.01097\,J\,N\,\dfrac{\Delta N}{\Delta t}\) (with \(N\) in rpm).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 155" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="340" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8b5cf6">Retardation (Running-Down) Curves: No-Load vs With Electrical Load R_L</text><line x1="66" y1="132" x2="610" y2="132" stroke="currentColor" stroke-width="1.3"/><line x1="66" y1="132" x2="66" y2="30" stroke="currentColor" stroke-width="1.3"/><path d="M66,42 Q260,72 560,126" fill="none" stroke="#10b981" stroke-width="2.1"/><path d="M66,42 Q190,82 320,128" fill="none" stroke="#ef4444" stroke-width="2.1"/><line x1="66" y1="68" x2="290" y2="68" stroke="currentColor" stroke-dasharray="3,2" opacity="0.5"/><text x="410" y="88" font-size="9" fill="#10b981" font-weight="600">No extra load (t₁ slower)</text><text x="220" y="112" font-size="9" fill="#ef4444" font-weight="600">With V²/R_L load (t₂ faster)</text><text x="74" y="42" font-size="9" fill="currentColor">N (rpm)</text><text x="606" y="146" text-anchor="end" font-size="9" fill="currentColor">Time t (s)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E5.1: Speed-decay curves with and without known resistive load yield \(W_s = P_e \cdot \frac{t_2}{t_1 - t_2}\) without needing \(J\).</figcaption></figure>

- **Sample Calculation (Swinburne's, 220 V, \(I_0=2.5\text{ A}, I_f=0.8\text{ A}, R_a=1.0\,\Omega\)):** \(I_{a0}=1.7\text{ A}\), \(W_c = 220(2.5) - (1.7)^2(1) = 547.1\text{ W}\). At \(I_L=15\text{ A}\) motoring: \(I_a=14.2\text{ A}, P_{cu}=201.6\text{ W}\), \(\eta_m = (3300 - 748.7)/3300 = \mathbf{77.3\%}\).
- **Viva Q&A:** *Q: Why can't Swinburne's test be applied to a DC series motor?* **A:** It is a no-load test; a DC series motor races destructively without load.

---

### Experiment 6 — Brake Test on DC Shunt and Compound Motors

- **Aim:** To load a DC shunt / compound motor directly using a mechanical belt/rope brake pulley and determine \(\eta\), torque, and speed characteristics.
- **Equations:** \(T = (S_1 - S_2)\times 9.81 \times r_{\text{eff}}\) (N·m); \(P_{\text{out}} = \dfrac{2\pi N T}{60}\); \(\eta = \dfrac{P_{\text{out}}}{V I_L}\times 100\%\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 155" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="155" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">Belt-Brake Drum Setup</text><circle cx="155" cy="94" r="36" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2"/><circle cx="155" cy="94" r="6" fill="currentColor"/><line x1="119" y1="94" x2="119" y2="38" stroke="#ef4444" stroke-width="2"/><line x1="191" y1="94" x2="191" y2="38" stroke="#10b981" stroke-width="2"/><rect x="108" y="28" width="22" height="16" fill="none" stroke="#ef4444"/><text x="100" y="40" text-anchor="end" font-size="9" fill="#ef4444">S₁</text><rect x="180" y="28" width="22" height="16" fill="none" stroke="#10b981"/><text x="210" y="40" font-size="9" fill="#10b981">S₂</text><text x="155" y="144" text-anchor="middle" font-size="8.5" fill="currentColor">r_eff = r_drum + t_belt/2 (water cooled)</text><line x1="334" y1="12" x2="334" y2="148" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="510" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">Motor Efficiency &amp; Speed vs P_out</text><line x1="372" y1="132" x2="646" y2="132" stroke="currentColor" stroke-width="1.3"/><line x1="372" y1="132" x2="372" y2="30" stroke="currentColor" stroke-width="1.3"/><path d="M372,132 Q460,40 536,44 Q590,48 626,82" fill="none" stroke="#10b981" stroke-width="2.1"/><path d="M372,56 L626,74" fill="none" stroke="#3b82f6" stroke-width="1.8"/><text x="530" y="38" font-size="8.5" fill="#10b981" font-weight="600">η (%) peaks at FL</text><text x="540" y="64" font-size="8.5" fill="#3b82f6">Speed N (shunt)</text><text x="642" y="146" text-anchor="end" font-size="8.5" fill="currentColor">P_out (W)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E6.1: Mechanical brake pulley balance (left) and measured efficiency/speed curves vs shaft output (right).</figcaption></figure>

- **Sample Observation (\(r_{\text{eff}}=0.15\text{ m}, V=220\text{ V}\)):** \(S_1=12\text{ kg}, S_2=2\text{ kg}, N=1450\text{ rpm}, I_L=12.8\text{ A}\): \(T=10(9.81)(0.15)=14.72\text{ N·m}\), \(P_{\text{out}}=2235\text{ W}\), \(P_{\text{in}}=2816\text{ W}\), \(\eta = \mathbf{79.4\%}\).
- **Viva Q&A:** *Q: Why is a brake test restricted to small machines?* **A:** The entire shaft output is wasted as heat on the drum, requiring impractical water-cooling for large motors.

---

### Experiment 7 — Hopkinson's Test (Back-to-Back Regenerative Test)

- **Aim:** To test two identical coupled DC shunt machines under full-load conditions while drawing **only total losses** from the supply, determining motor and generator efficiencies.
- **Equations:** \(P_{\text{in,total}} = V I_1\); assuming equal stray loss \(W_s = \frac{1}{2}\big[V I_1 - I_{a1}^2 R_a - I_{a2}^2 R_a - V(I_{f1}+I_{f2})\big]\).
  $$\eta_g = \frac{V I_2}{V I_2 + W_s + I_{a2}^2 R_a + V I_{f2}}, \qquad \eta_m = \frac{V I_1 + V I_2 - (W_s + I_{a1}^2 R_a + V I_{f1})}{V(I_1 + I_2)}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 140" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="340" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">Hopkinson's Regenerative Back-to-Back Test (Identical Shunt Pair)</text><rect x="26" y="48" width="90" height="44" rx="5" fill="rgba(239,68,68,0.1)" stroke="#ef4444"/><text x="71" y="68" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">DC Supply</text><text x="71" y="82" text-anchor="middle" font-size="8.5" fill="currentColor">V, I₁ (losses)</text><line x1="116" y1="70" x2="210" y2="70" stroke="#ef4444" stroke-width="1.7"/><polygon points="208,66 216,70 208,74" fill="#ef4444"/><circle cx="266" cy="70" r="36" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2"/><text x="266" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b82f6">M</text><text x="266" y="82" text-anchor="middle" font-size="8" fill="currentColor">Motor</text><line x1="302" y1="70" x2="386" y2="70" stroke="currentColor" stroke-width="4"/><text x="344" y="60" text-anchor="middle" font-size="8.5" fill="currentColor">Mech. Shaft</text><circle cx="422" cy="70" r="36" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/><text x="422" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">G</text><text x="422" y="82" text-anchor="middle" font-size="8" fill="currentColor">Generator</text><polyline points="422,106 422,126 266,126 266,112" fill="none" stroke="#10b981" stroke-width="1.7"/><polygon points="262,114 266,107 270,114" fill="#10b981"/><text x="344" y="121" text-anchor="middle" font-size="8.5" fill="#10b981" font-weight="600">Circulating Full-Load I₂</text><text x="562" y="66" text-anchor="middle" font-size="9" fill="#f59e0b" font-weight="600">Synchronize G to bus:</text><text x="562" y="80" text-anchor="middle" font-size="8.5" fill="currentColor">Same V &amp; polarity before</text><text x="562" y="92" text-anchor="middle" font-size="8.5" fill="currentColor">closing paralleling switch S</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E7.1: Regenerative loop where generator feeds motor while supply provides only total losses.</figcaption></figure>

- **Sample Observation (\(V=220\text{ V}, R_a=1.0\,\Omega\)):** \(I_1=6.2\text{ A}, I_2=14.0\text{ A}, I_{f1}=0.8\text{ A}, I_{f2}=0.9\text{ A}\): \(W_s = \frac{1}{2}[1364 - 376.4 - 222.0 - 374] = 195.8\text{ W}\). \(\eta_g = \mathbf{86.8\%}\), \(\eta_m = \mathbf{85.7\%}\).
- **Viva Q&A:** *Q: How do you check correct polarity before paralleling the generator onto the bus?* **A:** Connect a high-range DC voltmeter across the open paralleling switch; adjust \(I_{f2}\) until the voltmeter reads **zero**.

---

### Experiment 8 — Separation of Losses in a DC Machine

- **Aim:** To separate constant no-load losses into **iron (hysteresis + eddy current)** losses and **friction & windage (mechanical)** losses by running the motor at constant flux across multiple speeds.
- **Equation:** At constant \(I_f\) (\(\Phi=\text{const}\)): \(W_c = W_m + W_i = (A + B)N + C N^2 \implies \dfrac{W_c}{N} = (A + B) + C\,N\) (a straight line!).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 150" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="340" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f59e0b">Separation of Mechanical &amp; Iron Losses: Plot of W_c/N vs Speed N</text><line x1="70" y1="126" x2="606" y2="126" stroke="currentColor" stroke-width="1.3"/><line x1="70" y1="126" x2="70" y2="30" stroke="currentColor" stroke-width="1.3"/><line x1="70" y1="90" x2="540" y2="42" stroke="#f59e0b" stroke-width="2.2"/><line x1="70" y1="90" x2="540" y2="90" stroke="#10b981" stroke-dasharray="4,3" stroke-width="1.4"/><text x="78" y="84" font-size="8.5" fill="#10b981" font-weight="700">Intercept = A + B (Friction + Hysteresis)/N</text><text x="415" y="48" font-size="8.5" fill="#f59e0b" font-weight="700">Slope C (Eddy coeff.)</text><text x="598" y="140" text-anchor="end" font-size="9" fill="currentColor">Speed N (rpm)</text><text x="78" y="38" font-size="9" fill="currentColor">W_c / N</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E8.1: Linear plot of \(W_c/N\) vs \(N\) at fixed field current isolates eddy-current loss (\(CN^2\)) from linear losses (\((A+B)N\)).</figcaption></figure>

- **Procedure:** Keep \(I_f\) fixed at rated value. Vary armature voltage \(V_a\) (using separate DC source) to run at 5–6 speeds (e.g., 600–1600 rpm). Measure \(V_a, I_a, N\). Repeat at a second fixed \(I_f\) to separate \(A\) (mechanical, independent of \(\Phi\)) from \(B\) (hysteresis, \(\propto B_m^{1.6}\)).
- **Sample Output (1500 rpm):** Mechanical = 140 W, Hysteresis = 165 W, Eddy current = 95 W, Armature copper = \(I_a^2 R_a\).
- **Viva Q&A:** *Q: Why must field current \(I_f\) stay strictly constant while varying \(V_a\)?* **A:** So flux density \(B_m\) remains fixed, ensuring hysteresis and eddy coefficients remain constant across speeds.

---

### Experiment 9 — Field's Test on DC Series Machines

- **Aim:** To determine the efficiency of a pair of identical mechanically coupled DC series machines under full-load conditions without wasting power on a mechanical brake (one runs as motor, the other as separately excited generator feeding a variable resistive load \(R_L\)).
- **Equations:** Stray loss per machine \(W_s = \frac{1}{2}\big[V_1 I_1 - V_2 I_2 - (I_1^2 + I_2^2)(R_a + R_{se})\big]\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><rect x="26" y="38" width="90" height="44" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/><text x="71" y="64" text-anchor="middle" font-size="9" fill="currentColor">Supply V₁, I₁</text><line x1="116" y1="60" x2="180" y2="60" stroke="currentColor" stroke-width="1.5"/><circle cx="220" cy="60" r="34" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2"/><text x="220" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#3b82f6">M (ser)</text><line x1="254" y1="60" x2="346" y2="60" stroke="currentColor" stroke-width="4"/><text x="300" y="50" text-anchor="middle" font-size="8.5" fill="currentColor">Coupled Shaft</text><circle cx="380" cy="60" r="34" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/><text x="380" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#10b981">G (ser)</text><line x1="414" y1="60" x2="500" y2="60" stroke="#f59e0b" stroke-width="1.6"/><rect x="500" y="42" width="110" height="36" rx="4" fill="rgba(245,158,11,0.12)" stroke="#f59e0b"/><text x="555" y="64" text-anchor="middle" font-size="9.5" fill="currentColor">Load R_L (V₂, I₂)</text><text x="340" y="110" text-anchor="middle" font-size="8.5" fill="#8b5cf6">Generator series field is excited by Motor current I₁ (ensures equal flux in both machines)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E9.1: Field's test setup for identical DC series machines sharing identical field current \(I_1\).</figcaption></figure>

- **Sample Result (220 V, \(R_a+R_{se}=2.2\,\Omega\)):** At \(I_1=10\text{ A}, V_2=164\text{ V}, I_2=9.2\text{ A}\): \(W_s = \frac{1}{2}[2200 - 1509 - 406.2] = 142.4\text{ W}\), \(\eta_m = \mathbf{83.5\%}\).
- **Viva Q&A:** *Q: Why is the generator output NOT fed back into the supply as in Hopkinson's test?* **A:** Because series generators exhibit unstable load sharing and opposite polarity changes during load variation; hence Field's test uses a resistive load.

---

### Experiment 10 — Polarity & Transformation Ratio Tests of Single-Phase Transformer

- **Aim:** To verify **additive** vs **subtractive** polarity and determine the voltage transformation ratio \(K = V_2 / V_1\) of a single-phase transformer.
- **Equations:** Tie one HV terminal to one LV terminal (`A1–a1`), energize HV at reduced voltage \(V_1\), measure \(V_3\) across `A2–a2`: if \(V_3 = V_1 - V_2\) → **Subtractive**; if \(V_3 = V_1 + V_2\) → **Additive**.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="160" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">Polarity Test Link (A1–a1)</text><line x1="120" y1="36" x2="210" y2="36" stroke="#ef4444" stroke-width="1.8"/><text x="165" y="30" text-anchor="middle" font-size="8.5" fill="#ef4444">Jumper link</text><rect x="96" y="42" width="24" height="52" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/><text x="72" y="72" text-anchor="end" font-size="9" fill="currentColor">HV (V₁)</text><line x1="160" y1="42" x2="160" y2="94" stroke="currentColor" stroke-width="2.5"/><rect x="210" y="42" width="24" height="52" fill="rgba(16,185,129,0.12)" stroke="#10b981"/><text x="242" y="72" font-size="9" fill="currentColor">LV (V₂)</text><line x1="120" y1="98" x2="152" y2="98" stroke="currentColor" stroke-width="1.4"/><line x1="178" y1="98" x2="210" y2="98" stroke="currentColor" stroke-width="1.4"/><circle cx="165" cy="98" r="13" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.5"/><text x="165" y="102" text-anchor="middle" font-size="9" font-weight="700" fill="#f59e0b">V₃</text><text x="465" y="54" text-anchor="middle" font-size="10" fill="#10b981" font-weight="700">V₃ &lt; V₁ (V₁ − V₂) ⇒ Subtractive</text><text x="465" y="76" text-anchor="middle" font-size="10" fill="#ef4444" font-weight="700">V₃ &gt; V₁ (V₁ + V₂) ⇒ Additive</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E10.1: Single-phase transformer polarity test schematic showing common link and voltmeter \(V_3\).</figcaption></figure>

- **Sample Observation (230/115 V, 2 kVA):** \(V_1 = 100\text{ V}, V_2 = 50.1\text{ V}, V_3 = 49.9\text{ V} \implies V_3 \approx V_1 - V_2\) → **Subtractive polarity**, \(K = 0.501\).
- **Viva Q&A:** *Q: Why is polarity verification essential before parallel operation?* **A:** Connecting two transformers with opposing polarities produces a dead short-circuit across the secondaries.

---

### Experiment 11 — OC and SC Tests on Single-Phase Transformer

- **Aim:** To conduct Open-Circuit (on LV side at rated \(V\)) and Short-Circuit (on HV side at rated \(I\)) tests, derive equivalent circuit parameters (\(R_0, X_0, R_{01}, X_{01}\)), predict \(\eta\) and voltage regulation at UPF, 0.8 lag, 0.8 lead, and verify by direct loading.
- **Equations:**
  $$R_0 = \frac{V_0}{I_w},\quad X_0 = \frac{V_0}{I_\mu};\qquad Z_{01} = \frac{V_{sc}}{I_{sc}},\quad R_{01} = \frac{W_{sc}}{I_{sc}^2},\quad X_{01} = \sqrt{Z_{01}^2 - R_{01}^2}$$
  $$\text{\% Reg} = \frac{I_1(R_{01}\cos\phi \pm X_{01}\sin\phi)}{V_1}\times 100\%,\qquad \eta = \frac{x S \cos\phi}{x S \cos\phi + W_0 + x^2 W_{sc}}\times 100\%$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 145" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="340" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">Approximate Equivalent Circuit Referred to Primary (from OC &amp; SC Tests)</text><line x1="70" y1="50" x2="260" y2="50" stroke="currentColor" stroke-width="1.5"/><line x1="70" y1="122" x2="600" y2="122" stroke="currentColor" stroke-width="1.5"/><text x="58" y="90" text-anchor="end" font-size="10" fill="currentColor">V₁</text><line x1="150" y1="50" x2="150" y2="70" stroke="currentColor" stroke-width="1.4"/><rect x="142" y="70" width="16" height="32" fill="none" stroke="#ef4444"/><text x="122" y="90" text-anchor="end" font-size="9" fill="#ef4444">R₀</text><line x1="150" y1="102" x2="150" y2="122" stroke="currentColor" stroke-width="1.4"/><line x1="210" y1="50" x2="210" y2="70" stroke="currentColor" stroke-width="1.4"/><path d="M210,70 C222,74 222,82 210,84 C222,88 222,96 210,98 C222,100 222,106 210,108" fill="none" stroke="#8b5cf6" stroke-width="1.6"/><text x="234" y="90" font-size="9" fill="#8b5cf6">X₀</text><line x1="210" y1="108" x2="210" y2="122" stroke="currentColor" stroke-width="1.4"/><rect x="260" y="42" width="60" height="16" fill="none" stroke="#10b981" stroke-width="1.5"/><text x="290" y="36" text-anchor="middle" font-size="9" fill="#10b981">R₀₁</text><line x1="320" y1="50" x2="364" y2="50" stroke="currentColor" stroke-width="1.5"/><path d="M364,50 C368,36 378,36 382,50 C386,36 396,36 400,50 C404,36 414,36 418,50" fill="none" stroke="#f59e0b" stroke-width="1.6"/><text x="391" y="34" text-anchor="middle" font-size="9" fill="#f59e0b">X₀₁</text><line x1="418" y1="50" x2="540" y2="50" stroke="currentColor" stroke-width="1.5"/><rect x="532" y="68" width="16" height="36" fill="none" stroke="#3b82f6" stroke-width="1.5"/><line x1="540" y1="50" x2="540" y2="68" stroke="currentColor" stroke-width="1.4"/><line x1="540" y1="104" x2="540" y2="122" stroke="currentColor" stroke-width="1.4"/><text x="560" y="90" font-size="9.5" fill="#3b82f6">Z_L'</text><text x="180" y="138" text-anchor="middle" font-size="8.5" fill="#ef4444">Shunt branch (OC test)</text><text x="340" y="138" text-anchor="middle" font-size="8.5" fill="#10b981">Series impedance (SC test)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E11.1: Approximate transformer equivalent circuit obtained from OC and SC tests.</figcaption></figure>

- **Sample Observation (2 kVA, 230/115 V, 50 Hz):** OC (LV): \(V_0=115\text{ V}, I_0=0.45\text{ A}, W_0=28\text{ W}\). SC (HV): \(V_{sc}=18\text{ V}, I_{sc}=8.7\text{ A}, W_{sc}=62\text{ W}\).
  - Full-load \(\eta\) (UPF) = \(2000 / (2000 + 28 + 62) = \mathbf{95.7\%}\); Reg (0.8 lag) = **5.45%**.
- **Viva Q&A:** *Q: Why is the OC test performed on the LV side with an LPF wattmeter?* **A:** Rated voltage is lower/safer on LV, current is higher for easier reading, and no-load power factor is very low (~0.15–0.25), needing a low-power-factor wattmeter.

---

### Experiment 12 — Sumpner's (Back-to-Back) Test on Single-Phase Transformers

- **Aim:** To conduct a full-load heat-run test on two identical single-phase transformers without wasting full-load power, measuring iron loss (\(W_1\)) and full-load copper loss (\(W_2\)) simultaneously.
- **Equations:** Core loss per transformer \(= W_1 / 2\); FL copper loss per transformer \(= W_2 / 2\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="320" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">Sumpner's Test: Primaries in Parallel (W₁) &amp; Secondaries in Opposition (W₂)</text><rect x="64" y="42" width="132" height="44" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/><text x="130" y="68" text-anchor="middle" font-size="9.5" fill="currentColor">T1 &amp; T2 Primaries ∥</text><text x="130" y="102" text-anchor="middle" font-size="8.5" fill="#3b82f6">Rated V₁ → W₁ = 2·P_i</text><line x1="196" y1="64" x2="294" y2="64" stroke="currentColor" stroke-width="1.6"/><rect x="294" y="42" width="150" height="44" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981"/><text x="369" y="68" text-anchor="middle" font-size="9.5" fill="currentColor">Secondaries in Opposition</text><text x="369" y="102" text-anchor="middle" font-size="8.5" fill="#10b981">Check V_net = 0 first!</text><line x1="444" y1="64" x2="482" y2="64" stroke="#f59e0b" stroke-width="1.6"/><rect x="482" y="42" width="128" height="44" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b"/><text x="546" y="68" text-anchor="middle" font-size="9.5" fill="currentColor">Inject V_sc → I_FL</text><text x="546" y="102" text-anchor="middle" font-size="8.5" fill="#f59e0b">W₂ = 2·P_cu(FL)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E12.1: Dual-source arrangement separating core loss \(W_1\) from circulating copper loss \(W_2\).</figcaption></figure>

- **Sample Observation:** \(W_1 = 56\text{ W} \Rightarrow P_i = 28\text{ W/tx}\); \(W_2 = 124\text{ W} \Rightarrow P_{cu} = 62\text{ W/tx}\); FL \(\eta\) (UPF) = **95.7%**.
- **Viva Q&A:** *Q: Why confirm zero net voltage across the open secondary terminals before inserting the series injection transformer?* **A:** If connected in additive instead of subtractive opposition, double voltage drives destructive circulating current.

---

### Experiment 13 — OC and SC Tests on Three-Phase Transformers

- **Aim:** To perform OC and SC tests on a three-phase transformer (e.g., Y–Δ or Δ–Y) and compute per-phase equivalent parameters, efficiency, and regulation.
- **Equations:** \(P_{\text{phase}} = P_{3\phi}/3\); for Star: \(V_{ph} = V_L/\sqrt{3},\; I_{ph}=I_L\); for Delta: \(V_{ph}=V_L,\; I_{ph}=I_L/\sqrt{3}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="160" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">3-Phase Two-Wattmeter Hookup</text><text x="26" y="46" font-size="9" fill="#ef4444">R</text><text x="26" y="68" font-size="9" fill="#f59e0b">Y</text><text x="26" y="90" font-size="9" fill="#3b82f6">B</text><line x1="40" y1="42" x2="176" y2="42" stroke="#ef4444" stroke-width="1.5"/><line x1="40" y1="64" x2="176" y2="64" stroke="#f59e0b" stroke-width="1.5"/><line x1="40" y1="86" x2="176" y2="86" stroke="#3b82f6" stroke-width="1.5"/><rect x="86" y="34" width="44" height="16" fill="rgba(16,185,129,0.12)" stroke="#10b981"/><text x="108" y="46" text-anchor="middle" font-size="8.5" fill="#10b981">W₁</text><rect x="86" y="78" width="44" height="16" fill="rgba(16,185,129,0.12)" stroke="#10b981"/><text x="108" y="90" text-anchor="middle" font-size="8.5" fill="#10b981">W₂</text><rect x="176" y="32" width="84" height="64" rx="5" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6"/><text x="218" y="68" text-anchor="middle" font-size="9.5" fill="currentColor">3φ Tx (Δ/Y)</text><text x="465" y="54" text-anchor="middle" font-size="9.5" fill="#10b981" font-weight="700">Total Power P = W₁ + W₂</text><text x="465" y="74" text-anchor="middle" font-size="9" fill="currentColor">Note: OC test often gives W₂ &lt; 0</text><text x="465" y="88" text-anchor="middle" font-size="8.5" fill="#ef4444">(pf &lt; 0.5 → reverse CC/PC leads)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E13.1: Two-wattmeter measurement for 3-phase OC/SC testing.</figcaption></figure>

- **Sample Observation (5 kVA, 400/200 V, Δ–Y):** OC (LV): \(V_0=200\text{ V}, I_0=1.2\text{ A}, W_1+W_2 = 115\text{ W}\). SC (HV): \(V_{sc}=26\text{ V}, I_{sc}=7.2\text{ A}, W_1+W_2 = 165\text{ W}\). Full-load \(\eta\) (0.8 lag) = \(4000 / (4000 + 115 + 165) = \mathbf{93.5\%}\).
- **Viva Q&A:** *Q: Why is one wattmeter negative during the 3-phase OC test?* **A:** Because no-load power factor is well below 0.5 (\(\phi > 60^\circ\)), making \(\cos(30^\circ+\phi) < 0\).

---

### Experiment 14 — Scott Connection (3-Phase to 2-Phase Transformation)

- **Aim:** To construct a Scott (T–T) connection using main and teaser single-phase transformers, verify quadrature (\(90^\circ\)) 2-phase secondary voltages, and compare predicted vs measured primary currents under balanced and unbalanced loads.
- **Equations:** Teaser tap \(= 0.866\,N_1\); balanced primary \(I_A = I_B = I_C = K I_2\); unbalanced \(I_A = \frac{K I_T}{0.866}\), \(\;I_B, I_C = \sqrt{(0.5 I_A)^2 + (K I_M)^2}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 140" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="165" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">Scott (T–T) Primary Connection</text><line x1="80" y1="100" x2="250" y2="100" stroke="#3b82f6" stroke-width="2.2"/><text x="64" y="104" text-anchor="end" font-size="9" fill="#3b82f6">B</text><text x="258" y="104" font-size="9" fill="#3b82f6">C</text><line x1="165" y1="100" x2="165" y2="38" stroke="#10b981" stroke-width="2.2"/><circle cx="165" cy="100" r="3.5" fill="#f59e0b"/><text x="165" y="116" text-anchor="middle" font-size="8.5" fill="#f59e0b">Center Tap D (50%)</text><text x="165" y="32" text-anchor="middle" font-size="9" fill="#10b981">A (86.6% tap)</text><text x="215" y="70" font-size="8.5" fill="#10b981">Teaser</text><text x="112" y="92" font-size="8.5" fill="#3b82f6">Main</text><line x1="334" y1="12" x2="334" y2="132" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="510" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">90° Quadrature Secondary Phasors</text><line x1="440" y1="106" x2="574" y2="106" stroke="#3b82f6" stroke-width="2.2"/><polygon points="572,102 580,106 572,110" fill="#3b82f6"/><line x1="440" y1="106" x2="440" y2="38" stroke="#10b981" stroke-width="2.2"/><polygon points="436,40 440,32 444,40" fill="#10b981"/><text x="525" y="122" font-size="9" fill="#3b82f6">V_2M (Main)</text><text x="450" y="48" font-size="9" fill="#10b981">V_2T (Teaser)</text><rect x="440" y="94" width="12" height="12" fill="none" stroke="currentColor"/><text x="466" y="90" font-size="9" fill="currentColor">90°</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E14.1: Scott primary T-connection (left) yielding equal quadrature 2-phase secondary voltages (right).</figcaption></figure>

- **Sample Verification (Balanced \(I_M=I_T=4.0\text{ A}, K=0.5\)):** \(V_{2M} = V_{2T} = 115\text{ V}\), \(I_A=I_B=I_C = 2.0\text{ A}\) (measured: 2.04, 1.98, 2.01 A). Check vector sum: \(\sqrt{V_{2M}^2 + V_{2T}^2} = 162.6\text{ V}\) (measured 162 V \(\implies 90^\circ\) confirmed).
- **Viva Q&A:** *Q: Why is the teaser tapped at \(\sqrt{3}/2 = 0.866\)?* **A:** The altitude of an equilateral line-voltage triangle equals \(\frac{\sqrt{3}}{2} V_L\), so tapping at 86.6% yields equal volts-per-turn and equal secondary voltages \(V_{2T} = V_{2M}\).

---

### Experiment 15 — Parallel Operation & Load Sharing of Dissimilar Transformers

- **Aim:** To parallel two single-phase transformers of equal voltage ratio but unequal impedances (\(Z_A \neq Z_B\)) and verify complex load-sharing equations.
- **Equations:** \(\mathbf{S}_A = \mathbf{S}_L \dfrac{\mathbf{Z}_B}{\mathbf{Z}_A + \mathbf{Z}_B}, \qquad \mathbf{S}_B = \mathbf{S}_L \dfrac{\mathbf{Z}_A}{\mathbf{Z}_A + \mathbf{Z}_B}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><rect x="64" y="24" width="130" height="32" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/><text x="129" y="44" text-anchor="middle" font-size="9.5" fill="currentColor">Tx A (Z_A, I_A)</text><rect x="64" y="68" width="130" height="32" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981"/><text x="129" y="88" text-anchor="middle" font-size="9.5" fill="currentColor">Tx B (Z_B, I_B)</text><line x1="194" y1="40" x2="290" y2="62" stroke="#3b82f6" stroke-width="1.6"/><line x1="194" y1="84" x2="290" y2="62" stroke="#10b981" stroke-width="1.6"/><rect x="290" y="44" width="108" height="36" rx="4" fill="rgba(245,158,11,0.12)" stroke="#f59e0b"/><text x="344" y="66" text-anchor="middle" font-size="9.5" fill="currentColor">Load (I_L)</text><text x="515" y="54" text-anchor="middle" font-size="9.5" fill="#3b82f6" font-weight="600">Lower Z carries MORE load!</text><text x="515" y="72" text-anchor="middle" font-size="8.5" fill="currentColor">Check polarity &amp; equal ratio</text><text x="515" y="86" text-anchor="middle" font-size="8.5" fill="currentColor">before closing bus tie</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E15.1: Parallel load-sharing bus arrangement showing inverse-impedance current division.</figcaption></figure>

- **Sample Verification (Total \(I_L=10\text{ A}\), \(Z_A=1.2\,\Omega, Z_B=1.8\,\Omega\)):** Theoretical \(I_A = 6.0\text{ A}, I_B = 4.0\text{ A}\); measured \(I_A = 5.95\text{ A}, I_B = 4.10\text{ A}\) (slight phase angle difference accounts for \(I_A+I_B > I_L\)).
- **Viva Q&A:** *Q: What happens if \(X/R\) ratios differ?* **A:** The two transformers operate at different power factors even though the load power factor is fixed.

---

### Experiment 16 — Separation of Core Losses into Hysteresis & Eddy Current Losses

- **Aim:** To separate total core loss \(P_i\) of a single-phase transformer into **hysteresis loss** (\(P_h\)) and **eddy current loss** (\(P_e\)) by keeping flux density \(B_m\) constant (\(V/f = \text{const}\)) across variable frequencies.
- **Equation:** \(P_i = P_h + P_e = A f + B f^2 \implies \dfrac{P_i}{f} = A + B\,f\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 150" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="340" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">Core Loss Separation Plot: P_i / f vs Frequency f (Constant V/f)</text><line x1="70" y1="126" x2="606" y2="126" stroke="currentColor" stroke-width="1.3"/><line x1="70" y1="126" x2="70" y2="30" stroke="currentColor" stroke-width="1.3"/><line x1="70" y1="92" x2="540" y2="40" stroke="#10b981" stroke-width="2.2"/><line x1="70" y1="92" x2="540" y2="92" stroke="#3b82f6" stroke-dasharray="4,3" stroke-width="1.4"/><circle cx="70" cy="92" r="3.5" fill="#3b82f6"/><text x="78" y="86" font-size="8.5" fill="#3b82f6" font-weight="700">y-intercept = A (P_h / f)</text><text x="415" y="45" font-size="8.5" fill="#10b981" font-weight="700">Slope = B (P_e / f²)</text><text x="598" y="140" text-anchor="end" font-size="9" fill="currentColor">Frequency f (Hz)</text><text x="78" y="38" font-size="9" fill="currentColor">P_i / f (W/Hz)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E16.1: Straight-line separation graph obtained by maintaining constant \(V/f\) ratio (constant peak flux density \(B_m\)).</figcaption></figure>

- **Sample Observation (\(V/f = 4.6\text{ V/Hz}\)):**

| \(f\) (Hz) | 30 | 40 | 50 | 60 |
|---|:---:|:---:|:---:|:---:|
| \(V\) (V) | 138 | 184 | 230 | 276 |
| \(P_i\) (W) | 14.4 | 20.8 | 28.0 | 36.0 |
| \(P_i/f\) (W/Hz) | 0.480 | 0.520 | 0.560 | 0.600 |

  From slope/intercept: \(A = 0.36\text{ W/Hz}\), \(B = 0.004\text{ W/Hz}^2\). At **50 Hz**: \(P_h = 0.36(50) = \mathbf{18.0\text{ W}}\), \(P_e = 0.004(2500) = \mathbf{10.0\text{ W}}\).
- **Viva Q&A:** *Q: Why keep \(V/f\) constant during this test?* **A:** Because \(E = 4.44 f N \Phi_m \implies \Phi_m \propto V/f\); keeping \(V/f\) constant locks \(B_m\) so \(A\) and \(B\) remain true constants.
