---
title: "Common-Emitter BJT Amplifier (Voltage-Divider Bias)"
description: "2N3904 common-emitter amplifier: Q-point & DC load line, small-signal gain, LTspice netlist, Python script, practical applications, and 5 analog problems."
weight: 4
showDate: true
showReadingTime: true
showTableOfContents: true
date: 2026-12-24
tags: ["Analog", "BJT", "Amplifier", "TechLab"]
---

{{< katex >}}


## Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);">
  <iframe src="/electronics-circuits-lab/index.html?circuit=bjt" title="Interactive Circuit Simulator" style="width:100%;height:610px;border:0;display:block;" loading="lazy"></iframe>
</div>

## Theory & Key Equations

Using ThÃ©venin's equivalent for the base voltage divider ($R_1, R_2$):

$$V_{TH} = V_{CC}\frac{R_2}{R_1 + R_2}, \qquad R_{TH} = R_1 \parallel R_2, \qquad I_B = \frac{V_{TH} - V_{BE}}{R_{TH} + (\beta + 1)R_E}$$

With $I_C = \beta I_B$ and $V_{CE} = V_{CC} - I_C R_C - I_E R_E$, the small-signal midband voltage gain (with AC load $R_L$ and thermal resistance $r_e = V_T / I_E \approx 26\text{ mV}/I_E$) is:

$$A_v \approx -\frac{R_C \parallel R_L}{R_E + r_e} \quad (\text{unbypassed } R_E), \qquad A_v \approx -\frac{R_C \parallel R_L}{r_e} \quad (\text{bypassed } R_E)$$

## LTspice Netlist (`ce_bjt_amp.cir`)

```spice
* Common-Emitter BJT Amplifier (2N3904, VCC = 9 V, Unbypassed RE)
Vcc  vcc 0   DC 9
Vin  in  0   SIN(0 50m 1k) AC 1

R1   vcc b   47k
R2   b   0   10k
Rc   vcc c   3.3k
Re   e   0   1k
Cin  in  b   1u
Cout c   out 1u
Rload out 0  10k

Q1   c b e 2N3904
.model 2N3904 NPN(Is=6.734f Bf=100 Vaf=74.03 Ikf=0.06678)

.op
.tran 0 3m 0 1u
* .ac dec 100 1 10Meg
.backanno
.end
```

## Python Simulation (Q-Point, Load Line & Midband Gain)

```python
import numpy as np
import matplotlib.pyplot as plt

Vcc, R1, R2, Rc, Re, RL = 9.0, 47e3, 10e3, 3.3e3, 1e3, 10e3
beta, Vbe, Vt = 100.0, 0.70, 26e-3

# DC Q-point
Vth = Vcc * R2 / (R1 + R2)
Rth = (R1 * R2) / (R1 + R2)
Ib = (Vth - Vbe) / (Rth + (beta + 1) * Re)
Ic = beta * Ib
Ie = (beta + 1) * Ib
Ve = Ie * Re
Vc = Vcc - Ic * Rc
Vce = Vc - Ve

# Small-signal midband gain
re = Vt / Ie
Rac = (Rc * RL) / (Rc + RL)
Av_unbypassed = -Rac / (Re + re)
Av_bypassed = -Rac / re

print(f"Vth={Vth:.3f} V, Rth={Rth/1e3:.2f} kOhm")
print(f"Q-Point: Ic={Ic*1e3:.3f} mA, Vce={Vce:.2f} V, re={re:.1f} Ohm")
print(f"Gain (unbypassed RE) = {Av_unbypassed:.2f} V/V | (bypassed RE) = {Av_bypassed:.1f} V/V")

# Plot DC Load Line
vce_line = np.linspace(0, Vcc, 100)
ic_line = (Vcc - vce_line) / (Rc + Re) * 1e3
plt.figure(figsize=(7, 4.5))
plt.plot(vce_line, ic_line, label="DC Load Line")
plt.scatter([Vce], [Ic * 1e3], color="red", zorder=5, label=f"Q-Point ({Vce:.2f} V, {Ic*1e3:.2f} mA)")
plt.title("Common-Emitter DC Load Line & Operating Point")
plt.xlabel("Vce (V)"); plt.ylabel("Ic (mA)"); plt.grid(True); plt.legend()
plt.tight_layout(); plt.show()
```

## Practical Industry Applications

- **Discrete Audio & Microphone Preamplifiers:** Low-noise voltage gain stages ahead of tone controls and power amplifiers.
- **RF & IF Tuned Amplifiers:** Replacing $R_C$ with an LC tank (e.g., 10.7 MHz FM IF stage) creates narrowband high-gain RF stages.
- **Sensor & Actuator Front Ends:** Amplifies millivolt transducer outputs or converts logic-level signals into higher-voltage drive swings.

## Practice Problems (Analog Design & GATE)

1. **Q-Point Calculation:** For $V_{CC} = 9\text{ V}, R_1 = 47\text{ k}\Omega, R_2 = 10\text{ k}\Omega, R_C = 3.3\text{ k}\Omega, R_E = 1\text{ k}\Omega, \beta = 100, V_{BE} = 0.7\text{ V}$, compute $I_C$ and $V_{CE}$.  
   *Answer:* $V_{TH} = 1.58\text{ V}, R_{TH} = 8.25\text{ k}\Omega \Rightarrow I_B = 8.05\ \mu\text{A}, I_C = \mathbf{0.805\text{ mA}}, V_{CE} = \mathbf{5.53\text{ V}}$ (forward-active).
2. **Effect of Emitter Bypass Capacitor:** In Problem 1 with $R_L = 10\text{ k}\Omega$, compare the midband voltage gain $A_v$ without and with a large bypass capacitor across $R_E$.  
   *Answer:* $r_e = 32\ \Omega, R_C \parallel R_L = 2.48\text{ k}\Omega$. Unbypassed: $A_v = -2480/(1000+32) = \mathbf{-2.40\text{ V/V}}$. Bypassed: $A_v = -2480/32 = \mathbf{-77.5\text{ V/V}}$ (higher gain, lower linearity/input impedance).
3. **Bias Stability Rule:** Why is $R_{TH} \ll (\beta + 1)R_E$ required in voltage-divider biasing?  
   *Answer:* It makes $I_C \approx (V_{TH} - V_{BE})/R_E$, rendering the Q-point nearly independent of device-to-device $\beta$ variation and temperature drift.
4. **DC Load-Line Limits:** For Problem 1, find the cutoff voltage $V_{CE,\text{cutoff}}$ and ideal saturation current $I_{C,\text{sat}}$.  
   *Answer:* $V_{CE,\text{cutoff}} = V_{CC} = \mathbf{9\text{ V}}$; $I_{C,\text{sat}} \approx V_{CC}/(R_C + R_E) = 9/4.3\text{k} = \mathbf{2.09\text{ mA}}$.
5. **Low-Frequency Input Corner:** If $C_{in} = 1\ \mu\text{F}$ feeds the base with $R_{in,\text{total}} = R_s + (R_{TH} \parallel (\beta+1)(R_E+r_e)) \approx 12.3\text{ k}\Omega$, calculate the lower $-3\text{ dB}$ cutoff frequency $f_L$.  
   *Answer:* $f_L = \frac{1}{2\pi R_{in,\text{total}} C_{in}} = \frac{1}{2\pi \times 12.3\times 10^3 \times 10^{-6}} \approx \mathbf{12.9\text{ Hz}}$.