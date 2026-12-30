---
title: "EE 010 805 G05 — Digital Image Processing"
linkTitle: "Digital Image Processing"
weight: 140
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 805 G05 — Digital Image Processing (4 credits)."
tags: ["B.Tech EE", "Semester 8", "Open / Global Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---

{{< katex >}}

- **Course Code:** `EE 010 805 G05`
- **Semester:** Semester 8
- **Category:** Open / Global Elective
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 118–119)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

(Global Elective)

## Objectives

- To study the image fundamentals and mathematical transforms necessary for image
processing.
- To study the image enhancement techniques and image restoration procedures.
- To study the image segmentation and representation techniques.

### Module I — (14 hours)

Digital image representation : Elements of digital image processing systems - Image
digitizers & scanners - Elements of visual perception - Brightness & contrast - colour
perception & processing - pixel based transformation – geometric transformation – image file
formats
Image sampling & Quantization - Two dimensional Sampling theorem - Reconstruction of
image from its samples – Aliasing

### Module II — (14 hours)

Image Transforms : Two dimensional DFT & its properties - Walsh Transform,
Hadamard Transform, Discrete Cosine Transform, Haar, Slant, and Karhunen –
Loeve transforms

### Module III — (10 hours)

Image Enhancement : Point processing - Histogram processing - Spatial Filtering –
image subtraction - image averaging - Enhancement in the frequency domain - colour
Image processing.

### Module IV — (12 hours)

Image Restoration : Degradation model – Diagonalization of circulant matrices - Inverse
filtering - Wiener filter methods – Constrained least mean square filtering
Image Coding & Compression- basic principles Image compression: Run length coding ,
predictive coding ,Basics of Image compression standards:

### Module V — (10 hours)

Image analysis : Segmentation – Thresholding – point, line and edge detection –
Boundary detection - Region Based segmentation - image reconstruction – radon
transform – projection theorem – convolution filter back projection - Fourier
reconstruction method – applications of image processing.

Internal Continuous Assessment (Maximum Marks-50)
60% - Tests (minimum 2)
20% - Assignments (minimum 2) such as home work, problem solving, group discussions, quiz,
literature survey, seminar, term-project, software exercises, etc.
20% - Regularity in the class

## Text Books

1. Rafael C. Gonzalez - Richard E. Woods, Digital Image Processing, Pearson
Education
2. Dutta Majumdar - Digital Image Processing and Applications, PHI

## References

1. Madhuri A. Joshi – Digital Image Processing,PHI, New Delhi,2010
2. Anil K. Jain - Fundamentals of Digital Image processing," Prentice Hall India, 1989.
3. William K. Pratt - Digital Image Processing, John Wiley and sons, New delhi, 2010.
4. S.Jayaraman, S. Esakkiarajan. T. Veerakumar- Digital Image Processing,TMH,New
Delhi, 2010.
5. Rosenfield and A. C. Kak - Digital Picture Processing, 2nd edition, Vols. 1 & 2,
Academic Press, New York, 1982.
6. R. J. Schalkoff - Digital Image Processing and Computer Vision, John Wiley & Sons,

---

## Comprehensive Lecture Notes & Worked Problems

A digital image is a two-dimensional discrete function \(f(x, y)\) obtained by **sampling** spatial coordinates \((x, y)\) and **quantizing** intensity amplitude into \(L = 2^k\) discrete gray levels (for \(k\)-bit depth). An \(M \times N\) grayscale image requires \(b = M \times N \times k\) bits of uncompressed storage (multiply by 3 for 24-bit RGB colour).

---

### 1. Digital Image Representation, Sampling & Quantization (Syllabus Module I)

#### 1.1 Elements of a DIP System & Visual Perception

A complete DIP pipeline comprises: **Image Acquisition (CCD/CMOS sensor, digitizers, scanners)** → **Preprocessing &amp; Storage** → **Processing** → **Knowledge Base** → **Display / Hardcopy Output**.

- **Human Visual System (HVS):** *Rods* (~120 million) provide scotopic (low-light, monochrome) vision; *Cones* (~6–7 million: L/red, M/green, S/blue) provide photopic (bright, colour) vision concentrated in the fovea.
- **Weber Ratio &amp; Brightness Adaptation:** Perceived brightness is logarithmic with physical luminance (\(\Delta I_c / I \approx 0.01\text{–}0.02\)). **Simultaneous contrast** and **Mach bands** demonstrate that perceived intensity depends strongly on surrounding background intensity.
- **Colour Models:** *RGB* (additive hardware displays), *CMY/CMYK* (subtractive printing), *HSI* (decouples intensity from hue/saturation for enhancement).
- **Geometric Transformations:** Translation, scaling, rotation via homogeneous \(3 \times 3\) affine matrices, paired with **nearest-neighbour, bilinear, or bicubic interpolation** to assign intensity values at non-integer source coordinates.
- **Common File Formats:** `BMP` (uncompressed raster), `TIFF` (lossless archival), `PNG` (lossless DEFLATE + alpha), `JPEG` (lossy DCT-based), `GIF` (8-bit palette + LZW).

#### 1.2 Pixel Relationships & 2D Sampling Theorem

For pixel \(p(x, y)\):
- **4-Neighbours \(N_4(p)\):** \((x\pm 1, y),\; (x, y\pm 1)\).
- **Diagonal Neighbours \(N_D(p)\):** \((x\pm 1, y\pm 1)\).
- **8-Neighbours \(N_8(p) = N_4(p) \cup N_D(p)\).**
- **m-Adjacency (mixed):** Eliminates ambiguous diagonal loops when both \(p\) and \(q \in N_D(p)\) share a common \(N_4\) neighbour in set \(V\).

