---
title: "EE 010 805 G04 — Virtual Instrumentation"
linkTitle: "Virtual Instrumentation"
weight: 130
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 805 G04 — Virtual Instrumentation (4 credits)."
tags: ["B.Tech EE", "Semester 8", "Open / Global Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---

{{< katex >}}

- **Course Code:** `EE 010 805 G04`
- **Semester:** Semester 8
- **Category:** Open / Global Elective
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 116–117)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

(Global Elective)

## Objectives

- To impart the basic concepts of Graphical coding using LabVIEW
- To develop understanding about graphical programing and dynamic system control
using tool boxes of LabVIEW.

Pre-requisites: Knowledge required to study this subject (especially any subject previously
studied)

### Module I — (12 Hours)

Basic concept of Virtual instrumentation - Hardware and Software in Virtual
Instrumentation. Virtual instrumentation model.
Introduction to LabVIEW software – Conventional and Graphical Programming-
Advantages - Tool boxes- Front panel, Block diagram and Icon – Functions Palette -
Controls and Indicators – Data flow programming- G code.

### Module II — (12 Hours)

LabVIEW programming – Front panel and Block diagram -VIs and Sub Vis –
Express VI - Different data types . Structures in LabVIEW- For loop, While loop,
Shift registers, tunnels and feedback nodes. Timing inside loops- Communication
between loops - local and Global variables.
Arrays – Two dimensional and three dimensional arrays – Auto indexing- Matrix
operations with arrays- Polymorphism. Clusters – Order of cluster elements-
Assembling and disassembling of clusters. Conversion between clusters and arrays -
error handling. Formula nodes and Mathscript

### Module III — (14 Hours)

MAX software - Data Acquisition using LabVIEW – Specifications of DAQ system-
Classification of signals- Signal conditioning- SCXI- Grounded and floating signal
sources. Measuring systems- Differential Measurement system – Referenced single
ended (RSE) system – Non referenced single ended (NRSE) system – sampling of
signals.
NI-DAQmx - Scales- Tasks. Reading and writing of Digital / Analog signals. Multi
channel acquisition – counting frequency and events. Examples for AC/DC voltage,
current, Power measurement.

### Module IV — (12 Hours)

Instrument control using LabVIEW - VISA – VISA functions. State machines -
Property nodes of Control / indicators – Event structures. RS 232C / RS 485
interfacing- Parallel port interfacing.
String controls and indicators- string functions – converting string value to numbers-
Writing to / reading from spreadsheet files.

### Module V — (10 Hours)

Advanced features of LabVIEW – Notifiers- Semaphore – Queue – Rendezvous-
occurance. Data sockets – Shared Variables-Report generation.

Internal Continuous Assessment (Maximum Marks-50)
60% - Tests (minimum 2)
20% - Assignments (minimum 2) such as home work, problem solving, group discussions, quiz,
literature survey, seminar, term-project, software exercises, etc.
20% - Regularity in the class

Note: One of the assignments shall be simulation of continuous systems using any technical
computing software

## Text Books

1) LabVIEW for every one – Jeffrey Travis, Jim Kring, Pearson Education
2) Virtual Instrumentation using LabVIEW – Jovitha Jerome, PHI Learning
3) Virtual Instrumentation using LabVIEW – Sanjay Gupta & Joseph John,
Mc Graw Hill Publication

---

## Comprehensive Lecture Notes & Worked Problems

**Virtual Instrumentation (VI)** replaces vendor-locked, knob-and-bezel standalone instruments with general-purpose modular acquisition hardware controlled by customizable, PC-hosted **user-defined software**. The engineer owns the measurement pipeline, display, signal processing, logging, and automated test logic.

---

### 1. Virtual Instrumentation Concepts & LabVIEW Environment (Syllabus Module I)

#### 1.1 Conventional vs Virtual Instruments

