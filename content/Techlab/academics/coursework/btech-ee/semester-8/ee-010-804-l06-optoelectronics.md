---
title: "EE 010 804 L06 — Optoelectronics"
linkTitle: "Optoelectronics"
weight: 90
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 804 L06 — Optoelectronics (4 credits)."
tags: ["B.Tech EE", "Semester 8", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---

{{< katex >}}

- **Course Code:** `EE 010 804 L06`
- **Semester:** Semester 8
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** 2 hour Lecturer and 2hour Tutorial
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 108–109)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

Course Objectives :

Optical fibres have become an enabling technology in the information system.
This course gives basic ideas of design, operation & capabilities of fibre system.
Also new technological advances in fibre optic communication are discussed.

### Module I — (12 Hours)

Optical fibre wave guides-Review of ray theory-Electromagnetic mode theory-Phase and group velocity-
Modes-guided, radiative and leaky modes-'V' number-cut off wave length-Step index and graded index
fibres-Parameters of optical fibre-problems.
Signal degradation in fibres-Attenuation-Absorption loss-Linear and nonlinear scattering loss-Fibre bend
loss-Dispersion mechanisms-Intramodal and intermodal dispersion-Expressions-modal noise-overall
dispersion in single mode/multimode fibres-problems-mode coupling.

### Module II — (14 Hours)

Optical sources-Light emitting diodes- P N junction characteristics- Direct and Indirect band gap
materials- Spontaneous emission- Carrier concentration variation in n+p junction- carrier life time-
Diffusion coefficient- Diffusion length- Injection efficiency- internal Quantum efficiency-Power
internally generated- Overall efficiency of LED- problems- Heterojunction LEDs – Advantages- LED
modulation- Electrical and Optical Bandwidth- LED structures-ELEDs and SLEDs-LED characteristics-
Effect of temperature- LED Drive Circuits.

LASER diodes- Spontaneous Vs Stimulated emission-Einstein's relation-population inversion-cavity
resonance and threshold gain-Laser modes-stimulated emission in PN junction-Rate equation-condition
for lasing-Laser diode characteristics-Modulation-frequency chirp-Heterojunction LASER-LASER
structures-LED Vs LASER diodes.

### Module III — (12 Hours)

Optical Detectors and Fibre optic link- Requirements for Detectors-Intrinsic and extrinsic absorption
responsivity-cut off wave length-Quantum efficiency- classification of detectors-Photodiodes-PN junction
photo diode-PIN photodiode- response and noise- APDs –Advantages of APD- APD Bandwidth and
noise-Phototransistor-parameters of phototransistor-problems-Detector performance parameters-noises-
NEP

Power launching and coupling- source to fibre coupling-joints- fibre to detector coupling- losses-fibre
splices, connectors and couplers-types-Fibre optic link-System considerations-link power budget-rise
time budget-Link Design

### Module IV — (10 Hours)

Fibre optic receivers-Block schematic- Data patterns-noice in receivers-Speckle noise-Reflection noise-
Receiver Circuit –pre amplifier-high impedance and transimpedance amplifier-equalization and
sensitivity.

Regeneration- inter symbol interference- Filter characteristics- Eye diagram- Effect of amplifier and
thermal noise- noise penalty in a practical system.

### Module V — (12 Hours)

Advanced system technology-Optical amplifiers-Raman and Erbium doped optical amplifiers-noises-
Wave length Division Multiplexing(WDM) and components-Optical network-wave length routed
networks.
Fibre optic sensors-classification-Fibre bragg gratings for strain and temperature sensors-displacement
sensor-optical computing concepts-optical logic gates.

Internal Continuous Assessment (Maximum Marks-50)
60% - Tests (minimum 2)
20% - Assignments (minimum 2) such as home work, problem solving, group discussions, quiz,
literature survey, seminar, term-project, software exercises, etc.
20% - Regularity in the class

## Text Books

1. Optical communication Systems-John Gower-PHI
2. Optical fibre Communication Systems-Principles and practice-John M. senior-Pearson
3. Optoelectronics devices and system-Dr. S. C. Gupta-PHI

## References

1. Optical fibre Communication-Keiser Gerd, Mc Graw Hill
2. Fibre optic communication system-Agarwal G. P., John Wiley & Sons
3. Fibre optic communications-Harold Kolimbiris-Pearson
4. Fibre optic communications-Joseph C. Palais-Pearson
5. Fibre optic communication – M. Nagabushaan, L. Satishkumar-Denett & Co.

## Notes & Resources

---

### Module I Notes — Optical Fibre Waveguides & Signal Degradation

#### 1.1 Review of Ray Theory & Key Optical Fibre Parameters

An optical fibre is a cylindrical dielectric waveguide comprising a high-index **core** (\(n_1\)), a lower-index **cladding** (\(n_2 < n_1\)), and a protective polymer buffer jacket. Light propagates along the core via **Total Internal Reflection (TIR)** at the core–cladding boundary.

- **Snell's Law:** \(n_1 \sin\phi_1 = n_2 \sin\phi_2\).
- **Critical Angle (\(\phi_c\)):** Minimum incidence angle (from normal) inside the core for TIR (\(\phi_2 = 90^\circ\)):
  $$\sin\phi_c = \frac{n_2}{n_1}$$
- **Relative Refractive Index Difference (\(\Delta\)):**
  $$\Delta = \frac{n_1^2 - n_2^2}{2 n_1^2} \approx \frac{n_1 - n_2}{n_1} \quad (\text{for weakly guiding fibres, } \Delta \ll 1)$$
- **Numerical Aperture (NA) & Acceptance Angle (\(\theta_a\)):** From a launch medium of index \(n_0\) (air: \(n_0 = 1\)), rays entering within the acceptance half-angle \(\theta_a\) undergo TIR:
  $$\text{NA} = n_0 \sin\theta_a = \sqrt{n_1^2 - n_2^2} \approx n_1 \sqrt{2\Delta}$$
  *(Skew rays follow helical paths without crossing the fibre axis and can be accepted at angles slightly above \(\theta_a\), though meridional rays govern the conservative NA specification.)*

---

#### 1.2 Electromagnetic Mode Theory, Phase/Group Velocity & V-Number

Solving **Maxwell's wave equation** in cylindrical coordinates \((r, \phi, z)\) for a dielectric core yields discrete standing-wave field distributions called **modes**:

$$\frac{\partial^2 E_z}{\partial r^2} + \frac{1}{r}\frac{\partial E_z}{\partial r} + \frac{1}{r^2}\frac{\partial^2 E_z}{\partial \phi^2} + \left(n^2 k_0^2 - \beta^2\right) E_z = 0$$

where \(k_0 = 2\pi / \lambda\) is the free-space propagation constant and \(\beta\) is the axial propagation constant.

- **Mode Classification:**
  - **Guided (Bound) Modes:** \(n_2 k_0 < \beta < n_1 k_0\). Oscillatory (Bessel \(J_\ell\)) inside the core, exponentially decaying (modified Bessel \(K_\ell\)) in the cladding. Include **TE**, **TM**, and hybrid **HE / EH** modes (grouped as linearly polarized **LP\(_{\ell m}\)** modes under weak guidance).
  - **Radiative (Cladding) Modes:** \(\beta < n_2 k_0\). Escape radially out of the core into the cladding/jacket.
  - **Leaky Modes:** Partially bound rays (often skew) that experience tunneling attenuation over distance.
- **Phase Velocity (\(v_p\)) & Group Velocity (\(v_g\)):**
  $$v_p = \frac{\omega}{\beta}, \qquad v_g = \frac{d\omega}{d\beta} = \frac{c}{N_g}, \qquad N_g = n_1 - \lambda \frac{dn_1}{d\lambda}$$
  Information (pulse envelopes) travels at \(v_g\), not \(v_p\); \(N_g\) is the **group refractive index**.
- **Normalized Frequency (V-Number):** Determines how many modes a fibre of core radius \(a\) supports at wavelength \(\lambda\):
  $$V = \frac{2\pi a}{\lambda}\sqrt{n_1^2 - n_2^2} = \frac{2\pi a}{\lambda}\,\text{NA}$$
- **Single-Mode Cutoff Condition:** Only the fundamental **HE\(_{11}\) / LP\(_{01}\)** mode propagates when \(V < 2.405\) (first zero of \(J_0\)). The **cutoff wavelength** is:
  $$\lambda_c = \frac{2\pi a \,\text{NA}}{2.405}$$
