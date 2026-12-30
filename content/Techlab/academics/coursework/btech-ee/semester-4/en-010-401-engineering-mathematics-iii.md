---
title: "EN 010 401 — Engineering Mathematics III"
linkTitle: "Engineering Mathematics III"
weight: 10
description: "MGU B.Tech EE (2010 Scheme) · Semester 4 · EN 010 401 — Engineering Mathematics III (4 credits)."
tags: ["B.Tech EE", "Semester 4", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EN 010 401`
- **Semester:** Semester 4
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hour tutorial per week
- **Note:** Common to all branches
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 15–16)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

Objectives: Apply standard methods of mathematical &statistical analysis

### Module 1 — Fourier series ( 12 hours)

Dirichlet conditions – Fourier series with period 2 π and 2l – Half range sine and cosine series –
Harmonic Analysis – r.m.s Value

### Module 2 — Fourier Transform ( 12 hours)

Statement of Fourier integral theorem – Fourier transforms – derivative of transforms- convolution
theorem (no proof) – Parsevals identity

### Module 3 — Partial differential equations ( 12 hours)

Formation by eliminating arbitrary constants and arbitrary functions – solution of Lagrange's equation –
Charpits method –solution of Homogeneous partical differential equations with constant coefficients

### Module 4 — Probability distribution ( 12 hours)

Concept of random variable , probability distribution – Bernoulli's trial – Discrete distribution – Binomial
distribution – its mean and variance- fitting of Binominal distribution – Poisson distribution as a limiting
case of Binominal distribution – its mean and variance – fitting of Poisson distribution – continuous
distribution- Uniform distribution – exponential distribution – its mean and variance – Normal
distribution – Standard normal curve- its properties

### Module 5 — Testing of hypothesis ( 12 hours)

Populations and Samples – Hypothesis – level of significance – type I and type II error – Large samples
tests – test of significance for single proportion, difference of proportion, single mean, difference of mean
– chi –square test for variance- F test for equality of variances for small samples

## References

1. Bali& Iyengar – A text books of Engg. Mathematics – Laxmi Publications Ltd.
2. M.K. Venkataraman – Engg. Mathematics vol II 3rd year part A & B – National Publishing
Co.
3. I.N. Sneddon – Elements of partial differential equations – Mc Graw Hill
4. B.V. Ramana – Higher Engg. Mathematics – Mc Graw Hill
5. Richard A Johnson – Miller Fread's probability & Statistics for Engineers- Pearson/ PHI
6. T. Veerarajan – Engg. Mathematics – Mc Graw Hill
7. G. Haribaskaran – Probability, Queueing theory and reliability Engg. – Laxmi Publications
8. V. Sundarapandian - probability ,Statistics and Queueing theory – PHI
9. H.C.Taneja – Advanced Engg. Mathematics Vol II – I.K.International
10. A.K.Mukhopadhyay-Mathematical Methods For Engineers and Physicists-I.K.International

## Notes & Resources

### Lecture Notes: Module 1 — Fourier Series

A periodic waveform in electrical engineering (rectified AC, PWM carrier, switching-converter voltage, inverter output) can be decomposed into a DC average plus an infinite orthogonal sum of sinusoids. This decomposition enables frequency-by-frequency phasor analysis of linear circuits driven by non-sinusoidal sources.

#### 1.1 Dirichlet's Conditions

A periodic function \(f(x)\) with fundamental period \(2\pi\) (or \(2l\)) admits a convergent Fourier series over \([c, c+2\pi]\) if:
1. \(f(x)\) is **periodic**, **single-valued**, and **piecewise continuous** on the interval.
2. \(f(x)\) has only a **finite number of finite (jump) discontinuities** in one period.
3. \(f(x)\) has only a **finite number of maxima and minima** in one period (bounded variation).

At any point of continuity \(x_0\), the series converges to \(f(x_0)\). At a jump discontinuity \(x_0\), the series converges to the arithmetic mean of the left- and right-hand limits:

$$S(x_0) = \frac{f(x_0^-) + f(x_0^+)}{2}$$

#### 1.2 Euler's Formulae for Periods \(2\pi\) and \(2l\)

For a function \(f(x)\) periodic with period \(2l\) on \([c, c+2l]\) (often \([-l, l]\) or \([0, 2l]\)):

$$f(x) = \frac{a_0}{2} + \sum_{n=1}^{\infty} \left[ a_n \cos\!\left(\frac{n\pi x}{l}\right) + b_n \sin\!\left(\frac{n\pi x}{l}\right) \right]$$

Using the orthogonality relations on \([c, c+2l]\), the **Euler coefficients** are:

$$a_0 = \frac{1}{l}\int_{c}^{c+2l} f(x)\,dx, \qquad a_n = \frac{1}{l}\int_{c}^{c+2l} f(x)\cos\!\left(\frac{n\pi x}{l}\right)dx, \qquad b_n = \frac{1}{l}\int_{c}^{c+2l} f(x)\sin\!\left(\frac{n\pi x}{l}\right)dx$$

Setting \(l = \pi\) gives the standard period-\(2\pi\) series:

$$f(x) = \frac{a_0}{2} + \sum_{n=1}^{\infty}(a_n\cos nx + b_n\sin nx)$$

#### 1.3 Even/Odd Symmetry & Half-Range Expansions

On a symmetric interval \([-l, l]\):
- **Even function** (\(f(-x) = f(x)\)): \(b_n = 0\), and
  $$a_0 = \frac{2}{l}\int_0^l f(x)\,dx, \qquad a_n = \frac{2}{l}\int_0^l f(x)\cos\!\left(\frac{n\pi x}{l}\right)dx$$
- **Odd function** (\(f(-x) = -f(x)\)): \(a_0 = a_n = 0\), and
  $$b_n = \frac{2}{l}\int_0^l f(x)\sin\!\left(\frac{n\pi x}{l}\right)dx$$

For a function defined only on \([0, l]\), we construct either:
- **Half-range cosine series** (even periodic extension): \(f(x) = \dfrac{a_0}{2} + \sum_{n=1}^{\infty} a_n \cos\!\left(\dfrac{n\pi x}{l}\right)\).
- **Half-range sine series** (odd periodic extension): \(f(x) = \sum_{n=1}^{\infty} b_n \sin\!\left(\dfrac{n\pi x}{l}\right)\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 240" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <line x1="50" y1="120" x2="600" y2="120" stroke="currentColor" stroke-width="1.2" opacity="0.7"/>
  <line x1="110" y1="20" x2="110" y2="215" stroke="currentColor" stroke-width="1.2" opacity="0.7"/>
  <polyline points="110,120 110,55 340,55 340,185 570,185 570,120" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6,4" opacity="0.65"/>
  <path d="M110,120 C148,37 187,37 225,37 C263,37 302,37 340,120 C378,203 417,203 455,203 C493,203 532,203 570,120" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <path d="M110,120 Q135,35 162,62 Q195,78 225,68 Q255,78 288,62 Q315,35 340,120 Q365,205 392,178 Q425,162 455,172 Q485,162 518,178 Q545,205 570,120" fill="none" stroke="#ef4444" stroke-width="1.8"/>
  <path d="M110,120 L127,42 L145,67 L166,47 L186,62 L205,49 L225,60 L245,49 L264,62 L284,47 L305,67 L323,42 L340,120 L357,198 L375,173 L396,193 L416,178 L435,191 L455,180 L475,191 L494,178 L514,193 L535,173 L553,198 L570,120" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <text x="95" y="60" font-size="11" fill="currentColor" text-anchor="end">+1</text>
  <text x="95" y="124" font-size="11" fill="currentColor" text-anchor="end">0</text>
  <text x="95" y="189" font-size="11" fill="currentColor" text-anchor="end">-1</text>
  <text x="225" y="136" font-size="11" fill="currentColor" text-anchor="middle">π/2</text>
  <text x="340" y="136" font-size="11" fill="currentColor" text-anchor="middle">π</text>
  <text x="455" y="136" font-size="11" fill="currentColor" text-anchor="middle">3π/2</text>
  <text x="570" y="136" font-size="11" fill="currentColor" text-anchor="middle">2π</text>
  <text x="606" y="124" font-size="11" fill="currentColor">x</text>
  <text x="115" y="28" font-size="11" fill="currentColor">f(x)</text>
  <line x1="150" y1="224" x2="178" y2="224" stroke="currentColor" stroke-width="2" stroke-dasharray="5,3" opacity="0.7"/>
  <text x="184" y="228" font-size="11" fill="currentColor">Ideal square</text>
  <line x1="268" y1="224" x2="296" y2="224" stroke="#3b82f6" stroke-width="2"/>
  <text x="302" y="228" font-size="11" fill="currentColor">n = 1</text>
  <line x1="350" y1="224" x2="378" y2="224" stroke="#ef4444" stroke-width="2"/>
  <text x="384" y="228" font-size="11" fill="currentColor">n = 1, 3</text>
  <line x1="448" y1="224" x2="476" y2="224" stroke="#10b981" stroke-width="2"/>
  <text x="482" y="228" font-size="11" fill="currentColor">n = 1, 3, 5 (Gibbs overshoot)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Synthesis of an odd square wave from its odd Fourier harmonics, illustrating convergence toward ±1 and Gibbs overshoot (~9%) near jump discontinuities.</figcaption></figure>

#### 1.4 Harmonic Analysis & RMS Value

When \(f(x)\) is available only as discrete sampled values \(y_0, y_1, \dots, y_{N-1}\) at equally spaced angles \(x_k = \frac{2\pi k}{N}\) (\(k = 0, \dots, N-1\)), integrals are replaced by discrete averages:

$$a_0 = \frac{2}{N}\sum_{k=0}^{N-1} y_k, \qquad a_n = \frac{2}{N}\sum_{k=0}^{N-1} y_k \cos(nx_k), \qquad b_n = \frac{2}{N}\sum_{k=0}^{N-1} y_k \sin(nx_k)$$

The **effective (RMS) value** over one period \([c, c+2l]\) is linked to the Fourier coefficients by **Parseval's theorem for Fourier series**:

$$y_{\text{rms}}^2 = \frac{1}{2l}\int_{c}^{c+2l} [f(x)]^2\,dx = \left(\frac{a_0}{2}\right)^2 + \frac{1}{2}\sum_{n=1}^{\infty}\left(a_n^2 + b_n^2\right)$$

#### 1.5 Summary Table — Module 1

| Property / Expansion | Formula | Key Electrical Significance |
|---|---|---|
| Period-\(2l\) series | \(\frac{a_0}{2}+\sum\left(a_n\cos\frac{n\pi x}{l}+b_n\sin\frac{n\pi x}{l}\right)\) | General periodic switching waveform |
| Half-range cosine | \(\frac{a_0}{2}+\sum a_n\cos\frac{n\pi x}{l}\) | Zero-slope boundary (even symmetry) |
| Half-range sine | \(\sum b_n\sin\frac{n\pi x}{l}\) | Zero-value boundary (odd symmetry) |
| RMS Value | \(\sqrt{(a_0/2)^2 + \frac{1}{2}\sum(a_n^2+b_n^2)}\) | True power \(P = I_{\text{rms}}^2 R\) |

#### Worked Problem 1.1 — Fourier Series & Sum of Reciprocal Squares

**Problem:** Find the Fourier series of \(f(x) = x\) on \((-\pi, \pi)\), and deduce \(\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^2} = \frac{\pi^2}{6}\) using Parseval's identity.

- **Given:** \(f(x) = x\) on \((-\pi, \pi)\), period \(2l = 2\pi \implies l = \pi\).
- **Symmetry:** \(f(-x) = -x = -f(x)\) (odd function), hence \(a_0 = 0\) and \(a_n = 0\) for all \(n \ge 1\).
- **Formula for \(b_n\):**
  $$b_n = \frac{2}{\pi}\int_0^{\pi} x\sin(nx)\,dx$$
- **Integration by parts** (\(u = x\), \(dv = \sin(nx)\,dx\)):
  $$b_n = \frac{2}{\pi}\left[\left(-\frac{x\cos nx}{n}\right)_0^{\pi} + \int_0^{\pi}\frac{\cos nx}{n}\,dx\right] = \frac{2}{\pi}\left[-\frac{\pi(-1)^n}{n} + 0\right] = \frac{2(-1)^{n+1}}{n}$$
- **Fourier Series:**
  $$x = 2\left(\frac{\sin x}{1} - \frac{\sin 2x}{2} + \frac{\sin 3x}{3} - \cdots\right)$$
- **Parseval's Identity:**
  $$\frac{1}{2\pi}\int_{-\pi}^{\pi} x^2\,dx = \frac{1}{2}\sum_{n=1}^{\infty} b_n^2 \implies \frac{1}{\pi}\left[\frac{x^3}{3}\right]_0^{\pi} = \frac{1}{2}\sum_{n=1}^{\infty}\frac{4}{n^2}$$
  $$\frac{\pi^2}{3} = 2\sum_{n=1}^{\infty}\frac{1}{n^2} \implies \sum_{n=1}^{\infty}\frac{1}{n^2} = \frac{\pi^2}{6}$$

#### Worked Problem 1.2 — Tabular Harmonic Analysis

**Problem:** Obtain the Fourier series up to the second harmonic for the periodic voltage data sampled at \(60^\circ\) intervals:

| \(x\) | \(0^\circ\) | \(60^\circ\) | \(120^\circ\) | \(180^\circ\) | \(240^\circ\) | \(300^\circ\) |
|---|---|---|---|---|---|---|
| \(y\) | \(1.98\) | \(1.30\) | \(1.05\) | \(1.30\) | \(-0.88\) | \(-0.25\) |

- **Given:** \(N = 6\) equally spaced ordinates.
- **Computation table:**

| \(x\) | \(y\) | \(\cos x\) | \(y\cos x\) | \(\sin x\) | \(y\sin x\) | \(\cos 2x\) | \(y\cos 2x\) | \(\sin 2x\) | \(y\sin 2x\) |
|---|---|---|---|---|---|---|---|---|---|
| \(0^\circ\) | \(1.98\) | \(1.0\) | \(1.980\) | \(0\) | \(0.000\) | \(1.0\) | \(1.980\) | \(0\) | \(0.000\) |
| \(60^\circ\) | \(1.30\) | \(0.5\) | \(0.650\) | \(0.866\) | \(1.126\) | \(-0.5\) | \(-0.650\) | \(0.866\) | \(1.126\) |
| \(120^\circ\) | \(1.05\) | \(-0.5\) | \(-0.525\) | \(0.866\) | \(0.909\) | \(-0.5\) | \(-0.525\) | \(-0.866\) | \(-0.909\) |
| \(180^\circ\) | \(1.30\) | \(-1.0\) | \(-1.300\) | \(0\) | \(0.000\) | \(1.0\) | \(1.300\) | \(0\) | \(0.000\) |
| \(240^\circ\) | \(-0.88\) | \(-0.5\) | \(0.440\) | \(-0.866\) | \(0.762\) | \(-0.5\) | \(0.440\) | \(0.866\) | \(-0.762\) |
| \(300^\circ\) | \(-0.25\) | \(0.5\) | \(-0.125\) | \(-0.866\) | \(0.217\) | \(-0.5\) | \(0.125\) | \(-0.866\) | \(0.217\) |
| **Sum** | **\(4.50\)** | — | **\(1.120\)** | — | **\(3.014\)** | — | **\(2.670\)** | — | **\(-0.329\)** |

- **Coefficients:**
  - \(a_0 = \frac{2}{6}(4.50) = 1.500 \implies \frac{a_0}{2} = 0.750\)
  - \(a_1 = \frac{2}{6}(1.120) = 0.373\), \(\quad b_1 = \frac{2}{6}(3.014) = 1.005\)
  - \(a_2 = \frac{2}{6}(2.670) = 0.890\), \(\quad b_2 = \frac{2}{6}(-0.329) = -0.110\)
- **Answer:**
  $$y(x) \approx 0.750 + 0.373\cos x + 1.005\sin x + 0.890\cos 2x - 0.110\sin 2x$$
  and the discrete RMS value is \(y_{\text{rms}} = \sqrt{\frac{1}{6}\sum y_k^2} = 1.241\text{ units}\).

---

### Lecture Notes: Module 2 — Fourier Transform

When the period \(l \to \infty\), the discrete line spectrum of a Fourier series merges into a continuous frequency spectrum — the **Fourier Transform**, used extensively for analyzing non-periodic transients, communication pulses, and linear systems.

#### 2.1 Fourier Integral Theorem

If \(f(x)\) satisfies Dirichlet's conditions in every finite interval and is absolutely integrable (\(\int_{-\infty}^{\infty} |f(x)|\,dx < \infty\)), then:

$$f(x) = \frac{1}{\pi}\int_{0}^{\infty}\int_{-\infty}^{\infty} f(t)\cos\big[s(t-x)\big]\,dt\,ds$$

Equivalently, in complex exponential form:

$$f(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty} \left[\int_{-\infty}^{\infty} f(t)e^{-ist}\,dt\right] e^{isx}\,ds$$

#### 2.2 Complex Fourier Transform, Sine & Cosine Transforms

Using the engineering symmetric/asymmetric convention (common in MGU exams):

$$F(s) = \mathcal{F}\{f(x)\} = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty} f(x)e^{isx}\,dx, \qquad f(x) = \mathcal{F}^{-1}\{F(s)\} = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty} F(s)e^{-isx}\,ds$$

*(Note: Some texts use \(e^{-i\omega t}\) without \(\frac{1}{\sqrt{2\pi}}\) in the forward transform and \(\frac{1}{2\pi}\) in the inverse; always verify the normalization convention used in a given problem—Parseval's identity holds consistently in both.)*

- **Fourier Cosine Transform** (for even extensions on \([0, \infty)\)):
  $$F_c(s) = \sqrt{\frac{2}{\pi}}\int_0^{\infty} f(x)\cos(sx)\,dx, \qquad f(x) = \sqrt{\frac{2}{\pi}}\int_0^{\infty} F_c(s)\cos(sx)\,ds$$
- **Fourier Sine Transform** (for odd extensions on \([0, \infty)\)):
  $$F_s(s) = \sqrt{\frac{2}{\pi}}\int_0^{\infty} f(x)\sin(sx)\,dx, \qquad f(x) = \sqrt{\frac{2}{\pi}}\int_0^{\infty} F_s(s)\sin(sx)\,ds$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 210" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: rectangular pulse -->
  <line x1="25" y1="155" x2="255" y2="155" stroke="currentColor" stroke-width="1.2" opacity="0.7"/>
  <line x1="140" y1="30" x2="140" y2="175" stroke="currentColor" stroke-width="1.2" opacity="0.7"/>
  <polyline points="35,155 85,155 85,65 195,65 195,155 245,155" fill="#3b82f6" fill-opacity="0.16" stroke="#3b82f6" stroke-width="2.4"/>
  <text x="140" y="22" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Time Domain: f(x)</text>
  <text x="85" y="172" font-size="11" fill="currentColor" text-anchor="middle">-a</text>
  <text x="195" y="172" font-size="11" fill="currentColor" text-anchor="middle">+a</text>
  <text x="132" y="61" font-size="11" fill="currentColor" text-anchor="end">1</text>
  <text x="252" y="159" font-size="11" fill="currentColor">x</text>
  <!-- Transform arrow -->
  <line x1="270" y1="108" x2="338" y2="108" stroke="#f59e0b" stroke-width="2.4"/>
  <polygon points="338,102 350,108 338,114" fill="#f59e0b"/>
  <text x="308" y="96" font-size="11" font-weight="600" fill="#f59e0b" text-anchor="middle">F{f(x)}</text>
  <text x="308" y="126" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.8">Fourier</text>
  <!-- Right: sinc spectrum -->
  <line x1="365" y1="155" x2="620" y2="155" stroke="currentColor" stroke-width="1.2" opacity="0.7"/>
  <line x1="492" y1="30" x2="492" y2="178" stroke="currentColor" stroke-width="1.2" opacity="0.7"/>
  <path d="M372,155 C386,155 392,167 402,167 C413,167 418,142 430,142 C442,142 448,162 456,155 C466,147 472,48 492,48 C512,48 518,147 528,155 C536,162 542,142 554,142 C566,142 571,167 582,167 C592,167 598,155 612,155" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="2.2"/>
  <text x="492" y="22" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Frequency Domain: F(s) ∝ sin(as)/s</text>
  <text x="456" y="172" font-size="10" fill="currentColor" text-anchor="middle">-π/a</text>
  <text x="528" y="172" font-size="10" fill="currentColor" text-anchor="middle">+π/a</text>
  <text x="615" y="148" font-size="11" fill="currentColor">s</text>
  <text x="492" y="196" font-size="10.5" fill="currentColor" text-anchor="middle" opacity="0.8">Narrower pulse (small a) ⇒ wider bandwidth (large π/a)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Fourier transform duality between a rectangular pulse of width 2a and its sinc spectrum, illustrating the time–bandwidth product.</figcaption></figure>

#### 2.3 Key Properties, Convolution Theorem & Parseval's Identity

| Property | Time Domain | Frequency Domain |
|---|---|---|
| Linearity | \(\alpha f(x) + \beta g(x)\) | \(\alpha F(s) + \beta G(s)\) |
| Scaling | \(f(ax)\) | \(\frac{1}{|a|}F(s/a)\) |
| Time Shifting | \(f(x - a)\) | \(e^{isa}F(s)\) (with \(e^{+isx}\) kernel) |
| Derivative (Spatial) | \(f^{(n)}(x)\) | \((-is)^n F(s)\) |
| Derivative of Transform | \((-ix)^n f(x)\) | \(\dfrac{d^n F}{ds^n}\) (for \(e^{-isx}\)); \((ix)^n f(x) \leftrightarrow F^{(n)}(s)\) (for \(e^{+isx}\)) |
| Cosine/Sine Derivative | \(f'(x)\) | \(\mathcal{F}_c\{f'\}=sF_s(s)-\sqrt{\frac{2}{\pi}}f(0)\), \(\;\mathcal{F}_s\{f'\}=-sF_c(s)\) |

- **Convolution Theorem:** Defining \((f * g)(x) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty} f(u)g(x-u)\,du\),
  $$\mathcal{F}\{(f * g)(x)\} = F(s)\cdot G(s)$$
- **Parseval's Identity (Energy Conservation):**
  $$\int_{-\infty}^{\infty} |f(x)|^2\,dx = \int_{-\infty}^{\infty} |F(s)|^2\,ds$$
  Similarly, for cosine and sine transforms:
  $$\int_0^{\infty} |f(x)|^2\,dx = \int_0^{\infty} |F_c(s)|^2\,ds = \int_0^{\infty} |F_s(s)|^2\,ds$$

#### Worked Problem 2.1 — Fourier Transform & Parseval's Identity

**Problem:** Find the Fourier transform of \(f(x) = e^{-a|x|}\) (\(a>0\)) using the symmetric convention and evaluate \(\displaystyle\int_0^{\infty}\frac{dx}{(a^2 + x^2)^2}\).

- **Given:** \(f(x) = e^{-a|x|}\), \(a > 0\).
- **Forward Transform:**
  $$F(s) = \frac{1}{\sqrt{2\pi}}\left[\int_{-\infty}^{0} e^{(a+is)x}\,dx + \int_0^{\infty} e^{-(a-is)x}\,dx\right] = \frac{1}{\sqrt{2\pi}}\left[\frac{1}{a+is} + \frac{1}{a-is}\right] = \sqrt{\frac{2}{\pi}}\frac{a}{a^2+s^2}$$
- **Parseval's Identity:**
  $$\int_{-\infty}^{\infty} |F(s)|^2\,ds = \int_{-\infty}^{\infty} |f(x)|^2\,dx$$
  $$\frac{2a^2}{\pi}\int_{-\infty}^{\infty}\frac{ds}{(a^2+s^2)^2} = \int_{-\infty}^{\infty} e^{-2a|x|}\,dx = 2\int_0^{\infty} e^{-2ax}\,dx = 2\cdot\frac{1}{2a} = \frac{1}{a}$$
- **Simplify** (using evenness of the integrand):
  $$\frac{4a^2}{\pi}\int_0^{\infty}\frac{ds}{(a^2+s^2)^2} = \frac{1}{a} \implies \int_0^{\infty}\frac{dx}{(a^2+x^2)^2} = \frac{\pi}{4a^3}$$

#### Worked Problem 2.2 — Fourier Cosine Transform via Derivative Property

**Problem:** Find the Fourier cosine transform of \(f(x) = e^{-ax}\) (\(a>0\)) and deduce the Fourier sine transform of \(x e^{-ax}\).

- **Cosine Transform:**
  $$F_c(s) = \sqrt{\frac{2}{\pi}}\int_0^{\infty} e^{-ax}\cos(sx)\,dx = \sqrt{\frac{2}{\pi}}\left[\frac{e^{-ax}(-a\cos sx + s\sin sx)}{a^2+s^2}\right]_0^{\infty} = \sqrt{\frac{2}{\pi}}\frac{a}{a^2+s^2}$$
- **Differentiate w.r.t. \(s\):**
  $$\frac{d F_c}{ds} = -\sqrt{\frac{2}{\pi}}\int_0^{\infty} x e^{-ax}\sin(sx)\,dx = -\mathcal{F}_s\{x e^{-ax}\}$$
- **Compute RHS derivative:**
  $$\frac{d}{ds}\left(\sqrt{\frac{2}{\pi}}\frac{a}{a^2+s^2}\right) = -\sqrt{\frac{2}{\pi}}\frac{2as}{(a^2+s^2)^2}$$
- **Answer:** \(\displaystyle \mathcal{F}_s\{x e^{-ax}\} = \sqrt{\frac{2}{\pi}}\frac{2as}{(a^2+s^2)^2}\).

---

### Lecture Notes: Module 3 — Partial Differential Equations

Partial Differential Equations (PDEs) govern distributed-parameter electrical systems including transmission lines (telegrapher's equations), electrostatic potential (Laplace/Poisson equations), and electromagnetic waves. Standard notation: \(p = \frac{\partial z}{\partial x}\), \(q = \frac{\partial z}{\partial y}\), \(r = \frac{\partial^2 z}{\partial x^2}\), \(s = \frac{\partial^2 z}{\partial x\partial y}\), \(t = \frac{\partial^2 z}{\partial y^2}\).

#### 3.1 Formation of PDEs

1. **Eliminating arbitrary constants:** If \(f(x, y, z, a, b) = 0\) has 2 constants (equal to the number of independent variables \(x, y\)), differentiating w.r.t. \(x\) and \(y\) gives 3 equations to eliminate \(a, b\) and yields a first-order PDE.
2. **Eliminating arbitrary functions:** Differentiating \(z = \phi(u) + \psi(v)\) or \(F(u, v) = 0\) eliminates the arbitrary function(s); eliminating 1 arbitrary function gives a first-order PDE; eliminating 2 gives a second-order PDE.

#### 3.2 Lagrange's Linear First-Order PDE

A **quasi-linear first-order PDE** has the form:

$$Pp + Qq = R$$

where \(P, Q, R\) are functions of \(x, y, z\). Its **auxiliary (characteristic) equations** are:

$$\frac{dx}{P} = \frac{dy}{Q} = \frac{dz}{R}$$

Find two independent integrals \(u(x,y,z) = c_1\) and \(v(x,y,z) = c_2\) (using grouping or Lagrange multipliers \(l, m, n\) such that \(lP+mQ+nR = 0 \implies l\,dx+m\,dy+n\,dz = 0\)). The general solution is:

$$\Phi(u, v) = 0 \quad \text{or} \quad u = f(v)$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- 3D axes -->
  <line x1="120" y1="150" x2="290" y2="150" stroke="currentColor" stroke-width="1.3" opacity="0.7"/>
  <line x1="120" y1="150" x2="120" y2="28" stroke="currentColor" stroke-width="1.3" opacity="0.7"/>
  <line x1="120" y1="150" x2="55" y2="190" stroke="currentColor" stroke-width="1.3" opacity="0.7"/>
  <text x="296" y="154" font-size="11" fill="currentColor">x</text>
  <text x="120" y="21" font-size="11" fill="currentColor" text-anchor="middle">z</text>
  <text x="45" y="196" font-size="11" fill="currentColor">y</text>
  <!-- Integral surface patch -->
  <path d="M90,115 Q165,62 245,92 L285,128 Q200,104 125,152 Z" fill="#3b82f6" fill-opacity="0.16" stroke="#3b82f6" stroke-width="1.6"/>
  <!-- Characteristic curves u=c1, v=c2 -->
  <path d="M108,132 Q178,86 262,108" fill="none" stroke="#ef4444" stroke-width="2.2"/>
  <path d="M148,88 Q185,108 212,135" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Tangent vector (P, Q, R) -->
  <line x1="184" y1="100" x2="236" y2="75" stroke="#f59e0b" stroke-width="2.2"/>
  <polygon points="234,71 245,71 238,79" fill="#f59e0b"/>
  <text x="247" y="68" font-size="11" font-weight="600" fill="#f59e0b">(P, Q, R)</text>
  <circle cx="184" cy="100" r="3.5" fill="currentColor"/>
  <!-- Normal vector (p, q, -1) -->
  <line x1="184" y1="100" x2="170" y2="48" stroke="#8b5cf6" stroke-width="2"/>
  <polygon points="166,50 168,39 175,48" fill="#8b5cf6"/>
  <text x="176" y="42" font-size="11" font-weight="600" fill="#8b5cf6">n = (p, q, -1)</text>
  <!-- Annotation box -->
  <rect x="332" y="34" width="248" height="140" rx="8" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35"/>
  <text x="348" y="58" font-size="12" font-weight="600" fill="currentColor">Geometric Meaning of Pp + Qq = R</text>
  <text x="348" y="82" font-size="11" fill="currentColor">• Tangent vector t = (P, Q, R) is ⊥ to</text>
  <text x="358" y="98" font-size="11" fill="currentColor">surface normal n = (p, q, -1).</text>
  <text x="348" y="122" font-size="11" fill="currentColor">• Characteristic curves satisfy:</text>
  <text x="360" y="140" font-size="11.5" fill="#ef4444" font-weight="600">dx/P = dy/Q = dz/R</text>
  <text x="348" y="160" font-size="11" fill="currentColor">• Surface is swept by u = c₁, v = c₂.</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Geometric interpretation of Lagrange's equation Pp + Qq = R — the direction vector (P, Q, R) lies tangent to the integral surface z = f(x, y).</figcaption></figure>

#### 3.3 Charpit's Method (Non-Linear First-Order PDEs)

For a general non-linear first-order PDE \(f(x, y, z, p, q) = 0\), we seek a compatible second relation \(g(x, y, z, p, q) = a\) so that \(dz = p\,dx + q\,dy\) is integrable. **Charpit's auxiliary equations** are:

$$\frac{dp}{f_x + p f_z} = \frac{dq}{f_y + q f_z} = \frac{dz}{-p f_p - q f_q} = \frac{dx}{-f_p} = \frac{dy}{-f_q}$$

Solve for the simplest expression containing \(p\) or \(q\) (introducing arbitrary constant \(a\)), solve jointly with \(f = 0\) for \(p\) and \(q\), and integrate \(dz = p\,dx + q\,dy\) to obtain the **complete integral** \(z = \psi(x, y, a, b)\).

#### 3.4 Homogeneous Linear PDEs with Constant Coefficients

An \(n\)-th order homogeneous linear PDE has the form:

$$F(D, D')z = \left(a_0 D^n + a_1 D^{n-1}D' + \cdots + a_n D'^n\right)z = \phi(x, y), \qquad D = \frac{\partial}{\partial x},\; D' = \frac{\partial}{\partial y}$$

The complete solution is \(z = \text{C.F.} + \text{P.I.}\)
- **Complementary Function (C.F.):** Set \(D = m, D' = 1\) in \(F(D, D') = 0\):
  - Distinct roots \(m_1, \dots, m_n\): \(\text{C.F.} = f_1(y + m_1 x) + f_2(y + m_2 x) + \cdots + f_n(y + m_n x)\).
  - Repeated root \(m\) of multiplicity \(k\): \(f_1(y+mx) + x f_2(y+mx) + \cdots + x^{k-1} f_k(y+mx)\).
- **Particular Integral (P.I.):**
  - If \(\phi = e^{ax+by}\) and \(F(a,b) \neq 0\): \(\text{P.I.} = \dfrac{e^{ax+by}}{F(a,b)}\).
  - If \(\phi = \sin(ax+by)\) or \(\cos(ax+by)\): replace \(D^2 \to -a^2,\; DD' \to -ab,\; D'^2 \to -b^2\).
  - If \(\phi = x^m y^n\): expand \([F(D, D')]^{-1}\) binomially in powers of \(D'/D\) (or \(D/D'\)).

#### Worked Problem 3.1 — Lagrange's Equation

**Problem:** Solve \(x(y - z)p + y(z - x)q = z(x - y)\).

- **Auxiliary equations:**
  $$\frac{dx}{x(y-z)} = \frac{dy}{y(z-x)} = \frac{dz}{z(x-y)}$$
- **Multiplier Set 1:** \((1, 1, 1)\):
  $$x(y-z) + y(z-x) + z(x-y) = 0 \implies dx + dy + dz = 0 \implies x + y + z = c_1$$
- **Multiplier Set 2:** \(\left(\frac{1}{x}, \frac{1}{y}, \frac{1}{z}\right)\):
  $$(y-z) + (z-x) + (x-y) = 0 \implies \frac{dx}{x} + \frac{dy}{y} + \frac{dz}{z} = 0 \implies \ln(xyz) = \text{const} \implies xyz = c_2$$
- **Answer:** \(\Phi(x + y + z,\; xyz) = 0\).

#### Worked Problem 3.2 — Charpit's Method

**Problem:** Find the complete integral of \((p^2 + q^2)y = qz\).

- Let \(f = (p^2 + q^2)y - qz = 0\). Partial derivatives: \(f_x = 0\), \(f_y = p^2+q^2\), \(f_z = -q\), \(f_p = 2py\), \(f_q = 2qy - z\).
- Charpit's first two fractions:
  $$\frac{dp}{0 + p(-q)} = \frac{dq}{(p^2+q^2) + q(-q)} \implies \frac{dp}{-pq} = \frac{dq}{p^2} \implies p\,dp + q\,dq = 0$$
- Integrating gives \(p^2 + q^2 = a^2\).
- Substitute into \(f = 0\): \(a^2 y = qz \implies q = \dfrac{a^2 y}{z}\).
- Then \(p = \sqrt{a^2 - q^2} = \dfrac{a}{z}\sqrt{z^2 - a^2 y^2}\).
- Substitute into \(dz = p\,dx + q\,dy\):
  $$z\,dz - a^2 y\,dy = a\sqrt{z^2 - a^2 y^2}\,dx \implies \frac{d(z^2 - a^2 y^2)}{2\sqrt{z^2 - a^2 y^2}} = a\,dx$$
- Integrating: \(\sqrt{z^2 - a^2 y^2} = ax + b \implies z^2 = (ax + b)^2 + a^2 y^2\).

#### Worked Problem 3.3 — Homogeneous Linear PDE

**Problem:** Solve \((D^2 - 3DD' + 2D'^2)z = e^{2x+y} + \sin(x + 2y)\).

- **Auxiliary equation:** \(m^2 - 3m + 2 = 0 \implies (m-1)(m-2) = 0 \implies m = 1, 2\).
  $$\text{C.F.} = f_1(y + x) + f_2(y + 2x)$$
- **\(\text{P.I.}_1\) for \(e^{2x+y}\):** Here \(a = 2, b = 1\), so \(F(2, 1) = 4 - 6 + 2 = 0\) (resonance case!). Multiply by \(x\) and differentiate denominator w.r.t. \(D\):
  $$\text{P.I.}_1 = x \frac{e^{2x+y}}{2D - 3D'}\bigg|_{D=2,\,D'=1} = x \frac{e^{2x+y}}{4 - 3} = x e^{2x+y}$$
- **\(\text{P.I.}_2\) for \(\sin(x+2y)\):** Replace \(D^2 = -1\), \(DD' = -2\), \(D'^2 = -4\):
  $$\text{P.I.}_2 = \frac{\sin(x+2y)}{-1 - 3(-2) + 2(-4)} = \frac{\sin(x+2y)}{-1 + 6 - 8} = -\frac{1}{3}\sin(x+2y)$$
- **General Solution:** \(z = f_1(y + x) + f_2(y + 2x) + x e^{2x+y} - \dfrac{1}{3}\sin(x + 2y)\).

---

### Lecture Notes: Module 4 — Probability Distributions

A **random variable** \(X\) maps every outcome of a sample space to a real number.
- **Discrete RV:** Described by its Probability Mass Function (PMF) \(p_i = P(X = x_i)\) with \(p_i \ge 0\) and \(\sum p_i = 1\).
- **Continuous RV:** Described by its Probability Density Function (PDF) \(f(x) \ge 0\) with \(\int_{-\infty}^{\infty} f(x)\,dx = 1\), and \(P(a \le X \le b) = \int_a^b f(x)\,dx\).

#### 4.1 Discrete Distributions: Bernoulli, Binomial & Poisson

1. **Bernoulli Trial:** Single experiment with two outcomes — success (prob. \(p\)) and failure (prob. \(q = 1-p\)). Mean \(= p\), variance \(= pq\).
2. **Binomial Distribution \(B(n, p)\):** Number of successes in \(n\) independent Bernoulli trials:
   $$P(X = r) = \binom{n}{r} p^r q^{n-r}, \quad r = 0, 1, \dots, n$$
   - Mean \(\mu = np\), \(\quad\) Variance \(\sigma^2 = npq\), \(\quad\) Standard deviation \(\sigma = \sqrt{npq}\).
   - **Fitting:** Given \(N\) observations, compute sample mean \(\bar{x} = np \implies p = \bar{x}/n\); expected frequency \(E_r = N \cdot P(X=r)\).
3. **Poisson Distribution \(\text{Pois}(\lambda)\):** Limiting case of Binomial when \(n \to \infty\), \(p \to 0\), while \(np = \lambda\) remains finite:
   $$P(X = r) = \frac{e^{-\lambda} \lambda^r}{r!}, \quad r = 0, 1, 2, \dots$$
   - Mean \(\mu = \lambda\), \(\quad\) Variance \(\sigma^2 = \lambda\) (unique hallmark: mean \(=\) variance).
   - **Fitting:** Estimate \(\lambda = \bar{x} = \frac{\sum f_i x_i}{\sum f_i}\), compute \(E_r = N \cdot P(X=r)\) using the recurrence \(E_{r+1} = \frac{\lambda}{r+1} E_r\).

#### 4.2 Continuous Distributions: Uniform, Exponential & Normal

| Distribution | PDF \(f(x)\) | Mean \(\mu\) | Variance \(\sigma^2\) |
|---|---|---|---|
| **Uniform** \(U(a,b)\) | \(\dfrac{1}{b-a}\), \(a \le x \le b\) | \(\dfrac{a+b}{2}\) | \(\dfrac{(b-a)^2}{12}\) |
| **Exponential** \(\text{Exp}(\lambda)\) | \(\lambda e^{-\lambda x}\), \(x \ge 0\) | \(\dfrac{1}{\lambda}\) | \(\dfrac{1}{\lambda^2}\) |
| **Normal** \(N(\mu, \sigma^2)\) | \(\dfrac{1}{\sigma\sqrt{2\pi}} e^{-\frac{(x-\mu)^2}{2\sigma^2}}\) | \(\mu\) | \(\sigma^2\) |

- **Memoryless property of Exponential distribution:** \(P(X > s + t \mid X > s) = P(X > t) = e^{-\lambda t}\).
- **Standard Normal Variable:** \(Z = \dfrac{X - \mu}{\sigma} \sim N(0, 1)\).
- **Key properties of the Standard Normal Curve:**
  1. Bell-shaped and symmetric about \(Z = 0\) (mean \(=\) median \(=\) mode \(= 0\)).
  2. Total area under the curve equals \(1\); area in each half is \(0.5\).
  3. Points of inflection occur at \(Z = \pm 1\) (i.e., \(x = \mu \pm \sigma\)).
  4. Asymptotic to the horizontal axis as \(Z \to \pm\infty\).
  5. **Empirical Rule:** \(68.27\%\) within \(\pm 1\sigma\), \(95.45\%\) within \(\pm 2\sigma\), \(99.73\%\) within \(\pm 3\sigma\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Shaded regions -->
  <!-- ±3σ outer band -->
  <path d="M55,172 Q95,170 135,152 L135,172 Z" fill="#8b5cf6" fill-opacity="0.22"/>
  <path d="M505,152 Q545,170 585,172 L505,172 Z" fill="#8b5cf6" fill-opacity="0.22"/>
  <!-- ±2σ middle band -->
  <path d="M135,152 Q185,120 225,84 L225,172 L135,172 Z" fill="#10b981" fill-opacity="0.22"/>
  <path d="M415,84 Q455,120 505,152 L505,172 L415,172 Z" fill="#10b981" fill-opacity="0.22"/>
  <!-- ±1σ center band -->
  <path d="M225,84 Q275,32 320,32 Q365,32 415,84 L415,172 L225,172 Z" fill="#3b82f6" fill-opacity="0.24"/>
  <!-- Bell curve -->
  <path d="M35,172 C85,172 112,167 135,152 C175,127 195,109 225,84 C260,54 285,32 320,32 C355,32 380,54 415,84 C445,109 465,127 505,152 C528,167 555,172 605,172" fill="none" stroke="#3b82f6" stroke-width="2.5"/>
  <!-- Axis & vertical markers -->
  <line x1="25" y1="172" x2="615" y2="172" stroke="currentColor" stroke-width="1.3" opacity="0.8"/>
  <line x1="320" y1="26" x2="320" y2="176" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4,3" opacity="0.7"/>
  <line x1="225" y1="84" x2="225" y2="176" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>
  <line x1="415" y1="84" x2="415" y2="176" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>
  <line x1="135" y1="152" x2="135" y2="176" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>
  <line x1="505" y1="152" x2="505" y2="176" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>
  <!-- Percent labels -->
  <text x="320" y="122" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">68.27%</text>
  <text x="272" y="142" font-size="10.5" fill="currentColor" text-anchor="middle">34.13%</text>
  <text x="368" y="142" font-size="10.5" fill="currentColor" text-anchor="middle">34.13%</text>
  <text x="180" y="160" font-size="10.5" fill="currentColor" text-anchor="middle">13.59%</text>
  <text x="460" y="160" font-size="10.5" fill="currentColor" text-anchor="middle">13.59%</text>
  <!-- Tick labels -->
  <text x="65" y="191" font-size="11" fill="currentColor" text-anchor="middle">-3σ</text>
  <text x="135" y="191" font-size="11" fill="currentColor" text-anchor="middle">-2σ</text>
  <text x="225" y="191" font-size="11" fill="currentColor" text-anchor="middle">-1σ</text>
  <text x="320" y="191" font-size="11" font-weight="700" fill="currentColor" text-anchor="middle">0 (μ)</text>
  <text x="415" y="191" font-size="11" fill="currentColor" text-anchor="middle">+1σ</text>
  <text x="505" y="191" font-size="11" fill="currentColor" text-anchor="middle">+2σ</text>
  <text x="575" y="191" font-size="11" fill="currentColor" text-anchor="middle">+3σ</text>
  <!-- Span bars -->
  <line x1="135" y1="206" x2="505" y2="206" stroke="#10b981" stroke-width="1.5"/>
  <text x="320" y="216" font-size="10" fill="#10b981" font-weight="600" text-anchor="middle">μ ± 2σ covers 95.45%  |  μ ± 3σ covers 99.73%</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: Standard normal distribution curve φ(z) with symmetry about z = 0, inflection points at ±1σ, and empirical rule coverage bands.</figcaption></figure>

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 195" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left panel: Poisson PMF λ=0.75 -->
  <text x="155" y="20" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Discrete: Poisson PMF (λ = 0.75)</text>
  <line x1="40" y1="158" x2="280" y2="158" stroke="currentColor" stroke-width="1.2" opacity="0.7"/>
  <line x1="40" y1="36" x2="40" y2="158" stroke="currentColor" stroke-width="1.2" opacity="0.7"/>
  <!-- Bars: P(0)=0.472, P(1)=0.354, P(2)=0.133, P(3)=0.033, P(4)=0.006 -->
  <rect x="62" y="54" width="28" height="104" fill="#3b82f6" opacity="0.85" rx="2"/>
  <rect x="108" y="80" width="28" height="78" fill="#3b82f6" opacity="0.85" rx="2"/>
  <rect x="154" y="129" width="28" height="29" fill="#3b82f6" opacity="0.85" rx="2"/>
  <rect x="200" y="151" width="28" height="7" fill="#3b82f6" opacity="0.85" rx="2"/>
  <rect x="246" y="156" width="28" height="2" fill="#3b82f6" opacity="0.85" rx="1"/>
  <text x="76" y="48" font-size="9.5" fill="currentColor" text-anchor="middle">0.472</text>
  <text x="122" y="74" font-size="9.5" fill="currentColor" text-anchor="middle">0.354</text>
  <text x="168" y="123" font-size="9.5" fill="currentColor" text-anchor="middle">0.133</text>
  <text x="214" y="145" font-size="9.5" fill="currentColor" text-anchor="middle">0.033</text>
  <text x="76" y="174" font-size="11" fill="currentColor" text-anchor="middle">0</text>
  <text x="122" y="174" font-size="11" fill="currentColor" text-anchor="middle">1</text>
  <text x="168" y="174" font-size="11" fill="currentColor" text-anchor="middle">2</text>
  <text x="214" y="174" font-size="11" fill="currentColor" text-anchor="middle">3</text>
  <text x="260" y="174" font-size="11" fill="currentColor" text-anchor="middle">4</text>
  <text x="160" y="189" font-size="10.5" fill="currentColor" text-anchor="middle" opacity="0.8">r (number of events)</text>
  <!-- Right panel: Exponential PDF -->
  <text x="480" y="20" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Continuous: Exponential PDF f(x) = λe⁻ˡˣ</text>
  <line x1="350" y1="158" x2="610" y2="158" stroke="currentColor" stroke-width="1.2" opacity="0.7"/>
  <line x1="350" y1="36" x2="350" y2="158" stroke="currentColor" stroke-width="1.2" opacity="0.7"/>
  <path d="M350,42 C372,88 415,134 475,149 C520,155 565,157 605,158" fill="none" stroke="#ef4444" stroke-width="2.3"/>
  <path d="M350,98 C390,120 440,137 495,146 C540,151 575,154 605,155" fill="none" stroke="#10b981" stroke-width="2.1" stroke-dasharray="6,3"/>
  <text x="392" y="65" font-size="10.5" fill="#ef4444" font-weight="600">λ = 1.0</text>
  <text x="415" y="114" font-size="10.5" fill="#10b981" font-weight="600">λ = 0.5</text>
  <text x="480" y="189" font-size="10.5" fill="currentColor" text-anchor="middle" opacity="0.8">x (inter-arrival / failure time)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.2: Comparison of the discrete Poisson PMF (used in Worked Problem 4.1) and the continuous Exponential PDF for two rate parameters.</figcaption></figure>

#### Worked Problem 4.1 — Fitting a Poisson Distribution

**Problem:** Fit a Poisson distribution to the observed distribution of line-fault counts per day over 100 days:

| Faults \(x\) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Observed freq. \(f\) | 46 | 38 | 12 | 3 | 1 |

- **Given:** \(N = \sum f = 46+38+12+3+1 = 100\).
- **Sample mean (\(\lambda\)):**
  $$\lambda = \frac{\sum f x}{N} = \frac{0(46)+1(38)+2(12)+3(3)+4(1)}{100} = \frac{75}{100} = 0.75$$
- **Expected frequencies:** \(E_r = 100 \cdot \dfrac{e^{-0.75}(0.75)^r}{r!}\), using \(e^{-0.75} \approx 0.4724\):
  - \(E_0 = 100(0.4724) = 47.24 \approx 47\)
  - \(E_1 = 0.75 \times E_0 = 35.43 \approx 35\)
  - \(E_2 = \frac{0.75}{2} \times E_1 = 13.29 \approx 13\)
  - \(E_3 = \frac{0.75}{3} \times E_2 = 3.32 \approx 3\)
  - \(E_4 = \frac{0.75}{4} \times E_3 = 0.62 \approx 1\)
- **Answer:** Fitted frequencies are **47, 35, 13, 3, 1** (total = 99 rounded, 99.89 exact — matching well with observed data).

#### Worked Problem 4.2 — Normal Distribution Probability

**Problem:** The life of LED drivers follows a normal distribution with mean \(\mu = 50\text{ kh}\) and standard deviation \(\sigma = 5\text{ kh}\). Find the probability that a randomly selected driver lasts between \(45\text{ kh}\) and \(58\text{ kh}\).

- **Standardize:**
  $$z_1 = \frac{45 - 50}{5} = -1.0, \qquad z_2 = \frac{58 - 50}{5} = +1.6$$
- **Lookup cumulative probabilities** (\(\Phi(z) = P(Z \le z)\)):
  $$\Phi(1.6) = 0.9452, \qquad \Phi(-1.0) = 1 - \Phi(1.0) = 1 - 0.8413 = 0.1587$$
- **Answer:**
  $$P(45 \le X \le 58) = \Phi(1.6) - \Phi(-1.0) = 0.9452 - 0.1587 = 0.7865 \text{ (or } 78.65\%\text{)}$$

---

### Lecture Notes: Module 5 — Testing of Hypothesis

Statistical inference draws conclusions about a **population** (parameters \(\mu, \sigma^2, P\)) using a finite **sample** (statistics \(\bar{x}, s^2, p\)).

#### 5.1 Hypotheses, Significance Level & Error Matrix

- **Null Hypothesis (\(H_0\)):** Statement of no effect / no difference (assumed true until contradicted by evidence).
- **Alternative Hypothesis (\(H_1\)):** Contradicts \(H_0\); specifies two-tailed (\(\neq\)), right-tailed (\(>\)), or left-tailed (\(<\)) test.
- **Level of Significance (\(\alpha\)):** Maximum allowable probability of rejecting a true \(H_0\) (typically \(0.05\) or \(0.01\)).

| Decision | \(H_0\) Actually True | \(H_0\) Actually False |
|---|---|---|
| **Reject \(H_0\)** | **Type I Error** (\(\alpha\)) | Correct (Power \(= 1-\beta\)) |
| **Fail to reject \(H_0\)** | Correct (\(1-\alpha\)) | **Type II Error** (\(\beta\)) |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Rejection tails (shaded red) -->
  <path d="M55,152 Q115,149 155,126 L155,152 Z" fill="#ef4444" fill-opacity="0.38"/>
  <path d="M485,126 Q525,149 585,152 L485,152 Z" fill="#ef4444" fill-opacity="0.38"/>
  <!-- Acceptance center (shaded emerald) -->
  <path d="M155,126 Q215,75 320,30 Q425,75 485,126 L485,152 L155,152 Z" fill="#10b981" fill-opacity="0.14"/>
  <!-- Curve -->
  <path d="M35,152 C95,152 128,144 155,126 C205,94 255,30 320,30 C385,30 435,94 485,126 C512,144 545,152 605,152" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <line x1="25" y1="152" x2="615" y2="152" stroke="currentColor" stroke-width="1.2" opacity="0.8"/>
  <line x1="155" y1="115" x2="155" y2="158" stroke="#ef4444" stroke-width="1.8"/>
  <line x1="485" y1="115" x2="485" y2="158" stroke="#ef4444" stroke-width="1.8"/>
  <line x1="320" y1="26" x2="320" y2="155" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" opacity="0.5"/>
  <!-- Labels -->
  <text x="320" y="106" font-size="12" font-weight="600" fill="#10b981" text-anchor="middle">Acceptance Region (1 − α)</text>
  <text x="320" y="123" font-size="10.5" fill="currentColor" text-anchor="middle">Fail to reject H₀</text>
  <text x="108" y="140" font-size="10.5" font-weight="600" fill="#ef4444" text-anchor="middle">α/2</text>
  <text x="532" y="140" font-size="10.5" font-weight="600" fill="#ef4444" text-anchor="middle">α/2</text>
  <text x="92" y="114" font-size="10" fill="#ef4444" text-anchor="middle">Reject H₀</text>
  <text x="548" y="114" font-size="10" fill="#ef4444" text-anchor="middle">Reject H₀</text>
  <text x="155" y="172" font-size="11" font-weight="600" fill="#ef4444" text-anchor="middle">-z_{α/2} (-1.96)</text>
  <text x="320" y="172" font-size="11" fill="currentColor" text-anchor="middle">0</text>
  <text x="485" y="172" font-size="11" font-weight="600" fill="#ef4444" text-anchor="middle">+z_{α/2} (+1.96)</text>
  <text x="320" y="193" font-size="10.5" fill="currentColor" text-anchor="middle" opacity="0.8">Two-tailed test at α = 0.05: reject H₀ if |z_calc| &gt; 1.96 (one-tailed critical value: 1.645)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Two-tailed critical (rejection) regions at α = 0.05 under the standard normal distribution of the test statistic Z.</figcaption></figure>

#### 5.2 Summary Table of Test Statistics

| Test | Sample Size | Test Statistic | Degrees of Freedom / Critical Value |
|---|---|---|---|
| **Single Proportion** (\(P = P_0\)) | Large (\(n \ge 30\)) | \(z = \dfrac{p - P_0}{\sqrt{P_0 Q_0 / n}}\) | Normal \(z_{\alpha}\) |
| **Diff. of Proportions** (\(P_1 = P_2\)) | Large | \(z = \dfrac{p_1 - p_2}{\sqrt{\bar{p}\bar{q}\left(\frac{1}{n_1}+\frac{1}{n_2}\right)}}\), \(\;\bar{p}=\dfrac{x_1+x_2}{n_1+n_2}\) | Normal \(z_{\alpha}\) |
| **Single Mean** (\(\mu = \mu_0\)) | Large | \(z = \dfrac{\bar{x} - \mu_0}{\sigma / \sqrt{n}}\) (use \(s\) if \(\sigma\) unknown) | Normal \(z_{\alpha}\) |
| **Diff. of Means** (\(\mu_1 = \mu_2\)) | Large | \(z = \dfrac{\bar{x}_1 - \bar{x}_2}{\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}}\) | Normal \(z_{\alpha}\) |
| **Variance (\(\chi^2\)-test)** (\(\sigma^2 = \sigma_0^2\)) | Small/any | \(\chi^2 = \dfrac{(n-1)s^2}{\sigma_0^2}\) (unbiased \(s^2\)) | \(\nu = n-1\) |
| **Equality of Variances (F-test)** | Small | \(F = \dfrac{s_1^2}{s_2^2}\) (place larger variance in numerator) | \(\nu_1 = n_1-1,\;\nu_2 = n_2-1\) |

#### Worked Problem 5.1 — Large-Sample Mean & Difference of Proportions

**Part (a) Single Mean:** A batch of resistors is claimed to have mean resistance \(\mu_0 = 1000\text{ }\Omega\). A sample of \(n = 64\) gives \(\bar{x} = 990\text{ }\Omega\) and \(s = 40\text{ }\Omega\). Test at \(\alpha = 0.05\) (two-tailed).
- \(H_0: \mu = 1000\text{ }\Omega\), \(\; H_1: \mu \neq 1000\text{ }\Omega\).
- \(z = \dfrac{990 - 1000}{40/\sqrt{64}} = \dfrac{-10}{5} = -2.00\).
- Since \(|z| = 2.00 > z_{0.025} = 1.96\), **reject \(H_0\)**; the mean resistance differs significantly from \(1000\text{ }\Omega\).

**Part (b) Difference of Proportions:** In Plant A, \(42\) of \(200\) relays fail burn-in; in Plant B, \(54\) of \(300\) fail. Test at \(\alpha = 0.05\) whether failure proportions are equal.
- \(p_1 = 42/200 = 0.210\), \(\; p_2 = 54/300 = 0.180\).
- Pooled proportion: \(\bar{p} = \dfrac{42+54}{200+300} = \dfrac{96}{500} = 0.192\), \(\;\bar{q} = 0.808\).
- \(z = \dfrac{0.210 - 0.180}{\sqrt{0.192 \times 0.808 \times \left(\frac{1}{200}+\frac{1}{300}\right)}} = \dfrac{0.030}{0.03595} = 0.834\).
- Since \(|z| = 0.834 < 1.96\), **fail to reject \(H_0\)**; there is no significant difference between the two plants.

#### Worked Problem 5.2 — \(\chi^2\) Test for Variance & F-Test

**Part (a) \(\chi^2\) Test:** A machine claims variance \(\sigma_0^2 = 1.0\). A sample of \(n = 10\) yields unbiased sample variance \(s^2 = 1.44\). Test \(H_0: \sigma^2 = 1.0\) vs \(H_1: \sigma^2 > 1.0\) at \(\alpha = 0.05\).
- \(\chi^2_{\text{calc}} = \dfrac{(n-1)s^2}{\sigma_0^2} = \dfrac{9 \times 1.44}{1.0} = 12.96\).
- From \(\chi^2\) tables, \(\chi^2_{0.05,\,9} = 16.92\). Since \(12.96 < 16.92\), **fail to reject \(H_0\)**.

**Part (b) F-Test:** Two small samples give \(n_1 = 8, s_1^2 = 14.5\) and \(n_2 = 10, s_2^2 = 9.2\). Test equality of population variances at \(\alpha = 0.05\) (two-tailed).
- \(F_{\text{calc}} = \dfrac{s_1^2}{s_2^2} = \dfrac{14.5}{9.2} = 1.576\), with \((\nu_1, \nu_2) = (7, 9)\).
- Critical value \(F_{0.025}(7, 9) = 4.20\). Since \(1.576 < 4.20\), **fail to reject \(H_0\)**; variances may be considered equal.

---

### Practice Problems (with Final Answers)

1. *(Module 1)* Expand \(f(x) = x(\pi - x)\) as a half-range sine series on \((0, \pi)\).  
   **Answer:** \(f(x) = \dfrac{8}{\pi}\displaystyle\sum_{n=1,3,5,\dots}\frac{\sin(nx)}{n^3}\).
2. *(Module 2)* Find the Fourier transform of the gate pulse \(f(x) = 1\) for \(|x| < a\) and \(0\) otherwise (using the \(\frac{1}{\sqrt{2\pi}}\) symmetric kernel).  
   **Answer:** \(F(s) = \sqrt{\dfrac{2}{\pi}}\dfrac{\sin(as)}{s}\).
3. *(Module 3)* Solve \((D^2 - 4DD' + 4D'^2)z = e^{x+y}\).  
   **Answer:** \(z = f_1(y + 2x) + x f_2(y + 2x) + e^{x+y}\).
4. *(Module 4)* If a factory has defect probability \(p = 0.2\), find the probability that a sample of \(n = 5\) units contains at least 2 defective units. Also, if component lifetime is exponential with mean \(10\text{ h}\), find \(P(X > 15\text{ h})\).  
   **Answer:** Binomial \(P(X \ge 2) = 0.2627\); Exponential \(P(X > 15) = e^{-1.5} \approx 0.2231\).
5. *(Module 5)* In a survey of \(n = 200\) consumers, \(120\) prefer a smart meter. Test \(H_0: P = 0.5\) against \(H_1: P \neq 0.5\) at \(\alpha = 0.05\).  
   **Answer:** \(z = 2.828 > 1.96 \implies\) **reject \(H_0\)** (significant preference).
