---
title: "EN 010 301A — Engineering Mathematics II"
linkTitle: "Engineering Mathematics II"
weight: 10
description: "MGU B.Tech EE (2010 Scheme) · Semester 3 · EN 010 301A — Engineering Mathematics II (4 credits)."
tags: ["B.Tech EE", "Semester 3", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EN 010 301A`
- **Semester:** Semester 3
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hour tutorial per week
- **Note:** Common to all branches except CS & IT
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (p. 2)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To apply standard methods and basic numerical techniques for solving problems and to know the importance of learning theories in Mathematics.

---

### Module 1 — Vector differential calculus ( 12 hours)

*Syllabus Coverage:* Scalar and vector fields – gradient – physical meaning – directional derivative – divergence and curl – physical meaning – scalar potential conservative field – identities – simple problems.

#### 1.1 Scalar and Vector Fields & the Del Operator

A **scalar field** assigns a single real number \(\phi(x,y,z)\) to every point in a region \(\Omega \subset \mathbb{R}^3\) (e.g., electric potential \(V\), temperature \(T\)). A **vector field** assigns a vector
$$\mathbf{F}(x,y,z) = F_1(x,y,z)\,\mathbf{i} + F_2(x,y,z)\,\mathbf{j} + F_3(x,y,z)\,\mathbf{k}$$
to every point (e.g., electric field \(\mathbf{E}\), magnetic flux density \(\mathbf{B}\), fluid velocity \(\mathbf{v}\)).

The vector differential operator **del (nabla)** is defined in Cartesian coordinates as:
$$\nabla = \mathbf{i}\frac{\partial}{\partial x} + \mathbf{j}\frac{\partial}{\partial y} + \mathbf{k}\frac{\partial}{\partial z}$$

#### 1.2 Gradient, Level Surfaces, and Directional Derivative

For a differentiable scalar field \(\phi(x,y,z)\), its **gradient** is the vector field:
$$\nabla\phi = \operatorname{grad}\phi = \frac{\partial\phi}{\partial x}\mathbf{i} + \frac{\partial\phi}{\partial y}\mathbf{j} + \frac{\partial\phi}{\partial z}\mathbf{k}$$

**Physical & Geometric Meaning:**
- Let a level surface be \(\phi(x,y,z) = c\). For an infinitesimal displacement \(d\mathbf{r} = dx\,\mathbf{i} + dy\,\mathbf{j} + dz\,\mathbf{k}\) tangent to the surface, \(d\phi = \nabla\phi \cdot d\mathbf{r} = 0\). Hence \(\nabla\phi\) is always **normal to the level surface** \(\phi = c\).
- The **directional derivative** of \(\phi\) in the direction of a unit vector \(\hat{\mathbf{u}} = \frac{\mathbf{a}}{\|\mathbf{a}\|}\) is:
$$D_{\hat{\mathbf{u}}}\phi = \nabla\phi \cdot \hat{\mathbf{u}} = \|\nabla\phi\|\cos\theta$$
- Thus \(D_{\hat{\mathbf{u}}}\phi\) is maximized when \(\theta = 0\), i.e., \(\nabla\phi\) points in the **direction of greatest rate of increase** of \(\phi\), and its magnitude \(\|\nabla\phi\|\) equals that maximum rate of increase.
- In electrostatics, \(\mathbf{E} = -\nabla V\): the electric field points along the steepest *decrease* of potential, perpendicular to equipotential surfaces.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 280" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m1arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#3b82f6"/></marker><marker id="m1arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#ef4444"/></marker><marker id="m1arrN" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs><line x1="60" y1="240" x2="360" y2="240" stroke="currentColor" stroke-width="1.3" marker-end="url(#m1arrN)"/><line x1="80" y1="255" x2="80" y2="25" stroke="currentColor" stroke-width="1.3" marker-end="url(#m1arrN)"/><text x="366" y="244" font-size="13" fill="currentColor">x</text><text x="72" y="20" font-size="13" fill="currentColor">y</text><ellipse cx="205" cy="135" rx="45" ry="30" fill="none" stroke="#10b981" stroke-width="1.5"/><ellipse cx="205" cy="135" rx="85" ry="56" fill="none" stroke="#10b981" stroke-width="1.5" stroke-dasharray="5,3"/><ellipse cx="205" cy="135" rx="125" ry="82" fill="none" stroke="#10b981" stroke-width="1.5"/><text x="200" y="139" font-size="11" fill="#10b981" font-weight="600">φ = 1</text><text x="242" y="96" font-size="11" fill="#10b981">φ = 2</text><text x="292" y="68" font-size="11" fill="#10b981">φ = 3</text><circle cx="265" cy="96" r="4" fill="#ef4444"/><line x1="265" y1="96" x2="310" y2="62" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#m1arrB)"/><text x="313" y="59" font-size="12" fill="#3b82f6" font-weight="700">∇φ (normal)</text><line x1="265" y1="96" x2="318" y2="128" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4,2" marker-end="url(#m1arrR)"/><text x="322" y="132" font-size="11" fill="#ef4444">û</text><path d="M 284 82 A 23 23 0 0 1 285 108" fill="none" stroke="#f59e0b" stroke-width="1.5"/><text x="290" y="100" font-size="11" fill="#f59e0b">θ</text><line x1="230" y1="74" x2="300" y2="118" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3" opacity="0.6"/><text x="155" y="108" font-size="10.5" fill="currentColor" opacity="0.75">tangent to level curve</text><rect x="395" y="42" width="225" height="190" rx="8" fill="rgba(59,130,246,0.06)" stroke="rgba(148,163,184,0.4)"/><text x="410" y="68" font-size="13" fill="currentColor" font-weight="700">Key Properties at Point P</text><text x="410" y="96" font-size="11.5" fill="#10b981">• Level curves: φ(x,y) = c</text><text x="410" y="120" font-size="11.5" fill="#3b82f6">• ∇φ ⊥ level surface (max climb)</text><text x="410" y="144" font-size="11.5" fill="#ef4444">• D_û φ = ∇φ · û = |∇φ| cos θ</text><text x="410" y="168" font-size="11.5" fill="#f59e0b">• Max rate of change = |∇φ|</text><text x="410" y="192" font-size="11.5" fill="currentColor">• Unit normal: n̂ = ∇φ / |∇φ|</text><text x="410" y="216" font-size="11.5" fill="currentColor">• Tangential dφ = ∇φ · dr = 0</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 1.1: Level curves φ(x,y) = c, gradient vector ∇φ normal to the level curve, and directional derivative projection along unit vector û.</figcaption></figure>

#### 1.3 Divergence and Curl

For a continuously differentiable vector field \(\mathbf{F} = F_1\mathbf{i} + F_2\mathbf{j} + F_3\mathbf{k}\):

- **Divergence** (a scalar field):
$$\nabla \cdot \mathbf{F} = \operatorname{div}\mathbf{F} = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z}$$
  **Physical meaning:** Flux per unit volume leaving an infinitesimal closed surface enclosing a point:
  $$\nabla \cdot \mathbf{F} = \lim_{\Delta V \to 0} \frac{1}{\Delta V}\iint_{\Delta S} \mathbf{F}\cdot d\mathbf{S}$$
  - \(\nabla\cdot\mathbf{F} > 0\): **source** (net outflow, e.g., positive charge density in \(\nabla\cdot\mathbf{D}=\rho_v\)).
  - \(\nabla\cdot\mathbf{F} < 0\): **sink** (net inflow).
  - \(\nabla\cdot\mathbf{F} = 0\): **solenoidal** (divergence-free / incompressible, e.g., \(\nabla\cdot\mathbf{B}=0\)).

- **Curl** (a vector field):
$$\nabla \times \mathbf{F} = \operatorname{curl}\mathbf{F} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ F_1 & F_2 & F_3 \end{vmatrix} = \left(\frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z}\right)\mathbf{i} + \left(\frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x}\right)\mathbf{j} + \left(\frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y}\right)\mathbf{k}$$
  **Physical meaning:** Local circulation (rotational tendency) per unit area around a point:
  $$(\nabla \times \mathbf{F})\cdot \hat{\mathbf{n}} = \lim_{\Delta A \to 0} \frac{1}{\Delta A}\oint_{\Delta C} \mathbf{F}\cdot d\mathbf{r}$$
  - \(\nabla \times \mathbf{F} = \mathbf{0}\): **irrotational** (or **conservative** on a simply connected domain).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 660 200" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m1vB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#3b82f6"/></marker><marker id="m1vR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#ef4444"/></marker><marker id="m1vG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#10b981"/></marker><marker id="m1vP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#8b5cf6"/></marker></defs><rect x="15" y="15" width="145" height="170" rx="8" fill="rgba(59,130,246,0.05)" stroke="rgba(148,163,184,0.35)"/><circle cx="87" cy="95" r="5" fill="#3b82f6"/><line x1="87" y1="85" x2="87" y2="42" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#m1vB)"/><line x1="87" y1="105" x2="87" y2="148" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#m1vB)"/><line x1="77" y1="95" x2="34" y2="95" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#m1vB)"/><line x1="97" y1="95" x2="140" y2="95" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#m1vB)"/><line x1="80" y1="88" x2="48" y2="56" stroke="#3b82f6" stroke-width="1.5" marker-end="url(#m1vB)"/><line x1="94" y1="88" x2="126" y2="56" stroke="#3b82f6" stroke-width="1.5" marker-end="url(#m1vB)"/><line x1="80" y1="102" x2="48" y2="134" stroke="#3b82f6" stroke-width="1.5" marker-end="url(#m1vB)"/><line x1="94" y1="102" x2="126" y2="134" stroke="#3b82f6" stroke-width="1.5" marker-end="url(#m1vB)"/><text x="87" y="170" text-anchor="middle" font-size="11.5" font-weight="600" fill="#3b82f6">∇·F &gt; 0 (Source)</text><rect x="176" y="15" width="145" height="170" rx="8" fill="rgba(239,68,68,0.05)" stroke="rgba(148,163,184,0.35)"/><circle cx="248" cy="95" r="5" fill="#ef4444"/><line x1="248" y1="40" x2="248" y2="83" stroke="#ef4444" stroke-width="1.8" marker-end="url(#m1vR)"/><line x1="248" y1="150" x2="248" y2="107" stroke="#ef4444" stroke-width="1.8" marker-end="url(#m1vR)"/><line x1="193" y1="95" x2="236" y2="95" stroke="#ef4444" stroke-width="1.8" marker-end="url(#m1vR)"/><line x1="303" y1="95" x2="260" y2="95" stroke="#ef4444" stroke-width="1.8" marker-end="url(#m1vR)"/><line x1="210" y1="57" x2="240" y2="87" stroke="#ef4444" stroke-width="1.5" marker-end="url(#m1vR)"/><line x1="286" y1="57" x2="256" y2="87" stroke="#ef4444" stroke-width="1.5" marker-end="url(#m1vR)"/><line x1="210" y1="133" x2="240" y2="103" stroke="#ef4444" stroke-width="1.5" marker-end="url(#m1vR)"/><line x1="286" y1="133" x2="256" y2="103" stroke="#ef4444" stroke-width="1.5" marker-end="url(#m1vR)"/><text x="248" y="170" text-anchor="middle" font-size="11.5" font-weight="600" fill="#ef4444">∇·F &lt; 0 (Sink)</text><rect x="337" y="15" width="145" height="170" rx="8" fill="rgba(16,185,129,0.05)" stroke="rgba(148,163,184,0.35)"/><line x1="360" y1="60" x2="455" y2="60" stroke="#10b981" stroke-width="1.8" marker-end="url(#m1vG)"/><line x1="360" y1="84" x2="455" y2="84" stroke="#10b981" stroke-width="1.8" marker-end="url(#m1vG)"/><line x1="360" y1="108" x2="455" y2="108" stroke="#10b981" stroke-width="1.8" marker-end="url(#m1vG)"/><line x1="360" y1="132" x2="455" y2="132" stroke="#10b981" stroke-width="1.8" marker-end="url(#m1vG)"/><text x="409" y="170" text-anchor="middle" font-size="11.5" font-weight="600" fill="#10b981">∇·F = 0, ∇×F = 0</text><rect x="498" y="15" width="145" height="170" rx="8" fill="rgba(139,92,246,0.05)" stroke="rgba(148,163,184,0.35)"/><path d="M 598 95 A 28 28 0 1 0 570 123" fill="none" stroke="#8b5cf6" stroke-width="2" marker-end="url(#m1vP)"/><path d="M 615 95 A 45 45 0 1 0 570 140" fill="none" stroke="#8b5cf6" stroke-width="1.8" marker-end="url(#m1vP)"/><circle cx="570" cy="95" r="3.5" fill="#8b5cf6"/><text x="570" y="170" text-anchor="middle" font-size="11.5" font-weight="600" fill="#8b5cf6">∇×F ≠ 0 (Vortex)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 1.2: Physical interpretation of divergence (positive source, negative sink), uniform solenoidal-irrotational field, and nonzero curl (local rotation).</figcaption></figure>

#### 1.4 Scalar Potential, Conservative Fields & Vector Identities

A vector field \(\mathbf{F}\) is **conservative** if there exists a scalar potential \(\phi(x,y,z)\) such that \(\mathbf{F} = \nabla\phi\). On a simply connected region, the following are equivalent:
1. \(\nabla \times \mathbf{F} = \mathbf{0}\) (irrotational).
2. \(\mathbf{F} = \nabla\phi\) for some scalar potential \(\phi\).
3. \(\oint_C \mathbf{F}\cdot d\mathbf{r} = 0\) for every closed loop \(C\).

**Essential Vector Identities** (assuming \(C^2\) smoothness):

| Identity | Expression |
|---|---|
| Curl of gradient | \(\nabla \times (\nabla\phi) = \mathbf{0}\) |
| Divergence of curl | \(\nabla \cdot (\nabla \times \mathbf{F}) = 0\) |
| Product rule (grad) | \(\nabla(\phi\psi) = \phi\nabla\psi + \psi\nabla\phi\) |
| Product rule (div) | \(\nabla\cdot(\phi\mathbf{F}) = (\nabla\phi)\cdot\mathbf{F} + \phi(\nabla\cdot\mathbf{F})\) |
| Product rule (curl) | \(\nabla\times(\phi\mathbf{F}) = (\nabla\phi)\times\mathbf{F} + \phi(\nabla\times\mathbf{F})\) |
| Div of cross product | \(\nabla\cdot(\mathbf{F}\times\mathbf{G}) = \mathbf{G}\cdot(\nabla\times\mathbf{F}) - \mathbf{F}\cdot(\nabla\times\mathbf{G})\) |
| Curl of curl | \(\nabla\times(\nabla\times\mathbf{F}) = \nabla(\nabla\cdot\mathbf{F}) - \nabla^2\mathbf{F}\) |
| Radial field \(\mathbf{r}=x\mathbf{i}+y\mathbf{j}+z\mathbf{k}\), \(r=\|\mathbf{r}\|\) | \(\nabla r = \frac{\mathbf{r}}{r},\; \nabla(r^n) = nr^{n-2}\mathbf{r},\; \nabla\cdot\mathbf{r}=3,\; \nabla\times\mathbf{r}=\mathbf{0}\) |

#### Worked Examples — Module 1

**Example 1.1:** Find the directional derivative of \(\phi(x,y,z) = x^2 yz + 4xz^2\) at the point \(P(1,-2,-1)\) in the direction of \(\mathbf{a} = 2\mathbf{i} - \mathbf{j} - 2\mathbf{k}\).

- **Given:** \(\phi = x^2yz + 4xz^2\), \(P(1,-2,-1)\), \(\mathbf{a} = 2\mathbf{i} - \mathbf{j} - 2\mathbf{k}\).
- **Formula:** \(D_{\hat{\mathbf{u}}}\phi = \nabla\phi \cdot \hat{\mathbf{u}}\), where \(\hat{\mathbf{u}} = \frac{\mathbf{a}}{\|\mathbf{a}\|}\).
- **Step-by-step:**
  1. \(\nabla\phi = (2xyz + 4z^2)\mathbf{i} + (x^2z)\mathbf{j} + (x^2y + 8xz)\mathbf{k}\).
  2. Evaluate at \(P(1,-2,-1)\):
     - \(2(1)(-2)(-1) + 4(-1)^2 = 4 + 4 = 8\)
     - \((1)^2(-1) = -1\)
     - \((1)^2(-2) + 8(1)(-1) = -2 - 8 = -10\)
     So \(\nabla\phi|_P = 8\mathbf{i} - \mathbf{j} - 10\mathbf{k}\).
  3. Unit vector: \(\|\mathbf{a}\| = \sqrt{2^2 + (-1)^2 + (-2)^2} = \sqrt{9} = 3\), so \(\hat{\mathbf{u}} = \frac{1}{3}(2\mathbf{i} - \mathbf{j} - 2\mathbf{k})\).
  4. Dot product: \(D_{\hat{\mathbf{u}}}\phi = \frac{1}{3}\big(8(2) + (-1)(-1) + (-10)(-2)\big) = \frac{16 + 1 + 20}{3} = \frac{37}{3}\).
- **Answer:** \(\dfrac{37}{3} \approx 12.33\) (since it is positive, \(\phi\) is increasing along \(\mathbf{a}\)).

**Example 1.2:** Show that \(\mathbf{F} = (y^2\cos x + z^3)\mathbf{i} + (2y\sin x - 4)\mathbf{j} + (3xz^2 + 2)\mathbf{k}\) is conservative and find its scalar potential \(\phi\) such that \(\mathbf{F} = \nabla\phi\).

- **Given:** \(F_1 = y^2\cos x + z^3\), \(F_2 = 2y\sin x - 4\), \(F_3 = 3xz^2 + 2\).
- **Formula:** Check \(\nabla\times\mathbf{F} = \mathbf{0}\), then integrate \(\partial\phi/\partial x = F_1\), \(\partial\phi/\partial y = F_2\), \(\partial\phi/\partial z = F_3\).
- **Step-by-step:**
  1. Curl components:
     - \(\frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z} = 0 - 0 = 0\)
     - \(\frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x} = 3z^2 - 3z^2 = 0\)
     - \(\frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} = 2y\cos x - 2y\cos x = 0\)
     Thus \(\nabla\times\mathbf{F} = \mathbf{0}\), so \(\mathbf{F}\) is irrotational on \(\mathbb{R}^3\) (simply connected), hence conservative.
  2. Integrate \(F_1\) w.r.t. \(x\): \(\phi = y^2\sin x + xz^3 + g(y,z)\).
  3. Differentiate w.r.t. \(y\): \(\phi_y = 2y\sin x + g_y(y,z) = 2y\sin x - 4 \implies g_y = -4 \implies g(y,z) = -4y + h(z)\).
  4. Differentiate w.r.t. \(z\): \(\phi_z = 3xz^2 + h'(z) = 3xz^2 + 2 \implies h'(z) = 2 \implies h(z) = 2z + C\).
- **Answer:** \(\phi(x,y,z) = y^2\sin x + xz^3 - 4y + 2z + C\).

---

### Module 2 — Vector integral calculus ( 12 hours)

*Syllabus Coverage:* Line integral – work done by a force along a path – surface and volume integral – application of Green's theorem, Stokes' theorem and Gauss divergence theorem.

#### 2.1 Line, Surface, and Volume Integrals

- **Line Integral & Work Done:** Along a smooth curve \(C\) parameterized by \(\mathbf{r}(t)\), \(a \le t \le b\):
  $$W = \int_C \mathbf{F}\cdot d\mathbf{r} = \int_C (F_1\,dx + F_2\,dy + F_3\,dz) = \int_a^b \mathbf{F}(\mathbf{r}(t))\cdot \mathbf{r}'(t)\,dt$$
  If \(\mathbf{F} = \nabla\phi\) is conservative, then \(\int_A^B \mathbf{F}\cdot d\mathbf{r} = \phi(B) - \phi(A)\) (Fundamental Theorem of Line Integrals).

- **Surface Integral (Flux):** Over an oriented surface \(S\) with unit normal \(\hat{\mathbf{n}}\):
  $$\iint_S \mathbf{F}\cdot d\mathbf{S} = \iint_S (\mathbf{F}\cdot\hat{\mathbf{n}})\,dS = \iint_R (\mathbf{F}\cdot\mathbf{n})\,\frac{dx\,dy}{|\mathbf{n}\cdot\mathbf{k}|}$$
  (projected onto the \(xy\)-plane, provided \(\mathbf{n}\cdot\mathbf{k}\ne 0\); similarly for \(yz\)- or \(zx\)-projections).

- **Volume Integral:** Over a solid region \(V\):
  $$\iiint_V \phi\,dV = \iiint_V \phi(x,y,z)\,dx\,dy\,dz$$

#### 2.2 The Three Fundamental Integral Theorems

| Theorem | Relation | Domain / Orientation |
|---|---|---|
| **Green's Theorem** (plane) | \(\displaystyle\oint_C (M\,dx + N\,dy) = \iint_R \left(\frac{\partial N}{\partial x} - \frac{\partial M}{\partial y}\right)dx\,dy\) | \(C\) is positively oriented (CCW) simple closed boundary of region \(R\) |
| **Stokes' Theorem** (3D surface) | \(\displaystyle\oint_C \mathbf{F}\cdot d\mathbf{r} = \iint_S (\nabla\times\mathbf{F})\cdot \hat{\mathbf{n}}\,dS\) | Right-hand rule links CCW boundary \(C\) to surface normal \(\hat{\mathbf{n}}\) |
| **Gauss Divergence Theorem** (3D volume) | \(\displaystyle\iint_S \mathbf{F}\cdot \hat{\mathbf{n}}\,dS = \iiint_V (\nabla\cdot\mathbf{F})\,dV\) | \(S\) is closed boundary surface of solid \(V\), \(\hat{\mathbf{n}}\) outward normal |

Notice that Green's theorem is simply the 2D special case of Stokes' theorem with \(\mathbf{F} = M\mathbf{i} + N\mathbf{j}\) and \(\hat{\mathbf{n}} = \mathbf{k}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 660 210" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m2aG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#10b981"/></marker><marker id="m2aB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#3b82f6"/></marker><marker id="m2aR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#ef4444"/></marker></defs><rect x="14" y="16" width="200" height="178" rx="8" fill="rgba(16,185,129,0.05)" stroke="rgba(148,163,184,0.35)"/><text x="114" y="38" text-anchor="middle" font-size="12.5" font-weight="700" fill="#10b981">Green's Theorem (2D)</text><path d="M 55 110 C 55 68, 175 62, 172 110 C 170 152, 58 152, 55 110 Z" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="2"/><path d="M 110 69 L 122 68" stroke="#10b981" stroke-width="2.2" marker-end="url(#m2aG)"/><text x="114" y="112" text-anchor="middle" font-size="12" fill="currentColor" font-weight="600">Region R</text><text x="178" y="96" font-size="11" fill="#10b981">C (CCW)</text><text x="114" y="176" text-anchor="middle" font-size="11" fill="currentColor">∮ Mdx+Ndy = ∬ (Nₓ−Mᵧ) dA</text><rect x="230" y="16" width="200" height="178" rx="8" fill="rgba(59,130,246,0.05)" stroke="rgba(148,163,184,0.35)"/><text x="330" y="38" text-anchor="middle" font-size="12.5" font-weight="700" fill="#3b82f6">Stokes' Theorem (Surface)</text><path d="M 265 125 Q 330 48 395 125" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.5"/><ellipse cx="330" cy="125" rx="65" ry="18" fill="rgba(59,130,246,0.09)" stroke="#3b82f6" stroke-width="2"/><path d="M 325 143 L 340 142.5" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#m2aB)"/><line x1="330" y1="87" x2="330" y2="54" stroke="#ef4444" stroke-width="2" marker-end="url(#m2aR)"/><text x="338" y="61" font-size="11.5" font-weight="700" fill="#ef4444">n̂</text><text x="330" y="114" text-anchor="middle" font-size="11.5" fill="currentColor">Surface S</text><text x="398" y="130" font-size="11" fill="#3b82f6">C</text><text x="330" y="176" text-anchor="middle" font-size="11" fill="currentColor">∮ F·dr = ∬ (∇×F)·n̂ dS</text><rect x="446" y="16" width="200" height="178" rx="8" fill="rgba(239,68,68,0.05)" stroke="rgba(148,163,184,0.35)"/><text x="546" y="38" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ef4444">Gauss Divergence (Volume)</text><circle cx="546" cy="108" r="42" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="2"/><ellipse cx="546" cy="108" rx="42" ry="12" fill="none" stroke="#ef4444" stroke-width="1" stroke-dasharray="4,3"/><line x1="585" y1="90" x2="609" y2="78" stroke="#ef4444" stroke-width="1.8" marker-end="url(#m2aR)"/><line x1="507" y1="90" x2="483" y2="78" stroke="#ef4444" stroke-width="1.8" marker-end="url(#m2aR)"/><line x1="546" y1="66" x2="546" y2="48" stroke="#ef4444" stroke-width="1.8" marker-end="url(#m2aR)"/><text x="613" y="80" font-size="11" fill="#ef4444">n̂</text><text x="546" y="112" text-anchor="middle" font-size="11.5" fill="currentColor" font-weight="600">Volume V</text><text x="546" y="176" text-anchor="middle" font-size="11" fill="currentColor">∬ F·n̂ dS = ∭ (∇·F) dV</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 2.1: Geometric orientation of Green's, Stokes', and Gauss's Divergence theorems linking boundary integrals to interior derivatives.</figcaption></figure>

#### Worked Examples — Module 2

**Example 2.1 (Green's Theorem):** Evaluate \(\oint_C \big[(3x^2 - 8y^2)\,dx + (4y - 6xy)\,dy\big]\) where \(C\) is the boundary of the region bounded by \(y = \sqrt{x}\) and \(y = x^2\) (traversed counterclockwise).

- **Given:** \(M = 3x^2 - 8y^2\), \(N = 4y - 6xy\); intersection of \(y = \sqrt{x}\) and \(y = x^2\) gives \(x = 0\) and \(x = 1\).
- **Formula:** \(\oint_C (M\,dx + N\,dy) = \iint_R \left(\frac{\partial N}{\partial x} - \frac{\partial M}{\partial y}\right)dy\,dx\).
- **Step-by-step:**
  1. \(\frac{\partial N}{\partial x} = -6y\), \(\frac{\partial M}{\partial y} = -16y\), so \(\frac{\partial N}{\partial x} - \frac{\partial M}{\partial y} = -6y - (-16y) = 10y\).
  2. Integrate over \(0 \le x \le 1\), \(x^2 \le y \le \sqrt{x}\):
     $$\int_0^1 \left[\int_{x^2}^{\sqrt{x}} 10y\,dy\right] dx = \int_0^1 \left[5y^2\right]_{x^2}^{\sqrt{x}} dx = 5\int_0^1 (x - x^4)\,dx = 5\left[\frac{x^2}{2} - \frac{x^5}{5}\right]_0^1$$
  3. Evaluate: \(5\left(\frac{1}{2} - \frac{1}{5}\right) = 5\cdot\frac{3}{10} = \frac{3}{2}\).
- **Answer:** \(\dfrac{3}{2} = 1.5\).

**Example 2.2 (Gauss Divergence Theorem):** Find the outward flux \(\iint_S \mathbf{F}\cdot \hat{\mathbf{n}}\,dS\) of \(\mathbf{F} = 4xz\,\mathbf{i} - y^2\mathbf{j} + yz\,\mathbf{k}\) over the cube \(0 \le x,y,z \le 1\).

- **Given:** Unit cube \(V = [0,1]^3\), \(\mathbf{F} = (4xz, -y^2, yz)\).
- **Formula:** \(\iint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,dS = \iiint_V (\nabla\cdot\mathbf{F})\,dV\).
- **Step-by-step:**
  1. \(\nabla\cdot\mathbf{F} = \frac{\partial(4xz)}{\partial x} + \frac{\partial(-y^2)}{\partial y} + \frac{\partial(yz)}{\partial z} = 4z - 2y + y = 4z - y\).
  2. Triple integral:
     $$\int_0^1\int_0^1\int_0^1 (4z - y)\,dx\,dy\,dz = \int_0^1\int_0^1 (4z - y)\,dy\,dz = \int_0^1 \left(4z - \frac{1}{2}\right)dz = \left[2z^2 - \frac{z}{2}\right]_0^1 = 2 - \frac{1}{2} = \frac{3}{2}$$
- **Answer:** \(\dfrac{3}{2} = 1.5\) flux units.

---

### Module 3 — Finite differences ( 12 hours)

*Syllabus Coverage:* Finite difference operators – interpolation using Newton's forward and backward formula – problems using Stirling's formula, Lagrange's formula and Newton's divided difference formula.

#### 3.1 Finite Difference Operators

For equally spaced data \(x_k = x_0 + kh\) with step size \(h\) and \(y_k = f(x_k)\):

| Operator | Symbol | Definition | Relation to \(E\) / \(D\) |
|---|---|---|---|
| Forward difference | \(\Delta\) | \(\Delta y_k = y_{k+1} - y_k\) | \(\Delta = E - 1 = e^{hD} - 1\) |
| Backward difference | \(\nabla\) | \(\nabla y_k = y_k - y_{k-1}\) | \(\nabla = 1 - E^{-1} = 1 - e^{-hD}\) |
| Shift operator | \(E\) | \(E y_k = y_{k+1}\) | \(E = e^{hD}\) |
| Central difference | \(\delta\) | \(\delta y_k = y_{k+1/2} - y_{k-1/2}\) | \(\delta = E^{1/2} - E^{-1/2}\) |
| Averaging operator | \(\mu\) | \(\mu y_k = \frac{1}{2}(y_{k+1/2} + y_{k-1/2})\) | \(\mu = \frac{1}{2}(E^{1/2} + E^{-1/2})\) |

Useful identities: \(1 + \Delta = E\), \((1+\Delta)(1-\nabla) = 1\), \(\mu^2 = 1 + \frac{\delta^2}{4}\), and \(\Delta y_k = \nabla y_{k+1} = \delta y_{k+1/2}\).

#### 3.2 Interpolation Formulas

1. **Newton's Forward Interpolation** (best near the *beginning* of an equally spaced table, \(u = \frac{x - x_0}{h}\)):
   $$y(x) = y_0 + u\Delta y_0 + \frac{u(u-1)}{2!}\Delta^2 y_0 + \frac{u(u-1)(u-2)}{3!}\Delta^3 y_0 + \cdots$$

2. **Newton's Backward Interpolation** (best near the *end* of an equally spaced table, \(v = \frac{x - x_n}{h}\)):
   $$y(x) = y_n + v\nabla y_n + \frac{v(v+1)}{2!}\nabla^2 y_n + \frac{v(v+1)(v+2)}{3!}\nabla^3 y_n + \cdots$$

3. **Stirling's Central Difference Formula** (best near the *middle*, \(u = \frac{x - x_0}{h}\), \(-0.25 \le u \le 0.25\)):
   $$y(x) = y_0 + u\left(\frac{\Delta y_0 + \Delta y_{-1}}{2}\right) + \frac{u^2}{2!}\Delta^2 y_{-1} + \frac{u(u^2-1)}{3!}\left(\frac{\Delta^3 y_{-1} + \Delta^3 y_{-2}}{2}\right) + \frac{u^2(u^2-1)}{4!}\Delta^4 y_{-2} + \cdots$$

4. **Lagrange's Interpolation** (for *unequally* spaced nodes \(x_0, x_1, \dots, x_n\)):
   $$y(x) = \sum_{i=0}^{n} y_i \prod_{\substack{j=0\\ j\ne i}}^{n} \frac{x - x_j}{x_i - x_j}$$

5. **Newton's Divided Difference Formula** (unequally spaced; computationally easier to extend with new points):
   $$f[x_0,x_1] = \frac{y_1-y_0}{x_1-x_0},\qquad f[x_0,x_1,x_2] = \frac{f[x_1,x_2]-f[x_0,x_1]}{x_2-x_0}$$
   $$y(x) = y_0 + (x-x_0)f[x_0,x_1] + (x-x_0)(x-x_1)f[x_0,x_1,x_2] + \cdots$$

#### Worked Examples — Module 3

**Example 3.1 (Newton's Forward Interpolation):** Given \(x = \{0, 1, 2, 3\}\) and \(y = \{1, 2, 1, 10\}\), find \(y(0.5)\).

- **Given:** \(h = 1\), \(x_0 = 0\), \(x = 0.5 \implies u = \frac{0.5 - 0}{1} = 0.5\).
- **Difference table:**
  - \(y\): \(1,\; 2,\; 1,\; 10\)
  - \(\Delta y\): \(1,\; -1,\; 9\)
  - \(\Delta^2 y\): \(-2,\; 10\)
  - \(\Delta^3 y\): \(12\)
  Leading differences: \(y_0 = 1,\; \Delta y_0 = 1,\; \Delta^2 y_0 = -2,\; \Delta^3 y_0 = 12\).
- **Step-by-step:**
  $$y(0.5) = 1 + (0.5)(1) + \frac{(0.5)(-0.5)}{2}(-2) + \frac{(0.5)(-0.5)(-1.5)}{6}(12)$$
  $$= 1 + 0.5 + 0.25 + 0.75 = 2.5$$
- **Answer:** \(y(0.5) = 2.5\) (exact cubic polynomial is \(y = 2x^3 - 7x^2 + 6x + 1\), and \(y(0.5) = 0.25 - 1.75 + 3 + 1 = 2.5\)).

**Example 3.2 (Lagrange's Interpolation):** Given points \((0, 1),\; (1, 3),\; (3, 13)\), find \(y(2)\).

- **Given:** \((x_0,y_0)=(0,1),\; (x_1,y_1)=(1,3),\; (x_2,y_2)=(3,13)\), evaluate at \(x = 2\).
- **Formula:** \(y(x) = y_0 L_0(x) + y_1 L_1(x) + y_2 L_2(x)\).
- **Step-by-step:**
  - \(L_0(2) = \frac{(2-1)(2-3)}{(0-1)(0-3)} = \frac{-1}{3} = -\frac{1}{3}\)
  - \(L_1(2) = \frac{(2-0)(2-3)}{(1-0)(1-3)} = \frac{-2}{-2} = 1\)
  - \(L_2(2) = \frac{(2-0)(2-1)}{(3-0)(3-1)} = \frac{2}{6} = \frac{1}{3}\)
  - \(y(2) = 1\left(-\frac{1}{3}\right) + 3(1) + 13\left(\frac{1}{3}\right) = \frac{-1 + 9 + 13}{3} = \frac{21}{3} = 7\).
- **Answer:** \(y(2) = 7\).

---

### Module 4 — Difference Calculus ( 12 hours)

*Syllabus Coverage:* Numerical differentiation using Newton's forward and backward formula – Numerical integration – Newton-Cotes formula – Trapezoidal rule – Simpson's 1/3rd and 3/8th rule – Difference equations – solution of difference equation.

#### 4.1 Numerical Differentiation

Differentiating Newton's forward formula with respect to \(u\) (\(\frac{dy}{dx} = \frac{1}{h}\frac{dy}{du}\)):
$$\left.\frac{dy}{dx}\right|_{x=x_0} = \frac{1}{h}\left(\Delta y_0 - \frac{1}{2}\Delta^2 y_0 + \frac{1}{3}\Delta^3 y_0 - \frac{1}{4}\Delta^4 y_0 + \cdots\right)$$
$$\left.\frac{d^2y}{dx^2}\right|_{x=x_0} = \frac{1}{h^2}\left(\Delta^2 y_0 - \Delta^3 y_0 + \frac{11}{12}\Delta^4 y_0 - \cdots\right)$$

Similarly, at the end \(x = x_n\) using Newton's backward formula:
$$\left.\frac{dy}{dx}\right|_{x=x_n} = \frac{1}{h}\left(\nabla y_n + \frac{1}{2}\nabla^2 y_n + \frac{1}{3}\nabla^3 y_n + \frac{1}{4}\nabla^4 y_n + \cdots\right)$$
$$\left.\frac{d^2y}{dx^2}\right|_{x=x_n} = \frac{1}{h^2}\left(\nabla^2 y_n + \nabla^3 y_n + \frac{11}{12}\nabla^4 y_n + \cdots\right)$$

#### 4.2 Newton–Cotes Quadrature & Numerical Integration

Integrating Newton's forward interpolation polynomial over \(n\) equal sub-intervals of width \(h = \frac{b-a}{n}\) yields the general **Newton–Cotes formula**:
$$\int_{x_0}^{x_n} y\,dx = nh\left[y_0 + \frac{n}{2}\Delta y_0 + \frac{n(2n-3)}{12}\Delta^2 y_0 + \frac{n(n-2)^2}{24}\Delta^3 y_0 + \cdots\right]$$

Special cases (composite rules):

| Rule | Degree / Step Req. | Composite Formula | Global Error Order |
|---|---|---|---|
| **Trapezoidal** | \(n=1\) (any \(N\)) | \(\frac{h}{2}\left[(y_0+y_N) + 2(y_1+y_2+\cdots+y_{N-1})\right]\) | \(O(h^2)\) |
| **Simpson's 1/3rd** | \(n=2\) (even \(N\)) | \(\frac{h}{3}\left[(y_0+y_N) + 4(y_1+y_3+\cdots) + 2(y_2+y_4+\cdots)\right]\) | \(O(h^4)\) |
| **Simpson's 3/8th** | \(n=3\) (\(N\) mult. of 3) | \(\frac{3h}{8}\left[(y_0+y_N) + 3(y_1+y_2+y_4+y_5+\cdots) + 2(y_3+y_6+\cdots)\right]\) | \(O(h^4)\) |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="165" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#3b82f6">Trapezoidal Rule (Linear Chord)</text><line x1="40" y1="190" x2="295" y2="190" stroke="currentColor" stroke-width="1.3"/><line x1="55" y1="200" x2="55" y2="40" stroke="currentColor" stroke-width="1.3"/><polygon points="85,190 85,145 170,70 170,190" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.5"/><polygon points="170,190 170,70 255,105 255,190" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.5"/><path d="M 85 145 Q 168 38 255 105" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="85" cy="145" r="3.5" fill="#ef4444"/><circle cx="170" cy="70" r="3.5" fill="#ef4444"/><circle cx="255" cy="105" r="3.5" fill="#ef4444"/><text x="85" y="206" text-anchor="middle" font-size="11" fill="currentColor">x₀</text><text x="170" y="206" text-anchor="middle" font-size="11" fill="currentColor">x₁</text><text x="255" y="206" text-anchor="middle" font-size="11" fill="currentColor">x₂</text><text x="128" y="182" text-anchor="middle" font-size="10.5" fill="#3b82f6">h</text><text x="212" y="182" text-anchor="middle" font-size="10.5" fill="#3b82f6">h</text><text x="165" y="224" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">Error ≈ O(h²): misses curvature</text><text x="475" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#10b981">Simpson's 1/3rd Rule (Parabola)</text><line x1="350" y1="190" x2="605" y2="190" stroke="currentColor" stroke-width="1.3"/><line x1="365" y1="200" x2="365" y2="40" stroke="currentColor" stroke-width="1.3"/><path d="M 395 190 L 395 145 Q 478 36 565 105 L 565 190 Z" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.5"/><path d="M 395 145 Q 478 38 565 105" fill="none" stroke="currentColor" stroke-width="2.2" stroke-dasharray="4,3"/><line x1="480" y1="70" x2="480" y2="190" stroke="#10b981" stroke-width="1" stroke-dasharray="3,3"/><circle cx="395" cy="145" r="3.5" fill="#ef4444"/><circle cx="480" cy="70" r="3.5" fill="#ef4444"/><circle cx="565" cy="105" r="3.5" fill="#ef4444"/><text x="395" y="206" text-anchor="middle" font-size="11" fill="currentColor">x₀</text><text x="480" y="206" text-anchor="middle" font-size="11" fill="currentColor">x₁</text><text x="565" y="206" text-anchor="middle" font-size="11" fill="currentColor">x₂</text><text x="438" y="182" text-anchor="middle" font-size="10.5" fill="#10b981">h</text><text x="522" y="182" text-anchor="middle" font-size="10.5" fill="#10b981">h</text><text x="475" y="224" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">Error ≈ O(h⁴): exact up to cubic</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 4.1: Comparison of linear chord approximation (Trapezoidal rule) versus quadratic parabolic arc fitting (Simpson's 1/3rd rule).</figcaption></figure>

#### 4.3 Linear Difference Equations with Constant Coefficients

A linear \(k\)-th order difference equation is written using the shift operator \(E\):
$$(a_0 E^k + a_1 E^{k-1} + \cdots + a_k) y_n = g(n)$$
Its complete solution is \(y_n = y_n^{(c)} + y_n^{(p)}\) (Complementary Function + Particular Integral):

- **Auxiliary Equation (CF):** Substitute \(y_n = r^n \implies a_0 r^k + a_1 r^{k-1} + \cdots + a_k = 0\).
  - Distinct real roots \(r_1, r_2\): \(y_n^{(c)} = c_1 r_1^n + c_2 r_2^n\).
  - Repeated real root \(r\) (multiplicity 2): \(y_n^{(c)} = (c_1 + c_2 n) r^n\).
  - Complex conjugate roots \(\rho e^{\pm j\theta}\): \(y_n^{(c)} = \rho^n (c_1 \cos n\theta + c_2 \sin n\theta)\).
- **Particular Integral (PI):** \(y_n^{(p)} = \frac{1}{\phi(E)} g(n)\):
  - If \(g(n) = a^n\): replace \(E \to a\) (provided \(\phi(a)\ne 0\)).
  - If \(g(n) = n^m\): expand \(\frac{1}{\phi(1+\Delta)}\) in powers of \(\Delta\) up to \(\Delta^m\).

#### Worked Examples — Module 4

**Example 4.1 (Trapezoidal & Simpson's 1/3rd Rule):** Evaluate \(I = \int_0^6 \frac{dx}{1+x^2}\) with \(N = 6\) sub-intervals using (a) Trapezoidal rule, (b) Simpson's 1/3rd rule, and (c) Simpson's 3/8th rule.

- **Given:** \(a = 0,\; b = 6,\; N = 6 \implies h = \frac{6-0}{6} = 1\).
- **Table of values \(y_k = \frac{1}{1+k^2}\):**
  - \(y_0 = 1.0000,\; y_1 = 0.5000,\; y_2 = 0.2000,\; y_3 = 0.1000,\; y_4 = 0.05882,\; y_5 = 0.03846,\; y_6 = 0.02703\).
- **Step-by-step:**
  - **(a) Trapezoidal:**
    $$I_T = \frac{1}{2}\big[(1 + 0.02703) + 2(0.5 + 0.2 + 0.1 + 0.05882 + 0.03846)\big] = \frac{1}{2}\big[1.02703 + 1.79456\big] = 1.4108$$
  - **(b) Simpson's 1/3rd:**
    $$I_{1/3} = \frac{1}{3}\big[(1 + 0.02703) + 4(0.5 + 0.1 + 0.03846) + 2(0.2 + 0.05882)\big] = \frac{1}{3}\big[1.02703 + 2.55384 + 0.51764\big] = 1.3662$$
  - **(c) Simpson's 3/8th:**
    $$I_{3/8} = \frac{3(1)}{8}\big[(1 + 0.02703) + 3(0.5 + 0.2 + 0.05882 + 0.03846) + 2(0.1)\big] = 0.375\big[1.02703 + 2.39184 + 0.2\big] = 1.3571$$
- **Answer:** Trapezoidal \(= 1.4108\); Simpson's 1/3rd \(= 1.3662\); Simpson's 3/8th \(= 1.3571\) (exact value \(\arctan(6) \approx 1.4056\)).

**Example 4.2 (Difference Equation):** Solve \(y_{n+2} - 4y_{n+1} + 4y_n = 2^n\).

- **Formula:** \((E^2 - 4E + 4)y_n = 2^n\).
- **Step-by-step:**
  1. Auxiliary equation: \(r^2 - 4r + 4 = (r-2)^2 = 0 \implies r = 2, 2\) (repeated root).
     $$y_n^{(c)} = (c_1 + c_2 n)\,2^n$$
  2. Particular integral: Since \(\phi(2) = 0\) and multiplicity is 2, use the rule \(\frac{1}{(E-a)^k} a^n = \frac{n(n-1)\cdots(n-k+1)}{k!\,a^k} a^n\):
     $$y_n^{(p)} = \frac{1}{(E-2)^2} 2^n = \frac{n(n-1)}{2!\,2^2} 2^n = \frac{n(n-1)}{8} 2^n = n(n-1)\,2^{n-3}$$
  3. Notice that \(-n\,2^{n-3}\) can be absorbed into \(c_2 n\,2^n\) if desired, leaving \(y_n = (c_1 + c_2 n)2^n + n^2 2^{n-3}\).
- **Answer:** \(y_n = (c_1 + c_2 n)\,2^n + n(n-1)\,2^{n-3}\) (equivalently \((C_1 + C_2 n)\,2^n + n^2\,2^{n-3}\)).

---

### Module 5 — Z transforms ( 12 hours)

*Syllabus Coverage:* Definition of Z transforms – transform of polynomial function and trigonometric functions – shifting property, convolution property – inverse transformation – solution of 1st and 2nd order difference equations with constant coefficients using Z transforms.

#### 5.1 Definition & Region of Convergence (ROC)

The **unilateral Z-transform** of a discrete-time sequence \(x[n]\) (\(n \ge 0\)) is defined as:
$$\mathcal{Z}\{x[n]\} = X(z) = \sum_{n=0}^{\infty} x[n]\,z^{-n}, \qquad z \in \mathbb{C}$$
The set of complex values \(z\) for which the series converges is the **Region of Convergence (ROC)**. For causal sequences, the ROC is the exterior of a circle \(|z| > R\). A discrete-time LTI system is **BIBO stable** if and only if its ROC includes the **unit circle \(|z| = 1\)** (all poles lie strictly inside \(|z| < 1\) for causal systems).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 620 240" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m5arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs><rect x="65" y="18" width="215" height="205" rx="8" fill="rgba(16,185,129,0.08)" stroke="rgba(148,163,184,0.35)"/><circle cx="172" cy="120" r="46" fill="var(--color-neutral, #ffffff)" fill-opacity="0.7" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4,3"/><circle cx="172" cy="120" r="72" fill="none" stroke="#3b82f6" stroke-width="2"/><line x1="80" y1="120" x2="265" y2="120" stroke="currentColor" stroke-width="1.1" marker-end="url(#m5arr)"/><line x1="172" y1="210" x2="172" y2="28" stroke="currentColor" stroke-width="1.1" marker-end="url(#m5arr)"/><text x="268" y="124" font-size="11.5" fill="currentColor">Re(z)</text><text x="178" y="34" font-size="11.5" fill="currentColor">Im(z)</text><text x="201" y="114" font-size="13" font-weight="700" fill="#ef4444">×</text><text x="197" y="102" font-size="10.5" fill="#ef4444">z = a</text><text x="242" y="106" font-size="10.5" fill="#3b82f6">|z| = 1</text><text x="86" y="42" font-size="11" font-weight="600" fill="#10b981">ROC: |z| &gt; |a|</text><text x="172" y="217" text-anchor="middle" font-size="10.5" fill="#10b981">Stable (|a| &lt; 1)</text><rect x="330" y="18" width="245" height="205" rx="8" fill="rgba(59,130,246,0.05)" stroke="rgba(148,163,184,0.35)"/><text x="348" y="44" font-size="12.5" font-weight="700" fill="currentColor">Pole Location &amp; Time Response</text><text x="348" y="72" font-size="11.5" fill="#10b981">• Pole inside |z| &lt; 1 → decays to 0</text><text x="348" y="96" font-size="11.5" fill="#3b82f6">• Pole on |z| = 1 → sustained/marginal</text><text x="348" y="120" font-size="11.5" fill="#ef4444">• Pole outside |z| &gt; 1 → grows (unstable)</text><text x="348" y="148" font-size="11.5" fill="#8b5cf6">• Positive real pole → monotonic aⁿ</text><text x="348" y="172" font-size="11.5" fill="#f59e0b">• Negative real pole → alternating (−|a|)ⁿ</text><text x="348" y="196" font-size="11.5" fill="currentColor">• Complex pair r·e^(±jθ) → damped sinusoid</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 5.1: Complex z-plane showing the unit circle |z|=1, pole location z=a inside the unit circle, and causal Region of Convergence |z| &gt; |a|.</figcaption></figure>

#### 5.2 Standard Z-Transform Pairs & Key Properties

| Sequence \(x[n]\) (\(n\ge 0\)) | \(X(z) = \mathcal{Z}\{x[n]\}\) | ROC |
|---|---|---|
| \(\delta[n]\) (unit impulse) | \(1\) | All \(z\) |
| \(u[n] = 1\) (unit step) | \(\dfrac{z}{z-1}\) | \(\|z\| > 1\) |
| \(a^n\) | \(\dfrac{z}{z-a}\) | \(\|z\| > \|a\|\) |
| \(n\) | \(\dfrac{z}{(z-1)^2}\) | \(\|z\| > 1\) |
| \(n^2\) | \(\dfrac{z(z+1)}{(z-1)^3}\) | \(\|z\| > 1\) |
| \(n\,a^n\) | \(\dfrac{az}{(z-a)^2}\) | \(\|z\| > \|a\|\) |
| \(\cos(\omega n)\) | \(\dfrac{z(z-\cos\omega)}{z^2 - 2z\cos\omega + 1}\) | \(\|z\| > 1\) |
| \(\sin(\omega n)\) | \(\dfrac{z\sin\omega}{z^2 - 2z\cos\omega + 1}\) | \(\|z\| > 1\) |
| \(a^n\cos(\omega n)\) | \(\dfrac{z(z-a\cos\omega)}{z^2 - 2az\cos\omega + a^2}\) | \(\|z\| > \|a\|\) |
| \(a^n\sin(\omega n)\) | \(\dfrac{az\sin\omega}{z^2 - 2az\cos\omega + a^2}\) | \(\|z\| > \|a\|\) |

**Fundamental Properties (unilateral):**
- **Linearity:** \(\mathcal{Z}\{c_1 x[n] + c_2 y[n]\} = c_1 X(z) + c_2 Y(z)\).
- **Right Shift (delay):** \(\mathcal{Z}\{x[n-k]\} = z^{-k} X(z)\) (for causal sequence with zero history).
- **Left Shift (advance — key for difference equations):**
  $$\mathcal{Z}\{x[n+1]\} = z X(z) - z\,x[0]$$
  $$\mathcal{Z}\{x[n+2]\} = z^2 X(z) - z^2 x[0] - z\,x[1]$$
- **Frequency Scaling (Damping):** \(\mathcal{Z}\{a^n x[n]\} = X(z/a)\).
- **Multiplication by \(n\):** \(\mathcal{Z}\{n\,x[n]\} = -z \frac{dX(z)}{dz}\).
- **Convolution Theorem:** \(\mathcal{Z}\{x[n] * h[n]\} = \mathcal{Z}\left\{\sum_{k=0}^n x[k]h[n-k]\right\} = X(z)\,H(z)\).
- **Initial Value Theorem:** \(x[0] = \lim_{z\to\infty} X(z)\).
- **Final Value Theorem** (if all poles of \((z-1)X(z)\) lie inside \(|z|<1\)): \(\lim_{n\to\infty} x[n] = \lim_{z\to 1} (z-1)X(z)\).

#### 5.3 Inverse Z-Transform Methods

1. **Partial Fraction Expansion:** Expand \(\frac{X(z)}{z}\) into partial fractions, then multiply back by \(z\) so every term directly matches \(\frac{z}{z-a} \leftrightarrow a^n\).
2. **Power Series (Long Division):** Divide numerator by denominator in ascending powers of \(z^{-1}\) to read off \(x[n]\).
3. **Residue Theorem (Contour Integral):** \(x[n] = \sum \text{Res}\big[X(z)\,z^{n-1}\big]\) at all poles inside contour \(C\).

#### Worked Examples — Module 5

**Example 5.1 (Inverse Z-Transform):** Find \(\mathcal{Z}^{-1}\left\{\dfrac{z^2}{(z-1)(z-2)}\right\}\).

- **Formula:** Expand \(\dfrac{X(z)}{z}\) in partial fractions, then multiply by \(z\).
- **Step-by-step:**
  1. \(\dfrac{X(z)}{z} = \dfrac{z}{(z-1)(z-2)} = \dfrac{A}{z-1} + \dfrac{B}{z-2}\).
  2. \(A = \left.\frac{z}{z-2}\right|_{z=1} = \frac{1}{-1} = -1\); \(\quad B = \left.\frac{z}{z-1}\right|_{z=2} = \frac{2}{1} = 2\).
  3. Multiply by \(z\): \(X(z) = -\dfrac{z}{z-1} + 2\dfrac{z}{z-2}\).
  4. Take inverse Z-transform: \(x[n] = 2(2^n) - 1^n = 2^{n+1} - 1\).
- **Answer:** \(x[n] = 2^{n+1} - 1\) for \(n \ge 0\) (check: \(x[0]=1, x[1]=3, x[2]=7\)).

**Example 5.2 (2nd-Order Difference Equation via Z-Transform):** Solve \(y_{n+2} + 3y_{n+1} + 2y_n = 0\) given \(y_0 = 0,\; y_1 = 1\).

- **Formula:** Take unilateral Z-transform using left-shift properties.
- **Step-by-step:**
  1. \(\big(z^2 Y(z) - z^2 y_0 - z y_1\big) + 3\big(z Y(z) - z y_0\big) + 2 Y(z) = 0\).
  2. Substitute \(y_0 = 0,\; y_1 = 1\):
     $$(z^2 + 3z + 2)Y(z) = z \implies Y(z) = \frac{z}{(z+1)(z+2)}$$
  3. Partial fractions on \(\frac{Y(z)}{z}\):
     $$\frac{Y(z)}{z} = \frac{1}{(z+1)(z+2)} = \frac{1}{z+1} - \frac{1}{z+2} \implies Y(z) = \frac{z}{z+1} - \frac{z}{z+2}$$
  4. Inverse Z-transform: \(y_n = (-1)^n - (-2)^n\).
- **Answer:** \(y_n = (-1)^n - (-2)^n\) (check: \(y_0 = 1-1 = 0,\; y_1 = -1-(-2) = 1,\; y_2 = 1-4 = -3 = -3(1)-2(0)\)).

---

## Practice Problems

1. Find the angle between the normals to the surface \(x^2 + y^2 - z = 10\) at the points \((2, 1, -5)\) and \((1, -2, -5)\).
   - *Final Answer:* \(\theta = \arccos\!\left(\frac{1}{21}\right) \approx 87.27^\circ\).
2. Using Stokes' theorem, evaluate \(\oint_C \mathbf{F}\cdot d\mathbf{r}\) for \(\mathbf{F} = y\mathbf{i} + z\mathbf{j} + x\mathbf{k}\) around the triangle with vertices \((1,0,0),\; (0,1,0),\; (0,0,1)\) oriented CCW viewed from above.
   - *Final Answer:* \(-\dfrac{3}{2}\).
3. Using Newton's divided difference formula, find \(f(3)\) from the table \((0,1),\; (1,2),\; (2,1),\; (5,66)\).
   - *Final Answer:* \(f(3) = 10\).
4. Evaluate \(\int_0^1 e^{-x^2}\,dx\) using Simpson's 1/3rd rule with \(N = 4\) (\(h = 0.25\)).
   - *Final Answer:* \(\approx 0.74686\).
5. Using Z-transforms, solve \(y_{n+2} - 2y_{n+1} + y_n = 2^n\) with \(y_0 = 2,\; y_1 = 1\).
   - *Final Answer:* \(y_n = 2^n + 1 - 2n\).

---

Reference

1. Erwin Kreyszing – Advance Engg. Mathematics – Wiley Eastern Ltd.
2. B.S. Grewal – Higher Engg. Mathematics - Khanna Publishers
3. B.V. Ramana - Higher Engg. Mathematics – McGraw Hill
4. K Venkataraman- Numerical methods in science and Engg -National publishing co
5. S.S Sastry - Introductory methods of Numerical Analysis -PHI
6. T.Veerarajan and T.Ramachandran- Numerical Methods- McGraw Hill
7. Babu Ram – Engg. Mathematics -Pearson.
8. H.C.Taneja Advanced Engg. Mathematics Vol I – I.K.International

## Notes & Resources

*Formula quick-check: Always verify \(n\ge 0\) initial values by plugging \(n=0,1,2\) back into your difference-equation and Z-transform answers, and verify line/surface/volume theorem results by confirming curve/surface orientation (CCW / outward normal).*
