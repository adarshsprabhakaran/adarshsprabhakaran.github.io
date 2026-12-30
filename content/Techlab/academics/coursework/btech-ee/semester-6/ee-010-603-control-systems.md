---
title: "EE 010 603 — Control Systems"
linkTitle: "Control Systems"
weight: 30
description: "MGU B.Tech EE (2010 Scheme) · Semester 6 · EE 010 603 — Control Systems (4 credits)."
tags: ["B.Tech EE", "Semester 6", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 603`
- **Semester:** Semester 6
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hours tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 46–47)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To provide knowledge in the frequency response analysis of linear time invariant
  systems

- To provide knowledge in the design of controllers and compensators.

- To provide knowledge in state variable analysis of systems.

### Module 1 — (12 Hours)

Control system components – synchros, D.C servo motor, A.C servo motor, stepper motor,
Tacho generator, Gyroscope.
Frequency domain analysis-. Bode plots, relative stability – gain margin and phase margin.
correlation between time and frequency domain specifications. Static position error
coefficient and static velocity error coefficient from bode plot. Gain adjustment in bode plot.
Analysis of systems with transportation lag.

### Module 2 — (12 Hours)

Polar plots-phase margin and gain margin and stability from polar plot, Correlation between
phase margin and damping ratio. Minimum phase and non-minimum phase systems. Log
magnitude versus phase plots.
Nyquist plot – principle of argument , Nyquist stability criterion, conditionally stable systems

### Module 3 — (12 Hours)

Response of systems with P, PI and PID controllers.
Compensation Techniques – cascade compensation and feed back design, Lead, Lag and
Lag-Lead design using Bode plots and root locus. Realisation of compensators using
operational amplifiers.

### Module 4 — (12 Hours)

State variable formulation-concept of state variable and phase variable. State space
representation of multivariable systems, Similarity transformation, invariance of eigen values
under similarity transformation. Formation of Controllable canonical form, Observable
canonical form. Diagnalisation, and Jordan canonical form from transfer function. Transfer
function from state model.

### Module 5 — (12 Hours)

State model of discrete time systems. Solution of state equation – state transition matrix and
state transition equation, computation of STM by canonical transformation, Laplace transform
and cayley- Hamilton theorem. Discretization of continuous time system.

## Text Books

1. K.Ogatta, Modern Control Engineering- Pearson Education
2. I.J. Nagrath and M.Gopal, Control Engineering, TMH

## References

1. D.Roy Choudhary, Modern Control Engineering, PHI
2. Richard C. Dorf and Robert H. Bishop, Modern Control Systems, Pearson Education
3. M.N. Bandyopadhay, Control Engineering-Theory and Practice, PHI,New
   Delhi,2009.
4 S. Hassan Saeed, Automatic Control Systems –Katson Books.
5. A. Anand Kumar, Control Systems, PHI
6. Franklin,Powell, Feedback Control of Dynamic Systems, Pearson.

## Notes & Resources

---

### Module 1: Control System Components & Frequency Domain Analysis (Bode Plots)

#### 1.1 Control System Components
| Component | Operating Principle | Key Characteristics / Transfer Function |
| :--- | :--- | :--- |
| **Synchros** (Transmitter + Control Transformer) | Rotary transformer with 1-Φ rotor and 3-Φ star stator | Error detector: \(v_e = K_s \sin(\theta_R - \theta_C) \approx K_s(\theta_R - \theta_C)\) |
| **DC Servo Motor** (Armature-controlled) | Separate constant field; armature voltage controls speed | High starting torque, linear torque–speed; \(\frac{\Theta(s)}{V_a(s)} = \frac{K_m}{s(\tau_m s + 1)}\) |
| **AC Servo Motor** (2-phase induction) | Fixed reference winding + 90° quadrature control winding | **High \(R/X\) rotor** ensures negative slope of torque–speed curve for positive damping |
| **Stepper Motor** | Discrete electromagnetic detent steps per pulse | Open-loop digital positioning (VR, PM, Hybrid) |
| **Tachogenerator** | Permanent-magnet DC or drag-cup AC generator | Velocity feedback sensor: \(v_t = K_t \omega(t) \implies G_t(s) = K_t s\) |
| **Gyroscope** | Spinning rotor preserving angular momentum | Measures angular orientation/rate (inertial guidance, stabilization) |

#### 1.2 Bode Plots & Relative Stability
A **Bode plot** graphs sinusoidal open-loop transfer function \(G(j\omega)H(j\omega)\) on two semi-log panels vs. \(\log_{10}\omega\):
1. **Magnitude plot:** \(M_{\text{dB}}(\omega) = 20 \log_{10} |G(j\omega)H(j\omega)|\) (in dB)
2. **Phase plot:** \(\phi(\omega) = \angle G(j\omega)H(j\omega)\) (in degrees)

**Asymptotic slopes:**
- Pole at origin (\(1/s^N\)): \(-20N\;\text{dB/dec}\), constant phase \(-90^\circ N\).
- Simple real pole \(\frac{1}{1 + j\omega T}\): corner \(\omega_c = 1/T\), slope drops by \(-20\;\text{dB/dec}\) (phase \(0^\circ \to -45^\circ \to -90^\circ\)). Exact error at \(\omega_c\) is \(-3\text{ dB}\).
- Complex conjugate pole pair \(\frac{1}{1 + 2\zeta(j\omega/\omega_n) + (j\omega/\omega_n)^2}\): slope drops by \(-40\;\text{dB/dec}\) at \(\omega_n\); resonant peak correction depends on \(\zeta\).

**Relative Stability Metrics:**
- **Gain Crossover Frequency (\(\omega_{gc}\)):** \(|G(j\omega_{gc})H(j\omega_{gc})| = 1\) (\(0\text{ dB}\)).
- **Phase Crossover Frequency (\(\omega_{pc}\)):** \(\angle G(j\omega_{pc})H(j\omega_{pc}) = -180^\circ\).
- **Gain Margin (GM):** \(\text{GM}_{\text{dB}} = -20\log_{10}|G(j\omega_{pc})H(j\omega_{pc})|\).
- **Phase Margin (PM):** \(\text{PM} = 180^\circ + \angle G(j\omega_{gc})H(j\omega_{gc})\).
- **Stability condition (minimum-phase):** \(\text{GM} > 0\text{ dB}\) AND \(\text{PM} > 0^\circ\) (\(\iff \omega_{gc} < \omega_{pc}\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 700 285" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax603b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="350" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Bode Plot — Gain Margin (GM), Phase Margin (PM) &amp; Crossover Frequencies</text>
  <!-- Top panel: Magnitude (y=40..138), 0 dB at y=95 -->
  <line x1="75" y1="138" x2="640" y2="138" stroke="currentColor" stroke-width="1" opacity="0.35"/>
  <line x1="75" y1="40" x2="75" y2="142" stroke="currentColor" stroke-width="1.5"/>
  <line x1="75" y1="95" x2="640" y2="95" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5,3"/>
  <text x="68" y="99" text-anchor="end" fill="currentColor" font-size="9.5" font-weight="700">0 dB</text>
  <text x="68" y="55" text-anchor="end" fill="currentColor" font-size="9">+20 dB</text>
  <text x="68" y="135" text-anchor="end" fill="currentColor" font-size="9">−20 dB</text>
  <text x="28" y="92" text-anchor="middle" fill="currentColor" font-size="10" transform="rotate(-90 28 92)">Mag (dB)</text>
  <!-- Magnitude curve: starts +20 dB, slopes -20 dB/dec, -40, -60; crosses 0 dB at w_gc=310 -->
  <path d="M85,48 L220,76 L310,95 L415,116 L515,134 L620,140" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <!-- Corner labels -->
  <text x="150" y="55" fill="#3b82f6" font-size="9">−20 dB/dec (K_v)</text>
  <text x="365" y="103" fill="#3b82f6" font-size="9">−40 dB/dec</text>
  <!-- w_gc vertical line x=310 -->
  <line x1="310" y1="95" x2="310" y2="245" stroke="#10b981" stroke-width="1.4" stroke-dasharray="4,3"/>
  <circle cx="310" cy="95" r="4" fill="#10b981"/>
  <text x="310" y="85" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">ω_gc</text>
  <!-- w_pc vertical line x=435 -->
  <line x1="435" y1="95" x2="435" y2="245" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="4,3"/>
  <circle cx="435" cy="120" r="4" fill="#ef4444"/>
  <!-- GM arrow between y=95 and y=120 at x=435 -->
  <line x1="435" y1="95" x2="435" y2="120" stroke="#ef4444" stroke-width="2.6"/>
  <text x="445" y="111" fill="#ef4444" font-size="10" font-weight="700">GM (dB)</text>
  <!-- Bottom panel: Phase (y=158..252), -180 deg at y=225 -->
  <line x1="75" y1="158" x2="75" y2="256" stroke="currentColor" stroke-width="1.5"/>
  <line x1="75" y1="252" x2="640" y2="252" stroke="currentColor" stroke-width="1.4" marker-end="url(#ax603b)"/>
  <line x1="75" y1="225" x2="640" y2="225" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5,3"/>
  <text x="68" y="170" text-anchor="end" fill="currentColor" font-size="9">−90°</text>
  <text x="68" y="229" text-anchor="end" fill="currentColor" font-size="9.5" font-weight="700">−180°</text>
  <text x="28" y="208" text-anchor="middle" fill="currentColor" font-size="10" transform="rotate(-90 28 208)">Phase (°)</text>
  <text x="635" y="270" text-anchor="end" fill="currentColor" font-size="10">Frequency ω (log scale) →</text>
  <!-- Phase curve: -90 -> crosses -180 at x=435 (w_pc) -->
  <path d="M85,168 Q210,174 310,198 Q380,214 435,225 Q520,240 620,248" fill="none" stroke="#8b5cf6" stroke-width="2.4"/>
  <circle cx="310" cy="198" r="4" fill="#10b981"/>
  <circle cx="435" cy="225" r="4" fill="#ef4444"/>
  <!-- PM arrow at x=310 from y=198 to y=225 -->
  <line x1="310" y1="198" x2="310" y2="225" stroke="#10b981" stroke-width="2.6"/>
  <text x="302" y="216" text-anchor="end" fill="#10b981" font-size="10" font-weight="700">PM (°)</text>
  <text x="435" y="242" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="700">ω_pc</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Bode magnitude and phase plots depicting gain crossover ω_gc, phase crossover ω_pc, positive Gain Margin (GM), and positive Phase Margin (PM) of a stable minimum-phase system.</figcaption></figure>

#### 1.3 Time–Frequency Correlations, Static Error Constants & Transportation Lag
- **For a standard second-order system** (\(0 < \zeta < 0.707\)):
  $$M_r = \frac{1}{2\zeta\sqrt{1-\zeta^2}}, \qquad \omega_r = \omega_n\sqrt{1-2\zeta^2}, \qquad \omega_b = \omega_n\sqrt{(1-2\zeta^2) + \sqrt{4\zeta^4 - 4\zeta^2 + 2}}$$
  $$\text{PM} = \tan^{-1}\!\left(\frac{2\zeta}{\sqrt{-2\zeta^2 + \sqrt{1+4\zeta^4}}}\right) \approx 100\zeta^\circ \quad (\text{for } \zeta \le 0.6)$$
- **Static Error Coefficients from Bode Plot:**
  - **Type 0:** Low-frequency horizontal asymptote height \(= 20\log_{10} K_p\).
  - **Type 1:** Low-frequency \(-20\text{ dB/dec}\) line (extended) intersects \(0\text{ dB}\) at \(\omega = K_v\) (or passes through \(\omega = 1\text{ rad/s}\) at \(20\log_{10} K_v\)).
  - **Type 2:** Low-frequency \(-40\text{ dB/dec}\) line intersects \(0\text{ dB}\) at \(\omega = \sqrt{K_a}\).
- **Transportation Lag (Dead Time) \(e^{-sT}\):** Magnitude is **unity (\(0\text{ dB}\))** at all frequencies, while phase suffers a linearly growing lag:
  $$\phi_{\text{lag}}(\omega) = -\omega T \text{ rad} = -57.3\,\omega T^\circ$$
  Dead time dramatically **degrades Phase Margin** and destabilizes high-bandwidth loops.

---

#### Module 1 Worked Numericals

##### Worked Example 1.1 — Bode Stability Margins, Gain Adjustment & Transportation Lag
**Problem:** A unity-feedback system has \(G(s) = \frac{10}{s(1+0.1s)(1+0.5s)}\). Find: (a) \(\omega_{pc}\), GM, \(\omega_{gc}\), and PM; (b) new gain \(K\) for \(\text{PM} = 45^\circ\); (c) effect of adding a transportation lag \(T = 0.2\text{ s}\) at \(K = 10\).

**Solution:**
- **(a) Phase Crossover & GM:**
  $$\phi(\omega) = -90^\circ - \tan^{-1}(0.1\omega) - \tan^{-1}(0.5\omega) = -180^\circ$$
  $$\tan^{-1}(0.1\omega_{pc}) + \tan^{-1}(0.5\omega_{pc}) = 90^\circ \implies 0.1 \times 0.5\,\omega_{pc}^2 = 1 \implies \omega_{pc} = \sqrt{20} = \mathbf{4.472\text{ rad/s}}$$
  $$|G(j\omega_{pc})| = \frac{10}{4.472\sqrt{1+0.2}\sqrt{1+5}} = \frac{10}{12} = 0.8333 \implies \text{GM} = \frac{1}{0.8333} = \mathbf{1.200\;(1.58\text{ dB})}$$
- **Gain Crossover & PM:** Solving \(|G(j\omega_{gc})| = 1\) gives \(\omega_{gc} = \mathbf{4.078\text{ rad/s}}\).
  $$\phi(\omega_{gc}) = -90^\circ - \tan^{-1}(0.4078) - \tan^{-1}(2.039) = -176.06^\circ \implies \text{PM} = 180^\circ - 176.06^\circ = \mathbf{3.94^\circ}$$
- **(b) Gain Adjustment for \(\text{PM} = 45^\circ\):** Need \(\phi(\omega_{gc,\text{new}}) = -135^\circ \implies \omega_{gc,\text{new}} = \mathbf{1.483\text{ rad/s}}\).
  $$K_{\text{new}} = |j\omega_{gc,\text{new}}(1+0.1j\omega_{gc,\text{new}})(1+0.5j\omega_{gc,\text{new}})| = \mathbf{1.866} \quad (\text{reduce gain by } 14.58\text{ dB})$$
- **(c) With Dead Time \(T = 0.2\text{ s}\):** Extra lag at \(\omega_{gc} = 4.078\) is \(-57.3(4.078)(0.2) = -46.73^\circ\).
  $$\text{New PM} = 3.94^\circ - 46.73^\circ = \mathbf{-42.79^\circ\;\text{(Unstable!)}}$$

##### Worked Example 1.2 — Time–Frequency Domain Specifications
**Problem:** A unity-feedback second-order system has \(\zeta = 0.4\) and \(\omega_n = 5\text{ rad/s}\). Find resonant peak \(M_r\), resonant frequency \(\omega_r\), bandwidth \(\omega_b\), and equivalent PM.

**Solution:**
- \(M_r = \frac{1}{2(0.4)\sqrt{1-0.16}} = \mathbf{1.364\;(2.70\text{ dB})}\)
- \(\omega_r = 5\sqrt{1 - 2(0.16)} = 5\sqrt{0.68} = \mathbf{4.123\text{ rad/s}}\)
- \(\omega_b = 5\sqrt{0.68 + \sqrt{0.1024 - 0.64 + 2}} = 5\sqrt{1.889} = \mathbf{6.873\text{ rad/s}}\)
- \(\text{PM} = \tan^{-1}\!\left(\frac{0.8}{\sqrt{-0.32 + \sqrt{1.1024}}}\right) = \mathbf{43.12^\circ}\) (close to \(100\zeta = 40^\circ\) rule of thumb).

---

### Module 2: Polar Plots, Minimum/Non-Minimum Phase & Nyquist Criterion

#### 2.1 Polar Plots, Nichols Concept & Minimum-Phase Systems
- **Polar plot:** Locus of \(G(j\omega)H(j\omega)\) in the complex plane as \(\omega: 0 \to \infty\).
  - Intersection with **negative real axis** gives \(\omega_{pc}\) and distance \(a = |G(j\omega_{pc})H(j\omega_{pc})| \implies \text{GM} = 1/a\).
  - Intersection with **unit circle** gives \(\omega_{gc}\) and angle \(\text{PM} = 180^\circ + \angle G(j\omega_{gc})H(j\omega_{gc})\).
- **Minimum-Phase System:** All open-loop poles **and zeros** lie strictly in the left-half \(s\)-plane (LHP); has minimum possible phase shift for a given magnitude slope.
- **Non-Minimum-Phase System:** Contains one or more **RHP zeros** (e.g. \(1 - sT\)) or transportation lag (\(e^{-sT}\)). Exhibits more negative phase lag for the same magnitude response, often producing initial **undershoot** in step response.
- **Log-Magnitude vs. Phase Plot (Nichols Plot):** Plots dB gain vs. phase on one chart; constant-\(M\) and constant-\(N\) contours directly read closed-loop resonant peak \(M_r\) and bandwidth.

#### 2.2 Principle of Argument & Nyquist Stability Criterion
Let the closed-loop characteristic function be \(q(s) = 1 + G(s)H(s)\). As \(s\) traverses the clockwise **Nyquist contour** enclosing the entire RHP (detouring into RHP around any \(j\omega\)-axis poles):

$$N = P - Z$$

where:
- \(N\) = number of **counter-clockwise** encirclements of the critical point \((-1 + j0)\) (so \(N_{\text{CW}} = Z - P\)).
- \(P\) = number of open-loop **RHP poles** of \(G(s)H(s)\).
- \(Z\) = number of closed-loop **RHP poles** (zeros of \(1 + G(s)H(s)\)).

**Closed-loop stability requires \(Z = 0 \iff N = P\) (counter-clockwise encirclements of \(-1+j0\) equal to \(P\)).** For open-loop stable systems (\(P = 0\)), the Nyquist plot must **not** encircle \(-1 + j0\).

**Conditionally Stable Systems:** Systems whose Nyquist plot crosses the negative real axis *multiple times* both left and right of \(-1+j0\), remaining stable **only** inside a specific band of gain \(K_1 < K < K_2\) (destabilized if gain is either raised above \(K_2\) *or* lowered below \(K_1\)!).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax603n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
    <marker id="arr603g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#3b82f6"/></marker>
  </defs>
  <text x="360" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Nyquist Stability Criterion: s-Plane Contour &amp; Polar / GH-Plane Plot</text>
  <!-- Left: s-plane Nyquist contour -->
  <text x="165" y="42" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">(a) s-Plane Nyquist Contour (CW)</text>
  <line x1="65" y1="138" x2="270" y2="138" stroke="currentColor" stroke-width="1.3" marker-end="url(#ax603n)"/>
  <line x1="150" y1="225" x2="150" y2="52" stroke="currentColor" stroke-width="1.3" marker-end="url(#ax603n)"/>
  <text x="158" y="60" fill="currentColor" font-size="9.5">jω</text>
  <text x="266" y="152" text-anchor="end" fill="currentColor" font-size="9.5">σ</text>
  <!-- D-contour enclosing RHP with small indent at origin -->
  <path d="M150,126 A12,12 0 0 1 150,150 L150,210 A72,72 0 0 0 150,66 Z" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="2"/>
  <text x="195" y="102" fill="#3b82f6" font-size="9.5" font-weight="700">R → ∞</text>
  <text x="137" y="142" text-anchor="end" fill="#f59e0b" font-size="8.5">ε→0</text>
  <text x="115" y="96" fill="currentColor" font-size="9.5">LHP</text>
  <text x="195" y="175" fill="#3b82f6" font-size="9">RHP (P poles)</text>
  <!-- Divider -->
  <line x1="315" y1="38" x2="315" y2="232" stroke="currentColor" stroke-width="1" stroke-dasharray="4,4" opacity="0.3"/>
  <!-- Right: GH-plane -->
  <text x="515" y="42" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">(b) Nyquist Plot — Stable vs. Unstable</text>
  <line x1="355" y1="138" x2="665" y2="138" stroke="currentColor" stroke-width="1.3" marker-end="url(#ax603n)"/>
  <line x1="535" y1="225" x2="535" y2="52" stroke="currentColor" stroke-width="1.3" marker-end="url(#ax603n)"/>
  <text x="665" y="152" text-anchor="end" fill="currentColor" font-size="9.5">Re[GH]</text>
  <text x="543" y="60" fill="currentColor" font-size="9.5">Im[GH]</text>
  <!-- Unit circle -->
  <circle cx="535" cy="138" r="78" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" opacity="0.5"/>
  <!-- Critical point (-1, 0) at x = 535 - 78 = 457 -->
  <circle cx="457" cy="138" r="4.5" fill="#ef4444"/>
  <text x="452" y="127" text-anchor="end" fill="#ef4444" font-size="9.5" font-weight="700">−1 + j0</text>
  <!-- Stable curve (crosses inside -1) -->
  <path d="M515,222 Q488,162 490,138 Q492,114 515,54" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <text x="498" y="160" fill="#10b981" font-size="9" font-weight="700">Stable</text>
  <!-- Unstable curve (encircles -1) -->
  <path d="M475,222 Q410,178 412,138 Q414,98 475,54" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="5,3"/>
  <text x="405" y="102" text-anchor="end" fill="#ef4444" font-size="9" font-weight="700">Unstable</text>
  <text x="405" y="114" text-anchor="end" fill="#ef4444" font-size="8.5">(Encircles −1)</text>
  <!-- Positive PM note -->
  <text x="565" y="218" fill="currentColor" font-size="9">Unit circle |GH| = 1</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: (a) Clockwise Nyquist D-contour enclosing the right-half s-plane with small semicircular indent at the origin, and (b) corresponding GH-plane plots distinguishing stable (no encirclement) from unstable (encircles −1+j0) cases when P = 0.</figcaption></figure>

#### Module 2 Worked Numerical (Nyquist Criterion)
**Problem:** Apply the Nyquist criterion to determine the stability range of \(K > 0\) for \(G(s)H(s) = \frac{K}{s(1+s)(1+0.5s)}\).

**Solution:**
- Open-loop poles: \(s = 0, -1, -2 \implies P = 0\) (no RHP poles).
- For \(s = j\omega\):
  $$G(j\omega)H(j\omega) = \frac{K}{j\omega(1+j\omega)(1+0.5j\omega)}$$
- Setting imaginary part of denominator's real-axis crossing to zero: \(\omega_{pc} = \frac{1}{\sqrt{1 \times 0.5}} = \sqrt{2}\text{ rad/s}\).
- Real-axis crossing point:
  $$G(j\omega_{pc})H(j\omega_{pc}) = -\frac{K}{1.5\,\omega_{pc}^2} = -\frac{K}{1.5 \times 2} = -\frac{K}{3}$$
- For zero encirclements of \(-1 + j0\) (\(N = 0 \implies Z = 0\)):
  $$-\frac{K}{3} > -1 \implies \mathbf{0 < K < 3}$$

---

### Module 3: Controllers & Compensation Techniques

#### 3.1 P, PI, PD & PID Controllers
| Controller | Transfer Function \(G_c(s)\) | Steady-State Error | Transient Effect |
| :--- | :--- | :--- | :--- |
| **P** | \(K_p\) | Reduces (non-zero for Type 0) | Faster rise time, more overshoot |
| **PI** | \(K_p\!\left(1 + \frac{1}{T_i s}\right)\) | **Eliminates** steady-state step error (+1 system type) | Sluggish response, lowers phase margin |
| **PD** | \(K_p(1 + T_d s)\) | Unchanged | Adds damping & **phase lead**, cuts overshoot (noise-sensitive) |
| **PID** | \(K_p\!\left(1 + \frac{1}{T_i s} + T_d s\right)\) | Zero step error | Fast response, low overshoot, high stability margin |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax603p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="360" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">PID Closed-Loop Control Architecture &amp; Typical Step Responses</text>
  <!-- Left: Block diagram -->
  <text x="195" y="42" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600">(a) Unity-Feedback PID Loop</text>
  <line x1="28" y1="112" x2="64" y2="112" stroke="currentColor" stroke-width="1.8" marker-end="url(#ax603p)"/>
  <text x="32" y="103" fill="currentColor" font-size="9.5">R(s)</text>
  <circle cx="78" cy="112" r="13" fill="rgba(148,163,184,0.12)" stroke="currentColor" stroke-width="1.8"/>
  <text x="72" y="109" fill="currentColor" font-size="10">+</text>
  <text x="79" y="122" fill="currentColor" font-size="10">−</text>
  <line x1="91" y1="112" x2="118" y2="112" stroke="currentColor" stroke-width="1.8" marker-end="url(#ax603p)"/>
  <text x="104" y="104" text-anchor="middle" fill="currentColor" font-size="9">E(s)</text>
  <!-- Parallel P, I, D boxes -->
  <line x1="118" y1="70" x2="118" y2="154" stroke="currentColor" stroke-width="1.5"/>
  <line x1="118" y1="70" x2="145" y2="70" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax603p)"/>
  <line x1="118" y1="112" x2="145" y2="112" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax603p)"/>
  <line x1="118" y1="154" x2="145" y2="154" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax603p)"/>
  <rect x="148" y="57" width="46" height="26" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="171" y="74" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">K_p</text>
  <rect x="148" y="99" width="46" height="26" rx="4" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="171" y="116" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700">K_i/s</text>
  <rect x="148" y="141" width="46" height="26" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
  <text x="171" y="158" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">K_d s</text>
  <line x1="194" y1="70" x2="225" y2="70" stroke="currentColor" stroke-width="1.5"/>
  <line x1="194" y1="112" x2="213" y2="112" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax603p)"/>
  <line x1="194" y1="154" x2="225" y2="154" stroke="currentColor" stroke-width="1.5"/>
  <line x1="225" y1="70" x2="225" y2="100" stroke="currentColor" stroke-width="1.5"/>
  <line x1="225" y1="154" x2="225" y2="124" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="225" cy="112" r="11" fill="rgba(148,163,184,0.12)" stroke="currentColor" stroke-width="1.5"/>
  <text x="225" y="116" text-anchor="middle" fill="currentColor" font-size="10">Σ</text>
  <line x1="236" y1="112" x2="262" y2="112" stroke="currentColor" stroke-width="1.8" marker-end="url(#ax603p)"/>
  <rect x="265" y="96" width="60" height="32" rx="5" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="295" y="116" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700">Plant G(s)</text>
  <line x1="325" y1="112" x2="365" y2="112" stroke="currentColor" stroke-width="1.8" marker-end="url(#ax603p)"/>
  <text x="355" y="102" text-anchor="middle" fill="currentColor" font-size="9.5">C(s)</text>
  <path d="M342,112 L342,190 L78,190 L78,127" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#ax603p)"/>
  <!-- Right: Step response comparison -->
  <text x="550" y="42" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600">(b) Unit-Step Response Comparison</text>
  <line x1="415" y1="190" x2="685" y2="190" stroke="currentColor" stroke-width="1.4" marker-end="url(#ax603p)"/>
  <line x1="415" y1="190" x2="415" y2="58" stroke="currentColor" stroke-width="1.4" marker-end="url(#ax603p)"/>
  <line x1="415" y1="95" x2="675" y2="95" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" opacity="0.6"/>
  <text x="408" y="99" text-anchor="end" fill="currentColor" font-size="9">1.0</text>
  <text x="680" y="205" text-anchor="end" fill="currentColor" font-size="9.5">Time t →</text>
  <!-- P: steady state error -->
  <path d="M415,190 Q450,82 480,120 Q515,134 555,126 L675,126" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <!-- PI: zero ss error, more overshoot -->
  <path d="M415,190 Q448,50 488,76 Q530,108 585,93 L675,95" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- PID: fast, crisp settle -->
  <path d="M415,190 Q442,74 472,88 Q505,98 545,95 L675,95" fill="none" stroke="#10b981" stroke-width="2.5"/>
  <!-- Legend -->
  <text x="605" y="138" fill="#3b82f6" font-size="9" font-weight="700">P (ess ≠ 0)</text>
  <text x="530" y="68" fill="#f59e0b" font-size="9" font-weight="700">PI (overshoot)</text>
  <text x="545" y="114" fill="#10b981" font-size="9.5" font-weight="700">PID (optimal)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Parallel PID control block diagram and comparative unit-step responses highlighting steady-state offset removal (I) and damping enhancement (D).</figcaption></figure>

#### 3.2 Lead, Lag & Lag-Lead Compensation and Op-Amp Realization
- **Phase-Lead Compensator:** \(G_c(s) = \frac{1 + sT}{1 + \alpha sT}\), with \(0 < \alpha < 1\) (zero closer to origin than pole). Injects **positive phase** peaking at:
  $$\omega_m = \frac{1}{T\sqrt{\alpha}}, \qquad \sin\phi_m = \frac{1 - \alpha}{1 + \alpha} \iff \alpha = \frac{1 - \sin\phi_m}{1 + \sin\phi_m}$$
  Improves transient speed, bandwidth, and PM (high-frequency noise amplification trade-off).
- **Phase-Lag Compensator:** \(G_c(s) = \frac{1 + sT}{1 + \beta sT}\), with \(\beta > 1\) (pole closer to origin than zero). Attenuates high-frequency gain by \(20\log_{10}\beta\) dB to shift \(\omega_{gc}\) downward to a region of adequate PM **without sacrificing low-frequency \(K_p/K_v\)**.
- **Lag-Lead Compensator:** Combines both: lag section secures high low-frequency accuracy while lead section widens bandwidth and boosts transient damping.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 700 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="350" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Operational Amplifier Realization of First-Order Lead / Lag Compensator</text>
  <!-- Inverting amp stage 1 -->
  <text x="45" y="106" fill="currentColor" font-size="10.5" font-weight="700">V_in</text>
  <line x1="72" y1="102" x2="108" y2="102" stroke="currentColor" stroke-width="1.8"/>
  <!-- Parallel R1 || C1 -->
  <line x1="108" y1="80" x2="108" y2="124" stroke="currentColor" stroke-width="1.5"/>
  <line x1="108" y1="80" x2="132" y2="80" stroke="currentColor" stroke-width="1.5"/>
  <rect x="132" y="70" width="44" height="20" rx="2" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="154" y="63" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">R₁</text>
  <line x1="176" y1="80" x2="200" y2="80" stroke="currentColor" stroke-width="1.5"/>
  <line x1="108" y1="124" x2="148" y2="124" stroke="currentColor" stroke-width="1.5"/>
  <line x1="148" y1="112" x2="148" y2="136" stroke="#10b981" stroke-width="2.4"/>
  <line x1="160" y1="112" x2="160" y2="136" stroke="#10b981" stroke-width="2.4"/>
  <text x="154" y="150" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">C₁</text>
  <line x1="160" y1="124" x2="200" y2="124" stroke="currentColor" stroke-width="1.5"/>
  <line x1="200" y1="80" x2="200" y2="124" stroke="currentColor" stroke-width="1.5"/>
  <line x1="200" y1="102" x2="255" y2="102" stroke="currentColor" stroke-width="1.8"/>
  <!-- Feedback R2 || C2 -->
  <line x1="230" y1="102" x2="230" y2="48" stroke="currentColor" stroke-width="1.5"/>
  <line x1="230" y1="48" x2="258" y2="48" stroke="currentColor" stroke-width="1.5"/>
  <rect x="258" y="38" width="44" height="20" rx="2" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="280" y="34" text-anchor="middle" fill="#f59e0b" font-size="9.5" font-weight="700">R₂</text>
  <line x1="302" y1="48" x2="335" y2="48" stroke="currentColor" stroke-width="1.5"/>
  <line x1="230" y1="48" x2="230" y2="68" stroke="currentColor" stroke-width="1.5"/>
  <line x1="230" y1="68" x2="275" y2="68" stroke="currentColor" stroke-width="1.5"/>
  <line x1="275" y1="60" x2="275" y2="76" stroke="#8b5cf6" stroke-width="2.2"/>
  <line x1="286" y1="60" x2="286" y2="76" stroke="#8b5cf6" stroke-width="2.2"/>
  <text x="296" y="72" fill="#8b5cf6" font-size="9" font-weight="700">C₂</text>
  <line x1="286" y1="68" x2="335" y2="68" stroke="currentColor" stroke-width="1.5"/>
  <line x1="335" y1="48" x2="335" y2="112" stroke="currentColor" stroke-width="1.5"/>
  <!-- Op-Amp triangle -->
  <polygon points="255,86 255,138 312,112" fill="rgba(148,163,184,0.14)" stroke="currentColor" stroke-width="2"/>
  <text x="264" y="106" fill="currentColor" font-size="11" font-weight="700">−</text>
  <text x="264" y="128" fill="currentColor" font-size="11" font-weight="700">+</text>
  <line x1="255" y1="124" x2="240" y2="124" stroke="currentColor" stroke-width="1.5"/>
  <line x1="240" y1="124" x2="240" y2="152" stroke="currentColor" stroke-width="1.5"/>
  <line x1="230" y1="152" x2="250" y2="152" stroke="currentColor" stroke-width="2"/>
  <line x1="234" y1="157" x2="246" y2="157" stroke="currentColor" stroke-width="1.5"/>
  <line x1="312" y1="112" x2="372" y2="112" stroke="currentColor" stroke-width="1.8"/>
  <!-- Inverter stage 2 to restore sign -->
  <rect x="372" y="102" width="32" height="20" rx="2" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="388" y="96" text-anchor="middle" fill="#3b82f6" font-size="8.5">R</text>
  <line x1="404" y1="112" x2="424" y2="112" stroke="currentColor" stroke-width="1.6"/>
  <line x1="414" y1="112" x2="414" y2="78" stroke="currentColor" stroke-width="1.4"/>
  <rect x="434" y="68" width="32" height="20" rx="2" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="450" y="63" text-anchor="middle" fill="#3b82f6" font-size="8.5">R</text>
  <line x1="414" y1="78" x2="434" y2="78" stroke="currentColor" stroke-width="1.4"/>
  <line x1="466" y1="78" x2="486" y2="78" stroke="currentColor" stroke-width="1.4"/>
  <line x1="486" y1="78" x2="486" y2="120" stroke="currentColor" stroke-width="1.4"/>
  <polygon points="424,98 424,142 472,120" fill="rgba(148,163,184,0.14)" stroke="currentColor" stroke-width="2"/>
  <text x="432" y="116" fill="currentColor" font-size="10">−</text>
  <text x="432" y="134" fill="currentColor" font-size="10">+</text>
  <line x1="424" y1="130" x2="412" y2="130" stroke="currentColor" stroke-width="1.3"/>
  <line x1="412" y1="130" x2="412" y2="152" stroke="currentColor" stroke-width="1.3"/>
  <line x1="404" y1="152" x2="420" y2="152" stroke="currentColor" stroke-width="1.8"/>
  <line x1="472" y1="120" x2="508" y2="120" stroke="currentColor" stroke-width="1.8"/>
  <text x="514" y="124" fill="#10b981" font-size="10.5" font-weight="700">V_out</text>
  <!-- Formula card -->
  <rect x="556" y="48" width="132" height="122" rx="7" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.3"/>
  <text x="622" y="70" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">Transfer Function</text>
  <text x="622" y="92" text-anchor="middle" fill="currentColor" font-size="9">G_c(s) = (R₂/R₁)</text>
  <text x="622" y="108" text-anchor="middle" fill="currentColor" font-size="9">× (1 + sR₁C₁)/(1 + sR₂C₂)</text>
  <text x="622" y="134" text-anchor="middle" fill="#3b82f6" font-size="9" font-weight="700">Lead: R₁C₁ &gt; R₂C₂</text>
  <text x="622" y="152" text-anchor="middle" fill="#ef4444" font-size="9" font-weight="700">Lag: R₁C₁ &lt; R₂C₂</text>
  <text x="350" y="190" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.8">Stage 2 unity-gain inverter cancels the negative sign from Stage 1.</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.2: Active two-stage op-amp realization of first-order Lead (zero closer to jω-axis) and Lag (pole closer to jω-axis) compensators.</figcaption></figure>

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax603r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="320" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Root Locus Effect of Phase-Lead Compensation (s-Plane)</text>
  <line x1="60" y1="115" x2="560" y2="115" stroke="currentColor" stroke-width="1.4" marker-end="url(#ax603r)"/>
  <line x1="485" y1="198" x2="485" y2="38" stroke="currentColor" stroke-width="1.4" marker-end="url(#ax603r)"/>
  <text x="493" y="46" fill="currentColor" font-size="9.5">jω</text>
  <text x="556" y="130" text-anchor="end" fill="currentColor" font-size="9.5">σ</text>
  <!-- Uncompensated locus (red dashed) bending toward RHP -->
  <path d="M405,115 Q430,72 525,38" fill="none" stroke="#ef4444" stroke-width="1.9" stroke-dasharray="5,3"/>
  <path d="M405,115 Q430,158 525,192" fill="none" stroke="#ef4444" stroke-width="1.9" stroke-dasharray="5,3"/>
  <text x="520" y="70" fill="#ef4444" font-size="9" font-weight="700">Uncompensated</text>
  <!-- Compensated locus (emerald) pulled LEFT into LHP -->
  <path d="M365,115 Q325,75 270,38" fill="none" stroke="#10b981" stroke-width="2.4"/>
  <path d="M365,115 Q325,155 270,192" fill="none" stroke="#10b981" stroke-width="2.4"/>
  <text x="260" y="64" text-anchor="end" fill="#10b981" font-size="9.5" font-weight="700">Lead-Compensated</text>
  <!-- Open-loop poles & lead zero/pole -->
  <text x="485" y="119" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">×</text>
  <text x="405" y="119" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">×</text>
  <circle cx="335" cy="115" r="5" fill="none" stroke="#10b981" stroke-width="2"/>
  <text x="335" y="132" text-anchor="middle" fill="#10b981" font-size="9">z_c</text>
  <text x="165" y="119" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">×</text>
  <text x="165" y="134" text-anchor="middle" fill="#3b82f6" font-size="9">p_c</text>
  <text x="315" y="96" fill="#10b981" font-size="8.5">Pulls locus left →</text>
  <text x="315" y="106" fill="#10b981" font-size="8.5">faster, more damped</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.3: Adding a lead zero z_c and far-left pole p_c bends the root locus deeper into the left-half plane, improving both transient speed and stability margin.</figcaption></figure>

#### Module 3 Worked Numerical — Lead Compensator Design
**Problem:** Design a first-order phase-lead compensator to provide a maximum phase lead of \(\phi_m = 40^\circ\) at \(\omega_m = 10\text{ rad/s}\).

**Solution:**
- Attenuation factor:
  $$\alpha = \frac{1 - \sin 40^\circ}{1 + \sin 40^\circ} = \frac{1 - 0.6428}{1 + 0.6428} = \mathbf{0.2174}$$
- Time constant \(T\):
  $$T = \frac{1}{\omega_m\sqrt{\alpha}} = \frac{1}{10\sqrt{0.2174}} = \mathbf{0.2145\text{ s}}$$
- Zero and pole locations: \(z_c = \frac{1}{T} = \mathbf{4.663\text{ rad/s}}\), \(\quad p_c = \frac{1}{\alpha T} = \mathbf{21.445\text{ rad/s}}\).
- High-frequency gain boost at \(\omega_m\): \(10\log_{10}(1/\alpha) = \mathbf{6.63\text{ dB}}\).
- Transfer function: \(G_c(s) = \frac{1 + 0.2145s}{1 + 0.0466s}\).

---

### Module 4: State-Space Formulation & Canonical Forms

For an \(n\)-th order linear time-invariant (LTI) multivariable system:
$$\dot{\mathbf{x}}(t) = A\mathbf{x}(t) + B\mathbf{u}(t), \qquad \mathbf{y}(t) = C\mathbf{x}(t) + D\mathbf{u}(t)$$
- **Transfer function from state model:** \(G(s) = C(sI - A)^{-1}B + D\)
- **Similarity transformation:** Letting \(\mathbf{x} = P\mathbf{z}\) (\(\det P \neq 0\)) gives \(\bar{A} = P^{-1}AP\), \(\bar{B} = P^{-1}B\), \(\bar{C} = CP\), \(\bar{D} = D\). Because \(\det(sI - P^{-1}AP) = \det(P^{-1}(sI-A)P) = \det(sI - A)\), **eigenvalues (poles) and the transfer function are strictly invariant**!

**Canonical Forms** for \(G(s) = \frac{b_1 s^{n-1} + \dots + b_n}{s^n + a_1 s^{n-1} + \dots + a_n}\):
- **Controllable Canonical Form (CCF / Phase Variable Form):** Bottom row of \(A\) holds \([-a_n, \dots, -a_1]\); \(B = [0,\dots,0,1]^T\); \(C = [b_n, \dots, b_1]\).
- **Observable Canonical Form (OCF):** Transpose duality — \(A_o = A_c^T\), \(B_o = C_c^T\), \(C_o = B_c^T\).
- **Diagonal Canonical Form:** Distinct eigenvalues \(\lambda_i \implies \Lambda = \operatorname{diag}(\lambda_1, \dots, \lambda_n)\) via partial-fraction expansion.
- **Jordan Canonical Form:** Repeated eigenvalue \(\lambda\) of algebraic multiplicity \(m\) places \(1\)s on the superdiagonal of a Jordan block.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 700 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax603s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  </defs>
  <text x="350" y="20" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">Second-Order Controllable Canonical (Phase-Variable) State Diagram</text>
  <!-- u(t) -> Summer -> x2_dot -> [1/s] -> x2 -> [1/s] -> x1 -->
  <text x="38" y="109" fill="currentColor" font-size="11" font-weight="700">u(t)</text>
  <line x1="65" y1="105" x2="102" y2="105" stroke="currentColor" stroke-width="1.8" marker-end="url(#ax603s)"/>
  <circle cx="116" cy="105" r="12" fill="rgba(148,163,184,0.12)" stroke="currentColor" stroke-width="1.8"/>
  <text x="116" y="109" text-anchor="middle" fill="currentColor" font-size="11">Σ</text>
  <line x1="128" y1="105" x2="192" y2="105" stroke="currentColor" stroke-width="1.8" marker-end="url(#ax603s)"/>
  <text x="160" y="96" text-anchor="middle" fill="#8b5cf6" font-size="10" font-weight="700">ẋ₂</text>
  <!-- Integrator 1 -->
  <rect x="195" y="87" width="60" height="36" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="2"/>
  <text x="225" y="109" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">1/s</text>
  <line x1="255" y1="105" x2="345" y2="105" stroke="currentColor" stroke-width="1.8" marker-end="url(#ax603s)"/>
  <text x="300" y="96" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">x₂ = ẋ₁</text>
  <!-- Integrator 2 -->
  <rect x="348" y="87" width="60" height="36" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="2"/>
  <text x="378" y="109" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">1/s</text>
  <line x1="408" y1="105" x2="495" y2="105" stroke="currentColor" stroke-width="1.8" marker-end="url(#ax603s)"/>
  <text x="452" y="96" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">x₁</text>
  <!-- Feedforward gains to output summer -->
  <line x1="468" y1="105" x2="468" y2="62" stroke="#10b981" stroke-width="1.5"/>
  <line x1="468" y1="62" x2="508" y2="62" stroke="#10b981" stroke-width="1.5" marker-end="url(#ax603s)"/>
  <rect x="510" y="50" width="42" height="24" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.4"/>
  <text x="531" y="66" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">b₂</text>
  <line x1="300" y1="105" x2="300" y2="38" stroke="#10b981" stroke-width="1.5"/>
  <line x1="300" y1="38" x2="508" y2="38" stroke="#10b981" stroke-width="1.5" marker-end="url(#ax603s)"/>
  <rect x="510" y="26" width="42" height="24" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.4"/>
  <text x="531" y="42" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">b₁</text>
  <line x1="552" y1="38" x2="594" y2="38" stroke="currentColor" stroke-width="1.5"/>
  <line x1="594" y1="38" x2="594" y2="50" stroke="currentColor" stroke-width="1.5"/>
  <line x1="552" y1="62" x2="580" y2="62" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="594" cy="62" r="11" fill="rgba(148,163,184,0.12)" stroke="currentColor" stroke-width="1.5"/>
  <text x="594" y="66" text-anchor="middle" fill="currentColor" font-size="10">Σ</text>
  <line x1="605" y1="62" x2="646" y2="62" stroke="currentColor" stroke-width="1.8" marker-end="url(#ax603s)"/>
  <text x="652" y="66" fill="currentColor" font-size="11" font-weight="700">y(t)</text>
  <!-- Feedback paths -a1, -a2 -->
  <line x1="300" y1="105" x2="300" y2="156" stroke="#ef4444" stroke-width="1.5"/>
  <line x1="300" y1="156" x2="246" y2="156" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="200" y="144" width="46" height="24" rx="4" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="223" y="160" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">−a₁</text>
  <line x1="200" y1="156" x2="116" y2="156" stroke="#ef4444" stroke-width="1.5"/>
  <line x1="468" y1="105" x2="468" y2="190" stroke="#ef4444" stroke-width="1.5"/>
  <line x1="468" y1="190" x2="246" y2="190" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="200" y="178" width="46" height="24" rx="4" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="223" y="194" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">−a₂</text>
  <line x1="200" y1="190" x2="116" y2="190" stroke="#ef4444" stroke-width="1.5"/>
  <line x1="116" y1="190" x2="116" y2="119" stroke="#ef4444" stroke-width="1.5" marker-end="url(#ax603s)"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: Signal-flow block diagram for a 2nd-order controllable canonical (phase-variable) realization of G(s) = (b₁s + b₂) / (s² + a₁s + a₂).</figcaption></figure>

#### Module 4 Worked Numerical — Transfer Function & Diagonal Form
**Problem:** Given \(A = \begin{bmatrix} 0 & 1 \\ -6 & -5 \end{bmatrix}\), \(B = \begin{bmatrix} 0 \\ 1 \end{bmatrix}\), \(C = \begin{bmatrix} 4 & 1 \end{bmatrix}\), \(D = 0\), find \(G(s)\) and its diagonal canonical form.

**Solution:**
- \((sI - A) = \begin{bmatrix} s & -1 \\ 6 & s+5 \end{bmatrix} \implies \det(sI-A) = s^2 + 5s + 6 = (s+2)(s+3)\).
- \((sI - A)^{-1} = \frac{1}{(s+2)(s+3)}\begin{bmatrix} s+5 & 1 \\ -6 & s \end{bmatrix}\).
- Transfer function:
  $$G(s) = \begin{bmatrix} 4 & 1 \end{bmatrix}\frac{1}{(s+2)(s+3)}\begin{bmatrix} 1 \\ s \end{bmatrix} = \mathbf{\frac{s+4}{(s+2)(s+3)}}$$
- Partial fractions: \(G(s) = \frac{2}{s+2} - \frac{1}{s+3}\).
- **Diagonal Canonical Form:**
  $$\dot{\mathbf{z}} = \begin{bmatrix} -2 & 0 \\ 0 & -3 \end{bmatrix}\mathbf{z} + \begin{bmatrix} 1 \\ 1 \end{bmatrix}u, \qquad y = \begin{bmatrix} 2 & -1 \end{bmatrix}\mathbf{z}$$

---

### Module 5: Discrete-Time State Models & State Transition Matrix (STM)

#### 5.1 Solution of Continuous-Time State Equation & STM
$$\mathbf{x}(t) = \Phi(t)\mathbf{x}(0) + \int_0^t \Phi(t-\tau)B\mathbf{u}(\tau)\,d\tau, \qquad \Phi(t) = e^{At}$$
Three methods to compute \(\Phi(t) = e^{At}\):
1. **Laplace Transform:** \(\Phi(t) = \mathcal{L}^{-1}\!\left[(sI - A)^{-1}\right]\)
2. **Canonical Transformation:** \(e^{At} = P\,e^{\Lambda t}\,P^{-1}\), where \(e^{\Lambda t} = \operatorname{diag}(e^{\lambda_1 t}, \dots, e^{\lambda_n t})\)
3. **Cayley-Hamilton Theorem:** Every square matrix satisfies its own characteristic equation, so \(e^{At} = \sum_{k=0}^{n-1} \alpha_k(t) A^k\), with \(\alpha_k(t)\) found by substituting eigenvalues \(\lambda_i\) into \(e^{\lambda_i t} = \sum \alpha_k \lambda_i^k\).

#### 5.2 Discretization (Zero-Order Hold) & Discrete-Time State Model
Sampling a continuous LTI plant at period \(T_s\) with a ZOH yields:
$$\mathbf{x}(k+1) = G\,\mathbf{x}(k) + H\,\mathbf{u}(k), \qquad \mathbf{y}(k) = C\,\mathbf{x}(k) + D\,\mathbf{u}(k)$$
$$G = e^{AT_s} = \Phi(T_s), \qquad H = \int_0^{T_s} e^{A\tau}\,B\,d\tau = A^{-1}(e^{AT_s} - I)B$$

#### Module 5 Worked Numerical — STM (Cayley-Hamilton) & ZOH Discretization
**Problem:** For \(A = \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix}\), \(B = \begin{bmatrix} 0 \\ 1 \end{bmatrix}\), compute \(\Phi(t) = e^{At}\) using Cayley-Hamilton theorem, and evaluate the discrete-time matrices \(G\) and \(H\) at sampling period \(T_s = 0.5\text{ s}\).

**Solution:**
- Characteristic equation: \(\det(\lambda I - A) = \lambda^2 + 3\lambda + 2 = 0 \implies \lambda_1 = -1, \lambda_2 = -2\).
- By Cayley-Hamilton: \(e^{At} = \alpha_0 I + \alpha_1 A\):
  $$e^{-t} = \alpha_0 - \alpha_1, \quad e^{-2t} = \alpha_0 - 2\alpha_1 \implies \alpha_1 = e^{-t} - e^{-2t}, \quad \alpha_0 = 2e^{-t} - e^{-2t}$$
- State Transition Matrix:
  $$\Phi(t) = \begin{bmatrix} 2e^{-t}-e^{-2t} & e^{-t}-e^{-2t} \\ -2e^{-t}+2e^{-2t} & -e^{-t}+2e^{-2t} \end{bmatrix}$$
- At \(T_s = 0.5\text{ s}\) (\(e^{-0.5} = 0.6065, e^{-1.0} = 0.3679\)):
  $$G = \Phi(0.5) = \mathbf{\begin{bmatrix} 0.8452 & 0.2387 \\ -0.4773 & 0.1292 \end{bmatrix}}$$
  $$H = \int_0^{0.5} \begin{bmatrix} e^{-\tau}-e^{-2\tau} \\ -e^{-\tau}+2e^{-2\tau} \end{bmatrix} d\tau = \begin{bmatrix} (1-e^{-0.5}) - \tfrac{1}{2}(1-e^{-1}) \\ e^{-0.5} - e^{-1} \end{bmatrix} = \mathbf{\begin{bmatrix} 0.0774 \\ 0.2387 \end{bmatrix}}$$
  *Quick check:* \(AH = [0.2387,\; -0.8708]^T = (G - I)B\). Exact!

---

### Practice Problems

1. Find the phase crossover frequency \(\omega_{pc}\) and Gain Margin (in dB) of \(G(s) = \frac{5}{s(s+1)(s+2)}\).
   *Ans: \(\omega_{pc} = \sqrt{2} = 1.414\text{ rad/s}\), \(\text{GM} = 1.2\;(1.58\text{ dB})\).*
2. A second-order system has \(\zeta = 0.5\) and \(\omega_n = 10\text{ rad/s}\). Find \(M_r\) and \(\omega_r\).
   *Ans: \(M_r = 1.155\;(1.25\text{ dB})\), \(\omega_r = 7.071\text{ rad/s}\).*
3. Find the maximum phase lead provided by \(G_c(s) = \frac{1+0.4s}{1+0.1s}\) and the frequency \(\omega_m\) at which it occurs.
   *Ans: \(\alpha = 0.25\), \(\phi_m = 36.87^\circ\), \(\omega_m = 5.0\text{ rad/s}\).*
4. Write the controllable canonical form for \(G(s) = \frac{2s + 5}{s^2 + 7s + 12}\).
   *Ans: \(A = \begin{bmatrix}0&1\\-12&-7\end{bmatrix}, B = \begin{bmatrix}0\\1\end{bmatrix}, C = [5\;\;2]\).*
5. Compute \(\Phi(t) = e^{At}\) for \(A = \begin{bmatrix} -1 & 0 \\ 0 & -4 \end{bmatrix}\).
   *Ans: \(\Phi(t) = \begin{bmatrix} e^{-t} & 0 \\ 0 & e^{-4t} \end{bmatrix}\).*
