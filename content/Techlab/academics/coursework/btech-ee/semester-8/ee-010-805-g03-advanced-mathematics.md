---
title: "EE 010 805 G03 — Advanced Mathematics"
linkTitle: "Advanced Mathematics"
weight: 120
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 805 G03 — Advanced Mathematics (4 credits)."
tags: ["B.Tech EE", "Semester 8", "Open / Global Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---

{{< katex >}}

- **Course Code:** `EE 010 805 G03`
- **Semester:** Semester 8
- **Category:** Open / Global Elective
- **Credits:** 4
- **Teaching Scheme:** 2 hour Lecturer and 2 hour Tutorial/week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 114–115)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

(Global Elective)

### Module 1 — (12 Hours)

Green's Function
Heavisides, unit step function – Derivative of unit step function – Dirac delta function –
properties of delta function – Derivatives of delta function – testing functions – symbolic function
– symbolic derivatives – inverse of differential operator – Green's function – initial value
problems – boundary value problems – simple cases only

### Module 2 — (12 Hours)

Integral Equations
Definition of Volterra and Fredholm Integral equations – conversion of a linear differential
equation into an integral equation – conversion of boundary value problem into an integral
equation using Green's function – solution of Fredhlom integral equation with separable Kernels
– Integral equations of convolution type – Neumann series solution.

### Module 3 — (12 Hours)

Gamma, Beta functions
Gamma function, Beta function – Relation between them – their transformations – use of them in
the evaluation certain integrals – Dirichlet's integral – Liouville's extension of Dirichlet's
theorem – Elliptic integral – Error function.

### Module 4 — (12 Hours)

Power Series solution of differential equation
The power series method – Legendre's Equation – Legendre's polynomial – Rodrigues formula –
generating function – Bessel's equation – Bessel's function of the first kind – Orthogonality of
Legendre's Polynomials and Bessel's functions.

### Module 5 — (12 Hours)

Numerical solution of partial differential equations
Classification of second order equations- Finite difference approximations to partial derivatives –
solution of Laplace and Poisson's equations by finite difference method – solution of one
dimensional heat equation by Crank – Nicolson method – solution one dimensional wave
equation.

Text Book.

S.S Sasthri, "Introductory methods of Numerical Analysis",Prentice Hall of India.

## References

1. Ram P.Kanwal, Linear Integral Equation, Academic Press, New York.
2. Allen C.Pipkin, Springer, A Course on Integral Equations, Verlag.
3. H.K.Dass, Advanced Engg. Mathematics, S.Chand.

4. Michael D.Greenberge, Advanced Engg. Mathematics, Pearson Edn. Asia.
5. B.S.Grewal, Numrical methods in Engg.&science, Khanna Publishers.
6. R.F. Hoskins, Generalized functions, John Wiley and Sons.
7. Bernard Friedman, Principles and Techniques of Applied Mathematics, John Wiley and sons
8. James P.Keener, Principles of Applied Mathematics, Addison Wesley.
9. P.Kandasamy, K.Thilagavathy, K.Gunavathy Numerical methods, S.Chand & c

---

## Comprehensive Lecture Notes & Worked Problems

This course equips electrical engineers with advanced analytical and numerical tools used across electromagnetics, power-system transients, quantum/solid-state devices, control systems, and finite-difference field computation: **generalized functions & Green's functions**, **integral equations**, **special functions**, **orthogonal polynomials/Bessel functions**, and **PDE finite-difference methods**.

---

### 1. Generalized Functions & Green's Functions (Syllabus Module 1)

#### 1.1 Heaviside Unit Step & Dirac Delta Distributions

The **Heaviside unit step function** models sudden switching at \(t = a\):

$$H(t - a) = \begin{cases} 0, &amp; t &lt; a \\ 1, &amp; t &gt; a \end{cases}$$

In the sense of **distributions (symbolic functions)** acting on smooth, compactly supported **testing functions** \(\phi(t) \in C_c^\infty(\mathbb{R})\), the **Dirac delta function** \(\delta(t - a)\) is defined as the symbolic derivative of \(H(t - a)\):

$$\int_{-\infty}^{\infty} \delta(t - a)\,\phi(t)\,dt = \phi(a) \qquad \Longleftrightarrow \qquad \frac{d}{dt}H(t - a) = \delta(t - a)$$

**Essential Properties of \(\delta(t)\) and its Derivatives:**

