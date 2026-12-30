---
title: "EE 010 702 — Synchronous Machines"
linkTitle: "Synchronous Machines"
weight: 20
description: "MGU B.Tech EE (2010 Scheme) · Semester 7 · EE 010 702 — Synchronous Machines (4 credits)."
tags: ["B.Tech EE", "Semester 7", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 702`
- **Semester:** Semester 7
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 68–69)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

To impart knowledge on
- Construction and performance of salient and non – salient type synchronous generators.
- Principle of operation and performance of synchronous motors.

---

### Module 1 — (12 hours)

Synchronous Machines: Types – selection of alternators – constructional features of cylindrical
and salient pole machines.
Armature windings: different types – phase grouping – single and double layer, integral and
fractional slot winding – emf equation – distribution factor – coil span factor – tooth harmonic
ripples – skewed slots – harmonics, elimination of harmonics – revolving magnetic field.

#### 1.1 Construction & Selection of Alternators
Synchronous machines operate at strictly constant synchronous speed \(N_s = \frac{120 f}{P}\). Putting the **stationary armature** on the stator and **rotating DC field** on the rotor allows high-voltage insulation without sliding contacts, easy cooling, and lower slip-ring power.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Cylindrical Rotor -->
  <text x="170" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Cylindrical (Non-Salient) Rotor</text>
  <circle cx="170" cy="112" r="76" fill="none" stroke="currentColor" stroke-width="2.5"/>
  <circle cx="170" cy="112" r="62" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5"/>
  <circle cx="170" cy="112" r="52" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2"/>
  <text x="170" y="75" font-size="11" fill="#ef4444" font-weight="700" text-anchor="middle">N</text>
  <text x="170" y="156" font-size="11" fill="#10b981" font-weight="700" text-anchor="middle">S</text>
  <!-- Field winding slots -->
  <circle cx="127" cy="95" r="3.5" fill="#f59e0b"/><circle cx="127" cy="129" r="3.5" fill="#f59e0b"/>
  <circle cx="213" cy="95" r="3.5" fill="#f59e0b"/><circle cx="213" cy="129" r="3.5" fill="#f59e0b"/>
  <text x="170" y="116" font-size="9.5" fill="currentColor" text-anchor="middle">Uniform Air Gap</text>
  <text x="170" y="206" font-size="10.5" fill="currentColor" text-anchor="middle">P = 2 or 4, High Speed (1500/3000 rpm), X<tspan dy="2" font-size="8">d</tspan> &#8776; X<tspan dy="2" font-size="8">q</tspan></text>

  <!-- Salient Pole Rotor -->
  <text x="510" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Salient-Pole Rotor (4-Pole)</text>
  <circle cx="510" cy="112" r="76" fill="none" stroke="currentColor" stroke-width="2.5"/>
  <circle cx="510" cy="112" r="62" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5"/>
  <!-- 4 projected poles -->
  <rect x="492" y="54" width="36" height="28" rx="4" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="1.8"/>
  <rect x="492" y="142" width="36" height="28" rx="4" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="1.8"/>
  <rect x="452" y="94" width="28" height="36" rx="4" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.8"/>
  <rect x="540" y="94" width="28" height="36" rx="4" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.8"/>
  <circle cx="510" cy="112" r="30" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="510" y="72" font-size="11" fill="#ef4444" font-weight="700" text-anchor="middle">N</text>
  <text x="510" y="160" font-size="11" fill="#ef4444" font-weight="700" text-anchor="middle">N</text>
  <text x="466" y="116" font-size="11" fill="#10b981" font-weight="700" text-anchor="middle">S</text>
  <text x="554" y="116" font-size="11" fill="#10b981" font-weight="700" text-anchor="middle">S</text>
  <text x="510" y="116" font-size="9" fill="currentColor" text-anchor="middle">d/q axes</text>
  <text x="510" y="206" font-size="10.5" fill="currentColor" text-anchor="middle">Large P, Hydro/Diesel, Non-uniform gap, X<tspan dy="2" font-size="8">d</tspan> &gt; X<tspan dy="2" font-size="8">q</tspan></text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1: Cross-sectional comparison of cylindrical rotor (turbo-alternator) and salient-pole rotor (hydro-alternator).</figcaption></figure>

#### 1.2 Armature Windings, EMF Equation & Harmonics
- **Single-layer vs Double-layer:** Double-layer windings allow short-pitching (chording), uniform end-connections, and lower harmonics; standard for machines above a few kVA.
- **Integral vs Fractional slot:** \(q = \frac{S}{3P}\) (slots per pole per phase). Fractional \(q\) (e.g., \(q = 3\frac{1}{2}\)) breaks periodicity between slots and poles, strongly suppressing tooth harmonics.
- **Winding factors & EMF equation:**
  - **Slot angle:** \(\gamma = \frac{180^\circ}{S/P}\)
  - **Distribution (breadth) factor** (fundamental and \(n\)-th harmonic): \(K_{dn} = \frac{\sin(n q \gamma/2)}{q \sin(n\gamma/2)}\)
  - **Coil-span (pitch) factor** (short-pitched by angle \(\beta\)): \(K_{pn} = \cos\!\left(\frac{n\beta}{2}\right)\)
  - **RMS Phase EMF:**
    $$E_{\text{ph}} = 4.44\,f\,T_{\text{ph}}\,\Phi\,K_d K_p \quad (\text{V})$$
- **Elimination of Harmonics:** (1) Short-pitching by \(\beta = \frac{180^\circ}{n}\) eliminates the \(n\)-th harmonic (e.g. chording by \(1/5\)th pole pitch eliminates 5th; \(1/6\)th suppresses both 5th and 7th). (2) Star connection automatically suppresses triplen (3rd, 9th, …) harmonics in line voltages. (3) Distributed and fractional-slot windings reduce higher harmonics and tooth ripples. (4) **Skewing slots** by one slot pitch eliminates tooth/slot harmonic ripples of order \(\frac{2S}{P} \pm 1\).
- **Revolving Magnetic Field:** Balanced 3-phase currents in \(120^\circ\)-displaced coils produce a constant-amplitude sinusoidal MMF wave of peak \(\frac{3}{2} F_m\) revolving at synchronous speed \(N_s = 120f/P\).

#### Worked Problem 1.1 — Winding Factors, Induced EMF & Harmonic Suppression
**Problem:** A 3-phase, 12-pole, \(500\text{ rpm}\), star-connected alternator has \(108\) stator slots with a double-layer winding, \(4\) conductors per slot, coil span of \(7\) slots, and flux per pole \(0.045\text{ Wb}\). Calculate \(K_d\), \(K_p\), line EMF, and the 5th harmonic winding factor \(K_{w5}\).

- **Given:** \(P=12,\ N=500\text{ rpm},\ S=108\), conductors/slot \(=4\), coil span \(=7\) slots.
- **Step 1 — Frequency & Slot Parameters:**
  $$f = \frac{PN}{120} = \frac{12\times 500}{120} = 50\text{ Hz}, \qquad q = \frac{108}{3\times 12} = 3, \qquad \gamma = \frac{180^\circ}{108/12} = 20^\circ$$
  Full pitch \(= 9\) slots \(\implies\) chording \(= 2\) slots \(\implies \beta = 2\times 20^\circ = 40^\circ\).
- **Step 2 — Fundamental Factors & EMF:**
  $$K_d = \frac{\sin(3\times 20^\circ/2)}{3\sin(20^\circ/2)} = \frac{\sin 30^\circ}{3\sin 10^\circ} = 0.9598, \qquad K_p = \cos 20^\circ = 0.9397$$
  $$T_{\text{ph}} = \frac{108\times 4}{2\times 3} = 72\text{ turns}, \qquad E_{\text{ph}} = 4.44(50)(72)(0.045)(0.9598)(0.9397) = 648.73\text{ V}$$
  $$E_L = \sqrt{3}\times 648.73 = 1{,}123.63\text{ V}$$
- **Step 3 — 5th Harmonic Winding Factor:**
  $$K_{p5} = \cos(5\times 20^\circ) = -0.1736, \qquad K_{d5} = \frac{\sin 150^\circ}{3\sin 50^\circ} = 0.2176, \qquad K_{w5} = K_{p5}K_{d5} = -0.0378$$
- **Answer:** \(K_d = 0.9598,\ K_p = 0.9397,\ E_L = 1{,}123.6\text{ V},\ |K_{w5}| = 0.0378\) (5th harmonic reduced to \(<4\%\)).

---

### Module 2 — (14 hours)

Armature Reaction – Synchronous reactance – circuit model of synchronous machine.
Regulation – predetermination – emf, mmf and potier methods, saturated synchronous reactance –
Phasor diagrams – short circuit ratio – two-reaction theory – Phasor diagram – slip test –
measurement of Xd, Xq, losses and efficiency of synchronous machines.

#### 2.1 Armature Reaction & Predetermination of Voltage Regulation
- **Armature Reaction:** At **UPF**, cross-magnetizing; at **ZPF lagging**, purely **demagnetizing** (reduces \(E_f\)); at **ZPF leading**, purely **magnetizing** (boosts \(V_t\), causing negative voltage regulation).
- **Circuit Model:** \(E_f = V_t + I_a(R_a + jX_s)\), where synchronous impedance \(Z_s = R_a + jX_s\) and \(X_s = X_l + X_a\).
- **Voltage Regulation:** \(\%\text{VR} = \frac{|E_f| - |V_t|}{|V_t|}\times 100\%\) (at rated load and PF).

| Method | Data Needed | Accuracy | Why It Differs |
| :--- | :--- | :--- | :--- |
| **EMF (Synchronous Impedance)** | OCC + SCC | **Pessimistic** (too high) | Uses unsaturated \(Z_s\) (ignores field saturation) |
| **MMF (Ampere-Turn)** | OCC + SCC | **Optimistic** (too low) | Uses saturated slope as if all drop were armature reaction |
| **ZPF / Potier** | OCC + ZPF curve | **Most accurate** | Separates leakage reactance \(X_l\) from armature reaction MMF \(F_a\) |

- **Short Circuit Ratio (SCR):** \(\text{SCR} = \frac{I_{f,\text{rated } V\text{ on OCC}}}{I_{f,\text{rated } I\text{ on SCC}}} = \frac{1}{X_{s,\text{pu,sat}}}\). Higher SCR means lower \(X_s\), smaller regulation, larger air gap, higher stability margin, and greater machine cost.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr702a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker>
    <marker id="arr702b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#3b82f6"/></marker>
    <marker id="arr702r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#ef4444"/></marker>
  </defs>
  <!-- Left: Lagging PF -->
  <text x="125" y="20" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">Lagging PF (Over-excited)</text>
  <line x1="30" y1="150" x2="180" y2="150" stroke="currentColor" stroke-width="2" marker-end="url(#arr702a)"/>
  <text x="186" y="154" font-size="11" fill="currentColor">V<tspan dy="2" font-size="8">t</tspan></text>
  <line x1="30" y1="150" x2="120" y2="195" stroke="#10b981" stroke-width="2" marker-end="url(#arr702a)"/>
  <text x="124" y="204" font-size="10.5" fill="#10b981">I<tspan dy="2" font-size="8">a</tspan></text>
  <line x1="180" y1="150" x2="198" y2="159" stroke="#f59e0b" stroke-width="1.8"/>
  <line x1="198" y1="159" x2="232" y2="85" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#arr702b)"/>
  <text x="228" y="128" font-size="9.5" fill="#3b82f6">jI<tspan dy="2" font-size="7">a</tspan>X<tspan dy="2" font-size="7">s</tspan></text>
  <line x1="30" y1="150" x2="232" y2="85" stroke="#ef4444" stroke-width="2.2" marker-end="url(#arr702r)"/>
  <text x="125" y="106" font-size="11" fill="#ef4444" font-weight="600">E<tspan dy="2" font-size="8">f</tspan> &gt; V<tspan dy="2" font-size="8">t</tspan></text>
  <text x="90" y="142" font-size="9.5" fill="currentColor">&#948;</text>

  <!-- Center: UPF -->
  <text x="370" y="20" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">Unity PF (UPF)</text>
  <line x1="275" y1="165" x2="415" y2="165" stroke="currentColor" stroke-width="2" marker-end="url(#arr702a)"/>
  <text x="422" y="169" font-size="11" fill="currentColor">V<tspan dy="2" font-size="8">t</tspan></text>
  <line x1="275" y1="165" x2="365" y2="165" stroke="#10b981" stroke-width="2.4" marker-end="url(#arr702a)"/>
  <text x="320" y="182" font-size="10.5" fill="#10b981">I<tspan dy="2" font-size="8">a</tspan> (&#966;=0)</text>
  <line x1="415" y1="165" x2="432" y2="165" stroke="#f59e0b" stroke-width="2"/>
  <line x1="432" y1="165" x2="432" y2="88" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#arr702b)"/>
  <text x="440" y="128" font-size="9.5" fill="#3b82f6">jI<tspan dy="2" font-size="7">a</tspan>X<tspan dy="2" font-size="7">s</tspan></text>
  <line x1="275" y1="165" x2="432" y2="88" stroke="#ef4444" stroke-width="2.2" marker-end="url(#arr702r)"/>
  <text x="345" y="118" font-size="11" fill="#ef4444" font-weight="600">E<tspan dy="2" font-size="8">f</tspan></text>

  <!-- Right: Leading PF -->
  <text x="610" y="20" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">Leading PF (Under-excited)</text>
  <line x1="510" y1="165" x2="655" y2="165" stroke="currentColor" stroke-width="2" marker-end="url(#arr702a)"/>
  <text x="662" y="169" font-size="11" fill="currentColor">V<tspan dy="2" font-size="8">t</tspan></text>
  <line x1="510" y1="165" x2="585" y2="112" stroke="#10b981" stroke-width="2" marker-end="url(#arr702a)"/>
  <text x="580" y="102" font-size="10.5" fill="#10b981">I<tspan dy="2" font-size="8">a</tspan></text>
  <line x1="655" y1="165" x2="698" y2="128" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#arr702b)"/>
  <text x="682" y="155" font-size="9.5" fill="#3b82f6">jI<tspan dy="2" font-size="7">a</tspan>X<tspan dy="2" font-size="7">s</tspan></text>
  <line x1="510" y1="165" x2="698" y2="128" stroke="#ef4444" stroke-width="2.2" marker-end="url(#arr702r)"/>
  <text x="610" y="138" font-size="11" fill="#ef4444" font-weight="600">E<tspan dy="2" font-size="8">f</tspan></text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2: Cylindrical-rotor synchronous generator phasor diagrams at lagging, unity, and leading power factors.</figcaption></figure>

#### 2.2 Two-Reaction Theory (Blondel) & Slip Test
In salient-pole machines, reluctance along the **direct axis (d-axis)** is lower than along the **quadrature axis (q-axis)**, so \(X_d > X_q\). Decomposing \(I_a\) into \(I_d = I_a\sin\psi\) and \(I_q = I_a\cos\psi\) (with internal angle \(\psi = \delta + \phi\)):
$$\tan\psi = \frac{V_t\sin\phi + I_a X_q}{V_t\cos\phi + I_a R_a}, \qquad E_f = V_t\cos\delta + I_d X_d + I_q R_a$$
- **Slip Test:** Drive the unexcited salient-pole rotor slightly below \(N_s\) (small slip \(s\)) while applying low reduced balanced 3-phase voltage to the stator. As poles sweep past stator MMF, voltage and current beat between maxima and minima:
  $$X_d = \frac{V_{\max}}{I_{\min}}, \qquad X_q = \frac{V_{\min}}{I_{\max}}$$
- **Losses & Efficiency:** Copper losses (\(3I_a^2 R_a + I_f^2 R_f\)), core loss, friction & windage, and stray load losses. \(\eta = \frac{P_{\text{out}}}{P_{\text{out}} + \text{Losses}}\).

#### Worked Problem 2.1 — EMF Method Regulation & Two-Reaction Analysis
**Problem:** (a) A \(1000\text{ kVA},\ 6.6\text{ kV}\), 3-phase star alternator has \(R_a = 0.8\ \Omega/\text{ph}\) and \(X_s = 8.0\ \Omega/\text{ph}\). Calculate voltage regulation at full load \(0.8\text{ pf}\) lagging and \(0.8\text{ pf}\) leading. (b) A \(400\text{ V}\) star salient-pole generator delivers \(50\text{ A}\) at \(0.8\text{ pf}\) lagging with \(X_d = 4.0\ \Omega,\ X_q = 2.5\ \Omega,\ R_a \approx 0\). Find \(\delta, I_d, I_q, E_f\), and active power \(P\).

- **Part (a):** \(V_t = 6600/\sqrt{3} = 3{,}810.51\text{ V}\), \(I_a = \frac{1000\times 10^3}{\sqrt{3}\times 6600} = 87.48\text{ A}\).
  - Lagging (\(\cos\phi = 0.8,\ \sin\phi = 0.6\)):
    $$|E_f| = \sqrt{(3810.51\times 0.8 + 87.48\times 0.8)^2 + (3810.51\times 0.6 + 87.48\times 8.0)^2} = 4{,}317.56\text{ V}$$
    $$\%\text{VR}_{\text{lag}} = \frac{4317.56 - 3810.51}{3810.51}\times 100 = +13.31\%$$
  - Leading:
    $$|E_f| = \sqrt{(3810.51\times 0.8 + 87.48\times 0.8)^2 + (3810.51\times 0.6 - 87.48\times 8.0)^2} = 3{,}498.76\text{ V}$$
    $$\%\text{VR}_{\text{lead}} = \frac{3498.76 - 3810.51}{3810.51}\times 100 = -8.18\%$$
- **Part (b):** \(V_t = 400/\sqrt{3} = 230.94\text{ V},\ \phi = 36.87^\circ\).
  $$\psi = \arctan\!\left(\frac{230.94(0.6) + 50(2.5)}{230.94(0.8)}\right) = 54.97^\circ \implies \delta = 54.97^\circ - 36.87^\circ = 18.10^\circ$$
  $$I_d = 50\sin 54.97^\circ = 40.94\text{ A}, \quad I_q = 50\cos 54.97^\circ = 28.70\text{ A}$$
  $$E_f = 230.94\cos 18.10^\circ + 40.94(4.0) = 383.28\text{ V/ph}$$
  $$P = 3\!\left[\frac{V_t E_f}{X_d}\sin\delta + \frac{V_t^2}{2}\!\left(\frac{1}{X_q}-\frac{1}{X_d}\right)\sin 2\delta\right] = 27.71\text{ kW}$$
- **Answer:** (a) \(+13.31\%\) (lag), \(-8.18\%\) (lead); (b) \(\delta = 18.10^\circ,\ E_f = 383.28\text{ V/ph},\ P = 27.71\text{ kW}\).

---

### Module 3 — (14 hours)

Parallel operation of alternators – load sharing – synchronizing power and torque – governor
characteristics – method of synchronizing – synchroscope.
Synchronous Motor: Principles of operation – torque and power relationships – Phasor diagram
– hunting in synchronous machines – damper winding – starting of synchronous motors.

#### 3.1 Parallel Operation, Synchronizing Power & Governors
Conditions for paralleling: equal **voltage magnitude**, **frequency**, **phase sequence**, and **zero phase angle** difference. Methods: three dark lamps, two bright one dark lamps, and **synchroscope** (indicates fast/slow and exact zero-phase instant).
- **Synchronizing power & torque** (for displacement \(\Delta\delta\) from equilibrium \(\delta\)):
  $$P_{\text{syn}} = \frac{dP}{d\delta} = \frac{3 V_t E_f}{X_s}\cos\delta \quad (\text{W/elec. rad}), \qquad T_{\text{syn}} = \frac{P_{\text{syn}}}{\omega_s} \quad (\text{N}\cdot\text{m/mech. rad})$$
- **Governor droop characteristics:** Active power sharing depends on governor speed-droop setting (\(\%\text{droop} = \frac{f_{NL}-f_{FL}}{f_0}\times 100\)); reactive power sharing depends on field excitation (voltage regulator droop).

#### 3.2 Synchronous Motors, Hunting & Starting
Not inherently self-starting because stator MMF sweeps past a stationary rotor too fast for net average torque.
- **Starting methods:** (1) Damper winding (amortisseur) induction start (most common), (2) Pony motor coupled to shaft, (3) Variable-frequency VSI soft start.
- **Hunting (Phase Swinging):** Sudden load changes cause rotor oscillations around synchronous angle \(\delta_0\). **Damper windings** (copper bars embedded in pole faces shorted by end rings) develop induction torque opposing \(\frac{d\delta}{dt}\), damping oscillations.
- **Torque–Power relation:** \(P_{\text{in}} = 3V_t I_a \cos\phi\), \(E_f = V_t - I_a(R_a + jX_s)\) (motor sign convention), \(T = P_{\text{mech}}/\omega_s\).

#### Worked Problem 3.1 — Synchronizing Power and Torque
**Problem:** A \(2\text{ MVA},\ 11\text{ kV},\ 50\text{ Hz}\), 4-pole star alternator with \(X_s = 15\ \Omega/\text{ph}\) operates on an infinite bus at full load, \(0.8\text{ pf}\) lagging. Compute synchronizing power and torque per mechanical degree.

- **Step 1 — Excitation Voltage & Power Angle:**
  $$V_t = 11{,}000/\sqrt{3} = 6{,}350.9\text{ V}, \qquad I_a = \frac{2\times 10^6}{\sqrt{3}\times 11{,}000} = 104.97\text{ A}$$
  $$E_f = V_t + jI_a X_s = 7{,}403.6\angle 9.80^\circ\text{ V/ph}$$
- **Step 2 — Synchronizing Power & Torque:**
  $$P_{\text{syn}} = \frac{3(6{,}350.9)(7{,}403.6)}{15}\cos 9.80^\circ = 9{,}266.7\text{ kW/elec. rad}$$
  Since \(1\text{ mech. deg} = \frac{P}{2}\cdot\frac{\pi}{180} = \frac{2\pi}{180}\text{ elec. rad}\):
  $$P_{\text{syn,mech}} = 9{,}266.7 \times \frac{2\pi}{180} = 323.47\text{ kW/mech. deg}$$
  $$N_s = 1{,}500\text{ rpm} \implies \omega_s = 157.08\text{ rad/s} \implies T_{\text{syn}} = \frac{323{,}470}{157.08} = 2{,}059.3\text{ N}\cdot\text{m/mech. deg}$$
- **Answer:** \(P_{\text{syn}} = 323.47\text{ kW/mech. deg}\), \(T_{\text{syn}} = 2{,}059.3\text{ N}\cdot\text{m/mech. deg}\).

---

### Module 4 — (12 hours)

Synchronous machines connected to infinite bus – power angle characteristics of cylindrical rotor
and salient pole machines – reluctance power – steady state stability limit – V-curves – inverted
V-curves – O-curves – synchronous condenser
Symmetrical short circuit of unloaded alternators – steady state, transient and sub-transient
reactance – current variation during short circuit.

#### 4.1 Power–Angle Characteristics & Stability Limit
$$P_{\text{cyl}} = \frac{3 V_t E_f}{X_s}\sin\delta, \qquad P_{\text{sal}} = \underbrace{\frac{3 V_t E_f}{X_d}\sin\delta}_{\text{excitation power}} + \underbrace{\frac{3 V_t^2}{2}\!\left(\frac{1}{X_q} - \frac{1}{X_d}\right)\sin 2\delta}_{\text{reluctance power}}$$
Because of the \(\sin 2\delta\) **reluctance power**, a salient-pole machine reaches its **steady-state stability limit** at \(\delta < 90^\circ\) (typically \(65^\circ\text{–}75^\circ\)), with steeper stiffness near \(\delta = 0\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: Power-Angle Curve -->
  <text x="190" y="20" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">Power&#8211;Angle Curve (Salient vs Cylindrical)</text>
  <line x1="40" y1="185" x2="355" y2="185" stroke="currentColor" stroke-width="1.8"/>
  <line x1="40" y1="35" x2="40" y2="185" stroke="currentColor" stroke-width="1.8"/>
  <text x="190" y="203" font-size="10.5" fill="currentColor" text-anchor="middle">Load Angle &#948; (0&#176; &#8594; 180&#176;)</text>
  <text x="190" y="198" font-size="9" fill="currentColor" text-anchor="middle"></text>
  <text x="190" y="182" font-size="9" fill="currentColor" text-anchor="middle">90&#176;</text>
  <text x="340" y="198" font-size="9" fill="currentColor" text-anchor="end">180&#176;</text>
  <!-- Cylindrical sin(delta) -->
  <path d="M 40 185 Q 190 25 340 185" fill="none" stroke="#3b82f6" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="240" y="75" font-size="9.5" fill="#3b82f6">Excitation (sin &#948;)</text>
  <!-- Reluctance sin(2delta) -->
  <path d="M 40 185 Q 115 120 190 185 Q 265 250 340 185" fill="none" stroke="#10b981" stroke-width="1.6"/>
  <text x="112" y="145" font-size="9.5" fill="#10b981">Reluctance</text>
  <!-- Resultant Salient -->
  <path d="M 40 185 C 90 60, 145 38, 175 56 C 215 80, 270 140, 340 185" fill="none" stroke="#ef4444" stroke-width="2.4"/>
  <text x="122" y="55" font-size="9.5" fill="#ef4444" font-weight="600">Salient Total (&#948;<tspan dy="2" font-size="7">max</tspan>&lt;90&#176;)</text>

  <!-- Right: V-Curves -->
  <text x="560" y="20" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">Synchronous Motor V-Curves</text>
  <line x1="415" y1="185" x2="710" y2="185" stroke="currentColor" stroke-width="1.8"/>
  <line x1="415" y1="35" x2="415" y2="185" stroke="currentColor" stroke-width="1.8"/>
  <text x="560" y="205" font-size="10.5" fill="currentColor" text-anchor="middle">Field Current I<tspan dy="2" font-size="8">f</tspan></text>
  <text x="405" y="110" font-size="10.5" fill="currentColor" text-anchor="end" transform="rotate(-90 405 110)">I<tspan dy="2" font-size="8">a</tspan></text>
  <!-- No load, Half load, Full load -->
  <path d="M 445 60 Q 520 182 595 60" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <path d="M 455 52 Q 535 162 630 52" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <path d="M 470 46 Q 555 138 660 46" fill="none" stroke="#ef4444" stroke-width="2.2"/>
  <!-- UPF locus -->
  <path d="M 520 180 Q 538 120 558 48" fill="none" stroke="#8b5cf6" stroke-width="1.6" stroke-dasharray="4 3"/>
  <text x="564" y="45" font-size="9.5" fill="#8b5cf6" font-weight="600">UPF Locus</text>
  <text x="470" y="170" font-size="9.5" fill="currentColor">Lagging PF</text>
  <text x="640" y="170" font-size="9.5" fill="currentColor">Leading PF</text>
  <text x="678" y="54" font-size="9" fill="#ef4444">FL</text>
  <text x="640" y="56" font-size="9" fill="#3b82f6">HL</text>
  <text x="602" y="64" font-size="9" fill="#10b981">NL</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3: Two-reaction power&#8211;angle characteristics (left) and synchronous motor V-curves showing lagging/leading PF zones (right).</figcaption></figure>

- **V-Curves & Inverted V-Curves:** V-curves plot \(I_a\) vs \(I_f\) at constant shaft power; inverted V-curves plot \(\cos\phi\) vs \(I_f\). An over-excited unloaded synchronous motor (**synchronous condenser**) injects leading VARs to improve grid power factor and stabilize voltage.
- **O-Curves (Capability Curves):** Circular locus in the \(P\text{-}Q\) plane bounded by armature heating limit, field heating limit, prime-mover MW limit, and under-excited steady-state stability limit.

#### 4.2 Symmetrical Short Circuit of Unloaded Alternator
When a sudden 3-phase fault strikes an unloaded alternator, armature current decays through three distinct regimes:
$$i_{\text{ac}}(t) = \sqrt{2}E_0\!\left[\left(\frac{1}{X_d''}-\frac{1}{X_d'}\right)e^{-t/T_d''} + \left(\frac{1}{X_d'}-\frac{1}{X_d}\right)e^{-t/T_d'} + \frac{1}{X_d}\right]\sin(\omega t + \alpha)$$
Here \(X_d'' < X_d' < X_d\): **Sub-transient** (\(X_d''\), \(T_d'' \approx 0.03\text{–}0.05\text{ s}\), governed by damper winding flux exclusion), **Transient** (\(X_d'\), \(T_d' \approx 0.5\text{–}2.0\text{ s}\), governed by field winding flux linkage), and **Steady-state** (\(X_d\), limited by armature reaction).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 210" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <line x1="55" y1="105" x2="640" y2="105" stroke="currentColor" stroke-width="1.5"/>
  <line x1="55" y1="25" x2="55" y2="185" stroke="currentColor" stroke-width="1.8"/>
  <text x="646" y="109" font-size="11" fill="currentColor">t</text>
  <text x="48" y="32" font-size="11" fill="currentColor" text-anchor="end">i(t)</text>
  <!-- Upper & Lower envelopes -->
  <path d="M 55 32 Q 110 62 210 76 Q 360 88 625 90" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="5 3"/>
  <path d="M 55 178 Q 110 148 210 134 Q 360 122 625 120" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="5 3"/>
  <!-- Oscillating wave inside envelope -->
  <path d="M 55 105 Q 68 28 81 105 T 107 105 Q 120 48 133 105 T 159 105 Q 172 64 185 105 T 211 105 Q 224 72 237 105 T 263 105 Q 276 78 289 105 T 315 105 Q 328 82 341 105 T 367 105 Q 380 85 393 105 T 419 105 Q 432 87 445 105 T 471 105 Q 484 88 497 105 T 523 105 Q 536 89 549 105 T 575 105 Q 588 90 601 105 T 625 105" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
  <!-- Regime dividers -->
  <line x1="150" y1="28" x2="150" y2="185" stroke="#10b981" stroke-dasharray="3 3"/>
  <line x1="390" y1="28" x2="390" y2="185" stroke="#f59e0b" stroke-dasharray="3 3"/>
  <text x="102" y="200" font-size="10" fill="#10b981" font-weight="600" text-anchor="middle">Sub-transient (I'')</text>
  <text x="270" y="200" font-size="10" fill="#f59e0b" font-weight="600" text-anchor="middle">Transient (I')</text>
  <text x="510" y="200" font-size="10" fill="#3b82f6" font-weight="600" text-anchor="middle">Steady State (I<tspan dy="2" font-size="7">ss</tspan>)</text>
  <text x="64" y="30" font-size="9.5" fill="#ef4444">E<tspan dy="2" font-size="7">0</tspan>/X<tspan dy="2" font-size="7">d</tspan>''</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4: Symmetrical AC component of a 3-phase short-circuit current in an unloaded synchronous generator showing decay envelopes.</figcaption></figure>

#### Worked Problem 4.1 — Short-Circuit Currents & Steady-State Stability Limit
**Problem:** A \(100\text{ MVA},\ 13.8\text{ kV}\) alternator has \(X_d'' = 0.15\text{ pu},\ X_d' = 0.25\text{ pu},\ X_d = 1.20\text{ pu}\). Compute the RMS symmetrical sub-transient, transient, and steady-state short-circuit currents from an unloaded rated-voltage fault.

- **Step 1 — Base Current:** \(I_{\text{base}} = \frac{100\times 10^6}{\sqrt{3}\times 13.8\times 10^3} = 4{,}183.7\text{ A}\).
- **Step 2 — Fault Currents:**
  $$I'' = \frac{4{,}183.7}{0.15} = 27{,}891.3\text{ A}, \qquad I' = \frac{4{,}183.7}{0.25} = 16{,}734.8\text{ A}, \qquad I_{ss} = \frac{4{,}183.7}{1.20} = 3{,}486.4\text{ A}$$
- **Answer:** \(I'' = 27.89\text{ kA},\ I' = 16.73\text{ kA},\ I_{ss} = 3.49\text{ kA}\).

---

### Module 5 — (8 hours)

Excitation systems: different types – comparison – exciter ceiling voltage – excitation limits –
exciter response – methods of increasing the response of an exciter.
Brushless Alternators: Principle of operation - constructional features – excitation methods –
voltage regulation.

#### 5.1 Excitation Systems
| Type | Supply Source | Pros / Cons | Response |
| :--- | :--- | :--- | :--- |
| **DC Exciter (Type DC)** | Shaft-driven DC generator | Legacy; commutator/brush wear | Slow |
| **AC Rotating Exciter (Type AC)** | Shaft-driven AC exciter + diodes | Eliminates brushes/commutator (brushless) | Medium–Fast |
| **Static Exciter (Type ST)** | Power transformer + controlled thyristors | Ultra-fast response, compact; uses slip rings | Fastest |

- **Exciter Ceiling Voltage:** Maximum DC voltage the exciter can supply under field-forcing conditions (typically \(1.5\text{–}2.0\times\) rated field voltage).
- **Exciter Response Ratio (ERR):** Rate of voltage buildup divided by rated field voltage over the first \(0.5\text{ s}\): \(\text{ERR} = \frac{\Delta V / 0.5}{V_{f,\text{rated}}}\).
- **Methods to Increase Response:** Reduce field time constant (insert field forcing resistor), increase ceiling voltage, use static thyristor exciters with high gain AVR and Power System Stabilizer (PSS).
- **Excitation Limits:** Over-Excitation Limiter (OEL — protects rotor winding from overheating), Under-Excitation Limiter (UEL — prevents loss of synchronism/stator end-core heating), and \(V/\text{Hz}\) limiter.

#### 5.2 Brushless Alternators
A **permanent magnet pilot exciter (PMG)** supplies a stationary field controlled by the **AVR**. This induces 3-phase AC in the **rotating armature** of the main AC exciter, which is rectified by a **shaft-mounted rotating diode bridge** and fed straight into the main generator's rotating field poles—zero brushes, zero slip rings, minimal sparking/maintenance.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 195" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="arr702e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <!-- Rotating shaft -->
  <line x1="30" y1="88" x2="680" y2="88" stroke="currentColor" stroke-width="3" stroke-opacity="0.35"/>
  <!-- Blocks on shaft -->
  <rect x="60" y="55" width="95" height="66" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="107" y="83" font-size="11" fill="#8b5cf6" font-weight="600" text-anchor="middle">PMG Pilot</text>
  <text x="107" y="99" font-size="10" fill="#8b5cf6" text-anchor="middle">Exciter</text>
  <rect x="200" y="55" width="115" height="66" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="257" y="83" font-size="11" fill="#3b82f6" font-weight="600" text-anchor="middle">Main AC Exciter</text>
  <text x="257" y="99" font-size="9.5" fill="#3b82f6" text-anchor="middle">(Rot. Armature)</text>
  <rect x="360" y="55" width="105" height="66" rx="6" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="412" y="83" font-size="11" fill="#f59e0b" font-weight="600" text-anchor="middle">Rotating Diode</text>
  <text x="412" y="99" font-size="10" fill="#f59e0b" text-anchor="middle">Rectifier</text>
  <rect x="515" y="45" width="135" height="86" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2"/>
  <text x="582" y="80" font-size="11.5" fill="#10b981" font-weight="700" text-anchor="middle">Main Alternator</text>
  <text x="582" y="96" font-size="9.5" fill="#10b981" text-anchor="middle">(Rot. Field / Stat. Arm.)</text>
  <!-- AVR loop -->
  <rect x="200" y="145" width="115" height="36" rx="5" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="257" y="167" font-size="11" fill="#ef4444" font-weight="700" text-anchor="middle">AVR (Thyristor)</text>
  <!-- Connections -->
  <path d="M 107 121 L 107 163 L 200 163" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr702e)"/>
  <line x1="257" y1="145" x2="257" y2="121" stroke="#ef4444" stroke-width="1.8" marker-end="url(#arr702e)"/>
  <path d="M 582 131 L 582 163 L 315 163" fill="none" stroke="#10b981" stroke-width="1.6" marker-end="url(#arr702e)"/>
  <text x="455" y="156" font-size="9.5" fill="#10b981" text-anchor="middle">V<tspan dy="2" font-size="7">t</tspan> Feedback via PT</text>
  <text x="360" y="28" font-size="11.5" font-weight="700" fill="currentColor" text-anchor="middle">Common Rotating Shaft (No Brushes or Slip Rings)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5: Block diagram of a brushless excitation system with PMG pilot exciter, rotating diode bridge, and AVR feedback loop.</figcaption></figure>

---

## Practice Problems

1. A 3-phase, 8-pole, \(50\text{ Hz}\) alternator has \(96\) stator slots. Calculate the distribution factor \(K_d\) and pitch factor \(K_p\) if the coil span is \(10\) slots. *(Ans: \(K_d = 0.9577,\ K_p = 0.9659\))*
2. Determine the coil chording angle required to completely eliminate the 7th harmonic from the phase EMF of a synchronous generator. *(Ans: \(\beta = 25.71^\circ\) elec.)*
3. A cylindrical-rotor synchronous generator on an infinite bus (\(V_t = 1.0\text{ pu}\)) has \(E_f = 1.3\text{ pu}\) and \(X_s = 0.8\text{ pu}\). Compute the steady-state stability limit in pu. *(Ans: \(P_{\max} = 1.625\text{ pu}\))*
4. A 6-pole synchronous motor draws \(30\text{ kW}\) net mechanical output at \(50\text{ Hz}\). Compute the developed torque. *(Ans: \(N_s = 1000\text{ rpm},\ T = 286.48\text{ N}\cdot\text{m}\))*

## Text Books

1. Electrical Machines: P.S Bhimbra, Khanna Publishers, New Delhi

## References

1. The performance and Design of AC Machines: M.G. Say, Cbs Publishers
2. Theory of Alternating Current Machinery: Alexander Langsdorf, Tata Mgraw Hill
3. A course in Electrical Engg. Vol.2: C.L Dawes, McGraw- Hill Book Company inc.
4. Power System Stability – Vol. 3: Edward.W Kimbark, Ieee Computer Society Press
5. Electric Machines: D. P.Kothari & I.J.Nagrath, Tata McGraw Hill
6. Chapman S J, Electrical Machine Fundamentals, Mc Graw Hill
7. Theory and performance of Electrical Machines: J.B Gupta, S. K. Kataria & Sons

## Notes & Resources

- Internal Continuous Assessment (Maximum Marks 50): 60% Tests (min 2), 20% Assignments (min 2, including one continuous-system simulation exercise), 20% Regularity.
