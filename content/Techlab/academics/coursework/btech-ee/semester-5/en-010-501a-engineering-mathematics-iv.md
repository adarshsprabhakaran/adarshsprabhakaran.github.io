---
title: "EN 010 501A — Engineering Mathematics IV"
linkTitle: "Engineering Mathematics IV"
weight: 10
description: "MGU B.Tech EE (2010 Scheme) · Semester 5 · EN 010 501A — Engineering Mathematics IV (4 credits)."
tags: ["B.Tech EE", "Semester 5", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EN 010 501A`
- **Semester:** Semester 5
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hour tutorial per week
- **Note:** Common to all branches except CS & IT
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 29–30)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

Objectives: Use basic numerical techniques to solve problems and provide scientific techniques to decision making problems.

## Official MGU Syllabus

### Module 1 — Function of Complex variable (12 hours)

Analytic functions – Derivation of C.R. equations in cartision co-ordinates – harmonic and orthogonal properties – construction of analytic function given real or imaginary parts – complex potential – conformal mapping of z2 , - Bilinear transformation – cross ratio – invariant property (no proof) – simple problems

### Module 2 — Complex integration (12 hours)

Line integral – Cauchy's integral theorem – Cauchy's integral formula – Taylor's series- Laurent's series – Zeros and singularities – types of singularities – Residues – Residue theorem – evaluation of real integrals in unit circle – contour integral in semi circle when poles lie on imaginary axis.

### Module 3 — Numerical solution of algebraic and transcendental equations (10 hours)

Successive bisection method – Regula –falsi method – Newton –Raphson method - Secant method – solution of system of linear equation by Gauss – Seidel method

### Module 4 — Numerical solution of Ordinary differential equations ( 10 hours)

Taylor's series method – Euler's method – modified Euler's method – Runge – Kutta method (IV order) - Milnes predictor – corrector method

### Module 5 — Linear programming problem (16 hours)

Definition of L.P.P., solution, optimal solution, degenerate solution – graphical solution –solution using simplex method (non degenerate case only) Big -M method – Duality in L.P.P. – Transportation problem –Balanced T.P. – initial solution using Vogel's approximation method - modi method (non degenerate case only)

## References

1. B.V. Ramana – Higher Engg. Mathematics – Mc Graw Hill
2. M.R.Spicgel , S.Lipschutz , John J. Schiller, D.Spellman – Complex variables, schanm's outline series - Mc Graw Hill
3. S.Bathul – text book of Engg.Mathematics – Special functions and complex variables –PHI
4. B.S. Grewal – Numerical methods in Engg. and science - Khanna Publishers
5. Dr.M.K Venkataraman- Numerical methods in science and Engg -National publishing co
6. S.S Sastry - Introductory methods of Numerical Analysis -PHI
7. P.K.Gupta and D.S. Hira – Operations Research – S.Chand
8. Panneer Selvam– Operations Research – PHI
9. H.C.Taneja – Advanced Engg. Mathematics Vol II – I.K.International

---

## Detailed Lecture Notes & Worked Problems

### Module 1 Notes — Functions of a Complex Variable

A complex variable is \(z = x + iy\) (with \(i^2 = -1\)), and a complex function is written as:

$$w = f(z) = u(x, y) + i\,v(x, y)$$

where \(u(x,y)\) and \(v(x,y)\) are real-valued functions of \(x\) and \(y\).

#### Analytic Functions & Derivation of Cauchy–Riemann (C–R) Equations

A function \(f(z)\) is **analytic (holomorphic)** at a point \(z_0\) if it is differentiable not only at \(z_0\) but also at every point in some open neighborhood of \(z_0\). For the derivative

$$f'(z) = \lim_{\Delta z \to 0} \frac{f(z+\Delta z) - f(z)}{\Delta z}$$

to exist, it must yield the same limit regardless of the path along which \(\Delta z = \Delta x + i\Delta y \to 0\).

1. **Approach along the real axis** (\(\Delta y = 0,\; \Delta z = \Delta x\)):
   $$f'(z) = \lim_{\Delta x \to 0} \frac{[u(x+\Delta x,y) - u(x,y)] + i[v(x+\Delta x,y) - v(x,y)]}{\Delta x} = \frac{\partial u}{\partial x} + i\frac{\partial v}{\partial x}$$
2. **Approach along the imaginary axis** (\(\Delta x = 0,\; \Delta z = i\Delta y\)):
   $$f'(z) = \lim_{\Delta y \to 0} \frac{[u(x,y+\Delta y) - u(x,y)] + i[v(x,y+\Delta y) - v(x,y)]}{i\Delta y} = \frac{1}{i}\frac{\partial u}{\partial y} + \frac{\partial v}{\partial y} = \frac{\partial v}{\partial y} - i\frac{\partial u}{\partial y}$$

Equating real and imaginary parts yields the **Cartesian Cauchy–Riemann (C–R) equations**:

$$\frac{\partial u}{\partial x} = \frac{\partial v}{\partial y} \qquad \text{and} \qquad \frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x}$$

Equivalently, in shorthand: \(u_x = v_y\) and \(u_y = -v_x\).

- **Necessary condition:** If \(f(z)\) is analytic in a domain \(D\), then C–R equations hold at every point in \(D\).
- **Sufficient condition:** If \(u_x, u_y, v_x, v_y\) are continuous in \(D\) and satisfy the C–R equations, then \(f(z)\) is analytic in \(D\), with \(f'(z) = u_x + iv_x = v_y - iu_y\).

#### Harmonic & Orthogonal Properties

Differentiating \(u_x = v_y\) with respect to \(x\) and \(u_y = -v_x\) with respect to \(y\), and assuming continuous second partial derivatives (\(v_{yx} = v_{xy}\)):

$$u_{xx} + u_{yy} = v_{yx} - v_{xy} = 0 \implies \nabla^2 u = 0$$

Similarly, \(v_{xx} + v_{yy} = 0 \implies \nabla^2 v = 0\). Hence both \(u\) and \(v\) are **harmonic functions** (they satisfy Laplace's equation), and \(v\) is called the **harmonic conjugate** of \(u\).

**Orthogonality property:** Along \(u(x,y) = c_1\), \(du = u_x\,dx + u_y\,dy = 0\), so slope \(m_1 = -\dfrac{u_x}{u_y}\). Along \(v(x,y) = c_2\), \(m_2 = -\dfrac{v_x}{v_y}\). Using C–R equations:

$$m_1 m_2 = \left(-\frac{u_x}{u_y}\right)\left(-\frac{v_x}{v_y}\right) = \frac{u_x(-u_y)}{u_y(u_x)} = -1$$

Thus the families of curves \(u(x,y) = c_1\) and \(v(x,y) = c_2\) intersect orthogonally wherever \(f'(z) \neq 0\).

#### Construction of Analytic Function (Milne–Thomson Method)

Since \(f'(z) = u_x(x,y) + iv_x(x,y) = u_x(x,y) - iu_y(x,y)\), simply set \(x = z\) and \(y = 0\) and integrate:

- **Given \(u(x,y)\):** Put \(\phi_1(x,y) = u_x\), \(\phi_2(x,y) = u_y\). Then
  $$f(z) = \int \left[\phi_1(z, 0) - i\,\phi_2(z, 0)\right] dz + C$$
- **Given \(v(x,y)\):** Put \(\psi_1(x,y) = v_y\), \(\psi_2(x,y) = v_x\). Then
  $$f(z) = \int \left[\psi_1(z, 0) + i\,\psi_2(z, 0)\right] dz + C$$

#### Complex Potential

In 2-D irrotational, incompressible fluid flow (and 2-D electrostatics), the **complex potential** is \(w(z) = \phi(x,y) + i\psi(x,y)\):
- \(\phi(x,y)\) is the **velocity potential** (or electrostatic potential): curves \(\phi = c_1\) are **equipotential lines**.
- \(\psi(x,y)\) is the **stream function** (or flux function): curves \(\psi = c_2\) are **streamlines** (or electric field lines).
- Complex velocity: \(\dfrac{dw}{dz} = \phi_x - i\phi_y = V_x - iV_y\), with speed \(|V| = |w'(z)|\).

#### Conformal Mapping of \(w = z^2\)

A mapping \(w = f(z)\) is **conformal** at \(z_0\) if it preserves both the magnitude and sense of angles between smooth curves passing through \(z_0\). This holds wherever \(f(z)\) is analytic and \(f'(z_0) \neq 0\).

For \(w = z^2 = (x+iy)^2 = (x^2 - y^2) + i(2xy)\), we have \(u = x^2 - y^2\) and \(v = 2xy\), and \(f'(z) = 2z\). Thus \(w = z^2\) is conformal everywhere **except** at the critical point \(z = 0\), where angles are doubled:
- Vertical lines \(x = a\) (\(a \neq 0\)) map to left-opening parabolas: \(v^2 = 4a^2(a^2 - u)\).
- Horizontal lines \(y = b\) (\(b \neq 0\)) map to right-opening parabolas: \(v^2 = 4b^2(b^2 + u)\).
- Circles \(|z| = r\) map to circles \(|w| = r^2\); rays \(\theta = \theta_0\) map to rays \(\phi = 2\theta_0\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 700 260" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr501a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left: z-plane -->
  <text x="150" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">z-plane (z = x + iy)</text>
  <line x1="35" y1="185" x2="275" y2="185" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr501a)"/>
  <line x1="150" y1="225" x2="150" y2="45" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr501a)"/>
  <text x="278" y="189" font-size="12" fill="currentColor">x</text>
  <text x="156" y="48" font-size="12" fill="currentColor">y</text>
  <!-- Grid lines x = a (blue) and y = b (emerald) -->
  <line x1="190" y1="60" x2="190" y2="210" stroke="#3b82f6" stroke-width="1.8"/>
  <line x1="230" y1="60" x2="230" y2="210" stroke="#3b82f6" stroke-width="1.8" stroke-dasharray="5,3"/>
  <line x1="65" y1="145" x2="250" y2="145" stroke="#10b981" stroke-width="1.8"/>
  <line x1="65" y1="105" x2="250" y2="105" stroke="#10b981" stroke-width="1.8" stroke-dasharray="5,3"/>
  <text x="193" y="206" font-size="10.5" fill="#3b82f6">x=1</text>
  <text x="233" y="206" font-size="10.5" fill="#3b82f6">x=2</text>
  <text x="70" y="140" font-size="10.5" fill="#10b981">y=1</text>
  <text x="70" y="100" font-size="10.5" fill="#10b981">y=2</text>
  <!-- Right angle mark -->
  <polyline points="190,136 199,136 199,145" fill="none" stroke="#ef4444" stroke-width="1.4"/>
  <circle cx="190" cy="145" r="3" fill="#ef4444"/>
  <text x="198" y="131" font-size="10" fill="#ef4444">90°</text>
  <!-- Mapping arrow -->
  <line x1="295" y1="135" x2="385" y2="135" stroke="#8b5cf6" stroke-width="2" marker-end="url(#arr501a)"/>
  <text x="340" y="123" text-anchor="middle" font-size="13" font-weight="600" fill="#8b5cf6">w = z²</text>
  <text x="340" y="153" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">u = x² - y²</text>
  <text x="340" y="167" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">v = 2xy</text>
  <!-- Right: w-plane -->
  <text x="540" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">w-plane (w = u + iv)</text>
  <line x1="415" y1="145" x2="665" y2="145" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr501a)"/>
  <line x1="540" y1="230" x2="540" y2="42" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr501a)"/>
  <text x="668" y="149" font-size="12" fill="currentColor">u</text>
  <text x="546" y="45" font-size="12" fill="currentColor">v</text>
  <!-- Parabolas for x=1 (u = 1 - v^2/4) scale: 18px/u, 15px/v, origin (540,145) -->
  <path d="M 432 85 Q 684 145 432 205" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
  <path d="M 468 62 Q 705 145 468 228" fill="none" stroke="#3b82f6" stroke-width="1.6" stroke-dasharray="5,3"/>
  <!-- Parabolas for y=1 (u = v^2/4 - 1) -->
  <path d="M 648 85 Q 396 145 648 205" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <path d="M 612 62 Q 375 145 612 228" fill="none" stroke="#10b981" stroke-width="1.6" stroke-dasharray="5,3"/>
  <!-- Intersection point (u=0, v=2) for (1,1) -->
  <circle cx="540" cy="115" r="3.5" fill="#ef4444"/>
  <text x="550" y="111" font-size="10.5" fill="#ef4444">(0, 2) · 90°</text>
  <text x="444" y="79" font-size="10.5" fill="#3b82f6">u = a² − v²/4a²</text>
  <text x="572" y="218" font-size="10.5" fill="#10b981">u = v²/4b² − b²</text>
  <circle cx="150" cy="185" r="3" fill="#f59e0b"/>
  <text x="115" y="200" font-size="10" fill="#f59e0b">critical z=0</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Conformal mapping w = z² maps orthogonal Cartesian grid lines into orthogonal confocal parabolas; right angles are preserved at every z ≠ 0.</figcaption>
</figure>

#### Bilinear (Möbius) Transformation & Cross-Ratio

A **bilinear transformation** is defined as:

$$w = T(z) = \frac{az + b}{cz + d}, \qquad ad - bc \neq 0$$

It maps circles and lines in the \(z\)-plane to circles and lines in the \(w\)-plane, and is conformal everywhere except at \(z = -d/c\). Any bilinear transformation is uniquely determined by specifying three distinct points \(z_1, z_2, z_3\) and their images \(w_1, w_2, w_3\) using the **invariance of the cross-ratio**:

$$\frac{(w - w_1)(w_2 - w_3)}{(w - w_3)(w_2 - w_1)} = \frac{(z - z_1)(z_2 - z_3)}{(z - z_3)(z_2 - z_1)}$$

**Fixed (invariant) points** satisfy \(w = z\), giving \(cz^2 + (d - a)z - b = 0\).

#### Module 1 Formula Summary

| Topic | Key Relation |
|---|---|
| C–R Equations (Cartesian) | \(u_x = v_y,\; u_y = -v_x\) |
| Laplace's Equation | \(u_{xx} + u_{yy} = 0,\; v_{xx} + v_{yy} = 0\) |
| Milne–Thomson (from \(u\)) | \(f(z) = \int [u_x(z,0) - i u_y(z,0)]\,dz + C\) |
| Bilinear Transformation | \(w = \frac{az+b}{cz+d},\; ad - bc \neq 0\) |
| Cross-Ratio Invariance | \(\frac{(w-w_1)(w_2-w_3)}{(w-w_3)(w_2-w_1)} = \frac{(z-z_1)(z_2-z_3)}{(z-z_3)(z_2-z_1)}\) |

#### Worked Problem 1.1 — Analytic Function Construction (Milne–Thomson)

**Problem:** Show that \(u(x,y) = e^x(x\cos y - y\sin y)\) is harmonic and find the corresponding analytic function \(f(z)\).

- **Given:** \(u(x,y) = e^x(x\cos y - y\sin y)\).
- **Step 1 (First partials):**
  $$u_x = e^x(x\cos y - y\sin y) + e^x\cos y = e^x[(x+1)\cos y - y\sin y]$$
  $$u_y = e^x(-x\sin y - \sin y - y\cos y) = -e^x[(x+1)\sin y + y\cos y]$$
- **Step 2 (Second partials & Laplace check):**
  $$u_{xx} = e^x[(x+2)\cos y - y\sin y], \qquad u_{yy} = -e^x[(x+2)\cos y - y\sin y]$$
  Adding: \(u_{xx} + u_{yy} = 0\). Therefore \(u(x,y)\) is **harmonic**.
- **Step 3 (Milne–Thomson substitution \(x = z,\; y = 0\)):**
  $$u_x(z,0) = e^z(z+1), \qquad u_y(z,0) = 0$$
  $$f(z) = \int \left[u_x(z,0) - i u_y(z,0)\right] dz + C = \int (z+1)e^z\,dz + C = ze^z + C$$
- **Answer:** \(u\) is harmonic, and \(f(z) = ze^z + C\) (where \(C = ic\) is a purely imaginary constant if \(u\) is matched exactly).

#### Worked Problem 1.2 — Bilinear Transformation via Cross-Ratio

**Problem:** Find the bilinear transformation mapping \(z = 1, i, -1\) to \(w = i, 0, -i\).

- **Formula:** \(\dfrac{(w - w_1)(w_2 - w_3)}{(w - w_3)(w_2 - w_1)} = \dfrac{(z - z_1)(z_2 - z_3)}{(z - z_3)(z_2 - z_1)}\)
- **Step 1 (Substitute):**
  $$\frac{(w - i)(0 - (-i))}{(w - (-i))(0 - i)} = \frac{(z - 1)(i + 1)}{(z + 1)(i - 1)}$$
- **Step 2 (Simplify constants):** Since \(\frac{i}{-i} = -1\) and \(\frac{i+1}{i-1} = \frac{(1+i)^2}{(-1+i)(1+i)} = \frac{2i}{-2} = -i\):
  $$-\frac{w - i}{w + i} = -i\,\frac{z - 1}{z + 1} \implies \frac{w - i}{w + i} = \frac{iz - i}{z + 1}$$
- **Step 3 (Solve for \(w\) by componendo–dividendo):**
  $$\frac{2w}{-2i} = \frac{(iz - i) + (z + 1)}{(iz - i) - (z + 1)} = \frac{(1+i)z + (1-i)}{(i-1)z - (1+i)}$$
  Dividing numerator and denominator by \((1+i)\) (using \(\frac{1-i}{1+i} = -i\) and \(\frac{i-1}{1+i} = i\)):
  $$w = -i\cdot\frac{z - i}{iz - 1} = -i\cdot\frac{z - i}{i(z + i)} = -\frac{z - i}{z + i} = \frac{i - z}{i + z}$$
- **Verification:** \(z=1 \to \frac{i-1}{i+1}=i\); \(z=i \to 0\); \(z=-1 \to \frac{i+1}{i-1}=-i\). Exact!
- **Answer:** \(w = \dfrac{i - z}{i + z}\).

---

### Module 2 Notes — Complex Integration

#### Line Integral & Cauchy's Integral Theorem

The contour integral of \(f(z) = u + iv\) along a piecewise smooth curve \(C\) is:

$$\int_C f(z)\,dz = \int_C (u\,dx - v\,dy) + i\int_C (v\,dx + u\,dy)$$

**Cauchy's Integral Theorem:** If \(f(z)\) is analytic inside and on a simple closed contour \(C\) (in a simply connected domain), then:

$$\oint_C f(z)\,dz = 0$$

*(Proof follows immediately from Green's theorem combined with the C–R equations \(u_x = v_y,\; u_y = -v_x\).)*

#### Cauchy's Integral Formula

If \(f(z)\) is analytic inside and on a simple closed positively oriented contour \(C\), and \(z_0\) lies inside \(C\):

$$f(z_0) = \frac{1}{2\pi i}\oint_C \frac{f(z)}{z - z_0}\,dz$$

Generalized for the \(n\)-th derivative:

$$f^{(n)}(z_0) = \frac{n!}{2\pi i}\oint_C \frac{f(z)}{(z - z_0)^{n+1}}\,dz$$

#### Taylor's & Laurent's Series

- **Taylor's series** (analytic in \(|z - z_0| < R\)):
  $$f(z) = \sum_{n=0}^{\infty} a_n (z - z_0)^n, \qquad a_n = \frac{f^{(n)}(z_0)}{n!}$$
- **Laurent's series** (analytic in the annulus \(R_1 < |z - z_0| < R_2\)):
  $$f(z) = \underbrace{\sum_{n=0}^{\infty} a_n (z - z_0)^n}_{\text{analytic part}} + \underbrace{\sum_{n=1}^{\infty} b_n (z - z_0)^{-n}}_{\text{principal part}}$$
  where \(a_n = \frac{1}{2\pi i}\oint_C \frac{f(z)}{(z-z_0)^{n+1}}\,dz\) and \(b_n = \frac{1}{2\pi i}\oint_C f(z)(z-z_0)^{n-1}\,dz\).

#### Zeros, Singularities & Residues

- **Zero of order \(m\):** \(f(z_0) = f'(z_0) = \dots = f^{(m-1)}(z_0) = 0\) and \(f^{(m)}(z_0) \neq 0\).
- **Types of isolated singularities** at \(z = z_0\) (classified by the principal part of the Laurent series):
  1. **Removable singularity:** No negative-power terms (\(b_n = 0\) for all \(n\)), e.g., \(\frac{\sin z}{z}\) at \(z = 0\).
  2. **Pole of order \(m\):** Finite number of negative-power terms ending at \(b_m (z - z_0)^{-m}\), \(b_m \neq 0\). If \(m = 1\), it is a **simple pole**.
  3. **Essential singularity:** Infinitely many negative-power terms, e.g., \(e^{1/z}\) at \(z = 0\).

The **residue** \(\operatorname{Res}_{z=z_0} f(z)\) is the coefficient \(b_1\) of \((z - z_0)^{-1}\) in the Laurent expansion:
- **Simple pole at \(z_0\):** \(\operatorname{Res}_{z=z_0} f(z) = \lim_{z \to z_0}(z - z_0)f(z)\), or for \(f(z) = \frac{\phi(z)}{\psi(z)}\) with \(\psi(z_0)=0, \psi'(z_0)\neq 0\): \(\operatorname{Res} = \frac{\phi(z_0)}{\psi'(z_0)}\).
- **Pole of order \(m\) at \(z_0\):**
  $$\operatorname{Res}_{z=z_0} f(z) = \frac{1}{(m-1)!}\lim_{z \to z_0}\frac{d^{m-1}}{dz^{m-1}}\left[(z - z_0)^m f(z)\right]$$

#### Cauchy's Residue Theorem & Real Integrals

$$\oint_C f(z)\,dz = 2\pi i \sum \text{Residues at poles inside } C$$

1. **Unit-circle integrals** \(\int_0^{2\pi} F(\cos\theta, \sin\theta)\,d\theta\): Substitute \(z = e^{i\theta}\), \(d\theta = \frac{dz}{iz}\), \(\cos\theta = \frac{z + z^{-1}}{2}\), \(\sin\theta = \frac{z - z^{-1}}{2i}\), and integrate around \(C: |z| = 1\).
2. **Improper real integrals** \(\int_{-\infty}^{\infty} \frac{P(x)}{Q(x)}\,dx\) (with \(\deg Q - \deg P \ge 2\), no real poles): Close the contour with a large upper semicircle \(\Gamma_R\) of radius \(R \to \infty\). By ML-inequality, \(\int_{\Gamma_R} f(z)\,dz \to 0\), leaving \(2\pi i \sum \operatorname{Res}_{\text{Im}(z)>0}\). When poles lie on the positive imaginary axis (e.g., \(z = ia, ib\)), they are cleanly enclosed inside the upper semicircle.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 700 245" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr501b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="arr501blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="arr501em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
    </marker>
  </defs>
  <!-- Left: Unit Circle -->
  <text x="160" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Unit Circle Contour |z| = 1</text>
  <line x1="40" y1="135" x2="280" y2="135" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr501b)"/>
  <line x1="160" y1="225" x2="160" y2="40" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr501b)"/>
  <circle cx="160" cy="135" r="70" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="2"/>
  <line x1="160" y1="135" x2="210" y2="85" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="190" y="102" font-size="10.5" fill="#10b981">r = 1</text>
  <!-- Direction arrow on circle -->
  <path d="M 110 85 A 70 70 0 0 0 98 100" fill="none" stroke="#10b981" stroke-width="2" marker-end="url(#arr501em)"/>
  <!-- Poles -->
  <text x="176" y="139" font-size="14" font-weight="700" fill="#ef4444" text-anchor="middle">×</text>
  <text x="178" y="153" font-size="10" fill="#ef4444">z₁ (inside)</text>
  <text x="252" y="139" font-size="14" font-weight="700" fill="currentColor" opacity="0.55" text-anchor="middle">×</text>
  <text x="242" y="154" font-size="10" fill="currentColor" opacity="0.65">z₂ (out)</text>
  <text x="160" y="238" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">z = eⁱᶿ,  dθ = dz/(iz)</text>
  <!-- Divider -->
  <line x1="325" y1="20" x2="325" y2="230" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- Right: Upper Semicircle -->
  <text x="515" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Upper Semicircle Contour (Poles on Imag. Axis)</text>
  <line x1="355" y1="185" x2="675" y2="185" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr501b)"/>
  <line x1="515" y1="225" x2="515" y2="35" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr501b)"/>
  <!-- Semicircle path -->
  <path d="M 385 185 A 130 130 0 0 1 645 185 Z" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="2"/>
  <path d="M 605 91 A 130 130 0 0 0 582 73" fill="none" stroke="#3b82f6" stroke-width="2" marker-end="url(#arr501blue)"/>
  <line x1="440" y1="185" x2="480" y2="185" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#arr501blue)"/>
  <text x="382" y="201" font-size="11" fill="currentColor" text-anchor="middle">-R</text>
  <text x="646" y="201" font-size="11" fill="currentColor" text-anchor="middle">+R</text>
  <text x="604" y="65" font-size="11" font-weight="600" fill="#3b82f6">Γ_R (→ 0 as R→∞)</text>
  <!-- Poles on imaginary axis -->
  <text x="515" y="150" font-size="14" font-weight="700" fill="#ef4444" text-anchor="middle">×</text>
  <text x="526" y="148" font-size="10.5" fill="#ef4444">z = ia</text>
  <text x="515" y="102" font-size="14" font-weight="700" fill="#ef4444" text-anchor="middle">×</text>
  <text x="526" y="100" font-size="10.5" fill="#ef4444">z = ib</text>
  <text x="515" y="216" font-size="14" font-weight="700" fill="currentColor" opacity="0.5" text-anchor="middle">×</text>
  <text x="528" y="216" font-size="10" fill="currentColor" opacity="0.6">-ia (excluded)</text>
  <text x="515" y="238" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">∫₋∞^∞ f(x)dx = 2πi Σ Res(upper half-plane)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Standard contours for evaluating real trigonometric integrals (unit circle) and improper rational integrals with poles on the imaginary axis (upper semicircle).</figcaption>
</figure>

#### Worked Problem 2.1 — Unit-Circle Contour Integral

**Problem:** Evaluate \(I = \int_0^{2\pi} \frac{d\theta}{5 + 4\sin\theta}\).

- **Substitute:** \(z = e^{i\theta}\), \(d\theta = \frac{dz}{iz}\), \(\sin\theta = \frac{z - z^{-1}}{2i}\):
  $$I = \oint_{|z|=1} \frac{dz/(iz)}{5 + 4\cdot\frac{z - z^{-1}}{2i}} = \oint_{|z|=1} \frac{dz}{2z^2 + 5iz - 2} = \frac{1}{2}\oint_{|z|=1} \frac{dz}{(z + 2i)(z + \tfrac{i}{2})}$$
- **Check poles:** \(z_1 = -2i\) (\(|z_1| = 2 > 1\), outside) and \(z_2 = -\frac{i}{2}\) (\(|z_2| = 0.5 < 1\), inside).
- **Residue at \(z_2 = -i/2\):**
  $$\operatorname{Res}_{z=-i/2} \frac{1}{2(z+2i)(z+i/2)} = \frac{1}{2(-i/2 + 2i)} = \frac{1}{3i}$$
- **Apply Residue Theorem:** \(I = 2\pi i \cdot \frac{1}{3i} = \frac{2\pi}{3}\).
- **Answer:** \(I = \dfrac{2\pi}{3}\).

#### Worked Problem 2.2 — Semicircular Contour with Poles on Imaginary Axis

**Problem:** Evaluate \(I = \int_0^\infty \frac{dx}{(x^2 + 1)(x^2 + 4)}\).

- **Symmetry:** The integrand is even, so \(I = \frac{1}{2}\int_{-\infty}^{\infty} \frac{dx}{(x^2+1)(x^2+4)}\).
- **Complexify:** Let \(f(z) = \frac{1}{(z^2+1)(z^2+4)}\) around the upper semicircle \(C_R = [-R, R] \cup \Gamma_R\). Simple poles in the upper half-plane (both on the imaginary axis): \(z = i\) and \(z = 2i\).
- **Residues:**
  $$\operatorname{Res}_{z=i} f(z) = \lim_{z\to i} \frac{1}{(z+i)(z^2+4)} = \frac{1}{(2i)(3)} = \frac{1}{6i}$$
  $$\operatorname{Res}_{z=2i} f(z) = \lim_{z\to 2i} \frac{1}{(z^2+1)(z+2i)} = \frac{1}{(-3)(4i)} = -\frac{1}{12i}$$
- **Residue Theorem** (as \(R\to\infty\), \(\int_{\Gamma_R} f(z)\,dz \to 0\) since \(\deg Q - \deg P = 4 \ge 2\)):
  $$\int_{-\infty}^{\infty} \frac{dx}{(x^2+1)(x^2+4)} = 2\pi i\left(\frac{1}{6i} - \frac{1}{12i}\right) = 2\pi\left(\frac{1}{12}\right) = \frac{\pi}{6}$$
- **Answer:** \(I = \dfrac{1}{2}\cdot\dfrac{\pi}{6} = \dfrac{\pi}{12}\).

---

### Module 3 Notes — Numerical Solution of Algebraic & Transcendental Equations

To solve \(f(x) = 0\) iteratively when closed-form solutions are unavailable:

| Method | Type | Iteration Formula | Order of Convergence | Guaranteed Convergence? |
|---|---|---|---|---|
| **Bisection** | Bracketing | \(x_{n+1} = \dfrac{a_n + b_n}{2}\) | Linear (\(p = 1\), rate \(0.5\)) | Yes, if \(f(a)f(b) < 0\) |
| **Regula–Falsi** | Bracketing | \(x_{n+1} = \dfrac{a_n f(b_n) - b_n f(a_n)}{f(b_n) - f(a_n)}\) | Linear (\(p = 1\), superlinear rare) | Yes, if \(f(a)f(b) < 0\) |
| **Secant** | Open | \(x_{n+1} = \dfrac{x_{n-1} f(x_n) - x_n f(x_{n-1})}{f(x_n) - f(x_{n-1})}\) | Superlinear (\(p \approx 1.618\)) | No |
| **Newton–Raphson** | Open | \(x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}\) | Quadratic (\(p = 2\)) | No (fails near \(f'(x)=0\)) |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 235" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr501c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Panel 1: Bisection -->
  <text x="115" y="22" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Bisection Method</text>
  <line x1="25" y1="145" x2="210" y2="145" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr501c)"/>
  <line x1="40" y1="200" x2="40" y2="40" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr501c)"/>
  <path d="M 55 190 Q 115 160 190 55" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <line x1="65" y1="145" x2="65" y2="181" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="180" y1="145" x2="180" y2="69" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="3,2"/>
  <circle cx="65" cy="145" r="3" fill="#ef4444"/><text x="61" y="138" font-size="10.5" fill="#ef4444">a</text>
  <circle cx="180" cy="145" r="3" fill="#ef4444"/><text x="177" y="138" font-size="10.5" fill="#ef4444">b</text>
  <circle cx="122" cy="145" r="3.5" fill="#10b981"/><text x="110" y="160" font-size="10.5" fill="#10b981">x₁=(a+b)/2</text>
  <circle cx="128" cy="145" r="3" fill="#f59e0b"/><text x="128" y="135" font-size="9.5" fill="#f59e0b">root</text>
  <text x="115" y="218" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.78">Halves interval each step (p = 1)</text>
  <!-- Panel 2: Regula-Falsi -->
  <text x="340" y="22" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Regula–Falsi (False Position)</text>
  <line x1="250" y1="145" x2="435" y2="145" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr501c)"/>
  <line x1="265" y1="200" x2="265" y2="40" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr501c)"/>
  <path d="M 280 190 Q 340 160 415 55" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <line x1="290" y1="181" x2="405" y2="69" stroke="#8b5cf6" stroke-width="1.8" stroke-dasharray="5,2"/>
  <circle cx="290" cy="181" r="3" fill="#ef4444"/>
  <circle cx="405" cy="69" r="3" fill="#ef4444"/>
  <circle cx="327" cy="145" r="3.5" fill="#10b981"/><text x="307" y="160" font-size="10.5" fill="#10b981">x₁ (chord)</text>
  <circle cx="353" cy="145" r="3" fill="#f59e0b"/><text x="357" y="138" font-size="9.5" fill="#f59e0b">root</text>
  <text x="340" y="218" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.78">Uses secant chord across bracket</text>
  <!-- Panel 3: Newton-Raphson -->
  <text x="565" y="22" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Newton–Raphson Method</text>
  <line x1="475" y1="145" x2="660" y2="145" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr501c)"/>
  <line x1="490" y1="200" x2="490" y2="40" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr501c)"/>
  <path d="M 505 190 Q 565 160 640 55" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <line x1="628" y1="145" x2="628" y2="71" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="628" y1="71" x2="584" y2="145" stroke="#10b981" stroke-width="1.8"/>
  <circle cx="628" cy="145" r="3" fill="#ef4444"/><text x="624" y="160" font-size="10.5" fill="#ef4444">x₀</text>
  <circle cx="584" cy="145" r="3.5" fill="#10b981"/><text x="578" y="160" font-size="10.5" fill="#10b981">x₁</text>
  <circle cx="574" cy="145" r="3" fill="#f59e0b"/><text x="546" y="136" font-size="9.5" fill="#f59e0b">root</text>
  <text x="608" y="95" font-size="9.5" fill="#10b981">tangent</text>
  <text x="565" y="218" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.78">Follows tangent line (p = 2, fast)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Geometric comparison of Bisection, Regula–Falsi, and Newton–Raphson root-finding algorithms.</figcaption>
</figure>

#### Gauss–Seidel Iterative Method (Linear Systems)

For a strictly diagonally dominant linear system \(|a_{ii}| > \sum_{j \neq i} |a_{ij}|\), rewrite each equation for its diagonal variable and **immediately substitute the latest updated values** in the same iteration:

$$x_i^{(k+1)} = \frac{1}{a_{ii}}\left(b_i - \sum_{j < i} a_{ij} x_j^{(k+1)} - \sum_{j > i} a_{ij} x_j^{(k)}\right)$$

#### Worked Problem 3.1 — Newton–Raphson Method

**Problem:** Find the positive real root of \(f(x) = x^3 - 2x - 5 = 0\) correct to 4 decimal places starting at \(x_0 = 2\).

- **Derivative:** \(f'(x) = 3x^2 - 2\).
- **Formula:** \(x_{n+1} = x_n - \dfrac{x_n^3 - 2x_n - 5}{3x_n^2 - 2}\).
- **Step-by-step iterations:**
  - \(n=0\): \(f(2) = -1,\; f'(2) = 10 \implies x_1 = 2 - \frac{-1}{10} = 2.10000\)
  - \(n=1\): \(f(2.1) = 0.061,\; f'(2.1) = 11.23 \implies x_2 = 2.1 - \frac{0.061}{11.23} = 2.09457\)
  - \(n=2\): \(f(2.09457) = 0.000186,\; f'(2.09457) = 11.1616 \implies x_3 = 2.09455\)
- **Answer:** \(x \approx 2.0946\) (quadratic convergence reaches 5-decimal accuracy in just 3 iterations!).

#### Worked Problem 3.2 — Gauss–Seidel Method

**Problem:** Solve \(10x + y + z = 12,\; 2x + 10y + z = 13,\; 2x + 2y + 10z = 14\) starting from \((0,0,0)\).

- **Check diagonal dominance:** \(10 > 1+1,\; 10 > 2+1,\; 10 > 2+2\). Satisfied!
- **Iteration equations:** \(x = \frac{12 - y - z}{10},\; y = \frac{13 - 2x - z}{10},\; z = \frac{14 - 2x - 2y}{10}\).

| Iteration | \(x\) | \(y\) | \(z\) |
|---|---|---|---|
| 1 | 1.20000 | 1.06000 | 0.94800 |
| 2 | 0.99920 | 1.00536 | 0.99909 |
| 3 | 0.99956 | 1.00018 | 1.00005 |
| 4 | 0.99998 | 1.00000 | 1.00000 |

- **Answer:** \(x = 1,\; y = 1,\; z = 1\).

---

### Module 4 Notes — Numerical Solution of Ordinary Differential Equations

Solving the first-order initial-value problem \(\dfrac{dy}{dx} = f(x, y),\; y(x_0) = y_0\) with step size \(h\):

| Method | Formula | Local Error |
|---|---|---|
| **Taylor's Series** | \(y(x_0+h) = y_0 + hy_0' + \frac{h^2}{2!}y_0'' + \frac{h^3}{3!}y_0''' + \cdots\) | \(O(h^{p+1})\) |
| **Euler's Method** | \(y_{n+1} = y_n + h f(x_n, y_n)\) | \(O(h^2)\) |
| **Modified Euler** | \(y_{n+1}^{(p)} = y_n + h f(x_n, y_n),\; y_{n+1}^{(c)} = y_n + \frac{h}{2}[f(x_n, y_n) + f(x_{n+1}, y_{n+1}^{(p)})]\) | \(O(h^3)\) |
| **RK-4 (Classical)** | \(y_{n+1} = y_n + \frac{1}{6}(k_1 + 2k_2 + 2k_3 + k_4)\) | \(O(h^5)\) |
| **Milne's Predictor** | \(y_{n+1}^{(p)} = y_{n-3} + \frac{4h}{3}(2f_{n-2} - f_{n-1} + 2f_n)\) | \(O(h^5)\) |
| **Milne's Corrector** | \(y_{n+1}^{(c)} = y_{n-1} + \frac{h}{3}(f_{n-1} + 4f_n + f_{n+1}^{(p)})\) | \(O(h^5)\) |

For **RK-4**:
$$k_1 = h f(x_n, y_n), \quad k_2 = h f\!\left(x_n + \tfrac{h}{2},\, y_n + \tfrac{k_1}{2}\right), \quad k_3 = h f\!\left(x_n + \tfrac{h}{2},\, y_n + \tfrac{k_2}{2}\right), \quad k_4 = h f(x_n + h,\, y_n + k_3)$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 640 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr501d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <line x1="65" y1="190" x2="590" y2="190" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr501d)"/>
  <line x1="80" y1="205" x2="80" y2="25" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr501d)"/>
  <text x="595" y="194" font-size="12" fill="currentColor">x</text>
  <text x="86" y="28" font-size="12" fill="currentColor">y</text>
  <!-- x_n and x_{n+1} vertical guides -->
  <line x1="170" y1="190" x2="170" y2="145" stroke="currentColor" stroke-width="0.9" stroke-dasharray="4,3"/>
  <line x1="450" y1="190" x2="450" y2="50" stroke="currentColor" stroke-width="0.9" stroke-dasharray="4,3"/>
  <text x="170" y="208" text-anchor="middle" font-size="11.5" fill="currentColor">xₙ</text>
  <text x="450" y="208" text-anchor="middle" font-size="11.5" fill="currentColor">xₙ₊₁ = xₙ + h</text>
  <line x1="170" y1="177" x2="450" y2="177" stroke="currentColor" stroke-width="0.9" opacity="0.6"/>
  <text x="310" y="172" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.75">step size h</text>
  <!-- True curve -->
  <path d="M 110 158 Q 270 142 520 35" fill="none" stroke="#3b82f6" stroke-width="2.5"/>
  <text x="526" y="39" font-size="11" font-weight="600" fill="#3b82f6">Exact y(x)</text>
  <!-- Euler tangent line (undershoots) -->
  <line x1="170" y1="145" x2="450" y2="112" stroke="#ef4444" stroke-width="2" stroke-dasharray="6,3"/>
  <circle cx="450" cy="112" r="4" fill="#ef4444"/>
  <text x="460" y="116" font-size="10.5" fill="#ef4444">Euler yₙ₊₁⁽ᵖ⁾ (slope m₁)</text>
  <!-- Modified Euler average slope line -->
  <line x1="170" y1="145" x2="450" y2="68" stroke="#10b981" stroke-width="2.2"/>
  <circle cx="450" cy="68" r="4" fill="#10b981"/>
  <text x="460" y="72" font-size="10.5" fill="#10b981">Modified Euler (avg slope)</text>
  <!-- True point -->
  <circle cx="450" cy="63" r="4" fill="#3b82f6"/>
  <text x="460" y="55" font-size="10" fill="#3b82f6">Exact y(xₙ₊₁)</text>
  <!-- Start point -->
  <circle cx="170" cy="145" r="4.5" fill="#f59e0b"/>
  <text x="120" y="139" font-size="11" fill="#f59e0b">(xₙ, yₙ)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: Comparison of Euler's predictor slope m₁ against Modified Euler's averaged slope (m₁ + m₂)/2 relative to the true ODE solution.</figcaption>
</figure>

#### Worked Problem 4.1 — Runge–Kutta 4th Order Method

**Problem:** Using RK-4, compute \(y(0.1)\) given \(\dfrac{dy}{dx} = x + y^2,\; y(0) = 1,\; h = 0.1\).

- \(k_1 = 0.1(0 + 1^2) = 0.100000\)
- \(k_2 = 0.1\!\left(0.05 + (1 + 0.05)^2\right) = 0.1(0.05 + 1.1025) = 0.115250\)
- \(k_3 = 0.1\!\left(0.05 + (1 + 0.057625)^2\right) = 0.1(0.05 + 1.118571) = 0.116857\)
- \(k_4 = 0.1\!\left(0.1 + (1 + 0.116857)^2\right) = 0.1(0.1 + 1.247370) = 0.134737\)
- \(y(0.1) = 1 + \frac{1}{6}(0.100000 + 2(0.115250) + 2(0.116857) + 0.134737) = 1 + \frac{0.698951}{6} = 1.116492\)
- **Answer:** \(y(0.1) \approx 1.1165\).

#### Worked Problem 4.2 — Milne's Predictor–Corrector Method

**Problem:** Given \(\frac{dy}{dx} = 1 + y^2\) with starting values \(y(0)=0,\; y(0.2)=0.2027,\; y(0.4)=0.4228,\; y(0.6)=0.6841\), find \(y(0.8)\) using Milne's method (\(h = 0.2\)).

- **Compute derivatives \(f_i = 1 + y_i^2\):** \(f_0 = 1.0000,\; f_1 = 1.0411,\; f_2 = 1.1788,\; f_3 = 1.4680\).
- **Predictor:**
  $$y_4^{(p)} = y_0 + \frac{4(0.2)}{3}(2f_1 - f_2 + 2f_3) = 0 + \frac{0.8}{3}(2.0822 - 1.1788 + 2.9360) = 1.0239$$
- **Evaluate \(f_4^{(p)}\):** \(1 + (1.0239)^2 = 2.0483\).
- **Corrector:**
  $$y_4^{(c)} = y_2 + \frac{0.2}{3}(f_2 + 4f_3 + f_4^{(p)}) = 0.4228 + \frac{0.2}{3}(1.1788 + 5.8720 + 2.0483) = 1.0294$$
- *(Exact value is \(\tan(0.8) = 1.0296\)!)*
- **Answer:** \(y(0.8) \approx 1.0294\).

---

### Module 5 Notes — Linear Programming Problem (LPP)

An LPP optimizes a linear objective \(Z = c_1 x_1 + c_2 x_2 + \dots + c_n x_n\) subject to linear constraints \(Ax \le b,\; x \ge 0\).

- **Feasible solution:** Satisfies all constraints and non-negativity.
- **Basic feasible solution (BFS):** Obtained by setting \(n - m\) non-basic variables to zero (corresponds to corner points/vertices).
- **Optimal solution:** A BFS that maximizes (or minimizes) \(Z\).
- **Degenerate solution:** One or more basic variables equal zero (in Transportation problems, fewer than \(m + n - 1\) occupied cells).

#### Simplex, Big-M & Duality

- **Standard form:** Convert \(\le\) to \(=\) by adding **slack** \(+s_i\); convert \(\ge\) by subtracting **surplus** \(-s_i\) and adding **artificial** \(+A_i\).
- **Big-M method:** Assign penalty \(-M\) (maximization) or \(+M\) (minimization) to each artificial variable in \(Z\) so the simplex pivots drive artificial variables out of the basis.
- **Optimality test:** For maximization, stop when all net evaluations \(\Delta_j = c_j - z_j \le 0\). Leaving variable = minimum non-negative ratio \(b_i / a_{ik}\) (\(a_{ik} > 0\)).
- **Duality rules:** Every primal LP (Max \(Z = c^T x\) s.t. \(Ax \le b, x \ge 0\)) has a dual (Min \(W = b^T y\) s.t. \(A^T y \ge c, y \ge 0\)). At optimality, \(Z^* = W^*\), and the dual variables give the **shadow prices** of the resources.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 640 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr501e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Axes: origin (80, 220), scale: x 0.22 px/unit, y 0.16 px/unit -->
  <line x1="65" y1="220" x2="575" y2="220" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr501e)"/>
  <line x1="80" y1="235" x2="80" y2="22" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr501e)"/>
  <text x="580" y="224" font-size="12" fill="currentColor">x</text>
  <text x="86" y="26" font-size="12" fill="currentColor">y</text>
  <!-- Feasible polygon: (0,0)->(80,220), (1500,0)->(410,220), (1000,500)->(300,140), (800,600)->(256,124), (0,600)->(80,124) -->
  <polygon points="80,220 410,220 300,140 256,124 80,124" fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="1.8"/>
  <!-- Constraint 1: x + 2y = 2000 -> (0,1000)=(80,60), (2000,0)=(520,220) -->
  <line x1="80" y1="60" x2="520" y2="220" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="415" y="168" font-size="10.5" fill="#3b82f6">x + 2y = 2000</text>
  <!-- Constraint 2: x + y = 1500 -> (0,1500) clipped to (300,140)..(410,220) -> (437,220)? wait scale x:0.22 y:0.16 => (300,1500-300) -->
  <!-- Wait let's make constraint line exact: x+y=1500 => (400,1100)=(168,44) to (1500,0)=(410,220) -->
  <line x1="168" y1="44" x2="410" y2="220" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="176" y="42" font-size="10.5" fill="#8b5cf6">x + y = 1500</text>
  <!-- Constraint 3: y = 600 -->
  <line x1="80" y1="124" x2="480" y2="124" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="484" y="128" font-size="10.5" fill="#f59e0b">y = 600</text>
  <!-- Iso-profit line Z=5500: 3x+5y=5500 => (0,1100)=(80,44), (1833,0)=(483,220) -->
  <line x1="80" y1="44" x2="483" y2="220" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="6,3"/>
  <text x="355" y="96" font-size="10.5" font-weight="600" fill="#ef4444">Iso-profit: Z* = 5500</text>
  <!-- Corner points -->
  <circle cx="80" cy="220" r="3.5" fill="currentColor"/><text x="64" y="236" font-size="10" fill="currentColor">O(0,0)</text>
  <circle cx="410" cy="220" r="3.5" fill="currentColor"/><text x="390" y="236" font-size="10" fill="currentColor">A(1500,0)</text>
  <circle cx="300" cy="140" r="5" fill="#ef4444"/><text x="310" y="137" font-size="10.5" font-weight="700" fill="#ef4444">B(1000,500) OPT</text>
  <circle cx="256" cy="124" r="3.5" fill="currentColor"/><text x="200" y="116" font-size="10" fill="currentColor">C(800,600)</text>
  <circle cx="80" cy="124" r="3.5" fill="currentColor"/><text x="28" y="127" font-size="10" fill="currentColor">D(0,600)</text>
  <text x="190" y="185" font-size="11.5" font-weight="600" fill="#10b981">Feasible Region</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Graphical LPP solution for Maximize Z = 3x + 5y. The optimal iso-profit line touches corner point B(1000, 500), giving Z* = 5500.</figcaption>
</figure>

#### Transportation Problem: VAM & MODI Method

A **balanced transportation problem** satisfies \(\sum_{i=1}^{m} s_i = \sum_{j=1}^{n} d_j\) (if unbalanced, add a dummy row/column with zero unit cost).

1. **Vogel's Approximation Method (VAM):** For each active row and column, compute the **penalty** = (second-lowest cost) − (lowest cost). Allocate the maximum feasible quantity to the lowest-cost cell in the row/column having the **largest penalty**. Repeat until all supply/demand is exhausted.
2. **MODI (\(u\)–\(v\)) Optimality Test** (non-degenerate case: occupied cells \(= m + n - 1\)):
   - Assign \(u_1 = 0\) and solve \(c_{ij} = u_i + v_j\) for all **occupied (basic)** cells.
   - For every **unoccupied (non-basic)** cell, compute \(d_{ij} = c_{ij} - (u_i + v_j)\).
   - If all \(d_{ij} \ge 0\), the solution is **optimal**. Otherwise, pick the most negative \(d_{ij}\), form a closed alternating \((+,-)\) loop through basic cells, shift \(\theta = \min\{\text{negative-corner allocations}\}\), and repeat.

#### Worked Problem 5.1 — Graphical LPP

**Problem:** Maximize \(Z = 3x + 5y\) subject to \(x + 2y \le 2000,\; x + y \le 1500,\; y \le 600,\; x,y \ge 0\).

| Corner Point | Coordinates \((x, y)\) | \(Z = 3x + 5y\) |
|---|---|---|
| O | \((0, 0)\) | 0 |
| A | \((1500, 0)\) | 4500 |
| **B** | **\((1000, 500)\)** | **5500 (Max)** |
| C | \((800, 600)\) | 5400 |
| D | \((0, 600)\) | 3000 |

- **Answer:** Maximum \(Z^* = 5500\) at \(x = 1000,\; y = 500\).

#### Worked Problem 5.2 — Balanced Transportation Problem (VAM + MODI)

**Problem:** Find the optimal shipping cost for the balanced table below (unit costs in ₹):

| Origin \ Dest | \(D_1\) | \(D_2\) | \(D_3\) | \(D_4\) | Supply |
|---|---|---|---|---|---|
| \(S_1\) | 19 | 30 | 50 | 10 | 7 |
| \(S_2\) | 70 | 30 | 40 | 60 | 9 |
| \(S_3\) | 40 | 8 | 70 | 20 | 18 |
| **Demand** | **5** | **8** | **7** | **14** | **34** |

- **Step 1 (VAM initial basic feasible solution):** Sequential highest-penalty allocations:
  1. Col \(D_2\) penalty \(= 30-8=22 \implies\) allocate **8** to \((3,2)\) [cost 8]; \(D_2\) satisfied.
  2. Col \(D_1\) penalty \(= 40-19=21 \implies\) allocate **5** to \((1,1)\) [cost 19]; \(D_1\) satisfied.
  3. Row \(S_3\) penalty \(= 70-20=50 \implies\) allocate **10** to \((3,4)\) [cost 20]; \(S_3\) satisfied.
  4. Col \(D_4\) penalty \(= 60-10=50 \implies\) allocate **2** to \((1,4)\) [cost 10]; \(S_1\) satisfied.
  5. Col \(D_4\) remaining \(= 2 \implies\) allocate **2** to \((2,4)\) [cost 60].
  6. Remaining cell \((2,3) \implies\) allocate **7** [cost 40].
  - Basic cells \(= 6 = m + n - 1 = 3 + 4 - 1\) (non-degenerate).
  - Initial cost \(= 5(19)+2(10)+7(40)+2(60)+8(8)+10(20) = \text{₹}779\).
- **Step 2 (MODI Iteration 1):** Set \(u_1 = 0 \implies v_1=19,\; v_4=10,\; u_2=50,\; v_3=-10,\; u_3=10,\; v_2=-2\).
  - Unoccupied cell evaluations \(d_{ij} = c_{ij}-(u_i+v_j)\): \(d_{12}=32,\; d_{13}=60,\; d_{21}=1,\; \mathbf{d_{22}=-18},\; d_{31}=11,\; d_{33}=70\).
  - Most negative is \((2,2)\). Form closed loop \((2,2)^+ \to (2,4)^- \to (3,4)^+ \to (3,2)^-\). Shift \(\theta = \min(2, 8) = 2\).
- **Step 3 (MODI Iteration 2 — Optimality Check):** New allocations: \((1,1)=5,\; (1,4)=2,\; (2,2)=2,\; (2,3)=7,\; (3,2)=6,\; (3,4)=12\).
  - Recompute \(u_1=0 \implies v_1=19,\; v_4=10,\; u_3=10,\; v_2=-2,\; u_2=32,\; v_3=8\).
  - All \(d_{ij} > 0\): \(d_{12}=32,\; d_{13}=42,\; d_{21}=19,\; d_{24}=18,\; d_{31}=11,\; d_{33}=52\). Hence **optimal**!
  - Optimal cost \(= 779 - 2(18) = \mathbf{\text{₹}743}\).
- **Answer:** Minimum transportation cost = **₹743**.

---

## Practice Problems

1. *(Module 1)* Show that \(v(x,y) = \sinh x \cos y\) is harmonic and find the corresponding analytic function \(f(z)\).
   **Answer:** \(f(z) = i\sinh z + C\) (or \(-\sin(iz) + C\)).
2. *(Module 2)* Evaluate \(\displaystyle \oint_{|z|=2} \frac{z^2 + 1}{(z - 1)^2(z + 3)}\,dz\) using Cauchy's integral formula / residue theorem.
   **Answer:** \(\dfrac{3\pi i}{4}\).
3. *(Module 3)* Find the root of \(x^3 - x - 1 = 0\) in \([1, 2]\) after 4 iterations of the Bisection method.
   **Answer:** \(x_4 = 1.3125\) (exact root \(\approx 1.3247\)).
4. *(Module 4)* Use Modified Euler's method (\(h = 0.1\)) to find \(y(0.1)\) for \(\frac{dy}{dx} = x + y,\; y(0) = 1\).
   **Answer:** \(y(0.1) \approx 1.1105\) (exact: \(1.1103\)).
5. *(Module 5)* Write the dual of: Minimize \(Z = 4x_1 + 3x_2\) subject to \(2x_1 + x_2 \ge 10,\; x_1 + 2x_2 \ge 8,\; x_1, x_2 \ge 0\), and solve it.
   **Answer:** Dual: Max \(W = 10y_1 + 8y_2\) s.t. \(2y_1 + y_2 \le 4,\; y_1 + 2y_2 \le 3,\; y_1,y_2 \ge 0\); \(Z^* = W^* = \dfrac{64}{3}\) at \((x_1, x_2) = (4, 2)\).
