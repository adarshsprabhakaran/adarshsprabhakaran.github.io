---
title: "EE 010 706 L06 — Special Electrical Machines"
linkTitle: "Special Electrical Machines"
weight: 110
description: "MGU B.Tech EE (2010 Scheme) · Semester 7 · EE 010 706 L06 — Special Electrical Machines (4 credits)."
tags: ["B.Tech EE", "Semester 7", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 706 L06`
- **Semester:** Semester 7
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** As per MGU 2010 scheme
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (p. 85)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

Lecture 2 hours and Tutorial 2 hours per week

Objective: To introduce special types of electric machines and their applications.

### Module I — (12 Hours)

Stepping Motors
Constructional features, principle of operation, modes of excitation, single phase stepping motors,
torque production in variable Reluctance (VR) stepping motor, Dynamic characteristics, Drive
systems and circuit for open loop control

### Module II — (12 Hours)

Switched Reluctance Motors
Constructional features, principle of operation. Torque equation, Power controllers,
Characteristics and control.

### Module III — (12 Hours)

Synchronous Reluctance Motors
Constructional features: axial and radial air gap Motors. Operating principle, reluctance torque –
Phasor diagram, motor characteristics.

### Module IV — (12 Hours)

Permanent Magnet Brushless DC Motors
Commutation in DC motors, Difference between mechanical and electronic commutators, Hall
sensors, Optical sensors, Multiphase Brushless motor, Square wave permanent magnet brushless
motor drives, Torque and emf equation, Torque-speed characteristics, Controllers

### Module V — (12 Hours)

Permanent Magnet Synchronous Motors
Principle of operation, EMF, power input and torque expressions, Phasor diagram, Power
controllers, Torque speed characteristics

## References

1. Kenjo T, Sugawara A, Stepping Motors and Their Microprocessor Control, Clarendon Press, Oxford,
1994.
2. Miller T J E, Switched Reluctance Motor and Their Control, Clarendon Press, Oxford, 1993.
3. Miller T J E, Brushless Permanent Magnet and Reluctance Motor Drives, Clarendon, Press, Oxford,
1989.
4. B K Bose, Modern Power Electronics & AC drives, Pearson, 2002.

## Notes & Resources

---

### Module I — Stepping Motors

#### 1. Construction, Types & Step Angle

A **stepping motor** converts discrete digital electrical pulses into precise incremental angular motion — ideal for **open-loop positioning** (CNC machines, 3D printers, robotics, printers). Three primary constructions:
1. **Variable Reluctance (VR):** Toothed soft-iron rotor (no magnet); stator carries \(m\) independent concentrated phases. Rotates strictly to minimize magnetic reluctance.
2. **Permanent Magnet (PM):** Smooth cylindrical magnetized rotor (ferrite/rare-earth) with alternating N–S poles; lower resolution (e.g., \(7.5^\circ\text{–}15^\circ\)), provides **detent torque** when unenergized.
3. **Hybrid Stepper:** Combines VR teeth + axial PM rotor magnet (two offset toothed end-caps, N and S); industry workhorse achieving fine **\(1.8^\circ\) (200 steps/rev)** resolution and high torque.

For a VR stepper with \(m\) phases, \(N_s\) stator poles, and \(N_r\) rotor teeth:
$$\beta = \frac{360^\circ}{m N_r} = \frac{|N_s - N_r|}{N_s N_r} \times 360^\circ, \qquad \text{Steps/rev} = \frac{360^\circ}{\beta}, \qquad N_{\text{rpm}} = \frac{60 f_{\text{pulse}}}{\text{Steps/rev}}$$

#### 2. Modes of Excitation & Single-Phase Stepping Motors
- **Full-step (1-phase ON / wave drive):** A \(\to\) B \(\to\) C \(\to\) A. Lowest power, lowest torque.
- **Full-step (2-phase ON):** AB \(\to\) BC \(\to\) CA. \(\sqrt{2}\times\) higher holding torque (for 2-phase PM/hybrid) and better damping.
- **Half-step:** A \(\to\) AB \(\to\) B \(\to\) BC \(\to\) ... Doubles resolution (\(\beta/2\)) and reduces low-speed resonance.
- **Microstepping:** Sinusoidal/cosine PWM currents split each full step into 8–256 micro-positions for silent, vibration-free motion.
- **Single-phase stepping motors:** Used in quartz watches (Lavet motor — asymmetric stepped air gap creates unidirectional detent + pulsed coil flips rotor \(180^\circ\) per pulse).

#### 3. Torque Production, Dynamic Characteristics & Open-Loop Drives

For a linear magnetic circuit, phase inductance varies roughly as \(L(\theta) = L_0 + L_1\cos(N_r\theta)\), giving electromagnetic torque:
$$T_e = \frac{1}{2} i^2 \frac{dL}{d\theta} = -\frac{1}{2} i^2 N_r L_1 \sin(N_r \theta)$$

- **Pull-in torque curve:** Max stepping frequency at which the motor can **start/stop without losing steps** from rest.
- **Pull-out (slewing) torque curve:** Max torque/speed envelope once already ramped up to synchronous stepping rate.
- **Resonance:** Mechanical overshoot at natural frequency causes mid-band torque dips.
- **Open-loop drive circuits:** Unipolar L/R, **Forcing-resistance R–L** (lowers \(\tau = L/R_{\text{tot}}\) to speed up current rise at high step rates), **bi-level dual-voltage**, and modern **chopper (constant-current PWM) drives** with flyback/Zener freewheeling diodes.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10.5" fill="currentColor">
    <!-- Left: 6/4 VR Stepper Cross-Section -->
    <text x="195" y="22" text-anchor="middle" font-weight="700" font-size="12.5">3-Phase 6/4 VR Stepper Cross-Section (β = 30°)</text>
    <!-- Stator outer ring -->
    <circle cx="195" cy="142" r="95" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="2"/>
    <circle cx="195" cy="142" r="76" fill="rgba(15,23,42,0.02)" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
    <!-- 6 Stator poles (A top/bot, B ±60, C ±120) -->
    <!-- A poles -->
    <rect x="181" y="64" width="28" height="24" rx="2" fill="rgba(239,68,68,0.32)" stroke="#ef4444" stroke-width="1.6"/>
    <text x="195" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">A</text>
    <rect x="181" y="196" width="28" height="24" rx="2" fill="rgba(239,68,68,0.32)" stroke="#ef4444" stroke-width="1.6"/>
    <text x="195" y="212" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">A'</text>
    <!-- B poles (120 deg) -->
    <rect x="242" y="100" width="26" height="22" rx="2" fill="rgba(59,130,246,0.32)" stroke="#3b82f6" stroke-width="1.6" transform="rotate(60 255 111)"/>
    <text x="272" y="108" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">B</text>
    <rect x="122" y="162" width="26" height="22" rx="2" fill="rgba(59,130,246,0.32)" stroke="#3b82f6" stroke-width="1.6" transform="rotate(60 135 173)"/>
    <text x="118" y="182" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">B'</text>
    <!-- C poles -->
    <rect x="242" y="162" width="26" height="22" rx="2" fill="rgba(16,185,129,0.32)" stroke="#10b981" stroke-width="1.6" transform="rotate(-60 255 173)"/>
    <text x="272" y="182" text-anchor="middle" font-size="9.5" font-weight="700" fill="#10b981">C</text>
    <rect x="122" y="100" width="26" height="22" rx="2" fill="rgba(16,185,129,0.32)" stroke="#10b981" stroke-width="1.6" transform="rotate(-60 135 111)"/>
    <text x="118" y="108" text-anchor="middle" font-size="9.5" font-weight="700" fill="#10b981">C'</text>
    <!-- 4-tooth Rotor (aligned with A-A') -->
    <path d="M185,95 L205,95 L205,132 L242,132 L242,152 L205,152 L205,189 L185,189 L185,152 L148,152 L148,132 L185,132 Z" fill="rgba(245,158,11,0.3)" stroke="#f59e0b" stroke-width="2"/>
    <circle cx="195" cy="142" r="10" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="1.2"/>
    <text x="195" y="255" text-anchor="middle" font-size="9.5" opacity="0.85">Energizing A→B→C rotates rotor in 30° CCW steps</text>
    <!-- Divider -->
    <line x1="395" y1="20" x2="395" y2="255" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: Static Torque & Pull-in/Pull-out curves -->
    <text x="605" y="22" text-anchor="middle" font-weight="700" font-size="12.5">Static Torque Curves &amp; Pull-In / Pull-Out Limits</text>
    <!-- Axes -->
    <line x1="435" y1="205" x2="778" y2="205" stroke="currentColor" stroke-width="1.6"/>
    <line x1="435" y1="205" x2="435" y2="48" stroke="currentColor" stroke-width="1.6"/>
    <text x="778" y="222" text-anchor="end" font-size="9.5" font-weight="600">Stepping Rate (pulses/s)</text>
    <text x="428" y="54" text-anchor="end" font-size="9.5" font-weight="600">T</text>
    <!-- Pull-out (slewing) curve -->
    <path d="M435,68 Q560,72 645,112 Q710,148 758,200" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="2.5"/>
    <text x="665" y="96" fill="#3b82f6" font-weight="700" font-size="10">Pull-Out (Slewing)</text>
    <!-- Pull-in (start-stop) curve -->
    <path d="M435,88 Q505,110 545,152 Q575,180 595,204" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="2.5"/>
    <text x="495" y="168" text-anchor="middle" fill="#10b981" font-weight="700" font-size="10">Pull-In</text>
    <text x="495" y="182" text-anchor="middle" fill="#10b981" font-size="8.5">(Start/Stop)</text>
    <text x="635" y="165" text-anchor="middle" font-size="9" opacity="0.85">Slew range</text>
    <text x="635" y="178" text-anchor="middle" font-size="9" opacity="0.85">(must ramp f)</text>
    <!-- Resonance dip marker -->
    <text x="538" y="64" text-anchor="middle" font-size="9" fill="#ef4444" font-weight="600">↓ Mid-band resonance</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 6.1: Three-phase 6/4 Variable Reluctance stepper motor cross-section and dynamic pull-in / pull-out torque–speed envelope.</figcaption></figure>

#### Worked Example 1.1 — VR Stepper Step Angle, Torque & L/R Drive Constant
**Problem:** (a) A 4-phase 8/6 VR stepper motor has phase inductance \(L(\theta) = 15 + 10\cos(6\theta)\text{ mH}\). Find its step angle \(\beta\), steps/rev, shaft speed at \(f = 480\text{ pulses/s}\), and peak static torque at \(i = 2.0\text{ A}\). (b) A winding has \(L = 12\text{ mH}\) and \(R = 4\,\Omega\). Compare the electrical time constant with and without a \(16\,\Omega\) series forcing resistor.

**Solution:**
- **(a) VR stepper metrics:**
  $$\beta = \frac{360^\circ}{4 \times 6} = \mathbf{15.0^\circ}, \qquad \text{SPR} = \frac{360}{15} = \mathbf{24\text{ steps/rev}}$$
  $$N_{\text{rpm}} = \frac{60 \times 480}{24} = \mathbf{1200\text{ rpm}}$$
  $$T_e(\theta) = \frac{1}{2}i^2 \frac{dL}{d\theta} \implies |T_{\max}| = \frac{1}{2}(2.0)^2 (10\times 10^{-3} \times 6) = \mathbf{0.120\text{ N}\cdot\text{m}}$$
- **(b) L/R time constant improvement:**
  $$\tau_1 = \frac{12\times 10^{-3}}{4} = \mathbf{3.0\text{ ms}}, \qquad \tau_2 = \frac{12\times 10^{-3}}{4 + 16} = \mathbf{0.6\text{ ms}} \quad (5\times\text{ faster rise!})$$

---

### Module II — Switched Reluctance Motors (SRM)

#### 1. Construction, Principle & Co-Energy Torque Equation

An **SRM** is a doubly-salient, singly-excited machine with concentrated phase coils on stator poles and a simple laminated steel rotor (**no magnets, no rotor windings, no brushes** — extreme robustness, low cost, very high-speed capability). Common geometries: **6/4 (3-phase)**, **8/6 (4-phase)**, **12/8**.

Inductance varies from unaligned minimum \(L_u\) to aligned maximum \(L_a\). In general (including magnetic saturation), instantaneous torque is the rate of change of **co-energy** \(W'(i, \theta) = \int_0^i \psi(i, \theta)\,di\):

$$T_e(i, \theta) = \left.\frac{\partial W'(i, \theta)}{\partial \theta}\right|_{i=\text{const}} \xrightarrow{\text{linear}} \frac{1}{2} i^2 \frac{dL(\theta)}{d\theta}$$

- **Motoring:** Excite phase during **rising \(dL/d\theta > 0\)** (positive torque).
- **Generating / Braking:** Excite phase during **falling \(dL/d\theta < 0\)** (negative torque).
- **Note:** Torque depends on \(i^2\), so **unipolar currents** suffice! (Major inverter simplification.)

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10.5" fill="currentColor">
    <!-- Left: 8/6 SRM Geometry -->
    <text x="175" y="22" text-anchor="middle" font-weight="700" font-size="12.5">8/6 SRM Geometry (4-Phase)</text>
    <circle cx="175" cy="142" r="92" fill="rgba(148,163,184,0.14)" stroke="currentColor" stroke-width="2"/>
    <circle cx="175" cy="142" r="76" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3"/>
    <!-- 8 Stator teeth simplified radially -->
    <rect x="163" y="66" width="24" height="22" fill="rgba(239,68,68,0.35)" stroke="#ef4444" stroke-width="1.4"/>
    <rect x="163" y="196" width="24" height="22" fill="rgba(239,68,68,0.35)" stroke="#ef4444" stroke-width="1.4"/>
    <rect x="99" y="130" width="22" height="24" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.4"/>
    <rect x="229" y="130" width="22" height="24" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" stroke-width="1.4"/>
    <text x="175" y="101" text-anchor="middle" font-size="8.5" fill="#ef4444" font-weight="700">A</text>
    <text x="175" y="189" text-anchor="middle" font-size="8.5" fill="#ef4444" font-weight="700">A'</text>
    <!-- 6-tooth Rotor -->
    <circle cx="175" cy="142" r="34" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.8"/>
    <rect x="167" y="96" width="16" height="92" rx="2" fill="rgba(245,158,11,0.25)" stroke="#f59e0b" stroke-width="1.4"/>
    <rect x="167" y="96" width="16" height="92" rx="2" fill="rgba(245,158,11,0.25)" stroke="#f59e0b" stroke-width="1.4" transform="rotate(60 175 142)"/>
    <rect x="167" y="96" width="16" height="92" rx="2" fill="rgba(245,158,11,0.25)" stroke="#f59e0b" stroke-width="1.4" transform="rotate(120 175 142)"/>
    <circle cx="175" cy="142" r="9" fill="currentColor" fill-opacity="0.25"/>
    <text x="175" y="253" text-anchor="middle" font-size="9.5" opacity="0.85">8 stator / 6 rotor poles · β = 15° stroke</text>
    <!-- Divider -->
    <line x1="340" y1="20" x2="340" y2="255" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: Idealized L(theta) & i(theta) waveforms -->
    <text x="580" y="22" text-anchor="middle" font-weight="700" font-size="12.5">SRM Inductance L(θ) &amp; Phase Current Pulses</text>
    <line x1="378" y1="210" x2="782" y2="210" stroke="currentColor" stroke-width="1.6"/>
    <line x1="378" y1="210" x2="378" y2="48" stroke="currentColor" stroke-width="1.6"/>
    <text x="786" y="214" font-size="10" font-weight="600">θ</text>
    <!-- L(theta) trapezoid -->
    <polyline points="388,180 445,180 545,76 600,76 700,180 760,180" fill="none" stroke="#3b82f6" stroke-width="2.6"/>
    <text x="398" y="172" font-size="9" fill="#3b82f6" font-weight="700">Lu</text>
    <text x="572" y="68" text-anchor="middle" font-size="9" fill="#3b82f6" font-weight="700">La (Aligned)</text>
    <!-- Motoring current pulse (rising L) -->
    <path d="M432,210 L446,120 L535,120 L555,210 Z" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="2"/>
    <text x="492" y="150" text-anchor="middle" font-size="9.5" fill="#10b981" font-weight="700">Motoring</text>
    <text x="492" y="164" text-anchor="middle" font-size="8.5" fill="#10b981">(dL/dθ &gt; 0)</text>
    <!-- Generating current pulse (falling L) -->
    <path d="M598,210 L612,135 L688,135 L706,210 Z" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,3"/>
    <text x="650" y="160" text-anchor="middle" font-size="9.5" fill="#ef4444" font-weight="700">Generating</text>
    <text x="650" y="174" text-anchor="middle" font-size="8.5" fill="#ef4444">(dL/dθ &lt; 0)</text>
    <text x="580" y="236" text-anchor="middle" font-size="9.5" opacity="0.85">Turn-on angle θon advanced slightly before L rises so current reaches flat-top</text>
    <text x="580" y="252" text-anchor="middle" font-size="9.5" opacity="0.8">Turn-off θoff before La avoids negative braking torque tail</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 6.2: 8/6 Switched Reluctance Motor cross-section and idealized inductance profile with motoring and generating current windows.</figcaption></figure>

#### 2. Power Controllers & Torque–Speed Control Modes

Standard converter: **Asymmetric Half-Bridge Converter** (2 switches + 2 diodes per phase — complete phase independence and shoot-through immunity!):
1. **Magnetization** (both switches ON): \(+V_{\text{DC}}\) applied.
2. **Freewheeling** (1 switch ON, 1 diode ON): \(0\text{ V}\) (soft chopping reduces ripple/noise).
3. **Demagnetization** (both switches OFF, both diodes ON): \(-V_{\text{DC}}\) forces current rapidly to zero, returning stored energy to DC bus.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10.5" fill="currentColor">
    <!-- Left: Asymmetric Half-Bridge Phase Leg -->
    <text x="195" y="22" text-anchor="middle" font-weight="700" font-size="12.5">SRM Asymmetric Half-Bridge (1 Phase Leg)</text>
    <!-- DC Rails -->
    <line x1="75" y1="54" x2="315" y2="54" stroke="#ef4444" stroke-width="2.4"/>
    <text x="65" y="58" text-anchor="end" font-weight="700" fill="#ef4444">+Vdc</text>
    <line x1="75" y1="210" x2="315" y2="210" stroke="#3b82f6" stroke-width="2.4"/>
    <text x="65" y="214" text-anchor="end" font-weight="700" fill="#3b82f6">0 V</text>
    <!-- Left leg: Q1 top, D2 bottom -->
    <line x1="125" y1="54" x2="125" y2="80" stroke="currentColor" stroke-width="1.6"/>
    <rect x="103" y="80" width="44" height="32" rx="4" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/>
    <text x="125" y="100" text-anchor="middle" font-weight="700" fill="#10b981">Q1</text>
    <line x1="125" y1="112" x2="125" y2="152" stroke="currentColor" stroke-width="1.6"/>
    <rect x="103" y="152" width="44" height="30" rx="4" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.5"/>
    <text x="125" y="171" text-anchor="middle" font-weight="700" fill="#8b5cf6">D2 ↑</text>
    <line x1="125" y1="182" x2="125" y2="210" stroke="currentColor" stroke-width="1.6"/>
    <!-- Right leg: D1 top, Q2 bottom -->
    <line x1="265" y1="54" x2="265" y2="80" stroke="currentColor" stroke-width="1.6"/>
    <rect x="243" y="80" width="44" height="30" rx="4" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.5"/>
    <text x="265" y="99" text-anchor="middle" font-weight="700" fill="#8b5cf6">D1 ↑</text>
    <line x1="265" y1="110" x2="265" y2="152" stroke="currentColor" stroke-width="1.6"/>
    <rect x="243" y="152" width="44" height="32" rx="4" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/>
    <text x="265" y="172" text-anchor="middle" font-weight="700" fill="#10b981">Q2</text>
    <line x1="265" y1="184" x2="265" y2="210" stroke="currentColor" stroke-width="1.6"/>
    <!-- Phase winding across middle -->
    <line x1="125" y1="132" x2="160" y2="132" stroke="currentColor" stroke-width="1.8"/>
    <path d="M160,132 C166,116 178,116 184,132 C190,116 202,116 208,132 C214,116 226,116 232,132" fill="none" stroke="#f59e0b" stroke-width="2.6"/>
    <line x1="232" y1="132" x2="265" y2="132" stroke="currentColor" stroke-width="1.8"/>
    <text x="195" y="154" text-anchor="middle" font-size="9.5" fill="#f59e0b" font-weight="700">Phase Winding</text>
    <text x="195" y="234" text-anchor="middle" font-size="9.5" opacity="0.85">ON/ON: +Vdc | ON/OFF: 0V | OFF/OFF: −Vdc</text>
    <!-- Divider -->
    <line x1="395" y1="20" x2="395" y2="240" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: SRM Torque-Speed Envelope -->
    <text x="605" y="22" text-anchor="middle" font-weight="700" font-size="12.5">SRM Torque–Speed Characteristic Regions</text>
    <line x1="435" y1="208" x2="778" y2="208" stroke="currentColor" stroke-width="1.6"/>
    <line x1="435" y1="208" x2="435" y2="48" stroke="currentColor" stroke-width="1.6"/>
    <text x="778" y="224" text-anchor="end" font-size="9.5" font-weight="600">Speed ω</text>
    <text x="428" y="54" text-anchor="end" font-size="9.5" font-weight="600">T</text>
    <!-- 3 regions -->
    <path d="M435,76 L545,76 Q615,100 665,138 Q715,176 765,194" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="2.6"/>
    <line x1="545" y1="76" x2="545" y2="208" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="3,3"/>
    <line x1="665" y1="138" x2="665" y2="208" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="3,3"/>
    <text x="490" y="138" text-anchor="middle" font-size="9" fill="#10b981" font-weight="700">Constant T</text>
    <text x="490" y="152" text-anchor="middle" font-size="8.5">(PWM Chop)</text>
    <text x="605" y="152" text-anchor="middle" font-size="9" fill="#f59e0b" font-weight="700">Const. Power</text>
    <text x="605" y="166" text-anchor="middle" font-size="8.5">(Single-Pulse)</text>
    <text x="718" y="162" text-anchor="middle" font-size="9" fill="#ef4444" font-weight="700">T ∝ 1/ω²</text>
    <text x="545" y="222" text-anchor="middle" font-size="9">ωb</text>
    <text x="665" y="222" text-anchor="middle" font-size="9">ωmax,P</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 6.3: SRM asymmetric half-bridge converter phase leg and three-region torque–speed operating envelope.</figcaption></figure>

#### Worked Example 2.1 — 8/6 SRM Co-Energy Loop, Average Torque & Output Power
**Problem:** An 8/6 SRM (4 phases, step angle \(15^\circ\)) has linear inductances \(L_a = 120\text{ mH}\) and \(L_u = 15\text{ mH}\). At \(1500\text{ rpm}\), each stroke maintains a flat-top current \(I = 8.0\text{ A}\). Calculate: (a) co-energy converted per stroke \(\Delta W'\), (b) average torque \(T_{\text{avg}}\), (c) stroke frequency \(f_{\text{stroke}}\), and (d) average mechanical power.

**Solution:**
$$\Delta W' = \frac{1}{2}(L_a - L_u)I^2 = \frac{1}{2}(0.120 - 0.015)(8^2) = \mathbf{3.360\text{ J/stroke}}$$
$$T_{\text{avg}} = \frac{\Delta W'}{\beta_{\text{rad}}} = \frac{3.360}{15 \times \pi/180} = \mathbf{12.834\text{ N}\cdot\text{m}}$$
$$f_{\text{stroke}} = \frac{m N_r N_{\text{rpm}}}{60} = \frac{4 \times 6 \times 1500}{60} = \mathbf{600\text{ strokes/s}}$$
$$P_{\text{avg}} = \Delta W' \times f_{\text{stroke}} = 3.360 \times 600 = \mathbf{2.016\text{ kW}}$$

---

### Module III — Synchronous Reluctance Motors (SynRM)

- **Construction:** Standard 3-phase distributed sinusoidal stator winding paired with a **magnet-free, cage-free anisotropic rotor** designed to maximize the **saliency ratio** \(\xi = X_d / X_q = L_d / L_q\):
  - *Salient-pole (radial air-gap)*: Low \(\xi \approx 2.5\text{–}3\).
  - *Flux-barrier transverse-laminated*: Modern high-efficiency SynRM (\(\xi \approx 6\text{–}10\)).
  - *Axially laminated anisotropic (ALA)*: Stacked alternating steel/insulation sheets (\(\xi\) up to 10–15).
- **Operating principle & equations** (neglecting \(R_s\); \(E_f = 0\)):
  $$V_d = V\sin\delta = I_q X_q \implies I_q = \frac{V\sin\delta}{X_q}, \qquad V_q = V\cos\delta = I_d X_d \implies I_d = \frac{V\cos\delta}{X_d}$$
  $$P_{\text{rel}} = 3 \frac{V^2}{2}\left(\frac{1}{X_q} - \frac{1}{X_d}\right)\sin 2\delta = \frac{3 V^2 (X_d - X_q)}{2 X_d X_q}\sin 2\delta, \qquad T_{\text{rel}} = \frac{P_{\text{rel}}}{\omega_s}$$
  Maximum torque occurs at \(\delta = 45^\circ\). Maximum theoretical power factor depends solely on saliency ratio:
  $$\text{PF}_{\max} = \frac{X_d - X_q}{X_d + X_q} = \frac{\xi - 1}{\xi + 1}$$
  *(Requires high \(\xi\) for competitive power factor — e.g., \(\xi = 2 \implies \text{PF}_{\max} = 0.33\); \(\xi = 9 \implies \text{PF}_{\max} = 0.80\).)*

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 255" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10.5" fill="currentColor">
    <!-- Left: SynRM Rotor Topologies -->
    <text x="200" y="22" text-anchor="middle" font-weight="700" font-size="12.5">SynRM Anisotropic Rotor Topologies</text>
    <!-- Transverse flux-barrier rotor -->
    <circle cx="115" cy="132" r="64" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2"/>
    <path d="M68,108 Q115,122 162,108" fill="none" stroke="currentColor" stroke-width="4" opacity="0.65"/>
    <path d="M60,132 Q115,146 170,132" fill="none" stroke="currentColor" stroke-width="4" opacity="0.65"/>
    <path d="M68,156 Q115,170 162,156" fill="none" stroke="currentColor" stroke-width="4" opacity="0.65"/>
    <text x="115" y="218" text-anchor="middle" font-size="9.5" font-weight="600">Flux-Barrier (ξ ≈ 6–10)</text>
    <!-- Axial laminated ALA rotor -->
    <circle cx="290" cy="132" r="64" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/>
    <line x1="252" y1="90" x2="252" y2="174" stroke="#10b981" stroke-width="3"/>
    <line x1="268" y1="78" x2="268" y2="186" stroke="#10b981" stroke-width="3"/>
    <line x1="284" y1="72" x2="284" y2="192" stroke="#10b981" stroke-width="3"/>
    <line x1="300" y1="72" x2="300" y2="192" stroke="#10b981" stroke-width="3"/>
    <line x1="316" y1="78" x2="316" y2="186" stroke="#10b981" stroke-width="3"/>
    <line x1="332" y1="90" x2="332" y2="174" stroke="#10b981" stroke-width="3"/>
    <text x="290" y="218" text-anchor="middle" font-size="9.5" font-weight="600">Axially Laminated (ALA)</text>
    <text x="200" y="239" text-anchor="middle" font-size="9.5" opacity="0.8">d-axis: high iron (Ld) · q-axis: air barriers (Lq)</text>
    <!-- Divider -->
    <line x1="400" y1="20" x2="400" y2="245" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: SynRM d-q Phasor Diagram -->
    <text x="610" y="22" text-anchor="middle" font-weight="700" font-size="12.5">SynRM Steady-State d–q Phasor Diagram (Rs = 0)</text>
    <!-- Axes: d-axis horizontal right, q-axis vertical up -->
    <line x1="460" y1="196" x2="755" y2="196" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <line x1="460" y1="196" x2="460" y2="48" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/>
    <text x="762" y="200" font-weight="700">d</text>
    <text x="454" y="46" text-anchor="end" font-weight="700">q</text>
    <!-- Id along d, Iq along q -->
    <line x1="460" y1="196" x2="555" y2="196" stroke="#3b82f6" stroke-width="2.4"/>
    <text x="508" y="214" text-anchor="middle" fill="#3b82f6" font-weight="700">Id</text>
    <line x1="555" y1="196" x2="555" y2="112" stroke="#10b981" stroke-width="2.4"/>
    <text x="570" y="158" fill="#10b981" font-weight="700">Iq</text>
    <!-- Total I -->
    <line x1="460" y1="196" x2="555" y2="112" stroke="#8b5cf6" stroke-width="2.4"/>
    <text x="500" y="148" fill="#8b5cf6" font-weight="700">I</text>
    <!-- V = jIdXd + jIqXq -->
    <line x1="460" y1="196" x2="660" y2="62" stroke="#ef4444" stroke-width="2.8"/>
    <text x="595" y="92" fill="#ef4444" font-weight="700" font-size="11.5">V</text>
    <!-- jIdXd vertical up from (660,196) to (660,62) -->
    <line x1="460" y1="196" x2="660" y2="196" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="3,2"/>
    <line x1="660" y1="196" x2="660" y2="62" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5,3"/>
    <text x="668" y="135" fill="#f59e0b" font-weight="600" font-size="9.5">j·Id·Xd</text>
    <text x="590" y="188" fill="#f59e0b" font-size="9.5">−j·Iq·Xq</text>
    <text x="610" y="238" text-anchor="middle" font-size="9.5" opacity="0.85">PFmax = (Xd − Xq)/(Xd + Xq) · Always lagging</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 6.4: Synchronous Reluctance Motor (SynRM) flux-barrier / ALA rotor topologies and lossless d–q phasor diagram.</figcaption></figure>

#### Worked Example 3.1 — SynRM Steady-State Phasor, Torque & Power Factor
**Problem:** A 3-phase, 400 V (L–L), 50 Hz, 4-pole star-connected SynRM has \(X_d = 12\,\Omega/\text{ph}\) and \(X_q = 3\,\Omega/\text{ph}\) (\(R_s \approx 0\)). At load angle \(\delta = 25^\circ\), find \(I_d, I_q, I, P, T_e, \text{PF}\), and \(\text{PF}_{\max}\).

**Solution:**
- Phase voltage \(V = 400/\sqrt{3} = 230.94\text{ V}\), synchronous speed \(\omega_s = 2\pi(1500/60) = 157.08\text{ rad/s}\).
  $$I_d = \frac{230.94\cos 25^\circ}{12} = \mathbf{17.44\text{ A}}, \qquad I_q = \frac{230.94\sin 25^\circ}{3} = \mathbf{32.53\text{ A}}$$
  $$I = \sqrt{17.44^2 + 32.53^2} = \mathbf{36.91\text{ A}}$$
  $$P = 3\frac{(230.94)^2(12 - 3)}{2(12)(3)}\sin 50^\circ = \mathbf{15.321\text{ kW}}, \qquad T_e = \frac{15{,}321}{157.08} = \mathbf{97.54\text{ N}\cdot\text{m}}$$
  $$\text{PF} = \frac{15{,}321}{3(230.94)(36.91)} = \mathbf{0.5991\text{ lagging}}, \qquad \text{PF}_{\max} = \frac{12 - 3}{12 + 3} = \mathbf{0.6000}$$

---

### Module IV — Permanent Magnet Brushless DC (BLDC) Motors

#### 1. Mechanical vs Electronic Commutation & Position Sensors

A **PM BLDC motor** is an "inside-out" DC motor: permanent magnets sit on the **rotor**, while the 3-phase winding sits on the **stator**, eliminating brushes and commutator entirely. An electronic 3-phase inverter switches current based on rotor position from **three Hall-effect sensors** (spaced \(120^\circ\) elec apart, giving 6 distinct states every \(60^\circ\) elec) or **optical encoders / resolvers**.

| Feature | Brushed DC Motor | PM BLDC Motor |
| :--- | :--- | :--- |
| **Commutator** | Mechanical (brushes + segments) | Electronic (6-step 3-ph inverter + Hall sensors) |
| **Heat dissipation** | Poor (losses trapped in rotor) | Excellent (stator windings on outer frame) |
| **Maintenance & speed** | Brush wear, arcing, limited rpm | Brushless, silent, high speed, long life |
| **Torque/weight & efficiency** | Moderate | Very high (NdFeB rare-earth magnets) |

#### 2. Trapezoidal Back-EMF, Torque Equation & Controllers

With \(120^\circ\) flat-top **trapezoidal back-EMF**, two phases conduct simultaneously at any instant in 6-step commutation:
$$E_p = 2 N_c B l r \omega_m = K_e \omega_m, \qquad P_{\text{em}} = 2 E_p I_d = T_e \omega_m \implies T_e = 2 K_e I_d = K_t I_d$$
*(Ideally, \(T_e\) is ripple-free because \(2E_p\) stays flat while \(I_d\) flows for each \(60^\circ\) sector!)*

**Required DC-link voltage:** \(V_{\text{DC}} = 2 E_p + 2 R_{\text{ph}} I_d + 2 V_{\text{sw}}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 275" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="currentColor">
    <text x="410" y="22" text-anchor="middle" font-weight="700" font-size="13">PM BLDC Motor — 120° Trapezoidal Back-EMF, Phase Current &amp; Hall Signals</text>
    <!-- 6-sector grid: x from 110 to 770 (width 660 => 110 px per 60 deg) -->
    <line x1="110" y1="40" x2="110" y2="238" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
    <line x1="220" y1="40" x2="220" y2="238" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
    <line x1="330" y1="40" x2="330" y2="238" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
    <line x1="440" y1="40" x2="440" y2="238" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
    <line x1="550" y1="40" x2="550" y2="238" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
    <line x1="660" y1="40" x2="660" y2="238" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
    <line x1="770" y1="40" x2="770" y2="238" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
    <!-- Row 1: ea trapezoidal -->
    <text x="98" y="80" text-anchor="end" font-weight="700" fill="#ef4444">ea (EMF)</text>
    <line x1="110" y1="76" x2="770" y2="76" stroke="currentColor" stroke-opacity="0.35"/>
    <polyline points="110,76 165,48 385,48 495,104 715,104 770,76" fill="none" stroke="#ef4444" stroke-width="2.5"/>
    <!-- Row 2: ia quasi-square 120 deg -->
    <text x="98" y="142" text-anchor="end" font-weight="700" fill="#3b82f6">ia (Current)</text>
    <line x1="110" y1="138" x2="770" y2="138" stroke="currentColor" stroke-opacity="0.35"/>
    <polyline points="110,138 165,138 165,112 385,112 385,138 495,138 495,164 715,164 715,138 770,138" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="2.4"/>
    <!-- Row 3: Hall H1 -->
    <text x="98" y="192" text-anchor="end" font-weight="700" fill="#10b981">Hall H1</text>
    <polyline points="110,200 110,176 440,176 440,200 770,200" fill="none" stroke="#10b981" stroke-width="2.2"/>
    <!-- Row 4: Electromagnetic Torque Te -->
    <text x="98" y="232" text-anchor="end" font-weight="700" fill="#f59e0b">Te (Total)</text>
    <line x1="110" y1="224" x2="770" y2="224" stroke="#f59e0b" stroke-width="2.8"/>
    <text x="440" y="218" text-anchor="middle" font-size="9" fill="#f59e0b" font-weight="700">Constant ripple-free torque: Te = 2·Ke·Id</text>
    <!-- X-axis angle labels -->
    <text x="110" y="256" text-anchor="middle">0°</text>
    <text x="220" y="256" text-anchor="middle">60°</text>
    <text x="330" y="256" text-anchor="middle">120°</text>
    <text x="440" y="256" text-anchor="middle">180°</text>
    <text x="550" y="256" text-anchor="middle">240°</text>
    <text x="660" y="256" text-anchor="middle">300°</text>
    <text x="770" y="256" text-anchor="middle">360° elec</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 6.5: BLDC phase-A trapezoidal back-EMF, synchronized 120° quasi-square current, Hall sensor H1 output, and flat total torque.</figcaption></figure>

#### Worked Example 4.1 — BLDC Back-EMF, Torque & Required DC-Link Voltage
**Problem:** A 4-pole PM BLDC motor has \(N_c = 120\) turns/phase, flux density \(B = 0.6\text{ T}\), active length \(l = 0.12\text{ m}\), rotor radius \(r = 0.05\text{ m}\), and phase resistance \(R_{\text{ph}} = 0.8\,\Omega\). At \(\omega_m = 200\text{ rad/s}\) and \(I_d = 10\text{ A}\) (neglecting device voltage drops), compute \(K_e\), \(E_p\), \(T_e\), \(P_{\text{em}}\), and required \(V_{\text{DC}}\).

**Solution:**
$$K_e = 2 N_c B l r = 2(120)(0.6)(0.12)(0.05) = \mathbf{0.8640\text{ V/(rad/s) per phase}}$$
$$E_p = K_e \omega_m = 0.8640 \times 200 = \mathbf{172.80\text{ V}}$$
$$P_{\text{em}} = 2 E_p I_d = 2(172.80)(10) = \mathbf{3.456\text{ kW}}, \qquad T_e = 2 K_e I_d = \mathbf{17.28\text{ N}\cdot\text{m}}$$
$$V_{\text{DC}} = 2 E_p + 2 R_{\text{ph}} I_d = 345.60 + 2(0.8)(10) = \mathbf{361.60\text{ V}}$$

---

### Module V — Permanent Magnet Synchronous Motors (PMSM)

#### 1. Surface (SPMSM) vs Interior (IPMSM) Construction & Equations

A **PMSM** has a **sinusoidal back-EMF** and is driven by **sinusoidal 3-phase currents** using **Field-Oriented Control (FOC / Vector Control)** for ultra-smooth, low-ripple servo/EV performance.
- **Surface-mounted PMSM (SPMSM):** Magnets glued on rotor surface; magnet permeability \(\mu_r \approx 1\) gives \(L_d \approx L_q\) (non-salient; **no reluctance torque**).
- **Interior PMSM (IPMSM):** Magnets buried inside rotor laminations; steel fills q-axis while magnets interrupt d-axis, giving **inverse saliency \(L_q > L_d\)**! Provides both **magnet alignment torque + reluctance torque**, plus superior **flux-weakening** capability for wide constant-power EV speed ranges!

$$V_d = -X_q I_q, \qquad V_q = E_f + X_d I_d \qquad (R_s \approx 0)$$
$$P_{\text{em}} = 3\Bigl[\underbrace{E_f I_q}_{\text{Magnet}} + \underbrace{(X_d - X_q) I_d I_q}_{\text{Reluctance}}\Bigr] = 3\left[\frac{V E_f}{X_d}\sin\delta + \frac{V^2}{2}\left(\frac{1}{X_q} - \frac{1}{X_d}\right)\sin 2\delta\right]$$
*(In an IPMSM where \(X_q > X_d\), injecting negative \(I_d < 0\) produces **positive** reluctance torque \((X_d - X_q)I_d I_q > 0\) and simultaneously weakens the air-gap flux to extend speed above base speed \(\omega_b\)!)*

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="10.5" fill="currentColor">
    <!-- Left: SPMSM vs IPMSM Cross-sections -->
    <text x="200" y="22" text-anchor="middle" font-weight="700" font-size="12.5">SPMSM (Ld ≈ Lq) vs IPMSM (Lq &gt; Ld)</text>
    <!-- SPMSM -->
    <circle cx="110" cy="130" r="60" fill="rgba(148,163,184,0.22)" stroke="currentColor" stroke-width="1.6"/>
    <path d="M74,82 A60,60 0 0 1 146,82" fill="none" stroke="#ef4444" stroke-width="10"/>
    <path d="M74,178 A60,60 0 0 0 146,178" fill="none" stroke="#3b82f6" stroke-width="10"/>
    <text x="110" y="133" text-anchor="middle" font-size="9.5" font-weight="700">SPMSM</text>
    <text x="110" y="212" text-anchor="middle" font-size="9.5" opacity="0.85">Surface PM (Ld = Lq)</text>
    <!-- IPMSM -->
    <circle cx="290" cy="130" r="60" fill="rgba(148,163,184,0.22)" stroke="currentColor" stroke-width="1.6"/>
    <!-- Buried V-shaped magnets -->
    <rect x="262" y="88" width="24" height="8" fill="#ef4444" transform="rotate(-22 274 92)"/>
    <rect x="294" y="88" width="24" height="8" fill="#ef4444" transform="rotate(22 306 92)"/>
    <rect x="262" y="164" width="24" height="8" fill="#3b82f6" transform="rotate(22 274 168)"/>
    <rect x="294" y="164" width="24" height="8" fill="#3b82f6" transform="rotate(-22 306 168)"/>
    <text x="290" y="133" text-anchor="middle" font-size="9.5" font-weight="700">IPMSM</text>
    <text x="290" y="212" text-anchor="middle" font-size="9.5" opacity="0.85">Buried V-PM (Lq &gt; Ld)</text>
    <text x="200" y="238" text-anchor="middle" font-size="9.5" opacity="0.8">Red = N-pole · Blue = S-pole</text>
    <!-- Divider -->
    <line x1="395" y1="20" x2="395" y2="250" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <!-- Right: Torque-Speed Characteristic -->
    <text x="605" y="22" text-anchor="middle" font-weight="700" font-size="12.5">PMSM Torque–Speed &amp; Power Envelope (FOC)</text>
    <line x1="435" y1="208" x2="778" y2="208" stroke="currentColor" stroke-width="1.6"/>
    <line x1="435" y1="208" x2="435" y2="48" stroke="currentColor" stroke-width="1.6"/>
    <text x="778" y="224" text-anchor="end" font-size="9.5" font-weight="600">Speed ω</text>
    <text x="428" y="54" text-anchor="end" font-size="9.5" font-weight="600">T / P</text>
    <!-- Torque curve -->
    <path d="M435,76 L565,76 Q645,108 765,168" fill="none" stroke="#3b82f6" stroke-width="2.8"/>
    <text x="500" y="68" text-anchor="middle" fill="#3b82f6" font-weight="700" font-size="9.5">MTPA (Const. T)</text>
    <!-- Power curve -->
    <path d="M435,208 L565,98 L765,98" fill="none" stroke="#10b981" stroke-width="2.4" stroke-dasharray="6,3"/>
    <text x="675" y="88" text-anchor="middle" fill="#10b981" font-weight="700" font-size="9.5">Const. Power (Id &lt; 0)</text>
    <line x1="565" y1="76" x2="565" y2="208" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="3,3"/>
    <text x="565" y="224" text-anchor="middle" font-size="9.5" font-weight="700">ωbase</text>
    <text x="675" y="188" text-anchor="middle" font-size="9" opacity="0.85">Flux-weakening region</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 6.6: SPMSM vs IPMSM rotor cross-sections and Field-Oriented Control (FOC) torque–speed / power–speed envelope.</figcaption></figure>

#### Worked Example 5.1 — IPMSM Magnet vs Reluctance Torque Separation
**Problem:** A 3-phase, 400 V (L–L), 50 Hz, 4-pole star-connected IPMSM has \(E_f = 220\text{ V/ph}\), \(X_d = 6.0\,\Omega/\text{ph}\), and \(X_q = 10.0\,\Omega/\text{ph}\) (\(R_s = 0\)). At power angle \(\delta = 30^\circ\), find \(I_d\), \(I_q\), magnet power, reluctance power, total electromagnetic power, and developed torque.

**Solution:**
- Phase voltage \(V = 400/\sqrt{3} = 230.94\text{ V}\), \(\omega_s = 157.08\text{ rad/s}\).
  $$I_d = \frac{V\cos\delta - E_f}{X_d} = \frac{230.94\cos 30^\circ - 220}{6.0} = \frac{200.00 - 220}{6.0} = \mathbf{-3.33\text{ A}}$$
  $$I_q = \frac{V\sin\delta}{X_q} = \frac{230.94\sin 30^\circ}{10.0} = \mathbf{11.55\text{ A}}$$
  $$P_{\text{mag}} = 3 E_f I_q = 3(220)(11.55) = \mathbf{7.621\text{ kW}}$$
  $$P_{\text{rel}} = 3(X_d - X_q) I_d I_q = 3(6 - 10)(-3.333)(11.547) = \mathbf{+0.462\text{ kW}}$$
  $$P_{\text{tot}} = 7.621 + 0.462 = \mathbf{8.083\text{ kW}}, \qquad T_e = \frac{8083}{157.08} = \mathbf{51.46\text{ N}\cdot\text{m}}$$
  *(Cross-check via \(\sin\delta\) form: \(3\left[\frac{230.94 \times 220}{6}\sin 30^\circ + \frac{230.94^2}{2}\left(\frac{1}{10}-\frac{1}{6}\right)\sin 60^\circ\right] = 8.083\text{ kW}\) — exact match!)*

---

### Key Formula Summary

| Machine | Core Equation |
| :--- | :--- |
| VR Stepper | \(\beta = \frac{360^\circ}{m N_r}, \quad T_e = \frac{1}{2}i^2 \frac{dL}{d\theta}\) |
| SRM | \(T_e = \left.\frac{\partial W'}{\partial \theta}\right|_i, \quad T_{\text{avg}} = \frac{\Delta W'}{\beta_{\text{rad}}}\) |
| SynRM | \(P = \frac{3V^2(X_d - X_q)}{2X_d X_q}\sin 2\delta, \quad \text{PF}_{\max} = \frac{X_d - X_q}{X_d + X_q}\) |
| PM BLDC | \(E_p = 2 N_c B l r \omega_m, \quad T_e = 2 K_e I_d\) |
| IPMSM | \(P = 3\bigl[E_f I_q + (X_d - X_q)I_d I_q\bigr]\) |

---

### Practice Problems

1. A 3-phase 6/4 VR stepper motor receives pulses at \(360\text{ Hz}\). Find its step angle, steps/rev, and speed in rpm.
   - **Answer:** \(\beta = 30^\circ\), \(12\text{ steps/rev}\), \(N = 1800\text{ rpm}\).
2. A 3-phase 6/4 SRM has \(L_a = 90\text{ mH}\), \(L_u = 10\text{ mH}\), and operates at \(I = 10\text{ A}\). Compute the linear co-energy per stroke and average torque (\(\beta = 30^\circ\)).
   - **Answer:** \(\Delta W' = 4.00\text{ J}\), \(T_{\text{avg}} = 7.64\text{ N}\cdot\text{m}\).
3. A SynRM has saliency ratio \(\xi = X_d / X_q = 7\). Calculate its maximum theoretical power factor \(\text{PF}_{\max}\).
   - **Answer:** \(\text{PF}_{\max} = 0.7500\).
4. A PM BLDC motor has back-EMF constant \(K_e = 0.45\text{ V/(rad/s)}\) per phase and carries \(I_d = 12\text{ A}\). Find its developed torque and back-EMF per phase at \(1500\text{ rpm}\).
   - **Answer:** \(T_e = 10.80\text{ N}\cdot\text{m}\), \(E_p = 70.69\text{ V}\).
5. Explain why an IPMSM (\(L_q > L_d\)) achieves a wider constant-power speed range than an SPMSM (\(L_d = L_q\)) during flux weakening.
   - **Answer:** Buried-magnet rotor geometry lowers \(L_d\) relative to \(L_q\), allowing negative \(I_d\) to simultaneously oppose magnet flux and generate positive reluctance torque \((L_d - L_q)I_d I_q > 0\) without demagnetizing permanent magnets.
