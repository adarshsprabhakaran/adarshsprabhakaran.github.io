---
title: "EE 010 606 L02 — VLSI Systems"
linkTitle: "VLSI Systems"
weight: 70
description: "MGU B.Tech EE (2010 Scheme) · Semester 6 · EE 010 606 L02 — VLSI Systems (4 credits)."
tags: ["B.Tech EE", "Semester 6", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 606 L02`
- **Semester:** Semester 6
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hours tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 54–55)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

Objective:
- To cater the needs of students who want a comprehensive study of the principle
and techniques of modern VLSI Design and Systems.

## Syllabus Overview

### Module I — (10 hours)

Process steps in IC fabrication: Silicon wafer preparation- Czochralski process- Diffusion of
impurities- physical mechanism- Ion implantation- Annealing process- Oxidation process-
Lithography- Chemical Vapour Deposition (CVD)- epitaxial growth- reactors- metallization-
patterning- wire bonding and packaging.

### Module II — (12 hours)

Monolithic components: Isolation of components- junction isolation and dielectric isolation.
Monolithic diodes- schottky diodes and transistors- buried layer- FET structures- JFET-
MOSFET- PMOS and NMOS, control of threshold voltage (Vth)- silicon gate technology-
Monolithic resistors- resistors in diffused regions-
MOS resistors- monolithic capacitors- junction and MOS structures- IC crossovers and vias.

### Module III — (13 hours)

CMOS technology: CMOS structures- Latch up in CMOS. CMOS circuits: combinational
logic circuits:- Inverter-NAND, NOR gates, complex logic circuits, Full adder circuit. CMOS
Transmission Gates (TG)- realization of Boolean functions using TGs. Complementary Pass
Transistor Logic (CPL)- CPL circuits: NAND, NOR gates, 4bit shifter.

### Module IV — (13 hours)

CMOS sequential logic circuits: SR flip-flop, JK flip-Flop, D latch circuits.
BiCMOS technology- Structure- BiCMOS circuits: Inverter, NAND gate, NOR gate.
CMOS Logic systems- Scaling of MOS structures- scaling factors- effects of miniaturization.

### Module V — (12 hours)

Gallium Arsenide Technology-:- Crystal structure- Doping process- Channeling effect-
MESFET. Comparison between Silicon and GaAS technologies.
Introduction to Programmable Logic Arrays (PLA) and Field Programmable Gate Arrays
(FPGA).

## Text Books

1. N Weste and K Eshrangian, "Principles of CMOS VLSI Design: A systems
perspective", Pearson Education.
2. Jan M Rabaey, Anantha Chandrakasan and Borivoje Nikolic, "Digital
Integrated Circuits – A Design Perspective, Prentice Hall

## References

1. S M Sze, VLSI technology, Me Graw Hill.
2. Douglas Pucknell, Basic VLSI design, PHI.
3. S.M.Kang & Y.Leblebici,CMOS digital integrated circuits, Mcgraw Hill.
4. K R Botkar, Integrated Circuits , Khanna Pub.

---

## Comprehensive Lecture Notes

> **Roadmap:** Very Large Scale Integration (VLSI) integrates millions to billions of transistors onto a single die. We start from the cleanroom physics of turning sand into patterned silicon wafers (Module I), move to monolithic active and passive devices (Module II), master static/pass-transistor CMOS combinational circuits (Module III), add sequential storage, BiCMOS buffers, and Dennard scaling (Module IV), and conclude with high-speed GaAs MESFETs and reconfigurable PLA/FPGA fabrics (Module V).

---

### Module I — Process Steps in IC Fabrication

#### 1.1 Silicon Wafer Preparation — Czochralski (CZ) Process
Electronic-grade silicon (EGS, purity \(99.9999999\%\), "nine nines") is melted in a high-purity quartz crucible at ~\(1425^\circ\text{C}\) inside an argon-filled RF-heated furnace. A single-crystal **seed** of desired orientation (`<100>` for CMOS due to lower interface trap density; `<111>` for BJTs) is dipped into the melt, rotated slowly, and pulled vertically upward to grow a cylindrical **ingot (boule)** up to 300 mm in diameter. Dopants (Boron for p-type, Phosphorus/Arsenic for n-type) are added to the melt. The boule is ground to exact diameter, notched/flatted for crystal orientation, sliced with a diamond wafer saw, lapped, chemically etched, and CMP-polished to mirror flatness.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 700 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- 5 clean fabrication cross-section steps -->
  <!-- Step 1: Bare Wafer + Oxidation -->
  <g transform="translate(16,45)">
    <rect x="0" y="65" width="110" height="52" fill="#3b82f6" fill-opacity="0.22" stroke="#3b82f6" stroke-width="1.5"/>
    <rect x="0" y="47" width="110" height="18" fill="#10b981" fill-opacity="0.32" stroke="#10b981" stroke-width="1.5"/>
    <text x="55" y="96" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600">p-Si Substrate</text>
    <text x="55" y="60" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">SiO₂</text>
    <text x="55" y="-12" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">1. Oxidation</text>
    <text x="55" y="136" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.8">Thermal dry/wet</text>
  </g>
  <polygon points="131,115 144,115 144,110 154,118 144,126 144,121 131,121" fill="currentColor" opacity="0.5"/>
  <!-- Step 2: Photolithography -->
  <g transform="translate(158,45)">
    <rect x="0" y="65" width="110" height="52" fill="#3b82f6" fill-opacity="0.22" stroke="#3b82f6" stroke-width="1.5"/>
    <rect x="0" y="47" width="110" height="18" fill="#10b981" fill-opacity="0.32" stroke="#10b981" stroke-width="1.5"/>
    <rect x="0" y="33" width="32" height="14" fill="#f59e0b" fill-opacity="0.5" stroke="#f59e0b" stroke-width="1.4"/>
    <rect x="78" y="33" width="32" height="14" fill="#f59e0b" fill-opacity="0.5" stroke="#f59e0b" stroke-width="1.4"/>
    <!-- UV arrows -->
    <g stroke="#8b5cf6" stroke-width="1.8">
      <line x1="45" y1="6" x2="45" y2="39"/><line x1="65" y1="6" x2="65" y2="39"/>
    </g>
    <text x="55" y="96" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600">p-Si</text>
    <text x="55" y="18" text-anchor="middle" fill="#8b5cf6" font-size="9" font-weight="700">UV</text>
    <text x="55" y="-12" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">2. Lithography</text>
    <text x="55" y="136" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.8">PR coat + expose</text>
  </g>
  <polygon points="273,115 286,115 286,110 296,118 286,126 286,121 273,121" fill="currentColor" opacity="0.5"/>
  <!-- Step 3: Etching -->
  <g transform="translate(300,45)">
    <rect x="0" y="65" width="110" height="52" fill="#3b82f6" fill-opacity="0.22" stroke="#3b82f6" stroke-width="1.5"/>
    <rect x="0" y="47" width="32" height="18" fill="#10b981" fill-opacity="0.32" stroke="#10b981" stroke-width="1.5"/>
    <rect x="78" y="47" width="32" height="18" fill="#10b981" fill-opacity="0.32" stroke="#10b981" stroke-width="1.5"/>
    <text x="55" y="96" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600">p-Si</text>
    <text x="55" y="60" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="700">Window</text>
    <text x="55" y="-12" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">3. Oxide Etch</text>
    <text x="55" y="136" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.8">HF / RIE + strip PR</text>
  </g>
  <polygon points="415,115 428,115 428,110 438,118 428,126 428,121 415,121" fill="currentColor" opacity="0.5"/>
  <!-- Step 4: Doping (Diffusion / Ion Implant) -->
  <g transform="translate(442,45)">
    <rect x="0" y="65" width="110" height="52" fill="#3b82f6" fill-opacity="0.22" stroke="#3b82f6" stroke-width="1.5"/>
    <rect x="0" y="47" width="32" height="18" fill="#10b981" fill-opacity="0.32" stroke="#10b981" stroke-width="1.5"/>
    <rect x="78" y="47" width="32" height="18" fill="#10b981" fill-opacity="0.32" stroke="#10b981" stroke-width="1.5"/>
    <path d="M 32 65 Q 55 98 78 65 Z" fill="#ef4444" fill-opacity="0.38" stroke="#ef4444" stroke-width="1.5"/>
    <text x="55" y="79" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="700">n+</text>
    <text x="55" y="106" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">p-Si</text>
    <text x="55" y="-12" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">4. Doping</text>
    <text x="55" y="136" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.8">Implant + anneal</text>
  </g>
  <polygon points="557,115 570,115 570,110 580,118 570,126 570,121 557,121" fill="currentColor" opacity="0.5"/>
  <!-- Step 5: Metallization & Passivation -->
  <g transform="translate(584,45)">
    <rect x="0" y="65" width="102" height="52" fill="#3b82f6" fill-opacity="0.22" stroke="#3b82f6" stroke-width="1.5"/>
    <rect x="0" y="47" width="28" height="18" fill="#10b981" fill-opacity="0.32" stroke="#10b981" stroke-width="1.5"/>
    <rect x="74" y="47" width="28" height="18" fill="#10b981" fill-opacity="0.32" stroke="#10b981" stroke-width="1.5"/>
    <path d="M 28 65 Q 51 98 74 65 Z" fill="#ef4444" fill-opacity="0.38" stroke="#ef4444" stroke-width="1.5"/>
    <!-- Al/Cu metal plug -->
    <polygon points="20,34 82,34 82,47 72,47 72,65 30,65 30,47 20,47" fill="currentColor" fill-opacity="0.45" stroke="currentColor" stroke-width="1.3"/>
    <text x="51" y="44" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">Al / Cu</text>
    <text x="51" y="106" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">p-Si</text>
    <text x="51" y="-12" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">5. Metallize</text>
    <text x="51" y="136" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.8">PVD + pattern</text>
  </g>
  <text x="350" y="205" text-anchor="middle" fill="currentColor" font-size="11" opacity="0.8">Repeated across 20–50+ mask layers to build multi-level CMOS integrated circuits</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Core planar IC fabrication sequence from thermal oxidation and photolithography to dopant implantation and metallization.</figcaption>
</figure>

#### 1.2 Diffusion, Ion Implantation & Annealing
- **Diffusion (900–1200 °C):** Governed by Fick's Laws:
  $$J = -D \frac{\partial N}{\partial x}, \qquad \frac{\partial N}{\partial t} = D \frac{\partial^2 N}{\partial x^2}, \qquad D = D_0 e^{-E_a / (k_B T)}$$
  Two-step process:
  1. **Pre-deposition** (constant surface concentration \(N_s\)): complementary error function profile \(N(x,t) = N_s\,\text{erfc}\!\left(\frac{x}{2\sqrt{Dt}}\right)\).
  2. **Drive-in** (constant total dose \(Q\) atoms/\(\text{cm}^2\)): Gaussian profile \(N(x,t) = \frac{Q}{\sqrt{\pi D t}}\exp\!\left(-\frac{x^2}{4Dt}\right)\).
- **Ion Implantation:** Dopant ions are accelerated to 10 keV–500 keV, mass-selected by a bending magnet, and shot directly into silicon. Allows ultra-precise dose control (\(10^{11}\text{–}10^{16}\text{ ions/cm}^2\)), low temperature, minimal lateral spread, and depth control via **projected range \(R_p\)** (Gaussian profile with straggle \(\Delta R_p\)).
- **Annealing:** Ion bombardment damages the crystal lattice and leaves dopants at interstitial (inactive) sites. **Thermal or Rapid Thermal Annealing (RTA, 900–1100 °C for seconds)** recrystallizes silicon and moves dopants to substitutional sites so they become electrically active.

#### 1.3 Thermal Oxidation — Deal–Grove Model
Silicon reacts with \(\text{O}_2\) (**dry oxidation**: slow, dense, high-quality gate oxide) or \(\text{H}_2\text{O}\) (**wet oxidation**: fast, thicker field oxide):
$$x_o^2 + A x_o = B(t + \tau)$$
- For short times (\(t \ll A^2 / 4B\)): **linear regime** \(x_o \approx \frac{B}{A}(t+\tau)\) (surface-reaction limited).
- For long times (\(t \gg A^2 / 4B\)): **parabolic regime** \(x_o \approx \sqrt{Bt}\) (oxidant diffusion limited).
- Oxide growth consumes silicon: **44% of \(x_o\)** grows below the original Si surface and **56%** expands upward.

#### 1.4 Lithography, CVD, Epitaxy, Metallization & Packaging
- **Photolithography:** Spin-coat **photoresist** (positive: exposed area dissolves; negative: exposed area cross-links) → soft bake → align photomask & expose (DUV 193 nm / EUV 13.5 nm) → develop → etch (\(\text{HF}\) wet isotropic vs. **RIE** dry anisotropic plasma) → strip resist. Minimum feature size obeys Rayleigh's criterion: \(CD = k_1 \dfrac{\lambda}{NA}\).
- **Chemical Vapour Deposition (CVD):** Gaseous precursors decompose/react on heated wafers to deposit thin films: \(\text{SiO}_2\), \(\text{Si}_3\text{N}_4\), polysilicon, tungsten. Variants: APCVD, **LPCVD** (excellent step coverage), **PECVD** (low temperature, plasma-assisted).
- **Epitaxial Growth & Reactors:** Growing a single-crystal layer matching substrate orientation (e.g., lightly doped n-epi over p-substrate for BJTs). Reactor types: **horizontal**, **vertical (pancake)**, and **barrel** reactors heated by RF induction or IR lamps.
- **Metallization & Patterning:** Sputtering/PVD of **Al** (legacy, alloyed with 1% Si to prevent junction spiking) or **Cu dual-damascene** (lower resistivity, better electromigration resistance, requires TaN/TiN diffusion barrier).
- **Wire Bonding & Packaging:** Die saw → die attach → wire bonding (**gold ball/thermosonic** or **aluminum wedge/ultrasonic**; modern high-pin-count chips use **flip-chip C4 solder bumps**) → plastic/ceramic encapsulation (DIP, QFP, BGA).

#### Worked Problem — Module I

**Problem 1.1 (Thermal Oxidation Thickness — Deal–Grove Model):**
A bare silicon wafer is oxidized in dry \(\text{O}_2\) at \(1000^\circ\text{C}\) for \(2.0\text{ hours}\). Given Deal–Grove constants \(B = 0.0117\,\mu\text{m}^2/\text{h}\), \(A = 0.165\,\mu\text{m}\), and \(\tau = 0.37\text{ h}\), calculate the resulting oxide thickness \(x_o\) and compare with wet oxidation (\(B_w = 0.287\,\mu\text{m}^2/\text{h}\), \(A_w = 0.226\,\mu\text{m}\), \(\tau_w = 0\)) for the same \(2.0\text{ h}\).

*Solution:*
- **Formula:** \(x_o^2 + A x_o - B(t + \tau) = 0 \implies x_o = \dfrac{-A + \sqrt{A^2 + 4B(t+\tau)}}{2}\).
- **Dry \(\text{O}_2\):**
  $$x_o = \frac{-0.165 + \sqrt{0.165^2 + 4(0.0117)(2.37)}}{2} = \frac{-0.165 + \sqrt{0.027225 + 0.110916}}{2} = \frac{-0.165 + 0.37167}{2} = 0.1033\,\mu\text{m} = 103.3\text{ nm}$$
- **Wet \(\text{O}_2\):**
  $$x_{o,w} = \frac{-0.226 + \sqrt{0.226^2 + 4(0.287)(2.0)}}{2} = \frac{-0.226 + \sqrt{0.051076 + 2.296}}{2} = \frac{-0.226 + 1.5320}{2} = 0.6530\,\mu\text{m} = 653.0\text{ nm}$$
- **Answer:** Dry oxide \(= 103.3\text{ nm}\) (gate quality); wet oxide \(= 653.0\text{ nm}\) (\(\approx 6.3\times\) faster, ideal for thick field oxide).

---

### Module II — Monolithic Components

#### 2.1 Isolation of Monolithic Components
1. **Junction Isolation:** Each transistor sits in an n-type epi island surrounded by a p-type isolation wall diffused down to the p-type substrate. Substrate is tied to the *most negative* potential so the pn isolation walls stay reverse-biased. Simple and cheap, but adds parasitic capacitance and leakage.
2. **Dielectric Isolation (SOI / LOCOS / STI):** Devices sit inside tubs completely separated by \(\text{SiO}_2\) (**LOCOS**—Local Oxidation of Silicon, or modern **STI**—Shallow Trench Isolation). Eliminates latch-up, drastically cuts parasitic capacitance, and increases speed/radiation hardness.

#### 2.2 Monolithic Diodes, Schottky Diodes, Buried Layer & FETs
- **Monolithic Diodes:** Typically built from BJTs by shorting collector-to-base (low forward drop, fast switching) or using base–emitter junction.
- **Schottky Diode:** Metal–semiconductor junction (e.g., PtSi or Al on lightly doped n-Si). Majority-carrier device → virtually **zero minority-carrier storage time** and low forward drop (\(0.25\text{–}0.4\text{ V}\)). Used in Schottky-clamped TTL to prevent BJT saturation.
- **Buried Layer (\(n^+\)):** Heavy antimony/arsenic layer placed underneath the collector of an integrated NPN BJT *before* epi growth. Drops collector series resistance \(R_C\) dramatically (from ~k\(\Omega\) to tens of \(\Omega\)), boosting frequency and lowering \(V_{CE,\text{sat}}\).
- **JFET vs. MOSFET:** JFET uses a reverse-biased pn junction to pinch off the conducting channel (always depletion-mode). **MOSFET** uses an insulated **metal/polysilicon–\(\text{SiO}_2\)–silicon** gate structure with **self-aligned silicon-gate technology** (polysilicon gate itself acts as the mask for source/drain implantation, eliminating overlap capacitance \(C_{gd}\)!).

**Drain Current Equations (Square-Law NMOS Model):**
- **Cutoff** (\(V_{GS} < V_{th}\)): \(I_D = 0\)
- **Linear (Triode)** (\(V_{GS} \ge V_{th},\; V_{DS} < V_{GS} - V_{th}\)):
  $$I_D = \mu_n C_{ox} \frac{W}{L}\left[(V_{GS} - V_{th})V_{DS} - \frac{V_{DS}^2}{2}\right]$$
- **Saturation** (\(V_{GS} \ge V_{th},\; V_{DS} \ge V_{GS} - V_{th}\)):
  $$I_D = \frac{1}{2}\mu_n C_{ox} \frac{W}{L}(V_{GS} - V_{th})^2\,(1 + \lambda V_{DS})$$

**Control of Threshold Voltage (\(V_{th}\)):**
$$V_{th} = V_{th0} + \gamma\left(\sqrt{|2\phi_F + V_{SB}|} - \sqrt{|2\phi_F|}\right)$$
where \(V_{th0} = \Phi_{ms} - \frac{Q_{ox}}{C_{ox}} + 2\phi_F + \frac{\sqrt{2\varepsilon_s q N_A |2\phi_F|}}{C_{ox}}\). In fabrication, \(V_{th}\) is tuned precisely by:
1. **Threshold-adjust ion implantation** (shallow boron for enhancement NMOS, phosphorus to lower \(V_{th}\) or make depletion mode).
2. Gate oxide thickness \(t_{ox}\) (\(C_{ox} = \varepsilon_{ox}/t_{ox}\)).
3. Gate material work-function (\(\text{n}^+\) vs \(\text{p}^+\) polysilicon / high-k metal gate).
4. Substrate doping \(N_A\) and back-gate bias \(V_{SB}\) (**body effect**).

#### 2.3 Monolithic Resistors, Capacitors, Crossovers & Vias
- **Diffused Resistors:** Made from base p-diffusion (sheet resistance \(R_s \approx 100\text{–}200\,\Omega/\square\)) or pinched resistor (\(2\text{–}5\,\text{k}\Omega/\square\)). Resistance depends strictly on layout aspect ratio:
  $$R = R_s \frac{L}{W} \quad \text{(in ohms, } R_s = \rho / t\text{)}$$
- **MOS Resistors:** A MOSFET biased in triode or diode-connected acts as a compact active load resistor (huge area savings vs diffused strips).
- **Monolithic Capacitors:**
  - *Junction capacitor:* Reverse-biased pn junction (voltage-dependent, \(C \propto V^{-1/2}\)).
  - *MOS capacitor:* Polysilicon / \(\text{SiO}_2\) / heavily doped \(\text{n}^+\) Si (linear, high capacitance per unit area \(C_{ox} = \varepsilon_0 \varepsilon_{ox}/t_{ox}\)).
- **IC Crossovers & Vias:** Crossovers route one signal orthogonally over another using an insulated metal layer (or buried diffused tunnel under metal). **Vias** are etched vertical tungsten/copper plugs connecting Metal-\(n\) to Metal-\((n+1)\) (a **contact** connects Metal-1 to polysilicon or active diffusion).

#### Worked Problems — Module II

**Problem 2.1 (Diffused Resistor, Gate Capacitance & Body Effect):**
(a) A p-diffusion layer has sheet resistance \(R_s = 100\,\Omega/\square\). Find the resistance of a strip with \(L = 50\,\mu\text{m}\) and \(W = 5\,\mu\text{m}\).
(b) A MOSFET has \(\text{SiO}_2\) gate thickness \(t_{ox} = 10\text{ nm}\) (\(\varepsilon_r = 3.9\)). Find \(C_{ox}\) in \(\mu\text{F/cm}^2\) and \(\text{fF/}\mu\text{m}^2\).
(c) If \(V_{th0} = 0.70\text{ V}\), \(\gamma = 0.40\text{ V}^{1/2}\), \(|2\phi_F| = 0.60\text{ V}\), and \(V_{SB} = 1.80\text{ V}\), find \(V_{th}\).

*Solution:*
- **Part (a):** \(R = R_s \frac{L}{W} = 100 \times \frac{50}{5} = 1000\,\Omega = 1.0\,\text{k}\Omega\).
- **Part (b):** \(\varepsilon_{ox} = 3.9 \times 8.854 \times 10^{-14} = 3.453 \times 10^{-13}\text{ F/cm}\); \(t_{ox} = 10\text{ nm} = 1.0 \times 10^{-6}\text{ cm}\).
  $$C_{ox} = \frac{3.453 \times 10^{-13}}{1.0 \times 10^{-6}} = 0.345\,\mu\text{F/cm}^2 = 3.45\text{ fF/}\mu\text{m}^2$$
- **Part (c):**
  $$V_{th} = 0.70 + 0.40\left(\sqrt{0.60 + 1.80} - \sqrt{0.60}\right) = 0.70 + 0.40(1.5492 - 0.7746) = 1.0098\text{ V}$$
- **Answer:** (a) \(1.0\,\text{k}\Omega\); (b) \(0.345\,\mu\text{F/cm}^2\) (\(3.45\text{ fF/}\mu\text{m}^2\)); (c) \(V_{th} = 1.01\text{ V}\).

**Problem 2.2 (NMOS Drain Current):**
An NMOS transistor has \(\mu_n C_{ox} = 200\,\mu\text{A/V}^2\), \(W/L = 10\), and \(V_{th} = 0.6\text{ V}\). For \(V_{GS} = 2.0\text{ V}\), calculate \(I_D\) at (a) \(V_{DS} = 0.5\text{ V}\), and (b) \(V_{DS} = 2.0\text{ V}\) (ignore channel-length modulation).

*Solution:*
- \(k_n = \mu_n C_{ox}(W/L) = 200 \times 10^{-6} \times 10 = 2.0\text{ mA/V}^2\); overdrive \(V_{GS} - V_{th} = 1.4\text{ V}\).
- **Part (a):** Since \(V_{DS} = 0.5 < 1.4\text{ V}\) → **Linear region**:
  $$I_D = 2.0\left[(1.4)(0.5) - \frac{0.5^2}{2}\right] = 2.0(0.70 - 0.125) = 1.15\text{ mA}$$
- **Part (b):** Since \(V_{DS} = 2.0 \ge 1.4\text{ V}\) → **Saturation region**:
  $$I_D = \frac{1}{2}(2.0)(1.4)^2 = 1.96\text{ mA}$$
- **Answer:** (a) \(1.15\text{ mA}\); (b) \(1.96\text{ mA}\).

---

### Module III — CMOS Technology & Combinational Logic

#### 3.1 CMOS Structures & Latch-Up
CMOS places an **NMOS** transistor in a p-substrate and a **PMOS** transistor inside an n-well (or twin-tub/twin-well). Inherent to this 4-layer `p-n-p-n` structure are two coupled **parasitic BJTs**: a vertical **PNP** (collector = p-substrate, base = n-well, emitter = PMOS \(\text{p}^+\)) and a lateral **NPN** (collector = n-well, base = p-substrate, emitter = NMOS \(\text{n}^+\)), coupled through substrate resistance \(R_{\text{sub}}\) and well resistance \(R_{\text{well}}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- p-substrate -->
  <rect x="40" y="95" width="600" height="145" fill="#3b82f6" fill-opacity="0.14" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="120" y="225" fill="#3b82f6" font-size="12" font-weight="700">p-Substrate (tied to GND)</text>
  <!-- n-well -->
  <rect x="340" y="95" width="265" height="92" rx="14" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="1.8"/>
  <text x="530" y="176" fill="#10b981" font-size="12" font-weight="700">n-Well (VDD)</text>
  <!-- NMOS diffusions (p+ tap, n+ S, n+ D) -->
  <rect x="60" y="85" width="42" height="26" fill="#8b5cf6" fill-opacity="0.4" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="81" y="102" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">p+</text>
  <rect x="122" y="85" width="52" height="26" fill="#ef4444" fill-opacity="0.4" stroke="#ef4444" stroke-width="1.4"/>
  <text x="148" y="102" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">n+ (S)</text>
  <rect x="234" y="85" width="52" height="26" fill="#ef4444" fill-opacity="0.4" stroke="#ef4444" stroke-width="1.4"/>
  <text x="260" y="102" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">n+ (D)</text>
  <!-- NMOS Gate -->
  <rect x="174" y="79" width="60" height="8" fill="#10b981" fill-opacity="0.5"/>
  <rect x="178" y="65" width="52" height="14" fill="#f59e0b" fill-opacity="0.6" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="204" y="59" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">Poly Gate</text>
  <text x="204" y="132" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">NMOS</text>
  <!-- PMOS diffusions (p+ D, p+ S, n+ tap) -->
  <rect x="364" y="85" width="52" height="26" fill="#8b5cf6" fill-opacity="0.4" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="390" y="102" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">p+ (D)</text>
  <rect x="476" y="85" width="52" height="26" fill="#8b5cf6" fill-opacity="0.4" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="502" y="102" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">p+ (S)</text>
  <rect x="546" y="85" width="42" height="26" fill="#ef4444" fill-opacity="0.4" stroke="#ef4444" stroke-width="1.4"/>
  <text x="567" y="102" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">n+</text>
  <!-- PMOS Gate -->
  <rect x="416" y="79" width="60" height="8" fill="#10b981" fill-opacity="0.5"/>
  <rect x="420" y="65" width="52" height="14" fill="#f59e0b" fill-opacity="0.6" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="446" y="59" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">Poly Gate</text>
  <text x="446" y="132" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">PMOS</text>
  <!-- Power connections -->
  <text x="81" y="42" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">GND</text>
  <line x1="81" y1="48" x2="81" y2="85" stroke="currentColor" stroke-width="1.8"/>
  <line x1="148" y1="54" x2="148" y2="85" stroke="currentColor" stroke-width="1.8"/>
  <line x1="81" y1="54" x2="148" y2="54" stroke="currentColor" stroke-width="1.8"/>
  <text x="567" y="42" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700">VDD</text>
  <line x1="567" y1="48" x2="567" y2="85" stroke="#ef4444" stroke-width="1.8"/>
  <line x1="502" y1="54" x2="502" y2="85" stroke="#ef4444" stroke-width="1.8"/>
  <line x1="502" y1="54" x2="567" y2="54" stroke="#ef4444" stroke-width="1.8"/>
  <!-- Output connection between drains -->
  <path d="M 260 85 L 260 32 L 390 32 L 390 85" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="325" y="24" text-anchor="middle" fill="#3b82f6" font-size="11" font-weight="700">V_out</text>
  <!-- Parasitic Thyristor overlay (dashed red) -->
  <g stroke="#ef4444" stroke-width="1.8" stroke-dasharray="5 3" fill="none">
    <path d="M 148 111 L 148 168 L 285 168 L 340 155"/>
    <path d="M 502 111 L 502 150 L 392 150 L 392 205 L 220 205 L 220 170"/>
  </g>
  <rect x="202" y="156" width="60" height="22" rx="4" fill="#ef4444" fill-opacity="0.14" stroke="#ef4444" stroke-width="1.4"/>
  <text x="232" y="171" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">Q_NPN</text>
  <rect x="444" y="139" width="60" height="22" rx="4" fill="#ef4444" fill-opacity="0.14" stroke="#ef4444" stroke-width="1.4"/>
  <text x="474" y="154" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">Q_PNP</text>
  <text x="315" y="200" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">R_sub</text>
  <text x="530" y="136" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">R_well</text>
  <text x="340" y="256" text-anchor="middle" fill="currentColor" font-size="10.5" opacity="0.85">Latch-up criterion: β_NPN × β_PNP ≥ 1  (forms low-impedance VDD–GND SCR short!)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: CMOS n-well inverter cross-section illustrating the parasitic NPN/PNP thyristor (SCR) path responsible for latch-up.</figcaption>
</figure>

**Latch-up Prevention:** Guard rings around I/O pads, frequent substrate/well tap ties (minimizing \(R_{\text{sub}}, R_{\text{well}}\)), heavily doped substrate + thin lightly doped epi layer, wider n+/p+ spacing, or trench/SOI isolation.

#### 3.2 CMOS Inverter & Voltage Transfer Characteristic (VTC)
A CMOS inverter connects a PMOS pull-up (source to \(V_{DD}\)) and NMOS pull-down (source to GND) with tied gates and drains. It provides **rail-to-rail output swing** (\(V_{OL} = 0\), \(V_{OH} = V_{DD}\)), **virtually zero static power**, and high noise margins.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 275" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Panel 1: CMOS Inverter Schematic -->
  <g transform="translate(30,20)">
    <text x="95" y="14" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">CMOS Inverter</text>
    <!-- VDD -->
    <text x="115" y="38" text-anchor="middle" fill="#ef4444" font-size="11" font-weight="700">V_DD</text>
    <line x1="95" y1="44" x2="135" y2="44" stroke="#ef4444" stroke-width="2.2"/>
    <line x1="115" y1="44" x2="115" y2="62" stroke="currentColor" stroke-width="1.8"/>
    <!-- PMOS -->
    <line x1="115" y1="62" x2="95" y2="62" stroke="currentColor" stroke-width="1.8"/>
    <line x1="95" y1="62" x2="95" y2="96" stroke="#10b981" stroke-width="2.2"/>
    <line x1="95" y1="96" x2="115" y2="96" stroke="currentColor" stroke-width="1.8"/>
    <line x1="86" y1="64" x2="86" y2="94" stroke="#10b981" stroke-width="2.2"/>
    <circle cx="80" cy="79" r="4.5" fill="none" stroke="#10b981" stroke-width="1.8"/>
    <text x="128" y="83" fill="#10b981" font-size="10.5" font-weight="700">PMOS</text>
    <!-- Output node -->
    <line x1="115" y1="96" x2="115" y2="148" stroke="currentColor" stroke-width="1.8"/>
    <line x1="115" y1="122" x2="178" y2="122" stroke="#3b82f6" stroke-width="2.2"/>
    <circle cx="115" cy="122" r="3.5" fill="#3b82f6"/>
    <text x="184" y="126" fill="#3b82f6" font-size="11.5" font-weight="700">V_out</text>
    <!-- Load cap -->
    <line x1="158" y1="122" x2="158" y2="162" stroke="currentColor" stroke-width="1.5"/>
    <line x1="146" y1="162" x2="170" y2="162" stroke="#8b5cf6" stroke-width="2.5"/>
    <line x1="146" y1="170" x2="170" y2="170" stroke="#8b5cf6" stroke-width="2.5"/>
    <line x1="158" y1="170" x2="158" y2="195" stroke="currentColor" stroke-width="1.5"/>
    <text x="176" y="170" fill="#8b5cf6" font-size="10" font-weight="600">C_L</text>
    <!-- NMOS -->
    <line x1="115" y1="148" x2="95" y2="148" stroke="currentColor" stroke-width="1.8"/>
    <line x1="95" y1="148" x2="95" y2="182" stroke="#3b82f6" stroke-width="2.2"/>
    <line x1="95" y1="182" x2="115" y2="182" stroke="currentColor" stroke-width="1.8"/>
    <line x1="86" y1="150" x2="86" y2="180" stroke="#3b82f6" stroke-width="2.2"/>
    <text x="126" y="168" fill="#3b82f6" font-size="10.5" font-weight="700">NMOS</text>
    <!-- GND -->
    <line x1="115" y1="182" x2="115" y2="205" stroke="currentColor" stroke-width="1.8"/>
    <line x1="102" y1="205" x2="128" y2="205" stroke="currentColor" stroke-width="2"/>
    <line x1="107" y1="211" x2="123" y2="211" stroke="currentColor" stroke-width="1.6"/>
    <line x1="112" y1="217" x2="118" y2="217" stroke="currentColor" stroke-width="1.4"/>
    <line x1="148" y1="195" x2="168" y2="195" stroke="currentColor" stroke-width="1.6"/>
    <!-- Input -->
    <path d="M 75 79 L 55 79 L 55 165 L 86 165" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
    <line x1="18" y1="122" x2="55" y2="122" stroke="#f59e0b" stroke-width="2.2"/>
    <text x="12" y="126" text-anchor="end" fill="#f59e0b" font-size="11.5" font-weight="700">V_in</text>
  </g>
  <!-- Panel 2: VTC Curve -->
  <g transform="translate(290,20)">
    <text x="180" y="14" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">Voltage Transfer Characteristic (VTC)</text>
    <!-- Axes -->
    <line x1="45" y1="210" x2="345" y2="210" stroke="currentColor" stroke-width="1.8"/>
    <line x1="45" y1="210" x2="45" y2="30" stroke="currentColor" stroke-width="1.8"/>
    <text x="195" y="242" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">Input Voltage  V_in</text>
    <text x="10" y="120" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600" transform="rotate(-90 10 120)">Output  V_out</text>
    <!-- Ref dashed lines -->
    <line x1="45" y1="50" x2="310" y2="50" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4 3"/>
    <line x1="45" y1="210" x2="205" y2="50" stroke="currentColor" stroke-opacity="0.25" stroke-dasharray="3 3"/>
    <text x="38" y="54" text-anchor="end" fill="currentColor" font-size="10.5">V_DD</text>
    <text x="38" y="214" text-anchor="end" fill="currentColor" font-size="10.5">0</text>
    <!-- Region bands -->
    <g stroke="#8b5cf6" stroke-opacity="0.35" stroke-dasharray="3 3" stroke-width="1">
      <line x1="100" y1="45" x2="100" y2="210"/>
      <line x1="145" y1="45" x2="145" y2="210"/>
      <line x1="168" y1="45" x2="168" y2="210"/>
      <line x1="191" y1="45" x2="191" y2="210"/>
      <line x1="236" y1="45" x2="236" y2="210"/>
    </g>
    <g fill="#8b5cf6" font-size="9.5" font-weight="700" text-anchor="middle">
      <text x="72" y="226">A</text><text x="122" y="226">B</text><text x="157" y="226">C</text>
      <text x="213" y="226">D</text><text x="275" y="226">E</text>
    </g>
    <!-- VTC curve -->
    <path d="M 45 50 L 105 50 Q 140 50 152 68 L 168 130 L 184 192 Q 196 210 232 210 L 325 210" fill="none" stroke="#3b82f6" stroke-width="3"/>
    <!-- Operating points -->
    <circle cx="145" cy="60" r="4" fill="#ef4444"/>
    <circle cx="168" cy="130" r="4.5" fill="#10b981"/>
    <circle cx="191" cy="200" r="4" fill="#ef4444"/>
    <text x="122" y="64" fill="#ef4444" font-size="9.5" font-weight="700">V_IL (slope=-1)</text>
    <text x="178" y="132" fill="#10b981" font-size="10.5" font-weight="700">V_M</text>
    <text x="200" y="198" fill="#ef4444" font-size="9.5" font-weight="700">V_IH (slope=-1)</text>
    <!-- Noise margin arrows -->
    <text x="260" y="75" fill="currentColor" font-size="9.8" opacity="0.85">A: n-OFF, p-LIN</text>
    <text x="260" y="90" fill="currentColor" font-size="9.8" opacity="0.85">B: n-SAT, p-LIN</text>
    <text x="260" y="105" fill="#10b981" font-size="9.8" font-weight="600">C: Both SAT</text>
    <text x="260" y="120" fill="currentColor" font-size="9.8" opacity="0.85">D: n-LIN, p-SAT</text>
    <text x="260" y="135" fill="currentColor" font-size="9.8" opacity="0.85">E: n-LIN, p-OFF</text>
  </g>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.2: CMOS inverter schematic (left) and its five-region Voltage Transfer Characteristic (right) showing switching threshold V_M and unity-gain points V_IL, V_IH.</figcaption>
</figure>

**Switching Threshold \(V_M\):** Both devices are in saturation at \(V_{in} = V_M\). Equating \(I_{Dn} = |I_{Dp}|\) with \(r = \sqrt{\beta_n / \beta_p}\):
$$V_M = \frac{V_{DD} + V_{tp} + r V_{tn}}{1 + r}$$
*(Here \(V_{tp} < 0\); for symmetric CMOS \(r = 1\) and \(V_{tn} = |V_{tp}|\), \(V_M = V_{DD}/2\) and \(V_{IL} = \frac{3V_{DD} + 2V_{tn}}{8}\), \(V_{IH} = \frac{5V_{DD} - 2V_{tn}}{8}\)).*
- **Dynamic power:** \(P_{\text{dyn}} = \alpha\,C_L\,V_{DD}^2\,f\), where \(\alpha\) is switching activity factor.
- **Propagation delay:** \(t_p \approx 0.69\,R_{\text{eq}}\,C_L\) (with \(t_p = \frac{t_{pHL} + t_{pLH}}{2}\)).

#### 3.3 CMOS Combinational Gates, Transmission Gates (TG) & CPL
- **Static CMOS Principle:** Complementary Pull-Up Network (**PUN**, PMOS) connects \(V_{DD}\) to output; Pull-Down Network (**PDN**, NMOS) connects GND to output. **De Morgan duality:** series in PDN ↔ parallel in PUN!
  - **NAND2:** 2 NMOS in series (PDN), 2 PMOS in parallel (PUN).
  - **NOR2:** 2 NMOS in parallel (PDN), 2 PMOS in series (PUN).
  - **Complex AOI/OAI gates:** e.g. \(Y = \overline{(A+B)\cdot C}\) realized in 6 transistors (single stage!).
  - **CMOS Full Adder:** Standard static complementary full adder uses **28 transistors** (symmetry between sum and carry networks).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 260" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- LEFT: CMOS NAND2 -->
  <g transform="translate(20,18)">
    <text x="145" y="14" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">CMOS NAND2:  Y = (A·B)'</text>
    <!-- VDD bar -->
    <line x1="65" y1="36" x2="225" y2="36" stroke="#ef4444" stroke-width="2.2"/>
    <text x="235" y="40" fill="#ef4444" font-size="10.5" font-weight="700">VDD</text>
    <!-- PMOS A (left) -->
    <line x1="95" y1="36" x2="95" y2="62" stroke="currentColor" stroke-width="1.7"/>
    <rect x="85" y="62" width="20" height="28" rx="3" fill="#10b981" fill-opacity="0.22" stroke="#10b981" stroke-width="1.8"/>
    <circle cx="80" cy="76" r="3.5" fill="none" stroke="#10b981" stroke-width="1.6"/>
    <text x="68" y="80" text-anchor="end" fill="currentColor" font-size="10.5" font-weight="700">A</text>
    <line x1="95" y1="90" x2="95" y2="112" stroke="currentColor" stroke-width="1.7"/>
    <!-- PMOS B (right) -->
    <line x1="195" y1="36" x2="195" y2="62" stroke="currentColor" stroke-width="1.7"/>
    <rect x="185" y="62" width="20" height="28" rx="3" fill="#10b981" fill-opacity="0.22" stroke="#10b981" stroke-width="1.8"/>
    <circle cx="180" cy="76" r="3.5" fill="none" stroke="#10b981" stroke-width="1.6"/>
    <text x="168" y="80" text-anchor="end" fill="currentColor" font-size="10.5" font-weight="700">B</text>
    <line x1="195" y1="90" x2="195" y2="112" stroke="currentColor" stroke-width="1.7"/>
    <!-- Join to output -->
    <line x1="95" y1="112" x2="245" y2="112" stroke="#3b82f6" stroke-width="2.2"/>
    <circle cx="145" cy="112" r="3.5" fill="#3b82f6"/>
    <text x="252" y="116" fill="#3b82f6" font-size="11.5" font-weight="700">Y</text>
    <!-- Series NMOS A, B -->
    <line x1="145" y1="112" x2="145" y2="128" stroke="currentColor" stroke-width="1.7"/>
    <rect x="135" y="128" width="20" height="28" rx="3" fill="#3b82f6" fill-opacity="0.22" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="122" y="146" text-anchor="end" fill="currentColor" font-size="10.5" font-weight="700">A</text>
    <line x1="145" y1="156" x2="145" y2="172" stroke="currentColor" stroke-width="1.7"/>
    <rect x="135" y="172" width="20" height="28" rx="3" fill="#3b82f6" fill-opacity="0.22" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="122" y="190" text-anchor="end" fill="currentColor" font-size="10.5" font-weight="700">B</text>
    <line x1="145" y1="200" x2="145" y2="216" stroke="currentColor" stroke-width="1.7"/>
    <line x1="130" y1="216" x2="160" y2="216" stroke="currentColor" stroke-width="2"/>
    <line x1="136" y1="222" x2="154" y2="222" stroke="currentColor" stroke-width="1.6"/>
  </g>
  <!-- Divider -->
  <line x1="340" y1="25" x2="340" y2="238" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="4 4"/>
  <!-- RIGHT: CMOS NOR2 -->
  <g transform="translate(360,18)">
    <text x="145" y="14" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">CMOS NOR2:  Y = (A+B)'</text>
    <line x1="115" y1="36" x2="175" y2="36" stroke="#ef4444" stroke-width="2.2"/>
    <text x="184" y="40" fill="#ef4444" font-size="10.5" font-weight="700">VDD</text>
    <!-- Series PMOS A, B -->
    <line x1="145" y1="36" x2="145" y2="48" stroke="currentColor" stroke-width="1.7"/>
    <rect x="135" y="48" width="20" height="26" rx="3" fill="#10b981" fill-opacity="0.22" stroke="#10b981" stroke-width="1.8"/>
    <circle cx="130" cy="61" r="3.5" fill="none" stroke="#10b981" stroke-width="1.6"/>
    <text x="119" y="65" text-anchor="end" fill="currentColor" font-size="10.5" font-weight="700">A</text>
    <line x1="145" y1="74" x2="145" y2="86" stroke="currentColor" stroke-width="1.7"/>
    <rect x="135" y="86" width="20" height="26" rx="3" fill="#10b981" fill-opacity="0.22" stroke="#10b981" stroke-width="1.8"/>
    <circle cx="130" cy="99" r="3.5" fill="none" stroke="#10b981" stroke-width="1.6"/>
    <text x="119" y="103" text-anchor="end" fill="currentColor" font-size="10.5" font-weight="700">B</text>
    <line x1="145" y1="112" x2="145" y2="128" stroke="currentColor" stroke-width="1.7"/>
    <!-- Output -->
    <line x1="95" y1="128" x2="245" y2="128" stroke="#3b82f6" stroke-width="2.2"/>
    <circle cx="145" cy="128" r="3.5" fill="#3b82f6"/>
    <text x="252" y="132" fill="#3b82f6" font-size="11.5" font-weight="700">Y</text>
    <!-- Parallel NMOS A, B -->
    <line x1="95" y1="128" x2="95" y2="156" stroke="currentColor" stroke-width="1.7"/>
    <rect x="85" y="156" width="20" height="28" rx="3" fill="#3b82f6" fill-opacity="0.22" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="74" y="174" text-anchor="end" fill="currentColor" font-size="10.5" font-weight="700">A</text>
    <line x1="95" y1="184" x2="95" y2="210" stroke="currentColor" stroke-width="1.7"/>
    <line x1="195" y1="128" x2="195" y2="156" stroke="currentColor" stroke-width="1.7"/>
    <rect x="185" y="156" width="20" height="28" rx="3" fill="#3b82f6" fill-opacity="0.22" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="174" y="174" text-anchor="end" fill="currentColor" font-size="10.5" font-weight="700">B</text>
    <line x1="195" y1="184" x2="195" y2="210" stroke="currentColor" stroke-width="1.7"/>
    <line x1="95" y1="210" x2="195" y2="210" stroke="currentColor" stroke-width="1.8"/>
    <line x1="145" y1="210" x2="145" y2="216" stroke="currentColor" stroke-width="1.7"/>
    <line x1="130" y1="216" x2="160" y2="216" stroke="currentColor" stroke-width="2"/>
    <line x1="136" y1="222" x2="154" y2="222" stroke="currentColor" stroke-width="1.6"/>
  </g>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.3: Static CMOS NAND2 (parallel PUN, series PDN) and NOR2 (series PUN, parallel PDN) gate topologies.</figcaption>
</figure>

- **CMOS Transmission Gate (TG):** NMOS and PMOS connected in parallel controlled by complementary signals \(C\) and \(\bar{C}\). Passes *both* logic `0` (strong NMOS) and logic `1` (strong PMOS) with full rail-to-rail swing! Ideal for 2:1 MUX (`Y = S'·A + S·B`), XOR (`Y = A·B' + A'·B`), and D-latches.
- **Complementary Pass-Transistor Logic (CPL):** Uses *only* NMOS pass-transistor trees driven by true and complementary inputs \((A, \bar{A}, B, \bar{B})\) to generate *both* \(Y\) and \(\bar{Y}\), restored to full \(V_{DD}\) swing by **cross-coupled PMOS pull-up / CMOS output inverters** (to compensate the \(V_{th}\) drop of NMOS passing `1`).
  - **CPL NAND2/AND2:** 4 NMOS transistors compute \(A\cdot B\) and \(\overline{A\cdot B}\) simultaneously!
  - **CPL NOR2/OR2:** 4 NMOS transistors compute \(A+B\) and \(\overline{A+B}\).
  - **CPL 4-bit Barrel Shifter:** A compact array of NMOS pass transistors controlled by decoded shift lines (`S0–S3`), shifting 4 bits in a single transistor pass delay instead of cascaded logic stages!

#### Worked Problems — Module III

**Problem 3.1 (CMOS Inverter Switching Threshold & Noise Margins):**
(a) Find \(V_M\) for a CMOS inverter with \(V_{DD} = 3.3\text{ V}\), \(V_{tn} = 0.6\text{ V}\), \(V_{tp} = -0.7\text{ V}\), and \(\beta_n/\beta_p = 2.0\).
(b) For a symmetric CMOS inverter (\(r = 1\), \(V_{tn} = |V_{tp}| = 0.6\text{ V}\), \(V_{DD} = 3.3\text{ V}\)), calculate \(V_M, V_{IL}, V_{IH}, NM_L\), and \(NM_H\).

*Solution:*
- **Part (a):** \(r = \sqrt{\beta_n/\beta_p} = \sqrt{2} = 1.4142\).
  $$V_M = \frac{3.3 + (-0.7) + 1.4142(0.6)}{1 + 1.4142} = \frac{3.4485}{2.4142} = 1.428\text{ V}$$
- **Part (b):** \(V_M = \frac{3.3}{2} = 1.65\text{ V}\).
  $$V_{IL} = \frac{3(3.3) + 2(0.6)}{8} = \frac{11.1}{8} = 1.3875\text{ V}, \qquad V_{IH} = \frac{5(3.3) - 2(0.6)}{8} = \frac{15.3}{8} = 1.9125\text{ V}$$
  $$NM_L = V_{IL} - V_{OL} = 1.3875\text{ V}, \qquad NM_H = V_{OH} - V_{IH} = 3.3 - 1.9125 = 1.3875\text{ V}$$
- **Answer:** (a) \(V_M = 1.43\text{ V}\); (b) \(V_M = 1.65\text{ V}\), \(V_{IL} = 1.39\text{ V}\), \(V_{IH} = 1.91\text{ V}\), \(NM_L = NM_H = 1.39\text{ V}\).

**Problem 3.2 (Dynamic Power & Propagation Delay):**
A CMOS logic gate drives \(C_L = 50\text{ fF}\) from \(V_{DD} = 1.8\text{ V}\) at \(f = 500\text{ MHz}\) with switching activity \(\alpha = 0.25\). If its equivalent on-resistance is \(R_{\text{eq}} = 2.0\,\text{k}\Omega\), find (a) dynamic power dissipation and (b) propagation delay \(t_p\).

*Solution:*
- \(P_{\text{dyn}} = \alpha C_L V_{DD}^2 f = 0.25 \times (50 \times 10^{-15}) \times (1.8)^2 \times (500 \times 10^6) = 20.25\,\mu\text{W}\).
- \(t_p = 0.69\,R_{\text{eq}}\,C_L = 0.69 \times 2000 \times (50 \times 10^{-15}) = 69.0\text{ ps}\).
- **Answer:** \(P_{\text{dyn}} = 20.25\,\mu\text{W}\), \(t_p = 69.0\text{ ps}\).

---

### Module IV — Sequential CMOS, BiCMOS & MOS Scaling

#### 4.1 CMOS Sequential Logic Circuits
- **SR Flip-Flop (Latch):** Cross-coupled NOR2 gates (active-HIGH S, R) or NAND2 gates (active-LOW \(\bar{S}, \bar{R}\)). Forbidden state \(S=R=1\) (for NOR).
- **JK Flip-Flop:** Eliminates the forbidden state by feeding \(Q\) and \(\bar{Q}\) back into input gating (\(J\bar{Q} + \bar{K}Q\)). When \(J=K=1\), output toggles on clock edge (master-slave eliminates race-around).
- **CMOS D Latch (TG-based):** Input TG passes \(D\) to a cross-coupled inverter loop when `CLK = 1` (transparent); when `CLK = 0`, input TG opens and feedback TG closes to hold the bit statically. Cascading a negative-level master latch and positive-level slave latch yields a **positive-edge-triggered D flip-flop**.

#### 4.2 BiCMOS Technology
BiCMOS integrates **CMOS logic** (ultra-low static power, high input impedance, dense integration) and **Bipolar BJTs** (exponential transconductance \(g_m = I_C / V_T\), massive output current drive for heavy capacitive loads \(C_L\) like long buses and clock trees) on the same die.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 255" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- LEFT: CMOS Transmission Gate -->
  <g transform="translate(24,20)">
    <text x="115" y="14" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">CMOS Transmission Gate</text>
    <!-- Input A -->
    <line x1="20" y1="115" x2="68" y2="115" stroke="currentColor" stroke-width="2.2"/>
    <text x="14" y="119" text-anchor="end" fill="#f59e0b" font-size="11.5" font-weight="700">A</text>
    <circle cx="68" cy="115" r="3" fill="currentColor"/>
    <!-- PMOS top -->
    <path d="M 68 115 L 68 80 L 162 80 L 162 115" fill="none" stroke="#10b981" stroke-width="2"/>
    <line x1="92" y1="68" x2="138" y2="68" stroke="#10b981" stroke-width="2.2"/>
    <circle cx="115" cy="61" r="4" fill="none" stroke="#10b981" stroke-width="1.8"/>
    <line x1="115" y1="57" x2="115" y2="38" stroke="#10b981" stroke-width="1.8"/>
    <text x="115" y="33" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">C' (active LOW)</text>
    <!-- NMOS bottom -->
    <path d="M 68 115 L 68 150 L 162 150 L 162 115" fill="none" stroke="#3b82f6" stroke-width="2"/>
    <line x1="92" y1="162" x2="138" y2="162" stroke="#3b82f6" stroke-width="2.2"/>
    <line x1="115" y1="162" x2="115" y2="188" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="115" y="203" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">C (active HIGH)</text>
    <!-- Output B -->
    <circle cx="162" cy="115" r="3" fill="currentColor"/>
    <line x1="162" y1="115" x2="210" y2="115" stroke="currentColor" stroke-width="2.2"/>
    <text x="218" y="119" fill="#f59e0b" font-size="11.5" font-weight="700">B</text>
    <text x="115" y="226" text-anchor="middle" fill="currentColor" font-size="9.8" opacity="0.8">Full rail-to-rail 0 &amp; VDD swing!</text>
  </g>
  <line x1="295" y1="25" x2="295" y2="238" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="4 4"/>
  <!-- RIGHT: BiCMOS Inverter -->
  <g transform="translate(320,20)">
    <text x="165" y="14" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">BiCMOS Inverter (Totem-Pole)</text>
    <!-- VDD -->
    <line x1="210" y1="36" x2="270" y2="36" stroke="#ef4444" stroke-width="2.2"/>
    <text x="278" y="40" fill="#ef4444" font-size="10.5" font-weight="700">VDD</text>
    <!-- Input Vin -->
    <line x1="16" y1="100" x2="68" y2="100" stroke="#f59e0b" stroke-width="2.2"/>
    <text x="10" y="104" text-anchor="end" fill="#f59e0b" font-size="11" font-weight="700">V_in</text>
    <!-- PMOS MP1 driving base of Q1 -->
    <path d="M 68 100 L 68 68 L 105 68" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <rect x="105" y="54" width="38" height="28" rx="4" fill="#10b981" fill-opacity="0.22" stroke="#10b981" stroke-width="1.8"/>
    <text x="124" y="72" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">MP1</text>
    <line x1="124" y1="36" x2="124" y2="54" stroke="currentColor" stroke-width="1.7"/>
    <line x1="124" y1="36" x2="210" y2="36" stroke="#ef4444" stroke-width="2"/>
    <!-- Base of Q1 -->
    <line x1="143" y1="68" x2="215" y2="68" stroke="currentColor" stroke-width="1.8"/>
    <!-- Q1 NPN pull-up -->
    <circle cx="235" cy="68" r="18" fill="#8b5cf6" fill-opacity="0.14" stroke="#8b5cf6" stroke-width="1.8"/>
    <line x1="227" y1="56" x2="227" y2="80" stroke="#8b5cf6" stroke-width="2.4"/>
    <line x1="227" y1="61" x2="245" y2="48" stroke="#8b5cf6" stroke-width="1.8"/>
    <line x1="245" y1="48" x2="245" y2="36" stroke="currentColor" stroke-width="1.8"/>
    <line x1="227" y1="75" x2="245" y2="88" stroke="#8b5cf6" stroke-width="1.8"/>
    <text x="260" y="72" fill="#8b5cf6" font-size="10.5" font-weight="700">Q₁</text>
    <!-- Output node -->
    <line x1="245" y1="88" x2="245" y2="152" stroke="currentColor" stroke-width="1.8"/>
    <line x1="245" y1="120" x2="310" y2="120" stroke="#3b82f6" stroke-width="2.2"/>
    <circle cx="245" cy="120" r="3.5" fill="#3b82f6"/>
    <text x="316" y="124" fill="#3b82f6" font-size="11" font-weight="700">V_out</text>
    <!-- NMOS MN1 driving base of Q2 -->
    <path d="M 68 100 L 68 158 L 105 158" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <rect x="105" y="144" width="38" height="28" rx="4" fill="#3b82f6" fill-opacity="0.22" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="124" y="162" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">MN1</text>
    <line x1="143" y1="148" x2="205" y2="120" stroke="currentColor" stroke-width="1.6"/>
    <line x1="143" y1="170" x2="215" y2="170" stroke="currentColor" stroke-width="1.8"/>
    <!-- Q2 NPN pull-down -->
    <circle cx="235" cy="170" r="18" fill="#8b5cf6" fill-opacity="0.14" stroke="#8b5cf6" stroke-width="1.8"/>
    <line x1="227" y1="158" x2="227" y2="182" stroke="#8b5cf6" stroke-width="2.4"/>
    <line x1="227" y1="163" x2="245" y2="152" stroke="#8b5cf6" stroke-width="1.8"/>
    <line x1="227" y1="177" x2="245" y2="190" stroke="#8b5cf6" stroke-width="1.8"/>
    <line x1="245" y1="190" x2="245" y2="212" stroke="currentColor" stroke-width="1.8"/>
    <text x="260" y="174" fill="#8b5cf6" font-size="10.5" font-weight="700">Q₂</text>
    <!-- Bleeder resistors R1, R2 note -->
    <text x="155" y="102" fill="currentColor" font-size="9.2" opacity="0.8">(+ MN2, MN3 bleeders</text>
    <text x="155" y="114" fill="currentColor" font-size="9.2" opacity="0.8">to discharge bases)</text>
    <!-- GND -->
    <line x1="230" y1="212" x2="260" y2="212" stroke="currentColor" stroke-width="2"/>
    <line x1="236" y1="218" x2="254" y2="218" stroke="currentColor" stroke-width="1.6"/>
  </g>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: CMOS Transmission Gate (left) and BiCMOS totem-pole inverter (right). In BiCMOS NAND/NOR gates, the CMOS input stage is replaced by a parallel/series pull-up and pull-down network.</figcaption>
</figure>

**BiCMOS Limitations:** Output swing is reduced by \(V_{BE} \approx 0.7\text{ V}\) (from \(V_{CE,\text{sat}}\) to \(V_{DD} - V_{BE}\)), extra mask steps increase cost, and at very low \(V_{DD}\) (< 1.5 V) the fixed \(V_{BE}\) drop hurts speed advantage over pure scaled CMOS.

#### 4.3 Scaling of MOS Structures & Effects of Miniaturization
Let scaling factor \(S > 1\) shrink dimensions by \(1/S\) (\(L' = L/S,\; W' = W/S,\; t'_{ox} = t_{ox}/S\)) and increase doping \(N'_A = S \cdot N_A\):

| Parameter | Expression | Constant-Field (Dennard) Scaling (\(V' = V/S\)) | Constant-Voltage Scaling (\(V' = V\)) |
|---|---|---|---|
| Device Dimensions (\(L, W, t_{ox}\)) | \(1/S\) | \(1/S\) | \(1/S\) |
| Supply Voltage (\(V_{DD}\)) | — | \(1/S\) | \(1\) |
| Gate Capacitance (\(C_g\)) | \(\varepsilon_{ox} W L / t_{ox}\) | \(1/S\) | \(1/S\) |
| Drain Current (\(I_D\)) | \(\mu C_{ox}(W/L)(V_{GS}-V_{th})^2\) | \(1/S\) | \(S\) |
| Gate Delay (\(t_d\)) | \(C_g V / I_D\) | \(1/S\) | \(1/S^2\) |
| Power per Gate (\(P\)) | \(I_D V\) | \(1/S^2\) | \(S\) |
| Area per Gate (\(A\)) | \(W L\) | \(1/S^2\) | \(1/S^2\) |
| Power Density (\(P/A\)) | \(P/A\) | **\(1\) (constant!)** | **\(S^3\) (thermal runaway!)** |

**Short-Channel Effects (Miniaturization Challenges):** Velocity saturation, drain-induced barrier lowering (**DIBL**), subthreshold leakage current (as \(V_{th}\) drops, \(I_{\text{off}} \propto 10^{-V_{th}/S_s}\)), hot-carrier injection (oxide degradation), gate-oxide quantum tunneling, and interconnect RC delay overtaking gate delay.

#### Worked Problems — Module IV

**Problem 4.1 (MOS Scaling Factors):**
A CMOS chip is shrunk by a linear scaling factor \(S = 2\) (e.g., 180 nm → 90 nm). Compare the changes in drain current \(I_D\), gate delay \(t_d\), power per gate \(P\), area per gate \(A\), and power density \(P/A\) under (a) Constant-Field Scaling and (b) Constant-Voltage Scaling.

*Solution:*
- **Constant-Field (\(S = 2,\; V' = V/2\)):**
  \(I'_D = 1/2 = 0.50\times\); \(t'_d = 1/2 = 0.50\times\) (2× faster); \(P' = 1/2^2 = 0.25\times\); \(A' = 1/2^2 = 0.25\times\) (4× density); \(P'/A' = 0.25/0.25 = 1.0\times\) (unchanged!).
- **Constant-Voltage (\(S = 2,\; V' = V\)):**
  \(I'_D = 2.0\times\); \(t'_d = 1/2^2 = 0.25\times\) (4× faster); \(P' = 2.0\times\); \(A' = 0.25\times\); \(P'/A' = 2^3 = 8.0\times\) (severe heating!).
- **Answer:** Constant-field keeps power density at \(1\times\) (ideal); constant-voltage boosts power density \(8\times\), causing reliability and cooling limits.

**Problem 4.2 (BiCMOS vs. CMOS Buffer Speed):**
A logic block must drive a heavy off-chip bus capacitance \(C_L = 5\text{ pF}\). A CMOS inverter has \(R_{\text{eq}} = 1000\,\Omega\), while a BiCMOS driver has internal delay \(t_{\text{int}} = 0.15\text{ ns}\) and BJT gain \(\beta = 50\) dividing the effective load seen by its MOS stage. Compare propagation delays.

*Solution:*
- \(t_{p,\text{CMOS}} = 0.69\,R_{\text{eq}}\,C_L = 0.69 \times 1000 \times 5 \times 10^{-12} = 3.450\text{ ns}\).
- \(t_{p,\text{BiCMOS}} = t_{\text{int}} + 0.69\,R_{\text{eq}}\,(C_L/\beta) = 0.15\text{ ns} + 0.69 \times 1000 \times 0.1\text{ pF} = 0.15 + 0.069 = 0.219\text{ ns}\).
- Speedup \(= 3.450 / 0.219 = 15.75\times\) faster!
- **Answer:** \(t_{p,\text{CMOS}} = 3.45\text{ ns}\) vs. \(t_{p,\text{BiCMOS}} = 0.219\text{ ns}\) (15.8× speedup).

---

### Module V — Gallium Arsenide (GaAs) Technology, PLAs & FPGAs

#### 5.1 GaAs Crystal Structure, Doping, Channeling & MESFET
- **Crystal Structure:** **Zinc-blende** lattice (two interpenetrating FCC sublattices: one Ga, one As; direct bandgap \(E_g = 1.42\text{ eV}\)).
- **Doping:** Si (amphoteric: acts as n-type donor on Ga sites), Se, Te for n-type; Be, Zn, Mg for p-type. **Semi-insulating (SI) GaAs substrate** (\(\rho > 10^7\,\Omega\cdot\text{cm}\)) naturally eliminates junction isolation parasitics!
- **Channeling Effect:** Because zinc-blende crystals have wide open channels along `<110>` and `<100>` axes, implanted ions travel far deeper than expected if aimed straight down a crystal axis. Prevented by tilting the wafer **7° off-axis** during implantation and using an amorphous surface cap (\(\text{Si}_3\text{N}_4\)).
- **GaAs MESFET (Metal–Semiconductor FET):** GaAs lacks a stable native thermal oxide like \(\text{SiO}_2\), so instead of a MOSFET gate, it uses a **Schottky metal–semiconductor barrier gate** directly on an n-type channel over SI GaAs. Reverse-biasing the gate widens the depletion depth \(x_d\) toward the substrate to pinch off the channel:
  $$V_p = \frac{q N_d a^2}{2 \varepsilon_s}, \qquad V_{th} = V_{bi} - V_p$$
  where \(a\) is channel thickness, \(N_d\) donor doping, \(\varepsilon_s = 12.9\,\varepsilon_0\), and \(V_{bi} \approx 0.7\text{–}0.8\text{ V}\).

**Silicon vs. GaAs Comparison:**

| Property | Silicon (Si) | Gallium Arsenide (GaAs) |
|---|---|---|
| Crystal Structure | Diamond | Zinc-blende |
| Bandgap \(E_g\) (300 K) | 1.12 eV (**indirect**) | 1.42 eV (**direct** → LEDs/lasers!) |
| Electron Mobility \(\mu_n\) | ~1400 \(\text{cm}^2/(\text{V}\cdot\text{s})\) | **~8500 \(\text{cm}^2/(\text{V}\cdot\text{s})\)** (5–6× faster) |
| Hole Mobility \(\mu_p\) | ~450 \(\text{cm}^2/(\text{V}\cdot\text{s})\) | ~400 \(\text{cm}^2/(\text{V}\cdot\text{s})\) (poor PMOS!) |
| Substrate | Semiconducting | **Semi-insulating** (low capacitance) |
| Native Oxide | Excellent (\(\text{SiO}_2\)) | Poor (forces MESFET/HEMT) |
| Cost & Mechanical Strength | Low cost, robust, large wafers | High cost, brittle, toxic As |
| Best Applications | CPUs, memory, SoCs, CMOS VLSI | Microwave RF, MMICs, optoelectronics, space rad-hard ICs |

#### 5.2 Programmable Logic Arrays (PLA) & FPGAs
- **PLA (Programmable Logic Array):** Two-level sum-of-products (SOP) array featuring a **programmable AND plane** followed by a **programmable OR plane** (contrast with PAL: programmable AND, fixed OR). Size: \(2n\) input rails × \(p\) product terms × \(m\) outputs.
- **FPGA (Field Programmable Gate Array):** Reconfigurable sea of **Configurable Logic Blocks (CLBs)** surrounded by a programmable **Switch Matrix / Interconnect Fabric** and perimeter **I/O Blocks (IOBs)**. Each CLB houses **Look-Up Tables (LUTs)** (a \(k\)-input LUT is simply a \(2^k\)-bit SRAM implementing *any* Boolean function of \(k\) variables!), multiplexers, and D flip-flops.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- LEFT: GaAs MESFET Cross-Section -->
  <g transform="translate(22,22)">
    <text x="130" y="12" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">GaAs MESFET Cross-Section</text>
    <!-- SI GaAs Substrate -->
    <rect x="10" y="135" width="240" height="72" fill="#8b5cf6" fill-opacity="0.16" stroke="#8b5cf6" stroke-width="1.6"/>
    <text x="130" y="182" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="700">Semi-Insulating (SI) GaAs</text>
    <!-- n-channel -->
    <rect x="10" y="88" width="240" height="47" fill="#3b82f6" fill-opacity="0.22" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="130" y="127" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">n-GaAs Active Channel (depth a)</text>
    <!-- n+ Source & Drain -->
    <rect x="20" y="80" width="48" height="26" fill="#ef4444" fill-opacity="0.38" stroke="#ef4444" stroke-width="1.4"/>
    <text x="44" y="97" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">n+ (S)</text>
    <rect x="192" y="80" width="48" height="26" fill="#ef4444" fill-opacity="0.38" stroke="#ef4444" stroke-width="1.4"/>
    <text x="216" y="97" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">n+ (D)</text>
    <!-- Schottky Gate + Depletion -->
    <rect x="96" y="64" width="68" height="24" fill="#f59e0b" fill-opacity="0.65" stroke="#f59e0b" stroke-width="1.5"/>
    <text x="130" y="80" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">Schottky</text>
    <path d="M 96 88 Q 130 118 164 88 Z" fill="#10b981" fill-opacity="0.35" stroke="#10b981" stroke-width="1.4" stroke-dasharray="3 2"/>
    <text x="130" y="103" text-anchor="middle" fill="#10b981" font-size="8.5" font-weight="700">Depletion</text>
    <!-- Ohmic contacts -->
    <line x1="44" y1="54" x2="44" y2="80" stroke="currentColor" stroke-width="2"/>
    <text x="44" y="47" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">Source</text>
    <line x1="130" y1="45" x2="130" y2="64" stroke="#f59e0b" stroke-width="2"/>
    <text x="130" y="38" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">Gate</text>
    <line x1="216" y1="54" x2="216" y2="80" stroke="currentColor" stroke-width="2"/>
    <text x="216" y="47" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">Drain</text>
    <text x="130" y="226" text-anchor="middle" fill="currentColor" font-size="9.6" opacity="0.8">No gate oxide! V_p = q N_d a² / (2 ε_s)</text>
  </g>
  <line x1="305" y1="25" x2="305" y2="240" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="4 4"/>
  <!-- RIGHT: FPGA Architecture -->
  <g transform="translate(332,22)">
    <text x="160" y="12" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">Island-Style FPGA Architecture</text>
    <!-- Outer IOB frame -->
    <rect x="12" y="28" width="296" height="196" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.6" stroke-dasharray="5 3"/>
    <text x="160" y="44" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600">Programmable I/O Blocks (IOBs)</text>
    <!-- Routing channels -->
    <g stroke="#f59e0b" stroke-width="2" stroke-opacity="0.7">
      <line x1="40" y1="92" x2="280" y2="92"/>
      <line x1="40" y1="164" x2="280" y2="164"/>
      <line x1="112" y1="54" x2="112" y2="206"/>
      <line x1="208" y1="54" x2="208" y2="206"/>
    </g>
    <!-- 2x2 Grid of CLBs -->
    <rect x="44" y="56" width="54" height="28" rx="4" fill="#3b82f6" fill-opacity="0.24" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="71" y="74" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">CLB</text>
    <rect x="132" y="56" width="56" height="28" rx="4" fill="#3b82f6" fill-opacity="0.24" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="160" y="74" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">CLB</text>
    <rect x="222" y="56" width="54" height="28" rx="4" fill="#3b82f6" fill-opacity="0.24" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="249" y="74" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">CLB</text>

    <rect x="44" y="112" width="54" height="36" rx="4" fill="#3b82f6" fill-opacity="0.24" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="71" y="128" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">CLB</text>
    <text x="71" y="141" text-anchor="middle" fill="currentColor" font-size="8.2">LUT+FF</text>
    <rect x="132" y="112" width="56" height="36" rx="4" fill="#3b82f6" fill-opacity="0.24" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="160" y="128" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">CLB</text>
    <text x="160" y="141" text-anchor="middle" fill="currentColor" font-size="8.2">LUT+FF</text>
    <rect x="222" y="112" width="54" height="36" rx="4" fill="#3b82f6" fill-opacity="0.24" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="249" y="128" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">CLB</text>
    <text x="249" y="141" text-anchor="middle" fill="currentColor" font-size="8.2">LUT+FF</text>

    <rect x="44" y="176" width="54" height="28" rx="4" fill="#3b82f6" fill-opacity="0.24" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="71" y="194" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">CLB</text>
    <rect x="132" y="176" width="56" height="28" rx="4" fill="#3b82f6" fill-opacity="0.24" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="160" y="194" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">CLB</text>
    <rect x="222" y="176" width="54" height="28" rx="4" fill="#3b82f6" fill-opacity="0.24" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="249" y="194" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">CLB</text>

    <!-- Switch Matrices (SM) at intersections -->
    <rect x="101" y="81" width="22" height="22" rx="3" fill="#10b981" fill-opacity="0.4" stroke="#10b981" stroke-width="1.5"/>
    <text x="112" y="96" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700">SM</text>
    <rect x="197" y="81" width="22" height="22" rx="3" fill="#10b981" fill-opacity="0.4" stroke="#10b981" stroke-width="1.5"/>
    <text x="208" y="96" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700">SM</text>
    <rect x="101" y="153" width="22" height="22" rx="3" fill="#10b981" fill-opacity="0.4" stroke="#10b981" stroke-width="1.5"/>
    <text x="112" y="168" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700">SM</text>
    <rect x="197" y="153" width="22" height="22" rx="3" fill="#10b981" fill-opacity="0.4" stroke="#10b981" stroke-width="1.5"/>
    <text x="208" y="168" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700">SM</text>
    <text x="160" y="218" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.8">SM = Switch Matrix | CLB = Configurable Logic Block</text>
  </g>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: GaAs Schottky-gate MESFET cross-section (left) and island-style SRAM-based FPGA architecture with CLBs, switch matrices, routing channels, and IOBs (right).</figcaption>
</figure>

#### Worked Problem — Module V

**Problem 5.1 (GaAs MESFET Pinch-Off & FPGA LUT Capacity):**
(a) A GaAs MESFET (\(\varepsilon_r = 12.9\)) has channel doping \(N_d = 10^{17}\text{ cm}^{-3}\), channel thickness \(a = 0.15\,\mu\text{m}\), and Schottky barrier built-in voltage \(V_{bi} = 0.75\text{ V}\). Compute the pinch-off voltage \(V_p\) and threshold voltage \(V_{th}\). State whether it is depletion-mode or enhancement-mode.
(b) How many SRAM configuration bits are required inside one 4-input LUT vs. one 6-input LUT in an FPGA?

*Solution:*
- **Part (a):** \(\varepsilon_s = 12.9 \times 8.854 \times 10^{-14} = 1.1422 \times 10^{-12}\text{ F/cm}\); \(a = 0.15\,\mu\text{m} = 1.5 \times 10^{-5}\text{ cm}\).
  $$V_p = \frac{q N_d a^2}{2\varepsilon_s} = \frac{(1.602 \times 10^{-19})(10^{17})(1.5 \times 10^{-5})^2}{2 \times 1.1422 \times 10^{-12}} = \frac{3.6045 \times 10^{-12}}{2.2843 \times 10^{-12}} = 1.578\text{ V}$$
  $$V_{th} = V_{bi} - V_p = 0.75 - 1.578 = -0.828\text{ V}$$
  Since \(V_{th} < 0\), the channel conducts at \(V_{GS} = 0\) → **depletion-mode (normally-ON)** MESFET.
- **Part (b):** A \(k\)-input LUT holds \(2^k\) bits: \(2^4 = \mathbf{16\text{ bits}}\) (4-LUT) and \(2^6 = \mathbf{64\text{ bits}}\) (6-LUT).
- **Answer:** (a) \(V_p = 1.58\text{ V}\), \(V_{th} = -0.83\text{ V}\) (depletion-mode); (b) 16 bits and 64 bits.

---

## Practice Problems

1. A diffused resistor has \(R_s = 150\,\Omega/\square\), length \(L = 80\,\mu\text{m}\), and width \(W = 4\,\mu\text{m}\). Find its resistance and the new resistance if width doubles to \(8\,\mu\text{m}\).
   - **Answer:** \(3.0\,\text{k}\Omega\); \(1.5\,\text{k}\Omega\).
2. An NMOS device with \(\mu_n C_{ox} = 120\,\mu\text{A/V}^2\), \(W/L = 8\), and \(V_{th} = 0.5\text{ V}\) is biased at \(V_{GS} = 1.5\text{ V}\). Compute \(I_D\) at \(V_{DS} = 0.4\text{ V}\) and at \(V_{DS} = 1.8\text{ V}\).
   - **Answer:** Linear: \(307.2\,\mu\text{A}\); Saturation: \(480.0\,\mu\text{A}\).
3. A symmetric CMOS inverter operates at \(V_{DD} = 2.5\text{ V}\) with \(V_{tn} = |V_{tp}| = 0.5\text{ V}\). Calculate \(V_M, V_{IL}, V_{IH}\), and noise margins \(NM_L = NM_H\).
   - **Answer:** \(V_M = 1.25\text{ V}\); \(V_{IL} = 1.0625\text{ V}\); \(V_{IH} = 1.4375\text{ V}\); \(NM_L = NM_H = 1.0625\text{ V}\).
4. A CMOS chip shrinks by \(S = 3\) under constant-voltage scaling. By what factor do area, power per gate, gate delay, and power density change?
   - **Answer:** Area \(1/9\); Power \(3\times\); Delay \(1/9\); Power density \(27\times\).
5. Calculate the dynamic power dissipated by a \(1\text{ GHz}\) microprocessor core switching an effective switched capacitance \(\alpha C_L = 12\text{ nF}\) at \(V_{DD} = 1.2\text{ V}\), and find the power saving if \(V_{DD}\) drops to \(1.0\text{ V}\).
   - **Answer:** \(P_1 = 17.28\text{ W}\); \(P_2 = 12.00\text{ W}\) (**30.6% reduction**!).

## Quick Exam Checklist & Notes

- Practice drawing the **CMOS Latch-Up cross-section**, **NAND2/NOR2**, **BiCMOS inverter**, **CMOS TG 2:1 MUX**, and **FPGA CLB/Switch Matrix** from memory.
- Remember the **44% / 56% silicon consumption rule** for thermal \(\text{SiO}_2\) growth.
- For **CPL 4-bit shifter**, emphasize pass-transistor threshold loss (\(V_{DD} - V_{th}\)) and why restoring inverters/PMOS keepers are mandatory.
