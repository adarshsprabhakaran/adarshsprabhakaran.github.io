---
title: "EE 010 503 — Signals and Systems"
linkTitle: "Signals and Systems"
weight: 30
description: "MGU B.Tech EE (2010 Scheme) · Semester 5 · EE 010 503 — Signals and Systems (4 credits)."
tags: ["B.Tech EE", "Semester 5", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 503`
- **Semester:** Semester 5
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 32–33)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To understand different types of signals and systems
- To provide sound knowledge in different transforms in the analysis of signals and systems

## Official MGU Syllabus

### Module 1 — (12hrs)

Signals- Classification of signals Basic operations on signals. Representation of a wave as sum of elementary functions. - Systems-Classification of systems.
Fourier series analysis of continuous time periodic signals-Fourier coefficients, exponential Fourier series, properties of continuous time Fourier series, power representation using Fourier series, Fourier spectrum. Steady state solution of electric circuits with non- sinusoidal non periodic input by Fourier series.

### Module 2 — (12hrs)

Fourier Transform- Fourier transform of standard signals, properties of Fourier transform, Amplitude and phase spectrum, Fourier Transform of periodic signals. . Inverse Fourier transform for a given spectra. System analysis with Fourier Transform-Transfer function of LTI system. Signal transmission through linear system-signal distortion-Signal band width and system bandwidth-band width and rise time, band width requirement for signal transmission.

### Module 3 — (12hrs)

Convolution and correlation of signals- Convolution theorems, Power spectral density and energy spectral density. Comparison of ESD and PSD, cross correlation of energy and power signals. Auto correlation-Auto correlation for energy signals, periodic signals, auto correlation and spectral density, relationship between convolution and correlation, Detection of periodic signals in presence of noise by correlation.

### Module 4 — (12hrs)

Sampling theory- Sampling theorem, nyquist rate, reconstruction of signal, effects of under sampling, sampling of band pass signals, sampling techniques, comparison of various sampling methods. Time domain analysis of discrete time system- solution of difference equation, natural and forced response. Impulse response and convolution-convolution of two sequences, Causality ,FIR and IIR systems, Stability, Step response, Correlation of two sequences. Inverse system and Deconvolution.

### Module 5 — (12hrs)

Symmetrical two port network-image impedance –characteristics impedance-and propagation constant of a symmetrical two port network-properties of symmetrical two port network - symmetrical two port network as a filter- filter fundamentals-pass and stop bands-behaviour of iterative impedance- constant –k, low pass, high pass and band pass filters- m derived T and ∏ sections and their applications for finite attenuation at filter terminals – band pass and band elimination filters

## Text Books

1. Alan V Openhein and Schafer, Signals and Systems, Pearson.
2. Ravikumar , Signals and Systems ,PHI
3. Dr. S. Palani, Signals and Systems, Ane Books Pvt. Ltd. First Edition, 2009

## References

1. Luis F Chapparo, Signals and systems; Elsevier Publications,2011
2. Roberts, Fundamentals of Signals and Systems (SIE), 2e, Tata McGraw –Hill Education New Delhi,2010
3. D.C. Dhubkarya , Networks and Systems, University Press, New Delhi,2008.
4. P.Ramesh Babu and R. Ananda Natarajan, ,Signals and systems, SCITECH
5. Simon Haykin and Barry Van Veen , Signals and Systems, Second Edn,John Wiley,India ,2010.
6. Robert A. Gabel and Richard A. Robert, Signals and Systems, Wiley, India
7. D.Ganesh Rao, R.V. Srinivasa Murthy, Network Analysis, A Simplied Approach Sanguine Technical Publishers.

---

## Detailed Lecture Notes & Worked Problems

### Module 1 Notes — Signals, Systems & Continuous-Time Fourier Series

#### Classification of Signals & Basic Operations

- **Continuous-Time (CT) vs Discrete-Time (DT):** \(x(t)\) defined for all \(t \in \mathbb{R}\); \(x[n]\) defined only at integers \(n \in \mathbb{Z}\).
- **Periodic vs Aperiodic:** \(x(t + T_0) = x(t)\) for all \(t\); fundamental period \(T_0\) is the smallest positive such \(T\). For DT: \(x[n + N] = x[n]\) (requires \(\frac{\omega_0}{2\pi}\) rational).
- **Energy vs Power Signals:**
  $$E = \int_{-\infty}^{\infty} |x(t)|^2\,dt, \qquad P = \lim_{T\to\infty}\frac{1}{T}\int_{-T/2}^{T/2}|x(t)|^2\,dt$$
  Energy signal: \(0 < E < \infty,\; P = 0\). Power signal: \(0 < P < \infty,\; E = \infty\).
- **Even & Odd decomposition:** \(x(t) = x_e(t) + x_o(t)\), where \(x_e(t) = \frac{x(t)+x(-t)}{2}\) and \(x_o(t) = \frac{x(t)-x(-t)}{2}\).
- **Basic Operations on \(x(t)\):** For \(y(t) = x(at - b) = x\!\left(a(t - b/a)\right)\): shift right by \(b/a\) (or shift first by \(b\), then time-scale by \(a\)); \(a < 0\) includes time reversal.
- **Elementary building blocks:** Impulse \(\delta(t)\) (area 1, \(\int x(t)\delta(t-t_0)\,dt = x(t_0)\)), unit step \(u(t)\), unit ramp \(r(t) = t\,u(t)\), rectangular pulse \(\operatorname{rect}(t/\tau)\), and complex exponential \(e^{st}\). Any piecewise linear waveform can be decomposed as a sum of shifted steps and ramps.

#### Classification of Systems

| Property | Mathematical Test (\(y = \mathcal{T}\{x\}\)) |
|---|---|
| **Linear** | \(\mathcal{T}\{a_1 x_1 + a_2 x_2\} = a_1 y_1 + a_2 y_2\) (homogeneity + additivity) |
| **Time-Invariant** | \(\mathcal{T}\{x(t - t_0)\} = y(t - t_0)\) |
| **Causal** | \(y(t_0)\) depends only on \(x(t)\) for \(t \le t_0\) |
| **Static (Memoryless)** | \(y(t_0)\) depends only on \(x(t_0)\) |
| **BIBO Stable** | \(|x(t)| \le M_x < \infty \implies |y(t)| \le M_y < \infty\) (\(\int |h(t)|\,dt < \infty\) for LTI) |
| **Invertible** | Distinct inputs produce distinct outputs |

#### Continuous-Time Fourier Series (CTFS)

Under the **Dirichlet conditions** (bounded, finite extrema and finite discontinuities per period), a periodic signal with fundamental angular frequency \(\omega_0 = \frac{2\pi}{T_0}\) can be represented as:

1. **Trigonometric Fourier Series:**
   $$x(t) = a_0 + \sum_{n=1}^{\infty}\left(a_n \cos n\omega_0 t + b_n \sin n\omega_0 t\right)$$
   $$a_0 = \frac{1}{T_0}\int_{T_0} x(t)\,dt, \qquad a_n = \frac{2}{T_0}\int_{T_0} x(t)\cos n\omega_0 t\,dt, \qquad b_n = \frac{2}{T_0}\int_{T_0} x(t)\sin n\omega_0 t\,dt$$
2. **Exponential Fourier Series:**
   $$x(t) = \sum_{n=-\infty}^{\infty} c_n e^{jn\omega_0 t}, \qquad c_n = \frac{1}{T_0}\int_{T_0} x(t)e^{-jn\omega_0 t}\,dt$$
   with \(c_0 = a_0\), \(c_n = \frac{a_n - jb_n}{2}\), and \(c_{-n} = c_n^* = \frac{a_n + jb_n}{2}\) for real \(x(t)\).
3. **Parseval's Power Theorem:**
   $$P_{\text{avg}} = \frac{1}{T_0}\int_{T_0} |x(t)|^2\,dt = \sum_{n=-\infty}^{\infty} |c_n|^2 = a_0^2 + \frac{1}{2}\sum_{n=1}^{\infty}(a_n^2 + b_n^2)$$
4. **Symmetry shortcuts:** *Even:* \(b_n = 0\); *Odd:* \(a_0 = a_n = 0\); *Half-wave odd symmetry* \(x(t + T_0/2) = -x(t)\): only **odd harmonics** survive.
5. **Steady-state response of linear electric circuits:** For a non-sinusoidal periodic excitation, find the phasor response at each harmonic \(n\omega_0\) using \(Z(jn\omega_0)\) and apply superposition. *(Note: Non-periodic inputs cannot be expanded in a discrete harmonic series; they require the continuous Fourier Integral / Transform developed in Module 2.)*

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr503a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left: Odd Square Wave -->
  <text x="155" y="20" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Periodic Square Wave x(t) (Odd)</text>
  <line x1="25" y1="115" x2="290" y2="115" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr503a)"/>
  <line x1="155" y1="190" x2="155" y2="40" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr503a)"/>
  <polyline points="45,115 45,165 100,165 100,65 155,65 155,165 210,165 210,65 265,65 265,115" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <text x="148" y="61" text-anchor="end" font-size="10.5" fill="#3b82f6">+A</text>
  <text x="148" y="172" text-anchor="end" font-size="10.5" fill="#3b82f6">−A</text>
  <text x="210" y="182" text-anchor="middle" font-size="10" fill="currentColor">T₀/2</text>
  <text x="265" y="182" text-anchor="middle" font-size="10" fill="currentColor">T₀</text>
  <text x="292" y="119" font-size="11" fill="currentColor">t</text>
  <text x="155" y="203" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">cₙ = 2A/(jπn) for odd n</text>
  <!-- Divider -->
  <line x1="322" y1="18" x2="322" y2="205" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- Right: Double-sided Magnitude Spectrum |c_n| -->
  <text x="502" y="20" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Double-Sided Line Spectrum |cₙ|</text>
  <line x1="350" y1="168" x2="655" y2="168" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr503a)"/>
  <line x1="502" y1="185" x2="502" y2="38" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr503a)"/>
  <text x="658" y="172" font-size="11" fill="currentColor">nω₀</text>
  <!-- Envelope 2A/(pi |n|) -->
  <path d="M 372 150 Q 430 142 478 58" fill="none" stroke="#f59e0b" stroke-width="1.1" stroke-dasharray="4,3"/>
  <path d="M 632 150 Q 574 142 526 58" fill="none" stroke="#f59e0b" stroke-width="1.1" stroke-dasharray="4,3"/>
  <!-- Stems at n = ±1, ±3, ±5 -->
  <g stroke="#ef4444" stroke-width="2.2">
    <line x1="526" y1="168" x2="526" y2="62"/><line x1="478" y1="168" x2="478" y2="62"/>
    <line x1="574" y1="168" x2="574" y2="133"/><line x1="430" y1="168" x2="430" y2="133"/>
    <line x1="622" y1="168" x2="622" y2="147"/><line x1="382" y1="168" x2="382" y2="147"/>
  </g>
  <g fill="#ef4444">
    <circle cx="526" cy="62" r="3.5"/><circle cx="478" cy="62" r="3.5"/>
    <circle cx="574" cy="133" r="3.5"/><circle cx="430" cy="133" r="3.5"/>
    <circle cx="622" cy="147" r="3.5"/><circle cx="382" cy="147" r="3.5"/>
  </g>
  <g font-size="9.5" text-anchor="middle" fill="currentColor">
    <text x="526" y="182">+1</text><text x="478" y="182">−1</text>
    <text x="574" y="182">+3</text><text x="430" y="182">−3</text>
    <text x="622" y="182">+5</text><text x="382" y="182">−5</text>
  </g>
  <text x="532" y="57" font-size="9.5" fill="#ef4444">2A/π</text>
  <text x="580" y="128" font-size="9.5" fill="#ef4444">2A/3π</text>
  <text x="502" y="203" text-anchor="middle" font-size="10" fill="#f59e0b">Envelope decays as 1/|n| (even harmonics = 0)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Periodic odd square wave and its double-sided exponential Fourier magnitude spectrum |cₙ|.</figcaption>
</figure>

#### Worked Problem 1.1 — Signal Classification & Power

**Problem:** Determine whether \(x(t) = 4\cos(10\pi t + \frac{\pi}{4}) + 2\sin(20\pi t)\) is periodic, find its fundamental period \(T_0\), and compute its average power using Parseval's theorem.

- **Periods of components:** \(T_1 = \frac{2\pi}{10\pi} = 0.2\text{ s}\); \(T_2 = \frac{2\pi}{20\pi} = 0.1\text{ s}\).
- **Ratio:** \(\frac{T_1}{T_2} = 2\) (rational!) \(\implies\) **periodic** with \(T_0 = \text{LCM}(0.2, 0.1) = \mathbf{0.2\text{ s}}\).
- **Average power (orthogonal sinusoids):**
  $$P = \frac{4^2}{2} + \frac{2^2}{2} = 8 + 2 = \mathbf{10\text{ W}}$$
- *(Hence \(x(t)\) is a **power signal** with \(E = \infty\).)*

#### Worked Problem 1.2 — Steady-State RL Circuit Response to Non-Sinusoidal Input

**Problem:** A voltage \(v(t) = 10 + 20\cos(100t) + 10\sin(300t)\text{ V}\) is applied to a series RL circuit with \(R = 10\text{ }\Omega\) and \(L = 0.1\text{ H}\). Find the steady-state current \(i(t)\).

- **DC (\(\omega = 0\)):** Inductor is short circuit \(\implies I_0 = \frac{10}{10} = 1\text{ A}\).
- **At \(\omega = 100\text{ rad/s}\):** \(Z_1 = 10 + j(100)(0.1) = 10 + j10 = 10\sqrt{2}\angle 45^\circ\text{ }\Omega \implies I_1 = \frac{20}{10\sqrt{2}}\angle -45^\circ = \sqrt{2}\angle -45^\circ\text{ A}\).
- **At \(\omega = 300\text{ rad/s}\):** \(Z_3 = 10 + j30 = 31.62\angle 71.57^\circ\text{ }\Omega \implies I_3 = \frac{10}{31.62}\angle -71.57^\circ = 0.316\angle -71.57^\circ\text{ A}\).
- **Answer:** \(i(t) = 1 + 1.414\cos(100t - 45^\circ) + 0.316\sin(300t - 71.57^\circ)\text{ A}\).

---

### Module 2 Notes — Fourier Transform & LTI System Analysis

#### Continuous-Time Fourier Transform (CTFT)

$$X(j\omega) = \mathcal{F}\{x(t)\} = \int_{-\infty}^{\infty} x(t)e^{-j\omega t}\,dt, \qquad x(t) = \frac{1}{2\pi}\int_{-\infty}^{\infty} X(j\omega)e^{j\omega t}\,d\omega$$

#### Standard Transform Pairs & Key Properties

| Time Signal \(x(t)\) | Fourier Transform \(X(j\omega)\) |
|---|---|
| \(\delta(t)\) | \(1\) |
| \(1\) (DC) | \(2\pi\delta(\omega)\) |
| \(u(t)\) | \(\pi\delta(\omega) + \dfrac{1}{j\omega}\) |
| \(\operatorname{sgn}(t)\) | \(\dfrac{2}{j\omega}\) |
| \(e^{-at}u(t)\; (a>0)\) | \(\dfrac{1}{a + j\omega}\) |
| \(A\,\operatorname{rect}(t/\tau)\) | \(A\tau\,\operatorname{sinc}\!\left(\dfrac{\omega\tau}{2\pi}\right) = A\tau\,\dfrac{\sin(\omega\tau/2)}{\omega\tau/2}\) |
| \(\cos(\omega_0 t)\) | \(\pi\left[\delta(\omega - \omega_0) + \delta(\omega + \omega_0)\right]\) |
| Periodic \(\sum c_n e^{jn\omega_0 t}\) | \(2\pi\sum_{n=-\infty}^{\infty} c_n \delta(\omega - n\omega_0)\) |

Key properties: **Linearity**, **Time shift** \(x(t-t_0)\leftrightarrow e^{-j\omega t_0}X(j\omega)\), **Frequency shift** \(e^{j\omega_0 t}x(t)\leftrightarrow X(j(\omega-\omega_0))\), **Scaling** \(x(at)\leftrightarrow \frac{1}{|a|}X(j\omega/a)\), **Duality** \(X(t)\leftrightarrow 2\pi x(-\omega)\), **Differentiation** \(\frac{dx}{dt}\leftrightarrow j\omega X(j\omega)\), **Convolution** \(x*h \leftrightarrow X(j\omega)H(j\omega)\), **Multiplication** \(x\cdot y \leftrightarrow \frac{1}{2\pi}X*Y\).

#### Distortionless Transmission, Bandwidth & Rise Time

An LTI system with frequency response \(H(j\omega) = |H(j\omega)|e^{j\phi(\omega)}\) transmits a signal **without distortion** if \(y(t) = K\,x(t - t_d)\), which requires:

$$|H(j\omega)| = K \quad (\text{constant gain}), \qquad \phi(\omega) = -\omega t_d \quad (\text{linear phase / constant group delay } t_g = -\frac{d\phi}{d\omega})$$

Failure of the first causes **amplitude distortion**; failure of the second causes **phase/delay distortion**.

**Bandwidth–Rise Time Relation:** For a first-order RC low-pass filter (\(H(j\omega) = \frac{1}{1+j\omega RC}\)), the 3-dB bandwidth is \(f_{3\text{dB}} = \frac{1}{2\pi RC}\) and the 10%–90% step rise time is \(t_r = RC\ln 9 \approx 2.2\,RC\):

$$B \cdot t_r = \frac{2.2}{2\pi} \approx \mathbf{0.35}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr503b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left: Rectangular pulse -->
  <text x="145" y="20" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Rectangular Pulse x(t)</text>
  <line x1="25" y1="160" x2="265" y2="160" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr503b)"/>
  <line x1="145" y1="185" x2="145" y2="38" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr503b)"/>
  <rect x="95" y="65" width="100" height="95" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="2.2"/>
  <text x="95" y="176" text-anchor="middle" font-size="10.5" fill="currentColor">−τ/2</text>
  <text x="195" y="176" text-anchor="middle" font-size="10.5" fill="currentColor">+τ/2</text>
  <text x="152" y="59" font-size="10.5" fill="#3b82f6">A</text>
  <text x="268" y="164" font-size="11" fill="currentColor">t</text>
  <!-- Double arrow -->
  <line x1="278" y1="115" x2="328" y2="115" stroke="#8b5cf6" stroke-width="2" marker-start="url(#arr503b)" marker-end="url(#arr503b)"/>
  <text x="303" y="105" text-anchor="middle" font-size="11" font-weight="700" fill="#8b5cf6">FT</text>
  <!-- Right: Sinc spectrum -->
  <text x="505" y="20" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Spectrum X(jω) = Aτ·sinc(ωτ/2π)</text>
  <line x1="340" y1="145" x2="665" y2="145" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr503b)"/>
  <line x1="505" y1="185" x2="505" y2="35" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr503b)"/>
  <path d="M 355 145 Q 370 158 385 145 Q 410 120 435 145 Q 460 178 475 145 Q 490 48 505 48 Q 520 48 535 145 Q 550 178 575 145 Q 600 120 625 145 Q 640 158 655 145" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <text x="513" y="49" font-size="10.5" fill="#10b981">Aτ</text>
  <g font-size="9.5" text-anchor="middle" fill="currentColor">
    <text x="475" y="138">−2π/τ</text>
    <text x="537" y="138">2π/τ</text>
    <text x="432" y="159">−4π/τ</text>
    <text x="576" y="159">4π/τ</text>
  </g>
  <text x="505" y="202" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">First-null bandwidth B ≈ 1/τ Hz (narrower pulse → wider bandwidth)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Fourier Transform duality between a time-domain rectangular pulse and its frequency-domain sinc spectrum.</figcaption>
</figure>

#### Worked Problem 2.1 — RC System Analysis with Fourier Transform

**Problem:** An input \(x(t) = e^{-2t}u(t)\) is applied to an LTI system with impulse response \(h(t) = e^{-5t}u(t)\). Find the output \(y(t)\) using the Fourier Transform.

- **Transforms:** \(X(j\omega) = \frac{1}{2 + j\omega}\) and \(H(j\omega) = \frac{1}{5 + j\omega}\).
- **Multiply & Partial Fractions:**
  $$Y(j\omega) = \frac{1}{(2+j\omega)(5+j\omega)} = \frac{1/3}{2+j\omega} - \frac{1/3}{5+j\omega}$$
- **Inverse FT:**
  $$y(t) = \frac{1}{3}\left(e^{-2t} - e^{-5t}\right)u(t)$$

#### Worked Problem 2.2 — Bandwidth & Rise Time

**Problem:** Calculate the minimum 3-dB bandwidth required for an RC amplifier stage to pass a pulse with a 10%–90% rise time of \(t_r = 0.7\text{ }\mu\text{s}\).

- **Formula:** \(B \cdot t_r \approx 0.35\).
- **Calculation:** \(B = \frac{0.35}{0.7 \times 10^{-6}} = 500\text{ kHz}\).
- **Answer:** Minimum bandwidth \(= \mathbf{500\text{ kHz}}\).

---

### Module 3 Notes — Convolution, Correlation, ESD & PSD

#### Convolution Integral & Theorems

$$y(t) = x(t) * h(t) = \int_{-\infty}^{\infty} x(\tau)h(t - \tau)\,d\tau$$

- **Time-convolution theorem:** \(x(t) * h(t) \longleftrightarrow X(j\omega)H(j\omega)\).
- **Frequency-convolution theorem:** \(x(t)h(t) \longleftrightarrow \frac{1}{2\pi}\left[X(j\omega) * H(j\omega)\right]\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 195" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr503c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Panel 1: x(tau) and h(t-tau) overlap -->
  <text x="165" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Flip &amp; Shift: x(τ) and h(t − τ)</text>
  <line x1="25" y1="145" x2="300" y2="145" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr503c)"/>
  <line x1="80" y1="165" x2="80" y2="38" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr503c)"/>
  <rect x="80" y="70" width="90" height="75" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="2"/>
  <rect x="130" y="70" width="90" height="75" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,3"/>
  <rect x="130" y="70" width="40" height="75" fill="rgba(16,185,129,0.28)"/>
  <text x="103" y="64" font-size="10.5" fill="#3b82f6">x(τ)</text>
  <text x="200" y="64" font-size="10.5" fill="#ef4444">h(t−τ)</text>
  <text x="150" y="112" text-anchor="middle" font-size="9.5" font-weight="600" fill="#10b981">area</text>
  <text x="80" y="160" text-anchor="middle" font-size="10" fill="currentColor">0</text>
  <text x="170" y="160" text-anchor="middle" font-size="10" fill="currentColor">T</text>
  <text x="220" y="160" text-anchor="middle" font-size="10" fill="currentColor">t</text>
  <text x="303" y="149" font-size="11" fill="currentColor">τ</text>
  <!-- Panel 2: Resulting triangle y(t) -->
  <text x="505" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Output y(t) = x(t) * h(t) (Triangular)</text>
  <line x1="365" y1="145" x2="645" y2="145" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr503c)"/>
  <line x1="405" y1="165" x2="405" y2="38" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr503c)"/>
  <polygon points="405,145 505,55 605,145" fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="2.4"/>
  <text x="505" y="47" text-anchor="middle" font-size="10.5" font-weight="600" fill="#10b981">Peak = A₁A₂T</text>
  <text x="405" y="160" text-anchor="middle" font-size="10" fill="currentColor">0</text>
  <text x="505" y="160" text-anchor="middle" font-size="10" fill="currentColor">T</text>
  <text x="605" y="160" text-anchor="middle" font-size="10" fill="currentColor">2T</text>
  <text x="649" y="149" font-size="11" fill="currentColor">t</text>
  <text x="340" y="185" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">Convolving two equal-width pulses of duration T yields a triangle of duration 2T.</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Graphical convolution of two identical rectangular pulses of width T.</figcaption>
</figure>

#### ESD vs PSD & Correlation Functions

| Parameter | Energy Spectral Density (ESD, \(\psi_x(\omega)\)) | Power Spectral Density (PSD, \(S_x(\omega)\)) |
|---|---|---|
| **Applicable signals** | Energy signals (\(E < \infty,\; P = 0\)) | Power/periodic signals (\(P < \infty,\; E = \infty\)) |
| **Formula** | \(\psi_x(\omega) = \|X(j\omega)\|^2\) | \(S_x(\omega) = \lim_{T\to\infty}\frac{\|X_T(j\omega)\|^2}{T}\) |
| **Total value** | \(E = \frac{1}{2\pi}\int_{-\infty}^{\infty}\psi_x(\omega)\,d\omega\) | \(P = \frac{1}{2\pi}\int_{-\infty}^{\infty} S_x(\omega)\,d\omega\) |
| **Wiener–Khinchin Pair** | \(R_x(\tau) \longleftrightarrow \psi_x(\omega)\) | \(R_x(\tau) \longleftrightarrow S_x(\omega)\) |
| **Output spectrum** | \(\psi_y(\omega) = \|H(j\omega)\|^2 \psi_x(\omega)\) | \(S_y(\omega) = \|H(j\omega)\|^2 S_x(\omega)\) |

- **Cross-correlation (energy signals):** \(R_{xy}(\tau) = \int_{-\infty}^{\infty} x(t)y(t-\tau)\,dt = x(\tau) * y(-\tau)\).
- **Auto-correlation:**
  - *Energy:* \(R_x(\tau) = \int_{-\infty}^{\infty} x(t)x(t-\tau)\,dt\), with \(R_x(0) = E\) and \(|R_x(\tau)| \le R_x(0)\).
  - *Periodic (power):* \(R_x(\tau) = \frac{1}{T_0}\int_{T_0} x(t)x(t-\tau)\,dt\), with \(R_x(0) = P\) and \(R_x(\tau + T_0) = R_x(\tau)\).
- **Noise detection by auto-correlation:** For \(r(t) = s(t) + n(t)\) (uncorrelated zero-mean noise + periodic signal), \(R_r(\tau) = R_s(\tau) + R_n(\tau)\). Since white noise has \(R_n(\tau) = \frac{N_0}{2}\delta(\tau)\), for \(|\tau| > 0\) only the **periodic component \(R_s(\tau)\)** remains, revealing both the signal's presence and period \(T_0\)!

#### Worked Problem 3.1 — Auto-Correlation & Energy of Causal Exponential

**Problem:** Find the auto-correlation \(R_x(\tau)\) and ESD \(\psi_x(\omega)\) of \(x(t) = e^{-at}u(t)\) (\(a > 0\)).

- **For \(\tau \ge 0\):** \(R_x(\tau) = \int_\tau^\infty e^{-at}e^{-a(t-\tau)}\,dt = e^{a\tau}\int_\tau^\infty e^{-2at}\,dt = \frac{1}{2a}e^{-a\tau}\).
- **Even symmetry:** \(R_x(\tau) = \frac{1}{2a}e^{-a|\tau|}\) for all \(\tau\).
- **Total energy:** \(E = R_x(0) = \frac{1}{2a}\text{ J}\).
- **ESD (Wiener–Khinchin):** \(\psi_x(\omega) = \mathcal{F}\!\left\{\frac{1}{2a}e^{-a|\tau|}\right\} = |X(j\omega)|^2 = \dfrac{1}{a^2 + \omega^2}\).

#### Worked Problem 3.2 — Convolution of Unit Step & Exponential

**Problem:** Compute \(y(t) = u(t) * e^{-3t}u(t)\).

- Since \(x(\tau) = u(\tau)\) and \(h(t-\tau) = e^{-3(t-\tau)}u(t-\tau)\), the overlap interval for \(t \ge 0\) is \(0 \le \tau \le t\):
  $$y(t) = \int_0^t e^{-3(t-\tau)}\,d\tau = e^{-3t}\left[\frac{e^{3\tau}}{3}\right]_0^t = \frac{1}{3}\left(1 - e^{-3t}\right)u(t)$$

---

### Module 4 Notes — Sampling Theory & Discrete-Time Systems

#### Nyquist–Shannon Sampling Theorem

A band-limited signal \(x(t)\) containing no frequency components above \(f_m\) Hz can be **exactly reconstructed** from its uniform samples \(x(nT_s)\) if and only if:

$$f_s \ge 2 f_m \qquad (\text{Nyquist rate} = 2f_m,\quad \text{Nyquist interval} = \frac{1}{2f_m})$$

- **Ideal reconstruction:** Passing impulse-sampled signal through an ideal LPF with cutoff \(f_m < f_c < f_s - f_m\) yields sinc interpolation: \(x(t) = \sum_{n=-\infty}^{\infty} x(nT_s)\,\operatorname{sinc}\!\left(\frac{t - nT_s}{T_s}\right)\).
- **Undersampling (\(f_s < 2f_m\)):** Spectral replicas overlap causing **aliasing** (high frequencies fold back as false low frequencies). Prevented by an **anti-aliasing LPF** before the sampler.
- **Bandpass sampling:** For a signal occupying \([f_L, f_H]\) with bandwidth \(B = f_H - f_L\), minimum sampling rate is \(f_s = \frac{2f_H}{k}\) where \(k = \lfloor f_H / B \rfloor\).

| Sampling Technique | Pulse Shape | Practical Implementation | Distortion |
|---|---|---|---|
| **Ideal (Impulse)** | Dirac train \(\delta(t-nT_s)\) | Theoretical reference | None (if \(f_s \ge 2f_m\)) |
| **Natural** | Finite-width pulses tracing \(x(t)\) | Analog switch / chopper | Harmonic scaling only |
| **Flat-Top (S/H)** | Constant amplitude during \(\tau\) | Sample-and-Hold circuit | **Aperture effect** (\(\operatorname{sinc}(\pi f\tau)\) droop; fix with equalizer) |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 200" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr503d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Top: Proper Sampling (fs > 2fm) -->
  <text x="165" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="#10b981">Proper Sampling (fₛ &gt; 2fₘ) — No Aliasing</text>
  <line x1="20" y1="125" x2="315" y2="125" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr503d)"/>
  <line x1="165" y1="138" x2="165" y2="38" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2"/>
  <polygon points="125,125 165,58 205,125" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.8"/>
  <polygon points="35,125 75,58 115,125" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.5"/>
  <polygon points="215,125 255,58 295,125" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.5"/>
  <rect x="119" y="50" width="92" height="75" fill="none" stroke="#8b5cf6" stroke-width="1.4" stroke-dasharray="4,2"/>
  <text x="165" y="46" text-anchor="middle" font-size="9.5" fill="#8b5cf6">Ideal LPF</text>
  <text x="75" y="142" text-anchor="middle" font-size="9.5" fill="currentColor">−fₛ</text>
  <text x="125" y="142" text-anchor="middle" font-size="9.5" fill="currentColor">−fₘ</text>
  <text x="205" y="142" text-anchor="middle" font-size="9.5" fill="currentColor">fₘ</text>
  <text x="255" y="142" text-anchor="middle" font-size="9.5" fill="currentColor">fₛ</text>
  <text x="165" y="168" text-anchor="middle" font-size="10" fill="#10b981">Guard band keeps replicas separated</text>
  <!-- Divider -->
  <line x1="340" y1="18" x2="340" y2="180" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- Right: Undersampling (fs < 2fm) -->
  <text x="510" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="#ef4444">Undersampling (fₛ &lt; 2fₘ) — Aliasing!</text>
  <line x1="365" y1="125" x2="660" y2="125" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr503d)"/>
  <line x1="510" y1="138" x2="510" y2="38" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2"/>
  <polygon points="462,125 510,58 558,125" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.8"/>
  <polygon points="392,125 440,58 488,125" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.6"/>
  <polygon points="532,125 580,58 628,125" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.6"/>
  <!-- Overlap highlight -->
  <polygon points="462,125 475,107 488,125" fill="rgba(239,68,68,0.45)"/>
  <polygon points="532,125 545,107 558,125" fill="rgba(239,68,68,0.45)"/>
  <text x="440" y="142" text-anchor="middle" font-size="9.5" fill="currentColor">−fₛ</text>
  <text x="580" y="142" text-anchor="middle" font-size="9.5" fill="currentColor">fₛ</text>
  <text x="510" y="168" text-anchor="middle" font-size="10" fill="#ef4444">Shaded overlap corrupts baseband permanently</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: Spectrum of a sampled signal showing clean recovery (fₛ &gt; 2fₘ) vs. aliasing distortion (fₛ &lt; 2fₘ).</figcaption>
</figure>

#### Discrete-Time LTI Systems & Difference Equations

- **LCCDE:** \(\sum_{k=0}^{N} a_k y[n-k] = \sum_{m=0}^{M} b_m x[n-m]\). Total response = **Natural (homogeneous) response** \(y_h[n]\) + **Forced (particular) response** \(y_p[n]\).
- **Convolution sum:** \(y[n] = x[n] * h[n] = \sum_{k=-\infty}^{\infty} x[k]h[n-k]\). Length of linear convolution of sequences of lengths \(L_1\) and \(L_2\) is \(L_1 + L_2 - 1\).
- **FIR vs IIR:** *FIR* has finite-duration \(h[n]\) (always BIBO stable, non-recursive, exact linear phase possible). *IIR* has infinite-duration \(h[n]\) (recursive feedback; lower order, requires stability check \(\sum_{n=-\infty}^{\infty}|h[n]| < \infty\)).
- **Causality:** \(h[n] = 0\) for all \(n < 0\). **Step response:** \(s[n] = \sum_{k=-\infty}^{n} h[k]\).
- **Inverse system & Deconvolution:** \(h[n] * h_{\text{inv}}[n] = \delta[n]\); recovers unknown input \(x[n] = y[n] * h_{\text{inv}}[n]\).

#### Worked Problem 4.1 — Nyquist Rate & Discrete Convolution

**Problem:** (a) Find the Nyquist rate of \(x(t) = 3\cos(200\pi t) + 5\sin(500\pi t)\). (b) Convolve \(x[n] = \{1, 2, 3\}\) and \(h[n] = \{2, 1\}\) (both starting at \(n=0\)).

- **(a)** \(f_1 = 100\text{ Hz},\; f_2 = 250\text{ Hz} \implies f_m = 250\text{ Hz} \implies f_{\text{Nyq}} = 2f_m = \mathbf{500\text{ Hz}}\).
- **(b)** \(y[n]\) has length \(3 + 2 - 1 = 4\):
  - \(y[0] = 1(2) = 2\)
  - \(y[1] = 1(1) + 2(2) = 5\)
  - \(y[2] = 2(1) + 3(2) = 8\)
  - \(y[3] = 3(1) = 3\)
  - **Answer:** \(y[n] = \{\mathbf{2, 5, 8, 3}\}\).

#### Worked Problem 4.2 — Solution of First-Order Difference Equation

**Problem:** Solve \(y[n] - 0.5y[n-1] = u[n]\) with \(y[-1] = 0\).

- **Natural (homogeneous):** \(y_h[n] = C(0.5)^n\).
- **Forced (particular) for step \(u[n]\):** Try \(y_p[n] = K \implies K - 0.5K = 1 \implies K = 2\).
- **Total:** \(y[n] = C(0.5)^n + 2\).
- **Initial condition:** At \(n=0\), \(y[0] = 0.5y[-1] + 1 = 1 \implies C(1) + 2 = 1 \implies C = -1\).
- **Answer:** \(y[n] = \left[2 - (0.5)^n\right]u[n]\).

---

### Module 5 Notes — Symmetrical Two-Port Networks & Classical Filters

For a **symmetrical** two-port network (T with series arms \(Z_1/2\) and shunt arm \(Z_2\), or \(\Pi\) with series arm \(Z_1\) and shunt arms \(2Z_2\)):

- **Characteristic Impedance (\(Z_0\)) & Propagation Constant (\(\gamma = \alpha + j\beta\)):**
  $$Z_{0T} = \sqrt{\frac{Z_1^2}{4} + Z_1 Z_2} = \sqrt{Z_{1}Z_{2}\left(1 + \frac{Z_1}{4Z_2}\right)}, \qquad Z_{0\Pi} = \frac{Z_1 Z_2}{Z_{0T}}$$
  $$Z_0 = \sqrt{Z_{oc}\,Z_{sc}}, \qquad \tanh\!\left(\frac{\gamma}{2}\right) = \sqrt{\frac{Z_{sc}}{Z_{oc}}}$$
  *(For a symmetrical network, image impedances are equal: \(Z_{I1} = Z_{I2} = Z_0\), and iterative impedance equals \(Z_0\).)*
- **Passband vs Stopband:** In a reactive (lossless) filter:
  - **Passband:** \(-1 < \frac{Z_1}{4Z_2} < 0 \implies Z_0\) is purely real, \(\alpha = 0\), \(\beta \neq 0\).
  - **Stopband:** \(\frac{Z_1}{4Z_2} < -1\) or \(> 0 \implies Z_0\) is purely imaginary, \(\alpha > 0\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Constant-k LPF T-section -->
  <text x="155" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Constant-k LPF (T-Section)</text>
  <circle cx="35" cy="70" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="35" cy="150" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="275" cy="70" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="275" cy="150" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="39" y1="70" x2="70" y2="70" stroke="currentColor" stroke-width="1.6"/>
  <!-- L/2 left -->
  <path d="M 70 70 Q 77 56 84 70 Q 91 56 98 70 Q 105 56 112 70 Q 119 56 126 70" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="98" y="52" text-anchor="middle" font-size="10.5" fill="#3b82f6">L/2</text>
  <line x1="126" y1="70" x2="184" y2="70" stroke="currentColor" stroke-width="1.6"/>
  <!-- L/2 right -->
  <path d="M 184 70 Q 191 56 198 70 Q 205 56 212 70 Q 219 56 226 70 Q 233 56 240 70" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="212" y="52" text-anchor="middle" font-size="10.5" fill="#3b82f6">L/2</text>
  <line x1="240" y1="70" x2="271" y2="70" stroke="currentColor" stroke-width="1.6"/>
  <!-- Shunt C -->
  <line x1="155" y1="70" x2="155" y2="104" stroke="currentColor" stroke-width="1.6"/>
  <line x1="140" y1="104" x2="170" y2="104" stroke="#10b981" stroke-width="2.2"/>
  <line x1="140" y1="113" x2="170" y2="113" stroke="#10b981" stroke-width="2.2"/>
  <line x1="155" y1="113" x2="155" y2="150" stroke="currentColor" stroke-width="1.6"/>
  <text x="176" y="112" font-size="10.5" fill="#10b981">C</text>
  <line x1="39" y1="150" x2="271" y2="150" stroke="currentColor" stroke-width="1.6"/>
  <text x="155" y="182" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">Rₖ = √(L/C),   f꜀ = 1/(π√LC)</text>
  <!-- Divider -->
  <line x1="322" y1="15" x2="322" y2="195" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>
  <!-- m-derived LPF T-section -->
  <text x="505" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">m-Derived LPF (T-Section)</text>
  <circle cx="360" cy="70" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="360" cy="158" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="650" cy="70" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="650" cy="158" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="364" y1="70" x2="405" y2="70" stroke="currentColor" stroke-width="1.6"/>
  <path d="M 405 70 Q 412 56 419 70 Q 426 56 433 70 Q 440 56 447 70 Q 454 56 461 70" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="433" y="52" text-anchor="middle" font-size="10.5" fill="#3b82f6">mL/2</text>
  <line x1="461" y1="70" x2="549" y2="70" stroke="currentColor" stroke-width="1.6"/>
  <path d="M 549 70 Q 556 56 563 70 Q 570 56 577 70 Q 584 56 591 70 Q 598 56 605 70" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="577" y="52" text-anchor="middle" font-size="10.5" fill="#3b82f6">mL/2</text>
  <line x1="605" y1="70" x2="646" y2="70" stroke="currentColor" stroke-width="1.6"/>
  <!-- Series tuned shunt branch -->
  <line x1="505" y1="70" x2="505" y2="85" stroke="currentColor" stroke-width="1.6"/>
  <path d="M 505 85 Q 519 91 505 97 Q 519 103 505 109 Q 519 115 505 121" fill="none" stroke="#ef4444" stroke-width="2"/>
  <text x="524" y="106" font-size="10" fill="#ef4444">(1−m²)L/(4m)</text>
  <line x1="505" y1="121" x2="505" y2="132" stroke="currentColor" stroke-width="1.6"/>
  <line x1="490" y1="132" x2="520" y2="132" stroke="#10b981" stroke-width="2.2"/>
  <line x1="490" y1="140" x2="520" y2="140" stroke="#10b981" stroke-width="2.2"/>
  <line x1="505" y1="140" x2="505" y2="158" stroke="currentColor" stroke-width="1.6"/>
  <text x="525" y="140" font-size="10" fill="#10b981">mC</text>
  <line x1="364" y1="158" x2="646" y2="158" stroke="currentColor" stroke-width="1.6"/>
  <text x="505" y="182" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">Resonant notch at f∞ = f꜀ / √(1 − m²)   (sharp cutoff)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Constant-k and m-derived T-section Low-Pass Filter topologies.</figcaption>
</figure>

#### Constant-\(k\) Filter Design Summary

| Filter Type | Nominal Impedance \(R_k\) | Cutoff / Band Frequencies | Series Arm \(Z_1\) | Shunt Arm \(Z_2\) |
|---|---|---|---|---|
| **Low-Pass (LPF)** | \(\sqrt{L/C}\) | \(f_c = \frac{1}{\pi\sqrt{LC}}\) | \(j\omega L\) | \(\frac{1}{j\omega C}\) |
| **High-Pass (HPF)** | \(\sqrt{L/C}\) | \(f_c = \frac{1}{4\pi\sqrt{LC}}\) | \(\frac{1}{j\omega C}\) | \(j\omega L\) |
| **Band-Pass (BPF)** | \(\sqrt{L_1/C_2} = \sqrt{L_2/C_1}\) | \(f_0 = \sqrt{f_1 f_2},\; f_2-f_1 = \frac{R_k}{\pi L_1}\) | Series \(L_1 C_1\) | Parallel \(L_2 C_2\) |
| **Band-Elimination (BEF)** | \(\sqrt{L_1/C_2} = \sqrt{L_2/C_1}\) | \(f_0 = \sqrt{f_1 f_2},\; f_2-f_1 = \frac{1}{4\pi C_1 R_k}\) | Parallel \(L_1 C_1\) | Series \(L_2 C_2\) |

For **\(m\)-derived matching half-sections**, choosing \(m = 0.6\) gives an almost constant characteristic impedance \(Z_{0\pi m} \approx R_k\) over 85% of the passband, eliminating terminal reflections.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 640 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr503e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <line x1="65" y1="175" x2="590" y2="175" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr503e)"/>
  <line x1="65" y1="185" x2="65" y2="25" stroke="currentColor" stroke-width="1.3" marker-end="url(#arr503e)"/>
  <text x="595" y="179" font-size="11.5" fill="currentColor">f / f꜀</text>
  <text x="18" y="34" font-size="11" fill="currentColor">α (Np)</text>
  <!-- Passband shading -->
  <rect x="65" y="35" width="175" height="140" fill="rgba(16,185,129,0.08)"/>
  <line x1="240" y1="35" x2="240" y2="175" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3"/>
  <text x="152" y="52" text-anchor="middle" font-size="10.5" font-weight="600" fill="#10b981">Passband (α = 0)</text>
  <text x="415" y="52" text-anchor="middle" font-size="10.5" font-weight="600" fill="currentColor" opacity="0.7">Stopband</text>
  <text x="240" y="191" text-anchor="middle" font-size="10.5" fill="currentColor">1.0 (f꜀)</text>
  <text x="315" y="191" text-anchor="middle" font-size="10.5" fill="#ef4444">f∞/f꜀</text>
  <!-- Constant-k curve -->
  <path d="M 65 175 L 240 175 Q 290 120 560 72" fill="none" stroke="#3b82f6" stroke-width="2.2" stroke-dasharray="6,3"/>
  <text x="488" y="72" font-size="10.5" fill="#3b82f6">Constant-k α</text>
  <!-- m-derived curve with sharp peak at f_inf -->
  <path d="M 65 175 L 240 175 C 265 162, 298 115, 311 32 L 320 32 C 332 98, 365 130, 560 122" fill="none" stroke="#ef4444" stroke-width="2.3"/>
  <text x="330" y="42" font-size="10.5" font-weight="600" fill="#ef4444">α → ∞ at f∞</text>
  <text x="488" y="138" font-size="10.5" fill="#ef4444">m-derived (m=0.6)</text>
  <text x="315" y="191" text-anchor="middle" font-size="10.5" fill="#ef4444"> </text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.2: Attenuation constant α vs. normalized frequency f/f꜀ comparing constant-k and m-derived low-pass filters.</figcaption>
</figure>

#### Worked Problem 5.1 — Constant-\(k\) & \(m\)-Derived LPF Design

**Problem:** Design a constant-\(k\) T-section LPF and an \(m\)-derived T-section LPF for \(R_k = 600\text{ }\Omega\), \(f_c = 1000\text{ Hz}\), and infinite attenuation at \(f_\infty = 1200\text{ Hz}\).

- **Constant-\(k\) elements:**
  $$L = \frac{R_k}{\pi f_c} = \frac{600}{\pi \times 1000} = 190.99\text{ mH}, \qquad C = \frac{1}{\pi R_k f_c} = \frac{1}{\pi \times 600 \times 1000} = 0.5305\text{ }\mu\text{F}$$
  So each series arm is \(L/2 = 95.5\text{ mH}\) and shunt arm is \(C = 0.5305\text{ }\mu\text{F}\).
- **Compute \(m\):**
  $$m = \sqrt{1 - \left(\frac{f_c}{f_\infty}\right)^2} = \sqrt{1 - \left(\frac{1000}{1200}\right)^2} = 0.5528$$
- **\(m\)-derived T-section elements:**
  - Series arms: \(\frac{mL}{2} = \frac{0.5528 \times 190.99}{2} = \mathbf{52.79\text{ mH}}\) each.
  - Shunt capacitor: \(mC = 0.5528 \times 0.5305 = \mathbf{0.2933\text{ }\mu\text{F}}\).
  - Shunt inductor: \(\frac{(1 - m^2)L}{4m} = \frac{(1 - 0.3056)(190.99)}{4(0.5528)} = \mathbf{59.98\text{ mH}}\).

---

## Practice Problems

1. *(Module 1)* Check if \(y(t) = x(t^2)\) is linear, time-invariant, and causal.
   **Answer:** Linear, time-variant, non-causal.
2. *(Module 2)* Find the Fourier Transform of \(x(t) = e^{-3|t|}\).
   **Answer:** \(X(j\omega) = \dfrac{6}{9 + \omega^2}\).
3. *(Module 3)* A periodic signal \(x(t) = 6\cos(10\pi t)\) passes through an ideal LPF with \(|H(j\omega)| = 2\). Find the output average power.
   **Answer:** \(P_y = 72\text{ W}\).
4. *(Module 4)* A bandpass signal occupies \(15\text{ kHz}\) to \(20\text{ kHz}\). Find the minimum theoretical bandpass sampling rate.
   **Answer:** \(k = \lfloor 20/5 \rfloor = 4 \implies f_s = \frac{2(20)}{4} = \mathbf{10\text{ kHz}}\).
5. *(Module 5)* Calculate \(L\) and \(C\) for a constant-\(k\) High-Pass Filter with \(R_k = 500\text{ }\Omega\) and \(f_c = 2\text{ kHz}\).
   **Answer:** \(L = \frac{R_k}{4\pi f_c} = 19.89\text{ mH},\; C = \frac{1}{4\pi R_k f_c} = 0.0796\text{ }\mu\text{F}\).
