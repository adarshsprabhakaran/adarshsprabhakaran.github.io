---
title: "EE 010 708 — Control and Simulation Laboratory"
linkTitle: "Control and Simulation Laboratory"
weight: 130
description: "MGU B.Tech EE (2010 Scheme) · Semester 7 · EE 010 708 — Control and Simulation Laboratory (2 credits)."
tags: ["B.Tech EE", "Semester 7", "Lab", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 708`
- **Semester:** Semester 7
- **Category:** Lab
- **Credits:** 2
- **Teaching Scheme:** As per MGU 2010 scheme
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 88–89)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

3 hours lab per week

## Objectives

1. To impart knowledge in various aspects of control systems through experiments
2. To impart knowledge in the simulation of different systems

PART A

1. Transfer function of armature controlled D.C. motor b) Field controlled D.C.
motor.
2. Transfer function and characteristics of amplidyne.
3. Load characteristics of amplidyne under different levels of compensation.
4. Closed loop voltage regulation of separately excited D.C generator using
amplidyne.
5. Characteristics of synchro pair and its transfer function
6. Closed loop feedback control system for D.C. servo motor with velocity feedback.
7. Level process control/ Temperature process control using PI, PD and PID control.
8. Transfer function and characteristics of A.C. servomotor.
9. Closed loop performance of inverted pendulum.
10. Open loop control of stepper motor using microprocessor.

PART B

1. Step response and computation of time-domain specifications of typical second
order systems using MATLAB.
2. Frequency response and computation of frequency -domain specifications of typical
second order systems using MATLAB.
3. Design of lag compensator using MATLAB. Verification of the frequency response
characteristics of the designed compensator using passive elements.
4. Design of lead compensator using MATLAB. Verification of the frequency
response characteristics of the designed compensator using passive elements.
5. Design of PD,PI and PID controllers for conceptual systems using
MATLAB/LabView.
6. State variable analysis of inverted pendulum using MATLAB.
7. Simulation of models(Transfer function and state –space) of conceptual systems
using SIMULINK/Lab View.
8. Simulation and analysis of non-linear and discrete time systems using SIMULINK.
9. Analysis of D.C and A.C circuits using PSpice(for independent sources and
dependent sources).
10. Analysis BJT/MOSFET circuits using PSice.

---

## Lab Execution Overview, Safety & Instrumentation

Before energizing any rotating machine or closed-loop rig in **Part A**, verify:
- **Electrical isolation & starting:** Ensure field rheostats are at **minimum resistance** (maximum field current) for DC motors, variacs and DC supplies start at zero, and emergency-stop switches are reachable.
- **Tachometer & coupling checks:** Inspect shaft couplings, optical/tachogenerator alignment, and zero offsets on analog/digital meters and DSO probes.
- **Measurement conventions:** Express electrical angles in radians (`rad`) for transfer-function derivatives, speed in `rad/s` (\(\omega = 2\pi N / 60\)), torque in `N·m`, and keep SI units consistent before calculating gain constants.
- **Software environment (Part B):** MATLAB with Control System Toolbox & Simulink (`tf`, `ss`, `step`, `bode`, `margin`, `rlocus`, `pid`, `place`, `lqr`, `c2d`), and OrCAD/PSpice (or LTspice-compatible SPICE syntax) for circuit simulation.

---

## PART A — Hardware Control Systems Laboratory

### Experiment A1: Transfer Function of Armature-Controlled and Field-Controlled DC Motor

#### Aim
To determine the experimental transfer function \(\frac{\Theta(s)}{V_a(s)}\) of an armature-controlled DC motor (constant field excitation) and \(\frac{\Theta(s)}{V_f(s)}\) of a field-controlled DC motor (constant armature current) by measuring electrical and mechanical parameters.

#### Circuit & Block Diagram

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 245" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="a1arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="370" y="22" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">Armature-Controlled DC Motor: Closed-Loop Block Diagram (Back-EMF Feedback)</text>
  <text x="28" y="96" font-size="11" fill="#3b82f6" font-weight="600">Va(s)</text>
  <line x1="62" y1="92" x2="98" y2="92" stroke="currentColor" stroke-width="1.6" marker-end="url(#a1arr)"/>
  <circle cx="114" cy="92" r="16" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="108" y="88" font-size="10" fill="currentColor">+</text>
  <text x="111" y="103" font-size="11" fill="#ef4444">&#8722;</text>
  <line x1="130" y1="92" x2="162" y2="92" stroke="currentColor" stroke-width="1.6" marker-end="url(#a1arr)"/>
  <rect x="164" y="66" width="118" height="52" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="223" y="87" font-size="11" fill="currentColor" font-weight="600" text-anchor="middle">1 / (Ra + sLa)</text>
  <text x="223" y="105" font-size="9.5" fill="currentColor" opacity="0.8" text-anchor="middle">Armature</text>
  <line x1="282" y1="92" x2="316" y2="92" stroke="currentColor" stroke-width="1.6" marker-end="url(#a1arr)"/>
  <text x="299" y="83" font-size="10" fill="currentColor" text-anchor="middle">Ia(s)</text>
  <rect x="318" y="66" width="66" height="52" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="351" y="96" font-size="11" fill="currentColor" font-weight="700" text-anchor="middle">Kt</text>
  <line x1="384" y1="92" x2="418" y2="92" stroke="currentColor" stroke-width="1.6" marker-end="url(#a1arr)"/>
  <text x="401" y="83" font-size="10" fill="currentColor" text-anchor="middle">Tm(s)</text>
  <rect x="420" y="66" width="112" height="52" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="476" y="87" font-size="11" fill="currentColor" font-weight="600" text-anchor="middle">1 / (Js + B)</text>
  <text x="476" y="105" font-size="9.5" fill="currentColor" opacity="0.8" text-anchor="middle">Rotor Load</text>
  <line x1="532" y1="92" x2="578" y2="92" stroke="currentColor" stroke-width="1.6" marker-end="url(#a1arr)"/>
  <text x="554" y="82" font-size="10" fill="currentColor" text-anchor="middle">&#969;(s)</text>
  <rect x="580" y="66" width="68" height="52" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="614" y="96" font-size="11" fill="currentColor" font-weight="700" text-anchor="middle">1 / s</text>
  <line x1="648" y1="92" x2="692" y2="92" stroke="currentColor" stroke-width="1.6" marker-end="url(#a1arr)"/>
  <text x="702" y="96" font-size="11" fill="#8b5cf6" font-weight="600">&#952;(s)</text>
  <!-- Back EMF feedback -->
  <circle cx="554" cy="92" r="3" fill="currentColor"/>
  <path d="M554 92 L554 176 L390 176" fill="none" stroke="#ef4444" stroke-width="1.6" marker-end="url(#a1arr)"/>
  <rect x="318" y="152" width="70" height="48" rx="6" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="353" y="180" font-size="11" fill="#ef4444" font-weight="700" text-anchor="middle">Kb</text>
  <path d="M318 176 L114 176 L114 110" fill="none" stroke="#ef4444" stroke-width="1.6" marker-end="url(#a1arr)"/>
  <text x="220" y="168" font-size="10" fill="#ef4444" text-anchor="middle">Eb(s) = Kb &#969;(s)</text>
  <!-- Field controlled annotation -->
  <rect x="70" y="212" width="600" height="24" rx="5" fill="rgba(148,163,184,0.12)" stroke="currentColor" stroke-opacity="0.3"/>
  <text x="370" y="228" font-size="10" fill="currentColor" text-anchor="middle">Field-Controlled Mode (Ia = const): open-loop cascade Vf(s) &#8594; [1/(Rf + sLf)] &#8594; [Ktf] &#8594; [1/(Js + B)] &#8594; [1/s] &#8594; &#952;(s) (no back-EMF loop)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure A1.1: Armature-controlled DC motor block diagram with internal back-EMF damping and field-controlled equivalent cascade.</figcaption></figure>

#### Governing Transfer Functions
**Part (a) — Armature-Controlled DC Motor** (\(I_f = \text{constant}\)):
$$V_a(s) = (R_a + sL_a)I_a(s) + K_b\,\omega(s), \qquad T_m(s) = K_t I_a(s) = (Js + B)\omega(s)$$
$$\frac{\omega(s)}{V_a(s)} = \frac{K_t}{(R_a + sL_a)(Js + B) + K_t K_b}, \qquad \frac{\Theta(s)}{V_a(s)} = \frac{K_t}{s\big[(R_a + sL_a)(Js + B) + K_t K_b\big]}$$
When \(L_a \ll R_a \tau_m\), this reduces to a first-order velocity plant:
$$\frac{\omega(s)}{V_a(s)} \approx \frac{K_m}{1 + s\tau_m}, \qquad K_m = \frac{K_t}{R_a B + K_t K_b}, \qquad \tau_m = \frac{R_a J}{R_a B + K_t K_b}$$

**Part (b) — Field-Controlled DC Motor** (\(I_a = \text{constant}\)):
$$V_f(s) = (R_f + sL_f)I_f(s), \qquad T_m(s) = K_{tf} I_f(s) = (Js + B)\omega(s)$$
$$\frac{\Theta(s)}{V_f(s)} = \frac{K_{tf}}{s(R_f + sL_f)(Js + B)} = \frac{K_{dc}}{s(1 + s\tau_f)(1 + s\tau_m')}$$
where \(\tau_f = L_f/R_f\), \(\tau_m' = J/B\), and \(K_{dc} = K_{tf}/(R_f B)\). Note the absence of internal back-EMF feedback in field control.

#### Parameter Extraction Procedure & MATLAB Script
1. **\(R_a, R_f\) (Voltmeter–Ammeter):** With rotor blocked, pass low DC voltage (rated \(I_a\) or \(I_f\)) and compute \(R = V/I\).
2. **\(L_a, L_f\) (AC Impedance):** Apply low AC voltage at \(50\text{ Hz}\); compute \(Z = V_{ac}/I_{ac}\) and \(L = \frac{\sqrt{Z^2 - R^2}}{2\pi f}\).
3. **\(K_b, K_t\) (OC / Speed Test):** In SI units, \(K_b\ (\text{V·s/rad}) = K_t\ (\text{N·m/A}) = \frac{V_a - I_a R_a}{\omega}\).
4. **\(J, B\) (Retardation Test & Torque–Speed Test):** From no-load friction loss \(T_f = K_t I_{a0} = B\omega_0\), find \(B\); from coast-down slope \(\left.\frac{d\omega}{dt}\right|_{\omega=\omega_0}\), find \(J = \frac{T_f}{|d\omega/dt|}\).

```matlab
% Exp A1: DC Motor Transfer Function from Measured Parameters
Ra = 2.4; La = 0.018;   % Armature R (ohm), L (H)
Rf = 180; Lf = 24.0;    % Field R (ohm), L (H)
Kt = 0.62; Kb = 0.62;   % Torque (N.m/A) & Back-EMF (V.s/rad)
Ktf = 1.45;             % Field torque constant (N.m/A) at constant Ia
J  = 0.045; B = 0.008;  % Inertia (kg.m^2) & viscous friction (N.m.s/rad)

s = tf('s');
G_arm_w = Kt / ((Ra + s*La)*(J*s + B) + Kt*Kb);
G_arm_th = G_arm_w / s;
G_fld_w = Ktf / ((Rf + s*Lf)*(J*s + B));
G_fld_th = G_fld_w / s;

figure;
step(G_arm_w, 'b', G_fld_w, 'r--'); grid on;
legend('Armature-controlled \omega(t)', 'Field-controlled \omega(t)');
title('DC Motor Velocity Step Response'); xlabel('Time (s)'); ylabel('\omega / V (rad/s/V)');
```

#### Expected Response

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 210" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Expected Unit-Step Velocity Response: Armature vs Field Control</text>
  <line x1="70" y1="172" x2="620" y2="172" stroke="currentColor" stroke-width="1.5"/>
  <line x1="70" y1="38" x2="70" y2="172" stroke="currentColor" stroke-width="1.5"/>
  <line x1="70" y1="62" x2="620" y2="62" stroke="#10b981" stroke-width="1" stroke-dasharray="5,4"/>
  <text x="625" y="66" font-size="9.5" fill="#10b981">Steady state</text>
  <!-- Armature controlled: fast, well-damped -->
  <path d="M70 172 C100 170, 120 82, 165 66 C200 57, 250 61, 610 62" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <!-- Field controlled: slower S-curve (two large lag poles) -->
  <path d="M70 172 C150 172, 230 156, 330 112 C420 75, 500 66, 610 63" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="7,4"/>
  <text x="155" y="54" font-size="10" fill="#3b82f6" font-weight="600">Armature control (small &#964;m, back-EMF damping)</text>
  <text x="390" y="128" font-size="10" fill="#ef4444" font-weight="600">Field control (slow &#964;f = Lf/Rf lag)</text>
  <text x="345" y="198" font-size="10.5" fill="currentColor" text-anchor="middle">Time t (s) &#8594;</text>
  <text x="26" y="108" font-size="10.5" fill="currentColor" text-anchor="middle" transform="rotate(-90 26 108)">&#969;(t) / V (norm.)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure A1.2: Normalized velocity step responses showing faster, back-EMF-damped armature control versus slower field-controlled S-curve response.</figcaption></figure>

#### Observation Table

| Trial | Test Mode | \(V\) (V) | \(I\) (A) | Speed \(N\) (rpm) | \(\omega\) (rad/s) | Computed Parameter |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Blocked Rotor (\(R_a\)) | 6.0 | 2.50 | 0 | 0 | \(R_a = 2.40\ \Omega\) |
| 2 | AC Impedance (\(L_a\)) | 15.4 | 2.50 | 0 | 0 | \(L_a = 18.0\ \text{mH}\) |
| 3 | No-Load (\(K_b, B\)) | 110.0 | 0.80 | 1645 | 172.3 | \(K_b = 0.627\ \text{V·s/rad}\) |
| 4 | Field Blocked (\(R_f\)) | 90.0 | 0.50 | 0 | 0 | \(R_f = 180\ \Omega\) |
| 5 | Retardation (\(J\)) | — | — | 1500→1200 in 2.6 s | \(\Delta\omega=31.4\) | \(J \approx 0.045\ \text{kg·m}^2\) |

#### Viva-Voce Q&A
1. **Why is armature control preferred over field control for high-performance servos?** Because \(L_a \ll L_f\), armature control yields a much smaller electrical time constant and inherent damping from back-EMF \(K_b\), giving faster response and higher stability margin.
2. **In SI units, how are \(K_t\) and \(K_b\) related?** Equating electrical power \(E_b I_a\) to mechanical power \(T_m \omega\) yields \(K_b \omega I_a = K_t I_a \omega\), so \(K_t = K_b\) numerically.
3. **Why does field control lack a back-EMF feedback loop?** Armature current is held constant by a current source, so changes in speed do not modulate the torque-producing current \(I_a\).

---

### Experiment A2: Transfer Function and Characteristics of Amplidyne

#### Aim
To study the cross-field rotating power amplifier (amplidyne), determine its no-load saturation and voltage-gain characteristics, and derive its transfer function \(\frac{V_o(s)}{V_c(s)}\).

#### Circuit & Block Diagram

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="a2arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="360" y="22" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">Amplidyne Two-Stage Cross-Field Transfer Function Block Diagram</text>
  <text x="20" y="96" font-size="11" fill="#3b82f6" font-weight="600">Vc(s)</text>
  <line x1="56" y1="92" x2="88" y2="92" stroke="currentColor" stroke-width="1.6" marker-end="url(#a2arr)"/>
  <rect x="90" y="66" width="118" height="52" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="149" y="88" font-size="11" fill="currentColor" font-weight="600" text-anchor="middle">1 / (Rc + sLc)</text>
  <text x="149" y="106" font-size="9.5" fill="currentColor" opacity="0.8" text-anchor="middle">Control Field</text>
  <line x1="208" y1="92" x2="246" y2="92" stroke="currentColor" stroke-width="1.6" marker-end="url(#a2arr)"/>
  <text x="227" y="82" font-size="10" fill="currentColor" text-anchor="middle">Ic(s)</text>
  <rect x="248" y="66" width="66" height="52" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="281" y="96" font-size="11" fill="currentColor" font-weight="700" text-anchor="middle">Kg</text>
  <line x1="314" y1="92" x2="352" y2="92" stroke="currentColor" stroke-width="1.6" marker-end="url(#a2arr)"/>
  <text x="333" y="82" font-size="10" fill="currentColor" text-anchor="middle">Eq(s)</text>
  <rect x="354" y="66" width="122" height="52" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="415" y="88" font-size="11" fill="currentColor" font-weight="600" text-anchor="middle">1 / (Rq + sLq)</text>
  <text x="415" y="106" font-size="9.5" fill="currentColor" opacity="0.8" text-anchor="middle">Shorted q-axis</text>
  <line x1="476" y1="92" x2="516" y2="92" stroke="currentColor" stroke-width="1.6" marker-end="url(#a2arr)"/>
  <text x="496" y="82" font-size="10" fill="currentColor" text-anchor="middle">Iq(s)</text>
  <rect x="518" y="66" width="76" height="52" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="556" y="96" font-size="11" fill="currentColor" font-weight="700" text-anchor="middle">Kq</text>
  <line x1="594" y1="92" x2="646" y2="92" stroke="currentColor" stroke-width="1.6" marker-end="url(#a2arr)"/>
  <text x="655" y="96" font-size="11" fill="#8b5cf6" font-weight="600">Ed(s)</text>
  <text x="360" y="158" font-size="10.5" fill="currentColor" text-anchor="middle">100% Compensating Winding cancels d-axis armature reaction flux &#934;d so control MMF acts unopposed.</text>
  <text x="360" y="178" font-size="10" fill="currentColor" opacity="0.8" text-anchor="middle">Power gain &#8776; 10,000&#215; achieved by cascading two orthogonal magnetic axes (d &#8594; q &#8594; d) in one rotor.</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure A2.1: Two-stage cascaded transfer function model of a fully compensated amplidyne.</figcaption></figure>

#### Governing Transfer Function
$$\frac{V_o(s)}{V_c(s)} = \frac{K_g K_q}{(R_c + sL_c)(R_q + sL_q)} = \frac{K_a}{(1 + s\tau_c)(1 + s\tau_q)}$$
where \(K_a = \frac{K_g K_q}{R_c R_q}\), \(\tau_c = \frac{L_c}{R_c}\), and \(\tau_q = \frac{L_q}{R_q}\). With load resistance \(R_L\) and armature resistance \(R_a\), the loaded output voltage is \(V_L(s) = \frac{R_L}{R_a + R_L} E_d(s)\).

#### Expected Characteristics & MATLAB Script

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 210" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Amplidyne No-Load Saturation Characteristic (Vo vs Ic)</text>
  <line x1="70" y1="170" x2="610" y2="170" stroke="currentColor" stroke-width="1.5"/>
  <line x1="70" y1="40" x2="70" y2="170" stroke="currentColor" stroke-width="1.5"/>
  <!-- Air-gap line -->
  <line x1="70" y1="162" x2="360" y2="42" stroke="#10b981" stroke-width="1.3" stroke-dasharray="5,4"/>
  <!-- Ascending -->
  <path d="M70 162 C150 130, 230 96, 310 74 C400 56, 500 50, 590 48" fill="none" stroke="#3b82f6" stroke-width="2.3"/>
  <!-- Descending (hysteresis) -->
  <path d="M590 48 C495 54, 385 62, 295 82 C205 106, 125 138, 70 152" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="6,3"/>
  <text x="370" y="47" font-size="9.5" fill="#10b981">Linear gain slope</text>
  <text x="415" y="75" font-size="10" fill="#3b82f6">Ascending Ic</text>
  <text x="235" y="138" font-size="10" fill="#ef4444">Descending Ic (hysteresis)</text>
  <text x="340" y="196" font-size="10.5" fill="currentColor" text-anchor="middle">Control Field Current Ic (mA) &#8594;</text>
  <text x="26" y="106" font-size="10.5" fill="currentColor" text-anchor="middle" transform="rotate(-90 26 106)">Output Voltage Vo (V)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure A2.2: Typical amplidyne open-circuit saturation curve showing linear operating zone, magnetic saturation knee, and residual hysteresis.</figcaption></figure>

```matlab
% Exp A2: Amplidyne Transfer Function & Step Response
Rc = 120; Lc = 3.6;    % Control field (ohm, H)
Rq = 4.2; Lq = 0.25;   % Quadrature axis (ohm, H)
Kg = 68;  Kq = 22;     % Stage gains (V/A)
G_amp = tf(Kg*Kq, [Lc*Lq, (Rc*Lq + Lc*Rq), Rc*Rq]);
step(G_amp); grid on;
title('Amplidyne Open-Loop Voltage Step Response');
xlabel('Time (s)'); ylabel('V_o / V_c (V/V)');
```

#### Observation Table

| \(I_c\) (mA) | \(V_c\) (V) | \(E_q\) (V, open) | \(I_q\) (A, shorted) | \(V_o\) (V, ascending) | \(V_o\) (V, descending) |
| --- | --- | --- | --- | --- | --- |
| 0 | 0.0 | 0.2 | 0.00 | 3.5 | 6.8 |
| 20 | 2.4 | 1.4 | 0.33 | 48.0 | 53.0 |
| 40 | 4.8 | 2.7 | 0.64 | 96.0 | 101.0 |
| 60 | 7.2 | 4.1 | 0.96 | 138.0 | 142.0 |
| 80 | 9.6 | 5.4 | 1.25 | 162.0 | 164.0 |

#### Viva-Voce Q&A
1. **Why is the quadrature axis short-circuited in an amplidyne?** Shorting the q-axis creates a large \(I_q\) from a tiny voltage \(E_q\), producing a strong orthogonal flux \(\Phi_q\) that generates high output voltage across the d-axis brushes.
2. **What is the typical power gain of an amplidyne?** Between \(10^3\) and \(10^4\), equivalent to two cascaded DC generators coupled on one shaft.
3. **Why is a small residual voltage present at \(I_c = 0\)?** Residual magnetism in the field poles; a small demagnetizing/killer winding can neutralize it if zero-output precision is required.

---

### Experiment A3: Load Characteristics of Amplidyne Under Different Levels of Compensation

#### Aim
To plot the terminal voltage versus load current (\(V_L\) vs \(I_L\)) of an amplidyne under **under-compensated**, **fully (100%) compensated**, and **over-compensated** conditions.

#### Circuit & Characteristic Plot

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 700 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="350" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Amplidyne External Load Characteristics (Effect of Compensation Level)</text>
  <line x1="80" y1="180" x2="620" y2="180" stroke="currentColor" stroke-width="1.5"/>
  <line x1="80" y1="40" x2="80" y2="180" stroke="currentColor" stroke-width="1.5"/>
  <!-- Over-compensated: rising -->
  <path d="M80 95 Q300 72, 580 56" fill="none" stroke="#10b981" stroke-width="2.3"/>
  <!-- Fully compensated: slightly drooping (IaRa only) -->
  <path d="M80 95 L580 112" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <!-- Under-compensated: sharp droop -->
  <path d="M80 95 Q280 116, 580 166" fill="none" stroke="#ef4444" stroke-width="2.3" stroke-dasharray="7,4"/>
  <text x="588" y="60" font-size="10" fill="#10b981" font-weight="600">&gt;100% Over</text>
  <text x="588" y="116" font-size="10" fill="#3b82f6" font-weight="600">100% Full</text>
  <text x="588" y="168" font-size="10" fill="#ef4444" font-weight="600">&lt;100% Under</text>
  <text x="64" y="99" font-size="10" fill="currentColor" text-anchor="end">V0</text>
  <text x="350" y="206" font-size="10.5" fill="currentColor" text-anchor="middle">Load Current IL (A) &#8594;</text>
  <text x="28" y="110" font-size="10.5" fill="currentColor" text-anchor="middle" transform="rotate(-90 28 110)">Terminal Voltage VL (V)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure A3.1: External characteristics of amplidyne showing flat voltage regulation at 100% compensation versus rising (over) and drooping (under) curves.</figcaption></figure>

#### Governing Equations
Let \(\alpha\) be the compensation factor (\(\alpha = 1\) for exact cancellation of d-axis armature reaction MMF \(N_a I_d\)):
$$\mathcal{F}_{d,\text{net}} = N_c I_c - (1 - \alpha) N_a I_d, \qquad V_L = K_g K_q \frac{\mathcal{F}_{d,\text{net}}}{N_c R_q} - I_L(R_a + R_{\text{comp}})$$
- **\(\alpha = 1\) (Full):** Only internal ohmic drop \(I_L(R_a + R_{\text{comp}})\) causes mild linear droop.
- **\(\alpha < 1\) (Under):** Opposing demagnetizing MMF \((1-\alpha)N_a I_d\) causes steep voltage droop with load.
- **\(\alpha > 1\) (Over):** Net aiding MMF boosts terminal voltage with load (analogous to an over-compounded DC generator; risk of instability/saturation).

#### Procedure & Observation Table
Keep \(I_c\) and prime-mover speed constant; vary a diverter resistor across the compensating winding to set 3 taps (under, full, over) and step the resistive load from 0 to rated \(I_L\).

| Load \(I_L\) (A) | \(V_L\) Under (\(\alpha < 1\)) (V) | \(V_L\) Full (\(\alpha = 1\)) (V) | \(V_L\) Over (\(\alpha > 1\)) (V) |
| --- | --- | --- | --- |
| 0.0 | 120 | 120 | 120 |
| 1.0 | 108 | 118 | 123 |
| 2.0 | 92 | 116 | 127 |
| 3.0 | 74 | 114 | 131 |
| 4.0 | 52 | 112 | 134 |

#### Viva-Voce Q&A
1. **Why is 100% compensation essential in an amplidyne?** Even a tiny uncompensated d-axis armature reaction opposes the weak control MMF directly and destroys the linear high gain.
2. **How is the degree of compensation adjusted experimentally?** Using a variable diverter rheostat connected in parallel with the compensating winding.
3. **Which compensation mimics a level-compounded DC generator?** Slightly over-compensated (\(\alpha \approx 1.02\text{–}1.05\)), compensating for internal \(I_L R\) drop.

---

### Experiment A4: Closed-Loop Voltage Regulation of Separately Excited DC Generator Using Amplidyne

#### Aim
To implement and compare open-loop versus closed-loop terminal voltage regulation of a separately excited DC generator using an amplidyne as the error-driven exciter.

#### Block Diagram & Response

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="a4arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="370" y="22" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">Closed-Loop Voltage Regulator Using Amplidyne Exciter</text>
  <text x="20" y="88" font-size="11" fill="#3b82f6" font-weight="600">Vref</text>
  <line x1="52" y1="84" x2="88" y2="84" stroke="currentColor" stroke-width="1.6" marker-end="url(#a4arr)"/>
  <circle cx="104" cy="84" r="16" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="98" y="80" font-size="10" fill="currentColor">+</text>
  <text x="101" y="95" font-size="11" fill="#ef4444">&#8722;</text>
  <line x1="120" y1="84" x2="158" y2="84" stroke="currentColor" stroke-width="1.6" marker-end="url(#a4arr)"/>
  <text x="139" y="75" font-size="9.5" fill="currentColor" text-anchor="middle">Ve(s)</text>
  <rect x="160" y="58" width="132" height="52" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="226" y="80" font-size="10.5" fill="currentColor" font-weight="600" text-anchor="middle">Amplidyne</text>
  <text x="226" y="97" font-size="9.5" fill="currentColor" text-anchor="middle">Ka / [(1+s&#964;c)(1+s&#964;q)]</text>
  <line x1="292" y1="84" x2="336" y2="84" stroke="currentColor" stroke-width="1.6" marker-end="url(#a4arr)"/>
  <text x="314" y="75" font-size="9.5" fill="currentColor" text-anchor="middle">Vf,gen</text>
  <rect x="338" y="58" width="138" height="52" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="407" y="80" font-size="10.5" fill="currentColor" font-weight="600" text-anchor="middle">DC Generator</text>
  <text x="407" y="97" font-size="9.5" fill="currentColor" text-anchor="middle">Kg / (1 + s&#964;fg)</text>
  <line x1="476" y1="84" x2="520" y2="84" stroke="currentColor" stroke-width="1.6" marker-end="url(#a4arr)"/>
  <circle cx="536" cy="84" r="14" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="536" y="88" font-size="11" fill="currentColor" text-anchor="middle">+</text>
  <line x1="536" y1="36" x2="536" y2="68" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#a4arr)"/>
  <text x="546" y="50" font-size="9.5" fill="#f59e0b">&#8722;IL&#183;Rag (load disturbance)</text>
  <line x1="550" y1="84" x2="650" y2="84" stroke="currentColor" stroke-width="1.6" marker-end="url(#a4arr)"/>
  <text x="660" y="88" font-size="11" fill="#8b5cf6" font-weight="600">Vt(s)</text>
  <circle cx="600" cy="84" r="3" fill="currentColor"/>
  <path d="M600 84 L600 162 L404 162" fill="none" stroke="#ef4444" stroke-width="1.6" marker-end="url(#a4arr)"/>
  <rect x="300" y="140" width="102" height="44" rx="6" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="351" y="166" font-size="10.5" fill="#ef4444" font-weight="700" text-anchor="middle">Divider H</text>
  <path d="M300 162 L104 162 L104 102" fill="none" stroke="#ef4444" stroke-width="1.6" marker-end="url(#a4arr)"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure A4.1: Amplidyne-based closed-loop AVR loop regulating DC generator terminal voltage against load disturbances.</figcaption></figure>

#### Governing Transfer Function & Regulation Formula
$$G(s) = \frac{K_a K_g}{(1+s\tau_c)(1+s\tau_q)(1+s\tau_{fg})}, \qquad T(s) = \frac{V_t(s)}{V_{\text{ref}}(s)} = \frac{G(s)}{1 + G(s)H}$$
$$\text{Steady-state disturbance rejection:}\quad \frac{\Delta V_{t,\text{CL}}}{\Delta V_{t,\text{OL}}} = \frac{1}{1 + K_a K_g H}, \qquad \%\,\text{Reg} = \frac{V_{NL} - V_{FL}}{V_{FL}} \times 100\%$$

#### Observation Table & MATLAB Verification

| Load \(I_L\) (A) | Open-Loop \(V_t\) (V) | Closed-Loop \(V_t\) (V) | Error \(V_{\text{ref}} - HV_t\) (V) | Amplidyne \(I_c\) (mA) |
| --- | --- | --- | --- | --- |
| 0.0 | 220.0 | 220.0 | 1.10 | 42 |
| 1.0 | 209.5 | 219.2 | 1.14 | 46 |
| 2.0 | 198.0 | 218.5 | 1.18 | 51 |
| 3.0 | 185.5 | 217.8 | 1.22 | 56 |

```matlab
% Exp A4: Open-loop vs Closed-loop Voltage Drop Reduction
Ka = 45; Kg = 1.8; H = 0.25;
s = tf('s');
G = (Ka*Kg) / ((1+0.04*s)*(1+0.06*s)*(1+0.35*s));
T_cl = feedback(G, H);
disp(['Steady-state disturbance attenuation factor: ', num2str(1/(1+dcgain(G)*H))]);
step(T_cl); grid on; title('Amplidyne AVR Step Response');
```

#### Viva-Voce Q&A
1. **How does negative feedback improve voltage regulation?** It reduces steady-state load-induced voltage drop by a factor of \(1 + G(0)H\).
2. **What limits how high the loop gain \(K_a\) can be raised?** Because \(G(s)\) has three poles (\(\tau_c, \tau_q, \tau_{fg}\)), excessive gain causes phase lag to reach \(-180^\circ\) with magnitude \(> 1\), producing oscillations or instability.
3. **Why use a stabilizer (anti-hunt) winding in amplidyne regulators?** It supplies derivative (rate) feedback proportional to \(dV_o/dt\) to improve damping and stability margin.

---

### Experiment A5: Characteristics of Synchro Pair and Its Transfer Function

#### Aim
To study a synchro transmitter–control transformer (CX–CT) pair, plot stator voltage vs rotor angle, plot error detector voltage vs angular misalignment \(\theta_e\), and determine the sensitivity constant \(K_s\) (\(\text{V/rad}\)).

#### Schematic & Characteristic Curve

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="180" y="22" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">Synchro Transmitter (CX) &#8211; CT Pair</text>
  <circle cx="95" cy="112" r="44" fill="rgba(59,130,246,0.10)" stroke="#3b82f6" stroke-width="2"/>
  <text x="95" y="108" font-size="11" font-weight="700" fill="currentColor" text-anchor="middle">CX</text>
  <text x="95" y="123" font-size="9.5" fill="currentColor" text-anchor="middle">AC Ref &#952;r</text>
  <circle cx="265" cy="112" r="44" fill="rgba(16,185,129,0.10)" stroke="#10b981" stroke-width="2"/>
  <text x="265" y="108" font-size="11" font-weight="700" fill="currentColor" text-anchor="middle">CT</text>
  <text x="265" y="123" font-size="9.5" fill="currentColor" text-anchor="middle">Ve(&#952;e) &#952;c</text>
  <line x1="139" y1="90" x2="221" y2="90" stroke="#ef4444" stroke-width="1.8"/>
  <line x1="139" y1="112" x2="221" y2="112" stroke="#f59e0b" stroke-width="1.8"/>
  <line x1="139" y1="134" x2="221" y2="134" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="180" y="84" font-size="9.5" fill="#ef4444" text-anchor="middle">S1</text>
  <text x="180" y="106" font-size="9.5" fill="#f59e0b" text-anchor="middle">S2</text>
  <text x="180" y="128" font-size="9.5" fill="#3b82f6" text-anchor="middle">S3</text>
  <!-- Error plot -->
  <text x="530" y="22" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">Error Voltage Ve vs &#952;e = &#952;r &#8722; &#952;c</text>
  <line x1="390" y1="175" x2="680" y2="175" stroke="currentColor" stroke-width="1.5"/>
  <line x1="390" y1="45" x2="390" y2="175" stroke="currentColor" stroke-width="1.5"/>
  <path d="M390 175 C420 175, 440 60, 480 60 C520 60, 545 175, 585 175 C625 175, 650 60, 675 60" fill="none" stroke="#8b5cf6" stroke-width="2.3"/>
  <text x="480" y="52" font-size="9" fill="#8b5cf6" text-anchor="middle">90&#176; (Vmax)</text>
  <text x="585" y="191" font-size="9" fill="currentColor" text-anchor="middle">180&#176; (null)</text>
  <text x="390" y="191" font-size="9" fill="currentColor" text-anchor="middle">0&#176;</text>
  <text x="535" y="207" font-size="10" fill="currentColor" text-anchor="middle">Misalignment |&#952;e| (deg)</text>
  <text x="372" y="112" font-size="10" fill="currentColor" text-anchor="middle" transform="rotate(-90 372 112)">|Ve| rms (V)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-anchor="middle;">Figure A5.1: Synchro CX–CT error detector wiring (left) and rectified RMS error voltage characteristic (right).</figcaption></figure>

#### Governing Transfer Function
Stator line-to-line voltages of CX (3-phase balanced windings displaced \(120^\circ\)):
$$V_{S1S3} = V_m \sin(\theta_r), \quad V_{S3S2} = V_m \sin(\theta_r + 120^\circ), \quad V_{S2S1} = V_m \sin(\theta_r + 240^\circ)$$
CT rotor error output (with \(90^\circ\) electrical null offset relative to CX):
$$v_e(t) = K_s \sin(\theta_r - \theta_c)\sin(\omega_c t) \;\xrightarrow{\text{small }\theta_e}\; \frac{V_e(s)}{\Theta_r(s) - \Theta_c(s)} = K_s \;\; (\text{V/rad})$$

#### Observation Table

| \(\theta_e\) (deg) | \(-30^\circ\) | \(-15^\circ\) | \(0^\circ\) (Null) | \(+15^\circ\) | \(+30^\circ\) | \(+60^\circ\) | \(+90^\circ\) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| \(V_e\) rms (V) | 27.5 | 14.2 | 0.4 | 14.1 | 27.6 | 47.6 | 55.0 |
| Phase vs Ref | \(180^\circ\) | \(180^\circ\) | Residual | \(0^\circ\) | \(0^\circ\) | \(0^\circ\) | \(0^\circ\) |

Linear slope near null: \(K_s = \frac{14.1 - 0.4}{15 \times \pi/180} \approx 52.3\ \text{V/rad}\) (\(0.91\ \text{V/deg}\)).

#### Viva-Voce Q&A
1. **Why is the synchro pair called an AC error detector?** Its output is a suppressed-carrier amplitude-modulated AC voltage whose phase reverses by \(180^\circ\) as \(\theta_e\) crosses zero.
2. **What is the electrical zero of a CX vs a CT?** For CX, \(V_{S1S3} = 0\) with S2 positive relative to S1/S3; for CT, the rotor shaft is rotated \(90^\circ\) from CX zero to obtain \(V_e = 0\).
3. **Why is the transfer function linear only for small \(\theta_e\)?** Because \(\sin\theta_e \approx \theta_e\) holds accurately within roughly \(\pm 20^\circ\).

---

### Experiment A6: Closed-Loop Feedback Control System for DC Servo Motor with Velocity Feedback

#### Aim
To study the step response of a closed-loop DC servo position control system **with and without tachometer (velocity) feedback** and verify damping improvement.

#### Block Diagram & Response

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="a6arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="370" y="20" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">DC Position Servo with Minor-Loop Velocity (Tachogenerator) Feedback</text>
  <text x="16" y="84" font-size="11" fill="#3b82f6" font-weight="600">&#952;r(s)</text>
  <line x1="50" y1="80" x2="80" y2="80" stroke="currentColor" stroke-width="1.6" marker-end="url(#a6arr)"/>
  <circle cx="96" cy="80" r="15" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="90" y="76" font-size="10" fill="currentColor">+</text>
  <text x="93" y="91" font-size="11" fill="#ef4444">&#8722;</text>
  <line x1="111" y1="80" x2="142" y2="80" stroke="currentColor" stroke-width="1.6" marker-end="url(#a6arr)"/>
  <rect x="144" y="58" width="68" height="44" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="178" y="84" font-size="11" fill="currentColor" font-weight="700" text-anchor="middle">Ka</text>
  <line x1="212" y1="80" x2="244" y2="80" stroke="currentColor" stroke-width="1.6" marker-end="url(#a6arr)"/>
  <circle cx="260" cy="80" r="15" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="254" y="76" font-size="10" fill="currentColor">+</text>
  <text x="257" y="91" font-size="11" fill="#f59e0b">&#8722;</text>
  <line x1="275" y1="80" x2="310" y2="80" stroke="currentColor" stroke-width="1.6" marker-end="url(#a6arr)"/>
  <rect x="312" y="58" width="120" height="44" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="372" y="84" font-size="11" fill="currentColor" font-weight="600" text-anchor="middle">Km / (1 + s&#964;m)</text>
  <line x1="432" y1="80" x2="480" y2="80" stroke="currentColor" stroke-width="1.6" marker-end="url(#a6arr)"/>
  <text x="456" y="70" font-size="10" fill="currentColor" text-anchor="middle">&#969;(s)</text>
  <rect x="482" y="58" width="70" height="44" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="517" y="84" font-size="11" fill="currentColor" font-weight="700" text-anchor="middle">1 / s</text>
  <line x1="552" y1="80" x2="640" y2="80" stroke="currentColor" stroke-width="1.6" marker-end="url(#a6arr)"/>
  <text x="650" y="84" font-size="11" fill="#8b5cf6" font-weight="600">&#952;o(s)</text>
  <!-- Inner velocity loop -->
  <circle cx="456" cy="80" r="3" fill="currentColor"/>
  <path d="M456 80 L456 142 L396 142" fill="none" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#a6arr)"/>
  <rect x="322" y="122" width="72" height="38" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="358" y="145" font-size="10.5" fill="#f59e0b" font-weight="700" text-anchor="middle">Ktach</text>
  <path d="M322 142 L260 142 L260 97" fill="none" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#a6arr)"/>
  <!-- Outer position loop -->
  <circle cx="595" cy="80" r="3" fill="currentColor"/>
  <path d="M595 80 L595 186 L96 186 L96 97" fill="none" stroke="#ef4444" stroke-width="1.6" marker-end="url(#a6arr)"/>
  <text x="355" y="179" font-size="10" fill="#ef4444" text-anchor="middle">Unity Position Feedback (Potentiometer / Encoder)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure A6.1: DC position servo loop showing the minor tachogenerator velocity feedback path.</figcaption></figure>

#### Governing Transfer Function
$$\frac{\Theta_o(s)}{\Theta_r(s)} = \frac{K_a K_m}{s^2 \tau_m + s(1 + K_m K_{\text{tach}}) + K_a K_m}$$
Comparing to \(s^2 + 2\zeta\omega_n s + \omega_n^2\):
$$\omega_n = \sqrt{\frac{K_a K_m}{\tau_m}}, \qquad \zeta = \frac{1 + K_m K_{\text{tach}}}{2\sqrt{K_a K_m \tau_m}}$$
Velocity feedback increases **damping ratio \(\zeta\)** without altering \(\omega_n\) or steady-state position accuracy (Type-1 system remains \(e_{ss,\text{step}} = 0\)).

#### Observation Table & MATLAB Snippet

| \(K_{\text{tach}}\) Setting | \(\%M_p\) (Overshoot) | \(t_p\) (s) | \(t_s\) (2%, s) | Computed \(\zeta\) |
| --- | --- | --- | --- | --- |
| 0.0 (No tach) | 44.5% | 0.42 | 1.85 | 0.25 |
| 0.3 (Medium) | 16.3% | 0.48 | 0.92 | 0.50 |
| 0.6 (High) | 4.3% | 0.61 | 0.72 | 0.71 |

```matlab
% Exp A6: Effect of Tachogenerator Velocity Feedback
Ka = 8; Km = 2.5; tm = 0.2; s = tf('s');
for Kt = [0, 0.3, 0.6]
    T = feedback(Ka * feedback(Km/(1+tm*s), Kt) / s, 1);
    step(T); hold on;
end
grid on; legend('K_{tach}=0', 'K_{tach}=0.3', 'K_{tach}=0.6');
title('DC Servo Position Response with Velocity Feedback');
```

#### Viva-Voce Q&A
1. **Does velocity feedback change the system type?** No; the open-loop path still has one free integrator \(1/s\), so step error remains zero (though ramp error \(e_{ss,\text{ramp}} = (1 + K_m K_{\text{tach}})/(K_a K_m)\) increases).
2. **Why is tachometer feedback preferred over increasing mechanical friction \(B\)?** Electrical velocity feedback adds damping without wasting power as heat inside mechanical bearings.
3. **How does tachometer feedback differ from PD control?** PD differentiates the error (amplifying high-frequency setpoint noise and creating derivative kick), whereas tachogenerator feedback differentiates only the output velocity.

---

### Experiment A7: Level / Temperature Process Control Using PI, PD and PID Control

#### Aim
To study the closed-loop transient and steady-state performance of a temperature (or liquid-level) process trainer under P, PI, PD, and PID control modes, and tune controller gains using the Ziegler–Nichols reaction-curve method.

#### Block Diagram & Response

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="a7arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="360" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">PID Process Control Loop (FOPDT Plant: Level / Temperature Trainer)</text>
  <text x="16" y="88" font-size="11" fill="#3b82f6" font-weight="600">SP</text>
  <line x1="38" y1="84" x2="72" y2="84" stroke="currentColor" stroke-width="1.6" marker-end="url(#a7arr)"/>
  <circle cx="88" cy="84" r="15" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="82" y="80" font-size="10" fill="currentColor">+</text>
  <text x="85" y="95" font-size="11" fill="#ef4444">&#8722;</text>
  <line x1="103" y1="84" x2="140" y2="84" stroke="currentColor" stroke-width="1.6" marker-end="url(#a7arr)"/>
  <rect x="142" y="56" width="152" height="56" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="218" y="80" font-size="11" fill="currentColor" font-weight="600" text-anchor="middle">PID Controller</text>
  <text x="218" y="98" font-size="9.5" fill="currentColor" text-anchor="middle">Kp(1 + 1/(Ti&#183;s) + Td&#183;s)</text>
  <line x1="294" y1="84" x2="334" y2="84" stroke="currentColor" stroke-width="1.6" marker-end="url(#a7arr)"/>
  <rect x="336" y="56" width="106" height="56" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="389" y="80" font-size="10.5" fill="currentColor" font-weight="600" text-anchor="middle">SSR / Valve</text>
  <text x="389" y="98" font-size="9.5" fill="currentColor" text-anchor="middle">Actuator</text>
  <line x1="442" y1="84" x2="480" y2="84" stroke="currentColor" stroke-width="1.6" marker-end="url(#a7arr)"/>
  <rect x="482" y="56" width="128" height="56" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="546" y="80" font-size="10.5" fill="currentColor" font-weight="600" text-anchor="middle">Process Plant</text>
  <text x="546" y="98" font-size="9.5" fill="currentColor" text-anchor="middle">K e^(&#8722;Ls) / (1 + &#964;s)</text>
  <line x1="610" y1="84" x2="668" y2="84" stroke="currentColor" stroke-width="1.6" marker-end="url(#a7arr)"/>
  <text x="676" y="88" font-size="11" fill="#10b981" font-weight="600">PV</text>
  <circle cx="635" cy="84" r="3" fill="currentColor"/>
  <path d="M635 84 L635 162 L416 162" fill="none" stroke="#ef4444" stroke-width="1.6" marker-end="url(#a7arr)"/>
  <rect x="294" y="142" width="120" height="40" rx="6" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="354" y="166" font-size="10" fill="#ef4444" font-weight="700" text-anchor="middle">RTD / Level Sensor</text>
  <path d="M294 162 L88 162 L88 102" fill="none" stroke="#ef4444" stroke-width="1.6" marker-end="url(#a7arr)"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure A7.1: Industrial PID control loop around a first-order plus dead-time (FOPDT) level or temperature process.</figcaption></figure>

#### Governing Model & Ziegler–Nichols Tuning Rules
$$G_p(s) = \frac{K e^{-Ls}}{\tau s + 1}, \qquad G_c(s) = K_p\left(1 + \frac{1}{T_i s} + T_d s\right)$$

| Mode | \(K_p\) | \(T_i\) | \(T_d\) | Key Effect |
| --- | --- | --- | --- | --- |
| P | \(\tau/(KL)\) | \(\infty\) | 0 | Leaves steady-state offset |
| PI | \(0.9\,\tau/(KL)\) | \(L/0.3\) | 0 | Eliminates offset; slows response |
| PID | \(1.2\,\tau/(KL)\) | \(2L\) | \(0.5L\) | Zero offset + fast damped settling |

#### Observation Table (Step Setpoint \(30^\circ\text{C} \to 60^\circ\text{C}\))

| Controller Mode | \(K_p\) | \(T_i\) (s) | \(T_d\) (s) | Peak Overshoot (\(\%\)) | Settling Time \(t_s\) (s) | Steady-State Offset (\(^\circ\text{C}\)) |
| --- | --- | --- | --- | --- | --- | --- |
| P only | 3.0 | — | — | 8.5 | 145 | \(+2.4\) |
| PI | 2.7 | 40 | — | 14.0 | 185 | 0.0 |
| PD | 3.0 | — | 6 | 2.5 | 110 | \(+2.4\) |
| PID | 3.6 | 24 | 6 | 6.0 | 95 | 0.0 |

#### Viva-Voce Q&A
1. **What causes integral windup in temperature/level loops?** When the actuator saturates (e.g., heater 100% ON), the error keeps integrating to a huge value, causing large overshoot after crossing the setpoint. Anti-windup clamping prevents it.
2. **Why is derivative action rarely used on noisy liquid-level measurements?** Splash/wave noise gets amplified by \(sT_d\), hammering the control valve actuator.
3. **Why does a pure P controller always leave offset in a Type-0 thermal process?** A finite actuator command is required to balance steady-state heat loss, so \(u = K_p e \ne 0 \implies e \ne 0\).

---

### Experiment A8: Transfer Function and Characteristics of AC Servomotor

#### Aim
To plot the torque–speed characteristics of a two-phase AC servomotor for different control-phase voltages and compute its transfer function \(\frac{\Theta(s)}{V_c(s)}\).

#### Schematic & Torque–Speed Curves

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 700 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="350" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">2-Phase AC Servomotor Linearized Torque&#8211;Speed Characteristics</text>
  <line x1="80" y1="180" x2="620" y2="180" stroke="currentColor" stroke-width="1.5"/>
  <line x1="80" y1="40" x2="80" y2="180" stroke="currentColor" stroke-width="1.5"/>
  <!-- High X/R comparison dashed -->
  <path d="M80 54 L590 180" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <path d="M80 86 L460 180" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <path d="M80 118 L330 180" fill="none" stroke="#f59e0b" stroke-width="2.1"/>
  <path d="M80 150 L205 180" fill="none" stroke="#ef4444" stroke-width="2.0"/>
  <text x="90" y="50" font-size="9.5" fill="#3b82f6" font-weight="600">Vc = 100% (Rated)</text>
  <text x="90" y="82" font-size="9.5" fill="#10b981" font-weight="600">Vc = 75%</text>
  <text x="90" y="114" font-size="9.5" fill="#f59e0b" font-weight="600">Vc = 50%</text>
  <text x="90" y="146" font-size="9.5" fill="#ef4444" font-weight="600">Vc = 25%</text>
  <text x="530" y="142" font-size="10" fill="currentColor">Negative slope &#8722;m</text>
  <text x="530" y="156" font-size="9.5" fill="currentColor" opacity="0.8">(electrical damping)</text>
  <text x="350" y="206" font-size="10.5" fill="currentColor" text-anchor="middle">Speed &#969; (rad/s) &#8594;</text>
  <text x="28" y="110" font-size="10.5" fill="currentColor" text-anchor="middle" transform="rotate(-90 28 110)">Torque T (N&#183;m)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure A8.1: High-rotor-resistance AC servomotor drooping torque–speed curves ensuring stable negative slope at all speeds.</figcaption></figure>

#### Governing Transfer Function
Linearizing \(T(\omega, V_c)\) around an operating point:
$$T_m = k\,V_c - m\,\omega = J\frac{d\omega}{dt} + B\omega, \qquad k = \frac{T_{\text{stall}}}{V_{c,\text{rated}}}, \quad m = \left|\frac{\Delta T}{\Delta\omega}\right|_{V_c=\text{const}}$$
$$\frac{\Theta(s)}{V_c(s)} = \frac{k}{s\big[Js + (B + m)\big]} = \frac{K_m}{s(1 + s\tau_m)}, \qquad K_m = \frac{k}{B + m}, \quad \tau_m = \frac{J}{B + m}$$

#### Observation Table & MATLAB Snippet

| \(V_c\) (V) | Stall Torque \(T_s\) (mN·m) | No-Load Speed \(N_0\) (rpm) | Slope \(m\) (mN·m·s/rad) |
| --- | --- | --- | --- |
| 110 (100%) | 18.0 | 1420 | 0.121 |
| 82.5 (75%) | 13.4 | 1350 | 0.095 |
| 55.0 (50%) | 8.8 | 1180 | 0.071 |

```matlab
% Exp A8: AC Servomotor Transfer Function
k = 0.018 / 110; m = 0.000121; J = 2.5e-5; B = 1.2e-5;
Km = k / (B + m); tm = J / (B + m);
G_ac_pos = tf(Km, [tm 1 0]);
bode(G_ac_pos); grid on; title('AC Servomotor Position Frequency Response');
```

#### Viva-Voce Q&A
1. **Why do AC servomotors use high-resistance rotors?** To ensure a negative torque–speed slope (no unstable positive-slope pull-up region) and prevent single-phasing when \(V_c = 0\).
2. **What is single-phasing in an AC servomotor?** Continuing to rotate when the control-phase voltage drops to zero; prevented by keeping \(R_r/X_r\) sufficiently high.
3. **Why is the rotor diameter made small and long?** To minimize moment of inertia \(J\) and accelerate rapidly.

---

### Experiment A9: Closed-Loop Performance of Inverted Pendulum

#### Aim
To demonstrate stabilization of an inherently unstable cart–pendulum system about its upright equilibrium (\(\theta = 0\)) using closed-loop PID / state-feedback control and record settling time, overshoot, and disturbance rejection.

#### Schematic & Closed-Loop Block Diagram

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="a9arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="360" y="22" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">Inverted Pendulum Cart Mechanics &amp; Upright Stabilization</text>
  <!-- Ground track -->
  <line x1="40" y1="185" x2="310" y2="185" stroke="currentColor" stroke-width="2"/>
  <!-- Cart -->
  <rect x="130" y="138" width="90" height="36" rx="5" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="2"/>
  <text x="175" y="160" font-size="11" fill="currentColor" font-weight="600" text-anchor="middle">Cart M</text>
  <circle cx="148" cy="179" r="6" fill="currentColor"/>
  <circle cx="202" cy="179" r="6" fill="currentColor"/>
  <!-- Force arrow -->
  <line x1="78" y1="156" x2="128" y2="156" stroke="#10b981" stroke-width="2.2" marker-end="url(#a9arr)"/>
  <text x="95" y="148" font-size="10.5" fill="#10b981" font-weight="700">F(t)</text>
  <!-- Vertical ref -->
  <line x1="175" y1="138" x2="175" y2="48" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Rod + bob -->
  <line x1="175" y1="138" x2="215" y2="56" stroke="#ef4444" stroke-width="3"/>
  <circle cx="215" cy="56" r="11" fill="rgba(239,68,68,0.25)" stroke="#ef4444" stroke-width="2"/>
  <text x="242" y="60" font-size="10.5" fill="#ef4444" font-weight="600">m, L</text>
  <text x="193" y="88" font-size="10" fill="currentColor">&#952;</text>
  <text x="175" y="205" font-size="10" fill="currentColor" text-anchor="middle">x(t) &#8594; (Linear encoder)</text>
  <!-- Right side: Closed loop response sketch -->
  <text x="530" y="38" font-size="11.5" font-weight="700" fill="currentColor" text-anchor="middle">Impulse Disturbance Recovery &#952;(t)</text>
  <line x1="365" y1="130" x2="685" y2="130" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="365" y1="55" x2="365" y2="190" stroke="currentColor" stroke-width="1.5"/>
  <path d="M365 130 C390 130, 405 62, 430 68 C455 74, 468 158, 495 148 C520 138, 535 120, 560 128 C585 134, 615 130, 680 130" fill="none" stroke="#8b5cf6" stroke-width="2.3"/>
  <text x="430" y="58" font-size="9.5" fill="#8b5cf6" text-anchor="middle">Peak &#952;max</text>
  <text x="580" y="152" font-size="9.5" fill="#10b981" text-anchor="middle">Settled (&#952; &#8594; 0)</text>
  <text x="525" y="205" font-size="10" fill="currentColor" text-anchor="middle">Time t (s) &#8594;</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure A9.1: Inverted pendulum free-body setup (left) and closed-loop impulse recovery angle response (right).</figcaption></figure>

#### Linearized Transfer Function
Assuming small angle \(\theta\) about upright (\(\sin\theta \approx \theta,\ \cos\theta \approx 1\)):
$$\frac{\Theta(s)}{F(s)} = \frac{\frac{m l}{q} s^2}{s^4 + \frac{b(I+ml^2)}{q} s^3 - \frac{(M+m)mgl}{q} s^2 - \frac{bmgl}{q} s}, \qquad q = (M+m)(I+ml^2) - (ml)^2$$
Notice the **right-half-plane (RHP) open-loop pole** causing exponential divergence without active feedback.

#### Observation Table (Manual Tap Disturbance)

| Controller | \(K_p\) | \(K_i\) | \(K_d\) | Peak Deviation \(\theta_{\max}\) (deg) | Recovery \(t_s\) (s) | Steady Cart Drift (cm) |
| --- | --- | --- | --- | --- | --- | --- |
| P only | 80 | 0 | 0 | Diverges | Unstable | Hits rail |
| PD | 100 | 0 | 20 | 7.8 | 1.15 | +4.2 |
| PID / LQR | 100 | 1.5 | 20 | 6.4 | 0.85 | \(\pm 0.5\) |

#### Viva-Voce Q&A
1. **Why is the inverted pendulum a benchmark control problem?** It is nonlinear, open-loop unstable (RHP pole), single-input multi-output (SIMO), and underactuated (one cart force controls both \(x\) and \(\theta\)).
2. **Can a simple proportional controller stabilize an inverted pendulum?** No; proportional feedback shifts the poles along the imaginary axis only, leaving oscillatory or RHP behavior without derivative damping.
3. **Why is small-angle linearization valid during upright balancing?** Because the controller actively keeps \(|\theta| < 10^\circ\), where \(\sin\theta \approx \theta\) holds within 0.5%.

---

### Experiment A10: Open-Loop Control of Stepper Motor Using Microprocessor

#### Aim
To interface a 4-phase unipolar stepper motor with a microprocessor (8085/8086 or microcontroller) via a driver IC (ULN2003 / Darlington array) and verify direction, step angle, and speed control using full-step and half-step excitation sequences.

#### Block Diagram & Winding Timing Diagram

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 200" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="a10arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="360" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Microprocessor-Based Open-Loop Stepper Motor Interface</text>
  <rect x="26" y="64" width="128" height="62" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="90" y="90" font-size="10.5" fill="currentColor" font-weight="700" text-anchor="middle">8085 / &#956;P Kit</text>
  <text x="90" y="108" font-size="9" fill="currentColor" text-anchor="middle">Lookup table + delay</text>
  <line x1="154" y1="95" x2="196" y2="95" stroke="currentColor" stroke-width="1.6" marker-end="url(#a10arr)"/>
  <rect x="198" y="64" width="110" height="62" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="253" y="90" font-size="10.5" fill="currentColor" font-weight="700" text-anchor="middle">8255 PPI</text>
  <text x="253" y="108" font-size="9" fill="currentColor" text-anchor="middle">Port A (PA0&#8211;PA3)</text>
  <line x1="308" y1="95" x2="352" y2="95" stroke="currentColor" stroke-width="1.6" marker-end="url(#a10arr)"/>
  <rect x="354" y="64" width="122" height="62" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="415" y="90" font-size="10.5" fill="currentColor" font-weight="700" text-anchor="middle">ULN2003 Driver</text>
  <text x="415" y="108" font-size="9" fill="currentColor" text-anchor="middle">High-I + Flyback D</text>
  <line x1="476" y1="80" x2="532" y2="80" stroke="#ef4444" stroke-width="1.6" marker-end="url(#a10arr)"/>
  <line x1="476" y1="90" x2="532" y2="90" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#a10arr)"/>
  <line x1="476" y1="100" x2="532" y2="100" stroke="#10b981" stroke-width="1.6" marker-end="url(#a10arr)"/>
  <line x1="476" y1="110" x2="532" y2="110" stroke="#3b82f6" stroke-width="1.6" marker-end="url(#a10arr)"/>
  <rect x="534" y="54" width="150" height="82" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="609" y="88" font-size="11" fill="currentColor" font-weight="700" text-anchor="middle">4-Phase Stepper</text>
  <text x="609" y="106" font-size="9.5" fill="currentColor" text-anchor="middle">A, B, C, D Coils</text>
  <text x="609" y="122" font-size="9" fill="currentColor" opacity="0.8" text-anchor="middle">+12 V Common Tap</text>
  <text x="360" y="172" font-size="10.5" fill="currentColor" text-anchor="middle">Full-Step 2-Phase ON: 09H &#8594; 0CH &#8594; 06H &#8594; 03H (CW) | Half-Step: 8 states (halves step angle &#952;s)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure A10.1: Microprocessor–8255 PPI–ULN2003 driver interface for open-loop stepper motor sequencing.</figcaption></figure>

#### Governing Equations
$$\text{Step Angle: } \theta_s = \frac{360^\circ}{m \cdot N_r}, \qquad \text{Speed (rpm): } N = \frac{60 \cdot f_{\text{step}}}{\text{Steps/rev}}$$
For a standard \(1.8^\circ\) hybrid stepper (200 full steps/rev), half-stepping yields \(0.9^\circ\) (400 half-steps/rev).

#### Excitation Sequence Table & 8085 Assembly Routine

| Step | Full-Step (2-Phase) Hex | A | B | C | D | Half-Step Hex |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `09H` | 1 | 0 | 0 | 1 | `09H` |
| 2 | `0CH` | 1 | 1 | 0 | 0 | `08H` |
| 3 | `06H` | 0 | 1 | 1 | 0 | `0CH` |
| 4 | `03H` | 0 | 0 | 1 | 1 | `04H` |

```asm
; 8085 Assembly: Continuous CW Full-Step Rotation via 8255 Port A (addr 80H)
        MVI A, 80H      ; Configure 8255 Port A as output
        OUT 83H         ; Control word register
START:  LXI H, 4200H    ; Lookup table: 09H, 0CH, 06H, 03H
        MVI C, 04H
NEXT:   MOV A, M
        OUT 80H         ; Energize coils
        CALL DELAY      ; Sets step frequency f_step
        INX H
        DCR C
        JNZ NEXT
        JMP START
```

#### Observation Table

| Mode | Delay Count | Pulse Rate \(f_{\text{step}}\) (Hz) | Measured Speed \(N\) (rpm) | Theoretical \(N\) (rpm) |
| --- | --- | --- | --- | --- |
| Full-step (200/rev) | `FFFFH` | 16.6 | 5.0 | 5.0 |
| Full-step (200/rev) | `3FFFH` | 66.7 | 20.0 | 20.0 |
| Half-step (400/rev) | `3FFFH` | 66.7 | 10.0 | 10.0 |

#### Viva-Voce Q&A
1. **Why must ULN2003 (or equivalent) sit between 8255 and the motor?** 8255 pins source/sink only ~2–4 mA at 5 V, whereas stepper windings require hundreds of mA to several amperes at 12–24 V plus flyback-diode protection against inductive spikes.
2. **What happens if step pulse frequency exceeds the pull-in rate?** The rotor loses synchronism and stalls or vibrates without turning.
3. **Compare full-step two-phase ON vs wave-drive (one-phase ON).** Two-phase ON provides \(\sqrt{2}\times\) (about 41%) higher holding torque at double the power consumption.

---

## PART B — Simulation Laboratory (MATLAB, Simulink & PSpice)

### Experiment B1: Step Response and Time-Domain Specifications of Second-Order Systems Using MATLAB

#### Aim
To simulate the unit-step response of standard second-order systems for underdamped (\(\zeta < 1\)), critically damped (\(\zeta = 1\)), overdamped (\(\zeta > 1\)), and undamped (\(\zeta = 0\)) cases using MATLAB, and verify analytical vs simulated time-domain specifications (\(t_d, t_r, t_p, \%M_p, t_s\)).

#### Governing Transfer Function & Formulas
$$T(s) = \frac{\omega_n^2}{s^2 + 2\zeta\omega_n s + \omega_n^2}, \qquad \omega_d = \omega_n\sqrt{1-\zeta^2}, \qquad \phi = \cos^{-1}(\zeta)$$
$$t_r = \frac{\pi - \phi}{\omega_d}, \qquad t_p = \frac{\pi}{\omega_d}, \qquad \%M_p = 100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}, \qquad t_s(2\%) \approx \frac{4}{\zeta\omega_n}, \quad t_s(5\%) \approx \frac{3}{\zeta\omega_n}$$

#### Expected Step Response (Family of \(\zeta\) Values)

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 245" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="360" y="22" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">Second-Order Unit-Step Response (&#969;n = 4 rad/s, varying &#950;)</text>
  <line x1="72" y1="204" x2="660" y2="204" stroke="currentColor" stroke-width="1.5"/>
  <line x1="72" y1="42" x2="72" y2="204" stroke="currentColor" stroke-width="1.5"/>
  <!-- Steady state y=1 -->
  <line x1="72" y1="118" x2="660" y2="118" stroke="currentColor" stroke-width="1" stroke-dasharray="4,4" opacity="0.6"/>
  <text x="64" y="122" font-size="10" fill="currentColor" text-anchor="end">1.0</text>
  <text x="64" y="48" font-size="10" fill="currentColor" text-anchor="end">2.0</text>
  <!-- 2% band -->
  <rect x="72" y="114" width="588" height="8" fill="rgba(16,185,129,0.12)"/>
  <!-- zeta = 0 (undamped oscillation) -->
  <path d="M72 204 Q115 42, 158 42 T244 204 T330 42 T416 204 T502 42 T588 204" fill="none" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="5,3"/>
  <!-- zeta = 0.25 (Mp=44.4%) -->
  <path d="M72 204 C105 204, 128 80, 162 80 C196 80, 218 142, 252 135 C285 128, 308 109, 342 112 C376 115, 420 120, 650 118" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <!-- zeta = 0.707 (Mp=4.3%) -->
  <path d="M72 204 C118 204, 150 114, 198 114 C236 114, 270 118, 650 118" fill="none" stroke="#10b981" stroke-width="2.4"/>
  <!-- zeta = 1.0 (critically damped) -->
  <path d="M72 204 C130 202, 185 135, 290 121 C380 118, 490 118, 650 118" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
  <!-- zeta = 2.0 (overdamped) -->
  <path d="M72 204 C150 198, 250 156, 390 132 C500 122, 575 120, 650 119" fill="none" stroke="#8b5cf6" stroke-width="2.1"/>
  <!-- Annotation for tp & Mp -->
  <line x1="162" y1="80" x2="162" y2="204" stroke="#3b82f6" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="162" y="72" font-size="9.5" fill="#3b82f6" font-weight="600" text-anchor="middle">tp, Mp=44.4%</text>
  <!-- Legend -->
  <rect x="468" y="42" width="186" height="66" rx="5" fill="rgba(15,23,42,0.06)" stroke="currentColor" stroke-opacity="0.25"/>
  <text x="480" y="57" font-size="9.5" fill="#ef4444">&#8212;&#8212; &#950; = 0 (Undamped)</text>
  <text x="480" y="70" font-size="9.5" fill="#3b82f6">&#8212; &#950; = 0.25 (Underdamped)</text>
  <text x="480" y="83" font-size="9.5" fill="#10b981">&#8212; &#950; = 0.707 (Optimal)</text>
  <text x="480" y="96" font-size="9.5" fill="#f59e0b">&#8212; &#950; = 1.0 (Critical) | <tspan fill="#8b5cf6">&#950; = 2.0</tspan></text>
  <text x="366" y="229" font-size="10.5" fill="currentColor" text-anchor="middle">Normalized Time t (s) &#8594;</text>
  <text x="26" y="124" font-size="10.5" fill="currentColor" text-anchor="middle" transform="rotate(-90 26 124)">Step Response c(t)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure B1.1: Family of second-order unit-step responses illustrating the damping trade-off between speed and overshoot.</figcaption></figure>

#### MATLAB Script
```matlab
% Exp B1: Second-Order Step Response & Time-Domain Specs
wn = 4;
zetas = [0, 0.25, 0.5, 0.707, 1.0, 2.0];
figure; hold on;
for z = zetas
    sys = tf(wn^2, [1, 2*z*wn, wn^2]);
    step(sys, 0:0.01:5);
    if z > 0 && z < 1
        info = stepinfo(sys, 'SettlingTimeThreshold', 0.02);
        wd = wn*sqrt(1 - z^2);
        tp_th = pi/wd;
        mp_th = 100*exp(-pi*z/sqrt(1 - z^2));
        fprintf('z=%.3f | tp: th=%.3f sim=%.3f s | Mp: th=%.2f sim=%.2f%% | ts=%.3f s\n', ...
            z, tp_th, info.PeakTime, mp_th, info.Overshoot, info.SettlingTime);
    end
end
grid on; legend('\zeta=0','\zeta=0.25','\zeta=0.5','\zeta=0.707','\zeta=1','\zeta=2');
title('Unit-Step Response of Second-Order System (\omega_n = 4 rad/s)');
```

#### Observation Table (\(\omega_n = 4\ \text{rad/s}\))

| \(\zeta\) | \(t_r\) (s, sim) | \(t_p\) (s, th / sim) | \(\%M_p\) (th / sim) | \(t_s\) (2%, s, th / sim) |
| --- | --- | --- | --- | --- |
| 0.25 | 0.456 | 0.811 / 0.811 | 44.43% / 44.43% | 4.00 / 3.81 |
| 0.50 | 0.605 | 0.907 / 0.907 | 16.30% / 16.30% | 2.00 / 2.02 |
| 0.707 | 0.824 | 1.111 / 1.111 | 4.32% / 4.32% | 1.41 / 1.48 |

#### Viva-Voce Q&A
1. **Which damping ratio yields minimum ITAE / fastest settling without excessive overshoot?** \(\zeta \approx 0.707\) gives only 4.32% overshoot and maximally flat magnitude response.
2. **How does doubling \(\omega_n\) affect \(t_r, t_p, t_s\) and \(\%M_p\)?** All times (\(t_r, t_p, t_s\)) halve, while \(\%M_p\) stays strictly unchanged because it depends only on \(\zeta\).
3. **For \(\zeta = 0.5\), what is the delay time \(t_d\)?** Approximately \(t_d \approx \frac{1 + 0.7\zeta}{\omega_n} = \frac{1.35}{4} = 0.338\ \text{s}\).

---

### Experiment B2: Frequency Response and Frequency-Domain Specifications Using MATLAB

#### Aim
To plot Bode diagrams and Polar/Nyquist plots for typical second-order systems, compute resonant peak \(M_r\), resonant frequency \(\omega_r\), bandwidth \(\omega_{BW}\), gain margin (GM), and phase margin (PM), and correlate them with \(\zeta\) and \(\omega_n\).

#### Governing Formulas
$$M_r = \frac{1}{2\zeta\sqrt{1-\zeta^2}} \quad (\zeta < 0.707), \qquad \omega_r = \omega_n\sqrt{1 - 2\zeta^2}$$
$$\omega_{BW} = \omega_n\sqrt{(1 - 2\zeta^2) + \sqrt{4\zeta^4 - 4\zeta^2 + 2}}, \qquad \text{PM} = \tan^{-1}\!\left(\frac{2\zeta}{\sqrt{-2\zeta^2 + \sqrt{1 + 4\zeta^4}}}\right)$$

#### Expected Bode Response

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 255" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="360" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Second-Order Closed-Loop Bode Plot (Magnitude &amp; Phase)</text>
  <!-- Magnitude axes -->
  <line x1="76" y1="126" x2="660" y2="126" stroke="currentColor" stroke-width="1.3"/>
  <line x1="76" y1="36" x2="76" y2="126" stroke="currentColor" stroke-width="1.3"/>
  <line x1="76" y1="76" x2="660" y2="76" stroke="currentColor" stroke-width="1" stroke-dasharray="4,4" opacity="0.5"/>
  <line x1="76" y1="90" x2="660" y2="90" stroke="#10b981" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="68" y="79" font-size="9.5" fill="currentColor" text-anchor="end">0 dB</text>
  <text x="68" y="94" font-size="9" fill="#10b981" text-anchor="end">&#8722;3 dB</text>
  <!-- zeta=0.25 resonant peak -->
  <path d="M76 76 C180 76, 260 72, 315 44 C355 44, 410 86, 650 124" fill="none" stroke="#3b82f6" stroke-width="2.3"/>
  <!-- zeta=0.707 maximally flat -->
  <path d="M76 76 C210 76, 290 78, 355 90 C430 104, 540 116, 650 124" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <text x="325" y="40" font-size="9.5" fill="#3b82f6" font-weight="600" text-anchor="middle">Mr peak at &#969;r</text>
  <text x="392" y="102" font-size="9.5" fill="#10b981" text-anchor="middle">&#969;BW (&#8722;3 dB)</text>
  <text x="580" y="110" font-size="9" fill="currentColor">&#8722;40 dB/dec</text>
  <!-- Phase axes -->
  <line x1="76" y1="226" x2="660" y2="226" stroke="currentColor" stroke-width="1.3"/>
  <line x1="76" y1="148" x2="76" y2="226" stroke="currentColor" stroke-width="1.3"/>
  <line x1="76" y1="187" x2="660" y2="187" stroke="currentColor" stroke-width="1" stroke-dasharray="4,4" opacity="0.5"/>
  <text x="68" y="155" font-size="9.5" fill="currentColor" text-anchor="end">0&#176;</text>
  <text x="68" y="191" font-size="9.5" fill="currentColor" text-anchor="end">&#8722;90&#176;</text>
  <text x="68" y="226" font-size="9.5" fill="currentColor" text-anchor="end">&#8722;180&#176;</text>
  <path d="M76 151 C210 151, 290 154, 340 187 C390 220, 470 224, 650 224" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <path d="M76 151 C160 155, 250 165, 340 187 C430 209, 530 218, 650 222" fill="none" stroke="#10b981" stroke-width="2.1"/>
  <text x="366" y="245" font-size="10.5" fill="currentColor" text-anchor="middle">Log Frequency &#969; (rad/s) &#8594;</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure B2.1: Second-order Bode plot showing resonant peak \(M_r\) for \(\zeta = 0.25\) versus Butterworth flat response for \(\zeta = 0.707\).</figcaption></figure>

#### MATLAB Script
```matlab
% Exp B2: Frequency-Domain Specs & Bode/Margin Plot
wn = 4; z = 0.25;
G_ol = tf(wn^2, [1, 2*z*wn, 0]);   % Open-loop Type-1 equivalent
T_cl = feedback(G_ol, 1);

figure; bode(T_cl); grid on; title('Closed-Loop Bode Plot (\zeta=0.25, \omega_n=4)');
figure; margin(G_ol); grid on;     % Computes GM, PM, wgc, wpc

[mag, ~, w] = bode(T_cl, logspace(-1, 2, 2000));
mag = squeeze(mag);
[Mr, idx] = max(mag); wr = w(idx);
bw = bandwidth(T_cl);
fprintf('Mr = %.3f (%.2f dB) at wr = %.3f rad/s | BW = %.3f rad/s\n', Mr, 20*log10(Mr), wr, bw);
```

#### Observation Table (\(\omega_n = 4\ \text{rad/s}\))

| \(\zeta\) | \(M_r\) (linear / dB) | \(\omega_r\) (rad/s) | \(\omega_{BW}\) (rad/s) | PM (deg) | GM (dB) |
| --- | --- | --- | --- | --- | --- |
| 0.25 | 2.066 / +6.30 | 3.74 | 5.95 | 27.6° | \(\infty\) |
| 0.50 | 1.155 / +1.25 | 2.83 | 5.09 | 51.8° | \(\infty\) |
| 0.707 | 1.000 / 0.00 | 0.00 | 4.00 | 65.5° | \(\infty\) |

#### Viva-Voce Q&A
1. **At what value of \(\zeta\) does the resonant peak disappear?** At \(\zeta \ge 1/\sqrt{2} \approx 0.707\).
2. **What is the high-frequency magnitude roll-off slope of a second-order all-pole system?** \(-40\text{ dB/decade}\) (\(-12\text{ dB/octave}\)).
3. **Why is Gain Margin \(\infty\) for an ideal second-order Type-1 unity-feedback loop?** The phase approaches \(-180^\circ\) only asymptotically as \(\omega \to \infty\), so it never crosses \(-180^\circ\) at a finite frequency.

---

### Experiment B3: Design of Lag Compensator Using MATLAB & Passive RC Verification

#### Aim
To design a phase-lag compensator to meet steady-state velocity error constant \(K_v\) and phase-margin specifications in MATLAB, and verify its Bode response using a passive RC network.

#### Passive Lag Network & Bode Signature

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="175" y="20" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">Passive Lag Compensator (&#946; &gt; 1)</text>
  <line x1="40" y1="74" x2="105" y2="74" stroke="currentColor" stroke-width="1.8"/>
  <rect x="105" y="64" width="60" height="20" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="135" y="57" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">R1</text>
  <line x1="165" y1="74" x2="295" y2="74" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="220" cy="74" r="3" fill="currentColor"/>
  <line x1="220" y1="74" x2="220" y2="92" stroke="currentColor" stroke-width="1.8"/>
  <rect x="210" y="92" width="20" height="36" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="196" y="114" font-size="10" fill="#10b981" font-weight="600" text-anchor="end">R2</text>
  <line x1="220" y1="128" x2="220" y2="140" stroke="currentColor" stroke-width="1.8"/>
  <line x1="205" y1="140" x2="235" y2="140" stroke="#f59e0b" stroke-width="2.4"/>
  <line x1="205" y1="148" x2="235" y2="148" stroke="#f59e0b" stroke-width="2.4"/>
  <text x="196" y="148" font-size="10" fill="#f59e0b" font-weight="600" text-anchor="end">C</text>
  <line x1="220" y1="148" x2="220" y2="170" stroke="currentColor" stroke-width="1.8"/>
  <line x1="40" y1="170" x2="295" y2="170" stroke="currentColor" stroke-width="1.8"/>
  <text x="34" y="124" font-size="10.5" fill="currentColor" text-anchor="end">Vi</text>
  <text x="303" y="124" font-size="10.5" fill="currentColor">Vo</text>
  <!-- Bode sketch -->
  <text x="530" y="20" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">Lag Bode: HF Attenuation (&#8722;20 log &#946;)</text>
  <line x1="375" y1="120" x2="675" y2="120" stroke="currentColor" stroke-width="1.2"/>
  <line x1="375" y1="45" x2="375" y2="180" stroke="currentColor" stroke-width="1.2"/>
  <path d="M375 56 L450 56 L555 96 L670 96" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <path d="M375 170 C430 170, 460 130, 502 130 C545 130, 575 170, 670 170" fill="none" stroke="#ef4444" stroke-width="2" transform="scale(1,-1) translate(0,-300)"/>
  <text x="450" y="48" font-size="9.5" fill="#3b82f6" text-anchor="middle">1/(&#946;T)</text>
  <text x="555" y="110" font-size="9.5" fill="#3b82f6" text-anchor="middle">1/T</text>
  <text x="640" y="88" font-size="9" fill="#3b82f6" text-anchor="middle">&#8722;20log&#946;</text>
  <text x="520" y="190" font-size="9.5" fill="#ef4444" text-anchor="middle">Phase dip (&#966; &lt; 0) placed well below &#969;gc,new</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure B3.1: Passive RC lag network and asymptotic Bode magnitude/phase characteristics showing high-frequency attenuation.</figcaption></figure>

#### Governing Transfer Function
$$G_c(s) = \frac{1 + sT}{1 + s\beta T}, \qquad \beta = \frac{R_1 + R_2}{R_2} > 1, \qquad T = R_2 C$$
Design procedure: (1) raise DC gain \(K\) to meet \(K_v\); (2) find \(\omega_{gc}'\) where \(\angle G_u(j\omega_{gc}') = -180^\circ + \text{PM}_{\text{req}} + 5^\circ\text{–}12^\circ\); (3) set \(\beta = |G_u(j\omega_{gc}')|\); (4) place zero \(1/T = 0.1\,\omega_{gc}'\) so phase lag is negligible at \(\omega_{gc}'\).

#### MATLAB Script & Observation Table
```matlab
% Exp B3: Lag Compensator for G(s) = K / [s(s+1)(s+4)] | Kv=5, PM>=40 deg
s = tf('s');
K = 20; G_u = K / (s*(s+1)*(s+4)); % Kv = 20/4 = 5
beta = 10; T = 10 / 0.55;          % wgc' ~ 0.55 rad/s, zero = 0.055 rad/s
Gc = (1 + T*s) / (1 + beta*T*s);
margin(G_u * Gc); grid on;
% Passive components: C = 10 uF -> R2 = T/C, R1 = (beta-1)*R2
```

| Freq \(f\) (Hz) | \(V_i\) (Vpp) | \(V_o\) (Vpp) | Gain (dB, sim) | Gain (dB, bench) | Phase (deg, bench) |
| --- | --- | --- | --- | --- | --- |
| 0.5 | 2.00 | 1.96 | \(-0.2\) | \(-0.2\) | \(-8^\circ\) |
| 5.0 | 2.00 | 0.90 | \(-6.9\) | \(-6.9\) | \(-52^\circ\) |
| 50.0 | 2.00 | 0.21 | \(-19.5\) | \(-19.6\) | \(-10^\circ\) |

#### Viva-Voce Q&A
1. **Why place the lag zero a decade below \(\omega_{gc}'\)?** So its negative phase contribution is \(\le 5.7^\circ\) at the new gain-crossover frequency.
2. **What is the main drawback of a lag compensator?** It reduces bandwidth and slows down the transient response.
3. **Does a lag compensator improve steady-state error?** Yes; it preserves high DC gain while attenuating mid/high frequencies to restore phase margin.

---

### Experiment B4: Design of Lead Compensator Using MATLAB & Passive RC Verification

#### Aim
To design a phase-lead compensator to improve transient speed and phase margin in MATLAB, and experimentally verify the frequency response of the passive RC lead circuit.

#### Passive Lead Network & Bode Signature

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="175" y="20" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">Passive Lead Compensator (&#945; &lt; 1)</text>
  <line x1="36" y1="90" x2="90" y2="90" stroke="currentColor" stroke-width="1.8"/>
  <!-- Parallel R1 || C -->
  <line x1="90" y1="62" x2="90" y2="118" stroke="currentColor" stroke-width="1.8"/>
  <line x1="90" y1="62" x2="115" y2="62" stroke="currentColor" stroke-width="1.8"/>
  <rect x="115" y="52" width="52" height="20" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="141" y="45" font-size="10" fill="#3b82f6" font-weight="600" text-anchor="middle">R1</text>
  <line x1="167" y1="62" x2="192" y2="62" stroke="currentColor" stroke-width="1.8"/>
  <line x1="90" y1="118" x2="136" y2="118" stroke="currentColor" stroke-width="1.8"/>
  <line x1="136" y1="104" x2="136" y2="132" stroke="#f59e0b" stroke-width="2.4"/>
  <line x1="145" y1="104" x2="145" y2="132" stroke="#f59e0b" stroke-width="2.4"/>
  <text x="141" y="148" font-size="10" fill="#f59e0b" font-weight="600" text-anchor="middle">C</text>
  <line x1="145" y1="118" x2="192" y2="118" stroke="currentColor" stroke-width="1.8"/>
  <line x1="192" y1="62" x2="192" y2="118" stroke="currentColor" stroke-width="1.8"/>
  <line x1="192" y1="90" x2="295" y2="90" stroke="currentColor" stroke-width="1.8"/>
  <line x1="238" y1="90" x2="238" y2="112" stroke="currentColor" stroke-width="1.8"/>
  <rect x="228" y="112" width="20" height="38" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="260" y="135" font-size="10" fill="#10b981" font-weight="600">R2</text>
  <line x1="238" y1="150" x2="238" y2="170" stroke="currentColor" stroke-width="1.8"/>
  <line x1="36" y1="170" x2="295" y2="170" stroke="currentColor" stroke-width="1.8"/>
  <text x="30" y="134" font-size="10.5" fill="currentColor" text-anchor="end">Vi</text>
  <text x="304" y="134" font-size="10.5" fill="currentColor">Vo</text>
  <!-- Bode sketch -->
  <text x="530" y="20" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">Lead Bode: Phase Boost &#966;m at &#969;m</text>
  <line x1="375" y1="115" x2="675" y2="115" stroke="currentColor" stroke-width="1.2"/>
  <line x1="375" y1="45" x2="375" y2="180" stroke="currentColor" stroke-width="1.2"/>
  <path d="M375 96 L450 96 L555 56 L670 56" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <path d="M375 170 C430 170, 460 128, 502 128 C545 128, 575 170, 670 170" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <text x="450" y="108" font-size="9.5" fill="#3b82f6" text-anchor="middle">1/T</text>
  <text x="555" y="48" font-size="9.5" fill="#3b82f6" text-anchor="middle">1/(&#945;T)</text>
  <text x="502" y="143" font-size="9.5" fill="#10b981" font-weight="600" text-anchor="middle">+&#966;m at &#969;m</text>
  <text x="520" y="191" font-size="9.5" fill="currentColor" text-anchor="middle">Frequency &#969; (log scale) &#8594;</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure B4.1: Passive RC lead network and Bode plot showing positive phase lead peak \(\phi_m\) at \(\omega_m = 1/(T\sqrt{\alpha})\).</figcaption></figure>

#### Governing Design Equations
$$G_c(s) = \alpha\frac{1 + sT}{1 + s\alpha T}, \qquad \alpha = \frac{R_2}{R_1 + R_2} < 1, \qquad T = R_1 C$$
$$\sin\phi_m = \frac{1 - \alpha}{1 + \alpha} \iff \alpha = \frac{1 - \sin\phi_m}{1 + \sin\phi_m}, \qquad \omega_m = \frac{1}{T\sqrt{\alpha}}$$
Include an amplifier of gain \(1/\alpha\) in series to compensate the passive DC attenuation \(\alpha\).

#### MATLAB Script & Observation Table
```matlab
% Exp B4: Lead Compensator for G(s) = 4 / [s(s+2)] | Kv=20, PM>=50 deg
s = tf('s');
K = 10; G_u = K * 4 / (s*(s+2));       % Kv = 20
phi_m = 45 * pi/180;                   % Add ~5 deg safety margin
alpha = (1 - sin(phi_m)) / (1 + sin(phi_m));
[mag, ~, w] = bode(G_u, logspace(0, 2, 1000));
[~, idx] = min(abs(20*log10(squeeze(mag)) + 20*log10(1/sqrt(alpha))));
wm = w(idx); T = 1 / (wm * sqrt(alpha));
Gc = (1 + T*s) / (1 + alpha*T*s);      % Includes 1/alpha pre-gain
margin(G_u * Gc); grid on;
```

| \(\phi_m\) Target | \(\alpha\) | \(\omega_m\) (rad/s) | \(T\) (s) | Uncomp. PM | Comp. PM |
| --- | --- | --- | --- | --- | --- |
| \(45^\circ\) | 0.172 | 9.0 | 0.268 | \(17.9^\circ\) | \(51.2^\circ\) |

#### Viva-Voce Q&A
1. **What is the practical maximum phase lead obtainable from a single passive RC stage?** About \(60^\circ\)–\(65^\circ\); beyond that \(\alpha\) becomes too small, amplifying high-frequency noise. Cascade two stages for larger lead.
2. **How does a lead compensator affect bandwidth and settling time?** It increases bandwidth \(\omega_{BW}\) and speeds up transient response (smaller \(t_r, t_s\)).
3. **Why is an extra gain factor \(1/\alpha\) added to a passive lead compensator?** To restore the DC gain dropped by the resistive divider \(R_2/(R_1+R_2)\).

---

### Experiment B5: Design of PD, PI and PID Controllers Using MATLAB

#### Aim
To design and compare P, PI, PD, and PID controllers for a third-order plant using MATLAB (`pidtune` / Ziegler–Nichols), evaluating step tracking, overshoot, settling time, and steady-state error.

#### Controller Block & Root-Locus / Step Comparison

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="360" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Step Response Comparison: P vs PI vs PD vs PID on Third-Order Plant</text>
  <line x1="72" y1="186" x2="650" y2="186" stroke="currentColor" stroke-width="1.5"/>
  <line x1="72" y1="38" x2="72" y2="186" stroke="currentColor" stroke-width="1.5"/>
  <line x1="72" y1="96" x2="650" y2="96" stroke="currentColor" stroke-width="1" stroke-dasharray="4,4" opacity="0.6"/>
  <text x="64" y="100" font-size="9.5" fill="currentColor" text-anchor="end">1.0</text>
  <!-- P only: steady offset below 1 -->
  <path d="M72 186 C115 186, 155 110, 210 116 C265 122, 310 130, 640 128" fill="none" stroke="#f59e0b" stroke-width="2.1" stroke-dasharray="6,3"/>
  <!-- PI: zero offset, higher overshoot, slower -->
  <path d="M72 186 C115 186, 145 58, 185 62 C225 66, 260 118, 315 104 C370 90, 440 96, 640 96" fill="none" stroke="#ef4444" stroke-width="2.1"/>
  <!-- PD: fast damped, still offset -->
  <path d="M72 186 C108 186, 138 118, 195 120 C275 122, 420 122, 640 122" fill="none" stroke="#8b5cf6" stroke-width="2.1" stroke-dasharray="3,3"/>
  <!-- PID: fast, small overshoot, zero offset -->
  <path d="M72 186 C102 186, 128 84, 162 88 C196 92, 235 98, 640 96" fill="none" stroke="#10b981" stroke-width="2.5"/>
  <text x="530" y="140" font-size="9.5" fill="#f59e0b">P / PD: offset &#8800; 0</text>
  <text x="200" y="54" font-size="9.5" fill="#ef4444">PI: zero error, larger Mp</text>
  <text x="260" y="84" font-size="9.5" fill="#10b981" font-weight="700">PID: fast + damped + zero error</text>
  <text x="360" y="212" font-size="10.5" fill="currentColor" text-anchor="middle">Time t (s) &#8594;</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure B5.1: Closed-loop step response comparison of P, PI, PD, and PID controllers.</figcaption></figure>

#### MATLAB Script & Observation Table
```matlab
% Exp B5: PD, PI, PID Control for G(s) = 1 / [(s+1)(s+2)(s+5)]
s = tf('s');
Gp = 1 / ((s+1)*(s+2)*(s+5));

C_p   = pid(20, 0, 0);
C_pd  = pid(35, 0, 12);
C_pi  = pid(18, 10, 0);
C_pid = pidtune(Gp, 'PID'); % Or manually: pid(32, 28, 9)

step(feedback(C_p*Gp,1), feedback(C_pd*Gp,1), ...
     feedback(C_pi*Gp,1), feedback(C_pid*Gp,1), 10);
grid on; legend('P','PD','PI','PID'); title('PID Family Comparison');
```

| Controller | \(K_p\) | \(K_i\) | \(K_d\) | \(\%M_p\) | \(t_s\) (2%, s) | \(e_{ss}\) |
| --- | --- | --- | --- | --- | --- | --- |
| P | 20 | 0 | 0 | 12.1% | 3.4 | 0.333 |
| PD | 35 | 0 | 12 | 4.8% | 1.9 | 0.222 |
| PI | 18 | 10 | 0 | 34.6% | 6.2 | 0.000 |
| PID | 32 | 28 | 9 | 8.5% | 2.1 | 0.000 |

#### Viva-Voce Q&A
1. **What poles/zeros does a PID controller add to the open loop?** One pole at the origin (integrator) and two zeros (real or complex) in the left-half plane.
2. **Why is a first-order filter \(N/(1 + N/s)\) used with the derivative term?** Pure differentiation is improper and amplifies high-frequency measurement noise infinitely.
3. **Compare root-locus effects of PI vs PD.** PI adds a pole at \(s=0\) (degrading stability slightly for zero steady-state error); PD adds a zero that pulls branches leftward toward higher damping.

---

### Experiment B6: State Variable Analysis of Inverted Pendulum Using MATLAB

#### Aim
To formulate the linearized state-space model \((A, B, C, D)\) of a cart–inverted pendulum in MATLAB, test **open-loop stability**, **controllability**, and **observability**, and design a full-state feedback regulator using **pole placement** (`place`) and **LQR** (`lqr`).

#### State-Feedback Block Diagram

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="b6arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="360" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Full-State Feedback Control (u = r&#183;N&#772; &#8722; Kx)</text>
  <text x="20" y="84" font-size="11" fill="#3b82f6" font-weight="600">r(t)</text>
  <line x1="48" y1="80" x2="86" y2="80" stroke="currentColor" stroke-width="1.6" marker-end="url(#b6arr)"/>
  <circle cx="102" cy="80" r="15" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="96" y="76" font-size="10" fill="currentColor">+</text>
  <text x="99" y="91" font-size="11" fill="#ef4444">&#8722;</text>
  <line x1="117" y1="80" x2="178" y2="80" stroke="currentColor" stroke-width="1.6" marker-end="url(#b6arr)"/>
  <text x="147" y="70" font-size="10" fill="currentColor" text-anchor="middle">u(t)</text>
  <rect x="180" y="54" width="176" height="52" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="268" y="76" font-size="11" fill="currentColor" font-weight="700" text-anchor="middle">x&#775; = Ax + Bu</text>
  <text x="268" y="94" font-size="9.5" fill="currentColor" text-anchor="middle">x = [x, x&#775;, &#952;, &#952;&#775;]&#7488;</text>
  <line x1="356" y1="80" x2="438" y2="80" stroke="currentColor" stroke-width="1.6" marker-end="url(#b6arr)"/>
  <text x="396" y="70" font-size="10" fill="currentColor" text-anchor="middle">x(t)</text>
  <rect x="440" y="54" width="90" height="52" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="485" y="84" font-size="11" fill="currentColor" font-weight="700" text-anchor="middle">y = Cx</text>
  <line x1="530" y1="80" x2="640" y2="80" stroke="currentColor" stroke-width="1.6" marker-end="url(#b6arr)"/>
  <text x="652" y="84" font-size="11" fill="#8b5cf6" font-weight="600">[x, &#952;]&#7488;</text>
  <!-- State feedback K -->
  <circle cx="396" cy="80" r="3" fill="currentColor"/>
  <path d="M396 80 L396 150 L292 150" fill="none" stroke="#ef4444" stroke-width="1.6" marker-end="url(#b6arr)"/>
  <rect x="202" y="130" width="88" height="40" rx="6" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="246" y="154" font-size="11" fill="#ef4444" font-weight="700" text-anchor="middle">Gain K</text>
  <path d="M202 150 L102 150 L102 97" fill="none" stroke="#ef4444" stroke-width="1.6" marker-end="url(#b6arr)"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure B6.1: Full-state feedback regulator structure placing closed-loop eigenvalues of \((A - BK)\) in the open left-half plane.</figcaption></figure>

#### Governing State-Space Matrices
With \(x = [p,\ \dot p,\ \theta,\ \dot\theta]^T\) and \(q = I(M+m) + Mml^2\):
$$A = \begin{bmatrix}0 & 1 & 0 & 0 \\ 0 & -\frac{(I+ml^2)b}{q} & \frac{m^2gl^2}{q} & 0 \\ 0 & 0 & 0 & 1 \\ 0 & -\frac{mlb}{q} & \frac{mgl(M+m)}{q} & 0\end{bmatrix}, \qquad B = \begin{bmatrix}0 \\ \frac{I+ml^2}{q} \\ 0 \\ \frac{ml}{q}\end{bmatrix}, \qquad C = \begin{bmatrix}1&0&0&0\\0&0&1&0\end{bmatrix}$$

#### MATLAB Script
```matlab
% Exp B6: State-Space Analysis, Controllability, Observability & LQR
M = 0.5; m = 0.2; b = 0.1; I = 0.006; g = 9.8; l = 0.3;
p = I*(M+m) + M*m*l^2;
A = [0 1 0 0; 0 -(I+m*l^2)*b/p (m^2*g*l^2)/p 0;
     0 0 0 1; 0 -(m*l*b)/p m*g*l*(M+m)/p 0];
B = [0; (I+m*l^2)/p; 0; m*l/p];
C = [1 0 0 0; 0 0 1 0]; D = [0; 0];

disp('Open-loop poles:'); disp(eig(A).');
disp(['Rank(ctrb) = ', num2str(rank(ctrb(A,B))), ' | Rank(obsv) = ', num2str(rank(obsv(A,C)))]);

Q = diag([100, 1, 1000, 10]); R = 1;
K_lqr = lqr(A, B, Q, R);
sys_cl = ss(A - B*K_lqr, B, C, D);
initial(sys_cl, [0; 0; 0.15; 0], 4); grid on; title('LQR Upright Stabilization (\theta_0 = 0.15 rad)');
```

#### Expected Summary Table

| Metric | Open-Loop | LQR Closed-Loop |
| --- | --- | --- |
| Eigenvalues | \(0,\ -0.143,\ -5.604,\ \mathbf{+5.565}\) | All strictly in LHP (\(\text{Re}(\lambda) < 0\)) |
| Controllability / Observability | \(\text{rank}(\mathcal{C}) = 4,\ \text{rank}(\mathcal{O}) = 4\) | Stabilizable & detectable |
| Initial tilt \(\theta_0 = 8.6^\circ\) | Exponentially diverges | Settles to \(0^\circ\) in ~1.5 s |

#### Viva-Voce Q&A
1. **What is the difference between pole placement and LQR?** Pole placement enforces exact closed-loop eigenvalues directly, whereas LQR minimizes the quadratic cost \(J = \int_0^\infty (x^T Q x + u^T R u)\,dt\) to balance error against actuator effort.
2. **If not all states are measured, how is \(u = -Kx\) implemented?** Using a Luenberger state observer \(\dot{\hat x} = A\hat x + Bu + L(y - C\hat x)\) (valid by the Separation Principle).
3. **Why does observability hold even when measuring only cart position \(x\)?** The pendulum coupling enters through \(A\); checking `rank(obsv(A, [1 0 0 0]))` returns 4.

---

### Experiment B7: Simulation of Transfer Function and State-Space Models Using Simulink

#### Aim
To construct, simulate, and compare equivalent **Transfer Function (TF)** and **State-Space (SS)** block models of a conceptual mechanical/RLC system in Simulink using the same step input and initial conditions.

#### Simulink Model Architecture

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 195" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="b7arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="360" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Simulink Parallel Verification: Transfer Function vs State-Space vs Integrator Chain</text>
  <rect x="28" y="80" width="84" height="44" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="70" y="106" font-size="10.5" fill="currentColor" font-weight="600" text-anchor="middle">Step u(t)</text>
  <line x1="112" y1="102" x2="170" y2="102" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="170" cy="102" r="3" fill="currentColor"/>
  <!-- Branch 1: TF -->
  <path d="M170 102 L170 58 L242 58" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#b7arr)"/>
  <rect x="244" y="38" width="168" height="40" rx="5" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="328" y="62" font-size="10" fill="currentColor" font-weight="600" text-anchor="middle">TF: 1 / (Js&#178; + Bs + K)</text>
  <path d="M412 58 L508 58 L508 92" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#b7arr)"/>
  <!-- Branch 2: SS -->
  <line x1="170" y1="102" x2="242" y2="102" stroke="currentColor" stroke-width="1.6" marker-end="url(#b7arr)"/>
  <rect x="244" y="84" width="168" height="36" rx="5" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="328" y="106" font-size="10" fill="currentColor" font-weight="600" text-anchor="middle">State-Space (A,B,C,D)</text>
  <line x1="412" y1="102" x2="494" y2="102" stroke="currentColor" stroke-width="1.6" marker-end="url(#b7arr)"/>
  <!-- Branch 3: All-integrator -->
  <path d="M170 102 L170 148 L242 148" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#b7arr)"/>
  <rect x="244" y="130" width="168" height="36" rx="5" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="328" y="152" font-size="10" fill="currentColor" font-weight="600" text-anchor="middle">1/s &#8594; 1/s + Feedback</text>
  <path d="M412 148 L508 148 L508 112" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#b7arr)"/>
  <!-- Mux + Scope -->
  <rect x="496" y="82" width="18" height="40" fill="currentColor"/>
  <line x1="514" y1="102" x2="564" y2="102" stroke="currentColor" stroke-width="1.6" marker-end="url(#b7arr)"/>
  <rect x="566" y="76" width="118" height="52" rx="6" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="625" y="99" font-size="10.5" fill="#ef4444" font-weight="700" text-anchor="middle">Scope / Error</text>
  <text x="625" y="115" font-size="9" fill="currentColor" text-anchor="middle">&#8214;y_tf &#8722; y_ss&#8214; &#8776; 0</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure B7.1: Parallel Simulink verification harness comparing Transfer Function, State-Space, and explicit integrator realizations.</figcaption></figure>

#### Governing Model & Script Validation
Mass–spring–damper (\(M = 2\ \text{kg},\ B = 1.6\ \text{N·s/m},\ K = 8\ \text{N/m}\)):
$$G(s) = \frac{1}{2s^2 + 1.6s + 8}, \qquad A = \begin{bmatrix}0 & 1 \\ -4 & -0.8\end{bmatrix},\quad B = \begin{bmatrix}0 \\ 0.5\end{bmatrix},\quad C = \begin{bmatrix}1 & 0\end{bmatrix},\quad D = 0$$

```matlab
% Exp B7: Verify Zero Difference Between TF and SS Models
[A, B, C, D] = tf2ss(1, [2, 1.6, 8]);
t = 0:0.01:10;
[y_tf, ~] = step(tf(1, [2, 1.6, 8]), t);
[y_ss, ~] = step(ss(A, B, C, D), t);
fprintf('Max |y_tf - y_ss| = %.3e\n', max(abs(y_tf - y_ss)));
```

#### Viva-Voce Q&A
1. **Which model accepts non-zero initial conditions directly in Simulink?** The **State-Space** (and integrator-chain) blocks; the standard `Transfer Fcn` block assumes zero initial conditions.
2. **Which Simulink solver suits stiff electrical/control models?** `ode15s` or `ode23t` (variable-step stiff solvers) instead of `ode45`.
3. **Why is `tf2ss` output not unique?** State-space realizations are invariant up to any invertible similarity transformation \(\tilde x = P x\).

---

### Experiment B8: Simulation and Analysis of Nonlinear and Discrete-Time Systems Using Simulink

#### Aim
To simulate (a) a **nonlinear feedback loop** containing actuator saturation / dead-zone / relay (limit-cycle observation) and (b) a **discrete-time (sampled-data) loop** comparing Zero-Order Hold (ZOH) step responses across sampling periods \(T_s\).

#### Simulink Block Diagrams

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="b8arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="360" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Nonlinear Loop (Relay/Saturation) &amp; Discrete-Time Sampled Loop</text>
  <!-- Top row: Nonlinear -->
  <text x="20" y="68" font-size="10.5" fill="#ef4444" font-weight="700">Nonlinear:</text>
  <circle cx="112" cy="64" r="13" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="125" y1="64" x2="178" y2="64" stroke="currentColor" stroke-width="1.5" marker-end="url(#b8arr)"/>
  <rect x="180" y="44" width="128" height="40" rx="5" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="244" y="68" font-size="10" fill="#ef4444" font-weight="600" text-anchor="middle">Saturation / Relay</text>
  <line x1="308" y1="64" x2="366" y2="64" stroke="currentColor" stroke-width="1.5" marker-end="url(#b8arr)"/>
  <rect x="368" y="44" width="150" height="40" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="443" y="68" font-size="10" fill="currentColor" font-weight="600" text-anchor="middle">K / [s(s+1)(0.5s+1)]</text>
  <path d="M518 64 L570 64 L570 98 L112 98 L112 78" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#b8arr)"/>
  <text x="582" y="68" font-size="9.5" fill="#ef4444">Limit cycle</text>
  <!-- Bottom row: Discrete -->
  <text x="20" y="146" font-size="10.5" fill="#10b981" font-weight="700">Discrete:</text>
  <circle cx="112" cy="142" r="13" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="125" y1="142" x2="178" y2="142" stroke="currentColor" stroke-width="1.5" marker-end="url(#b8arr)"/>
  <rect x="180" y="122" width="128" height="40" rx="5" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="244" y="146" font-size="10" fill="#10b981" font-weight="600" text-anchor="middle">ZOH (Ts) + D(z)</text>
  <line x1="308" y1="142" x2="366" y2="142" stroke="currentColor" stroke-width="1.5" marker-end="url(#b8arr)"/>
  <rect x="368" y="122" width="150" height="40" rx="5" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="443" y="146" font-size="10" fill="currentColor" font-weight="600" text-anchor="middle">Continuous G(s)</text>
  <path d="M518 142 L570 142 L570 176 L112 176 L112 156" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#b8arr)"/>
  <text x="582" y="146" font-size="9.5" fill="#10b981">z-plane poles</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure B8.1: Top — Nonlinear relay/saturation loop exhibiting limit-cycle oscillations. Bottom — Sampled-data discrete feedback loop with ZOH.</figcaption></figure>

#### Governing Discrete Transformation & MATLAB Script
$$G(z) = (1 - z^{-1})\,\mathcal{Z}\!\left\{\frac{G(s)}{s}\right\}, \qquad \text{Stability: } |z_i| < 1 \text{ (inside unit circle)}$$

```matlab
% Exp B8: Discrete-Time Stability vs Sampling Period Ts
s = tf('s');
Gp = 1 / (s*(s + 1));
for Ts = [0.1, 0.5, 1.0, 2.0]
    Gz = c2d(Gp, Ts, 'zoh');
    Tz = feedback(Gz, 1);
    fprintf('Ts=%.1f s | max|pole| = %.4f\n', Ts, max(abs(pole(Tz))));
    step(Tz, 15); hold on;
end
grid on; legend('Ts=0.1s','Ts=0.5s','Ts=1.0s','Ts=2.0s');
title('Effect of Sampling Period T_s on Unity-Feedback Stability');
```

#### Viva-Voce Q&A
1. **Why does increasing sampling period \(T_s\) destabilize a discrete feedback loop?** ZOH introduces an effective half-sample phase lag \(\omega T_s/2\) that erodes phase margin and pushes closed-loop \(z\)-poles toward/outside the unit circle.
2. **What is a limit cycle in a nonlinear system?** A self-sustained periodic oscillation whose amplitude and frequency are determined by the nonlinearity itself rather than initial conditions (analyzed via Describing Functions).
3. **Rule of thumb for choosing \(T_s\) in digital control?** Sample at \(10\times\)–\(20\times\) the closed-loop bandwidth (\(\omega_s \ge 10\,\omega_{BW}\)).

---

### Experiment B9: Analysis of DC and AC Circuits Using PSpice (Independent & Dependent Sources)

#### Aim
To simulate and verify DC bias point (`.OP`), Thevenin/Norton equivalents (`.TF`), and AC steady-state phasor response (`.AC`) for linear circuits containing both **independent** and **dependent (VCVS/VCCS/CCCS)** sources using PSpice.

#### Test Circuit & Frequency Response

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="360" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">PSpice Test Network: RLC + Dependent Voltage Source (VCVS: E1 = 2&#183;V(2))</text>
  <!-- Left ground loop -->
  <line x1="75" y1="165" x2="640" y2="165" stroke="currentColor" stroke-width="1.8"/>
  <!-- Independent source Vin -->
  <circle cx="95" cy="112" r="20" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2"/>
  <text x="95" y="109" font-size="11" fill="#3b82f6" font-weight="700" text-anchor="middle">+</text>
  <text x="95" y="124" font-size="11" fill="#3b82f6" font-weight="700" text-anchor="middle">&#8722;</text>
  <text x="64" y="116" font-size="10" fill="#3b82f6" text-anchor="end">Vin</text>
  <line x1="95" y1="132" x2="95" y2="165" stroke="currentColor" stroke-width="1.8"/>
  <line x1="95" y1="92" x2="95" y2="62" stroke="currentColor" stroke-width="1.8"/>
  <line x1="95" y1="62" x2="170" y2="62" stroke="currentColor" stroke-width="1.8"/>
  <text x="108" y="54" font-size="9.5" fill="currentColor">Node 1</text>
  <!-- R1 -->
  <rect x="170" y="52" width="60" height="20" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="200" y="45" font-size="10" fill="#10b981" text-anchor="middle">R1 = 1k</text>
  <line x1="230" y1="62" x2="355" y2="62" stroke="currentColor" stroke-width="1.8"/>
  <text x="292" y="54" font-size="9.5" fill="currentColor" text-anchor="middle">Node 2</text>
  <!-- Shunt C1 at node 2 -->
  <circle cx="292" cy="62" r="3" fill="currentColor"/>
  <line x1="292" y1="62" x2="292" y2="104" stroke="currentColor" stroke-width="1.8"/>
  <line x1="274" y1="104" x2="310" y2="104" stroke="#f59e0b" stroke-width="2.5"/>
  <line x1="274" y1="113" x2="310" y2="113" stroke="#f59e0b" stroke-width="2.5"/>
  <text x="318" y="112" font-size="10" fill="#f59e0b">C1 = 1uF</text>
  <line x1="292" y1="113" x2="292" y2="165" stroke="currentColor" stroke-width="1.8"/>
  <!-- Dependent VCVS diamond E1 -->
  <polygon points="440,86 464,112 440,138 416,112" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="2"/>
  <text x="440" y="110" font-size="9.5" fill="#8b5cf6" font-weight="700" text-anchor="middle">E1</text>
  <text x="440" y="122" font-size="8.5" fill="#8b5cf6" text-anchor="middle">2&#183;V(2)</text>
  <line x1="440" y1="138" x2="440" y2="165" stroke="currentColor" stroke-width="1.8"/>
  <line x1="440" y1="86" x2="440" y2="62" stroke="currentColor" stroke-width="1.8"/>
  <line x1="440" y1="62" x2="565" y2="62" stroke="currentColor" stroke-width="1.8"/>
  <text x="502" y="54" font-size="9.5" fill="currentColor" text-anchor="middle">Node 3 (Vout)</text>
  <!-- Load RL -->
  <line x1="565" y1="62" x2="565" y2="92" stroke="currentColor" stroke-width="1.8"/>
  <rect x="555" y="92" width="20" height="44" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="585" y="118" font-size="10" fill="#ef4444">RL = 2k</text>
  <line x1="565" y1="136" x2="565" y2="165" stroke="currentColor" stroke-width="1.8"/>
  <!-- GND -->
  <text x="360" y="185" font-size="9.5" fill="currentColor" text-anchor="middle">Node 0 (Reference Ground — Mandatory in every PSpice netlist)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure B9.1: Active RC circuit with independent voltage source \(V_{\text{in}}\) and voltage-controlled voltage source (VCVS) \(E_1 = 2V(2)\).</figcaption></figure>

#### Complete PSpice Netlist (`.cir`)
```spice
* Exp B9: DC Bias Point & AC Frequency Sweep with Dependent Source
VIN  1 0 DC 5 AC 1
R1   1 2 1k
C1   2 0 1u
E1   3 0 2 0 2.0      ; VCVS: V(3,0) = 2.0 * V(2,0)
RL   3 0 2k

.OP                   ; DC operating point
.TF V(3) VIN          ; DC small-signal gain, Rin, Rout
.AC DEC 20 1 100k     ; AC sweep 1 Hz to 100 kHz
.PRINT AC VM(3) VP(3)
.PROBE
.END
```

#### Expected Observation Table

| Analysis | Node 2 \(V(2)\) | Node 3 \(V(3)\) | Gain \(V(3)/V_{\text{in}}\) | Phase \(\angle V(3)\) |
| --- | --- | --- | --- | --- |
| DC (`.OP`) | 5.00 V | 10.00 V | 2.00 V/V | \(0^\circ\) |
| AC at \(f_c = 159.2\ \text{Hz}\) | 0.707 V | 1.414 V | 1.414 V/V (+3 dB) | \(-45^\circ\) |

#### Viva-Voce Q&A
1. **What are the four PSpice dependent source element prefixes?** `E` (VCVS), `G` (VCCS), `H` (CCVS), and `F` (CCCS).
2. **Why is node `0` mandatory in every PSpice simulation?** SPICE solves nodal equations \(YV = I\); without a reference ground node `0`, the admittance matrix \(Y\) is singular and cannot be inverted.
3. **What does the `.TF V(out) Vin` directive compute?** Exact DC small-signal transfer ratio, input resistance seen by `Vin`, and output (Thevenin) resistance at `V(out)`.

---

### Experiment B10: Analysis of BJT / MOSFET Circuits Using PSpice

#### Aim
To simulate the output/transfer characteristics (`.DC`), bias point (`.OP`), AC small-signal voltage gain, bandwidth (`.AC`), and transient output waveform (`.TRAN`) of a **Common-Emitter (CE) BJT amplifier** and a **Common-Source (CS) MOSFET amplifier** in PSpice.

#### CE BJT Amplifier Schematic

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="360" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">PSpice Common-Emitter BJT Amplifier (Voltage-Divider Bias, Q2N2222)</text>
  <!-- VCC rail -->
  <line x1="210" y1="44" x2="430" y2="44" stroke="#ef4444" stroke-width="2"/>
  <text x="320" y="38" font-size="10.5" fill="#ef4444" font-weight="700" text-anchor="middle">VCC = +12 V</text>
  <!-- R1, R2 divider -->
  <line x1="230" y1="44" x2="230" y2="62" stroke="currentColor" stroke-width="1.6"/>
  <rect x="220" y="62" width="20" height="36" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="212" y="84" font-size="9.5" fill="#3b82f6" text-anchor="end">R1 33k</text>
  <line x1="230" y1="98" x2="230" y2="132" stroke="currentColor" stroke-width="1.6"/>
  <rect x="220" y="132" width="20" height="36" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="212" y="154" font-size="9.5" fill="#3b82f6" text-anchor="end">R2 10k</text>
  <line x1="230" y1="168" x2="230" y2="196" stroke="currentColor" stroke-width="1.6"/>
  <!-- Input coupling -->
  <line x1="78" y1="116" x2="144" y2="116" stroke="currentColor" stroke-width="1.6"/>
  <line x1="144" y1="104" x2="144" y2="128" stroke="#f59e0b" stroke-width="2.2"/>
  <line x1="152" y1="104" x2="152" y2="128" stroke="#f59e0b" stroke-width="2.2"/>
  <text x="148" y="96" font-size="9.5" fill="#f59e0b" text-anchor="middle">Cin 10u</text>
  <line x1="152" y1="116" x2="296" y2="116" stroke="currentColor" stroke-width="1.6"/>
  <text x="72" y="120" font-size="10" fill="currentColor" text-anchor="end">Vs</text>
  <!-- BJT symbol -->
  <circle cx="316" cy="116" r="24" fill="rgba(139,92,246,0.08)" stroke="#8b5cf6" stroke-width="1.6"/>
  <line x1="306" y1="100" x2="306" y2="132" stroke="#8b5cf6" stroke-width="2.4"/>
  <line x1="306" y1="108" x2="332" y2="92" stroke="#8b5cf6" stroke-width="1.8"/>
  <line x1="306" y1="124" x2="332" y2="140" stroke="#8b5cf6" stroke-width="1.8"/>
  <!-- RC -->
  <line x1="332" y1="92" x2="332" y2="86" stroke="currentColor" stroke-width="1.6"/>
  <rect x="322" y="54" width="20" height="32" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
  <text x="350" y="74" font-size="9.5" fill="#10b981">RC 2.2k</text>
  <line x1="332" y1="44" x2="332" y2="54" stroke="currentColor" stroke-width="1.6"/>
  <!-- RE || CE -->
  <line x1="332" y1="140" x2="332" y2="146" stroke="currentColor" stroke-width="1.6"/>
  <rect x="322" y="146" width="20" height="34" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
  <text x="315" y="166" font-size="9.5" fill="#10b981" text-anchor="end">RE 1k</text>
  <line x1="332" y1="180" x2="332" y2="196" stroke="currentColor" stroke-width="1.6"/>
  <line x1="332" y1="143" x2="386" y2="143" stroke="currentColor" stroke-width="1.4"/>
  <line x1="374" y1="160" x2="398" y2="160" stroke="#f59e0b" stroke-width="2.2"/>
  <line x1="374" y1="168" x2="398" y2="168" stroke="#f59e0b" stroke-width="2.2"/>
  <line x1="386" y1="143" x2="386" y2="160" stroke="currentColor" stroke-width="1.4"/>
  <line x1="386" y1="168" x2="386" y2="196" stroke="currentColor" stroke-width="1.4"/>
  <text x="405" y="168" font-size="9.5" fill="#f59e0b">CE 100u</text>
  <!-- Output coupling -->
  <line x1="332" y1="90" x2="462" y2="90" stroke="currentColor" stroke-width="1.6"/>
  <line x1="462" y1="78" x2="462" y2="102" stroke="#f59e0b" stroke-width="2.2"/>
  <line x1="470" y1="78" x2="470" y2="102" stroke="#f59e0b" stroke-width="2.2"/>
  <text x="466" y="70" font-size="9.5" fill="#f59e0b" text-anchor="middle">Cout 10u</text>
  <line x1="470" y1="90" x2="548" y2="90" stroke="currentColor" stroke-width="1.6"/>
  <rect x="538" y="114" width="20" height="44" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.6"/>
  <line x1="548" y1="90" x2="548" y2="114" stroke="currentColor" stroke-width="1.6"/>
  <line x1="548" y1="158" x2="548" y2="196" stroke="currentColor" stroke-width="1.6"/>
  <text x="568" y="140" font-size="10" fill="#ef4444">RL 10k</text>
  <text x="562" y="94" font-size="10.5" fill="currentColor" font-weight="600">Vout</text>
  <!-- Ground bar -->
  <line x1="200" y1="196" x2="590" y2="196" stroke="currentColor" stroke-width="2"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure B10.1: Common-emitter BJT amplifier circuit used for PSpice DC bias, AC gain-bandwidth, and transient distortion analysis.</figcaption></figure>

#### Complete PSpice Netlist (BJT CE Amplifier + MOSFET Option)
```spice
* Exp B10: Common-Emitter BJT Amplifier (Q2N2222)
VCC  10 0 DC 12
VS   1  0 SIN(0 10m 1k) AC 10m
CIN  1  2 10u
R1   10 2 33k
R2   2  0 10k
RC   10 3 2.2k
RE   4  0 1k
CE   4  0 100u
Q1   3  2 4 Q2N2222
COUT 3  5 10u
RL   5  0 10k

.MODEL Q2N2222 NPN(IS=1E-14 BF=200 VAF=100)
.OP
.AC DEC 20 10 10MEG
.TRAN 5u 5m
.PROBE
.END

* MOSFET Common-Source Alternative: M1 drain gate source source NMOS1 W=10u L=1u
* .MODEL NMOS1 NMOS(LEVEL=1 VTO=1.2 KP=200u LAMBDA=0.02)
```

#### Expected Performance Table

| Parameter | CE BJT (with \(C_E\)) | CE BJT (without \(C_E\)) |
| --- | --- | --- |
| Quiescent \(I_C\) / \(V_{CE}\) | \(1.98\ \text{mA}\ /\ 5.66\ \text{V}\) | \(1.98\ \text{mA}\ /\ 5.66\ \text{V}\) |
| Midband Gain \(|A_v|\) | \(\approx 135\ (42.6\ \text{dB})\) | \(\approx 1.8\ (5.1\ \text{dB})\) |
| Phase Shift at 1 kHz | \(180^\circ\) (inverting) | \(180^\circ\) (inverting) |

#### Viva-Voce Q&A
1. **What happens to midband gain and linearity when bypass capacitor \(C_E\) is removed?** Gain drops dramatically to \(\approx R_C / R_E\), while bandwidth, input impedance, and THD linearity all improve due to negative current-series feedback.
2. **Which PSpice command generates transistor \(I_D\text{–}V_{DS}\) output curves?** A nested `.DC VDS 0 10 0.1 VGS 1 5 1` sweep.
3. **Why check `.OP` before trusting `.AC` results?** PSpice linearizes the nonlinear BJT/MOSFET around its DC operating point; if the transistor is cut off or saturated, the AC gain will be near zero.

---

## References

1. Richard C. Dorf and Robert H. Bishop, Modern Control Systems,Eleventh Edition,
Pearson Educatio,n2009.
2. Katsuhiko Ogatta, Modern Contro Engineering,Fourth Edition, Pearson
Education,2002.
3. Muhammad H. Rashid, Introduction to PSpice Using Orcad for Circuits and
Electronics, Third Edition,PHI2009.
4. R.K. Bansal,A.K. Goel,M.K Sharma,MATLAB and Its Application in
Engimneering, Second edition, Pearson,2010.

## Notes & Resources

- **Lab Record Submission Checklist:** Every completed experiment entry must include signed raw observation sheet, neat hand-drawn/printed response plots with labelled axes and units, sample calculation steps, error analysis (theoretical vs simulated/experimental), and final **Result** statement.
- **Recommended Open-Source Alternatives:** GNU Octave (`pkg load control`) for MATLAB scripts; LTspice / ngspice for PSpice `.cir` netlists.