| Feature | Traditional Standalone Instrument | Virtual Instrument (VI) |
|---|---|---|
| Definition | Vendor-defined (fixed firmware &amp; knobs) | User-defined (software + modular I/O) |
| Scalability | Difficult; requires new box per function | Reconfigurable via software update / SubVIs |
| Data Connectivity | Limited (front panel / USB dump) | Direct PC memory, SQL/CSV logging, TCP/IP |
| Cost per Channel | High (duplicated CPU, screen, PSU) | Low (shared host PC &amp; chassis) |
| Development Speed | Fixed turnkey | Rapid graphical prototyping in **G language** |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="390" y="20" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Virtual Instrumentation (VI) Hardware–Software Layered Model</text>
  <rect x="20" y="64" width="110" height="72" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="75" y="92" text-anchor="middle" font-size="11" font-weight="600" fill="#3b82f6">Physical</text>
  <text x="75" y="108" text-anchor="middle" font-size="11" font-weight="600" fill="#3b82f6">Phenomena</text>
  <text x="75" y="124" text-anchor="middle" font-size="9" fill="currentColor">V, I, Temp, Force</text>
  <line x1="130" y1="100" x2="156" y2="100" stroke="currentColor" stroke-width="1.6"/>
  <polygon points="156,96 163,100 156,104" fill="currentColor"/>
  <rect x="163" y="64" width="108" height="72" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.8"/>
  <text x="217" y="92" text-anchor="middle" font-size="11" font-weight="600" fill="#10b981">Sensors &amp;</text>
  <text x="217" y="108" text-anchor="middle" font-size="11" font-weight="600" fill="#10b981">Transducers</text>
  <text x="217" y="124" text-anchor="middle" font-size="9" fill="currentColor">CT, PT, RTD, LVDT</text>
  <line x1="271" y1="100" x2="297" y2="100" stroke="currentColor" stroke-width="1.6"/>
  <polygon points="297,96 304,100 297,104" fill="currentColor"/>
  <rect x="304" y="64" width="120" height="72" rx="6" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="364" y="90" text-anchor="middle" font-size="11" font-weight="600" fill="#f59e0b">Signal</text>
  <text x="364" y="106" text-anchor="middle" font-size="11" font-weight="600" fill="#f59e0b">Conditioning</text>
  <text x="364" y="123" text-anchor="middle" font-size="9" fill="currentColor">SCXI / Filter / Amp</text>
  <line x1="424" y1="100" x2="450" y2="100" stroke="currentColor" stroke-width="1.6"/>
  <polygon points="450,96 457,100 450,104" fill="currentColor"/>
  <rect x="457" y="64" width="120" height="72" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="517" y="90" text-anchor="middle" font-size="11" font-weight="600" fill="#8b5cf6">DAQ Hardware</text>
  <text x="517" y="106" text-anchor="middle" font-size="10" fill="currentColor">MUX + PGIA + ADC</text>
  <text x="517" y="123" text-anchor="middle" font-size="9" fill="currentColor">PCIe / USB / PXI</text>
  <line x1="577" y1="100" x2="603" y2="100" stroke="currentColor" stroke-width="1.6"/>
  <polygon points="603,96 610,100 603,104" fill="currentColor"/>
  <rect x="610" y="54" width="150" height="92" rx="6" fill="rgba(239,68,68,0.10)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="685" y="76" text-anchor="middle" font-size="11" font-weight="600" fill="#ef4444">Host PC Software</text>
  <text x="685" y="94" text-anchor="middle" font-size="9.8" fill="currentColor">Driver: NI-DAQmx / VISA</text>
  <text x="685" y="110" text-anchor="middle" font-size="9.8" fill="currentColor">App: LabVIEW (G Code)</text>
  <text x="685" y="126" text-anchor="middle" font-size="9.5" fill="currentColor">UI: Analysis + Storage</text>
  <line x1="20" y1="164" x2="577" y2="164" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
  <text x="298" y="180" text-anchor="middle" font-size="10" opacity="0.8" fill="currentColor">&#8592; Hardware Acquisition Path (Analog &#8594; Digital) &#8594;</text>
  <line x1="610" y1="164" x2="760" y2="164" stroke="#ef4444" stroke-width="1.2" opacity="0.7"/>
  <text x="685" y="180" text-anchor="middle" font-size="10" fill="#ef4444">Software Layer</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: End-to-end Virtual Instrumentation (VI) model from physical transducer signals to NI-DAQmx/LabVIEW presentation software.</figcaption></figure>

#### 1.2 LabVIEW Architecture & Dataflow Programming (G Code)

Every LabVIEW program (`.vi`) has **three core components**:
1. **Front Panel (User Interface):** Built with the **Controls Palette** — contains *Controls* (inputs: knobs, switches, numeric boxes) and *Indicators* (outputs: charts, graphs, LEDs, meters).
2. **Block Diagram (Source Code):** Built with the **Functions Palette** — wires together terminals, constants, nodes, SubVIs, and execution structures.
3. **Icon &amp; Connector Pane:** Top-right badge allowing any VI to be encapsulated and called as a modular **SubVI** inside higher-level VIs.

**Dataflow Execution Paradigm:** Unlike C/Python (*control-flow*, line-by-line), a node in **G code** executes **if and only if all of its required input terminals have received valid data**. Upon completing execution, it supplies data simultaneously to all downstream output wires — automatically enabling **implicit parallelism** across multi-core CPUs when branches have no wire dependency!

#### Worked Problem 1.1 — Dataflow vs Sequential Execution Latency (Module I)

**Given:** A VI performs two independent signal-analysis tasks on a single acquired waveform: Branch A (FFT spectrum, \(t_A = 12\text{ ms}\)) and Branch B (RMS + THD calculation, \(t_B = 8\text{ ms}\)), followed by a merging Display/Logger node (\(t_C = 5\text{ ms}\)). Compare total execution time on a dual-core CPU under (a) sequential control-flow and (b) LabVIEW parallel dataflow.

**Step-by-Step:**
- **(a) Sequential:** \(T_{\text{seq}} = t_A + t_B + t_C = 12 + 8 + 5 = 25\text{ ms}\).
- **(b) Parallel Dataflow:** Branches A and B run concurrently on separate cores; node C waits until *both* complete:
  $$T_{\text{par}} = \max(t_A, t_B) + t_C = \max(12, 8) + 5 = 17\text{ ms}$$
- Speedup: \(25 / 17 = 1.47\times\) (32% latency reduction).

