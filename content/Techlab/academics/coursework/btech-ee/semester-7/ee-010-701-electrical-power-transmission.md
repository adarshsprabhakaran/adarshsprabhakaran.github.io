---
title: "EE 010 701 — Electrical Power Transmission"
linkTitle: "Electrical Power Transmission"
weight: 10
description: "MGU B.Tech EE (2010 Scheme) · Semester 7 · EE 010 701 — Electrical Power Transmission (4 credits)."
tags: ["B.Tech EE", "Semester 7", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 701`
- **Semester:** Semester 7
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hours tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 66–67)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To impart knowledge about electrical transmission systems

---

### Module I — (10 hours)

Transmission Line Parameters: Inductance of single phase two wire line – inductance of
composite conductor lines – inductance of three phase lines – double circuit three phase lines
– bundled conductors – resistance – skin effect and proximity effect – magnetic field
induction – capacitance of two wire line – capacitance of a three phase line with equilateral
spacing and unsymmetrical spacing – transposition of lines – effect of earth on capacitance –
method of GMD – electrostatic induction

#### 1.1 Resistance, Skin Effect & Proximity Effect
The DC resistance of a solid cylindrical conductor of length \(l\), resistivity \(\rho\), and cross-sectional area \(A\) is:
$$R_{\text{dc}} = \frac{\rho l}{A} \quad (\Omega)$$
Conductors used in overhead lines (AAC, AAAC, ACSR) are stranded, which increases the actual wire length by roughly \(1\text{–}2\%\) (spiraling factor). Temperature dependence follows \(R_2 = R_1 \frac{T_0 + t_2}{T_0 + t_1}\), where \(T_0 \approx 228^\circ\text{C}\) for hard-drawn aluminum and \(234.5^\circ\text{C}\) for annealed copper.

- **Skin Effect:** Under alternating current, internal flux linkages are greater near the center than at the surface. Hence internal reactance is higher at the axis, pushing current density toward the outer surface. Effective AC resistance \(R_{\text{ac}} > R_{\text{dc}}\). It intensifies with frequency \(f\), conductor radius \(r\), and magnetic permeability \(\mu\). Skin depth is \(\delta = \sqrt{\frac{2\rho}{\omega\mu}}\).
- **Proximity Effect:** In closely spaced parallel conductors carrying AC, the magnetic field of one conductor induces circulating eddy currents in the neighbor, causing non-uniform current distribution (crowding toward adjacent sides for opposite currents, away for same-direction currents), raising \(R_{\text{ac}}\). For normal overhead spacings, proximity effect is negligible, whereas in multi-core underground cables it is significant.

#### 1.2 Inductance of Transmission Lines
The inductance per unit length derives from internal flux linkages (\(\frac{\mu_0}{8\pi}\text{ H/m}\)) plus external flux linkages. Using **Geometric Mean Radius (GMR)** or self-GMD:
$$r' = r e^{-1/4} = 0.7788\,r$$
- **Single-phase two-wire line** (spacing \(D\), conductor radius \(r\)):
  $$L_{\text{per conductor}} = 2 \times 10^{-7} \ln\!\left(\frac{D}{r'}\right) \text{ H/m}, \qquad L_{\text{loop}} = 4 \times 10^{-7} \ln\!\left(\frac{D}{r'}\right) \text{ H/m}$$
- **Composite conductors** (group \(X\) with \(m\) strands, group \(Y\) with \(n\) strands):
  $$L_X = 2 \times 10^{-7} \ln\!\left(\frac{D_m}{D_s}\right) \text{ H/m}$$
  where the **mutual GMD** is \(D_m = \left(\prod_{i=1}^{m}\prod_{j=1}^{n} D_{ij}\right)^{1/(mn)}\) and the **self GMD (GMR)** is \(D_s = \left(\prod_{i=1}^{m}\prod_{k=1}^{m} D_{ik}\right)^{1/m^2}\) with \(D_{ii} = r'\).
- **Three-phase line (equilateral spacing \(D\)):** \(L_{\text{ph}} = 2 \times 10^{-7} \ln(D/r') \text{ H/m}\).
- **Three-phase line (unsymmetrical spacing, transposed):** Transposition swaps phase positions every one-third of the line length so each phase experiences identical average inductance and capacitance:
  $$D_{\text{eq}} = \left(D_{ab} D_{bc} D_{ca}\right)^{1/3}, \qquad L_{\text{ph}} = 2 \times 10^{-7} \ln\!\left(\frac{D_{\text{eq}}}{r'}\right) \text{ H/m}$$
- **Double-circuit three-phase line** (phases \(a\text{-}a', b\text{-}b', c\text{-}c'\) transposed in opposite vertical sequence \(a\text{-}b\text{-}c\) / \(c'\text{-}b'\text{-}a'\) for low reactance and minimum unbalance):
  $$D_s = \left(D_{sa} D_{sb} D_{sc}\right)^{1/3}, \quad D_{sa} = \sqrt{r' D_{aa'}}, \quad D_{ab} = \left(d_{ab} d_{ab'} d_{a'b} d_{a'b'}\right)^{1/4}$$
  $$D_{\text{eq}} = \left(D_{ab} D_{bc} D_{ca}\right)^{1/3}, \qquad L_{\text{ph}} = 2 \times 10^{-7} \ln\!\left(\frac{D_{\text{eq}}}{D_s}\right) \text{ H/m}$$
- **Bundled conductors** (used at EHV \(\ge 220\text{ kV}\)): Replacing one large conductor with \(n\) sub-conductors of spacing \(d\) increases \(D_s\), reducing series inductance \(L\) (increasing power-transfer capability and lowering surge impedance), reducing surface voltage gradient (suppressing corona & radio interference), and increasing shunt capacitance \(C\).
  - 2-subconductor bundle: \(D_s^b = \sqrt{r' d}\)
  - 3-subconductor bundle (equilateral): \(D_s^b = (r' d^2)^{1/3}\)
  - 4-subconductor bundle (square): \(D_s^b = 1.09\,(r' d^3)^{1/4}\)

#### 1.3 Capacitance, Method of Images & Electrostatic/Magnetic Induction
- **Single-phase two-wire line:** \(C_{ab} = \frac{\pi \varepsilon_0}{\ln(D/r)} \text{ F/m}\) (line-to-line); \(C_n = \frac{2\pi \varepsilon_0}{\ln(D/r)} \text{ F/m}\) (line-to-neutral, where \(\varepsilon_0 = 8.854 \times 10^{-12}\text{ F/m}\)).
- **Three-phase transposed line (equilateral or unsymmetrical):**
  $$C_n = \frac{2\pi \varepsilon_0}{\ln\!\left(D_{\text{eq}}/r\right)} \text{ F/m}$$
  Notice that for capacitance, the **actual** radius \(r\) (or bundle capacitive GMR \(D_{sc}\) using \(r\) instead of \(r'\)) is used because all charge resides on the outer surface of the conductor.
- **Effect of Earth (Method of Images):** A conducting earth plane is replaced by mirror-image conductors carrying \(-q\) at depth \(2H\) below the real conductors. For a 3-phase transposed line at average height \(h_i\) with image distances \(H_{12}, H_{23}, H_{31}\) and self-image distances \(2h_1, 2h_2, 2h_3\):
  $$C_n = \frac{2\pi \varepsilon_0}{\ln\!\left(\frac{D_{\text{eq}}}{r}\right) - \ln\!\left(\frac{(H_{12}H_{23}H_{31})^{1/3}}{(8 h_1 h_2 h_3)^{1/3}}\right)} \text{ F/m}$$
  Earth presence slightly **increases** line-to-neutral capacitance (typically \(1\text{–}4\%\) for overhead lines).
- **Magnetic & Electrostatic Induction:** A nearby communication line experiences **electromagnetic induction** (proportional to power-line current \(I\) and mutual inductance \(M\), giving longitudinal voltage \(E_m = j\omega M I\)) and **electrostatic induction** (capacitive voltage divider between power conductor, communication wire, and earth, raising the wire potential even when no power-line current flows). Transposition of both power and telephone circuits minimizes both effects.

| Parameter | Key Formula (Per Phase, Per Meter) | Physical Insight |
| :--- | :--- | :--- |
| Self GMR (solid round) | \(r' = 0.7788\,r\) | Accounts for internal flux linkage |
| Inductance (3-ph transposed) | \(L = 2\times 10^{-7}\ln(D_{\text{eq}}/r')\) | Bundling raises \(D_s\), lowering \(L\) |
| Capacitance (3-ph transposed) | \(C_n = \dfrac{2\pi\varepsilon_0}{\ln(D_{\text{eq}}/r)}\) | Uses actual radius \(r\); surface charge |
| Charging Current | \(I_c = 2\pi f C_n V_{\text{ph}}\) | Leads \(V_{\text{ph}}\) by \(90^\circ\) |

#### Worked Problem 1.1 — Inductance & Capacitance of Unsymmetrical Transposed Line
**Problem:** A \(132\text{ kV}\), \(50\text{ Hz}\), 3-phase transposed overhead line has conductors of diameter \(2.0\text{ cm}\) arranged in a flat horizontal plane with spacings \(D_{12} = 4\text{ m}\), \(D_{23} = 4\text{ m}\), and \(D_{31} = 8\text{ m}\). Calculate per-phase inductance, inductive reactance, capacitance, and charging current per kilometer.

- **Given:** \(V_{LL} = 132\text{ kV}\), \(f = 50\text{ Hz}\), \(r = 1.0\text{ cm} = 0.01\text{ m}\), \(D_{12} = D_{23} = 4\text{ m}\), \(D_{31} = 8\text{ m}\).
- **Step 1 — Equivalent GMD and GMR:**
  $$D_{\text{eq}} = (4 \times 4 \times 8)^{1/3} = (128)^{1/3} = 5.0397\text{ m}$$
  $$r' = 0.7788 \times 0.01 = 0.007788\text{ m}$$
- **Step 2 — Inductance & Reactance:**
  $$L = 2\times 10^{-7} \ln\!\left(\frac{5.0397}{0.007788}\right) \times 10^3 = 1.2945\text{ mH/km}$$
  $$X_L = 2\pi (50)(1.2945 \times 10^{-3}) = 0.4067\ \Omega/\text{km}$$
- **Step 3 — Capacitance & Charging Current:**
  $$C_n = \frac{2\pi \times 8.854 \times 10^{-12}}{\ln(5.0397 / 0.01)} \times 10^3 = 0.00894\ \mu\text{F/km}$$
  $$V_{\text{ph}} = \frac{132 \times 10^3}{\sqrt{3}} = 76.21\text{ kV}, \qquad I_c = 2\pi(50)(0.00894\times 10^{-6})(76210) = 0.2141\text{ A/km}$$
- **Answer:** \(L = 1.2945\text{ mH/km}\), \(X_L = 0.4067\ \Omega/\text{km}\), \(C_n = 0.00894\ \mu\text{F/km}\), \(I_c = 0.2141\text{ A/km}\).

#### Worked Problem 1.2 — Double-Circuit Three-Phase Line Inductance
**Problem:** A 3-phase, \(50\text{ Hz}\) double-circuit line has conductors arranged vertically with \(4\text{ m}\) vertical separation between levels and \(6\text{ m}\) horizontal separation between circuits (phase sequence \(a\text{-}b\text{-}c\) on left, \(c'\text{-}b'\text{-}a'\) on right). Each conductor has radius \(1.5\text{ cm}\). Find the inductance per phase per km.

- **Given:** \(a=(0,4),\ b=(0,0),\ c=(0,-4),\ a'=(6,-4),\ b'=(6,0),\ c'=(6,4)\); \(r' = 0.7788 \times 0.015 = 0.011682\text{ m}\).
- **Step 1 — Self GMR:**
  $$D_{aa'} = D_{cc'} = \sqrt{6^2 + 8^2} = 10\text{ m}, \qquad D_{bb'} = 6\text{ m}$$
  $$D_{sa} = D_{sc} = \sqrt{0.011682 \times 10} = 0.3418\text{ m}, \qquad D_{sb} = \sqrt{0.011682 \times 6} = 0.2647\text{ m}$$
  $$D_s = (0.3418 \times 0.2647 \times 0.3418)^{1/3} = 0.3139\text{ m}$$
- **Step 2 — Mutual GMD:**
  $$d_{ab} = 4,\ d_{ab'} = \sqrt{6^2+4^2} = 7.2111,\ d_{a'b} = 7.2111,\ d_{a'b'} = 4 \implies D_{ab} = D_{bc} = (4\times 7.2111\times 7.2111\times 4)^{1/4} = 5.3707\text{ m}$$
  $$d_{ca} = 8,\ d_{ca'} = 6,\ d_{c'a} = 6,\ d_{c'a'} = 8 \implies D_{ca} = (8\times 6\times 6\times 8)^{1/4} = 6.9282\text{ m}$$
  $$D_{\text{eq}} = (5.3707 \times 5.3707 \times 6.9282)^{1/3} = 5.8465\text{ m}$$
- **Step 3 — Inductance:**
  $$L = 2\times 10^{-7}\ln\!\left(\frac{5.8465}{0.3139}\right)\times 10^3 = 0.5849\text{ mH/km}$$
- **Answer:** \(L = 0.5849\text{ mH/km}\) (roughly half that of a single-circuit line, confirming the advantage of double-circuit transposition).

---

### Module II — (11 hours)

Analysis of Transmission Lines: Short transmission line – generalised circuit constants –
medium transmission lines by nominal pi and T methods – long transmission line rigorous
solution – equivalent circuit of long lines – Ferranti effect – tuned power lines – power flow
through a transmission line – Effects of transformer on the performance of a transmission line
– reactive power in a line – power transfer capability of transmission lines – compensation of
transmission lines – power flow in a long transmission line

#### 2.1 Generalised Circuit Constants (\(ABCD\)) & Line Models
Every passive, linear, bilateral transmission network satisfies the two-port ABCD equations:
$$\begin{bmatrix} V_S \\ I_S \end{bmatrix} = \begin{bmatrix} A & B \\ C & D \end{bmatrix} \begin{bmatrix} V_R \\ I_R \end{bmatrix}, \qquad AD - BC = 1$$
For a symmetrical line, \(A = D\). Voltage regulation is \(\%\text{VR} = \frac{|V_S|/|A| - |V_R|}{|V_R|} \times 100\%\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr701a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0 1 L10 5 L0 9 z" fill="#3b82f6"/>
    </marker>
  </defs>
  <!-- Left: Nominal Pi -->
  <text x="180" y="22" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">Nominal-&#960; (Medium) / Equivalent-&#960; (Long)</text>
  <line x1="40" y1="70" x2="115" y2="70" stroke="currentColor" stroke-width="2"/>
  <rect x="115" y="54" width="130" height="32" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2"/>
  <text x="180" y="74" font-size="12" fill="#3b82f6" font-weight="600" text-anchor="middle">Z (or Z' = Z sinh&#947;l/&#947;l)</text>
  <line x1="245" y1="70" x2="320" y2="70" stroke="currentColor" stroke-width="2"/>
  <!-- Shunt Left Y/2 -->
  <line x1="85" y1="70" x2="85" y2="112" stroke="currentColor" stroke-width="1.8"/>
  <rect x="65" y="112" width="40" height="44" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.8"/>
  <text x="85" y="138" font-size="11" fill="#10b981" font-weight="600" text-anchor="middle">Y/2</text>
  <line x1="85" y1="156" x2="85" y2="180" stroke="currentColor" stroke-width="1.8"/>
  <!-- Shunt Right Y/2 -->
  <line x1="275" y1="70" x2="275" y2="112" stroke="currentColor" stroke-width="1.8"/>
  <rect x="255" y="112" width="40" height="44" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.8"/>
  <text x="275" y="138" font-size="11" fill="#10b981" font-weight="600" text-anchor="middle">Y/2</text>
  <line x1="275" y1="156" x2="275" y2="180" stroke="currentColor" stroke-width="1.8"/>
  <!-- Neutral bar -->
  <line x1="40" y1="180" x2="320" y2="180" stroke="currentColor" stroke-width="2"/>
  <circle cx="40" cy="70" r="3.5" fill="currentColor"/><circle cx="40" cy="180" r="3.5" fill="currentColor"/>
  <circle cx="320" cy="70" r="3.5" fill="currentColor"/><circle cx="320" cy="180" r="3.5" fill="currentColor"/>
  <text x="25" y="130" font-size="12" fill="currentColor" text-anchor="middle">V<tspan dy="3" font-size="9">S</tspan></text>
  <text x="338" y="130" font-size="12" fill="currentColor" text-anchor="middle">V<tspan dy="3" font-size="9">R</tspan></text>
  <line x1="48" y1="58" x2="82" y2="58" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#arr701a)"/>
  <text x="65" y="51" font-size="11" fill="#3b82f6" text-anchor="middle">I<tspan dy="2" font-size="8">S</tspan></text>
  <line x1="280" y1="58" x2="314" y2="58" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#arr701a)"/>
  <text x="297" y="51" font-size="11" fill="#3b82f6" text-anchor="middle">I<tspan dy="2" font-size="8">R</tspan></text>
  <text x="180" y="205" font-size="10.5" fill="currentColor" text-anchor="middle">Long line: Y'/2 = (Y/2) &#183; tanh(&#947;l/2)/(&#947;l/2)</text>

  <!-- Divider -->
  <line x1="380" y1="20" x2="380" y2="205" stroke="currentColor" stroke-opacity="0.25" stroke-dasharray="4 4"/>

  <!-- Right: Nominal T -->
  <text x="570" y="22" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">Nominal-T (Medium Line)</text>
  <line x1="420" y1="70" x2="462" y2="70" stroke="currentColor" stroke-width="2"/>
  <rect x="462" y="54" width="66" height="32" rx="4" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="2"/>
  <text x="495" y="74" font-size="12" fill="#f59e0b" font-weight="600" text-anchor="middle">Z/2</text>
  <line x1="528" y1="70" x2="612" y2="70" stroke="currentColor" stroke-width="2"/>
  <rect x="612" y="54" width="66" height="32" rx="4" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="2"/>
  <text x="645" y="74" font-size="12" fill="#f59e0b" font-weight="600" text-anchor="middle">Z/2</text>
  <line x1="678" y1="70" x2="720" y2="70" stroke="currentColor" stroke-width="2"/>
  <!-- Shunt Center Y -->
  <line x1="570" y1="70" x2="570" y2="112" stroke="currentColor" stroke-width="1.8"/>
  <rect x="550" y="112" width="40" height="44" rx="4" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="570" y="138" font-size="11" fill="#8b5cf6" font-weight="600" text-anchor="middle">Y</text>
  <line x1="570" y1="156" x2="570" y2="180" stroke="currentColor" stroke-width="1.8"/>
  <line x1="420" y1="180" x2="720" y2="180" stroke="currentColor" stroke-width="2"/>
  <circle cx="420" cy="70" r="3.5" fill="currentColor"/><circle cx="420" cy="180" r="3.5" fill="currentColor"/>
  <circle cx="720" cy="70" r="3.5" fill="currentColor"/><circle cx="720" cy="180" r="3.5" fill="currentColor"/>
  <text x="405" y="130" font-size="12" fill="currentColor" text-anchor="middle">V<tspan dy="3" font-size="9">S</tspan></text>
  <text x="738" y="130" font-size="12" fill="currentColor" text-anchor="middle">V<tspan dy="3" font-size="9">R</tspan></text>
  <text x="570" y="205" font-size="10.5" fill="currentColor" text-anchor="middle">A = D = 1 + YZ/2,  B = Z(1 + YZ/4),  C = Y</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1: Medium transmission line Nominal-&#960; (with long-line Equivalent-&#960; correction factors) and Nominal-T models.</figcaption></figure>

| Line Model | \(A = D\) | \(B\) | \(C\) | Range (50 Hz) |
| :--- | :--- | :--- | :--- | :--- |
| Short Line | \(1\) | \(Z\) | \(0\) | \(< 80\text{ km}\) |
| Medium Nominal-\(\pi\) | \(1 + \frac{YZ}{2}\) | \(Z\) | \(Y\!\left(1 + \frac{YZ}{4}\right)\) | \(80\text{–}240\text{ km}\) |
| Medium Nominal-T | \(1 + \frac{YZ}{2}\) | \(Z\!\left(1 + \frac{YZ}{4}\right)\) | \(Y\) | \(80\text{–}240\text{ km}\) |
| Long Line (Exact) | \(\cosh(\gamma l)\) | \(Z_c \sinh(\gamma l)\) | \(\frac{1}{Z_c}\sinh(\gamma l)\) | \(> 240\text{ km}\) |

#### 2.2 Long Line Rigorous Solution, Ferranti Effect & Tuned Power Lines
For distributed series impedance \(z = r + j\omega L\) (\(\Omega/\text{km}\)) and shunt admittance \(y = g + j\omega C\) (\(\text{S/km}\)), the differential equations \(\frac{dV}{dx} = zI\) and \(\frac{dI}{dx} = yV\) yield:
$$\text{Characteristic impedance: } Z_c = \sqrt{\frac{z}{y}}, \qquad \text{Propagation constant: } \gamma = \sqrt{zy} = \alpha + j\beta$$
For a lossless line, \(Z_c = \sqrt{L/C}\) (Surge Impedance, real) and \(\beta = \omega\sqrt{LC}\). **Surge Impedance Loading (SIL)** is \(P_{\text{SIL}} = \frac{V_{LL}^2}{Z_c}\): at SIL, inductive reactive power absorbed (\(I^2 X_L\)) exactly equals capacitive reactive power generated (\(V^2 \omega C\)), giving a flat voltage profile!

- **Ferranti Effect:** Under no-load or very light load (\(P < \text{SIL}\)), the capacitive charging current drawn through the line's series inductance produces a negative voltage drop, making \(|V_R| > |V_S|\). For a lossless line at no load:
  $$V_R = \frac{V_S}{\cos(\beta l)} \approx \frac{V_S}{1 - \frac{1}{2}\omega^2 LC l^2}$$
  Mitigated by switching in shunt reactors at the receiving end or intermediate substations.
- **Tuned Power Lines:** If \(\beta l = n\pi\) (\(n=1,2,\dots\); at \(50\text{ Hz}\), \(\lambda = 6000\text{ km}\), so half-wave \(\lambda/2 = 3000\text{ km}\)), then \(\sin(\beta l)=0\) and \(|V_R| = |V_S|\) regardless of load. Practically achieved on shorter lines using series capacitors and shunt inductors to tune electrical length.

#### 2.3 Power Flow, Transformers & Compensation
In terms of general \(ABCD\) constants with \(A = |A|\angle\alpha\), \(B = |B|\angle\beta\), and power angle \(\delta\) (\(V_S = |V_S|\angle\delta\), \(V_R = |V_R|\angle 0\)):
$$P_R = \frac{|V_S||V_R|}{|B|}\cos(\beta - \delta) - \frac{|A||V_R|^2}{|B|}\cos(\beta - \alpha)$$
$$Q_R = \frac{|V_S||V_R|}{|B|}\sin(\beta - \delta) - \frac{|A||V_R|^2}{|B|}\sin(\beta - \alpha)$$
For a short lossless line (\(\alpha=0,\ |A|=1,\ \beta=90^\circ,\ |B|=X\)):
$$P_R = \frac{|V_S||V_R|}{X}\sin\delta, \qquad P_{\max} = \frac{|V_S||V_R|}{X}$$
- **Effect of Transformers:** Series leakage impedances of step-up/step-down transformers combine with the line in cascaded ABCD matrices \([T_{\text{tot}}] = [T_{t1}][T_{\text{line}}][T_{t2}]\). Tap-changing transformers control reactive power flow and voltage magnitude.
- **Compensation:** **Shunt capacitors** inject leading VARs during heavy load (boost \(V_R\), improve PF). **Shunt reactors** absorb VARs during light load (counter Ferranti rise). **Series capacitors** cancel part of \(X_L\), effectively shortening the electrical length, raising \(P_{\max} = V_S V_R / (X_L - X_C)\), and improving transient stability.

#### Worked Problem 2.1 — Nominal-\(\pi\) Analysis of a Medium Transmission Line
**Problem:** A \(100\text{ km}\), \(132\text{ kV}\), \(50\text{ Hz}\), 3-phase line delivers \(40\text{ MW}\) at \(0.8\text{ pf}\) lagging. Series impedance is \((0.15 + j0.45)\ \Omega/\text{km}\) and shunt admittance is \(j3.0\times 10^{-6}\text{ S/km}\). Using the Nominal-\(\pi\) method, determine sending-end voltage, current, voltage regulation, and efficiency.

- **Given:** \(Z = 15 + j45\ \Omega\), \(Y = j3\times 10^{-4}\text{ S}\), \(V_{R,\text{ph}} = 132/\sqrt{3} = 76{,}210.24\text{ V}\).
- **Step 1 — ABCD Constants:**
  $$YZ = (j3\times 10^{-4})(15+j45) = -0.0135 + j0.0045$$
  $$A = D = 1 + \frac{YZ}{2} = 0.99325 + j0.00225 = 0.99325\angle 0.130^\circ$$
  $$B = Z = 15 + j45\ \Omega, \qquad C = Y\!\left(1 + \frac{YZ}{4}\right) = (-0.3375 + j298.9875)\times 10^{-6}\text{ S}$$
- **Step 2 — Receiving-End Current:**
  $$|I_R| = \frac{40\times 10^6}{\sqrt{3}\times 132\times 10^3\times 0.8} = 218.693\text{ A}, \qquad I_R = 218.693\angle{-36.87^\circ}\text{ A}$$
- **Step 3 — Sending-End Voltage & Current:**
  $$V_S = A V_R + B I_R = 84{,}443.75\angle 4.13^\circ\text{ V} \implies V_{S,LL} = 146.261\text{ kV}$$
  $$I_S = C V_R + D I_R = 204.383\angle{-31.62^\circ}\text{ A}$$
- **Step 4 — Performance Indices:**
  $$\%\text{VR} = \frac{(84{,}443.75/0.99325) - 76{,}210.24}{76{,}210.24}\times 100 = 11.56\%$$
  $$P_S = 3\,\text{Re}(V_S I_S^*) = 42.023\text{ MW}, \qquad \eta = \frac{40}{42.023}\times 100 = 95.19\%$$
- **Answer:** \(V_{S,LL} = 146.26\text{ kV}\), \(I_S = 204.38\angle{-31.62^\circ}\text{ A}\), \(\text{VR} = 11.56\%\), \(\eta = 95.19\%\).

#### Worked Problem 2.2 — Long Line Exact Parameters, Ferranti Rise & SIL
**Problem:** A \(300\text{ km}\), \(220\text{ kV}\), \(50\text{ Hz}\) line has \(z = 0.08 + j0.40\ \Omega/\text{km}\) and \(y = j2.8\times 10^{-6}\text{ S/km}\). Compute exact \(Z_c\), \(\gamma l\), \(A\), \(B\), \(C\), SIL, and no-load receiving-end voltage when \(V_S = 220\text{ kV}\).

- **Step 1 — \(Z_c\) and \(\gamma l\):**
  $$Z_c = \sqrt{\frac{0.08+j0.40}{j2.8\times 10^{-6}}} = 381.69\angle{-5.65^\circ}\ \Omega, \qquad \gamma l = 300\sqrt{zy} = 0.03159 + j0.31906$$
- **Step 2 — Hyperbolic Constants:**
  $$A = D = \cosh(\gamma l) = 0.95001 + j0.00991 = 0.95006\angle 0.60^\circ$$
  $$B = Z_c\sinh(\gamma l) = 120.33\angle 78.88^\circ\ \Omega, \qquad C = \frac{\sinh(\gamma l)}{Z_c} = 8.260\times 10^{-4}\angle 90.19^\circ\text{ S}$$
- **Step 3 — Ferranti Voltage Rise & SIL:**
  $$V_{R,\text{no-load}} = \frac{220}{0.95006} = 231.57\text{ kV} \quad (+5.26\%\text{ rise})$$
  $$\text{SIL} = \frac{220^2}{381.69} = 126.80\text{ MW}$$
- **Answer:** \(|Z_c| = 381.69\ \Omega\), \(A = 0.95006\angle 0.60^\circ\), \(V_{R,\text{nl}} = 231.57\text{ kV}\), \(\text{SIL} = 126.80\text{ MW}\).

---

### Module III — (12 hours)

Insulators for overhead transmission lines: Ratings – types of insulators – potential
distribution over a string of suspension insulators – string efficiency – methods to improve
string efficiency – methods of equalising potential – insulation failure – testing of insulators.
Mechanical design of Transmission Lines: Sag and Tension – Spans of unequal length –
equivalent span – effect of ice and wind loading – stringing chart – vibration and vibration
dampers.
Underground cables: types of cables – capacitance of single core cables – grading of cables
– power factor and heating of cables – capacitance of three core belted cable – DC cables –
location of faults in underground cables (Murray and Varley tests)

#### 3.1 Overhead Line Insulators & String Efficiency
Types: **Pin type** (up to \(33\text{ kV}\)), **Suspension (cap-and-pin disc) type** (\(33\text{ kV}\) and above; \(11\text{ kV}\) per disc nominal), **Strain type** (dead-ends, sharp bends), **Shackle/spool type** (LT lines). Ratings cover power-frequency dry/wet withstand, impulse withstand (BIL), and creepage distance.

Because of shunt capacitance \(C_s = m C\) between each metal pin and the grounded steel tower, the disc closest to the live conductor carries the **largest voltage**.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 240" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Tower ground rail -->
  <line x1="110" y1="25" x2="110" y2="210" stroke="currentColor" stroke-width="3"/>
  <text x="95" y="120" font-size="11" fill="currentColor" text-anchor="end" transform="rotate(-90 95 120)">Cross-Arm / Tower (Earth)</text>
  <!-- Cross arm top -->
  <line x1="110" y1="35" x2="310" y2="35" stroke="currentColor" stroke-width="3"/>
  <!-- 3 Discs C -->
  <line x1="310" y1="35" x2="310" y2="55" stroke="currentColor" stroke-width="2"/>
  <rect x="285" y="55" width="50" height="16" rx="3" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="348" y="67" font-size="11" fill="#3b82f6">C (V<tspan dy="2" font-size="8">1</tspan>)</text>
  <line x1="310" y1="71" x2="310" y2="105" stroke="currentColor" stroke-width="2"/>
  <circle cx="310" cy="88" r="3" fill="currentColor"/>
  <rect x="285" y="105" width="50" height="16" rx="3" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="348" y="117" font-size="11" fill="#3b82f6">C (V<tspan dy="2" font-size="8">2</tspan>)</text>
  <line x1="310" y1="121" x2="310" y2="155" stroke="currentColor" stroke-width="2"/>
  <circle cx="310" cy="138" r="3" fill="currentColor"/>
  <rect x="285" y="155" width="50" height="16" rx="3" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="348" y="167" font-size="11" fill="#ef4444" font-weight="600">C (V<tspan dy="2" font-size="8">3</tspan> max)</text>
  <line x1="310" y1="171" x2="310" y2="205" stroke="currentColor" stroke-width="2"/>
  <!-- Live Conductor -->
  <line x1="250" y1="205" x2="490" y2="205" stroke="#ef4444" stroke-width="3"/>
  <text x="498" y="209" font-size="11.5" fill="#ef4444" font-weight="700">Live Line (V<tspan dy="2" font-size="8">ph</tspan>)</text>
  <!-- Shunt capacitances mC -->
  <line x1="110" y1="88" x2="195" y2="88" stroke="#10b981" stroke-width="1.6"/>
  <line x1="195" y1="76" x2="195" y2="100" stroke="#10b981" stroke-width="2"/>
  <line x1="203" y1="76" x2="203" y2="100" stroke="#10b981" stroke-width="2"/>
  <line x1="203" y1="88" x2="310" y2="88" stroke="#10b981" stroke-width="1.6"/>
  <text x="199" y="70" font-size="10.5" fill="#10b981" text-anchor="middle">mC</text>
  <line x1="110" y1="138" x2="195" y2="138" stroke="#10b981" stroke-width="1.6"/>
  <line x1="195" y1="126" x2="195" y2="150" stroke="#10b981" stroke-width="2"/>
  <line x1="203" y1="126" x2="203" y2="150" stroke="#10b981" stroke-width="2"/>
  <line x1="203" y1="138" x2="310" y2="138" stroke="#10b981" stroke-width="1.6"/>
  <text x="199" y="120" font-size="10.5" fill="#10b981" text-anchor="middle">mC</text>
  <!-- Guard Ring capacitances Cg -->
  <path d="M 310 88 L 430 88 L 430 140" fill="none" stroke="#8b5cf6" stroke-width="1.6"/>
  <line x1="420" y1="140" x2="440" y2="140" stroke="#8b5cf6" stroke-width="2"/>
  <line x1="420" y1="148" x2="440" y2="148" stroke="#8b5cf6" stroke-width="2"/>
  <path d="M 430 148 L 430 205" fill="none" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="458" y="146" font-size="10.5" fill="#8b5cf6">Guard Ring C<tspan dy="2" font-size="8">g1</tspan></text>
  <text x="310" y="232" font-size="10.5" fill="currentColor" text-anchor="middle">String Efficiency &#951; = V<tspan dy="2" font-size="8">ph</tspan> / (n &#183; V<tspan dy="2" font-size="8">n</tspan>) &nbsp;|&nbsp; Equalized when I<tspan dy="2" font-size="8">shunt</tspan> = I<tspan dy="2" font-size="8">guard</tspan></text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2: Equivalent capacitance network of a 3-disc suspension insulator string showing shunt capacitances (mC) and guard-ring equalization.</figcaption></figure>

For a 3-disc string without guard ring: \(V_2 = V_1(1+m)\), \(V_3 = V_1(1+3m+m^2)\), \(V_{\text{ph}} = V_1(3+4m+m^2)\), and **string efficiency**:
$$\eta = \frac{V_{\text{ph}}}{n V_n} \times 100\%$$
**Methods to improve \(\eta\):** (1) Longer cross-arms (reduces \(m\)), (2) Grading of insulators (higher \(C\) nearer live wire), (3) **Guard / static shielding ring** (adds compensating capacitance \(C_{gk}\) from line to pins so shunt current is canceled: for uniform voltage, \(C_{gk} = \frac{k}{n-k} m C\)).
**Failure modes:** Flashover (surface arc due to pollution/surge), puncture (dielectric breakdown), mechanical cracking. **Tests:** Routine (proof load, high-frequency/50 Hz flashover), Type (wet/dry flashover, impulse withstand), Sample (porosity, temperature cycle, puncture voltage, electro-mechanical failing load).

#### 3.2 Mechanical Design: Sag, Tension, Wind/Ice & Vibrations
A freely suspended conductor forms a **catenary**, approximated by a parabola for small sag-to-span ratios:
- **Level supports:** \(S = \frac{w l^2}{8 T}\) (where \(w\) = total weight per unit length, \(l\) = span, \(T\) = horizontal tension).
- **Unequal support heights** (difference \(h\)): distances from lowest point \(O\) are \(x_1 = \frac{l}{2} - \frac{Th}{wl}\) and \(x_2 = \frac{l}{2} + \frac{Th}{wl}\); sags are \(S_1 = \frac{wx_1^2}{2T}\) and \(S_2 = \frac{wx_2^2}{2T}\).
- **Equivalent (ruling) span:** Used for stringing multi-span dead-end sections: \(l_{\text{eq}} = \sqrt{\frac{\sum l_i^3}{\sum l_i}}\).
- **Ice and wind loading:** Ice weight \(w_i = \rho_{\text{ice}}\pi t(d+t)\); wind load \(w_w = p_{\text{wind}}(d+2t)\); resultant \(w_t = \sqrt{(w + w_i)^2 + w_w^2}\). Vertical sag is \(S_v = S \cos\theta = S \frac{w+w_i}{w_t}\).
- **Stringing chart:** Plot of sag and tension versus temperature for erection crews.
- **Vibrations:** Aeolian vibration (high-freq, low-amp due to Kármán vortex shedding) and galloping (low-freq, high-amp with ice). Suppressed with **Stockbridge dampers** (twin weights on flexible messenger cable) and armor rods.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Ground -->
  <line x1="30" y1="185" x2="650" y2="185" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.5"/>
  <!-- Left Tower A (lower) -->
  <path d="M 90 185 L 105 70 L 120 185 M 96 140 L 114 140 M 100 105 L 110 105" stroke="currentColor" stroke-width="2" fill="none"/>
  <text x="105" y="58" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Support A</text>
  <!-- Right Tower B (higher) -->
  <path d="M 540 185 L 555 30 L 570 185 M 546 135 L 564 135 M 550 85 L 560 85" stroke="currentColor" stroke-width="2" fill="none"/>
  <text x="555" y="20" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Support B</text>
  <!-- Catenary Curve passing through lowest point O(250, 140) -->
  <path d="M 105 70 Q 250 210 555 30" fill="none" stroke="#3b82f6" stroke-width="2.6"/>
  <!-- Reference horizontal lines -->
  <line x1="105" y1="70" x2="555" y2="70" stroke="currentColor" stroke-dasharray="4 3" stroke-opacity="0.5"/>
  <line x1="105" y1="138" x2="555" y2="138" stroke="#10b981" stroke-dasharray="4 3" stroke-opacity="0.65"/>
  <!-- Lowest point O -->
  <circle cx="250" cy="138" r="4" fill="#ef4444"/>
  <text x="250" y="156" font-size="11" fill="#ef4444" font-weight="600" text-anchor="middle">O (lowest point)</text>
  <!-- Span dimensions x1, x2 -->
  <line x1="105" y1="170" x2="250" y2="170" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="177" y="166" font-size="11" fill="#f59e0b" text-anchor="middle">x<tspan dy="2" font-size="8">1</tspan></text>
  <line x1="250" y1="170" x2="555" y2="170" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="402" y="166" font-size="11" fill="#f59e0b" text-anchor="middle">x<tspan dy="2" font-size="8">2</tspan></text>
  <text x="330" y="204" font-size="11" fill="currentColor" text-anchor="middle">Total Span l = x<tspan dy="2" font-size="8">1</tspan> + x<tspan dy="2" font-size="8">2</tspan></text>
  <!-- h difference -->
  <line x1="590" y1="30" x2="590" y2="70" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="600" y="54" font-size="11" fill="#8b5cf6">h</text>
  <!-- S1 and S2 -->
  <line x1="138" y1="70" x2="138" y2="138" stroke="#10b981" stroke-width="1.8"/>
  <text x="150" y="108" font-size="11" fill="#10b981">S<tspan dy="2" font-size="8">1</tspan></text>
  <line x1="520" y1="30" x2="520" y2="138" stroke="#10b981" stroke-width="1.8"/>
  <text x="502" y="96" font-size="11" fill="#10b981">S<tspan dy="2" font-size="8">2</tspan></text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3: Sag profile for transmission line supports at unequal elevations (A and B separated by height h).</figcaption></figure>

#### 3.3 Underground Cables & Fault Location
Types: Belted (\(\le 11\text{ kV}\)), Screened/H-type & SL-type (\(22\text{–}66\text{ kV}\)), Pressure cables — oil-filled/gas-filled (\(> 66\text{ kV}\)), modern XLPE cables.
- **Single-core cable capacitance & electric stress:**
  $$C = \frac{2\pi\varepsilon_0\varepsilon_r}{\ln(R/r)}\text{ F/m}, \qquad g(x) = \frac{V}{x\ln(R/r)}, \qquad g_{\max} = \frac{V}{r\ln(R/r)}, \qquad g_{\min} = \frac{V}{R\ln(R/r)}$$
  For minimum \(g_{\max}\) at fixed sheath radius \(R\), optimal conductor radius satisfies \(R/r = e \approx 2.718\).
- **Grading of cables:** Equalizes electric stress to save insulation. **Capacitance grading** uses inner high-\(\varepsilon_r\) layers (\(\varepsilon_1 r_1 = \varepsilon_2 r_2\)); **Intersheath grading** places metallic cylinders held at intermediate potentials via transformer taps.
- **Power factor & heating:** Dielectric loss \(W_d = 2\pi f C V_{\text{ph}}^2 \tan\delta\). Losses (copper + dielectric + sheath) determine ampacity via thermal Ohm's law \(I = \sqrt{\frac{\Delta\theta - W_d R_{\text{th}}}{R_{\text{ac}} R_{\text{th}}}}\).
- **Three-core belted cable capacitance:** Measured via 3 tests: \(C_1 = C_c + C_s\) (measured between any core and sheath with remaining shorted to sheath), yielding core-to-neutral \(C_n = C_s + 3C_c\).
- **DC cables:** Negligible dielectric loss and charging current; stress distribution is governed by insulation **resistivity** rather than permittivity.
- **Fault Location:** **Murray Loop Test** (for earth/short-circuit faults): with sound and faulty cores looped of total length \(2L\) and ratio arms \(P, Q\):
  $$d = \frac{Q}{P + Q}\,(2L)$$
  **Varley Loop Test:** Adds a fixed ratio arm and adjustable resistance \(S\) for higher accuracy on low-resistance faults.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: Cross-section -->
  <text x="150" y="22" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Graded Single-Core Cable</text>
  <circle cx="150" cy="115" r="78" fill="none" stroke="currentColor" stroke-width="2.5"/>
  <circle cx="150" cy="115" r="74" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <circle cx="150" cy="115" r="48" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.6" stroke-dasharray="4 3"/>
  <circle cx="150" cy="115" r="24" fill="rgba(245,158,11,0.35)" stroke="#f59e0b" stroke-width="2"/>
  <text x="150" y="119" font-size="10.5" font-weight="700" fill="currentColor" text-anchor="middle">r</text>
  <text x="186" y="119" font-size="10" fill="#3b82f6">&#949;<tspan dy="2" font-size="7">1</tspan> (r<tspan dy="2" font-size="7">1</tspan>)</text>
  <text x="208" y="88" font-size="10" fill="#10b981">&#949;<tspan dy="2" font-size="7">2</tspan></text>
  <text x="150" y="210" font-size="10.5" fill="currentColor" text-anchor="middle">Condition: &#949;<tspan dy="2" font-size="8">1</tspan> r = &#949;<tspan dy="2" font-size="8">2</tspan> r<tspan dy="2" font-size="8">1</tspan> (for g<tspan dy="2" font-size="8">1max</tspan> = g<tspan dy="2" font-size="8">2max</tspan>)</text>

  <!-- Right: Stress profile -->
  <text x="480" y="22" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Electric Stress Profile g(x)</text>
  <line x1="330" y1="180" x2="640" y2="180" stroke="currentColor" stroke-width="1.8"/>
  <line x1="330" y1="45" x2="330" y2="180" stroke="currentColor" stroke-width="1.8"/>
  <text x="315" y="55" font-size="10.5" fill="currentColor" text-anchor="end">g(x)</text>
  <text x="380" y="196" font-size="10.5" fill="currentColor" text-anchor="middle">r</text>
  <text x="480" y="196" font-size="10.5" fill="currentColor" text-anchor="middle">r<tspan dy="2" font-size="8">1</tspan></text>
  <text x="605" y="196" font-size="10.5" fill="currentColor" text-anchor="middle">R</text>
  <!-- Ungraded dashed -->
  <path d="M 380 55 Q 450 128 605 150" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="425" y="64" font-size="10" fill="#ef4444">Ungraded (higher g<tspan dy="2" font-size="7">max</tspan>)</text>
  <!-- Graded sawtooth -->
  <path d="M 380 86 Q 425 122 480 135 L 480 86 Q 535 122 605 148" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <text x="530" y="82" font-size="10" fill="#3b82f6" font-weight="600">Graded (equalized peaks)</text>
  <line x1="380" y1="86" x2="380" y2="180" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="2 2"/>
  <line x1="480" y1="86" x2="480" y2="180" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="2 2"/>
  <line x1="605" y1="148" x2="605" y2="180" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="2 2"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4: Two-layer capacitance grading of a single-core cable and comparison of radial electric stress distribution.</figcaption></figure>

#### Worked Problem 3.1 — Suspension Insulator String Voltage & Efficiency
**Problem:** A \(33\text{ kV}\), 3-phase line is supported by a 3-disc suspension string. If the capacitance of each disc to earth is \(12\%\) of the mutual capacitance of each disc, compute the voltage across each disc and the string efficiency.

- **Given:** \(V_{\text{ph}} = 33{,}000/\sqrt{3} = 19{,}052.6\text{ V}\), \(m = 0.12\), \(n = 3\).
- **Step 1 — Voltage across top disc (\(V_1\)):**
  $$V_{\text{ph}} = V_1(3 + 4m + m^2) = V_1(3 + 0.48 + 0.0144) = 3.4944\,V_1$$
  $$V_1 = \frac{19{,}052.6}{3.4944} = 5{,}452.3\text{ V}$$
- **Step 2 — Remaining disc voltages & string efficiency:**
  $$V_2 = 5{,}452.3(1.12) = 6{,}106.6\text{ V}, \qquad V_3 = 5{,}452.3(1 + 0.36 + 0.0144) = 7{,}493.7\text{ V}$$
  $$\eta = \frac{19{,}052.6}{3 \times 7{,}493.7}\times 100 = 84.75\%$$
- **Answer:** \(V_1 = 5.45\text{ kV}\), \(V_2 = 6.11\text{ kV}\), \(V_3 = 7.49\text{ kV}\), \(\eta = 84.75\%\).

#### Worked Problem 3.2 — Sag with Ice & Wind Loading
**Problem:** An overhead line has a span of \(250\text{ m}\), conductor diameter \(1.95\text{ cm}\), conductor weight \(0.85\text{ kg/m}\), radial ice thickness \(1.25\text{ cm}\) (density \(915\text{ kg/m}^3\)), wind pressure \(40\text{ kg/m}^2\) on projected area, and maximum tension \(2{,}200\text{ kg}\). Calculate the slant sag and vertical sag.

- **Step 1 — Unit Loads:**
  $$w_i = 915\pi(0.0125)(0.0195 + 0.0125) = 1.1498\text{ kg/m}$$
  $$w_w = 40(0.0195 + 2\times 0.0125) = 1.7800\text{ kg/m}$$
  $$w_t = \sqrt{(0.85 + 1.1498)^2 + 1.7800^2} = 2.6773\text{ kg/m}$$
- **Step 2 — Sags:**
  $$S = \frac{w_t l^2}{8T} = \frac{2.6773 \times 250^2}{8 \times 2{,}200} = 9.507\text{ m}$$
  $$S_v = S \frac{w + w_i}{w_t} = 9.507 \times \frac{1.9998}{2.6773} = 7.102\text{ m}$$
- **Answer:** Slant sag \(= 9.51\text{ m}\), Vertical sag \(= 7.10\text{ m}\).

---

### Module IV — (12 hours)

Substations: Types of substations – Bus bar arrangements – substation bus schemes –
substation equipments
Grounding Systems: resistance of grounding systems – neutral grounding – resonant
grounding – solid grounding or effective grounding – resistance grounding – reactance
grounding – earthing transformer
Corona: Critical disruptive voltage – conditions affecting corona – corona loss – factors
affecting corona loss – radio interference – interference between power and communication
lines.

#### 4.1 Substations & Bus-Bar Arrangements
Substations are classified by **function** (step-up, primary grid, secondary, distribution, switching) and **construction** (outdoor AIS, indoor, GIS using \(\text{SF}_6\) insulation).

| Bus Scheme | Reliability | Flexibility | Cost | Typical Voltage |
| :--- | :--- | :--- | :--- | :--- |
| Single Bus | Low | Low | Lowest | \(\le 33\text{ kV}\) |
| Main & Transfer | Moderate | Good (CB maintenance) | Moderate | \(66\text{–}132\text{ kV}\) |
| Double Bus Single Breaker | High | Very Good | High | \(132\text{–}220\text{ kV}\) |
| Breaker-and-a-Half | Very High | Excellent | Very High | \(400\text{–}765\text{ kV}\) |
| Ring Bus | High | Good | Moderate-High | \(132\text{–}400\text{ kV}\) |

Key equipment: Power transformers, circuit breakers (\(\text{SF}_6\)/vacuum), isolators (no-load switching), CTs & PTs/CVTs, lightning arresters (ZnO surge arresters), wave traps/PLCC, shunt reactors/capacitor banks, bus-bars, earthing switches, and protective relays.

#### 4.2 Grounding Systems & Neutral Grounding
Ground mat resistance (Laurent–Niemann approximate formula): \(R_g = \frac{\rho}{4r} + \frac{\rho}{L_t}\), where \(r\) is equivalent mat radius and \(L_t\) total buried conductor length. **Neutral grounding** limits transient overvoltages during single-line-to-ground (SLG) faults:
- **Solid (effective) grounding:** Neutral directly earthed; used above \(33\text{ kV}\); limits healthy-phase voltage to \(\le 80\%\) of line voltage (\(X_0/X_1 \le 3, R_0/X_1 \le 1\)).
- **Resistance grounding:** Resistor \(R_n\) limits SLG fault current and damps arcing grounds; used \(3.3\text{–}33\text{ kV}\).
- **Reactance grounding:** Inductive reactor \(X_n\) limits fault current while maintaining transient stability.
- **Resonant grounding (Petersen Coil):** Tuned inductor \(X_n = \frac{1}{3\omega C}\) cancels the capacitive SLG fault current at the arc site, enabling self-extinction of transient arcs.
- **Earthing transformer (Zig-zag / Star-Delta):** Creates an artificial neutral point on delta-connected systems.

#### 4.3 Corona Phenomenon & Interference
When surface electric field strength exceeds the dielectric breakdown strength of air (\(g_0 = 30\text{ kV}_{\text{peak}}/\text{cm} = 21.1\text{ kV}_{\text{rms}}/\text{cm}\) at NTP), localized ionization produces hissing noise, violet glow, ozone, and active power loss.
- **Air density factor:** \(\delta = \frac{3.92\,b}{273 + t}\) (\(b\) in cm Hg, \(t\) in \(^\circ\text{C}\)).
- **Critical disruptive voltage** (per phase, rms):
  $$V_d = g_0 m_0 \delta r \ln\!\left(\frac{D}{r}\right) \text{ kV}$$
  where \(m_0\) is irregularity factor (\(1.0\) smooth, \(0.92\text{–}0.98\) weathered, \(0.80\text{–}0.87\) stranded).
- **Visual critical voltage** (per phase, rms):
  $$V_v = g_0 m_v \delta r \left(1 + \frac{0.3}{\sqrt{\delta r}}\right) \ln\!\left(\frac{D}{r}\right) \text{ kV}$$
- **Peek's corona power loss formula** (kW/phase/km):
  $$P_c = \frac{242.2}{\delta}(f + 25)\sqrt{\frac{r}{D}}\left(V_{\text{ph}} - V_d\right)^2 \times 10^{-5}$$
  *(Valid for fair weather; in foul weather, \(V_d\) drops to \(0.8 V_d\), sharply elevating loss.)*
- **Radio Interference (RI):** High-frequency pulses from corona streamers radiate broadband noise in the AM broadcast band (\(0.5\text{–}1.6\text{ MHz}\)). Bundled conductors lower surface gradient and suppress RI.

#### Worked Problem 4.1 — Critical Disruptive, Visual Voltage & Corona Loss
**Problem:** A \(220\text{ kV}\), \(50\text{ Hz}\), 3-phase line has stranded conductors of radius \(0.8\text{ cm}\) spaced \(3.5\text{ m}\) apart (equilateral). At \(30^\circ\text{C}\) and \(74\text{ cm Hg}\), with \(m_0 = 0.85\) and \(m_v = 0.72\), determine \(V_d\), \(V_v\), and total 3-phase fair-weather corona loss per km.

- **Given:** \(r = 0.8\text{ cm}\), \(D = 350\text{ cm}\), \(V_{\text{ph}} = 220/\sqrt{3} = 127.02\text{ kV}\), \(g_0 = 21.1\text{ kV}_{\text{rms}}/\text{cm}\).
- **Step 1 — Air density factor:** \(\delta = \frac{3.92 \times 74}{273 + 30} = 0.9574\).
- **Step 2 — Critical voltages:**
  $$V_d = 21.1(0.85)(0.9574)(0.8)\ln(350/0.8) = 83.53\text{ kV/ph} \quad (144.68\text{ kV}_{LL})$$
  $$V_v = 21.1(0.72)(0.9574)(0.8)\!\left(1 + \frac{0.3}{\sqrt{0.9574\times 0.8}}\right)\ln(350/0.8) = 95.01\text{ kV/ph} \quad (164.56\text{ kV}_{LL})$$
- **Step 3 — Corona loss:**
  $$P_c = \frac{242.2}{0.9574}(50+25)\sqrt{\frac{0.8}{350}}(127.02 - 83.53)^2 \times 10^{-5} = 17.154\text{ kW/ph/km}$$
  $$P_{c,\text{3-ph}} = 3 \times 17.154 = 51.46\text{ kW/km}$$
- **Answer:** \(V_d = 144.68\text{ kV}_{LL}\), \(V_v = 164.56\text{ kV}_{LL}\), \(P_{c,\text{3-ph}} = 51.46\text{ kW/km}\).

---

### Module V — (15 hours)

HVDC Transmission: Advantages and disadvantages of HVDC transmission – Types of
HVDC links – Interconnection of HVDC into AC systems
FACTS Technology: Objectives of Flexible AC Transmission – FACTS devices – simple
model of STATCOM, static VAR compensator(SVC), thyristor controlled reactor(TCR),
thyristor switched reactor(TSR), thyristor switched capacitor(TSC), interline power flow
controller(IPFC), thyristor controlled series capacitor(TCSC), thyristor controlled series
reactor(TCSR) and unified power flow controller(UPFC)

#### 5.1 HVDC Transmission
Above the **break-even distance** (\(\approx 600\text{–}800\text{ km}\) overhead; \(\approx 40\text{–}60\text{ km}\) submarine cable), HVDC becomes cheaper than HVAC because it requires only 2 conductors (instead of 3), has zero skin effect, zero charging current, no stability distance limit, and enables asynchronous interconnection. Disadvantages: expensive converter stations, harmonic generation (requiring AC/DC filters), reactive power consumption (in LCC), and difficult DC circuit breaking.

- **Types of HVDC Links:** **Monopolar** (single conductor with earth/metallic return), **Bipolar** (two conductors \(\pm V_d\), most common; can run as monopolar on outage), **Homopolar** (two negative-polarity conductors for lower corona loss).
- **Converter Equations (6-pulse Graetz bridge, rectifier):**
  $$V_{do} = \frac{3\sqrt{2}}{\pi}V_{LL} = 1.35\,V_{LL}, \qquad V_d = V_{do}\cos\alpha - \frac{3}{\pi}X_c I_d$$
- **Interconnection with AC Systems:** Requires converter transformers (Y-Y and Y-\(\Delta\) for 12-pulse cancellation of 5th/7th harmonics), harmonic filters, shunt reactive compensation (\(\approx 50\text{–}60\%\) of \(P_{\text{dc}}\) for LCC), and Short-Circuit Ratio (SCR) evaluation.

#### 5.2 FACTS Technology
**Flexible AC Transmission Systems (FACTS)** use high-power electronics to control transmission parameters \((V, X, \delta)\) rapidly, increasing power transfer capability toward thermal limits, damping oscillations, and preventing cascading blackouts.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr701b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0 1 L10 5 L0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left: Bipolar HVDC -->
  <text x="175" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Bipolar HVDC Link (+V<tspan dy="2" font-size="9">d</tspan> / -V<tspan dy="2" font-size="9">d</tspan>)</text>
  <rect x="20" y="65" width="44" height="80" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="42" y="109" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">AC 1</text>
  <rect x="82" y="55" width="52" height="44" rx="4" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="108" y="81" font-size="10" fill="#f59e0b" font-weight="600" text-anchor="middle">Rect +</text>
  <rect x="82" y="112" width="52" height="44" rx="4" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="108" y="138" font-size="10" fill="#f59e0b" font-weight="600" text-anchor="middle">Rect -</text>
  <line x1="64" y1="77" x2="82" y2="77" stroke="currentColor" stroke-width="1.6"/>
  <line x1="64" y1="134" x2="82" y2="134" stroke="currentColor" stroke-width="1.6"/>
  <!-- DC Poles -->
  <line x1="134" y1="68" x2="226" y2="68" stroke="#ef4444" stroke-width="2.2"/>
  <text x="180" y="60" font-size="10" fill="#ef4444" text-anchor="middle">+V<tspan dy="2" font-size="7">d</tspan> Pole</text>
  <line x1="134" y1="142" x2="226" y2="142" stroke="#3b82f6" stroke-width="2.2"/>
  <text x="180" y="158" font-size="10" fill="#3b82f6" text-anchor="middle">-V<tspan dy="2" font-size="7">d</tspan> Pole</text>
  <!-- Neutral midpoint ground -->
  <line x1="108" y1="99" x2="108" y2="112" stroke="currentColor" stroke-width="1.6"/>
  <line x1="108" y1="105" x2="146" y2="105" stroke="#10b981" stroke-width="1.4" stroke-dasharray="3 2"/>
  <line x1="146" y1="105" x2="146" y2="180" stroke="#10b981" stroke-width="1.4"/>
  <line x1="136" y1="180" x2="156" y2="180" stroke="#10b981" stroke-width="1.8"/>
  <line x1="140" y1="185" x2="152" y2="185" stroke="#10b981" stroke-width="1.5"/>
  <!-- Inverter -->
  <rect x="226" y="55" width="52" height="44" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
  <text x="252" y="81" font-size="10" fill="#10b981" font-weight="600" text-anchor="middle">Inv +</text>
  <rect x="226" y="112" width="52" height="44" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
  <text x="252" y="138" font-size="10" fill="#10b981" font-weight="600" text-anchor="middle">Inv -</text>
  <line x1="252" y1="99" x2="252" y2="112" stroke="currentColor" stroke-width="1.6"/>
  <rect x="296" y="65" width="44" height="80" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="318" y="109" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">AC 2</text>
  <line x1="278" y1="77" x2="296" y2="77" stroke="currentColor" stroke-width="1.6"/>
  <line x1="278" y1="134" x2="296" y2="134" stroke="currentColor" stroke-width="1.6"/>
  <text x="175" y="210" font-size="10" fill="currentColor" text-anchor="middle">Filters + Y-Y / Y-&#916; Transformers (12-pulse)</text>

  <!-- Divider -->
  <line x1="365" y1="18" x2="365" y2="210" stroke="currentColor" stroke-opacity="0.25" stroke-dasharray="4 4"/>

  <!-- Right: UPFC -->
  <text x="555" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Unified Power Flow Controller (UPFC)</text>
  <!-- AC Bus Line -->
  <line x1="395" y1="62" x2="715" y2="62" stroke="currentColor" stroke-width="2.5"/>
  <circle cx="395" cy="62" r="4" fill="currentColor"/><circle cx="715" cy="62" r="4" fill="currentColor"/>
  <text x="415" y="50" font-size="10.5" fill="currentColor">V<tspan dy="2" font-size="8">1</tspan>&#8736;&#948;<tspan dy="2" font-size="8">1</tspan></text>
  <text x="690" y="50" font-size="10.5" fill="currentColor" text-anchor="end">V<tspan dy="2" font-size="8">2</tspan>&#8736;&#948;<tspan dy="2" font-size="8">2</tspan></text>
  <!-- Series transformer -->
  <rect x="555" y="48" width="60" height="28" rx="4" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="585" y="66" font-size="10" fill="#ef4444" font-weight="600" text-anchor="middle">Series V<tspan dy="2" font-size="7">pq</tspan></text>
  <!-- Shunt connection -->
  <line x1="475" y1="62" x2="475" y2="112" stroke="#3b82f6" stroke-width="1.8"/>
  <line x1="585" y1="76" x2="585" y2="112" stroke="#ef4444" stroke-width="1.8"/>
  <!-- VSC 1 and VSC 2 -->
  <rect x="440" y="112" width="70" height="44" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="475" y="138" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">VSC 1 (Shunt)</text>
  <rect x="550" y="112" width="70" height="44" rx="5" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="585" y="138" font-size="10.5" fill="#ef4444" font-weight="600" text-anchor="middle">VSC 2 (Series)</text>
  <!-- DC Link -->
  <line x1="510" y1="134" x2="550" y2="134" stroke="#8b5cf6" stroke-width="2.2"/>
  <line x1="530" y1="134" x2="530" y2="160" stroke="#8b5cf6" stroke-width="1.8"/>
  <line x1="520" y1="160" x2="540" y2="160" stroke="#8b5cf6" stroke-width="2"/>
  <line x1="520" y1="167" x2="540" y2="167" stroke="#8b5cf6" stroke-width="2"/>
  <text x="530" y="185" font-size="10" fill="#8b5cf6" text-anchor="middle">Common DC Link (C<tspan dy="2" font-size="7">dc</tspan>)</text>
  <text x="555" y="210" font-size="10" fill="currentColor" text-anchor="middle">Controls V, X, and &#948; simultaneously (P &amp; Q flow)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5: Bipolar HVDC transmission link (left) and Unified Power Flow Controller combining shunt and series VSCs (right).</figcaption></figure>

| FACTS Device | Connection | Control Principle | Key Controlled Parameter |
| :--- | :--- | :--- | :--- |
| **TCR** | Shunt | Phase-angle fired reactor: \(B_L(\alpha) = \frac{1}{\omega L}\left(2 - \frac{2\alpha}{\pi} + \frac{\sin 2\alpha}{\pi}\right)\) | Continuous lagging VAR |
| **TSR** | Shunt | Discrete full-cycle reactor switching (zero harmonics) | Stepped lagging VAR |
| **TSC** | Shunt | Discrete capacitor bank switching at zero crossing | Stepped leading VAR |
| **SVC** | Shunt | Combination of TCR + TSC/FC | Bus voltage magnitude \(V\) |
| **STATCOM** | Shunt | Voltage Source Converter (VSC) as synthetic synchronous condenser | Voltage \(V\) (strong at low \(V\)) |
| **TCSC / TCSR** | Series | TCR in parallel with series capacitor / reactor | Effective line reactance \(X\) |
| **UPFC** | Combined | Back-to-back shunt + series VSC via common DC link | \(V,\ X,\ \delta\) independently |
| **IPFC** | Multi-line | Series VSCs sharing DC link across two+ lines | Multi-line active & reactive flow |

#### Worked Problem 5.1 — HVDC Rectifier Output & TCR Reactive Power
**Problem:** (a) A 6-pulse Graetz bridge HVDC rectifier operates from \(V_{LL} = 220\text{ kV}\) with firing angle \(\alpha = 15^\circ\), commutating reactance \(X_c = 12\ \Omega/\text{ph}\), and \(I_d = 1{,}200\text{ A}\). Find \(V_d\) and \(P_{\text{dc}}\). (b) A 3-phase \(132\text{ kV}\), \(50\text{ Hz}\) TCR uses \(L = 0.2\text{ H/ph}\) at firing angle \(\alpha = 120^\circ\) (measured from voltage zero). Compute the fundamental reactive power absorbed.

- **Part (a):**
  $$V_{do} = 1.35 \times 220 = 297.00\text{ kV}$$
  $$V_d = 297.00\cos 15^\circ - \frac{3}{\pi}(0.012)(1{,}200) = 286.88 - 13.75 = 273.13\text{ kV}$$
  $$P_{\text{dc}} = V_d I_d = 273.13 \times 1.2 = 327.75\text{ MW}$$
- **Part (b):**
  $$X_L = 2\pi(50)(0.2) = 62.832\ \Omega, \qquad \alpha = \frac{2\pi}{3}\text{ rad}$$
  $$B_L(120^\circ) = \frac{1}{62.832}\!\left(2 - \frac{4}{3} + \frac{\sin 240^\circ}{\pi}\right) = \frac{0.6667 - 0.2757}{62.832} = 0.006223\text{ S}$$
  $$Q_{\text{3-ph}} = V_{LL}^2 B_L = 132^2 \times 0.006223 = 108.43\text{ MVAr} \quad (Q_{\max} = 277.31\text{ MVAr})$$
- **Answer:** (a) \(V_d = 273.13\text{ kV},\ P_{\text{dc}} = 327.75\text{ MW}\); (b) \(Q_{\text{TCR}} = 108.43\text{ MVAr}\).

---

## Practice Problems

1. A single-phase two-wire \(50\text{ Hz}\) line has conductors of diameter \(1.6\text{ cm}\) spaced \(2.5\text{ m}\) apart. Find the loop inductance per km and line-to-line capacitance per km. *(Ans: \(L_{\text{loop}} = 2.40\text{ mH/km},\ C_{ab} = 0.00547\ \mu\text{F/km}\))*
2. A short 3-phase line has impedance \((4 + j12)\ \Omega/\text{ph}\) and delivers \(30\text{ MW}\) at \(0.85\text{ pf}\) lagging at \(110\text{ kV}\). Calculate sending-end line voltage and voltage regulation. *(Ans: \(V_{S,LL} = 115.6\text{ kV},\ \text{VR} = 5.09\%\))*
3. A single-core cable has conductor diameter \(2\text{ cm}\) and sheath inner diameter \(6\text{ cm}\) rated for \(66\text{ kV}_{LL}\) 3-phase operation. Find \(g_{\max}\) and \(g_{\min}\) at peak phase voltage. *(Ans: \(g_{\max} = 49.05\text{ kV/cm},\ g_{\min} = 16.35\text{ kV/cm}\))*
4. In a Murray loop test on a \(500\text{ m}\) 2-core cable, balance occurs with ratio arms \(R_1 = 100\ \Omega\) and \(R_2 = 300\ \Omega\) (connected to faulty core). Find fault distance from test end. *(Ans: \(d = 750\text{ m}\) from the far side / \(250\text{ m}\) if looped with \(R_1\) on faulty core; using \(d = \frac{R_2}{R_1+R_2}2L = 750\text{ m}\))*
5. Find the required inductance of a Petersen coil for a \(132\text{ kV}\), \(50\text{ Hz}\), \(150\text{ km}\) line with capacitance to earth of \(0.01\ \mu\text{F/km}\). *(Ans: \(L = \frac{1}{3\omega^2 C} = 2.251\text{ H}\))*

## Text Books

1. Power System Engineering: D P Kothari and I J Nagrath, Tata McGraw Hill
2. Electric Power Generation, Transmission and Distribution: S N Singh, PHI

## References

1. Power System Analysis: William D Stevenson Jr, John J Grainger, Tata McGraw Hill
2. Electrical machines, Drives and Power Systems: Thoedore Wildi, Pearson Ed.
3. Electrical power Distribution and Transmission: Luces M. Faulkenberry, Walter Coffer, Pearson Education
4. Power System Analysis: Hadi Saadat, Tata McGraw Hill

## Notes & Resources

- Refer to Module II ABCD matrix derivations when building load-flow scripts in MATLAB/Python.
- Keep SI units consistent across per-phase vs line-to-line quantities, especially for corona loss (\(\text{cm}\) & \(\text{kV}\)) and sag (\(\text{kg, m}\)).
