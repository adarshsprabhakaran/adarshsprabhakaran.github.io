---
title: "EE 010 801 — Power System Analysis"
linkTitle: "Power System Analysis"
weight: 10
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 801 — Power System Analysis (4 credits)."
tags: ["B.Tech EE", "Semester 8", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 801`
- **Semester:** Semester 8
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 93–94)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To develop understanding about the techniques for analysing power systems

### Module I — (15 Hours)

Power System Representation: Single phase solution of balanced three phase networks –
single line diagram – impedance diagram – per unit system – transformer model –
synchronous machine representation – representation of loads
Load flow studies: Network model formulation – formation of Y Bus by singular
transformation – Load flow problem – Gauss Siedel Method – Newton Raphson method –
Decoupled load flow methods – control of voltage profile by generators and transformers

### Module II — (11 Hours)

Economic Load Dispatch: System constraints – Economic dispatch neglecting losses –
optimal load dispatch including transmission losses – physical interpretation of co ordination
equations – exact transmission loss formulae – modified co ordination equation – automatic
load dispatching – unit commitment.

### Module III — (10 Hours)

Automatic generation and voltage control: Single area Load frequency control – model of
speed governing system – turbine model – generator model – load model – block diagram of
load frequency control – steady state analysis – dynamic response – proportional plus integral
control – two area load frequency control – area control error – automatic voltage control –
load frequency control with generation rate constraints – speed governor dead band and its
effect on automatic generation control.

### Module IV — (12 Hours)

Short circuit analysis: Transient on a transmission line – short circuit of a synchronous
machines without and with load – selection of circuit breakers – algorithm for short circuit
studies – Z Bus formulation – symmetrical components – phase shift in star delta transformers
– sequence impedances of transmission lines, transformers and synchronous machines –
sequence networks of a power system
Unsymmetrical faults – analysis of single line to ground, line to line and double line to ground
faults in power system – analysis of unsymmetrical fault using Z bus.

### Module V — (12 Hours)

Stability: Dynamics of synchronous machine – power angle equation – node elimination
technique – steady state stability – transient stability – equal area criterion – numerical
solution of swing equation – multi machines stability – factors affecting transient stability

## Text Books

1. Modern Power system Analysis: D P Kothari and I J Nagrath, Tata McGraw Hill
2. Electrical Power Systems: C. L. Wadhwa, New Age Int'l

## References

1. Advanced Power System Analysis and Dynamics – L P Singh – New Age Intl.
2. Computer Techniques in Power System Analysis – M A Pai – Tata McGraw Hill
3. Power System Operation and Control: S Sivanagaraju, G Sreenivasan, Pearson
Ed.
4. Power System Analysis: Bergen, Pearson Ed.
5. Power System Analysis: William D Stevenson Jr, John J Grainger, Tata
McGraw Hill
6. Power System Analysis: Hadi Saadat, Tata McGraw Hill

## Notes & Resources

---

## Module I: Power System Representation & Load Flow Studies

### 1.1 Single-Phase Solution, Single-Line Diagram & Per-Unit System

A balanced three-phase network with identical impedances in all three phases and balanced voltages displaced by \(120^\circ\) can be solved strictly on a **single-phase (per-phase) neutral-return basis**. Line currents equal phase currents in star connections, and neutral points sit at zero potential.

- **Single-Line Diagram (SLD):** Represents a three-phase system using one line and standard ANSI/IEC symbols (generators, two-winding/auto transformers, circuit breakers, lines, loads), omitting neutral wires and identical duplicate phases.
- **Impedance Diagram:** Converts every element in the SLD to its per-phase equivalent circuit (generator = emf behind synchronous/transient/subtransient reactance, transformer = series leakage impedance + shunt magnetizing branch, line = nominal-\(\pi\), load = static impedance/current/power).
- **Reactance Diagram (for fault studies):** Simplifies the impedance diagram by omitting resistances (since \(X \gg R\)), shunt magnetizing branches, line-charging capacitances, and static loads (unless rotating motors contribute to faults).

#### Per-Unit (p.u.) Normalization

For any quantity,
$$\text{Quantity}_{\text{pu}} = \frac{\text{Actual Quantity}}{\text{Base Quantity}}$$

In a three-phase system with chosen base three-phase power \(S_{b,3\phi}\) (in MVA) and base line-to-line voltage \(V_{b,LL}\) (in kV):

$$I_b = \frac{S_{b,3\phi}}{\sqrt{3}\,V_{b,LL}} \;\text{(kA)}, \qquad Z_b = \frac{(V_{b,LL})^2}{S_{b,3\phi}} \;\text{(}\Omega\text{)}, \qquad Y_b = \frac{S_{b,3\phi}}{(V_{b,LL})^2} \;\text{(S)}$$

**Change of Base Formula:** When equipment impedance \(Z_{\text{pu,old}}\) is given on its nameplate base \((S_{b,\text{old}}, V_{b,\text{old}})\), convert it to the system base \((S_{b,\text{new}}, V_{b,\text{new}})\) in that voltage zone:
$$Z_{\text{pu,new}} = Z_{\text{pu,old}} \times \left(\frac{S_{b,\text{new}}}{S_{b,\text{old}}}\right) \times \left(\frac{V_{b,\text{old}}}{V_{b,\text{new}}}\right)^2$$

**Why use per-unit?** Ideal transformer turns ratios disappear when base voltages across windings match the nominal turns ratio; per-unit impedances of machines and transformers stay in narrow, predictable bands regardless of MVA/kV rating; \(\sqrt{3}\) factors vanish from three-phase power equations (\(S_{\text{pu}} = V_{\text{pu}} I_{\text{pu}}^*\)).

#### Component Models for Steady-State & Fault Analysis

| Component | Load-Flow Model | Short-Circuit Model | Notes |
|---|---|---|---|
| **Synchronous Generator** | PQ/PV source (injects \(P_g, Q_g\)) | Constant emf \(E''_g\) or \(E'_g\) behind \(jX''_d\) or \(jX'_d\) | \(X_d\) used for steady-state stability |
| **Transformer (Nominal Tap)** | Series \(R + jX\) (shunt often neglected) | Series \(jX_l\) (shunt neglected) | Turns ratio absorbed in voltage bases |
| **Off-Nominal Tap Transformer** (\(a:1\)) | Equivalent \(\pi\)-model (see Fig. 1) | Same series + shunt branches | \(a = \text{actual ratio}/\text{base ratio}\) |
| **Transmission Line** | Nominal-\(\pi\): \(Z = R+jX\), \(Y_{sh}/2 = j\omega C/2\) | Series \(jX\) (charging neglected) | Long lines use hyperbolic exact-\(\pi\) |
| **Static Load** | Constant \(P + jQ\) (ZIP model: \(Z, I, P\)) | Usually neglected | Induction motors add \(jX''_m\) in faults |

For an **off-nominal tap-changing transformer** connected between bus \(i\) (tap side, turns ratio \(a:1\)) and bus \(j\) (nominal side) with series admittance \(y = 1/z\):
$$\begin{bmatrix} I_i \\ I_j \end{bmatrix} = \begin{bmatrix} y/a^2 & -y/a \\ -y/a & y \end{bmatrix} \begin{bmatrix} V_i \\ V_j \end{bmatrix}$$
Equivalently, the **\(\pi\)-equivalent parameters** are: series branch \(y_{\text{ser}} = y/a\), shunt at tap bus \(i\): \(y_{i0} = \frac{1-a}{a^2}y\), and shunt at bus \(j\): \(y_{j0} = \frac{a-1}{a}y\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 820 270" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Panel A: SLD to Reactance Diagram -->
  <text x="20" y="24" fill="currentColor" font-size="13" font-weight="bold">(a) Single-Line Diagram &amp; Voltage Zones</text>
  <!-- Zone backgrounds -->
  <rect x="20" y="38" width="108" height="100" rx="6" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-dasharray="4 3"/>
  <rect x="138" y="38" width="175" height="100" rx="6" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-dasharray="4 3"/>
  <rect x="323" y="38" width="120" height="100" rx="6" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" stroke-dasharray="4 3"/>
  <text x="74" y="54" fill="#3b82f6" font-size="10" text-anchor="middle" font-weight="bold">Zone 1 (11 kV)</text>
  <text x="225" y="54" fill="#10b981" font-size="10" text-anchor="middle" font-weight="bold">Zone 2 (132 kV)</text>
  <text x="383" y="54" fill="#f59e0b" font-size="10" text-anchor="middle" font-weight="bold">Zone 3 (33 kV)</text>
  <!-- Generator -->
  <circle cx="58" cy="96" r="18" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="58" y="100" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">G</text>
  <line x1="76" y1="96" x2="116" y2="96" stroke="currentColor" stroke-width="1.8"/>
  <!-- T1 -->
  <circle cx="127" cy="96" r="12" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
  <circle cx="141" cy="96" r="12" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <text x="134" y="124" fill="currentColor" font-size="10" text-anchor="middle">T1 (11/132)</text>
  <!-- Line -->
  <line x1="153" y1="96" x2="298" y2="96" stroke="currentColor" stroke-width="2.2"/>
  <text x="225" y="88" fill="currentColor" font-size="10" text-anchor="middle">Overhead Line</text>
  <text x="225" y="114" fill="#10b981" font-size="9.5" text-anchor="middle">Z_line,pu</text>
  <!-- T2 -->
  <circle cx="310" cy="96" r="12" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <circle cx="324" cy="96" r="12" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="317" y="124" fill="currentColor" font-size="10" text-anchor="middle">T2 (132/33)</text>
  <line x1="336" y1="96" x2="395" y2="96" stroke="currentColor" stroke-width="1.8"/>
  <!-- Motor/Load -->
  <circle cx="413" cy="96" r="18" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="413" y="100" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">M</text>

  <!-- Per-unit Impedance Diagram underneath -->
  <text x="20" y="164" fill="currentColor" font-size="12" font-weight="bold">Equivalent Per-Unit Reactance Diagram</text>
  <!-- Ref bus -->
  <line x1="40" y1="242" x2="425" y2="242" stroke="currentColor" stroke-width="2.2"/>
  <text x="232" y="258" fill="currentColor" font-size="10" text-anchor="middle">Reference (Neutral) Bus</text>
  <!-- G source -->
  <line x1="58" y1="242" x2="58" y2="218" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="58" cy="206" r="12" fill="none" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="58" y="210" fill="#3b82f6" font-size="10" text-anchor="middle">Eg</text>
  <line x1="58" y1="194" x2="58" y2="184" stroke="currentColor" stroke-width="1.6"/>
  <line x1="58" y1="184" x2="78" y2="184" stroke="currentColor" stroke-width="1.6"/>
  <!-- Reactance boxes -->
  <rect x="78" y="176" width="44" height="16" rx="2" fill="none" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="100" y="188" fill="currentColor" font-size="9.5" text-anchor="middle">jXg</text>
  <line x1="122" y1="184" x2="138" y2="184" stroke="currentColor" stroke-width="1.6"/>
  <rect x="138" y="176" width="46" height="16" rx="2" fill="none" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="161" y="188" fill="currentColor" font-size="9.5" text-anchor="middle">jXT1</text>
  <line x1="184" y1="184" x2="202" y2="184" stroke="currentColor" stroke-width="1.6"/>
  <rect x="202" y="176" width="54" height="16" rx="2" fill="none" stroke="#10b981" stroke-width="1.5"/>
  <text x="229" y="188" fill="currentColor" font-size="9.5" text-anchor="middle">jXline</text>
  <line x1="256" y1="184" x2="274" y2="184" stroke="currentColor" stroke-width="1.6"/>
  <rect x="274" y="176" width="46" height="16" rx="2" fill="none" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="297" y="188" fill="currentColor" font-size="9.5" text-anchor="middle">jXT2</text>
  <line x1="320" y1="184" x2="338" y2="184" stroke="currentColor" stroke-width="1.6"/>
  <rect x="338" y="176" width="44" height="16" rx="2" fill="none" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="360" y="188" fill="currentColor" font-size="9.5" text-anchor="middle">jXm</text>
  <line x1="382" y1="184" x2="413" y2="184" stroke="currentColor" stroke-width="1.6"/>
  <line x1="413" y1="184" x2="413" y2="194" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="413" cy="206" r="12" fill="none" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="413" y="210" fill="#f59e0b" font-size="10" text-anchor="middle">Em</text>
  <line x1="413" y1="218" x2="413" y2="242" stroke="currentColor" stroke-width="1.6"/>

  <!-- Divider -->
  <line x1="468" y1="15" x2="468" y2="255" stroke="currentColor" opacity="0.25" stroke-dasharray="4 4"/>

  <!-- Panel B: Off-nominal tap-changing transformer pi-model -->
  <text x="490" y="24" fill="currentColor" font-size="13" font-weight="bold">(b) Off-Nominal Tap Transformer π-Model</text>
  <text x="645" y="46" fill="#8b5cf6" font-size="11" text-anchor="middle">Turns ratio a : 1 (Tap on Bus i side)</text>
  <!-- Bus i & j nodes -->
  <line x1="510" y1="74" x2="510" y2="128" stroke="currentColor" stroke-width="3"/>
  <text x="510" y="66" fill="currentColor" font-size="11" text-anchor="middle" font-weight="bold">Bus i</text>
  <line x1="780" y1="74" x2="780" y2="128" stroke="currentColor" stroke-width="3"/>
  <text x="780" y="66" fill="currentColor" font-size="11" text-anchor="middle" font-weight="bold">Bus j</text>
  <!-- Series branch -->
  <line x1="510" y1="100" x2="600" y2="100" stroke="currentColor" stroke-width="1.8"/>
  <rect x="600" y="88" width="90" height="24" rx="4" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="645" y="104" fill="#8b5cf6" font-size="11.5" text-anchor="middle" font-weight="bold">y / a</text>
  <line x1="690" y1="100" x2="780" y2="100" stroke="currentColor" stroke-width="1.8"/>
  <!-- Shunt i -->
  <line x1="555" y1="100" x2="555" y2="132" stroke="currentColor" stroke-width="1.6"/>
  <rect x="525" y="132" width="60" height="44" rx="4" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="555" y="151" fill="#3b82f6" font-size="10.5" text-anchor="middle">y(1−a)</text>
  <line x1="538" y1="156" x2="572" y2="156" stroke="#3b82f6" stroke-width="1"/>
  <text x="555" y="169" fill="#3b82f6" font-size="10.5" text-anchor="middle">a²</text>
  <line x1="555" y1="176" x2="555" y2="205" stroke="currentColor" stroke-width="1.6"/>
  <!-- Shunt j -->
  <line x1="735" y1="100" x2="735" y2="132" stroke="currentColor" stroke-width="1.6"/>
  <rect x="705" y="132" width="60" height="44" rx="4" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.5"/>
  <text x="735" y="151" fill="#10b981" font-size="10.5" text-anchor="middle">y(a−1)</text>
  <line x1="718" y1="156" x2="752" y2="156" stroke="#10b981" stroke-width="1"/>
  <text x="735" y="169" fill="#10b981" font-size="10.5" text-anchor="middle">a</text>
  <line x1="735" y1="176" x2="735" y2="205" stroke="currentColor" stroke-width="1.6"/>
  <!-- Ground bar -->
  <line x1="525" y1="205" x2="765" y2="205" stroke="currentColor" stroke-width="2"/>
  <text x="645" y="223" fill="currentColor" font-size="10" text-anchor="middle">Reference Node (Neutral)</text>
  <text x="645" y="246" fill="currentColor" font-size="10" text-anchor="middle" opacity="0.8">If a = 1: both shunts vanish; series = y</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1: (a) Per-unit voltage zones and equivalent reactance diagram; (b) Exact π-model of an off-nominal tap-changing transformer with series admittance y and tap ratio a:1.</figcaption>
</figure>

### 1.2 Network Model Formulation & \(Y_{\text{bus}}\) by Singular Transformation

Using graph theory, let a network have \(n\) buses (excluding reference node 0), \(b\) oriented elements, and a **bus incidence matrix** \(A\) of size \(b \times n\):
- \(A_{kj} = +1\) if element \(k\) leaves bus \(j\),
- \(A_{kj} = -1\) if element \(k\) enters bus \(j\),
- \(A_{kj} = 0\) if element \(k\) is not incident on bus \(j\).

With primitive admittance matrix \([y_{\text{prim}}]\) (diagonal if no mutual coupling), KCL yields \(A^T I_{\text{prim}} = I_{\text{bus}}\) and branch voltages satisfy \(v = A V_{\text{bus}}\). Substituting \(I_{\text{prim}} = [y_{\text{prim}}] v\):
$$[Y_{\text{bus}}] = A^T [y_{\text{prim}}] A$$

This is called **singular transformation** because \(A\) is rectangular (singular) with rank \(n\). For networks without mutual coupling, direct inspection gives the same matrix:
- Diagonal: \(Y_{ii} = \sum (\text{all admittances connected to bus } i, \text{ including shunts})\)
- Off-diagonal: \(Y_{ij} = -y_{ij}\) (negative of admittance between buses \(i\) and \(j\))

### 1.3 Load Flow Problem & Bus Classification

At every bus \(i = 1, \dots, n\), complex power injected into the network is:
$$S_i = P_i + jQ_i = V_i I_i^* = V_i \sum_{k=1}^n Y_{ik}^* V_k^*$$

In polar coordinates (\(V_i = |V_i|\angle\delta_i\), \(Y_{ik} = |Y_{ik}|\angle\theta_{ik}\)):
$$P_i = \sum_{k=1}^n |V_i||V_k||Y_{ik}| \cos(\theta_{ik} - \delta_i + \delta_k)$$
$$Q_i = -\sum_{k=1}^n |V_i||V_k||Y_{ik}| \sin(\theta_{ik} - \delta_i + \delta_k)$$

| Bus Type | Specified Quantities | Unknown Quantities | Typical Share |
|---|---|---|---|
| **Slack / Swing** | \(|V|, \delta\) (usually \(1.0\angle 0^\circ\)) | \(P_G, Q_G\) | 1 bus (absorbs losses) |
| **PV / Voltage-Controlled** | \(P_G, |V|\) (with \(Q_{\min} \le Q_G \le Q_{\max}\)) | \(Q_G, \delta\) | Generator/condenser buses |
| **PQ / Load** | \(P, Q\) (net \(P_G - P_D, Q_G - Q_D\)) | \(|V|, \delta\) | Majority (~80–90%) |

### 1.4 Gauss-Seidel (GS), Newton-Raphson (NR) & Fast Decoupled Load Flow (FDLF)

#### Gauss-Seidel Method
Solving \(I_i = (P_i - jQ_i)/V_i^* = \sum_{k=1}^n Y_{ik} V_k\) iteratively for each bus \(i\) (using updated values immediately):
$$V_i^{(r+1)} = \frac{1}{Y_{ii}} \left[ \frac{P_i^{\text{sch}} - jQ_i^{\text{sch}}}{\bigl(V_i^{(r)}\bigr)^*} - \sum_{k=1}^{i-1} Y_{ik} V_k^{(r+1)} - \sum_{k=i+1}^{n} Y_{ik} V_k^{(r)} \right]$$

For **PV buses**, first compute \(Q_i^{(r+1)} = -\operatorname{Im}\!\left[\bigl(V_i^{(r)}\bigr)^* \left(\sum_{k<i} Y_{ik} V_k^{(r+1)} + \sum_{k \ge i} Y_{ik} V_k^{(r)}\right)\right]\).
- If \(Q_{i,\min} \le Q_i^{(r+1)} \le Q_{i,\max}\), retain the calculated angle and reset \(|V_i|\) to \(|V_i^{\text{spec}}|\).
- If violated, clamp \(Q_i\) to the violated limit and treat the bus as a **PQ bus** for that iteration.

**Acceleration factor** (\(\alpha \in [1.4, 1.6]\)): \(V_{i,\text{acc}}^{(r+1)} = V_i^{(r)} + \alpha\bigl(V_i^{(r+1)} - V_i^{(r)}\bigr)\).

#### Newton-Raphson Method (Polar Form)
Taylor expansion of the mismatches \(\Delta P_i = P_i^{\text{sch}} - P_i^{\text{calc}}\) and \(\Delta Q_i = Q_i^{\text{sch}} - Q_i^{\text{calc}}\) gives:
$$\begin{bmatrix} \Delta \mathbf{P} \\ \Delta \mathbf{Q} \end{bmatrix} = \begin{bmatrix} J_1 & J_2 \\ J_3 & J_4 \end{bmatrix} \begin{bmatrix} \Delta \boldsymbol{\delta} \\ \Delta |\mathbf{V}| / |\mathbf{V}| \end{bmatrix}$$
where \(J_1 = \frac{\partial P}{\partial \delta}\), \(J_2 = |V|\frac{\partial P}{\partial |V|}\), \(J_3 = \frac{\partial Q}{\partial \delta}\), and \(J_4 = |V|\frac{\partial Q}{\partial |V|}\). Size of Jacobian is \((2n - m - 2)\times(2n - m - 2)\) for \(n\) buses and \(m\) PV buses.

#### Decoupled & Fast Decoupled Load Flow (Stott's FDLF)
In high-voltage transmission networks (\(X \gg R\)), active power strongly couples with \(\delta\) and reactive power strongly couples with \(|V|\), so \(J_2 \approx 0\) and \(J_3 \approx 0\). Assuming \(\cos(\delta_i - \delta_k) \approx 1\), \(G_{ik}\sin(\delta_i - \delta_k) \ll B_{ik}\), and \(Q_i \ll B_{ii}|V_i|^2\):
$$\frac{\Delta \mathbf{P}}{|\mathbf{V}|} = -[B']\,\Delta \boldsymbol{\delta}, \qquad \frac{\Delta \mathbf{Q}}{|\mathbf{V}|} = -[B'']\,\Delta |\mathbf{V}|$$
Matrices \([B']\) (omitting shunt elements, series resistance, and phase-shifting effects; dimension \(n-1\)) and \([B'']\) (omitting slack and PV rows/cols; dimension \(n-m-1\)) are **constant**, triangularized only once!

| Feature | Gauss-Seidel (GS) | Newton-Raphson (NR) | Fast Decoupled (FDLF) |
|---|---|---|---|
| **Convergence Rate** | Linear (slow) | Quadratic (fast) | Geometric (fast) |
| **Iterations (typical)** | Increases with \(n\) | 3–5 (independent of \(n\)) | 4–8 (half-iterations) |
| **Time per Iteration** | Very low | High (rebuild & factor \(J\)) | Very low (constant \(B', B''\)) |
| **Memory** | Low | Moderate-high (sparse) | Low |
| **Ill-conditioned / High R/X** | Moderate | Very robust | May struggle if \(R/X\) high |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 800 310" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr801" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Title Headers -->
  <text x="200" y="22" fill="#3b82f6" font-size="13" font-weight="bold" text-anchor="middle">Newton-Raphson Load Flow (Polar)</text>
  <text x="600" y="22" fill="#10b981" font-size="13" font-weight="bold" text-anchor="middle">Fast Decoupled Load Flow (FDLF)</text>
  <line x1="400" y1="10" x2="400" y2="300" stroke="currentColor" opacity="0.22" stroke-dasharray="4 4"/>

  <!-- NR column -->
  <rect x="95" y="34" width="210" height="32" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="200" y="54" fill="currentColor" font-size="11" text-anchor="middle">Form Y_bus; Flat start V=1∠0°</text>
  <line x1="200" y1="66" x2="200" y2="82" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr801)"/>

  <rect x="85" y="82" width="230" height="36" rx="6" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="200" y="98" fill="currentColor" font-size="10.5" text-anchor="middle">Compute P_calc, Q_calc &amp; Mismatches</text>
  <text x="200" y="112" fill="#3b82f6" font-size="10" text-anchor="middle">ΔP = P_sch − P_calc,  ΔQ = Q_sch − Q_calc</text>
  <line x1="200" y1="118" x2="200" y2="136" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr801)"/>

  <!-- Decision diamond NR -->
  <polygon points="200,136 286,162 200,188 114,162" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="200" y="160" fill="currentColor" font-size="10" text-anchor="middle">max(|ΔP|, |ΔQ|)</text>
  <text x="200" y="172" fill="#f59e0b" font-size="10" text-anchor="middle">&lt; ε (tol)?</text>

  <!-- Yes path NR -->
  <line x1="286" y1="162" x2="342" y2="162" stroke="#10b981" stroke-width="1.4"/>
  <text x="312" y="156" fill="#10b981" font-size="9.5" text-anchor="middle">Yes</text>
  <line x1="342" y1="162" x2="342" y2="274" stroke="#10b981" stroke-width="1.4"/>
  <line x1="342" y1="274" x2="290" y2="274" stroke="#10b981" stroke-width="1.4" marker-end="url(#arr801)"/>

  <!-- No path NR -->
  <line x1="200" y1="188" x2="200" y2="206" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr801)"/>
  <text x="214" y="200" fill="#ef4444" font-size="9.5">No</text>

  <rect x="85" y="206" width="230" height="36" rx="6" fill="none" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="200" y="222" fill="currentColor" font-size="10.5" text-anchor="middle">Build Jacobian [J₁,J₂;J₃,J₄] &amp; Solve</text>
  <text x="200" y="236" fill="currentColor" font-size="10" text-anchor="middle">δ ← δ + Δδ,   |V| ← |V| + Δ|V|</text>

  <!-- Loop back NR -->
  <path d="M 85 224 L 46 224 L 46 100 L 85 100" fill="none" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr801)"/>
  <text x="39" y="164" fill="currentColor" font-size="9.5" transform="rotate(-90,39,164)" text-anchor="middle">k ← k + 1</text>

  <rect x="112" y="258" width="178" height="32" rx="14" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.5"/>
  <text x="201" y="278" fill="#10b981" font-size="10.5" text-anchor="middle" font-weight="bold">Compute P_slack, Flows &amp; Losses</text>

  <!-- FDLF column -->
  <rect x="480" y="34" width="240" height="32" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/>
  <text x="600" y="54" fill="currentColor" font-size="11" text-anchor="middle">Form &amp; factor constant [B'], [B''] ONCE</text>
  <line x1="600" y1="66" x2="600" y2="82" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr801)"/>

  <rect x="480" y="82" width="240" height="36" rx="6" fill="none" stroke="#10b981" stroke-width="1.4"/>
  <text x="600" y="98" fill="currentColor" font-size="10.5" text-anchor="middle">P-δ Half-Iteration:</text>
  <text x="600" y="112" fill="#10b981" font-size="10" text-anchor="middle">[B'] Δδ = −ΔP/|V| → update δ</text>
  <line x1="600" y1="118" x2="600" y2="134" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr801)"/>

  <rect x="480" y="134" width="240" height="36" rx="6" fill="none" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="600" y="150" fill="currentColor" font-size="10.5" text-anchor="middle">Q-V Half-Iteration (using new δ):</text>
  <text x="600" y="164" fill="#8b5cf6" font-size="10" text-anchor="middle">[B''] Δ|V| = −ΔQ/|V| → update |V|</text>
  <line x1="600" y1="170" x2="600" y2="188" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr801)"/>

  <!-- Decision diamond FDLF -->
  <polygon points="600,188 688,214 600,240 512,214" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="600" y="212" fill="currentColor" font-size="10" text-anchor="middle">max(|ΔP|, |ΔQ|)</text>
  <text x="600" y="224" fill="#f59e0b" font-size="10" text-anchor="middle">&lt; ε (tol)?</text>

  <!-- Loop back FDLF -->
  <path d="M 512 214 L 444 214 L 444 100 L 480 100" fill="none" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr801)"/>
  <text x="472" y="208" fill="#ef4444" font-size="9.5">No</text>

  <!-- Yes path FDLF -->
  <line x1="600" y1="240" x2="600" y2="258" stroke="#10b981" stroke-width="1.4" marker-end="url(#arr801)"/>
  <text x="615" y="252" fill="#10b981" font-size="9.5">Yes</text>

  <rect x="510" y="258" width="180" height="32" rx="14" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.5"/>
  <text x="600" y="278" fill="#10b981" font-size="10.5" text-anchor="middle" font-weight="bold">Compute Slack &amp; Line Flows</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2: Side-by-side algorithmic flowcharts comparing Newton-Raphson (rebuilds full Jacobian every iteration) and Fast Decoupled Load Flow (reuses constant factored [B'] and [B'']).</figcaption>
</figure>

### 1.5 Voltage Profile Control

Keeping bus voltages within statutory bands (typically \(\pm 5\%\)) relies on reactive power management:
1. **Generator Excitation Control (AVR):** Regulates terminal voltage directly by varying field current (produces/absorbs \(Q\)).
2. **Tap-Changing Transformers (OLTC):** Adjusts turns ratio \(a\) under load to redistribute reactive power and restore receiving-end voltage without generating net \(Q\) (useful when source \(Q\) exists).
3. **Shunt Capacitors & Reactors:** Capacitors boost voltage at heavy load; reactors absorb line-charging \(Q\) at light load to curb the Ferranti effect.
4. **Synchronous Condensers / SVC / STATCOM:** Continuous, fast dynamic \(Q\) injection/absorption.

---

### Worked Numericals — Module I

#### Numerical 1.1: Per-Unit Reactance Diagram with Base Change
A \(50\text{ MVA}, 11\text{ kV}\) generator with \(X''_g = 0.2\text{ pu}\) feeds a \(132\text{ kV}\) transmission line (\(X_L = 40\;\Omega\)) through transformer \(T_1\) (\(40\text{ MVA}, 11/132\text{ kV}, X_{T1} = 0.1\text{ pu}\)). At the receiving end, transformer \(T_2\) (\(60\text{ MVA}, 132/33\text{ kV}, X_{T2} = 0.12\text{ pu}\)) feeds a motor load \(M\) (\(30\text{ MVA}, 30\text{ kV}, X_m = 0.15\text{ pu}\)). Choose a common base of \(S_b = 100\text{ MVA}\) and \(V_b = 11\text{ kV}\) in the generator zone.

**Solution:**
1. **Base voltages in each zone** (following nominal transformer ratios):
   - Zone 1 (Generator): \(V_{b1} = 11\text{ kV}\)
   - Zone 2 (Line): \(V_{b2} = 11 \times \frac{132}{11} = 132\text{ kV}\)
   - Zone 3 (Motor): \(V_{b3} = 132 \times \frac{33}{132} = 33\text{ kV}\)
2. **Per-unit reactances on new base:**
   - Generator: \(X_{g,\text{pu}} = 0.2 \times \frac{100}{50} \times \left(\frac{11}{11}\right)^2 = \mathbf{0.400\text{ pu}}\)
   - Transformer \(T_1\): \(X_{T1,\text{pu}} = 0.1 \times \frac{100}{40} \times \left(\frac{11}{11}\right)^2 = \mathbf{0.250\text{ pu}}\)
   - Line base impedance: \(Z_{b2} = \frac{132^2}{100} = 174.24\;\Omega \implies X_{L,\text{pu}} = \frac{40}{174.24} = \mathbf{0.230\text{ pu}}\)
   - Transformer \(T_2\): \(X_{T2,\text{pu}} = 0.12 \times \frac{100}{60} \times \left(\frac{132}{132}\right)^2 = \mathbf{0.200\text{ pu}}\)
   - Motor (note nameplate 30 kV vs zone base 33 kV!):
     $$X_{m,\text{pu}} = 0.15 \times \frac{100}{30} \times \left(\frac{30}{33}\right)^2 = 0.50 \times 0.8264 = \mathbf{0.413\text{ pu}}$$

#### Numerical 1.2: Singular Transformation \(Y_{\text{bus}}\) & One Gauss-Seidel Iteration
A 2-bus system has Bus 1 as slack (\(V_1 = 1.05\angle 0^\circ\text{ pu}\)) and Bus 2 as PQ load (\(P_2 = -2.0\text{ pu}, Q_2 = -0.8\text{ pu}\)). A line of impedance \(z_{12} = 0.02 + j0.08\text{ pu}\) connects Bus 1 and Bus 2, with shunt charging \(y_{sh} = j0.04\text{ pu}\) at each bus. Find \(Y_{\text{bus}}\) using singular transformation and perform one Gauss-Seidel iteration starting from \(V_2^{(0)} = 1.0\angle 0^\circ\).

**Solution:**
1. **Elements:** Element 1: bus 1→ref (\(y_1 = j0.04\)); Element 2: bus 2→ref (\(y_2 = j0.04\)); Element 3: bus 1→2 (\(y_3 = \frac{1}{0.02+j0.08} = 2.9412 - j11.7647\)).
2. **Bus incidence matrix \(A\)** (rows: elements 1,2,3; cols: buses 1,2):
   $$A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 1 & -1 \end{bmatrix}, \qquad Y_{\text{bus}} = A^T \operatorname{diag}(y_1, y_2, y_3) A = \begin{bmatrix} y_1+y_3 & -y_3 \\ -y_3 & y_2+y_3 \end{bmatrix}$$
   $$Y_{\text{bus}} = \begin{bmatrix} 2.9412 - j11.7247 & -2.9412 + j11.7647 \\ -2.9412 + j11.7647 & 2.9412 - j11.7247 \end{bmatrix}\text{ pu}$$
3. **First GS iteration at Bus 2:**
   $$V_2^{(1)} = \frac{1}{Y_{22}}\left[\frac{P_2 - jQ_2}{(V_2^{(0)})^*} - Y_{21} V_1\right]$$
   - \(\frac{P_2 - jQ_2}{1.0} = -2.0 + j0.8\)
   - \(Y_{21} V_1 = (-2.9412 + j11.7647)(1.05) = -3.0882 + j12.3529\)
   - Bracket term: \((-2.0 + j0.8) - (-3.0882 + j12.3529) = 1.0882 - j11.5529\)
   - Divide by \(Y_{22} = 2.9412 - j11.7247 = 12.0880\angle -75.92^\circ\):
     $$V_2^{(1)} = \frac{11.6041\angle -84.62^\circ}{12.0880\angle -75.92^\circ} = \mathbf{0.9600\angle -8.70^\circ\text{ pu}}$$

---

## Module II: Economic Load Dispatch

### 2.1 System Constraints & Fuel Cost Characteristics

Economic Load Dispatch (ELD) allocates real power generation \(P_i\) among committed units to minimize total fuel cost \(F_T = \sum_{i=1}^n C_i(P_i)\) (in \(\text{Rs/hr}\) or \(\text{cost/hr}\)), typically modeled quadratically:
$$C_i(P_i) = \alpha_i + \beta_i P_i + \gamma_i P_i^2$$

The **Incremental Fuel Cost (IFC)** is the slope of the input-output cost curve:
$$\frac{dC_i}{dP_i} = \beta_i + 2\gamma_i P_i$$

**Constraints:**
- **Equality:** \(\sum_{i=1}^n P_i = P_D\) (lossless) or \(\sum_{i=1}^n P_i = P_D + P_L\) (with transmission losses).
- **Generator Capacity (Inequality):** \(P_{i,\min} \le P_i \le P_{i,\max}\).
- **Operational/Security:** Ramp-rate limits (\(|P_i(t)-P_i(t-1)| \le R_i\)), spinning reserve, line thermal limits, reactive power bounds.

### 2.2 Economic Dispatch Neglecting Losses

Form the Lagrangian \(\mathcal{L} = \sum_{i=1}^n C_i(P_i) + \lambda\left(P_D - \sum_{i=1}^n P_i\right)\). Setting \(\frac{\partial \mathcal{L}}{\partial P_i} = 0\) gives the **equal incremental cost criterion**:
$$\frac{dC_1}{dP_1} = \frac{dC_2}{dP_2} = \dots = \frac{dC_n}{dP_n} = \lambda$$

With quadratic costs, this solves directly in closed form:
$$\lambda = \frac{P_D + \sum_{i=1}^n \frac{\beta_i}{2\gamma_i}}{\sum_{i=1}^n \frac{1}{2\gamma_i}}, \qquad P_i = \frac{\lambda - \beta_i}{2\gamma_i}$$

**Handling inequality limits (Kuhn-Tucker conditions):**
- If \(P_i = P_{i,\max}\), then \(\frac{dC_i}{dP_i} \le \lambda\) (clamp \(P_i = P_{i,\max}\) and redispatch remaining units).
- If \(P_i = P_{i,\min}\), then \(\frac{dC_i}{dP_i} \ge \lambda\) (clamp \(P_i = P_{i,\min}\) and redispatch remaining units).

### 2.3 Optimal Dispatch Including Transmission Losses & Coordination Equations

With transmission loss \(P_L\), the Lagrangian is \(\mathcal{L} = \sum C_i(P_i) + \lambda\left(P_D + P_L - \sum P_i\right)\). Differentiating yields the **exact coordination equations**:
$$\frac{dC_i}{dP_i} + \lambda \frac{\partial P_L}{\partial P_i} = \lambda \iff L_i \frac{dC_i}{dP_i} = \lambda$$
where the **penalty factor** of plant \(i\) is:
$$L_i = \frac{1}{1 - \frac{\partial P_L}{\partial P_i}}$$

**Physical Interpretation:** Plants far from the load center have higher incremental transmission loss (\(\partial P_L / \partial P_i > 0\)), hence \(L_i > 1\). To equalize delivered marginal cost \(\lambda\) at the load center, a distant plant must operate at a **lower** incremental fuel cost than a local plant.

#### Kron's Loss Formula (B-Coefficients)
Under standard assumptions (constant load-power-factor ratios, constant bus voltage magnitudes/angles relative to swing, constant source power factors), real-power losses are expressed as:
$$P_L = \sum_{i=1}^n \sum_{j=1}^n P_i B_{ij} P_j + \sum_{i=1}^n B_{i0} P_i + B_{00}$$
Neglecting linear/constant terms (\(B_{i0}=B_{00}=0\)), the incremental loss becomes:
$$\frac{\partial P_L}{\partial P_i} = 2 \sum_{j=1}^n B_{ij} P_j$$
Substituting into the coordination equation for quadratic costs:
$$\beta_i + 2\gamma_i P_i + 2\lambda \sum_{j=1}^n B_{ij} P_j = \lambda \implies P_i = \frac{1 - \frac{\beta_i}{\lambda} - 2\sum_{j\ne i} B_{ij} P_j}{\frac{2\gamma_i}{\lambda} + 2 B_{ii}}$$

### 2.4 Modified Coordination Equation, Automatic Load Dispatching & Unit Commitment

- **Modified Coordination Equation:** When generator reactive power or voltage constraints are incorporated alongside active power balance, the augmented Lagrangian introduces additional multipliers (\(\mu_i\) for \(P_i\) limits, \(\nu_j\) for voltage/line flow limits).
- **Automatic Load Dispatching (ELD + AGC):** A hierarchical Energy Management System (EMS) runs Unit Commitment (hours/days ahead), Economic Dispatch (every 2–5 minutes via SCADA/state estimation to update base points \(P_{i,\text{ref}}\)), and Automatic Generation Control / LFC (every 2–4 seconds to keep frequency and tie-line flows on schedule).
- **Unit Commitment (UC):** Determines *which* generating units should be ON or OFF at each hour over a 24 h–168 h horizon to minimize total operating + startup/shutdown cost while satisfying:
  - Load demand + spinning reserve margin,
  - Minimum up time and minimum down time (thermal stress limits),
  - Crew availability and hydro-thermal constraints.
  - Solution methods: **Priority List** (by full-load average production cost), **Dynamic Programming (DP)**, **Lagrangian Relaxation (LR)**, and **MILP**.

---

### Worked Numericals — Module II

#### Numerical 2.1: Economic Dispatch Neglecting Losses (With Active Limit)
Three units have incremental fuel costs (in Rs/MWh):
$$\frac{dC_1}{dP_1} = 200 + 0.16 P_1, \quad \frac{dC_2}{dP_2} = 180 + 0.20 P_2, \quad \frac{dC_3}{dP_3} = 220 + 0.10 P_3$$
Limits: \(50 \le P_1 \le 250\text{ MW}\), \(40 \le P_2 \le 180\text{ MW}\), \(50 \le P_3 \le 300\text{ MW}\). Find optimal dispatch for \(P_D = 500\text{ MW}\).

**Solution:**
1. **Unconstrained \(\lambda\):** Note \(\beta = [200, 180, 220]\), \(2\gamma = [0.16, 0.20, 0.10]\).
   $$\sum \frac{1}{2\gamma_i} = 6.25 + 5.00 + 10.00 = 21.25$$
   $$\sum \frac{\beta_i}{2\gamma_i} = \frac{200}{0.16} + \frac{180}{0.20} + \frac{220}{0.10} = 1250 + 900 + 2200 = 4350$$
   $$\lambda = \frac{500 + 4350}{21.25} = 228.235\text{ Rs/MWh}$$
2. **Check generator outputs:**
   - \(P_1 = (228.235 - 200)/0.16 = 176.47\text{ MW}\) (OK)
   - \(P_2 = (228.235 - 180)/0.20 = 241.18\text{ MW} > 180\text{ MW}\) (**VIOLATION!**)
   - \(P_3 = (228.235 - 220)/0.10 = 82.35\text{ MW}\) (OK)
3. **Clamp \(P_2 = 180\text{ MW}\)** and redispatch remaining \(500 - 180 = 320\text{ MW}\) between Units 1 and 3:
   $$\lambda' = \frac{320 + 1250 + 2200}{6.25 + 10.00} = \frac{3770}{16.25} = \mathbf{232.00\text{ Rs/MWh}}$$
   - \(P_1 = (232 - 200)/0.16 = \mathbf{200.0\text{ MW}}\) (within \([50, 250]\))
   - \(P_2 = \mathbf{180.0\text{ MW}}\) (note \(IFC_2 = 180 + 0.2(180) = 216 \le 232\), Kuhn-Tucker satisfied!)
   - \(P_3 = (232 - 220)/0.10 = \mathbf{120.0\text{ MW}}\) (within \([50, 300]\))
   Check sum: \(200 + 180 + 120 = 500\text{ MW}\). Exact!

#### Numerical 2.2: Two-Plant Economic Dispatch Including Transmission Losses
A system has two units with incremental costs \(dC_1/dP_1 = 0.04 P_1 + 16\text{ Rs/MWh}\) and \(dC_2/dP_2 = 0.05 P_2 + 12\text{ Rs/MWh}\). Transmission loss is \(P_L = 0.001 P_1^2 + 0.0005 P_2^2\text{ MW}\) (\(B_{12} = 0\)). For \(\lambda = 25\text{ Rs/MWh}\), find \(P_1, P_2, P_L\), total demand \(P_D\), and penalty factors \(L_1, L_2\).

**Solution:**
1. **Incremental losses:** \(\frac{\partial P_L}{\partial P_1} = 0.002 P_1\), \(\frac{\partial P_L}{\partial P_2} = 0.001 P_2\).
2. **Apply coordination equations** \(\frac{dC_i}{dP_i} + \lambda \frac{\partial P_L}{\partial P_i} = \lambda\):
   - Unit 1: \(0.04 P_1 + 16 + 25(0.002 P_1) = 25 \implies 0.09 P_1 = 9 \implies P_1 = \mathbf{100.0\text{ MW}}\)
   - Unit 2: \(0.05 P_2 + 12 + 25(0.001 P_2) = 25 \implies 0.075 P_2 = 13 \implies P_2 = \mathbf{173.33\text{ MW}}\)
3. **Losses & demand:**
   $$P_L = 0.001(100)^2 + 0.0005(173.33)^2 = 10.00 + 15.02 = \mathbf{25.02\text{ MW}}$$
   $$P_D = P_1 + P_2 - P_L = 100.0 + 173.33 - 25.02 = \mathbf{248.31\text{ MW}}$$
4. **Penalty factors:**
   $$L_1 = \frac{1}{1 - 0.002(100)} = \frac{1}{0.8} = \mathbf{1.250}, \qquad L_2 = \frac{1}{1 - 0.001(173.33)} = \frac{1}{0.8267} = \mathbf{1.210}$$

---

## Module III: Automatic Generation and Voltage Control

### 3.1 Single-Area Load Frequency Control (LFC) Modeling

Real power demand is tightly coupled to system frequency \(f\), while reactive power demand is coupled to bus voltage magnitude \(|V|\). Because generator excitation time constants are far smaller than turbine-governor time constants, **LFC (ALFC: \(P\)-\(f\))** and **AVR (\(Q\)-\(V\))** are analyzed as decoupled loops.

1. **Speed Governing System:** Compares reference load changer \(\Delta P_c\) against speed droop feedback \(\frac{1}{R}\Delta f\) (where \(R = \frac{-\Delta f}{\Delta P_g}\) in Hz/MW or pu is the **speed regulation**):
   $$\Delta P_v(s) = \frac{1}{1 + sT_g}\left(\Delta P_c(s) - \frac{1}{R}\Delta f(s)\right)$$
2. **Turbine Model (non-reheat):** Relates valve position \(\Delta P_v\) to mechanical power \(\Delta P_m\):
   $$G_t(s) = \frac{\Delta P_m(s)}{\Delta P_v(s)} = \frac{1}{1 + sT_t}$$
3. **Generator-Load Model:** For a step load increase \(\Delta P_D\), the power deficit decelerates total system inertia (\(H\) in seconds on rated MVA base \(P_r\)) while frequency-dependent loads provide self-regulation damping \(D = \frac{\partial P_D}{\partial f}\):
   $$G_p(s) = \frac{\Delta f(s)}{\Delta P_m(s) - \Delta P_D(s)} = \frac{K_{ps}}{1 + sT_{ps}}, \qquad K_{ps} = \frac{1}{D}, \quad T_{ps} = \frac{2H}{f_0 D}$$

#### Steady-State Analysis (Primary Control Only, \(\Delta P_c = 0\))
By the final value theorem for a step load disturbance \(\Delta P_D(s) = \Delta P_D / s\):
$$\Delta f_{ss} = -\frac{K_{ps}\,\Delta P_D}{1 + K_{ps}/R} = -\frac{\Delta P_D}{D + 1/R} = -\frac{\Delta P_D}{\beta}$$
where \(\beta = D + \frac{1}{R}\) is the **Area Frequency Response Characteristic (AFRC)** (MW/Hz). Note that primary droop control **always leaves a nonzero steady-state frequency error**!

#### Secondary (Integral / PI) Control
Adding an integral loop \(\Delta P_c(s) = -\frac{K_I}{s}\Delta f(s)\) drives the steady-state error to **zero**:
$$\Delta f_{ss} = \lim_{s\to 0} s\left[\frac{-G_p(s)\,\frac{\Delta P_D}{s}}{1 + G_p(s)G_t(s)G_g(s)\left(\frac{1}{R} + \frac{K_I}{s}\right)}\right] = 0$$

### 3.2 Two-Area Load Frequency Control & Area Control Error (ACE)

Two control areas interconnected by a tie-line of reactance \(X_{12}\) exchange incremental power:
$$\Delta P_{12}(s) = \frac{T_{12}}{s}\bigl(\Delta f_1(s) - \Delta f_2(s)\bigr), \qquad T_{12} = 2\pi \frac{|V_1||V_2|}{X_{12}} \cos(\delta_1^0 - \delta_2^0)$$
where \(T_{12}\) is the **synchronizing power coefficient** (MW/Hz if multiplied by \(2\pi\); note if \(\Delta f\) is in Hz, \(\Delta\delta = 2\pi\int\Delta f\,dt\)).

**Uncontrolled steady-state response** (for load change \(\Delta P_{D1}\) in Area 1, \(\Delta P_{D2}=0\)):
$$\Delta f_{ss} = -\frac{\Delta P_{D1}}{\beta_1 + \beta_2}, \qquad \Delta P_{12,ss} = -\frac{\beta_2}{\beta_1 + \beta_2}\Delta P_{D1}$$
**Area Control Error (ACE):** Forces each area to absorb its own load disturbance so both \(\Delta f_{ss} = 0\) and \(\Delta P_{12,ss} = 0\):
$$\text{ACE}_1 = \Delta P_{12} + B_1 \Delta f_1, \qquad \text{ACE}_2 = \Delta P_{21} + B_2 \Delta f_2$$
Optimal frequency bias setting is \(B_i = \beta_i = D_i + 1/R_i\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 820 300" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr801b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Area 1 box -->
  <rect x="16" y="14" width="788" height="156" rx="10" fill="rgba(59,130,246,0.05)" stroke="#3b82f6" stroke-dasharray="5 3"/>
  <text x="30" y="34" fill="#3b82f6" font-size="11.5" font-weight="bold">CONTROL AREA 1 (Single-Area Core + Secondary ACE Integral Loop)</text>

  <!-- Integral / ACE controller -->
  <rect x="34" y="64" width="84" height="36" rx="5" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="76" y="80" fill="#8b5cf6" font-size="10.5" text-anchor="middle" font-weight="bold">−K₁ / s</text>
  <text x="76" y="93" fill="currentColor" font-size="9" text-anchor="middle">(PI/Integral)</text>
  <line x1="118" y1="82" x2="152" y2="82" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr801b)"/>
  <text x="135" y="75" fill="currentColor" font-size="9" text-anchor="middle">ΔP_c1</text>

  <!-- Sum 1 -->
  <circle cx="164" cy="82" r="12" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="164" y="86" fill="currentColor" font-size="13" text-anchor="middle">Σ</text>
  <text x="150" y="74" fill="#10b981" font-size="9">+</text>
  <text x="171" y="102" fill="#ef4444" font-size="10">−</text>
  <line x1="176" y1="82" x2="206" y2="82" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr801b)"/>

  <!-- Governor -->
  <rect x="206" y="62" width="90" height="40" rx="5" fill="none" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="251" y="78" fill="currentColor" font-size="10" text-anchor="middle" font-weight="bold">Governor</text>
  <text x="251" y="93" fill="#3b82f6" font-size="10" text-anchor="middle">1 / (1+sT_g1)</text>
  <line x1="296" y1="82" x2="328" y2="82" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr801b)"/>

  <!-- Turbine -->
  <rect x="328" y="62" width="90" height="40" rx="5" fill="none" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="373" y="78" fill="currentColor" font-size="10" text-anchor="middle" font-weight="bold">Turbine</text>
  <text x="373" y="93" fill="#3b82f6" font-size="10" text-anchor="middle">1 / (1+sT_t1)</text>
  <line x1="418" y1="82" x2="462" y2="82" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr801b)"/>
  <text x="440" y="75" fill="currentColor" font-size="9" text-anchor="middle">ΔP_m1</text>

  <!-- Sum 2 (Load + Tie-line) -->
  <circle cx="474" cy="82" r="12" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="474" y="86" fill="currentColor" font-size="13" text-anchor="middle">Σ</text>
  <line x1="474" y1="36" x2="474" y2="70" stroke="#ef4444" stroke-width="1.4" marker-end="url(#arr801b)"/>
  <text x="486" y="48" fill="#ef4444" font-size="9.5">ΔP_D1 (−)</text>
  <line x1="486" y1="82" x2="530" y2="82" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr801b)"/>

  <!-- Generator-Load -->
  <rect x="530" y="62" width="112" height="40" rx="5" fill="none" stroke="#10b981" stroke-width="1.5"/>
  <text x="586" y="78" fill="currentColor" font-size="10" text-anchor="middle" font-weight="bold">Gen &amp; Load</text>
  <text x="586" y="93" fill="#10b981" font-size="10" text-anchor="middle">K_ps1 / (1+sT_ps1)</text>
  <line x1="642" y1="82" x2="730" y2="82" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr801b)"/>
  <text x="748" y="86" fill="currentColor" font-size="11.5" font-weight="bold">Δf₁</text>

  <!-- Droop feedback 1/R1 -->
  <line x1="668" y1="82" x2="668" y2="142" stroke="currentColor" stroke-width="1.3"/>
  <line x1="668" y1="142" x2="404" y2="142" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr801b)"/>
  <rect x="334" y="126" width="70" height="32" rx="4" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="369" y="146" fill="#f59e0b" font-size="10.5" text-anchor="middle" font-weight="bold">1 / R₁</text>
  <path d="M 334 142 L 164 142 L 164 94" fill="none" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr801b)"/>

  <!-- ACE feedback -->
  <text x="190" y="156" fill="#8b5cf6" font-size="9">ACE₁ = ΔP₁₂ + B₁Δf₁</text>

  <!-- Tie-line coupling block -->
  <line x1="704" y1="82" x2="704" y2="212" stroke="#10b981" stroke-width="1.4"/>
  <circle cx="704" cy="212" r="11" fill="none" stroke="#10b981" stroke-width="1.4"/>
  <text x="704" y="216" fill="#10b981" font-size="11" text-anchor="middle">Σ</text>
  <text x="717" y="198" fill="#10b981" font-size="9">+</text>
  <text x="717" y="232" fill="#ef4444" font-size="9.5">−</text>
  <line x1="693" y1="212" x2="626" y2="212" stroke="#10b981" stroke-width="1.4" marker-end="url(#arr801b)"/>
  <rect x="526" y="194" width="100" height="36" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/>
  <text x="576" y="210" fill="#10b981" font-size="10" text-anchor="middle" font-weight="bold">Tie-Line</text>
  <text x="576" y="224" fill="#10b981" font-size="10" text-anchor="middle">2πT₁₂ / s</text>
  <path d="M 526 212 L 474 212 L 474 94" fill="none" stroke="#10b981" stroke-width="1.4" marker-end="url(#arr801b)"/>
  <text x="488" y="196" fill="#10b981" font-size="9.5">ΔP₁₂ (−)</text>

  <!-- Feed ΔP12 to ACE -->
  <path d="M 474 212 L 76 212 L 76 100" fill="none" stroke="#8b5cf6" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr801b)"/>
  <text x="275" y="205" fill="#8b5cf6" font-size="9.5" text-anchor="middle">Tie-line flow ΔP₁₂ + Bias B₁Δf₁ → ACE₁</text>

  <!-- Area 2 summary box -->
  <rect x="44" y="242" width="600" height="44" rx="8" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="344" y="262" fill="#f59e0b" font-size="11.5" font-weight="bold" text-anchor="middle">CONTROL AREA 2  (Identical Governor–Turbine–Gen/Load + Droop 1/R₂ + ACE₂ = −ΔP₁₂ + B₂Δf₂)</text>
  <text x="344" y="278" fill="currentColor" font-size="9.5" text-anchor="middle">Receives +ΔP₁₂ from Tie-Line; feeds Δf₂ back to Tie-Line summing junction</text>
  <path d="M 644 264 L 704 264 L 704 223" fill="none" stroke="#f59e0b" stroke-width="1.4" marker-end="url(#arr801b)"/>
  <text x="676" y="256" fill="#f59e0b" font-size="9.5">Δf₂</text>
  <path d="M 576 230 L 576 242" fill="none" stroke="#10b981" stroke-width="1.4" marker-end="url(#arr801b)"/>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3: Two-area interconnected Load Frequency Control (LFC) block diagram showing primary droop (1/R), synchronizing tie-line coupling (2πT₁₂/s), and secondary ACE integral control.</figcaption>
</figure>

### 3.3 Automatic Voltage Control (AVR), GRC & Governor Dead Band

- **Automatic Voltage Control (AVR):** Measures generator terminal voltage \(|V_t|\) via a PT and rectifier, compares with \(V_{\text{ref}}\), amplifies error \(\Delta V_e\) via amplifier \(\frac{K_a}{1+sT_a}\), drives exciter \(\frac{K_e}{1+sT_e}\), and varies generator field flux \(\frac{K_g}{1+sT'_d}\). A rate-feedback stabilizer \(\frac{sK_f}{1+sT_f}\) adds damping to prevent oscillatory voltage response.
- **Generation Rate Constraints (GRC):** Thermal units cannot change mechanical power instantaneously (typically \(3\%\)/min for drum boilers, \(10\%\)/min for once-through; hydro units up to \(270\%\)/min). Modeling GRC as a limiter on \(\Delta \dot{P}_m\) causes larger peak frequency excursions and slower settling; integral gain \(K_I\) must be lowered to avoid wind-up and sustained oscillations.
- **Speed Governor Dead Band:** Backlash and friction prevent valve motion until speed change exceeds \(\pm\text{DB}\) (typically \(0.06\%\) or \(\pm 0.03\text{ Hz}\) at 50 Hz). Dead band reduces steady-state responsiveness and introduces **continuous low-amplitude limit-cycle oscillations** in frequency and tie-line power.

---

### Worked Numericals — Module III

#### Numerical 3.1: Single-Area LFC Steady-State Frequency Deviation
A \(100\text{ MW}\), \(50\text{ Hz}\) generator has speed regulation \(R = 4\%\) on its own base. Load increases by \(2\text{ MW}\) and load-frequency characteristic is \(D = 1\%\) change in load per \(1\%\) change in frequency. Find the steady-state frequency drop with (a) governor dead/blocked, (b) active speed governor.

**Solution:**
- **Load damping \(D\):** \(1\%\) of \(100\text{ MW} = 1\text{ MW}\) per \(0.5\text{ Hz}\) (\(1\%\) of 50 Hz), so \(D = \frac{1}{0.5} = 2\text{ MW/Hz}\).
- **Speed regulation \(R\):** \(4\%\) of \(50\text{ Hz} = 2\text{ Hz}\) for \(100\text{ MW}\), so \(R = \frac{2}{100} = 0.02\text{ Hz/MW}\) (\(1/R = 50\text{ MW/Hz}\)).
- **(a) Without governor action (\(1/R = 0\)):**
  $$\Delta f_{ss} = -\frac{\Delta P_D}{D} = -\frac{2}{2} = \mathbf{-1.0\text{ Hz}} \quad (f = 49.0\text{ Hz})$$
- **(b) With active governor:**
  $$\beta = D + \frac{1}{R} = 2 + 50 = 52\text{ MW/Hz}$$
  $$\Delta f_{ss} = -\frac{2}{52} = \mathbf{-0.0385\text{ Hz}} \quad (f = 49.962\text{ Hz})$$
  Generator picks up \(\Delta P_g = -\frac{1}{R}\Delta f_{ss} = 1.923\text{ MW}\); load reduction accounts for \(D|\Delta f_{ss}| = 0.077\text{ MW}\).

#### Numerical 3.2: Two-Area Interconnected System Response
Two interconnected 50 Hz areas have rated capacities \(P_{r1} = 2000\text{ MW}\) and \(P_{r2} = 1000\text{ MW}\). Both have \(R = 0.05\text{ pu}\) and \(D = 1.0\text{ pu}\) (on their own bases). A sudden load increase \(\Delta P_{D1} = 100\text{ MW}\) occurs in Area 1. Find the steady-state frequency deviation and tie-line power transfer \(\Delta P_{12}\).

**Solution:**
Convert \(\beta_1, \beta_2\) to MW/Hz:
- Area 1: \(1/R_1 = \frac{2000}{0.05 \times 50} = 800\text{ MW/Hz}\); \(D_1 = \frac{1.0 \times 2000}{50} = 40\text{ MW/Hz} \implies \beta_1 = 840\text{ MW/Hz}\).
- Area 2: \(1/R_2 = \frac{1000}{0.05 \times 50} = 400\text{ MW/Hz}\); \(D_2 = \frac{1.0 \times 1000}{50} = 20\text{ MW/Hz} \implies \beta_2 = 420\text{ MW/Hz}\).
- **Steady-state frequency change:**
  $$\Delta f_{ss} = -\frac{100}{840 + 420} = -\frac{100}{1260} = \mathbf{-0.0794\text{ Hz}}$$
- **Tie-line power transfer (from Area 1 to Area 2; negative means flowing INTO Area 1):**
  $$\Delta P_{12} = -\frac{\beta_2}{\beta_1 + \beta_2}\Delta P_{D1} = -\frac{420}{1260}(100) = \mathbf{-33.33\text{ MW}}$$
  Area 2 exports \(33.33\text{ MW}\) to assist Area 1, which increases its own generation by \(63.49\text{ MW}\) while load damping supplies \(3.17\text{ MW}\).

---

## Module IV: Short Circuit Analysis

### 4.1 Transients on a Transmission Line & Synchronous Machine Short Circuit

When a short circuit strikes a series \(RL\) transmission line excited by \(v(t) = V_m \sin(\omega t + \alpha)\):
$$i(t) = \underbrace{\frac{V_m}{|Z|}\sin(\omega t + \alpha - \theta)}_{\text{Symmetrical AC component}} - \underbrace{\frac{V_m}{|Z|}\sin(\alpha - \theta)\,e^{-(R/L)t}}_{\text{Decaying DC offset}}$$
where \(\theta = \tan^{-1}(\omega L / R)\). **Maximum DC offset (doubling effect)** occurs if the fault strikes when \(\alpha - \theta = \pm \pi/2\) (at voltage zero crossing for a purely inductive line).

**Synchronous Machine Short Circuit:** Due to armature reaction flux decaying across damper and field windings, symmetrical fault current passes through three regimes:
1. **Subtransient** (\(0\)–\(2\) cycles): \(I'' = |E''_g|/X''_d\) (damper windings shield field).
2. **Transient** (\(2\)–\(30\) cycles): \(I' = |E'_g|/X'_d\) (field winding decays).
3. **Steady-state**: \(I = |E_g|/X_d\) (synchronous reactance dominates).

When the machine is **loaded** prior to the fault (\(I_L\) flowing at terminal voltage \(V_t\)):
$$E''_g = V_t + jX''_d I_L, \qquad E'_g = V_t + jX'_d I_L$$
Circuit breakers are selected using:
- **Momentary (Making) Current** (with DC offset multiplier \(1.6\)–\(1.8\) on subtransient peak): \(I_{\text{peak}} = 2.55 \times I_{b,\text{sym}}\) (IEC).
- **Interrupting (Breaking) Capacity** (MVA): \(\text{MVA}_b = \sqrt{3}\,V_{L,\text{rated}}\,I_{b,\text{sym}}\).

### 4.2 \(Z_{\text{bus}}\) Building Algorithm & Short-Circuit Studies

The bus impedance matrix \([Z_{\text{bus}}] = [Y_{\text{bus}}]^{-1}\) gives Thevenin equivalents directly: \(Z_{kk} = Z_{\text{th}}\) at bus \(k\), so a 3-phase bolted fault at bus \(k\) yields:
$$I_{f,k} = \frac{V_k^{(0)}}{Z_{kk}}, \qquad V_j^{(f)} = V_j^{(0)} - \frac{Z_{jk}}{Z_{kk}} V_k^{(0)}$$

**Step-by-step \(Z_{\text{bus}}\) Modification Rules** (adding element \(z_b\)):
1. **Type 1 (New bus \(p\) to reference):** Add row/col \(p\): \(Z_{pi}=Z_{ip}=0\), \(Z_{pp}=z_b\).
2. **Type 2 (New bus \(p\) to existing bus \(k\)):** Copy row/col \(k\) into row/col \(p\); set \(Z_{pp} = Z_{kk} + z_b\).
3. **Type 3 (Existing bus \(k\) to reference):** Create temporary row/col \((n+1)\) as Type 2, then **Kron-reduce**: \(Z_{ij}^{\text{new}} = Z_{ij} - \frac{Z_{i,n+1} Z_{n+1,j}}{Z_{kk} + z_b}\).
4. **Type 4 (Link between existing buses \(j\) and \(k\)):** Create row/col \((n+1)\) equal to \((\text{row/col } j - \text{row/col } k)\) with diagonal \(Z_{jj} + Z_{kk} - 2Z_{jk} + z_b\), then Kron-reduce.

### 4.3 Symmetrical Components, \(\Delta\)-Y Phase Shift & Sequence Networks

Fortescue's theorem decomposes any unbalanced three-phase phasor set into positive- (1), negative- (2), and zero-sequence (0) balanced sets using operator \(a = 1\angle 120^\circ\) (\(1 + a + a^2 = 0\)):
$$\begin{bmatrix} V_a \\ V_b \\ V_c \end{bmatrix} = \underbrace{\begin{bmatrix} 1 & 1 & 1 \\ 1 & a^2 & a \\ 1 & a & a^2 \end{bmatrix}}_{A} \begin{bmatrix} V_{a0} \\ V_{a1} \\ V_{a2} \end{bmatrix}, \qquad \begin{bmatrix} V_{a0} \\ V_{a1} \\ V_{a2} \end{bmatrix} = \frac{1}{3}\begin{bmatrix} 1 & 1 & 1 \\ 1 & a & a^2 \\ 1 & a^2 & a \end{bmatrix}\begin{bmatrix} V_a \\ V_b \\ V_c \end{bmatrix}$$

- **Phase Shift in Y-\(\Delta\) Transformers (Yd1 / Yd11):** By American/IEC convention, HV side leads LV side by \(30^\circ\) for **positive sequence** (\(\angle +30^\circ\)) and **lags** by \(30^\circ\) for **negative sequence** (\(\angle -30^\circ\)). Zero-sequence currents cannot leave a \(\Delta\) winding to the line side, though they circulate inside the \(\Delta\).
- **Sequence Impedances:**
  - *Synchronous Machine:* \(Z_1 = jX''_d\) (only positive sequence has generated emf \(E_a\)), \(Z_2 = jX_2 \approx jX''_d\), \(Z_0 = jX_0\) (smallest); neutral grounding adds \(3Z_n\) to \(Z_0\).
  - *Transmission Line:* \(Z_1 = Z_2\), \(Z_0 \approx 2.5\text{ to }3.5\,Z_1\) (higher due to earth return).
  - *Transformer:* \(Z_1 = Z_2 = Z_{\text{leakage}}\); \(Z_0\) connection depends on winding grounding (series closed for Yg-Yg; series open on Y side and shunted to ref on \(\Delta\) side for Yg-\(\Delta\)).

### 4.4 Unsymmetrical Fault Analysis (Single-Phase Sequence Interconnections)

| Fault Type (Phase \(a\) symmetric) | Boundary Conditions | Sequence Network Connection | Fault Current \(I_{a1}\) |
|---|---|---|---|
| **3-Phase Balanced** | \(V_a=V_b=V_c=I_f Z_f\) | Positive only (+ \(Z_f\)) | \(E_a / (Z_1 + Z_f)\) |
| **LG (a-g)** | \(I_b = I_c = 0,\; V_a = I_a Z_f\) | **Series:** 1, 2, 0 (+ \(3Z_f\)) | \(\dfrac{E_a}{Z_1 + Z_2 + Z_0 + 3Z_f}\) |
| **LL (b-c)** | \(I_a = 0,\; I_b = -I_c,\; V_b - V_c = I_b Z_f\) | **Parallel:** 1 & 2 (+ \(Z_f\)) | \(\dfrac{E_a}{Z_1 + Z_2 + Z_f}\) |
| **LLG (b-c-g)** | \(I_a = 0,\; V_b = V_c = (I_b+I_c)Z_f\) | **Parallel:** 1, 2, (0 + \(3Z_f\)) | \(\dfrac{E_a}{Z_1 + \dfrac{Z_2(Z_0+3Z_f)}{Z_2+Z_0+3Z_f}}\) |

Using **\(Z_{\text{bus}}\)** for a general fault at bus \(k\), replace \(Z_1, Z_2, Z_0\) in the table above with the diagonal elements \(Z_{kk}^{(1)}, Z_{kk}^{(2)}, Z_{kk}^{(0)}\) of the respective sequence \(Z_{\text{bus}}\) matrices. Post-fault sequence voltage at any bus \(j\) is \(V_j^{(m)} = V_j^{(m)}(0) - Z_{jk}^{(m)} I_{f,k}^{(m)}\) (\(m = 0,1,2\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 820 290" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- 4 panels 2x2 -->
  <!-- Panel 1: 3-phase -->
  <rect x="10" y="10" width="390" height="128" rx="8" fill="none" stroke="currentColor" opacity="0.25"/>
  <text x="24" y="30" fill="#3b82f6" font-size="12" font-weight="bold">1. Three-Phase Balanced Fault (Symmetrical)</text>
  <rect x="75" y="54" width="110" height="44" rx="5" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="130" y="73" fill="#3b82f6" font-size="10.5" text-anchor="middle" font-weight="bold">Pos Seq (Z₁)</text>
  <text x="130" y="88" fill="currentColor" font-size="9.5" text-anchor="middle">with emf E_a</text>
  <line x1="185" y1="64" x2="265" y2="64" stroke="currentColor" stroke-width="1.6"/>
  <line x1="185" y1="88" x2="265" y2="88" stroke="currentColor" stroke-width="1.6"/>
  <rect x="252" y="64" width="26" height="24" rx="3" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.5"/>
  <text x="265" y="80" fill="#ef4444" font-size="9.5" text-anchor="middle">Z_f</text>
  <text x="225" y="58" fill="currentColor" font-size="9.5" text-anchor="middle">I_a1 →</text>
  <text x="200" y="122" fill="currentColor" font-size="10" text-anchor="middle">I_a = I_a1 = E_a / (Z₁ + Z_f)</text>

  <!-- Panel 2: LG Fault -->
  <rect x="418" y="10" width="390" height="128" rx="8" fill="none" stroke="currentColor" opacity="0.25"/>
  <text x="432" y="30" fill="#ef4444" font-size="12" font-weight="bold">2. Single Line-to-Ground (LG) Fault — Series</text>
  <!-- 3 stacked boxes connected in series -->
  <rect x="444" y="48" width="90" height="32" rx="4" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="489" y="68" fill="#3b82f6" font-size="10" text-anchor="middle" font-weight="bold">Pos (E_a, Z₁)</text>
  <rect x="556" y="48" width="84" height="32" rx="4" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.5"/>
  <text x="598" y="68" fill="#10b981" font-size="10" text-anchor="middle" font-weight="bold">Neg (Z₂)</text>
  <rect x="662" y="48" width="84" height="32" rx="4" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="704" y="68" fill="#f59e0b" font-size="10" text-anchor="middle" font-weight="bold">Zero (Z₀)</text>
  <!-- series loop -->
  <line x1="534" y1="64" x2="556" y2="64" stroke="currentColor" stroke-width="1.5"/>
  <line x1="640" y1="64" x2="662" y2="64" stroke="currentColor" stroke-width="1.5"/>
  <path d="M 746 64 L 774 64 L 774 98 L 430 98 L 430 64 L 444 64" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="576" y="88" width="44" height="19" rx="3" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="598" y="101" fill="#ef4444" font-size="9.5" text-anchor="middle">3Z_f</text>
  <text x="613" y="124" fill="currentColor" font-size="10" text-anchor="middle">I_a0 = I_a1 = I_a2 ;  I_f = 3 I_a1</text>

  <!-- Panel 3: LL Fault -->
  <rect x="10" y="152" width="390" height="128" rx="8" fill="none" stroke="currentColor" opacity="0.25"/>
  <text x="24" y="172" fill="#10b981" font-size="12" font-weight="bold">3. Line-to-Line (LL) Fault — Parallel (1 &amp; 2)</text>
  <rect x="56" y="196" width="110" height="44" rx="5" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="111" y="216" fill="#3b82f6" font-size="10.5" text-anchor="middle" font-weight="bold">Pos (E_a, Z₁)</text>
  <text x="111" y="230" fill="currentColor" font-size="9" text-anchor="middle">I_a1 →</text>
  <rect x="244" y="196" width="110" height="44" rx="5" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.6"/>
  <text x="299" y="216" fill="#10b981" font-size="10.5" text-anchor="middle" font-weight="bold">Neg (Z₂)</text>
  <text x="299" y="230" fill="currentColor" font-size="9" text-anchor="middle">← I_a2</text>
  <line x1="166" y1="206" x2="244" y2="206" stroke="currentColor" stroke-width="1.6"/>
  <line x1="166" y1="230" x2="244" y2="230" stroke="currentColor" stroke-width="1.6"/>
  <rect x="190" y="197" width="30" height="18" rx="3" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="205" y="209" fill="#ef4444" font-size="9" text-anchor="middle">Z_f</text>
  <text x="205" y="264" fill="currentColor" font-size="10" text-anchor="middle">I_a0 = 0 ;  I_a2 = −I_a1 ;  |I_f| = √3 |I_a1|</text>

  <!-- Panel 4: LLG Fault -->
  <rect x="418" y="152" width="390" height="128" rx="8" fill="none" stroke="currentColor" opacity="0.25"/>
  <text x="432" y="172" fill="#8b5cf6" font-size="12" font-weight="bold">4. Double Line-to-Ground (LLG) — Parallel (1, 2, 0)</text>
  <!-- Top bus F, bottom bus N -->
  <line x1="454" y1="194" x2="770" y2="194" stroke="currentColor" stroke-width="1.8"/>
  <line x1="454" y1="244" x2="770" y2="244" stroke="currentColor" stroke-width="1.8"/>
  <!-- Pos -->
  <rect x="454" y="204" width="84" height="30" rx="4" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="496" y="223" fill="#3b82f6" font-size="9.5" text-anchor="middle" font-weight="bold">Pos (E_a, Z₁)</text>
  <line x1="496" y1="194" x2="496" y2="204" stroke="currentColor" stroke-width="1.4"/>
  <line x1="496" y1="234" x2="496" y2="244" stroke="currentColor" stroke-width="1.4"/>
  <!-- Neg -->
  <rect x="570" y="204" width="80" height="30" rx="4" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.5"/>
  <text x="610" y="223" fill="#10b981" font-size="9.5" text-anchor="middle" font-weight="bold">Neg (Z₂)</text>
  <line x1="610" y1="194" x2="610" y2="204" stroke="currentColor" stroke-width="1.4"/>
  <line x1="610" y1="234" x2="610" y2="244" stroke="currentColor" stroke-width="1.4"/>
  <!-- Zero + 3Zf -->
  <rect x="684" y="204" width="86" height="30" rx="4" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="727" y="223" fill="#f59e0b" font-size="9.5" text-anchor="middle" font-weight="bold">Z₀ + 3Z_f</text>
  <line x1="727" y1="194" x2="727" y2="204" stroke="currentColor" stroke-width="1.4"/>
  <line x1="727" y1="234" x2="727" y2="244" stroke="currentColor" stroke-width="1.4"/>
  <text x="613" y="264" fill="currentColor" font-size="10" text-anchor="middle">V_a0 = V_a1 = V_a2 ;  I_a1 + I_a2 + I_a0 = 0</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4: Standard sequence network interconnections for balanced 3-phase, single line-to-ground (LG), line-to-line (LL), and double line-to-ground (LLG) faults with fault impedance Z_f.</figcaption>
</figure>

---

### Worked Numericals — Module IV

#### Numerical 4.1: 3-Phase Fault Current & Circuit Breaker Rating
A \(25\text{ MVA}, 11\text{ kV}\) synchronous generator with \(X''_d = 0.20\text{ pu}\) is connected to an \(11\text{ kV}\) busbar supplying a feeder via a circuit breaker. Neglecting pre-fault load, find: (a) symmetrical subtransient fault current, (b) CB symmetrical breaking MVA, and (c) peak making current.

**Solution:**
1. **Base current:** \(I_b = \frac{25}{\sqrt{3} \times 11} = 1.3122\text{ kA}\).
2. **(a) Symmetrical fault current:** \(I''_{\text{pu}} = \frac{1.0\angle 0^\circ}{j0.20} = 5.0\angle -90^\circ\text{ pu} \implies I'' = 5.0 \times 1.3122 = \mathbf{6.561\text{ kA}}\).
3. **(b) Breaking capacity:** \(\text{MVA}_b = \sqrt{3} \times 11 \times 6.561 = \mathbf{125.0\text{ MVA}}\) (i.e., \(S_b / X''_d = 25/0.2 = 125\text{ MVA}\)).
4. **(c) Peak making current (IEC):** \(I_{\text{making}} = 2.55 \times 6.561 = \mathbf{16.73\text{ kA peak}}\).

#### Numerical 4.2: LG vs LL vs LLG Faults on a Solidly Grounded Generator
A \(50\text{ MVA}, 13.8\text{ kV}\) generator (solidly grounded) has \(X_1 = X_2 = 0.20\text{ pu}\) and \(X_0 = 0.05\text{ pu}\). Compute the per-unit and actual fault currents for bolted (a) 3-phase, (b) LG, and (c) LL faults at its terminals (\(E_a = 1.0\angle 0^\circ\text{ pu}\)).

**Solution:**
Base current: \(I_b = \frac{50}{\sqrt{3} \times 13.8} = 2.0918\text{ kA}\).
- **(a) 3-Phase Fault:** \(I_{f,3\phi} = \frac{1.0}{j0.20} = -j5.0\text{ pu} \implies \mathbf{10.46\text{ kA}}\).
- **(b) LG Fault:** \(I_{a1} = \frac{1.0}{j(0.20 + 0.20 + 0.05)} = -j2.222\text{ pu}\).
  $$I_{f,\text{LG}} = 3 I_{a1} = -j6.667\text{ pu} \implies \mathbf{13.95\text{ kA}}$$
  *(Note: On a solidly grounded generator with \(X_0 < X_1\), LG fault current EXCEEDS the 3-phase fault current!)*
- **(c) LL Fault:** \(I_{a1} = \frac{1.0}{j(0.20 + 0.20)} = -j2.50\text{ pu}\).
  $$|I_{f,\text{LL}}| = \sqrt{3}\,|I_{a1}| = 1.732 \times 2.50 = 4.330\text{ pu} \implies \mathbf{9.06\text{ kA}}$$

---

## Module V: Power System Stability

### 5.1 Dynamics of Synchronous Machine & Swing Equation

By Newton's second law for rotation, accelerating torque \(T_a = T_m - T_e = J \alpha_m\). Multiplying by synchronous speed \(\omega_{sm}\) converts torque to power (\(P = T\omega\)). Defining the **inertia constant** \(H = \frac{\text{Stored KE at rated speed}}{\text{MVA rating } G} = \frac{\frac{1}{2}J\omega_{sm}^2}{G}\) (in seconds or MJ/MVA) and **electrical rotor angle** \(\delta\) relative to a synchronously rotating reference frame:
$$M \frac{d^2\delta}{dt^2} = P_m - P_e = P_a$$
where (for \(\delta\) in **electrical degrees**, with system rating \(G\) in MVA and frequency \(f\) in Hz):
$$M = \frac{GH}{180 f} \;\left(\frac{\text{MJ}\cdot\text{s}}{\text{elect. deg}}\right) \qquad \text{or (in elect. rad):} \quad M = \frac{GH}{\pi f} = \frac{2H}{\omega_s}\text{ (in p.u.)}$$

### 5.2 Power-Angle Equation & Node Elimination Technique

For a cylindrical-rotor generator with internal emf \(E\angle\delta\) connected across total transfer reactance \(X\) to an infinite bus \(V\angle 0^\circ\):
$$P_e = \frac{|E||V|}{X}\sin\delta = P_{\max}\sin\delta$$

For a **multi-node network** (where all loads are converted to constant admittances and absorbed into \(Y_{\text{bus}}\)), partition buses into **internal generator nodes (1)** and **non-generator/load nodes (2)**:
$$\begin{bmatrix} I_1 \\ 0 \end{bmatrix} = \begin{bmatrix} Y_{11} & Y_{12} \\ Y_{21} & Y_{22} \end{bmatrix} \begin{bmatrix} E_1 \\ V_2 \end{bmatrix} \implies Y_{\text{red}} = Y_{11} - Y_{12} Y_{22}^{-1} Y_{21}$$
This **Kron node elimination** yields direct transfer admittances between generators for stability studies:
$$P_{ei} = |E_i|^2 G_{ii} + \sum_{j \ne i} |E_i||E_j||Y_{ij}|\cos(\theta_{ij} - \delta_i + \delta_j)$$

### 5.3 Steady-State Stability & Equal Area Criterion (EAC)

- **Steady-State Stability Limit:** Maximum power transferable under slow, gradual load increments is \(P_{\max} = |E||V|/X\) at \(\delta = 90^\circ\). Stability requires positive **synchronizing power coefficient**:
  $$P_s = \frac{dP_e}{d\delta}\bigg|_{\delta_0} = \frac{|E||V|}{X}\cos\delta_0 > 0 \quad (\delta_0 < 90^\circ)$$
- **Equal Area Criterion (Transient Stability):** Multiplying the swing equation by \(2\frac{d\delta}{dt}\) and integrating gives:
  $$\left(\frac{d\delta}{dt}\right)^2 = \frac{2}{M}\int_{\delta_0}^{\delta} (P_m - P_e)\,d\delta$$
  For the rotor to settle back (\(\dot{\delta} = 0\) at \(\delta_{\max}\)), the **accelerating area \(A_1\) must equal the decelerating area \(A_2\)**:
  $$\int_{\delta_0}^{\delta_c} (P_m - P_{e,\text{fault}})\,d\delta = \int_{\delta_c}^{\delta_{\max}} (P_{e,\text{post}} - P_m)\,d\delta$$

For a fault on one circuit of a double-circuit line with pre-fault curve \(P_{I} = P_{m1}\sin\delta\), during-fault \(P_{II} = P_{m2}\sin\delta\), and post-fault \(P_{III} = P_{m3}\sin\delta\), the **critical clearing angle** \(\delta_{cr}\) (where \(\delta_{\max} = \pi - \sin^{-1}(P_m / P_{m3})\) in radians) is:
$$\cos\delta_{cr} = \frac{P_m(\delta_{\max} - \delta_0) + P_{m3}\cos\delta_{\max} - P_{m2}\cos\delta_0}{P_{m3} - P_{m2}}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 800 280" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr801c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="60" y1="230" x2="430" y2="230" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr801c)"/>
  <line x1="60" y1="230" x2="60" y2="22" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr801c)"/>
  <text x="438" y="234" fill="currentColor" font-size="11.5" font-weight="bold">δ</text>
  <text x="48" y="28" fill="currentColor" font-size="11.5" font-weight="bold" text-anchor="end">P</text>
  <text x="240" y="266" fill="currentColor" font-size="10.5" text-anchor="middle" opacity="0.85">Figure 5a: Equal Area Criterion (Fault Cleared at δ_c)</text>

  <!-- Accelerating Area A1 (red shade) between delta0=115 and deltac=188 -->
  <path d="M 115 142 L 188 142 L 188 187 Q 152 178 115 186 Z" fill="rgba(239,68,68,0.22)" stroke="none"/>
  <text x="152" y="166" fill="#ef4444" font-size="12" font-weight="bold" text-anchor="middle">A₁</text>
  <!-- Decelerating Area A2 (green shade) between deltac=188 and dmax=305 -->
  <path d="M 188 142 L 305 142 Q 252 68 188 94 Z" fill="rgba(16,185,129,0.22)" stroke="none"/>
  <text x="246" y="119" fill="#10b981" font-size="12" font-weight="bold" text-anchor="middle">A₂</text>

  <!-- Pre-fault curve (blue) P_m1 sin(d): peak at x=240 (90 deg), y=40 -->
  <path d="M 60 230 Q 150 40 240 40 Q 330 40 410 230" fill="none" stroke="#3b82f6" stroke-width="1.8" stroke-dasharray="5 3"/>
  <text x="240" y="34" fill="#3b82f6" font-size="9.5" text-anchor="middle">Pre-fault P_m1 sinδ</text>
  <!-- Post-fault curve (green) P_m3 sin(d): peak at x=240, y=80 -->
  <path d="M 60 230 Q 150 80 240 80 Q 330 80 410 230" fill="none" stroke="#10b981" stroke-width="2"/>
  <text x="348" y="96" fill="#10b981" font-size="9.5">Post-fault P_m3 sinδ</text>
  <!-- During-fault curve (red) P_m2 sin(d): peak at x=240, y=176 -->
  <path d="M 60 230 Q 150 176 240 176 Q 330 176 410 230" fill="none" stroke="#ef4444" stroke-width="2"/>
  <text x="348" y="206" fill="#ef4444" font-size="9.5">Fault P_m2 sinδ</text>

  <!-- Pm line -->
  <line x1="60" y1="142" x2="395" y2="142" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="45" y="146" fill="#f59e0b" font-size="10.5" font-weight="bold" text-anchor="end">P_m</text>

  <!-- Vertical drop lines -->
  <line x1="115" y1="142" x2="115" y2="230" stroke="currentColor" stroke-dasharray="3 3" opacity="0.6"/>
  <text x="115" y="244" fill="currentColor" font-size="10" text-anchor="middle">δ₀</text>
  <line x1="188" y1="94" x2="188" y2="230" stroke="currentColor" stroke-dasharray="3 3" opacity="0.6"/>
  <text x="188" y="244" fill="currentColor" font-size="10" text-anchor="middle">δ_c</text>
  <line x1="305" y1="142" x2="305" y2="230" stroke="currentColor" stroke-dasharray="3 3" opacity="0.6"/>
  <text x="305" y="244" fill="currentColor" font-size="10" text-anchor="middle">δ_max</text>
  <text x="410" y="244" fill="currentColor" font-size="9.5" text-anchor="middle">180°</text>

  <!-- Panel B: Swing Curves -->
  <line x1="490" y1="230" x2="775" y2="230" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr801c)"/>
  <line x1="490" y1="230" x2="490" y2="22" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr801c)"/>
  <text x="782" y="234" fill="currentColor" font-size="11.5" font-weight="bold">t (s)</text>
  <text x="480" y="28" fill="currentColor" font-size="11.5" font-weight="bold" text-anchor="end">δ°</text>
  <text x="632" y="266" fill="currentColor" font-size="10.5" text-anchor="middle" opacity="0.85">Figure 5b: Swing Curves (t_c vs t_cr)</text>

  <!-- Unstable (red) -->
  <path d="M 490 185 Q 530 182 560 150 Q 600 98 660 28" fill="none" stroke="#ef4444" stroke-width="2"/>
  <text x="666" y="34" fill="#ef4444" font-size="9.5" font-weight="bold">Unstable (t_c &gt; t_cr)</text>
  <!-- Critically stable (amber) -->
  <path d="M 490 185 Q 535 180 572 142 Q 625 88 700 84 L 760 84" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5 3"/>
  <text x="706" y="76" fill="#f59e0b" font-size="9.5">Critical (t_c = t_cr)</text>
  <!-- Stable (green) -->
  <path d="M 490 185 Q 525 182 555 152 Q 590 120 620 132 Q 655 150 685 168 Q 720 185 758 164" fill="none" stroke="#10b981" stroke-width="2"/>
  <text x="705" y="196" fill="#10b981" font-size="9.5" font-weight="bold">Stable (t_c &lt; t_cr)</text>
  <!-- Clearing time marker -->
  <line x1="555" y1="120" x2="555" y2="230" stroke="currentColor" stroke-dasharray="3 3" opacity="0.5"/>
  <text x="555" y="244" fill="currentColor" font-size="9.5" text-anchor="middle">t_c</text>
  <text x="480" y="189" fill="currentColor" font-size="9.5" text-anchor="end">δ₀</text>
  <text x="480" y="88" fill="currentColor" font-size="9.5" text-anchor="end">δ_cr</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5: (a) Equal Area Criterion balancing accelerating area A₁ against decelerating area A₂; (b) Swing curves illustrating stable, critically stable, and unstable rotor-angle trajectories.</figcaption>
</figure>

### 5.4 Numerical Solution of Swing Equation, Multi-Machine Stability & Improvement

**Point-by-Point (Step-by-Step) Method** (time step \(\Delta t\), typically \(0.05\text{ s}\)):
1. At interval \(n\), accelerating power is \(P_{a(n-1)} = P_m - P_{e(n-1)}\) (at a discontinuity such as fault onset/clearing, average \(P_a\) just before and after the event).
2. Incremental angle change: \(\Delta \delta_n = \Delta \delta_{n-1} + \frac{(\Delta t)^2}{M} P_{a(n-1)}\).
3. Updated rotor angle: \(\delta_n = \delta_{n-1} + \Delta \delta_n\).

More accurate solvers (Modified Euler, Runge-Kutta 4th order) are used in industrial software alongside implicit trapezoidal integration for multi-machine DAEs.

**Factors Affecting Transient Stability & Improvement Methods:**
- Increase **inertia constant \(H\)** (heavier rotating mass slows acceleration).
- Reduce **transfer reactance \(X\)** (parallel lines, series capacitors, bundled conductors, lower-reactance transformers).
- **High-speed fault clearing** (fast numerical relays + 2-cycle CBs + single-pole auto-reclosing).
- **Fast excitation (static AVR + PSS)**, **steam turbine fast valving**, **dynamic braking resistors**, and **FACTS devices (SVC/STATCOM/TCSC)**.

---

### Worked Numericals — Module V

#### Numerical 5.1: Equal Area Criterion — Critical Clearing Angle
A 50 Hz generator delivers \(P_m = 1.0\text{ pu}\) to an infinite bus through a double-circuit line. Pre-fault \(P_{m1} = 2.0\text{ pu}\), during-fault \(P_{m2} = 0.5\text{ pu}\), and post-fault (one line open) \(P_{m3} = 1.5\text{ pu}\). Calculate the critical clearing angle \(\delta_{cr}\).

**Solution:**
1. Initial angle: \(\delta_0 = \sin^{-1}\!\left(\frac{1.0}{2.0}\right) = 30^\circ = 0.5236\text{ rad}\).
2. Maximum swing angle: \(\delta_{\max} = 180^\circ - \sin^{-1}\!\left(\frac{1.0}{1.5}\right) = 180^\circ - 41.81^\circ = 138.19^\circ = 2.4119\text{ rad}\).
3. Critical clearing angle formula:
   $$\cos\delta_{cr} = \frac{1.0(2.4119 - 0.5236) + 1.5\cos(138.19^\circ) - 0.5\cos(30^\circ)}{1.5 - 0.5}$$
   - Numerator \(= 1.8883 + 1.5(-0.7454) - 0.5(0.8660) = 1.8883 - 1.1181 - 0.4330 = 0.3372\).
   - Denominator \(= 1.0\).
   $$\delta_{cr} = \cos^{-1}(0.3372) = \mathbf{70.29^\circ}$$

#### Numerical 5.2: Point-by-Point Swing Equation (First Two Steps)
A \(20\text{ MVA}, 50\text{ Hz}\) generator with \(H = 3.0\text{ MJ/MVA}\) delivers \(P_e = 18\text{ MW}\) (\(P_m = 18\text{ MW}\)) at \(\delta_0 = 25^\circ\) when a sustained fault drops \(P_e\) to \(8\sin\delta\text{ MW}\) (pre-fault max \(P_{m1} = 18/\sin 25^\circ = 42.59\text{ MW}\)). Using \(\Delta t = 0.05\text{ s}\), find \(\delta\) at \(t = 0.05\text{ s}\) and \(t = 0.10\text{ s}\).

**Solution:**
1. Angular momentum constant \(M = \frac{GH}{180 f} = \frac{20 \times 3.0}{180 \times 50} = 0.006667\text{ MJ}\cdot\text{s/elect. deg}\).
2. Multiplier \(K = \frac{(\Delta t)^2}{M} = \frac{(0.05)^2}{0.006667} = 0.375\text{ deg/MW}\).
3. **At \(t = 0\):** Discontinuity occurs!
   - \(P_{a(0^-)} = 0\text{ MW}\); \(P_{a(0^+)} = 18 - 8\sin 25^\circ = 18 - 3.381 = 14.619\text{ MW}\).
   - Average accelerating power: \(P_{a,\text{avg}(0)} = \frac{0 + 14.619}{2} = 7.310\text{ MW}\).
4. **Step 1 (\(t = 0.05\text{ s}\)):**
   $$\Delta\delta_1 = 0 + 0.375(7.310) = 2.74^\circ \implies \delta_1 = 25^\circ + 2.74^\circ = \mathbf{27.74^\circ}$$
5. **Step 2 (\(t = 0.10\text{ s}\)):**
   - \(P_{a(1)} = 18 - 8\sin 27.74^\circ = 18 - 3.724 = 14.276\text{ MW}\).
   $$\Delta\delta_2 = 2.74^\circ + 0.375(14.276) = 8.09^\circ \implies \delta_2 = 27.74^\circ + 8.09^\circ = \mathbf{35.83^\circ}$$

---

## Practice Problems

1. *(Module I)* Two buses are linked by impedance \(0.05 + j0.15\text{ pu}\). Bus 1 is slack at \(1.02\angle 0^\circ\); Bus 2 draws \(1.2 + j0.5\text{ pu}\). Perform two Gauss-Seidel iterations starting at \(1.0\angle 0^\circ\). *(Ans: \(V_2^{(1)} = 0.858 - j0.160 = 0.873\angle -10.56^\circ\text{ pu}\); \(V_2^{(2)} \approx 0.831\angle -12.8^\circ\text{ pu}\))*
2. *(Module II)* Two thermal units have cost functions \(C_1 = 500 + 5.3 P_1 + 0.004 P_1^2\) and \(C_2 = 400 + 5.5 P_2 + 0.006 P_2^2\) (Rs/h). Find optimal generation and total cost for a lossless demand of \(800\text{ MW}\). *(Ans: \(P_1 = 490\text{ MW}, P_2 = 310\text{ MW}, \lambda = 9.22\text{ Rs/MWh}, F_T = 7687.2\text{ Rs/h}\))*
3. *(Module III)* A single-area \(500\text{ MW}, 50\text{ Hz}\) system has \(R = 3\%\) and \(D = 1.5\text{ pu}\) (1.5% load change per 1% frequency change). Calculate the steady-state frequency drop for a \(50\text{ MW}\) load step. *(Ans: \(\beta = 348.33\text{ MW/Hz}\), \(\Delta f_{ss} = -0.1435\text{ Hz}\))*
4. *(Module IV)* A \(100\text{ MVA}, 11\text{ kV}\) solidly grounded generator has \(X_1 = 0.15, X_2 = 0.15, X_0 = 0.06\text{ pu}\). Determine the fault current for a bolted double line-to-ground (LLG) fault on phases \(b\) and \(c\). *(Ans: \(I_{a1} = -j5.185\text{ pu}\), \(I_{a0} = +j3.704\text{ pu}\), \(I_f = 3I_{a0} = 11.11\text{ pu} = 58.32\text{ kA}\))*
5. *(Module V)* A 60 Hz machine with \(P_{m1} = 1.8\text{ pu}\), \(P_{m2} = 0\text{ pu}\) (3-phase bolted fault), and \(P_{m3} = 1.4\text{ pu}\) delivers \(P_m = 0.9\text{ pu}\). Find the critical clearing angle \(\delta_{cr}\). *(Ans: \(\delta_0 = 30^\circ, \delta_{\max} = 140.0^\circ, \delta_{cr} = 62.6^\circ\))*
