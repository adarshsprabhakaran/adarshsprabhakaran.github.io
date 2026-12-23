---
title: "Class-AB Push-Pull Audio Output Stage"
description: "Complementary NPN/PNP Class-AB emitter-follower with diode biasing: crossover distortion elimination, thermal dissipation, LTspice netlist, Python script, applications, and 5 problems."
weight: 5
showDate: true
showReadingTime: true
showTableOfContents: true
date: 2026-12-24
tags: ["Audio", "Class-AB", "Amplifier", "TechLab"]
---

{{< katex >}}


## Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);">
  <iframe src="/electronics-circuits-lab/index.html?circuit=classab" title="Interactive Circuit Simulator" style="width:100%;height:610px;border:0;display:block;" loading="lazy"></iframe>
</div>

## Theory & Key Equations

In a pure Class-B push-pull stage, neither transistor conducts while $|v_{in}| < V_{BE} \approx 0.7\text{ V}$, creating severe **crossover distortion**. Adding two forward-biased diodes ($D_1, D_2$) between the NPN and PNP bases pre-biases both transistors slightly above cutoff ($\approx 2 V_{BE}$ drop), eliminating the dead zone while retaining near-Class-B efficiency:

$$P_{L,\max} = \frac{V_p^2}{2 R_L}, \qquad \eta_{\text{Class B, max}} = \frac{\pi}{4} \approx 78.5\%, \qquad P_{D,\text{max per BJT}} = \frac{V_{CC}^2}{\pi^2 R_L}$$

Worst-case transistor power dissipation occurs not at full swing, but at $V_p = \frac{2}{\pi} V_{CC} \approx 0.637\,V_{CC}$. Small emitter ballast resistors ($R_e = 0.22\text{--}0.47\ \Omega$) provide local negative feedback to prevent **thermal runaway**.

## LTspice Netlist (`class_ab_output.cir`)

```spice
* Class-AB Complementary Push-Pull Output Stage (+/-12 V, 8 Ohm Load)
Vpos vcc 0 DC 12
Vneg vee 0 DC -12
Vin  in  0 SIN(0 5 1k)

* Diode bias string (~1.4 V across bases)
Rb1  vcc b1 1k
D1   b1  in D1N4148
D2   in  b2 D1N4148
Rb2  b2  vee 1k

* Complementary output pair + emitter ballast resistors
Q1   vcc b1 e1 QNPN
Q2   vee b2 e2 QPNP
Re1  e1  out 0.47
Re2  e2  out 0.47
Rload out 0 8

.model D1N4148 D(Is=2.52n Rs=0.568 N=1.752)
.model QNPN NPN(Is=1e-13 Bf=120 Vaf=100)
.model QPNP PNP(Is=1e-13 Bf=120 Vaf=100)

.tran 0 3m 0 1u
.backanno
.end
```

## Python Simulation (Class-B Crossover Distortion vs. Class-AB & Efficiency)

```python
import numpy as np
import matplotlib.pyplot as plt

Vcc, RL = 12.0, 8.0
t = np.linspace(0, 2e-3, 2000)
vin = 5.0 * np.sin(2 * np.pi * 1e3 * t)

# Model Class-B dead zone (+/-0.7 V) vs. diode-biased Class-AB
vbe = 0.7
vout_classB = np.where(vin > vbe, vin - vbe, np.where(vin < -vbe, vin + vbe, 0.0))
vout_classAB = vin * 0.96  # Emitter follower ~unity gain without dead zone

# Power & efficiency vs. output peak voltage Vp
Vp = np.linspace(0.5, Vcc - 1.0, 200)
P_load = Vp**2 / (2 * RL)
P_supply = (2 * Vcc * Vp) / (np.pi * RL)
P_diss_total = P_supply - P_load
eff = (P_load / P_supply) * 100

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 6))
ax1.plot(t * 1e3, vout_classB, label="Class B (Crossover Notch)")
ax1.plot(t * 1e3, vout_classAB, "--", label="Class AB (Diode Biased)")
ax1.set_title("Class B vs. Class AB Output Waveform (1 kHz, 8 Ohm)")
ax1.set_xlabel("Time (ms)"); ax1.set_ylabel("Vout (V)"); ax1.grid(True); ax1.legend()

ax2.plot(Vp, P_load, label="Load Power PL (W)")
ax2.plot(Vp, P_diss_total, label="Total BJT Dissipation PD (W)")
ax2.axvline(2 * Vcc / np.pi, color="r", linestyle="--", label=f"Max PD at Vp={2*Vcc/np.pi:.2f} V")
ax2.set_title("Power & Thermal Dissipation vs. Peak Output Swing")
ax2.set_xlabel("Peak Output Voltage Vp (V)"); ax2.set_ylabel("Power (W)"); ax2.grid(True); ax2.legend()
plt.tight_layout(); plt.show()
```

