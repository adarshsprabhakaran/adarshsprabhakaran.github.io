---
title: "RC Low-Pass Filter & Transient Response"
description: "First-order RC low-pass filter (1.59 kHz): theory, LTspice netlist, Python transient & Bode simulation, real-world applications, and 5 GATE/VLSI problems."
weight: 1
showDate: false
showReadingTime: true
showTableOfContents: true
---

{{< katex >}}

**BetterSPICE Reference:** `Basics â†’ RC charge and discharge` & `Filters â†’ RC low-pass, 1.6 kHz` ([Run in BetterSPICE](https://bspicesim.com/try))

## Theory & Key Equations

A series resistor $R$ and shunt capacitor $C$ form a first-order low-pass network with time constant $\tau = RC$ and $-3\text{ dB}$ corner frequency:

$$f_c = \frac{1}{2\pi R C}, \qquad H(j\omega) = \frac{1}{1 + j\omega R C}, \qquad \angle H(j\omega) = -\tan^{-1}(\omega R C)$$

For a step input from $V_0$ to $V_f$, the capacitor voltage cannot jump instantaneously (energy continuity):

$$v_C(t) = V_f + (V_0 - V_f)\,e^{-t/\tau}, \qquad i_C(t) = \frac{V_f - V_0}{R}\,e^{-t/\tau}$$

At $t = \tau$, $v_C$ reaches **63.2%** of its final change; at $t = 5\tau$, it reaches **99.3%**. Above $f_c$, gain rolls off at **$-20\text{ dB/decade}$**.

## LTspice Netlist (`rc_lowpass.cir`)

Save as `rc_lowpass.cir` and open directly in LTspice (or import into BetterSPICE via `Ctrl+I`):

```spice
* First-Order RC Low-Pass Filter (fc = 1.59 kHz, tau = 100 us)
Vin in 0 PULSE(0 5 0 1n 1n 500u 1m) AC 1
R1  in out 1k
C1  out 0 100n

* Run transient (comment out .ac) OR AC sweep (comment out .tran)
.tran 0 2m 0 1u
* .ac dec 100 10 1Meg
.backanno
.end
```

## Python Simulation (Transient + Bode Plot)

```python
import numpy as np
import matplotlib.pyplot as plt

R = 1e3          # 1 kOhm
C = 100e-9       # 100 nF
tau = R * C      # 100 us
fc = 1 / (2 * np.pi * tau)
print(f"Time constant tau = {tau*1e6:.1f} us | Cutoff fc = {fc:.2f} Hz")

# 1. Step Response (0 V -> 5 V)
t = np.linspace(0, 6 * tau, 600)
vc = 5.0 * (1 - np.exp(-t / tau))

# 2. Frequency Response (Bode)
f = np.logspace(1, 6, 500)
H = 1 / (1 + 1j * 2 * np.pi * f * tau)
mag_db = 20 * np.log10(np.abs(H))
phase_deg = np.angle(H, deg=True)

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 6))
ax1.plot(t * 1e6, vc, label="Vc(t)")
ax1.axvline(tau * 1e6, color="r", linestyle="--", label=f"1 tau ({tau*1e6:.0f} us)")
ax1.set_title("RC Low-Pass Step Response (5 V Step)")
ax1.set_xlabel("Time (us)"); ax1.set_ylabel("Voltage (V)"); ax1.grid(True); ax1.legend()

ax2.semilogx(f, mag_db, label="|H(jf)| (dB)")
ax2.axvline(fc, color="r", linestyle="--", label=f"fc = {fc:.1f} Hz (-3 dB)")
ax2.set_title("Bode Magnitude Response")
ax2.set_xlabel("Frequency (Hz)"); ax2.set_ylabel("Magnitude (dB)"); ax2.grid(True, which="both"); ax2.legend()
plt.tight_layout(); plt.show()
```

## Practical Industry Applications

- **Automotive & Embedded ADC Anti-Aliasing:** Placed ahead of MCU ADC pins (e.g., battery voltage dividers and NTC thermistor inputs) to suppress high-frequency switching noise and prevent aliasing.
- **Switch Debouncing:** Paired with a Schmitt trigger on mechanical pushbuttons to filter 2â€“5 ms contact bounce before digital GPIO inputs.
- **PWM-to-Analog DAC:** Averages a fixed-frequency microcontroller PWM signal into a smooth DC control voltage for dimmers, fans, and bias references.
- **Audio & Power Rail Filtering:** Removes ultrasonic switching ripple on analog reference rails and sets low-frequency roll-off in passive tone networks.

## Practice Problems (GATE & Analog Interview)

1. **First-Order Charging Time (GATE Foundation):** An uncharged $10\ \mu\text{F}$ capacitor is connected through a $10\text{ k}\Omega$ resistor to a $12\text{ V}$ DC source at $t = 0$. Find $v_C(t)$ at $t = 0.1\text{ s}$ and the time required to reach $9\text{ V}$.  
   *Answer:* $\tau = 0.1\text{ s} \Rightarrow v_C(0.1) = 12(1 - e^{-1}) = \mathbf{7.58\text{ V}}$; $t = -\tau \ln(1 - 9/12) = 0.1 \ln 4 = \mathbf{0.1386\text{ s}}$.
2. **Square-Wave Integration Condition (Analog VLSI Interview):** A $1\text{ kHz}$ square wave drives an RC low-pass filter. What happens to the output waveform when $T \gg RC$ versus $T \ll RC$?  
   *Answer:* When $T \gg RC$ ($f \ll f_c$), the output tracks the square wave faithfully. When $T \ll RC$ ($f \gg f_c$), the filter operates in its $-20\text{ dB/dec}$ region and acts as an **integrator**, outputting an attenuated triangle wave.
3. **Thevenin Time Constant (GATE ECE Pattern):** A resistor $R_1 = 2\text{ k}\Omega$ connects a step source to node $X$; from node $X$ to ground is $R_3 = 2\text{ k}\Omega$ in parallel with a series branch of $R_2 = 1\text{ k}\Omega$ and $C = 1\ \mu\text{F}$. Find the charging time constant $\tau$.  
   *Answer:* Deactivating the voltage source gives $R_{th} = (R_1 \parallel R_3) + R_2 = 1\text{ k}\Omega + 1\text{ k}\Omega = 2\text{ k}\Omega$, so $\tau = R_{th} C = \mathbf{2\text{ ms}}$.
4. **Two-Tone Attenuation (BetterSPICE Demo):** An RC low-pass filter has $f_c = 1.6\text{ kHz}$. Calculate the gain magnitude in dB for a $200\text{ Hz}$ passband tone and a $20\text{ kHz}$ stopband tone.  
   *Answer:* At $200\text{ Hz}$: $-0.07\text{ dB}$ (passes nearly unchanged). At $20\text{ kHz}$: $-20\log_{10}\sqrt{1 + (20/1.6)^2} = \mathbf{-21.97\text{ dB}}$ (attenuated by $>12\times$).
5. **Capacitor Charge Sharing (Analog Interview):** A $10\ \mu\text{F}$ capacitor charged to $10\text{ V}$ is connected through a switch and a resistor $R$ to an uncharged $10\ \mu\text{F}$ capacitor. Find the final voltage and the total energy dissipated in $R$.  
   *Answer:* By charge conservation, $V_f = \frac{10\ \mu\text{F}\cdot 10\text{ V}}{20\ \mu\text{F}} = \mathbf{5\text{ V}}$. Initial energy $E_i = \frac{1}{2}CV^2 = 500\ \mu\text{J}$; final energy $E_f = 250\ \mu\text{J}$; energy lost in $R = \mathbf{250\ \mu\text{J}}$ (independent of $R$).