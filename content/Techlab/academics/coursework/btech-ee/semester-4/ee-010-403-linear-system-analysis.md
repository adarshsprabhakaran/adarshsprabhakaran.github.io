---
title: "EE 010 403 — Linear System Analysis"
linkTitle: "Linear System Analysis"
weight: 30
description: "MGU B.Tech EE (2010 Scheme) · Semester 4 · EE 010 403 — Linear System Analysis (4 credits)."
tags: ["B.Tech EE", "Semester 4", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 403`
- **Semester:** Semester 4
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hours tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 19–20)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To Provide sound knowledge in the analysis of linear time invariant continuous
systems

### Module 1 — (12 Hrs)

Review of system concepts –classification of systems- linear, non - linear, static, dynamic,
time variant and time invariant, continuous time and discrete time, distributed and lumped
parameter systems. Open loop and closed loop systems. Transfer function of linear systems.
Mathematical modelling of electrical systems, operational amplifier circuits, Mechanical
translational and rotational systems, electromechanical systems, linearization of nonlinear
models.

### Module 2 — (12 Hrs)

Block diagram representation of systems-Block diagram reduction. Signal flow graph-signal
flow graph from equations. Maison's gain formula. Construction of Signal flow graph from
Block diagram and vice –versa. Modelling in State Space-state space- representation of
dynamic systems.

### Module 3 — (12Hrs)

Effect of parameter variation in open loop control systems, closed loop control systems,
sensitivity, gain and stability.
Time domain analysis for linear systems-response to standard inputs-type and order of a
system-response of first order system to unit step, unit ramp and unit impulse signals-step
response of second order systems-time domain specifications.
Error analysis - steady state error and error constants- Dynamic error coefficients.

### Module 4 — (12Hrs)

Concept of stability, BIBO stability. Effect of location of poles on stability. Routh- Hurwitz
criterion. Relative stability analysis. Root locus- effect of addition of poles and zeros on
root locus. Analysis of stability by Lyapunov's Direct method – Concept of definiteness-
Liapunov's stability theorem, Sylvester's theorem.

### Module 5 — (12Hrs)

Network functions-network function for two port –pole and zeroes of network functions-
restriction on poles and zeroes for driving point functions and transfer functions-
characterization of two port networks in terms of impedance' admittance-hybrid and
transmission parameters –inter-relationship among parameter sets-inter connection of two
port networks-series, parallel and cascade-ideal two port devices- ideal transformer –Gyrator-
negative impedance converter.

## Text Books

1. David .k. Cheng , Analysis of linear systems ,Oxford
2. M. Gopal, Control Systems Principles and Design,-For Linear System Analysis &
Control System, 3e,Tata McGraw Hill Education ,2008
3. Samarajit Ghosh, Network Theory, Analysis and Synthesis, PHI, New Delhi

## References

1. S. Hassan Saeed , Automatic Control Systems , Katson Books
2. Katsuhiko Ogatta, Modern control engineering , Pearson Education
3. Dr. S. Palani, Control Systems Engineering, 2e, Tata McGraw-Hill Education,2009
4. Richard C. Dorf and Robert H. Bishop, Modern control systems, Pearson Education
5. Franklin, Powell-Feedback controlof dynamic systems, Pearson Education
6. C.T. Chen , Linear system theorey and design .
7. D.Roy Choudhry , Modern Control Engineering-, PHI
8. Burton T.P, Introduction to dynamic systems.

## Notes & Resources

### Lecture Notes: Module 1 — System Concepts & Mathematical Modelling

#### 1.1 Classification of Systems

| Property | Criterion | Counter-example |
|---|---|---|
| **Linear** | Obeys homogeneity + additivity (superposition) | \(y = x^2\), saturation, dead-zone |
| **Time-Invariant (TI)** | \(T\{x(t-t_0)\} = y(t-t_0)\) | \(y(t) = t\,x(t)\) |
| **Static (Memoryless)** | \(y(t)\) depends only on \(x(t)\) | Capacitors/inductors, integrators |
| **Dynamic** | Depends on past/future inputs (stores energy) | Resistor \(v = iR\) |
| **Lumped vs Distributed** | ODEs (point elements) vs PDEs (spatial extent) | Transmission lines at high frequency |
| **Continuous vs Discrete** | Defined for \(t \in \mathbb{R}\) vs \(n \in \mathbb{Z}\) | Digital controller / FIR filter |

#### 1.2 Transfer Function & Feedback Topology

The **transfer function** of an LTI system is the ratio of the Laplace transform of the output to the Laplace transform of the input with **all initial conditions set to zero**:

$$G(s) = \frac{Y(s)}{U(s)}\bigg|_{\text{IC}=0} = \frac{b_m s^m + \cdots + b_0}{a_n s^n + \cdots + a_0}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 165" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Closed-loop negative feedback -->
  <text x="200" y="20" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Closed-Loop Negative Feedback System</text>
  <line x1="25" y1="68" x2="72" y2="68" stroke="currentColor" stroke-width="1.8"/>
  <polygon points="70,64 78,68 70,72" fill="currentColor"/>
  <text x="38" y="59" font-size="11" font-weight="600" fill="currentColor">R(s)</text>
  <!-- Summing junction -->
  <circle cx="94" cy="68" r="15" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="94" y="72" font-size="13" font-weight="700" fill="#3b82f6" text-anchor="middle">Σ</text>
  <text x="74" y="61" font-size="11" font-weight="700" fill="#10b981">+</text>
  <text x="84" y="96" font-size="12" font-weight="700" fill="#ef4444">−</text>
  <!-- E(s) -->
  <line x1="109" y1="68" x2="170" y2="68" stroke="currentColor" stroke-width="1.8"/>
  <polygon points="168,64 176,68 168,72" fill="currentColor"/>
  <text x="140" y="59" font-size="10.5" fill="currentColor" text-anchor="middle">E(s)</text>
  <!-- Forward block G(s) -->
  <rect x="176" y="48" width="90" height="40" rx="6" fill="rgba(16,185,129,0.15)" stroke="#10b981" stroke-width="2"/>
  <text x="221" y="72" font-size="12" font-weight="700" fill="#10b981" text-anchor="middle">G(s)</text>
  <!-- Output C(s) -->
  <line x1="266" y1="68" x2="365" y2="68" stroke="currentColor" stroke-width="1.8"/>
  <polygon points="363,64 371,68 363,72" fill="currentColor"/>
  <text x="342" y="59" font-size="11" font-weight="600" fill="currentColor">C(s)</text>
  <!-- Take-off & Feedback path -->
  <circle cx="315" cy="68" r="3.5" fill="currentColor"/>
  <polyline points="315,68 315,128 266,128" fill="none" stroke="#8b5cf6" stroke-width="1.8"/>
  <polygon points="268,124 260,128 268,132" fill="#8b5cf6"/>
  <rect x="180" y="108" width="80" height="40" rx="6" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" stroke-width="2"/>
  <text x="220" y="132" font-size="12" font-weight="700" fill="#8b5cf6" text-anchor="middle">H(s)</text>
  <polyline points="180,128 94,128 94,89" fill="none" stroke="#8b5cf6" stroke-width="1.8"/>
  <polygon points="90,91 94,83 98,91" fill="#8b5cf6"/>
  <text x="135" y="121" font-size="10.5" fill="#8b5cf6" text-anchor="middle">B(s)</text>
  <!-- Op-Amp Inverting circuit right -->
  <text x="515" y="20" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Op-Amp Transfer Block</text>
  <line x1="410" y1="90" x2="438" y2="90" stroke="currentColor" stroke-width="1.6"/>
  <rect x="438" y="82" width="32" height="16" fill="none" stroke="#ef4444" stroke-width="1.6"/>
  <text x="454" y="76" font-size="9.5" fill="#ef4444" text-anchor="middle">Z₁(s)</text>
  <line x1="470" y1="90" x2="505" y2="90" stroke="currentColor" stroke-width="1.6"/>
  <polygon points="505,70 505,126 565,98" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="2"/>
  <text x="516" y="94" font-size="11" fill="currentColor">−</text>
  <text x="516" y="112" font-size="10" fill="currentColor">+</text>
  <line x1="485" y1="90" x2="485" y2="50" stroke="currentColor" stroke-width="1.5"/>
  <line x1="485" y1="50" x2="515" y2="50" stroke="currentColor" stroke-width="1.5"/>
  <rect x="515" y="42" width="34" height="16" fill="none" stroke="#10b981" stroke-width="1.6"/>
  <text x="532" y="36" font-size="9.5" fill="#10b981" text-anchor="middle">Z_f(s)</text>
  <line x1="549" y1="50" x2="582" y2="50" stroke="currentColor" stroke-width="1.5"/>
  <line x1="582" y1="50" x2="582" y2="98" stroke="currentColor" stroke-width="1.5"/>
  <line x1="565" y1="98" x2="608" y2="98" stroke="currentColor" stroke-width="1.6"/>
  <line x1="505" y1="110" x2="488" y2="110" stroke="currentColor" stroke-width="1.4"/>
  <line x1="488" y1="110" x2="488" y2="128" stroke="currentColor" stroke-width="1.4"/>
  <line x1="478" y1="128" x2="498" y2="128" stroke="currentColor" stroke-width="1.6"/>
  <line x1="483" y1="133" x2="493" y2="133" stroke="currentColor" stroke-width="1.3"/>
  <text x="410" y="81" font-size="10" fill="currentColor" text-anchor="middle">V_i</text>
  <text x="615" y="102" font-size="10" fill="currentColor">V_o</text>
  <text x="520" y="152" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">V_o(s)/V_i(s) = −Z_f(s)/Z₁(s)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: (Left) Canonical closed-loop negative feedback topology T(s) = G(s)/[1 + G(s)H(s)]; (Right) Ideal op-amp inverting impedance transfer block.</figcaption></figure>

#### 1.3 Force–Voltage & Force–Current Analogies

| Mechanical Translational | Mechanical Rotational | Electrical (F–V Analogy) | Electrical (F–I Analogy) |
|---|---|---|---|
| Force \(f(t)\) | Torque \(\tau(t)\) | Voltage \(v(t)\) | Current \(i(t)\) |
| Velocity \(v = \dot{x}\) | Angular velocity \(\omega = \dot{\theta}\) | Current \(i(t)\) | Voltage \(v(t)\) |
| Mass \(M\) | Moment of inertia \(J\) | Inductance \(L\) | Capacitance \(C\) |
| Viscous friction \(B\) | Rotational damper \(B\) | Resistance \(R\) | Conductance \(G = 1/R\) |
| Spring stiffness \(K\) | Torsional stiffness \(K\) | Elastance \(1/C\) | Inverse inductance \(1/L\) |

- **Linearization (Taylor Series):** For a nonlinear relation \(y = f(x)\) near operating point \((x_0, y_0)\):
  $$\Delta y \approx \left.\frac{df}{dx}\right|_{x_0} \Delta x$$

#### Worked Problem 1.1 — Electromechanical Armature-Controlled DC Motor TF

**Problem:** Derive the transfer function \(\Theta(s)/V_a(s)\) of an armature-controlled DC motor with constant field flux (\(R_a, L_a\), motor constant \(K_t = K_b = K\), rotor inertia \(J\), viscous damping \(B\)).

- **Electrical KVL:** \(v_a(t) = R_a i_a(t) + L_a \dfrac{di_a}{dt} + K_b \dot{\theta}(t) \implies V_a(s) = (R_a + sL_a)I_a(s) + sK_b\Theta(s)\).
- **Mechanical torque balance:** \(K_t i_a(t) = J\ddot{\theta}(t) + B\dot{\theta}(t) \implies I_a(s) = \dfrac{s(Js + B)}{K_t}\Theta(s)\).
- **Substitute \(I_a(s)\) into KVL:**
  $$\frac{\Theta(s)}{V_a(s)} = \frac{K_t}{s\big[(R_a + sL_a)(Js + B) + K_t K_b\big]}$$

---

### Lecture Notes: Module 2 — Block Diagrams, Signal Flow Graphs & State Space

#### 2.1 Block Diagram Reduction & Mason's Gain Formula

Key block diagram moves: cascade (\(G_1 G_2\)), parallel (\(G_1 \pm G_2\)), feedback loop \(\big(\frac{G}{1 \mp GH}\big)\), moving a branch point ahead of \(G\) (insert \(G\)), moving a summing junction past \(G\) (insert \(G\)).

For complex multi-loop systems, **Mason's Gain Formula** converts a **Signal Flow Graph (SFG)** directly to the overall transfer function:

$$T = \frac{1}{\Delta} \sum_{k=1}^{N} P_k \Delta_k$$

- \(P_k\) = gain of the \(k\)-th forward path from input node to output node.
- \(\Delta = 1 - \sum L_i + \sum L_i L_j - \sum L_i L_j L_k + \cdots\) (sum of individual loop gains, minus products of 2 non-touching loops, plus 3 non-touching loops, etc.).
- \(\Delta_k\) = cofactor of path \(P_k\) (same formula as \(\Delta\), deleting all loops that touch \(P_k\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 165" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Nodes -->
  <line x1="50" y1="90" x2="585" y2="90" stroke="#3b82f6" stroke-width="2"/>
  <circle cx="50" cy="90" r="6" fill="#3b82f6"/>
  <circle cx="150" cy="90" r="6" fill="currentColor"/>
  <circle cx="260" cy="90" r="6" fill="currentColor"/>
  <circle cx="370" cy="90" r="6" fill="currentColor"/>
  <circle cx="480" cy="90" r="6" fill="currentColor"/>
  <circle cx="585" cy="90" r="6" fill="#10b981"/>
  <!-- Node labels -->
  <text x="50" y="114" font-size="11" font-weight="600" fill="#3b82f6" text-anchor="middle">R(s)</text>
  <text x="150" y="114" font-size="10.5" fill="currentColor" text-anchor="middle">x₁</text>
  <text x="260" y="114" font-size="10.5" fill="currentColor" text-anchor="middle">x₂</text>
  <text x="370" y="114" font-size="10.5" fill="currentColor" text-anchor="middle">x₃</text>
  <text x="480" y="114" font-size="10.5" fill="currentColor" text-anchor="middle">x₄</text>
  <text x="585" y="114" font-size="11" font-weight="600" fill="#10b981" text-anchor="middle">C(s)</text>
  <!-- Forward gains -->
  <text x="100" y="81" font-size="10.5" fill="#3b82f6" text-anchor="middle">1</text>
  <text x="205" y="81" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">G₁</text>
  <text x="315" y="81" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">G₂</text>
  <text x="425" y="81" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">G₃</text>
  <text x="532" y="81" font-size="10.5" fill="#3b82f6" text-anchor="middle">1</text>
  <!-- Non-touching feedback loop L1: x2 -> x1 -->
  <path d="M260,84 Q205,28 150,84" fill="none" stroke="#ef4444" stroke-width="2"/>
  <polygon points="155,78 148,85 157,83" fill="#ef4444"/>
  <text x="205" y="45" font-size="10.5" fill="#ef4444" font-weight="600" text-anchor="middle">-H₁ (L₁)</text>
  <!-- Non-touching feedback loop L2: x4 -> x3 -->
  <path d="M480,84 Q425,28 370,84" fill="none" stroke="#f59e0b" stroke-width="2"/>
  <polygon points="375,78 368,85 377,83" fill="#f59e0b"/>
  <text x="425" y="45" font-size="10.5" fill="#f59e0b" font-weight="600" text-anchor="middle">-H₂ (L₂)</text>
  <!-- Outer feedback loop L3: x4 -> x1 -->
  <path d="M480,96 Q315,168 150,96" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="6,3"/>
  <polygon points="158,95 149,95 154,103" fill="#8b5cf6"/>
  <text x="315" y="150" font-size="10.5" fill="#8b5cf6" font-weight="600" text-anchor="middle">-H₃ (L₃ touches L₁ &amp; L₂)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Signal flow graph featuring one forward path P₁ = G₁G₂G₃, three feedback loops (L₁, L₂, L₃), and one pair of non-touching loops (L₁L₂).</figcaption></figure>

#### 2.2 State-Space Modelling

For an \(n\)-th order linear time-invariant system, define the state vector \(\mathbf{x}(t) \in \mathbb{R}^n\), input \(\mathbf{u}(t)\), and output \(\mathbf{y}(t)\):

$$\dot{\mathbf{x}}(t) = A\mathbf{x}(t) + B\mathbf{u}(t), \qquad \mathbf{y}(t) = C\mathbf{x}(t) + D\mathbf{u}(t)$$

The corresponding transfer matrix is \(G(s) = C(sI - A)^{-1}B + D\).

#### Worked Problem 2.1 — Mason's Gain Formula

**Problem:** Find \(C(s)/R(s)\) for the SFG in **Figure 2.1**.
- **Forward path:** \(P_1 = G_1 G_2 G_3\).
- **Individual loops:** \(L_1 = -G_1 H_1\), \(\; L_2 = -G_3 H_2\), \(\; L_3 = -G_1 G_2 G_3 H_3\).
- **Non-touching loop pairs:** Only \(L_1\) and \(L_2\) share no node \(\implies L_1 L_2 = G_1 G_3 H_1 H_2\).
- **Determinant:** \(\Delta = 1 + G_1 H_1 + G_3 H_2 + G_1 G_2 G_3 H_3 + G_1 G_3 H_1 H_2\).
- **Cofactor:** All loops touch \(P_1\), so \(\Delta_1 = 1\).
- **Answer:**
  $$\frac{C(s)}{R(s)} = \frac{G_1 G_2 G_3}{1 + G_1 H_1 + G_3 H_2 + G_1 G_2 G_3 H_3 + G_1 G_3 H_1 H_2}$$

#### Worked Problem 2.2 — Phase-Variable State-Space Form

**Problem:** Represent \(\ddot{y} + 5\dot{y} + 6y = 2u(t)\) in state space.
- Choose \(x_1 = y\), \(x_2 = \dot{y}\). Then \(\dot{x}_1 = x_2\) and \(\dot{x}_2 = -6x_1 - 5x_2 + 2u\).
- **Answer:**
  $$\begin{bmatrix}\dot{x}_1 \\ \dot{x}_2\end{bmatrix} = \begin{bmatrix}0 & 1 \\ -6 & -5\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} + \begin{bmatrix}0 \\ 2\end{bmatrix}u, \qquad y = \begin{bmatrix}1 & 0\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix}$$

---

### Lecture Notes: Module 3 — Sensitivity, Time-Domain & Error Analysis

#### 3.1 Sensitivity

Sensitivity of transfer function \(T\) to parameter \(K\) is \(S_K^T = \dfrac{\partial T/T}{\partial K/K}\):
- **Open-loop (\(T = G\)):** \(S_G^T = 1\) (100% sensitive to plant drift).
- **Closed-loop (\(T = \frac{G}{1+GH}\)):** \(S_G^T = \dfrac{1}{1 + GH} \ll 1\) (high loop gain strongly suppresses plant variations!), while \(S_H^T = -\dfrac{GH}{1+GH} \approx -1\) (sensor must be accurate!).

#### 3.2 First-Order & Second-Order Time Responses

- **First-order system** \(G(s) = \dfrac{1}{\tau s + 1}\):
  - Unit impulse: \(c(t) = \frac{1}{\tau}e^{-t/\tau}\).
  - Unit step: \(c(t) = 1 - e^{-t/\tau}\) (reaches \(63.2\%\) at \(t = \tau\), \(98.2\%\) at \(t = 4\tau\)).
  - Unit ramp: \(c(t) = t - \tau + \tau e^{-t/\tau}\) (steady-state error \(= \tau\)).
- **Standard second-order system** \(T(s) = \dfrac{\omega_n^2}{s^2 + 2\zeta\omega_n s + \omega_n^2}\):
  With damped frequency \(\omega_d = \omega_n\sqrt{1-\zeta^2}\) and \(\theta = \cos^{-1}(\zeta)\) (in rad):

| Specification | Formula (Underdamped \(0 < \zeta < 1\)) |
|---|---|
| **Rise time \(t_r\)** (0–100%) | \(\dfrac{\pi - \theta}{\omega_d}\) |
| **Peak time \(t_p\)** | \(\dfrac{\pi}{\omega_d}\) |
| **Maximum overshoot \(\%M_p\)** | \(100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}\) |
| **Settling time \(t_s\)** (2% / 5%) | \(\dfrac{4}{\zeta\omega_n}\) (2%) \(\;\big/\; \dfrac{3}{\zeta\omega_n}\) (5%) |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- 2% tolerance band -->
  <rect x="65" y="76" width="540" height="14" fill="#10b981" fill-opacity="0.14"/>
  <line x1="65" y1="83" x2="605" y2="83" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5,4" opacity="0.7"/>
  <text x="58" y="87" font-size="11" fill="currentColor" text-anchor="end">1.0</text>
  <text x="610" y="87" font-size="9.5" fill="#10b981" font-weight="600">±2%</text>
  <!-- Axes -->
  <line x1="65" y1="176" x2="610" y2="176" stroke="currentColor" stroke-width="1.4" opacity="0.85"/>
  <line x1="65" y1="24" x2="65" y2="176" stroke="currentColor" stroke-width="1.4" opacity="0.85"/>
  <!-- Underdamped curve (Mp ~ 16% -> peak at y~50) -->
  <path d="M65,176 C95,172 135,122 162,83 C184,52 200,44 218,44 C244,44 275,92 315,96 C355,100 385,78 425,80 C475,83 525,83 595,83" fill="none" stroke="#3b82f6" stroke-width="2.5"/>
  <!-- Reference lines -->
  <line x1="162" y1="83" x2="162" y2="176" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="218" y1="44" x2="218" y2="176" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="425" y1="76" x2="425" y2="176" stroke="#10b981" stroke-width="1.2" stroke-dasharray="4,3"/>
  <!-- Mp arrow -->
  <line x1="234" y1="44" x2="234" y2="83" stroke="#ef4444" stroke-width="1.6"/>
  <text x="242" y="66" font-size="11" font-weight="600" fill="#ef4444">M_p</text>
  <!-- Labels -->
  <text x="162" y="193" font-size="11" font-weight="600" fill="#f59e0b" text-anchor="middle">t_r</text>
  <text x="218" y="193" font-size="11" font-weight="600" fill="#ef4444" text-anchor="middle">t_p</text>
  <text x="425" y="193" font-size="11" font-weight="600" fill="#10b981" text-anchor="middle">t_s (±2%)</text>
  <text x="58" y="180" font-size="11" fill="currentColor" text-anchor="end">0</text>
  <text x="340" y="209" font-size="10.5" fill="currentColor" text-anchor="middle" opacity="0.85">Time t (s)</text>
  <text x="35" y="102" font-size="10.5" fill="currentColor" text-anchor="middle" transform="rotate(-90 35 102)">c(t)</text>
  <text x="330" y="24" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Underdamped Second-Order Unit Step Response (0 &lt; ζ &lt; 1)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Unit step response of a standard underdamped second-order system highlighting rise time t_r, peak time t_p, peak overshoot M_p, and 2% settling time t_s.</figcaption></figure>

#### 3.3 Steady-State Error Constants (Unity Feedback)

From Final Value Theorem \(e_{ss} = \lim_{s\to 0} s \dfrac{R(s)}{1 + G(s)}\):

| System Type (poles of \(G\) at \(s=0\)) | Step (\(K_p = \lim G\)) | Ramp (\(K_v = \lim sG\)) | Parabolic (\(K_a = \lim s^2 G\)) |
|---|---|---|---|
| **Type 0** | \(\dfrac{1}{1+K_p}\) | \(\infty\) | \(\infty\) |
| **Type 1** | \(0\) | \(\dfrac{1}{K_v}\) | \(\infty\) |
| **Type 2** | \(0\) | \(0\) | \(\dfrac{1}{K_a}\) |

- **Dynamic error coefficients** generalize error for arbitrary input \(r(t)\): \(e_{ss}(t) = C_0 r(t) + C_1 \dot{r}(t) + \frac{C_2}{2!}\ddot{r}(t) + \cdots\), where \(E(s)/R(s) = \sum C_k s^k/k!\).

#### Worked Problem 3.1 — Time-Domain Specifications & Error Constants

**Problem:** A unity-feedback system has \(G(s) = \dfrac{25}{s(s+5)}\). Find \(t_r, t_p, \%M_p, t_s\,(2\%)\) and steady-state error for unit step and unit ramp inputs.
- Closed-loop TF: \(T(s) = \dfrac{25}{s^2 + 5s + 25} \implies \omega_n = 5\text{ rad/s}\), \(\;2\zeta\omega_n = 5 \implies \zeta = 0.5\).
- \(\omega_d = 5\sqrt{1 - 0.25} = 4.330\text{ rad/s}\), \(\;\theta = \cos^{-1}(0.5) = \pi/3 = 1.0472\text{ rad}\).
- \(t_r = \dfrac{\pi - 1.0472}{4.330} = \mathbf{0.484\text{ s}}\), \(\quad t_p = \dfrac{\pi}{4.330} = \mathbf{0.726\text{ s}}\).
- \(\%M_p = 100\,e^{-\pi(0.5)/\sqrt{0.75}} = \mathbf{16.30\%}\), \(\quad t_s\,(2\%) = \dfrac{4}{0.5 \times 5} = \mathbf{1.60\text{ s}}\).
- Type 1 system: \(K_p = \infty \implies e_{ss,\text{step}} = \mathbf{0}\); \(\;K_v = \lim_{s\to 0}\frac{25}{s+5} = 5 \implies e_{ss,\text{ramp}} = \mathbf{0.2}\).

---

### Lecture Notes: Module 4 — Stability, Routh-Hurwitz, Root Locus & Lyapunov

#### 4.1 BIBO Stability & \(s\)-Plane Pole Locations

An LTI system is **BIBO stable** if every bounded input produces a bounded output, which holds iff its impulse response is absolutely integrable (\(\int_0^\infty |h(t)|\,dt < \infty\)) — equivalently, **all closed-loop poles lie strictly in the open left-half \(s\)-plane (\(\text{Re}(s) < 0\))**.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: s-plane regions -->
  <text x="155" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">s-Plane Stability Regions</text>
  <rect x="30" y="30" width="130" height="145" fill="#10b981" fill-opacity="0.14"/>
  <rect x="160" y="30" width="115" height="145" fill="#ef4444" fill-opacity="0.14"/>
  <line x1="25" y1="102" x2="282" y2="102" stroke="currentColor" stroke-width="1.2" opacity="0.75"/>
  <line x1="160" y1="26" x2="160" y2="180" stroke="#f59e0b" stroke-width="2"/>
  <text x="95" y="48" font-size="10.5" font-weight="600" fill="#10b981" text-anchor="middle">LHP: Stable</text>
  <text x="218" y="48" font-size="10.5" font-weight="600" fill="#ef4444" text-anchor="middle">RHP: Unstable</text>
  <!-- Sample poles -->
  <text x="108" y="76" font-size="14" font-weight="700" fill="#10b981" text-anchor="middle">×</text>
  <text x="108" y="136" font-size="14" font-weight="700" fill="#10b981" text-anchor="middle">×</text>
  <text x="210" y="84" font-size="14" font-weight="700" fill="#ef4444" text-anchor="middle">×</text>
  <text x="160" y="70" font-size="13" font-weight="700" fill="#f59e0b" text-anchor="middle">×</text>
  <text x="160" y="142" font-size="13" font-weight="700" fill="#f59e0b" text-anchor="middle">×</text>
  <text x="282" y="96" font-size="10.5" fill="currentColor" text-anchor="end">σ</text>
  <text x="167" y="34" font-size="10.5" fill="currentColor">jω</text>
  <text x="155" y="195" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">jω-axis simple poles = marginally stable</text>
  <!-- Right: Root Locus G(s)H(s)=K/[s(s+2)(s+4)] -->
  <text x="480" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Root Locus: K / [s(s+2)(s+4)]</text>
  <line x1="335" y1="106" x2="612" y2="106" stroke="currentColor" stroke-width="1.2" opacity="0.75"/>
  <line x1="540" y1="26" x2="540" y2="180" stroke="currentColor" stroke-width="1.2" opacity="0.75"/>
  <!-- Asymptotes from centroid (-2,0) => x=460 -->
  <line x1="460" y1="106" x2="548" y2="30" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" opacity="0.45"/>
  <line x1="460" y1="106" x2="548" y2="180" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" opacity="0.45"/>
  <!-- Locus branches -->
  <line x1="380" y1="106" x2="335" y2="106" stroke="#3b82f6" stroke-width="2.5"/>
  <line x1="460" y1="106" x2="540" y2="106" stroke="#3b82f6" stroke-width="2.5"/>
  <path d="M506,106 C508,76 525,52 558,34" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <path d="M506,106 C508,136 525,160 558,176" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <!-- Open-loop poles: 0, -2, -4 -->
  <text x="540" y="111" font-size="14" font-weight="700" fill="#ef4444" text-anchor="middle">×</text>
  <text x="460" y="111" font-size="14" font-weight="700" fill="#ef4444" text-anchor="middle">×</text>
  <text x="380" y="111" font-size="14" font-weight="700" fill="#ef4444" text-anchor="middle">×</text>
  <circle cx="506" cy="106" r="3.5" fill="#10b981"/>
  <text x="506" y="126" font-size="9" fill="#10b981" font-weight="600" text-anchor="middle">-0.845</text>
  <text x="545" y="49" font-size="9" fill="#8b5cf6" font-weight="600">+j2.83 (K=48)</text>
  <text x="460" y="124" font-size="9.5" fill="currentColor" text-anchor="middle">-2 (σ_a)</text>
  <text x="380" y="124" font-size="9.5" fill="currentColor" text-anchor="middle">-4</text>
  <text x="480" y="195" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">Asymptotes ±60°, 180°  |  Stable for 0 &lt; K &lt; 48</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: (Left) Relationship between pole location in the s-plane and BIBO stability; (Right) Complete root locus for G(s)H(s) = K/[s(s+2)(s+4)].</figcaption></figure>

#### 4.2 Routh-Hurwitz Criterion, Root Locus Rules & Lyapunov's Direct Method

- **Routh-Hurwitz:** Form the Routh array from the characteristic equation \(a_n s^n + \cdots + a_0 = 0\). The number of **sign changes** in the first column equals the exact number of poles in the open RHP.
  - *Zero in first column only:* replace with \(\epsilon \to 0^+\).
  - *Entire row of zeros:* form auxiliary polynomial \(A(s)\) from the preceding row and substitute \(dA/ds\).
- **Effect of adding open-loop poles/zeros on Root Locus:** Adding a **pole** pulls the locus toward the RHP (reduces relative stability); adding a **zero** pulls it toward the LHP (improves relative stability).
- **Lyapunov's Direct Method:** For \(\dot{\mathbf{x}} = \mathbf{f}(\mathbf{x})\) with equilibrium \(\mathbf{x}_e = \mathbf{0}\), if a scalar energy-like function \(V(\mathbf{x})\) is **positive definite** (\(V(0)=0,\; V(\mathbf{x})>0\) for \(\mathbf{x}\neq 0\)) and \(\dot{V}(\mathbf{x})\) is **negative definite**, the equilibrium is **asymptotically stable**.
- **Sylvester's Theorem:** A real symmetric matrix \(P\) is positive definite iff **all its leading principal minors** are strictly positive.

#### Worked Problem 4.1 — Routh-Hurwitz Stability & Gain Range

**Part (a):** Determine stability of \(s^4 + 2s^3 + 3s^2 + 4s + 5 = 0\).

| Row | Col 1 | Col 2 | Col 3 |
|---|---|---|---|
| \(s^4\) | \(1\) | \(3\) | \(5\) |
| \(s^3\) | \(2\) | \(4\) | \(0\) |
| \(s^2\) | \((6-4)/2 = \mathbf{1}\) | \((10-0)/2 = 5\) | \(0\) |
| \(s^1\) | \((4-10)/1 = \mathbf{-6}\) | \(0\) | \(0\) |
| \(s^0\) | \(\mathbf{5}\) | \(0\) | \(0\) |

First column: \(+1, +2, +1, -6, +5 \implies\) **2 sign changes** \(\implies\) system is **unstable** with **2 poles in the RHP**.

**Part (b):** For \(s^3 + 6s^2 + 11s + K = 0\), find the range of \(K\) for stability.
- \(s^1\) row first entry: \(\dfrac{66 - K}{6} > 0 \implies \mathbf{0 < K < 66}\).
- At marginal stability \(K = 66\): \(A(s) = 6s^2 + 66 = 0 \implies \omega = \sqrt{11} = \mathbf{3.317\text{ rad/s}}\).

---

### Lecture Notes: Module 5 — Network Functions & Two-Port Networks

#### 5.1 Driving-Point vs Transfer Functions (Pole-Zero Restrictions)

- **Driving-point function** \(Z(s)\) or \(Y(s)\): Must be **positive real** — poles and zeros in LHP (simple on \(j\omega\)-axis with positive residues), \(|\deg N - \deg D| \le 1\), and all polynomial coefficients real and non-negative.
- **Transfer function** \(H(s)\): Poles restricted to LHP (simple on \(j\omega\)-axis), zeros may lie anywhere in the \(s\)-plane (RHP zeros = non-minimum phase), and \(\deg N \le \deg D\) (for bounded high-frequency response).

#### 5.2 Two-Port Parameter Matrix Summary

| Parameter | Defining Equations | Reciprocal Condition | Symmetric Condition |
|---|---|---|---|
| **Z (Impedance)** | \(V_1 = z_{11}I_1 + z_{12}I_2,\; V_2 = z_{21}I_1 + z_{22}I_2\) | \(z_{12} = z_{21}\) | \(z_{11} = z_{22}\) |
| **Y (Admittance)** | \(I_1 = y_{11}V_1 + y_{12}V_2,\; I_2 = y_{21}V_1 + y_{22}V_2\) | \(y_{12} = y_{21}\) | \(y_{11} = y_{22}\) |
| **h (Hybrid)** | \(V_1 = h_{11}I_1 + h_{12}V_2,\; I_2 = h_{21}I_1 + h_{22}V_2\) | \(h_{12} = -h_{21}\) | \(\Delta_h = 1\) |
| **ABCD (Transmission)** | \(V_1 = AV_2 - BI_2,\; I_1 = CV_2 - DI_2\) | \(AD - BC = 1\) | \(A = D\) |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 160" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: General Two-Port -->
  <text x="160" y="20" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Two-Port Network Conventions</text>
  <rect x="92" y="45" width="136" height="82" rx="8" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2"/>
  <text x="160" y="90" font-size="12" font-weight="600" fill="#3b82f6" text-anchor="middle">Linear 2-Port</text>
  <line x1="36" y1="62" x2="92" y2="62" stroke="currentColor" stroke-width="1.6"/>
  <line x1="36" y1="112" x2="92" y2="112" stroke="currentColor" stroke-width="1.6"/>
  <line x1="228" y1="62" x2="284" y2="62" stroke="currentColor" stroke-width="1.6"/>
  <line x1="228" y1="112" x2="284" y2="112" stroke="currentColor" stroke-width="1.6"/>
  <polygon points="68,58 76,62 68,66" fill="#10b981"/>
  <polygon points="252,58 244,62 252,66" fill="#10b981"/>
  <text x="64" y="52" font-size="10.5" fill="#10b981" font-weight="600" text-anchor="middle">I₁</text>
  <text x="256" y="52" font-size="10.5" fill="#10b981" font-weight="600" text-anchor="middle">I₂</text>
  <text x="30" y="90" font-size="11" font-weight="600" fill="currentColor" text-anchor="end">V₁</text>
  <text x="290" y="90" font-size="11" font-weight="600" fill="currentColor">V₂</text>
  <text x="160" y="148" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">Series: [Z_a]+[Z_b] | Parallel: [Y_a]+[Y_b] | Cascade: [T_a][T_b]</text>
  <!-- Right: T-Network example -->
  <text x="485" y="20" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">T-Network (Worked Problem 5.1)</text>
  <line x1="370" y1="62" x2="412" y2="62" stroke="currentColor" stroke-width="1.6"/>
  <rect x="412" y="52" width="46" height="20" fill="none" stroke="#ef4444" stroke-width="1.8"/>
  <text x="435" y="45" font-size="10.5" fill="#ef4444" font-weight="600" text-anchor="middle">Z₁ = 2 Ω</text>
  <line x1="458" y1="62" x2="512" y2="62" stroke="currentColor" stroke-width="1.6"/>
  <rect x="512" y="52" width="46" height="20" fill="none" stroke="#ef4444" stroke-width="1.8"/>
  <text x="535" y="45" font-size="10.5" fill="#ef4444" font-weight="600" text-anchor="middle">Z₂ = 3 Ω</text>
  <line x1="558" y1="62" x2="600" y2="62" stroke="currentColor" stroke-width="1.6"/>
  <!-- Shunt Z3 -->
  <line x1="485" y1="62" x2="485" y2="78" stroke="currentColor" stroke-width="1.6"/>
  <rect x="474" y="78" width="22" height="34" fill="none" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="504" y="99" font-size="10.5" fill="#8b5cf6" font-weight="600">Z₃ = 4 Ω</text>
  <line x1="485" y1="112" x2="485" y2="128" stroke="currentColor" stroke-width="1.6"/>
  <line x1="370" y1="128" x2="600" y2="128" stroke="currentColor" stroke-width="1.6"/>
  <text x="364" y="98" font-size="10.5" fill="currentColor" text-anchor="end">Port 1</text>
  <text x="606" y="98" font-size="10.5" fill="currentColor">Port 2</text>
  <text x="485" y="148" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">z₁₁ = Z₁+Z₃,  z₁₂ = z₂₁ = Z₃,  z₂₂ = Z₂+Z₃</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: (Left) Standard two-port network reference directions and interconnection rules; (Right) Resistive T-network analyzed in Worked Problem 5.1.</figcaption></figure>

- **Ideal two-port devices:**
  - *Ideal Transformer* (ratio \(n:1\)): \(V_1 = n V_2\), \(I_1 = -I_2/n\) (lossless, reciprocal).
  - *Gyrator* (gyration resistance \(r\)): \(V_1 = -r I_2\), \(V_2 = r I_1\) (transforms capacitance into inductance; **non-reciprocal**).
  - *Negative Impedance Converter (NIC):* \(V_1 = -k V_2\), \(I_1 = I_2\) (active device presenting \(Z_{\text{in}} = -k Z_L\)).

#### Worked Problem 5.1 — Z, Y & ABCD Parameters of a T-Network

**Problem:** Find the \([Z]\), \([Y]\), and \([ABCD]\) matrices of the T-network in **Figure 5.1** (\(Z_1 = 2\text{ }\Omega,\; Z_2 = 3\text{ }\Omega,\; Z_3 = 4\text{ }\Omega\)).

- **Z-Parameters:**
  $$[Z] = \begin{bmatrix}Z_1 + Z_3 & Z_3 \\ Z_3 & Z_2 + Z_3\end{bmatrix} = \begin{bmatrix}6 & 4 \\ 4 & 7\end{bmatrix}\text{ }\Omega, \qquad \Delta_Z = 6(7) - 4(4) = 26$$
- **Y-Parameters (\([Y] = [Z]^{-1}\)):**
  $$[Y] = \frac{1}{26}\begin{bmatrix}7 & -4 \\ -4 & 6\end{bmatrix} = \begin{bmatrix}0.269 & -0.154 \\ -0.154 & 0.231\end{bmatrix}\text{ S}$$
- **ABCD Parameters:**
  $$A = \frac{z_{11}}{z_{21}} = 1.50, \quad B = \frac{\Delta_Z}{z_{21}} = 6.50\text{ }\Omega, \quad C = \frac{1}{z_{21}} = 0.25\text{ S}, \quad D = \frac{z_{22}}{z_{21}} = 1.75$$
  Check reciprocity: \(AD - BC = (1.50)(1.75) - (6.50)(0.25) = 2.625 - 1.625 = \mathbf{1.000}\). ✓

---

### Practice Problems (with Final Answers)

1. *(Module 1)* Find the Laplace transfer function \(V_o(s)/V_i(s)\) of an inverting op-amp with \(Z_1 = R_1\) and feedback \(Z_f = R_f \parallel (1/sC_f)\).  
   **Answer:** \(\dfrac{V_o(s)}{V_i(s)} = -\dfrac{R_f / R_1}{1 + s R_f C_f}\).
2. *(Module 2)* Find the overall gain of two cascaded blocks \(G_1, G_2\) enclosed by a single unity negative feedback loop.  
   **Answer:** \(\dfrac{G_1 G_2}{1 + G_1 G_2}\).
3. *(Module 3)* A second-order system has \(\omega_n = 10\text{ rad/s}\) and \(\zeta = 0.707\). Find its maximum overshoot \(\%M_p\) and 2% settling time.  
   **Answer:** \(\%M_p = 4.32\%\), \(\;t_s = 0.566\text{ s}\).
4. *(Module 4)* Test stability of \(s^3 + 2s^2 + 4s + 8 = 0\) using Routh-Hurwitz.  
   **Answer:** \(s^1\) row vanishes \(\implies\) auxiliary eq. \(2s^2 + 8 = 0 \implies\) **marginally stable** with poles at \(s = \pm j2\) (and \(s = -2\)).
5. *(Module 5)* Two identical two-port networks each have \(A = 1.5, B = 2, C = 0.5, D = 1\). Find the cascade transmission matrix \([T_{\text{tot}}]\).  
   **Answer:** \(\begin{bmatrix}3.25 & 5.00 \\ 1.25 & 2.00\end{bmatrix}\).