| Property | Identity |
|---|---|
| Sifting Property | \(\displaystyle\int_{-\infty}^{\infty} f(t)\,\delta(t - a)\,dt = f(a)\) |
| Scaling | \(\delta(at) = \dfrac{1}{|a|}\,\delta(t) \quad (a \neq 0)\) |
| Even Symmetry | \(\delta(-t) = \delta(t)\) |
| Composition | \(\delta\bigl(g(t)\bigr) = \displaystyle\sum_{i} \frac{\delta(t - t_i)}{|g'(t_i)|}\) where \(g(t_i) = 0, g'(t_i) \neq 0\) |
| \(n\)-th Symbolic Derivative | \(\displaystyle\int_{-\infty}^{\infty} \delta^{(n)}(t - a)\,\phi(t)\,dt = (-1)^n \phi^{(n)}(a)\) |

For a function \(f(t)\) with a jump discontinuity \(\Delta f_a = f(a^+) - f(a^-)\) at \(t = a\), its symbolic derivative equals its classical derivative plus an impulse:

$$f'(t) = f'_{\text{classical}}(t) + \bigl[f(a^+) - f(a^-)\bigr]\,\delta(t - a)$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="125" y="22" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Heaviside Step H(t - a)</text>
  <line x1="25" y1="165" x2="225" y2="165" stroke="currentColor" stroke-width="1.3"/>
  <line x1="65" y1="45" x2="65" y2="185" stroke="currentColor" stroke-width="1.3"/>
  <polyline points="30,165 125,165 125,75 215,75" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <text x="125" y="180" text-anchor="middle" font-size="10" fill="currentColor">a</text>
  <text x="53" y="79" font-size="10" fill="currentColor">1</text>
  <text x="125" y="205" text-anchor="middle" font-size="9.5" opacity="0.8" fill="currentColor">dH/dt = &#948;(t - a)</text>
  <text x="390" y="22" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Pulse &#8594; Dirac Delta &#948;(t - a)</text>
  <line x1="285" y1="165" x2="495" y2="165" stroke="currentColor" stroke-width="1.3"/>
  <line x1="330" y1="45" x2="330" y2="185" stroke="currentColor" stroke-width="1.3"/>
  <rect x="360" y="128" width="60" height="37" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="4 2"/>
  <rect x="378" y="88" width="24" height="77" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.5"/>
  <line x1="390" y1="165" x2="390" y2="48" stroke="#ef4444" stroke-width="2.6"/>
  <polygon points="384,56 390,42 396,56" fill="#ef4444"/>
  <text x="390" y="180" text-anchor="middle" font-size="10" fill="currentColor">a</text>
  <text x="430" y="118" font-size="9.5" fill="#f59e0b">1/&#949;</text>
  <text x="405" y="55" font-size="9.5" font-weight="600" fill="#ef4444">area = 1</text>
  <text x="390" y="205" text-anchor="middle" font-size="9.5" opacity="0.8" fill="currentColor">&#949; &#8594; 0&#8314;</text>
  <text x="655" y="22" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Green's Function G(x, &#958;)</text>
  <line x1="555" y1="165" x2="755" y2="165" stroke="currentColor" stroke-width="1.3"/>
  <line x1="570" y1="45" x2="570" y2="185" stroke="currentColor" stroke-width="1.3"/>
  <polyline points="570,165 675,65 735,165" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="2.4"/>
  <line x1="675" y1="65" x2="675" y2="165" stroke="#8b5cf6" stroke-width="1.2" stroke-dasharray="3 2"/>
  <text x="570" y="180" text-anchor="middle" font-size="10" fill="currentColor">0</text>
  <text x="675" y="180" text-anchor="middle" font-size="10" fill="#8b5cf6">&#958;</text>
  <text x="735" y="180" text-anchor="middle" font-size="10" fill="currentColor">1</text>
  <text x="675" y="54" text-anchor="middle" font-size="9.5" fill="#8b5cf6">&#958;(1-&#958;)</text>
  <text x="655" y="205" text-anchor="middle" font-size="9.5" opacity="0.8" fill="currentColor">-y'' = &#948;(x - &#958;), y(0)=y(1)=0</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Heaviside step function, impulse sequence converging to Dirac delta, and the triangular Green's function for the Dirichlet string BVP.</figcaption></figure>

#### 1.2 Inverse Differential Operator & Green's Function

Consider a linear self-adjoint operator \(L\) with homogeneous boundary conditions on \([a, b]\): \(Ly = f(x)\). The **Green's function** \(G(x, \xi)\) is the impulse response satisfying:

$$L_x G(x, \xi) = \delta(x - \xi)$$

plus the homogeneous boundary conditions. The solution is the superposition integral (inverse operator \(L^{-1}\)):

$$y(x) = L^{-1}f(x) = \int_a^b G(x, \xi)\,f(\xi)\,d\xi$$

**Construction Rules for 2nd-Order BVP** \(\bigl[p(x)y'\bigr]' + q(x)y = -f(x)\) on \([a, b]\):
1. Satisfies \(LG = 0\) for \(x \neq \xi\) (use two homogeneous solutions \(y_1(x)\) satisfying BC at \(a\) and \(y_2(x)\) satisfying BC at \(b\)).
2. **Continuity** at \(x = \xi\): \(G(\xi^+, \xi) = G(\xi^-, \xi)\).
3. **Jump in first derivative** at \(x = \xi\): \(\left.\dfrac{\partial G}{\partial x}\right|_{\xi^+} - \left.\dfrac{\partial G}{\partial x}\right|_{\xi^-} = -\dfrac{1}{p(\xi)}\).
4. **Symmetry** (self-adjoint case): \(G(x, \xi) = G(\xi, x)\).

#### Worked Problem 1.1 — Symbolic Derivatives & Sifting (Module 1)

**Given:** Evaluate (a) the distributional derivative of \(f(t) = e^{-t}H(t - 1)\), and (b) \(\displaystyle I = \int_{-2}^{5} (t^3 + 2t)\,\delta'(t - 2)\,dt\).

**Step-by-Step:**
- **(a)** Product rule with \(H'(t-1) = \delta(t-1)\):
  $$f'(t) = -e^{-t}H(t - 1) + e^{-t}\delta(t - 1) = -e^{-t}H(t - 1) + e^{-1}\delta(t - 1)$$
- **(b)** Since \(a = 2 \in (-2, 5)\) and \(\phi(t) = t^3 + 2t \implies \phi'(t) = 3t^2 + 2\):
  $$I = (-1)^1 \phi'(2) = -\bigl(3(2)^2 + 2\bigr) = -14$$

**Answer:** (a) \(f'(t) = -e^{-t}H(t-1) + e^{-1}\delta(t-1)\); (b) \(I = -14\).

#### Worked Problem 1.2 — Green's Function for a BVP (Module 1)

**Given:** Construct Green's function for \(y'' = -f(x)\) on \([0, 1]\) with \(y(0) = 0, y(1) = 0\), and solve for \(f(x) = x\).

**Step 1 — Homogeneous Solutions & Continuity:**
\(y_1(x) = x\) (satisfies \(y_1(0)=0\)) and \(y_2(x) = 1 - x\) (satisfies \(y_2(1)=0\)). So:
$$G(x, \xi) = \begin{cases} A(\xi)\,x, &amp; 0 \le x \le \xi \\ B(\xi)\,(1-x), &amp; \xi \le x \le 1 \end{cases}$$
Continuity: \(A\xi = B(1-\xi)\). Jump condition (since \(p(x)=1\)): \(-B - A = -1 \implies A + B = 1\).
Solving gives \(A = 1 - \xi\), \(B = \xi\):
$$G(x, \xi) = \begin{cases} x(1-\xi), &amp; 0 \le x \le \xi \\ \xi(1-x), &amp; \xi \le x \le 1 \end{cases}$$

**Step 2 — Solve for \(f(x) = x\):**
$$y(x) = \int_0^x \xi(1-x)\xi\,d\xi + \int_x^1 x(1-\xi)\xi\,d\xi = (1-x)\frac{x^3}{3} + x\left[\frac{1}{2}-\frac{1}{3} - \frac{x^2}{2} + \frac{x^3}{3}\right] = \frac{x - x^3}{6}$$
*Check:* \(y''(x) = -x = -f(x)\), \(y(0) = 0\), \(y(1) = 0\). \(\checkmark\)

**Answer:** \(y(x) = \dfrac{x(1 - x^2)}{6}\).

---

### 2. Integral Equations (Syllabus Module 2)

#### 2.1 Classification: Volterra vs Fredholm Integral Equations

- **Fredholm Integral Equation (fixed limits \([a, b]\)):**
  $$\alpha(x) u(x) = f(x) + \lambda \int_a^b K(x, t)\,u(t)\,dt$$
- **Volterra Integral Equation (variable upper limit \(x\)):**
  $$\alpha(x) u(x) = f(x) + \lambda \int_a^x K(x, t)\,u(t)\,dt$$

If \(\alpha(x) = 0\), it is of the **first kind**; if \(\alpha(x) \neq 0\) (standard \(\alpha = 1\)), of the **second kind**. If \(f(x) = 0\), it is **homogeneous**.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="180" y="22" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Volterra Region (Variable Limit t &#8804; x)</text>
  <line x1="80" y1="165" x2="290" y2="165" stroke="currentColor" stroke-width="1.5"/>
  <line x1="80" y1="38" x2="80" y2="165" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="80,165 250,165 250,55" fill="rgba(59,130,246,0.20)" stroke="#3b82f6" stroke-width="2"/>
  <line x1="185" y1="165" x2="185" y2="97" stroke="#ef4444" stroke-width="2" stroke-dasharray="3 2"/>
  <text x="185" y="180" text-anchor="middle" font-size="10" fill="#ef4444">x</text>
  <text x="80" y="180" text-anchor="middle" font-size="10" fill="currentColor">a</text>
  <text x="250" y="180" text-anchor="middle" font-size="10" fill="currentColor">b</text>
  <text x="295" y="169" font-size="11" fill="currentColor">x</text>
  <text x="68" y="45" font-size="11" fill="currentColor">t</text>
  <text x="205" y="138" font-size="10.5" font-weight="600" fill="#3b82f6">t = x</text>
  <text x="550" y="22" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Fredholm Region (Fixed Limits [a, b])</text>
  <line x1="450" y1="165" x2="660" y2="165" stroke="currentColor" stroke-width="1.5"/>
  <line x1="450" y1="38" x2="450" y2="165" stroke="currentColor" stroke-width="1.5"/>
  <rect x="450" y="55" width="170" height="110" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="2"/>
  <line x1="555" y1="165" x2="555" y2="55" stroke="#ef4444" stroke-width="2" stroke-dasharray="3 2"/>
  <text x="555" y="180" text-anchor="middle" font-size="10" fill="#ef4444">x</text>
  <text x="450" y="180" text-anchor="middle" font-size="10" fill="currentColor">a</text>
  <text x="620" y="180" text-anchor="middle" font-size="10" fill="currentColor">b</text>
  <text x="436" y="60" font-size="10" fill="currentColor">b</text>
  <text x="665" y="169" font-size="11" fill="currentColor">x</text>
  <text x="438" y="45" font-size="11" fill="currentColor">t</text>
  <text x="515" y="108" font-size="10" font-weight="600" fill="#10b981">a &#8804; t &#8804; b</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Integration domains in the (x, t)-plane distinguishing causal Volterra equations from boundary-value Fredholm equations.</figcaption></figure>

#### 2.2 Conversions & Solution Techniques

- **IVP → Volterra Equation:** Repeatedly integrate using **Cauchy's formula**: \(\int_0^x \int_0^{t_1} u(t)\,dt\,dt_1 = \int_0^x (x - t)u(t)\,dt\).
- **BVP → Fredholm Equation:** Use the Green's function \(G(x, \xi)\): \(y'' + \lambda r(x) y = g(x)\) converts to \(y(x) = f(x) + \lambda \int_a^b G(x, \xi) r(\xi) y(\xi)\,d\xi\).
- **Separable (Degenerate) Kernel Method:** If \(K(x, t) = \sum_{k=1}^{n} g_k(x) h_k(t)\), substitute unknown constants \(c_k = \int_a^b h_k(t) u(t)\,dt\) to reduce the integral equation to an \(n \times n\) linear algebraic system \((\mathbf{I} - \lambda\mathbf{A})\mathbf{c} = \mathbf{f}\).
- **Convolution Type (Laplace Transform):** \(u(x) = f(x) + \lambda \int_0^x k(x-t)u(t)\,dt \implies U(s) = \dfrac{F(s)}{1 - \lambda K(s)}\).
- **Neumann Series (Successive Approximations):** Start with \(u_0(x) = f(x)\) and iterate \(u_{n+1}(x) = f(x) + \lambda \int K(x,t) u_n(t)\,dt\); converges uniformly when \(|\lambda|\,\|K\| &lt; 1\).

#### Worked Problem 2.1 — Convert an IVP to a Volterra Integral Equation (Module 2)

**Given:** \(y''(x) + y(x) = 0\) with \(y(0) = 1, y'(0) = 0\).

**Step-by-Step:**
1. Let \(y''(x) = u(x) \implies u(x) = -y(x)\).
2. Integrate twice from \(0\) to \(x\):
   $$y'(x) = y'(0) + \int_0^x u(t)\,dt = \int_0^x u(t)\,dt$$
   $$y(x) = y(0) + \int_0^x (x - t)u(t)\,dt = 1 + \int_0^x (x - t)u(t)\,dt$$
3. Substitute \(u(t) = -y(t)\):
   $$y(x) = 1 - \int_0^x (x - t)\,y(t)\,dt$$
*(Verification: \(y(x) = \cos x \implies 1 - \int_0^x (x-t)\cos t\,dt = 1 - (1 - \cos x) = \cos x\;\checkmark\).)*

**Answer:** \(y(x) = 1 - \displaystyle\int_0^x (x - t)\,y(t)\,dt\).

#### Worked Problem 2.2 — Fredholm Equation with Separable Kernel (Module 2)

**Given:** Solve \(u(x) = x + \lambda \displaystyle\int_0^1 (x + t)\,u(t)\,dt\).

**Step 1 — Define Constants:**
Let \(c_1 = \int_0^1 u(t)\,dt\) and \(c_2 = \int_0^1 t\,u(t)\,dt\). Then \(u(x) = (1 + \lambda c_1)x + \lambda c_2\).

**Step 2 — Algebraic System:**
- \(c_1 = \int_0^1 \bigl[(1 + \lambda c_1)t + \lambda c_2\bigr]\,dt = \frac{1}{2} + \frac{\lambda}{2}c_1 + \lambda c_2\)
- \(c_2 = \int_0^1 \bigl[(1 + \lambda c_1)t^2 + \lambda c_2 t\bigr]\,dt = \frac{1}{3} + \frac{\lambda}{3}c_1 + \frac{\lambda}{2}c_2\)

In matrix form:
$$\begin{bmatrix}1 - \lambda/2 &amp; -\lambda \\ -\lambda/3 &amp; 1 - \lambda/2\end{bmatrix}\begin{bmatrix}c_1 \\ c_2\end{bmatrix} = \begin{bmatrix}1/2 \\ 1/3\end{bmatrix}$$

**Step 3 — Determinant &amp; Eigenvalues:**
$$\Delta(\lambda) = \left(1 - \frac{\lambda}{2}\right)^2 - \frac{\lambda^2}{3} = 1 - \lambda - \frac{\lambda^2}{12}$$
Setting \(\Delta(\lambda) = 0\) gives characteristic values \(\lambda = -6 \pm 4\sqrt{3}\).

For \(\lambda = 1\): \(\Delta(1) = -1/12\), and Cramer's rule gives \(c_1 = \frac{(1/2)(1/2) + (1/3)}{-1/12} = -7\), \(c_2 = \frac{(1/2)(1/3) + (1/3)(1/2)}{-1/12} = -4\).
*(Check: \(u(x) = -6x - 4 \implies \int_0^1 (x+t)(-6t-4)\,dt = -7x - 4\), so \(x + (-7x - 4) = -6x - 4\;\checkmark\).)*

**Answer:** Eigenvalues \(\lambda = -6 \pm 4\sqrt{3}\); for \(\lambda = 1\), the unique solution is \(u(x) = -6x - 4\).

---

### 3. Gamma, Beta, Dirichlet, Elliptic & Error Functions (Syllabus Module 3)

#### 3.1 Core Definitions & Key Identities

| Special Function | Definition | Key Properties & Relations |
|---|---|---|
| **Gamma** \(\Gamma(n)\) | \(\displaystyle\int_0^\infty x^{n-1} e^{-x}\,dx \quad (n &gt; 0)\) | \(\Gamma(n+1) = n\Gamma(n)\), \(\Gamma(n+1) = n!\), \(\Gamma(\tfrac{1}{2}) = \sqrt{\pi}\), \(\Gamma(p)\Gamma(1-p) = \dfrac{\pi}{\sin p\pi}\) |
| **Beta** \(B(m, n)\) | \(\displaystyle\int_0^1 x^{m-1}(1-x)^{n-1}\,dx\) | \(B(m, n) = \dfrac{\Gamma(m)\Gamma(n)}{\Gamma(m+n)} = 2\displaystyle\int_0^{\pi/2}\sin^{2m-1}\theta\cos^{2n-1}\theta\,d\theta = \displaystyle\int_0^\infty \frac{x^{m-1}}{(1+x)^{m+n}}\,dx\) |
| **Error Function** | \(\operatorname{erf}(x) = \dfrac{2}{\sqrt{\pi}}\displaystyle\int_0^x e^{-t^2}\,dt\) | \(\operatorname{erf}(0) = 0\), \(\operatorname{erf}(\infty) = 1\), \(\operatorname{erfc}(x) = 1 - \operatorname{erf}(x)\) |
| **Elliptic Integral** | \(K(k) = \displaystyle\int_0^{\pi/2} \frac{d\theta}{\sqrt{1 - k^2\sin^2\theta}}\) | First kind \(F(\phi, k)\); second kind \(E(\phi, k) = \int_0^\phi \sqrt{1-k^2\sin^2\theta}\,d\theta\) |

**Dirichlet's Integral:** Over the region \(V: x, y, z \ge 0,\; x + y + z \le 1\):
$$\iiint_V x^{l-1} y^{m-1} z^{n-1}\,dx\,dy\,dz = \frac{\Gamma(l)\,\Gamma(m)\,\Gamma(n)}{\Gamma(l + m + n + 1)}$$

**Liouville's Extension:** Over \(h_1 \le x + y + z \le h_2\) (\(x, y, z \ge 0\)):
$$\iiint f(x+y+z)\,x^{l-1}y^{m-1}z^{n-1}\,dx\,dy\,dz = \frac{\Gamma(l)\Gamma(m)\Gamma(n)}{\Gamma(l+m+n)}\int_{h_1}^{h_2} f(u)\,u^{l+m+n-1}\,du$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="190" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Gamma Function &#915;(x) (Poles at 0, -1, -2)</text>
  <line x1="35" y1="120" x2="355" y2="120" stroke="currentColor" stroke-width="1.3"/>
  <line x1="205" y1="35" x2="205" y2="205" stroke="currentColor" stroke-width="1.3"/>
  <line x1="145" y1="35" x2="145" y2="205" stroke="#ef4444" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="85" y1="35" x2="85" y2="205" stroke="#ef4444" stroke-width="1" stroke-dasharray="3 3"/>
  <path d="M 213,42 C 218,108 242,108 265,105 C 292,102 315,78 332,40" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <path d="M 152,200 C 160,145 186,145 198,200" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <path d="M 92,42 C 102,96 128,96 138,42" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="200" y="133" font-size="9.5" fill="currentColor">0</text>
  <text x="265" y="133" font-size="9.5" fill="currentColor">1</text>
  <text x="320" y="133" font-size="9.5" fill="currentColor">3</text>
  <text x="140" y="133" font-size="9.5" fill="#ef4444">-1</text>
  <text x="80" y="133" font-size="9.5" fill="#ef4444">-2</text>
  <text x="570" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Error Function erf(x) &amp; erfc(x)</text>
  <line x1="415" y1="120" x2="735" y2="120" stroke="currentColor" stroke-width="1.3"/>
  <line x1="575" y1="38" x2="575" y2="200" stroke="currentColor" stroke-width="1.3"/>
  <line x1="415" y1="56" x2="735" y2="56" stroke="currentColor" stroke-width="0.9" stroke-dasharray="4 3" opacity="0.5"/>
  <line x1="415" y1="184" x2="735" y2="184" stroke="currentColor" stroke-width="0.9" stroke-dasharray="4 3" opacity="0.5"/>
  <path d="M 420,183 C 495,183 535,178 575,120 C 615,62 655,57 730,57" fill="none" stroke="#10b981" stroke-width="2.4"/>
  <path d="M 575,56 C 615,114 655,119 730,119" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="562" y="54" font-size="10" fill="currentColor">+1</text>
  <text x="562" y="192" font-size="10" fill="currentColor">-1</text>
  <text x="690" y="49" font-size="10" font-weight="600" fill="#10b981">erf(x)</text>
  <text x="688" y="112" font-size="10" font-weight="600" fill="#f59e0b">erfc(x)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Gamma function Γ(x) showing vertical asymptotes at non-positive integers (left) and error/complementary error functions (right).</figcaption></figure>

#### Worked Problem 3.1 — Beta–Gamma Evaluation of Improper & Trigonometric Integrals (Module 3)

**Given:** Evaluate (a) \(\displaystyle I_1 = \int_0^\infty x^4 e^{-x^2}\,dx\) and (b) \(\displaystyle I_2 = \int_0^{\pi/2} \sqrt{\tan\theta}\,d\theta\).

**Step-by-Step:**
- **(a)** Substitute \(t = x^2 \implies x = t^{1/2},\; dx = \frac{1}{2}t^{-1/2}\,dt\):
  $$I_1 = \frac{1}{2}\int_0^\infty t^{3/2} e^{-t}\,dt = \frac{1}{2}\Gamma\!\left(\frac{5}{2}\right) = \frac{1}{2}\cdot\frac{3}{2}\cdot\frac{1}{2}\sqrt{\pi} = \frac{3\sqrt{\pi}}{8} \approx 0.6647$$
- **(b)** Write \(\sqrt{\tan\theta} = \sin^{1/2}\theta\,\cos^{-1/2}\theta\), matching \(2m-1 = \frac{1}{2} \implies m = \frac{3}{4}\) and \(2n-1 = -\frac{1}{2} \implies n = \frac{1}{4}\):
  $$I_2 = \frac{1}{2}B\!\left(\frac{3}{4}, \frac{1}{4}\right) = \frac{1}{2}\frac{\Gamma(3/4)\Gamma(1/4)}{\Gamma(1)} = \frac{1}{2}\cdot\frac{\pi}{\sin(\pi/4)} = \frac{\pi}{\sqrt{2}} \approx 2.2214$$

**Answer:** \(I_1 = \dfrac{3\sqrt{\pi}}{8} \approx 0.6647\), \(\;I_2 = \dfrac{\pi}{\sqrt{2}} \approx 2.2214\).

#### Worked Problem 3.2 — Dirichlet's Integral for Octant Volume (Module 3)

**Given:** Find the volume of the positive octant of the ellipsoid \(\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2} \le 1\).

**Step-by-Step:** Set \(u = x^2/a^2, v = y^2/b^2, w = z^2/c^2\) so \(u + v + w \le 1\), \(dx = \frac{a}{2}u^{-1/2}du\), etc.
$$V = \frac{abc}{8}\iiint_{u+v+w\le 1} u^{-1/2}v^{-1/2}w^{-1/2}\,du\,dv\,dw = \frac{abc}{8}\frac{[\Gamma(1/2)]^3}{\Gamma(5/2)} = \frac{abc}{8}\frac{\pi^{3/2}}{\frac{3}{4}\pi^{1/2}} = \frac{\pi abc}{6}$$

**Answer:** Octant volume \(V = \dfrac{\pi abc}{6}\) (total ellipsoid volume \(= \frac{4}{3}\pi abc\)).

---

### 4. Power Series Solutions: Legendre & Bessel Functions (Syllabus Module 4)

#### 4.1 Legendre's Equation & Polynomials

$$(1 - x^2)y'' - 2xy' + n(n+1)y = 0$$

For non-negative integer \(n\), the polynomial solution \(P_n(x)\) satisfies \(P_n(1) = 1\) and is given by:
- **Rodrigues' Formula:** \(P_n(x) = \dfrac{1}{2^n n!}\dfrac{d^n}{dx^n}(x^2 - 1)^n\)
- **Generating Function:** \(\dfrac{1}{\sqrt{1 - 2xt + t^2}} = \displaystyle\sum_{n=0}^{\infty} P_n(x)\,t^n\)
- **First Four Polynomials:** \(P_0 = 1\), \(\;P_1 = x\), \(\;P_2 = \frac{1}{2}(3x^2 - 1)\), \(\;P_3 = \frac{1}{2}(5x^3 - 3x)\)
- **Orthogonality on \([-1, 1]\):**
  $$\int_{-1}^{1} P_m(x)\,P_n(x)\,dx = \begin{cases} 0, &amp; m \neq n \\ \dfrac{2}{2n+1}, &amp; m = n \end{cases}$$

#### 4.2 Bessel's Equation & Functions of the First Kind

$$x^2 y'' + xy' + (x^2 - \nu^2)y = 0$$

Using Frobenius' method around the regular singular point \(x = 0\):
$$J_\nu(x) = \sum_{k=0}^{\infty} \frac{(-1)^k}{k!\,\Gamma(\nu + k + 1)}\left(\frac{x}{2}\right)^{\nu + 2k}$$

- **Key Recurrence Identities:** \(\dfrac{d}{dx}[x^\nu J_\nu(x)] = x^\nu J_{\nu-1}(x)\); \(\;\dfrac{d}{dx}[x^{-\nu} J_\nu(x)] = -x^{-\nu} J_{\nu+1}(x)\); \(\;J_{\nu-1} + J_{\nu+1} = \dfrac{2\nu}{x}J_\nu\).
- **Orthogonality on \([0, a]\):** If \(\alpha_1, \alpha_2, \dots\) are the positive roots of \(J_\nu(\alpha) = 0\):
  $$\int_0^a x\,J_\nu\!\left(\frac{\alpha_m x}{a}\right)J_\nu\!\left(\frac{\alpha_n x}{a}\right)dx = \begin{cases} 0, &amp; m \neq n \\ \dfrac{a^2}{2}\bigl[J_{\nu+1}(\alpha_n)\bigr]^2, &amp; m = n \end{cases}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="190" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Legendre Polynomials P&#8320;..P&#8323; on [-1, 1]</text>
  <line x1="40" y1="120" x2="340" y2="120" stroke="currentColor" stroke-width="1.2"/>
  <line x1="190" y1="36" x2="190" y2="204" stroke="currentColor" stroke-width="1.2"/>
  <line x1="65" y1="50" x2="315" y2="50" stroke="#3b82f6" stroke-width="1.8"/>
  <line x1="65" y1="190" x2="315" y2="50" stroke="#10b981" stroke-width="2"/>
  <path d="M 65,50 Q 190,260 315,50" fill="none" stroke="#f59e0b" stroke-width="2"/>
  <path d="M 65,190 C 115,35 160,150 190,120 C 220,90 265,205 315,50" fill="none" stroke="#8b5cf6" stroke-width="2"/>
  <text x="65" y="133" text-anchor="middle" font-size="9.5" fill="currentColor">-1</text>
  <text x="315" y="133" text-anchor="middle" font-size="9.5" fill="currentColor">+1</text>
  <text x="198" y="47" font-size="9.5" fill="currentColor">+1</text>
  <text x="115" y="216" font-size="9.5" fill="#3b82f6">P&#8320;=1</text>
  <text x="165" y="216" font-size="9.5" fill="#10b981">P&#8321;=x</text>
  <text x="215" y="216" font-size="9.5" fill="#f59e0b">P&#8322;</text>
  <text x="255" y="216" font-size="9.5" fill="#8b5cf6">P&#8323;</text>
  <text x="570" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Bessel Functions J&#8320;(x) and J&#8321;(x)</text>
  <line x1="415" y1="120" x2="735" y2="120" stroke="currentColor" stroke-width="1.2"/>
  <line x1="430" y1="36" x2="430" y2="204" stroke="currentColor" stroke-width="1.2"/>
  <path d="M 430,50 C 460,50 480,100 502,120 C 525,142 542,155 568,148 C 595,140 612,110 640,100 C 668,90 692,122 720,126" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <path d="M 430,120 C 455,80 475,78 498,84 C 525,92 548,125 585,142 C 620,158 655,125 690,102 C 708,95 720,102 725,108" fill="none" stroke="#ef4444" stroke-width="2.2"/>
  <text x="502" y="135" text-anchor="middle" font-size="9" fill="#3b82f6">2.40</text>
  <text x="578" y="48" font-size="10" font-weight="600" fill="#3b82f6">J&#8320;(x)</text>
  <text x="645" y="48" font-size="10" font-weight="600" fill="#ef4444">J&#8321;(x)</text>
  <text x="575" y="216" text-anchor="middle" font-size="9.5" opacity="0.8" fill="currentColor">Decaying oscillations with non-uniform zeros</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: First four Legendre polynomials P₀–P₃ on [-1, 1] (left) and cylindrical Bessel functions J₀(x), J₁(x) (right).</figcaption></figure>

#### Worked Problem 4.1 — Rodrigues' Formula & Orthogonality / Bessel Series (Module 4)

**Given:** (a) Derive \(P_3(x)\) via Rodrigues' formula and evaluate \(\int_{-1}^1 P_2(x)^2\,dx\); (b) compute \(J_0(0.5)\) and \(J_1(0.5)\) to 5 decimal places.

**Step-by-Step:**
- **(a)** \(P_3(x) = \frac{1}{2^3 3!}\frac{d^3}{dx^3}(x^2-1)^3 = \frac{1}{48}\frac{d^3}{dx^3}(x^6 - 3x^4 + 3x^2 - 1) = \frac{1}{48}(120x^3 - 72x) = \frac{1}{2}(5x^3 - 3x)\).
  By orthogonality formula: \(\int_{-1}^1 P_2(x)^2\,dx = \frac{2}{2(2)+1} = \frac{2}{5} = 0.4\).
- **(b)** Using power series at \(x/2 = 0.25\):
  $$J_0(0.5) = 1 - \frac{0.25^2}{(1!)^2} + \frac{0.25^4}{(2!)^2} - \frac{0.25^6}{(3!)^2} = 1 - 0.0625 + 0.0009766 - 0.0000068 = 0.93847$$
  $$J_1(0.5) = 0.25 - \frac{0.25^3}{1!\,2!} + \frac{0.25^5}{2!\,3!} = 0.25 - 0.0078125 + 0.0000814 = 0.24227$$

**Answer:** \(P_3(x) = \frac{1}{2}(5x^3-3x)\), \(\int_{-1}^1 P_2^2\,dx = 0.4\), \(J_0(0.5) = 0.93847\), \(J_1(0.5) = 0.24227\).

---

### 5. Numerical Solution of Partial Differential Equations (Syllabus Module 5)

#### 5.1 Classification of 2nd-Order Linear PDEs

For \(A u_{xx} + B u_{xy} + C u_{yy} + \text{lower order} = 0\), compute discriminant \(\Delta = B^2 - 4AC\):
- **Elliptic (\(\Delta &lt; 0\)):** Laplace \(u_{xx} + u_{yy} = 0\), Poisson \(u_{xx} + u_{yy} = f(x,y)\) (steady-state fields).
- **Parabolic (\(\Delta = 0\)):** 1D Heat/Diffusion \(u_t = c^2 u_{xx}\).
- **Hyperbolic (\(\Delta &gt; 0\)):** 1D Wave \(u_{tt} = c^2 u_{xx}\).

#### 5.2 Finite Difference Stencils & Stability

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="125" y="22" text-anchor="middle" font-size="11.5" font-weight="600" fill="#3b82f6">Laplace 5-Point Star</text>
  <line x1="125" y1="55" x2="125" y2="165" stroke="#3b82f6" stroke-width="2"/>
  <line x1="70" y1="110" x2="180" y2="110" stroke="#3b82f6" stroke-width="2"/>
  <circle cx="125" cy="110" r="8" fill="#ef4444"/>
  <circle cx="125" cy="55" r="6" fill="#3b82f6"/>
  <circle cx="125" cy="165" r="6" fill="#3b82f6"/>
  <circle cx="70" cy="110" r="6" fill="#3b82f6"/>
  <circle cx="180" cy="110" r="6" fill="#3b82f6"/>
  <text x="140" y="102" font-size="9.5" font-weight="600" fill="#ef4444">-4u&#7522;,&#11388;</text>
  <text x="125" y="45" text-anchor="middle" font-size="9" fill="currentColor">u&#7522;,&#11388;&#8330;&#8321;</text>
  <text x="125" y="182" text-anchor="middle" font-size="9" fill="currentColor">u&#7522;,&#11388;&#8331;&#8321;</text>
  <text x="52" y="114" text-anchor="end" font-size="9" fill="currentColor">i-1</text>
  <text x="198" y="114" font-size="9" fill="currentColor">i+1</text>
  <text x="125" y="205" text-anchor="middle" font-size="9.5" opacity="0.8" fill="currentColor">Elliptic (steady state)</text>
  <text x="390" y="22" text-anchor="middle" font-size="11.5" font-weight="600" fill="#10b981">Crank–Nicolson (6-Point)</text>
  <line x1="330" y1="65" x2="450" y2="65" stroke="#10b981" stroke-width="2"/>
  <line x1="330" y1="150" x2="450" y2="150" stroke="#f59e0b" stroke-width="2"/>
  <line x1="330" y1="65" x2="330" y2="150" stroke="currentColor" stroke-width="1" stroke-dasharray="3 2"/>
  <line x1="390" y1="65" x2="390" y2="150" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2"/>
  <line x1="450" y1="65" x2="450" y2="150" stroke="currentColor" stroke-width="1" stroke-dasharray="3 2"/>
  <circle cx="330" cy="65" r="6" fill="#10b981"/>
  <circle cx="390" cy="65" r="7" fill="#10b981"/>
  <circle cx="450" cy="65" r="6" fill="#10b981"/>
  <circle cx="330" cy="150" r="6" fill="#f59e0b"/>
  <circle cx="390" cy="150" r="6" fill="#f59e0b"/>
  <circle cx="450" cy="150" r="6" fill="#f59e0b"/>
  <text x="466" y="69" font-size="9.5" fill="#10b981">n+1</text>
  <text x="466" y="154" font-size="9.5" fill="#f59e0b">n</text>
  <text x="390" y="182" text-anchor="middle" font-size="9.5" fill="currentColor">Unconditionally stable</text>
  <text x="390" y="205" text-anchor="middle" font-size="9.5" opacity="0.8" fill="currentColor">Parabolic (tridiagonal)</text>
  <text x="650" y="22" text-anchor="middle" font-size="11.5" font-weight="600" fill="#8b5cf6">1D Wave Explicit (5-Point)</text>
  <line x1="650" y1="55" x2="650" y2="165" stroke="#8b5cf6" stroke-width="1.8"/>
  <line x1="595" y1="110" x2="705" y2="110" stroke="#8b5cf6" stroke-width="1.8"/>
  <circle cx="650" cy="55" r="7" fill="#ef4444"/>
  <circle cx="595" cy="110" r="6" fill="#8b5cf6"/>
  <circle cx="650" cy="110" r="6" fill="#8b5cf6"/>
  <circle cx="705" cy="110" r="6" fill="#8b5cf6"/>
  <circle cx="650" cy="165" r="6" fill="#f59e0b"/>
  <text x="665" y="59" font-size="9.5" fill="#ef4444">n+1</text>
  <text x="716" y="114" font-size="9.5" fill="#8b5cf6">n</text>
  <text x="665" y="169" font-size="9.5" fill="#f59e0b">n-1</text>
  <text x="650" y="205" text-anchor="middle" font-size="9.5" opacity="0.8" fill="currentColor">Stable for CFL &#945; &#8804; 1</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Finite difference computational molecules for Laplace/Poisson, Crank–Nicolson 1D heat, and explicit 1D wave equations.</figcaption></figure>

- **Laplace (Standard 5-Point Formula):** \(u_{i,j} = \frac{1}{4}(u_{i-1,j} + u_{i+1,j} + u_{i,j-1} + u_{i,j+1})\) (for Poisson \(u_{xx}+u_{yy}=f\), subtract \(\frac{h^2}{4}f_{i,j}\)).
- **Crank–Nicolson Method** for \(u_t = c^2 u_{xx}\), with \(r = \dfrac{c^2 k}{h^2}\) (step \(h = \Delta x, k = \Delta t\)):
  $$-r\,u_{i-1}^{n+1} + 2(1 + r)\,u_i^{n+1} - r\,u_{i+1}^{n+1} = r\,u_{i-1}^n + 2(1 - r)\,u_i^n + r\,u_{i+1}^n$$
  **Unconditionally stable** and second-order accurate \(O(k^2 + h^2)\).
- **1D Wave Equation** \(u_{tt} = c^2 u_{xx}\), with Courant number \(\alpha = \dfrac{c k}{h}\):
  $$u_i^{n+1} = 2(1 - \alpha^2)u_i^n + \alpha^2(u_{i-1}^n + u_{i+1}^n) - u_i^{n-1}$$
  Stable for **CFL condition \(\alpha \le 1\)**. At \(t=0\), use \(u_i^1 = u_i^0 + k\,g(x_i) + \frac{\alpha^2}{2}(u_{i-1}^0 - 2u_i^0 + u_{i+1}^0)\).

#### Worked Problem 5.1 — 2D Laplace Equation via 5-Point Formula (Module 5)

**Given:** Square plate \([0, 3] \times [0, 3]\), mesh \(h = 1\), top edge (\(y=3\)) held at \(100^\circ\text{C}\), other three edges at \(0^\circ\text{C}\). Solve for the four interior nodes \(u_1(1,2), u_2(2,2), u_3(1,1), u_4(2,1)\).

**Step-by-Step:**
By vertical symmetry, \(u_1 = u_2\) and \(u_3 = u_4\). Applying the 5-point formula:
- At \(u_1\): \(4u_1 = 100 + 0 + u_2 + u_3 \implies 3u_1 - u_3 = 100\).
- At \(u_3\): \(4u_3 = u_1 + 0 + u_4 + 0 \implies 3u_3 - u_1 = 0 \implies u_1 = 3u_3\).

Substituting gives \(8u_3 = 100 \implies u_3 = 12.5^\circ\text{C}\), \(u_1 = 37.5^\circ\text{C}\).

**Answer:** \(u_1 = u_2 = 37.5^\circ\text{C}\), \(\;u_3 = u_4 = 12.5^\circ\text{C}\).

#### Worked Problem 5.2 — 1D Heat Equation via Crank–Nicolson Method (Module 5)

**Given:** Solve \(u_t = u_{xx}\) on \(0 \le x \le 1\) with \(u(0,t)=u(1,t)=0\), \(u(x,0) = \sin(\pi x)\). Take \(h = 0.25\), \(k = 1/32\) (\(r = k/h^2 = 0.5\)). Compute \(u\) at \(t = 1/32\).

**Step-by-Step:**
Interior nodes \(x = 0.25, 0.50, 0.75\) have \(u^0 = [0.7071, 1.0000, 0.7071]\).
With \(r = 0.5\), the Crank–Nicolson equation is:
$$-0.5\,u_{i-1}^1 + 3\,u_i^1 - 0.5\,u_{i+1}^1 = 0.5\,u_{i-1}^0 + 1.0\,u_i^0 + 0.5\,u_{i+1}^0$$
Right-hand sides:
- \(i=1\): \(0 + 0.7071 + 0.5(1.0) = 1.2071\)
- \(i=2\): \(0.5(0.7071) + 1.0 + 0.5(0.7071) = 1.7071\)

By symmetry (\(u_1^1 = u_3^1\)):
$$3u_1^1 - 0.5u_2^1 = 1.2071, \qquad -u_1^1 + 3u_2^1 = 1.7071$$
From eq. 2, \(u_2^1 = (1.7071 + u_1^1)/3\). Substituting into eq. 1:
$$\frac{17}{6}u_1^1 = 1.2071 + \frac{1.7071}{6} = 1.4916 \implies u_1^1 = u_3^1 = 0.5265, \qquad u_2^1 = 0.7445$$
*(Compare exact analytical value \(e^{-\pi^2/32}\sin(\pi x)\): \([0.5194, 0.7346, 0.5194]\) — error under 1.4%!)*

**Answer:** \(u(0.25, 1/32) = u(0.75, 1/32) = 0.5265\), \(\;u(0.50, 1/32) = 0.7445\).

---

## Practice Problems

1. **(Module 1)** Evaluate \(\displaystyle\int_{-\infty}^{\infty} e^{-2t}\,\delta(3t - 6)\,dt\) using the scaling and sifting properties of the Dirac delta.  
   *Answer:* \(\dfrac{1}{3}e^{-4} \approx 0.006105\).
2. **(Module 2)** Solve the convolution Volterra equation \(u(x) = 1 - \displaystyle\int_0^x u(t)\,dt\) using Laplace transforms.  
   *Answer:* \(u(x) = e^{-x}\).
3. **(Module 3)** Evaluate \(\displaystyle\int_0^1 x^3(1 - x)^2\,dx\) and \(\displaystyle\int_0^\infty \frac{x^2}{(1 + x)^5}\,dx\) using the Beta function.  
   *Answer:* \(B(4, 3) = \dfrac{1}{60}\); \(\;B(3, 2) = \dfrac{1}{12}\).
4. **(Module 4)** Verify the identity \(\dfrac{d}{dx}[J_0(x)] = -J_1(x)\) directly from the power series definitions.  
   *Answer:* Differentiating term-by-term shifts index \(k \to k-1\), yielding \(-J_1(x)\).
5. **(Module 5)** Classify the PDE \(u_{xx} + 4u_{xy} + 4u_{yy} - u_x = 0\), and state the maximum permissible time step \(k\) for solving \(u_{tt} = 9u_{xx}\) explicitly with \(h = 0.1\).  
   *Answer:* **Parabolic** (\(\Delta = 16 - 16 = 0\)); CFL gives \(k \le h/c = 0.1/3 = 0.0333\).