- **Step-Index vs. Graded-Index (GRIN) Fibres:**
  - **Step-Index (SI):** Uniform core index \(n_1\). Total guided modes (multimode, \(V \gg 1\)): \(M_{\text{SI}} \approx \dfrac{V^2}{2}\).
  - **Graded-Index (GRIN):** Core index decreases smoothly with profile parameter \(\alpha\):
    $$n(r) = \begin{cases} n_1 \sqrt{1 - 2\Delta (r/a)^\alpha}, & r < a \\ n_2, & r \ge a \end{cases}, \qquad M_{\text{GRIN}} \approx \left(\frac{\alpha}{\alpha + 2}\right)\frac{V^2}{2}$$
    For a parabolic profile (\(\alpha = 2\)), \(M_{\text{GRIN}} \approx V^2/4\) — half that of an SI fibre, while equalizing ray travel times!

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 260" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="390" y="21" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Optical Fibre Profiles: Step-Index (SMF / MMF), Graded-Index &amp; Total Internal Reflection</text><!-- Row 1: Step-Index MMF --><text x="80" y="47" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700" font-family="sans-serif">Index n(r)</text><text x="315" y="47" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700" font-family="sans-serif">Step-Index MMF (50–62.5 µm core)</text><!-- n(r) plot SI MMF --><line x1="35" y1="98" x2="125" y2="98" stroke="currentColor" stroke-width="1"/><path d="M 38 92 L 58 92 L 58 60 L 102 60 L 102 92 L 122 92" fill="none" stroke="#3b82f6" stroke-width="2"/><text x="53" y="64" text-anchor="end" fill="#3b82f6" font-size="8" font-family="sans-serif">n₁</text><text x="122" y="88" text-anchor="end" fill="currentColor" font-size="8" font-family="sans-serif">n₂</text><!-- Fibre cross section SI MMF --><rect x="155" y="56" width="320" height="44" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="1"/><rect x="155" y="64" width="320" height="28" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.2"/><polyline points="155,78 215,64 295,92 375,64 455,92 475,85" fill="none" stroke="#ef4444" stroke-width="1.6"/><line x1="155" y1="78" x2="475" y2="78" stroke="#10b981" stroke-width="1.4" stroke-dasharray="5,3"/><!-- Acceptance cone on left of SI MMF --><line x1="128" y1="62" x2="155" y2="78" stroke="#f59e0b" stroke-width="1.5"/><line x1="128" y1="94" x2="155" y2="78" stroke="#f59e0b" stroke-width="1.5"/><text x="505" y="74" fill="currentColor" font-size="8.5" font-family="sans-serif">Large intermodal</text><text x="505" y="86" fill="#ef4444" font-size="8.5" font-weight="600" font-family="sans-serif">dispersion (pulse spread)</text><!-- Output pulse wide --><path d="M 650 96 Q 688 52 726 96" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="1.6"/><!-- Row 2: Graded-Index MMF --><text x="315" y="122" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700" font-family="sans-serif">Graded-Index (GRIN) MMF (α ≈ 2)</text><line x1="35" y1="173" x2="125" y2="173" stroke="currentColor" stroke-width="1"/><path d="M 38 167 L 58 167 Q 80 120 102 167 L 122 167" fill="none" stroke="#10b981" stroke-width="2"/><rect x="155" y="131" width="320" height="44" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="1"/><rect x="155" y="139" width="320" height="28" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.2"/><path d="M 155 153 Q 195 129 235 153 T 315 153 T 395 153 T 475 153" fill="none" stroke="#10b981" stroke-width="1.7"/><line x1="155" y1="153" x2="475" y2="153" stroke="#3b82f6" stroke-width="1.3" stroke-dasharray="5,3"/><text x="505" y="149" fill="currentColor" font-size="8.5" font-family="sans-serif">Continuous refraction</text><text x="505" y="161" fill="#10b981" font-size="8.5" font-weight="600" font-family="sans-serif">equalizes ray delays</text><path d="M 668 171 Q 688 124 708 171" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.6"/><!-- Row 3: Step-Index SMF --><text x="315" y="197" text-anchor="middle" fill="#8b5cf6" font-size="10" font-weight="700" font-family="sans-serif">Step-Index SMF (8–10 µm core, V &lt; 2.405)</text><line x1="35" y1="240" x2="125" y2="240" stroke="currentColor" stroke-width="1"/><path d="M 38 234 L 72 234 L 72 208 L 88 208 L 88 234 L 122 234" fill="none" stroke="#8b5cf6" stroke-width="2"/><rect x="155" y="205" width="320" height="36" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="1"/><rect x="155" y="218" width="320" height="10" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" stroke-width="1.2"/><line x1="155" y1="223" x2="475" y2="223" stroke="#8b5cf6" stroke-width="2"/><text x="505" y="220" fill="currentColor" font-size="8.5" font-family="sans-serif">Zero intermodal</text><text x="505" y="232" fill="#8b5cf6" font-size="8.5" font-weight="600" font-family="sans-serif">dispersion (LP₀₁ only)</text><path d="M 678 238 Q 688 194 698 238" fill="rgba(139,92,246,0.25)" stroke="#8b5cf6" stroke-width="1.7"/><text x="688" y="47" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700" font-family="sans-serif">Output Pulse</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 1.1: Refractive-index profiles n(r), guided ray paths, and resulting output pulse broadening across Step-Index MMF, Graded-Index MMF, and Single-Mode Fibre (SMF).</figcaption></figure>

---

#### 1.3 Signal Degradation in Fibres: Attenuation & Dispersion

**1. Attenuation (\(\alpha\), in dB/km):**
$$\alpha = \frac{10}{L}\log_{10}\!\left(\frac{P_{\text{in}}}{P_{\text{out}}}\right) \quad \text{dB/km}$$

- **Absorption Losses:**
  - *Intrinsic:* UV electronic bandgap transitions and IR lattice vibrational (Si–O phonon) tails.
  - *Extrinsic:* Residual transition-metal ions (Fe, Cu, Cr) and **OH⁻ hydroxyl peaks** (most prominent at **1383 nm**; removed in "zero-water-peak" fibres).
- **Linear Scattering Losses:**
  - **Rayleigh Scattering:** Microscopic density/index fluctuations much smaller than \(\lambda\); obeys \(\alpha_R \propto \lambda^{-4}\) (dominant fundamental floor: ~0.16 dB/km at 1550 nm).
  - **Mie Scattering:** Inhomogeneities comparable to \(\lambda\) (bubbles, core–cladding irregularities).
- **Nonlinear Scattering Losses (at high optical power):**
  - **SBS (Stimulated Brillouin Scattering):** Forward light scatters backward off acoustic phonons (low threshold, narrow linewidth).
  - **SRS (Stimulated Raman Scattering):** Scatters light off optical phonons, shifting energy to longer wavelengths (exploited constructively in Raman amplifiers!).
- **Bending Losses:**
  - *Macrobending:* Curvature radii smaller than critical \(R_c\) cause evanescent tails to exceed \(c/n_2\) and radiate.
  - *Microbending:* Random microscopic axial distortions during cabling/pressure inducing mode coupling to radiative modes.

*(Classic low-loss silica windows: **850 nm** [~2.5 dB/km], **1310 nm** [~0.35 dB/km, zero dispersion], and **1550 nm** [~0.20 dB/km, minimum loss].)*

**2. Dispersion Mechanisms (Pulse Broadening):**

| Mechanism | Cause | Formula (per km) | Dominant Fibre |
| :--- | :--- | :--- | :--- |
| **Intermodal (SI)** | Different ray path lengths | \(\Delta\tau_{\text{mod}} = \dfrac{L n_1 (n_1 - n_2)}{c n_2} \approx \dfrac{L n_1 \Delta}{c}\) | Step-index MMF |
| **Intermodal (GRIN, \(\alpha=2\))** | Residual delay mismatch | \(\Delta\tau_{\text{GRIN}} \approx \dfrac{L n_1 \Delta^2}{8c}\) | Graded-index MMF |
| **Material (\(D_m\))** | \(n(\lambda)\) wavelength dependence | \(\Delta\tau_m = |D_m|\,\Delta\lambda\,L, \quad D_m = -\dfrac{\lambda}{c}\dfrac{d^2n}{d\lambda^2}\) | SMF & MMF |
| **Waveguide (\(D_w\))** | Modal field fraction in core/clad | \(\Delta\tau_w = |D_w|\,\Delta\lambda\,L\) | SMF (cancels \(D_m\) at 1310 nm!) |

- **Total Dispersion** (combining uncorrelated broadening):
  $$\Delta\tau_{\text{total}} = \sqrt{\Delta\tau_{\text{intermodal}}^2 + \Delta\tau_{\text{intramodal}}^2}, \qquad \Delta\tau_{\text{intra}} = |D_m + D_w|\,\Delta\lambda\,L$$
- **Bandwidth–Length Product (NRZ):** \(B_T \cdot L \le \dfrac{0.7}{\Delta\tau/L}\) (or conservative \(\dfrac{1}{2\,\Delta\tau/L}\)).
- **Modal Noise & Mode Coupling:** Laser speckle interference in MMF junctions creates amplitude fluctuations (modal noise). Random perturbations exchange power among guided modes (**mode coupling**), converting \(L\)-scaling intermodal dispersion into \(\sqrt{L}\)-scaling beyond the coupling length \(L_c\).

---

#### Worked Examples — Module I

**Example 1.1 — Step-Index Fibre NA, V-Number, Modes & Cutoff**
> A step-index fibre has \(n_1 = 1.48\), \(n_2 = 1.46\), core diameter \(2a = 50\ \mu\text{m}\), and operates at \(\lambda = 850\text{ nm}\). Calculate (a) \(\Delta\), NA, \(\theta_a\), and \(\phi_c\); (b) V-number and approximate number of guided modes; (c) required core diameter for single-mode operation at \(\lambda_c = 1250\text{ nm}\).

**Solution:**
- **(a)** \(\Delta = \dfrac{1.48^2 - 1.46^2}{2(1.48)^2} = \dfrac{0.0588}{4.3808} = \mathbf{0.01342}\) (1.34%).
  $$\text{NA} = \sqrt{1.48^2 - 1.46^2} = \sqrt{0.0588} = \mathbf{0.2425}$$
  $$\theta_a = \arcsin(0.2425) = \mathbf{14.03^\circ}, \qquad \phi_c = \arcsin\!\left(\frac{1.46}{1.48}\right) = \mathbf{80.57^\circ}$$
- **(b)** \(V = \dfrac{2\pi (25\times 10^{-6})}{0.85\times 10^{-6}}(0.2425) = \mathbf{44.81}\).
  $$M_{\text{SI}} \approx \frac{V^2}{2} = \frac{44.81^2}{2} \approx \mathbf{1004\text{ modes}}$$
  *(A parabolic GRIN fibre with the same \(V\) supports \(V^2/4 \approx 502\) modes.)*
