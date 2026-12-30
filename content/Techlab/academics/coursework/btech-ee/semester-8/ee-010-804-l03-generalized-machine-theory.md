---
title: "EE 010 804 L03 — Generalized Machine Theory"
linkTitle: "Generalized Machine Theory"
weight: 60
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 804 L03 — Generalized Machine Theory (4 credits)."
tags: ["B.Tech EE", "Semester 8", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---

{{< katex >}}

- **Course Code:** `EE 010 804 L03`
- **Semester:** Semester 8
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture & 2 hours tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (p. 103)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

Objective

To provide the basic ideas of mathematical modelling and analysis of electric machines

### Module I — (12 Hours)

Introduction
Unified approach to the analysis of Electrical Machines-Basic two pole model of rotating
machines-Kron's primitive machine-voltage, power and torque equation-Linear
transformation from 3-phase to 2-phase and from rotating axes to stationary axes-invariance
of power

### Module II — (10 Hours)

DC Machines
Application of generalized theory to separately excited, shunt, series and compound
machines-steady state and transient analysis-sudden short circuit of separately excited
generator

### Module III — (14 Hours)

Poly-phase Synchronous Machines
Generalized machine equations-steady state analysis of salient pole and non-salient pole
machines-phasor diagrams-power angle characteristics-reactive power-short circuit ratio
transient analysis -sudden three phase short circuit at generator terminals-reactance-time
constants-transient power angle characteristics damping and synchronizing torques in small
oscillation stability analysis - application of small oscillation models in power system
dynamics.

### Module IV — (14 Hours)

Induction Machines
Representation of Induction machine using
Generalized machine theory - Formation of general equations - three phase induction motor -
equivalent two phase machine by m.m.f equivalence-voltage equation-steady state analysis-
equivalent circuits-torque slip characteristics-effect of voltage and frequency variations-
electric transients in induction machines-speed control of induction motor-introduction to
vector control-applications in speed control of induction machine

### Module V — (10 Hours)

Representation of single phase Induction motor using Generalized machine theory -
Formation of general equations,-voltage and torque equation-steady state analysis

## Text Books

Generalised Machine Theory: P S Bimbhra

## Notes & Resources

---

### Module I Notes — Unified Approach, Kron's Primitive Machine & Transformations

#### 1.1 Why Generalized Machine Theory? (Kron's Unified Approach)

Conventional machine courses treat DC, synchronous, and induction machines separately using different equivalent circuits. **Gabriel Kron's unified theory** proves that *all* conventional rotating electrical machines are topologically equivalent to a single **2-pole primitive machine** consisting of mutually orthogonal **direct-axis (\(d\))** and **quadrature-axis (\(q\))** windings. Key simplifying assumptions include:
1. Sinusoidally distributed MMF/flux wave in the air gap (neglects space harmonics).
2. Linear magnetic circuit (constant inductances; saturation handled iteratively).
3. Uniform air gap on cylindrical rotors; salient poles represented by unequal \(d\)- and \(q\)-axis reluctances (\(L_{dr} \neq L_{qr}\)).
4. Zero core loss and zero brush contact drop (can be appended externally).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="l03a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker><marker id="l03b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/></marker></defs><text x="370" y="22" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Kron's 2-Pole Primitive Machine (Orthogonal d–q Axes &amp; Pseudo-Stationary Coils)</text><!-- d-axis horizontal --><line x1="80" y1="145" x2="660" y2="145" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#l03a)"/><text x="676" y="149" fill="currentColor" font-size="12" font-weight="700" font-family="sans-serif">d-axis</text><!-- q-axis vertical --><line x1="370" y1="250" x2="370" y2="42" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#l03a)"/><text x="382" y="48" fill="currentColor" font-size="12" font-weight="700" font-family="sans-serif">q-axis</text><!-- Outer Stator Ring --><circle cx="370" cy="145" r="88" fill="none" stroke="currentColor" stroke-width="1.8" opacity="0.5"/><!-- Rotor Circle --><circle cx="370" cy="145" r="52" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="2.2"/><!-- Rotation Arrow --><path d="M 426 112 A 64 64 0 0 1 434 148" fill="none" stroke="#10b981" stroke-width="2" marker-end="url(#l03b)"/><text x="444" y="114" fill="#10b981" font-size="11" font-weight="700" font-family="sans-serif">ω<tspan dy="2" font-size="8">r</tspan></text><!-- ds stator coil (left) --><rect x="190" y="128" width="70" height="34" rx="4" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.8"/><text x="225" y="149" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="700" font-family="serif">d<tspan dy="2" font-size="9">s</tspan></text><line x1="260" y1="145" x2="282" y2="145" stroke="#ef4444" stroke-width="2"/><text x="172" y="149" text-anchor="end" fill="#ef4444" font-size="10" font-family="sans-serif">v<tspan dy="2" font-size="8">ds</tspan><tspan dy="-2">, i</tspan><tspan dy="2" font-size="8">ds</tspan></text><!-- qs stator coil (bottom) --><rect x="335" y="202" width="70" height="28" rx="4" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.8"/><text x="370" y="220" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="700" font-family="serif">q<tspan dy="2" font-size="9">s</tspan></text><text x="458" y="220" fill="#f59e0b" font-size="10" font-family="sans-serif">v<tspan dy="2" font-size="8">qs</tspan><tspan dy="-2">, i</tspan><tspan dy="2" font-size="8">qs</tspan><tspan dy="-2"> (stat.)</tspan></text><!-- Brushes for dr (horizontal) --><rect x="310" y="139" width="12" height="12" fill="#3b82f6"/><rect x="418" y="139" width="12" height="12" fill="#3b82f6"/><text x="345" y="134" fill="#3b82f6" font-size="11" font-weight="700" font-family="serif">d<tspan dy="2" font-size="8">r</tspan></text><!-- Brushes for qr (vertical) --><rect x="364" y="85" width="12" height="12" fill="#8b5cf6"/><rect x="364" y="193" width="12" height="12" fill="#8b5cf6"/><text x="382" y="113" fill="#8b5cf6" font-size="11" font-weight="700" font-family="serif">q<tspan dy="2" font-size="8">r</tspan></text><!-- Legend box --><rect x="510" y="50" width="210" height="72" rx="6" fill="rgba(148,163,184,0.08)" stroke="currentColor" stroke-width="1"/><text x="522" y="69" fill="currentColor" font-size="10" font-weight="700" font-family="sans-serif">Coupling Rules:</text><text x="522" y="85" fill="currentColor" font-size="9.5" font-family="sans-serif">• Transformer: d<tspan dy="2" font-size="7">s</tspan><tspan dy="-2">↔d</tspan><tspan dy="2" font-size="7">r</tspan><tspan dy="-2">, q</tspan><tspan dy="2" font-size="7">s</tspan><tspan dy="-2">↔q</tspan><tspan dy="2" font-size="7">r</tspan><tspan dy="-2"> only</tspan></text><text x="522" y="100" fill="currentColor" font-size="9.5" font-family="sans-serif">• Rotational (ω<tspan dy="2" font-size="7">r</tspan><tspan dy="-2">): d-flux → q</tspan><tspan dy="2" font-size="7">r</tspan><tspan dy="-2"> EMF</tspan></text><text x="522" y="114" fill="currentColor" font-size="9.5" font-family="sans-serif">• Orthogonal coils: M<tspan dy="2" font-size="7">dq</tspan><tspan dy="-2"> = 0</tspan></text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 1.1: Kron's 2-pole primitive machine with stationary stator coils (d<sub>s</sub>, q<sub>s</sub>) and commutator pseudo-stationary rotor coils (d<sub>r</sub>, q<sub>r</sub>) producing constant-inductance impedance matrix [Z].</figcaption></figure>

#### 1.2 Voltage, Power & Electromagnetic Torque Equations

In Kron's 4-coil primitive machine \(\mathbf{i} = [i_{ds},\, i_{qs},\, i_{dr},\, i_{qr}]^T\), defining \(p = \frac{d}{dt}\):
$$\begin{bmatrix} v_{ds} \\ v_{qs} \\ v_{dr} \\ v_{qr} \end{bmatrix} = \begin{bmatrix} R_{ds} + L_{ds} p & 0 & M_d p & 0 \\ 0 & R_{qs} + L_{qs} p & 0 & M_q p \\ M_d p & \omega_r M_q & R_{dr} + L_{dr} p & \omega_r L_{qr} \\ -\omega_r M_d & M_q p & -\omega_r L_{dr} & R_{qr} + L_{qr} p \end{bmatrix} \begin{bmatrix} i_{ds} \\ i_{qs} \\ i_{dr} \\ i_{qr} \end{bmatrix}$$
In compact matrix form:
$$\mathbf{v} = \big(\mathbf{R} + \mathbf{L}\, p + \omega_r\, \mathbf{G}\big)\,\mathbf{i}$$
where \(\mathbf{R}\) is resistance, \(\mathbf{L}\) is transformer inductance, and \(\mathbf{G}\) is the **rotational (speed) inductance matrix** (non-zero only in rotor rows).

- **Instantaneous input power:**
  $$P_{\text{in}} = \mathbf{v}^T \mathbf{i} = \underbrace{\mathbf{i}^T \mathbf{R}\, \mathbf{i}}_{\text{copper loss}} + \underbrace{\mathbf{i}^T \mathbf{L}\, p\mathbf{i}}_{\text{rate of magnetic energy}} + \underbrace{\omega_r\, \mathbf{i}^T \mathbf{G}\, \mathbf{i}}_{\text{mechanical output power}}$$
- **Electromagnetic Torque** (for \(P\) poles, mechanical speed \(\omega_m = \frac{2}{P}\omega_r\)):
  $$T_e = \frac{P}{2}\,\mathbf{i}^T \mathbf{G}\, \mathbf{i} = \frac{P}{2}\left[ \psi_{dr} i_{qr} - \psi_{qr} i_{dr} \right] = \frac{P}{2}\left[ (M_d i_{ds} + L_{dr} i_{dr}) i_{qr} - (M_q i_{qs} + L_{qr} i_{qr}) i_{dr} \right]$$

#### 1.3 Linear Transformations (Clarke & Park) & Power Invariance

To eliminate time-varying inductances \(L(\theta)\) in 3-phase AC machines, we apply a two-stage linear transformation \(\mathbf{i}_{abc} = \mathbf{C}\,\mathbf{i}_{dq0}\) (with **power-invariant** scaling \(\sqrt{2/3}\) so that \(\mathbf{C}^{-1} = \mathbf{C}^T\), i.e., \(\mathbf{C}\) is orthogonal, preserving \(\mathbf{v}_{abc}^T \mathbf{i}_{abc} = \mathbf{v}_{dq0}^T \mathbf{i}_{dq0}\)):

1. **Clarke Transformation (3-phase \(abc\) → Stationary 2-phase \(\alpha\beta 0\)):**
   $$\begin{bmatrix} i_\alpha \\ i_\beta \\ i_0 \end{bmatrix} = \sqrt{\frac{2}{3}} \begin{bmatrix} 1 & -\frac{1}{2} & -\frac{1}{2} \\ 0 & \frac{\sqrt{3}}{2} & -\frac{\sqrt{3}}{2} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix} \begin{bmatrix} i_a \\ i_b \\ i_c \end{bmatrix}$$
