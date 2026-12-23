---
title: "10 MHz Colpitts LC Oscillator (BJT)"
description: "10.2 MHz BJT Colpitts oscillator (L = 2.2 uH, C1 = C2 = 220 pF): Barkhausen criterion, resonant frequency, LTspice startup netlist, Python tank analysis, applications, and 5 GATE problems."
weight: 8
showDate: true
showReadingTime: true
showTableOfContents: true
date: 2026-12-24
tags: ["RF", "Oscillator", "Colpitts", "TechLab"]
---

{{< katex >}}


## Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);">
  <iframe src="/electronics-circuits-lab/index.html?circuit=colpitts" title="Interactive Circuit Simulator" style="width:100%;height:610px;border:0;display:block;" loading="lazy"></iframe>
</div>

## Theory & Key Equations

A **Colpitts oscillator** uses a capacitive voltage divider ($C_1, C_2$) in parallel with an inductor $L$ to form a $\pi$-network resonant tank that supplies $180^\circ$ of phase shift at resonance (combining with the $180^\circ$ inversion of a common-emitter BJT to satisfy the **Barkhausen $360^\circ$ phase criterion**):

$$C_{\text{eq}} = \frac{C_1 C_2}{C_1 + C_2}, \qquad f_0 = \frac{1}{2\pi\sqrt{L\,C_{\text{eq}}}}$$


$$C_{\text{eq}} = 110\text{ pF}, \qquad f_0 = \frac{1}{2\pi\sqrt{2.2\times 10^{-6}\times 110\times 10^{-12}}} = \mathbf{10.23\text{ MHz}}$$

For oscillation startup, the loop gain must satisfy $|A_v\,\beta| \ge 1$, requiring minimum BJT gain $h_{fe} \ge \frac{C_1}{C_2}$ (or $g_m R_{\text{tank}} \ge \frac{C_1}{C_2}$).

## LTspice Netlist (`colpitts_10mhz.cir`)

```spice
* 10.2 MHz Common-Emitter Colpitts Oscillator (2N3904)
Vcc  vcc 0   DC 9
R1   vcc b   47k
R2   b   0   10k
Rc   vcc c   2.2k
Re   e   0   1k
Ce   e   0   100n

Q1   c   b   e   2N3904

* Feedback coupling + Colpitts Pi-Tank (L = 2.2 uH, C1 = C2 = 220 pF)
Cc   c   t1  10n
L1   t1  t2  2.2u Rser=0.5
C1   t1  0   220p
C2   t2  0   220p
Cb   t2  b   10n

.model 2N3904 NPN(Is=6.734f Bf=150 Cje=4.5p Cjc=3.5p Tf=300p)

* 'startup' ramps Vcc from 0 V to kick-start oscillation cleanly
.tran 0 15u 10u 1n startup
.backanno
.end
```

## Python Simulation (Tank Resonance, Phase Shift & Startup Sweep)

```python
import numpy as np
import matplotlib.pyplot as plt

L = 2.2e-6
C1, C2 = 220e-12, 220e-12
R_loss = 2.0  # Series coil ESR + tank loading

Ceq = (C1 * C2) / (C1 + C2)
f0 = 1 / (2 * np.pi * np.sqrt(L * Ceq))
print(f"Ceq = {Ceq*1e12:.1f} pF | Ideal f0 = {f0/1e6:.3f} MHz | Min Gain Ratio C1/C2 = {C1/C2:.2f}")

# Feedback network transfer ratio Beta(jw) = V_C2 / V_C1 across 5â€“15 MHz
f = np.linspace(5e6, 15e6, 2000)
w = 2 * np.pi * f
Z_L = R_loss + 1j * w * L
Z_C2 = 1 / (1j * w * C2)
# Voltage divider from tank input (t1) through L to C2 (feedback node t2)
beta_tf = Z_C2 / (Z_L + Z_C2)

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 6), sharex=True)
ax1.plot(f / 1e6, 20 * np.log10(np.abs(beta_tf)), label="|Beta(jf)| (dB)")
ax1.axvline(f0 / 1e6, color="r", linestyle="--", label=f"f0 = {f0/1e6:.2f} MHz")
ax1.set_title("Colpitts Tank Feedback Transfer Function (L = 2.2 uH, C1 = C2 = 220 pF)")
ax1.set_ylabel("Magnitude (dB)"); ax1.grid(True); ax1.legend()

ax2.plot(f / 1e6, np.angle(beta_tf, deg=True), color="tab:purple", label="Phase(Beta)")
ax2.axhline(-180, color="k", linestyle=":", label="-180 deg (Barkhausen)")
ax2.axvline(f0 / 1e6, color="r", linestyle="--")
ax2.set_xlabel("Frequency (MHz)"); ax2.set_ylabel("Phase (deg)"); ax2.grid(True); ax2.legend()
plt.tight_layout(); plt.show()
```