- **(c)** For \(V = 2.405\) at \(\lambda_c = 1.25\ \mu\text{m}\):
  $$a = \frac{2.405\,\lambda_c}{2\pi\,\text{NA}} = \frac{2.405 \times 1.25}{2\pi \times 0.2425} = 1.973\ \mu\text{m} \implies 2a = \mathbf{3.95\ \mu\text{m}}$$

**Example 1.2 — Attenuation & Dispersion Comparison (SI vs. GRIN)**
> A 10 km fibre receives \(P_{\text{in}} = 2\text{ mW}\) and outputs \(50\ \mu\text{W}\). Find \(\alpha\) (dB/km). For \(n_1 = 1.48, n_2 = 1.46\), compare 1 km intermodal pulse broadening for SI versus parabolic GRIN (\(\alpha = 2\)).

**Solution:**
- Attenuation: \(\alpha = \dfrac{10}{10}\log_{10}\!\left(\dfrac{2\times 10^{-3}}{50\times 10^{-6}}\right) = \log_{10}(40) = \mathbf{1.602\text{ dB/km}}\).
- Step-index intermodal spread (exact):
  $$\Delta\tau_{\text{SI}} = \frac{1000 \times 1.48 \times 0.02}{3\times 10^8 \times 1.46} = \mathbf{67.58\text{ ns/km}} \quad \left(\text{BL} \approx \frac{1}{2\Delta\tau} = 7.40\text{ Mbps}\cdot\text{km}\right)$$
- Parabolic GRIN intermodal spread (\(\Delta = 0.01342\)):
  $$\Delta\tau_{\text{GRIN}} \approx \frac{L n_1 \Delta^2}{8c} = \frac{1000 \times 1.48 \times (0.01342)^2}{8 \times 3\times 10^8} = \mathbf{0.111\text{ ns/km}}$$
  Grading reduces intermodal dispersion by **~600×**!

#### Practice Problems — Module I
1. Calculate Rayleigh scattering loss scaling if wavelength increases from 850 nm to 1550 nm. *(Ans: \((850/1550)^4 = 0.0905\), i.e., **11× lower** loss!)*
2. An SMF has total dispersion \(D = 17\text{ ps/(nm}\cdot\text{km)}\) at 1550 nm over 50 km using a laser with \(\Delta\lambda = 0.2\text{ nm}\). Find pulse broadening. *(Ans: 170 ps)*

---

### Module II Notes — Optical Sources (LEDs & LASER Diodes)

#### 2.1 Light Emitting Diodes (LEDs)

**Semiconductor Physics — Direct vs. Indirect Bandgap:**
- **Direct Bandgap (GaAs, InP, InGaAsP, AlGaAs):** Conduction-band minimum and valence-band maximum align at crystal momentum \(k = 0\). Radiative recombination directly emits a photon (\(\lambda \approx 1.24 / E_g[\text{eV}]\ \mu\text{m}\)) with high efficiency.
- **Indirect Bandgap (Si, Ge):** Minimum and maximum are misaligned in \(k\)-space; recombination requires a phonon (heat), making radiative efficiency extremely low.

**Carrier Dynamics in an \(n^+p\) Junction under Forward Bias:**
Injected minority electrons in the \(p\)-region decay exponentially:
$$\Delta n(x) = \Delta n(0)\, e^{-x/L_n}, \qquad L_n = \sqrt{D_n \tau}$$
where \(D_n\) is the diffusion coefficient and \(L_n\) is the diffusion length. Total carrier lifetime \(\tau\) combines radiative (\(\tau_r\)) and non-radiative (\(\tau_{nr}\)) lifetimes:
$$\frac{1}{\tau} = \frac{1}{\tau_r} + \frac{1}{\tau_{nr}}$$

- **Injection Efficiency (\(\eta_{\text{inj}}\)):** Fraction of junction current injected as useful minority carriers (\(\approx 1\) in \(n^+p\) and double-heterojunction LEDs).
- **Internal Quantum Efficiency (\(\eta_{\text{int}}\)):**
  $$\eta_{\text{int}} = \frac{R_r}{R_r + R_{nr}} = \frac{\tau}{\tau_r} = \frac{\tau_{nr}}{\tau_r + \tau_{nr}}$$
- **Internally Generated Optical Power (\(P_{\text{int}}\)):**
  $$P_{\text{int}} = \eta_{\text{int}} \frac{h c I}{q \lambda}$$
- **External Quantum Efficiency (\(\eta_{\text{ext}}\)) & Overall Power Efficiency:** Only photons inside the critical TIR cone (\(\phi < \sin^{-1}(n_0/n_s)\)) escape the semiconductor (index \(n_s \approx 3.5\)) without Fresnel reflection:
  $$\eta_{\text{ext}} \approx \frac{\eta_{\text{int}}}{n_s (n_s + 1)^2} \quad (\text{typically } 1\text{–}3\%\text{ into air}), \qquad \eta_p = \frac{P_{\text{opt}}}{V_F I}$$

**Heterojunction LEDs, Structures & Bandwidth:**
- **Double-Heterojunction (DH) LED:** Sandwiches a thin, narrow-bandgap active layer (e.g., GaAs) between wider-bandgap cladding layers (AlGaAs). Simultaneously **confines carriers** (potential barrier) and **confines photons** (higher \(n\)), boosting efficiency and reducing self-absorption.
- **SLED (Surface-Emitting LED, Burrus type):** Light exits perpendicular to the junction via an etched well; broad beam (Lambertian), lower coupling efficiency, suitable for large-core MMF.
- **ELED (Edge-Emitting LED):** Guided laterally along a narrow stripe; narrower beam, faster modulation, higher coupling into SMF/MMF.
- **Modulation Bandwidth:** For sinusoidal modulation at frequency \(\omega\):
  $$P(\omega) = \frac{P_0}{\sqrt{1 + (\omega \tau)^2}}$$
  - **Optical 3-dB Bandwidth** (\(P(\omega)/P_0 = 0.5\)): \(f_{3\text{dB,opt}} = \dfrac{\sqrt{3}}{2\pi \tau}\)
  - **Electrical 3-dB Bandwidth** (\(I_{\text{det}}(\omega)^2 \propto P^2 = 0.5\)): \(f_{3\text{dB,el}} = \dfrac{1}{2\pi \tau}\)
  *(Note: \(f_{3\text{dB,opt}} = \sqrt{3}\, f_{3\text{dB,el}}\).)*
- **Temperature Effects:** Output power drops exponentially with rising junction temperature due to increased non-radiative (Auger/defect) recombination; peak wavelength shifts red (~0.3–0.5 nm/\(^\circ\)C).
- **LED Drive Circuits:**
  - *Analog:* Class-A transconductance/op-amp current driver with DC bias point in linear \(P\)–\(I\) region.
  - *Digital:* Fast BJT/FET switch (or differential emitter-coupled pair) with **speed-up peaking capacitor** across the series resistor to sweep stored charge quickly.

---

#### 2.2 LASER Diodes (Light Amplification by Stimulated Emission of Radiation)

**Three Fundamental Transitions & Einstein's Relations:**
1. **Absorption:** Photon lifts electron from \(E_1 \to E_2\) (rate \(\propto B_{12} N_1 \rho(\nu)\)).
2. **Spontaneous Emission:** Electron drops randomly \(E_2 \to E_1\), emitting incoherent photon (rate \(\propto A_{21} N_2\)).
3. **Stimulated Emission:** Incident photon triggers an identical (coherent, same phase/frequency/polarization) photon (rate \(\propto B_{21} N_2 \rho(\nu)\)).

In thermal equilibrium (\(g_1 = g_2\)):
$$B_{12} = B_{21}, \qquad \frac{A_{21}}{B_{21}} = \frac{8\pi h \nu^3}{c^3}, \qquad \frac{\text{Stimulated}}{\text{Spontaneous}} = \frac{1}{e^{h\nu / k_B T} - 1}$$

**Condition for Lasing — Population Inversion & Threshold Gain:**
- Net optical gain requires **population inversion** (\(N_2 > N_1\); in semiconductors, **Bernard–Duraffourg condition**: \(E_{Fc} - E_{Fv} > h\nu > E_g\)).
- Inside a **Fabry–Pérot cavity** of length \(L\) with facet reflectivities \(R_1, R_2\) and internal loss \(\alpha_i\), round-trip amplitude must equal unity:
  $$g_{\text{th}} = \alpha_i + \alpha_m = \alpha_i + \frac{1}{2L}\ln\!\left(\frac{1}{R_1 R_2}\right)$$
- **Longitudinal Mode Spacing:** Standing-wave condition \(m\lambda = 2nL\) yields:
  $$\Delta\lambda = \frac{\lambda^2}{2 n_g L}, \qquad \Delta\nu = \frac{c}{2 n_g L}$$
- **Rate Equations** (carrier density \(N\), photon density \(S\), group velocity \(v_g\), confinement factor \(\Gamma\)):
  $$\frac{dN}{dt} = \frac{I}{qV} - \frac{N}{\tau_n} - v_g g(N) S, \qquad \frac{dS}{dt} = \Gamma v_g g(N) S - \frac{S}{\tau_p} + \Gamma \beta_{\text{sp}} \frac{N}{\tau_n}$$
