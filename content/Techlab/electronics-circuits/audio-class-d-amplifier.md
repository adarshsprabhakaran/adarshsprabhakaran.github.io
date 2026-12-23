---
title: "Class-D Audio Amplifier (PWM + Butterworth LC Filter)"
description: "Switching Class-D audio amplifier (1 kHz audio, 100 kHz triangle PWM, half-bridge, 2nd-order Butterworth LC filter): theory, LTspice netlist, Python script, applications, and 5 problems."
weight: 6
showDate: true
showReadingTime: true
showTableOfContents: true
date: 2026-12-24
tags: ["Audio", "Class-D", "PWM", "TechLab"]
---

{{< katex >}}


## Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);">
  <iframe src="/electronics-circuits-lab/index.html?circuit=classd" title="Interactive Circuit Simulator" style="width:100%;height:610px;border:0;display:block;" loading="lazy"></iframe>
</div>

## Theory & Key Equations

A Class-D amplifier compares the analog audio signal $v_{\text{audio}}(t)$ against a high-frequency triangle carrier ($f_{sw} = 100\text{--}500\text{ kHz}$) to generate a **Pulse-Width Modulated (PWM)** signal driving a MOSFET half-bridge (or Bridge-Tied Load, BTL). Because the output MOSFETs operate strictly as switches (fully ON or fully OFF), theoretical efficiency approaches **100%** (practically **85â€“94%**).

A 2nd-order **Butterworth** ($\zeta = 1/\sqrt{2}$) LC low-pass filter recovers the baseband audio while attenuating the switching carrier at **$-40\text{ dB/decade}$**:

$$L = \frac{\sqrt{2}\,R_L}{2\pi f_c}, \qquad C = \frac{1}{2\pi f_c \sqrt{2}\,R_L}, \qquad H(s) = \frac{\omega_c^2}{s^2 + \sqrt{2}\omega_c s + \omega_c^2}$$

For $R_L = 8\ \Omega$ and $f_c = 30\text{ kHz}$: $L = \mathbf{60.0\ \mu\text{H}}$ (use $56\text{--}68\ \mu\text{H}$) and $C = \mathbf{470\text{ nF}}$.

## LTspice Netlist (`class_d_amp.cir`)

```spice
* Class-D Half-Bridge Audio Amplifier (1 kHz Audio, 100 kHz PWM, 8 Ohm)
Vaudio aud  0 SIN(0 0.8 1k)
Vtri   tri  0 PULSE(-1 1 0 4.99u 4.99u 0.01u 10u)

* Behavioral PWM Half-Bridge Output (+/-12 V rails)
Bpwm   sw   0 V=if(V(aud)>V(tri), 12, -12)

* 2nd-Order Butterworth LC Demodulation Filter (fc = 30 kHz, RL = 8 Ohm)
L1     sw   out 60u Rser=0.1
C1     out  0   470n
Rload  out  0   8

.tran 0 3m 1m 0.05u
.backanno
.end
```

## Python Simulation (PWM Modulation + LC Demodulation)

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy import signal

fs = 4_000_000          # 4 MHz simulation sample rate
t = np.arange(0, 2e-3, 1 / fs)
f_aud, f_sw = 1000.0, 100_000.0
Vcc, RL, fc = 12.0, 8.0, 30_000.0

# Audio input & 100 kHz triangle carrier
v_aud = 0.8 * np.sin(2 * np.pi * f_aud * t)
v_tri = signal.sawtooth(2 * np.pi * f_sw * t, width=0.5)
v_sw = np.where(v_aud > v_tri, Vcc, -Vcc)

# 2nd-order Butterworth LC filter (fc = 30 kHz)
L = np.sqrt(2) * RL / (2 * np.pi * fc)
C = 1 / (2 * np.pi * fc * np.sqrt(2) * RL)
print(f"Butterworth LC Filter (fc={fc/1e3:.0f} kHz, RL={RL} Ohm): L={L*1e6:.1f} uH, C={C*1e9:.0f} nF")

