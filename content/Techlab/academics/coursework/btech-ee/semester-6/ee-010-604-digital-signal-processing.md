---
title: "EE 010 604 — Digital Signal Processing"
linkTitle: "Digital Signal Processing"
weight: 40
description: "MGU B.Tech EE (2010 Scheme) · Semester 6 · EE 010 604 — Digital Signal Processing (4 credits)."
tags: ["B.Tech EE", "Semester 6", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 604`
- **Semester:** Semester 6
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 48–49)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To provide knowledge of transforms for the analysis of discrete time systems.
- To impart knowledge in digital filter design techniques and associated problems.

### Module 1 — (14hrs)

Discrete time signals and systems: Basic principles of signal processing-Building blocks of
digital signal processing. Review of sampling process and sampling theorem. Standard
signals-delta, step, ramp. Even and odd functions. Properties of systems-linearity, causality,
time variance, convolution and stability –difference equations-frequency domain
representation – Discrete – time Fourier transform and its properties- Z transform and inverse
Z transform-solution of difference equations.

### Module 2 — (14hrs)

Discrete fourier transform-inverse discrete fourier transform-properties of DFT-linear and
circular convolution-overlap and add method-overlap and save method-FFT - radix 2 DIT
FFT-Radix2 DIF FFT

### Module 3 — (12hrs)

Digital filter design: Design of IIR filters from analog filters - analog butter worth functions
for various filters - analog to digital transformation-backward difference and forward
difference approximations-impulse invariant transformation – bilinear transformation-
frequency warping and pre warping-design examples- frequency transformations. Structures
for realizing digital IIR filters-Direct form 1-direct form II-parallel and cascade structure-
lattice structure.

### Module 4 — (12hrs)

Design of FIR filters-Properties of FIR filters-Design of FIR filters using fourier series
method- Design of FIR filters without using windows- Design of FIR filters using windows-
Design using frequency sampling-Design using frequency sampling method-Design using
Kaiser's approach- realization of FIR filters .

### Module 5 — (8hrs)

Finite register length problems in digital filters-fixed point and floating point formats-errors
due to quantization, truncation and round off. Introduction to DSP processors. Architecture of
TMS 320C54 XX Digital Signal Processor. Principle of speech signal processing (Block
Schematic only).

## Text Books

1. John G. Proakis, Dimitris G. Manolakis, Digital Signal Processing ,PHI,New
   Delhi,1997V.

2. Mitra, Digital Signal Processing , 3e, Tata McGraw –Hill Education New
   Delhi,2007
3. P. Ramesh Babu- Digital Signal Processing-Scitech publication

## References

1. Alan V. Oppenheim, Ronald W. Schafer, Discrete time Signal Processing ,
   PHI,New Delhi,1997.

2. Udayashankara , Real Time Digital Signal Processing, PHI, New Delhi, 2010.

3. Ganesh Rao, Digital Signal Processing, Sanguins

4. Haykin and Van Veen, Signals and Systems, John Wiley and sons Inc .,2010.

5. Li Tan, Digital Signal Processing-Architecture Implementation and Applications-
   Elsevier Publications

## Notes & Resources

---

### Module 1: Discrete-Time Signals, Systems, DTFT & Z-Transform

#### 1.1 Building Blocks of DSP & Sampling Theorem
<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 130" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax604" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="370" y="20" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">Generic Real-Time Digital Signal Processing (DSP) System Chain</text>
  <!-- Blocks -->
  <text x="38" y="72" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">x_a(t)</text>
  <line x1="56" y1="68" x2="78" y2="68" stroke="currentColor" stroke-width="1.6" marker-end="url(#ax604)"/>
  <rect x="81" y="45" width="90" height="46" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="126" y="65" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">Anti-Aliasing</text>
  <text x="126" y="79" text-anchor="middle" fill="currentColor" font-size="9">LPF (f_c ≤ f_s/2)</text>
  <line x1="171" y1="68" x2="195" y2="68" stroke="currentColor" stroke-width="1.6" marker-end="url(#ax604)"/>
  <rect x="198" y="45" width="76" height="46" rx="6" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="236" y="65" text-anchor="middle" fill="#f59e0b" font-size="9.5" font-weight="700">S/H + ADC</text>
  <text x="236" y="79" text-anchor="middle" fill="currentColor" font-size="9">Sampler / Quant</text>
  <line x1="274" y1="68" x2="306" y2="68" stroke="currentColor" stroke-width="1.6" marker-end="url(#ax604)"/>
  <text x="290" y="59" text-anchor="middle" fill="currentColor" font-size="8.5">x[n]</text>
  <rect x="309" y="41" width="118" height="54" rx="7" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2"/>
  <text x="368" y="64" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">DSP Processor</text>
  <text x="368" y="80" text-anchor="middle" fill="currentColor" font-size="9">Filter / FFT / Algo</text>
  <line x1="427" y1="68" x2="459" y2="68" stroke="currentColor" stroke-width="1.6" marker-end="url(#ax604)"/>
  <text x="443" y="59" text-anchor="middle" fill="currentColor" font-size="8.5">y[n]</text>
  <rect x="462" y="45" width="76" height="46" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="500" y="65" text-anchor="middle" fill="#8b5cf6" font-size="9.5" font-weight="700">DAC (ZOH)</text>
  <text x="500" y="79" text-anchor="middle" fill="currentColor" font-size="9">D → A Hold</text>
  <line x1="538" y1="68" x2="562" y2="68" stroke="currentColor" stroke-width="1.6" marker-end="url(#ax604)"/>
  <rect x="565" y="45" width="90" height="46" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="610" y="65" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">Reconstruction</text>
  <text x="610" y="79" text-anchor="middle" fill="currentColor" font-size="9">Smoothing LPF</text>
  <line x1="655" y1="68" x2="680" y2="68" stroke="currentColor" stroke-width="1.6" marker-end="url(#ax604)"/>
  <text x="702" y="72" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">y_a(t)</text>
  <text x="370" y="114" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.8">Nyquist criterion: f_s ≥ 2 f_max prevents spectral folding (aliasing) inside the baseband [−f_s/2, +f_s/2].</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: End-to-end digital signal processing block diagram from analog conditioning through sampling, digital computation, and analog reconstruction.</figcaption></figure>

- **Nyquist–Shannon Sampling Theorem:** A band-limited signal \(x_a(t)\) with highest frequency \(f_{\max}\) can be **exactly reconstructed** from uniform samples \(x[n] = x_a(nT_s)\) if and only if \(f_s = \frac{1}{T_s} \ge 2 f_{\max}\).
- **Standard Discrete-Time Signals:**
  - Unit impulse: \(\delta[n] = 1\) for \(n=0\), else \(0\).
  - Unit step: \(u[n] = 1\) for \(n \ge 0\), else \(0\).
  - Unit ramp: \(r[n] = n\,u[n]\).
  - **Even/Odd decomposition:** \(x[n] = x_e[n] + x_o[n]\), where \(x_e[n] = \frac{x[n]+x[-n]}{2}\) and \(x_o[n] = \frac{x[n]-x[-n]}{2}\).
- **Discrete-Time System Properties:**
  - **Linearity:** Satisfies homogeneity & additivity (superposition).
  - **Time-invariance:** \(T\{x[n-k]\} = y[n-k]\).
  - **Causality:** Output \(y[n]\) depends only on \(x[k]\) for \(k \le n\) (for LTI: \(h[n] = 0\) for \(n < 0\)).
  - **BIBO Stability:** Bounded input yields bounded output (for LTI: \(\sum_{n=-\infty}^{\infty} |h[n]| < \infty\)).
  - **Convolution sum (LTI):** \(y[n] = x[n] * h[n] = \sum_{k=-\infty}^{\infty} x[k] h[n - k]\).

#### 1.2 DTFT, Z-Transform & Difference Equations
- **Discrete-Time Fourier Transform (DTFT):**
  $$X(e^{j\omega}) = \sum_{n=-\infty}^{\infty} x[n]\,e^{-j\omega n}, \qquad x[n] = \frac{1}{2\pi}\int_{-\pi}^{\pi} X(e^{j\omega})\,e^{j\omega n}\,d\omega$$
  Periodic with period \(2\pi\). Key properties: linearity, time shift (\(e^{-j\omega k}X\)), frequency shift, convolution \(\leftrightarrow\) multiplication, Parseval's theorem.
- **Z-Transform (bilateral):**
  $$X(z) = \sum_{n=-\infty}^{\infty} x[n]\,z^{-n}, \qquad \text{ROC must be specified (e.g., } |z| > |a| \text{ for } a^n u[n] \text{)}$$
  **Stability + Causality:** A causal LTI system is BIBO stable iff **all poles of \(H(z)\) lie strictly inside the unit circle (\(|p_k| < 1\))**.
- **Unilateral Z-transform shift properties** (for initial conditions):
  $$\mathcal{Z}_+\{y[n-1]\} = z^{-1}Y(z) + y[-1], \qquad \mathcal{Z}_+\{y[n-2]\} = z^{-2}Y(z) + z^{-1}y[-1] + y[-2]$$

#### Module 1 Worked Numerical — Difference Equation via Z-Transform
**Problem:** Solve \(y[n] - 0.5 y[n-1] = x[n]\) for \(x[n] = (0.25)^n u[n]\) assuming zero initial conditions (\(y[-1] = 0\)).

**Solution:**
- Taking Z-transform: \(Y(z)(1 - 0.5 z^{-1}) = \frac{1}{1 - 0.25 z^{-1}}\).
- System output transform & partial fractions:
  $$Y(z) = \frac{1}{(1 - 0.5 z^{-1})(1 - 0.25 z^{-1})} = \frac{A}{1 - 0.5 z^{-1}} + \frac{B}{1 - 0.25 z^{-1}}$$
  $$A = \left.\frac{1}{1 - 0.25 z^{-1}}\right|_{z^{-1}=2} = \frac{1}{0.5} = 2, \qquad B = \left.\frac{1}{1 - 0.5 z^{-1}}\right|_{z^{-1}=4} = \frac{1}{-1} = -1$$
- Inverse Z-transform (causal ROC \(|z| > 0.5\)):
  $$y[n] = \mathbf{\left[2(0.5)^n - (0.25)^n\right]u[n]}$$
  *Check:* \(y[0] = 1\), \(y[1] = 2(0.5) - 0.25 = 0.75 = 0.5(1) + 0.25\). Exact!

---

### Module 2: DFT, Fast Convolution & Radix-2 FFT

#### 2.1 DFT, IDFT & Key Properties
$$X[k] = \sum_{n=0}^{N-1} x[n]\,W_N^{kn}, \qquad x[n] = \frac{1}{N}\sum_{k=0}^{N-1} X[k]\,W_N^{-kn}, \qquad W_N = e^{-j2\pi/N}$$
- **Periodicity, Linearity, Circular Time/Frequency Shift, Duality, Conjugate Symmetry** (for real \(x[n]\), \(X[N-k] = X^*[k]\)).
- **Circular Convolution:** \(y[n] = x_1[n] \circledast_N x_2[n] = \sum_{m=0}^{N-1} x_1[m]\,x_2[(n-m)\bmod N] \leftrightarrow X_1[k] X_2[k]\).
- **Obtaining Linear Convolution from Circular:** Zero-pad both sequences (lengths \(L\) and \(M\)) to \(N \ge L + M - 1\).
- **Long-Sequence Block Convolution:**
  - **Overlap-Add (OLA):** Split input into non-overlapping blocks of length \(L\), zero-pad to \(N = L+M-1\), convolve each, and **add** the overlapping \(M-1\) tail samples.
  - **Overlap-Save (OLS):** Overlap input blocks by \(M-1\) old samples (length \(N\)), perform \(N\)-point circular convolution, and **discard** the first \(M-1\) aliased samples.

#### 2.2 Radix-2 DIT & DIF Fast Fourier Transform (FFT)
Direct DFT requires \(N^2\) complex multiplications. Exploiting **symmetry** (\(W_N^{k+N/2} = -W_N^k\)) and **periodicity** (\(W_N^{k+N} = W_N^k\)) reduces complexity to **\(\frac{N}{2}\log_2 N\)** complex multiplications:
- **DIT-FFT (Decimation-In-Time):** Splits \(x[n]\) into even/odd index halves. **Inputs in bit-reversed order**, outputs in natural order. Twiddle \(W_N^r\) multiplies the lower leg *before* butterfly addition/subtraction.
- **DIF-FFT (Decimation-In-Frequency):** Splits \(X[k]\) into even/odd halves. **Inputs in natural order**, outputs in bit-reversed order. Twiddle \(W_N^r\) multiplies the lower leg *after* subtraction.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 235" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">4-Point Radix-2 DIT-FFT Butterfly Signal Flow Graph</text>
  <!-- Stage labels -->
  <text x="195" y="42" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">Stage 1 (2-pt DFT)</text>
  <text x="445" y="42" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">Stage 2 (4-pt DFT)</text>
  <!-- Bit-reversed inputs: x[0]=1, x[2]=1, x[1]=2, x[3]=0 -->
  <text x="88" y="72" text-anchor="end" fill="currentColor" font-size="10.5" font-weight="700">x[0] = 1</text>
  <text x="88" y="114" text-anchor="end" fill="currentColor" font-size="10.5" font-weight="700">x[2] = 1</text>
  <text x="88" y="156" text-anchor="end" fill="currentColor" font-size="10.5" font-weight="700">x[1] = 2</text>
  <text x="88" y="198" text-anchor="end" fill="currentColor" font-size="10.5" font-weight="700">x[3] = 0</text>
  <!-- Horizontal rails -->
  <line x1="100" y1="68" x2="570" y2="68" stroke="currentColor" stroke-width="1.3" opacity="0.45"/>
  <line x1="100" y1="110" x2="570" y2="110" stroke="currentColor" stroke-width="1.3" opacity="0.45"/>
  <line x1="100" y1="152" x2="570" y2="152" stroke="currentColor" stroke-width="1.3" opacity="0.45"/>
  <line x1="100" y1="194" x2="570" y2="194" stroke="currentColor" stroke-width="1.3" opacity="0.45"/>
  <!-- Stage 1 butterflies -->
  <line x1="125" y1="68" x2="265" y2="110" stroke="#3b82f6" stroke-width="1.8"/>
  <line x1="125" y1="110" x2="265" y2="68" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="242" y="106" fill="#3b82f6" font-size="9" font-weight="700">−1</text>
  <text x="155" y="107" fill="#f59e0b" font-size="8.5">W₂⁰=1</text>
  <line x1="125" y1="152" x2="265" y2="194" stroke="#3b82f6" stroke-width="1.8"/>
  <line x1="125" y1="194" x2="265" y2="152" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="242" y="190" fill="#3b82f6" font-size="9" font-weight="700">−1</text>
  <text x="155" y="191" fill="#f59e0b" font-size="8.5">W₂⁰=1</text>
  <!-- Intermediate values -->
  <circle cx="285" cy="68" r="3.5" fill="currentColor"/><text x="285" y="59" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">2</text>
  <circle cx="285" cy="110" r="3.5" fill="currentColor"/><text x="285" y="101" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">0</text>
  <circle cx="285" cy="152" r="3.5" fill="currentColor"/><text x="285" y="143" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">2</text>
  <circle cx="285" cy="194" r="3.5" fill="currentColor"/><text x="285" y="185" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">2</text>
  <!-- Stage 2 butterflies -->
  <line x1="330" y1="68" x2="540" y2="152" stroke="#10b981" stroke-width="1.8"/>
  <line x1="330" y1="152" x2="540" y2="68" stroke="#10b981" stroke-width="1.8"/>
  <text x="358" y="147" fill="#f59e0b" font-size="9" font-weight="700">W₄⁰ = 1</text>
  <text x="512" y="147" fill="#10b981" font-size="9" font-weight="700">−1</text>
  <line x1="330" y1="110" x2="540" y2="194" stroke="#8b5cf6" stroke-width="1.8"/>
  <line x1="330" y1="194" x2="540" y2="110" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="358" y="191" fill="#ef4444" font-size="9" font-weight="700">W₄¹ = −j</text>
  <text x="512" y="191" fill="#8b5cf6" font-size="9" font-weight="700">−1</text>
  <!-- Outputs -->
  <text x="580" y="72" fill="#10b981" font-size="10.5" font-weight="700">X[0] = 4</text>
  <text x="580" y="114" fill="#8b5cf6" font-size="10.5" font-weight="700">X[1] = −j2</text>
  <text x="580" y="156" fill="#10b981" font-size="10.5" font-weight="700">X[2] = 0</text>
  <text x="580" y="198" fill="#8b5cf6" font-size="10.5" font-weight="700">X[3] = +j2</text>
  <text x="340" y="222" text-anchor="middle" fill="currentColor" font-size="9.2" opacity="0.8">Worked trace for x[n] = {1, 2, 1, 0} showing bit-reversed input ordering and natural-order DFT output.</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Complete 4-point radix-2 decimation-in-time (DIT) FFT butterfly flow graph evaluated for x[n] = {1, 2, 1, 0}.</figcaption></figure>

#### Module 2 Worked Numerical — Linear vs. Circular Convolution
**Problem:** Compute both the linear convolution and the 3-point circular convolution of \(x[n] = \{1, 2, 3\}\) and \(h[n] = \{1, 1\}\).

**Solution:**
- **Linear convolution** (length \(3+2-1=4\)):
  $$y_{\text{lin}}[0]=1,\; y_{\text{lin}}[1]=1+2=3,\; y_{\text{lin}}[2]=2+3=5,\; y_{\text{lin}}[3]=3 \implies \mathbf{\{1, 3, 5, 3\}}$$
- **3-point circular convolution** (wrap index 3 back onto index 0):
  $$y_{\text{circ}}[0] = 1 + 3 = 4,\; y_{\text{circ}}[1] = 3,\; y_{\text{circ}}[2] = 5 \implies \mathbf{\{4, 3, 5\}}$$
  (To eliminate time-domain aliasing, pad both to \(N = 4\) before taking DFTs.)

---

### Module 3: IIR Digital Filter Design & Realization Structures

#### 3.1 Analog Butterworth Approximation & Analog-to-Digital Transformations
- **Butterworth magnitude-squared response** (maximally flat passband):
  $$|H_a(j\Omega)|^2 = \frac{1}{1 + (\Omega/\Omega_c)^{2N}}, \qquad N \ge \frac{\log_{10}\!\left[\frac{10^{0.1\alpha_s}-1}{10^{0.1\alpha_p}-1}\right]}{2\log_{10}(\Omega_s/\Omega_p)}$$
- **Mapping methods:**
  1. **Backward Difference:** \(s = \frac{1 - z^{-1}}{T}\) (stable, poor high-frequency response).
  2. **Forward Difference:** \(s = \frac{z - 1}{T}\) (can map stable LHP poles **outside** unit circle!).
  3. **Impulse Invariant Transformation (IIT):** \(h[n] = h_a(nT)\), mapping pole \(s = p_k \to z = e^{p_k T}\). Preserves time-domain impulse shape, but suffers **aliasing** (not suited for HPF/BSF).
  4. **Bilinear Transformation (BLT):**
     $$s = \frac{2}{T}\frac{1 - z^{-1}}{1 + z^{-1}}, \qquad \Omega = \frac{2}{T}\tan\!\left(\frac{\omega}{2}\right)$$
     One-to-one mapping of the entire \(j\Omega\)-axis onto the unit circle — **zero aliasing**, guaranteed stability, but introduces nonlinear **frequency warping** corrected via **pre-warping** (\(\Omega_p = \frac{2}{T}\tan(\omega_p/2)\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax604m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Bilinear Transformation: Mapping the Analog s-Plane into the Digital z-Plane</text>
  <!-- s-plane -->
  <text x="165" y="42" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">s-Plane (Analog)</text>
  <rect x="65" y="54" width="115" height="132" fill="rgba(59,130,246,0.14)"/>
  <line x1="55" y1="120" x2="265" y2="120" stroke="currentColor" stroke-width="1.3" marker-end="url(#ax604m)"/>
  <line x1="180" y1="196" x2="180" y2="48" stroke="currentColor" stroke-width="1.3" marker-end="url(#ax604m)"/>
  <line x1="180" y1="54" x2="180" y2="186" stroke="#10b981" stroke-width="3"/>
  <text x="122" y="102" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">Stable LHP</text>
  <text x="122" y="115" text-anchor="middle" fill="#3b82f6" font-size="9">σ &lt; 0</text>
  <text x="225" y="102" text-anchor="middle" fill="#ef4444" font-size="9.5">Unstable</text>
  <text x="225" y="115" text-anchor="middle" fill="#ef4444" font-size="9">σ &gt; 0</text>
  <text x="188" y="64" fill="#10b981" font-size="9" font-weight="700">+j∞</text>
  <text x="188" y="182" fill="#10b981" font-size="9" font-weight="700">−j∞</text>
  <!-- Mapping arrow -->
  <line x1="280" y1="120" x2="388" y2="120" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#ax604m)"/>
  <text x="334" y="108" text-anchor="middle" fill="#f59e0b" font-size="9.5" font-weight="700">BLT Mapping</text>
  <text x="334" y="136" text-anchor="middle" fill="currentColor" font-size="8.5">Ω = (2/T) tan(ω/2)</text>
  <!-- z-plane -->
  <text x="520" y="42" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">z-Plane (Digital)</text>
  <circle cx="520" cy="120" r="62" fill="rgba(59,130,246,0.14)" stroke="#10b981" stroke-width="3"/>
  <line x1="420" y1="120" x2="625" y2="120" stroke="currentColor" stroke-width="1.3" marker-end="url(#ax604m)"/>
  <line x1="520" y1="196" x2="520" y2="48" stroke="currentColor" stroke-width="1.3" marker-end="url(#ax604m)"/>
  <text x="520" y="106" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">|z| &lt; 1</text>
  <text x="520" y="136" text-anchor="middle" fill="#3b82f6" font-size="8.5">Stable</text>
  <text x="592" y="114" fill="#10b981" font-size="8.5" font-weight="700">ω = 0</text>
  <text x="448" y="114" text-anchor="end" fill="#10b981" font-size="8.5" font-weight="700">ω = ±π</text>
  <text x="340" y="212" text-anchor="middle" fill="currentColor" font-size="9.2" opacity="0.8">Entire jΩ-axis compresses smoothly onto the unit circle |z| = 1 (no aliasing, nonlinear warping).</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Conformal mapping of the left-half s-plane into the interior of the z-plane unit circle under the Bilinear Transformation.</figcaption></figure>

#### 3.2 IIR Filter Structures
- **Direct Form I (DF-I):** Implements zeros first, then poles; requires \(M + N\) delay elements.
- **Direct Form II (DF-II / Canonical):** Commutes poles ahead of zeros, sharing the delay line — requires only **\(\max(M, N)\)** delays (minimum memory).
- **Cascade Form:** Factors \(H(z) = \prod H_k(z)\) into 1st/2nd-order biquads (much lower coefficient sensitivity!).
- **Parallel Form:** Partial fraction expansion \(H(z) = C + \sum H_k(z)\) (fastest parallel hardware execution).
- **Lattice Structure:** Modular stages parameterized by reflection coefficients \(k_m\) (easy stability check: \(|k_m| < 1\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 700 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax604f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="350" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Direct Form II (Canonical) Second-Order IIR Biquad Structure</text>
  <!-- Top row: x[n] -> sum -> w[n] -> b0 -> sum -> y[n] -->
  <text x="48" y="66" fill="currentColor" font-size="10.5" font-weight="700">x[n]</text>
  <line x1="78" y1="62" x2="180" y2="62" stroke="currentColor" stroke-width="1.8" marker-end="url(#ax604f)"/>
  <circle cx="195" cy="62" r="12" fill="rgba(148,163,184,0.12)" stroke="currentColor" stroke-width="1.8"/>
  <text x="195" y="66" text-anchor="middle" fill="currentColor" font-size="10">Σ</text>
  <line x1="207" y1="62" x2="495" y2="62" stroke="currentColor" stroke-width="1.8" marker-end="url(#ax604f)"/>
  <text x="350" y="53" text-anchor="middle" fill="#8b5cf6" font-size="10" font-weight="700">w[n] (shared intermediate node)</text>
  <rect x="380" y="50" width="38" height="24" rx="3" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.4"/>
  <text x="399" y="66" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">b₀</text>
  <circle cx="510" cy="62" r="12" fill="rgba(148,163,184,0.12)" stroke="currentColor" stroke-width="1.8"/>
  <text x="510" y="66" text-anchor="middle" fill="currentColor" font-size="10">Σ</text>
  <line x1="522" y1="62" x2="605" y2="62" stroke="currentColor" stroke-width="1.8" marker-end="url(#ax604f)"/>
  <text x="615" y="66" fill="currentColor" font-size="10.5" font-weight="700">y[n]</text>
  <!-- Center shared delay chain at x=310 -->
  <line x1="310" y1="62" x2="310" y2="92" stroke="currentColor" stroke-width="1.6"/>
  <rect x="288" y="92" width="44" height="28" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="310" y="110" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">z⁻¹</text>
  <line x1="310" y1="120" x2="310" y2="152" stroke="currentColor" stroke-width="1.6"/>
  <rect x="288" y="152" width="44" height="28" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="310" y="170" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">z⁻¹</text>
  <!-- Feedback left (-a1, -a2) -->
  <line x1="310" y1="136" x2="262" y2="136" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="220" y="124" width="42" height="24" rx="3" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="241" y="140" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="700">−a₁</text>
  <path d="M220,136 L195,136 L195,76" fill="none" stroke="#ef4444" stroke-width="1.5" marker-end="url(#ax604f)"/>
  <line x1="310" y1="194" x2="310" y2="180" stroke="currentColor" stroke-width="1.5"/>
  <line x1="310" y1="194" x2="262" y2="194" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="220" y="182" width="42" height="24" rx="3" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="241" y="198" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="700">−a₂</text>
  <path d="M220,194 L175,194 L175,62 L182,62" fill="none" stroke="#ef4444" stroke-width="1.5"/>
  <!-- Feedforward right (b1, b2) -->
  <line x1="310" y1="136" x2="378" y2="136" stroke="#10b981" stroke-width="1.5"/>
  <rect x="380" y="124" width="38" height="24" rx="3" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.4"/>
  <text x="399" y="140" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">b₁</text>
  <path d="M418,136 L510,136 L510,76" fill="none" stroke="#10b981" stroke-width="1.5" marker-end="url(#ax604f)"/>
  <line x1="310" y1="194" x2="378" y2="194" stroke="#10b981" stroke-width="1.5"/>
  <rect x="380" y="182" width="38" height="24" rx="3" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.4"/>
  <text x="399" y="198" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">b₂</text>
  <path d="M418,194 L535,194 L535,62 L523,62" fill="none" stroke="#10b981" stroke-width="1.5"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.2: Canonical Direct Form II realization of H(z) = (b₀ + b₁z⁻¹ + b₂z⁻²)/(1 + a₁z⁻¹ + a₂z⁻²) using only 2 shared delay elements.</figcaption></figure>

#### Module 3 Worked Numerical — Butterworth Order via Bilinear Transformation
**Problem:** Determine the analog Butterworth filter order \(N\) and cutoff frequency \(\Omega_c\) for a digital LPF meeting \(\alpha_p = 1\text{ dB}\) at \(\omega_p = 0.2\pi\), \(\alpha_s = 15\text{ dB}\) at \(\omega_s = 0.6\pi\), with \(T = 1\text{ s}\) using bilinear transformation.

**Solution:**
- **Pre-warped analog frequencies:**
  $$\Omega_p = 2\tan(0.1\pi) = \mathbf{0.6498\text{ rad/s}}, \qquad \Omega_s = 2\tan(0.3\pi) = \mathbf{2.7528\text{ rad/s}}$$
- **Minimum filter order \(N\):**
  $$N \ge \frac{\log_{10}\!\left(\frac{10^{1.5}-1}{10^{0.1}-1}\right)}{2\log_{10}(2.7528/0.6498)} = \frac{\log_{10}(118.29)}{2(0.6270)} = 1.653 \implies \mathbf{N = 2}$$
- **Analog cutoff frequency (matching passband spec):**
  $$\Omega_c = \frac{\Omega_p}{(10^{0.1}-1)^{1/(2N)}} = \frac{0.6498}{(0.2589)^{0.25}} = \mathbf{0.9110\text{ rad/s}}$$

---

### Module 4: FIR Digital Filter Design & Realization

- **Properties of FIR filters:** Inherently **BIBO stable** (all poles at \(z=0\)), can achieve **exact linear phase** (no phase distortion!) when impulse response is symmetric (\(h[n] = h[N-1-n]\)) or antisymmetric (\(h[n] = -h[N-1-n]\)).
- **Fourier series method (truncation without window):** Truncating ideal \(h_d[n]\) abruptly causes **Gibbs phenomenon** (\(\approx 9\%\) overshoot/ripples regardless of \(N\)).
- **Windowing method:** \(h[n] = h_d[n] \cdot w[n]\) smoothly tapers edges to suppress sidelobes:

| Window | Main-Lobe Width | Peak Sidelobe Attenuation | Stopband Attenuation |
| :--- | :--- | :--- | :--- |
| **Rectangular** | \(4\pi/N\) (narrowest) | \(-13\text{ dB}\) | \(-21\text{ dB}\) |
| **Hanning** | \(8\pi/N\) | \(-31\text{ dB}\) | \(-44\text{ dB}\) |
| **Hamming** | \(8\pi/N\) | \(-41\text{ dB}\) | \(-53\text{ dB}\) |
| **Blackman** | \(12\pi/N\) (widest) | \(-57\text{ dB}\) | \(-74\text{ dB}\) |
| **Kaiser** | Adjustable via \(\beta\) | Tunable trade-off | Uses modified Bessel function \(I_0(\cdot)\) |

- **Frequency Sampling Method:** Sample desired response \(H_d(e^{j\omega})\) at \(N\) uniform frequencies \(\omega_k = \frac{2\pi k}{N}\) and compute \(h[n] = \text{IDFT}\{H_d[k]\}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 210" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax604w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Ideal Brick-Wall LPF vs. Windowed FIR Magnitude Response (Gibbs Ripple)</text>
  <line x1="75" y1="175" x2="620" y2="175" stroke="currentColor" stroke-width="1.4" marker-end="url(#ax604w)"/>
  <line x1="75" y1="175" x2="75" y2="42" stroke="currentColor" stroke-width="1.4" marker-end="url(#ax604w)"/>
  <text x="68" y="72" text-anchor="end" fill="currentColor" font-size="9.5">1.0</text>
  <text x="68" y="178" text-anchor="end" fill="currentColor" font-size="9.5">0</text>
  <text x="615" y="191" text-anchor="end" fill="currentColor" font-size="10">Frequency ω (0 → π)</text>
  <!-- Ideal brick-wall (dashed) -->
  <path d="M75,70 L325,70 L325,175 L590,175" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6,4" opacity="0.7"/>
  <text x="325" y="191" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">ω_c</text>
  <!-- Rectangular window (larger ripple, sharper edge) -->
  <path d="M75,72 Q125,62 175,76 Q225,58 275,79 Q295,52 310,68 L340,175 Q360,148 395,168 Q435,158 485,171 L590,174" fill="none" stroke="#ef4444" stroke-width="1.9"/>
  <!-- Hamming window (smooth, minimal ripple, wider transition) -->
  <path d="M75,70 L248,70 Q282,70 302,92 L348,152 Q368,173 415,174 L590,175" fill="none" stroke="#10b981" stroke-width="2.5"/>
  <!-- Legend -->
  <line x1="425" y1="62" x2="452" y2="62" stroke="#ef4444" stroke-width="2"/>
  <text x="458" y="66" fill="#ef4444" font-size="9.5" font-weight="700">Rectangular (Gibbs ~9%)</text>
  <line x1="425" y1="84" x2="452" y2="84" stroke="#10b981" stroke-width="2.5"/>
  <text x="458" y="88" fill="#10b981" font-size="9.5" font-weight="700">Hamming (−53 dB stopband)</text>
  <text x="325" y="54" text-anchor="middle" fill="currentColor" font-size="8.5" opacity="0.7">Ideal H_d(e^{jω})</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: Trade-off between transition bandwidth and passband/stopband ripple comparing rectangular truncation against a smooth Hamming window.</figcaption></figure>

#### Module 4 Worked Numerical — FIR LPF Design (Hamming Window, \(N = 5\))
**Problem:** Design a linear-phase FIR low-pass filter of length \(N = 5\) with cutoff \(\omega_c = \pi/2\text{ rad/sample}\) using a Hamming window.

**Solution:**
- Center of symmetry: \(\alpha = \frac{N-1}{2} = 2\).
- Ideal impulse response \(h_d[n] = \frac{\sin\left[\frac{\pi}{2}(n-2)\right]}{\pi(n-2)}\), with \(h_d[2] = \frac{\omega_c}{\pi} = 0.5\):
  $$h_d[n] = \{0,\; 0.3183,\; 0.5000,\; 0.3183,\; 0\}$$
- Hamming window \(w_H[n] = 0.54 - 0.46\cos\!\left(\frac{2\pi n}{4}\right)\):
  $$w_H[n] = \{0.08,\; 0.54,\; 1.00,\; 0.54,\; 0.08\}$$
- Windowed causal filter coefficients \(h[n] = h_d[n] w_H[n]\):
  $$h[n] = \mathbf{\{0,\; 0.1719,\; 0.5000,\; 0.1719,\; 0\}}$$
  $$H(z) = 0.1719 z^{-1} + 0.5000 z^{-2} + 0.1719 z^{-3}$$

---

### Module 5: Finite Word-Length Effects, TMS320C54xx DSP & Speech Processing

#### 5.1 Finite Register Length Problems
- **Fixed-point format:** Uniform quantization step \(\Delta = 2^{-b}\). Simple, fast, lower dynamic range (overflow risk).
- **Floating-point format:** \(x = M \cdot 2^E\). Huge dynamic range, higher hardware cost.
- **Quantization noise variance (rounding):** \(\sigma_e^2 = \frac{\Delta^2}{12}\), yielding **ADC SNR \(\approx 6.02 B + 1.76\text{ dB}\)** (e.g., 8-bit: \(49.9\text{ dB}\); 16-bit: \(98.1\text{ dB}\)).
- **Effects on digital filters:** Input quantization noise, **coefficient quantization** (shifts poles — can push IIR poles outside unit circle!), product **truncation/round-off** noise, and zero-input **limit cycles**.

#### 5.2 TMS320C54xx DSP Architecture & Speech Processing Block Schematic
<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax604t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="370" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">TMS320C54xx Modified Harvard DSP Core &amp; Speech Processing Pipeline</text>
  <!-- Left panel: TMS320C54xx -->
  <text x="220" y="42" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">(a) TMS320C54xx DSP Core (16-bit Fixed Point)</text>
  <rect x="28" y="54" width="110" height="44" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="83" y="73" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">Program ROM</text>
  <text x="83" y="87" text-anchor="middle" fill="currentColor" font-size="8.5">(P-Bus)</text>
  <rect x="28" y="114" width="110" height="44" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="83" y="133" text-anchor="middle" fill="#f59e0b" font-size="9.5" font-weight="700">Data RAM (C/D/E)</text>
  <text x="83" y="147" text-anchor="middle" fill="currentColor" font-size="8.5">(2 Read + 1 Write Bus)</text>
  <!-- Buses to CPU -->
  <line x1="138" y1="76" x2="175" y2="76" stroke="#3b82f6" stroke-width="2" marker-end="url(#ax604t)"/>
  <line x1="138" y1="136" x2="175" y2="136" stroke="#f59e0b" stroke-width="2" marker-end="url(#ax604t)"/>
  <!-- CPU box -->
  <rect x="178" y="52" width="225" height="128" rx="8" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.8"/>
  <text x="290" y="70" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">CPU Datapath</text>
  <rect x="192" y="80" width="90" height="32" rx="4" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.3"/>
  <text x="237" y="100" text-anchor="middle" fill="currentColor" font-size="8.8" font-weight="700">40-bit ALU + Barrel</text>
  <rect x="296" y="80" width="94" height="32" rx="4" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.3"/>
  <text x="343" y="100" text-anchor="middle" fill="currentColor" font-size="8.8" font-weight="700">17×17 MAC Unit</text>
  <rect x="192" y="122" width="198" height="24" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="291" y="138" text-anchor="middle" fill="currentColor" font-size="8.8">Dual 40-bit Accumulators (A &amp; B)</text>
  <rect x="192" y="152" width="198" height="20" rx="4" fill="rgba(148,163,184,0.14)" stroke="currentColor" stroke-width="1.1"/>
  <text x="291" y="166" text-anchor="middle" fill="currentColor" font-size="8.3">CSSU (Viterbi) · 6-Stage Pipeline · McBSP</text>
  <text x="220" y="198" text-anchor="middle" fill="currentColor" font-size="9">Single-cycle MAC accelerates FIR/FFT</text>
  <!-- Divider -->
  <line x1="425" y1="38" x2="425" y2="200" stroke="currentColor" stroke-width="1" stroke-dasharray="4,4" opacity="0.3"/>
  <!-- Right panel: Speech Processing Block Schematic -->
  <text x="580" y="42" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700">(b) Speech Signal Processing</text>
  <rect x="455" y="58" width="110" height="30" rx="5" fill="rgba(148,163,184,0.14)" stroke="currentColor" stroke-width="1.3"/>
  <text x="510" y="77" text-anchor="middle" fill="currentColor" font-size="8.8" font-weight="600">Mic + LPF + ADC (8 kHz)</text>
  <line x1="565" y1="73" x2="588" y2="73" stroke="currentColor" stroke-width="1.4" marker-end="url(#ax604t)"/>
  <rect x="590" y="58" width="115" height="30" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="647" y="77" text-anchor="middle" fill="#3b82f6" font-size="8.8" font-weight="700">Pre-emphasis + Frame</text>
  <line x1="647" y1="88" x2="647" y2="108" stroke="currentColor" stroke-width="1.4" marker-end="url(#ax604t)"/>
  <rect x="590" y="110" width="115" height="32" rx="5" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.4"/>
  <text x="647" y="129" text-anchor="middle" fill="#10b981" font-size="8.8" font-weight="700">Window + LPC / FFT</text>
  <line x1="590" y1="126" x2="567" y2="126" stroke="currentColor" stroke-width="1.4" marker-end="url(#ax604t)"/>
  <rect x="455" y="110" width="110" height="32" rx="5" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="510" y="129" text-anchor="middle" fill="#f59e0b" font-size="8.8" font-weight="700">Pitch / MFCC / Code</text>
  <line x1="510" y1="142" x2="510" y2="162" stroke="currentColor" stroke-width="1.4" marker-end="url(#ax604t)"/>
  <rect x="455" y="164" width="250" height="28" rx="5" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="580" y="182" text-anchor="middle" fill="#8b5cf6" font-size="9" font-weight="700">Synthesis Filter / Recognition / Tx Channel</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: (a) Modified Harvard architecture of TMS320C54xx with dedicated 17×17 MAC and dual 40-bit accumulators; (b) block schematic of speech signal analysis and synthesis.</figcaption></figure>

---

### Practice Problems

1. What is the minimum sampling rate to avoid aliasing for \(x_a(t) = 3\cos(200\pi t) + 5\sin(600\pi t)\)?
   *Ans: \(f_{\max} = 300\text{ Hz} \implies f_s \ge 600\text{ Hz}\).*
2. Find the number of complex multiplications saved by using an \(N = 1024\)-point radix-2 FFT compared to direct DFT.
   *Ans: Direct: \(1{,}048{,}576\); FFT: \(5{,}120\) (\(\approx 204.8\times\) fewer).*
3. Compute the 4-point circular convolution of \(\{1, 2, 0, 1\}\) and \(\{2, 2, 1, 1\}\).
   *Ans: \(\{6, 7, 6, 5\}\).*
4. Under Bilinear Transformation with \(T = 0.5\text{ s}\), find the pre-warped analog frequency corresponding to \(\omega = \pi/2\).
   *Ans: \(\Omega = 4\tan(\pi/4) = 4.0\text{ rad/s}\).*
5. Calculate the ideal SNR (in dB) of a 12-bit uniform quantizer.
   *Ans: \(6.02(12) + 1.76 = 74.00\text{ dB}\).*