- **Modulation & Frequency Chirp:** Direct current modulation alters carrier density \(N\), which alters refractive index \(n\) (plasma effect), shifting the lasing wavelength during pulse edges — called **frequency chirp** (\(\Delta\nu\)). Chirp interacts with fibre dispersion to limit high-speed links (mitigated using external Mach–Zehnder modulators and **DFB** lasers).
- **Advanced Laser Structures:** **DH**, **Quantum-Well (QW)** (ultra-low \(I_{\text{th}}\)), **DFB** (Distributed Feedback — grating locks single longitudinal mode), and **VCSEL** (Vertical-Cavity Surface-Emitting Laser — low cost, circular beam).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="390" y="21" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Optical Sources: Double-Heterojunction LED vs. Fabry–Pérot Laser Diode Cavity</text><!-- Left: DH-LED --><rect x="18" y="38" width="260" height="196" rx="8" fill="rgba(59,130,246,0.04)" stroke="#3b82f6" stroke-opacity="0.45" stroke-width="1.2"/><text x="148" y="57" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700" font-family="sans-serif">DH-SLED (Spontaneous)</text><!-- Layers --><rect x="52" y="76" width="192" height="24" fill="rgba(239,68,68,0.2)" stroke="#ef4444" stroke-width="1.2"/><text x="148" y="92" text-anchor="middle" fill="#ef4444" font-size="9" font-weight="600" font-family="sans-serif">p-AlGaAs Cladding (wide Eg)</text><rect x="52" y="100" width="192" height="18" fill="rgba(16,185,129,0.28)" stroke="#10b981" stroke-width="1.4"/><text x="148" y="113" text-anchor="middle" fill="#10b981" font-size="8.5" font-weight="700" font-family="sans-serif">Active GaAs (narrow Eg, high n)</text><rect x="52" y="118" width="192" height="24" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="1.2"/><text x="148" y="134" text-anchor="middle" fill="#3b82f6" font-size="9" font-weight="600" font-family="sans-serif">n-AlGaAs Cladding (wide Eg)</text><!-- Etched well + rays --><rect x="128" y="142" width="40" height="18" fill="none" stroke="currentColor" stroke-width="1.2"/><line x1="148" y1="118" x2="122" y2="180" stroke="#f59e0b" stroke-width="1.5"/><line x1="148" y1="118" x2="148" y2="185" stroke="#f59e0b" stroke-width="1.5"/><line x1="148" y1="118" x2="174" y2="180" stroke="#f59e0b" stroke-width="1.5"/><text x="148" y="202" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-weight="600" font-family="sans-serif">Lambertian Beam (Incoherent)</text><text x="148" y="218" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="sans-serif">Spectral width Δλ ≈ 30–100 nm</text><!-- Right: Fabry-Perot Laser Cavity --><rect x="298" y="38" width="464" height="196" rx="8" fill="rgba(139,92,246,0.04)" stroke="#8b5cf6" stroke-opacity="0.45" stroke-width="1.2"/><text x="530" y="57" text-anchor="middle" fill="#8b5cf6" font-size="11.5" font-weight="700" font-family="sans-serif">Fabry–Pérot Laser Diode Cavity (Stimulated)</text><!-- Mirrors R1 and R2 --><rect x="330" y="76" width="8" height="72" fill="#3b82f6" stroke="currentColor" stroke-width="1"/><text x="324" y="114" text-anchor="end" fill="#3b82f6" font-size="8.5" font-weight="700" font-family="sans-serif">R₁</text><rect x="598" y="76" width="8" height="72" fill="rgba(59,130,246,0.55)" stroke="#3b82f6" stroke-width="1.4"/><text x="611" y="96" fill="#3b82f6" font-size="8.5" font-weight="700" font-family="sans-serif">R₂</text><!-- Cavity active region --><rect x="338" y="76" width="260" height="72" fill="rgba(16,185,129,0.08)" stroke="currentColor" stroke-width="1.2"/><rect x="338" y="102" width="260" height="20" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="1.3"/><!-- Standing wave inside active region --><path d="M 338 112 Q 354 94 370 112 T 402 112 T 434 112 T 466 112 T 498 112 T 530 112 T 562 112 T 598 112" fill="none" stroke="#ef4444" stroke-width="1.8"/><text x="468" y="89" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="sans-serif">Cavity Length L (mλ = 2nL)</text><text x="468" y="140" text-anchor="middle" fill="#10b981" font-size="8.5" font-weight="600" font-family="sans-serif">g_th = αᵢ + (1/2L) ln(1 / R₁R₂)</text><!-- Coherent Output Beam --><line x1="606" y1="106" x2="670" y2="106" stroke="#ef4444" stroke-width="2"/><polygon points="675,106 666,101 666,111" fill="#ef4444"/><line x1="606" y1="118" x2="670" y2="118" stroke="#ef4444" stroke-width="2"/><polygon points="675,118 666,113 666,123" fill="#ef4444"/><text x="682" y="108" fill="#ef4444" font-size="8.5" font-weight="700" font-family="sans-serif">Coherent</text><text x="682" y="120" fill="#ef4444" font-size="8.5" font-weight="700" font-family="sans-serif">Beam</text><!-- Mini Spectrum inset bottom right --><line x1="335" y1="210" x2="610" y2="210" stroke="currentColor" stroke-width="1.2"/><path d="M 355 210 Q 415 162 475 210" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="3,2"/><line x1="398" y1="210" x2="398" y2="192" stroke="#ef4444" stroke-width="2"/><line x1="415" y1="210" x2="415" y2="168" stroke="#ef4444" stroke-width="2.4"/><line x1="432" y1="210" x2="432" y2="190" stroke="#ef4444" stroke-width="2"/><text x="415" y="224" text-anchor="middle" fill="#ef4444" font-size="8.5" font-family="sans-serif">FP Modes (Δλ = λ² / 2n_g L)</text><text x="678" y="198" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="sans-serif">vs. broad LED</text><text x="678" y="210" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-weight="600" font-family="sans-serif">gain curve</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 2.1: Double-heterojunction surface-emitting LED producing incoherent Lambertian emission (left) contrasted with a Fabry–Pérot laser diode cavity generating coherent standing-wave longitudinal modes (right).</figcaption></figure>

---

#### 2.3 LED vs. LASER Diode Comparison

| Parameter | LED | LASER Diode (LD) |
| :--- | :--- | :--- |
| **Emission Mechanism** | Spontaneous (incoherent) | Stimulated (coherent) |
| **Spectral Width (\(\Delta\lambda\))** | 30–100 nm (broad) | 0.1–3 nm (FP); &lt; 0.01 nm (DFB) |
| **Output Power Coupled (SMF)** | Low (~10–50 µW) | High (1–10+ mW) |
| **Modulation Bandwidth** | Up to ~200 MHz | 1–40+ GHz |
| **Threshold Current (\(I_{\text{th}}\))** | None (linear from 0) | Required (nonlinear kink) |
| **Temperature Sensitivity** | Moderate | High (needs TEC/feedback) |
| **Cost & Drive Complexity** | Low, simple driver | Higher, needs APC + cooling |

---

#### Worked Examples — Module II

**Example 2.1 — LED Quantum Efficiency, Power & Bandwidth**
> A GaAs LED (\(\lambda = 870\text{ nm}\), \(n_s = 3.5\)) operates at \(I = 50\text{ mA}\) with \(\tau_r = 40\text{ ns}\) and \(\tau_{nr} = 60\text{ ns}\). Calculate \(\tau\), \(\eta_{\text{int}}\), \(P_{\text{int}}\), \(\eta_{\text{ext}}\), and both optical and electrical 3-dB modulation bandwidths.

**Solution:**
- Bulk lifetime: \(\dfrac{1}{\tau} = \dfrac{1}{40} + \dfrac{1}{60} = \dfrac{5}{120} \implies \tau = \mathbf{24\text{ ns}}\).
- \(\eta_{\text{int}} = \dfrac{\tau}{\tau_r} = \dfrac{24}{40} = \mathbf{0.60\ (60\%)}\).
- Photon energy: \(E_{ph} = \dfrac{1.24}{0.870} = 1.425\text{ eV}\) (exact \(hc/q\lambda = 1.426\text{ eV}\)).
- Internally generated power:
  $$P_{\text{int}} = 0.60 \times 1.426 \times 0.050 = \mathbf{42.79\text{ mW}}$$
- External emission factor (semiconductor-to-air): \(\dfrac{1}{n_s(n_s+1)^2} = \dfrac{1}{3.5(4.5)^2} = 0.01411\).
  \(P_{\text{ext}} = 0.01411 \times 42.79 = \mathbf{0.604\text{ mW}}\) (overall \(\eta_{\text{ext}} = 0.85\%\)).
- Modulation bandwidths:
  $$f_{3\text{dB,el}} = \frac{1}{2\pi \times 24\times 10^{-9}} = \mathbf{6.63\text{ MHz}}, \qquad f_{3\text{dB,opt}} = \sqrt{3}\,f_{3\text{dB,el}} = \mathbf{11.49\text{ MHz}}$$

**Example 2.2 — Fabry–Pérot Laser Threshold Gain & Mode Spacing**
> A GaAs laser diode has \(L = 300\ \mu\text{m}\), \(n_g \approx n = 3.6\), internal loss \(\alpha_i = 20\text{ cm}^{-1}\), and cleaved facets (\(R_1 = R_2 = 0.32\)). Find \(g_{\text{th}}\) and the longitudinal mode spacing \(\Delta\lambda\) and \(\Delta\nu\) around \(\lambda = 850\text{ nm}\).

**Solution:**
- Mirror loss: \(\alpha_m = \dfrac{1}{2(0.03)}\ln\!\left(\dfrac{1}{0.32^2}\right) = \dfrac{1}{0.03}\ln\!\left(\dfrac{1}{0.32}\right) = 37.98\text{ cm}^{-1}\).
- Threshold gain: \(g_{\text{th}} = 20 + 37.98 = \mathbf{57.98\text{ cm}^{-1}}\).
- Mode spacing:
  $$\Delta\lambda = \frac{(850\times 10^{-9})^2}{2 \times 3.6 \times 300\times 10^{-6}} = \mathbf{0.334\text{ nm}}, \qquad \Delta\nu = \frac{3\times 10^8}{2.16\times 10^{-3}} = \mathbf{138.9\text{ GHz}}$$

