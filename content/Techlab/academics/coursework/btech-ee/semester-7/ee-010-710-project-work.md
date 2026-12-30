---
title: "EE 010 710 — Project Work"
linkTitle: "Project Work"
weight: 150
description: "MGU B.Tech EE (2010 Scheme) · Semester 7 · EE 010 710 — Project Work (1 credits)."
tags: ["B.Tech EE", "Semester 7", "Project", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 710`
- **Semester:** Semester 7
- **Category:** Project
- **Credits:** 1
- **Teaching Scheme:** 1 hour practical per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 91–92)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

Project work, in general, means design and development of a system with clearly specified objectives.
The project is intended to be a challenge to intellectual and innovative abilities and to give students the
opportunity to synthesize and apply the knowledge and analytical skills learned in the different
disciplines.

The project shall be a prototype; backed by analysis and simulation etc. No project can be deemed to be
complete without having an assessment of the extent to which the objectives are met. This is to be done
through proper test and evaluation, in the case of developmental work, or through proper reviews in the
case of experimental investigations.

- The project work has to be started in the seventh semester and to be continued on to eighth
semester.
- Project work is to be done by student groups. Maximum of four students only are permitted in
any one group.
- Projects are expected to be proposed by the students. They may also be proposed by faculty
member (Guide) or jointly by student and faculty member.
- Students are expected to finalise project themes/titles with the assistance of an identified faculty
member as project guide during the first week of the seventh semester.

The progress from concept to final implementation and testing, through problem definition and the
selection of alternative solutions is monitored. Students build self confidence, demonstrate independence,
and develop professionalism by successfully completing the project.

Each student shall maintain a project work book. At the beginning of the project, students are required to
submit a project plan in the project book. The plan should not exceed 600 words but should cover the
following matters.

™ Relevance of the project proposed
™ Literature survey
™ Objectives
™ Statement of how the objectives are to be tackled
™ Time schedule
™ Cost estimate

These proposals are to be screened by the evaluation committee (EC- minimum of 3 faculty members
including the guide) constituted by the head of department, which will include a Chairman and the EC
will evaluates the suitability and feasibility of the project proposal. The EC can accept, accept with
modification, request a resubmission, or reject a project proposal.
Every activity done as part of project work is to be recorded in the project book, as and when it is done.
Project guide shall go through these records periodically, and give suggestions/comments in writing in the
same book.

The students have to submit an interim report, along with project work book showing details of the work
carried out by him/her and a power point presentation at the end of the 7th semester to EC. The EC can
accept, accept with modification, request a resubmission, or extension of the project.

The student's internal marks for project will be out of 50, in which 30 marks will be based on
day to day performance assessed by the guide. Balance 20 marks will be awarded based on the
presentation of the project by the students before an evaluation committee consists of a minimum
of 3 faculty members including the guide.
For Project, the minimum for a pass shall be 50% of the total marks assigned to the Project
work.

---

## University Execution Handbook (Phase I — Semester 7)

### 1. MGU Regulation Summary & Team Governance

| Parameter | MGU 2010 Scheme Rule | Execution Standard |
| --- | --- | --- |
| Continuity | Starts in **S7**, continues into **S8** | S7 = Feasibility, Modeling, Simulation & Preliminary Design; S8 = Hardware Build, Testing & Validation |
| Group Size | **Maximum 4 students** per group | Define explicit ownership matrix (Power Stage / Control Firmware / PCB & Sensors / Documentation & Test) |
| Title Finalisation | **Week 1** of Semester 7 | Lock problem domain and faculty guide in Week 1 before procurement delays begin |
| Proposal Screening | **EC \(\ge 3\) faculty** (incl. Chairman & Guide) | Outcomes: *Accept*, *Accept with Modification*, *Resubmit*, or *Reject* |
| Individual Record | **Project Work Book** (one per student!) | Dated entries + weekly/biweekly signed guide remarks |
| Internal Evaluation | **50 marks** (min. pass: **25/50**, i.e. 50%) | **30 marks** Guide day-to-day + **20 marks** End-S7 EC Presentation & Interim Report |

> **Critical Individual Accountability:** Although hardware and simulations are shared by the team, **each student must maintain their own Project Work Book** documenting their specific technical tasks, calculations, test failures, and code commits. Guides grade the 30-mark component *individually*.

---

### 2. Systems Engineering V-Model Lifecycle (S7 Phase I vs S8 Phase II)

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="p710v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="380" y="22" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">EE Capstone Project V-Model (Phase I: Semester 7 &#8594; Phase II: Semester 8)</text>
  <!-- Divider -->
  <line x1="380" y1="38" x2="380" y2="232" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="6,4"/>
  <text x="195" y="45" font-size="10.5" fill="#3b82f6" font-weight="700" text-anchor="middle">PHASE I — SEMESTER 7 (EE 010 710)</text>
  <text x="565" y="45" font-size="10.5" fill="#10b981" font-weight="700" text-anchor="middle">PHASE II — SEMESTER 8 (IMPLEMENTATION)</text>

  <!-- Left descending arm (S7) -->
  <rect x="26" y="60" width="150" height="36" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.7"/>
  <text x="101" y="82" font-size="9.5" fill="currentColor" font-weight="600" text-anchor="middle">1. Problem &amp; Objectives</text>

  <rect x="92" y="108" width="158" height="36" rx="5" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.7"/>
  <text x="171" y="130" font-size="9.5" fill="currentColor" font-weight="600" text-anchor="middle">2. System Specs &amp; Alternatives</text>

  <rect x="166" y="156" width="170" height="36" rx="5" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.7"/>
  <text x="251" y="178" font-size="9.5" fill="currentColor" font-weight="600" text-anchor="middle">3. Modeling, Sim &amp; Sizing</text>

  <!-- Bottom vertex: Fabrication / Coding -->
  <rect x="292" y="202" width="176" height="34" rx="6" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="380" y="223" font-size="9.5" fill="#ef4444" font-weight="700" text-anchor="middle">PCB, Power Build &amp; Firmware</text>

  <!-- Right ascending arm (S8) -->
  <rect x="424" y="156" width="170" height="36" rx="5" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.7"/>
  <text x="509" y="178" font-size="9.5" fill="currentColor" font-weight="600" text-anchor="middle">4. Unit / Bench Sub-Testing</text>

  <rect x="510" y="108" width="158" height="36" rx="5" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.7"/>
  <text x="589" y="130" font-size="9.5" fill="currentColor" font-weight="600" text-anchor="middle">5. Full Prototype Integration</text>

  <rect x="584" y="60" width="150" height="36" rx="5" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.8"/>
  <text x="659" y="82" font-size="9.5" fill="currentColor" font-weight="700" text-anchor="middle">6. Objective Validation</text>

  <!-- Horizontal verification dashed arrows -->
  <line x1="176" y1="78" x2="582" y2="78" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2" stroke-dasharray="4,3" marker-end="url(#p710v)"/>
  <line x1="250" y1="126" x2="508" y2="126" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2" stroke-dasharray="4,3" marker-end="url(#p710v)"/>
  <line x1="336" y1="174" x2="422" y2="174" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2" stroke-dasharray="4,3" marker-end="url(#p710v)"/>
  <!-- Descent/ascent arrows -->
  <line x1="101" y1="96" x2="118" y2="108" stroke="currentColor" stroke-width="1.4" marker-end="url(#p710v)"/>
  <line x1="171" y1="144" x2="195" y2="156" stroke="currentColor" stroke-width="1.4" marker-end="url(#p710v)"/>
  <line x1="270" y1="192" x2="310" y2="202" stroke="currentColor" stroke-width="1.4" marker-end="url(#p710v)"/>
  <line x1="450" y1="202" x2="490" y2="192" stroke="currentColor" stroke-width="1.4" marker-end="url(#p710v)"/>
  <line x1="560" y1="156" x2="584" y2="144" stroke="currentColor" stroke-width="1.4" marker-end="url(#p710v)"/>
  <line x1="635" y1="108" x2="650" y2="96" stroke="currentColor" stroke-width="1.4" marker-end="url(#p710v)"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1: Systems engineering V-model aligning Phase-I (S7) analytical design steps directly to Phase-II (S8) verification and acceptance tests.</figcaption></figure>

---

### 3. IEEE Literature-Review & Concept-Selection Workflow

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="p710l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="380" y="22" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">Engineering Literature Survey &#8594; Gap Analysis &#8594; Concept Selection Workflow</text>
  <rect x="20" y="58" width="128" height="66" rx="7" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="84" y="84" font-size="10.2" fill="#3b82f6" font-weight="700" text-anchor="middle">1. Stakeholder Need</text>
  <text x="84" y="102" font-size="8.8" fill="currentColor" text-anchor="middle">Pain point, ratings,</text>
  <text x="84" y="114" font-size="8.8" fill="currentColor" text-anchor="middle">cost &amp; safety bounds</text>
  <line x1="148" y1="91" x2="174" y2="91" stroke="currentColor" stroke-width="1.6" marker-end="url(#p710l)"/>

  <rect x="176" y="58" width="134" height="66" rx="7" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="243" y="84" font-size="10.2" fill="#10b981" font-weight="700" text-anchor="middle">2. IEEE &amp; Standards</text>
  <text x="243" y="102" font-size="8.8" fill="currentColor" text-anchor="middle">IEEE Xplore, patents,</text>
  <text x="243" y="114" font-size="8.8" fill="currentColor" text-anchor="middle">IEC / IEEE / IS codes</text>
  <line x1="310" y1="91" x2="336" y2="91" stroke="currentColor" stroke-width="1.6" marker-end="url(#p710l)"/>

  <rect x="338" y="58" width="130" height="66" rx="7" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="403" y="84" font-size="10.2" fill="#f59e0b" font-weight="700" text-anchor="middle">3. Gap Formulation</text>
  <text x="403" y="102" font-size="8.8" fill="currentColor" text-anchor="middle">Existing vs missing</text>
  <text x="403" y="114" font-size="8.8" fill="currentColor" text-anchor="middle">quantitative metric</text>
  <line x1="468" y1="91" x2="494" y2="91" stroke="currentColor" stroke-width="1.6" marker-end="url(#p710l)"/>

  <rect x="496" y="58" width="122" height="66" rx="7" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="557" y="84" font-size="10.2" fill="#8b5cf6" font-weight="700" text-anchor="middle">4. 3 Alternatives</text>
  <text x="557" y="102" font-size="8.8" fill="currentColor" text-anchor="middle">Topologies / control</text>
  <text x="557" y="114" font-size="8.8" fill="currentColor" text-anchor="middle">schemes compared</text>
  <line x1="618" y1="91" x2="644" y2="91" stroke="currentColor" stroke-width="1.6" marker-end="url(#p710l)"/>

  <rect x="646" y="58" width="96" height="66" rx="7" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="694" y="84" font-size="10.2" fill="#ef4444" font-weight="700" text-anchor="middle">5. Pugh Select</text>
  <text x="694" y="102" font-size="8.8" fill="currentColor" text-anchor="middle">Final design</text>
  <text x="694" y="114" font-size="8.8" fill="currentColor" text-anchor="middle">baseline</text>

  <text x="380" y="160" font-size="10" fill="currentColor" text-anchor="middle">Every objective must be SMART: Specific, Measurable (with units), Achievable in S8, Relevant, and Time-bound.</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2: From real-world need and IEEE prior art to an objectively justified project architecture.</figcaption></figure>

#### Pugh Decision Matrix (Justifying Selected Alternative vs Rejected Concepts)
*Scale: `+1` better than baseline, `0` equal to baseline, `-1` worse than baseline.*

| Engineering Criterion | Weight | Baseline (Concept A) | Concept B | Concept C |
| --- | :---: | :---: | :---: | :---: |
| Efficiency / Performance Target | 0.30 | 0 | +1 | +1 |
| Component Cost (within INR budget) | 0.25 | 0 | 0 | \(-1\) |
| Local Availability / Lead Time | 0.20 | 0 | +1 | \(-1\) |
| Safety, Isolation & Maintainability | 0.15 | 0 | +1 | 0 |
| Simulation & Firmware Feasibility | 0.10 | 0 | 0 | +1 |
| **Weighted Net Score** | **1.00** | **0.00** | **+0.70 (Select)** | **−0.05 (Reject)** |

#### Writing Measurable Objectives (Weak vs Strong)
- **Weak:** *"To design a smart solar inverter."* (Cannot be objectively tested!)
- **Strong:** *"To design, simulate (MATLAB/Simulink), and build a 500 W single-phase grid-tied inverter achieving \(\eta \ge 94\%\), current \(\text{THD} < 5\%\) (`IEEE 519`), and MPPT tracking efficiency \(\ge 98\%\) under step irradiance changes."*

---

### 4. The 600-Word Project Plan & Project Work Book Protocol

#### Mandatory 600-Word Project Plan Template (Check word count \(\le 600\)!)

| Mandatory MGU Heading | Word Budget | What the EC Checks |
| --- | :---: | --- |
| **1. Relevance of the project proposed** | ~100 words | Concrete social/industrial/grid problem, target user, why it matters today |
| **2. Literature survey** | ~130 words | Cite 5–8 recent IEEE/SCIE papers or standards; highlight exact unresolved gap |
| **3. Objectives** | ~80 words | 3–5 bulleted **measurable** objectives with numerical targets & units |
| **4. Statement of how objectives are to be tackled** | ~160 words | Block diagram summary, modeling/simulation tools, hardware platform, test plan |
| **5. Time schedule** | ~70 words | Condensed S7 (Phase I) + S8 (Phase II) milestone table/bar chart |
| **6. Cost estimate** | ~60 words | Realistic itemized budget in INR (`₹`) including 15–20% spare/contingency |

#### Project Work Book Weekly Entry Template *(One Book Per Student)*

| Date | Tasks Completed (with quantitative evidence) | Issues / Blockers | Next Week Plan | Guide Signature & Written Remarks |
| --- | --- | --- | --- | --- |
| `12-Aug` | Completed MATLAB boost converter open-loop model; ripple \(\Delta I_L = 0.8\text{ A}\) | Switch ringing at 50 kHz | Add RC snubber + closed-loop PI | *Signed: Reduce L core loss; check datasheet.* |
| `19-Aug` | Tuned PI controller (\(K_p=0.12, K_i=14\)); \(t_s = 18\text{ ms}\) | ADC scaling overflow risk | Design voltage divider + clamp | *Signed: Proceed to BOM freeze.* |

#### EC Proposal Screening Outcomes
- **Accept:** Proceed immediately to detailed modeling and component procurement.
- **Accept with Modification:** Incorporate EC's technical/rating/scope changes in the Work Book before Week 4.
- **Resubmit:** Revise objectives/feasibility and face EC re-review within 7 days.
- **Reject:** Propose a fresh feasible topic immediately with guide approval.

---

### 5. Phase-I Gantt Chart, Milestones & Risk Register (Weeks 1–14)

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 278" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">EE 010 710 Phase-I (Semester 7) Project Gantt Chart &amp; Review Gates</text>
  <!-- Timeline W1..W14 -->
  <line x1="214" y1="42" x2="732" y2="42" stroke="currentColor" stroke-width="1.2"/>
  <text x="232" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W1</text>
  <text x="269" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W2</text>
  <text x="306" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W3</text>
  <text x="343" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W4</text>
  <text x="380" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W5</text>
  <text x="417" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W6</text>
  <text x="454" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W7</text>
  <text x="491" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W8</text>
  <text x="528" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W9</text>
  <text x="565" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W10</text>
  <text x="602" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W11</text>
  <text x="639" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W12</text>
  <text x="676" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W13</text>
  <text x="713" y="38" font-size="8.5" fill="currentColor" text-anchor="middle">W14</text>
  <line x1="214" y1="42" x2="214" y2="246" stroke="currentColor" stroke-opacity="0.25"/>
  <line x1="362" y1="42" x2="362" y2="246" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
  <line x1="510" y1="42" x2="510" y2="246" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
  <line x1="658" y1="42" x2="658" y2="246" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3,3"/>
  <line x1="732" y1="42" x2="732" y2="246" stroke="currentColor" stroke-opacity="0.25"/>

  <text x="204" y="64" font-size="9.5" fill="currentColor" text-anchor="end">Team, Guide &amp; Title Finalisation</text>
  <rect x="214" y="52" width="42" height="17" rx="4" fill="#ef4444"/>

  <text x="204" y="88" font-size="9.5" fill="currentColor" text-anchor="end">Lit Survey + 600-Word Plan</text>
  <rect x="232" y="76" width="90" height="17" rx="4" fill="#3b82f6"/>

  <text x="204" y="112" font-size="9.5" fill="currentColor" text-anchor="end">EC Proposal Screening (Gate 1)</text>
  <rect x="304" y="100" width="38" height="17" rx="4" fill="#f59e0b"/>

  <text x="204" y="136" font-size="9.5" fill="currentColor" text-anchor="end">System Sizing &amp; Analytical Design</text>
  <rect x="324" y="124" width="112" height="17" rx="4" fill="#8b5cf6"/>

  <text x="204" y="160" font-size="9.5" fill="currentColor" text-anchor="end">MATLAB/Simulink/PSpice Validation</text>
  <rect x="398" y="148" width="166" height="17" rx="4" fill="#10b981"/>

  <text x="204" y="184" font-size="9.5" fill="currentColor" text-anchor="end">Schematic, PCB Layout &amp; BOM</text>
  <rect x="510" y="172" width="110" height="17" rx="4" fill="#3b82f6"/>

  <text x="204" y="208" font-size="9.5" fill="currentColor" text-anchor="end">Initial Component Order / Sub-Tests</text>
  <rect x="546" y="196" width="110" height="17" rx="4" fill="#f59e0b"/>

  <text x="204" y="232" font-size="9.5" fill="currentColor" text-anchor="end">Interim Report &amp; EC Defense</text>
  <rect x="638" y="220" width="94" height="17" rx="4" fill="#10b981"/>

  <text x="473" y="264" font-size="9.3" fill="currentColor" text-anchor="middle">Key Gates: W1 Title Freeze &#160;|&#160; W3 Proposal EC &#160;|&#160; W6 Mid-Term Guide Check &#160;|&#160; W10 Simulation Freeze &#160;|&#160; W14 Final S7 EC</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3: Phase-I 14-week Gantt roadmap integrating MGU checkpoints and early hardware lead-time risk mitigation.</figcaption></figure>

#### Project Risk Register Template

| Risk ID | Risk Description | Likelihood | Impact | Mitigation / Contingency Plan |
| :---: | --- | :---: | :---: | --- |
| R1 | Long lead time / out-of-stock specialized IC or sensor | High | High | Freeze BOM by W10; select pin-compatible backups & order in S7 |
| R2 | Simulation diverges or solver instability | Medium | Medium | Verify open-loop plant first; use `ode23t`/`ode15s` with realistic parasitics |
| R3 | High-voltage / thermal damage during S8 bring-up | Medium | High | Use isolated gate drivers, current-limited bench PSU, fast fuses & variac |
| R4 | Uneven team contribution / missing logbooks | Medium | Medium | Weekly task board + mandatory signed individual Work Book checks |

---

### 6. Reference Prototype Architecture, BOM & Safety Engineering

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 210" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="p710a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="370" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Typical EE Hardware Prototype Architecture (Power Stage + Isolated Control)</text>
  <!-- Power path -->
  <rect x="24" y="48" width="110" height="54" rx="6" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="79" y="72" font-size="10" fill="#ef4444" font-weight="700" text-anchor="middle">Source &amp; Fuse</text>
  <text x="79" y="88" font-size="8.8" fill="currentColor" text-anchor="middle">PV / Mains / Batt</text>
  <line x1="134" y1="75" x2="178" y2="75" stroke="#ef4444" stroke-width="2" marker-end="url(#p710a)"/>

  <rect x="180" y="48" width="160" height="54" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="260" y="72" font-size="10.2" fill="#f59e0b" font-weight="700" text-anchor="middle">Power Converter Stage</text>
  <text x="260" y="88" font-size="8.8" fill="currentColor" text-anchor="middle">MOSFET/IGBT + LC Filter</text>
  <line x1="340" y1="75" x2="386" y2="75" stroke="#ef4444" stroke-width="2" marker-end="url(#p710a)"/>

  <rect x="388" y="48" width="128" height="54" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="452" y="72" font-size="10" fill="#10b981" font-weight="700" text-anchor="middle">Protection &amp; Relay</text>
  <text x="452" y="88" font-size="8.8" fill="currentColor" text-anchor="middle">OCP / OVP / E-Stop</text>
  <line x1="516" y1="75" x2="564" y2="75" stroke="#ef4444" stroke-width="2" marker-end="url(#p710a)"/>

  <rect x="566" y="48" width="144" height="54" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="638" y="72" font-size="10.2" fill="#3b82f6" font-weight="700" text-anchor="middle">Load / Grid / Motor</text>
  <text x="638" y="88" font-size="8.8" fill="currentColor" text-anchor="middle">Instrumented Output</text>

  <!-- Control & isolation bottom -->
  <rect x="180" y="138" width="136" height="50" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="248" y="160" font-size="10" fill="#8b5cf6" font-weight="700" text-anchor="middle">Isolated Gate Driver</text>
  <text x="248" y="176" font-size="8.8" fill="currentColor" text-anchor="middle">Optocoupler / Dead-time</text>
  <line x1="248" y1="138" x2="248" y2="104" stroke="#8b5cf6" stroke-width="1.6" marker-end="url(#p710a)"/>

  <rect x="356" y="138" width="148" height="50" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="430" y="160" font-size="10" fill="#3b82f6" font-weight="700" text-anchor="middle">MCU / DSP Controller</text>
  <text x="430" y="176" font-size="8.8" fill="currentColor" text-anchor="middle">STM32 / C2000 / ESP32</text>
  <line x1="356" y1="163" x2="318" y2="163" stroke="#8b5cf6" stroke-width="1.6" marker-end="url(#p710a)"/>

  <rect x="544" y="138" width="166" height="50" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="627" y="160" font-size="10" fill="#10b981" font-weight="700" text-anchor="middle">Sensors &amp; Conditioning</text>
  <text x="627" y="176" font-size="8.8" fill="currentColor" text-anchor="middle">Hall I / Isolated V / Filter</text>
  <path d="M638 102 L638 136" fill="none" stroke="#10b981" stroke-width="1.5" marker-end="url(#p710a)"/>
  <line x1="544" y1="163" x2="506" y2="163" stroke="#10b981" stroke-width="1.6" marker-end="url(#p710a)"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4: Clean galvanic-isolation template separating high-energy power paths from low-voltage sensing and digital control.</figcaption></figure>

#### Bill of Materials (BOM) & Cost Estimate Template (INR)

| Sl. No. | Subsystem | Component / Part No. | Key Rating | Qty | Unit Cost (₹) | Total (₹) | Lead Time |
| :---: | --- | --- | --- | :---: | :---: | :---: | :---: |
| 1 | Controller | STM32F4 / TI C2000 / ESP32 DevKit | 3.3 V, PWM + ADC | 2 | 1,200 | 2,400 | 3 days |
| 2 | Power Stage | Power MOSFETs + Heatsinks + Gate Driver | 2× nominal V/I margin | 4 | 450 | 1,800 | 1 week |
| 3 | Magnetics | Inductor / Ferrite Core / Transformer | Peak \(I_{\text{sat}}\) margin 30% | 1 | 1,600 | 1,600 | 1 week |
| 4 | Sensing | Hall Current Sensor + Voltage Transducer | Isolated, \(\pm 1\%\) accuracy | 2 | 650 | 1,300 | 5 days |
| 5 | PCB & Enclosure | 2-layer FR4 PCB, Fuse, Terminals, Box | Creepage per IPC-2221 | 1 | 2,400 | 2,400 | 2 weeks |
| 6 | Contingency | Spare semiconductors, passives (20%) | — | — | — | 1,900 | — |
| | **Total** | | | | | **₹11,400** | |

#### Electrical Design & Safety Margin Checklist
- **Voltage/Current Derating:** Select switches rated \(\ge 1.5\text{–}2\times\) peak voltage and \(\ge 2\times\) RMS/peak current.
- **Galvanic Isolation:** Keep isolated ground planes separate for mains/HV power vs microcontroller USB debug grounds (always use isolated probes or differential probes on DSOs!).
- **Standards Compliance:** `IPC-2221` PCB clearance/creepage, `IS 732` earthing/wiring, `IEEE 519` harmonic limits (grid-connected), `IEC 60364` overcurrent protection.

---

### 7. Evaluation Rubric Table (50 Marks Internal — Guide 30 + EC 20)

| Assessment Component | Max Marks | Excellent (85–100%) | Good (70–84%) | Satisfactory (50–69%) | Needs Improvement (<50%) |
| --- | :---: | --- | --- | --- | --- |
| **A. Day-to-Day Guide Assessment (Individual)** | **30** | | | | |
| A1. Project Work Book Regularity & Documentation | 8 | Weekly dated entries, calculations, plots & action closures | Mostly regular with minor gaps | Sparse entries before deadlines | Missing/backfilled logbook |
| A2. Technical Initiative & Problem Solving | 10 | Independently models, debugs & iterates designs | Solves issues with moderate guidance | Needs frequent step-by-step prompting | Minimal technical contribution |
| A3. Simulation / Design Execution Progress | 8 | Verified models, parameter sensitivity, BOM & schematics frozen | Core simulation working | Partial/unverified simulation | No runnable model |
| A4. Teamwork & Schedule Discipline | 4 | Meets every milestone; communicates blockers early | Generally timely | Minor slips | Misses gates repeatedly |
| **B. End-S7 EC Presentation & Interim Report** | **20** | | | | |
| B1. Problem Clarity, Literature Gap & Objectives | 5 | Crisp gap, SMART metrics, justified alternative selection | Clear scope & decent survey | Broad or vague objectives | Weak justification |
| B2. Simulation Results & Feasibility Analysis | 6 | Validated waveforms, losses/sizing math, realistic BOM | Good preliminary results | Basic results without error checks | Missing technical evidence |
| B3. Interim Report Quality & Formatting | 4 | Clean LaTeX/IEEE structure, citations, specs & appendices | Well organized minor typos | Incomplete chapters or formatting | Poorly structured |
| B4. Presentation & Q&A Defense (EC \(\ge 3\) faculty) | 5 | Confident, time-bound, answers across team members | Clear answers with slight hesitation | Uneven team defense | Unable to explain own design |
| **Total Internal Marks (Phase I)** | **50** | **Pass threshold: \(\ge 25 / 50\) (50%)** | | | |

---

### 8. Interim Report & LaTeX Template Structure (End of Semester 7)

#### Mandatory Interim Report Sequence
1. Cover Page, Bona Fide Certificate, Acknowledgement, Abstract (250 words)
2. Table of Contents, List of Figures, List of Tables, List of Symbols & Abbreviations
3. **Chapter 1: Introduction** — Context, problem statement, relevance, measurable objectives, scope & constraints
4. **Chapter 2: Literature Survey** — Prior-art review (IEEE/SCIE papers + standards), synthesis table, identified gap
5. **Chapter 3: System Architecture & Design Methodology** — Alternatives evaluated (Pugh matrix), chosen block diagram, component sizing equations
6. **Chapter 4: Preliminary Modelling & Simulation Results** — MATLAB/Simulink/PSpice setups, plots, efficiency/THD/response verification vs target specs
7. **Chapter 5: Phase-II (S8) Implementation Plan** — Detailed BOM, PCB/hardware fabrication plan, safety & test protocol, S8 Gantt chart
8. **Appendices:** Approved 600-word Project Plan, Key Component Datasheets Summary, Simulation Code/Netlists
9. **References** (`IEEEtran` numbered style)

#### Minimal LaTeX Skeleton (`interim_report.tex`)
```latex
\documentclass[12pt,a4paper,oneside]{report}
\usepackage[margin=1in]{geometry}
\usepackage{graphicx,booktabs,amsmath,amssymb,cite,hyperref,array}
\usepackage{setspace}\onehalfspacing

\begin{document}
\begin{titlepage}
  \centering
  {\Large\bfseries Phase-I Interim Project Report\\[0.4cm]}
  {\huge\bfseries Project Title Here\\[1.2cm]}
  Course: \textbf{EE 010 710 — Project Work} (MGU 2010 Scheme, Semester 7)\\[1cm]
  \textbf{Group Members:} Name 1 (Reg.), Name 2 (Reg.), Name 3 (Reg.), Name 4 (Reg.)\\[0.4cm]
  \textbf{Project Guide:} Prof. Guide Name, Dept. of EEE\\[1cm]
  \today
\end{titlepage}

\pagenumbering{roman}
\chapter*{Abstract}
\tableofcontents \listoffigures \listoftables
\clearpage \pagenumbering{arabic}

\chapter{Introduction}
\chapter{Literature Survey}
\chapter{System Design and Alternative Selection}
\chapter{Simulation Setup and Preliminary Results}
\chapter{Bill of Materials and Semester 8 Plan}
\appendix
\chapter{Approved 600-Word Project Plan}
\chapter{Key Simulation Parameters and Code}

\bibliographystyle{IEEEtran}
\bibliography{project_refs}
\end{document}
```

---

### 9. Pre-EC Defense Checklist & S7→S8 Handover Gate

- [ ] **All team members** carry individually signed Project Work Books (no missing dates or empty remarks).
- [ ] **Approved 600-word plan** attached inside Work Book and Interim Report Appendix.
- [ ] **Live simulation backup** recorded as screenshots/short video in case projector PC lacks MATLAB/PSpice.
- [ ] **Every member presents** roughly equal share of slides and knows the complete block diagram & key sizing equations.
- [ ] **BOM quotes verified** from vendors with realistic delivery lead times before Semester 8 starts.
- [ ] **Explicit S8 Test Plan ready:** list how each S7 objective will be experimentally measured (oscilloscope probe point, power analyzer, load bank, sensor calibration).

---

### 10. Evaluation Committee Viva-Voce Q&A Bank

1. **What exact engineering gap does your project solve compared to off-the-shelf products?**
   *Model answer:* Compare cost, efficiency, footprint, modularity, or grid compliance numerically against a commercial benchmark and cite at least one prior IEEE paper.
2. **Why did you reject the alternative topology/controller?**
   *Model answer:* Point directly to your Pugh decision matrix (e.g., higher switch count, isolated gate-drive complexity, poorer part-load efficiency, or excessive cost).
3. **Show how you sized your inductor / capacitor / transformer / motor.**
   *Model answer:* Write the exact sizing equation on the board (e.g., \(L = \frac{V_{\text{in}} D}{f_{sw}\,\Delta I_L}\)) and justify ripple factor, switching frequency, and saturation margin.
4. **What differences do you expect between your S7 simulation and S8 hardware prototype?**
   *Model answer:* Parasitic inductance/capacitance, MOSFET \(R_{DS(on)}\) heating, diode reverse recovery, ADC quantization noise, dead-time distortion, and sensor offset/drift.
5. **What is your individual contribution to this group project?**
   *Model answer:* State your exact deliverable clearly (e.g., closed-loop controller design + Simulink verification + firmware PWM generation) and back it up with Work Book entries.
6. **Is the INR budget realistic? Which part is the biggest cost/lead-time risk?**
   *Model answer:* Reference itemized BOM quotes, identify single-source components, and note your 15–20% spare/contingency allocation.
7. **How will you protect the circuit and operators during S8 testing?**
   *Model answer:* Isolation transformer / variac bring-up, current-limited PSU, fast fuses, hardware E-stop, differential probe measurement, and thermal cutout checks.
8. **How will you quantitatively prove in S8 that your objectives are met?**
   *Model answer:* Map each SMART objective 1-to-1 to a measurable bench test (instrument, load sweep, pass/fail threshold, and repeatability trials).

## Notes & Resources

- **Version Control & CAD:** Use a shared **GitHub** repo for MATLAB/Simulink scripts, KiCad/Eagle schematics, microcontroller firmware, and LaTeX report sources (commit weekly so contribution history mirrors your Work Book).
- **Recommended Tools:** **MATLAB/Simulink** or **GNU Octave** for control/power simulation; **KiCad** for open-source PCB layout; **LTspice** for switching/analog pre-layout checks; **Overleaf** for collaborative LaTeX reports.