**2D Nyquist Sampling Theorem:** A band-limited image \(f(x, y)\) with maximum spatial frequencies \((u_{\max}, v_{\max})\) can be reconstructed *exactly* using a 2D sinc interpolator if sampled at intervals \(\Delta x \le \dfrac{1}{2u_{\max}}\) and \(\Delta y \le \dfrac{1}{2v_{\max}}\). Violating this causes **spectral overlap (aliasing)** — visible as jagged edges or **moiré patterns**. Insufficient quantization levels \(k\) produce **false contouring**.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="125" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">4-Neighbours N&#8324;(p)</text>
  <rect x="65" y="40" width="40" height="40" fill="none" stroke="currentColor" opacity="0.35"/>
  <rect x="105" y="40" width="40" height="40" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="145" y="40" width="40" height="40" fill="none" stroke="currentColor" opacity="0.35"/>
  <rect x="65" y="80" width="40" height="40" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="105" y="80" width="40" height="40" fill="rgba(239,68,68,0.25)" stroke="#ef4444" stroke-width="1.8"/>
  <rect x="145" y="80" width="40" height="40" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="65" y="120" width="40" height="40" fill="none" stroke="currentColor" opacity="0.35"/>
  <rect x="105" y="120" width="40" height="40" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="145" y="120" width="40" height="40" fill="none" stroke="currentColor" opacity="0.35"/>
  <text x="125" y="105" text-anchor="middle" font-size="13" font-weight="600" fill="#ef4444">p</text>
  <text x="125" y="65" text-anchor="middle" font-size="11" fill="#3b82f6">N</text>
  <text x="125" y="145" text-anchor="middle" font-size="11" fill="#3b82f6">N</text>
  <text x="85" y="105" text-anchor="middle" font-size="11" fill="#3b82f6">N</text>
  <text x="165" y="105" text-anchor="middle" font-size="11" fill="#3b82f6">N</text>
  <text x="345" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">8-Neighbours N&#8328;(p)</text>
  <rect x="285" y="40" width="40" height="40" fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="1.5"/>
  <rect x="325" y="40" width="40" height="40" fill="rgba(59,130,246,0.20)" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="365" y="40" width="40" height="40" fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="1.5"/>
  <rect x="285" y="80" width="40" height="40" fill="rgba(59,130,246,0.20)" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="325" y="80" width="40" height="40" fill="rgba(239,68,68,0.25)" stroke="#ef4444" stroke-width="1.8"/>
  <rect x="365" y="80" width="40" height="40" fill="rgba(59,130,246,0.20)" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="285" y="120" width="40" height="40" fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="1.5"/>
  <rect x="325" y="120" width="40" height="40" fill="rgba(59,130,246,0.20)" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="365" y="120" width="40" height="40" fill="rgba(16,185,129,0.20)" stroke="#10b981" stroke-width="1.5"/>
  <text x="345" y="105" text-anchor="middle" font-size="13" font-weight="600" fill="#ef4444">p</text>
  <text x="305" y="65" text-anchor="middle" font-size="10" fill="#10b981">D</text>
  <text x="385" y="65" text-anchor="middle" font-size="10" fill="#10b981">D</text>
  <text x="305" y="145" text-anchor="middle" font-size="10" fill="#10b981">D</text>
  <text x="385" y="145" text-anchor="middle" font-size="10" fill="#10b981">D</text>
  <text x="595" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">1D Slice: 2D Sampling Replicas &amp; Aliasing</text>
  <line x1="450" y1="150" x2="745" y2="150" stroke="currentColor" stroke-width="1.3"/>
  <path d="M 465,150 Q 505,65 545,150" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="2"/>
  <path d="M 555,150 Q 595,65 635,150" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="2"/>
  <path d="M 645,150 Q 685,65 725,150" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="2"/>
  <text x="505" y="168" text-anchor="middle" font-size="9.5" fill="currentColor">-1/&#916;x</text>
  <text x="595" y="168" text-anchor="middle" font-size="9.5" fill="currentColor">0</text>
  <text x="685" y="168" text-anchor="middle" font-size="9.5" fill="currentColor">+1/&#916;x</text>
  <text x="595" y="196" text-anchor="middle" font-size="9.5" opacity="0.8" fill="currentColor">No aliasing when 1/&#916;x &gt; 2u&#8344;&#8336;&#8339; (replicas stay separated)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Pixel neighbourhoods N₄(p) and N₈(p) (left, center) and non-overlapping spectral replicas satisfying the 2D Nyquist sampling condition (right).</figcaption></figure>

#### Worked Problem 1.1 — Image Storage & Bilinear Interpolation (Module I)

**Given:** (a) Calculate uncompressed storage (in MB) of a \(1024 \times 1024\) 24-bit RGB image. (b) Estimate intensity at \((x, y) = (0.4, 0.7)\) inside the unit pixel square \(f(0,0)=10,\; f(1,0)=20,\; f(0,1)=30,\; f(1,1)=50\).

**Step-by-Step:**
- **(a)** \(b = 1024 \times 1024 \times 24 = 25{,}165{,}824\text{ bits} = 3{,}145{,}728\text{ bytes} = 3.00\text{ MiB}\).
- **(b)** Linearly interpolate along \(x\) first:
  - \(f(0.4, 0) = (1 - 0.4)(10) + 0.4(20) = 6 + 8 = 14\)
  - \(f(0.4, 1) = (1 - 0.4)(30) + 0.4(50) = 18 + 20 = 38\)
  - Now along \(y\): \(f(0.4, 0.7) = (1 - 0.7)(14) + 0.7(38) = 4.2 + 26.6 = 30.8\).