#### Practice Problems — Module II
1. Verify that the ratio of spontaneous to stimulated emission rates at \(T = 300\text{ K}\) and \(\lambda = 1550\text{ nm}\) is \(\gg 1\) (explaining why population inversion is mandatory for lasing). *(Ans: \(e^{hc/\lambda k_B T} - 1 \approx e^{31} \approx 2.9\times 10^{13}\))*
2. If an InGaAsP LED has \(f_{3\text{dB,opt}} = 100\text{ MHz}\), find its effective carrier lifetime \(\tau\). *(Ans: 2.76 ns)*

---

### Module III Notes — Optical Detectors, Coupling & Fibre Optic Link Design

#### 3.1 Photodetector Physics & Performance Parameters

- **Intrinsic vs. Extrinsic Absorption:** Intrinsic semiconductors absorb photons when \(E_{ph} = hc/\lambda \ge E_g\), establishing the **cutoff wavelength**:
  $$\lambda_c = \frac{hc}{E_g} \approx \frac{1.24}{E_g\text{ (eV)}}\ \mu\text{m}$$
  Extrinsic detectors use dopant-level transitions to detect longer IR wavelengths (requires cooling).
- **Quantum Efficiency (\(\eta\)):** Ratio of generated electron–hole pairs to incident photons:
  $$\eta = \frac{I_p / q}{P_0 / (h\nu)}$$
- **Responsivity (\(\mathcal{R}\), in A/W):** Photocurrent per unit incident optical power:
  $$\mathcal{R} = \frac{I_p}{P_0} = \frac{\eta q \lambda}{hc} \approx \frac{\eta\,\lambda(\mu\text{m})}{1.24}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 245" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="390" y="21" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Photodiode Responsivity Curves vs. Wavelength (Si, Ge &amp; InGaAs)</text><!-- Axes --><line x1="78" y1="196" x2="710" y2="196" stroke="currentColor" stroke-width="1.6"/><line x1="78" y1="196" x2="78" y2="42" stroke="currentColor" stroke-width="1.6"/><!-- Grid horizontal (0.2, 0.4, 0.6, 0.8, 1.0, 1.2 A/W; y=196 - R*125) --><g stroke="currentColor" stroke-opacity="0.14" stroke-dasharray="3,3"><line x1="78" y1="171" x2="710" y2="171"/><line x1="78" y1="146" x2="710" y2="146"/><line x1="78" y1="121" x2="710" y2="121"/><line x1="78" y1="96" x2="710" y2="96"/><line x1="78" y1="71" x2="710" y2="71"/><line x1="78" y1="46" x2="710" y2="46"/></g><!-- Y labels --><g font-family="sans-serif" font-size="9" text-anchor="end" fill="currentColor"><text x="70" y="199">0.0</text><text x="70" y="174">0.2</text><text x="70" y="149">0.4</text><text x="70" y="124">0.6</text><text x="70" y="99">0.8</text><text x="70" y="74">1.0</text><text x="70" y="49">1.2</text></g><text x="26" y="120" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600" font-family="sans-serif" transform="rotate(-90 26 120)">Responsivity ℛ (A/W)</text><!-- X scale: 0.4 to 1.8 µm -> x = 78 + (λ - 0.4)*440 --><g font-family="sans-serif" font-size="9" text-anchor="middle" fill="currentColor"><text x="78" y="212">0.4</text><text x="166" y="212">0.6</text><text x="254" y="212">0.8</text><text x="342" y="212">1.0</text><text x="430" y="212">1.2</text><text x="518" y="212">1.4</text><text x="606" y="212">1.6</text><text x="694" y="212">1.8</text></g><text x="394" y="232" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600" font-family="sans-serif">Wavelength λ (µm)</text><!-- 100% QE reference line: R = λ/1.24 --><line x1="78" y1="156" x2="635" y2="43" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2" stroke-dasharray="5,4"/><text x="625" y="54" text-anchor="end" fill="currentColor" font-size="8.5" font-family="sans-serif">η = 100%</text><!-- Si curve (peak ~0.60 at 0.85µm, cutoff ~1.1µm) --><path d="M 92 178 C 140 160 220 132 276 121 C 325 112 348 118 370 148 L 386 196" fill="none" stroke="#3b82f6" stroke-width="2.4"/><text x="236" y="114" fill="#3b82f6" font-size="10.5" font-weight="700" font-family="sans-serif">Si (λ_c ≈ 1.1 µm)</text><!-- Ge curve (peak ~0.85 at 1.45-1.55µm, cutoff ~1.8µm) --><path d="M 210 175 C 300 138 410 105 518 89 C 565 86 600 94 622 128 L 650 196" fill="none" stroke="#f59e0b" stroke-width="2.4"/><text x="455" y="116" fill="#f59e0b" font-size="10.5" font-weight="700" font-family="sans-serif">Ge (λ_c ≈ 1.8 µm)</text><!-- InGaAs curve (peak ~1.06 at 1.55µm, cutoff ~1.65µm) --><path d="M 320 136 C 390 108 490 80 584 63 C 606 60 618 70 628 112 L 642 196" fill="none" stroke="#10b981" stroke-width="2.5"/><text x="530" y="61" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700" font-family="sans-serif">InGaAs (λ_c ≈ 1.65 µm)</text><!-- Telecom windows markers --><line x1="276" y1="44" x2="276" y2="196" stroke="#8b5cf6" stroke-width="1" stroke-dasharray="2,3"/><text x="276" y="38" text-anchor="middle" fill="#8b5cf6" font-size="8" font-weight="600" font-family="sans-serif">850 nm</text><line x1="478" y1="44" x2="478" y2="196" stroke="#8b5cf6" stroke-width="1" stroke-dasharray="2,3"/><text x="478" y="38" text-anchor="middle" fill="#8b5cf6" font-size="8" font-weight="600" font-family="sans-serif">1310 nm</text><line x1="584" y1="44" x2="584" y2="196" stroke="#ef4444" stroke-width="1" stroke-dasharray="2,3"/><text x="584" y="38" text-anchor="middle" fill="#ef4444" font-size="8" font-weight="700" font-family="sans-serif">1550 nm</text><!-- APD note box --><rect x="92" y="54" width="160" height="36" rx="5" fill="rgba(239,68,68,0.08)" stroke="#ef4444" stroke-width="1.2"/><text x="172" y="69" text-anchor="middle" fill="#ef4444" font-size="9" font-weight="700" font-family="sans-serif">APD Effective Responsivity:</text><text x="172" y="82" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">ℛ_APD = M · ℛ_PIN  (M = 10–100)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 3.1: Typical PIN photodiode responsivity curves for Si, Ge, and InGaAs across the three optical telecom windows (850, 1310, 1550 nm), bounded by the 100% quantum efficiency line.</figcaption></figure>

---

#### 3.2 Types of Photodetectors, Noise & NEP

- **PN Photodiode:** Simple reverse-biased junction; narrow depletion region limits quantum efficiency and increases junction capacitance (slow).
- **PIN Photodiode:** Inserts a wide, lightly doped **intrinsic (`I`)** layer between \(p^+\) and \(n^+\), achieving high \(\eta\) (~85%), low capacitance, and fast transit time (tens of GHz).
- **Avalanche Photodiode (APD):** High reverse bias triggers **impact ionization** giving internal current gain \(M\) (~10–100), so \(I_{\text{APD}} = M \mathcal{R} P_0\).
  - **Excess Noise Factor:** \(F(M) = k_{\text{eff}} M + (1 - k_{\text{eff}})(2 - 1/M) \approx M^x\) (where \(x \approx 0.3\text{–}0.5\) for Si, \(0.7\text{–}1.0\) for Ge/InGaAs).
  - **Gain–Bandwidth Trade-off:** Constant GBW product at high \(M\) limits speed; boosts receiver sensitivity by **5–10 dB** over PIN when thermal noise dominates.
- **Phototransistor:** BJT with exposed base-collector junction supplying internal \(\beta\) gain; high sensitivity at low speed (kHz–MHz) for optocouplers/industrial sensors.

**Noise Currents & Sensitivity Metrics (bandwidth \(B\), temperature \(T\), load \(R_L\)):**
$$\overline{i_s^2} = 2q (I_p + I_d) M^2 F(M) B \quad (\text{Shot + Dark}), \qquad \overline{i_T^2} = \frac{4 k_B T B}{R_L} \quad (\text{Thermal / Johnson})$$
$$\text{SNR}_{\text{APD}} = \frac{(M \mathcal{R} P_0)^2}{2q(I_p + I_d) M^2 F(M) B + \dfrac{4 k_B T B}{R_L}}$$
- **Noise Equivalent Power (NEP):** Incident optical power yielding \(\text{SNR} = 1\) in \(B = 1\text{ Hz}\): \(\text{NEP} = \dfrac{i_{n,\text{rms}}}{\mathcal{R}\sqrt{B}}\) (W/\(\sqrt{\text{Hz}}\)).
- **Specific Detectivity (\(D^*\)):** \(D^* = \dfrac{\sqrt{A}}{\text{NEP}}\) (cm\(\cdot\sqrt{\text{Hz}}\)/W).

---

#### 3.3 Power Launching, Coupling & Optical Link Design

- **Source-to-Fibre Coupling Loss:**
  - *Lambertian LED into step-index fibre:* \(\eta_{\text{coupl}} \approx (\text{NA})^2\) (huge loss: typically −10 to −17 dB).
  - *Fresnel Reflection Loss* per air-gap glass interface (\(n_1 \approx 1.48, n_0 = 1\)):
    $$R_F = \left(\frac{n_1 - n_0}{n_1 + n_0}\right)^2 \approx 0.0374 \implies L_F = -10\log_{10}(1 - R_F) \approx 0.17\text{ dB/face}$$
  - *Misalignment Losses:* Lateral (offset \(d\)), Longitudinal (gap \(s\)), and Angular (\(\theta\)) — lateral offset dominates in SMF!
