---
title: "EE 010 404 — Electromagnetic Theory"
linkTitle: "Electromagnetic Theory"
weight: 40
description: "MGU B.Tech EE (2010 Scheme) · Semester 4 · EE 010 404 — Electromagnetic Theory (4 credits)."
tags: ["B.Tech EE", "Semester 4", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 404`
- **Semester:** Semester 4
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 21–22)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

To impart knowledge on

- basic concepts and principles of electromagnetic fields
- practical significance of the theory to develop a clear perspective for appreciating
engineering applications .

### Module I — (15 hours)

Review of Vector Analysis - Cartesian coordinate system - The Vector field- dot and cross
products - introduction to cylindrical and spherical coordinate systems.
Static Electric Field: Coulomb's law - electric field intensity -field intensity due to point
charge, line charge and volume charge distributions- electric flux- electric flux density-
Gauss's law and its applications- divergence of a vector –curl of a vector - Maxwell's first
equation- the Del operator- Divergence theorem

### Module II — (12 hours)

Energy and potential - Energy expended in moving a point charge in an electric field -
Electric Potential between two points – potential at any point due to a point charge -
potential at any point due to discrete as well as distributed charges- Electrical field lines and
equipotential contours –electric dipoles - dipole moment - potential gradient- conservative
nature of a field- Laplace and Poisson equations (Derivation only and not solution) –
Maxwell's Curl equation for electrostatic fields.

### Module III — (11 hours)

Conductors and Dielectrics– current and current density- continuity equation- -point form of
Ohm's law- conductor properties – polarization - dielectric strength and break down -
dielectric boundary conditions
Capacitance - parallel plate capacitor - capacitance of isolated sphere, spherical shell, coaxial
cylinders and parallel wires - effect of earth on capacitance - method of images – capacitors
in series and parallel – energy stored in static electric field

### Module IV — (12 hours)

The steady Magnetic Field - Biot-Savart's law - Ampere's circuital law – H due to a long
wire - H due to a long solenoid - H due to an infinite current sheet - H due to a circular wire
loop - Stoke's theorem - magnetic flux and flux density – Maxwell's equations for
magnetostatic fields - the scalar and vector magnetic potentials - magnetic force on a moving
charge - force on a current element - force between current carrying wires - torque on closed
circuits - magnetic boundary conditions, energy stored in a magnetic field, skin effect.
Self and mutual inductances –Inductance of solenoids, torroids and two wire transmission
lines– inductances in series and parallel.

### Module V — (10 hours)

Time varying fields- Faraday's laws of electromagnetic induction- Motional emf - concept of
displacement current- Maxwell's equation in point form and integral form.

Wave equation in free space – applications in transmission lines - power flow and Poynting
vector - Poynting theorem- interpretations- instantaneous, average and complex pointing
vector- power loss in conductors.

Numerical methods in electromagnetics (overview only).

## Text Books

1. Mathew N O Sadiku, Principles of Electromagnetics, Oxford University Press
2. T V S Arun Murthy, Electromagnetic Fields, S. Chand

## References

1. W H Hayt, J A Buck, Engineering Electromagnetics, Mc Graw Hill
2. John D Kraus, Electromagnetic., Mc Graw Hill
3. Guru and Hiziroglu, Electromagnetic Field Theory Fundamentals, Cambridge
University Press
4. Fawwaz T Ulaby, Electromagnetics for Engineers, Pearson education
5. Gangadhar KA, Field Theory, Khanna Publishers
6. David K Cheng, Field and Wave Electromagnetics, Pearson education

## Notes & Resources

### Lecture Notes: Module I — Vector Analysis & Static Electric Field

Fundamental free-space constants: \(\varepsilon_0 = 8.854 \times 10^{-12}\text{ F/m} \approx \frac{1}{36\pi}\times 10^{-9}\text{ F/m}\), \(\;\mu_0 = 4\pi \times 10^{-7}\text{ H/m}\), \(\;c = 1/\sqrt{\mu_0\varepsilon_0} \approx 3\times 10^8\text{ m/s}\), \(\;\eta_0 = \sqrt{\mu_0/\varepsilon_0} \approx 377\text{ }\Omega\).

#### 1.1 Orthogonal Coordinate Systems

| System | Coordinates | Differential Displacement \(d\mathbf{l}\) | Differential Volume \(dv\) |
|---|---|---|---|
| **Cartesian** | \((x, y, z)\) | \(dx\,\hat{\mathbf{a}}_x + dy\,\hat{\mathbf{a}}_y + dz\,\hat{\mathbf{a}}_z\) | \(dx\,dy\,dz\) |
| **Cylindrical** | \((\rho, \phi, z)\) | \(d\rho\,\hat{\mathbf{a}}_\rho + \rho\,d\phi\,\hat{\mathbf{a}}_\phi + dz\,\hat{\mathbf{a}}_z\) | \(\rho\,d\rho\,d\phi\,dz\) |
| **Spherical** | \((r, \theta, \phi)\) | \(dr\,\hat{\mathbf{a}}_r + r\,d\theta\,\hat{\mathbf{a}}_\theta + r\sin\theta\,d\phi\,\hat{\mathbf{a}}_\phi\) | \(r^2\sin\theta\,dr\,d\theta\,d\phi\) |

- **Dot product:** \(\mathbf{A}\cdot\mathbf{B} = |\mathbf{A}||\mathbf{B}|\cos\theta_{AB}\) (projection / work).
- **Cross product:** \(\mathbf{A}\times\mathbf{B} = |\mathbf{A}||\mathbf{B}|\sin\theta_{AB}\,\hat{\mathbf{a}}_n\) (torque / flux / Poynting vector).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Cartesian -->
  <text x="105" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Cartesian (x, y, z)</text>
  <line x1="100" y1="128" x2="178" y2="128" stroke="currentColor" stroke-width="1.3"/>
  <line x1="100" y1="128" x2="100" y2="42" stroke="currentColor" stroke-width="1.3"/>
  <line x1="100" y1="128" x2="52" y2="164" stroke="currentColor" stroke-width="1.3"/>
  <polygon points="100,128 148,128 148,80 100,80" fill="#3b82f6" fill-opacity="0.14" stroke="#3b82f6" stroke-width="1.5"/>
  <polygon points="148,80 126,96 126,144 148,128" fill="#3b82f6" fill-opacity="0.22" stroke="#3b82f6" stroke-width="1.3"/>
  <polygon points="100,80 148,80 126,96 78,96" fill="#3b82f6" fill-opacity="0.18" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="183" y="132" font-size="10.5" fill="currentColor">y</text>
  <text x="100" y="36" font-size="10.5" fill="currentColor" text-anchor="middle">z</text>
  <text x="44" y="170" font-size="10.5" fill="currentColor">x</text>
  <text x="105" y="182" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.8">dv = dx dy dz</text>
  <!-- Cylindrical -->
  <text x="320" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Cylindrical (ρ, φ, z)</text>
  <line x1="315" y1="132" x2="395" y2="132" stroke="currentColor" stroke-width="1.3"/>
  <line x1="315" y1="132" x2="315" y2="42" stroke="currentColor" stroke-width="1.3"/>
  <line x1="315" y1="132" x2="265" y2="165" stroke="currentColor" stroke-width="1.3"/>
  <ellipse cx="315" cy="132" rx="48" ry="18" fill="none" stroke="#10b981" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="315" y1="132" x2="352" y2="144" stroke="#10b981" stroke-width="1.8"/>
  <line x1="352" y1="144" x2="352" y2="74" stroke="#10b981" stroke-width="1.8"/>
  <circle cx="352" cy="74" r="3.5" fill="#ef4444"/>
  <text x="359" y="74" font-size="10" font-weight="600" fill="#ef4444">P(ρ,φ,z)</text>
  <text x="330" y="148" font-size="10" fill="#10b981" font-weight="600">ρ</text>
  <text x="295" y="156" font-size="10" fill="#10b981" font-weight="600">φ</text>
  <text x="357" y="112" font-size="10" fill="#10b981" font-weight="600">z</text>
  <text x="320" y="182" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.8">dv = ρ dρ dφ dz</text>
  <!-- Spherical -->
  <text x="530" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Spherical (r, θ, φ)</text>
  <line x1="520" y1="132" x2="600" y2="132" stroke="currentColor" stroke-width="1.3"/>
  <line x1="520" y1="132" x2="520" y2="42" stroke="currentColor" stroke-width="1.3"/>
  <line x1="520" y1="132" x2="472" y2="165" stroke="currentColor" stroke-width="1.3"/>
  <circle cx="520" cy="112" r="52" fill="none" stroke="#8b5cf6" stroke-width="1.1" stroke-dasharray="4,3" opacity="0.55"/>
  <line x1="520" y1="132" x2="564" y2="74" stroke="#8b5cf6" stroke-width="2"/>
  <line x1="564" y1="74" x2="564" y2="144" stroke="#8b5cf6" stroke-width="1.1" stroke-dasharray="3,3"/>
  <line x1="520" y1="132" x2="564" y2="144" stroke="#8b5cf6" stroke-width="1.1" stroke-dasharray="3,3"/>
  <path d="M520,104 A28,28 0 0,1 537,108" fill="none" stroke="#f59e0b" stroke-width="1.6"/>
  <circle cx="564" cy="74" r="3.5" fill="#ef4444"/>
  <text x="571" y="74" font-size="10" font-weight="600" fill="#ef4444">P(r,θ,φ)</text>
  <text x="533" y="96" font-size="10" fill="#f59e0b" font-weight="600">θ</text>
  <text x="546" y="109" font-size="10" fill="#8b5cf6" font-weight="600">r</text>
  <text x="530" y="182" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.8">dv = r² sinθ dr dθ dφ</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: The three orthogonal coordinate systems used across electrostatic, magnetostatic, and wave problems.</figcaption></figure>

#### 1.2 Coulomb's Law, Gauss's Law & Divergence Theorem

- **Electric field intensity \(\mathbf{E}\)** (V/m) due to point charge, infinite line charge (\(\rho_L\)), infinite sheet (\(\rho_s\)), and volume charge (\(\rho_v\)):
  $$\mathbf{E}_{\text{pt}} = \frac{Q}{4\pi\varepsilon_0 R^2}\hat{\mathbf{a}}_R, \qquad \mathbf{E}_{\text{line}} = \frac{\rho_L}{2\pi\varepsilon_0 \rho}\hat{\mathbf{a}}_\rho, \qquad \mathbf{E}_{\text{sheet}} = \frac{\rho_s}{2\varepsilon_0}\hat{\mathbf{a}}_n, \qquad \mathbf{E}_{\text{vol}} = \int_V \frac{\rho_v\,dv'}{4\pi\varepsilon_0 R^2}\hat{\mathbf{a}}_R$$
- **Electric flux density:** \(\mathbf{D} = \varepsilon_0 \varepsilon_r \mathbf{E}\) (\(\text{C/m}^2\)).
- **Gauss's Law:** \(\Psi = \oint_S \mathbf{D}\cdot d\mathbf{S} = Q_{\text{enc}}\).
- **Divergence Theorem:** \(\oint_S \mathbf{A}\cdot d\mathbf{S} = \int_V (\nabla\cdot\mathbf{A})\,dv\). Applying it to Gauss's law gives **Maxwell's First Equation (point form)**:
  $$\nabla \cdot \mathbf{D} = \rho_v$$
- **Del Operator (\(\nabla\)) & Curl:** \(\nabla = \hat{\mathbf{a}}_x\frac{\partial}{\partial x} + \hat{\mathbf{a}}_y\frac{\partial}{\partial y} + \hat{\mathbf{a}}_z\frac{\partial}{\partial z}\). Divergence measures net outward flux per unit volume; curl (\(\nabla\times\mathbf{A}\)) measures circulation per unit area.

#### Worked Problem 1.1 — Gauss's Law for an Infinite Line Charge

**Problem:** An infinite uniform line charge \(\rho_L = 5\text{ nC/m}\) lies along the \(z\)-axis in free space. Find \(\mathbf{D}\) and \(\mathbf{E}\) at \(\rho = 0.05\text{ m}\).
- Choose a coaxial cylindrical Gaussian surface of radius \(\rho\) and length \(L\). By symmetry, \(\mathbf{D} = D_\rho \hat{\mathbf{a}}_\rho\).
- Gauss's law: \(D_\rho (2\pi\rho L) = \rho_L L \implies D_\rho = \dfrac{\rho_L}{2\pi\rho} = \dfrac{5\times 10^{-9}}{2\pi(0.05)} = 15.92\text{ nC/m}^2\).
- Electric field intensity:
  $$E_\rho = \frac{D_\rho}{\varepsilon_0} = \frac{15.92 \times 10^{-9}}{8.854 \times 10^{-12}} = \mathbf{1797.6\text{ V/m}} \text{ (radially outward)}$$

---

### Lecture Notes: Module II — Energy, Potential & Laplace/Poisson Equations

- **Work & Potential Difference:** Work done by external agent moving charge \(Q\) from \(A\) to \(B\): \(W = -Q\int_A^B \mathbf{E}\cdot d\mathbf{l}\). Thus \(V_{AB} = -\int_A^B \mathbf{E}\cdot d\mathbf{l}\).
- **Conservative Electrostatic Field:** \(\oint_C \mathbf{E}\cdot d\mathbf{l} = 0 \iff \mathbf{\nabla \times E = 0}\) (**Maxwell's curl equation for electrostatics**).
- **Potential Gradient:** \(\mathbf{E} = -\nabla V\) (points in the direction of steepest *decrease* in potential; always perpendicular to equipotential surfaces).
- **Electric Dipole** (\(\mathbf{p} = Q\mathbf{d}\), directed from \(-Q\) to \(+Q\)):
  $$V(r,\theta) = \frac{\mathbf{p}\cdot\hat{\mathbf{a}}_r}{4\pi\varepsilon_0 r^2} = \frac{p\cos\theta}{4\pi\varepsilon_0 r^2}, \qquad \mathbf{E} = \frac{p}{4\pi\varepsilon_0 r^3}\left(2\cos\theta\,\hat{\mathbf{a}}_r + \sin\theta\,\hat{\mathbf{a}}_\theta\right)$$
- **Poisson's & Laplace's Equations:** Substituting \(\mathbf{E} = -\nabla V\) into \(\nabla\cdot(\varepsilon\mathbf{E}) = \rho_v\) (homogeneous medium):
  $$\nabla^2 V = -\frac{\rho_v}{\varepsilon} \quad \text{(Poisson)}, \qquad \nabla^2 V = 0 \quad \text{(Laplace, charge-free region)}$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="19" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Electric Dipole: Field Lines (E) &amp; Equipotential Contours (V = const)</text>
  <!-- Equipotential contours (dashed violet) -->
  <ellipse cx="220" cy="108" rx="36" ry="30" fill="none" stroke="#8b5cf6" stroke-width="1.3" stroke-dasharray="5,3"/>
  <ellipse cx="200" cy="108" rx="64" ry="54" fill="none" stroke="#8b5cf6" stroke-width="1.2" stroke-dasharray="5,3"/>
  <ellipse cx="420" cy="108" rx="36" ry="30" fill="none" stroke="#8b5cf6" stroke-width="1.3" stroke-dasharray="5,3"/>
  <ellipse cx="440" cy="108" rx="64" ry="54" fill="none" stroke="#8b5cf6" stroke-width="1.2" stroke-dasharray="5,3"/>
  <line x1="320" y1="28" x2="320" y2="188" stroke="#8b5cf6" stroke-width="1.3" stroke-dasharray="5,3"/>
  <text x="326" y="42" font-size="10" fill="#8b5cf6" font-weight="600">V = 0 plane</text>
  <!-- E-field lines (solid blue, from +Q to -Q) -->
  <line x1="234" y1="108" x2="404" y2="108" stroke="#3b82f6" stroke-width="2"/>
  <polygon points="325,104 334,108 325,112" fill="#3b82f6"/>
  <path d="M230,97 Q320,38 410,97" fill="none" stroke="#3b82f6" stroke-width="1.9"/>
  <polygon points="319,64 328,67 319,71" fill="#3b82f6"/>
  <path d="M230,119 Q320,178 410,119" fill="none" stroke="#3b82f6" stroke-width="1.9"/>
  <polygon points="319,145 328,149 319,153" fill="#3b82f6"/>
  <path d="M220,94 Q320,8 420,94" fill="none" stroke="#3b82f6" stroke-width="1.6"/>
  <path d="M220,122 Q320,208 420,122" fill="none" stroke="#3b82f6" stroke-width="1.6"/>
  <!-- Charges -->
  <circle cx="220" cy="108" r="14" fill="#ef4444"/>
  <text x="220" y="113" font-size="13" font-weight="700" fill="white" text-anchor="middle">+Q</text>
  <circle cx="420" cy="108" r="14" fill="#3b82f6"/>
  <text x="420" y="113" font-size="13" font-weight="700" fill="white" text-anchor="middle">−Q</text>
  <!-- Dipole moment vector -->
  <line x1="395" y1="186" x2="245" y2="186" stroke="#10b981" stroke-width="2"/>
  <polygon points="248,182 238,186 248,190" fill="#10b981"/>
  <text x="320" y="199" font-size="10.5" fill="#10b981" font-weight="600" text-anchor="middle">Dipole moment p = Q d (−Q → +Q)  |  E ⊥ V = const everywhere</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Electrostatic dipole field lines (solid blue) intersecting equipotential contours (dashed violet) strictly at right angles.</figcaption></figure>

#### Worked Problem 2.1 — Potential & Field of an Electric Dipole

**Problem:** An electric dipole of moment \(p = 10\text{ nC}\cdot\text{m}\) lies at the origin along \(+\hat{\mathbf{a}}_z\). Find \(V\) and \(\mathbf{E}\) at \((r = 2\text{ m},\;\theta = 60^\circ)\).
- Using \(\dfrac{1}{4\pi\varepsilon_0} = 8.988 \times 10^9\text{ m/F}\), \(\cos 60^\circ = 0.5\), \(\sin 60^\circ = 0.866\):
  $$V = \frac{8.988\times 10^9 \times 10\times 10^{-9} \times 0.5}{2^2} = \mathbf{11.23\text{ V}}$$
  $$E_r = \frac{2(8.988\times 10^9)(10\times 10^{-9})(0.5)}{2^3} = \mathbf{11.23\text{ V/m}}, \qquad E_\theta = \frac{(8.988\times 10^9)(10\times 10^{-9})(0.866)}{2^3} = \mathbf{9.73\text{ V/m}}$$

---

### Lecture Notes: Module III — Conductors, Dielectrics & Capacitance

- **Current Density & Continuity:** \(\mathbf{J} = \sigma\mathbf{E}\) (point Ohm's law); \(\nabla\cdot\mathbf{J} = -\dfrac{\partial\rho_v}{\partial t}\) (conservation of charge). Inside a good conductor at equilibrium, \(\mathbf{E} = 0\), \(\rho_v = 0\), and excess charge resides strictly on the outer surface.
- **Polarization:** \(\mathbf{D} = \varepsilon_0\mathbf{E} + \mathbf{P} = \varepsilon_0(1 + \chi_e)\mathbf{E} = \varepsilon_0\varepsilon_r\mathbf{E}\). Exceeding **dielectric strength** \(E_{\text{bd}}\) causes avalanche breakdown (e.g., air \(\approx 3\text{ MV/m}\)).
- **Dielectric–Dielectric Boundary Conditions:**
  $$E_{t1} = E_{t2}, \qquad D_{n1} - D_{n2} = \rho_s \;\;(= 0 \text{ if charge-free}), \qquad \frac{\tan\theta_1}{\tan\theta_2} = \frac{\varepsilon_{r1}}{\varepsilon_{r2}}$$
- **Capacitance Formulae & Energy:**

| Geometry | Capacitance Formula |
|---|---|
| Parallel plate (area \(A\), separation \(d\)) | \(C = \dfrac{\varepsilon A}{d}\) |
| Isolated sphere (radius \(a\)) | \(C = 4\pi\varepsilon a\) |
| Spherical shell (radii \(a < b\)) | \(C = \dfrac{4\pi\varepsilon ab}{b - a}\) |
| Coaxial cylinder (per unit length, \(a < b\)) | \(C/l = \dfrac{2\pi\varepsilon}{\ln(b/a)}\) |
| Two-wire line (radius \(a\), spacing \(d \gg a\)) | \(C/l = \dfrac{\pi\varepsilon}{\ln(d/a)}\) |

- **Method of Images:** A point charge \(+Q\) at height \(h\) above an infinite grounded conducting plane induces surface charge producing the exact upper-half-space field of \(+Q\) plus a virtual image \(-Q\) at \(-h\) (capturing the **effect of earth** on overhead transmission-line capacitance).
- **Electrostatic Energy Density:** \(w_e = \dfrac{1}{2}\mathbf{D}\cdot\mathbf{E} = \dfrac{1}{2}\varepsilon E^2\text{ J/m}^3\); \(\;W_e = \dfrac{1}{2}CV^2\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: Dielectric boundary refraction -->
  <text x="160" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Dielectric Boundary Refraction (ε₂ &gt; ε₁)</text>
  <rect x="35" y="96" width="250" height="72" fill="#3b82f6" fill-opacity="0.1"/>
  <line x1="35" y1="96" x2="285" y2="96" stroke="currentColor" stroke-width="1.8"/>
  <line x1="160" y1="30" x2="160" y2="168" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" opacity="0.6"/>
  <line x1="110" y1="38" x2="160" y2="96" stroke="#ef4444" stroke-width="2.3"/>
  <line x1="160" y1="96" x2="245" y2="148" stroke="#10b981" stroke-width="2.3"/>
  <text x="86" y="66" font-size="10.5" fill="#ef4444" font-weight="600">E₁</text>
  <text x="218" y="122" font-size="10.5" fill="#10b981" font-weight="600">E₂</text>
  <text x="148" y="66" font-size="10" fill="currentColor" text-anchor="end">θ₁</text>
  <text x="176" y="128" font-size="10" fill="currentColor">θ₂</text>
  <text x="52" y="88" font-size="10.5" fill="currentColor">Medium 1 (ε₁)</text>
  <text x="52" y="112" font-size="10.5" fill="currentColor">Medium 2 (ε₂)</text>
  <text x="160" y="183" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">E_t1 = E_t2, D_n1 = D_n2 ⇒ tan θ₁ / tan θ₂ = ε₁ / ε₂</text>
  <!-- Right: Method of Images -->
  <text x="480" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Method of Images (Grounded Plane)</text>
  <line x1="355" y1="100" x2="605" y2="100" stroke="currentColor" stroke-width="2.4"/>
  <!-- Hatch marks for ground plane -->
  <line x1="370" y1="100" x2="362" y2="110" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
  <line x1="400" y1="100" x2="392" y2="110" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
  <line x1="430" y1="100" x2="422" y2="110" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
  <line x1="530" y1="100" x2="522" y2="110" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
  <line x1="560" y1="100" x2="552" y2="110" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
  <line x1="590" y1="100" x2="582" y2="110" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
  <circle cx="480" cy="52" r="10" fill="#ef4444"/>
  <text x="480" y="56" font-size="10" font-weight="700" fill="white" text-anchor="middle">+Q</text>
  <circle cx="480" cy="148" r="10" fill="none" stroke="#3b82f6" stroke-width="2" stroke-dasharray="3,2"/>
  <text x="480" y="152" font-size="10" font-weight="700" fill="#3b82f6" text-anchor="middle">−Q</text>
  <line x1="480" y1="62" x2="480" y2="138" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>
  <text x="498" y="82" font-size="10" fill="currentColor">+h</text>
  <text x="498" y="124" font-size="10" fill="currentColor">−h (image)</text>
  <text x="480" y="183" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">Replaces conducting plane for z ≥ 0 (V = 0 at z = 0)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: (Left) Refraction of electric field lines across a charge-free dielectric boundary; (Right) Method of images replacing a grounded conductor plane with a virtual image charge −Q.</figcaption></figure>

#### Worked Problem 3.1 — Coaxial Cable Capacitance & Stored Energy

**Problem:** A coaxial cable has inner radius \(a = 2\text{ mm}\), outer radius \(b = 8\text{ mm}\), and dielectric \(\varepsilon_r = 2.5\). Find its capacitance per meter and energy stored per meter at \(V = 100\text{ V}\).
- \(C/l = \dfrac{2\pi \varepsilon_0 \varepsilon_r}{\ln(b/a)} = \dfrac{2\pi(8.854\times 10^{-12})(2.5)}{\ln(4)} = \mathbf{100.32\text{ pF/m}}\).
- \(W_e/l = \dfrac{1}{2}(C/l)V^2 = 0.5 \times 100.32\times 10^{-12} \times 100^2 = \mathbf{0.502\text{ }\mu\text{J/m}}\).

---

### Lecture Notes: Module IV — Steady Magnetic Fields & Inductance

#### 4.1 Biot-Savart's Law, Ampère's Law & Key \(\mathbf{H}\) Fields

$$d\mathbf{H} = \frac{I\,d\mathbf{l}\times\hat{\mathbf{a}}_R}{4\pi R^2}, \qquad \oint_C \mathbf{H}\cdot d\mathbf{l} = I_{\text{enc}} \iff \nabla\times\mathbf{H} = \mathbf{J} \;\text{(Stokes' theorem)}$$

| Current Geometry | Magnetic Field Intensity \(\mathbf{H}\) |
|---|---|
| Infinite straight wire | \(\dfrac{I}{2\pi\rho}\hat{\mathbf{a}}_\phi\) |
| Long solenoid (\(n = N/l\) turns/m) | \(n I\,\hat{\mathbf{a}}_z = \dfrac{NI}{l}\hat{\mathbf{a}}_z\) |
| Infinite current sheet (\(\mathbf{K}\) A/m) | \(\dfrac{1}{2}\mathbf{K}\times\hat{\mathbf{a}}_n\) |
| Center of circular loop (radius \(a\)) | \(\dfrac{I}{2a}\hat{\mathbf{a}}_z\) |

- **Non-existence of magnetic monopoles:** \(\nabla\cdot\mathbf{B} = 0\).
- **Magnetic potentials:** Scalar \(V_m\) (\(\mathbf{H} = -\nabla V_m\) where \(\mathbf{J}=0\)); Vector \(\mathbf{A}\) (\(\mathbf{B} = \nabla\times\mathbf{A}\)).
- **Forces & Torque:** \(\mathbf{F} = Q(\mathbf{v}\times\mathbf{B})\), \(\;d\mathbf{F} = I\,d\mathbf{l}\times\mathbf{B}\), force/m between parallel wires \(\dfrac{F}{l} = \dfrac{\mu_0 I_1 I_2}{2\pi d}\) (attract if same direction), torque on closed coil \(\mathbf{T} = \mathbf{m}\times\mathbf{B} = N I A\,\hat{\mathbf{a}}_n\times\mathbf{B}\).
- **Magnetic boundary conditions:** \(B_{n1} = B_{n2}\), \(\;H_{t1} - H_{t2} = K_s\).
- **Energy density:** \(w_m = \dfrac{1}{2}\mathbf{B}\cdot\mathbf{H} = \dfrac{B^2}{2\mu}\).
- **Skin Effect:** At high frequency, AC current crowds near the conductor surface with **skin depth**:
  $$\delta = \frac{1}{\sqrt{\pi f \mu \sigma}}$$
- **Inductance:** Solenoid \(L = \dfrac{\mu N^2 A}{l}\); Toroid \(L = \dfrac{\mu N^2 A}{2\pi r}\); Two-wire line \(L/l = \dfrac{\mu_0}{\pi}\ln\!\left(\dfrac{d}{a}\right)\text{ H/m}\) (external inductance). Series aiding/opposing: \(L_{\text{eq}} = L_1 + L_2 \pm 2M\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 170" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: Ampere's loop around wire -->
  <text x="160" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Ampère's Circuital Law (Wire)</text>
  <ellipse cx="160" cy="94" rx="88" ry="30" fill="none" stroke="#3b82f6" stroke-width="2" stroke-dasharray="6,3"/>
  <line x1="160" y1="34" x2="160" y2="152" stroke="#ef4444" stroke-width="3.2"/>
  <polygon points="154,54 160,42 166,54" fill="#ef4444"/>
  <text x="172" y="52" font-size="11" font-weight="700" fill="#ef4444">I</text>
  <polygon points="242,84 249,94 238,94" fill="#3b82f6"/>
  <text x="255" y="96" font-size="10.5" font-weight="600" fill="#3b82f6">H = I / 2πρ</text>
  <line x1="160" y1="94" x2="215" y2="115" stroke="currentColor" stroke-width="1.2"/>
  <text x="190" y="118" font-size="10" fill="currentColor">ρ</text>
  <text x="160" y="162" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">Right-hand rule: thumb along I, fingers along H</text>
  <!-- Right: Force between two parallel wires -->
  <text x="480" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Parallel Wires (Like Currents Attract)</text>
  <line x1="420" y1="38" x2="420" y2="140" stroke="#10b981" stroke-width="3.2"/>
  <line x1="540" y1="38" x2="540" y2="140" stroke="#10b981" stroke-width="3.2"/>
  <polygon points="414,58 420,46 426,58" fill="#10b981"/>
  <polygon points="534,58 540,46 546,58" fill="#10b981"/>
  <text x="404" y="56" font-size="10.5" font-weight="600" fill="#10b981" text-anchor="end">I₁</text>
  <text x="556" y="56" font-size="10.5" font-weight="600" fill="#10b981">I₂</text>
  <!-- Attractive force arrows -->
  <line x1="424" y1="96" x2="462" y2="96" stroke="#ef4444" stroke-width="2.2"/>
  <polygon points="460,91 470,96 460,101" fill="#ef4444"/>
  <line x1="536" y1="96" x2="498" y2="96" stroke="#ef4444" stroke-width="2.2"/>
  <polygon points="500,91 490,96 500,101" fill="#ef4444"/>
  <text x="448" y="88" font-size="10" fill="#ef4444" font-weight="600" text-anchor="middle">F₁₂</text>
  <text x="512" y="88" font-size="10" fill="#ef4444" font-weight="600" text-anchor="middle">F₂₁</text>
  <text x="480" y="132" font-size="10" fill="currentColor" text-anchor="middle">← d →</text>
  <text x="480" y="162" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">F/l = μ₀ I₁ I₂ / (2πd)  N/m</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: (Left) Circular Amperian path around an infinite straight conductor; (Right) Attractive Lorentz force between parallel wires carrying currents in the same direction.</figcaption></figure>

#### Worked Problem 4.1 — Parallel-Wire Force, Solenoid Inductance & Skin Depth

- **Parallel-wire force:** \(I_1 = 10\text{ A},\; I_2 = 15\text{ A},\; d = 0.1\text{ m}\):
  $$\frac{F}{l} = \frac{4\pi\times 10^{-7}\times 10\times 15}{2\pi(0.1)} = \mathbf{0.300\text{ mN/m}}\text{ (attractive if parallel)}$$
- **Air-core solenoid:** \(N = 500,\; l = 0.25\text{ m},\; A = 4\times 10^{-4}\text{ m}^2\):
  $$L = \frac{4\pi\times 10^{-7} \times 500^2 \times 4\times 10^{-4}}{0.25} = \mathbf{0.503\text{ mH}}$$
- **Skin depth of copper** (\(\sigma = 5.8\times 10^7\text{ S/m}\)) at \(f = 1\text{ MHz}\):
  $$\delta = \frac{1}{\sqrt{\pi(10^6)(4\pi\times 10^{-7})(5.8\times 10^7)}} = \mathbf{66.09\text{ }\mu\text{m}}$$

---

### Lecture Notes: Module V — Time-Varying Fields, Maxwell's Equations & Waves

#### 5.1 Faraday's Law, Displacement Current & Complete Maxwell's Equations

- **Transformer + Motional EMF:** \(V_{\text{emf}} = -\int_S \dfrac{\partial\mathbf{B}}{\partial t}\cdot d\mathbf{S} + \oint_C (\mathbf{v}\times\mathbf{B})\cdot d\mathbf{l}\).
- **Displacement Current Density** (\(\mathbf{J}_d = \partial\mathbf{D}/\partial t\)): Added by Maxwell to reconcile Ampère's law with the continuity equation across charging capacitors and open space.

| Law | Point (Differential) Form | Integral Form |
|---|---|---|
| **Gauss (Electric)** | \(\nabla\cdot\mathbf{D} = \rho_v\) | \(\oint_S \mathbf{D}\cdot d\mathbf{S} = Q_{\text{enc}}\) |
| **Gauss (Magnetic)** | \(\nabla\cdot\mathbf{B} = 0\) | \(\oint_S \mathbf{B}\cdot d\mathbf{S} = 0\) |
| **Faraday** | \(\nabla\times\mathbf{E} = -\dfrac{\partial\mathbf{B}}{\partial t}\) | \(\oint_C \mathbf{E}\cdot d\mathbf{l} = -\dfrac{d\Psi_m}{dt}\) |
| **Ampère–Maxwell** | \(\nabla\times\mathbf{H} = \mathbf{J} + \dfrac{\partial\mathbf{D}}{\partial t}\) | \(\oint_C \mathbf{H}\cdot d\mathbf{l} = I_c + \int_S \dfrac{\partial\mathbf{D}}{\partial t}\cdot d\mathbf{S}\) |

#### 5.2 Wave Equation, Poynting Theorem & Numerical Methods Overview

In source-free free space (\(\rho_v = 0, \mathbf{J} = 0\)), taking the curl of Faraday's law yields the **3D wave equation**:

$$\nabla^2 \mathbf{E} = \mu_0 \varepsilon_0 \frac{\partial^2 \mathbf{E}}{\partial t^2}, \qquad \nabla^2 \mathbf{H} = \mu_0 \varepsilon_0 \frac{\partial^2 \mathbf{H}}{\partial t^2}$$

- **Intrinsic impedance of free space:** \(\eta_0 = \dfrac{|\mathbf{E}|}{|\mathbf{H}|} = \sqrt{\dfrac{\mu_0}{\varepsilon_0}} \approx 377\text{ }\Omega\).
- **Poynting Vector & Theorem:** Instantaneous power flow density is \(\mathbf{S} = \mathbf{E}\times\mathbf{H}\text{ (W/m}^2\text{)}\). For time-harmonic fields (phasors \(\mathbf{E}_s, \mathbf{H}_s\)):
  $$\mathbf{S}_{\text{avg}} = \frac{1}{2}\operatorname{Re}(\mathbf{E}_s \times \mathbf{H}_s^*) = \frac{E_m^2}{2\eta_0}\hat{\mathbf{a}}_k \quad \text{(lossless UPW)}$$
  **Poynting Theorem:** Total power entering a closed volume equals the rate of increase of stored EM energy plus Ohmic power dissipated (\(\int \sigma E^2\,dv\)).
- **Overview of Numerical Methods in EM:**
  - **FDM** (Finite Difference Method): replaces PDE derivatives with algebraic grid differences.
  - **FEM** (Finite Element Method): variational energy minimization on triangular/tetrahedral meshes (ideal for motors & transformers).
  - **MoM** (Method of Moments): integral-equation boundary method for antennas & scattering.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="19" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Uniform Plane Wave (UPW) Propagating Along +z (E ⊥ H ⊥ k)</text>
  <!-- Propagation axis z -->
  <line x1="60" y1="112" x2="585" y2="112" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="582,107 594,112 582,117" fill="currentColor"/>
  <text x="602" y="116" font-size="11.5" font-weight="600" fill="currentColor">z (S = E×H)</text>
  <!-- E-field vertical (red) -->
  <path d="M80,112 C120,24 160,24 200,112 C240,200 280,200 320,112 C360,24 400,24 440,112 C480,200 520,200 560,112" fill="none" stroke="#ef4444" stroke-width="2.5"/>
  <!-- Vertical E arrows -->
  <line x1="140" y1="112" x2="140" y2="48" stroke="#ef4444" stroke-width="1.6"/>
  <polygon points="136,52 140,42 144,52" fill="#ef4444"/>
  <line x1="260" y1="112" x2="260" y2="176" stroke="#ef4444" stroke-width="1.6"/>
  <polygon points="256,172 260,182 264,172" fill="#ef4444"/>
  <text x="148" y="44" font-size="11" font-weight="700" fill="#ef4444">E_x</text>
  <!-- H-field slanted perspective (blue) -->
  <path d="M80,112 C110,82 170,82 200,112 C230,142 290,142 320,112 C350,82 410,82 440,112 C470,142 530,142 560,112" fill="none" stroke="#3b82f6" stroke-width="2.3" stroke-dasharray="6,3"/>
  <line x1="140" y1="112" x2="140" y2="89" stroke="#3b82f6" stroke-width="1.5"/>
  <line x1="380" y1="112" x2="380" y2="89" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="387" y="88" font-size="11" font-weight="700" fill="#3b82f6">H_y</text>
  <!-- Wavelength span -->
  <line x1="80" y1="188" x2="320" y2="188" stroke="#10b981" stroke-width="1.7"/>
  <polygon points="84,184 74,188 84,192" fill="#10b981"/>
  <polygon points="316,184 326,188 316,192" fill="#10b981"/>
  <text x="200" y="201" font-size="10.5" fill="#10b981" font-weight="600" text-anchor="middle">Wavelength λ = c / f</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Transverse electromagnetic (TEM) uniform plane wave showing orthogonal E_x and H_y fields propagating in the +z direction with power flow along S = E × H.</figcaption></figure>

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 140" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="19" font-size="11.5" font-weight="600" fill="currentColor" text-anchor="middle">Distributed Transmission-Line Model (Differential Segment Δz)</text>
  <line x1="90" y1="54" x2="150" y2="54" stroke="currentColor" stroke-width="1.6"/>
  <rect x="150" y="45" width="46" height="18" fill="none" stroke="#ef4444" stroke-width="1.6"/>
  <text x="173" y="38" font-size="10" fill="#ef4444" font-weight="600" text-anchor="middle">R Δz</text>
  <line x1="196" y1="54" x2="230" y2="54" stroke="currentColor" stroke-width="1.6"/>
  <path d="M230,54 Q239,40 248,54 Q257,40 266,54 Q275,40 284,54" fill="none" stroke="#3b82f6" stroke-width="1.9"/>
  <text x="257" y="38" font-size="10" fill="#3b82f6" font-weight="600" text-anchor="middle">L Δz</text>
  <line x1="284" y1="54" x2="540" y2="54" stroke="currentColor" stroke-width="1.6"/>
  <!-- Shunt G and C -->
  <line x1="360" y1="54" x2="360" y2="68" stroke="currentColor" stroke-width="1.4"/>
  <rect x="350" y="68" width="20" height="28" fill="none" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="382" y="86" font-size="10" fill="#f59e0b" font-weight="600">G Δz</text>
  <line x1="360" y1="96" x2="360" y2="112" stroke="currentColor" stroke-width="1.4"/>
  <line x1="455" y1="54" x2="455" y2="78" stroke="currentColor" stroke-width="1.4"/>
  <line x1="441" y1="78" x2="469" y2="78" stroke="#10b981" stroke-width="2.2"/>
  <line x1="441" y1="86" x2="469" y2="86" stroke="#10b981" stroke-width="2.2"/>
  <text x="480" y="86" font-size="10" fill="#10b981" font-weight="600">C Δz</text>
  <line x1="455" y1="86" x2="455" y2="112" stroke="currentColor" stroke-width="1.4"/>
  <line x1="90" y1="112" x2="540" y2="112" stroke="currentColor" stroke-width="1.6"/>
  <text x="82" y="86" font-size="10.5" fill="currentColor" text-anchor="end">V(z,t)</text>
  <text x="548" y="86" font-size="10.5" fill="currentColor">V(z+Δz,t)</text>
  <text x="320" y="131" font-size="10" fill="currentColor" text-anchor="middle" opacity="0.85">Telegrapher's wave eq. (lossless): ∂²V/∂z² = LC ∂²V/∂t²  |  Z₀ = √(L/C),  v_p = 1/√(LC)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.2: Per-unit-length RLGC transmission-line model connecting lumped-circuit analysis with electromagnetic wave propagation.</figcaption></figure>

#### Worked Problem 5.1 — Free-Space Plane Wave & Poynting Vector

**Problem:** A \(300\text{ MHz}\) uniform plane wave in free space has electric field amplitude \(E_m = 120\text{ V/m}\). Find (a) wavelength \(\lambda\), (b) magnetic field amplitude \(H_m\), and (c) average power density \(S_{\text{avg}}\).
- **Wavelength:** \(\lambda = \dfrac{c}{f} = \dfrac{2.998\times 10^8}{300\times 10^6} = \mathbf{1.00\text{ m}}\).
- **Magnetic field amplitude:** \(H_m = \dfrac{E_m}{\eta_0} = \dfrac{120}{376.73} = \mathbf{0.3185\text{ A/m}}\).
- **Average Poynting vector:** \(S_{\text{avg}} = \dfrac{E_m^2}{2\eta_0} = \dfrac{120^2}{2 \times 376.73} = \mathbf{19.11\text{ W/m}^2}\).

---

### Practice Problems (with Final Answers)

1. *(Module I)* Find \(\nabla\cdot\mathbf{A}\) for \(\mathbf{A} = x^2 y\,\hat{\mathbf{a}}_x + yz\,\hat{\mathbf{a}}_y - 2xz\,\hat{\mathbf{a}}_z\) at \((1, 2, -1)\).  
   **Answer:** \(2xy + z - 2x = 4 - 1 - 2 = \mathbf{1}\).
2. *(Module II)* Given \(V(x,y) = 3x^2 - 2y^2\text{ V}\), find \(\mathbf{E}\) at \((1, 2)\).  
   **Answer:** \(\mathbf{E} = -6x\,\hat{\mathbf{a}}_x + 4y\,\hat{\mathbf{a}}_y = \mathbf{-6\,\hat{\mathbf{a}}_x + 8\,\hat{\mathbf{a}}_y\text{ V/m}}\).
3. *(Module III)* Calculate the capacitance of a parallel-plate capacitor with \(A = 0.01\text{ m}^2\), \(d = 1\text{ mm}\), and \(\varepsilon_r = 4\).  
   **Answer:** \(C = \mathbf{354.16\text{ pF}}\).
4. *(Module IV)* Compute the external inductance per meter of a two-wire air line with conductor radius \(a = 1\text{ mm}\) and spacing \(d = 0.1\text{ m}\).  
   **Answer:** \(L/l = \mathbf{1.84\text{ }\mu\text{H/m}}\).
5. *(Module V)* A lossless transmission line has \(L = 0.25\text{ }\mu\text{H/m}\) and \(C = 100\text{ pF/m}\). Find its characteristic impedance \(Z_0\) and phase velocity \(v_p\).  
   **Answer:** \(Z_0 = \mathbf{50\text{ }\Omega}\), \(\;v_p = \mathbf{2 \times 10^8\text{ m/s}}\).