**Answer:** (a) **3.00 MiB** (3,145,728 bytes); (b) interpolated intensity **\(30.8\)** (or `31` rounded).

---

### 2. Two-Dimensional Image Transforms (Syllabus Module II)

#### 2.1 2D Discrete Fourier Transform (DFT)

$$F(u, v) = \sum_{x=0}^{M-1}\sum_{y=0}^{N-1} f(x, y)\,e^{-j2\pi\left(\frac{ux}{M} + \frac{vy}{N}\right)}, \qquad f(x, y) = \frac{1}{MN}\sum_{u=0}^{M-1}\sum_{v=0}^{N-1} F(u, v)\,e^{+j2\pi\left(\frac{ux}{M} + \frac{vy}{N}\right)}$$

**Key Properties:** Separability (compute 1D FFT of rows, then columns — reduces \(O(N^4)\) to \(O(N^2 \log N)\)), periodicity, translation (phase shift only), rotation invariance, **2D convolution theorem** (\(f * h \iff F \cdot H\)), and Parseval's energy conservation. Multiplying \(f(x, y)\) by \((-1)^{x+y}\) shifts the DC component \(F(0, 0)\) to the spectrum center \((M/2, N/2)\).

#### 2.2 Comparison of Orthogonal Image Transforms

| Transform | Basis Type | Fast Algorithm? | Energy Compaction | Primary Use |
|---|---|---|---|---|
| **2D DFT** | Complex exponentials | \(O(N^2\log N)\) FFT | Good | Frequency filtering, restoration |
| **Walsh / Hadamard** | Binary \(\{+1, -1\}\) (no multiplies!) | \(O(N\log N)\) adds | Moderate | High-speed hardware coding |
| **DCT (Discrete Cosine)** | Real cosines (even extension) | \(O(N\log N)\) | **Near-optimal** | **JPEG, MPEG, H.264/HEVC** |
| **Haar** | Piecewise constant wavelets | \(O(N)\) | Good (localized) | Multi-resolution edge/texture |
| **Slant** | Sawtooth-like linear ramps | \(O(N\log N)\) | Very good | Broadcast video brightness gradients |
| **Karhunen–Loève (KLT / PCA)** | Signal covariance eigenvectors | None (data-dependent) | **Theoretically optimal** | Theoretical benchmark &amp; recognition |

#### Worked Problem 2.1 — 2D DFT of a \(2\times 2\) Image Block (Module II)

**Given:** Compute the 2D DFT of \(f = \begin{bmatrix}1 &amp; 2 \\ 3 &amp; 4\end{bmatrix}\) using **separability** with the 2-point DFT kernel \(W_2 = \begin{bmatrix}1 &amp; 1 \\ 1 &amp; -1\end{bmatrix}\).

**Formula:** \(\mathbf{F} = \mathbf{W}_2\,\mathbf{f}\,\mathbf{W}_2^T\).

**Step-by-Step Arithmetic:**
- First transform rows (\(\mathbf{f}\mathbf{W}_2^T\)):
  $$\begin{bmatrix}1 &amp; 2 \\ 3 &amp; 4\end{bmatrix}\begin{bmatrix}1 &amp; 1 \\ 1 &amp; -1\end{bmatrix} = \begin{bmatrix}3 &amp; -1 \\ 7 &amp; -1\end{bmatrix}$$
- Then transform columns (\(\mathbf{W}_2(\mathbf{f}\mathbf{W}_2^T)\)):
  $$\begin{bmatrix}1 &amp; 1 \\ 1 &amp; -1\end{bmatrix}\begin{bmatrix}3 &amp; -1 \\ 7 &amp; -1\end{bmatrix} = \begin{bmatrix}10 &amp; -2 \\ -4 &amp; 0\end{bmatrix}$$