- **Splices, Connectors & Couplers:**
  - *Fusion Splice:* Electric-arc weld; **0.02–0.1 dB** permanent loss.
  - *Mechanical Splice / Connectors (SC, LC, FC):* Demountable alignment ferrules; **0.2–0.5 dB** loss.
  - *Couplers:* Directional (2×2 fused biconical taper), Star (\(N \times N\)), Y-splitter, and WDM couplers.
- **Link Power Budget:**
  $$P_T - P_R \ge \alpha_f L + N_c \alpha_c + N_s \alpha_s + M_s$$
- **Link Rise-Time Budget:** Ensures overall system rise time \(t_{\text{sys}}\) supports the bit rate (\(B_T\)):
  $$t_{\text{sys}} = \sqrt{t_{\text{tx}}^2 + t_{\text{mat}}^2 + t_{\text{wg}}^2 + t_{\text{mod}}^2 + t_{\text{rx}}^2} \le \begin{cases} 0.70\, T_b & \text{(NRZ)} \\ 0.35\, T_b & \text{(RZ)} \end{cases}$$

---

#### Worked Example — Module III

**Example 3.1 — Complete SMF Link Power & Rise-Time Budget (1 Gbps NRZ)**
> Design check for a **40 km**, **1 Gbps NRZ** single-mode link at 1550 nm: \(P_T = 0\text{ dBm}\), \(P_R = -28\text{ dBm}\), \(\alpha_f = 0.25\text{ dB/km}\), 2 connectors (0.5 dB each), 4 splices (0.1 dB each), required system margin \(M_s = 6\text{ dB}\). Source rise time \(t_{\text{tx}} = 250\text{ ps}\), spectral width \(\Delta\lambda = 0.4\text{ nm}\), fibre dispersion \(D = 17\text{ ps/(nm}\cdot\text{km)}\), receiver rise time \(t_{\text{rx}} = 300\text{ ps}\). Also find InGaAs PIN responsivity (\(\eta = 0.85\)).

**Solution:**
- **Responsivity:** \(\mathcal{R} = \dfrac{0.85 \times 1.55}{1.24} = \mathbf{1.062\text{ A/W}}\).
- **Power Budget:** Available \(= 0 - (-28) = 28\text{ dB}\).
  Total loss \(= 40(0.25) + 2(0.5) + 4(0.1) + 6 = 10 + 1.0 + 0.4 + 6.0 = 17.4\text{ dB}\).
  Excess margin \(= 28 - 17.4 = \mathbf{+10.6\text{ dB}}\) (**PASS**).
- **Rise-Time Budget:** Max allowed (\(T_b = 1\text{ ns}\), NRZ): \(t_{\text{max}} = 0.70 \times 1000 = 700\text{ ps}\).
  Fibre chromatic dispersion: \(t_{\text{fib}} = 17 \times 0.4 \times 40 = 272\text{ ps}\).
  $$t_{\text{sys}} = \sqrt{250^2 + 300^2 + 272^2} = \sqrt{226{,}484} = \mathbf{475.9\text{ ps}} \le 700\text{ ps} \quad (\textbf{PASS})$$

#### Practice Problems — Module III
1. What is the cutoff wavelength of a silicon photodiode (\(E_g = 1.12\text{ eV}\)) versus germanium (\(E_g = 0.67\text{ eV}\))? *(Ans: Si = 1.11 µm; Ge = 1.85 µm)*
2. Find the Fresnel reflection loss (in dB) of an air-filled butt joint between two silica fibres (\(n = 1.48\)). *(Ans: \(2 \times 0.165 = 0.33\text{ dB}\) total)*

---

### Module IV Notes — Fibre Optic Receivers & Regeneration

#### 4.1 Receiver Block Schematic, Data Patterns & Noise

A digital optical receiver executes **3R Regeneration** (**R**eshape, **R**etime, **R**egenerate) via:
1. **Photodetector (PIN/APD):** Converts optical pulses to weak photocurrent (nA–µA).
2. **Pre-Amplifier (Front-End):** Amplifies photocurrent into a low-noise voltage.
3. **Linear Channel (Post-Amp + Equalizer + Filter):** Provides AGC gain, compensates front-end RC roll-off, and shapes pulses (e.g., **raised-cosine** filter) to minimize **ISI** and noise bandwidth.
4. **Clock & Data Recovery (CDR) + Decision Circuit:** Extracts bit timing (PLL) and compares each sample against threshold \(I_D\) at optimal instant.

**Common Line-Coding Data Patterns:**
- **NRZ (Non-Return-to-Zero):** Maximum spectral efficiency, lowest bandwidth; susceptible to baseline wander on long strings of `0`s or `1`s.
- **RZ (Return-to-Zero):** Better timing recovery, doubles bandwidth requirement.
- **Manchester / 8B10B / Scrambling:** Guarantees transitions for clock recovery and DC balance.

**Specialized Receiver Noises:**
- **Speckle (Modal) Noise:** Coherent laser interference across MMF fibre modes drifting with vibration/temperature.
- **Reflection Noise (RIN):** Back-reflections from connectors/splices re-entering the laser cavity create intensity noise and multipath interference.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 232" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="390" y="21" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Fibre Optic Digital Receiver (3R Regeneration) &amp; Eye Diagram Metrics</text><!-- Fibre input --><line x1="16" y1="88" x2="58" y2="88" stroke="#f59e0b" stroke-width="2.5"/><polygon points="62,88 53,83 53,93" fill="#f59e0b"/><text x="38" y="79" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-weight="700" font-family="sans-serif">P_in(t)</text><!-- Blocks --><rect x="64" y="64" width="70" height="48" rx="6" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.6"/><text x="99" y="85" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700" font-family="sans-serif">PIN /</text><text x="99" y="99" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700" font-family="sans-serif">APD</text><line x1="134" y1="88" x2="154" y2="88" stroke="currentColor" stroke-width="1.6"/><polygon points="158,88 149,83 149,93" fill="currentColor"/><rect x="160" y="64" width="82" height="48" rx="6" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.6"/><text x="201" y="85" text-anchor="middle" fill="#8b5cf6" font-size="9.5" font-weight="700" font-family="sans-serif">Pre-Amp</text><text x="201" y="99" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">(TIA / HZ)</text><line x1="242" y1="88" x2="262" y2="88" stroke="currentColor" stroke-width="1.6"/><polygon points="266,88 257,83 257,93" fill="currentColor"/><rect x="268" y="64" width="84" height="48" rx="6" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/><text x="310" y="85" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700" font-family="sans-serif">Equalizer</text><text x="310" y="99" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">+ Post-Amp</text><line x1="352" y1="88" x2="372" y2="88" stroke="currentColor" stroke-width="1.6"/><polygon points="376,88 367,83 367,93" fill="currentColor"/><rect x="378" y="64" width="76" height="48" rx="6" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.6"/><text x="416" y="85" text-anchor="middle" fill="#f59e0b" font-size="9.5" font-weight="700" font-family="sans-serif">LPF</text><text x="416" y="99" text-anchor="middle" fill="currentColor" font-size="7.5" font-family="sans-serif">Raised-Cosine</text><line x1="454" y1="88" x2="478" y2="88" stroke="currentColor" stroke-width="1.6"/><polygon points="482,88 473,83 473,93" fill="currentColor"/><rect x="484" y="64" width="82" height="48" rx="6" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.6"/><text x="525" y="85" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="700" font-family="sans-serif">Decision</text><text x="525" y="99" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">Circuit (I_D)</text><!-- Clock Recovery branch --><line x1="466" y1="88" x2="466" y2="162" stroke="currentColor" stroke-width="1.4"/><line x1="466" y1="162" x2="482" y2="162" stroke="currentColor" stroke-width="1.4"/><polygon points="484,162 475,157 475,167" fill="currentColor"/><rect x="484" y="140" width="82" height="44" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"/><text x="525" y="159" text-anchor="middle" fill="#3b82f6" font-size="9" font-weight="700" font-family="sans-serif">Clock Recovery</text><text x="525" y="172" text-anchor="middle" fill="currentColor" font-size="8" font-family="sans-serif">(PLL / Timing)</text><line x1="525" y1="140" x2="525" y2="115" stroke="#3b82f6" stroke-width="1.4"/><polygon points="525,112 520,120 530,120" fill="#3b82f6"/><!-- Digital Output --><line x1="566" y1="88" x2="594" y2="88" stroke="#10b981" stroke-width="2"/><polygon points="598,88 589,83 589,93" fill="#10b981"/><text x="582" y="79" text-anchor="middle" fill="#10b981" font-size="8.5" font-weight="700" font-family="sans-serif">Data</text><!-- Labels below blocks --><text x="150" y="140" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="sans-serif">Noise: i_shot + i_dark + i_th + RIN</text><text x="348" y="140" text-anchor="middle" fill="#10b981" font-size="8.5" font-weight="600" font-family="sans-serif">Reshape (Zero-ISI)</text><text x="525" y="200" text-anchor="middle" fill="#3b82f6" font-size="8.5" font-weight="600" font-family="sans-serif">Retime &amp; Regenerate</text><!-- Eye Diagram Inset on Right --><rect x="606" y="42" width="160" height="170" rx="8" fill="rgba(15,23,42,0.04)" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2"/><text x="686" y="59" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700" font-family="sans-serif">Eye Diagram</text><!-- Eye curves --><path d="M 622 92 C 650 92 666 154 686 154 C 706 154 722 92 750 92" fill="none" stroke="#3b82f6" stroke-width="2"/><path d="M 622 154 C 650 154 666 92 686 92 C 706 92 722 154 750 154" fill="none" stroke="#3b82f6" stroke-width="2"/><line x1="622" y1="92" x2="750" y2="92" stroke="#3b82f6" stroke-width="1.8"/><line x1="622" y1="154" x2="750" y2="154" stroke="#3b82f6" stroke-width="1.8"/><!-- Eye Height arrow --><line x1="686" y1="97" x2="686" y2="149" stroke="#10b981" stroke-width="1.6"/><text x="692" y="126" fill="#10b981" font-size="7.5" font-weight="700" font-family="sans-serif">Height</text><text x="692" y="135" fill="#10b981" font-size="7" font-family="sans-serif">(Noise)</text><!-- Decision threshold --><line x1="620" y1="123" x2="752" y2="123" stroke="#ef4444" stroke-width="1" stroke-dasharray="3,2"/><text x="686" y="177" text-anchor="middle" fill="#f59e0b" font-size="8" font-weight="700" font-family="sans-serif">↔ Timing Jitter / Width</text><text x="686" y="195" text-anchor="middle" fill="currentColor" font-size="7.5" font-family="sans-serif">Wider eye = lower ISI &amp; BER</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 4.1: Block schematic of a digital optical receiver implementing 3R regeneration (left) and key Eye Diagram diagnostic parameters including eye height, width, threshold, and timing jitter (right).</figcaption></figure>

