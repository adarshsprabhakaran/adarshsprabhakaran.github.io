---
title: "L-Network Impedance Match (50 Î© â†’ 200 Î© at 10 MHz)"
description: "RF L-network impedance matching (50 Ohm to 200 Ohm at 10 MHz, Q = 1.73): design equations, LTspice S-parameter netlist, Python S11/S21 simulation, applications, and 5 RF problems."
weight: 7
showDate: true
showReadingTime: true
showTableOfContents: true
date: 2026-12-24
tags: ["RF", "Impedance Matching", "LTspice", "TechLab"]
---

{{< katex >}}


## Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);">
  <iframe src="/electronics-circuits-lab/index.html?circuit=lmatch" title="Interactive Circuit Simulator" style="width:100%;height:610px;border:0;display:block;" loading="lazy"></iframe>
</div>

## Theory & Key Equations

To match a lower resistance $R_S$ to a higher resistance $R_L$ ($R_L > R_S$), place the **shunt** reactance across the larger resistance ($R_L$) and the **series** reactance adjacent to the smaller resistance ($R_S$). The required quality factor $Q$ and reactances are:

$$Q = \sqrt{\frac{R_L}{R_S} - 1}, \qquad X_S = Q\,R_S, \qquad X_P = \frac{R_L}{Q}$$

For the low-pass L-section (series inductor $L$, shunt capacitor $C$) matching $50\ \Omega \to 200\ \Omega$ at $f_0 = 10\text{ MHz}$:

$$Q = \sqrt{\frac{200}{50} - 1} = \sqrt{3} = 1.732, \qquad L = \frac{Q\,R_S}{2\pi f_0} = \mathbf{1.38\ \mu\text{H}}, \qquad C = \frac{1}{2\pi f_0 (R_L / Q)} = \mathbf{138\text{ pF}}$$

## LTspice Netlist (`rf_l_match_10mhz.cir`)

```spice
* Low-Pass L-Network Match: 50 Ohm -> 200 Ohm at 10 MHz (Q = 1.732)
Vsrc  in   0   AC 2
Rs    in   n1  50
L1    n1   out 1.38u
C1    out  0   138p
Rload out  0   200

* Sweep 1 MHz to 100 MHz; at 10 MHz V(n1) = 1 V (perfect 50 Ohm match)
.ac dec 200 1Meg 100Meg
.backanno
.end
```

## Python Simulation (Input Impedance, Return Loss $S_{11}$ & Insertion Loss)

```python
import numpy as np
import matplotlib.pyplot as plt

Rs, RL, f0 = 50.0, 200.0, 10e6
w0 = 2 * np.pi * f0
Q = np.sqrt(RL / Rs - 1)
L = (Q * Rs) / w0
C = 1 / (w0 * (RL / Q))
print(f"Q = {Q:.3f} | L = {L*1e6:.3f} uH | C = {C*1e12:.2f} pF")

f = np.logspace(6, 8, 1000)
w = 2 * np.pi * f
# Shunt (C || RL) in series with L
Z_par = 1 / (1 / RL + 1j * w * C)
Z_in = 1j * w * L + Z_par

gamma = (Z_in - Rs) / (Z_in + Rs)
S11_db = 20 * np.log10(np.maximum(np.abs(gamma), 1e-6))
# Transducer power gain |S21|^2 = 1 - |Gamma|^2 (lossless network)
S21_db = 10 * np.log10(np.maximum(1 - np.abs(gamma)**2, 1e-6))

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 6), sharex=True)
ax1.semilogx(f / 1e6, S11_db, label="Return Loss S11 (dB)")
ax1.axvline(f0 / 1e6, color="r", linestyle="--", label="f0 = 10 MHz")
ax1.set_title("L-Network Match (50 Ohm -> 200 Ohm at 10 MHz)")
ax1.set_ylabel("S11 (dB)"); ax1.set_ylim(-50, 2); ax1.grid(True, which="both"); ax1.legend()

ax2.semilogx(f / 1e6, S21_db, color="tab:green", label="Transmission S21 (dB)")
ax2.axvline(f0 / 1e6, color="r", linestyle="--")
ax2.set_xlabel("Frequency (MHz)"); ax2.set_ylabel("S21 (dB)"); ax2.set_ylim(-25, 1)
ax2.grid(True, which="both"); ax2.legend()
plt.tight_layout(); plt.show()
```

## Practical Industry Applications

- **RF Power Amplifier & LNA Front Ends:** Matches low-impedance PA outputs ($5\text{--}15\ \Omega$) to $50\ \Omega$ antennas while suppressing harmonics via the low-pass L-topology.
- **Automotive GNSS, Cellular & Key-Fob (433/868 MHz) Antennas:** Tunes PCB trace/chip antennas to $50\ \Omega$ to maximize radiated power and minimize VSWR reflections.
- **13.56 MHz NFC / RFID & ISM Transceivers:** Classic low-pass L/Pi matching between transceiver differential pins and loop antennas.

## Practice Problems (RF Design & GATE)

1. **50 Î© to 250 Î© Match at 50 MHz:** Design a low-pass L-network (DC-passing) to match $R_S = 50\ \Omega$ to $R_L = 250\ \Omega$ at $f_0 = 50\text{ MHz}$.  
   *Answer:* $Q = \sqrt{250/50 - 1} = \mathbf{2}$; $X_S = 100\ \Omega \Rightarrow L = \mathbf{318.3\text{ nH}}$; $X_P = 250/2 = 125\ \Omega \Rightarrow C = \mathbf{25.46\text{ pF}}$.
2. **Low-Pass vs. High-Pass L-Network Choice:** When should you choose a series-$C$ / shunt-$L$ (high-pass) L-network instead of series-$L$ / shunt-$C$ (low-pass)?  
   *Answer:* Choose **low-pass** to attenuate RF harmonics and pass DC bias; choose **high-pass** when you need DC blocking between stages or want to shunt low-frequency ESD/hum to ground.
3. **Why Shunt Goes on the Larger Resistance:** Why must the shunt element always connect across the higher resistance ($R_L > R_S$) in a 2-element L-network?  
   *Answer:* Adding a shunt reactance to $R_L$ transforms its equivalent series resistance *downward* by $R_L/(1 + Q^2) = R_S$; putting the shunt on $R_S$ would lower it even further, moving away from $R_L$.
4. **Bandwidth & Loaded $Q$:** Estimate the approximate $-3\text{ dB}$ fractional bandwidth of the $50\ \Omega \to 200\ \Omega$ L-network at $10\text{ MHz}$ ($Q = 1.732$).  
   *Answer:* For a matched L-section, loaded $Q_L = Q/2 = 0.866$, giving $\text{BW} \approx f_0 / Q_L \approx \mathbf{11.5\text{ MHz}}$ (broadband match).
5. **Independent $Q$ Control:** Why can't a 2-element L-network set both impedance ratio and bandwidth independently, and what topology solves this?  
   *Answer:* In an L-network, $Q = \sqrt{R_L/R_S - 1}$ is fixed strictly by the resistance ratio. Using a 3-element **Pi** or **T** network introduces a virtual intermediate resistance, allowing independent choice of higher $Q$ (narrower bandwidth / stronger harmonic rejection).