*(Check Parseval's energy: \(\sum |f|^2 = 1+4+9+16 = 30\); \(\frac{1}{4}\sum |F|^2 = \frac{100+4+16+0}{4} = 30\;\checkmark\).)*

**Answer:** \(\mathbf{F} = \begin{bmatrix}10 &amp; -2 \\ -4 &amp; 0\end{bmatrix}\).

---

### 3. Image Enhancement: Spatial & Frequency Domains (Syllabus Module III)

#### 3.1 Point Processing & Histogram Equalization

- **Point Operations:** Negative \(s = (L-1)-r\), Log \(s = c\log(1+r)\) (expands dark values), Gamma/Power-law \(s = cr^\gamma\) (contrast correction), Contrast Stretching, Bit-plane slicing.
- **Histogram Equalization (HE):** Maps gray level \(r_k\) to \(s_k\) using the discrete Cumulative Distribution Function (CDF) to spread intensities across \([0, L-1]\):
  $$s_k = \operatorname{round}\!\left[(L - 1)\sum_{j=0}^{k} \frac{n_j}{MN}\right]$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="180" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Original Histogram p(r&#8342;) (Dark Skew)</text>
  <line x1="35" y1="168" x2="325" y2="168" stroke="currentColor" stroke-width="1.3"/>
  <rect x="46" y="92" width="22" height="76" fill="rgba(59,130,246,0.65)"/>
  <rect x="78" y="68" width="22" height="100" fill="rgba(59,130,246,0.65)"/>
  <rect x="110" y="85" width="22" height="83" fill="rgba(59,130,246,0.65)"/>
  <rect x="142" y="104" width="22" height="64" fill="rgba(59,130,246,0.65)"/>
  <rect x="174" y="136" width="22" height="32" fill="rgba(59,130,246,0.65)"/>
  <rect x="206" y="144" width="22" height="24" fill="rgba(59,130,246,0.65)"/>
  <rect x="238" y="156" width="22" height="12" fill="rgba(59,130,246,0.65)"/>
  <rect x="270" y="160" width="22" height="8" fill="rgba(59,130,246,0.65)"/>
  <text x="57" y="182" text-anchor="middle" font-size="9" fill="currentColor">0</text>
  <text x="89" y="182" text-anchor="middle" font-size="9" fill="currentColor">1</text>
  <text x="121" y="182" text-anchor="middle" font-size="9" fill="currentColor">2</text>
  <text x="153" y="182" text-anchor="middle" font-size="9" fill="currentColor">3</text>
  <text x="185" y="182" text-anchor="middle" font-size="9" fill="currentColor">4</text>
  <text x="217" y="182" text-anchor="middle" font-size="9" fill="currentColor">5</text>
  <text x="249" y="182" text-anchor="middle" font-size="9" fill="currentColor">6</text>
  <text x="281" y="182" text-anchor="middle" font-size="9" fill="currentColor">7</text>
  <text x="575" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">CDF Transformation s&#8342; = round(7&#183;CDF)</text>
  <line x1="425" y1="168" x2="725" y2="168" stroke="currentColor" stroke-width="1.3"/>
  <line x1="425" y1="42" x2="425" y2="168" stroke="currentColor" stroke-width="1.3"/>
  <polyline points="425,150 465,114 505,78 545,60 585,60 625,42 665,42 705,42" fill="none" stroke="#10b981" stroke-width="2.5"/>
  <circle cx="425" cy="150" r="4" fill="#10b981"/>
  <circle cx="465" cy="114" r="4" fill="#10b981"/>
  <circle cx="505" cy="78" r="4" fill="#10b981"/>
  <circle cx="545" cy="60" r="4" fill="#10b981"/>
  <circle cx="585" cy="60" r="4" fill="#10b981"/>
  <circle cx="625" cy="42" r="4" fill="#10b981"/>
  <circle cx="665" cy="42" r="4" fill="#10b981"/>
  <circle cx="705" cy="42" r="4" fill="#10b981"/>
  <text x="413" y="46" text-anchor="end" font-size="9" fill="currentColor">7</text>
  <text x="413" y="170" text-anchor="end" font-size="9" fill="currentColor">0</text>
  <text x="575" y="196" text-anchor="middle" font-size="9.5" opacity="0.8" fill="currentColor">Discrete mapping spreads low gray levels across full [0, 7] dynamic range</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: 3-bit dark-skewed input histogram (left) and the resulting histogram equalization CDF lookup curve (right) from Worked Problem 3.1.</figcaption></figure>

#### 3.2 Spatial Filtering, Arithmetic Ops & Frequency Domain Enhancement

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="115" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Input Image Patch f(x, y)</text>
  <rect x="40" y="36" width="50" height="40" fill="rgba(59,130,246,0.10)" stroke="currentColor" stroke-width="1"/>
  <rect x="90" y="36" width="50" height="40" fill="rgba(59,130,246,0.10)" stroke="currentColor" stroke-width="1"/>
  <rect x="140" y="36" width="50" height="40" fill="rgba(59,130,246,0.10)" stroke="currentColor" stroke-width="1"/>
  <rect x="40" y="76" width="50" height="40" fill="rgba(59,130,246,0.10)" stroke="currentColor" stroke-width="1"/>
  <rect x="90" y="76" width="50" height="40" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.8"/>
  <rect x="140" y="76" width="50" height="40" fill="rgba(59,130,246,0.10)" stroke="currentColor" stroke-width="1"/>
  <rect x="40" y="116" width="50" height="40" fill="rgba(59,130,246,0.10)" stroke="currentColor" stroke-width="1"/>
  <rect x="90" y="116" width="50" height="40" fill="rgba(59,130,246,0.10)" stroke="currentColor" stroke-width="1"/>
  <rect x="140" y="116" width="50" height="40" fill="rgba(59,130,246,0.10)" stroke="currentColor" stroke-width="1"/>
  <text x="115" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#3b82f6">50</text>
  <text x="65" y="60" text-anchor="middle" font-size="10" fill="currentColor">10</text>
  <text x="115" y="60" text-anchor="middle" font-size="10" fill="currentColor">10</text>
  <text x="165" y="60" text-anchor="middle" font-size="10" fill="currentColor">50</text>
  <text x="65" y="100" text-anchor="middle" font-size="10" fill="currentColor">10</text>
  <text x="165" y="100" text-anchor="middle" font-size="10" fill="currentColor">100</text>
  <text x="65" y="140" text-anchor="middle" font-size="10" fill="currentColor">50</text>
  <text x="115" y="140" text-anchor="middle" font-size="10" fill="currentColor">100</text>
  <text x="165" y="140" text-anchor="middle" font-size="10" fill="currentColor">100</text>
  <text x="235" y="102" text-anchor="middle" font-size="22" font-weight="600" fill="currentColor">&#8855;</text>
  <text x="355" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="#10b981">3&#215;3 Laplacian Kernel</text>
  <rect x="280" y="36" width="50" height="40" fill="rgba(16,185,129,0.08)" stroke="currentColor" stroke-width="1"/>
  <rect x="330" y="36" width="50" height="40" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.2"/>
  <rect x="380" y="36" width="50" height="40" fill="rgba(16,185,129,0.08)" stroke="currentColor" stroke-width="1"/>
  <rect x="280" y="76" width="50" height="40" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.2"/>
  <rect x="330" y="76" width="50" height="40" fill="rgba(16,185,129,0.28)" stroke="#10b981" stroke-width="1.8"/>
  <rect x="380" y="76" width="50" height="40" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.2"/>
  <rect x="280" y="116" width="50" height="40" fill="rgba(16,185,129,0.08)" stroke="currentColor" stroke-width="1"/>
  <rect x="330" y="116" width="50" height="40" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.2"/>
  <rect x="380" y="116" width="50" height="40" fill="rgba(16,185,129,0.08)" stroke="currentColor" stroke-width="1"/>
  <text x="305" y="60" text-anchor="middle" font-size="11" fill="currentColor">0</text>
  <text x="355" y="60" text-anchor="middle" font-size="11" fill="#10b981">-1</text>
  <text x="405" y="60" text-anchor="middle" font-size="11" fill="currentColor">0</text>
  <text x="305" y="100" text-anchor="middle" font-size="11" fill="#10b981">-1</text>
  <text x="355" y="100" text-anchor="middle" font-size="12" font-weight="600" fill="#10b981">+4</text>
  <text x="405" y="100" text-anchor="middle" font-size="11" fill="#10b981">-1</text>
  <text x="305" y="140" text-anchor="middle" font-size="11" fill="currentColor">0</text>
  <text x="355" y="140" text-anchor="middle" font-size="11" fill="#10b981">-1</text>
  <text x="405" y="140" text-anchor="middle" font-size="11" fill="currentColor">0</text>
  <text x="468" y="102" text-anchor="middle" font-size="22" font-weight="600" fill="currentColor">=</text>
  <rect x="505" y="56" width="245" height="80" rx="7" fill="rgba(139,92,246,0.10)" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="627" y="84" text-anchor="middle" font-size="11" font-weight="600" fill="#8b5cf6">Response g(x, y)</text>
  <text x="627" y="106" text-anchor="middle" font-size="11" fill="currentColor">4(50) - (10+10+100+100) = -20</text>
  <text x="627" y="124" text-anchor="middle" font-size="9.5" opacity="0.8" fill="currentColor">Sharpened: f + g = 50 - 20 = 30</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.2: 2D spatial convolution of a 3×3 patch with a sharpening Laplacian kernel (zero-sum high-pass operator).</figcaption></figure>

- **Smoothing:** Mean/Gaussian box filters blur noise; **Median filter** removes **salt-and-pepper** impulse noise while preserving sharp edges.
- **Image Subtraction:** Motion detection, background removal, angiograms. **Image Averaging:** Averaging \(K\) independent noisy frames cuts noise standard deviation by \(\sqrt{K}\).
- **Frequency-Domain Filters:** Ideal LPF (causes *ringing* via sinc kernel), **Butterworth LPF** \(H(u,v) = \frac{1}{1 + [D(u,v)/D_0]^{2n}}\), **Gaussian LPF** \(e^{-D^2(u,v)/2D_0^2}\) (zero ringing). High-pass counterparts: \(H_{HP} = 1 - H_{LP}\).

#### Worked Problem 3.1 — Complete 3-Bit Histogram Equalization (Module III)

**Given:** A \(64 \times 64\) (\(4096\)-pixel) 3-bit image (\(L = 8\)) has intensity counts \(n_k = [790, 1023, 850, 656, 329, 245, 122, 81]\). Compute the equalized mapping \(s_k\).

| Gray Level \(r_k\) | Count \(n_k\) | PDF \(p(r_k)\) | Cumulative CDF | \(7 \times \text{CDF}\) | Equalized \(s_k\) |
|---|---|---|---|---|---|
| 0 | 790 | 0.1929 | 0.1929 | 1.35 | **1** |
| 1 | 1023 | 0.2498 | 0.4426 | 3.10 | **3** |
| 2 | 850 | 0.2075 | 0.6501 | 4.55 | **5** |
| 3 | 656 | 0.1602 | 0.8103 | 5.67 | **6** |
| 4 | 329 | 0.0803 | 0.8906 | 6.23 | **6** |
| 5 | 245 | 0.0598 | 0.9504 | 6.65 | **7** |
| 6 | 122 | 0.0298 | 0.9802 | 6.86 | **7** |
| 7 | 81 | 0.0198 | 1.0000 | 7.00 | **7** |

**Answer:** Equalized intensity mapping is **`[1, 3, 5, 6, 6, 7, 7, 7]`** (notice levels 3 &amp; 4 merge to 6, and 5, 6, 7 merge to 7 — typical discrete quantization effect).

---

### 4. Image Restoration & Compression (Syllabus Module IV)

#### 4.1 Linear Degradation Model & Restoration Filters

$$g(x, y) = h(x, y) * f(x, y) + \eta(x, y) \qquad \Longleftrightarrow \qquad G(u, v) = H(u, v) F(u, v) + N(u, v)$$

In matrix form, block-**circulant** blur matrices \(\mathbf{H}\) are diagonalized by the 2D DFT matrix, turning huge \(N^2 \times N^2\) matrix inversions into fast pointwise frequency division!

- **Inverse Filtering:** \(\hat{F}(u, v) = \dfrac{G(u, v)}{H(u, v)} = F + \dfrac{N}{H}\) — explodes wherever \(|H(u, v)| \to 0\).
- **Wiener (MMSE) Filter:** Minimizes mean-square error \(E[(f - \hat{f})^2]\):
  $$\hat{F}(u, v) = \left[\frac{1}{H(u, v)}\,\frac{|H(u, v)|^2}{|H(u, v)|^2 + S_\eta/S_f}\right] G(u, v) \approx \frac{H^*(u, v)}{|H(u, v)|^2 + K}\,G(u, v)$$
- **Constrained Least Squares (CLMS) Filter:** Smoothness regularizer \(P(u, v)\) (Laplacian) controlled by scalar \(\gamma\): \(\hat{F} = \dfrac{H^*}{|H|^2 + \gamma|P|^2} G\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 215" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="195" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Image Degradation &amp; Restoration Model</text>
  <rect x="20" y="68" width="58" height="36" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="49" y="90" text-anchor="middle" font-size="10.5" fill="#3b82f6">f(x,y)</text>
  <line x1="78" y1="86" x2="104" y2="86" stroke="currentColor" stroke-width="1.4"/>
  <rect x="104" y="68" width="76" height="36" rx="5" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="142" y="90" text-anchor="middle" font-size="10.5" fill="#f59e0b">Blur H(u,v)</text>
  <line x1="180" y1="86" x2="206" y2="86" stroke="currentColor" stroke-width="1.4"/>
  <circle cx="220" cy="86" r="14" fill="none" stroke="#ef4444" stroke-width="1.6"/>
  <text x="220" y="91" text-anchor="middle" font-size="14" fill="#ef4444">+</text>
  <line x1="220" y1="42" x2="220" y2="72" stroke="#ef4444" stroke-width="1.4"/>
  <text x="220" y="38" text-anchor="middle" font-size="10" fill="#ef4444">&#951;(x,y)</text>
  <line x1="234" y1="86" x2="262" y2="86" stroke="currentColor" stroke-width="1.4"/>
  <text x="248" y="77" text-anchor="middle" font-size="9.5" fill="currentColor">g</text>
  <rect x="262" y="66" width="84" height="40" rx="5" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
  <text x="304" y="84" text-anchor="middle" font-size="10" font-weight="600" fill="#10b981">Wiener /</text>
  <text x="304" y="98" text-anchor="middle" font-size="10" fill="#10b981">CLMS</text>
  <line x1="346" y1="86" x2="378" y2="86" stroke="currentColor" stroke-width="1.5"/>
  <text x="366" y="77" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">f&#770;</text>
  <text x="195" y="156" text-anchor="middle" font-size="9.5" opacity="0.8" fill="currentColor">DFT diagonalizes circulant blur matrix H</text>
  <line x1="400" y1="15" x2="400" y2="198" stroke="currentColor" stroke-width="1" opacity="0.25" stroke-dasharray="4 4"/>
  <text x="590" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Huffman Coding Tree (Worked Prob. 4.2)</text>
  <circle cx="590" cy="48" r="13" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="590" y="52" text-anchor="middle" font-size="9" fill="currentColor">1.0</text>
  <line x1="580" y1="57" x2="500" y2="86" stroke="currentColor" stroke-width="1.3"/>
  <line x1="600" y1="57" x2="660" y2="86" stroke="currentColor" stroke-width="1.3"/>
  <text x="528" y="68" font-size="9" fill="#3b82f6">0</text>
  <text x="642" y="68" font-size="9" fill="#3b82f6">1</text>
  <rect x="464" y="86" width="70" height="24" rx="4" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="499" y="102" text-anchor="middle" font-size="9.5" fill="currentColor">a&#8321;: 0.4 (0)</text>
  <circle cx="660" cy="96" r="12" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.3"/>
  <text x="660" y="100" text-anchor="middle" font-size="8.5" fill="currentColor">0.6</text>
  <line x1="650" y1="104" x2="590" y2="132" stroke="currentColor" stroke-width="1.3"/>
  <line x1="670" y1="104" x2="706" y2="132" stroke="currentColor" stroke-width="1.3"/>
  <rect x="546" y="132" width="78" height="24" rx="4" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.3"/>
  <text x="585" y="148" text-anchor="middle" font-size="9.5" fill="currentColor">a&#8322;: 0.25 (10)</text>
  <circle cx="706" cy="142" r="12" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.3"/>
  <text x="706" y="146" text-anchor="middle" font-size="8.5" fill="currentColor">0.35</text>
  <line x1="696" y1="150" x2="646" y2="176" stroke="currentColor" stroke-width="1.3"/>
  <line x1="716" y1="150" x2="736" y2="176" stroke="currentColor" stroke-width="1.3"/>
  <text x="634" y="192" text-anchor="middle" font-size="9" fill="currentColor">a&#8323;(110)</text>
  <text x="734" y="192" text-anchor="middle" font-size="9" fill="currentColor">a&#8324;(1110), a&#8325;(1111)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: Linear degradation and Wiener/CLMS restoration pipeline (left) and optimal prefix-free Huffman coding tree (right).</figcaption></figure>

#### 4.2 Image Compression Principles & Standards

Exploits three redundancies: **coding redundancy** (Huffman/Arithmetic), **spatial/interpixel redundancy** (Run-Length Coding `RLE`, predictive DPCM), and **psychovisual redundancy** (DCT quantization).
- **Compression Ratio:** \(CR = n_1 / n_2\); **Relative Data Redundancy:** \(R_D = 1 - 1/CR\).
- **Standards:** **JPEG** (8×8 DCT → Quantization → Zigzag → RLE + Huffman; lossy), **JPEG 2000** (DWT wavelets), **PNG/LZW** (lossless), **CCITT Group 3/4** (binary fax RLE).

#### Worked Problem 4.1 — Inverse vs Wiener Filter Gain (Module IV)

**Given:** At frequency \((u_0, v_0)\), the blur transfer function is \(H = 0.5\) and noise-to-signal power ratio is \(K = 0.05\). Compare inverse and Wiener filter magnitudes.

**Step-by-Step:**
- Inverse filter: \(|1/H| = 1/0.5 = 2.000\).
- Wiener filter: \(W = \dfrac{1}{0.5}\cdot\dfrac{0.5^2}{0.5^2 + 0.05} = 2 \times \dfrac{0.25}{0.30} = 1.667\).

**Answer:** Inverse gain \(= 2.000\); Wiener gain \(= 1.667\) (suppresses noise amplification).

#### Worked Problem 4.2 — Huffman Coding Efficiency & Redundancy (Module IV)

**Given:** Five gray-level symbols have probabilities \([0.40, 0.25, 0.20, 0.10, 0.05]\). Compute Huffman code lengths, average length \(L_{\text{avg}}\), entropy \(H\), efficiency, and compression ratio relative to fixed 3-bit coding.

**Step-by-Step:**
- Merging lowest pairs bottom-up gives lengths \(l = [1, 2, 3, 4, 4]\) (`0`, `10`, `110`, `1110`, `1111`).
- \(L_{\text{avg}} = 0.4(1) + 0.25(2) + 0.2(3) + 0.1(4) + 0.05(4) = 2.100\text{ bits/symbol}\).
- Entropy \(H = -\sum p_i \log_2 p_i = 2.0414\text{ bits/symbol}\).
- Efficiency \(\eta = H/L_{\text{avg}} = 2.0414/2.100 = 97.21\%\); Redundancy \(= 2.79\%\).
- Compression ratio vs fixed 3-bit: \(CR = 3.0 / 2.1 = 1.429\).

**Answer:** \(L_{\text{avg}} = 2.10\text{ bits/symbol}\), \(H = 2.041\text{ bits/symbol}\), **Efficiency = 97.21%**, \(CR = 1.429\).

---

### 5. Image Analysis, Segmentation & CT Reconstruction (Syllabus Module V)

#### 5.1 Segmentation & Edge Detection

- **Thresholding:** Global (Otsu's maximizes between-class variance \(\sigma_B^2\)), adaptive local, and multi-level.
- **Point &amp; Line Masks:** Isolated point mask `[-1 -1 -1; -1 8 -1; -1 -1 -1]`; horizontal/vertical/\(\pm 45^\circ\) line masks.
- **Edge Detectors:** First-order gradients (**Prewitt, Sobel**) measure magnitude \(|G| = \sqrt{G_x^2 + G_y^2}\) and orientation \(\theta = \tan^{-1}(G_y/G_x)\). Second-order (**LoG, Marr–Hildreth**) find zero crossings. **Canny** optimizes SNR + localization via Gaussian smoothing → Sobel gradient → non-maximum suppression → dual-threshold hysteresis.
- **Region-Based Segmentation:** *Region Growing* (seed + homogeneity predicate) and *Region Splitting &amp; Merging* (quadtree decomposition).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="165" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Sobel 3&#215;3 Gradient Masks</text>
  <text x="90" y="42" text-anchor="middle" font-size="10.5" font-weight="600" fill="#3b82f6">G&#8339; (Vertical Edges)</text>
  <rect x="42" y="50" width="96" height="90" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="58" y="72" text-anchor="middle" font-size="10" fill="currentColor">-1</text><text x="90" y="72" text-anchor="middle" font-size="10" fill="currentColor">0</text><text x="122" y="72" text-anchor="middle" font-size="10" fill="currentColor">+1</text>
  <text x="58" y="100" text-anchor="middle" font-size="10" fill="currentColor">-2</text><text x="90" y="100" text-anchor="middle" font-size="10" fill="currentColor">0</text><text x="122" y="100" text-anchor="middle" font-size="10" fill="currentColor">+2</text>
  <text x="58" y="128" text-anchor="middle" font-size="10" fill="currentColor">-1</text><text x="90" y="128" text-anchor="middle" font-size="10" fill="currentColor">0</text><text x="122" y="128" text-anchor="middle" font-size="10" fill="currentColor">+1</text>
  <text x="235" y="42" text-anchor="middle" font-size="10.5" font-weight="600" fill="#10b981">G&#7527; (Horizontal Edges)</text>
  <rect x="187" y="50" width="96" height="90" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.4"/>
  <text x="203" y="72" text-anchor="middle" font-size="10" fill="currentColor">-1</text><text x="235" y="72" text-anchor="middle" font-size="10" fill="currentColor">-2</text><text x="267" y="72" text-anchor="middle" font-size="10" fill="currentColor">-1</text>
  <text x="203" y="100" text-anchor="middle" font-size="10" fill="currentColor">0</text><text x="235" y="100" text-anchor="middle" font-size="10" fill="currentColor">0</text><text x="267" y="100" text-anchor="middle" font-size="10" fill="currentColor">0</text>
  <text x="203" y="128" text-anchor="middle" font-size="10" fill="currentColor">+1</text><text x="235" y="128" text-anchor="middle" font-size="10" fill="currentColor">+2</text><text x="267" y="128" text-anchor="middle" font-size="10" fill="currentColor">+1</text>
  <text x="165" y="166" text-anchor="middle" font-size="9.8" fill="currentColor">|G| = &#8730;(G&#8339;&#178; + G&#7527;&#178;),  &#952; = atan2(G&#7527;, G&#8339;)</text>
  <line x1="340" y1="15" x2="340" y2="190" stroke="currentColor" stroke-width="1" opacity="0.25" stroke-dasharray="4 4"/>
  <text x="560" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">CT Radon Transform &amp; Projection Geometry</text>
  <circle cx="535" cy="108" r="52" fill="rgba(139,92,246,0.10)" stroke="#8b5cf6" stroke-width="1.8"/>
  <ellipse cx="525" cy="102" rx="18" ry="12" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="1.2"/>
  <line x1="468" y1="62" x2="602" y2="152" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="4 2"/>
  <line x1="484" y1="48" x2="618" y2="138" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="4 2"/>
  <line x1="452" y1="76" x2="586" y2="166" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="4 2"/>
  <line x1="590" y1="175" x2="660" y2="85" stroke="currentColor" stroke-width="2"/>
  <path d="M 605,156 Q 638,142 628,125 Q 642,108 650,98" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <text x="668" y="138" font-size="10" fill="#3b82f6">g(&#961;, &#952;)</text>
  <text x="462" y="176" font-size="9.5" fill="currentColor">Rays at angle &#952;</text>
  <text x="560" y="196" text-anchor="middle" font-size="9.5" opacity="0.8" fill="currentColor">Fourier Slice Theorem: 1D FFT of g(&#961;,&#952;) = central slice of F(u,v)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Sobel horizontal/vertical gradient operators (left) and CT Radon parallel-beam projection geometry illustrating the Fourier Slice Theorem (right).</figcaption></figure>

#### 5.2 Radon Transform & Computed Tomography (CT) Reconstruction

- **Radon Transform:** Line integral of attenuation \(f(x, y)\) along ray \(x\cos\theta + y\sin\theta = \rho\):
  $$g(\rho, \theta) = \iint f(x, y)\,\delta(x\cos\theta + y\sin\theta - \rho)\,dx\,dy$$
- **Fourier Slice (Projection) Theorem:** The 1D Fourier transform of projection \(g(\rho, \theta)\) with respect to \(\rho\) equals the 2D Fourier transform \(F(u, v)\) evaluated along a radial line through the origin at angle \(\theta\).
- **Filtered Back-Projection (FBP):** Simple back-projection produces \(1/r\) blurring. FBP filters each projection by the ramp filter \(|\omega|\) (windowed with Hamming/Shepp-Logan to curb high-frequency noise) **before** smearing back across the image grid.

#### Worked Problem 5.1 — Sobel Edge Gradient Calculation (Module V)

**Given:** Apply the \(3\times 3\) Sobel masks to the center pixel of patch \(P = \begin{bmatrix}10 &amp; 10 &amp; 50 \\ 10 &amp; 50 &amp; 100 \\ 50 &amp; 100 &amp; 100\end{bmatrix}\). Compute \(G_x, G_y, |G|\), and edge orientation \(\theta\).

**Step-by-Step Arithmetic:**
- \(G_x = (-10 + 50) + (-20 + 200) + (-50 + 100) = 40 + 180 + 50 = 270\).
- \(G_y = (-10 - 20 - 50) + (50 + 200 + 100) = -80 + 350 = 270\).
- Gradient magnitude: \(|G| = \sqrt{270^2 + 270^2} = 270\sqrt{2} = 381.84\).
- Orientation: \(\theta = \tan^{-1}(270/270) = 45.0^\circ\) (diagonal edge running bottom-left to top-right).

**Answer:** \(G_x = 270\), \(G_y = 270\), \(|G| = 381.84\), \(\theta = 45.0^\circ\).

---

## Practice Problems

1. **(Module I)** A \(512 \times 512\) grayscale image is quantized with 256 levels. How many bytes are required, and what is the minimum sampling frequency needed if maximum spatial frequency is \(12\text{ cycles/mm}\)?  
   *Answer:* **262,144 bytes (256 KiB)**; minimum sampling rate **\(24\text{ samples/mm}\)**.
2. **(Module II)** Name the transform with the **highest theoretical energy compaction** for a given covariance matrix, and explain why **DCT** is used instead of it in JPEG.  
   *Answer:* **KLT (Karhunen–Loève / PCA)**; DCT uses fixed data-independent basis vectors with a fast \(O(N\log N)\) algorithm while closely approximating KLT compaction on natural images.
3. **(Module III)** Why is a **median filter** preferred over a \(3\times 3\) mean filter for removing salt-and-pepper noise? Compute the output on patch `[10, 12, 255, 11, 14, 13, 12, 11, 10]`.  
   *Answer:* Median is immune to extreme outliers and preserves sharp edges; sorted values give median = **12** (mean would be distorted to `38.7`).
4. **(Module IV)** A Run-Length Encoder encodes binary row `00000001111100000000` (20 bits) as `(0,7), (1,5), (0,8)`. If each pair uses 5 bits (1 value + 4 count), compute compression ratio \(CR\) and redundancy \(R_D\).  
   *Answer:* Encoded length = 15 bits; \(CR = 20/15 = 1.333\), \(R_D = 1 - 0.75 = 25\%\).
5. **(Module V)** What causes the \(1/r\) blurring in **unfiltered back-projection** of CT slices, and what frequency filter eliminates it?  
   *Answer:* Radial spokes oversample low spatial frequencies near the origin of the \((u, v)\)-plane; a **ramp filter \(|\omega|\)** (with smoothing window) eliminates the blur.