---

#### 4.2 Front-End Pre-Amplifier Topologies

| Topology | Load / Feedback \(R\) | Bandwidth | Noise Sensitivity | Dynamic Range |
| :--- | :--- | :--- | :--- | :--- |
| **Low-Impedance (LZ)** | Small \(R_L\) (50 Ω) | Very wide | **Poor** (high thermal noise) | High |
| **High-Impedance (HZ)** | Huge \(R_L\) (MΩ) | Narrow (needs equalizer!) | **Best** (lowest thermal noise) | Very poor (integrates/saturates) |
| **Transimpedance (TIA)** | Feedback \(R_F\) across op-amp gain \(A\) | **Wide:** \(\dfrac{1 + A}{2\pi R_F C_T}\) | **Very good** (close to HZ) | **Excellent** (standard in telecom!) |

---

#### 4.3 BER, Q-Factor, Eye Diagram & Power Penalty

For Gaussian-distributed noise on levels `1` (\(I_1, \sigma_1\)) and `0` (\(I_0, \sigma_0\)):

$$Q = \frac{I_1 - I_0}{\sigma_1 + \sigma_0}, \qquad \text{BER} = \frac{1}{2}\operatorname{erfc}\!\left(\frac{Q}{\sqrt{2}}\right) \approx \frac{e^{-Q^2/2}}{Q\sqrt{2\pi}}$$

- **Benchmark:** \(\text{BER} = 10^{-9} \iff Q \approx 6.0\); \(\text{BER} = 10^{-12} \iff Q \approx 7.03\).
- **Quantum Limit** (ideal noiseless receiver, Poisson photon statistics): \(\text{BER} = \frac{1}{2}e^{-\bar{N}_p} \implies \bar{N}_p \approx 20\) photons/bit (average ~10 photons/bit) for \(10^{-9}\).
- **Power (Noise) Penalty (\(\delta_p\)):** Extra optical power (in dB) required to restore target BER in the presence of non-idealities (non-zero extinction ratio \(r_e = P_0/P_1\), jitter, dispersion/ISI, RIN):
  $$\delta_p = -10\log_{10}\!\left(\frac{1 - r_e}{1 + r_e}\right) \quad (\text{extinction ratio penalty})$$

---

#### Worked Example — Module IV

**Example 4.1 — TIA Bandwidth, Thermal Noise & Receiver Sensitivity**
> A TIA front-end has \(R_F = 10\text{ k}\Omega\), total input capacitance \(C_T = 1\text{ pF}\), and open-loop gain \(A = 100\).
> (a) Compare its 3-dB bandwidth to a passive HZ front-end with the same \(R_L = 10\text{ k}\Omega\).
> (b) At \(T = 300\text{ K}\) and noise bandwidth \(B = 1\text{ GHz}\), compute RMS thermal noise current and minimum average optical power for \(\text{BER} = 10^{-9}\) (\(Q = 6\), \(\mathcal{R} = 1\text{ A/W}\), thermal-noise limit).

**Solution:**
- **(a)** Passive HZ bandwidth: \(B_{\text{HZ}} = \dfrac{1}{2\pi (10^4)(10^{-12})} = \mathbf{15.92\text{ MHz}}\).
  TIA bandwidth: \(B_{\text{TIA}} = \dfrac{1 + 100}{2\pi (10^4)(10^{-12})} = \mathbf{1.607\text{ GHz}}\) (**101× wider** without equalization!).
- **(b)** RMS thermal noise current (\(k_B = 1.38 \times 10^{-23}\text{ J/K}\)):
  $$\sigma_{\text{th}} = \sqrt{\frac{4 k_B T B}{R_F}} = \sqrt{\frac{4(1.38\times 10^{-23})(300)(10^9)}{10^4}} = \mathbf{40.7\text{ nA}}$$
  Minimum average optical power:
  $$P_{\min} = \frac{Q\,\sigma_{\text{th}}}{\mathcal{R}} = \frac{6 \times 40.7\times 10^{-9}}{1} = 244.2\text{ nW} = \mathbf{-36.12\text{ dBm}}$$

#### Practice Problems — Module IV
1. Compute the extinction-ratio power penalty when \(r_e = P_0/P_1 = 0.1\) (10 dB ER). *(Ans: \(-10\log_{10}(0.9/1.1) = \mathbf{0.87\text{ dB}}\))*
2. What roll-off factor \(\beta = 0\) vs \(\beta = 1\) means in a Nyquist raised-cosine filter? *(Ans: \(\beta=0\) is ideal brick-wall occupying minimum BW \(= B_T/2\); \(\beta=1\) doubles BW to \(B_T\) for easiest practical implementation and zero timing sensitivity.)*

---

### Module V Notes — Advanced System Technology, Sensors & Optical Computing

#### 5.1 Optical Amplifiers: EDFA & Raman

Optical amplifiers boost weak signals directly in the **optical domain** (no O–E–O conversion), amplifying multiple WDM channels simultaneously.

| Feature | Erbium-Doped Fibre Amplifier (EDFA) | Raman Fibre Amplifier (RFA) |
| :--- | :--- | :--- |
| **Physical Mechanism** | Stimulated emission in Er³⁺-doped silica (3-level) | **Stimulated Raman Scattering (SRS)** in normal fibre |
| **Pump Wavelength** | **980 nm** (lower noise) or **1480 nm** (higher power) | ~100 nm below signal (~1450 nm for 1550 nm band) |
| **Operating Band** | C-band (1530–1565 nm) & L-band (1565–1625 nm) | **Any wavelength** (set by pump \(\lambda\)!) |
| **Gain & Noise Figure** | 20–40 dB lump gain; **NF ≈ 3.5–5 dB** (quantum limit 3 dB) | Distributed low-noise gain (effective NF &lt; 0 dB!) |
| **Noise Sources** | **ASE** (signal–spontaneous & spontaneous–spontaneous beat noise) | Double Rayleigh scattering + ASE |

---

#### 5.2 Wavelength Division Multiplexing (WDM) & Wavelength-Routed Networks

- **WDM** multiplexes multiple independent laser wavelengths onto a **single fibre** (**CWDM**: 20 nm spacing; **DWDM**: 50/100 GHz = 0.4/0.8 nm spacing across C-band):
  $$\Delta\lambda = \frac{\lambda^2}{c}\,\Delta\nu$$