**Answer:** Sequential takes **25 ms**; LabVIEW parallel dataflow completes in **17 ms** (**1.47× speedup**).

---

### 2. LabVIEW Programming Structures, Arrays, Clusters & Error Handling (Syllabus Module II)

#### 2.1 Core Data Types & Structures

- **Data Types (Wire Colours):** Numeric Double/DBL (orange), Integer/I32 (blue), Boolean (green), String (pink), Error Cluster (brown/olive), Path (teal). Wire thickness encodes dimensionality (thin = scalar, thick = 1D array, double = 2D array).
- **For Loop (`N` iterations):** Count terminal `N`, iteration terminal `i` (0 to \(N-1\)), supports **auto-indexing** on loop boundaries (default enabled for arrays).
- **While Loop (conditional):** Runs *at least once* (do-while semantics), terminates via conditional stop terminal. **Always include a Wait (`ms`) timer** inside UI/polling loops to avoid 100% CPU starvation.
- **Shift Registers &amp; Feedback Nodes:** Pass state from iteration \(i\) to \(i+1\) (multi-element left terminals retain \(i-1, i-2, \dots\) history, ideal for moving averages and FIR filters).
- **Tunnels:** Pass scalar values into/out of a loop (disabling auto-indexing outputs only the *last* iteration value).
- **Local vs Global Variables:** *Local variables* share Front Panel controls/indicators between parallel loops inside **one VI**; *Global variables* share across **multiple VIs** (risk: **race conditions** when multiple writers exist — prefer Queues/DVRs for robust IPC).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 235" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="175" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Front Panel (User Interface)</text>
  <rect x="20" y="34" width="310" height="184" rx="8" fill="rgba(148,163,184,0.08)" stroke="currentColor" stroke-width="1.5"/>
  <rect x="42" y="54" width="110" height="44" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="97" y="72" text-anchor="middle" font-size="9.5" fill="currentColor">Temp Samples [ ]</text>
  <text x="97" y="88" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#3b82f6">[24, 28, 32, 36]</text>
  <rect x="190" y="54" width="115" height="44" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="247" y="72" text-anchor="middle" font-size="9.5" fill="currentColor">Mean Temp (°C)</text>
  <text x="247" y="88" text-anchor="middle" font-size="12" font-weight="600" fill="#10b981">30.00</text>
  <rect x="42" y="122" width="110" height="44" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="97" y="140" text-anchor="middle" font-size="9.5" fill="currentColor">High Limit (°C)</text>
  <text x="97" y="156" text-anchor="middle" font-size="12" font-weight="600" fill="#f59e0b">29.0</text>
  <circle cx="247" cy="144" r="20" fill="#ef4444" stroke="currentColor" stroke-width="1.5"/>
  <text x="247" y="148" text-anchor="middle" font-size="9.5" font-weight="600" fill="#fff">ALARM</text>
  <text x="175" y="200" text-anchor="middle" font-size="9.5" opacity="0.75" fill="currentColor">Controls (inputs) &#8226; Indicators (outputs)</text>
  <text x="570" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Block Diagram (For Loop + Shift Register)</text>
  <rect x="370" y="34" width="390" height="184" rx="8" fill="rgba(148,163,184,0.05)" stroke="currentColor" stroke-width="1.5"/>
  <rect x="458" y="64" width="164" height="106" rx="4" fill="rgba(59,130,246,0.06)" stroke="currentColor" stroke-width="2"/>
  <text x="470" y="80" font-size="10" font-weight="600" fill="currentColor">N</text>
  <rect x="468" y="142" width="18" height="18" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="477" y="155" text-anchor="middle" font-size="10" fill="#3b82f6">i</text>
  <rect x="386" y="88" width="44" height="22" rx="3" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="408" y="103" text-anchor="middle" font-size="9" fill="#3b82f6">Arr [ ]</text>
  <line x1="430" y1="99" x2="458" y2="99" stroke="#f59e0b" stroke-width="3.2"/>
  <rect x="452" y="92" width="12" height="14" fill="#f59e0b" stroke="currentColor" stroke-width="1"/>
  <line x1="464" y1="99" x2="520" y2="108" stroke="#f59e0b" stroke-width="1.8"/>
  <rect x="400" y="122" width="28" height="20" rx="3" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="414" y="136" text-anchor="middle" font-size="10" fill="#f59e0b">0.0</text>
  <line x1="428" y1="132" x2="450" y2="132" stroke="#f59e0b" stroke-width="1.8"/>
  <polygon points="450,124 466,124 458,139" fill="#f59e0b" stroke="currentColor" stroke-width="1"/>
  <line x1="464" y1="128" x2="520" y2="122" stroke="#f59e0b" stroke-width="1.8"/>
  <polygon points="520,98 552,115 520,132" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.6"/>
  <text x="531" y="120" text-anchor="middle" font-size="13" font-weight="700" fill="#10b981">+</text>
  <line x1="552" y1="115" x2="614" y2="128" stroke="#f59e0b" stroke-width="1.8"/>
  <polygon points="614,139 630,139 622,124" fill="#f59e0b" stroke="currentColor" stroke-width="1"/>
  <line x1="630" y1="132" x2="656" y2="132" stroke="#f59e0b" stroke-width="1.8"/>
  <polygon points="656,116 686,132 656,148" fill="rgba(139,92,246,0.18)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="666" y="137" text-anchor="middle" font-size="12" font-weight="700" fill="#8b5cf6">&#247;</text>
  <line x1="646" y1="158" x2="656" y2="140" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="640" y="168" font-size="9" fill="#3b82f6">4</text>
  <line x1="686" y1="132" x2="704" y2="132" stroke="#f59e0b" stroke-width="1.8"/>
  <rect x="704" y="121" width="44" height="22" rx="3" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.3"/>
  <text x="726" y="136" text-anchor="middle" font-size="9" fill="#10b981">Mean</text>
  <text x="540" y="198" text-anchor="middle" font-size="9.5" opacity="0.78" fill="currentColor">Thick wire = auto-indexed array &#8226; Shift register carries running sum</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: LabVIEW Front Panel (left) and corresponding Block Diagram (right) using an auto-indexed For Loop with a Shift Register to compute array average.</figcaption></figure>