## Practical Industry Applications

- **Automotive Head-Unit & External Amplifiers:** Legacy and mid-power automotive speaker drivers (e.g., TDA7850 / TDA7388 quad-bridge Class-AB ICs) prized for zero EMI and low THD without output LC filters.
- **Hi-Fi Studio Monitors & Headphone Amplifiers:** Linear output stages where ultra-low Total Harmonic Distortion (THD $< 0.01\%$) and flat phase response matter more than battery life.
- **Op-Amp Output Stages:** Almost every general-purpose and precision operational amplifier internally uses a Class-AB output stage to sink and source load current cleanly.

## Practice Problems (GATE & Audio Engineering)

1. **Purpose of Class-AB Biasing (Standard EC Exam):** Why are two series diodes placed between the bases of a complementary push-pull output stage?  
   *Answer:* To bias both transistors slightly above cutoff ($\approx 2 V_{BE}$), eliminating **crossover distortion** around zero crossings while maintaining higher efficiency than Class A.
2. **Maximum Load Power & Efficiency:** A Class-AB amplifier operates on $\pm 12\text{ V}$ rails driving an $8\ \Omega$ speaker with a maximum undistorted peak swing of $10\text{ V}$. Find $P_{L,\max}$ and ideal efficiency $\eta$ at that swing.  
   *Answer:* $P_{L,\max} = \frac{10^2}{2 \times 8} = \mathbf{6.25\text{ W}}$; $\eta = \frac{\pi}{4}\frac{V_p}{V_{CC}} = 78.54\% \times \frac{10}{12} = \mathbf{65.45\%}$.
3. **Worst-Case Heatsink Sizing:** For the $\pm 12\text{ V}$, $8\ \Omega$ stage in Problem 2, calculate the maximum power dissipated in **each** output transistor and the peak output voltage where it occurs.  
   *Answer:* Occurs at $V_p = \frac{2}{\pi} V_{CC} = \mathbf{7.64\text{ V}}$, with $P_{D,\text{each}} = \frac{V_{CC}^2}{\pi^2 R_L} = \frac{144}{9.87 \times 8} = \mathbf{1.82\text{ W}}$ per transistor.
4. **Thermal Tracking:** Why are the bias diodes ($D_1, D_2$) or a $V_{BE}$ multiplier thermally coupled to the output transistors' heatsink?  
   *Answer:* Because $V_{BE}$ has a negative temperature coefficient ($\approx -2\text{ mV}/^\circ\text{C}$). As output BJTs heat up, thermally coupled diodes drop their forward voltage at the same rate, keeping quiescent bias current stable and preventing **thermal runaway**.
5. **Conduction Angle Comparison:** State the conduction angle $\theta$ of each transistor for Class A, Class AB, Class B, and Class C amplifiers.  
   *Answer:* Class A: $360^\circ$; Class AB: $180^\circ < \theta < 360^\circ$; Class B: $180^\circ$; Class C: $< 180^\circ$.