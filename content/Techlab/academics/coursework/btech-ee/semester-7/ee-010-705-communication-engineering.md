---
title: "EE 010 705 — Communication Engineering"
linkTitle: "Communication Engineering"
weight: 50
description: "MGU B.Tech EE (2010 Scheme) · Semester 7 · EE 010 705 — Communication Engineering (3 credits)."
tags: ["B.Tech EE", "Semester 7", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 705`
- **Semester:** Semester 7
- **Category:** Core
- **Credits:** 3
- **Teaching Scheme:** 2 hours lecture and 1 hour tutorial per week.
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 74–75)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To develop student's basic concepts in communication engineering.
- To expose the students to modern communication systems.

---

### Module 1 — ( 6 Hours)

Review of AM and FM.
AM receiver- Superheterodyne AM receiver- RF amplifier, mixer, detector and
AGC circuits.
FM Transmitter-Reactance modulator (BJT, FET)-Block schematic of
Armstrong FM Modulator.
FM receiver-Block Schematic of Superheterodyne FM receiver-FM detector-
Ratio detector.

#### 1.1 Review of AM & FM
- **Amplitude Modulation (AM):** \(s_{\text{AM}}(t) = A_c[1 + m_a\cos(2\pi f_m t)]\cos(2\pi f_c t)\), bandwidth \(B_{\text{AM}} = 2f_m\), total power \(P_t = P_c\left(1 + \frac{m_a^2}{2}\right)\).
- **Frequency Modulation (FM):** \(s_{\text{FM}}(t) = A_c\cos[2\pi f_c t + m_f\sin(2\pi f_m t)]\), modulation index \(m_f = \frac{\Delta f}{f_m}\). By **Carson's rule**, \(B_{\text{FM}} = 2(\Delta f + f_m) = 2f_m(m_f + 1)\).

#### 1.2 Superheterodyne Receivers, FM Modulators & Ratio Detector
Instead of tuning sharp filters across the entire RF band, a **superheterodyne receiver** mixes the incoming signal \(f_c\) with a local oscillator \(f_{LO} = f_c + f_{IF}\) to produce a fixed **Intermediate Frequency** (\(f_{IF} = 455\text{ kHz}\) for AM; \(10.7\text{ MHz}\) for FM).
- **Image frequency:** \(f_{\text{im}} = f_{LO} + f_{IF} = f_c + 2f_{IF}\). **Image Rejection Ratio:** \(\text{IRR} = \sqrt{1 + Q^2\rho^2}\), where \(\rho = \frac{f_{\text{im}}}{f_c} - \frac{f_c}{f_{\text{im}}}\).
- **AGC (Automatic Gain Control):** Feeds the filtered DC average of the envelope detector back to reduce RF/IF amplifier gain on strong stations.
- **Direct FM (Reactance Modulator):** A BJT or FET biased with an RC phase-shift network emulates a voltage-variable capacitance/inductance across the oscillator tank circuit.
- **Indirect FM (Armstrong Modulator):** Generates narrowband FM via balanced modulator + \(90^\circ\) phase shift, then uses frequency multipliers (\(\times N\)) and heterodyne mixing to reach wideband FM (\(\Delta f = 75\text{ kHz}\)) with crystal-oscillator frequency stability.
- **Ratio Detector:** Demodulates FM while inherently **limiting amplitude noise** using a large stabilizing capacitor across opposed diode outputs (no separate limiter stage required).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="arr705a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="370" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Superheterodyne AM / FM Receiver Architecture</text>
  <!-- Antenna -->
  <path d="M 32 52 L 32 82 M 22 52 L 32 66 L 42 52" stroke="currentColor" stroke-width="2" fill="none"/>
  <line x1="32" y1="82" x2="62" y2="82" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr705a)"/>
  <!-- Blocks -->
  <rect x="64" y="62" width="76" height="40" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="102" y="86" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">RF Amp</text>
  <rect x="172" y="62" width="76" height="40" rx="5" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="210" y="86" font-size="10.5" fill="#f59e0b" font-weight="600" text-anchor="middle">Mixer</text>
  <rect x="282" y="62" width="88" height="40" rx="5" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="326" y="80" font-size="10" fill="#10b981" font-weight="600" text-anchor="middle">IF Amp</text>
  <text x="326" y="94" font-size="8.5" fill="currentColor" text-anchor="middle">455k / 10.7M</text>
  <rect x="404" y="62" width="110" height="40" rx="5" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="459" y="80" font-size="10" fill="#8b5cf6" font-weight="600" text-anchor="middle">Envelope /</text>
  <text x="459" y="94" font-size="9.5" fill="#8b5cf6" font-weight="600" text-anchor="middle">Ratio Detector</text>
  <rect x="548" y="62" width="82" height="40" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="589" y="86" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">AF Amp</text>
  <!-- Speaker -->
  <path d="M 656 72 L 672 72 L 690 58 L 690 106 L 672 92 L 656 92 Z" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.8"/>
  <!-- Arrows -->
  <line x1="140" y1="82" x2="170" y2="82" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr705a)"/>
  <line x1="248" y1="82" x2="280" y2="82" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr705a)"/>
  <line x1="370" y1="82" x2="402" y2="82" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr705a)"/>
  <line x1="514" y1="82" x2="546" y2="82" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr705a)"/>
  <line x1="630" y1="82" x2="654" y2="82" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr705a)"/>
  <!-- Local Oscillator -->
  <rect x="166" y="130" width="88" height="36" rx="5" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.6"/>
  <text x="210" y="152" font-size="10" fill="#ef4444" font-weight="600" text-anchor="middle">Local Osc (f<tspan dy="2" font-size="7">LO</tspan>)</text>
  <line x1="210" y1="130" x2="210" y2="104" stroke="#ef4444" stroke-width="1.6" marker-end="url(#arr705a)"/>
  <!-- Ganged tuning dashed line -->
  <path d="M 102 102 L 102 148 L 166 148" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-dasharray="3 3"/>
  <!-- AGC feedback -->
  <path d="M 459 102 L 459 156 L 326 156 L 326 104" fill="none" stroke="#10b981" stroke-width="1.5" marker-end="url(#arr705a)"/>
  <text x="392" y="172" font-size="9.5" fill="#10b981" font-weight="600" text-anchor="middle">AGC Feedback (AM) / AFC (FM)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1: Superheterodyne AM/FM receiver block diagram showing RF, mixer, LO, IF, detector, and AGC loop.</figcaption></figure>

#### Worked Problem 1.1 — Image Rejection Ratio & FM Carson Bandwidth
**Problem:** (a) An AM superheterodyne receiver (\(f_{IF}=455\text{ kHz}\), tuned-circuit \(Q=80\)) is tuned to \(f_c = 1{,}000\text{ kHz}\). Find \(f_{LO}\), \(f_{\text{im}}\), and IRR in dB. (b) Calculate FM bandwidth for \(\Delta f = 75\text{ kHz},\ f_m = 15\text{ kHz}\).

- **Part (a):**
  $$f_{LO} = 1000 + 455 = 1{,}455\text{ kHz}, \qquad f_{\text{im}} = 1455 + 455 = 1{,}910\text{ kHz}$$
  $$\rho = \frac{1910}{1000} - \frac{1000}{1910} = 1.3864, \qquad \text{IRR} = \sqrt{1 + (80\times 1.3864)^2} = 110.92 \quad (40.90\text{ dB})$$
- **Part (b):** \(m_f = \frac{75}{15} = 5\), \(B_{\text{FM}} = 2(75 + 15) = 180\text{ kHz}\).
- **Answer:** (a) \(f_{\text{im}} = 1{,}910\text{ kHz},\ \text{IRR} = 40.90\text{ dB}\); (b) \(B_{\text{FM}} = 180\text{ kHz}\).

---

### Module 2 — ( 9 Hours)

Television: Composite video signal – synchronizing pulse – blanking pulse-
equalizing pulse, Video BW, Positive and negative modulation, Vestigial side
band transmission, Television standards.
Colour Television: Compatibility, characteristics of colour transmission and
reception, luminance, hue & saturation, colour difference signal, I & Q signals,
frequency interleaving, colour sub carrier-block schematic of NTSC,SECAM and
PAL transmitters and receivers-comparison.

#### 2.1 Monochrome TV, Composite Video & Vestigial Sideband (VSB)
- **Composite Video Signal (CVS):** Combines active luminance video, **blanking pedestals** (\(75\%\) level, suppresses retrace beam), **sync pulses** (\(75\text{–}100\%\) blacker-than-black, horizontal \(15{,}625\text{ Hz}\) / vertical \(50\text{ Hz}\) in PAL), and **equalizing pulses** (half-line intervals before/after vertical sync to maintain exact interlaced scanning of odd/even fields).
- **Negative Modulation** (PAL/NTSC): Maximum carrier amplitude corresponds to sync tip (better noise immunity, constant AGC reference, lower average transmitter power). **VSB transmission** retains full upper sideband (\(5\text{ MHz}\) PAL) plus a \(0.75\text{–}1.25\text{ MHz}\) vestige of lower sideband, fitting each PAL channel inside \(7\text{ MHz}\) (VHF) / \(8\text{ MHz}\) (UHF).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Composite Video Signal (Negative Modulation Level Profile, 1 Line = 64 &#181;s PAL)</text>
  <!-- Dashed levels -->
  <line x1="65" y1="44" x2="640" y2="44" stroke="#ef4444" stroke-dasharray="4 3" stroke-opacity="0.5"/>
  <text x="58" y="48" font-size="9" fill="#ef4444" text-anchor="end">100% Sync</text>
  <line x1="65" y1="74" x2="640" y2="74" stroke="currentColor" stroke-dasharray="4 3" stroke-opacity="0.4"/>
  <text x="58" y="78" font-size="9" fill="currentColor" text-anchor="end">75% Blank</text>
  <line x1="65" y1="154" x2="640" y2="154" stroke="#10b981" stroke-dasharray="4 3" stroke-opacity="0.5"/>
  <text x="58" y="158" font-size="9" fill="#10b981" text-anchor="end">10% White</text>
  <!-- CVS Waveform -->
  <path d="M 70 110 L 110 138 L 130 74 L 155 74 L 155 44 L 205 44 L 205 74 L 250 74 L 250 112 L 310 148 L 360 96 L 440 136 L 520 118 L 570 150 L 590 74 L 635 74" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <!-- Color burst -->
  <path d="M 215 74 l 3 -9 l 3 18 l 3 -18 l 3 18 l 3 -18 l 3 18 l 3 -9" fill="none" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="180" y="36" font-size="9.5" fill="#ef4444" font-weight="600" text-anchor="middle">H-Sync (4.7 &#181;s)</text>
  <text x="142" y="92" font-size="8.5" fill="currentColor" text-anchor="middle">Front</text>
  <text x="228" y="96" font-size="8.5" fill="#8b5cf6" text-anchor="middle">Burst/Back</text>
  <text x="415" y="175" font-size="10.5" fill="currentColor" text-anchor="middle">Active Video Trace (52 &#181;s) &#8594; Brightness Info (Y)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2: One horizontal line of a PAL composite video signal showing blanking pedestal, sync pulse, color burst, and active video.</figcaption></figure>

#### 2.2 Colour Television Standards & Comparison
- **Compatibility:** Monochrome receivers display \(Y = 0.30R + 0.59G + 0.11B\) (luminance) cleanly; colour receivers recover **hue** (dominant wavelength) and **saturation** (purity) from colour-difference signals \((R-Y),\ (B-Y)\) or rotated \(I, Q\) signals.
- **Frequency Interleaving:** Places the colour subcarrier \(f_{sc}\) at an odd multiple of half the line frequency so chrominance energy slots sit neatly *between* luminance spectral clusters, avoiding dot crawl.

| Standard | Lines / Field Rate | Video BW | Subcarrier \(f_{sc}\) | Chrominance Modulation | Phase Error Immunity |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **NTSC** | 525 / 60 Hz | 4.2 MHz | 3.58 MHz | QAM (\(I, Q\)) | Poor (hue shift) |
| **PAL** | 625 / 50 Hz | 5.0 MHz | 4.43 MHz | QAM, \(V\) inverted alt. lines | **High** (self-canceling) |
| **SECAM** | 625 / 50 Hz | 6.0 MHz | 4.25/4.40 MHz | Sequential FM (\(D_R, D_B\)) | Very High (uses delay line) |

---

### Module 3 — ( 6 Hours)

Radar: Basic radar system, radar range equation – performance factors, Pulsed
radar, Continuous wave radar – advantages-limitations-applications, CW radar,
MTI radar system. Radio navigational aids – ILS – GCA-war & peace
application.

#### 3.1 Radar Range Equation, Pulsed vs CW & MTI Radar
$$R_{\max} = \left[\frac{P_t G^2 \lambda^2 \sigma}{(4\pi)^3 S_{\min}}\right]^{1/4}, \qquad R_{\text{unamb}} = \frac{c}{2\,\text{PRF}}, \qquad f_d = \frac{2 v_r}{\lambda}$$
- **Pulsed Radar:** Measures target range from round-trip delay \(R = \frac{c\Delta t}{2}\). Blind at ultra-short ranges during transmit pulse.
- **CW Doppler Radar:** Uses Doppler shift \(f_d\) to measure **radial velocity** cleanly with low power, but cannot measure range unless frequency-modulated (FMCW).
- **MTI (Moving Target Indicator):** Uses a **delay-line canceler** subtracting consecutive echo pulses; stationary clutter cancels to zero while moving targets retain Doppler-shifted residues!
- **Radio Navigational Aids:** **ILS (Instrument Landing System)** uses VHF Localizer (horizontal alignment), UHF Glide Slope (descent angle \(\approx 3^\circ\)), and Marker Beacons. **GCA (Ground Controlled Approach)** uses precision airport radar to guide aircraft verbally via radio. Used across civil aviation, maritime traffic, weather forecasting (peace), and air defense/fire control (war).

#### Worked Problem 3.1 — Radar Maximum & Unambiguous Range
**Problem:** A \(3\text{ GHz}\) pulsed radar has \(P_t = 500\text{ kW}\), antenna gain \(G = 40\text{ dB}\), target RCS \(\sigma = 2\text{ m}^2\), minimum detectable signal \(S_{\min} = 10^{-13}\text{ W}\), and \(\text{PRF} = 1\text{ kHz}\). Find \(R_{\max}\) and \(R_{\text{unamb}}\).

- **Step 1 — Convert Units:** \(G = 10^{40/10} = 10^4\), \(\lambda = \frac{3\times 10^8}{3\times 10^9} = 0.1\text{ m}\).
- **Step 2 — Maximum & Unambiguous Range:**
  $$R_{\max} = \left[\frac{5\times 10^5 \times (10^4)^2 \times (0.1)^2 \times 2}{(4\pi)^3 \times 10^{-13}}\right]^{1/4} = 266.44\text{ km}$$
  $$R_{\text{unamb}} = \frac{3\times 10^8}{2\times 1000} = 150.0\text{ km}$$
- **Answer:** \(R_{\max} = 266.44\text{ km}\), \(R_{\text{unamb}} = 150.0\text{ km}\).

---

### Module 4 — ( 14 Hours)

Satellite Communication: Satellite frequency band- orbits & inclination-
Geostationary orbits-effects of solar eclipse-orbital height-Apogee and Perigee
calculation-Satellite subsystem-Altitude & orbit control-Tracking ,Telemetry &
command-Power System-Transponder-functions-up link/down link converters.
HPA-Antenna subsystem-Satellite link Analysis-Path losses-Link budget
calculation-C/N & G/T-up link down link modeling-Multiple access techniques-
TDMA-FDMA-CDMA-DA FDMA-DA TDMA-SPADE-Earth Station Block
Schematic.

#### 4.1 Orbits, Subsystems & Multiple Access
- **Frequency Bands:** L (1–2 GHz), S (2–4 GHz), **C** (6/4 GHz, low rain fade), **Ku** (14/12 GHz, compact dish), **Ka** (30/20 GHz, high BW).
- **Keplerian Mechanics:** Semi-major axis \(a = \left(\mu \left(\frac{T}{2\pi}\right)^2\right)^{1/3}\) where \(\mu = 3.986\times 10^{14}\text{ m}^3/\text{s}^2\); apogee \(r_a = a(1+e)\), perigee \(r_p = a(1-e)\). For a **geostationary orbit** (\(T_{\text{sid}} = 86{,}164\text{ s},\ e=0,\ i=0^\circ\)): \(h_{\text{GEO}} = 35{,}786\text{ km}\). **Solar eclipses** peak near equinoxes (~70 min max shadow), handled by onboard Li-ion/Ni-H\(_2\) batteries.
- **Satellite Subsystems:** AOCS (attitude/orbit control — reaction wheels, thrusters), TT&C (tracking, telemetry, command), Power (solar arrays + batteries), **Transponder** (LNA → frequency translator e.g. \(6\to 4\text{ GHz}\) → HPA/TWTA), and Antenna subsystem.
- **Multiple Access:** **FDMA** (frequency channels; SPADE = demand-assigned SCPC), **TDMA** (time slots; DA-TDMA assigns dynamically), **CDMA** (orthogonal spreading codes).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 195" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="arr705s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="360" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Satellite Link: Earth Station TX &#8594; Transponder &#8594; Earth Station RX</text>
  <!-- Earth TX -->
  <rect x="24" y="88" width="160" height="72" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="104" y="108" font-size="10.5" fill="#3b82f6" font-weight="700" text-anchor="middle">TX Earth Station</text>
  <text x="104" y="128" font-size="9.5" fill="currentColor" text-anchor="middle">Mod &#8594; Up-Conv &#8594; HPA</text>
  <text x="104" y="146" font-size="9" fill="#3b82f6" text-anchor="middle">EIRP = P<tspan dy="2" font-size="7">t</tspan> + G<tspan dy="2" font-size="7">t</tspan> &#8722; L<tspan dy="2" font-size="7">f</tspan></text>
  <!-- Satellite Transponder -->
  <rect x="268" y="34" width="184" height="62" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="360" y="54" font-size="10.5" fill="#f59e0b" font-weight="700" text-anchor="middle">GEO Transponder (35,786 km)</text>
  <text x="360" y="72" font-size="9.5" fill="currentColor" text-anchor="middle">LNA &#8594; LO Mixer (&#8722;2.225 GHz) &#8594; TWTA</text>
  <text x="360" y="86" font-size="8.5" fill="#f59e0b" text-anchor="middle">AOCS &#183; TT&amp;C &#183; Solar Power</text>
  <!-- Earth RX -->
  <rect x="536" y="88" width="160" height="72" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.8"/>
  <text x="616" y="108" font-size="10.5" fill="#10b981" font-weight="700" text-anchor="middle">RX Earth Station</text>
  <text x="616" y="128" font-size="9.5" fill="currentColor" text-anchor="middle">LNA &#8594; Down-Conv &#8594; Demod</text>
  <text x="616" y="146" font-size="9" fill="#10b981" text-anchor="middle">Figure of Merit: G/T</text>
  <!-- Uplink / Downlink arrows -->
  <line x1="184" y1="98" x2="266" y2="66" stroke="#ef4444" stroke-width="2" marker-end="url(#arr705s)"/>
  <text x="208" y="70" font-size="9.5" fill="#ef4444" font-weight="600" text-anchor="middle">Uplink 6 GHz</text>
  <line x1="452" y1="66" x2="534" y2="98" stroke="#10b981" stroke-width="2" marker-end="url(#arr705s)"/>
  <text x="514" y="70" font-size="9.5" fill="#10b981" font-weight="600" text-anchor="middle">Downlink 4 GHz</text>
  <text x="360" y="182" font-size="10" fill="currentColor" text-anchor="middle">C/N<tspan dy="2" font-size="7">0</tspan> = EIRP &#8722; FSPL + (G/T) &#8722; k  (dB-Hz) &nbsp;|&nbsp; Overall (C/N)<tspan dy="2" font-size="7">tot</tspan><tspan dy="-4" font-size="7">&#8722;1</tspan> = (C/N)<tspan dy="2" font-size="7">u</tspan><tspan dy="-4" font-size="7">&#8722;1</tspan> + (C/N)<tspan dy="2" font-size="7">d</tspan><tspan dy="-4" font-size="7">&#8722;1</tspan></text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3: Satellite C-band communication link architecture with earth station blocks and transponder frequency translation.</figcaption></figure>

#### Worked Problem 4.1 — Satellite Downlink Budget (\(C/N_0\) and \(C/N\))
**Problem:** A \(4\text{ GHz}\) GEO downlink over slant range \(d = 38{,}500\text{ km}\) has \(P_t = 20\text{ W}\), \(G_t = 30\text{ dBi}\), feeder loss \(1\text{ dB}\), RX antenna gain \(G_r = 42\text{ dBi}\), \(T_{\text{sys}} = 150\text{ K}\), and transponder bandwidth \(B = 36\text{ MHz}\). Compute EIRP, FSPL, \(G/T\), \(C/N_0\), and \(C/N\).

- **Step 1 — EIRP, FSPL & \(G/T\):**
  $$\text{EIRP} = 10\log_{10}(20) + 30 - 1 = 13.01 + 30 - 1 = 42.01\text{ dBW}$$
  $$\text{FSPL} = 20\log_{10}\!\left(\frac{4\pi\times 38{,}500\times 10^3\times 4\times 10^9}{3\times 10^8}\right) = 196.19\text{ dB}$$
  $$\frac{G}{T} = 42 - 10\log_{10}(150) = 42 - 21.76 = 20.24\text{ dB/K}$$
- **Step 2 — Carrier-to-Noise Ratios (\(k = -228.6\text{ dBW/K/Hz}\)):**
  $$\frac{C}{N_0} = 42.01 - 196.19 + 20.24 - (-228.6) = 94.66\text{ dB-Hz}$$
  $$\frac{C}{N} = 94.66 - 10\log_{10}(36\times 10^6) = 94.66 - 75.56 = 19.09\text{ dB}$$
- **Answer:** \(\text{EIRP}=42.01\text{ dBW},\ \text{FSPL}=196.19\text{ dB},\ G/T=20.24\text{ dB/K},\ C/N=19.09\text{ dB}\).

---

### Module 5 — ( 10 Hours)

Digital Communication: Digital Coding of Analog Waves: PCM, Differential
PCM, Delta Modulation, PAM, Adaptive Digital Coding.
Modulation Techniques- Basic principles of Binary and M-Ary modulation.
Basic Principles of Binary Amplitude Shift Keying-Binary Phase Shift Keying-
Binary Frequency Shift Keying-M-Ary Amplitude Shift Keying- M-Ary
Frequency Shift Keying- M-Ary Phase Shift Keying.

#### 5.1 Digital Coding of Analog Waveforms
- **PAM (Pulse Amplitude Modulation):** Natural/flat-top sampling carrying analog amplitude in discrete pulses.
- **PCM (Pulse Code Modulation):** Sample → Quantize (\(L = 2^n\) levels) → Encode (\(n\) bits). Bit rate \(R_b = n f_s\); uniform SQNR \(\approx 1.76 + 6.02\,n\text{ dB}\).
- **DPCM (Differential PCM):** Encodes prediction error \(e[k] = x[k] - \hat{x}[k]\), needing fewer bits per sample for correlated speech/video.
- **Delta Modulation (DM):** 1-bit DPCM using staircase step \(\Delta\); avoids **slope overload** when \(\Delta f_s \ge 2\pi f_m A_{\max}\); **Adaptive DM (ADM)** adjusts \(\Delta\) dynamically to reduce both slope overload and granular noise.

#### 5.2 Binary & M-ary Digital Modulation Techniques
- **ASK / M-ASK:** Varies carrier amplitude; simple, poor noise immunity.
- **FSK / M-FSK:** Shifts carrier frequency between orthogonal tones; constant envelope, wider bandwidth.
- **BPSK / M-PSK (QPSK, 8-PSK):** Shifts carrier phase by \(\frac{2\pi}{M}\); best power-bandwidth trade-off among constant-envelope schemes. \(R_s = \frac{R_b}{\log_2 M}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 700 200" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- BPSK -->
  <text x="160" y="20" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">BPSK Constellation (1 bit/sym)</text>
  <line x1="65" y1="102" x2="255" y2="102" stroke="currentColor" stroke-opacity="0.5"/>
  <line x1="160" y1="38" x2="160" y2="166" stroke="currentColor" stroke-opacity="0.5"/>
  <circle cx="98" cy="102" r="8" fill="#ef4444"/>
  <circle cx="222" cy="102" r="8" fill="#3b82f6"/>
  <text x="98" y="128" font-size="10.5" fill="#ef4444" font-weight="600" text-anchor="middle">0 (&#8722;&#8730;E<tspan dy="2" font-size="7">b</tspan>)</text>
  <text x="222" y="128" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">1 (+&#8730;E<tspan dy="2" font-size="7">b</tspan>)</text>
  <text x="160" y="185" font-size="10" fill="currentColor" text-anchor="middle">d<tspan dy="2" font-size="7">min</tspan> = 2&#8730;E<tspan dy="2" font-size="7">b</tspan> (&#916;&#966; = 180&#176;)</text>

  <!-- QPSK -->
  <text x="515" y="20" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">QPSK / 4-PSK Constellation (2 bits/sym)</text>
  <line x1="415" y1="102" x2="615" y2="102" stroke="currentColor" stroke-opacity="0.5"/>
  <line x1="515" y1="38" x2="515" y2="166" stroke="currentColor" stroke-opacity="0.5"/>
  <circle cx="515" cy="102" r="56" fill="none" stroke="currentColor" stroke-dasharray="3 3" stroke-opacity="0.35"/>
  <circle cx="555" cy="62" r="7.5" fill="#10b981"/>
  <circle cx="475" cy="62" r="7.5" fill="#3b82f6"/>
  <circle cx="475" cy="142" r="7.5" fill="#ef4444"/>
  <circle cx="555" cy="142" r="7.5" fill="#f59e0b"/>
  <text x="572" y="56" font-size="10" fill="#10b981" font-weight="700">11</text>
  <text x="458" y="56" font-size="10" fill="#3b82f6" font-weight="700" text-anchor="end">01</text>
  <text x="458" y="152" font-size="10" fill="#ef4444" font-weight="700" text-anchor="end">00</text>
  <text x="572" y="152" font-size="10" fill="#f59e0b" font-weight="700">10</text>
  <text x="515" y="185" font-size="10" fill="currentColor" text-anchor="middle">Gray Coded (half BW of BPSK at equal R<tspan dy="2" font-size="7">b</tspan>)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4: Signal-space constellation diagrams for BPSK (left) and Gray-coded QPSK / 4-PSK (right).</figcaption></figure>

#### Worked Problem 5.1 — PCM Bit Rate, SQNR & Delta Modulation Step Size
**Problem:** (a) A voice signal (\(f_m = 4\text{ kHz}\)) is sampled at Nyquist rate and encoded using \(256\) quantization levels. Find bit rate \(R_b\) and SQNR. (b) A \(3\text{ kHz},\ 1\text{ V}\) sine wave is encoded by DM at \(f_s = 64\text{ kHz}\). Find minimum step size \(\Delta_{\min}\) to avoid slope overload.

- **Part (a):** \(f_s = 8\text{ kHz}\), \(n = \log_2 256 = 8\text{ bits}\), \(R_b = 8 \times 8 = 64\text{ kbps}\), \(\text{SQNR} = 1.76 + 6.02(8) = 49.92\text{ dB}\).
- **Part (b):** \(\Delta_{\min} = \frac{2\pi f_m A}{f_s} = \frac{2\pi(3000)(1)}{64000} = 0.2945\text{ V}\).
- **Answer:** (a) \(R_b = 64\text{ kbps},\ \text{SQNR} = 49.92\text{ dB}\); (b) \(\Delta_{\min} = 0.2945\text{ V}\).

---

## Practice Problems

1. An AM transmitter radiates \(10\text{ kW}\) unmodulated carrier power. Find total radiated power at \(m_a = 0.8\). *(Ans: \(13.2\text{ kW}\))*
2. Explain why PAL swaps the phase of the \(V\ (R-Y)\) subcarrier on alternate lines. *(Ans: Opposite hue errors on consecutive lines average out in the human eye / delay line)*
3. If radar transmitter power \(P_t\) is increased by \(16\times\), by what factor does \(R_{\max}\) increase? *(Ans: \(16^{1/4} = 2\times\))*
4. A geostationary satellite has orbital period \(T = 86{,}164\text{ s}\). Calculate its altitude above Earth (\(R_e = 6{,}378\text{ km}\)). *(Ans: \(35{,}786.1\text{ km}\))*
5. Find the symbol rate of a \(128\text{ kbps}\) stream transmitted using 16-PSK. *(Ans: \(128/4 = 32\text{ kbaud}\))*

## Text Books

1. Electronic Communication Systems: Wayne Tomasi, Pearson Education, LPE
2. Radio Engineering: M.L.Gupta, Dhanpat Rai Publishing Co (P) Ltd;

## References

1. Electronic Communication Systems: George Kennedy, TMH
2. Monochrome and Colour Television: R.R Gulati, Wiley Eastern
3. Satellite Communications: K.N. Raja Rao, PHI
4. Satellite Communication: Manoj Mitra, Khanna Publishers
5. Radio Engineering :Mithal,Khanna Publishers
6. Digital Communications: V.K.Khanna S Chand Publishers.
7. Digital and Analog Communication System: K Sam Shanmugam

## Notes & Resources

- Compare bandwidth efficiency (\(\text{bps/Hz}\)) and \(E_b/N_0\) BER curves across BPSK, QPSK, and M-FSK.