#### 2.2 Arrays, Clusters, Polymorphism & Error Handling

- **Arrays:** Ordered, homogeneous collections (1D, 2D matrices, 3D volumes). **Polymorphism** allows arithmetic nodes (`+`, `×`, `sin`) to accept scalar+scalar, scalar+array, or array+array seamlessly without explicit loops.
- **Clusters:** Fixed-size, heterogeneous groupings (like C `struct`). **Element order** matters for `Bundle`/`Unbundle` (prefer `Bundle/Unbundle By Name` to stay refactor-safe). Convert homogeneous clusters ↔ arrays via `Cluster To Array` / `Array To Cluster`.
- **Standard Error Cluster:** `{status: Boolean, code: I32, source: String}`. Passing this wire left-to-right **enforces deterministic execution order** and short-circuits downstream I/O nodes upon failure.
- **Formula Nodes &amp; MathScript:** Textual equation blocks inside the Block Diagram (`y = a*x^2 + b*x + c;`) ideal for complex algebraic formulas or MATLAB-compatible scripts.

#### Worked Problem 2.1 — Shift Register & Auto-Indexing Trace (Module II)

**Given:** A For Loop receives array `x = [2, 4, 6, 8]` via an **auto-indexing** input tunnel and has a Shift Register initialized to `0`. Inside the loop: `sr_next = sr_prev + x[i]`, and `sr_next` is wired out through an **auto-indexing** output tunnel AND a **last-value** tunnel. Trace every iteration.

**Step-by-Step:**

| Iteration `i` | `x[i]` | `sr_prev` | `sr_next = sr_prev + x[i]` |
|---|---|---|---|
| 0 | 2 | 0 | 2 |
| 1 | 4 | 2 | 6 |
| 2 | 6 | 6 | 12 |
| 3 | 8 | 12 | 20 |

**Answer:** Auto-indexed output array (cumulative sum) = **`[2, 6, 12, 20]`**; last-value scalar tunnel = **`20`**.

---

### 3. Data Acquisition (DAQ), Signal Conditioning & NI-DAQmx (Syllabus Module III)

#### 3.1 Measurement & Automation Explorer (MAX) & Signal Classification

**NI MAX** configures hardware aliases, test panels, simulated devices, virtual channels, and custom **scales** (linear `y = mx + b`, polynomial, map-range). Electrical signals fall into:
- **Analog:** Continuous DC/low-frequency (thermocouple, RTD) or AC/high-frequency waveforms (vibrations, power lines).
- **Digital:** Discrete TTL/CMOS states (`0` or `1`), pulse trains, encoders.
- **Signal Conditioning (SCXI):** Amplification (PGIA), attenuation, electrical **isolation** (galvanic/optical protecting PCs from high voltage), excitation (for bridge/RTD sensors), **anti-aliasing low-pass filtering** (\(f_c \le f_s/2\)), and linearization.

