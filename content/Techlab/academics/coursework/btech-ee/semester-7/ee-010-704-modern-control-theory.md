---
title: "EE 010 704 — Modern Control Theory"
linkTitle: "Modern Control Theory"
weight: 40
description: "MGU B.Tech EE (2010 Scheme) · Semester 7 · EE 010 704 — Modern Control Theory (3 credits)."
tags: ["B.Tech EE", "Semester 7", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 704`
- **Semester:** Semester 7
- **Category:** Core
- **Credits:** 3
- **Teaching Scheme:** 2hours Lecture and 1hour Tutorial
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 72–73)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

Objective: To provide sound knowledge of advanced control systems

---

### Module 1 — (9 Hrs)

Design of modern control systems- Concept of Controllability and Observability, Kalman's and
Gilbert's tests for controllability and observability. Pole placement design using state variable
feed back. Observers- design of full order observer.

#### 1.1 State-Space Model, Controllability & Observability
Consider the LTI continuous-time system \(\dot{\mathbf{x}} = \mathbf{A}\mathbf{x} + \mathbf{B}u,\quad y = \mathbf{C}\mathbf{x} + Du\) where \(\mathbf{x}\in\mathbb{R}^n\).
- **Controllability:** Ability to steer any initial state \(\mathbf{x}(t_0)\) to any target state \(\mathbf{x}(t_f)\) in finite time via an unconstrained input \(u(t)\).
  - **Kalman's Test:** Construct \(\mathcal{C} = \begin{bmatrix} \mathbf{B} & \mathbf{A}\mathbf{B} & \mathbf{A}^2\mathbf{B} & \cdots & \mathbf{A}^{n-1}\mathbf{B} \end{bmatrix}\). Completely state controllable iff \(\text{rank}(\mathcal{C}) = n\).
  - **Gilbert's Test:** Transform \(\mathbf{A}\) to diagonal/Jordan form (\(\mathbf{x} = \mathbf{P}\mathbf{z}\)): \(\dot{\mathbf{z}} = \boldsymbol{\Lambda}\mathbf{z} + \tilde{\mathbf{B}}u\). Controllable iff \(\tilde{\mathbf{B}}\) has **no zero row** (for distinct eigenvalues).
- **Observability:** Ability to reconstruct initial state \(\mathbf{x}(t_0)\) from finite-duration output/input records.
  - **Kalman's Test:** Construct \(\mathcal{O} = \begin{bmatrix} \mathbf{C} & \mathbf{C}\mathbf{A} & \cdots & \mathbf{C}\mathbf{A}^{n-1} \end{bmatrix}^T\). Completely observable iff \(\text{rank}(\mathcal{O}) = n\).
  - **Gilbert's Test:** With \(\tilde{\mathbf{C}} = \mathbf{C}\mathbf{P}\), observable iff \(\tilde{\mathbf{C}}\) has **no zero column** (for distinct eigenvalues).

#### 1.2 Pole Placement via State Feedback & Full-Order Observer
- **State Feedback:** Setting \(u = -\mathbf{K}\mathbf{x} + r\) gives \(\dot{\mathbf{x}} = (\mathbf{A}-\mathbf{B}\mathbf{K})\mathbf{x} + \mathbf{B}r\). Arbitrary closed-loop pole placement is possible iff \((\mathbf{A},\mathbf{B})\) is completely controllable. Design methods: direct coefficient matching, transformation to controllable canonical form, or **Ackermann's formula**: \(\mathbf{K} = \begin{bmatrix}0 & \cdots & 0 & 1\end{bmatrix}\mathcal{C}^{-1}\phi_d(\mathbf{A})\).
- **Full-Order Luenberger Observer:** Estimates unmeasured states via:
  $$\dot{\hat{\mathbf{x}}} = \mathbf{A}\hat{\mathbf{x}} + \mathbf{B}u + \mathbf{L}(y - \mathbf{C}\hat{\mathbf{x}})$$
  Estimation error \(\mathbf{e} = \mathbf{x} - \hat{\mathbf{x}}\) obeys \(\dot{\mathbf{e}} = (\mathbf{A} - \mathbf{L}\mathbf{C})\mathbf{e}\). Observer poles are typically placed \(3\text{–}5\times\) faster than controller poles. By the **Separation Principle**, controller and observer eigenvalues can be placed independently.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 700 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="arr704a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <!-- Plant row -->
  <text x="32" y="64" font-size="11.5" font-weight="600" fill="currentColor">r</text>
  <line x1="45" y1="60" x2="88" y2="60" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr704a)"/>
  <circle cx="100" cy="60" r="12" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="100" y="64" font-size="13" fill="currentColor" text-anchor="middle">&#931;</text>
  <text x="118" y="52" font-size="10.5" fill="currentColor">u</text>
  <line x1="112" y1="60" x2="178" y2="60" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr704a)"/>
  <!-- B -->
  <rect x="180" y="42" width="44" height="36" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="202" y="64" font-size="12" fill="#3b82f6" font-weight="700" text-anchor="middle">B</text>
  <line x1="224" y1="60" x2="262" y2="60" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr704a)"/>
  <circle cx="274" cy="60" r="12" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="274" y="64" font-size="13" fill="currentColor" text-anchor="middle">&#931;</text>
  <line x1="286" y1="60" x2="332" y2="60" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr704a)"/>
  <!-- Integrator -->
  <rect x="334" y="42" width="52" height="36" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="360" y="64" font-size="12" fill="#10b981" font-weight="700" text-anchor="middle">1/s</text>
  <line x1="386" y1="60" x2="455" y2="60" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr704a)"/>
  <text x="415" y="52" font-size="10.5" fill="currentColor">x</text>
  <!-- C -->
  <rect x="457" y="42" width="44" height="36" rx="4" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="479" y="64" font-size="12" fill="#f59e0b" font-weight="700" text-anchor="middle">C</text>
  <line x1="501" y1="60" x2="620" y2="60" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr704a)"/>
  <text x="632" y="64" font-size="11.5" font-weight="600" fill="currentColor">y</text>
  <!-- A loop -->
  <path d="M 410 60 L 410 105 L 382 105" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <rect x="338" y="90" width="44" height="30" rx="4" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="360" y="109" font-size="11" fill="#8b5cf6" font-weight="700" text-anchor="middle">A</text>
  <path d="M 338 105 L 274 105 L 274 72" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr704a)"/>

  <!-- Observer block -->
  <rect x="240" y="142" width="230" height="58" rx="6" fill="rgba(239,68,68,0.08)" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="5 3"/>
  <text x="355" y="166" font-size="11" fill="#ef4444" font-weight="700" text-anchor="middle">Full-Order Observer</text>
  <text x="355" y="185" font-size="9.5" fill="currentColor" text-anchor="middle">x&#770;&#775; = A x&#770; + B u + L (y &#8722; C x&#770;)</text>
  <!-- u into observer -->
  <path d="M 145 60 L 145 170 L 240 170" fill="none" stroke="#3b82f6" stroke-width="1.5" marker-end="url(#arr704a)"/>
  <!-- y into observer -->
  <path d="M 555 60 L 555 170 L 470 170" fill="none" stroke="#f59e0b" stroke-width="1.5" marker-end="url(#arr704a)"/>
  <!-- x_hat through K -->
  <path d="M 240 190 L 100 190 L 100 148" fill="none" stroke="#ef4444" stroke-width="1.6"/>
  <rect x="78" y="114" width="44" height="32" rx="4" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="100" y="134" font-size="12" fill="#ef4444" font-weight="700" text-anchor="middle">&#8722;K</text>
  <line x1="100" y1="114" x2="100" y2="72" stroke="#ef4444" stroke-width="1.8" marker-end="url(#arr704a)"/>
  <text x="165" y="205" font-size="9.5" fill="#ef4444">x&#770; feedback</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1: State-space plant coupled with a full-order Luenberger observer and state-feedback controller K.</figcaption></figure>

#### Worked Problem 1.1 — Controllability, Observability, Pole Placement & Observer Design
**Problem:** Given \(\mathbf{A} = \begin{bmatrix}0 & 1 \\ -2 & -3\end{bmatrix},\ \mathbf{B} = \begin{bmatrix}0 \\ 1\end{bmatrix},\ \mathbf{C} = \begin{bmatrix}1 & 0\end{bmatrix}\). (a) Check controllability and observability. (b) Find \(\mathbf{K}\) to place closed-loop poles at \(-4 \pm j4\). (c) Find observer gain \(\mathbf{L}\) for observer poles at \(-10, -10\).

- **Part (a) — Kalman Tests:**
  $$\mathcal{C} = \begin{bmatrix}\mathbf{B} & \mathbf{A}\mathbf{B}\end{bmatrix} = \begin{bmatrix}0 & 1 \\ 1 & -3\end{bmatrix} \implies \det(\mathcal{C}) = -1 \ne 0 \quad (\text{Controllable})$$
  $$\mathcal{O} = \begin{bmatrix}\mathbf{C} \\ \mathbf{C}\mathbf{A}\end{bmatrix} = \begin{bmatrix}1 & 0 \\ 0 & 1\end{bmatrix} \implies \det(\mathcal{O}) = 1 \ne 0 \quad (\text{Observable})$$
- **Part (b) — State Feedback \(\mathbf{K} = [k_1\ k_2]\):**
  Desired polynomial: \((s+4-j4)(s+4+j4) = s^2 + 8s + 32\).
  Actual \(\det(s\mathbf{I}-(\mathbf{A}-\mathbf{B}\mathbf{K})) = s^2 + (3+k_2)s + (2+k_1)\).
  Comparing coefficients: \(k_1 = 32 - 2 = 30,\ k_2 = 8 - 3 = 5 \implies \mathbf{K} = [30\quad 5]\).
- **Part (c) — Observer Gain \(\mathbf{L} = [l_1\ l_2]^T\):**
  Desired polynomial: \((s+10)^2 = s^2 + 20s + 100\).
  $$\mathbf{A} - \mathbf{L}\mathbf{C} = \begin{bmatrix}-l_1 & 1 \\ -2-l_2 & -3\end{bmatrix} \implies \det(s\mathbf{I}-(\mathbf{A}-\mathbf{L}\mathbf{C})) = s^2 + (l_1+3)s + (3l_1 + 2 + l_2)$$
  Thus \(l_1 = 20 - 3 = 17\) and \(3(17) + 2 + l_2 = 100 \implies l_2 = 47\).
- **Answer:** Controllable & observable; \(\mathbf{K} = [30\quad 5]\); \(\mathbf{L} = [17\quad 47]^T\).

---

### Module 2 — (9Hrs)

Non-linear systems – Characteristics – Phase plane analysis – linearization and stability of equilibrium
points – Iscoline method – limit cycles of phase plane – stability of limit cycles.

#### 2.1 Nonlinear Characteristics & Phase Plane Method
Unlike linear systems, nonlinear systems violate **superposition**, exhibit **amplitude-dependent response**, multiple isolated **equilibrium points**, **jump resonance**, **subharmonic/chaotic oscillations**, and **limit cycles** (isolated closed trajectories).
- **Isocline Method:** For \(\dot{x}_1 = x_2,\ \dot{x}_2 = f(x_1, x_2)\), the trajectory slope is \(m = \frac{dx_2}{dx_1} = \frac{f(x_1,x_2)}{x_2}\). Curves of constant slope \(m\) (isoclines) guide manual phase-portrait sketching with short slope ticks.
- **Equilibrium Classification** (via Jacobian \(\mathbf{J} = \frac{\partial \mathbf{f}}{\partial \mathbf{x}}\big|_{\mathbf{x}^*}\) eigenvalues \(\lambda_1, \lambda_2\)):
  - Real, negative, distinct → **Stable node**; positive → **Unstable node**; opposite signs → **Saddle point** (unstable).
  - Complex conjugate, \(\text{Re}(\lambda) < 0\) → **Stable focus**; \(\text{Re}(\lambda) > 0\) → **Unstable focus**; purely imaginary \(\pm j\omega\) → **Center** (marginal).
- **Limit Cycles:** **Stable** (nearby trajectories spiral inward), **Unstable** (trajectories diverge away), or **Semi-stable** (converge from one side, diverge from the other).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="arr704p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <!-- Stable Focus -->
  <text x="115" y="20" font-size="11.5" font-weight="700" fill="currentColor" text-anchor="middle">Stable Focus</text>
  <line x1="35" y1="115" x2="195" y2="115" stroke="currentColor" stroke-opacity="0.4"/>
  <line x1="115" y1="40" x2="115" y2="190" stroke="currentColor" stroke-opacity="0.4"/>
  <path d="M 180 115 C 180 70, 140 50, 100 65 C 62 80, 58 135, 92 158 C 125 178, 154 148, 144 118 C 138 98, 114 96, 114 113" fill="none" stroke="#10b981" stroke-width="2" marker-end="url(#arr704p)"/>
  <circle cx="115" cy="115" r="3.5" fill="#10b981"/>
  <text x="115" y="204" font-size="9.5" fill="currentColor" text-anchor="middle">&#955; = &#8722;&#945; &#177; j&#969;</text>

  <!-- Saddle -->
  <text x="360" y="20" font-size="11.5" font-weight="700" fill="currentColor" text-anchor="middle">Saddle Point (Unstable)</text>
  <line x1="280" y1="115" x2="440" y2="115" stroke="currentColor" stroke-opacity="0.4"/>
  <line x1="360" y1="40" x2="360" y2="190" stroke="currentColor" stroke-opacity="0.4"/>
  <line x1="300" y1="55" x2="420" y2="175" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="300" y1="175" x2="420" y2="55" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4 3"/>
  <path d="M 310 60 Q 355 100 310 170" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
  <path d="M 410 60 Q 365 100 410 170" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
  <circle cx="360" cy="115" r="3.5" fill="#ef4444"/>
  <text x="360" y="204" font-size="9.5" fill="currentColor" text-anchor="middle">&#955;<tspan dy="2" font-size="7">1</tspan> &gt; 0, &#955;<tspan dy="2" font-size="7">2</tspan> &lt; 0</text>

  <!-- Stable Limit Cycle -->
  <text x="605" y="20" font-size="11.5" font-weight="700" fill="currentColor" text-anchor="middle">Stable Limit Cycle</text>
  <line x1="525" y1="115" x2="685" y2="115" stroke="currentColor" stroke-opacity="0.4"/>
  <line x1="605" y1="40" x2="605" y2="190" stroke="currentColor" stroke-opacity="0.4"/>
  <circle cx="605" cy="115" r="46" fill="rgba(139,92,246,0.1)" stroke="#8b5cf6" stroke-width="2.6"/>
  <path d="M 605 115 C 618 100, 636 105, 642 122" fill="none" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#arr704p)"/>
  <path d="M 672 80 Q 658 95 647 104" fill="none" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#arr704p)"/>
  <path d="M 540 155 Q 554 140 564 132" fill="none" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#arr704p)"/>
  <text x="605" y="204" font-size="9.5" fill="currentColor" text-anchor="middle">Isolated closed orbit</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2: Canonical phase-plane portraits: stable focus, unstable saddle point, and stable limit cycle.</figcaption></figure>

#### Worked Problem 2.1 — Equilibrium Linearization of a Damped Pendulum
**Problem:** Classify the equilibrium points \((0,0)\) and \((\pi,0)\) of \(\dot{x}_1 = x_2,\quad \dot{x}_2 = -\sin x_1 - 0.5 x_2\).

- **Jacobian:** \(\mathbf{J}(x_1, x_2) = \begin{bmatrix}0 & 1 \\ -\cos x_1 & -0.5\end{bmatrix}\).
- **At \((0,0)\):** \(\mathbf{J} = \begin{bmatrix}0 & 1 \\ -1 & -0.5\end{bmatrix} \implies \lambda^2 + 0.5\lambda + 1 = 0 \implies \lambda = -0.25 \pm j0.9682\) → **Stable focus** (hanging downward).
- **At \((\pi,0)\):** \(\mathbf{J} = \begin{bmatrix}0 & 1 \\ +1 & -0.5\end{bmatrix} \implies \lambda^2 + 0.5\lambda - 1 = 0 \implies \lambda = +0.7808,\ -1.2808\) → **Saddle point / unstable** (upright inverted position).

---

### Module 3 — (9Hrs)

Describing function method– Harmonic linearization, describing function of nonlinear systems(On-Off,
saturation and dead-zone only)-Analysis of nonlinear systems using describing function. Limit cycles'
amplitude and frequency – Stability of non-linear systems – Lyapunov's method for non-linear system –
Popov's criterion.

#### 3.1 Describing Function (DF) Method
Assuming the linear plant \(G(j\omega)\) acts as a low-pass filter, an input \(x(t) = A\sin\omega t\) to a memoryless odd nonlinearity yields fundamental output \(y_1(t) = B_1\sin\omega t + A_1\cos\omega t\), defining \(N(A) = \frac{B_1 + jA_1}{A}\).

| Nonlinearity | Describing Function \(N(A)\) | Validity |
| :--- | :--- | :--- |
| **Ideal On-Off (Relay \(\pm M\))** | \(\dfrac{4M}{\pi A}\) | All \(A > 0\) |
| **Saturation** (slope \(k\), limit \(\pm S\)) | \(\dfrac{2k}{\pi}\!\left[\sin^{-1}\!\left(\dfrac{S}{A}\right) + \dfrac{S}{A}\sqrt{1 - \dfrac{S^2}{A^2}}\right]\) | \(A > S\) (\(k\) for \(A\le S\)) |
| **Dead-zone** (slope \(k\), zone \(\pm D\)) | \(k - \dfrac{2k}{\pi}\!\left[\sin^{-1}\!\left(\dfrac{D}{A}\right) + \dfrac{D}{A}\sqrt{1 - \dfrac{D^2}{A^2}}\right]\) | \(A > D\) (\(0\) for \(A\le D\)) |

Limit cycles occur at intersections of the Nyquist plot \(G(j\omega)\) and the critical locus \(-\frac{1}{N(A)}\), i.e. \(1 + N(A)G(j\omega) = 0\). A limit cycle is **stable** if moving in the direction of increasing \(A\) along \(-\frac{1}{N(A)}\) enters the *unenclosed* (stable) region of \(G(j\omega)\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="arr704d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#ef4444"/></marker></defs>
  <line x1="60" y1="95" x2="590" y2="95" stroke="currentColor" stroke-width="1.5"/>
  <line x1="420" y1="22" x2="420" y2="188" stroke="currentColor" stroke-width="1.5"/>
  <text x="582" y="88" font-size="10.5" fill="currentColor" text-anchor="end">Re</text>
  <text x="428" y="32" font-size="10.5" fill="currentColor">Im</text>
  <!-- -1/N(A) locus for ideal relay: runs from 0 to -inf along negative real axis -->
  <line x1="418" y1="95" x2="90" y2="95" stroke="#ef4444" stroke-width="2.6" marker-end="url(#arr704d)"/>
  <text x="165" y="82" font-size="10.5" fill="#ef4444" font-weight="600">&#8722;1/N(A) = &#8722;&#960;A/(4M)  (A &#8593;)</text>
  <!-- Nyquist plot G(jw) = 10/[s(s+1)(s+2)] -->
  <path d="M 380 180 C 310 155, 250 120, 260 95 C 270 72, 340 60, 420 95" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <circle cx="260" cy="95" r="5" fill="#10b981"/>
  <text x="275" y="138" font-size="10.5" fill="#3b82f6" font-weight="600">G(j&#969;)</text>
  <text x="242" y="114" font-size="9.5" fill="#10b981" font-weight="700" text-anchor="end">Limit Cycle (&#969;<tspan dy="2" font-size="7">lc</tspan>, A<tspan dy="2" font-size="7">lc</tspan>)</text>
  <text x="340" y="198" font-size="10" fill="currentColor" text-anchor="middle">Increasing A exits encircled region &#8658; Stable Limit Cycle</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3: Describing function Nyquist intersection between G(j&#969;) and &#8722;1/N(A) predicting a stable limit cycle.</figcaption></figure>

#### 3.2 Lyapunov's Direct Method & Popov's Criterion
- **Lyapunov's Second (Direct) Method:** An equilibrium \(\mathbf{x} = \mathbf{0}\) is **asymptotically stable** if there exists a scalar positive-definite function \(V(\mathbf{x}) > 0\) (\(\forall \mathbf{x}\ne\mathbf{0}\), \(V(0)=0\)) such that \(\dot{V}(\mathbf{x}) = \nabla V \cdot \mathbf{f}(\mathbf{x}) < 0\) (negative definite). For linear systems \(\dot{\mathbf{x}} = \mathbf{A}\mathbf{x}\), pick \(V = \mathbf{x}^T\mathbf{P}\mathbf{x}\) and solve the **Lyapunov equation**:
  $$\mathbf{A}^T\mathbf{P} + \mathbf{P}\mathbf{A} = -\mathbf{Q} \quad (\mathbf{Q} = \mathbf{Q}^T > 0)$$
  System is asymptotically stable iff \(\mathbf{P}\) is symmetric positive definite (Sylvester's criterion).
- **Popov's Criterion:** For a feedback loop with linear plant \(G(s)\) and sector-bounded nonlinearity \(0 \le \frac{\phi(e)}{e} \le k\), absolute stability holds if there exists a real \(q \ge 0\) such that the modified Popov plot \(\text{Re}\,G(j\omega) + j\,\omega\,\text{Im}\,G(j\omega)\) lies strictly to the right of the line passing through \(-1/k\) with slope \(1/q\):
  $$\text{Re}\!\left[(1 + jq\omega)G(j\omega)\right] + \frac{1}{k} > 0 \quad \forall\,\omega \ge 0$$

#### Worked Problem 3.1 — Limit Cycle & Lyapunov Stability Matrix
**Problem:** (a) An ideal relay (\(M=1\)) drives \(G(s) = \frac{10}{s(s+1)(s+2)}\). Find limit-cycle frequency and amplitude. (b) Solve \(\mathbf{A}^T\mathbf{P} + \mathbf{P}\mathbf{A} = -\mathbf{I}\) for \(\mathbf{A} = \begin{bmatrix}0 & 1 \\ -2 & -3\end{bmatrix}\) to verify stability.

- **Part (a):** Phase crosses \(-180^\circ\) when \(-90^\circ - \tan^{-1}\omega - \tan^{-1}(\omega/2) = -180^\circ \implies \omega(\omega/2) = 1 \implies \omega_{\text{lc}} = \sqrt{2} = 1.414\text{ rad/s}\).
  $$G(j\sqrt{2}) = \frac{10}{j\sqrt{2}(1+j\sqrt{2})(2+j\sqrt{2})} = -1.6667 + j0$$
  Setting \(-\frac{\pi A}{4M} = -1.6667 \implies A_{\text{lc}} = \frac{4(1)(1.6667)}{\pi} = 2.122\).
- **Part (b):** Let \(\mathbf{P} = \begin{bmatrix}p_1 & p_2 \\ p_2 & p_3\end{bmatrix}\). Expanding \(\mathbf{A}^T\mathbf{P} + \mathbf{P}\mathbf{A} = -\mathbf{I}\):
  \(-4p_2 = -1 \Rightarrow p_2 = 0.25\); \(2p_2 - 6p_3 = -1 \Rightarrow p_3 = 0.25\); \(p_1 - 3p_2 - 2p_3 = 0 \Rightarrow p_1 = 1.25\).
  Leading principal minors: \(p_1 = 1.25 > 0\), \(\det(\mathbf{P}) = 1.25(0.25) - 0.25^2 = 0.25 > 0 \implies \mathbf{P} > 0\) (Asymptotically Stable!).
- **Answer:** (a) \(\omega_{\text{lc}} = 1.414\text{ rad/s},\ A_{\text{lc}} = 2.122\); (b) \(\mathbf{P} = \begin{bmatrix}1.25 & 0.25 \\ 0.25 & 0.25\end{bmatrix} > 0\) (Stable).

---

### Module 4 — (9Hrs)

Discrete time systems – Sampling theorem – sample and hold circuits and data reconstruction – Z-
transforms – inverse Z transforms – pulse transfer function – state variables – description of discrete time
systems – time domain analysis – stability using Jury's tests and Schurcohn method.

#### 4.1 Sampling Theorem, Hold Circuits & Z-Transforms
- **Nyquist–Shannon Sampling Theorem:** A signal band-limited to \(f_m\) can be reconstructed without aliasing iff \(f_s > 2f_m\).
- **Zero-Order Hold (ZOH):** Holds each sampled value constant over one sampling period \(T\): \(G_{\text{ZOH}}(s) = \frac{1 - e^{-sT}}{s}\).
- **Z-Transform & Pulse Transfer Function:** \(X(z) = \sum_{k=0}^\infty x(kT) z^{-k}\), where \(z = e^{sT}\). The ZOH-equivalent plant pulse transfer function is \(G(z) = (1 - z^{-1})\mathcal{Z}\!\left\{\frac{G_p(s)}{s}\right\}\).
- **Discrete State-Space:** \(\mathbf{x}(k+1) = \mathbf{G}\mathbf{x}(k) + \mathbf{H}u(k),\quad y(k) = \mathbf{C}\mathbf{x}(k)\), where \(\mathbf{G} = e^{\mathbf{A}T}\) and \(\mathbf{H} = \left(\int_0^T e^{\mathbf{A}\tau}d\tau\right)\mathbf{B}\).
- **Stability:** All poles of the closed-loop characteristic polynomial \(P(z) = 0\) must lie strictly inside the **unit circle** \(|z| < 1\). Tested algebraically via **Jury's Stability Test** or **Schur–Cohn Criterion** (determinant sequence of Hermitian matrices).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 700 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="arr704z" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <!-- Left: Digital Control Loop -->
  <text x="225" y="20" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">Sampled-Data Digital Control Loop</text>
  <circle cx="52" cy="82" r="12" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="52" y="86" font-size="13" fill="currentColor" text-anchor="middle">&#931;</text>
  <line x1="20" y1="82" x2="40" y2="82" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr704z)"/>
  <line x1="64" y1="82" x2="96" y2="82" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr704z)"/>
  <rect x="98" y="64" width="66" height="36" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="131" y="86" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">A/D + D(z)</text>
  <line x1="164" y1="82" x2="196" y2="82" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr704z)"/>
  <rect x="198" y="64" width="58" height="36" rx="4" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="227" y="86" font-size="10.5" fill="#f59e0b" font-weight="600" text-anchor="middle">ZOH</text>
  <line x1="256" y1="82" x2="288" y2="82" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr704z)"/>
  <rect x="290" y="64" width="66" height="36" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="323" y="86" font-size="10.5" fill="#10b981" font-weight="600" text-anchor="middle">G<tspan dy="2" font-size="7">p</tspan>(s)</text>
  <line x1="356" y1="82" x2="410" y2="82" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr704z)"/>
  <text x="418" y="86" font-size="11" fill="currentColor">y(t)</text>
  <path d="M 382 82 L 382 140 L 52 140 L 52 94" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr704z)"/>
  <text x="215" y="133" font-size="9.5" fill="currentColor" text-anchor="middle">Unit Feedback (sampled every T)</text>

  <!-- Right: Z-plane unit circle -->
  <text x="580" y="20" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">z-Plane Stability</text>
  <line x1="505" y1="95" x2="655" y2="95" stroke="currentColor" stroke-opacity="0.5"/>
  <line x1="580" y1="30" x2="580" y2="160" stroke="currentColor" stroke-opacity="0.5"/>
  <circle cx="580" cy="95" r="52" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2.2"/>
  <text x="580" y="99" font-size="10" fill="#10b981" font-weight="700" text-anchor="middle">|z| &lt; 1 Stable</text>
  <text x="640" y="90" font-size="9" fill="currentColor">1</text>
  <text x="515" y="90" font-size="9" fill="currentColor">&#8722;1</text>
  <text x="580" y="172" font-size="9.5" fill="currentColor" text-anchor="middle">Jury / Schur&#8211;Cohn checks inside circle</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4: Discrete-time sampled-data control loop with ZOH and z-plane unit circle stability region.</figcaption></figure>

#### Worked Problem 4.1 — Jury Stability Test & Inverse Z-Transform
**Problem:** (a) Determine stability of \(P(z) = z^3 - 1.2z^2 + 0.07z + 0.3 = 0\) using Jury's test. (b) Find the inverse Z-transform of \(X(z) = \frac{z}{(z-0.5)(z-0.25)}\).

- **Part (a) — Jury Conditions (\(a_3=1, a_2=-1.2, a_1=0.07, a_0=0.3\)):**
  1. \(P(1) = 1 - 1.2 + 0.07 + 0.3 = 0.17 > 0\) ✓
  2. \((-1)^3 P(-1) = -(-1 - 1.2 - 0.07 + 0.3) = 1.97 > 0\) ✓
  3. \(|a_0| < a_3 \implies 0.3 < 1\) ✓
  4. Jury row 3: \(b_0 = a_0^2 - a_3^2 = -0.910\), \(b_1 = a_0 a_2 - a_3 a_1\) (or \(a_0 a_1 - a_3 a_2 = 1.221\)), \(b_2 = a_0 a_2 - a_3 a_1 = -0.430\). Check \(|b_0| > |b_2|: 0.910 > 0.430\) ✓ → **System is STABLE**.
- **Part (b) — Partial Fractions:**
  $$\frac{X(z)}{z} = \frac{4}{z-0.5} - \frac{4}{z-0.25} \implies x[k] = 4\left(0.5^k - 0.25^k\right)u[k]$$
- **Answer:** (a) **Stable**; (b) \(x[k] = 4(0.5^k - 0.25^k)u[k]\).

---

### Module 5 — (9Hrs)

Computer control of industrial processes(Basic Concepts only) – Control hierarchies for plant level
automation – Microprocessor/microcontroller/DSP-based control.
Programmable logic controllers –Principle of operation- Architecture. Introduction to PLC programming
–symbols used in ladder diagrams-AND,OR,NOR,XOR,Latch operations, Illustrative example of a motor
control using PLC.
PC-based control – Direct Digital control (Basic concept only). Distributed Digital control (Basic
Concept only) .

#### 5.1 Plant Automation Hierarchy, Embedded, DDC & DCS
- **Pyramid Hierarchy (bottom → top):** Field Level (sensors/actuators) → Direct Control (PLC/PID/microcontroller/DSP) → Supervisory/SCADA → MES (Manufacturing Execution) → ERP (Enterprise Resource Planning).
- **Direct Digital Control (DDC):** A single central computer samples all process variables and computes PID/control outputs directly for all loops (high single-point-of-failure risk).
- **Distributed Control System (DCS):** Multiple autonomous microprocessor controllers distributed near plant zones linked by redundant high-speed fieldbuses to operator HMIs—resilient and scalable.
- **PLC Architecture:** CPU + Memory + Input/Output Modules (opto-isolated) + Power Supply + Programming Device. Runs deterministic **Scan Cycle**: *Read Inputs → Execute Ladder Logic → Update Outputs → Housekeeping*.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 660 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="330" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">PLC Ladder Logic: Start/Stop DOL Motor Control with Seal-In Latch</text>
  <!-- Power Rails L1, L2 -->
  <line x1="90" y1="38" x2="90" y2="165" stroke="#ef4444" stroke-width="3"/>
  <line x1="570" y1="38" x2="570" y2="165" stroke="currentColor" stroke-width="3"/>
  <text x="72" y="45" font-size="11" fill="#ef4444" font-weight="700">L1</text>
  <text x="588" y="45" font-size="11" fill="currentColor" font-weight="700">L2</text>
  <!-- Rung 1 main line -->
  <line x1="90" y1="78" x2="155" y2="78" stroke="currentColor" stroke-width="2"/>
  <!-- Stop NC -->
  <line x1="155" y1="66" x2="155" y2="90" stroke="currentColor" stroke-width="2"/>
  <line x1="170" y1="66" x2="170" y2="90" stroke="currentColor" stroke-width="2"/>
  <line x1="150" y1="90" x2="175" y2="66" stroke="#ef4444" stroke-width="2"/>
  <text x="162" y="57" font-size="9.5" fill="currentColor" text-anchor="middle">STOP (I0.0)</text>
  <!-- Start NO -->
  <line x1="170" y1="78" x2="255" y2="78" stroke="currentColor" stroke-width="2"/>
  <line x1="255" y1="66" x2="255" y2="90" stroke="#10b981" stroke-width="2"/>
  <line x1="270" y1="66" x2="270" y2="90" stroke="#10b981" stroke-width="2"/>
  <text x="262" y="57" font-size="9.5" fill="#10b981" text-anchor="middle">START (I0.1)</text>
  <!-- Overload NC -->
  <line x1="270" y1="78" x2="365" y2="78" stroke="currentColor" stroke-width="2"/>
  <line x1="365" y1="66" x2="365" y2="90" stroke="currentColor" stroke-width="2"/>
  <line x1="380" y1="66" x2="380" y2="90" stroke="currentColor" stroke-width="2"/>
  <line x1="360" y1="90" x2="385" y2="66" stroke="#f59e0b" stroke-width="2"/>
  <text x="372" y="57" font-size="9.5" fill="#f59e0b" text-anchor="middle">OLR (I0.2)</text>
  <!-- Motor Coil Q0.0 -->
  <line x1="380" y1="78" x2="465" y2="78" stroke="currentColor" stroke-width="2"/>
  <circle cx="485" cy="78" r="18" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="2.2"/>
  <text x="485" y="82" font-size="10.5" fill="#3b82f6" font-weight="700" text-anchor="middle">Q0.0</text>
  <text x="485" y="50" font-size="9.5" fill="#3b82f6" text-anchor="middle">MOTOR COIL</text>
  <line x1="503" y1="78" x2="570" y2="78" stroke="currentColor" stroke-width="2"/>
  <!-- Seal-in latch branch parallel to START -->
  <path d="M 215 78 L 215 135 L 255 135" fill="none" stroke="#8b5cf6" stroke-width="2"/>
  <line x1="255" y1="123" x2="255" y2="147" stroke="#8b5cf6" stroke-width="2"/>
  <line x1="270" y1="123" x2="270" y2="147" stroke="#8b5cf6" stroke-width="2"/>
  <path d="M 270 135 L 312 135 L 312 78" fill="none" stroke="#8b5cf6" stroke-width="2"/>
  <text x="262" y="160" font-size="9.5" fill="#8b5cf6" font-weight="600" text-anchor="middle">LATCH (Q0.0)</text>
  <text x="330" y="182" font-size="10" fill="currentColor" text-anchor="middle">Boolean logic: Q0.0 = (I0.1 + Q0.0) &#183; I0.0&#773; &#183; I0.2&#773;  (AND / OR / Latch)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5: PLC ladder diagram implementing start/stop motor control with seal-in latch and overload protection.</figcaption></figure>

Basic ladder logic realizations: **AND** (series NO contacts), **OR** (parallel NO contacts), **NOR** (series NC contacts), **XOR** (two parallel branches of \(A\bar{B}\) and \(\bar{A}B\)), and **Latch** (NO output contact in parallel with momentary Start input).

---

## Practice Problems

1. Check controllability for \(\mathbf{A} = \begin{bmatrix}-1 & 0 \\ 0 & -2\end{bmatrix},\ \mathbf{B} = \begin{bmatrix}1 \\ 0\end{bmatrix}\). *(Ans: \(\mathcal{C} = \begin{bmatrix}1 & -1 \\ 0 & 0\end{bmatrix}\), rank \(1 < 2\), NOT controllable)*
2. Find the describing function of a saturation element with slope \(k=1\) and limit \(S=1\) at input amplitude \(A=2\). *(Ans: \(N(2) = \frac{2}{\pi}(\frac{\pi}{6} + \frac{\sqrt{3}}{4}) = 0.609\))*
3. Determine the minimum sampling frequency for \(x(t) = \cos(200\pi t) + 3\sin(600\pi t)\). *(Ans: \(f_m = 300\text{ Hz} \implies f_s > 600\text{ Hz}\))*
4. Write the Boolean expression for an XOR rung implemented with PLC contacts \(A, B\) driving coil \(Y\). *(Ans: \(Y = A\bar{B} + \bar{A}B\))*

## Text Books

1. K.P. Mohandas, Modern Control Engineering, Sanguine Technical Publishers.
2. S.Hassan Saeed, Automatic Control Systems. Katson Books
3. M.N. Bandyopadhay, Control Engineering-Theory and Practice, PHI.

## References

1. Alberto Isidori – Non-linear control systems
2. S. Wiggins – Introduction to applied non-linear dynamical systems and chaos
3. Gene. F. Franklin and David Powel – Digital control of dynamic systems,Pearson.
4. Benjamin .C. Kuo – Digital control systems
5. Digital Control Engineering-Analysis and Design, M.Sami Sadali, Elsevier
6. M. Gopal – Digital control and state variable methods,TMH
7. Stefani,Shahian,Savant and Hostetter, Design of feedback Control Systems, Oxford University Press.
8. Krishna Kant , Computer Based Industrial Control ,PHI(Module 5)
9. S.K. Singh, Process Control, Concepts, Dynamics and Applications, PHI.(Module 5)
10. W.Bolton – Instrumentation and control systems, Elsevier(Module 5)

## Notes & Resources

- Cross-reference Module 1 and Module 4 with MATLAB labs in **EE 010 708 (Control & Simulation Lab)**.