b, a = signal.butter(2, fc / (fs / 2), btype="low")
v_out = signal.lfilter(b, a, v_sw)

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 6), sharex=True)
ax1.plot(t * 1e3, v_sw, lw=0.4, alpha=0.6, label="PWM Switch Node Vsw (+/-12 V)")
ax1.plot(t * 1e3, v_out, lw=2.0, color="tab:red", label="Demodulated Output Vout")
ax1.set_title("Class-D Amplifier: 100 kHz PWM & Demodulated 1 kHz Audio")
ax1.set_ylabel("Voltage (V)"); ax1.grid(True); ax1.legend()

zoom = (t >= 0.4e-3) & (t <= 0.55e-3)
ax2.plot(t[zoom] * 1e3, v_sw[zoom], label="PWM Pulses")
ax2.plot(t[zoom] * 1e3, v_out[zoom], color="tab:red", lw=2, label="Filtered Audio")
ax2.set_title("Zoomed View (150 us Window)")
ax2.set_xlabel("Time (ms)"); ax2.set_ylabel("Voltage (V)"); ax2.grid(True); ax2.legend()
plt.tight_layout(); plt.show()
```

## Practical Industry Applications

- **Modern Automotive IVI & External Amplifiers (AAOS / Arkamys / Bose / Harman):** Standard architecture in modern cockpit and EV audio systems (e.g., TI TAS6424-Q1, ST FDA901) because >90% efficiency eliminates bulky heatsinks and saves EV battery power.
- **Smartphones, Smart Speakers & Portable Bluetooth Audio:** Filterless BTL Class-D stages (e.g., MAX98357A) rely on the speaker voice-coil inductance to save PCB area.
- **High-Power Subwoofers & PA Systems:** Delivers hundreds of watts into $2\text{--}4\ \Omega$ loads with compact thermal footprints.

## Practice Problems (ADI / TI Class-D Design & Interview)

1. **Butterworth LC Filter Sizing (Analog Devices):** Design a 2nd-order Butterworth LC demodulation filter for a single-ended Class-D amplifier driving an $8\ \Omega$ speaker with $f_c = 30\text{ kHz}$.  
   *Answer:* $L = \frac{\sqrt{2}\times 8}{2\pi \times 30\times 10^3} = \mathbf{60.0\ \mu\text{H}}$; $C = \frac{1}{2\pi \times 30\times 10^3 \times \sqrt{2}\times 8} = \mathbf{469.6\text{ nF}}$.
2. **Carrier Attenuation:** If the filter in Problem 1 ($f_c = 30\text{ kHz}$) demodulates a $300\text{ kHz}$ PWM carrier, how much attenuation (in dB) does the 2nd-order LC filter provide at the carrier frequency?  
   *Answer:* $f_{sw}/f_c = 10$ (1 decade above $f_c$). At $-40\text{ dB/decade}$, attenuation is approximately **$-40\text{ dB}$** ($100\times$ voltage reduction).
3. **Inductor Saturation Current (ADI MAX4295 Note):** A Class-D amplifier delivers $1.2\text{ W}$ RMS into an $8\ \Omega$ speaker. Calculate the minimum peak audio current the output inductor must handle without saturating (ignoring ripple).  
   *Answer:* $I_{\text{rms}} = \sqrt{P/R_L} = \sqrt{1.2/8} = 0.387\text{ A}_{\text{rms}} \Rightarrow I_{\text{peak}} = \sqrt{2}\times 0.387 = \mathbf{0.548\text{ A}}$ (select inductor rated $\ge 0.72\text{ A}$).
4. **Dead-Time Distortion:** What happens if dead time in a Class-D half-bridge is too short vs. too long?  
   *Answer:* Too short causes **shoot-through** current spikes between $V_{CC}$ and GND (high heat/destruction); too long causes pulse-width error around zero current, raising **THD** at low audio levels.
5. **Single-Ended vs. BTL Power:** On a single $12\text{ V}$ automotive rail driving a $4\ \Omega$ speaker, compare maximum theoretical RMS output power for a single-ended (half-bridge) vs. Bridge-Tied Load (full-bridge) Class-D stage.  
   *Answer:* Half-bridge peak swing $= 6\text{ V} \Rightarrow P = \frac{6^2}{2\times 4} = \mathbf{4.5\text{ W}}$. BTL peak swing $= 12\text{ V} \Rightarrow P = \frac{12^2}{2\times 4} = \mathbf{18\text{ W}}$ ($4\times$ higher power).