#### 3.2 Grounded vs Floating Sources & Measurement Configurations

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="130" y="22" text-anchor="middle" font-size="11.5" font-weight="600" fill="#3b82f6">DIFF (Differential)</text>
  <rect x="24" y="42" width="212" height="162" rx="6" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" stroke-width="1.3"/>
  <circle cx="58" cy="105" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="58" y="109" text-anchor="middle" font-size="10" fill="currentColor">V&#8347;</text>
  <line x1="58" y1="90" x2="58" y2="78" stroke="currentColor" stroke-width="1.5"/>
  <line x1="58" y1="78" x2="152" y2="78" stroke="currentColor" stroke-width="1.5"/>
  <line x1="58" y1="120" x2="58" y2="132" stroke="currentColor" stroke-width="1.5"/>
  <line x1="58" y1="132" x2="152" y2="132" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="152,66 152,144 208,105" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="166" y="88" font-size="10" fill="currentColor">+</text>
  <text x="166" y="128" font-size="11" fill="currentColor">-</text>
  <text x="130" y="168" text-anchor="middle" font-size="9.2" fill="currentColor">High CMRR &#8226; No ground loop</text>
  <text x="130" y="184" text-anchor="middle" font-size="9" opacity="0.8" fill="currentColor">Uses 2 AI pins/ch (N/2 ch)</text>
  <text x="390" y="22" text-anchor="middle" font-size="11.5" font-weight="600" fill="#10b981">RSE (Referenced Single-Ended)</text>
  <rect x="284" y="42" width="212" height="162" rx="6" fill="rgba(16,185,129,0.06)" stroke="#10b981" stroke-width="1.3"/>
  <circle cx="318" cy="105" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="318" y="109" text-anchor="middle" font-size="10" fill="currentColor">V&#8347;</text>
  <line x1="318" y1="90" x2="318" y2="78" stroke="currentColor" stroke-width="1.5"/>
  <line x1="318" y1="78" x2="412" y2="78" stroke="currentColor" stroke-width="1.5"/>
  <line x1="318" y1="120" x2="318" y2="146" stroke="currentColor" stroke-width="1.5"/>
  <line x1="318" y1="146" x2="400" y2="146" stroke="#ef4444" stroke-width="1.5"/>
  <line x1="400" y1="146" x2="400" y2="128" stroke="#ef4444" stroke-width="1.5"/>
  <line x1="400" y1="128" x2="412" y2="128" stroke="#ef4444" stroke-width="1.5"/>
  <line x1="396" y1="146" x2="396" y2="155" stroke="currentColor" stroke-width="1.4"/>
  <line x1="388" y1="155" x2="404" y2="155" stroke="currentColor" stroke-width="1.4"/>
  <polygon points="412,66 412,144 468,105" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/>
  <text x="424" y="88" font-size="10" fill="currentColor">+</text>
  <text x="424" y="128" font-size="10" fill="currentColor">AIGND</text>
  <text x="390" y="172" text-anchor="middle" font-size="9.2" fill="currentColor">Best for FLOATING sources</text>
  <text x="390" y="186" text-anchor="middle" font-size="9" opacity="0.8" fill="currentColor">All N channels available</text>
  <text x="650" y="22" text-anchor="middle" font-size="11.5" font-weight="600" fill="#f59e0b">NRSE (Non-Ref Single-Ended)</text>
  <rect x="544" y="42" width="212" height="162" rx="6" fill="rgba(245,158,11,0.06)" stroke="#f59e0b" stroke-width="1.3"/>
  <circle cx="578" cy="105" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="578" y="109" text-anchor="middle" font-size="10" fill="currentColor">V&#8347;</text>
  <line x1="578" y1="90" x2="578" y2="78" stroke="currentColor" stroke-width="1.5"/>
  <line x1="578" y1="78" x2="672" y2="78" stroke="currentColor" stroke-width="1.5"/>
  <line x1="578" y1="120" x2="578" y2="146" stroke="currentColor" stroke-width="1.5"/>
  <line x1="578" y1="146" x2="660" y2="146" stroke="#f59e0b" stroke-width="1.5"/>
  <line x1="660" y1="146" x2="660" y2="128" stroke="#f59e0b" stroke-width="1.5"/>
  <line x1="660" y1="128" x2="672" y2="128" stroke="#f59e0b" stroke-width="1.5"/>
  <polygon points="672,66 672,144 728,105" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="684" y="88" font-size="10" fill="currentColor">+</text>
  <text x="682" y="128" font-size="9.5" fill="currentColor">AISENSE</text>
  <text x="650" y="172" text-anchor="middle" font-size="9.2" fill="currentColor">No ground loop for grounded</text>
  <text x="650" y="186" text-anchor="middle" font-size="9" opacity="0.8" fill="currentColor">All N channels + 1 AISENSE</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: DAQ analog input wiring configurations — Differential (DIFF), Referenced Single-Ended (RSE), and Non-Referenced Single-Ended (NRSE).</figcaption></figure>

- **Golden Rule:** Never connect a *grounded* signal source in RSE mode (creates a **ground loop** yielding 50 Hz hum and DC offset errors). Use **DIFF** (preferred for noisy/low-level signals) or **NRSE** (floating reference `AISENSE`).

#### 3.3 NI-DAQmx Workflow & Specifications

Every **NI-DAQmx Task** executes six standard steps: `Create Virtual Channel` → `Timing (Sample Clock)` → `Start Task` → `Read / Write` → `Stop Task` → `Clear Task`. Key ADC specifications:
- **Code Width (LSB Resolution):** \(\Delta V = \dfrac{V_{\max} - V_{\min}}{G \cdot 2^B}\) (for \(B\)-bit ADC and PGIA gain \(G\)).
- **Ideal Quantization SNR:** \(\text{SNR}_{\text{dB}} = 6.02\,B + 1.76\text{ dB}\).
- **Nyquist–Shannon Theorem:** \(f_s &gt; 2\,f_{\max}\); otherwise aliasing folds frequency \(f_{\text{in}}\) to \(f_{\text{alias}} = \bigl|f_{\text{in}} - k f_s\bigr|\) (closest integer \(k\)).

#### Worked Problem 3.1 — DAQ Resolution & Quantization SNR (Module III)

