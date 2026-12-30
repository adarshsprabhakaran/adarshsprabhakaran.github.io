---
title: "EE 010 709 — Seminar"
linkTitle: "Seminar"
weight: 140
description: "MGU B.Tech EE (2010 Scheme) · Semester 7 · EE 010 709 — Seminar (2 credits)."
tags: ["B.Tech EE", "Semester 7", "Seminar", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 709`
- **Semester:** Semester 7
- **Category:** Seminar
- **Credits:** 2
- **Teaching Scheme:** 2 hours practical per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (p. 90)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

The seminar power point presentation shall be fundamentals oriented and advanced topics in the
appropriate branch of engineering with references of minimum seven latest international journal
papers having high impact factor.

Each presentation is to be planned for duration of 25 minutes including a question answer session of five
to ten minutes.

The student's internal marks for seminar will be out of 50. The marks will be awarded based on
the presentation of the seminar by the students before an evaluation committee consists of a
minimum of 4 faculty members. Apportioning of the marks towards various aspects of seminar (extent
of literature survey, presentation skill, communication skill, etc.) may be decided by the seminar
evaluation committee.

A bona fide report on seminar shall be submitted at the end of the semester. This report shall
include, in addition to the presentation materials, all relevant supplementary materials along with detailed
answers to all the questions asked/clarifications sought during presentation. All references must be given
toward the end of the report. The seminar report should also be submitted for the viva-voce
examination at the end of eighth semester.

For Seminar, the minimum for a pass shall be 50% of the total marks assigned to the
seminar.

---

## University Execution Handbook

### 1. MGU Regulation Summary & Compliance Checklist

| Regulatory Parameter | MGU 2010 Scheme Requirement | Operational Target |
| --- | --- | --- |
| Total Internal Marks | **50 marks** | Target \(\ge 42/50\) (minimum pass: **25/50**, i.e. 50%) |
| Evaluation Committee | Minimum **4 faculty members** | Prepare for multi-domain questions (Power, Machines, Control, Electronics) |
| Reference Threshold | Minimum **7 latest high-impact international journal papers** | Curate **9–12 papers** (at least 7 Q1/Q2 peer-reviewed journals from the last 5 years; avoid blogs/unindexed sites) |
| Talk + Q&A Duration | **25 minutes total** (5–10 min Q&A) | **17–18 min** presentation (15–18 slides) + **7–8 min** Q&A buffer |
| Mandatory Deliverable | **Bona fide Seminar Report** (retained for S8 Viva-Voce) | Hard/soft bound LaTeX report + slides + **written answers to every Q&A question** |

> **Why this matters in Semester 8:** External examiners during the S8 final viva-voce inspect your bound S7 seminar report directly. Treating the Q&A log and bibliography with journal-grade rigor prevents last-minute revisions before final graduation.

---

### 2. Strategic Topic Selection & EE Domain Matrix

A strong B.Tech EE seminar bridges **undergraduate fundamentals** (circuits, machines, power systems, control theory, power electronics) with a **recent research frontier**. Select a topic that is narrow enough to analyze mathematically within 18 minutes yet broad enough to have \(\ge 7\) recent Q1/Q2 journal papers.

| EE Focus Area | High-Impact Seminar Topic Examples | Core Fundamentals Required | Key Target Journals |
| --- | --- | --- | --- |
| **Power Systems & Grid** | Grid-forming inverters (GFM) in low-inertia renewable grids; AI-based fault location on HVDC lines | Swing equation, droop control, symmetrical components | *IEEE Trans. Power Syst.*, *IEEE Trans. Power Del.* |
| **Power Electronics & EVs** | GaN/SiC high-density bidirectional EV chargers; Modular Multilevel Converters (MMC) | PWM modulation, soft switching (ZVS/ZCS), THD | *IEEE Trans. Power Electron.*, *IEEE Trans. Ind. Electron.* |
| **Drives & Machines** | Sensorless FOC / DTC for PMSM & SRM drives; Axial-flux motors for EV traction | \(d\text{-}q\) reference frame, space vector PWM, torque ripple | *IEEE Trans. Ind. Appl.*, *IET Electr. Power Appl.* |
| **Control & Robotics** | Model Predictive Control (MPC) for microgrids; Event-triggered networked control systems | State-space, Lyapunov stability, Riccati/QP optimization | *IEEE Trans. Control Syst. Technol.*, *Automatica* |
| **Power Quality & Microgrids** | Unified Power Quality Conditioner (UPQC) with fuzzy/ANN control; DC microgrid protection | Harmonics, reactive power, \(p\text{-}q\) theory | *IEEE Trans. Smart Grid*, *Renew. Sustain. Energy Rev.* |
| **Sensors & MEMS** | Piezoelectric energy harvesting for wireless grid sensors; Fiber-optic current transformers | Electromechanical coupling, resonant conditioning | *IEEE Sensors J.*, *J. Microelectromech. Syst.* |

#### Quantitative Topic Selection Matrix (Score 1–5; choose highest weighted sum)

| Criterion | Weight | Candidate A | Candidate B | Candidate C |
| --- | :---: | :---: | :---: | :---: |
| Availability of \(\ge 7\) recent Q1/Q2 journal papers (past 5 yrs) | 0.30 | 5 (1.50) | 3 (0.90) | 4 (1.20) |
| Clarity of underlying EE fundamentals & governing equations | 0.25 | 4 (1.00) | 5 (1.25) | 4 (1.00) |
| Alignment with planned S7/S8 Project Work (`EE 010 710`) | 0.20 | 5 (1.00) | 2 (0.40) | 3 (0.60) |
| Ability to present quantitative comparisons (tables/plots) | 0.15 | 4 (0.60) | 4 (0.60) | 5 (0.75) |
| Guide expertise & departmental interest | 0.10 | 4 (0.40) | 3 (0.30) | 4 (0.40) |
| **Weighted Score (max 5.00)** | **1.00** | **4.50** | **3.45** | **3.95** |

---

### 3. IEEE Literature-Review Workflow

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 225" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="s709lit" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="380" y="22" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">IEEE Systematic Literature-Review &amp; Synthesis Pipeline (PRISMA-Adapted)</text>
  <!-- Row 1: Stages 1-4 -->
  <rect x="20" y="48" width="145" height="62" rx="7" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="92" y="71" font-size="10.5" fill="#3b82f6" font-weight="700" text-anchor="middle">1. Scope &amp; Keywords</text>
  <text x="92" y="87" font-size="9" fill="currentColor" text-anchor="middle">Boolean query + PICO</text>
  <text x="92" y="100" font-size="8.5" fill="currentColor" opacity="0.75" text-anchor="middle">2021&#8211;2026 window</text>
  <line x1="165" y1="79" x2="200" y2="79" stroke="currentColor" stroke-width="1.6" marker-end="url(#s709lit)"/>

  <rect x="202" y="48" width="148" height="62" rx="7" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="276" y="71" font-size="10.5" fill="#10b981" font-weight="700" text-anchor="middle">2. Database Search</text>
  <text x="276" y="87" font-size="9" fill="currentColor" text-anchor="middle">IEEE Xplore, Scopus,</text>
  <text x="276" y="100" font-size="8.5" fill="currentColor" opacity="0.75" text-anchor="middle">ScienceDirect, WoS (n &#8776; 60)</text>
  <line x1="350" y1="79" x2="386" y2="79" stroke="currentColor" stroke-width="1.6" marker-end="url(#s709lit)"/>

  <rect x="388" y="48" width="150" height="62" rx="7" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="463" y="71" font-size="10.5" fill="#f59e0b" font-weight="700" text-anchor="middle">3. Quality Screening</text>
  <text x="463" y="87" font-size="9" fill="currentColor" text-anchor="middle">Deduplicate, Q1/Q2 IF,</text>
  <text x="463" y="100" font-size="8.5" fill="currentColor" opacity="0.75" text-anchor="middle">Abstract check (n &#8776; 20)</text>
  <line x1="538" y1="79" x2="574" y2="79" stroke="currentColor" stroke-width="1.6" marker-end="url(#s709lit)"/>

  <rect x="576" y="48" width="162" height="62" rx="7" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="657" y="71" font-size="10.5" fill="#8b5cf6" font-weight="700" text-anchor="middle">4. Deep 3-Pass Read</text>
  <text x="657" y="87" font-size="9" fill="currentColor" text-anchor="middle">Equations, assumptions,</text>
  <text x="657" y="100" font-size="8.5" fill="currentColor" opacity="0.75" text-anchor="middle">metrics (n &#8805; 7&#8211;12 core)</text>

  <!-- Connector down -->
  <path d="M657 110 L657 129 L115 129 L115 144" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#s709lit)"/>

  <!-- Row 2: Stages 5-7 -->
  <rect x="40" y="146" width="190" height="58" rx="7" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="135" y="169" font-size="10.5" fill="#ef4444" font-weight="700" text-anchor="middle">5. Synthesis Matrix</text>
  <text x="135" y="186" font-size="9" fill="currentColor" text-anchor="middle">Compare topologies, THD, &#951;, cost</text>
  <line x1="230" y1="175" x2="278" y2="175" stroke="currentColor" stroke-width="1.6" marker-end="url(#s709lit)"/>

  <rect x="280" y="146" width="195" height="58" rx="7" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="377" y="169" font-size="10.5" fill="#3b82f6" font-weight="700" text-anchor="middle">6. Research Gap &amp; Critique</text>
  <text x="377" y="186" font-size="9" fill="currentColor" text-anchor="middle">Trade-offs, open limits, roadmap</text>
  <line x1="475" y1="175" x2="522" y2="175" stroke="currentColor" stroke-width="1.6" marker-end="url(#s709lit)"/>

  <rect x="524" y="146" width="196" height="58" rx="7" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="622" y="169" font-size="10.5" fill="#10b981" font-weight="700" text-anchor="middle">7. BibTeX Deck &amp; Report</text>
  <text x="622" y="186" font-size="9" fill="currentColor" text-anchor="middle">IEEE [1]&#8211;[N] citations, LaTeX PDF</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1: Structured 7-stage IEEE literature-review workflow ensuring \(\ge 7\) verified high-impact journal references and critical synthesis.</figcaption></figure>

#### Effective Boolean Search Strings
- **IEEE Xplore (Advanced Command Search):**
  `("grid-forming inverter" OR "virtual synchronous generator") AND ("low inertia" OR "microgrid") AND ("stability" OR "droop control")` → Filter by **Journals**, **Year: last 5 years**.
- **Scopus / ScienceDirect:**
  `TITLE-ABS-KEY(("PMSM" OR "permanent magnet") AND ("sensorless" OR "sliding mode observer") AND ("low speed")) AND DOCTYPE(ar)`
- **Verifying Impact Factor & Quality:** Prefer **SCIE/Scopus Q1–Q2 journals** (verify via Journal Citation Reports or SCImago SJR). Check that the article is **peer-reviewed journal** (not a predatory publisher, arXiv preprint alone, or magazine news item).

#### Keshav's Three-Pass Paper Reading Protocol
1. **Pass 1 (5–10 min — Skim):** Read title, abstract, introduction, headings, conclusion, and references. Decide relevance.
2. **Pass 2 (45–60 min — Comprehend):** Read carefully ignoring dense proofs; record system block diagrams, experimental plots, key metrics (efficiency, THD, settling time, switching frequency), and cited prior work.
3. **Pass 3 (2–3 hrs — Deep Audit, for 2–3 core base papers):** Re-derive key equations yourself, verify parameter assumptions, and identify limitations or edge cases where the proposed method fails.

#### Literature Synthesis Matrix Template (Minimum 7 Journal Papers)

| Ref | Author(s) & Year | Journal (IF / Quartile) | Proposed Topology / Method | Key Quantitative Metrics | Identified Limitation / Gap |
| :---: | --- | --- | --- | --- | --- |
| `[1]` | Author et al. (2024) | *IEEE Trans. Power Electron.* (IF ~6.7, Q1) | Model-predictive GFM control | \(\Delta f_{\max}=0.18\text{ Hz}\), \(t_s=0.4\text{ s}\) | High online QP compute cost |
| `[2]` | Author et al. (2023) | *IEEE Trans. Smart Grid* (IF ~8.6, Q1) | Adaptive virtual inertia (VSG) | 38% nadir reduction | Parameter tuning sensitive to \(X/R\) |
| `[3]` | *...complete through `[7]`–`[12]`* | *SCIE Q1/Q2 Journals* | *Method family* | *Exact numeric units* | *What stays unsolved?* |

#### Standard IEEE Citation Format Examples
- **Journal Article:** `[1] A. B. Author and C. D. Author, "Title of paper," IEEE Trans. Power Electron., vol. 39, no. 4, pp. 4120–4132, Apr. 2024, doi: 10.1109/TPEL.2024.XXXXXXX.`
- **Conference Paper (supplementary only — do not count toward the 7-journal minimum):** `[8] E. F. Author, "Title," in Proc. IEEE ECCE, 2023, pp. 102–108.`
- **Standard:** `[9] IEEE Standard for Interconnection and Interoperability of Distributed Energy Resources, IEEE Std 1547-2018, Apr. 2018.`

---

### 4. Presenting Quantitative Trade-Offs Cleanly

Never dump low-resolution screenshots of tables or plots from PDFs onto slides. Re-plot normalized comparisons across your 7+ papers as crisp vector charts—for example, plotting **Efficiency (%) vs Total Harmonic Distortion (THD %)** or **Dynamic Response Time vs Implementation Complexity**.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Example Vector Synthesis Plot: Converter Efficiency vs THD Across Reviewed Papers</text>
  <line x1="82" y1="176" x2="610" y2="176" stroke="currentColor" stroke-width="1.5"/>
  <line x1="82" y1="40" x2="82" y2="176" stroke="currentColor" stroke-width="1.5"/>
  <!-- Pareto frontier curve -->
  <path d="M135 58 Q250 76, 415 110 T565 148" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="6,4"/>
  <!-- Data points representing papers -->
  <circle cx="145" cy="64" r="6" fill="#3b82f6"/><text x="157" y="68" font-size="9.5" fill="#3b82f6">[1] SiC + MPC</text>
  <circle cx="245" cy="84" r="6" fill="#8b5cf6"/><text x="257" y="88" font-size="9.5" fill="#8b5cf6">[2] 3L-NPC</text>
  <circle cx="330" cy="132" r="6" fill="#ef4444"/><text x="342" y="136" font-size="9.5" fill="#ef4444">[3] Legacy 2L-VSI</text>
  <circle cx="425" cy="108" r="6" fill="#f59e0b"/><text x="437" y="112" font-size="9.5" fill="#f59e0b">[4] Droop + Filter</text>
  <circle cx="535" cy="146" r="6" fill="#10b981"/><text x="498" y="164" font-size="9.5" fill="#10b981">[5] Low-fsw SPWM</text>
  <text x="195" y="49" font-size="9.5" fill="#10b981" font-weight="600">Pareto-optimal region (low THD, high &#951;)</text>
  <text x="346" y="202" font-size="10.5" fill="currentColor" text-anchor="middle">Current THD (%) &#8594; (IEEE 519 limit: 5%)</text>
  <text x="28" y="108" font-size="10.5" fill="currentColor" text-anchor="middle" transform="rotate(-90 28 108)">Efficiency &#951; (%)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2: Example synthesis scatter plot replacing raw PDF table dumps—highlights Pareto trade-offs across reviewed journal papers at a glance.</figcaption></figure>

Whenever you present a mathematical model from a paper, define every variable and unit explicitly. For instance, for a grid-forming virtual synchronous generator (VSG):
$$J\omega_0 \frac{d\omega}{dt} = P_{\text{ref}} - P_e - D_p(\omega - \omega_0)$$
State explicitly how virtual inertia \(J\) (\(\text{kg·m}^2\)) shapes the Rate of Change of Frequency (RoCoF) while damping factor \(D_p\) shapes steady-state droop sharing.

---

### 5. Semester Timeline & Milestone Gantt Chart (Weeks 1–14)

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">EE 010 709 Seminar Execution Schedule &amp; Milestones (Weeks 1&#8211;14)</text>
  <!-- Grid columns W1 to W14 (x=210 to 730, width=520 => ~37.1px/week) -->
  <line x1="210" y1="42" x2="730" y2="42" stroke="currentColor" stroke-width="1.2"/>
  <text x="228" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W1</text>
  <text x="265" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W2</text>
  <text x="302" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W3</text>
  <text x="339" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W4</text>
  <text x="376" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W5</text>
  <text x="413" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W6</text>
  <text x="450" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W7</text>
  <text x="488" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W8</text>
  <text x="525" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W9</text>
  <text x="562" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W10</text>
  <text x="599" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W11</text>
  <text x="636" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W12</text>
  <text x="673" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W13</text>
  <text x="710" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W14</text>
  <!-- Vertical guides -->
  <line x1="210" y1="42" x2="210" y2="232" stroke="currentColor" stroke-opacity="0.25"/>
  <line x1="358" y1="42" x2="358" y2="232" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
  <line x1="506" y1="42" x2="506" y2="232" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
  <line x1="654" y1="42" x2="654" y2="232" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
  <line x1="730" y1="42" x2="730" y2="232" stroke="currentColor" stroke-opacity="0.25"/>

  <!-- Bars -->
  <text x="200" y="64" font-size="9.5" fill="currentColor" text-anchor="end">Topic Shortlist &amp; Guide Approval</text>
  <rect x="210" y="52" width="74" height="17" rx="4" fill="#3b82f6"/>

  <text x="200" y="90" font-size="9.5" fill="currentColor" text-anchor="end">IEEE Search &amp; 7+ Papers Freeze</text>
  <rect x="247" y="78" width="111" height="17" rx="4" fill="#10b981"/>

  <text x="200" y="116" font-size="9.5" fill="currentColor" text-anchor="end">3-Pass Reading &amp; Synthesis Matrix</text>
  <rect x="321" y="104" width="148" height="17" rx="4" fill="#f59e0b"/>

  <text x="200" y="142" font-size="9.5" fill="currentColor" text-anchor="end">Abstract / Synopsis Review</text>
  <rect x="432" y="130" width="74" height="17" rx="4" fill="#8b5cf6"/>

  <text x="200" y="168" font-size="9.5" fill="currentColor" text-anchor="end">Slide Deck &amp; Vector Diagrams</text>
  <rect x="469" y="156" width="111" height="17" rx="4" fill="#3b82f6"/>

  <text x="200" y="194" font-size="9.5" fill="currentColor" text-anchor="end">Timed Mock Rehearsal (18 min)</text>
  <rect x="543" y="182" width="74" height="17" rx="4" fill="#ef4444"/>

  <text x="200" y="220" font-size="9.5" fill="currentColor" text-anchor="end">Committee Talk, Q&amp;A Log &amp; Report</text>
  <rect x="617" y="208" width="113" height="17" rx="4" fill="#10b981"/>

  <!-- Milestone diamonds -->
  <polygon points="284,48 290,54 284,60 278,54" fill="#ef4444"/>
  <polygon points="654,204 660,210 654,216 648,210" fill="#f59e0b"/>
  <text x="470" y="252" font-size="9.5" fill="currentColor" text-anchor="middle">&#9670; Red (W2): Title Freeze &#160;|&#160; &#9670; Amber (W12): Final Seminar Defense &amp; Committee Q&amp;A Capture</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3: Recommended 14-week semester execution schedule with formal milestones from topic approval to bona fide report archival.</figcaption></figure>

---

### 6. Presentation Architecture & 25-Minute Time Budget

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="370" y="22" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">25-Minute Seminar Time Allocation (18 min Talk + 7 min Committee Q&amp;A)</text>
  <!-- Total bar width = 680 (x=30..710 => 27.2 px/min) -->
  <rect x="30" y="42" width="54" height="36" rx="4" fill="#3b82f6"/>
  <text x="57" y="64" font-size="9.5" fill="#fff" font-weight="700" text-anchor="middle">2m</text>
  <rect x="86" y="42" width="82" height="36" rx="4" fill="#10b981"/>
  <text x="127" y="64" font-size="9.5" fill="#fff" font-weight="700" text-anchor="middle">3m</text>
  <rect x="170" y="42" width="163" height="36" rx="4" fill="#8b5cf6"/>
  <text x="251" y="64" font-size="9.5" fill="#fff" font-weight="700" text-anchor="middle">6m Core Theory</text>
  <rect x="335" y="42" width="136" height="36" rx="4" fill="#f59e0b"/>
  <text x="403" y="64" font-size="9.5" fill="#fff" font-weight="700" text-anchor="middle">5m Papers &amp; Results</text>
  <rect x="473" y="42" width="54" height="36" rx="4" fill="#3b82f6"/>
  <text x="500" y="64" font-size="9.5" fill="#fff" font-weight="700" text-anchor="middle">2m</text>
  <rect x="529" y="42" width="181" height="36" rx="4" fill="#ef4444"/>
  <text x="619" y="64" font-size="9.5" fill="#fff" font-weight="700" text-anchor="middle">7m Committee Q&amp;A</text>
  <!-- Labels below -->
  <text x="57" y="96" font-size="8.5" fill="currentColor" text-anchor="middle">Hook/Outline</text>
  <text x="127" y="96" font-size="8.5" fill="currentColor" text-anchor="middle">Fundamentals</text>
  <text x="251" y="96" font-size="8.5" fill="currentColor" text-anchor="middle">Architecture / Math</text>
  <text x="403" y="96" font-size="8.5" fill="currentColor" text-anchor="middle">7+ Paper Benchmarks</text>
  <text x="500" y="96" font-size="8.5" fill="currentColor" text-anchor="middle">Conclusion</text>
  <text x="619" y="96" font-size="8.5" fill="currentColor" text-anchor="middle">Record every question!</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4: Recommended pacing map satisfying MGU's 25-minute total slot including 5–10 minutes of Q&amp;A.</figcaption></figure>

#### Slide-by-Slide Blueprint (16 Core Slides + 2 Backup Slides)
1. **Slide 1 — Title Slide:** Topic title, student name/roll no., guide name, department, date, course code `EE 010 709`.
2. **Slide 2 — Outline & Motivation:** Real-world engineering problem with a concrete statistic (e.g., renewable penetration %, EV charging loss, grid blackout cost).
3. **Slide 3–4 — Fundamentals Refresher:** Connect directly to core EE concepts (e.g., RLC/machine model, power-angle curve, switching losses).
4. **Slide 5 — Literature Survey Summary:** Overview table/timeline of the \(\ge 7\) selected Q1/Q2 journal papers.
5. **Slide 6–10 — Core Technical Deep Dive:** System block diagram, operating modes, key governing equations (max 2–3 equations per slide), control architecture.
6. **Slide 11–13 — Comparative Results & Trade-Offs:** Vector charts comparing metrics (efficiency, THD, transient overshoot, switching frequency, cost).
7. **Slide 14 — Critical Analysis & Open Challenges:** Honest limitations, hardware constraints, thermal/EMI/standards hurdles (`IEEE 519`, `IEEE 1547`, `IEC 61850`).
8. **Slide 15 — Conclusion & Future Scope:** 3–4 crisp takeaways + possible extension to S8 project work.
9. **Slide 16 — IEEE References:** Full formatted list of all \(\ge 7\) journal papers (use compact 11–12 pt legible layout or split cleanly across 2 slides).
10. **Backup Slides (Hidden / Post-References):** Full derivations, extra parameter tables, simulation waveforms ready only if a committee member asks.

---

### 7. Evaluation Rubric Table (50 Marks Internal — 4+ Faculty Committee)

*(Note: Per MGU regulations, exact sub-weights are finalized by the department's seminar evaluation committee; the matrix below represents the standard university benchmark.)*

| Evaluation Criterion | Max Marks | Excellent (85–100%) | Good (70–84%) | Satisfactory (50–69%) | Needs Improvement (<50%) |
| --- | :---: | --- | --- | --- | --- |
| **1. Extent & Quality of Literature Survey** | **10** | \(\ge 7\) latest Q1/Q2 journal papers critically synthesized in a matrix; clear research gap | 7 recent journal papers summarized with minor comparison | Meets count but mixes weak/older sources; descriptive only | Fewer than 7 journal papers or web/blog citations |
| **2. Fundamentals & Technical Depth** | **12** | Accurate derivations, models, assumptions, units, and standards cited fluently | Correct technical explanation with minor equation slips | Surface-level overview; skips governing math | Conceptual errors in core EE fundamentals |
| **3. Slide Design & Visual Clarity** | **8** | Clean vector diagrams, \(\ge 24\) pt body text, crisp plots, consistent theme | Readable slides, occasional text density | Heavy bullet walls or blurry pasted screenshots | Cluttered, unreadable, inconsistent formatting |
| **4. Oral Delivery & Time Management** | **8** | Finishes in 17–19 min; poised eye contact; zero reading off slides | Good pace; slightly rushed or reading notes occasionally | Over/under time by >3 min; monotone delivery | Reads slides verbatim; misses time limit badly |
| **5. Committee Q&A Defense & Clarification** | **7** | Direct, reasoned answers; honestly acknowledges open unknowns; connects to basics | Answers core questions correctly; minor hesitation | Partial answers needing committee hints | Unable to justify own slides or citations |
| **6. Bona Fide Report & Written Q&A Log** | **5** | Complete LaTeX/formatted report, IEEE bibliography, **thorough answers to all asked questions** | Neat report with brief Q&A responses | Missing supplementary details or weak formatting | Incomplete Q&A log or missing references |
| **Total Internal Marks** | **50** | **Pass threshold: \(\ge 25 / 50\) (50%)** | | | |

---

### 8. Bona Fide Seminar Report & LaTeX Template Structure

#### Mandatory Report Sequence (Retained for S8 Viva-Voce)
1. **Cover Page & Title Page** (college crest, MGU affiliation, `EE 010 709`, academic year)
2. **Bona Fide Certificate** (signed by Seminar Guide, Seminar Coordinator, and HoD)
3. **Acknowledgement & Abstract** (200–300 words structured abstract)
4. **Table of Contents, List of Figures, List of Tables, List of Abbreviations**
5. **Chapter 1: Introduction** (background, motivation, scope, objectives)
6. **Chapter 2: Literature Review** (structured synthesis matrix of \(\ge 7\) high-impact journal papers)
7. **Chapter 3: Fundamentals & System Architecture** (block diagrams, mathematical models, operating principles)
8. **Chapter 4: Critical Comparative Analysis & Case Studies** (plots, trade-offs, standards compliance)
9. **Chapter 5: Conclusion, Applications & Future Scope**
10. **Appendix A: Presentation Slides** (2–4 slides per page handout)
11. **Appendix B: Record of Committee Q&A and Detailed Answers** *(explicitly mandated by MGU!)*
12. **References** (IEEE numbered format `[1]`–`[N]`)

#### Ready-to-Compile LaTeX Skeleton (`main.tex`)
```latex
\documentclass[12pt,a4paper,oneside]{report}
\usepackage[margin=1in]{geometry}
\usepackage{graphicx,booktabs,amsmath,amssymb,hyperref,cite,array,caption}
\usepackage{setspace}\onehalfspacing

\begin{document}
\begin{titlepage}
  \centering
  {\Large\bfseries Seminar Report on\\[0.4cm]}
  {\huge\bfseries Title of Your EE 010 709 Seminar\\[1.2cm]}
  Submitted in partial fulfillment for the award of B.Tech in Electrical \& Electronics Engineering\\
  Mahatma Gandhi University (2010 Scheme)\\[1.5cm]
  \textbf{Submitted by:} Student Name (Reg. No.) \\
  \textbf{Guided by:} Prof. Guide Name, Dept. of EEE \\[1cm]
  \today
\end{titlepage}

\pagenumbering{roman}
\chapter*{Abstract}
% 200-300 words summarizing motivation, 7+ reviewed papers, key comparison, conclusion.
\tableofcontents \listoffigures \listoftables
\clearpage \pagenumbering{arabic}

\chapter{Introduction}
\chapter{Literature Review}      % Include synthesis matrix table using booktabs
\chapter{System Architecture and Theoretical Fundamentals}
\chapter{Comparative Performance Analysis}
\chapter{Conclusion and Future Scope}

\appendix
\chapter{Seminar Presentation Slides}
\chapter{Questions Asked and Detailed Clarifications}
\section*{Q1: [Exact question asked by committee member]}
\noindent\textbf{Answer:} Complete, equation-backed response with citation~\cite{paper1}.

\bibliographystyle{IEEEtran}
\bibliography{refs}              % Contains >= 7 high-impact journal entries
\end{document}
```
Compile command sequence: `pdflatex main && bibtex main && pdflatex main && pdflatex main`.

---

### 9. Academic Integrity & Pre-Defense Presentation Checklist

- **Plagiarism Hygiene:** Paraphrase every paragraph in your own technical voice; keep similarity index **\(< 15\%\)** (excluding references/quotes). Cite adapted figures explicitly in the caption: *"Adapted from [3]"*.
- **T-7 Days:** Confirm \(\ge 7\) Q1/Q2 journal papers are finalized in `refs.bib`; send full slide deck PDF to guide for technical review.
- **T-3 Days:** Conduct **two timed dry runs** (stopwatch set to 18:00 min); trim dense text slides; verify every axis label, legend, and equation symbol.
- **T-1 Day:** Export backup **PDF** alongside `.pptx` (in case fonts/equations break on the seminar hall PC); verify USB drive + cloud copy; print 1–2 handout copies for reference; carry a notepad to **record every Q&A question verbatim**.
- **T-0 Hour:** Check projector aspect ratio (`16:9` vs `4:3`), laser pointer/clicker, font contrast under bright room lighting, and assign a classmate to jot down exact questions during Q&A so you don't miss anything for Appendix B!

---

### 10. Committee Viva-Voce Q&A Bank (With Model Answers)

1. **Why did you select this topic, and how does it connect to core EEE courses?**
   *Model framing:* Link directly to a concrete industry bottleneck and name 2–3 MGU courses (e.g., Power Electronics, Modern Control Theory, Power Systems) whose fundamentals underpin the topic.
2. **Which paper among your references is your primary base paper, and why?**
   *Model framing:* Cite the exact journal/year/IF, summarize its core contribution, and explain why it offers the strongest experimental or analytical validation.
3. **What is the difference between a journal paper and a conference paper? Did all 7 meet MGU's rule?**
   *Model framing:* Journals undergo rigorous multi-round peer review, carry full proofs/experiments, and have indexed Impact Factors; confirm clearly that at least 7 references are SCIE/Scopus-indexed international journals.
4. **Show me where the main equation on Slide X comes from—what happens if parameter \(Y\) doubles?**
   *Model framing:* Derive/sketch the proportionality on the whiteboard immediately and interpret physically (e.g., higher switching frequency lowers filter inductance \(L\) but raises switching loss \(P_{sw} \propto f_{sw}\)).
5. **What is the single biggest trade-off or limitation in the state of the art?**
   *Model framing:* Never claim a technology has "no disadvantages"; discuss cost, thermal management, compute burden, EMI, protection coordination, or grid-code compliance.
6. **What international standards govern this application?**
   *Model framing:* Reference relevant standards accurately (e.g., `IEEE 519` harmonics, `IEEE 1547` DER interconnection, `IEC 61000` EMC, `IS 732` wiring, `IEC 61850` substation comms).
7. **How could this seminar realistically translate into a Semester 7/8 hardware or simulation project?**
   *Model framing:* Propose a scaled-down prototype/MATLAB-Simulink benchmark with realistic power rating, controller hardware (DSP/STM32/Arduino), and measurable test metric.
8. **If an author reports 98% efficiency, under what load condition was that measured?**
   *Model framing:* Distinguish **peak efficiency** from **weighted/CEC/European efficiency**; note whether auxiliary driver/cooling power was excluded.
9. **Are the simulation assumptions in paper `[k]` realistic for Indian grid conditions?**
   *Model framing:* Discuss voltage unbalance, higher grid impedance (weak grid), ambient temperature (`40–50 °C` derating), and frequency excursions (`49.9–50.05 Hz` / IEGC band).
10. **What question did you struggle with while reading these papers, and how did you resolve it?**
    *Model framing:* Demonstrate intellectual honesty—explain how you traced a secondary citation or ran a quick Octave/MATLAB sanity check.

## Notes & Resources

- **Reference Managers:** Use **Zotero** or **JabRef** to auto-export clean `IEEEtran` BibTeX entries (`refs.bib`) from DOI numbers.
- **Formatting Tool:** **Overleaf** or local TeX Live with `IEEEtran` bibliography style; plot vector charts via MATLAB (`exportgraphics(..., 'fig.pdf')`), Python (`matplotlib` SVG/PDF), or TikZ/PGFPlots.
