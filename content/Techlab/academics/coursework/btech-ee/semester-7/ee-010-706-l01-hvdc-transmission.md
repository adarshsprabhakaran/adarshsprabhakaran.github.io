---
title: "EE 010 706 L01 — HVDC Transmission"
linkTitle: "HVDC Transmission"
weight: 60
description: "MGU B.Tech EE (2010 Scheme) · Semester 7 · EE 010 706 L01 — HVDC Transmission (4 credits)."
tags: ["B.Tech EE", "Semester 7", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 706 L01`
- **Semester:** Semester 7
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hours tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (p. 76)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To impart the basic concepts of HVDC Transmission systems and components

Pre-requisites: Fundamentals of Power Electronics

### Module I — (13 hours)

Introduction: Comparison of AC, DC transmission – Description of DC transmission
systems – Planning for HVDC transmission – Thyristor device characteristics and protection
– Pulse number of converters – choice of converter configuration – Review of Graetz circuit –
Valve rating – Transformer rating – Simplified analysis of Graetz circuit(without overlap and
with overlap) – Converter bridge characteristics.

### Module II — (10 hours)

HVDC System Control: principles of DC link control – converter control characteristics –
system control hierarchy – firing angle control – Current and extinction angle control –
Higher level controllers – starting and stopping of DC link – power control

### Module III — (10 hours)

Converter faults and protection: types of faults – commutation failure – arc through,
misfire and current extinction – protection against over currents – over voltages – surge
arresters – protection against over voltages – smoothing reactors – DC line – transient over
voltages in DC line – Protection of DC line – DC breakers

### Module IV — (12 hours)

Reactive power control: Steady state reactive power requirements – sources of reactive
power – static VAR systems – Thyristor Controlled Reactor – Thyristor switched capacitor –
Reactive power control during transients

Harmonics and filters: Generation of harmonics in HVDC systems – criteria of design for
AC filters – types of AC filters – DC filters – Carrier frequency and radio interference noise

### Module V — (15 hours)

Multi-terminal DC systems: applications of MTDC systems – types – comparison – Control
and protection

Modeling: Converter model – modelling of DC and AC networks

## Text Books

1. HVDC Power Transmission Systems-Technology and System Interactions: K.R Padiyar, New
Age Int'l.

## References

1. Direct Current Transmission Vol 1: E.W Kimbark, Wiley
2. HVDC and FACTS controllers – Vijay K Sood – Kluwer Academic Publishers

## Notes & Resources

---

### Module I — HVDC Fundamentals, Converter Configurations & Graetz Bridge Analysis

#### 1. Comparison of HVAC and HVDC Transmission

High-Voltage Direct Current (HVDC) transmission moves bulk electrical energy over long overhead distances, submarine/underground cables, or between asynchronous AC grids. The economic choice between HVAC and HVDC follows the **break-even distance** concept:

- **Terminal station costs:** HVDC substations are substantially more expensive because they require converter valves, converter transformers, smoothing reactors, harmonic filters, and reactive power compensation.
- **Line costs per kilometer:** An HVDC bipolar line carries the same power as a double-circuit three-phase HVAC line using only **two conductors** instead of six, requiring narrower right-of-way (RoW), lighter towers, and lower insulation for equivalent RMS voltage.
- **Break-even distance \(d_{\text{BE}}\):**
  - Overhead lines: typically \(600\text{–}900\text{ km}\)
  - Submarine/underground cables: typically \(40\text{–}80\text{ km}\) (due to continuous capacitive charging current \(I_c = 2\pi f C V\) in AC cables)

$$d_{\text{BE}} = \frac{C_{\text{sub,DC}} - C_{\text{sub,AC}}}{c_{\text{line,AC}} - c_{\text{line,DC}}}$$

| Criterion | HVAC Transmission | HVDC Transmission |
| :--- | :--- | :--- |
| **Conductors per bipolar-equiv. power** | 3 (single circuit) or 6 (double circuit) | 2 (bipolar) or 1 (monopolar with earth return) |
| **Charging current & stability limit** | High in cables; power limited by \(\frac{V_s V_r}{X}\sin\delta\) | Zero steady-state charging current; no synchronous stability limit |
| **Skin effect & corona loss** | Pronounced skin effect; higher corona & RI | Negligible skin effect; lower corona/RI loss |
| **Asynchronous interconnection** | Impossible (must match \(f\) and phase) | Native (e.g., 50 Hz \(\leftrightarrow\) 60 Hz or weak grids) |
| **Short-circuit current contribution** | Increases fault level on both sides | Does **not** transfer AC fault current across link |
| **Losses (for long lines)** | Higher (\(I^2 R\) + reactive + dielectric) | Typically \(0.6\text{–}0.8\%\) per converter + lower line loss |
| **Power flow control** | Follows network impedance (needs PST/FACTS) | Fast, bidirectional, electronic control |
| **Cost structure** | Low terminal cost, high line cost | High terminal cost, low line cost |

#### 2. Description of HVDC Transmission Systems (Link Topologies)

1. **Monopolar Link:** Single conductor (usually negative polarity to minimize corona loss and radio interference) with ground or sea return via buried electrodes. Used for lower-power submarine cables (e.g., with metallic return if stray-current corrosion is unacceptable).
2. **Bipolar Link:** Most common bulk overhead configuration. Two conductors operate at equal and opposite polarities (\(+V_d\) and \(-V_d\)) with a grounded neutral midpoint. Under balanced operation, earth current is zero. If one pole faults, the healthy pole can continue operating in monopolar mode at 50% capacity (or higher with overload rating).
3. **Homopolar Link:** Two or more conductors of the **same polarity** (typically negative) always returning through ground. Rare today due to continuous earth current effects.
4. **Back-to-Back (B2B) HVDC:** Rectifier and inverter share the same substation building with zero DC transmission line, used purely to link asynchronous AC systems or control power flow between weak areas.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 310" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <!-- Panel 1: Monopolar -->
    <rect x="14" y="14" width="250" height="282" rx="8" fill="rgba(59,130,246,0.05)" stroke="currentColor" stroke-opacity="0.25"/>
    <text x="139" y="36" text-anchor="middle" font-weight="700" font-size="12.5" fill="#3b82f6">Monopolar Link (Ground Return)</text>
    <rect x="34" y="105" width="46" height="44" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="57" y="124" text-anchor="middle" font-weight="600">REC</text>
    <text x="57" y="138" text-anchor="middle" font-size="9.5">AC→DC</text>
    <rect x="198" y="105" width="46" height="44" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
    <text x="221" y="124" text-anchor="middle" font-weight="600">INV</text>
    <text x="221" y="138" text-anchor="middle" font-size="9.5">DC→AC</text>
    <!-- Negative pole line -->
    <line x1="80" y1="115" x2="198" y2="115" stroke="#ef4444" stroke-width="2.2"/>
    <text x="139" y="106" text-anchor="middle" fill="#ef4444" font-weight="600">−Vd (HV Conductor)</text>
    <!-- Ground return -->
    <line x1="57" y1="149" x2="57" y2="205" stroke="currentColor" stroke-width="1.5"/>
    <line x1="221" y1="149" x2="221" y2="205" stroke="currentColor" stroke-width="1.5"/>
    <line x1="57" y1="205" x2="221" y2="205" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5,4"/>
    <path d="M47,205 L67,205 M51,211 L63,211 M54,217 L60,217" stroke="currentColor" stroke-width="1.5"/>
    <path d="M211,205 L231,205 M215,211 L227,211 M218,217 L224,217" stroke="currentColor" stroke-width="1.5"/>
    <text x="139" y="232" text-anchor="middle" font-size="10">Ground / Sea Return</text>
    <text x="139" y="254" text-anchor="middle" font-size="9.5" opacity="0.8">1 HV conductor; lower corona</text>
    <text x="139" y="269" text-anchor="middle" font-size="9.5" opacity="0.8">with negative polarity</text>

    <!-- Panel 2: Bipolar -->
    <rect x="285" y="14" width="250" height="282" rx="8" fill="rgba(16,185,129,0.05)" stroke="currentColor" stroke-opacity="0.25"/>
    <text x="410" y="36" text-anchor="middle" font-weight="700" font-size="12.5" fill="#10b981">Bipolar Link (Most Common)</text>
    <!-- Upper pole -->
    <rect x="305" y="76" width="46" height="42" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="328" y="101" text-anchor="middle" font-weight="600">REC+</text>
    <rect x="469" y="76" width="46" height="42" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
    <text x="492" y="101" text-anchor="middle" font-weight="600">INV+</text>
    <line x1="351" y1="88" x2="469" y2="88" stroke="#3b82f6" stroke-width="2.2"/>
    <text x="410" y="79" text-anchor="middle" fill="#3b82f6" font-weight="600">+Vd (Pole 1)</text>
    <!-- Lower pole -->
    <rect x="305" y="148" width="46" height="42" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="328" y="173" text-anchor="middle" font-weight="600">REC−</text>
    <rect x="469" y="148" width="46" height="42" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
    <text x="492" y="173" text-anchor="middle" font-weight="600">INV−</text>
    <line x1="351" y1="178" x2="469" y2="178" stroke="#ef4444" stroke-width="2.2"/>
    <text x="410" y="196" text-anchor="middle" fill="#ef4444" font-weight="600">−Vd (Pole 2)</text>
    <!-- Midpoint ground -->
    <line x1="328" y1="118" x2="328" y2="148" stroke="currentColor" stroke-width="1.6"/>
    <line x1="492" y1="118" x2="492" y2="148" stroke="currentColor" stroke-width="1.6"/>
    <line x1="328" y1="133" x2="365" y2="133" stroke="currentColor" stroke-width="1.4"/>
    <line x1="365" y1="133" x2="365" y2="215" stroke="currentColor" stroke-width="1.4"/>
    <path d="M356,215 L374,215 M359,221 L371,221 M362,227 L368,227" stroke="currentColor" stroke-width="1.4"/>
    <line x1="492" y1="133" x2="455" y2="133" stroke="currentColor" stroke-width="1.4"/>
    <line x1="455" y1="133" x2="455" y2="215" stroke="currentColor" stroke-width="1.4"/>
    <path d="M446,215 L464,215 M449,221 L461,221 M452,227 L458,227" stroke="currentColor" stroke-width="1.4"/>
    <text x="410" y="232" text-anchor="middle" font-size="10">Iground ≈ 0 (balanced)</text>
    <text x="410" y="254" text-anchor="middle" font-size="9.5" opacity="0.8">50% redundancy on pole outage</text>
    <text x="410" y="269" text-anchor="middle" font-size="9.5" opacity="0.8">Total line voltage = 2Vd</text>

    <!-- Panel 3: Homopolar -->
    <rect x="556" y="14" width="250" height="282" rx="8" fill="rgba(139,92,246,0.05)" stroke="currentColor" stroke-opacity="0.25"/>
    <text x="681" y="36" text-anchor="middle" font-weight="700" font-size="12.5" fill="#8b5cf6">Homopolar Link</text>
    <rect x="576" y="102" width="46" height="48" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="599" y="130" text-anchor="middle" font-weight="600">REC</text>
    <rect x="740" y="102" width="46" height="48" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
    <text x="763" y="130" text-anchor="middle" font-weight="600">INV</text>
    <line x1="622" y1="112" x2="740" y2="112" stroke="#8b5cf6" stroke-width="2.2"/>
    <line x1="622" y1="138" x2="740" y2="138" stroke="#8b5cf6" stroke-width="2.2"/>
    <text x="681" y="103" text-anchor="middle" fill="#8b5cf6" font-weight="600">−Vd (Conductor 1)</text>
    <text x="681" y="154" text-anchor="middle" fill="#8b5cf6" font-weight="600">−Vd (Conductor 2)</text>
    <line x1="599" y1="150" x2="599" y2="205" stroke="currentColor" stroke-width="1.5"/>
    <line x1="763" y1="150" x2="763" y2="205" stroke="currentColor" stroke-width="1.5"/>
    <line x1="599" y1="205" x2="763" y2="205" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5,4"/>
    <path d="M589,205 L609,205 M593,211 L605,211 M596,217 L602,217" stroke="currentColor" stroke-width="1.5"/>
    <path d="M753,205 L773,205 M757,211 L769,211 M760,217 L766,217" stroke="currentColor" stroke-width="1.5"/>
    <text x="681" y="232" text-anchor="middle" font-size="10">Return current = 2Id</text>
    <text x="681" y="254" text-anchor="middle" font-size="9.5" opacity="0.8">Both poles negative; continuous</text>
    <text x="681" y="269" text-anchor="middle" font-size="9.5" opacity="0.8">earth current causes corrosion</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Standard HVDC link configurations — monopolar, bipolar (preferred for bulk transmission), and homopolar.</figcaption></figure>

#### 3. Planning for HVDC Transmission

Key feasibility and planning criteria include: (i) **power–distance economics** (capital + capitalized losses + RoW cost), (ii) **AC network strength** quantified by the **Short-Circuit Ratio (SCR)**:

$$\text{SCR} = \frac{S_{\text{SC,AC}}}{P_d}$$

A system is *strong* if \(\text{SCR} > 3\), *weak* if \(2 \le \text{SCR} \le 3\), and *very weak* if \(\text{SCR} < 2\) (where dynamic overvoltages, voltage instability, and harmonic resonance become acute, requiring synchronous condensers, SVCs, or VSC-HVDC). Planning also evaluates environmental impacts (audible noise, electric field, electrode corrosion), reliability/availability, and phased capacity expansion.

#### 4. Thyristor Device Characteristics & Protection

Line-commutated converter (LCC) HVDC valves consist of dozens to hundreds of series-connected high-voltage, high-current Silicon Controlled Rectifiers (SCRs / thyristors), typically rated up to \(8.5\text{ kV}\), \(3\text{–}5\text{ kA}\) each (sometimes light-triggered thyristors, LTTs).

- **Static & dynamic characteristics:** Forward blocking (\(V_{\text{DRM}}\)), reverse blocking (\(V_{\text{RRM}}\)), latching current \(I_L\), holding current \(I_H\), turn-on delay, turn-off time \(t_q\) (typically \(250\text{–}400\,\mu\text{s}\) for HVDC devices), \(di/dt\) limit, and \(dv/dt\) limit.
- **Series connection & protection:**
  - **RC snubber networks** across each thyristor limit \(dv/dt\) and equalize dynamic voltage sharing during turn-off.
  - **High-value grading resistors** equalize steady-state DC voltage distribution.
  - **Saturable reactors** (anode reactors) limit turn-on \(di/dt\) and damp reverse-recovery oscillations.
  - **BOD (Break-Over Diode)** or overvoltage protection automatically fires a thyristor if forward voltage exceeds a safe threshold during transients.

#### 5. Pulse Number & Choice of Converter Configuration

The **pulse number \(p\)** is the number of commutation instants per fundamental AC cycle. Higher pulse number produces smoother DC output voltage and cancels lower-order harmonics:

- Characteristic AC-side harmonic orders: \(h_{\text{AC}} = k p \pm 1\) (\(k = 1, 2, 3, \dots\))
- Characteristic DC-side harmonic orders: \(h_{\text{DC}} = k p\)

| Configuration | Pulse No. \(p\) | AC Harmonics | DC Harmonics | Notes |
| :--- | :---: | :--- | :--- | :--- |
| 3-phase bridge (Graetz) | 6 | 5, 7, 11, 13, ... | 6, 12, 18, ... | Building block; optimal transformer utilization |
| Two Graetz bridges in series (Y–Y & Y–\(\Delta\)) | **12** | **11, 13, 23, 25, ...** | **12, 24, 36, ...** | **Industry standard** for HVDC stations |

The **12-pulse converter** uses two 6-pulse Graetz bridges connected in series on the DC side and fed by converter transformers with Y–Y and Y–\(\Delta\) secondary windings, introducing a \(30^\circ\) phase shift that cancels the 5th, 7th, 17th, 19th AC harmonics and the 6th, 18th DC harmonics.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 310" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <text x="410" y="24" text-anchor="middle" font-weight="700" font-size="13">12-Pulse HVDC Converter Station (Two 6-Pulse Graetz Bridges in Series)</text>
    <!-- AC Bus -->
    <line x1="65" y1="60" x2="65" y2="255" stroke="#3b82f6" stroke-width="3"/>
    <text x="54" y="160" text-anchor="end" font-weight="700" fill="#3b82f6" transform="rotate(-90 54 160)">3-Phase AC Bus (VL)</text>

    <!-- Upper Transformer Y-Y -->
    <line x1="65" y1="100" x2="155" y2="100" stroke="currentColor" stroke-width="1.8"/>
    <circle cx="177" cy="100" r="22" fill="none" stroke="#3b82f6" stroke-width="2"/>
    <circle cx="205" cy="100" r="22" fill="none" stroke="#3b82f6" stroke-width="2"/>
    <text x="177" y="104" text-anchor="middle" font-weight="700" font-size="12">Y</text>
    <text x="205" y="104" text-anchor="middle" font-weight="700" font-size="12">Y</text>
    <text x="191" y="68" text-anchor="middle" font-size="10" opacity="0.85">0° shift (Y–Y)</text>
    <line x1="227" y1="88" x2="310" y2="88" stroke="currentColor" stroke-width="1.4"/>
    <line x1="227" y1="100" x2="310" y2="100" stroke="currentColor" stroke-width="1.4"/>
    <line x1="227" y1="112" x2="310" y2="112" stroke="currentColor" stroke-width="1.4"/>

    <!-- Lower Transformer Y-Delta -->
    <line x1="65" y1="215" x2="155" y2="215" stroke="currentColor" stroke-width="1.8"/>
    <circle cx="177" cy="215" r="22" fill="none" stroke="#10b981" stroke-width="2"/>
    <circle cx="205" cy="215" r="22" fill="none" stroke="#10b981" stroke-width="2"/>
    <text x="177" y="219" text-anchor="middle" font-weight="700" font-size="12">Y</text>
    <text x="205" y="219" text-anchor="middle" font-weight="700" font-size="12">Δ</text>
    <text x="191" y="253" text-anchor="middle" font-size="10" opacity="0.85">30° shift (Y–Δ)</text>
    <line x1="227" y1="203" x2="310" y2="203" stroke="currentColor" stroke-width="1.4"/>
    <line x1="227" y1="215" x2="310" y2="215" stroke="currentColor" stroke-width="1.4"/>
    <line x1="227" y1="227" x2="310" y2="227" stroke="currentColor" stroke-width="1.4"/>

    <!-- Upper 6-Pulse Bridge -->
    <rect x="310" y="60" width="150" height="80" rx="6" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="385" y="80" text-anchor="middle" font-weight="700" fill="#3b82f6">6-Pulse Bridge 1</text>
    <text x="385" y="96" text-anchor="middle" font-size="9.5">Valves V1, V3, V5 (top)</text>
    <text x="385" y="111" text-anchor="middle" font-size="9.5">Valves V4, V6, V2 (bot)</text>
    <text x="385" y="128" text-anchor="middle" font-size="9.5" opacity="0.85">Vd1 = Vd0 cos α − Rc Id</text>

    <!-- Lower 6-Pulse Bridge -->
    <rect x="310" y="175" width="150" height="80" rx="6" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.8"/>
    <text x="385" y="195" text-anchor="middle" font-weight="700" fill="#10b981">6-Pulse Bridge 2</text>
    <text x="385" y="211" text-anchor="middle" font-size="9.5">Valves V1', V3', V5'</text>
    <text x="385" y="226" text-anchor="middle" font-size="9.5">Valves V4', V6', V2'</text>
    <text x="385" y="243" text-anchor="middle" font-size="9.5" opacity="0.85">Vd2 = Vd0 cos α − Rc Id</text>

    <!-- Series DC interconnection -->
    <line x1="385" y1="140" x2="385" y2="175" stroke="#ef4444" stroke-width="2.2"/>
    <circle cx="385" cy="157.5" r="3" fill="#ef4444"/>

    <!-- Positive DC Output + Smoothing Reactor -->
    <line x1="460" y1="80" x2="540" y2="80" stroke="#ef4444" stroke-width="2.2"/>
    <path d="M540,80 C546,64 558,64 564,80 C570,64 582,64 588,80 C594,64 606,64 612,80" fill="none" stroke="#f59e0b" stroke-width="2.6"/>
    <text x="576" y="58" text-anchor="middle" font-weight="600" fill="#f59e0b">Ld (Smoothing Reactor)</text>
    <line x1="612" y1="80" x2="770" y2="80" stroke="#ef4444" stroke-width="2.2"/>
    <polygon points="695,75 710,80 695,85" fill="#ef4444"/>
    <text x="703" y="68" text-anchor="middle" fill="#ef4444" font-weight="600">Id →</text>
    <text x="775" y="84" text-anchor="start" font-weight="700" fill="#ef4444">+Vd</text>

    <!-- DC Return / Ground -->
    <line x1="460" y1="235" x2="770" y2="235" stroke="currentColor" stroke-width="2"/>
    <line x1="510" y1="235" x2="510" y2="270" stroke="currentColor" stroke-width="1.6"/>
    <path d="M498,270 L522,270 M502,276 L518,276 M506,282 L514,282" stroke="currentColor" stroke-width="1.6"/>
    <text x="775" y="239" text-anchor="start" font-weight="700">0 / Return</text>

    <!-- Total voltage brace -->
    <line x1="742" y1="88" x2="742" y2="227" stroke="#8b5cf6" stroke-width="1.5" stroke-dasharray="4,3"/>
    <polygon points="738,94 742,84 746,94" fill="#8b5cf6"/>
    <polygon points="738,221 742,231 746,221" fill="#8b5cf6"/>
    <text x="734" y="156" text-anchor="end" fill="#8b5cf6" font-weight="700">Vd = Vd1 + Vd2</text>
    <text x="734" y="172" text-anchor="end" fill="#8b5cf6" font-size="9.5">≈ 2.70 VL cos α</text>

    <!-- Bypass/AC filter tap annotation -->
    <text x="585" y="155" text-anchor="middle" font-size="9.5" opacity="0.8">AC 5th, 7th harmonics cancel at AC bus</text>
    <text x="585" y="170" text-anchor="middle" font-size="9.5" opacity="0.8">DC 6th ripple cancels across series pair</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.2: 12-pulse HVDC converter station using Y–Y and Y–Δ converter transformers to eliminate 5th/7th AC harmonics and 6th DC ripple.</figcaption></figure>

#### 6. Simplified Analysis of the 6-Pulse Graetz Circuit

Let \(V_L\) be the RMS line-to-line voltage on the converter transformer valve-side secondary, \(X_c = \omega L_c\) the commutation reactance per phase, \(I_d\) the ripple-free DC current, and \(\alpha\) the firing delay angle measured from the natural commutation crossing.

##### Case A: Without Overlap (\(\mu = 0\))
Each valve conducts for \(120^\circ\) (\(2\pi/3\)). The ideal no-load average DC voltage is:

$$V_{d0} = \frac{3}{\pi} \int_{-\pi/3 + \alpha}^{\pi/3 + \alpha} \sqrt{2} V_L \cos\theta \, d\theta = \frac{3\sqrt{2}}{\pi} V_L \cos\alpha \approx 1.35\, V_L \cos\alpha$$

When \(\alpha = 0^\circ\), \(V_{d0} = \frac{3\sqrt{2}}{\pi} V_L \approx 1.35\,V_L\). Neglecting overlap:
- For \(0^\circ < \alpha < 90^\circ\): \(V_d > 0\) (rectifier operation)
- For \(90^\circ < \alpha < 180^\circ\): \(V_d < 0\) (inverter operation)

##### Case B: With Commutation Overlap (\(\mu > 0\))
Because of AC source and transformer leakage inductance \(L_c\), current cannot transfer instantaneously from the outgoing valve (say V1) to the incoming valve (V3). During the **overlap angle \(\mu\)**, three valves conduct simultaneously and the DC voltage equals the average of the two commutating phase voltages, causing a lost volt-second area \(\Delta V_d\):

$$\cos\alpha - \cos(\alpha + \mu) = \frac{2 X_c I_d}{\sqrt{2} V_L} = \frac{\sqrt{2} X_c I_d}{V_L}$$

$$V_d = \frac{V_{d0}}{2}\bigl[\cos\alpha + \cos(\alpha + \mu)\bigr] = V_{d0}\cos\alpha - R_c I_d, \qquad R_c = \frac{3}{\pi} X_c$$

where \(R_c\) is the **equivalent commutation resistance** (represents voltage drop due to commutation overlap, **not** an ohmic power loss!).

For **inverter operation**, defining advance angle \(\beta = \pi - \alpha\) and **extinction angle** \(\gamma = \pi - (\alpha + \mu) = \beta - \mu\):

$$V_d = V_{d0}\cos\gamma - R_c I_d \quad (\text{magnitude with } V_{di} > 0\text{ convention})$$

$$\cos\gamma - \cos\beta = \frac{\sqrt{2} X_c I_d}{V_L}$$

##### Valve Rating, Transformer Rating & Power Factor
- **Peak Inverse Voltage (PIV) per valve:** \(V_{\text{PIV}} = \sqrt{2} V_L = \frac{\pi}{3} V_{d0} \approx 1.047\, V_{d0}\)
- **RMS line current (neglecting overlap):** \(I_L = \sqrt{\frac{2}{3}} I_d \approx 0.8165\, I_d\)
- **Converter transformer rating (6-pulse):** \(S_T = \sqrt{3} V_L I_L = \frac{\pi}{3} V_{d0} I_d \approx 1.047\, V_{d0} I_d\)
- **Displacement power factor:**
  $$\cos\phi \approx \frac{1}{2}\bigl[\cos\alpha + \cos(\alpha + \mu)\bigr] = \frac{V_d}{V_{d0}}$$
- **Reactive power consumed:** \(Q_d = P_d \tan\phi = V_d I_d \tan\phi \approx 0.5\text{–}0.6\, P_d\) at rated load.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 270" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <text x="410" y="22" text-anchor="middle" font-weight="700" font-size="13">6-Pulse Graetz Bridge Rectifier DC Voltage Waveform with Overlap (α and μ)</text>
    <!-- Axes -->
    <line x1="60" y1="215" x2="770" y2="215" stroke="currentColor" stroke-width="1.5"/>
    <line x1="60" y1="215" x2="60" y2="40" stroke="currentColor" stroke-width="1.5"/>
    <text x="778" y="219" font-weight="600">ωt</text>
    <text x="48" y="46" text-anchor="end" font-weight="600">vd</text>
    <!-- Reference line V_m -->
    <line x1="60" y1="70" x2="750" y2="70" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>
    <text x="54" y="74" text-anchor="end" font-size="10">√2 VL</text>
    <!-- Ideal sine envelopes (6-pulse bumps every 60 deg = 110 px) -->
    <!-- Bumps at x=120, 230, 340, 450, 560, 670 -->
    <path d="M80,108 Q125,65 170,108 M190,108 Q235,65 280,108 M300,108 Q345,65 390,108 M410,108 Q455,65 500,108 M520,108 Q565,65 610,108 M630,108 Q675,65 720,108" fill="none" stroke="#3b82f6" stroke-width="1.3" stroke-dasharray="4,3" opacity="0.7"/>
    <!-- Vertical dashed markers for natural crossing, alpha, alpha+mu -->
    <line x1="180" y1="50" x2="180" y2="215" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="3,3"/>
    <line x1="210" y1="50" x2="210" y2="215" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3,3"/>
    <line x1="242" y1="50" x2="242" y2="215" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3,3"/>
    <!-- Shaded commutation drop area -->
    <path d="M210,115 L210,148 Q226,132 242,102 L242,78 Q226,95 210,115 Z" fill="rgba(239,68,68,0.22)" stroke="none"/>
    <!-- Actual output waveform with firing delay and overlap notches -->
    <path d="M90,120 Q135,70 180,98 L210,126 L210,148 L242,78 Q285,68 320,98 L320,148 L352,78 Q395,68 430,98 L430,148 L462,78 Q505,68 540,98 L540,148 L572,78 Q615,68 650,98 L650,148 L682,78 Q715,68 745,92" fill="none" stroke="#ef4444" stroke-width="2.4"/>
    <!-- Average Vd line -->
    <line x1="60" y1="103" x2="750" y2="103" stroke="#8b5cf6" stroke-width="1.6" stroke-dasharray="7,4"/>
    <text x="54" y="107" text-anchor="end" fill="#8b5cf6" font-weight="700" font-size="10">Vd</text>
    <!-- Labels for alpha and mu -->
    <line x1="180" y1="228" x2="210" y2="228" stroke="#10b981" stroke-width="1.6"/>
    <text x="195" y="244" text-anchor="middle" fill="#10b981" font-weight="700">α</text>
    <line x1="210" y1="228" x2="242" y2="228" stroke="#f59e0b" stroke-width="1.6"/>
    <text x="226" y="244" text-anchor="middle" fill="#f59e0b" font-weight="700">μ</text>
    <text x="180" y="258" text-anchor="middle" font-size="9.5" opacity="0.8">α=0°</text>
    <text x="415" y="244" text-anchor="middle" font-size="10" fill="#ef4444" font-weight="600">Shaded notch = commutation voltage drop Rc·Id</text>
    <text x="415" y="259" text-anchor="middle" font-size="9.5" opacity="0.8">Period between pulses = 60° (6-pulse) or 30° (12-pulse)</text>
    <!-- Callout for 3-valve conduction -->
    <text x="226" y="45" text-anchor="middle" font-size="9.5" fill="#f59e0b" font-weight="600">3 valves ON</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.3: Instantaneous DC voltage waveform of a 6-pulse Graetz rectifier showing firing delay α, overlap angle μ, and commutation drop area.</figcaption></figure>

#### Worked Example 1.1 — 6-Pulse & 12-Pulse Graetz Converter Analysis
**Problem:** A 6-pulse Graetz bridge rectifier is supplied from a transformer secondary rated at \(V_L = 132\text{ kV}\) (line-to-line RMS) with commutation reactance \(X_c = 12\,\Omega/\text{phase}\). If it operates at firing angle \(\alpha = 15^\circ\) and delivers \(I_d = 1200\text{ A}\), determine: (a) \(V_{d0}\), \(R_c\), and \(V_d\); (b) overlap angle \(\mu\); (c) power factor \(\cos\phi\), \(P_d\), and \(Q_d\); (d) valve PIV and transformer rating; and (e) the corresponding DC voltage and power if two identical bridges are stacked in a 12-pulse station.

**Solution:**
- **Given:** \(V_L = 132\text{ kV}\), \(X_c = 12\,\Omega/\text{phase}\), \(\alpha = 15^\circ\), \(I_d = 1200\text{ A}\).
- **(a) No-load voltage, commutation resistance, and DC voltage:**
  $$V_{d0} = \frac{3\sqrt{2}}{\pi} V_L = 1.35047 \times 132 = 178.263\text{ kV}$$
  $$R_c = \frac{3}{\pi} X_c = \frac{3 \times 12}{\pi} = 11.459\,\Omega$$
  $$V_d = V_{d0}\cos\alpha - R_c I_d = 178.263\cos 15^\circ - 11.459 \times 1.2 = 172.189 - 13.751 = 158.437\text{ kV}$$
- **(b) Overlap angle \(\mu\):**
  $$\cos(\alpha + \mu) = \cos 15^\circ - \frac{2 \times 12 \times 1200}{\sqrt{2} \times 132 \times 10^3} = 0.96593 - 0.15426 = 0.81167$$
  $$\alpha + \mu = \cos^{-1}(0.81167) = 35.74^\circ \implies \mu = 35.74^\circ - 15^\circ = 20.74^\circ$$
- **(c) Power factor, active power, and reactive power:**
  $$\cos\phi = \frac{\cos\alpha + \cos(\alpha + \mu)}{2} = \frac{0.96593 + 0.81167}{2} = 0.8888 \text{ (lagging)}$$
  $$P_d = V_d I_d = 158.437 \times 1.2 = 190.12\text{ MW}$$
  $$Q_d = P_d \tan\bigl(\cos^{-1}(0.8888)\bigr) = 190.12 \times 0.51565 = 98.04\text{ MVAr}$$
- **(d) Valve PIV and converter transformer rating:**
  $$V_{\text{PIV}} = \sqrt{2} V_L = 1.4142 \times 132 = 186.68\text{ kV}$$
  $$S_T = \sqrt{3} V_L \left(\sqrt{\frac{2}{3}} I_d\right) = \sqrt{2} V_L I_d = 1.4142 \times 132 \times 1.2 = 224.01\text{ MVA}$$
- **(e) 12-pulse station (2 series bridges):**
  $$V_{d0,12} = 356.525\text{ kV}, \quad V_{d,12} = 316.875\text{ kV}, \quad P_{d,12} = 380.25\text{ MW}, \quad Q_{d,12} = 196.08\text{ MVAr}, \quad S_{T,\text{total}} = 448.02\text{ MVA}$$

#### Worked Example 1.2 — Break-Even Distance Evaluation
**Problem:** An HVAC double-circuit overhead line costs \(0.18\text{ million USD/km}\) with total substation cost \(22\text{ million USD}\). An equivalent bipolar HVDC line costs \(0.11\text{ million USD/km}\) with converter terminal stations costing \(78\text{ million USD}\). Find the break-even distance.

**Solution:**
$$d_{\text{BE}} = \frac{C_{\text{sub,DC}} - C_{\text{sub,AC}}}{c_{\text{line,AC}} - c_{\text{line,DC}}} = \frac{78 - 22}{0.18 - 0.11} = \frac{56}{0.07} = \mathbf{800.0\text{ km}}$$

---

### Module II — HVDC System Control

#### 1. Principles of DC Link Control

For a two-terminal DC link with rectifier voltage \(V_{dr}\), inverter voltage \(V_{di}\), and DC line resistance \(R_L\), the steady-state DC current is:

$$I_d = \frac{V_{dr} - V_{di}}{R_L} = \frac{V_{d0r}\cos\alpha - V_{d0i}\cos\gamma}{R_{cr} + R_L - R_{ci}}$$

Because \(R_L\) is very small, even a 2–3% AC bus voltage dip could cause huge \(I_d\) swings or trip the link. Therefore, **fast electronic control** of \(\alpha\) and \(\gamma\) is mandatory.

#### 2. Converter Control Characteristics (\(V_d\)–\(I_d\) Plane)

To operate smoothly with minimal reactive power consumption and zero risk of commutation failure:
- **Normal steady state:** The **rectifier** controls DC current (**Constant Current, CC**), and the **inverter** controls extinction angle (**Constant Extinction Angle, CEA**, typically \(\gamma_{\min} = 15^\circ\text{–}18^\circ\)) to hold the highest DC voltage and minimum reactive power.
- **Current Margin \(\Delta I_d\):** The inverter also has a CC controller set lower than the rectifier reference by \(\Delta I_d = I_{dr,\text{ref}} - I_{di,\text{ref}} \approx 0.10\text{–}0.15\text{ p.u.}\) If rectifier AC voltage sags, the rectifier hits its minimum firing angle limit (\(\alpha_{\min} \approx 5^\circ\), **CIA mode**), and the **inverter automatically takes over current control**, keeping the link stable without collapsing!
- **VDCOL (Voltage-Dependent Current Order Limit):** During severe faults when \(V_d\) drops below ~0.4–0.5 p.u., VDCOL automatically reduces \(I_{d,\text{ref}}\) to prevent inverter commutation failures and aid AC voltage recovery.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 800 320" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <text x="400" y="24" text-anchor="middle" font-weight="700" font-size="13">HVDC Converter Static Vd–Id Control Characteristics</text>
    <!-- Axes -->
    <line x1="90" y1="265" x2="730" y2="265" stroke="currentColor" stroke-width="1.8"/>
    <line x1="90" y1="265" x2="90" y2="42" stroke="currentColor" stroke-width="1.8"/>
    <text x="742" y="269" font-weight="700">Id</text>
    <text x="78" y="48" text-anchor="end" font-weight="700">Vd</text>
    <!-- Rectifier Characteristic (blue): CIA slope -> CC vertical -> VDCOL bend -->
    <polyline points="90,62 500,90 500,190 360,265" fill="none" stroke="#3b82f6" stroke-width="2.8"/>
    <text x="270" y="68" fill="#3b82f6" font-weight="700">Rectifier: CIA (αmin = 5°)</text>
    <text x="512" y="152" fill="#3b82f6" font-weight="700">Rectifier CC</text>
    <text x="512" y="166" fill="#3b82f6" font-size="9.5">(Id,ref)</text>
    <text x="448" y="242" fill="#3b82f6" font-size="9.5" font-weight="600">VDCOL</text>
    <!-- Rectifier depressed AC voltage curve (dashed blue) -->
    <polyline points="90,118 500,146 500,190" fill="none" stroke="#3b82f6" stroke-width="1.6" stroke-dasharray="6,4" opacity="0.75"/>
    <text x="200" y="122" fill="#3b82f6" font-size="9.5" opacity="0.85">Reduced AC voltage</text>
    <!-- Inverter Characteristic (emerald): CEA rising slope (negative Rc) -> CC vertical -->
    <polyline points="610,72 415,100 415,215 300,265" fill="none" stroke="#10b981" stroke-width="2.8"/>
    <text x="540" y="66" fill="#10b981" font-weight="700">Inverter: CEA (γmin = 18°)</text>
    <text x="405" y="195" text-anchor="end" fill="#10b981" font-weight="700">Inverter CC</text>
    <text x="405" y="209" text-anchor="end" fill="#10b981" font-size="9.5">(Id,ref − ΔId)</text>
    <!-- Operating Point Q -->
    <circle cx="500" cy="90" r="6" fill="#ef4444" stroke="currentColor" stroke-width="1"/>
    <text x="514" y="88" fill="#ef4444" font-weight="700" font-size="12">Q (Normal)</text>
    <!-- Shifted Operating Point Q' -->
    <circle cx="415" cy="140" r="5" fill="#f59e0b" stroke="currentColor" stroke-width="1"/>
    <text x="398" y="136" text-anchor="end" fill="#f59e0b" font-weight="700" font-size="11">Q' (Mode Shift)</text>
    <!-- Current margin bracket -->
    <line x1="415" y1="283" x2="500" y2="283" stroke="#8b5cf6" stroke-width="2"/>
    <line x1="415" y1="276" x2="415" y2="290" stroke="#8b5cf6" stroke-width="1.6"/>
    <line x1="500" y1="276" x2="500" y2="290" stroke="#8b5cf6" stroke-width="1.6"/>
    <text x="457" y="302" text-anchor="middle" fill="#8b5cf6" font-weight="700">ΔId = 0.10–0.15 p.u.</text>
    <!-- Reference ticks -->
    <text x="500" y="279" text-anchor="middle" font-size="9.5" opacity="0.8">1.0 pu</text>
    <text x="415" y="279" text-anchor="middle" font-size="9.5" opacity="0.8">0.85–0.9</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.4: Compound Vd–Id control characteristics showing normal operation at Q, current margin ΔId, mode shift to Q' on rectifier voltage dip, and VDCOL foldback.</figcaption></figure>

#### 3. System Control Hierarchy & Firing Angle Control

HVDC control is structured in a **layered hierarchy** (fastest at bottom, slowest at top):
1. **Valve firing control (microseconds):** Gate pulse generation, **Individual Phase Control (IPC)** vs **Equidistant Pulse Control (EPC)**. Modern HVDC exclusively uses **EPC with a Phase-Locked Oscillator (PLO/PLL)** because IPC causes harmonic instability on weak AC systems by generating non-characteristic harmonics under distorted bus voltages.
2. **Pole / Converter control (milliseconds):** CC, CEA, CIA, VDCOL, tap-changer coordination (OLTC keeps \(\alpha \approx 15^\circ \pm 2^\circ\) at rectifier and \(\gamma \approx 18^\circ\) at inverter to minimize reactive power demand).
3. **Bipole / Master control (tens of milliseconds to seconds):** Power order \(P_{\text{ord}}\) converted to \(I_{d,\text{ref}} = P_{\text{ord}} / V_d\), power reversal, starting/stopping sequences, AC damping/frequency modulation.
4. **EMS / Grid dispatch (minutes):** Optimal power flow and scheduled energy transfers.

**Starting & Stopping a DC Link:**
- **Starting:** Energize converter transformers \(\to\) deblock inverter at \(\gamma_{\min}\) and rectifier at \(\alpha \approx 85^\circ\) \(\to\) ramp rectifier current order up to minimum current (\(\sim 0.1\text{ p.u.}\)) \(\to\) ramp voltage and power to scheduled setpoint (bypass pairs may be briefly used in older designs).
- **Stopping:** Ramp \(I_{d,\text{ref}}\) down to minimum \(\to\) force rectifier into inverter mode (\(\alpha > 90^\circ\)) to rapidly discharge line inductance energy to zero \(\to\) block gate pulses \(\to\) open AC circuit breakers.

#### Worked Example 2.1 — DC Link Operating Point & Control Angle
**Problem:** A monopolar HVDC link has rectifier \(V_{d0r} = 580\text{ kV}\), \(R_{cr} = 10\,\Omega\); inverter \(V_{d0i} = 560\text{ kV}\), \(R_{ci} = 10\,\Omega\); and DC line resistance \(R_L = 16\,\Omega\).
1. If \(\alpha = 18^\circ\) and \(\gamma = 16^\circ\), compute \(I_d\), \(V_{dr}\), \(V_{di}\), \(P_r\), \(P_i\), and DC line loss.
2. If the rectifier enters Constant Current control at \(I_d = 1500\text{ A}\) while the inverter holds \(\gamma = 16^\circ\), find the required rectifier firing angle \(\alpha_{\text{req}}\).

**Solution:**
1. **Unconstrained operating point:**
   $$I_d = \frac{V_{d0r}\cos\alpha - V_{d0i}\cos\gamma}{R_{cr} + R_L - R_{ci}} = \frac{580\cos 18^\circ - 560\cos 16^\circ}{10 + 16 - 10} = \frac{551.613 - 538.307}{16} = \mathbf{831.64\text{ A}}$$
   $$V_{dr} = 551.613 - 10(0.83164) = \mathbf{543.296\text{ kV}}, \qquad V_{di} = 538.307 - 10(0.83164) = \mathbf{529.990\text{ kV}}$$
   $$P_r = V_{dr} I_d = \mathbf{451.83\text{ MW}}, \quad P_i = V_{di} I_d = \mathbf{440.76\text{ MW}}, \quad P_{\text{loss}} = P_r - P_i = \mathbf{11.07\text{ MW}}$$
2. **With CC control at \(I_d = 1500\text{ A}\):**
   $$V_{di} = 560\cos 16^\circ - 10(1.5) = 523.307\text{ kV}$$
   $$V_{dr} = V_{di} + R_L I_d = 523.307 + 16(1.5) = 547.307\text{ kV}$$
   $$\cos\alpha_{\text{req}} = \frac{V_{dr} + R_{cr} I_d}{V_{d0r}} = \frac{547.307 + 15}{580} = 0.96949 \implies \alpha_{\text{req}} = \mathbf{14.19^\circ}$$

---

### Module III — Converter Faults & Protection

#### 1. Types of Converter Faults

| Fault | Description | Primary Cause | Typical Mitigation |
| :--- | :--- | :--- | :--- |
| **Commutation Failure (CF)** | Outgoing valve fails to regain blocking before commutating voltage reverses; two valves in same phase leg conduct, shorting DC bus | Inverter AC voltage dip, high \(I_d\), late firing (\(\gamma < \gamma_{\text{deion}}\)) | Increase \(\gamma\) margin, fast predictive CF prevention, VDCOL |
| **Misfire** | Valve fails to conduct when gate pulse is applied | Gate drive failure, open firing circuit | Redundant gate electronics, alarm & bypass |
| **Arc-Through** | Valve conducts unexpectedly during forward-blocking interval without gate signal | Excessive \(dv/dt\), voltage spike, loss of turn-off margin | Snubbers, BOD, surge arresters |
| **Current Extinction** | DC current drops prematurely to zero during transient | Light load + abrupt AC voltage dip / rectifier trip | Minimum current order, bypass pair |
| **DC Bus Short Circuit** | Direct fault across bridge terminals | Flashover / bushing failure | Fast rectifier force-retard (\(\alpha \to 120^\circ\text{–}150^\circ\)) |

#### 2. Overcurrent & Overvoltage Protection

- **Overcurrent protection:** Rapid detection triggers **force-retard** (moving rectifier firing angle to \(120^\circ\text{–}150^\circ\) so it acts as an inverter and absorbs fault energy), **smoothing reactors** \(L_d\) (\(0.1\text{–}0.6\text{ H}\)) limit \(dI_d/dt = \Delta V/L_d\), and AC breakers clear sustained faults.
- **Overvoltage protection:** **Metal-Oxide Varistor (MOV / ZnO) surge arresters** are placed across every valve, converter transformer winding, DC bus, and smoothing reactor. Unlike older gapped SiC arresters, ZnO MOVs follow a sharp nonlinear characteristic \(I = k V^\alpha\) (\(\alpha \approx 25\text{–}40\)) with no series spark gap, clamping lightning and switching surges immediately.
- **DC Line Faults & Protection:** Travelling-wave detectors detect sudden \(\Delta V_d\) and \(\Delta I_d\) polarity changes within \(1\text{–}3\text{ ms}\). On a bipolar overhead line, the faulted pole is force-retarded to extinguish the arc, de-ionized for \(150\text{–}300\text{ ms}\), and auto-reclosed (up to 2–3 attempts).
- **DC Circuit Breakers (DCCBs):** Unlike AC, DC has no natural current zero. HVDC breakers create an **artificial current zero** using either:
  1. *Passive/Active Resonance Mechanical Breaker:* Parallel LC commutating circuit injects an opposing oscillatory current.
  2. *Hybrid DC Breaker:* Fast mechanical disconnect switch in series with low-loss semiconductor auxiliary branch, diverting fault current into an IGBT breaker branch and MOV energy absorber within \(2\text{–}5\text{ ms}\).

#### Worked Example 3.1 — Smoothing Reactor Fault-Current Limiting & Commutation Failure Margin
**Problem:** (a) A 500 kV HVDC pole experiences a solid DC line-to-ground fault right outside the smoothing reactor \(L_d = 0.5\text{ H}\). Calculate the initial fault current rise rate \(dI_d/dt\) and the fault current rise in \(5\text{ ms}\). (b) An inverter operates at fixed advance angle \(\beta = 32^\circ\), \(V_L = 220\text{ kV}\), \(X_c = 15\,\Omega\), and \(I_d = 1200\text{ A}\). Compute the extinction angle \(\gamma\) nominally and during a sudden 20% AC bus voltage dip.

**Solution:**
- **(a) Smoothing reactor current rise:**
  $$\frac{dI_d}{dt} = \frac{V_d}{L_d} = \frac{500 \times 10^3}{0.5} = \mathbf{1000\text{ kA/s}} = 1.0\text{ kA/ms}$$
  $$\Delta I_d(5\text{ ms}) = 1.0\text{ kA/ms} \times 5\text{ ms} = \mathbf{5.00\text{ kA}}$$
- **(b) Extinction angle before and during 20% AC dip:**
  $$\cos\gamma_{\text{nom}} = \cos 32^\circ + \frac{2(15)(1200)}{\sqrt{2}(220\times 10^3)} = 0.84805 + 0.11571 = 0.96376 \implies \gamma_{\text{nom}} = \mathbf{15.47^\circ}$$
  During a 20% dip (\(V_{L,\text{dip}} = 0.80 \times 220 = 176\text{ kV}\)):
  $$\cos\gamma_{\text{dip}} = 0.84805 + \frac{0.11571}{0.80} = 0.84805 + 0.14464 = 0.99269 \implies \gamma_{\text{dip}} = \mathbf{6.94^\circ}$$
  Since typical thyristor de-ionization requires \(\gamma_{\min} \approx 7^\circ\text{–}8^\circ\), a 20% dip at fixed \(\beta = 32^\circ\) triggers an **imminent commutation failure**!

---

### Module IV — Reactive Power Control, Harmonics & Filters

#### 1. Reactive Power Requirements & Static VAR Systems (SVS)

Both rectifiers and inverters consume lagging reactive power equal to roughly **50–60% of the transmitted DC power** (\(Q_d = P_d \tan\phi\)). Sources include:
- **Shunt AC capacitor banks & AC harmonic filters** (primary steady-state source; fixed or mechanically switched)
- **Synchronous condensers** (supply inertia and SCR support for weak AC grids)
- **Static VAR Compensators (SVCs):**
  - **TCR (Thyristor-Controlled Reactor):** Fixed reactor in series with back-to-back thyristors; phase-angle control varies inductive \(Q_L\) smoothly from 0 to \(Q_{L,\max}\).
  - **TSC (Thyristor-Switched Capacitor):** Capacitor bank switched in integer steps at zero voltage crossing to avoid transients; generates zero harmonics.
  - **Combined TCR + TSC + Fixed Filters:** Provides continuous, fast, bidirectional reactive power control from leading to lagging to suppress transient overvoltages during load rejection or DC link blocking.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 800 280" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <!-- Left panel: SVC Topology -->
    <text x="200" y="24" text-anchor="middle" font-weight="700" font-size="12.5">SVC Topology (TCR + TSC + Filters)</text>
    <line x1="40" y1="60" x2="360" y2="60" stroke="#3b82f6" stroke-width="3"/>
    <text x="200" y="49" text-anchor="middle" font-weight="700" fill="#3b82f6">HV / MV AC Bus</text>
    <!-- TCR Branch -->
    <line x1="100" y1="60" x2="100" y2="95" stroke="currentColor" stroke-width="1.6"/>
    <rect x="78" y="95" width="44" height="32" rx="4" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.5"/>
    <text x="100" y="115" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">SCR↕</text>
    <line x1="100" y1="127" x2="100" y2="152" stroke="currentColor" stroke-width="1.6"/>
    <path d="M100,152 C112,158 112,168 100,174 C112,180 112,190 100,196" fill="none" stroke="#ef4444" stroke-width="2"/>
    <line x1="100" y1="196" x2="100" y2="225" stroke="currentColor" stroke-width="1.6"/>
    <text x="100" y="246" text-anchor="middle" font-weight="700" fill="#ef4444">TCR</text>
    <text x="100" y="260" text-anchor="middle" font-size="9" opacity="0.8">Smooth QL</text>

    <!-- TSC Branch -->
    <line x1="200" y1="60" x2="200" y2="95" stroke="currentColor" stroke-width="1.6"/>
    <rect x="178" y="95" width="44" height="32" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/>
    <text x="200" y="115" text-anchor="middle" font-size="9.5" font-weight="700" fill="#10b981">SW↕</text>
    <line x1="200" y1="127" x2="200" y2="162" stroke="currentColor" stroke-width="1.6"/>
    <line x1="184" y1="162" x2="216" y2="162" stroke="#10b981" stroke-width="2.4"/>
    <line x1="184" y1="172" x2="216" y2="172" stroke="#10b981" stroke-width="2.4"/>
    <line x1="200" y1="172" x2="200" y2="225" stroke="currentColor" stroke-width="1.6"/>
    <text x="200" y="246" text-anchor="middle" font-weight="700" fill="#10b981">TSC</text>
    <text x="200" y="260" text-anchor="middle" font-size="9" opacity="0.8">Stepped QC</text>

    <!-- Fixed Filter Branch -->
    <line x1="300" y1="60" x2="300" y2="115" stroke="currentColor" stroke-width="1.6"/>
    <line x1="284" y1="115" x2="316" y2="115" stroke="#8b5cf6" stroke-width="2.4"/>
    <line x1="284" y1="125" x2="316" y2="125" stroke="#8b5cf6" stroke-width="2.4"/>
    <line x1="300" y1="125" x2="300" y2="152" stroke="currentColor" stroke-width="1.6"/>
    <path d="M300,152 C312,158 312,168 300,174 C312,180 312,190 300,196" fill="none" stroke="#8b5cf6" stroke-width="2"/>
    <line x1="300" y1="196" x2="300" y2="225" stroke="currentColor" stroke-width="1.6"/>
    <text x="300" y="246" text-anchor="middle" font-weight="700" fill="#8b5cf6">FC / Filter</text>
    <text x="300" y="260" text-anchor="middle" font-size="9" opacity="0.8">Base QC + Harm.</text>
    <line x1="80" y1="225" x2="320" y2="225" stroke="currentColor" stroke-width="1.8"/>

    <!-- Divider -->
    <line x1="395" y1="24" x2="395" y2="262" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,4"/>

    <!-- Right panel: SVC V-I Characteristic -->
    <text x="595" y="24" text-anchor="middle" font-weight="700" font-size="12.5">SVC V–I Characteristic</text>
    <line x1="430" y1="150" x2="765" y2="150" stroke="currentColor" stroke-width="1.5"/>
    <line x1="595" y1="250" x2="595" y2="48" stroke="currentColor" stroke-width="1.5"/>
    <text x="770" y="154" font-weight="700">I</text>
    <text x="588" y="45" text-anchor="end" font-weight="700">V</text>
    <text x="455" y="168" font-size="9.5" fill="#10b981" font-weight="600">Capacitive (IC)</text>
    <text x="720" y="168" text-anchor="end" font-size="9.5" fill="#ef4444" font-weight="600">Inductive (IL)</text>
    <!-- Piecewise SVC curve -->
    <polyline points="455,240 500,162 690,138 730,65" fill="none" stroke="#3b82f6" stroke-width="2.8"/>
    <text x="470" y="218" font-size="9.5" fill="#10b981">Max Cap</text>
    <text x="728" y="96" font-size="9.5" fill="#ef4444">Max Ind</text>
    <text x="640" y="128" font-size="9.5" fill="#3b82f6" font-weight="600">Slope Xs (2–5%)</text>
    <text x="588" y="143" text-anchor="end" font-size="9.5" opacity="0.85">Vref</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.5: Static VAR Compensator (SVC) topology combining TCR, TSC, and fixed filter banks alongside its linear regulation V–I characteristic.</figcaption></figure>

#### 2. Harmonics, Filter Design & Radio Interference

- **AC-side harmonics:** For an ideal \(p\)-pulse converter, characteristic currents have orders \(h = kp \pm 1\) and ideal RMS magnitudes \(I_h = I_1 / h\). (Real overlap \(\mu > 0\) slightly reduces high-order harmonics, while unbalanced AC voltages produce non-characteristic harmonics such as 3rd, 5th, 7th.)
- **Types of AC filters:**
  1. **Single-tuned (ST) bandpass filter:** Series \(R\)–\(L\)–\(C\) tuned to \(f_n = n f_1 = \frac{1}{2\pi\sqrt{LC}}\). At fundamental \(f_1\), it behaves capacitively to supply reactive power \(Q_{c1} = \frac{V_{\text{LL}}^2}{X_{c1}}\).
  2. **Double-tuned filter:** Equivalent to two parallel ST filters using only one high-voltage capacitor bank (lower insulation cost).
  3. **Damped high-pass (2nd/3rd order) filter:** Shunts all higher harmonics (e.g., 23rd, 25th and above) without sharp parallel resonance spikes.
- **Single-tuned filter equations:**
  $$X_{c1} = \frac{V_{\text{LL}}^2}{Q_{c1}}, \qquad C = \frac{1}{\omega_1 X_{c1}}, \qquad L = \frac{X_{c1}}{n^2 \omega_1}, \qquad R = \frac{X_n}{Q} = \frac{n \omega_1 L}{Q}$$
  where \(Q\) is the quality factor (typically \(30\text{–}60\) for single-tuned filters; \(0.5\text{–}2\) for high-pass filters).
- **DC filters:** Installed on the DC side (in series with smoothing reactor) to suppress \(12k\) harmonic currents from inducing noise in nearby parallel telephone/communication lines (**carrier frequency / PLC & radio interference, RI**). High-frequency switching transients also require radio-interference shielding and PLC blocking traps.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 820 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <g font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="currentColor">
    <!-- Left: Filter Circuits -->
    <text x="200" y="24" text-anchor="middle" font-weight="700" font-size="12.5">AC Harmonic Filter Types</text>
    <!-- Single-tuned -->
    <text x="95" y="48" text-anchor="middle" font-weight="700" fill="#3b82f6">Single-Tuned</text>
    <line x1="95" y1="58" x2="95" y2="85" stroke="currentColor" stroke-width="1.6"/>
    <rect x="85" y="85" width="20" height="32" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="115" y="105" font-size="9.5">R</text>
    <line x1="95" y1="117" x2="95" y2="132" stroke="currentColor" stroke-width="1.6"/>
    <path d="M95,132 C108,137 108,145 95,150 C108,155 108,163 95,168" fill="none" stroke="#3b82f6" stroke-width="2"/>
    <text x="115" y="153" font-size="9.5">L</text>
    <line x1="95" y1="168" x2="95" y2="188" stroke="currentColor" stroke-width="1.6"/>
    <line x1="80" y1="188" x2="110" y2="188" stroke="#3b82f6" stroke-width="2.4"/>
    <line x1="80" y1="196" x2="110" y2="196" stroke="#3b82f6" stroke-width="2.4"/>
    <text x="116" y="196" font-size="9.5">C</text>
    <line x1="95" y1="196" x2="95" y2="225" stroke="currentColor" stroke-width="1.6"/>
    <path d="M84,225 L106,225 M88,231 L102,231 M92,237 L98,237" stroke="currentColor" stroke-width="1.5"/>
    <!-- 2nd Order High-Pass -->
    <text x="275" y="48" text-anchor="middle" font-weight="700" fill="#10b981">2nd-Order High-Pass</text>
    <line x1="275" y1="58" x2="275" y2="95" stroke="currentColor" stroke-width="1.6"/>
    <line x1="260" y1="95" x2="290" y2="95" stroke="#10b981" stroke-width="2.4"/>
    <line x1="260" y1="103" x2="290" y2="103" stroke="#10b981" stroke-width="2.4"/>
    <text x="296" y="103" font-size="9.5">C</text>
    <line x1="275" y1="103" x2="275" y2="128" stroke="currentColor" stroke-width="1.6"/>
    <line x1="242" y1="128" x2="308" y2="128" stroke="currentColor" stroke-width="1.6"/>
    <line x1="242" y1="128" x2="242" y2="145" stroke="currentColor" stroke-width="1.6"/>
    <rect x="232" y="145" width="20" height="32" fill="none" stroke="#10b981" stroke-width="1.8"/>
    <text x="224" y="165" text-anchor="end" font-size="9.5">R</text>
    <line x1="242" y1="177" x2="242" y2="196" stroke="currentColor" stroke-width="1.6"/>
    <line x1="308" y1="128" x2="308" y2="143" stroke="currentColor" stroke-width="1.6"/>
    <path d="M308,143 C320,149 320,157 308,163 C320,169 320,177 308,183" fill="none" stroke="#10b981" stroke-width="2"/>
    <text x="323" y="166" font-size="9.5">L</text>
    <line x1="308" y1="183" x2="308" y2="196" stroke="currentColor" stroke-width="1.6"/>
    <line x1="242" y1="196" x2="308" y2="196" stroke="currentColor" stroke-width="1.6"/>
    <line x1="275" y1="196" x2="275" y2="225" stroke="currentColor" stroke-width="1.6"/>
    <path d="M264,225 L286,225 M268,231 L282,231 M272,237 L278,237" stroke="currentColor" stroke-width="1.5"/>

    <!-- Right: Impedance vs Frequency -->
    <text x="585" y="24" text-anchor="middle" font-weight="700" font-size="12.5">Filter Impedance |Z(h)| vs Harmonic Order</text>
    <line x1="420" y1="220" x2="770" y2="220" stroke="currentColor" stroke-width="1.6"/>
    <line x1="420" y1="220" x2="420" y2="48" stroke="currentColor" stroke-width="1.6"/>
    <text x="774" y="224" font-weight="600">h</text>
    <text x="412" y="54" text-anchor="end" font-weight="600">|Z|</text>
    <!-- Single-tuned notches at h=11 and h=13 -->
    <path d="M430,65 Q485,120 515,212 Q530,150 545,150 Q558,150 568,212 Q600,130 660,110 Q710,95 755,88" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
    <text x="515" y="236" text-anchor="middle" font-size="9.5" fill="#3b82f6" font-weight="600">11th</text>
    <text x="568" y="236" text-anchor="middle" font-size="9.5" fill="#3b82f6" font-weight="600">13th</text>
    <!-- High-pass curve low above h=23 -->
    <path d="M430,85 Q520,165 615,190 Q685,196 755,195" fill="none" stroke="#10b981" stroke-width="2.2" stroke-dasharray="6,3"/>
    <text x="690" y="236" text-anchor="middle" font-size="9.5" fill="#10b981" font-weight="600">High-pass (≥23rd)</text>
    <text x="455" y="236" text-anchor="middle" font-size="9.5" opacity="0.8">1st</text>
    <!-- Legend -->
    <line x1="590" y1="62" x2="620" y2="62" stroke="#3b82f6" stroke-width="2.2"/>
    <text x="626" y="66" font-size="9.5">Single-tuned (11th &amp; 13th)</text>
    <line x1="590" y1="78" x2="620" y2="78" stroke="#10b981" stroke-width="2.2" stroke-dasharray="6,3"/>
    <text x="626" y="82" font-size="9.5">2nd-order high-pass</text>
  </g>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.6: Single-tuned and 2nd-order damped high-pass AC harmonic filter topologies with their characteristic impedance notches.</figcaption></figure>

#### Worked Example 4.1 — Reactive Power Demand & 5th Harmonic Single-Tuned Filter Design
**Problem:** (a) A 1000 MW HVDC rectifier operates at a power factor of \(0.85\) lagging. Find its steady-state reactive power demand. (b) Design a 3-phase single-tuned AC filter tuned to the **5th harmonic** on a \(220\text{ kV}\), \(50\text{ Hz}\) bus supplying \(Q_{c1} = 60\text{ MVAr}\) at fundamental frequency, with quality factor \(Q = 40\).

**Solution:**
- **(a) Reactive power consumption:**
  $$Q_d = P_d \tan\bigl(\cos^{-1}(0.85)\bigr) = 1000 \times 0.61974 = \mathbf{619.74\text{ MVAr}}$$
- **(b) Single-tuned 5th harmonic filter (\(f_1 = 50\text{ Hz}\), \(\omega_1 = 314.159\text{ rad/s}\), \(n = 5\)):**
  $$X_{c1} = \frac{V_{\text{LL}}^2}{Q_{c1}} = \frac{(220 \times 10^3)^2}{60 \times 10^6} = \mathbf{806.67\,\Omega}$$
  $$C = \frac{1}{\omega_1 X_{c1}} = \frac{1}{314.159 \times 806.67} = \mathbf{3.946\,\mu\text{F/phase}}$$
  $$X_{L1} = \frac{X_{c1}}{n^2} = \frac{806.67}{25} = 32.27\,\Omega \implies L = \frac{32.27}{314.159} = \mathbf{102.71\text{ mH/phase}}$$
  $$X_n = n X_{L1} = 5 \times 32.27 = 161.33\,\Omega \implies R = \frac{X_n}{Q} = \frac{161.33}{40} = \mathbf{4.033\,\Omega\text{/phase}}$$

---

### Module V — Multi-Terminal DC (MTDC) Systems & Modeling

#### 1. Multi-Terminal DC (MTDC) Systems

MTDC systems connect **three or more** converter stations to a common DC network, enabling bulk hydro/wind/solar collection, multi-city delivery, and improved redundancy (e.g., Hydro-Québec–New England 3-terminal link, Italy–Corsica–Sardinia link).

| Feature | Parallel-Connected MTDC | Series-Connected MTDC |
| :--- | :--- | :--- |
| **Voltage & current** | Common DC voltage; currents split among taps | Common DC current; voltages sum across stations |
| **Line insulation** | Full system voltage on all taps | Graded; simpler small taps at low voltage |
| **Line losses** | Lower (smaller currents on branches) | Higher (full \(I_d\) flows everywhere) |
| **Power reversal** | Needs polarity reversal / switch matrix | Local firing angle shift (\(\alpha \leftrightarrow \gamma\)) |
| **Typical use** | Standard choice for bulk MTDC grids | Rare; small low-power tapping only |

- **Current Margin Control (CMC) in Parallel MTDC:** All converter terminals except one operate in **Current Control (CC)**, while **one terminal** (the voltage-setting terminal, typically the one with the lowest ceiling voltage) operates in **CEA/CIA voltage control**. The sum of current orders obeys:
  $$\sum I_{d,\text{rect}} - \sum I_{d,\text{inv}} = \Delta I_d$$

#### 2. Modeling of Converter, DC Network & AC Network

- **Quasi-steady-state converter model (for load flow & stability):**
  $$V_d = k V_{\text{LL}} \cos\theta - R_c I_d, \qquad k = \frac{3\sqrt{2}}{\pi} n_b T$$
  where \(n_b\) is the number of series 6-pulse bridges, \(T\) is the transformer tap ratio, and \(\theta = \alpha\) (rectifier) or \(\gamma\) (inverter).
- **DC network model:** For steady-state studies, a pure resistive conductance matrix \(\mathbf{I}_d = \mathbf{G}_d \mathbf{V}_d\). For EMT/transient studies, distributed parameter (Bergeron / frequency-dependent) line models capture travelling waves accurately.
- **AC network model:** Represented by admittance matrix \(\mathbf{Y}_{\text{bus}}\) at fundamental frequency, augmented with harmonic impedance \(Z_{\text{AC}}(h)\) for filter design and resonance checks.

#### Worked Example 5.1 — Three-Terminal Parallel MTDC Steady-State Power Flow
**Problem:** A 3-terminal parallel MTDC system has Rectifier 1 (\(V_{d0r} = 520\text{ kV}\), \(R_{c1} = 8\,\Omega\), \(\alpha_1 = 15^\circ\)) feeding Inverter 2 over a line of \(R_{12} = 12\,\Omega\) with \(I_{d2} = 800\text{ A}\), and Inverter 3 over a line of \(R_{13} = 18\,\Omega\) with \(I_{d3} = 600\text{ A}\). Find the station currents, terminal DC voltages, power injected/received, and total DC line loss.

**Solution:**
- **Rectifier current:** \(I_{d1} = I_{d2} + I_{d3} = 800 + 600 = \mathbf{1400\text{ A}}\)
- **Rectifier terminal voltage:**
  $$V_{R1} = 520\cos 15^\circ - 8(1.4) = 502.281 - 11.200 = \mathbf{491.08\text{ kV}}$$
- **Inverter terminal voltages:**
  $$V_{I2} = V_{R1} - R_{12} I_{d2} = 491.08 - 12(0.8) = \mathbf{481.48\text{ kV}}$$
  $$V_{I3} = V_{R1} - R_{13} I_{d3} = 491.08 - 18(0.6) = \mathbf{480.28\text{ kV}}$$
- **Power flow & DC line losses:**
  $$P_1 = 491.08 \times 1.4 = \mathbf{687.51\text{ MW}}, \quad P_2 = 481.48 \times 0.8 = \mathbf{385.19\text{ MW}}, \quad P_3 = 480.28 \times 0.6 = \mathbf{288.17\text{ MW}}$$
  $$P_{\text{loss}} = P_1 - (P_2 + P_3) = 687.51 - 673.36 = \mathbf{14.16\text{ MW}} \quad \text{(check: } 0.8^2 \times 12 + 0.6^2 \times 18 = 7.68 + 6.48 = 14.16\text{ MW)}$$

---

### Key Formula Summary

| Quantity | Formula |
| :--- | :--- |
| Ideal no-load DC voltage (6-pulse) | \(V_{d0} = \frac{3\sqrt{2}}{\pi} V_L \approx 1.35\, V_L\) |
| DC voltage with overlap (rectifier) | \(V_d = V_{d0}\cos\alpha - \frac{3}{\pi}X_c I_d\) |
| Overlap angle relation | \(\cos\alpha - \cos(\alpha + \mu) = \frac{\sqrt{2} X_c I_d}{V_L}\) |
| Displacement power factor | \(\cos\phi \approx \frac{1}{2}[\cos\alpha + \cos(\alpha+\mu)] = V_d/V_{d0}\) |
| Characteristic harmonics (\(p\)-pulse) | \(h_{\text{AC}} = kp \pm 1, \quad h_{\text{DC}} = kp\) |
| Single-tuned AC filter | \(C = \frac{1}{\omega_1 X_{c1}}, \quad L = \frac{X_{c1}}{n^2 \omega_1}, \quad R = \frac{n\omega_1 L}{Q}\) |

---

### Practice Problems

1. A 6-pulse Graetz rectifier is fed from a \(230\text{ kV}\) (L–L RMS) transformer secondary. Neglecting overlap, find \(V_{d0}\) and the DC output voltage at \(\alpha = 18^\circ\).
   - **Answer:** \(V_{d0} = 310.61\text{ kV}\), \(V_d = 295.41\text{ kV}\).
2. Design a single-tuned 11th harmonic filter for a \(400\text{ kV}\), \(50\text{ Hz}\) AC bus rated at \(80\text{ MVAr}\) (3-phase) with quality factor \(Q = 50\).
   - **Answer:** \(C = 1.592\,\mu\text{F/phase}\), \(L = 52.613\text{ mH/phase}\), \(R = 3.636\,\Omega\text{/phase}\).
3. List the first four characteristic AC and first three DC harmonic orders for a 12-pulse HVDC converter station.
   - **Answer:** AC: 11th, 13th, 23rd, 25th; DC: 12th, 24th, 36th.
4. A DC link has \(V_{d0r} = 550\text{ kV}\), \(V_{d0i} = 540\text{ kV}\), \(R_{cr} = R_{ci} = 10\,\Omega\), \(R_L = 12\,\Omega\), \(\alpha = 15^\circ\), and \(\gamma = 18^\circ\). Compute the steady-state DC current \(I_d\).
   - **Answer:** \(I_d = 1474.06\text{ A}\).
5. A \(\pm 500\text{ kV}\) bipolar HVDC line transmits \(1500\text{ MW}\) with a resistance of \(10\,\Omega\) per pole. Calculate the pole current, total line loss, and transmission efficiency.
   - **Answer:** \(I_d = 1500.0\text{ A}\), \(P_{\text{loss}} = 45.00\text{ MW}\), \(\eta = 97.00\%\).