2. **Park's Transformation (Stationary \(\alpha\beta\) → Rotating \(dq\) at angle \(\theta\)):**
   $$\begin{bmatrix} i_d \\ i_q \end{bmatrix} = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix} \begin{bmatrix} i_\alpha \\ i_\beta \end{bmatrix}$$

**Condition for Power Invariance:** If \(\mathbf{i} = \mathbf{C}\,\mathbf{i}'\), then power invariance \(\mathbf{v}^T \mathbf{i} = (\mathbf{v}')^T \mathbf{i}'\) requires \(\mathbf{v}' = \mathbf{C}^T \mathbf{v}\) and transforms the impedance matrix congruently: \(\mathbf{Z}' = \mathbf{C}^T \mathbf{Z}\, \mathbf{C}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="l03x" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker><marker id="l03c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/></marker></defs><text x="380" y="22" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Reference-Frame Transformations: (a, b, c) → (α, β) → Rotating (d, q)</text><!-- Panel 1: abc --><text x="130" y="206" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" font-family="sans-serif">3-Phase (a, b, c)</text><line x1="130" y1="120" x2="205" y2="120" stroke="#ef4444" stroke-width="2" marker-end="url(#l03x)"/><text x="212" y="124" fill="#ef4444" font-size="11" font-weight="700" font-family="sans-serif">a</text><line x1="130" y1="120" x2="92" y2="56" stroke="#10b981" stroke-width="2" marker-end="url(#l03x)"/><text x="82" y="54" fill="#10b981" font-size="11" font-weight="700" font-family="sans-serif">b (120°)</text><line x1="130" y1="120" x2="92" y2="182" stroke="#3b82f6" stroke-width="2" marker-end="url(#l03x)"/><text x="72" y="190" fill="#3b82f6" font-size="11" font-weight="700" font-family="sans-serif">c (240°)</text><!-- Arrow 1 --><line x1="226" y1="120" x2="278" y2="120" stroke="#3b82f6" stroke-width="2" marker-end="url(#l03c)"/><text x="252" y="110" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700" font-family="sans-serif">Clarke</text><!-- Panel 2: alpha-beta --><text x="375" y="206" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" font-family="sans-serif">Stationary (α, β)</text><line x1="320" y1="120" x2="455" y2="120" stroke="#ef4444" stroke-width="2" marker-end="url(#l03x)"/><text x="462" y="124" fill="#ef4444" font-size="11" font-weight="700" font-family="sans-serif">α</text><line x1="375" y1="176" x2="375" y2="50" stroke="#10b981" stroke-width="2" marker-end="url(#l03x)"/><text x="383" y="55" fill="#10b981" font-size="11" font-weight="700" font-family="sans-serif">β (90°)</text><!-- Arrow 2 --><line x1="478" y1="120" x2="530" y2="120" stroke="#3b82f6" stroke-width="2" marker-end="url(#l03c)"/><text x="504" y="110" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700" font-family="sans-serif">Park (θ)</text><!-- Panel 3: dq rotating --><text x="640" y="206" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" font-family="sans-serif">Rotating (d, q) at ω</text><line x1="585" y1="120" x2="705" y2="120" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3"/><line x1="640" y1="170" x2="640" y2="55" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3"/><line x1="640" y1="120" x2="702" y2="85" stroke="#8b5cf6" stroke-width="2.4" marker-end="url(#l03x)"/><text x="710" y="84" fill="#8b5cf6" font-size="11" font-weight="700" font-family="sans-serif">d</text><line x1="640" y1="120" x2="605" y2="58" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#l03x)"/><text x="595" y="56" fill="#f59e0b" font-size="11" font-weight="700" font-family="sans-serif">q</text><path d="M 676 120 A 36 36 0 0 0 671 102" fill="none" stroke="currentColor" stroke-width="1.3"/><text x="684" y="112" fill="currentColor" font-size="10" font-family="serif">θ</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 1.2: Orthogonal power-invariant Clarke (abc → αβ) and Park (αβ → dq) transformations aligning the rotating d-axis at electrical angle θ = ∫ω dt.</figcaption></figure>

#### Worked Example 1.1 — Power-Invariant Clarke Transformation & Kron Torque
**Given:** (a) Three-phase balanced currents at \(t=0\) are \(i_a = 10\,\text{A},\, i_b = -5\,\text{A},\, i_c = -5\,\text{A}\). Find \(i_\alpha, i_\beta, i_0\) using power-invariant Clarke transformation and verify norm invariance. (b) A 2-pole Kron primitive machine has \(M_d = 0.5\,\text{H}\), \(L_{dr} = 0.6\,\text{H}\), \(L_{qr} = 0.3\,\text{H}\), \(i_{ds} = 2\,\text{A}\), \(i_{qs} = 0\), \(i_{dr} = 10\,\text{A}\), \(i_{qr} = 6\,\text{A}\). Find electromagnetic torque \(T_e\).

**Step-by-step calculation:**
1. **Clarke transformation:**
   $$i_\alpha = \sqrt{\frac{2}{3}}\left[10 - \frac{1}{2}(-5) - \frac{1}{2}(-5)\right] = \sqrt{\frac{2}{3}}(15) = 12.2474\,\text{A}$$
   $$i_\beta = \sqrt{\frac{2}{3}}\left[\frac{\sqrt{3}}{2}(-5) - \frac{\sqrt{3}}{2}(-5)\right] = 0\,\text{A}, \qquad i_0 = \sqrt{\frac{1}{3}}(10 - 5 - 5) = 0\,\text{A}$$
   Norm check: \(i_a^2 + i_b^2 + i_c^2 = 100 + 25 + 25 = 150\); \(i_\alpha^2 + i_\beta^2 + i_0^2 = (12.2474)^2 = 150\). (Power invariant!)
2. **Kron torque** (\(P = 2 \implies P/2 = 1\)):
   $$T_e = (M_d i_{ds} + L_{dr} i_{dr}) i_{qr} - (M_q i_{qs} + L_{qr} i_{qr}) i_{dr} = (0.5 \times 2 + 0.6 \times 10)(6) - (0.3 \times 6)(10) = 42 - 18 = 24\,\text{N·m}$$

**Answer:** (a) \(i_\alpha = 12.25\,\text{A},\, i_\beta = 0,\, i_0 = 0\); (b) \(T_e = 24.0\,\text{N·m}\).

---

### Module II Notes — DC Machines (Steady-State & Transient Analysis)

A standard DC machine uses only **two coils** from Kron's primitive machine: the stator field coil \(d_s\) (renamed \(f\)) and the rotor armature brush coil \(q_r\) (renamed \(a\)). With \(M_d = G_{af}\):
$$\begin{bmatrix} v_f \\ v_a \end{bmatrix} = \begin{bmatrix} R_f + L_f p & 0 \\ -G_{af}\omega_r & R_a + L_a p \end{bmatrix} \begin{bmatrix} i_f \\ i_a \end{bmatrix} \quad (\text{motor convention: } +G_{af}\omega_r\text{ back-EMF})$$
Electromagnetic torque: \(T_e = G_{af}\, i_f\, i_a = K_t\, i_f\, i_a\).

**Connection Matrices (Kron's Reduction for DC Machine Types):**
- **Separately Excited:** \(v_f = V_f,\; v_a = V_a\) (independent \(i_f, i_a\)).
- **Shunt:** \(i_f, i_a\) in parallel across \(V_t \implies v_f = v_a = V_t\).
- **Series:** \(i_f = i_a = i \implies \mathbf{C} = [1,\, 1]^T \implies V_t = \big[(R_a + R_f) + (L_a + L_f)p + G_{af}\omega_r\big]i\).
- **Compound (Cumulative/Differential):** Add series field \(s\) on \(d\)-axis: \(E = (G_{af} i_f \pm G_{as} i_a)\omega_r\).

**Sudden Short-Circuit of a Separately Excited DC Generator:**
Initially running at no-load voltage \(E_0 = G_{af} i_{f0} \omega_r\), the armature terminals are abruptly shorted (\(v_a = 0\)) at \(t = 0\):
$$0 = -E_0 + (R_a + L_a p)\,i_a \implies i_a(t) = \frac{E_0}{R_a}\left(1 - e^{-t/\tau_a}\right), \qquad \tau_a = \frac{L_a}{R_a}$$
*(If speed drops due to finite inertia or armature reaction demagnetizes the field, the peak transient current overshoots its steady value and decays slowly along the field time constant \(\tau_f\).)*

#### Worked Example 2.1 — Sudden Short-Circuit of a Separately Excited DC Generator
**Given:** A separately excited DC generator has \(R_a = 0.2\,\Omega\), \(L_a = 0.02\,\text{H}\), \(G_{af} i_f = 1.0\,\text{V/(rad/s)}\), and constant speed \(\omega_r = 150\,\text{rad/s}\). At \(t=0\), a solid short circuit occurs across the armature terminals. Find the steady-state short-circuit current, armature time constant, and \(i_a\) at \(t = 0.05\,\text{s}\).

**Step-by-step calculation:**
1. Generated EMF: \(E_0 = 1.0 \times 150 = 150\,\text{V}\).
2. Steady-state fault current: \(I_{\text{ss}} = \frac{E_0}{R_a} = \frac{150}{0.2} = 750\,\text{A}\).
3. Armature time constant: \(\tau_a = \frac{L_a}{R_a} = \frac{0.02}{0.2} = 0.1\,\text{s}\).
4. Current at \(t = 0.05\,\text{s}\): \(i_a(0.05) = 750(1 - e^{-0.05/0.1}) = 750(1 - 0.6065) = 295.1\,\text{A}\).

**Answer:** \(I_{\text{ss}} = 750\,\text{A}\), \(\tau_a = 0.1\,\text{s}\), \(i_a(0.05\,\text{s}) = 295.1\,\text{A}\).

---

### Module III Notes — Poly-Phase Synchronous Machines

#### 3.1 Generalized \(d\)–\(q\) Equations & Salient-Pole Steady-State Phasor Diagram

Transforming the 3-phase armature windings into the rotor-attached \(d\)–\(q\) frame (generator sign convention) yields Park's voltage equations (with optional damper windings \(kd, kq\)):
$$v_d = -R_a i_d + p\psi_d - \omega_r \psi_q, \qquad v_q = -R_a i_q + p\psi_q + \omega_r \psi_d$$
In steady state (\(p = 0\), neglecting \(R_a\)) with \(V_d = -V\sin\delta\), \(V_q = V\cos\delta\), \(I_d = I_a\sin(\delta+\phi)\), \(I_q = I_a\cos(\delta+\phi)\):
$$\tan\delta = \frac{I_a X_q \cos\phi \mp R_a I_a \sin\phi}{V + I_a X_q \sin\phi \pm R_a I_a \cos\phi}, \qquad E_f = V\cos\delta + I_d X_d$$
**Power–Angle Characteristic & Reactive Power:**
$$P_e = \underbrace{\frac{E_f V}{X_d}\sin\delta}_{\text{excitation power}} + \underbrace{\frac{V^2}{2}\left(\frac{1}{X_q} - \frac{1}{X_d}\right)\sin 2\delta}_{\text{reluctance power}}, \qquad Q_e = \frac{E_f V}{X_d}\cos\delta - V^2\left(\frac{\cos^2\delta}{X_d} + \frac{\sin^2\delta}{X_q}\right)$$
*(For a non-salient/cylindrical rotor machine, \(X_d = X_q = X_s\), so the reluctance term vanishes.)*
**Short Circuit Ratio (SCR):** \(\text{SCR} = \frac{I_{f,\text{rated } V \text{ OC}}}{I_{f,\text{rated } I \text{ SC}}} \approx \frac{1}{X_{d(\text{pu})}}\). High SCR improves steady-state stability and voltage regulation.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="l03p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker><marker id="l03pb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/></marker><marker id="l03pr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"/></marker></defs><text x="390" y="22" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Salient-Pole Synchronous Generator: Phasor Diagram &amp; Power–Angle Curve</text><!-- Left: Phasor Diagram --><line x1="70" y1="210" x2="310" y2="210" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3"/><text x="318" y="213" fill="currentColor" font-size="9.5" font-family="sans-serif">d-axis</text><!-- Origin O(110, 210), q-axis tilted at delta=25deg from vertical? Draw V horizontal reference, q-axis tilted up-right by delta --><line x1="110" y1="210" x2="265" y2="210" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#l03pb)"/><text x="272" y="214" fill="#3b82f6" font-size="11" font-weight="700" font-family="sans-serif">V</text><!-- Ia lagging by phi --><line x1="110" y1="210" x2="185" y2="245" stroke="#10b981" stroke-width="2" marker-end="url(#l03p)"/><text x="192" y="250" fill="#10b981" font-size="11" font-weight="700" font-family="sans-serif">I<tspan dy="2" font-size="8">a</tspan></text><!-- Ef tilted by delta --><line x1="110" y1="210" x2="245" y2="80" stroke="#ef4444" stroke-width="2.4" marker-end="url(#l03pr)"/><text x="252" y="78" fill="#ef4444" font-size="11" font-weight="700" font-family="sans-serif">E<tspan dy="2" font-size="8">f</tspan><tspan dy="-2"> (q-axis)</tspan></text><!-- jIdXd + jIqXq approximate visual --><line x1="265" y1="210" x2="290" y2="148" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4,2" marker-end="url(#l03p)"/><text x="296" y="176" fill="#f59e0b" font-size="9.5" font-family="sans-serif">jI<tspan dy="2" font-size="7">q</tspan><tspan dy="-2">X</tspan><tspan dy="2" font-size="7">q</tspan></text><line x1="290" y1="148" x2="245" y2="80" stroke="#8b5cf6" stroke-width="1.8" stroke-dasharray="4,2" marker-end="url(#l03p)"/><text x="278" y="110" fill="#8b5cf6" font-size="9.5" font-family="sans-serif">jI<tspan dy="2" font-size="7">d</tspan><tspan dy="-2">X</tspan><tspan dy="2" font-size="7">d</tspan></text><path d="M 155 210 A 45 45 0 0 0 142 178" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="158" y="192" fill="currentColor" font-size="10" font-family="serif">δ</text><path d="M 145 210 A 35 35 0 0 1 140 224" fill="none" stroke="#10b981" stroke-width="1.2"/><text x="148" y="228" fill="#10b981" font-size="10" font-family="serif">φ</text><!-- Right: Power-Angle Curve --><line x1="410" y1="215" x2="750" y2="215" stroke="currentColor" stroke-width="1.6" marker-end="url(#l03p)"/><line x1="410" y1="215" x2="410" y2="48" stroke="currentColor" stroke-width="1.6" marker-end="url(#l03p)"/><text x="752" y="219" fill="currentColor" font-size="11" font-family="serif">δ</text><text x="398" y="55" text-anchor="end" fill="currentColor" font-size="11" font-family="sans-serif">P<tspan dy="2" font-size="8">e</tspan></text><text x="570" y="232" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">90°</text><text x="730" y="232" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">180°</text><!-- Fundamental sin(delta) --><path d="M 410 215 Q 490 100 570 100 T 730 215" fill="none" stroke="#3b82f6" stroke-width="1.8" stroke-dasharray="5,3"/><text x="645" y="142" fill="#3b82f6" font-size="9.5" font-family="sans-serif">E<tspan dy="2" font-size="7">f</tspan><tspan dy="-2">V/X</tspan><tspan dy="2" font-size="7">d</tspan><tspan dy="-2"> sinδ</tspan></text><!-- Reluctance sin(2delta) --><path d="M 410 215 Q 450 175 490 175 Q 530 175 570 215 Q 610 255 650 255 Q 690 255 730 215" fill="none" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="3,2"/><text x="646" y="246" fill="#f59e0b" font-size="9" font-family="sans-serif">Reluctance (sin 2δ)</text><!-- Total Salient Curve --><path d="M 410 215 C 455 100 510 56 545 64 C 585 75 635 190 730 215" fill="none" stroke="#ef4444" stroke-width="2.5"/><text x="530" y="54" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700" font-family="sans-serif">Total P<tspan dy="2" font-size="8">e</tspan><tspan dy="-2">(δ), peak δ &lt; 90°</tspan></text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 3.1: Salient-pole synchronous generator lagging phasor diagram (left) and power–angle characteristic decomposed into excitation and reluctance torque components (right).</figcaption></figure>

#### 3.2 Sudden 3-Phase Short-Circuit & Small-Oscillation Stability

When a sudden 3-phase short circuit occurs at the unloaded terminals of a synchronous generator, damper and field windings oppose abrupt flux changes (constant-flux-linkage theorem), producing three distinct current decay regimes:
$$I_{\text{rms}}(t) = E_0 \left[ \left(\frac{1}{X_d''} - \frac{1}{X_d'}\right) e^{-t/T_d''} + \left(\frac{1}{X_d'} - \frac{1}{X_d}\right) e^{-t/T_d'} + \frac{1}{X_d} \right]$$
- **Subtransient (\(t = 0^+\)):** Governed by \(X_d''\) and damper time constant \(T_d'' \approx 0.03\text{–}0.05\,\text{s}\).
- **Transient:** Governed by \(X_d'\) and field time constant \(T_d' \approx 0.5\text{–}2\,\text{s}\).
- **Steady-State:** Governed by synchronous reactance \(X_d\).
- **DC Offset:** Decays with armature time constant \(T_a \approx 0.1\text{–}0.3\,\text{s}\) (max peak asymmetric current \(\approx 1.8 \sqrt{2}\, I''\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="l03s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker></defs><text x="380" y="20" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Symmetrical Armature Current Envelope During Sudden 3-Phase Short Circuit</text><line x1="60" y1="125" x2="720" y2="125" stroke="currentColor" stroke-width="1.4" marker-end="url(#l03s)"/><line x1="60" y1="205" x2="60" y2="40" stroke="currentColor" stroke-width="1.4" marker-end="url(#l03s)"/><text x="730" y="129" fill="currentColor" font-size="11" font-family="sans-serif">t</text><text x="48" y="45" text-anchor="end" fill="currentColor" font-size="11" font-family="sans-serif">i<tspan dy="2" font-size="8">sc</tspan></text><!-- Envelope Top/Bottom --><path d="M 60 48 Q 105 90 190 102 T 700 112" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,3"/><path d="M 60 202 Q 105 160 190 148 T 700 138" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,3"/><!-- AC Sine inside envelope (stylized) --><path d="M60,125 L68,55 L76,195 L84,65 L92,185 L100,74 L108,176 L116,82 L124,168 L132,88 L140,162 L148,93 L156,157 L164,97 L172,153 L180,99 L188,151 L196,102 L204,148 L212,104 L220,146 L230,105 L240,145 L250,106 L260,144 L272,107 L284,143 L296,108 L308,142 L320,108 L332,142 L344,109 L356,141 L368,109 L380,141 L392,110 L404,140 L416,110 L428,140 L440,111 L452,139 L464,111 L476,139 L488,111 L500,139 L512,112 L524,138 L536,112 L548,138 L560,112 L572,138 L584,112 L596,138 L608,112 L620,138 L632,112 L644,138 L656,112 L668,138 L680,112 L692,138" fill="none" stroke="#3b82f6" stroke-width="1.3"/><!-- Regime dividers --><line x1="150" y1="42" x2="150" y2="202" stroke="currentColor" stroke-width="1" stroke-dasharray="2,3" opacity="0.6"/><line x1="420" y1="42" x2="420" y2="202" stroke="currentColor" stroke-width="1" stroke-dasharray="2,3" opacity="0.6"/><text x="105" y="54" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700" font-family="sans-serif">Subtransient</text><text x="105" y="66" text-anchor="middle" fill="#ef4444" font-size="9" font-family="sans-serif">(X<tspan dy="2" font-size="7">d</tspan><tspan dy="-2">″, T</tspan><tspan dy="2" font-size="7">d</tspan><tspan dy="-2">″)</tspan></text><text x="285" y="54" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700" font-family="sans-serif">Transient</text><text x="285" y="66" text-anchor="middle" fill="#f59e0b" font-size="9" font-family="sans-serif">(X<tspan dy="2" font-size="7">d</tspan><tspan dy="-2">′, T</tspan><tspan dy="2" font-size="7">d</tspan><tspan dy="-2">′)</tspan></text><text x="560" y="54" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700" font-family="sans-serif">Steady-State</text><text x="560" y="66" text-anchor="middle" fill="#10b981" font-size="9" font-family="sans-serif">(X<tspan dy="2" font-size="7">d</tspan><tspan dy="-2">)</tspan></text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 3.2: Three-stage symmetrical short-circuit current envelope decaying from subtransient (I″) through transient (I′) to sustained steady-state (I<sub>ss</sub>).</figcaption></figure>

**Small-Oscillation Stability (Synchronizing & Damping Torques):**
Linearizing the swing equation around \(\delta_0\) yields \(J \frac{d^2(\Delta\delta)}{dt^2} + T_D \frac{d(\Delta\delta)}{dt} + T_S \Delta\delta = 0\):
- **Synchronizing Torque Coefficient (\(T_S\)):** Component in phase with \(\Delta\delta\); positive \(T_S\) prevents non-oscillatory drift.
- **Damping Torque Coefficient (\(T_D\)):** Component in phase with \(\Delta\omega\) (provided by damper windings & PSS); positive \(T_D\) damps out hunting oscillations.

#### Worked Example 3.1 — Salient-Pole Synchronous Generator Analysis
**Given:** A salient-pole synchronous generator operates at \(V = 1.0\,\text{pu}\), \(I_a = 1.0\,\text{pu}\) at \(0.8\,\text{pf lagging}\), with \(X_d = 1.2\,\text{pu}\), \(X_q = 0.8\,\text{pu}\), and \(R_a = 0\). Find load angle \(\delta\), \(I_d\), \(I_q\), excitation EMF \(E_f\), and check \(P_e\).

**Step-by-step calculation:**
1. \(\phi = \cos^{-1}(0.8) = 36.87^\circ\) (\(\sin\phi = 0.6\)).
2. \(\tan\delta = \frac{1.0(0.8)(0.8)}{1.0 + 1.0(0.8)(0.6)} = \frac{0.64}{1.48} = 0.4324 \implies \delta = 23.39^\circ\).
3. \(I_d = I_a \sin(\delta + \phi) = \sin(60.26^\circ) = 0.8682\,\text{pu}\); \(I_q = \cos(60.26^\circ) = 0.4961\,\text{pu}\).
4. \(E_f = V\cos\delta + I_d X_d = 1.0(0.9178) + 0.8682(1.2) = 1.960\,\text{pu}\).
5. Power check: \(P_e = \frac{1.960(1)}{1.2}\sin(23.39^\circ) + \frac{1}{2}\left(\frac{1}{0.8}-\frac{1}{1.2}\right)\sin(46.78^\circ) = 0.648 + 0.152 = 0.800\,\text{pu}\) (exact match to \(VI_a\cos\phi = 0.800\)).

**Answer:** \(\delta = 23.39^\circ\), \(I_d = 0.868\,\text{pu}\), \(I_q = 0.496\,\text{pu}\), \(E_f = 1.960\,\text{pu}\).

#### Worked Example 3.2 — Sudden 3-Phase Short-Circuit Currents
**Given:** A \(100\,\text{MVA}\), \(11\,\text{kV}\) generator has \(X_d'' = 0.15\,\text{pu}\), \(X_d' = 0.25\,\text{pu}\), and \(X_d = 1.2\,\text{pu}\). Find initial symmetrical subtransient, transient, steady-state RMS currents, and maximum asymmetrical peak current (doubling factor 1.8).

**Step-by-step calculation:**
1. Base current: \(I_{\text{base}} = \frac{100 \times 10^6}{\sqrt{3} \times 11 \times 10^3} = 5248.6\,\text{A}\).
2. \(I'' = \frac{5248.6}{0.15} = 34{,}991\,\text{A}\), \(I' = \frac{5248.6}{0.25} = 20{,}995\,\text{A}\), \(I_{\text{ss}} = \frac{5248.6}{1.2} = 4374\,\text{A}\).
3. Max peak asymmetrical current: \(I_{\text{peak}} = 1.8 \sqrt{2}\, I'' = 1.8 \times 1.4142 \times 34{,}991 = 89{,}072\,\text{A}\).

**Answer:** \(I'' = 35.0\,\text{kA}\), \(I' = 21.0\,\text{kA}\), \(I_{\text{ss}} = 4.37\,\text{kA}\), \(I_{\text{peak}} = 89.1\,\text{kA}\).

---

### Module IV Notes — Induction Machines & Vector Control

Transforming a symmetrical 3-phase induction motor into an equivalent 2-phase machine by MMF equivalence (with slip \(s = \frac{\omega_s - \omega_r}{\omega_s}\)) in the **synchronously rotating \(d\)–\(q\) reference frame** produces constant DC steady-state quantities and allows instantaneous torque decoupling:
$$v_{ds} = R_s i_{ds} + p\psi_{ds} - \omega_s \psi_{qs}, \qquad v_{qs} = R_s i_{qs} + p\psi_{qs} + \omega_s \psi_{ds}$$
$$0 = R_r i_{dr} + p\psi_{dr} - (\omega_s - \omega_r)\psi_{qr}, \qquad 0 = R_r i_{qr} + p\psi_{qr} + (\omega_s - \omega_r)\psi_{dr}$$
**Electromagnetic Torque:** \(T_e = \frac{3}{2}\frac{P}{2} M \big(i_{qs} i_{dr} - i_{ds} i_{qr}\big) = \frac{P_{ag}}{\omega_s}\).

**Steady-State Torque–Slip Relation** (approximate equivalent circuit):
$$T_e = \frac{3 V_1^2 (R_2'/s)}{\omega_s \left[(R_1 + R_2'/s)^2 + (X_1 + X_2')^2\right]}, \quad s_{\max} = \frac{R_2'}{\sqrt{R_1^2 + (X_1+X_2')^2}}, \quad T_{\max} = \frac{3 V_1^2}{2\omega_s\left[R_1 + \sqrt{R_1^2 + (X_1+X_2')^2}\right]}$$
- **\(V/f\) Control:** Keeps air-gap flux \(\Phi \propto V/f\) constant below base speed, delivering constant maximum torque across speed.
- **Vector Control / Field-Oriented Control (FOC):** Aligns the rotating \(d\)-axis strictly along the **rotor flux vector** (\(\psi_{qr} = 0\)). Then \(i_{ds}\) independently controls **flux** (\(\psi_{dr} = M i_{ds}\)) and \(i_{qs}\) independently controls **torque** (\(T_e = K_t \psi_{dr} i_{qs}\)) — making the AC induction motor respond dynamically like a **separately excited DC motor**!

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 800 210" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="l03f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker></defs><text x="400" y="20" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Field-Oriented (Vector) Control of a 3-Phase Induction Motor</text><!-- Blocks --><rect x="20" y="68" width="110" height="58" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/><text x="75" y="90" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700" font-family="sans-serif">PI Controllers</text><text x="75" y="106" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">i<tspan dy="2" font-size="7">ds</tspan><tspan dy="-2">* (Flux)</tspan></text><text x="75" y="119" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">i<tspan dy="2" font-size="7">qs</tspan><tspan dy="-2">* (Torque)</tspan></text><line x1="130" y1="97" x2="162" y2="97" stroke="currentColor" stroke-width="1.5" marker-end="url(#l03f)"/><rect x="164" y="68" width="118" height="58" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.6"/><text x="223" y="90" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700" font-family="sans-serif">Inverse Park</text><text x="223" y="106" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">dq → αβ</text><text x="223" y="119" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">(using θ<tspan dy="2" font-size="7">e</tspan><tspan dy="-2">)</tspan></text><line x1="282" y1="97" x2="314" y2="97" stroke="currentColor" stroke-width="1.5" marker-end="url(#l03f)"/><rect x="316" y="68" width="110" height="58" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/><text x="371" y="90" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700" font-family="sans-serif">SVPWM</text><text x="371" y="106" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">3-Φ VSI</text><text x="371" y="119" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">Inverter</text><line x1="426" y1="97" x2="462" y2="97" stroke="currentColor" stroke-width="1.5" marker-end="url(#l03f)"/><rect x="464" y="68" width="118" height="58" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/><text x="523" y="90" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700" font-family="sans-serif">3-Φ Induction</text><text x="523" y="106" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">Motor</text><text x="523" y="119" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">(ω<tspan dy="2" font-size="7">r</tspan><tspan dy="-2">, i</tspan><tspan dy="2" font-size="7">abc</tspan><tspan dy="-2">)</tspan></text><!-- Feedback --><polyline points="523,126 523,166 432,166" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#l03f)"/><rect x="292" y="146" width="138" height="40" rx="6" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.5"/><text x="361" y="164" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700" font-family="sans-serif">Clarke + Park (θ<tspan dy="2" font-size="7">e</tspan><tspan dy="-2">)</tspan></text><text x="361" y="178" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">i<tspan dy="2" font-size="7">abc</tspan><tspan dy="-2"> → i</tspan><tspan dy="2" font-size="7">ds</tspan><tspan dy="-2">, i</tspan><tspan dy="2" font-size="7">qs</tspan></text><polyline points="292,166 75,166 75,128" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#l03f)"/><rect x="612" y="72" width="166" height="50" rx="6" fill="rgba(148,163,184,0.1)" stroke="currentColor" stroke-width="1.2"/><text x="695" y="92" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700" font-family="sans-serif">Slip / Flux Estimator</text><text x="695" y="108" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">θ<tspan dy="2" font-size="7">e</tspan><tspan dy="-2"> = ∫(ω</tspan><tspan dy="2" font-size="7">r</tspan><tspan dy="-2"> + ω</tspan><tspan dy="2" font-size="7">sl</tspan><tspan dy="-2">) dt</tspan></text><line x1="582" y1="97" x2="610" y2="97" stroke="currentColor" stroke-width="1.3" marker-end="url(#l03f)"/><text x="400" y="199" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">With ψ<tspan dy="2" font-size="7">qr</tspan><tspan dy="-2"> = 0: &nbsp;Flux ∝ i</tspan><tspan dy="2" font-size="7">ds</tspan><tspan dy="-2"> &nbsp;|&nbsp; Torque ∝ ψ</tspan><tspan dy="2" font-size="7">dr</tspan><tspan dy="-2"> · i</tspan><tspan dy="2" font-size="7">qs</tspan><tspan dy="-2"> (decoupled control, DC-like dynamic response).</tspan></text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 4.1: Indirect Field-Oriented Control (FOC) block diagram for a 3-phase induction motor showing decoupled d-axis flux and q-axis torque current loops.</figcaption></figure>

#### Worked Example 4.1 — 3-Phase Induction Motor Performance
**Given:** A \(400\,\text{V}\), \(50\,\text{Hz}\), 4-pole star-connected induction motor has \(R_1 = 0.5\,\Omega\), \(X_1 = 1.2\,\Omega\), \(R_2' = 0.4\,\Omega\), \(X_2' = 1.2\,\Omega\) per phase. Operating at slip \(s = 0.04\), compute \(I_2'\), air-gap power \(P_{ag}\), developed torque \(T_e\), \(s_{\max}\), and \(T_{\max}\) (using approximate equivalent circuit).

**Step-by-step calculation:**
1. Phase voltage: \(V_1 = \frac{400}{\sqrt{3}} = 230.94\,\text{V}\); synchronous speed \(\omega_s = \frac{2\pi(50)}{2} = 157.08\,\text{rad/s}\).
2. Impedance at \(s = 0.04\): \(Z = (0.5 + 0.4/0.04) + j(1.2 + 1.2) = 10.5 + j2.4\,\Omega \implies |Z| = 10.77\,\Omega\).
3. Rotor current: \(I_2' = \frac{230.94}{10.77} = 21.44\,\text{A}\).
4. Air-gap power & torque: \(P_{ag} = 3(21.44)^2(10) = 13{,}792\,\text{W}\); \(T_e = \frac{13{,}792}{157.08} = 87.80\,\text{N·m}\).
5. Pull-out slip & torque:
   $$s_{\max} = \frac{0.4}{\sqrt{0.5^2 + 2.4^2}} = \frac{0.4}{2.4515} = 0.1632$$
   $$T_{\max} = \frac{3(230.94)^2}{2(157.08)(0.5 + 2.4515)} = 172.55\,\text{N·m}$$

**Answer:** \(I_2' = 21.44\,\text{A}\), \(P_{ag} = 13.79\,\text{kW}\), \(T_e = 87.80\,\text{N·m}\), \(s_{\max} = 0.163\), \(T_{\max} = 172.6\,\text{N·m}\).

---

### Module V Notes — Single-Phase Induction Motor (Generalized Theory)

A single-phase induction motor (with main winding on the \(d\)-axis and short-circuited symmetrical squirrel-cage rotor coils \(d_r, q_r\)) maps directly to a **3-coil Kron primitive machine** (no \(q_s\) coil in pure running mode; add \(q_s\) for capacitor/auxiliary-start motors):
$$\begin{bmatrix} v_{ds} \\ 0 \\ 0 \end{bmatrix} = \begin{bmatrix} R_1 + L_1 p & M p & 0 \\ M p & R_2 + L_2 p & \omega_r L_2 \\ -\omega_r M & -\omega_r L_2 & R_2 + L_2 p \end{bmatrix} \begin{bmatrix} i_{ds} \\ i_{dr} \\ i_{qr} \end{bmatrix}$$
Electromagnetic torque (2-pole): \(T_e = -M i_{ds} i_{qr}\).

In steady state (\(p = j\omega\)), solving this matrix produces the **Double-Revolving-Field equivalent circuit** with forward impedance \(Z_f\) (slip \(s\)) and backward impedance \(Z_b\) (slip \(2-s\)):
$$Z_f = \frac{1}{2}\!\left(jX_m \parallel \left(\frac{R_2'}{s} + jX_2'\right)\right), \qquad Z_b = \frac{1}{2}\!\left(jX_m \parallel \left(\frac{R_2'}{2-s} + jX_2'\right)\right)$$
$$I_1 = \frac{V_1}{(R_1 + jX_1) + Z_f + Z_b}, \qquad T_e = \frac{I_1^2 \big(\operatorname{Re}(Z_f) - \operatorname{Re}(Z_b)\big)}{\omega_s}$$
At standstill (\(s = 1\)), \(Z_f = Z_b\), so net starting torque \(T_e = 0\) — explaining why a single-phase induction motor is **not self-starting**.

#### Worked Example 5.1 — Single-Phase Induction Motor Torque
**Given:** A \(230\,\text{V}\), \(50\,\text{Hz}\), 4-pole single-phase IM has \(R_1 = 2.0\,\Omega\), \(X_1 = 2.5\,\Omega\), \(R_2' = 2.5\,\Omega\), \(X_2' = 2.5\,\Omega\), and \(X_m = 50\,\Omega\). At slip \(s = 0.05\), find \(Z_f, Z_b, I_1\), and net torque \(T_e\).

**Step-by-step calculation:**
1. \(Z_f = \frac{1}{2}(j50 \parallel (50 + j2.5)) = 11.89 + j12.51\,\Omega\).
2. \(Z_b = \frac{1}{2}(j50 \parallel (1.282 + j2.5)) = 0.58 + j1.20\,\Omega\).
3. \(Z_{\text{in}} = (2 + j2.5) + Z_f + Z_b = 14.47 + j16.21\,\Omega \implies |Z_{\text{in}}| = 21.74\,\Omega\).
4. \(I_1 = \frac{230}{21.74} = 10.58\,\text{A}\).
5. \(P_f = I_1^2(11.89) = 1331.2\,\text{W}\), \(P_b = I_1^2(0.58) = 65.1\,\text{W}\), \(\omega_s = 157.08\,\text{rad/s}\).
6. \(T_e = \frac{1331.2 - 65.1}{157.08} = 8.06\,\text{N·m}\).

**Answer:** \(Z_f = 11.89 + j12.51\,\Omega\), \(Z_b = 0.58 + j1.20\,\Omega\), \(I_1 = 10.58\,\text{A}\), \(T_e = 8.06\,\text{N·m}\).

---

### Practice Problems (with Final Answers)

1. Convert \(i_a = 12\,\text{A},\, i_b = -6\,\text{A},\, i_c = -6\,\text{A}\) using power-invariant Clarke transform.
   - **Answer:** \(i_\alpha = 14.70\,\text{A},\, i_\beta = 0,\, i_0 = 0\).
2. A separately excited DC motor has \(G_{af} i_f = 0.8\,\text{V·s/rad}\) and \(i_a = 25\,\text{A}\). Find electromagnetic torque.
   - **Answer:** \(20.0\,\text{N·m}\).
3. A non-salient synchronous generator has \(E_f = 1.4\,\text{pu}\), \(V = 1.0\,\text{pu}\), \(X_s = 1.0\,\text{pu}\). Find maximum steady-state power and torque angle.
   - **Answer:** \(P_{\max} = 1.4\,\text{pu}\) at \(\delta = 90^\circ\).
4. A 4-pole, \(50\,\text{Hz}\) 3-phase IM produces \(15\,\text{kW}\) air-gap power. What is its developed torque?
   - **Answer:** \(95.49\,\text{N·m}\).
5. Why is a single-phase induction motor with only a main winding unable to self-start?
   - **Answer:** At \(s = 1\), forward and backward field impedances are equal (\(Z_f = Z_b\)), so \(T_f = T_b\) and net torque is zero.