## Practical Industry Applications

- **RF Local Oscillators (LO) & VCOs:** Core topology inside FM/VHF receivers, 433/868 MHz ISM transmitters, and varactor-tuned Voltage-Controlled Oscillators (VCOs).
- **Quartz Crystal Oscillators (Pierce / Colpitts Crystal):** Replacing $L$ with a quartz crystal operating in its inductive region yields ppm-level clock references for MCUs, Automotive Ethernet PHYs, and SoCs.
- **RF Test & Signal Generators:** Preferred over Hartley oscillators above ~1 MHz because capacitors have lower parasitics and simpler tap ratios than tapped inductors.

## Practice Problems (GATE ECE & RF Interview)

1. **Oscillation Frequency (GATE ECE Pattern):** A Colpitts oscillator uses $L = 2.2\ \mu\text{H}$, $C_1 = 220\text{ pF}$, and $C_2 = 220\text{ pF}$. Calculate the resonant frequency $f_0$.  
   *Answer:* $C_{\text{eq}} = 110\text{ pF} \Rightarrow f_0 = \frac{1}{2\pi\sqrt{2.2\times 10^{-6}\times 110\times 10^{-12}}} = \mathbf{10.23\text{ MHz}}$.
2. **Barkhausen Gain Criterion:** If $C_1 = 100\text{ pF}$ and $C_2 = 500\text{ pF}$ in a Colpitts oscillator, what is the minimum amplifier voltage gain $|A_v|$ required to sustain oscillations?  
   *Answer:* Feedback fraction $\beta = C_1/C_2 = 100/500 = 0.2 \Rightarrow |A_v| \ge C_2/C_1 = \mathbf{5}$ (in practice design for $2\text{--}3\times$ margin for reliable startup).
3. **Why Colpitts Beats Hartley at VHF/UHF:** Why is the Colpitts topology preferred over the Hartley oscillator at high frequencies ($>10\text{ MHz}$)?  
   *Answer:* Colpitts uses a single un-tapped inductor and two capacitors (which absorb transistor junction capacitances $C_{be}, C_{ce}$ cleanly), avoiding the mutual-inductance tolerances and stray inter-winding capacitance of tapped coils.
4. **Effect of Transistor Parasitic Capacitance:** In a $10\text{ MHz}$ BJT Colpitts oscillator, how do $C_{be}$ and $C_{ce}$ affect the measured oscillation frequency compared to the ideal formula?  
   *Answer:* They appear in parallel with $C_1$ and $C_2$, increasing $C_{\text{eq}}$ and pulling the actual oscillation frequency **slightly lower** than the ideal $f_0$.
5. **Amplitude Limiting Mechanism:** If a Colpitts oscillator starts with loop gain $|A_v \beta| = 2 > 1$, why doesn't the output voltage grow to infinity?  
   *Answer:* As amplitude grows, transistor nonlinearity (compression/cutoff on peaks) reduces the effective large-signal transconductance $G_m$ until $|A_v \beta| = 1$ in steady state.