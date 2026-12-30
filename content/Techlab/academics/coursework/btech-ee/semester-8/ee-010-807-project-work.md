---
title: "EE 010 807 — Project Work"
linkTitle: "Project Work"
weight: 170
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 807 — Project Work (4 credits)."
tags: ["B.Tech EE", "Semester 8", "Project", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---

- **Course Code:** `EE 010 807`
- **Semester:** Semester 8
- **Category:** Project
- **Credits:** 4
- **Teaching Scheme:** 6 hours practical per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (p. 123)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

The progress in the project work is to be presented by the middle of eighth semester before the
evaluation committee. By this time, the students will be in a position to publish a paper in
international/ national journals/conferences. The EC can accept, accept with modification, and request
a resubmission.

The progress of project work is found unsatisfactory by the EC during the middle of the eighth semester
presentation, such students has to present again to the EC at the end of the semester and if it is also found
unsatisfactory an extension of the project work can be given to the students.

Project report: To be prepared in proper format decided by the concerned department. The report shall
record all aspects of the work, highlighting all the problems faced and the approach/method employed to
solve such problems. Members of a project group shall prepare and submit separate reports. Report of
each member shall give details of the work carried out by him/her, and only summarise other members'
work.

The student's sessional marks for project will be out of 100, in which 60 marks will be based on
day to day performance assessed by the guide. Balance 40 marks will be awarded based on the
presentation of the project by the students before an evaluation committee.
For Project, the minimum for a pass shall be 50% of the total marks assigned to the Project
work.

## Notes & Resources

---

## Capstone Phase II Execution, Testing, Publication & Defense Guide

Semester 8 converts your Semester 7 literature review, simulation, and preliminary design (**Phase I**) into a **validated hardware/software prototype, publishable technical paper, certified individual thesis, and defensible engineering outcome**.

### 1. Semester 8 Execution Timeline (Weeks 1–16)

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 820 270" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="410" y="22" fill="currentColor" font-size="13" font-weight="bold" text-anchor="middle">Semester 8 Project Phase II — 16-Week Execution Gantt Chart</text>
  <!-- Week headers -->
  <line x1="210" y1="38" x2="795" y2="38" stroke="currentColor" opacity="0.4"/>
  <text x="246" y="52" fill="currentColor" font-size="9.5" text-anchor="middle">W1–2</text>
  <text x="319" y="52" fill="currentColor" font-size="9.5" text-anchor="middle">W3–4</text>
  <text x="392" y="52" fill="currentColor" font-size="9.5" text-anchor="middle">W5–6</text>
  <text x="465" y="52" fill="currentColor" font-size="9.5" text-anchor="middle">W7–8</text>
  <text x="538" y="52" fill="currentColor" font-size="9.5" text-anchor="middle">W9–10</text>
  <text x="611" y="52" fill="currentColor" font-size="9.5" text-anchor="middle">W11–12</text>
  <text x="684" y="52" fill="currentColor" font-size="9.5" text-anchor="middle">W13–14</text>
  <text x="757" y="52" fill="currentColor" font-size="9.5" text-anchor="middle">W15–16</text>
  <!-- vertical grid lines -->
  <line x1="210" y1="58" x2="210" y2="236" stroke="currentColor" opacity="0.25"/>
  <line x1="283" y1="58" x2="283" y2="236" stroke="currentColor" opacity="0.12"/>
  <line x1="356" y1="58" x2="356" y2="236" stroke="currentColor" opacity="0.12"/>
  <line x1="429" y1="58" x2="429" y2="236" stroke="currentColor" opacity="0.12"/>
  <line x1="502" y1="58" x2="502" y2="236" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="4 3"/>
  <line x1="575" y1="58" x2="575" y2="236" stroke="currentColor" opacity="0.12"/>
  <line x1="648" y1="58" x2="648" y2="236" stroke="currentColor" opacity="0.12"/>
  <line x1="721" y1="58" x2="721" y2="236" stroke="currentColor" opacity="0.12"/>
  <line x1="794" y1="58" x2="794" y2="236" stroke="currentColor" opacity="0.25"/>

  <!-- Task bars -->
  <text x="200" y="77" fill="currentColor" font-size="10" text-anchor="end">1. BOM, PCB &amp; Design Freeze</text>
  <rect x="210" y="64" width="108" height="18" rx="4" fill="rgba(59,130,246,0.28)" stroke="#3b82f6"/>

  <text x="200" y="103" fill="currentColor" font-size="10" text-anchor="end">2. Hardware Build &amp; Firmware</text>
  <rect x="260" y="90" width="185" height="18" rx="4" fill="rgba(16,185,129,0.28)" stroke="#10b981"/>

  <text x="200" y="129" fill="currentColor" font-size="10" text-anchor="end">3. Integration &amp; Load Testing</text>
  <rect x="370" y="116" width="175" height="18" rx="4" fill="rgba(245,158,11,0.28)" stroke="#f59e0b"/>

  <text x="200" y="155" fill="#ef4444" font-size="10" text-anchor="end" font-weight="bold">4. Mid-Sem EC Review Gate</text>
  <polygon points="502,140 514,151 502,162 490,151" fill="#ef4444"/>

  <text x="200" y="181" fill="currentColor" font-size="10" text-anchor="end">5. IEEE/Conf Paper &amp; Submit</text>
  <rect x="465" y="168" width="170" height="18" rx="4" fill="rgba(139,92,246,0.28)" stroke="#8b5cf6"/>

  <text x="200" y="207" fill="currentColor" font-size="10" text-anchor="end">6. Individual Thesis &amp; Binding</text>
  <rect x="595" y="194" width="142" height="18" rx="4" fill="rgba(59,130,246,0.28)" stroke="#3b82f6"/>

  <text x="200" y="233" fill="currentColor" font-size="10" text-anchor="end" font-weight="bold">7. Final Demo &amp; EC Defense</text>
  <rect x="721" y="220" width="73" height="18" rx="4" fill="rgba(16,185,129,0.4)" stroke="#10b981"/>

  <text x="502" y="254" fill="#ef4444" font-size="9" text-anchor="middle" font-weight="bold">▲ MGU Mandatory Mid-Sem Milestone (Week 8): Prototype Working + Paper Draft Ready</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1: Recommended 16-week Phase II execution roadmap aligned with MGU's mid-semester EC gate and final thesis submission.</figcaption>
</figure>

| Phase | Target Weeks | Key Deliverable | Risk Mitigation |
|---|---|---|---|
| **Design Freeze** | W1–W2 | Finalized schematic, BOM, PCB Gerber, control flowchart | Order long-lead sensors/IGBTs/MCUs immediately; add 20% spares |
| **Build & Bring-Up** | W3–W6 | Bare-board power-rail check, PWM/ADC unit tests, enclosure | Current-limited bench supply during first power-on! |
| **Integration & Test** | W6–W10 | Full-load trials, oscilloscope captures, efficiency/THD table | Freeze hardware 1 week before review; film backup demo video |
| **Mid-Sem EC Gate** | W8 | Live progress demo + IEEE paper draft | Address EC modification comments within 10 days |
| **Publication & Thesis** | W9–W14 | Conference/journal submission + individual bound report | Run similarity check (`< 15%`) before guide sign-off |
| **Final Defense** | W15–W16 | 12–15 min presentation + live demo + Q&A | Rehearse answers to cost, novelty, and failure-mode questions |

---

### 2. Engineering V-Model for Verification & Validation

Every electrical capstone project should prove **two distinct things**:
1. **Verification** (*"Did we build the system right?"*): Unit tests match calculations and simulation (e.g., gate-driver rise time, sensor calibration linearity, PI loop step overshoot).
2. **Validation** (*"Did we build the right system?"*): End-to-end prototype meets the real-world target specs (e.g., inverter THD `< 5%` per IEEE 519, efficiency `> 90%`, fault trip `< 20 ms`).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 800 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left wing (Design) -->
  <rect x="28" y="24" width="160" height="32" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="108" y="44" fill="#3b82f6" font-size="10.5" font-weight="bold" text-anchor="middle">1. Requirements &amp; Specs</text>

  <rect x="92" y="72" width="160" height="32" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="172" y="92" fill="currentColor" font-size="10.5" text-anchor="middle">2. System Architecture</text>

  <rect x="160" y="120" width="160" height="32" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="240" y="140" fill="currentColor" font-size="10.5" text-anchor="middle">3. Simulation &amp; Schematic</text>

  <!-- Bottom vertex (Build) -->
  <rect x="305" y="168" width="190" height="36" rx="8" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="400" y="185" fill="#f59e0b" font-size="10.5" font-weight="bold" text-anchor="middle">4. Build &amp; Fabrication</text>
  <text x="400" y="198" fill="currentColor" font-size="8.5" text-anchor="middle">PCB · Wiring · Firmware · Rig</text>

  <!-- Right wing (Test & Validate) -->
  <rect x="480" y="120" width="160" height="32" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.5"/>
  <text x="560" y="140" fill="currentColor" font-size="10.5" text-anchor="middle">5. Module / Unit Tests</text>

  <rect x="548" y="72" width="160" height="32" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.5"/>
  <text x="628" y="92" fill="currentColor" font-size="10.5" text-anchor="middle">6. Integration Testing</text>

  <rect x="612" y="24" width="160" height="32" rx="6" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.8"/>
  <text x="692" y="44" fill="#10b981" font-size="10.5" font-weight="bold" text-anchor="middle">7. Full-Load Validation</text>

  <!-- Traceability arrows (dashed horizontal) -->
  <line x1="188" y1="40" x2="612" y2="40" stroke="currentColor" stroke-dasharray="5 3" opacity="0.45"/>
  <text x="400" y="34" fill="currentColor" font-size="9" text-anchor="middle" opacity="0.75">Validate vs IEEE/IEC Targets</text>
  <line x1="252" y1="88" x2="548" y2="88" stroke="currentColor" stroke-dasharray="5 3" opacity="0.45"/>
  <text x="400" y="82" fill="currentColor" font-size="9" text-anchor="middle" opacity="0.75">Verify Interfaces &amp; Isolation</text>
  <line x1="320" y1="136" x2="480" y2="136" stroke="currentColor" stroke-dasharray="5 3" opacity="0.45"/>
  <text x="400" y="130" fill="currentColor" font-size="9" text-anchor="middle" opacity="0.75">Compare Sim vs DSO Capture</text>

  <!-- Diagonal V links -->
  <line x1="108" y1="56" x2="140" y2="72" stroke="#3b82f6" stroke-width="1.5"/>
  <line x1="172" y1="104" x2="205" y2="120" stroke="#3b82f6" stroke-width="1.5"/>
  <line x1="240" y1="152" x2="310" y2="168" stroke="#3b82f6" stroke-width="1.5"/>
  <line x1="490" y1="168" x2="560" y2="152" stroke="#10b981" stroke-width="1.5"/>
  <line x1="595" y1="120" x2="628" y2="104" stroke="#10b981" stroke-width="1.5"/>
  <line x1="660" y1="72" x2="692" y2="56" stroke="#10b981" stroke-width="1.5"/>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2: Engineering V-Model linking each design phase directly to a testable verification/validation evidence table in your thesis.</figcaption>
</figure>

#### Simulation-to-Hardware Validation Table Template (Include in Ch. 5!)

| Metric | Target Spec | MATLAB/Simulink / PSIM | Hardware Measurement | % Deviation | Root Cause of Gap |
|---|---|---|---|---|---|
| Output Voltage | 230 V ± 2% | 230.1 V | 227.8 V | −1.0% | Dead-time & switch drop |
| Efficiency @ FL | ≥ 90% | 94.2% | 90.8% | −3.4% | Core eddy & PCB trace \(I^2R\) |
| Current THD | < 5% (IEEE 519) | 2.8% | 4.1% | +1.3% | Sensor noise & ADC quantization |

#### Bench Power-On & Safety Checklist
- Continuity & short-circuit beep test on all power rails (`+24 V`, `+15 V`, `+5 V`, `+3.3 V`, `GND`) before energizing.
- Verify **galvanic isolation** between power stage (e.g., 230 V AC / 400 V DC link) and MCU/laptop USB (use optocouplers / isolated gate drivers / differential HV probes!).
- First power-up through a **series variac or current-limited bench DC supply**; inspect gate PWM waveforms with **dead-time** enabled before enabling power bus.
- Document every fault/debug incident (symptom → hypothesis → root cause → fix) in your lab logbook — MGU specifically asks that reports record *problems faced and how you solved them*.

---

### 3. MGU Sessional Evaluation Rubric (100 Marks)

| Component | Marks | What Examiners Actually Look For |
|---|---|---|
| **Day-to-Day Performance (Guide)** | **60** | Weekly logbook attendance, circuit/code ownership, component procurement discipline, debugging grit, adherence to schedule |
| **EC Presentation & Defense** | **40** | Problem novelty, engineering rigor (math/sizing), working hardware/results, individual contribution clarity, paper status, Q&A poise |
| **Pass Minimum** | **50%** | 50 / 100 minimum; unsatisfactory mid-sem requires end-sem re-presentation (or project extension) |

---

### 4. Technical Paper Writing & Publication Guide

MGU expects students to be ready to publish by the mid-semester review. Follow **IMRaD** structure in IEEE 2-column format (4–6 pages):
1. **Title + Abstract** (150–250 words: problem, method, quantitative headline result).
2. **I. Introduction** (motivation, concise literature gap, bullet list of 2–3 contributions).
3. **II. Proposed System / Methodology** (block diagram, governing equations, sizing design table).
4. **III. Implementation & Experimental Setup** (labeled hardware photo, component table, test conditions).
5. **IV. Results & Comparative Discussion** (high-DPI plots/oscilloscope screenshots with clear axes + units; benchmark table vs existing work).
6. **V. Conclusion & Future Scope** (concise takeaways grounded strictly in measured numbers).
7. **References** (12–20 recent peer-reviewed IEEE/Elsevier/Springer papers, numbered `[1]`, `[2]`, ...).

> **Warning — Avoid Predatory Journals:** Verify venues through **IEEE Xplore**, **Scopus**, **Web of Science**, or **UGC-CARE** lists. Never pay for guaranteed "24-hour acceptance" websites — EC examiners recognize and penalize them immediately. Always keep Turnitin/iThenticate similarity **below 15%**.

---

### 5. MGU Individual Thesis Formatting Blueprint

Per MGU rules, **every member of a project group submits a separate individual bound report** detailing *their own* work thoroughly and summarizing teammates' modules.

```text
Front Matter:  Cover Page → Bonafide Certificate → Declaration → Acknowledgement
               → Abstract (1 page) → Table of Contents → List of Figures/Tables → Nomenclature
Chapter 1:     Introduction (Background, Problem Statement, Objectives, Scope, Org.)
Chapter 2:     Literature Survey (Comparative matrix table + identified research gap)
Chapter 3:     System Design & Theoretical Analysis (Block diagram, sizing derivations, BOM)
Chapter 4:     Individual Implementation (YOUR hardware/PCB/firmware/simulation modules!)
Chapter 5:     Testing, Results & Troubleshooting (Sim vs Hardware table, problems faced & fixes)
Chapter 6:     Conclusion & Future Enhancements
Back Matter:   References (IEEE style) → Appendix A (Schematics/PCB/Code) → Appendix B (Datasheets / Paper Proof)
```

---

### 6. Final 15-Minute Defense Blueprint & Tough Panel Q&A

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 800 135" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="400" y="22" fill="currentColor" font-size="12.5" font-weight="bold" text-anchor="middle">15-Minute Project Defense Time Allocation (12 Slides)</text>
  <!-- Proportional bar width 720 (x=40 to 760) = 15 min (48 px/min) -->
  <rect x="40" y="42" width="96" height="44" rx="4" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="88" y="61" fill="#3b82f6" font-size="10" font-weight="bold" text-anchor="middle">Intro &amp; Gap</text>
  <text x="88" y="76" fill="currentColor" font-size="9" text-anchor="middle">2 min · S1–3</text>

  <rect x="139" y="42" width="144" height="44" rx="4" fill="rgba(139,92,246,0.22)" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="211" y="61" fill="#8b5cf6" font-size="10" font-weight="bold" text-anchor="middle">Design &amp; Calc</text>
  <text x="211" y="76" fill="currentColor" font-size="9" text-anchor="middle">3 min · S4–6</text>

  <rect x="286" y="42" width="192" height="44" rx="4" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.5"/>
  <text x="382" y="61" fill="#10b981" font-size="10" font-weight="bold" text-anchor="middle">Hardware / Demo</text>
  <text x="382" y="76" fill="currentColor" font-size="9" text-anchor="middle">4 min · S7–8 + Live</text>

  <rect x="481" y="42" width="192" height="44" rx="4" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="577" y="61" fill="#f59e0b" font-size="10" font-weight="bold" text-anchor="middle">Results &amp; Compare</text>
  <text x="577" y="76" fill="currentColor" font-size="9" text-anchor="middle">4 min · S9–11</text>

  <rect x="676" y="42" width="84" height="44" rx="4" fill="rgba(239,68,68,0.2)" stroke="#ef4444" stroke-width="1.5"/>
  <text x="718" y="61" fill="#ef4444" font-size="10" font-weight="bold" text-anchor="middle">Concl.</text>
  <text x="718" y="76" fill="currentColor" font-size="9" text-anchor="middle">2 min · S12</text>

  <text x="400" y="114" fill="currentColor" font-size="9.5" text-anchor="middle" opacity="0.8">Tip: Spend 50%+ of your talk on YOUR design choices, measured waveforms, and comparison — never read literature paragraphs aloud!</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3: Recommended time allocation across a 12-slide, 15-minute final project defense.</figcaption>
</figure>

#### 10 High-Frequency Panel Defense Questions
1. *What is genuinely novel in your project compared to existing papers or commercial products?*
2. *Why did you choose this specific microcontroller/topology/sensor over cheaper or simpler alternatives?* (Be ready with a trade-off matrix!)
3. *Show me the exact calculation that sized your inductor / capacitor / heatsink / fuse / transformer.*
4. *What was your single hardest hardware or software bug, and how did you diagnose it?*
5. *Which specific block/code/PCB did **you personally** build versus your teammates?*
6. *Why do your hardware waveforms differ from your MATLAB/Simulink plots?*
7. *What happens if the load suddenly shorts, a sensor disconnects, or input voltage dips 20%?*
8. *What is the total prototype cost, and how would you cut BOM cost by 40% for mass production?*
9. *Which IEEE/IEC/BIS standard governs safety, harmonics, or insulation for your project?*
10. *What is the one thing you would redesign if given two more months?*

---

### 7. Pre-Submission Final Checklist

- [ ] Separate certified bound report prepared for **each** group member (signed by Guide & HOD).
- [ ] Individual contribution matrix explicitly included in Chapter 4.
- [ ] Problems faced & debugging fixes documented (mandatory per MGU syllabus).
- [ ] Conference/journal submission proof, acceptance letter, or published paper attached in Appendix.
- [ ] Similarity/plagiarism report `< 15%` verified.
- [ ] Backup MP4 demo video + PDF copy of slides saved locally (no internet dependency!).
- [ ] Prototype safety enclosure, fuse, labeled terminals, and emergency switch inspected.