- **Key WDM Components:** **AWG** (Arrayed Waveguide Grating MUX/DEMUX), thin-film dielectric filters, Fibre Bragg Gratings, **optical isolators** (Faraday rotator), **optical circulators** (3/4-port non-reciprocal routing), and **OADM** (Optical Add–Drop Multiplexers).
- **Wavelength-Routed Optical Networks:** Combine **OXCs (Optical Cross-Connects)** with **Routing and Wavelength Assignment (RWA)** to establish end-to-end all-optical **lightpaths** across ring and mesh topologies (eliminating electronic bottlenecks at intermediate nodes).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 258" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="390" y="21" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">DWDM Link with EDFA (Top) &amp; Fibre Bragg Grating Sensor Principle (Bottom)</text><!-- TOP: DWDM + EDFA --><text x="18" y="47" fill="#3b82f6" font-size="10" font-weight="700" font-family="sans-serif">A. Multi-Channel DWDM + EDFA</text><!-- Input λ arrows --><line x1="26" y1="68" x2="72" y2="68" stroke="#3b82f6" stroke-width="2"/><text x="24" y="64" fill="#3b82f6" font-size="8" font-family="sans-serif">λ₁</text><line x1="26" y1="84" x2="72" y2="84" stroke="#10b981" stroke-width="2"/><text x="24" y="80" fill="#10b981" font-size="8" font-family="sans-serif">λ₂</text><line x1="26" y1="100" x2="72" y2="100" stroke="#ef4444" stroke-width="2"/><text x="24" y="96" fill="#ef4444" font-size="8" font-family="sans-serif">λ₃..λₙ</text><!-- MUX --><polygon points="74,56 134,70 134,98 74,112" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.6"/><text x="104" y="87" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700" font-family="sans-serif">MUX</text><!-- Fibre 1 --><line x1="134" y1="84" x2="262" y2="84" stroke="currentColor" stroke-width="2.2"/><text x="198" y="75" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="sans-serif">80 km SMF</text><!-- EDFA Box --><rect x="264" y="56" width="176" height="58" rx="7" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.6"/><text x="352" y="72" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700" font-family="sans-serif">EDFA (Er³⁺ Coil + Isolator)</text><!-- Pump Laser into Coupler --><rect x="292" y="90" width="90" height="18" rx="3" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.2"/><text x="337" y="102" text-anchor="middle" fill="#f59e0b" font-size="7.5" font-weight="700" font-family="sans-serif">980 / 1480 nm Pump</text><circle cx="408" cy="84" r="9" fill="none" stroke="#10b981" stroke-width="1.5"/><text x="408" y="87" text-anchor="middle" fill="#10b981" font-size="7" font-weight="700" font-family="sans-serif">W</text><line x1="382" y1="99" x2="404" y2="92" stroke="#f59e0b" stroke-width="1.4"/><!-- Fibre 2 --><line x1="440" y1="84" x2="584" y2="84" stroke="currentColor" stroke-width="2.2"/><text x="512" y="75" text-anchor="middle" fill="#10b981" font-size="8.5" font-weight="600" font-family="sans-serif">+25 dB (λ₁..λₙ + ASE)</text><!-- DEMUX --><polygon points="586,70 646,56 646,112 586,98" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.6"/><text x="616" y="87" text-anchor="middle" fill="#8b5cf6" font-size="9" font-weight="700" font-family="sans-serif">DEMUX</text><line x1="646" y1="68" x2="730" y2="68" stroke="#3b82f6" stroke-width="2"/><text x="738" y="71" fill="#3b82f6" font-size="8" font-family="sans-serif">Rx₁</text><line x1="646" y1="84" x2="730" y2="84" stroke="#10b981" stroke-width="2"/><text x="738" y="87" fill="#10b981" font-size="8" font-family="sans-serif">Rx₂</text><line x1="646" y1="100" x2="730" y2="100" stroke="#ef4444" stroke-width="2"/><text x="738" y="103" fill="#ef4444" font-size="8" font-family="sans-serif">Rxₙ</text><!-- Divider --><line x1="18" y1="130" x2="762" y2="130" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/><!-- BOTTOM: FBG Sensor --><text x="18" y="152" fill="#8b5cf6" font-size="10" font-weight="700" font-family="sans-serif">B. Fibre Bragg Grating (FBG) Strain &amp; Temperature Sensor  (λ_B = 2 n_eff Λ)</text><!-- Fibre with Grating Stripes --><rect x="86" y="176" width="320" height="28" rx="4" fill="rgba(148,163,184,0.18)" stroke="currentColor" stroke-width="1.4"/><g fill="rgba(139,92,246,0.45)"><rect x="192" y="177" width="8" height="26"/><rect x="210" y="177" width="8" height="26"/><rect x="228" y="177" width="8" height="26"/><rect x="246" y="177" width="8" height="26"/><rect x="264" y="177" width="8" height="26"/><rect x="282" y="177" width="8" height="26"/></g><text x="241" y="219" text-anchor="middle" fill="#8b5cf6" font-size="8.5" font-weight="600" font-family="sans-serif">Period Λ (stretched by strain ε or ΔT)</text><!-- Input/Reflected/Transmitted --><line x1="20" y1="185" x2="84" y2="185" stroke="#3b82f6" stroke-width="2"/><polygon points="86,185 77,180 77,190" fill="#3b82f6"/><text x="50" y="178" text-anchor="middle" fill="#3b82f6" font-size="8" font-family="sans-serif">Broadband</text><line x1="84" y1="197" x2="22" y2="197" stroke="#ef4444" stroke-width="2"/><polygon points="18,197 27,192 27,202" fill="#ef4444"/><text x="50" y="212" text-anchor="middle" fill="#ef4444" font-size="8" font-weight="700" font-family="sans-serif">Reflected λ_B</text><line x1="406" y1="190" x2="454" y2="190" stroke="#10b981" stroke-width="2"/><polygon points="458,190 449,185 449,195" fill="#10b981"/><text x="430" y="179" text-anchor="middle" fill="#10b981" font-size="8" font-family="sans-serif">Transmitted</text><!-- Spectrum Shift plot on bottom right --><line x1="490" y1="226" x2="740" y2="226" stroke="currentColor" stroke-width="1.3"/><line x1="490" y1="226" x2="490" y2="156" stroke="currentColor" stroke-width="1.3"/><path d="M 550 226 Q 570 164 590 226" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.8"/><text x="570" y="160" text-anchor="middle" fill="#3b82f6" font-size="8.5" font-weight="700" font-family="sans-serif">λ_B</text><path d="M 622 226 Q 642 164 662 226" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="1.8"/><text x="642" y="160" text-anchor="middle" fill="#ef4444" font-size="8.5" font-weight="700" font-family="sans-serif">λ_B + Δλ_B</text><line x1="576" y1="190" x2="632" y2="190" stroke="#f59e0b" stroke-width="1.8"/><polygon points="636,190 627,185 627,195" fill="#f59e0b"/><text x="606" y="183" text-anchor="middle" fill="#f59e0b" font-size="8" font-weight="700" font-family="sans-serif">Δλ_B</text><text x="615" y="242" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="sans-serif">Wavelength Shift (≈1.2 pm/με · ≈10 pm/°C)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 5.1: Multi-channel DWDM transmission link amplified simultaneously by an EDFA (top), and a Fibre Bragg Grating (FBG) sensing strain/temperature via Bragg wavelength shift Δλ_B (bottom).</figcaption></figure>

---

#### 5.3 Fibre Optic Sensors & Optical Computing Concepts

- **Classification of Fibre Optic Sensors:**
  - *Intrinsic:* Light remains inside the fibre; measurand directly modifies core parameters (phase, intensity, polarization, wavelength).
  - *Extrinsic:* Fibre acts solely as a conduit to/from an external sensing head (e.g., reflective mirror displacement).
- **Fibre Bragg Grating (FBG) Sensor:** Periodic UV-inscribed refractive-index modulation of period \(\Lambda\) reflects a narrow Bragg wavelength:
  $$\lambda_B = 2 n_{\text{eff}} \Lambda$$
  Strain (\(\varepsilon\)) and temperature (\(\Delta T\)) shift \(\lambda_B\) linearly:
  $$\frac{\Delta\lambda_B}{\lambda_B} = (1 - p_e)\,\varepsilon + (\alpha_\Lambda + \xi)\,\Delta T$$
  where \(p_e \approx 0.22\) is the photoelastic constant, \(\alpha_\Lambda\) thermal expansion, and \(\xi\) thermo-optic coefficient. *(Self-referencing, EMI-immune, and easily multiplexed in series along one fibre!)*
- **Displacement Sensors:** Bifurcated Y-bundle reflective probe (intensity varies with target distance) or microbend corrugated-tooth transducer (displacement forces light into radiative modes).
- **Optical Computing & All-Optical Logic Gates:**
  - Exploits massive parallelism, zero capacitive RC delay, and nonlinear optics (`AND`, `OR`, `NOT`, `XOR`, `NOR`) via:
    - **SOA Cross-Gain Modulation (XGM)** & **Cross-Phase Modulation (XPM)** in Mach–Zehnder Interferometers (MZI).
    - **Nonlinear Optical Loop Mirror (NOLM)** & **Fabry–Pérot Optical Bistability** (optical flip-flops/memory).

---

#### Worked Example — Module V

**Example 5.1 — DWDM Grid Spacing & FBG Strain/Temperature Shift**
> (a) Compute the wavelength spacing \(\Delta\lambda\) corresponding to a 100 GHz ITU-T DWDM grid at \(\lambda = 1550\text{ nm}\) and estimate channel count across the 35 nm C-band (1530–1565 nm).
> (b) An FBG with \(\lambda_B = 1550\text{ nm}\) and \(n_{\text{eff}} = 1.46\) experiences \(\varepsilon = 1000\ \mu\varepsilon\) (\(p_e = 0.22\)) or \(\Delta T = 50\ ^\circ\text{C}\) (\(\alpha_\Lambda + \xi = 6.67 \times 10^{-6}\text{ K}^{-1}\)). Find grating period \(\Lambda\) and both wavelength shifts.

**Solution:**
- **(a)** \(\Delta\lambda = \dfrac{(1550\times 10^{-9})^2}{3\times 10^8}\times (100\times 10^9) = \mathbf{0.801\text{ nm}}\).
  Channels across 35 nm C-band: \(N \approx 35 / 0.801 \approx \mathbf{43\text{ channels}}\) (doubled to ~87 at 50 GHz).
- **(b)** Grating period: \(\Lambda = \dfrac{1550\text{ nm}}{2 \times 1.46} = \mathbf{530.8\text{ nm}}\).
  Strain shift: \(\Delta\lambda_{B,\varepsilon} = 1550 \times (1 - 0.22)\times 10^{-3} = \mathbf{1.209\text{ nm}}\) (~1.21 pm/\(\mu\varepsilon\)).
  Temperature shift: \(\Delta\lambda_{B,T} = 1550 \times (6.67\times 10^{-6}) \times 50 = \mathbf{0.517\text{ nm}}\) (~10.3 pm/\(^\circ\)C).

#### Practice Problems — Module V
1. Why is a **980 nm** pump preferred over a **1480 nm** pump for the first-stage pre-amplifier of an EDFA? *(Ans: 980 nm pumps a true 3-level inversion with negligible stimulated emission at the pump wavelength, achieving a lower noise figure ~3.5 dB vs ~4.5–5 dB at 1480 nm.)*
2. An FBG shows a total shift \(\Delta\lambda_B = 1.726\text{ nm}\) at \(\Delta T = 50\ ^\circ\text{C}\). Using parameters from Example 5.1, separate out the mechanical strain applied. *(Ans: \(\Delta\lambda_\varepsilon = 1.726 - 0.517 = 1.209\text{ nm} \implies \varepsilon = 1000\ \mu\varepsilon\))*
