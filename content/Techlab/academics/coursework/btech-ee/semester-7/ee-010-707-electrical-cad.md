---
title: "EE 010 707 — Electrical CAD"
linkTitle: "Electrical CAD"
weight: 120
description: "MGU B.Tech EE (2010 Scheme) · Semester 7 · EE 010 707 — Electrical CAD (2 credits)."
tags: ["B.Tech EE", "Semester 7", "Lab", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 707`
- **Semester:** Semester 7
- **Category:** Lab
- **Credits:** 2
- **Teaching Scheme:** 3 hours practical per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 86–87)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

Objective:

To develop skills in computer aided drafting of electrical machines and lay-out of various
electrical installations.

---

### Complete Syllabus Checklist & Reference Manual

#### Part 1: 2D CAD Environment, Commands & Drafting Standards
- **Workspace & File Management:** File/folder naming (`ROLLNO_EXP01_11KV_SLD.dwg`), units (`UNITS` → mm / decimal), limits (`LIMITS`), grid/snap (`F7`/`F9`), OSNAP (`F3`), Ortho (`F8`).
- **Draw Commands:** `LINE (L)`, `RAY`, `ARC (A)`, `CIRCLE (C)`, `SPLINE`, `ELLIPSE (EL)`, `POLYGON (POL)`, `TEXT / MTEXT (T)`.
- **Edit & View Commands:** `CUT/COPY/PASTE`, `ZOOM (Z)` (`E`, `W`, `A`), `PAN (P)`, `REDRAW`, `REGEN`.
- **Modify & Selection Commands:** `ERASE (E)`, `COPY (CO)`, `MIRROR (MI)`, `OFFSET (O)`, `MOVE (M)`, `ROTATE (RO)`, `TRIM (TR)`, `EXTEND (EX)`, `ARRAY (AR)`. Selection modes: **Window** (left→right, fully enclosed), **Crossing** (right→left, touching or enclosed), `Last`, `Previous`.
- **Annotation, Layers, Blocks & Plotting:** Standard layers (`BORDER`, `POWER`, `CONTROL`, `EARTH`, `HATCH`, `DIM`, `TEXT`), `BLOCK (B)` / `BEDIT` (attributes for tags/ratings), `DIMSTYLE (D)`, `XREF` (external references for floor plans), Model vs Paper Space (`LAYOUT`), plot scales (`1:10`, `1:50`, `1:100`), CTB lineweights (`0.50 mm` busbars, `0.25 mm` feeders, `0.13 mm` dimensions).

#### Part 2: Electrical CAD (AutoCAD Electrical Workflow)
- **Symbol Libraries & Icon Menus:** IEC 60617 / IEEE symbols (CBs, isolators, relays, contactors, CTs, PTs, fuses, motors, PCB footprints).
- **Project Manager:** Creating/activating `.wdp` project files, automatic **Wire Numbering**, **Ladder Drawing**, cross-referencing parent/child relay coils, source/destination **Signal Arrows**, editing/updating blocks, and DIN-rail panel layout assembly.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="arr707w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker></defs>
  <text x="360" y="22" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">Electrical CAD Standard Workflow (Sheet Setup &#8594; Plot / BOM)</text>
  <rect x="20" y="55" width="110" height="58" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="75" y="80" font-size="10.5" fill="#3b82f6" font-weight="700" text-anchor="middle">1. Project Setup</text>
  <text x="75" y="96" font-size="9" fill="currentColor" text-anchor="middle">Units, Layers, Title</text>
  <rect x="160" y="55" width="115" height="58" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
  <text x="217" y="80" font-size="10.5" fill="#10b981" font-weight="700" text-anchor="middle">2. Symbol Blocks</text>
  <text x="217" y="96" font-size="9" fill="currentColor" text-anchor="middle">IEC Library, BEDIT</text>
  <rect x="305" y="55" width="115" height="58" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="362" y="80" font-size="10.5" fill="#f59e0b" font-weight="700" text-anchor="middle">3. Wire &amp; Ladder</text>
  <text x="362" y="96" font-size="9" fill="currentColor" text-anchor="middle">Auto-Tag, Arrows</text>
  <rect x="450" y="55" width="115" height="58" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="507" y="80" font-size="10.5" fill="#8b5cf6" font-weight="700" text-anchor="middle">4. Annotate</text>
  <text x="507" y="96" font-size="9" fill="currentColor" text-anchor="middle">DIMSTYLE, Hatch</text>
  <rect x="595" y="55" width="105" height="58" rx="6" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="647" y="80" font-size="10.5" fill="#ef4444" font-weight="700" text-anchor="middle">5. Plot &amp; BOM</text>
  <text x="647" y="96" font-size="9" fill="currentColor" text-anchor="middle">PDF, Scale, CTB</text>
  <line x1="130" y1="84" x2="158" y2="84" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr707w)"/>
  <line x1="275" y1="84" x2="303" y2="84" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr707w)"/>
  <line x1="420" y1="84" x2="448" y2="84" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr707w)"/>
  <line x1="565" y1="84" x2="593" y2="84" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr707w)"/>
  <text x="360" y="152" font-size="10" fill="currentColor" text-anchor="middle">ISO Paper Sizes: A3 (420 &#215; 297 mm) / A2 (594 &#215; 420 mm) &nbsp;|&nbsp; Include Legend, North Arrow (site), and Revision Block</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1: Standard 5-stage Electrical CAD drafting and plotting pipeline.</figcaption></figure>

---

### Core Drawing Exercises (Aim, Design Formulas, Schematics & Checklists)

#### Exercise 1: DC Simplex Lap & Wave Winding + 3-Phase AC Double-Layer Lap & Single-Layer Mush Windings
- **Aim:** Draft developed winding diagrams showing slot numbering, coil pitch, commutator/slip-ring connections, brush positions, and end-ring jumpers.
- **Key Formulas:**
  - **DC Simplex Lap:** Parallel paths \(A = P\); Commutator pitch \(Y_c = \pm 1\); Back pitch \(Y_b = \frac{Z}{P} \pm k\) (odd integer); Front pitch \(Y_f = Y_b - 2Y_c\).
  - **DC Simplex Wave:** Parallel paths \(A = 2\); Average pitch \(Y_a = \frac{Y_b + Y_f}{2} = \frac{Z \pm 2}{P}\) (must be integer).
  - **3-Phase AC Double-Layer Lap:** Slots/pole/phase \(q = \frac{S}{3P}\); slot angle \(\gamma = \frac{180^\circ}{S/P}\); phase displacement \(= 120^\circ/\gamma\) slots.
  - **3-Phase AC Single-Layer Mush:** All coils have identical span; alternating straight/offset end turns avoid crossing.
- **CAD Checklist:** Color-code phases (**Red / Yellow / Blue**), solid lines for top coil side, dashed lines for bottom coil side, label commutator segments sequentially, mark arrow directions showing instantaneous current polarity.

#### Exercise 2: Electrical Schematic Drawing of an 11 kV Indoor Substation
- **Aim:** Produce a complete Single-Line Diagram (SLD) of an 11 kV / 433 V indoor substation including HT metering, VCB protection, distribution transformer, and LT panel.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 720 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="360" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">11 kV / 433 V Indoor Substation Single-Line Diagram (SLD)</text>
  <!-- 11 kV Incoming Bus -->
  <line x1="30" y1="88" x2="90" y2="88" stroke="#ef4444" stroke-width="2.5"/>
  <text x="35" y="75" font-size="10" fill="#ef4444" font-weight="600">11 kV Feeder</text>
  <!-- Lightning Arrester -->
  <line x1="65" y1="88" x2="65" y2="128" stroke="#ef4444" stroke-width="1.6"/>
  <rect x="57" y="128" width="16" height="24" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.5"/>
  <line x1="65" y1="152" x2="65" y2="168" stroke="currentColor" stroke-width="1.5"/>
  <line x1="56" y1="168" x2="74" y2="168" stroke="currentColor" stroke-width="1.8"/>
  <text x="65" y="182" font-size="9" fill="currentColor" text-anchor="middle">LA</text>
  <!-- Isolator -->
  <circle cx="95" cy="88" r="3" fill="currentColor"/><line x1="98" y1="88" x2="124" y2="74" stroke="currentColor" stroke-width="2"/><circle cx="128" cy="88" r="3" fill="currentColor"/>
  <text x="112" y="68" font-size="9" fill="currentColor" text-anchor="middle">ISO</text>
  <!-- CT -->
  <line x1="131" y1="88" x2="195" y2="88" stroke="#ef4444" stroke-width="2"/>
  <circle cx="163" cy="88" r="10" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="163" y="114" font-size="9" fill="#f59e0b" text-anchor="middle">CT 100/5A</text>
  <!-- VCB -->
  <rect x="195" y="72" width="38" height="32" rx="3" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="2"/>
  <text x="214" y="92" font-size="10" fill="#ef4444" font-weight="700" text-anchor="middle">VCB</text>
  <line x1="214" y1="104" x2="214" y2="132" stroke="#8b5cf6" stroke-width="1.5" stroke-dasharray="3 2"/>
  <rect x="196" y="132" width="36" height="22" rx="3" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="214" y="147" font-size="8.5" fill="#8b5cf6" font-weight="600" text-anchor="middle">50/51</text>
  <!-- Transformer -->
  <line x1="233" y1="88" x2="295" y2="88" stroke="#ef4444" stroke-width="2"/>
  <circle cx="315" cy="88" r="20" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <circle cx="342" cy="88" r="20" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <text x="328" y="56" font-size="9.5" fill="currentColor" font-weight="600" text-anchor="middle">1000 kVA, &#916;/Y</text>
  <text x="328" y="122" font-size="9" fill="currentColor" text-anchor="middle">11 kV / 433 V</text>
  <!-- LT ACB -->
  <line x1="362" y1="88" x2="415" y2="88" stroke="#10b981" stroke-width="2.4"/>
  <rect x="415" y="72" width="44" height="32" rx="3" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="2"/>
  <text x="437" y="92" font-size="10" fill="#10b981" font-weight="700" text-anchor="middle">ACB</text>
  <text x="437" y="64" font-size="9" fill="#10b981" text-anchor="middle">1600 A</text>
  <!-- LT Busbar -->
  <line x1="459" y1="88" x2="505" y2="88" stroke="#10b981" stroke-width="2.4"/>
  <line x1="505" y1="45" x2="505" y2="178" stroke="#3b82f6" stroke-width="4.5"/>
  <text x="505" y="37" font-size="10" fill="#3b82f6" font-weight="700" text-anchor="middle">433 V, 3-&#966;, 4-Wire LT Bus</text>
  <!-- Outgoing MCCB feeders -->
  <line x1="505" y1="68" x2="560" y2="68" stroke="currentColor" stroke-width="1.8"/>
  <rect x="560" y="57" width="46" height="22" rx="3" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="583" y="72" font-size="8.5" fill="#3b82f6" text-anchor="middle">MCCB 1</text>
  <line x1="606" y1="68" x2="660" y2="68" stroke="currentColor" stroke-width="1.6"/>
  <text x="665" y="72" font-size="9" fill="currentColor">PDB-1</text>
  <line x1="505" y1="112" x2="560" y2="112" stroke="currentColor" stroke-width="1.8"/>
  <rect x="560" y="101" width="46" height="22" rx="3" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="583" y="116" font-size="8.5" fill="#3b82f6" text-anchor="middle">MCCB 2</text>
  <line x1="606" y1="112" x2="660" y2="112" stroke="currentColor" stroke-width="1.6"/>
  <text x="665" y="116" font-size="9" fill="currentColor">APFC</text>
  <line x1="505" y1="156" x2="560" y2="156" stroke="currentColor" stroke-width="1.8"/>
  <rect x="560" y="145" width="46" height="22" rx="3" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="583" y="160" font-size="8.5" fill="#3b82f6" text-anchor="middle">MCCB 3</text>
  <line x1="606" y1="156" x2="660" y2="156" stroke="currentColor" stroke-width="1.6"/>
  <text x="665" y="160" font-size="9" fill="currentColor">Spare</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2: Typical 11 kV / 433 V indoor substation single-line diagram drafted with standardized IEC blocks.</figcaption></figure>

#### Exercise 3: Main Switchboard (MSB) with Transformer & Standby DG Set
- **Aim:** Draw schematic wiring of an LT MSB fed from **both** a utility transformer (ACB-1) and a standby DG set (ACB-2) with a **bus coupler / mechanical & electrical interlock** preventing parallel unsynchronized backfeed, plus **R/Y/B indication lamps**, **MFM metering (V, A, PF, kW)**, and **protective relays (O/C, E/F, U/V)**.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 195" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="20" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">MSB Supply Schematic: Transformer + Standby DG Set (Interlocked)</text>
  <!-- Left Incomer Transformer -->
  <rect x="85" y="38" width="120" height="34" rx="5" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="145" y="59" font-size="10.5" fill="#3b82f6" font-weight="600" text-anchor="middle">Grid Xfmr (433 V)</text>
  <line x1="145" y1="72" x2="145" y2="95" stroke="currentColor" stroke-width="2"/>
  <rect x="118" y="95" width="54" height="28" rx="4" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.8"/>
  <text x="145" y="113" font-size="10" fill="#10b981" font-weight="700" text-anchor="middle">ACB-1</text>
  <line x1="145" y1="123" x2="145" y2="152" stroke="currentColor" stroke-width="2"/>
  <!-- Right Incomer DG Set -->
  <rect x="475" y="38" width="120" height="34" rx="5" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="535" y="59" font-size="10.5" fill="#f59e0b" font-weight="600" text-anchor="middle">Standby DG Set</text>
  <line x1="535" y1="72" x2="535" y2="95" stroke="currentColor" stroke-width="2"/>
  <rect x="508" y="95" width="54" height="28" rx="4" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="535" y="113" font-size="10" fill="#f59e0b" font-weight="700" text-anchor="middle">ACB-2</text>
  <line x1="535" y1="123" x2="535" y2="152" stroke="currentColor" stroke-width="2"/>
  <!-- Interlock dashed -->
  <line x1="172" y1="109" x2="508" y2="109" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="5 3"/>
  <rect x="275" y="96" width="130" height="26" rx="4" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.5"/>
  <text x="340" y="113" font-size="9.5" fill="#ef4444" font-weight="700" text-anchor="middle">Electrical Interlock (AMF)</text>
  <!-- Common MSB Busbar -->
  <line x1="80" y1="152" x2="600" y2="152" stroke="#3b82f6" stroke-width="4"/>
  <text x="340" y="172" font-size="10.5" fill="#3b82f6" font-weight="700" text-anchor="middle">Essential Load Busbar (R/Y/B Lamps &#183; MFM Metering &#183; O/C + E/F Relays)</text>
  <!-- Outgoing indicator ticks -->
  <line x1="200" y1="152" x2="200" y2="184" stroke="currentColor" stroke-width="1.6"/>
  <line x1="480" y1="152" x2="480" y2="184" stroke="currentColor" stroke-width="1.6"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3: Dual-incomer MSB panel schematic with transformer, standby DG set, and Automatic Mains Failure (AMF) interlock.</figcaption></figure>

#### Exercise 4: 2D Dimensioned Machine Drawings (Half-Sectional Elevation & End View)
Draft standard orthographic projections (**First-Angle Projection**) with centerlines (`CENTER`), hatching (`ANSI31`, \(45^\circ\) opposing angles for adjacent parts), and full tolerances for:
1. **3-Phase Squirrel-Cage Induction Motor:** Frame/cooling fins, stator laminations & slots, squirrel-cage rotor + end rings, ball bearings, shaft + keyway, terminal box, end shields, cooling fan + cowl, foundation feet.
2. **Synchronous Machine (Salient Pole):** Yoke/stator core, projected field poles & coils, spider hub, damper bars, exciter/slip-ring assembly.
3. **DC Machine:** Yoke, main poles + interpoles, armature core & slots, commutator segments, brush rocker & holders, shaft & bearing housing.
- **3D Demonstration:** Extrude/Revolve shaft & rotor core, Boolean subtraction for slots, isometric shaded view (`VPOINT`/`ORBIT`).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Half-Sectional Elevation -->
  <text x="195" y="20" font-size="11.5" font-weight="700" fill="currentColor" text-anchor="middle">Half-Sectional Elevation (Top Cut)</text>
  <!-- Centerline -->
  <line x1="35" y1="108" x2="355" y2="108" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="10 3 2 3"/>
  <!-- Outer frame -->
  <rect x="95" y="45" width="180" height="126" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
  <!-- Top half hatched stator core -->
  <rect x="125" y="55" width="120" height="22" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.6"/>
  <!-- Rotor core -->
  <rect x="128" y="81" width="114" height="54" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6"/>
  <!-- Shaft -->
  <rect x="55" y="100" width="265" height="16" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.6"/>
  <!-- Bearings -->
  <rect x="102" y="92" width="16" height="32" fill="none" stroke="#8b5cf6" stroke-width="1.6"/>
  <rect x="252" y="92" width="16" height="32" fill="none" stroke="#8b5cf6" stroke-width="1.6"/>
  <!-- Feet -->
  <rect x="115" y="171" width="32" height="10" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <rect x="223" y="171" width="32" height="10" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="185" y="196" font-size="9.5" fill="currentColor" text-anchor="middle">Hatching on upper section only; lower shows exterior fins</text>

  <!-- End View -->
  <text x="530" y="20" font-size="11.5" font-weight="700" fill="currentColor" text-anchor="middle">End View (Half-Section)</text>
  <line x1="450" y1="108" x2="610" y2="108" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="10 3 2 3"/>
  <line x1="530" y1="32" x2="530" y2="184" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="10 3 2 3"/>
  <circle cx="530" cy="108" r="64" fill="none" stroke="currentColor" stroke-width="2"/>
  <circle cx="530" cy="108" r="48" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.6"/>
  <circle cx="530" cy="108" r="30" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6"/>
  <circle cx="530" cy="108" r="9" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.8"/>
  <!-- Feet -->
  <line x1="482" y1="172" x2="578" y2="172" stroke="currentColor" stroke-width="2.4"/>
  <rect x="498" y="34" width="64" height="14" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="530" y="196" font-size="9.5" fill="currentColor" text-anchor="middle">Terminal box (top) &#183; Mounting feet (bottom)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4: First-angle orthographic layout template for half-sectional elevation and end view of an electrical machine.</figcaption></figure>

---

### Viva-Voce Q&A

1. **Why use `BLOCK` instead of copying geometry repeatedly?** Editing a block definition (`BEDIT`) automatically updates every instance in the drawing and supports bill-of-material attributes.
2. **Difference between Window and Crossing selection?** Window (left→right, blue box) selects only objects *completely inside*; Crossing (right→left, green dashed box) selects objects *inside or touched* by the border.
3. **Why is a half-sectional view preferred for symmetric electrical machines?** It simultaneously reveals internal construction (windings, bearings, air gap) and external features (cooling fins, terminal box) on a single view.
4. **Why must transformer and DG incoming ACBs be interlocked?** To prevent out-of-phase paralleling, short circuits, and hazardous backfeed onto a de-energized utility feeder.
5. **What is the purpose of `XREF`?** Links an external drawing (e.g., civil architectural floor plan) as a live background reference without inflating file size or altering the base layout.

## References

1. Auto CAD reference manual (Release 2008 or later)
2. A text book computer aided machine drawing: S. Trymbaka Murthy
3. CAD/ CAM principle, practice and manufacturing management: Chris McMahon, Jimmie Browne

## Notes & Resources

- Always submit both soft copy (`.dwg`) and scaled A3 plot sheets with complete title blocks, legend, and standard IEC 60617 symbols.