**Given:** A 16-bit bipolar NI DAQ board has input range \(\pm 10\text{ V}\) and programmable gain amplifier set to \(G = 10\). Calculate (a) effective input range, (b) code width (LSB resolution), and (c) ideal SNR.

**Step-by-Step Arithmetic:**
- **(a)** Full-scale span \(= 20\text{ V}\); effective span \(= 20 / 10 = 2\text{ V}\) (\(\pm 1\text{ V}\)).
- **(b)** \(\Delta V = \dfrac{20\text{ V}}{10 \times 2^{16}} = \dfrac{2\text{ V}}{65{,}536} = 30.518\,\mu\text{V}\).
- **(c)** \(\text{SNR} = 6.02(16) + 1.76 = 96.32 + 1.76 = 98.08\text{ dB}\).

**Answer:** Effective range \(\pm 1\text{ V}\), code width **\(30.52\,\mu\text{V}\)**, ideal SNR **\(98.08\text{ dB}\)**.

#### Worked Problem 3.2 — Nyquist Aliasing & Aggregate Scan Rate (Module III)

**Given:** A 4-channel AC power analyzer monitors 50 Hz voltage and current waveforms up to the 9th harmonic (450 Hz) simultaneously. (a) What is the minimum per-channel sampling rate and aggregate multiplexed ADC rate? (b) If someone erroneously samples a 720 Hz signal at \(f_s = 1000\text{ Hz}\), what alias frequency appears?

**Step-by-Step:**
- **(a)** \(f_{s,\min} = 2 \times 450 = 900\text{ S/s per channel}\) (in practice \(5\text{–}10\times f_{\max}\), i.e., \(2.5\text{–}4.5\text{ kS/s}\) per channel). Aggregate 4-channel rate \(\ge 4 \times 900 = 3{,}600\text{ S/s}\).
- **(b)** Closest integer multiple of \(f_s = 1000\text{ Hz}\) to \(720\text{ Hz}\) is \(k = 1\):
  $$f_{\text{alias}} = |720 - 1 \times 1000| = 280\text{ Hz}$$

**Answer:** (a) Minimum **900 S/s per ch** (**3.6 kS/s aggregate**); (b) apparent alias frequency is **280 Hz**.

---

### 4. Instrument Control, VISA, State Machines & Serial Buses (Syllabus Module IV)

#### 4.1 VISA Architecture & Serial/Parallel Interfacing

**VISA (Virtual Instrument Software Architecture)** provides a unified API (`VISA Open`, `VISA Write`, `VISA Read`, `VISA Close`) abstracting GPIB (IEEE 488), Serial (RS-232C/RS-485), USB-TMC, Ethernet (LXI), and PXI behind standardized resource strings (e.g., `ASRL1::INSTR`, `GPIB0::22::INSTR`).

| Parameter | RS-232C | RS-485 | Parallel Port (IEEE 1284) |
|---|---|---|---|
| Signaling | Single-ended (\(\pm 3\text{ to }\pm 15\text{ V}\)) | **Differential** (A–B) | Single-ended TTL (5 V, 8-bit) |
| Topology | Point-to-point (1 Tx, 1 Rx) | Multi-drop (up to 32 unit loads) | Point-to-point |
| Max Cable Length | ~15 m | ~1,200 m | ~2–5 m |
| Duplex | Full-duplex | Half-duplex (2-wire) / Full (4-wire) | Half-duplex / SPP |
| Noise Immunity | Moderate | **Very high** (CMRR) | Low |

#### 4.2 State Machines, Property Nodes & Event Structures

