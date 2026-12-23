---
title: "Inverting Op-Amp Amplifier (Gain âˆ’10)"
description: "Inverting operational amplifier with virtual ground: theory, finite-GBW bandwidth, LTspice netlist, Python script, applications, and 5 GATE/interview problems."
weight: 2
showDate: true
showReadingTime: true
showTableOfContents: true
date: 2026-12-24
tags: ["Electronics", "Op-Amp", "Analog", "TechLab"]
---

{{< katex >}}


## Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);">
  <iframe src="/electronics-circuits-lab/index.html?circuit=opamp" title="Interactive Circuit Simulator" style="width:100%;height:610px;border:0;display:block;" loading="lazy"></iframe>
</div>

## Theory & Key Equations

With negative feedback and the non-inverting terminal grounded, the inverting node sits at **virtual ground** ($v_- \approx 0\text{ V}$). Since negligible current enters the op-amp input:

$$A_v = \frac{V_{out}}{V_{in}} = -\frac{R_f}{R_{in}}, \qquad Z_{in} \approx R_{in}$$

For a real op-amp with finite Gain-Bandwidth Product ($\text{GBW}$), the closed-loop $-3\text{ dB}$ bandwidth depends on the **noise gain** $(1 + R_f/R_{in})$, not $|A_v|$:

$$f_{-3\text{dB}} = \frac{\text{GBW}}{1 + \frac{R_f}{R_{in}}}$$

## LTspice Netlist (`inverting_opamp.cir`)

```spice
* Inverting Op-Amp Amplifier (Gain = -10, Rin = 1k, Rf = 10k)
* Uses LTspice built-in UniversalOpamp2 (GBW = 10 MHz, Slew = 10 V/us)
.lib UniversalOpamp2.sub

Vpos vcc 0 DC 12
Vneg vee 0 DC -12
Vin  in  0 SIN(0 0.5 1k) AC 1

Rin in  inv 1k
Rf  inv out 10k
XU1 0 inv vcc vee out UniversalOpamp2 Avol=1Meg GBW=10Meg Slew=10Meg

.tran 0 3m 0 1u
* .ac dec 100 10 10Meg
.backanno
.end
```

## Python Simulation (Finite GBW & Rail Clipping)

```python
import numpy as np
import matplotlib.pyplot as plt

Rin, Rf = 1e3, 10e3
Av_ideal = -Rf / Rin         # -10 V/V
GBW = 1e6                    # 1 MHz (e.g., LM741/LM358 class)
Vrail = 10.5                 # Output swing limit on +/-12 V rails

# Closed-loop -3 dB bandwidth (noise gain = 1 + Rf/Rin = 11)
f_3db = GBW / (1 + Rf / Rin)
print(f"Ideal Gain = {Av_ideal:.1f} V/V ({20*np.log10(abs(Av_ideal)):.1f} dB)")
print(f"Closed-loop -3 dB Bandwidth = {f_3db/1e3:.2f} kHz")

# Transient with clipping check
t = np.linspace(0, 2e-3, 1000)
vin = 1.2 * np.sin(2 * np.pi * 1e3 * t)   # 1.2 Vpk -> clips at +/-10.5 V
vout_ideal = Av_ideal * vin
vout_clipped = np.clip(vout_ideal, -Vrail, Vrail)

# AC Bode response with finite GBW
f = np.logspace(1, 7, 500)
H = Av_ideal / (1 + 1j * f / f_3db)

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 6))
ax1.plot(t * 1e3, vin, label="Vin (1.2 Vpk)")
ax1.plot(t * 1e3, vout_clipped, label="Vout (Clipped at +/-10.5 V)")
ax1.set_title("Inverting Amplifier Transient & Rail Clipping")
ax1.set_xlabel("Time (ms)"); ax1.set_ylabel("Voltage (V)"); ax1.grid(True); ax1.legend()

ax2.semilogx(f, 20 * np.log10(np.abs(H)))
ax2.axvline(f_3db, color="r", linestyle="--", label=f"f_-3dB = {f_3db/1e3:.1f} kHz")
ax2.set_title("Closed-Loop Frequency Response (GBW = 1 MHz)")
ax2.set_xlabel("Frequency (Hz)"); ax2.set_ylabel("Gain (dB)"); ax2.grid(True, which="both"); ax2.legend()
plt.tight_layout(); plt.show()
```

## Practical Industry Applications

- **Audio Summing Mixers:** Multiple input channels meet at the virtual ground without loading each other, enabling clean multi-channel automotive and studio audio mixing.
- **Photodiode Transimpedance Amplifiers (TIA):** Removing $R_{in}$ turns the stage into a current-to-voltage converter for optical sensors and LiDAR receivers.
- **Sensor Scaling & Attenuation:** Unlike non-inverting amplifiers ($|A_v| \ge 1$), inverting topologies support gains less than 1 to scale high-voltage sensors down to ADC input ranges.
- **Active Integrators & Filters:** Replacing $R_f$ with a capacitor or parallel $R_f \parallel C_f$ forms precision integrators and single-pole active low-pass filters.

## Practice Problems (GATE & Analog Interview)

1. **Basic Gain & Output (GATE Practice):** An ideal inverting op-amp has $R_{in} = 10\text{ k}\Omega$, $R_f = 100\text{ k}\Omega$, and $V_{in} = 0.2\text{ V}$. Find $V_{out}$ and the input current $I_{in}$.  
   *Answer:* $A_v = -10 \Rightarrow V_{out} = \mathbf{-2\text{ V}}$; $I_{in} = 0.2\text{ V}/10\text{ k}\Omega = \mathbf{20\ \mu\text{A}}$.
2. **Closed-Loop Bandwidth vs. Noise Gain (TI Analog Interview):** An op-amp with $\text{GBW} = 11\text{ MHz}$ is configured as an inverting amplifier with $R_{in} = 1\text{ k}\Omega$ and $R_f = 10\text{ k}\Omega$. What is its $-3\text{ dB}$ bandwidth?  
   *Answer:* Noise gain is $1 + R_f/R_{in} = 11$, so $f_{-3\text{dB}} = 11\text{ MHz}/11 = \mathbf{1\text{ MHz}}$ (not $1.1\text{ MHz}$).
3. **Finite Open-Loop Gain Error (GATE ECE Pattern):** If the op-amp in Problem 1 has a finite DC open-loop gain $A_{OL} = 1000$, calculate the actual closed-loop gain.  
   *Answer:* $A_{CL} = \frac{-R_f/R_{in}}{1 + (1 + R_f/R_{in})/A_{OL}} = \frac{-10}{1 + 11/1000} = \mathbf{-9.891}$ (1.09% gain error).
4. **Input Bias Current Offset Cancellation:** An inverting amplifier uses $R_{in} = 10\text{ k}\Omega$ and $R_f = 90\text{ k}\Omega$. What compensation resistor $R_c$ should be placed between the non-inverting pin and ground to minimize bias-current offset?  
   *Answer:* $R_c = R_{in} \parallel R_f = \frac{10\text{k}\times 90\text{k}}{100\text{k}} = \mathbf{9\text{ k}\Omega}$.
5. **Slew-Rate Limiting:** An op-amp with slew rate $SR = 0.5\text{ V}/\mu\text{s}$ outputs a $5\text{ V}_{\text{peak}}$ sine wave. What is the maximum distortion-free full-power bandwidth $f_{\max}$?  
   *Answer:* $f_{\max} = \frac{SR}{2\pi V_{\text{peak}}} = \frac{0.5\times 10^6}{2\pi \times 5} = \mathbf{15.92\text{ kHz}}$.