---
title: "EE 010 303 — Electric Circuit Theory"
linkTitle: "Electric Circuit Theory"
weight: 30
description: "MGU B.Tech EE (2010 Scheme) · Semester 3 · EE 010 303 — Electric Circuit Theory (4 credits)."
tags: ["B.Tech EE", "Semester 3", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 303`
- **Semester:** Semester 3
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 2 hours Lecture and 2 hours Tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 5–6)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

Objectives: 1. To provide sound knowledge in the analysis of electrical networks
2. To impart basic knowledge of computer based analysis of electrical networks

---

### Module 1 — (14hrs)

*Syllabus Coverage:* Application of Kirchhoff's laws and network theorems to DC and AC circuits. Mesh analysis and Nodal analysis – with dependent and independent sources. Driving point and Transfer impedance and admittance. Network theorems – Superposition, Thevenin's, Norton's, Maximum power transfer, Reciprocity, Millman's, Substitution, Compensation and Tellegen's theorems.

#### 1.1 Systematic Analysis: Mesh & Nodal Methods (with Dependent Sources)

- **Kirchhoff's Current Law (KCL):** \(\sum I_{\text{in}} = \sum I_{\text{out}}\) at any node (conservation of charge).
- **Kirchhoff's Voltage Law (KVL):** \(\sum V = 0\) around any closed loop (conservation of energy).
- **Mesh Analysis** (planar circuits): Assign clockwise mesh currents \(I_1, I_2, \dots, I_m\). In matrix form, \([Z][I] = [V]\). When a current source sits *between* two meshes, form a **supermesh** (combine KVL around the outer boundary plus the current constraint equation).
- **Nodal Analysis:** Pick a reference (datum) node and write KCL at all \(n-1\) non-reference nodes: \([Y][V] = [I]\). When a voltage source connects two non-reference nodes, enclose both in a **supernode**.
- **Dependent Sources** (VCVS, VCCS, CCVS, CCCS): Treat them as ordinary sources while writing KVL/KCL, then add an auxiliary equation expressing the controlling variable in terms of mesh currents or node voltages.

#### 1.2 Driving-Point and Transfer Functions

In the Laplace (\(s\)) or phasor (\(j\omega\)) domain (zero initial energy):
- **Driving-point impedance / admittance** (same port): \(Z_{11}(s) = \dfrac{V_1(s)}{I_1(s)}\), \(\quad Y_{11}(s) = \dfrac{I_1(s)}{V_1(s)} = \dfrac{1}{Z_{11}(s)}\).
- **Transfer impedance / admittance** (response at one port due to excitation at another): \(Z_{21}(s) = \dfrac{V_2(s)}{I_1(s)}\), \(\quad Y_{21}(s) = \dfrac{I_2(s)}{V_1(s)}\).
- **Transfer voltage / current ratios:** \(G_{21}(s) = \dfrac{V_2(s)}{V_1(s)}\), \(\quad \alpha_{21}(s) = \dfrac{I_2(s)}{I_1(s)}\).

#### 1.3 Network Theorems (DC & AC Summary)

| Theorem | Core Statement / Equivalent | Key Restriction / Note |
|---|---|---|
| **Superposition** | Total response = algebraic/phasor sum of responses due to each independent source acting alone (kill others: V→short, I→open). | Linear networks only; keep dependent sources active. Does *not* apply to power directly. |
| **Thevenin's** | Any linear 2-terminal network reduces to \(V_{\text{th}}\) in series with \(Z_{\text{th}}\). | With dependent sources, find \(Z_{\text{th}} = V_{oc}/I_{sc}\) or inject a test source \(1\text{ A}/1\text{ V}\) with independent sources killed. |
| **Norton's** | Dual of Thevenin: \(I_N = I_{sc} = V_{\text{th}}/Z_{\text{th}}\) in parallel with \(Z_N = Z_{\text{th}}\). | Same conditions as Thevenin. |
| **Maximum Power Transfer** | **DC:** \(R_L = R_{\text{th}} \implies P_{\max} = \frac{V_{\text{th}}^2}{4R_{\text{th}}}\). **AC (general load):** \(Z_L = Z_{\text{th}}^* \implies P_{\max} = \frac{|V_{\text{th}}|^2}{8R_{\text{th}}}\) (RMS \(V_{\text{th}}\)). If only \(|Z_L|\) varies with fixed angle \(\theta_L\): \(|Z_L| = |Z_{\text{th}}|\). | At max power transfer, efficiency is only **50%**. |
| **Reciprocity** | In a linear, bilateral, passive single-source network, swapping excitation and response branches preserves \(V/I\) (or \(I/V\)). | Fails with dependent sources or non-bilateral elements (diodes). |
| **Millman's** | Parallel voltage branches \((V_k, Z_k)\) combine to \(V_m = \dfrac{\sum V_k Y_k}{\sum Y_k}\) with \(Z_m = \dfrac{1}{\sum Y_k}\). | Extremely fast for unbalanced 3-phase neutral shift! |
| **Substitution** | Any branch carrying known current \(I\) and voltage \(V\) can be replaced by an equivalent branch (e.g., voltage source \(V\) or current source \(I\)) without changing other branches. | Useful when isolating a single nonlinear/variable element. |
| **Compensation** | Changing a branch impedance from \(Z\) to \(Z + \Delta Z\) produces the same change in all currents/voltages as inserting a compensating voltage source \(V_c = -I\,\Delta Z\) (with independent sources killed). | Sensitivity & bridge-unbalance analysis. |
| **Tellegen's** | At any instant \(t\), \(\sum_{k=1}^{b} v_k(t)\,i_k(t) = 0\) (and in phasors \(\sum V_k I_k^* = 0\)) for any graph obeying KCL & KVL. | Holds even for **nonlinear** and **time-varying** networks! |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 650 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ct1a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#10b981"/></marker></defs><rect x="18" y="25" width="250" height="150" rx="8" fill="rgba(59,130,246,0.05)" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="5,3"/><text x="143" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">Thevenin Equivalent</text><circle cx="65" cy="105" r="20" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="65" y="101" text-anchor="middle" font-size="12" font-weight="700" fill="#ef4444">+</text><text x="65" y="117" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">−</text><text x="36" y="109" text-anchor="end" font-size="11" fill="currentColor">Vₜₕ</text><polyline points="65,85 65,65 110,65" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="110" y="55" width="46" height="20" fill="none" stroke="#f59e0b" stroke-width="1.8"/><text x="133" y="50" text-anchor="middle" font-size="11" font-weight="600" fill="#f59e0b">Zₜₕ</text><line x1="156" y1="65" x2="210" y2="65" stroke="currentColor" stroke-width="1.6"/><polyline points="65,125 65,148 210,148" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="210" cy="65" r="3.5" fill="currentColor"/><circle cx="210" cy="148" r="3.5" fill="currentColor"/><text x="218" y="69" font-size="11" font-weight="700" fill="currentColor">A</text><text x="218" y="152" font-size="11" font-weight="700" fill="currentColor">B</text><rect x="234" y="88" width="22" height="36" fill="none" stroke="#8b5cf6" stroke-width="1.8"/><polyline points="213,65 245,65 245,88" fill="none" stroke="currentColor" stroke-width="1.5"/><polyline points="245,124 245,148 213,148" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="245" y="110" text-anchor="middle" font-size="9.5" fill="#8b5cf6">Z_L</text><line x1="286" y1="100" x2="362" y2="100" stroke="#10b981" stroke-width="2" marker-start="url(#ct1a)" marker-end="url(#ct1a)"/><text x="324" y="82" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">Source</text><text x="324" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">Transform</text><text x="324" y="120" text-anchor="middle" font-size="10" fill="currentColor">I_N = Vₜₕ / Zₜₕ</text><text x="324" y="134" text-anchor="middle" font-size="10" fill="currentColor">Z_N = Zₜₕ</text><rect x="380" y="25" width="250" height="150" rx="8" fill="rgba(16,185,129,0.05)" stroke="#10b981" stroke-width="1.5" stroke-dasharray="5,3"/><text x="505" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="#10b981">Norton Equivalent</text><circle cx="430" cy="105" r="20" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="430" y1="118" x2="430" y2="92" stroke="#ef4444" stroke-width="1.8"/><polygon points="430,90 425,98 435,98" fill="#ef4444"/><text x="401" y="109" text-anchor="end" font-size="11" fill="currentColor">I_N</text><polyline points="430,85 430,65 572,65" fill="none" stroke="currentColor" stroke-width="1.6"/><polyline points="430,125 430,148 572,148" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="495" y1="65" x2="495" y2="87" stroke="currentColor" stroke-width="1.6"/><rect x="485" y="87" width="20" height="38" fill="none" stroke="#f59e0b" stroke-width="1.8"/><line x1="495" y1="125" x2="495" y2="148" stroke="currentColor" stroke-width="1.6"/><text x="512" y="110" font-size="11" font-weight="600" fill="#f59e0b">Z_N</text><circle cx="572" cy="65" r="3.5" fill="currentColor"/><circle cx="572" cy="148" r="3.5" fill="currentColor"/><text x="580" y="69" font-size="11" font-weight="700" fill="currentColor">A</text><text x="580" y="152" font-size="11" font-weight="700" fill="currentColor">B</text><rect x="596" y="88" width="22" height="36" fill="none" stroke="#8b5cf6" stroke-width="1.8"/><polyline points="575,65 607,65 607,88" fill="none" stroke="currentColor" stroke-width="1.5"/><polyline points="607,124 607,148 575,148" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="607" y="110" text-anchor="middle" font-size="9.5" fill="#8b5cf6">Z_L</text><text x="325" y="195" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">Max Power Transfer: Z_L = Zₜₕ*  ⇒  P_max = |Vₜₕ|² / (8 Rₜₕ)  [AC RMS]  or  Vₜₕ² / (4 Rₜₕ)  [DC]</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 1.1: Thevenin and Norton equivalent representations across load terminals A–B and their duality via source transformation.</figcaption></figure>

#### Worked Examples — Module 1

**Example 1.1 (Thevenin with Dependent Source):** A two-terminal network has an independent voltage source \(10\text{ V}\) in series with \(4\,\Omega\), connected to a node \(A\) which has a \(6\,\Omega\) resistor to ground and a dependent current source \(0.5\,V_A\) entering node \(A\) from ground (wait: let's make it passive-positive: current source \(0.5\,V_A\) flowing *from* \(A\) to ground? Even better: let a VCCS of \(0.25\,V_A\) leave node \(A\) to ground). Find \(V_{\text{th}}\), \(R_{\text{th}}\), and maximum DC power deliverable to a resistive load \(R_L\) connected across \(A\)–ground.

- **Given:** \(10\text{ V}\) in series with \(4\,\Omega\) feeding node \(A\); \(6\,\Omega\) resistor from \(A\) to ground; dependent current source \(0.25\,V_A\) from \(A\) to ground.
- **Step-by-step:**
  1. **Open-circuit voltage \(V_{\text{th}} = V_A\):** Write KCL at node \(A\):
     $$\frac{V_A - 10}{4} + \frac{V_A}{6} + 0.25\,V_A = 0$$
     Multiply by 12: \(3(V_A - 10) + 2V_A + 3V_A = 0 \implies 8V_A = 30 \implies V_{\text{th}} = 3.75\text{ V}\).
  2. **Short-circuit current \(I_{sc}\):** Short \(A\) to ground, so \(V_A = 0\). Therefore the \(6\,\Omega\) resistor and the dependent source \(0.25\,V_A = 0\) carry zero current!
     $$I_{sc} = \frac{10}{4} = 2.5\text{ A}$$
  3. **Thevenin resistance:** \(R_{\text{th}} = \dfrac{V_{\text{th}}}{I_{sc}} = \dfrac{3.75}{2.5} = 1.5\,\Omega\).
     *(Check via parallel combination: \(4\,\Omega \parallel 6\,\Omega \parallel (1/0.25\,\Omega) = 4 \parallel 6 \parallel 4 = 2 \parallel 6 = 1.5\,\Omega\)!)*
  4. **Maximum power transfer:** Occurs at \(R_L = R_{\text{th}} = 1.5\,\Omega\):
     $$P_{\max} = \frac{V_{\text{th}}^2}{4R_{\text{th}}} = \frac{3.75^2}{4(1.5)} = \frac{14.0625}{6} = 2.34375\text{ W}$$
- **Answer:** \(V_{\text{th}} = 3.75\text{ V},\; R_{\text{th}} = 1.5\,\Omega,\; R_L = 1.5\,\Omega,\; P_{\max} \approx 2.34\text{ W}\).

**Example 1.2 (AC Maximum Power Transfer):** An AC source has \(V_{\text{th}} = 100\angle 0^\circ\text{ V (RMS)}\) and \(Z_{\text{th}} = (3 + j4)\,\Omega\). Find the load impedance \(Z_L\) for maximum power transfer and \(P_{\max}\) when (a) \(Z_L = R_L + jX_L\) is freely adjustable, and (b) \(Z_L = R_L\) is purely resistive.

- **Given:** \(V_{\text{th}} = 100\text{ V (RMS)}\), \(R_{\text{th}} = 3\,\Omega\), \(X_{\text{th}} = 4\,\Omega\).
- **Step-by-step:**
  - **(a) Complex load:** Set \(Z_L = Z_{\text{th}}^* = (3 - j4)\,\Omega\). Reactances cancel, leaving \(R_{\text{tot}} = 6\,\Omega\):
    $$I = \frac{100}{6} = 16.67\text{ A} \implies P_{\max} = I^2 R_L = \frac{|V_{\text{th}}|^2}{4R_{\text{th}}} = \frac{100^2}{4(3)} = 833.33\text{ W}$$
    *(Note: \(V_{\text{th}}^2/(8R_{\text{th}})\) applies when \(V_{\text{th}}\) is **peak** amplitude \(V_m\); for **RMS** it is \(V_{\text{th,rms}}^2/(4R_{\text{th}})\).)*
  - **(b) Purely resistive load:** Optimal \(R_L = |Z_{\text{th}}| = \sqrt{3^2 + 4^2} = 5\,\Omega\).
    $$|I| = \frac{100}{\sqrt{(3+5)^2 + 4^2}} = \frac{100}{\sqrt{80}} = 11.18\text{ A} \implies P_{\max} = \frac{100^2}{80}\times 5 = 625\text{ W}$$
- **Answer:** (a) \(Z_L = (3 - j4)\,\Omega,\; P_{\max} = 833.33\text{ W}\); (b) \(R_L = 5\,\Omega,\; P_{\max} = 625\text{ W}\).

---

### Module 2 — (10hrs)

*Syllabus Coverage:* AC & DC Transient analysis of simple circuits using time domain equations. Natural, forced and complete response analysis with and without initial conditions. Application of Laplace transform for the transient analysis of RL, RC and RLC series circuits (Transient and complete).

#### 2.1 Time-Domain First-Order & Second-Order Responses

Every linear circuit's **complete response** splits into:
$$x(t) = x_n(t)\;(\text{natural / transient}) + x_f(t)\;(\text{forced / steady-state})$$

- **First-order DC step response** (general template for RL current or RC voltage):
  $$x(t) = x(\infty) + \big[x(0^+) - x(\infty)\big]\,e^{-t/\tau}$$
  where \(\tau = L/R\) (RL circuit) and \(\tau = RC\) (RC circuit).
- **Continuity rules at switching instant \(t = 0\):** \(i_L(0^+) = i_L(0^-)\) and \(v_C(0^+) = v_C(0^-)\) (unless impulsive sources exist).
- **Second-order series RLC circuit:**
  $$L\frac{d^2i}{dt^2} + R\frac{di}{dt} + \frac{1}{C}i = \frac{dv_s}{dt}$$
  Characteristic equation: \(s^2 + 2\alpha s + \omega_0^2 = 0\), with **neper (damping) frequency** \(\alpha = \dfrac{R}{2L}\), **resonant frequency** \(\omega_0 = \dfrac{1}{\sqrt{LC}}\), and **damping ratio** \(\zeta = \dfrac{\alpha}{\omega_0} = \dfrac{R}{2}\sqrt{\dfrac{C}{L}}\).

| Case | Condition | Roots \(s_{1,2}\) | Natural Response \(i_n(t)\) |
|---|---|---|---|
| **Overdamped** | \(\alpha > \omega_0\) (\(\zeta > 1\)) | Two distinct real negative | \(A_1 e^{s_1 t} + A_2 e^{s_2 t}\) |
| **Critically damped** | \(\alpha = \omega_0\) (\(\zeta = 1\)) | Equal real \(-\alpha, -\alpha\) | \((A_1 + A_2 t)e^{-\alpha t}\) |
| **Underdamped** | \(\alpha < \omega_0\) (\(\zeta < 1\)) | Complex \(-\alpha \pm j\omega_d\), \(\omega_d = \sqrt{\omega_0^2 - \alpha^2}\) | \(e^{-\alpha t}(A_1\cos\omega_d t + A_2\sin\omega_d t)\) |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ct2n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs><line x1="60" y1="190" x2="560" y2="190" stroke="currentColor" stroke-width="1.3" marker-end="url(#ct2n)"/><line x1="60" y1="190" x2="60" y2="25" stroke="currentColor" stroke-width="1.3" marker-end="url(#ct2n)"/><line x1="60" y1="95" x2="550" y2="95" stroke="currentColor" stroke-width="1" stroke-dasharray="5,4" opacity="0.65"/><text x="54" y="99" text-anchor="end" font-size="11" fill="currentColor">v_∞</text><text x="566" y="194" font-size="12" fill="currentColor">t</text><text x="48" y="34" text-anchor="end" font-size="12" fill="currentColor">v_C(t)</text><path d="M 60 190 Q 95 20 140 52 T 220 108 T 300 90 T 380 96 L 540 95" fill="none" stroke="#ef4444" stroke-width="2.2"/><path d="M 60 190 C 90 130, 130 96, 210 95 L 540 95" fill="none" stroke="#10b981" stroke-width="2.2"/><path d="M 60 190 C 120 148, 220 108, 430 97 L 540 95" fill="none" stroke="#3b82f6" stroke-width="2.2" stroke-dasharray="6,3"/><rect x="355" y="118" width="185" height="62" rx="6" fill="rgba(15,23,42,0.04)" stroke="rgba(148,163,184,0.35)"/><line x1="368" y1="133" x2="394" y2="133" stroke="#ef4444" stroke-width="2.2"/><text x="402" y="137" font-size="11" fill="currentColor">Underdamped (ζ &lt; 1)</text><line x1="368" y1="150" x2="394" y2="150" stroke="#10b981" stroke-width="2.2"/><text x="402" y="154" font-size="11" fill="currentColor">Critically damped (ζ = 1)</text><line x1="368" y1="167" x2="394" y2="167" stroke="#3b82f6" stroke-width="2.2" stroke-dasharray="6,3"/><text x="402" y="171" font-size="11" fill="currentColor">Overdamped (ζ &gt; 1)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 2.1: Step response of a series RLC circuit showing underdamped oscillatory overshoot, critically damped fastest non-oscillatory settling, and overdamped sluggish rise.</figcaption></figure>

#### 2.2 Laplace Transform (\(s\)-Domain) Equivalent Circuits

| Element | Impedance \(Z(s)\) | Initial Condition Model |
|---|---|---|
| Resistor \(R\) | \(R\) | None |
| Inductor \(L\) with \(i_L(0^-)=I_0\) | \(sL\) | Series voltage source \(L I_0\) (polarity opposing \(I(s)\)), *or* parallel current source \(I_0/s\) |
| Capacitor \(C\) with \(v_C(0^-)=V_0\) | \(\dfrac{1}{sC}\) | Series voltage source \(V_0/s\) (polarity aiding \(V_0\)), *or* parallel current source \(C V_0\) |

#### Worked Examples — Module 2

**Example 2.1 (RL Transient with AC Excitation):** A series RL circuit with \(R = 10\,\Omega,\; L = 0.05\text{ H}\) is switched onto \(v(t) = 100\sin(200t + 30^\circ)\text{ V}\) at \(t = 0\). Find \(i(t)\) assuming zero initial current.

- **Given:** \(R = 10\,\Omega,\; L = 0.05\text{ H},\; \omega = 200\text{ rad/s},\; V_m = 100\text{ V},\; \phi = 30^\circ,\; i(0^-) = 0\).
- **Step-by-step:**
  1. Inductive reactance: \(X_L = \omega L = 200 \times 0.05 = 10\,\Omega\).
  2. Impedance: \(Z = 10 + j10 = 10\sqrt{2}\angle 45^\circ\,\Omega\).
  3. Forced (steady-state) response:
     $$i_f(t) = \frac{100}{10\sqrt{2}}\sin(200t + 30^\circ - 45^\circ) = 5\sqrt{2}\sin(200t - 15^\circ)\text{ A}$$
  4. Complete response: \(i(t) = A e^{-(R/L)t} + 5\sqrt{2}\sin(200t - 15^\circ)\), with \(R/L = 200\text{ s}^{-1}\).
  5. Apply \(i(0^+) = 0\):
     $$0 = A + 5\sqrt{2}\sin(-15^\circ) \implies A = 5\sqrt{2}\sin(15^\circ) \approx 7.071 \times 0.2588 = 1.83\text{ A}$$
- **Answer:** \(i(t) = 1.83\,e^{-200t} + 7.07\sin(200t - 15^\circ)\text{ A}\).

**Example 2.2 (Series RLC via Laplace Transform):** A series RLC circuit (\(R = 6\,\Omega,\; L = 1\text{ H},\; C = 0.1\text{ F}\)) with zero initial conditions is connected at \(t = 0\) to a \(10\text{ V}\) DC battery. Find \(i(t)\).

- **Given:** \(R=6\,\Omega,\; L=1\text{ H},\; C=0.1\text{ F},\; V(s) = 10/s,\; i(0^-)=0,\; v_C(0^-)=0\).
- **Step-by-step:**
  1. \(s\)-domain KVL: \(\left(sL + R + \frac{1}{sC}\right)I(s) = \frac{10}{s} \implies \left(s + 6 + \frac{10}{s}\right)I(s) = \frac{10}{s}\).
  2. Solve for \(I(s)\):
     $$I(s) = \frac{10}{s^2 + 6s + 10} = \frac{10}{(s+3)^2 + 1^2}$$
  3. Notice \(\mathcal{L}^{-1}\left\{\frac{1}{(s+3)^2 + 1^2}\right\} = e^{-3t}\sin(t)\).
- **Answer:** \(i(t) = 10\,e^{-3t}\sin(t)\text{ A}\) (underdamped: \(\alpha = 3,\; \omega_0 = \sqrt{10} \approx 3.162,\; \omega_d = 1\text{ rad/s}\)).

---

### Module 3 — (12hrs)

*Syllabus Coverage:* Introduction to network topology and graph theory. Fundamental cut-set and cut-set schedule, tie-set and tie-set schedule. Analysis of networks using graph theory – network equilibrium equations on KVL basis and KCL basis. Introduction to PSPICE. Representation of passive elements, independent and dependent sources. DC and AC analysis of simple circuits. Introduction to MATLAB & SCILAB. Solution of ordinary differential equation. Transient analysis of simple RLC circuits using MATLAB & SCILAB.

#### 3.1 Network Topology & Graph Theory

For a connected oriented graph with \(n\) **nodes** and \(b\) **branches**:
- A **tree** connects all \(n\) nodes with **no closed loops**. It has:
  - Number of **twigs** (tree branches): \(t = n - 1\).
  - Number of **links / chords** (co-tree branches): \(l = b - (n - 1) = b - n + 1\).
- **Fundamental Tie-Set (f-loop):** Formed by adding *exactly one link* to the tree; orientation follows that link. Yields the **tie-set matrix \(B_f\)** of size \(l \times b\):
  - **KVL:** \([B_f][V_b] = 0\), and branch currents satisfy \([I_b] = [B_f]^T [I_l]\).
  - Loop equilibrium equation: \(\big([B_f][Z_b][B_f]^T\big)[I_l] = [B_f][V_s] - [B_f][Z_b][I_s]\).
- **Fundamental Cut-Set (f-cut-set):** A minimal set of branches cutting the graph into two disjoint parts, containing *exactly one twig* and any number of links; orientation follows that twig. Yields the **cut-set matrix \(Q_f\)** of size \((n-1) \times b\):
  - **KCL:** \([Q_f][I_b] = 0\), and branch voltages satisfy \([V_b] = [Q_f]^T [V_t]\).
  - Node-pair equilibrium equation: \(\big([Q_f][Y_b][Q_f]^T\big)[V_t] = [Q_f][I_s] - [Q_f][Y_b][V_s]\).
- **Orthogonality identity:** \([B_f][Q_f]^T = [0]\) and \([Q_f][B_f]^T = [0]\). If \(B_f = [B_t \mid U_l]\) and \(Q_f = [U_t \mid Q_l]\), then \(B_t = -Q_l^T\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ct3b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#3b82f6"/></marker><marker id="ct3r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#ef4444"/></marker></defs><text x="160" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Oriented Graph (n = 4, b = 6)</text><line x1="70" y1="150" x2="155" y2="55" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#ct3b)"/><line x1="160" y1="55" x2="250" y2="150" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#ct3b)"/><line x1="160" y1="55" x2="160" y2="115" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#ct3b)"/><line x1="70" y1="150" x2="160" y2="115" stroke="#ef4444" stroke-width="2" stroke-dasharray="6,4" marker-end="url(#ct3r)"/><line x1="160" y1="115" x2="250" y2="150" stroke="#ef4444" stroke-width="2" stroke-dasharray="6,4" marker-end="url(#ct3r)"/><line x1="70" y1="150" x2="250" y2="150" stroke="#ef4444" stroke-width="2" stroke-dasharray="6,4" marker-end="url(#ct3r)"/><circle cx="160" cy="55" r="7" fill="#3b82f6"/><text x="160" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">1</text><circle cx="70" cy="150" r="7" fill="#3b82f6"/><text x="54" y="154" font-size="11" font-weight="700" fill="currentColor">2</text><circle cx="250" cy="150" r="7" fill="#3b82f6"/><text x="262" y="154" font-size="11" font-weight="700" fill="currentColor">3</text><circle cx="160" cy="115" r="7" fill="#3b82f6"/><text x="172" y="112" font-size="11" font-weight="700" fill="currentColor">4</text><text x="96" y="96" font-size="10.5" fill="#3b82f6" font-weight="600">t₁</text><text x="215" y="96" font-size="10.5" fill="#3b82f6" font-weight="600">t₂</text><text x="144" y="88" font-size="10.5" fill="#3b82f6" font-weight="600">t₃</text><text x="108" y="128" font-size="10.5" fill="#ef4444" font-weight="600">l₄</text><text x="208" y="128" font-size="10.5" fill="#ef4444" font-weight="600">l₅</text><text x="160" y="168" text-anchor="middle" font-size="10.5" fill="#ef4444" font-weight="600">l₆</text><ellipse cx="160" cy="115" rx="34" ry="20" fill="none" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4,2"/><text x="195" y="139" font-size="9.5" fill="#10b981" font-weight="600">f-cut Q₃</text><rect x="315" y="34" width="305" height="150" rx="8" fill="rgba(59,130,246,0.05)" stroke="rgba(148,163,184,0.35)"/><text x="334" y="58" font-size="12" font-weight="700" fill="currentColor">Tree &amp; Co-tree Legend</text><line x1="334" y1="78" x2="368" y2="78" stroke="#3b82f6" stroke-width="2.5"/><text x="378" y="82" font-size="11" fill="currentColor">Twigs (Tree): t = n − 1 = 3  {t₁, t₂, t₃}</text><line x1="334" y1="100" x2="368" y2="100" stroke="#ef4444" stroke-width="2" stroke-dasharray="6,4"/><text x="378" y="104" font-size="11" fill="currentColor">Links (Co-tree): l = b − n + 1 = 3  {l₄, l₅, l₆}</text><line x1="334" y1="122" x2="368" y2="122" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4,2"/><text x="378" y="126" font-size="11" fill="currentColor">Fundamental cut-set Q₃ isolates twig t₃</text><text x="334" y="150" font-size="10.5" fill="currentColor" opacity="0.85">f-loops: B₄ = {l₄, t₁, t₃}, B₅ = {l₅, t₂, t₃}, B₆ = {l₆, t₁, t₂}</text><text x="334" y="170" font-size="10.5" fill="currentColor" opacity="0.85">Orthogonality: [B_f][Q_f]ᵀ = [0]</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 3.1: Oriented graph partitioned into a spanning tree (solid blue twigs) and co-tree (dashed red links), illustrating a fundamental cut-set Q₃.</figcaption></figure>

#### 3.2 Computer-Based Analysis: PSPICE, MATLAB & SCILAB

**PSPICE Netlist Conventions** (node `0` is mandatory reference ground):
- Passive elements: `R1 1 2 10`, `L1 2 3 0.05 IC=0`, `C1 3 0 100u IC=5`
- Independent sources: `V1 1 0 DC 10`, `V2 1 0 AC 100 30`, `V3 1 0 SIN(0 10 50)`
- Dependent sources: `E` (VCVS), `G` (VCCS), `H` (CCVS), `F` (CCCS)
- Analyses: `.OP`, `.DC V1 0 20 1`, `.AC DEC 20 10 10k`, `.TRAN 0.1m 20m UIC`

```spice
* Series RLC Step Response in PSPICE
V1 1 0 PULSE(0 10 0 1n 1n 100m 200m)
R1 1 2 6
L1 2 3 1 IC=0
C1 3 0 0.1 IC=0
.TRAN 0.02 3 UIC
.END
```

**MATLAB / SCILAB Transient RLC ODE Solution** (state-space form \(x_1 = v_C,\; x_2 = i_L\)):
$$\dot{x}_1 = \frac{1}{C}x_2, \qquad \dot{x}_2 = \frac{1}{L}\big(v_s(t) - R x_2 - x_1\big)$$
```matlab
% MATLAB: Solve series RLC (R=6, L=1, C=0.1, Vs=10 V)
R = 6; L = 1; C = 0.1; Vs = 10;
ode = @(t, x) [x(2)/C; (Vs - R*x(2) - x(1))/L];
[t, x] = ode45(ode, [0 3], [0; 0]);
plot(t, x(:,2)); xlabel('Time (s)'); ylabel('Current i(t) (A)');
% SCILAB equivalent uses ode([0; 0], 0, t, f) with function dx = f(t, x)
```

#### Worked Examples — Module 3

**Example 3.1 (Fundamental Tie-Set & Cut-Set Matrices):** For Fig 3.1 (twigs \(1,2,3\); links \(4,5,6\)), write \(B_f\) and \(Q_f\) and verify \(B_f Q_f^T = 0\).

- **Tie-set orientation (follows each link):**
  - Loop \(l_4\) (\(2 \to 4 \to 1 \to 2\)): \(+l_4, -t_3, -t_1\).
  - Loop \(l_5\) (\(4 \to 3 \to 1 \to 4\)): \(+l_5, -t_2, +t_3\).
  - Loop \(l_6\) (\(2 \to 3 \to 1 \to 2\)): \(+l_6, -t_2, -t_1\).
  $$B_f = \begin{bmatrix} -1 & 0 & -1 & 1 & 0 & 0 \\ 0 & -1 & 1 & 0 & 1 & 0 \\ -1 & -1 & 0 & 0 & 0 & 1 \end{bmatrix}$$
- **Cut-set orientation (follows each twig):**
  - \(Q_1\) (twig \(t_1\), cutting node 2: \(t_1\) enters, \(l_4, l_6\) leave): \(+t_1, +l_4, +l_6\)? With twig \(t_1\) directed \(2\to 1\) (leaving node 2), \(l_4\) leaves node 2 and \(l_6\) leaves node 2, so \([t_1 + l_4 + l_6 = 0] \implies Q_1 = [1, 0, 0, 1, 0, 1]\).
  - \(Q_2\) (twig \(t_2\) entering node 3; \(l_5, l_6\) enter node 3): \([t_2 + l_5 + l_6 = 0] \implies Q_2 = [0, 1, 0, 0, 1, 1]\).
  - \(Q_3\) (twig \(t_3\) entering node 4; \(l_4\) enters, \(l_5\) leaves): \([t_3 + l_4 - l_5 = 0] \implies Q_3 = [0, 0, 1, 1, -1, 0]\).
  $$Q_f = \begin{bmatrix} 1 & 0 & 0 & 1 & 0 & 1 \\ 0 & 1 & 0 & 0 & 1 & 1 \\ 0 & 0 & 1 & 1 & -1 & 0 \end{bmatrix}$$
- **Verification:** Since \(B_t = -Q_l^T = -\begin{bmatrix}1&0&1\\0&1&1\\1&-1&0\end{bmatrix}^T = \begin{bmatrix}-1&0&-1\\0&-1&1\\-1&-1&0\end{bmatrix}\), \(B_f Q_f^T = [0_{3\times 3}]\) identically!

---

### Module 4 — (12hrs)

*Syllabus Coverage:* Coupled circuits – Dot convention – conductively coupled circuit – Ideal transformer – analysis of multi-winding coupled circuits. Analysis of single tuned and double tuned circuits. Steady state solution of circuits with coupled elements. Synthesis: Hurwitz polynomial – Routh's criterion – Positive real function – Synthesis of one port network – LC, RC & RL function.

#### 4.1 Magnetically Coupled Circuits & Dot Convention

- **Mutual inductance \(M\)** & **coupling coefficient \(k\)**: \(M = k\sqrt{L_1 L_2}\), with \(0 \le k \le 1\).
- **Dot Convention:**
  - If currents \(i_1, i_2\) *both enter* (or both leave) dotted terminals, mutual flux aids self-flux \(\implies\) mutual voltage \(+M\frac{di}{dt}\) (series aiding: \(L_{\text{eq}} = L_1 + L_2 + 2M\)).
  - If one enters dotted and the other enters undotted, mutual flux opposes \(\implies\) mutual voltage \(-M\frac{di}{dt}\) (series opposing: \(L_{\text{eq}} = L_1 + L_2 - 2M\)).
- **Conductively Coupled (T-) Equivalent:** For dots on the same (top) side:
  $$L_a = L_1 - M,\qquad L_b = L_2 - M,\qquad L_c = M \;\text{(shunt branch)}$$
  *(For opposite dots, replace \(M\) with \(-M\).)*
- **Ideal Transformer** (\(k=1,\; L_1, L_2 \to \infty,\; n = N_2/N_1\)): \(V_2/V_1 = n,\; I_1/I_2 = n,\; Z_{\text{in}} = Z_L / n^2\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 650 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ct4a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#10b981"/></marker></defs><text x="140" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">Magnetically Coupled</text><line x1="65" y1="55" x2="105" y2="55" stroke="currentColor" stroke-width="1.6"/><path d="M 105 55 C 115 55, 115 72, 105 72 C 115 72, 115 89, 105 89 C 115 89, 115 106, 105 106 C 115 106, 115 123, 105 123" fill="none" stroke="#3b82f6" stroke-width="2"/><line x1="65" y1="123" x2="105" y2="123" stroke="currentColor" stroke-width="1.6"/><circle cx="98" cy="52" r="3.5" fill="#ef4444"/><line x1="140" y1="50" x2="140" y2="128" stroke="currentColor" stroke-width="1.5"/><line x1="146" y1="50" x2="146" y2="128" stroke="currentColor" stroke-width="1.5"/><path d="M 181 55 C 171 55, 171 72, 181 72 C 171 72, 171 89, 181 89 C 171 89, 171 106, 181 106 C 171 106, 171 123, 181 123" fill="none" stroke="#3b82f6" stroke-width="2"/><line x1="181" y1="55" x2="220" y2="55" stroke="currentColor" stroke-width="1.6"/><line x1="181" y1="123" x2="220" y2="123" stroke="currentColor" stroke-width="1.6"/><circle cx="188" cy="52" r="3.5" fill="#ef4444"/><text x="86" y="92" text-anchor="end" font-size="11" fill="#3b82f6">L₁</text><text x="199" y="92" font-size="11" fill="#3b82f6">L₂</text><text x="143" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#ef4444">M (k√L₁L₂)</text><text x="140" y="154" text-anchor="middle" font-size="10.5" fill="currentColor">Same-side dots → +M</text><line x1="255" y1="88" x2="335" y2="88" stroke="#10b981" stroke-width="2" marker-end="url(#ct4a)"/><text x="295" y="79" text-anchor="middle" font-size="10.5" font-weight="600" fill="#10b981">T-Equivalent</text><text x="495" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#10b981">Conductively Coupled</text><line x1="365" y1="58" x2="415" y2="58" stroke="currentColor" stroke-width="1.6"/><path d="M 415 58 Q 422 44 430 58 Q 438 44 446 58 Q 454 44 462 58" fill="none" stroke="#10b981" stroke-width="2"/><text x="438" y="42" text-anchor="middle" font-size="11" fill="#10b981">L₁ − M</text><line x1="462" y1="58" x2="528" y2="58" stroke="currentColor" stroke-width="1.6"/><path d="M 528 58 Q 536 44 544 58 Q 552 44 560 58 Q 568 44 576 58" fill="none" stroke="#10b981" stroke-width="2"/><text x="552" y="42" text-anchor="middle" font-size="11" fill="#10b981">L₂ − M</text><line x1="576" y1="58" x2="625" y2="58" stroke="currentColor" stroke-width="1.6"/><line x1="495" y1="58" x2="495" y2="75" stroke="currentColor" stroke-width="1.6"/><path d="M 495 75 C 507 75, 507 88, 495 88 C 507 88, 507 101, 495 101 C 507 101, 507 114, 495 114" fill="none" stroke="#f59e0b" stroke-width="2"/><line x1="495" y1="114" x2="495" y2="132" stroke="currentColor" stroke-width="1.6"/><text x="515" y="99" font-size="11" font-weight="600" fill="#f59e0b">M</text><line x1="365" y1="132" x2="625" y2="132" stroke="currentColor" stroke-width="1.6"/><text x="495" y="154" text-anchor="middle" font-size="10.5" fill="currentColor">(Opposite dots: replace M with −M)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 4.1: Magnetically coupled coils with dot convention and their equivalent conductively coupled T-network.</figcaption></figure>

#### 4.2 Single-Tuned and Double-Tuned Circuits

- **Single-tuned circuit:** One resonant LC tank couples source to load. Reflected impedance into primary is \(Z_r = \frac{(\omega M)^2}{Z_2}\). Bandwidth \(\text{BW} = f_0/Q\).
- **Double-tuned circuit:** Both primary and secondary are tuned to the same \(\omega_0 = \frac{1}{\sqrt{L_1 C_1}} = \frac{1}{\sqrt{L_2 C_2}}\). The coupling shape depends on **critical coupling** \(k_c = \dfrac{1}{\sqrt{Q_1 Q_2}}\):
  - \(k < k_c\) (**under-coupled**): single narrow low peak.
  - \(k = k_c\) (**critically coupled**): maximum flat-top single peak at \(f_0\).
  - \(k > k_c\) (**over-coupled**): double-humped response with dip at \(f_0\), wider flat passband (used in IF/RF stages).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ct4n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs><line x1="65" y1="180" x2="540" y2="180" stroke="currentColor" stroke-width="1.3" marker-end="url(#ct4n)"/><line x1="65" y1="180" x2="65" y2="25" stroke="currentColor" stroke-width="1.3" marker-end="url(#ct4n)"/><line x1="295" y1="180" x2="295" y2="35" stroke="currentColor" stroke-width="1" stroke-dasharray="4,4" opacity="0.6"/><text x="295" y="198" text-anchor="middle" font-size="11.5" fill="currentColor">f₀ (resonance)</text><text x="546" y="184" font-size="11.5" fill="currentColor">f</text><text x="56" y="34" text-anchor="end" font-size="11.5" fill="currentColor">|I₂|</text><path d="M 110 176 Q 210 170 295 100 Q 380 170 480 176" fill="none" stroke="#3b82f6" stroke-width="2" stroke-dasharray="5,3"/><path d="M 110 176 C 190 172, 240 50, 295 48 C 350 50, 400 172, 480 176" fill="none" stroke="#10b981" stroke-width="2.4"/><path d="M 110 176 C 165 166, 200 48, 232 48 C 260 48, 275 88, 295 88 C 315 88, 330 48, 358 48 C 390 48, 425 166, 480 176" fill="none" stroke="#ef4444" stroke-width="2.2"/><text x="385" y="64" font-size="11" fill="#ef4444" font-weight="600">Over-coupled (k &gt; k_c)</text><text x="305" y="42" font-size="11" fill="#10b981" font-weight="600">Critical (k = k_c)</text><text x="320" y="122" font-size="11" fill="#3b82f6" font-weight="600">Under-coupled (k &lt; k_c)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 4.2: Double-tuned circuit secondary current magnitude versus frequency for under-coupled, critically coupled, and over-coupled conditions.</figcaption></figure>

#### 4.3 One-Port Network Synthesis

- **Hurwitz Polynomial \(P(s)\):** Real polynomial with no roots in the open right half-plane (\(\text{Re}(s) > 0\)) and any \(j\omega\)-axis roots are simple. Test via **continued fraction expansion** of \(m(s)/n(s)\) (even/odd parts): all quotients must be **strictly positive**. (If expansion terminates early, extract the common even factor and check if it is even-Hurwitz.)
- **Routh's Criterion:** Arrange polynomial coefficients in the Routh array; all entries in the first column must be positive (number of sign changes = number of RHP roots).
- **Positive Real Function (PRF):** \(F(s)\) is realizable as a passive one-port driving-point immittance iff: (1) \(F(s)\) is real for real \(s\), and (2) \(\text{Re}[F(s)] \ge 0\) for \(\text{Re}(s) \ge 0\). Equivalently: denominator+numerator Hurwitz, poles on \(j\omega\)-axis simple with positive real residues, and \(\text{Re}[F(j\omega)] \ge 0\) for all \(\omega\).
- **LC, RC, RL Synthesis Forms:**
  - **Foster I / II:** Partial fraction expansion \(\implies\) series impedances (I) or parallel admittances (II).
  - **Cauer I / II:** Continued fraction expansion \(\implies\) ladder network removing poles at \(s=\infty\) (I) or \(s=0\) (II).
  - *Property check:* LC has alternating simple poles/zeros on \(j\omega\)-axis; RC \(Z(s)\) has alternating poles/zeros on negative real axis with **pole closest to origin**; RL \(Z(s)\) has **zero closest to origin**.

#### Worked Examples — Module 4

**Example 4.1 (Hurwitz Test):** Test whether \(P(s) = s^4 + 2s^3 + 3s^2 + 4s + 2\) is Hurwitz.
- Even part \(m(s) = s^4 + 3s^2 + 2\); odd part \(n(s) = 2s^3 + 4s\).
- Continued fraction \(\frac{m(s)}{n(s)}\):
  1. \(\frac{s^4 + 3s^2 + 2}{2s^3 + 4s} = \frac{1}{2}s + \frac{s^2 + 2}{2s^3 + 4s}\).
  2. Next term: \(\frac{2s^3 + 4s}{s^2 + 2} = 2s + 0\) (premature termination!).
- Common factor is \(s^2 + 2\), whose roots are \(\pm j\sqrt{2}\) (simple on \(j\omega\)-axis). Quotient \(P(s)/(s^2+2) = s^2 + 2s + 1 = (s+1)^2\) has roots \(-1, -1\) (strict LHP).
- **Answer:** \(P(s)\) is **modified Hurwitz** (marginally stable; simple \(j\omega\) roots at \(\pm j\sqrt{2}\) and LHP roots at \(-1\)).

**Example 4.2 (Foster I & Cauer I Synthesis of LC Function):** Realize \(Z(s) = \dfrac{s(s^2 + 4)}{(s^2 + 1)(s^2 + 9)}\).
- **Foster I (partial fractions):**
  $$Z(s) = \frac{k_1 s}{s^2 + 1} + \frac{k_2 s}{s^2 + 9}$$
  - \(k_1 = \left.\frac{s^2+4}{s^2+9}\right|_{s^2=-1} = \frac{3}{8}\); \(\quad k_2 = \left.\frac{s^2+4}{s^2+1}\right|_{s^2=-9} = \frac{-5}{-8} = \frac{5}{8}\).
  - Each term \(\frac{k s}{s^2+\omega^2}\) is a parallel LC tank with \(C = 1/k,\; L = k/\omega^2\):
    - Tank 1: \(C_1 = \frac{8}{3}\text{ F},\; L_1 = \frac{3}{8}\text{ H}\).
    - Tank 2: \(C_2 = \frac{8}{5}\text{ F},\; L_2 = \frac{5}{72}\text{ H}\).
- **Answer:** Series connection of parallel tank (\(L_1 = \frac{3}{8}\text{ H}, C_1 = \frac{8}{3}\text{ F}\)) and parallel tank (\(L_2 = \frac{5}{72}\text{ H}, C_2 = \frac{8}{5}\text{ F}\)).

---

### Module 5 — (12hrs)

*Syllabus Coverage:* Review of three phase systems – Analysis with balanced and unbalanced loads. Symmetrical components – Analysis of unbalanced systems using symmetrical components. Neutral shift and Neutral current. Sequence impedances. Power in terms of symmetrical components.

#### 5.1 Three-Phase Balanced & Unbalanced Loads

- **Balanced Star (Y):** \(V_L = \sqrt{3}\,V_{\text{ph}}\), \(I_L = I_{\text{ph}}\), \(I_N = 0\).
- **Balanced Delta (\(\Delta\)):** \(V_L = V_{\text{ph}}\), \(I_L = \sqrt{3}\,I_{\text{ph}}\).
- **Total Balanced Power:** \(P = \sqrt{3}\,V_L I_L \cos\phi\), \(\; Q = \sqrt{3}\,V_L I_L \sin\phi\), \(\; S = \sqrt{3}\,V_L I_L\).
- **Unbalanced Star Load with Floating Neutral (Neutral Shift via Millman's Theorem):**
  $$V_{NO} = \frac{V_R Y_R + V_Y Y_Y + V_B Y_B}{Y_R + Y_Y + Y_B}, \qquad I_R = (V_R - V_{NO})Y_R$$
  If a neutral wire of impedance \(Z_N\) (`Y_N = 1/Z_N`) connects supply neutral \(O\) to load neutral \(N\), add \(Y_N\) to the denominator and neutral current is \(I_N = V_{NO}/Z_N\).

#### 5.2 Symmetrical Components (Fortescue's Theorem)

Define the phase-shift operator \(a = 1\angle 120^\circ = -\frac{1}{2} + j\frac{\sqrt{3}}{2}\) (note: \(a^2 = 1\angle 240^\circ,\; a^3 = 1,\; 1 + a + a^2 = 0\)).
Any unbalanced 3-phase phasor set \((V_a, V_b, V_c)\) decomposes uniquely into **Zero (0)**, **Positive (1)**, and **Negative (2)** sequence components:
$$\begin{bmatrix} V_a \\ V_b \\ V_c \end{bmatrix} = \underbrace{\begin{bmatrix} 1 & 1 & 1 \\ 1 & a^2 & a \\ 1 & a & a^2 \end{bmatrix}}_{A} \begin{bmatrix} V_{a0} \\ V_{a1} \\ V_{a2} \end{bmatrix}, \qquad \begin{bmatrix} V_{a0} \\ V_{a1} \\ V_{a2} \end{bmatrix} = \frac{1}{3}\begin{bmatrix} 1 & 1 & 1 \\ 1 & a & a^2 \\ 1 & a^2 & a \end{bmatrix} \begin{bmatrix} V_a \\ V_b \\ V_c \end{bmatrix}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 650 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="scB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#3b82f6"/></marker><marker id="scR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#ef4444"/></marker><marker id="scG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#10b981"/></marker></defs><rect x="18" y="14" width="190" height="156" rx="8" fill="rgba(59,130,246,0.05)" stroke="rgba(148,163,184,0.35)"/><text x="113" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">Positive Sequence (a-b-c)</text><circle cx="113" cy="98" r="3" fill="currentColor"/><line x1="113" y1="98" x2="165" y2="98" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#scB)"/><line x1="113" y1="98" x2="87" y2="143" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#scB)"/><line x1="113" y1="98" x2="87" y2="53" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#scB)"/><text x="169" y="102" font-size="10.5" fill="#3b82f6">V_a1</text><text x="61" y="149" font-size="10.5" fill="#3b82f6">V_b1</text><text x="61" y="55" font-size="10.5" fill="#3b82f6">V_c1</text><text x="113" y="162" text-anchor="middle" font-size="9.5" fill="currentColor">120° apart, CCW seq.</text><rect x="230" y="14" width="190" height="156" rx="8" fill="rgba(239,68,68,0.05)" stroke="rgba(148,163,184,0.35)"/><text x="325" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ef4444">Negative Sequence (a-c-b)</text><circle cx="325" cy="98" r="3" fill="currentColor"/><line x1="325" y1="98" x2="377" y2="98" stroke="#ef4444" stroke-width="2.2" marker-end="url(#scR)"/><line x1="325" y1="98" x2="299" y2="53" stroke="#ef4444" stroke-width="2.2" marker-end="url(#scR)"/><line x1="325" y1="98" x2="299" y2="143" stroke="#ef4444" stroke-width="2.2" marker-end="url(#scR)"/><text x="381" y="102" font-size="10.5" fill="#ef4444">V_a2</text><text x="273" y="55" font-size="10.5" fill="#ef4444">V_b2</text><text x="273" y="149" font-size="10.5" fill="#ef4444">V_c2</text><text x="325" y="162" text-anchor="middle" font-size="9.5" fill="currentColor">120° apart, reversed seq.</text><rect x="442" y="14" width="190" height="156" rx="8" fill="rgba(16,185,129,0.05)" stroke="rgba(148,163,184,0.35)"/><text x="537" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">Zero Sequence (co-phasal)</text><line x1="478" y1="74" x2="572" y2="74" stroke="#10b981" stroke-width="2.2" marker-end="url(#scG)"/><line x1="478" y1="98" x2="572" y2="98" stroke="#10b981" stroke-width="2.2" marker-end="url(#scG)"/><line x1="478" y1="122" x2="572" y2="122" stroke="#10b981" stroke-width="2.2" marker-end="url(#scG)"/><text x="578" y="78" font-size="10.5" fill="#10b981">V_a0</text><text x="578" y="102" font-size="10.5" fill="#10b981">V_b0</text><text x="578" y="126" font-size="10.5" fill="#10b981">V_c0</text><text x="537" y="162" text-anchor="middle" font-size="9.5" fill="currentColor">Equal mag. &amp; phase; I_N = 3I_a0</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 5.1: Phasor decomposition of an unbalanced three-phase system into positive, negative, and zero symmetrical components.</figcaption></figure>

- **Neutral Current:** \(I_N = I_a + I_b + I_c = 3 I_{a0}\) (only zero-sequence currents flow in the neutral!).
- **Power in Terms of Symmetrical Components:** Because \(A^T A^* = 3I\), total three-phase complex power is:
  $$S_{3\phi} = V_a I_a^* + V_b I_b^* + V_c I_c^* = 3\big(V_{a0} I_{a0}^* + V_{a1} I_{a1}^* + V_{a2} I_{a2}^*\big)$$
- **Sequence Impedances** (for symmetric grounded Y load with neutral impedance \(Z_n\)):
  $$Z_0 = Z_s + 2Z_m + 3Z_n, \qquad Z_1 = Z_2 = Z_s - Z_m$$

#### Worked Examples — Module 5

**Example 5.1 (Symmetrical Components of Unbalanced Currents):** In a 3-phase 4-wire system, \(I_a = 10\angle 0^\circ\text{ A},\; I_b = 12\angle -100^\circ\text{ A},\; I_c = 8\angle 130^\circ\text{ A}\). Find \(I_{a0}, I_{a1}, I_{a2}\) and neutral current \(I_N\).

- **Step-by-step:**
  1. Rectangular form:
     - \(I_a = 10 + j0\)
     - \(I_b = 12(\cos(-100^\circ) + j\sin(-100^\circ)) = -2.084 - j11.818\)
     - \(I_c = 8(\cos 130^\circ + j\sin 130^\circ) = -5.142 + j6.128\)
  2. **Zero sequence:**
     $$I_{a0} = \frac{1}{3}(I_a + I_b + I_c) = \frac{1}{3}(2.774 - j5.690) = 0.925 - j1.897 = 2.11\angle -64.0^\circ\text{ A}$$
     Neutral current: \(I_N = 3I_{a0} = 6.33\angle -64.0^\circ\text{ A}\).
  3. **Positive sequence:**
     - \(a I_b = 12\angle 20^\circ = 11.276 + j4.104\)
     - \(a^2 I_c = 8\angle 370^\circ = 8\angle 10^\circ = 7.878 + j1.389\)
     $$I_{a1} = \frac{1}{3}(10 + 11.276 + 7.878 + j5.493) = 9.718 + j1.831 = 9.89\angle 10.7^\circ\text{ A}$$
  4. **Negative sequence:**
     - \(a^2 I_b = 12\angle 140^\circ = -9.193 + j7.713\)
     - \(a I_c = 8\angle 250^\circ = -2.736 - j7.518\)
     $$I_{a2} = \frac{1}{3}(10 - 9.193 - 2.736 + j0.195) = -0.643 + j0.065 = 0.65\angle 174.2^\circ\text{ A}$$
- **Answer:** \(I_{a0} = 2.11\angle -64.0^\circ\text{ A},\; I_{a1} = 9.89\angle 10.7^\circ\text{ A},\; I_{a2} = 0.65\angle 174.2^\circ\text{ A},\; I_N = 6.33\angle -64.0^\circ\text{ A}\). *(Check: \(I_{a0}+I_{a1}+I_{a2} = 0.925+9.718-0.643 + j(-1.897+1.831+0.065) = 10 + j0 = I_a\)!)*

---

## Practice Problems

1. Find the DC Thevenin equivalent across a \(10\,\Omega\) resistor connected between node \(A\) and ground when \(A\) is fed by \(24\text{ V}\) via \(6\,\Omega\) and \(12\text{ V}\) via \(12\,\Omega\).
   - *Final Answer:* \(V_{\text{th}} = 20\text{ V},\; R_{\text{th}} = 4\,\Omega,\; I_{10\Omega} = 1.43\text{ A}\).
2. A series RC circuit (\(R = 2\text{ k}\Omega,\; C = 5\,\mu\text{F}\)) with \(v_C(0^-) = 4\text{ V}\) is connected to a \(12\text{ V}\) DC step at \(t = 0\). Find \(v_C(t)\).
   - *Final Answer:* \(v_C(t) = 12 - 8\,e^{-100t}\text{ V}\).
3. A connected graph has \(n = 5\) nodes and \(b = 8\) branches. Find the number of twigs, links, independent KCL equations, and independent KVL equations.
   - *Final Answer:* Twigs \(= 4\), Links \(= 4\), KCL eqns \(= 4\), KVL eqns \(= 4\).
4. Two coupled coils have \(L_1 = 0.4\text{ H},\; L_2 = 0.9\text{ H},\; k = 0.5\). Find \(M\) and the total inductance when connected in series aiding and series opposing.
   - *Final Answer:* \(M = 0.3\text{ H}\); Aiding \(= 1.9\text{ H}\); Opposing \(= 0.7\text{ H}\).
5. Compute total three-phase complex power if \(V_{a0} = 20\angle 0^\circ,\; V_{a1} = 220\angle 0^\circ,\; V_{a2} = 30\angle 0^\circ\text{ V}\) and \(I_{a0} = 2\angle -30^\circ,\; I_{a1} = 10\angle -36.87^\circ,\; I_{a2} = 1\angle 0^\circ\text{ A}\).
   - *Final Answer:* \(S_{3\phi} = 5473.9 + j4020\text{ VA}\) (\(P \approx 5.47\text{ kW},\; Q \approx 4.02\text{ kVAR}\)).

---

## Text Books

1. D. Ganesh Rao, R.V. Srinivasa Murthy, Network Analysis, A Simplified Approach, Sanguine Technical Publishers.
2. Samarajit Ghosh, Network Theory, Analysis and Synthesis, PHI

## References

1. Joseph A Edminister, Electric Circuits, Schaum's Outline Series
2. William H Hayt, Jack E Kemmerly, Steven M Durbin, Engineering Circuit analysis, 7e, Tata McGraw Hill Education. New Delhi, 2010
3. Gopal G Bhise, Engg. Network analysis and filter design, Umesh publishers
4. K S Suresh Kumar, Electric circuits and networks , Pearson
5. A Sudhakar, P Shyammohan, Circuits and Networks: Analysis and Synthesis, 4e, Tata McGraw Hill Education, New Delhi, 2010
6. R.K. Bansal, A.K. Goel, M.K. Sharma, MATLAB and its Application in Engineering, Second ,Pearson, 2010.
7. Muhammad H. Rashid, Introduction to PSpice Using Orcad for Circuits and Electronics, Third Edition, PHI 2009.

## Notes & Resources

*Always sanity-check symmetrical component answers with \(I_{a0} + I_{a1} + I_{a2} = I_a\), and verify Thevenin/Norton equivalents against open-circuit and short-circuit limits.*