- **State Machine:** `While Loop` + `Shift Register` holding state enum + `Case Structure` implementing deterministic transitions (`Init` → `Config` → `Acquire` → `Analyze` → `Log` → `Stop`).
- **Property Nodes:** Dynamically read/write UI attributes (visibility, colour, disabled state, range, blinking) at runtime.
- **Event Structure:** Sleeps at 0% CPU until a registered UI event (`Value Change`, `Mouse Down`, `Timeout`) fires — far superior to polling buttons!
- **Strings &amp; Spreadsheet File I/O:** Parse instrument SCPI responses (`*IDN?`, `MEAS:VOLT?`) with `Scan From String`, `Match Pattern`, and `Spreadsheet String To Array`; log tabular data via `Write Delimited Spreadsheet` (CSV/TSV).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="195" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">VISA Unified Instrument Control Stack</text>
  <rect x="45" y="38" width="300" height="32" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="195" y="58" text-anchor="middle" font-size="11" font-weight="600" fill="#3b82f6">LabVIEW App (SCPI Commands / State Machine)</text>
  <line x1="195" y1="70" x2="195" y2="86" stroke="currentColor" stroke-width="1.5"/>
  <rect x="45" y="86" width="300" height="32" rx="5" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="195" y="106" text-anchor="middle" font-size="11" font-weight="600" fill="#8b5cf6">NI-VISA API (Open / Write / Read / Close)</text>
  <line x1="195" y1="118" x2="195" y2="136" stroke="currentColor" stroke-width="1.5"/>
  <rect x="45" y="136" width="68" height="36" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="79" y="158" text-anchor="middle" font-size="10" fill="currentColor">GPIB</text>
  <rect x="122" y="136" width="68" height="36" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="156" y="158" text-anchor="middle" font-size="10" fill="currentColor">RS-232</text>
  <rect x="199" y="136" width="68" height="36" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="233" y="158" text-anchor="middle" font-size="10" fill="currentColor">RS-485</text>
  <rect x="276" y="136" width="69" height="36" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="310" y="158" text-anchor="middle" font-size="10" fill="currentColor">USB / PXI</text>
  <text x="195" y="196" text-anchor="middle" font-size="9.5" opacity="0.8" fill="currentColor">Hardware-agnostic bus driver abstraction</text>
  <line x1="390" y1="15" x2="390" y2="205" stroke="currentColor" stroke-width="1" opacity="0.25" stroke-dasharray="4 4"/>
  <text x="585" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">RS-232 Single-Ended vs RS-485 Differential</text>
  <text x="420" y="54" font-size="9.5" font-weight="600" fill="#ef4444">RS-232 (+3 to +15V = '0')</text>
  <polyline points="420,90 460,90 460,64 510,64 510,90 560,90 560,64 610,64" fill="none" stroke="#ef4444" stroke-width="2"/>
  <text x="640" y="70" font-size="9" fill="currentColor">Space (0)</text>
  <text x="640" y="92" font-size="9" fill="currentColor">Mark (1)</text>
  <text x="420" y="128" font-size="9.5" font-weight="600" fill="#10b981">RS-485 Differential (V&#8336; - V&#8337;)</text>
  <polyline points="420,168 460,168 460,142 510,142 510,168 560,168 560,142 610,142" fill="none" stroke="#10b981" stroke-width="2"/>
  <polyline points="420,142 460,142 460,168 510,168 510,142 560,142 560,168 610,168" fill="none" stroke="#3b82f6" stroke-width="1.8" stroke-dasharray="4 2"/>
  <text x="640" y="148" font-size="9" fill="#10b981">Line A</text>
  <text x="640" y="170" font-size="9" fill="#3b82f6">Line B</text>
  <text x="585" y="198" text-anchor="middle" font-size="9.5" opacity="0.8" fill="currentColor">Common-mode noise cancels in (V&#8336; - V&#8337;)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: NI-VISA instrument control stack (left) and physical-layer signaling waveforms for RS-232C vs RS-485 (right).</figcaption></figure>

#### Worked Problem 4.1 — RS-232 Serial Transfer Time Calculation (Module IV)

**Given:** A digital multimeter streams \(500\) ASCII measurement frames over RS-232C at **9,600 baud**, configured **8N1** (1 start bit, 8 data bits, no parity, 1 stop bit = 10 bits/character). Each sample averages 12 ASCII characters (e.g., `+12.3456E+00`). Calculate total transmission time.

**Step-by-Step Arithmetic:**
- Total characters \(= 500 \times 12 = 6{,}000\text{ chars}\).
- Total bits transmitted \(= 6{,}000 \times 10 = 60{,}000\text{ bits}\).
- Transfer time \(t = \dfrac{60{,}000\text{ bits}}{9{,}600\text{ bits/s}} = 6.250\text{ s}\).

**Answer:** Total serial transfer time is **6.25 s** (using compact 4-byte binary IEEE-754 floats cuts this by \(3\times\) to **2.08 s**).

---

### 5. Advanced LabVIEW Synchronization, Networking & Report Generation (Syllabus Module V)

#### 5.1 Synchronization Primitives (Inter-Loop Communication)

| Primitive | Behavior | Ideal Use Case |
|---|---|---|
| **Queue** | **FIFO buffered**; lossless | **Producer–Consumer** (DAQ loop → Disk logger) |
| **Notifier** | **Single-element broadcast** (latest value overwrites old) | Broadcasting status/alarm to many parallel loops |
| **Semaphore** | Counting lock limiting concurrent access (typically 1) | Protecting shared instrument (GPIB/RS-232 handle) |
| **Rendezvous** | Barrier pausing \(N\) loops until all arrive | Synchronizing multi-axis test phases |
| **Occurrence** | Low-level boolean wakeup flag (no payload) | Legacy event triggering (superseded by Notifiers) |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="390" y="20" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">LabVIEW Producer–Consumer Architecture (Lossless Queue-Driven State Machine)</text>
  <rect x="26" y="48" width="208" height="114" rx="7" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="130" y="70" text-anchor="middle" font-size="11.5" font-weight="600" fill="#3b82f6">Producer Loop (Fast)</text>
  <text x="130" y="92" text-anchor="middle" font-size="10" fill="currentColor">Event Structure / DAQ Read</text>
  <text x="130" y="112" text-anchor="middle" font-size="10" fill="currentColor">Enqueue Element</text>
  <text x="130" y="138" text-anchor="middle" font-size="9" opacity="0.8" fill="currentColor">Zero UI lag &#8226; Deterministic</text>
  <line x1="234" y1="105" x2="292" y2="105" stroke="#f59e0b" stroke-width="2.2"/>
  <polygon points="292,100 300,105 292,110" fill="#f59e0b"/>
  <rect x="300" y="68" width="180" height="74" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="390" y="88" text-anchor="middle" font-size="11" font-weight="600" fill="#f59e0b">FIFO Queue Buffer</text>
  <rect x="316" y="100" width="32" height="24" rx="3" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1"/>
  <text x="332" y="116" text-anchor="middle" font-size="9" fill="currentColor">D1</text>
  <rect x="354" y="100" width="32" height="24" rx="3" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1"/>
  <text x="370" y="116" text-anchor="middle" font-size="9" fill="currentColor">D2</text>
  <rect x="392" y="100" width="32" height="24" rx="3" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1"/>
  <text x="408" y="116" text-anchor="middle" font-size="9" fill="currentColor">D3</text>
  <rect x="430" y="100" width="32" height="24" rx="3" fill="none" stroke="#f59e0b" stroke-width="1" stroke-dasharray="2 2"/>
  <line x1="480" y1="105" x2="538" y2="105" stroke="#f59e0b" stroke-width="2.2"/>
  <polygon points="538,100 546,105 538,110" fill="#f59e0b"/>
  <rect x="546" y="48" width="208" height="114" rx="7" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.8"/>
  <text x="650" y="70" text-anchor="middle" font-size="11.5" font-weight="600" fill="#10b981">Consumer Loop (State Machine)</text>
  <text x="650" y="92" text-anchor="middle" font-size="10" fill="currentColor">Dequeue Element</text>
  <text x="650" y="112" text-anchor="middle" font-size="10" fill="currentColor">FFT / PID / Disk Write / Report</text>
  <text x="650" y="138" text-anchor="middle" font-size="9" opacity="0.8" fill="currentColor">Absorbs I/O jitter safely</text>
  <text x="390" y="186" text-anchor="middle" font-size="9.8" opacity="0.8" fill="currentColor">Both loops share the Error Cluster wire pattern; Release Queue on exit frees memory &amp; stops Consumer cleanly.</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Producer–Consumer architecture decoupling deterministic acquisition/UI events from slower analysis and file-logging operations via a FIFO Queue.</figcaption></figure>

#### 5.2 DataSockets, Shared Variables & Report Generation

- **DataSocket:** Legacy URL-based TCP protocol (`dstp://`) for live waveform streaming over LANs without raw socket coding.
- **Shared Variables:** Project-scoped variables (*Single-Process* for local memory; *Network-Published* via NI-PSP for distributed SCADA/HMI nodes with optional RT FIFO buffering).
- **Report Generation Toolkit:** Programmatically exports front-panel waveforms, test tables, and pass/fail summaries directly to HTML, PDF, Microsoft Word, or Excel templates.

#### Worked Problem 5.1 — Producer–Consumer Queue Buffer Sizing (Module V)

**Given:** A DAQ producer loop enqueues packets of \(1{,}000\) `DBL` (8-byte) samples every \(50\text{ ms}\) (\(20\text{ packets/s}\)). Periodically, the consumer OS disk flush stalls for up to \(1.5\text{ s}\). Calculate minimum queue depth (in packets) and RAM footprint needed to prevent data loss (include a 25% safety margin).

**Step-by-Step:**
- Packets generated during worst-case stall \(= 20 \times 1.5 = 30\text{ packets}\).
- With 25% safety margin: \(Q_{\min} = \lceil 30 \times 1.25 \rceil = 38\text{ packets}\).
- Memory per packet \(= 1{,}000 \times 8\text{ bytes} = 8\text{ kB}\); total RAM \(= 38 \times 8 = 304\text{ kB}\).

**Answer:** Minimum queue size = **38 packets** (~**304 kB** RAM).

---

## Practice Problems

1. **(Module I)** A LabVIEW VI has 3 independent branches taking 15 ms, 22 ms, and 9 ms respectively, feeding a final node taking 4 ms. Find total execution time on a quad-core CPU vs sequential execution.  
   *Answer:* Parallel **26 ms**; sequential **50 ms** (1.92× speedup).
2. **(Module II)** Why does LabVIEW flag a broken wire when you bundle two elements inside a Cluster and wire it directly to an array input? What is the solution?  
   *Answer:* Clusters are **heterogeneous**; arrays are **homogeneous**. If all elements share a data type, insert **Cluster To Array**.
3. **(Module III)** A 12-bit unipolar DAQ card covers \(0\text{ to }+10\text{ V}\) with PGIA gain \(G = 4\). Find code width (LSB) and ideal quantization SNR.  
   *Answer:* \(\Delta V = 10/(4 \times 4096) = 0.610\text{ mV}\); \(\text{SNR} = 74.00\text{ dB}\).
4. **(Module IV)** Compare the total transfer time for 200 ASCII samples (10 chars each) at 19,200 baud using **8E1** framing (1 start + 8 data + 1 parity + 1 stop = 11 bits/char).  
   *Answer:* \(200 \times 10 \times 11 / 19200 = 1.146\text{ s}\).
5. **(Module V)** Choose the best synchronization mechanism for (a) lossless high-speed DAQ logging, (b) protecting a single RS-232 port accessed by two loops, and (c) broadcasting an emergency stop flag to 5 parallel loops.  
   *Answer:* (a) **Queue**; (b) **Semaphore**; (c) **Notifier**.
