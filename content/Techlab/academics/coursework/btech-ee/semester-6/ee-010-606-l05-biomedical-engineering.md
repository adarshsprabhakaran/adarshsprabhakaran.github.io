---
title: "EE 010 606 L05 — Biomedical Engineering"
linkTitle: "Biomedical Engineering"
weight: 100
description: "MGU B.Tech EE (2010 Scheme) · Semester 6 · EE 010 606 L05 — Biomedical Engineering (4 credits)."
tags: ["B.Tech EE", "Semester 6", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 606 L05`
- **Semester:** Semester 6
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture+ 2 hours tutorial / Week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 60–61)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To introduce the student to the various sensing and measurement devices of electrical
origin.
- To provide the latest ideas on devices for the measurement of non-electrical parameters.
- To bring out the important and modern methods of imaging techniques.
- To provide latest knowledge of medical assistance / techniques and therapeutic
equipments

## Syllabus Overview

### Module 1 — (12 Hrs)

Cell and its structure – Action and resting potential - Propagation of action potential – Sodium
pump –Nerve cell – Synapse –Different systems of human body- Cardio pulmonary system –
Physiology of heart and lungs – Circulation and respiration – Man instrument system.Electrodes-
Different types-Transducers – Different types – piezo-electric, ultrasonic, resistive, capacitive,
inductive transducers
Safety instrumentation-Radiation safety instrumentation- Physiological effects due to 50 Hz
current passage- Microshock and macroshock-Electrical accidents in hospitals-Devices to protect
against electrical hazards-hospital architecture

### Module 2 — (12 Hrs)

Biopotential Recorders - Characteristics of recording system – Electrocardiography -Conducting
system of heart - ECG lead configuration - Analysis of ECG signals - Heart sounds -
Phonocardiography - Electroencephalography (EEG) - Placement of electrodes in EEG -
Analysis of EEG – Electromyography - Electroretinography and Electrooculography

### Module 3 — (12 Hrs)

Physiological Assist Devices- Pacemakers-Different modes of opreation- Pacemaker batteries-
Artificial heart valves- Defibrillators –Different types- Heart Lung machine - Oxygenerators-
Blood pumps- Kidney machine-Dialysis-Haemodialysis- Peritonial dialysis Blood pressure
measurement (invasive and noninvasive)

### Module 4 — (12 Hrs)

Operation Theatre Equipment- Surgical Diathermy- Short wave diathermy-Microwave
diathermy- Ultrasonic diathermy-Therapeutic effects of heat-Range and area of irritation of
different diathermy techniques-Ventilators- Anesthesia machine- Blood flow meter-Pulmonary
function analysers-Lung volumes and capacities- Gas analyser- Oxymeters-Elements of intensive
care monitoring

### Module 5 — (12 Hrs)

Advances in Biomedical Instrumentation-X-ray tube-X-ray machine - Radio graphic and
fluoroscopic techniques – Computer tomography – Block diagram of CT machine- Applications
of CT- Ultrasonic imaging-Modes of display-US imaging instrumentation-Applications of US-
Magnetic Reasonance Imaging- MRI instrumentation- Thermography-Block diagram of the
thermographic equipment- Medical applications of thermography-LASER in Medicine–LASER
instrumentation-Photo thermal and photochemical applications of LASERS

## Text Books

1. Dr. M. Arumugam ,Biomedical Instrumentation, Anuradha Publishers
2. Prof. S.K.Venkata Ram, Biomedical Electronics and Instrumentation ,Galgotia
Publishers

## References

1. Carr and Brown, Introduction to Biomedical Equipment Technology ,Prentice Hall
2. John G. Webster, Medical Instrumentation Application and Design, John Wiley &
Sons Pvt. Ltd
3. Leslie Cromwell, Fred J. Weibell, Erich A. Pfeiffer,Biomedical Instrumentation and
Measurements ,Pearson Education
4. Richard Aston ,Principles of Biomedical Instrumentation and Measurement ,
Maxwell Macmillan International Edition
5. R. S. Khandpur ,Handbook of Biomedical Instrumentation, TMH
6. Tompkins ,Biomedical Digital Signal Processing, PHI Learning Pvt. Ltd

---

## Comprehensive Lecture Notes

> **Roadmap:** Biomedical Engineering bridges electrical engineering and clinical medicine. Module 1 covers cellular electrophysiology, cardiopulmonary anatomy, sensors/electrodes, and hospital electrical safety. Module 2 focuses on biopotential amplifiers and recorders (ECG, EEG, EMG, PCG, ERG, EOG). Module 3 studies life-sustaining assist devices (pacemakers, defibrillators, heart–lung & dialysis machines, BP). Module 4 details OT & ICU equipment (diathermy, ventilators, blood flow, spirometry, oximetry). Module 5 explores diagnostic imaging and lasers (X-ray, CT, Ultrasound, MRI, thermography, medical lasers).

---

### Module 1 — Cell Electrophysiology, Transducers & Electrical Safety

#### 1.1 Cell Structure, Resting Potential & Action Potential
A living cell membrane is a semi-permeable phospholipid bilayer separating intracellular fluid (high \(\text{K}^+\), low \(\text{Na}^+\)) from extracellular fluid (high \(\text{Na}^+\), high \(\text{Cl}^-\), low \(\text{K}^+\)).
- **Sodium–Potassium Pump (`Na+/K+-ATPase`):** Active transport pump hydrolyzing ATP to expel **3 \(\text{Na}^+\) ions out** and pull **2 \(\text{K}^+\) ions in**, maintaining concentration gradients.
- **Resting Membrane Potential (RMP):** Around **\(-70\text{ mV}\) to \(-90\text{ mV}\)** (inside negative), modeled by the **Nernst equation** (single ion) and **Goldman–Hodgkin–Katz (GHK)** equation (multiple ions):
  $$E_{\text{ion}} = \frac{RT}{zF}\ln\frac{[\text{ion}]_o}{[\text{ion}]_i} = \frac{61.5}{z}\log_{10}\frac{[\text{ion}]_o}{[\text{ion}]_i} \text{ mV} \quad (\text{at } 37^\circ\text{C})$$
  $$V_m = \frac{RT}{F}\ln\frac{P_K[K^+]_o + P_{Na}[Na^+]_o + P_{Cl}[Cl^-]_i}{P_K[K^+]_i + P_{Na}[Na^+]_i + P_{Cl}[Cl^-]_o}$$
- **Action Potential (AP) — All-or-None Response:** When a stimulus depolarizes the membrane past **threshold (~−55 mV)**:
  1. **Depolarization:** Voltage-gated \(\text{Na}^+\) channels snap open → massive \(\text{Na}^+\) influx shoots membrane to **+30 mV** (overshoot).
  2. **Repolarization:** \(\text{Na}^+\) channels inactivate; delayed \(\text{K}^+\) channels open → \(\text{K}^+\) efflux restores negativity.
  3. **Hyperpolarization (Undershoot):** Slow \(\text{K}^+\) closure dips briefly below RMP.
  4. **Refractory Periods:** *Absolute* (no second AP possible regardless of stimulus) and *Relative* (stronger-than-normal stimulus required).
- **Propagation, Nerve Cell & Synapse:** Local eddy currents trigger adjacent membrane patches. In **myelinated axons**, APs jump node-to-node (**saltatory conduction**, up to 120 m/s!). At a **synapse**, AP arrival opens \(\text{Ca}^{2+}\) channels, releasing neurotransmitters across the synaptic cleft to excite/inhibit the next neuron.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 260" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Axes -->
  <line x1="75" y1="215" x2="645" y2="215" stroke="currentColor" stroke-width="1.8"/>
  <line x1="75" y1="215" x2="75" y2="22" stroke="currentColor" stroke-width="1.8"/>
  <polygon points="645,211 657,215 645,219" fill="currentColor"/>
  <polygon points="71,22 75,11 79,22" fill="currentColor"/>
  <text x="640" y="238" text-anchor="end" fill="currentColor" font-size="12" font-weight="600">Time (ms)</text>
  <text x="20" y="120" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600" transform="rotate(-90 20 120)">Membrane Potential (mV)</text>
  <!-- Horizontal Voltage Lines -->
  <g stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4 4" stroke-width="1">
    <line x1="75" y1="50" x2="625" y2="50"/>
    <line x1="75" y1="90" x2="625" y2="90"/>
    <line x1="75" y1="148" x2="625" y2="148"/>
    <line x1="75" y1="172" x2="625" y2="172"/>
  </g>
  <g fill="currentColor" font-size="10.5" text-anchor="end">
    <text x="68" y="54">+30</text>
    <text x="68" y="94">0</text>
    <text x="68" y="152">−55</text>
    <text x="68" y="176">−70</text>
  </g>
  <text x="625" y="143" text-anchor="end" fill="#f59e0b" font-size="10" font-weight="700">Threshold (−55 mV)</text>
  <!-- Refractory bands -->
  <rect x="195" y="28" width="135" height="187" fill="#ef4444" fill-opacity="0.06"/>
  <rect x="330" y="28" width="115" height="187" fill="#8b5cf6" fill-opacity="0.06"/>
  <text x="262" y="206" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="700">Absolute Refractory</text>
  <text x="388" y="206" text-anchor="middle" fill="#8b5cf6" font-size="9.5" font-weight="700">Relative Ref.</text>
  <!-- Action Potential Curve -->
  <path d="M 75 172 L 165 172 Q 190 172 200 148 Q 222 105 245 48 Q 256 36 268 55 Q 305 135 342 184 Q 368 196 420 175 L 620 172" fill="none" stroke="#3b82f6" stroke-width="3.2"/>
  <!-- Labels -->
  <text x="120" y="164" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">Resting (RMP)</text>
  <text x="200" y="102" text-anchor="end" fill="#10b981" font-size="10.5" font-weight="700">Depolarization</text>
  <text x="200" y="115" text-anchor="end" fill="#10b981" font-size="9.5">(Na⁺ influx)</text>
  <text x="256" y="29" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700">Peak (+30 mV)</text>
  <text x="322" y="102" fill="#3b82f6" font-size="10.5" font-weight="700">Repolarization</text>
  <text x="322" y="115" fill="#3b82f6" font-size="9.5">(K⁺ efflux)</text>
  <text x="368" y="191" text-anchor="middle" fill="#8b5cf6" font-size="9.5" font-weight="600">Hyperpolarization</text>
  <text x="530" y="163" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.8">Na⁺/K⁺ pump restores ions</text>
  <!-- Failed subthreshold stimulus -->
  <path d="M 115 172 Q 130 158 145 172" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3 2"/>
  <text x="130" y="152" text-anchor="middle" fill="#f59e0b" font-size="8.8">Sub-threshold</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Typical neuron action potential waveform showing Na⁺ influx (depolarization), K⁺ efflux (repolarization), hyperpolarization, and absolute/relative refractory periods.</figcaption>
</figure>

#### 1.2 Cardiopulmonary System & Man–Instrument System
- **Heart & Circulation:** Dual four-chamber pump — right heart pumps deoxygenated blood through lungs (**pulmonary circuit**); left heart pumps oxygenated blood through body (**systemic circuit**). Typical cardiac output \(\approx 5\text{ L/min}\).
- **Lungs & Respiration:** Gas exchange (\(\text{O}_2\) in, \(\text{CO}_2\) out) occurs by diffusion across the thin alveolar–capillary membrane.
- **Man–Instrument System Blocks:** Subject → Stimulus → Transducer/Electrode → Signal Conditioning (Amp/Filter/Isolation) → Display/Recorder → Data Storage/Transmission + Feedback Control.

#### 1.3 Biomedical Electrodes & Transducers
- **Electrodes** (convert ionic current in tissue → electronic current in wire):
  - *Surface:* **Ag/AgCl** (non-polarizable, low half-cell offset potential, industry gold standard for ECG/EEG/EMG), suction cup, floating/gel.
  - *Needle / Microelectrodes:* Fine tungsten/platinum or glass micropipettes for single-cell intracellular recording and EMG.
- **Transducers** (non-electrical physiological variables → electrical signal):
  - *Resistive:* Strain gauges (bonded/unbonded/semiconductor) for BP/respiration; thermistors/RTDs for temperature.
  - *Capacitive:* Parallel-plate/diaphragm for arterial BP and condenser microphones (PCG).
  - *Inductive:* LVDT for tiny displacements, pulse/force, chest expansion.
  - *Piezoelectric:* Quartz/PZT crystals generate charge \(q = d \cdot F\) under dynamic pressure (Korotkoff sounds, heart sounds, ultrasound probes).
  - *Ultrasonic:* Transit-time and Doppler-shift transducers for blood flow and fetal heart rate.

#### 1.4 Hospital Electrical Safety (50 Hz Effects, Microshock & Macroshock)
Human body resistance drops sharply across wet skin (from \(100\text{ k}\Omega\) dry down to ~\(500\text{–}1000\,\Omega\) internally). Ventricular fibrillation is the #1 lethal mechanism at **50/60 Hz**!

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="24" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">Physiological Effects of 50 Hz AC Current (Log Scale — Macroshock vs. Microshock)</text>
  <!-- Horizontal color bar segments -->
  <rect x="45" y="75" width="110" height="44" rx="4" fill="#10b981" fill-opacity="0.28" stroke="#10b981" stroke-width="1.6"/>
  <rect x="155" y="75" width="110" height="44" fill="#3b82f6" fill-opacity="0.24" stroke="#3b82f6" stroke-width="1.6"/>
  <rect x="265" y="75" width="115" height="44" fill="#f59e0b" fill-opacity="0.28" stroke="#f59e0b" stroke-width="1.6"/>
  <rect x="380" y="75" width="135" height="44" fill="#ef4444" fill-opacity="0.32" stroke="#ef4444" stroke-width="1.8"/>
  <rect x="515" y="75" width="120" height="44" rx="4" fill="#8b5cf6" fill-opacity="0.32" stroke="#8b5cf6" stroke-width="1.8"/>
  <!-- Threshold labels -->
  <g font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">
    <text x="45" y="64">10 µA</text>
    <text x="155" y="64">100 µA</text>
    <text x="265" y="64">1 mA</text>
    <text x="380" y="64">10–20 mA</text>
    <text x="515" y="64">100 mA</text>
    <text x="635" y="64">&gt;1–6 A</text>
  </g>
  <!-- Effect text inside bars -->
  <g font-size="9.8" font-weight="700" text-anchor="middle">
    <text x="100" y="95" fill="#10b981">Safe Limit</text>
    <text x="100" y="109" fill="currentColor" font-weight="500">(BF/CF Patient)</text>
    <text x="210" y="95" fill="#ef4444">MICROSHOCK</text>
    <text x="210" y="109" fill="currentColor" font-weight="500">VF via Catheter!</text>
    <text x="322" y="95" fill="#f59e0b">Perception</text>
    <text x="322" y="109" fill="currentColor" font-weight="500">to Pain (Skin)</text>
    <text x="448" y="95" fill="#ef4444">Let-Go Limit</text>
    <text x="448" y="109" fill="currentColor" font-weight="500">Muscle Freeze</text>
    <text x="575" y="95" fill="#8b5cf6">MACROSHOCK</text>
    <text x="575" y="109" fill="currentColor" font-weight="500">VF / Cardiac Burn</text>
  </g>
  <!-- Bracket annotations -->
  <line x1="155" y1="136" x2="265" y2="136" stroke="#ef4444" stroke-width="2"/>
  <text x="210" y="153" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">Direct cardiac lead (ICU)</text>
  <line x1="380" y1="136" x2="635" y2="136" stroke="#8b5cf6" stroke-width="2"/>
  <text x="508" y="153" text-anchor="middle" fill="#8b5cf6" font-size="10" font-weight="700">Intact skin surface contact</text>
  <!-- Protection boxes -->
  <rect x="45" y="170" width="590" height="36" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.2"/>
  <text x="340" y="192" text-anchor="middle" fill="currentColor" font-size="10.8" font-weight="600">Hospital Protection:  Isolated Power (LIM)  •  GFCI / RCCB  •  Equipotential Grounding  •  Opto-Isolated Amplifiers  •  IEC 60601 CF Rating (&lt;10 µA)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.2: 50 Hz AC current risk thresholds highlighting why patients with invasive catheters (microshock at ≥100 µA) require 1000× stricter protection than intact skin (macroshock at ≥100 mA).</figcaption>
</figure>

- **Radiation Safety Instrumentation:** Dosimeters (TLD badges, film badges), Geiger–Müller counters, ionization chambers; ALARA principle (**Time, Distance, Shielding** — lead aprons/walls).

#### Worked Problems — Module I

**Problem 1.1 (Nernst Equilibrium & GHK Resting Potential):**
At body temperature (\(T = 37^\circ\text{C} = 310.15\text{ K}\)), given \([K^+]_o = 4\text{ mM}, [K^+]_i = 140\text{ mM}\), \([Na^+]_o = 145\text{ mM}, [Na^+]_i = 12\text{ mM}\), \([Cl^-]_o = 110\text{ mM}, [Cl^-]_i = 4\text{ mM}\), and relative permeabilities \(P_K : P_{Na} : P_{Cl} = 1 : 0.04 : 0.45\), find (a) \(E_K, E_{Na}, E_{Cl}\), and (b) GHK resting membrane potential \(V_m\).

*Solution:*
- \(RT/F = (8.314 \times 310.15) / 96485 = 0.02673\text{ V} = 26.73\text{ mV}\).
- \(E_K = 26.73 \ln(4/140) = \mathbf{-95.02\text{ mV}}\); \(E_{Na} = 26.73 \ln(145/12) = \mathbf{+66.59\text{ mV}}\); \(E_{Cl} = -26.73 \ln(110/4) = \mathbf{-88.57\text{ mV}}\).
- \(V_m = 26.73 \ln\!\left(\dfrac{1(4) + 0.04(145) + 0.45(4)}{1(140) + 0.04(12) + 0.45(110)}\right) = 26.73 \ln\!\left(\dfrac{11.6}{189.98}\right) = \mathbf{-74.72\text{ mV}}\).

**Problem 1.2 (Microshock Voltage Threshold):**
If a patient's internal cardiac catheter path has resistance \(R = 500\,\Omega\), what is the maximum fault voltage allowed across the heart before hitting the \(100\,\mu\text{A}\) microshock ventricular fibrillation threshold?
- **Solution:** \(V_{\max} = I \cdot R = (100 \times 10^{-6}) \times 500 = 0.050\text{ V} = \mathbf{50.0\text{ mV}}\)! *(This is why equipotential grounding buses in ICUs are mandatory.)*

---

### Module 2 — Biopotential Recorders & Instrumentation Amplifier

#### 2.1 Electrocardiography (ECG), Heart Conduction & Leads
Electrical depolarization sweeps: **SA Node** (natural pacemaker, 60–100 bpm) → Atria → **AV Node** (0.1 s delay) → **Bundle of His** → **Left/Right Bundle Branches** → **Purkinje Fibres** → Ventricular myocardium.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 260" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- LEFT: ECG PQRST Grid & Waveform -->
  <g transform="translate(20,18)">
    <text x="200" y="14" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">Normal ECG Waveform (PQRST Complex)</text>
    <!-- ECG Grid -->
    <g stroke="#ef4444" stroke-opacity="0.14" stroke-width="0.9">
      <line x1="30" y1="40" x2="395" y2="40"/><line x1="30" y1="65" x2="395" y2="65"/>
      <line x1="30" y1="90" x2="395" y2="90"/><line x1="30" y1="115" x2="395" y2="115"/>
      <line x1="30" y1="140" x2="395" y2="140"/><line x1="30" y1="165" x2="395" y2="165"/>
      <line x1="30" y1="190" x2="395" y2="190"/>
      <line x1="30" y1="40" x2="30" y2="190"/><line x1="75" y1="40" x2="75" y2="190"/>
      <line x1="120" y1="40" x2="120" y2="190"/><line x1="165" y1="40" x2="165" y2="190"/>
      <line x1="210" y1="40" x2="210" y2="190"/><line x1="255" y1="40" x2="255" y2="190"/>
      <line x1="300" y1="40" x2="300" y2="190"/><line x1="345" y1="40" x2="345" y2="190"/>
      <line x1="395" y1="40" x2="395" y2="190"/>
    </g>
    <!-- ECG trace -->
    <path d="M 35 140 L 82 140 Q 98 118 116 140 L 146 140 L 156 156 L 172 48 L 188 168 L 198 140 L 252 140 Q 282 102 315 140 L 390 140" fill="none" stroke="#ef4444" stroke-width="3" stroke-linejoin="round"/>
    <!-- Wave labels -->
    <g font-size="11.5" font-weight="700" text-anchor="middle">
      <text x="99" y="114" fill="#3b82f6">P</text>
      <text x="154" y="174" fill="#3b82f6">Q</text>
      <text x="172" y="39" fill="#ef4444">R (≈1 mV)</text>
      <text x="192" y="182" fill="#3b82f6">S</text>
      <text x="283" y="102" fill="#10b981">T</text>
    </g>
    <!-- Intervals -->
    <line x1="82" y1="205" x2="156" y2="205" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="119" y="220" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">PR (0.12–0.20 s)</text>
    <line x1="156" y1="205" x2="198" y2="205" stroke="#ef4444" stroke-width="1.8"/>
    <text x="177" y="232" text-anchor="middle" fill="#ef4444" font-size="9" font-weight="700">QRS (0.08 s)</text>
    <line x1="198" y1="205" x2="315" y2="205" stroke="#10b981" stroke-width="1.8"/>
    <text x="256" y="220" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">ST–T (Repolarization)</text>
  </g>
  <line x1="432" y1="20" x2="432" y2="242" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="4 4"/>
  <!-- RIGHT: Einthoven's Triangle -->
  <g transform="translate(450,24)">
    <text x="108" y="8" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">Einthoven's Triangle</text>
    <!-- Triangle -->
    <polygon points="28,55 188,55 108,195" fill="#3b82f6" fill-opacity="0.06" stroke="currentColor" stroke-width="2"/>
    <circle cx="28" cy="55" r="14" fill="#ef4444" fill-opacity="0.2" stroke="#ef4444" stroke-width="1.8"/>
    <text x="28" y="59" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">RA</text>
    <circle cx="188" cy="55" r="14" fill="#10b981" fill-opacity="0.2" stroke="#10b981" stroke-width="1.8"/>
    <text x="188" y="59" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">LA</text>
    <circle cx="108" cy="195" r="14" fill="#3b82f6" fill-opacity="0.2" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="108" y="199" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">LL</text>
    <text x="108" y="45" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">Lead I (LA − RA)</text>
    <text x="48" y="138" text-anchor="end" fill="#8b5cf6" font-size="10" font-weight="700">Lead II</text>
    <text x="168" y="138" text-anchor="start" fill="#10b981" font-size="10" font-weight="700">Lead III</text>
    <text x="108" y="226" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">V_II = V_I + V_III</text>
  </g>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Standard ECG PQRST waveform (left) and Einthoven's bipolar limb lead triangle (right). Standard 12-lead ECG adds 3 augmented leads (aVR, aVL, aVF) and 6 precordial chest leads (V1–V6).</figcaption>
</figure>

**3-Op-Amp Biomedical Instrumentation Amplifier:**
Biopotentials are tiny (ECG ~1 mV, EEG ~50 µV) buried inside volts of 50 Hz common-mode hum. A 3-op-amp In-Amp gives ultra-high input impedance, high CMRR (>100 dB), and single-resistor gain control \(R_G\):
$$A_d = \left(1 + \frac{2R_1}{R_G}\right)\frac{R_3}{R_2}, \qquad \text{CMRR (dB)} = 20\log_{10}\!\left(\frac{A_d}{A_{cm}}\right)$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 245" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Input Op-Amp A1 -->
  <polygon points="105,36 105,98 168,67" fill="#3b82f6" fill-opacity="0.12" stroke="#3b82f6" stroke-width="2"/>
  <text x="122" y="71" fill="#3b82f6" font-size="11.5" font-weight="700">A₁</text>
  <line x1="35" y1="53" x2="105" y2="53" stroke="currentColor" stroke-width="1.8"/>
  <text x="30" y="57" text-anchor="end" fill="#ef4444" font-size="11" font-weight="700">V₁</text>
  <!-- Input Op-Amp A2 -->
  <polygon points="105,142 105,204 168,173" fill="#3b82f6" fill-opacity="0.12" stroke="#3b82f6" stroke-width="2"/>
  <text x="122" y="177" fill="#3b82f6" font-size="11.5" font-weight="700">A₂</text>
  <line x1="35" y1="187" x2="105" y2="187" stroke="currentColor" stroke-width="1.8"/>
  <text x="30" y="191" text-anchor="end" fill="#ef4444" font-size="11" font-weight="700">V₂</text>
  <!-- Feedback network R1 - RG - R1 -->
  <path d="M 105 82 L 82 82 L 82 100" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <path d="M 105 158 L 82 158 L 82 140" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <rect x="74" y="100" width="16" height="40" fill="#f59e0b" fill-opacity="0.2" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="66" y="124" text-anchor="end" fill="#f59e0b" font-size="11" font-weight="700">R_G</text>
  <!-- R1 top -->
  <path d="M 82 95 L 188 95 L 188 67" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="125" y="88" width="38" height="14" fill="currentColor" fill-opacity="0.06" stroke="#10b981" stroke-width="1.6"/>
  <text x="144" y="114" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">R₁</text>
  <!-- R1 bottom -->
  <path d="M 82 145 L 188 145 L 188 173" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="125" y="138" width="38" height="14" fill="currentColor" fill-opacity="0.06" stroke="#10b981" stroke-width="1.6"/>
  <text x="144" y="134" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">R₁</text>
  <!-- Stage 2 Differential Amplifier A3 -->
  <line x1="168" y1="67" x2="255" y2="67" stroke="currentColor" stroke-width="1.8"/>
  <rect x="255" y="60" width="42" height="14" fill="none" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="276" y="54" text-anchor="middle" fill="#8b5cf6" font-size="10" font-weight="700">R₂</text>
  <path d="M 297 67 L 365 67 L 365 103 L 405 103" fill="none" stroke="currentColor" stroke-width="1.8"/>

  <line x1="168" y1="173" x2="255" y2="173" stroke="currentColor" stroke-width="1.8"/>
  <rect x="255" y="166" width="42" height="14" fill="none" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="276" y="196" text-anchor="middle" fill="#8b5cf6" font-size="10" font-weight="700">R₂</text>
  <path d="M 297 173 L 365 173 L 365 137 L 405 137" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <!-- R3 feedback top -->
  <path d="M 380 103 L 380 44 L 495 44 L 495 120" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <rect x="415" y="37" width="44" height="14" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <text x="437" y="30" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">R₃</text>
  <!-- R3 to GND bottom -->
  <line x1="380" y1="137" x2="380" y2="172" stroke="currentColor" stroke-width="1.6"/>
  <rect x="372" y="172" width="16" height="34" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <text x="396" y="193" fill="#10b981" font-size="10" font-weight="700">R₃</text>
  <line x1="368" y1="215" x2="392" y2="215" stroke="currentColor" stroke-width="1.8"/>
  <line x1="380" y1="206" x2="380" y2="215" stroke="currentColor" stroke-width="1.6"/>
  <!-- Op-Amp A3 -->
  <polygon points="405,84 405,156 476,120" fill="#8b5cf6" fill-opacity="0.14" stroke="#8b5cf6" stroke-width="2.2"/>
  <text x="424" y="124" fill="#8b5cf6" font-size="12" font-weight="700">A₃</text>
  <!-- Output -->
  <line x1="476" y1="120" x2="565" y2="120" stroke="#ef4444" stroke-width="2.4"/>
  <polygon points="565,116 576,120 565,124" fill="#ef4444"/>
  <text x="582" y="124" fill="#ef4444" font-size="11.5" font-weight="700">V_out</text>
  <text x="580" y="144" fill="currentColor" font-size="9.5" opacity="0.8">= A_d(V₂ − V₁)</text>
  <text x="340" y="236" text-anchor="middle" fill="currentColor" font-size="10.8" opacity="0.85">A_d = (1 + 2R₁/R_G) · (R₃/R₂)   |   High Z_in, Single-Resistor Gain, CMRR &gt; 100 dB</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.2: Three-op-amp instrumentation amplifier used as the front-end for ECG/EEG/EMG biopotential recorders (typically followed by 50 Hz notch filter, bandpass filter, and opto-isolation).</figcaption>
</figure>

#### 2.2 Other Biopotential & Sound Recorders
| Modality | Source Signal | Amplitude & Bandwidth | Electrodes / Key Features |
|---|---|---|---|
| **PCG (Phonocardiogram)** | Heart valve sounds (`S1–S4`) | Acoustic, 20–2000 Hz | Piezoelectric/condenser mic; detects murmurs |
| **EEG** | Brain cortex activity | 10–100 µV, 0.5–100 Hz | **10–20 International System** (21 electrodes); bands: \(\delta\)(0.5–4), \(\theta\)(4–8), \(\alpha\)(8–13), \(\beta\)(13–30 Hz) |
| **EMG** | Skeletal muscle contraction | 0.1–5 mV, 20–500 Hz | Surface or concentric needle electrodes |
| **ERG / EOG** | Retina / corneo-retinal dipole | 50 µV–1 mV, DC–50 Hz | Eye-movement tracking (EOG) & retinal flash response (ERG) |

#### Worked Problems — Module II

**Problem 2.1 (Instrumentation Amplifier & CMRR):**
A 3-op-amp ECG amplifier has \(R_1 = 100\,\text{k}\Omega\), \(R_G = 2\,\text{k}\Omega\), \(R_2 = R_3 = 10\,\text{k}\Omega\), and \(\text{CMRR} = 100\text{ dB}\). If the input consists of a \(1.0\text{ mV}\) ECG signal plus \(1.0\text{ V}\) of 50 Hz common-mode hum, find output signal, output noise, and output SNR (dB).
- **Solution:** \(A_d = \left(1 + \frac{200}{2}\right)(1) = \mathbf{101}\). \(\text{CMRR} = 10^{100/20} = 10^5 \implies A_{cm} = 101 / 10^5 = 0.00101\).
  \(V_{\text{out,sig}} = 101 \times 1.0\text{ mV} = \mathbf{101.0\text{ mV}}\); \(V_{\text{out,noise}} = 0.00101 \times 1.0\text{ V} = \mathbf{1.01\text{ mV}}\).
  \(\text{SNR} = 20\log_{10}(101/1.01) = \mathbf{40.0\text{ dB}}\).

**Problem 2.2 (Heart Rate from ECG):**
At standard chart speed \(25\text{ mm/s}\), the R–R interval measures \(20\text{ mm}\) (4 large boxes). Find the heart rate.
- **Solution:** \(T_{RR} = 20 / 25 = 0.80\text{ s} \implies \text{HR} = 60 / 0.80 = \mathbf{75\text{ bpm}}\).

---

### Module 3 — Physiological Assist Devices

- **Cardiac Pacemakers:** Delivers timed electrical pulses (~5 V, 0.5–1 ms) to stimulate myocardium. Modes use the 3-letter **NBG code** (e.g., **VOO** fixed-rate asynchronous, **VVI** ventricular demand-inhibited, **DDD** dual-chamber universal). Batteries: modern **Lithium-Iodide (\(\text{Li-I}_2\))** cells last **8–15 years** (high energy density, gradual end-of-life voltage droop).
- **Artificial Heart Valves:** Mechanical (tilting disc, bileaflet — durable, needs lifelong anticoagulants) vs. bioprosthetic (porcine/bovine tissue — no anticoagulants, 10–15 yr life).
- **Defibrillators:** Delivers high-energy shock (up to 360 J monophasic / 200 J biphasic) to depolarize all heart cells simultaneously and halt ventricular fibrillation. Types: AC, **DC Capacitor-Discharge (Lown waveform)**, **Biphasic**, **R-wave synchronized (cardioverter)**, and **AED/ICD**.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="22" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">DC Defibrillator (Lown Capacitor-Discharge Circuit)</text>
  <!-- AC source -> Step-up transformer -> Diode -> Resistor -> Switch -> Cap -> Inductor -> Paddles -->
  <rect x="28" y="88" width="66" height="58" rx="6" fill="#3b82f6" fill-opacity="0.14" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="61" y="114" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">Variable</text>
  <text x="61" y="128" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">HV Xfmr</text>
  <line x1="94" y1="100" x2="128" y2="100" stroke="currentColor" stroke-width="1.8"/>
  <!-- Diode -->
  <polygon points="128,89 128,111 148,100" fill="#ef4444"/>
  <line x1="148" y1="89" x2="148" y2="111" stroke="#ef4444" stroke-width="2.2"/>
  <line x1="148" y1="100" x2="180" y2="100" stroke="currentColor" stroke-width="1.8"/>
  <!-- Current-limiting resistor R_c -->
  <rect x="180" y="92" width="44" height="16" fill="none" stroke="#f59e0b" stroke-width="2"/>
  <text x="202" y="84" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700">R_ch</text>
  <line x1="224" y1="100" x2="275" y2="100" stroke="currentColor" stroke-width="1.8"/>
  <!-- Switch (Charge / Discharge) -->
  <circle cx="275" cy="100" r="4" fill="currentColor"/>
  <line x1="315" y1="100" x2="278" y2="76" stroke="#10b981" stroke-width="2.4"/>
  <circle cx="315" cy="100" r="4" fill="currentColor"/>
  <circle cx="362" cy="100" r="4" fill="currentColor"/>
  <text x="318" y="65" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">Charge / Discharge Relay</text>
  <!-- Storage Capacitor C -->
  <line x1="315" y1="100" x2="315" y2="132" stroke="currentColor" stroke-width="1.8"/>
  <line x1="296" y1="132" x2="334" y2="132" stroke="#3b82f6" stroke-width="3.2"/>
  <line x1="296" y1="144" x2="334" y2="144" stroke="#3b82f6" stroke-width="3.2"/>
  <line x1="315" y1="144" x2="315" y2="180" stroke="currentColor" stroke-width="1.8"/>
  <text x="285" y="142" text-anchor="end" fill="#3b82f6" font-size="10.5" font-weight="700">C (32 µF)</text>
  <!-- Bottom return line -->
  <line x1="94" y1="180" x2="555" y2="180" stroke="currentColor" stroke-width="1.8"/>
  <line x1="94" y1="136" x2="94" y2="180" stroke="currentColor" stroke-width="1.8"/>
  <!-- Wave-shaping Inductor L -->
  <line x1="362" y1="100" x2="395" y2="100" stroke="currentColor" stroke-width="1.8"/>
  <path d="M 395 100 Q 405 78 415 100 Q 425 78 435 100 Q 445 78 455 100 Q 465 78 475 100" fill="none" stroke="#8b5cf6" stroke-width="2.4"/>
  <text x="435" y="76" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700">L (100 mH)</text>
  <line x1="475" y1="100" x2="555" y2="100" stroke="currentColor" stroke-width="1.8"/>
  <!-- Thorax Load / Paddles -->
  <rect x="528" y="114" width="54" height="52" rx="8" fill="#ef4444" fill-opacity="0.16" stroke="#ef4444" stroke-width="2"/>
  <text x="555" y="137" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700">Patient</text>
  <text x="555" y="151" text-anchor="middle" fill="#ef4444" font-size="10">(≈50 Ω)</text>
  <line x1="555" y1="100" x2="555" y2="114" stroke="currentColor" stroke-width="1.8"/>
  <line x1="555" y1="166" x2="555" y2="180" stroke="currentColor" stroke-width="1.8"/>
  <!-- Info -->
  <text x="340" y="210" text-anchor="middle" fill="currentColor" font-size="10.8" opacity="0.85">Stored Energy: W = ½ C V² (up to 400 J)  |  Inductor L prevents overly sharp destructive peak &amp; shapes 5 ms pulse.</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: DC capacitor-discharge (Lown) defibrillator circuit. Charging uses ~5 kV DC through R_ch; discharge routes stored energy through wave-shaping inductor L and chest paddles.</figcaption>
</figure>

- **Heart–Lung Machine (Cardiopulmonary Bypass):** Temporarily replaces heart & lungs during open-heart surgery. Uses **blood pumps** (roller peristaltic or centrifugal) and **oxygenators** (bubble, disc/screen, or modern hollow-fibre **membrane oxygenators**).
- **Kidney Machine (Dialysis):** Removes urea/toxins when kidneys fail. **Haemodialysis** pumps blood outside the body across a semi-permeable membrane bathed in dialysate; **Peritoneal dialysis** uses the patient's own abdominal peritoneal membrane.
- **Blood Pressure Measurement:**
  - *Indirect (Non-invasive):* **Auscultatory (sphygmomanometer + Korotkoff sounds)** and **oscillometric** automated cuffs.
  - *Direct (Invasive):* Catheter inserted into artery coupled to a saline-filled strain-gauge transducer (continuous waveform!).
  - *Mean Arterial Pressure:* \(\text{MAP} = \text{DBP} + \frac{1}{3}(\text{SBP} - \text{DBP})\).

#### Worked Problems — Module III

**Problem 3.1 (DC Defibrillator Energy & Charge Time):**
A defibrillator charges a \(32\,\mu\text{F}\) capacitor to \(5000\text{ V}\) through \(R_{\text{ch}} = 50\,\text{k}\Omega\). If internal inductor resistance is \(10\,\Omega\) and patient thorax resistance is \(50\,\Omega\), find (a) stored energy, (b) charging time constant & 99% charge time (\(5\tau\)), (c) energy delivered to the patient, and (d) upper-bound peak current.
- **Solution:** \(W = \frac{1}{2}(32\times10^{-6})(5000)^2 = \mathbf{400.0\text{ J}}\). \(\tau = (50\times10^3)(32\times10^{-6}) = \mathbf{1.60\text{ s}}\) (\(5\tau = \mathbf{8.0\text{ s}}\)). \(W_{\text{del}} = 400 \times \frac{50}{50+10} = \mathbf{333.3\text{ J}}\). \(I_{\max} = \frac{5000}{60} = \mathbf{83.3\text{ A}}\).

**Problem 3.2 (Pacemaker Battery Life & MAP):**
(a) A \(\text{Li-I}_2\) pacemaker battery rated at \(2.0\text{ Ah}\) draws an average current of \(20\,\mu\text{A}\). Estimate its service life. (b) Find pulse pressure and MAP for BP \(= 120/80\text{ mmHg}\).
- **Solution:** (a) \(t = \frac{2.0}{20\times10^{-6}} = 100{,}000\text{ h} = \frac{100{,}000}{365.25\times24} = \mathbf{11.41\text{ years}}\). (b) \(\text{PP} = 40\text{ mmHg}\); \(\text{MAP} = 80 + 40/3 = \mathbf{93.33\text{ mmHg}}\).

---

### Module 4 — Operation Theatre & ICU Equipment

- **Diathermy (Therapeutic Heat & Surgical Cutting):**
  - **Surgical Diathermy (Electrosurgery):** High-frequency RF (**300 kHz – 5 MHz** — too fast to trigger muscle/nerve stimulation!). Continuous sine wave = *cutting*; pulsed bursts = *coagulation*. Monopolar (large neutral dispersive return plate to avoid burns!) vs. bipolar forceps.
  - **Short-Wave Diathermy (SWD):** **27.12 MHz** (ISM band) — deep dielectric heating in joints/muscles.
  - **Microwave Diathermy (MWD):** **2450 MHz** — absorbed strongly by high-water tissue (muscles/superficial layers).
  - **Ultrasonic Diathermy:** **0.8–3 MHz** acoustic waves — targeted deep heating of tendons/ligaments without heating fat excessively.
- **Ventilators & Anesthesia Machine:** Positive-pressure ventilators control Tidal Volume, respiratory rate, PEEP, and I:E ratio. Anesthesia machines blend \(\text{O}_2\), \(\text{N}_2\text{O}\), and volatile agents via precision rotameters/vaporizers with fail-safe oxygen alarms.
- **Blood Flow Meters:** **Electromagnetic** (\(e = B d v\), conductive blood moving perpendicular to magnetic field) and **Ultrasonic Doppler** (\(\Delta f = \frac{2 f_0 v \cos\theta}{c}\)).
- **Pulmonary Function Analysers (Spirometry):** Measure lung volumes & capacities (see worked problem below).
- **Gas Analysers & Oximeters:** Infrared capnography (\(\text{CO}_2\)), paramagnetic \(\text{O}_2\) analyzers, and **Pulse Oximeters (\(\text{SpO}_2\))** measuring differential absorption of red (**660 nm**) and infrared (**940 nm**) light between oxyhaemoglobin (\(\text{HbO}_2\)) and deoxyhaemoglobin (\(\text{Hb}\)).
- **Intensive Care Monitoring (ICU):** Bedside multiparameter monitors (ECG, \(\text{SpO}_2\), NIBP/IBP, respiration, temp, capnography) linked to a central nursing station with trend memory and prioritized alarms.

#### Worked Problems — Module IV

**Problem 4.1 (Lung Volumes & Alveolar Ventilation):**
Given Tidal Volume `TV = 500 mL`, `IRV = 3000 mL`, `ERV = 1100 mL`, `RV = 1200 mL`, respiratory rate `f = 14 breaths/min`, and dead space `VD = 150 mL`, compute `IC`, `FRC`, `VC`, `TLC`, minute ventilation \(\dot{V}_E\), and alveolar ventilation \(\dot{V}_A\).
- **Solution:** `IC = TV + IRV = 3500 mL`; `FRC = ERV + RV = 2300 mL`; `VC = TV + IRV + ERV = 4600 mL`; `TLC = VC + RV = 5800 mL`. \(\dot{V}_E = 500 \times 14 = \mathbf{7.00\text{ L/min}}\); \(\dot{V}_A = (500 - 150) \times 14 = \mathbf{4.90\text{ L/min}}\).

**Problem 4.2 (Electromagnetic Blood Flowmeter):**
A blood vessel of diameter \(d = 10\text{ mm}\) carries blood at mean velocity \(v = 0.5\text{ m/s}\) inside a transverse field \(B = 0.05\text{ T}\). Find the induced voltage \(e\) and volumetric flow rate \(Q\).
- **Solution:** \(e = B d v = 0.05 \times 0.010 \times 0.5 = \mathbf{250\,\mu\text{V}}\). \(Q = \frac{\pi d^2}{4} v = \frac{\pi(0.01)^2}{4}(0.5) = 3.927 \times 10^{-5}\text{ m}^3/\text{s} = \mathbf{39.27\text{ mL/s}\ (2.36\text{ L/min})}\).

---

### Module 5 — Advances in Biomedical Instrumentation (Imaging & Lasers)

#### 5.1 X-Ray Machine & Computed Tomography (CT)
- **X-Ray Tube:** Heated tungsten filament (cathode) boils off electrons accelerated by **40–150 kVp** onto a rotating **tungsten (Z=74) anode**. **~99% becomes heat**, <1% becomes X-rays (Bremsstrahlung + characteristic radiation). Duane–Hunt shortest wavelength:
  $$\lambda_{\min} = \frac{hc}{eV} \approx \frac{1.24 \times 10^{-6}}{V} \text{ m}$$
- **Radiography vs. Fluoroscopy:** Radiography records a static snapshot; fluoroscopy uses an **image intensifier / flat-panel detector** for real-time continuous X-ray video (catheterization, angiography).
- **CT Scanner:** Rotating X-ray fan-beam + opposing detector ring acquires projections from 360°; a computer applies **Filtered Back-Projection (FBP)** to reconstruct cross-sectional **Hounsfield Unit (HU)** slices eliminating tissue superimposition.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 235" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="22" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">Rotating-Anode X-Ray Tube &amp; CT Cross-Section Principle</text>
  <!-- LEFT: X-ray Tube -->
  <g transform="translate(20,38)">
    <!-- Glass envelope -->
    <rect x="20" y="25" width="290" height="125" rx="62" fill="#3b82f6" fill-opacity="0.06" stroke="currentColor" stroke-width="2"/>
    <text x="165" y="18" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600">Evacuated Glass Tube (40–150 kVp)</text>
    <!-- Cathode filament -->
    <line x1="20" y1="88" x2="82" y2="88" stroke="#3b82f6" stroke-width="2.4"/>
    <path d="M 82 72 Q 94 78 82 88 Q 94 98 82 104" fill="none" stroke="#ef4444" stroke-width="2.6"/>
    <text x="62" y="128" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">Cathode</text>
    <text x="62" y="140" text-anchor="middle" fill="currentColor" font-size="9">(Filament)</text>
    <!-- Electron beam -->
    <line x1="92" y1="88" x2="215" y2="88" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>
    <polygon points="215,84 225,88 215,92" fill="#f59e0b"/>
    <text x="155" y="79" text-anchor="middle" fill="#f59e0b" font-size="9.8" font-weight="700">Fast e⁻ beam</text>
    <!-- Rotating Tungsten Anode -->
    <polygon points="224,52 240,62 240,114 224,124" fill="#8b5cf6" fill-opacity="0.4" stroke="#8b5cf6" stroke-width="2"/>
    <line x1="240" y1="88" x2="310" y2="88" stroke="#8b5cf6" stroke-width="4"/>
    <text x="268" y="76" text-anchor="middle" fill="#8b5cf6" font-size="9.5" font-weight="700">W Anode</text>
    <!-- X-ray beam exiting downward -->
    <polygon points="228,94 185,172 265,172" fill="#10b981" fill-opacity="0.2" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="225" y="186" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">X-Ray Beam (Window)</text>
  </g>
  <line x1="358" y1="36" x2="358" y2="212" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="4 4"/>
  <!-- RIGHT: CT Gantry Ring -->
  <g transform="translate(382,36)">
    <text x="135" y="10" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">CT Gantry (360° Reconstruction)</text>
    <!-- Gantry ring -->
    <circle cx="135" cy="100" r="72" fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="6 4"/>
    <!-- Patient oval -->
    <ellipse cx="135" cy="100" rx="34" ry="24" fill="#3b82f6" fill-opacity="0.18" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="135" y="104" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700">Patient</text>
    <!-- X-ray source at top -->
    <rect x="117" y="18" width="36" height="18" rx="4" fill="#ef4444" fill-opacity="0.28" stroke="#ef4444" stroke-width="1.8"/>
    <text x="135" y="31" text-anchor="middle" fill="#ef4444" font-size="9" font-weight="700">Source</text>
    <!-- Fan beam -->
    <polygon points="135,36 78,158 192,158" fill="#f59e0b" fill-opacity="0.16" stroke="#f59e0b" stroke-width="1.4"/>
    <!-- Detector array arc -->
    <path d="M 74 156 Q 135 190 196 156" fill="none" stroke="#10b981" stroke-width="5"/>
    <text x="135" y="190" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">Detector Array → Computer FBP</text>
  </g>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Rotating-anode X-ray tube (left) and 3rd-generation CT gantry fan-beam projection geometry (right).</figcaption>
</figure>

#### 5.2 Ultrasound, MRI, Thermography & Medical Lasers
- **Ultrasonic Imaging (1–15 MHz, non-ionizing!):** Uses piezoelectric transducers. Acoustic impedance \(Z = \rho c\); reflection coefficient at interface: \(R = \left(\frac{Z_2 - Z_1}{Z_2 + Z_1}\right)^2\). Display modes: **A-mode** (amplitude vs depth), **B-mode** (2D brightness image), **M-mode** (motion vs time for heart valves), **Doppler** (color blood flow).
- **Magnetic Resonance Imaging (MRI):** Strong superconducting magnet \(B_0\) (1.5–3 T) aligns hydrogen proton spins; RF pulse excites nuclei at the **Larmor frequency**:
  $$f_0 = \frac{\gamma}{2\pi} B_0 \qquad (\gamma / 2\pi = 42.58\text{ MHz/T for } {}^1\text{H})$$
  Gradient coils spatially encode slices; emitted relaxation signals (\(T_1, T_2\) weighted) are 2D-FFT reconstructed. Superb soft-tissue contrast, zero ionizing radiation!
- **Thermography:** Infrared camera (HgCdTe / uncooled bolometer, 8–14 µm) maps subtle skin temperature differences (Stefan–Boltzmann law \(P = \varepsilon \sigma A T^4\)). Used for breast screening, vascular clots, inflammation, and diabetic foot monitoring.
- **LASERs in Medicine:** Monochromatic, coherent, collimated light (\(\text{CO}_2\) 10.6 µm cutting, Nd:YAG 1064 nm coagulation, Excimer 193 nm LASIK). **Photothermal** (vaporization, cutting, welding) vs. **Photochemical** (Photodynamic Therapy — PDT for cancer, tissue photo-ablation).

#### Worked Problems — Module V

**Problem 5.1 (X-Ray Tube & Ultrasound Reflection):**
(a) An X-ray tube operates at \(100\text{ kV}\), \(200\text{ mA}\) with a tungsten target (\(Z = 74\)). Find \(\lambda_{\min}\), approximate efficiency \(\eta = 1.1\times10^{-9} Z V\), and anode heat power.
(b) Compute the percentage of ultrasound intensity reflected at a soft-tissue (\(Z_1 = 1.63\text{ MRayl}\)) to bone (\(Z_2 = 7.8\text{ MRayl}\)) boundary.
- **Solution:**
  (a) \(\lambda_{\min} = \frac{6.626\times10^{-34}\times3\times10^8}{1.602\times10^{-19}\times10^5} = \mathbf{12.41\text{ pm}\ (0.1241\,\text{\AA})}\). \(\eta = 1.1\times10^{-9}(74)(10^5) = \mathbf{0.814\%}\). \(P_{\text{in}} = 20.0\text{ kW}\); \(P_{\text{heat}} = 20(1-0.00814) = \mathbf{19.84\text{ kW}}\).
  (b) \(R = \left(\frac{7.8 - 1.63}{7.8 + 1.63}\right)^2 = (0.6543)^2 = \mathbf{42.81\%}\) reflected (**57.19%** transmitted).

**Problem 5.2 (MRI Larmor Frequency):**
Find the hydrogen proton Larmor frequency in a \(1.5\text{ T}\) and a \(3.0\text{ T}\) MRI scanner.
- **Solution:** \(f_0(1.5\text{ T}) = 42.58 \times 1.5 = \mathbf{63.87\text{ MHz}}\); \(f_0(3.0\text{ T}) = 42.58 \times 3.0 = \mathbf{127.74\text{ MHz}}\).

---

## Practice Problems

1. A biomedical instrumentation amplifier has \(R_1 = 50\,\text{k}\Omega\), \(R_G = 1\,\text{k}\Omega\), and \(R_2 = R_3 = 10\,\text{k}\Omega\). Find its differential gain \(A_d\).
   - **Answer:** \(A_d = 101\).
2. In a 12-lead ECG recording, Lead I reads \(+0.4\text{ mV}\) and Lead III reads \(+0.7\text{ mV}\). Find Lead II using Einthoven's law.
   - **Answer:** \(V_{II} = +1.1\text{ mV}\).
3. A DC defibrillator stores \(250\text{ J}\) in a \(25\,\mu\text{F}\) capacitor. What peak DC voltage is it charged to?
   - **Answer:** \(V = 4472\text{ V}\ (\approx 4.47\text{ kV})\).
4. Calculate the shortest X-ray wavelength emitted by an \(80\text{ kVp}\) tube.
   - **Answer:** \(\lambda_{\min} = 15.5\text{ pm}\ (0.155\,\text{\AA})\).
5. A subject's blood pressure is \(135/75\text{ mmHg}\). Calculate the Pulse Pressure (PP) and Mean Arterial Pressure (MAP).
   - **Answer:** \(\text{PP} = 60\text{ mmHg}\); \(\text{MAP} = 95\text{ mmHg}\).

## Quick Exam Checklist & Notes

- Practice drawing **Action Potential**, **ECG PQRST + Einthoven's triangle**, **3-op-amp In-Amp**, **Lown Defibrillator**, and **X-ray Tube / CT Gantry** clearly.
- Memorize the **50 Hz safety numbers**: 10 µA (safe CF limit), 100 µA (microshock VF), 10–20 mA (let-go), 100 mA+ (macroshock VF).
- Know why surgical diathermy runs at **300 kHz – 5 MHz**: avoids neuromuscular faradic stimulation while heating tissue safely.
