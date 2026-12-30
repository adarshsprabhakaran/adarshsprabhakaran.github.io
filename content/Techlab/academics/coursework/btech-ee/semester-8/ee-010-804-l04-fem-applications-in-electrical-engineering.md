---
title: "EE 010 804 L04 — FEM Applications in Electrical Engineering"
linkTitle: "FEM Applications in Electrical Engineering"
weight: 70
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 804 L04 — FEM Applications in Electrical Engineering (4 credits)."
tags: ["B.Tech EE", "Semester 8", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---

{{< katex >}}

- **Course Code:** `EE 010 804 L04`
- **Semester:** Semester 8
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 104–105)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To impart the basic concepts of numerical methods applied for analysis of
electromagnetic fields
- To develop understanding about Finite element analysisand its applications for
electrical machine analysis.
Pre-requisites

- EE 010 404 Electromagnetic Filed Theory
- EE 010 702 Synchronous Machines

### Module 1 — (12 Hours)

Electromagnetic fields-General Overview-Maxwell's equation-constitutive relationships and
continuity equations-Laplace, Poisson and Helmholtz equation-Overview of computational
methods in electrostatics

### Module 2 — (12 Hours)

Basic principles of Finite element method- Introduction-Classical Methods for field problem
solutions-The classical residual method ( Galerkin's method)-The classical Rayleigh-Ritz's
method– The finite element method-Partition of the domain-Choice of the interpolating function-
formulation of the system-solution of the problem.

### Module 3 — (10 Hours)

Analysis of 2D fields using FE method-.Reduction of field problem to a 2D problem-Boundary
conditions-Dirichlet's ,Neumann's and periodic conditions-Discretization-Assembly.

### Module 4 — (12 Hours)

FE Analysis of Electromagnetic devices: Equivalent electric circuit of single phase transformer-
computation of no load inductance –computation of magnetic flux density-main flux-flux
linkage-magnetic energy-self and mutual inductance-Estimation of iron losses.

### Module 5 — (14 Hours)

FE analysis of rotating electrical machines: synchronous generator-computation of no load
characteristics –computation of Ld, Lq -saturation effect-computation of machine characteristics
3phase induction motors: Equivalent circuit-no load and blocked rotor test of motor -motor
analysis using FEA under load-Non linearity of magnetic materials-computation of torque.

Internal Continuous Assessment (Maximum Marks-50)
60% - Tests (minimum 2)
20% - Assignments (minimum 2) such as home work, problem solving, group discussions, quiz,
literature survey, seminar, term-project, software exercises, etc.
20% - Regularity in the class

Note: One of the assignments shall be simulation of continuous systems using any technical
computing software

## Text Books

1. Electrical Machine Analysis using finite elements-Nicolas Bianchi-CRC Press.
2. Numerical Methods in Electromagnetism:M.V.T .Chari, S.J.Salon-Academic Press

## References

1. The performance and Design of AC Machines: M.G. Say, Cbs Publishers
2. Theory of Alternating Current Machinery: Alexander Langsdorf, Tata Mgraw Hill
3. A course in Electrical Engg. Vol.2: C.L Dawes, McGraw- Hill Book Company inc.
4. Electromagnetics- John D Krauss McGrow Hill International
5. Finite elements analysis of Electrical Machines-Sheppard J.Salon - Khuwer International
Series
6. Introduction to FE method-Erik G Thomson-Wiley India(P) Ltd
7. Finite element analysis-George R Buchanan-Schaum's Series- McGrow Hill Companies

## Notes & Resources

---

### Module 1 Notes — Maxwell's Equations & Field Formulations

#### 1.1 Maxwell's Equations, Constitutive Relations & Governing PDEs

All electromagnetic phenomena inside electrical machines, transformers, and cables are governed by Maxwell's four differential equations together with the continuity equation:

| Law | Differential Form | Integral Form |
| :--- | :--- | :--- |
| Faraday's Law | \(\nabla \times \mathbf{E} = -\dfrac{\partial \mathbf{B}}{\partial t}\) | \(\oint \mathbf{E}\cdot d\mathbf{l} = -\dfrac{d\Phi}{dt}\) |
| Ampère–Maxwell Law | \(\nabla \times \mathbf{H} = \mathbf{J} + \dfrac{\partial \mathbf{D}}{\partial t}\) | \(\oint \mathbf{H}\cdot d\mathbf{l} = I_{\text{enc}} + \int \dfrac{\partial \mathbf{D}}{\partial t}\cdot d\mathbf{S}\) |
| Gauss's Law (Electric) | \(\nabla \cdot \mathbf{D} = \rho_v\) | \(\oint \mathbf{D}\cdot d\mathbf{S} = Q_{\text{enc}}\) |
| Gauss's Law (Magnetic) | \(\nabla \cdot \mathbf{B} = 0\) | \(\oint \mathbf{B}\cdot d\mathbf{S} = 0\) |
| Continuity Equation | \(\nabla \cdot \mathbf{J} = -\dfrac{\partial \rho_v}{\partial t}\) | \(\oint \mathbf{J}\cdot d\mathbf{S} = -\dfrac{dQ_{\text{enc}}}{dt}\) |

**Constitutive Relationships:** \(\mathbf{D} = \varepsilon \mathbf{E}\), \(\mathbf{B} = \mu \mathbf{H}\) (or \(\mathbf{H} = \nu \mathbf{B}\), where **reluctivity** \(\nu = 1/\mu\)), and \(\mathbf{J} = \sigma \mathbf{E}\).

**Scalar & Vector Potential PDEs:**
- **Electrostatics** (\(\mathbf{E} = -\nabla V\)):
  - *Poisson's Equation:* \(-\nabla\cdot(\varepsilon \nabla V) = \rho_v\) (reduces to \(\nabla^2 V = -\rho_v/\varepsilon\) for uniform \(\varepsilon\))
  - *Laplace's Equation:* \(\nabla^2 V = 0\) (charge-free regions)
- **Magnetostatics** (\(\mathbf{B} = \nabla \times \mathbf{A}\)):
  - Using Coulomb gauge \(\nabla\cdot\mathbf{A} = 0\): \(\nabla \times (\nu \nabla \times \mathbf{A}) = \mathbf{J}\)
- **Time-Harmonic / Wave & Eddy-Current (Helmholtz):**
  - *Wave equation:* \(\nabla^2 \mathbf{E} + k^2 \mathbf{E} = 0\) (\(k = \omega\sqrt{\mu\varepsilon}\))
  - *Eddy-current diffusion (quasi-static, \(\omega\varepsilon \ll \sigma\)):* \(\nabla^2 A_z - j\omega\mu\sigma A_z = -\mu J_{sz}\)

**Overview of Computational Methods:**
- **Finite Difference Method (FDM):** Replaces derivatives by Taylor approximations on structured rectangular grids; poor for curved machine slots/teeth.
- **Boundary Element Method (BEM):** Discretizes only boundaries using Green's functions; excellent for open-domain linear problems, weak for nonlinear iron saturation.
- **Method of Moments (MoM):** Integral-equation projection suited for antennas/EMC.
- **Finite Element Method (FEM):** Partitions complex irregular domains into triangular/tetrahedral elements; handles **anisotropic, inhomogeneous, and nonlinear saturated iron** seamlessly via sparse symmetric matrices.

#### Worked Example 1.1 — 1D Electrostatic Poisson Equation
**Given:** Two infinite parallel plates separated by \(d = 0.01\,\text{m}\) hold air (\(\varepsilon_0 = 8.854 \times 10^{-12}\,\text{F/m}\)) with uniform space charge density \(\rho_v = 1.771 \times 10^{-7}\,\text{C/m}^3\). If \(V(0) = 0\,\text{V}\) and \(V(d) = 100\,\text{V}\), find \(V(x)\) and the midpoint potential \(V(0.005\,\text{m})\).

**Step-by-step calculation:**
1. \(\frac{\rho_v}{\varepsilon_0} = \frac{1.771 \times 10^{-7}}{8.854 \times 10^{-12}} = 2.0 \times 10^4\,\text{V/m}^2\).
2. Integrate \(\frac{d^2 V}{dx^2} = -2\times 10^4\): \(V(x) = -10^4 x^2 + C_1 x + C_2\).
3. Apply BCs: \(V(0) = 0 \implies C_2 = 0\); \(V(0.01) = -1 + 0.01 C_1 = 100 \implies C_1 = 10{,}100\,\text{V/m}\).
4. Midpoint: \(V(0.005) = -10^4(0.005)^2 + 10{,}100(0.005) = -0.25 + 50.50 = 50.25\,\text{V}\).

**Answer:** \(V(x) = -10^4 x^2 + 10{,}100x\,\text{V}\); \(V(0.005\,\text{m}) = 50.25\,\text{V}\).

---

### Module 2 Notes — Basic Principles of FEM (Galerkin & Rayleigh-Ritz)

Two classical formulations convert a PDE into a solvable algebraic system \(\mathbf{K}\mathbf{u} = \mathbf{f}\):

1. **Rayleigh–Ritz Variational Method:** Finds the solution minimizing an **energy functional** \(\mathcal{F}(u)\):
   $$\mathcal{F}(V) = \int_\Omega \left[\frac{1}{2}\varepsilon |\nabla V|^2 - \rho_v V\right] d\Omega \quad \text{(electrostatics)} \qquad \mathcal{F}(A) = \int_\Omega \left[\int_0^B \mathbf{H}\cdot d\mathbf{B} - \mathbf{J}\cdot\mathbf{A}\right] d\Omega \quad \text{(magnetics)}$$
   Setting \(\frac{\partial \mathcal{F}}{\partial u_i} = 0\) yields symmetric linear equations.
2. **Galerkin's Weighted Residual Method:** Defines the residual \(R = \mathcal{L}(\tilde{u}) - f\) and forces its inner product with each **shape function \(N_i\)** to vanish:
   $$\int_\Omega N_i\, R\, d\Omega = 0 \quad (i = 1, 2, \dots, n)$$
   Integration by parts reduces second derivatives to first derivatives (*weak form*), directly incorporating Neumann boundary conditions.

**5 Core Steps of FEM:**
1. *Discretization* (mesh domain \(\Omega\) into elements).
2. *Selection of interpolating/shape functions* (\(u^e = \sum N_i^e u_i^e\), satisfying Kronecker delta \(N_i(x_j) = \delta_{ij}\) and partition of unity \(\sum N_i = 1\)).
3. *Element matrix formulation* (\(\mathbf{K}^e \mathbf{u}^e = \mathbf{f}^e\)).
4. *Global assembly* (summing overlapping node contributions) and *BC application*.
5. *Solution of sparse linear/nonlinear system* (Cholesky / ICCG / Newton–Raphson) + *post-processing* (\(\mathbf{B}, \mathbf{E}, W_m, L, T_e\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="l04a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker></defs><text x="370" y="20" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">1D Linear Shape Functions N₁(x), N₂(x) &amp; Piecewise-Linear Approximation</text><!-- Left: Local Shape Functions --><line x1="55" y1="165" x2="315" y2="165" stroke="currentColor" stroke-width="1.5" marker-end="url(#l04a)"/><line x1="75" y1="175" x2="75" y2="50" stroke="currentColor" stroke-width="1.5" marker-end="url(#l04a)"/><text x="66" y="75" text-anchor="end" fill="currentColor" font-size="10" font-family="sans-serif">1.0</text><text x="75" y="185" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">x<tspan dy="2" font-size="7">1</tspan></text><text x="275" y="185" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">x<tspan dy="2" font-size="7">2</tspan></text><line x1="75" y1="72" x2="275" y2="165" stroke="#3b82f6" stroke-width="2.4"/><line x1="75" y1="165" x2="275" y2="72" stroke="#ef4444" stroke-width="2.4"/><line x1="275" y1="72" x2="275" y2="165" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3"/><text x="145" y="96" fill="#3b82f6" font-size="11" font-weight="700" font-family="sans-serif">N<tspan dy="2" font-size="8">1</tspan><tspan dy="-2">(x) = (x</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">−x)/h</tspan></text><text x="200" y="148" fill="#ef4444" font-size="11" font-weight="700" font-family="sans-serif">N<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">(x) = (x−x</tspan><tspan dy="2" font-size="8">1</tspan><tspan dy="-2">)/h</tspan></text><text x="175" y="203" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">N<tspan dy="2" font-size="7">1</tspan><tspan dy="-2"> + N</tspan><tspan dy="2" font-size="7">2</tspan><tspan dy="-2"> = 1 everywhere</tspan></text><!-- Right: 3-Element Approximation --><line x1="395" y1="165" x2="700" y2="165" stroke="currentColor" stroke-width="1.5" marker-end="url(#l04a)"/><line x1="415" y1="175" x2="415" y2="50" stroke="currentColor" stroke-width="1.5" marker-end="url(#l04a)"/><!-- Exact curve --><path d="M 415 165 Q 545 12 675 165" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="5,3"/><!-- Piecewise linear 3 elems --><polyline points="415,165 501,96 588,96 675,165" fill="none" stroke="#f59e0b" stroke-width="2.5"/><circle cx="415" cy="165" r="4" fill="#f59e0b"/><circle cx="501" cy="96" r="4" fill="#f59e0b"/><circle cx="588" cy="96" r="4" fill="#f59e0b"/><circle cx="675" cy="165" r="4" fill="#f59e0b"/><text x="458" y="156" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">e₁</text><text x="545" y="156" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">e₂</text><text x="632" y="156" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">e₃</text><text x="545" y="68" text-anchor="middle" fill="#10b981" font-size="10" font-weight="600" font-family="sans-serif">Exact u(x) = x(1−x)</text><text x="545" y="114" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="600" font-family="sans-serif">FEM ũ(x) (nodally exact)</text><text x="545" y="203" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">Refining mesh (h → 0) reduces interior error as O(h²)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 2.1: Linear 1D Lagrange shape functions (left) and piecewise-linear 3-element FEM approximation of a parabolic boundary-value solution (right).</figcaption></figure>

#### Worked Example 2.1 — Rayleigh–Ritz vs. 2-Element 1D FEM
**Given:** Solve \(-\frac{d^2 u}{dx^2} = 2\) on \(x \in [0, 1]\) with \(u(0) = u(1) = 0\) (exact solution \(u(x) = x(1-x)\), \(u(0.5) = 0.25\)) using (a) Rayleigh–Ritz with trial function \(\tilde{u} = c\sin(\pi x)\), and (b) 2 equal linear finite elements (\(h = 0.5\)).

**Step-by-step calculation:**
1. **Rayleigh–Ritz:** Functional \(I(\tilde{u}) = \int_0^1 \left[\frac{1}{2}(\tilde{u}')^2 - 2\tilde{u}\right]dx\).
   $$I(c) = \frac{1}{2} c^2 \pi^2 \int_0^1 \cos^2(\pi x)\,dx - 2c \int_0^1 \sin(\pi x)\,dx = \frac{\pi^2}{4} c^2 - \frac{4}{\pi} c$$
   $$\frac{dI}{dc} = 0 \implies \frac{\pi^2}{2} c = \frac{4}{\pi} \implies c = \frac{8}{\pi^3} = 0.2580 \implies \tilde{u}(0.5) = 0.2580$$
2. **2-Element 1D FEM** (\(h = 0.5\), nodes at \(x = 0, 0.5, 1\)):
   $$\mathbf{K}^e = \frac{1}{h}\begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix} = \begin{bmatrix} 2 & -2 \\ -2 & 2 \end{bmatrix}, \qquad \mathbf{f}^e = \frac{fh}{2}\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 0.5 \\ 0.5 \end{bmatrix}$$
   Assembling for interior node 2 (\(u_1 = u_3 = 0\)): \((2 + 2)u_2 = 0.5 + 0.5 \implies 4u_2 = 1 \implies u_2 = 0.2500\) (**exact at the node!**).

**Answer:** (a) Rayleigh–Ritz \(\tilde{u}(0.5) = 0.2580\); (b) 1D FEM \(u(0.5) = 0.2500\).

---

### Module 3 Notes — 2D Finite Element Analysis & Boundary Conditions

#### 3.1 Reduction to 2D & Boundary Conditions

For long electrical machines/transformers where end effects are neglected, current density has only a \(z\)-component (\(\mathbf{J} = J_z \hat{z}\)), so the magnetic vector potential reduces to a **single scalar PDE** \(\mathbf{A} = A_z(x,y)\hat{z}\):
$$-\frac{\partial}{\partial x}\left(\nu \frac{\partial A_z}{\partial x}\right) - \frac{\partial}{\partial y}\left(\nu \frac{\partial A_z}{\partial y}\right) = J_z \qquad \text{with}\quad B_x = \frac{\partial A_z}{\partial y},\quad B_y = -\frac{\partial A_z}{\partial x}$$
Equipotential contours of \(A_z(x,y) = \text{constant}\) are literally the **magnetic flux lines**!

**Boundary Conditions:**
- **Dirichlet (Essential):** Fixes \(A_z = A_0\) directly on the boundary (e.g., \(A_z = 0\) at outer stator yoke implies flux flows *tangentially* along the boundary, no leakage leaves).
- **Neumann (Natural):** Fixes \(\nu \frac{\partial A_z}{\partial n} = 0\) (flux meets the boundary *perpendicularly*, used on symmetry planes).
- **Periodic / Anti-Periodic:** Exploits pole symmetry in rotating machines so only **1 pole** (or 1 pole-pair) needs meshing:
  - *Periodic (2-pole pitch):* \(A_z(\theta + \theta_p) = +A_z(\theta)\)
  - *Anti-periodic (1-pole pitch):* \(A_z(\theta + \theta_p) = -A_z(\theta)\)

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 235" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="390" y="20" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">2D First-Order Triangular Element &amp; Anti-Periodic Machine Sector</text><!-- Left: Single triangular element --><polygon points="70,185 245,185 110,65" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="2.2"/><circle cx="70" cy="185" r="5" fill="#3b82f6"/><circle cx="245" cy="185" r="5" fill="#3b82f6"/><circle cx="110" cy="65" r="5" fill="#3b82f6"/><text x="58" y="202" text-anchor="end" fill="currentColor" font-size="11" font-weight="700" font-family="sans-serif">1 (x₁,y₁)</text><text x="255" y="202" fill="currentColor" font-size="11" font-weight="700" font-family="sans-serif">2 (x₂,y₂)</text><text x="118" y="60" fill="currentColor" font-size="11" font-weight="700" font-family="sans-serif">3 (x₃,y₃)</text><text x="148" y="148" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="600" font-family="sans-serif">Area Δ, ν</text><text x="158" y="218" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">Linear A<tspan dy="2" font-size="7">z</tspan><tspan dy="-2"> ⇒ constant B inside triangle</tspan></text><!-- Center: 4-element mesh showing BCs --><polygon points="325,185 455,185 455,65 325,65" fill="rgba(16,185,129,0.08)" stroke="currentColor" stroke-width="1.5"/><line x1="325" y1="185" x2="455" y2="65" stroke="#10b981" stroke-width="1.5"/><line x1="325" y1="65" x2="455" y2="185" stroke="#10b981" stroke-width="1.5"/><line x1="325" y1="65" x2="455" y2="65" stroke="#ef4444" stroke-width="2.6"/><circle cx="390" cy="125" r="4" fill="#f59e0b"/><text x="390" y="57" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="700" font-family="sans-serif">Dirichlet: A<tspan dy="2" font-size="7">z</tspan><tspan dy="-2"> = 0</tspan></text><text x="390" y="201" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700" font-family="sans-serif">Neumann: ∂A<tspan dy="2" font-size="7">z</tspan><tspan dy="-2">/∂n = 0</tspan></text><text x="390" y="142" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">Node 5</text><!-- Right: 4-pole sector anti-periodic --><path d="M 595 190 L 595 60 A 130 130 0 0 1 725 190 Z" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="2"/><path d="M 595 190 L 595 120 A 70 70 0 0 1 665 190 Z" fill="rgba(15,23,42,0.08)" stroke="currentColor" stroke-width="1.2"/><line x1="595" y1="60" x2="595" y2="190" stroke="#f59e0b" stroke-width="2.6"/><line x1="595" y1="190" x2="725" y2="190" stroke="#f59e0b" stroke-width="2.6"/><text x="588" y="110" text-anchor="end" fill="#f59e0b" font-size="9.5" font-weight="700" font-family="sans-serif">A<tspan dy="2" font-size="7">z</tspan><tspan dy="-2">(θ=0)</tspan></text><text x="660" y="206" text-anchor="middle" fill="#f59e0b" font-size="9.5" font-weight="700" font-family="sans-serif">−A<tspan dy="2" font-size="7">z</tspan><tspan dy="-2">(θ=90°)</tspan></text><text x="688" y="96" fill="#8b5cf6" font-size="9.5" font-weight="700" font-family="sans-serif">1-Pole Sector</text><text x="692" y="110" fill="#8b5cf6" font-size="9" font-family="sans-serif">A<tspan dy="2" font-size="7">z</tspan><tspan dy="-2"> = 0 (OD)</tspan></text><text x="650" y="222" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">Anti-Periodic BC cuts mesh by 4×</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 3.1: First-order triangular finite element (left), Dirichlet/Neumann boundaries on a 4-element patch (center), and 1-pole anti-periodic sector for a 4-pole rotating machine (right).</figcaption></figure>

#### 3.2 First-Order Triangular Element Stiffness Matrix

For a triangle with counter-clockwise nodes \((x_1,y_1), (x_2,y_2), (x_3,y_3)\) and area \(\Delta = \frac{1}{2}[(x_2-x_1)(y_3-y_1) - (x_3-x_1)(y_2-y_1)]\):
$$N_i(x,y) = \frac{a_i + b_i x + c_i y}{2\Delta}, \qquad \begin{cases} b_1 = y_2 - y_3, & c_1 = x_3 - x_2 \\ b_2 = y_3 - y_1, & c_2 = x_1 - x_3 \\ b_3 = y_1 - y_2, & c_3 = x_2 - x_1 \end{cases}$$
The element stiffness (reluctivity) matrix and source vector are:
$$K_{ij}^e = \frac{\nu}{4\Delta}(b_i b_j + c_i c_j), \qquad \mathbf{f}^e = \frac{J_z \Delta}{3}\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}$$
And the constant flux density inside the element is:
$$B_x = \frac{1}{2\Delta}\sum_{i=1}^3 c_i A_i, \qquad B_y = -\frac{1}{2\Delta}\sum_{i=1}^3 b_i A_i$$

#### Worked Example 3.1 — 2D Triangular Element Matrix & Flux Density
**Given:** A triangular element in an iron core (\(\mu_r = 1000\)) has vertices \((0,0)\), \((2,0)\), and \((0,2)\,\text{cm}\). Nodal vector potentials are \(A_1 = 0\), \(A_2 = 1\,\text{mWb/m}\), and \(A_3 = 2\,\text{mWb/m}\). Compute \(\mathbf{K}^e\) and \(\mathbf{B}\).

**Step-by-step calculation:**
1. Convert to meters: \((0,0), (0.02,0), (0,0.02)\). Area \(\Delta = \frac{1}{2}(0.02)(0.02) = 2 \times 10^{-4}\,\text{m}^2\).
2. \(b_1 = 0 - 0.02 = -0.02,\; b_2 = 0.02,\; b_3 = 0\); \(c_1 = 0 - 0.02 = -0.02,\; c_2 = 0,\; c_3 = 0.02\).
3. Reluctivity: \(\nu = \frac{1}{4\pi \times 10^{-7} \times 1000} = 795.77\,\text{m/H}\). Factor \(\frac{\nu}{4\Delta} = \frac{795.77}{8\times 10^{-4}} = 9.947 \times 10^5\).
4. Stiffness matrix (since \(b_i b_j + c_i c_j \in \{8, -4, 4, 0\}\times 10^{-4}\)):
   $$\mathbf{K}^e = \begin{bmatrix} 795.77 & -397.89 & -397.89 \\ -397.89 & 397.89 & 0 \\ -397.89 & 0 & 397.89 \end{bmatrix}\,\text{m/H}$$
5. Flux density:
   $$B_x = \frac{c_1 A_1 + c_2 A_2 + c_3 A_3}{2\Delta} = \frac{0 + 0 + 0.02(0.002)}{4\times 10^{-4}} = +0.100\,\text{T}$$
   $$B_y = -\frac{b_1 A_1 + b_2 A_2 + b_3 A_3}{2\Delta} = -\frac{0 + 0.02(0.001) + 0}{4\times 10^{-4}} = -0.050\,\text{T}$$
   $$|\mathbf{B}| = \sqrt{0.1^2 + (-0.05)^2} = 0.1118\,\text{T}$$

**Answer:** \(\mathbf{K}^e\) as above; \(B_x = 0.10\,\text{T},\, B_y = -0.05\,\text{T},\, |\mathbf{B}| = 0.112\,\text{T}\).

---

### Module 4 Notes — FE Analysis of Electromagnetic Devices (Transformers)

Using 2D FEM on a single-phase transformer of core stack depth \(L_{\text{st}}\) extracts the entire equivalent circuit (\(R_1, X_{\ell 1}, R_c, X_m, R_2', X_{\ell 2}'\)) directly from field solutions:

- **Main Flux & Flux Linkage:** \(\Phi = (A_{z1} - A_{z2})\, L_{\text{st}}\); for a coil of \(N\) turns and cross-section \(S_c\):
  $$\lambda = \frac{N L_{\text{st}}}{S_c} \iint_{S_c} A_z\, dS$$
- **Magnetic Energy & Inductance:**
  $$W_m = \frac{L_{\text{st}}}{2} \iint_\Omega \nu |\mathbf{B}|^2\, dS = \frac{L_{\text{st}}}{2} \iint_\Omega J_z A_z\, dS$$
  - *Self-inductance (no-load magnetizing inductance):* \(L = \frac{2 W_m}{I^2} = \frac{\lambda}{I}\)
  - *Mutual inductance:* \(M_{12} = \frac{\lambda_{21}}{I_1}\) (flux linkage in winding 2 when only winding 1 carries \(I_1\)).
- **Iron Loss Estimation (Steinmetz / Bertotti Formula):** Post-processed element-by-element from peak flux density \(B_m\):
  $$p_{\text{Fe}} = \underbrace{k_h f B_m^n}_{\text{hysteresis}} + \underbrace{k_e f^2 B_m^2}_{\text{classical eddy}} + \underbrace{k_{ex} f^{1.5} B_m^{1.5}}_{\text{excess (anomalous)}} \quad (\text{W/m}^3\text{ or W/kg})$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="390" y="20" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">2D Single-Phase Transformer FEM Flux Plot &amp; Equivalent Circuit</text><!-- Core frame --><rect x="65" y="48" width="260" height="150" rx="4" fill="rgba(148,163,184,0.22)" stroke="currentColor" stroke-width="1.8"/><rect x="115" y="88" width="160" height="70" rx="2" fill="rgba(15,23,42,0.04)" stroke="currentColor" stroke-width="1.4"/><!-- Windings HV/LV --><rect x="52" y="96" width="14" height="54" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.4"/><rect x="114" y="96" width="14" height="54" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.4"/><rect x="262" y="96" width="14" height="54" fill="rgba(239,68,68,0.35)" stroke="#ef4444" stroke-width="1.4"/><rect x="324" y="96" width="14" height="54" fill="rgba(239,68,68,0.35)" stroke="#ef4444" stroke-width="1.4"/><!-- Main flux lines --><rect x="85" y="64" width="220" height="118" rx="14" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="6,3"/><rect x="97" y="74" width="196" height="98" rx="10" fill="none" stroke="#10b981" stroke-width="1.5" stroke-dasharray="6,3"/><!-- Leakage flux loop --><ellipse cx="136" cy="123" rx="12" ry="30" fill="none" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="3,2"/><text x="195" y="128" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700" font-family="sans-serif">Main Flux Φ<tspan dy="2" font-size="7">m</tspan></text><text x="90" y="216" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="600" font-family="sans-serif">Primary (+J₁ / −J₁)</text><text x="300" y="216" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="600" font-family="sans-serif">Secondary (−J₂ / +J₂)</text><!-- Equivalent Circuit on Right --><text x="580" y="54" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700" font-family="sans-serif">FEM-Extracted Equivalent Circuit</text><line x1="400" y1="95" x2="435" y2="95" stroke="currentColor" stroke-width="1.6"/><rect x="435" y="86" width="38" height="18" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.4"/><text x="454" y="79" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-family="sans-serif">R₁</text><line x1="473" y1="95" x2="495" y2="95" stroke="currentColor" stroke-width="1.6"/><path d="M 495 95 q 6 -12 12 0 q 6 -12 12 0 q 6 -12 12 0" fill="none" stroke="#3b82f6" stroke-width="1.8"/><text x="513" y="79" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-family="sans-serif">jX<tspan dy="2" font-size="7">ℓ1</tspan></text><line x1="531" y1="95" x2="625" y2="95" stroke="currentColor" stroke-width="1.6"/><!-- Shunt branch --><line x1="578" y1="95" x2="578" y2="112" stroke="currentColor" stroke-width="1.5"/><line x1="554" y1="112" x2="602" y2="112" stroke="currentColor" stroke-width="1.5"/><rect x="544" y="122" width="20" height="34" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.4"/><line x1="554" y1="112" x2="554" y2="122" stroke="currentColor" stroke-width="1.4"/><line x1="554" y1="156" x2="554" y2="168" stroke="currentColor" stroke-width="1.4"/><text x="536" y="143" text-anchor="end" fill="#10b981" font-size="9.5" font-family="sans-serif">R<tspan dy="2" font-size="7">c</tspan></text><path d="M 602 122 q 10 6 0 11 q 10 6 0 11 q 10 6 0 11" fill="none" stroke="#f59e0b" stroke-width="1.8"/><line x1="602" y1="112" x2="602" y2="122" stroke="currentColor" stroke-width="1.4"/><line x1="602" y1="155" x2="602" y2="168" stroke="currentColor" stroke-width="1.4"/><text x="620" y="143" fill="#f59e0b" font-size="9.5" font-family="sans-serif">jX<tspan dy="2" font-size="7">m</tspan></text><line x1="554" y1="168" x2="602" y2="168" stroke="currentColor" stroke-width="1.5"/><line x1="578" y1="168" x2="578" y2="180" stroke="currentColor" stroke-width="1.5"/><!-- Secondary series --><path d="M 625 95 q 6 -12 12 0 q 6 -12 12 0 q 6 -12 12 0" fill="none" stroke="#ef4444" stroke-width="1.8"/><text x="643" y="79" text-anchor="middle" fill="#ef4444" font-size="9.5" font-family="sans-serif">jX<tspan dy="2" font-size="7">ℓ2</tspan><tspan dy="-2">′</tspan></text><line x1="661" y1="95" x2="683" y2="95" stroke="currentColor" stroke-width="1.6"/><rect x="683" y="86" width="38" height="18" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.4"/><text x="702" y="79" text-anchor="middle" fill="#ef4444" font-size="9.5" font-family="sans-serif">R<tspan dy="2" font-size="7">2</tspan><tspan dy="-2">′</tspan></text><line x1="721" y1="95" x2="755" y2="95" stroke="currentColor" stroke-width="1.6"/><line x1="400" y1="180" x2="755" y2="180" stroke="currentColor" stroke-width="1.6"/><text x="580" y="206" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">R<tspan dy="2" font-size="7">c</tspan><tspan dy="-2"> from core loss P</tspan><tspan dy="2" font-size="7">Fe</tspan><tspan dy="-2"> | X</tspan><tspan dy="2" font-size="7">m</tspan><tspan dy="-2"> from W</tspan><tspan dy="2" font-size="7">m</tspan><tspan dy="-2"> | X</tspan><tspan dy="2" font-size="7">ℓ</tspan><tspan dy="-2"> from leakage energy</tspan></text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 4.1: 2D core-type transformer FEM domain displaying main core flux and window leakage flux (left) mapped directly to equivalent circuit parameters (right).</figcaption></figure>

#### Worked Example 4.1 — Magnetic Energy, Inductance & Core Loss
**Given:** (a) A 2D air-gap triangle (\(\mu_r = 1\), area \(\Delta = 2 \times 10^{-4}\,\text{m}^2\), stack depth \(L_{\text{st}} = 0.1\,\text{m}\)) has \(|\mathbf{B}| = 0.1118\,\text{T}\) excited by a coil carrying \(I = 10\,\text{A}\). Find stored magnetic energy \(W_m\) and equivalent inductance contribution \(L\). (b) A silicon-steel lamination has \(k_h = 150\,\text{W·s/m}^3\text{·T}^2\), \(k_e = 0.4\,\text{W·s}^2/\text{m}^3\text{·T}^2\) operating at \(f = 50\,\text{Hz}\) and \(B_m = 1.5\,\text{T}\). Compute total specific iron loss (neglect excess loss).

**Step-by-step calculation:**
1. **Magnetic energy:** \(W_m = \frac{|\mathbf{B}|^2}{2\mu_0} (\Delta \cdot L_{\text{st}}) = \frac{0.0125}{2(4\pi\times 10^{-7})} (2\times 10^{-5}) = 0.0995\,\text{J}\).
2. **Inductance:** \(L = \frac{2 W_m}{I^2} = \frac{2(0.0995)}{100} = 1.989\,\text{mH}\).
3. **Iron losses:**
   - Hysteresis: \(p_h = 150 \times 50 \times (1.5)^2 = 16{,}875\,\text{W/m}^3\).
   - Eddy current: \(p_e = 0.4 \times 50^2 \times (1.5)^2 = 2250\,\text{W/m}^3\).
   - Total: \(p_{\text{Fe}} = 16{,}875 + 2250 = 19{,}125\,\text{W/m}^3\).

**Answer:** (a) \(W_m = 0.0995\,\text{J}\), \(L = 1.99\,\text{mH}\); (b) \(p_{\text{Fe}} = 19.13\,\text{kW/m}^3\).

---

### Module 5 Notes — FE Analysis of Rotating Electrical Machines

#### 5.1 Synchronous Generators & 3-Phase Induction Motors via Nonlinear FEA

- **Nonlinear Magnetic Materials (\(B\)–\(H\) Curve):** Iron saturates beyond \(\sim 1.5\text{–}1.8\,\text{T}\), making \(\nu(B^2)\) field-dependent. FEA solves the nonlinear residual iteratively using the **Newton–Raphson method** with the tangent Jacobian matrix until \(\|\Delta \mathbf{A}\| / \|\mathbf{A}\| < 10^{-5}\).
- **Synchronous Generator Characterization:**
  - *No-load OCC:* Vary field current \(I_f\) with \(I_a = 0\); integrate air-gap \(B_r(\theta)\) for fundamental flux \(\Phi_1\) and induced EMF \(E_0 = 4.44 f N_s k_w \Phi_1\).
  - *\(L_d\) and \(L_q\):* Inject DC/AC stator current strictly aligned with the **\(d\)-axis** (pole center) and **\(q\)-axis** (inter-polar axis) to compute \(L_d = \lambda_d / I_d\) and \(L_q = \lambda_q / I_q\) (frozen-permeability method accounts for cross-saturation).
- **3-Phase Induction Motor:** Virtual **no-load test** (very small slip \(s \to 0\)) extracts \(X_m\) and core loss; virtual **blocked-rotor test** (\(s = 1\), time-harmonic eddy-current solver) captures rotor-bar skin effect and yields \(R_2', X_{\ell 1}, X_{\ell 2}'\); under-load transient rotating-mesh FEA captures slot harmonics and torque ripple.
- **Electromagnetic Torque Computation:**
  - **Maxwell Stress Tensor (MST):** Integrates air-gap tangential shear stress around a closed circular contour of radius \(r\) inside the air gap:
    $$T_e = \frac{L_{\text{st}}\, r^2}{\mu_0} \int_0^{2\pi} B_r(\theta)\, B_\theta(\theta)\, d\theta$$
  - **Virtual Work / Co-energy Method:** \(T_e = \frac{\partial W'_m(\theta, I)}{\partial \theta}\big|_{I=\text{const}}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="l04m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker></defs><text x="380" y="20" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Air-Gap Maxwell Stress Contour (Left) &amp; Nonlinear B–H Saturation Curve (Right)</text><!-- Left: Rotating Machine Cross-section --><circle cx="190" cy="122" r="82" fill="rgba(148,163,184,0.18)" stroke="currentColor" stroke-width="2"/><circle cx="190" cy="122" r="56" fill="rgba(15,23,42,0.04)" stroke="currentColor" stroke-width="1.6"/><circle cx="190" cy="122" r="46" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.8"/><!-- MST Integration Contour --><circle cx="190" cy="122" r="51" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,3"/><!-- Br and Btheta vectors --><line x1="226" y1="86" x2="254" y2="58" stroke="#10b981" stroke-width="2.2" marker-end="url(#l04m)"/><text x="260" y="58" fill="#10b981" font-size="10.5" font-weight="700" font-family="sans-serif">B<tspan dy="2" font-size="7">r</tspan></text><line x1="226" y1="86" x2="202" y2="62" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#l04m)"/><text x="187" y="60" fill="#f59e0b" font-size="10.5" font-weight="700" font-family="sans-serif">B<tspan dy="2" font-size="7">θ</tspan></text><text x="190" y="125" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700" font-family="sans-serif">Rotor</text><text x="190" y="218" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="600" font-family="sans-serif">Air-Gap Contour Γ (radius r)</text><!-- Right: B-H Curve --><line x1="420" y1="185" x2="715" y2="185" stroke="currentColor" stroke-width="1.6" marker-end="url(#l04m)"/><line x1="420" y1="185" x2="420" y2="45" stroke="currentColor" stroke-width="1.6" marker-end="url(#l04m)"/><text x="724" y="189" fill="currentColor" font-size="11" font-family="sans-serif">H</text><text x="410" y="50" text-anchor="end" fill="currentColor" font-size="11" font-family="sans-serif">B (T)</text><path d="M 420 185 C 445 120 470 84 515 72 C 570 59 640 55 700 53" fill="none" stroke="#3b82f6" stroke-width="2.6"/><!-- Linear slope --><line x1="420" y1="185" x2="500" y2="52" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><text x="495" y="118" fill="currentColor" font-size="9.5" font-family="sans-serif">Linear Region</text><text x="612" y="75" fill="#ef4444" font-size="10" font-weight="700" font-family="sans-serif">Saturation Knee</text><text x="612" y="90" fill="#ef4444" font-size="9" font-family="sans-serif">(ν increases sharply)</text><text x="565" y="210" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">Solved iteratively via Newton–Raphson in FEM</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 5.1: Air-gap integration contour Γ for Maxwell Stress Tensor torque calculation (left) and nonlinear B–H magnetization curve of electrical steel (right).</figcaption></figure>

#### Worked Example 5.1 — Maxwell Stress Tensor Torque Calculation
**Given:** A rotating machine has stack length \(L_{\text{st}} = 0.2\,\text{m}\) and air-gap contour radius \(r = 0.1\,\text{m}\). From an FEA post-process, the spatial average product of air-gap radial and tangential flux densities is \(\langle B_r B_\theta \rangle = 0.002\,\text{T}^2\). Compute the electromagnetic torque \(T_e\).

**Step-by-step calculation:**
$$T_e = \frac{L_{\text{st}}\, r^2}{\mu_0} \int_0^{2\pi} B_r B_\theta\, d\theta = \frac{0.2 \times (0.1)^2}{4\pi \times 10^{-7}} \times (2\pi \times 0.002) = \frac{0.002}{2 \times 10^{-7}} \times 0.002 = 20.0\,\text{N·m}$$

**Answer:** \(T_e = 20.0\,\text{N·m}\).

---

### Practice Problems (with Final Answers)

1. Write the 2D magnetostatic vector-potential PDE and express \(B_x, B_y\) in terms of \(A_z\).
   - **Answer:** \(-\nabla\cdot(\nu\nabla A_z) = J_z\); \(B_x = \partial A_z/\partial y\), \(B_y = -\partial A_z/\partial x\).
2. For a 1D linear finite element of length \(h = 0.25\,\text{m}\), write the stiffness matrix \(\mathbf{K}^e\) for \(-u'' = f\).
   - **Answer:** \(\begin{bmatrix} 4 & -4 \\ -4 & 4 \end{bmatrix}\).
3. How many poles need to be meshed in an 8-pole symmetrical synchronous machine using anti-periodic boundary conditions?
   - **Answer:** 1 pole (\(45^\circ\) mechanical sector, \(8\times\) mesh reduction).
4. A transformer winding links \(0.04\,\text{Wb}\) when carrying \(5\,\text{A}\) (linear core). Find its self-inductance and stored magnetic energy.
   - **Answer:** \(L = 8\,\text{mH}\), \(W_m = 0.10\,\text{J}\).
5. Why is the tangent Jacobian updated iteratively during saturated rotating-machine FEA?
   - **Answer:** Because iron reluctivity \(\nu(B^2)\) depends nonlinearly on the unknown potential \(A_z\); Newton–Raphson achieves quadratic convergence.
