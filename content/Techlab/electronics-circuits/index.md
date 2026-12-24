---
title: "Electronics Circuits"
date: 2026-12-23
draft: false
summary: "Interactive circuit simulation workbench and study guide covering Fundamentals, Op-Amps, Power Electronics, Audio, and RF with live schematics, LTspice netlists, Python scripts, and GATE problems."
tags: ["Electronics", "Circuits", "LTspice", "TechLab"]
showTableOfContents: true
showZenMode: true
heroStyle: "background"
layoutBackgroundBlur: true
---

{{< katex >}}

Interactive circuit workbench and first-principles engineering reference. Every circuit below includes an embedded **live interactive schematic & oscilloscope**, a runnable **LTspice `.cir` netlist**, a **Python simulation script**, **practical industry applications**, and **5 curated GATE / interview problems**.

## Fundamentals & Passive Networks

### 1. Loaded Voltage Divider & Thévenin Equivalent

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=vdiv&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
V_{\text{th}} = V_{in}\frac{R_2}{R_1 + R_2}, \qquad R_{\text{th}} = R_1 \parallel R_2, \qquad V_{out} = V_{\text{th}}\frac{R_L}{R_{\text{th}} + R_L}
$$

### 2. RC Low-Pass Filter & Transient Response

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=rc&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory & Key Equations

A series resistor R and shunt capacitor C form a first-order low-pass network with time constant τ = RC and −3 dB corner frequency:

$$
\begin{aligned}
f_c = \frac{1}{2\pi R C} \\
H(j\omega) = \frac{1}{1 + j\omega R C} \\
\angle H(j\omega) = -\tan^{-1}(\omega R C)
\end{aligned}
$$

For a step input from V<sub>0</sub> to V<sub>f</sub>, the capacitor voltage cannot jump instantaneously (energy continuity):

$$
\begin{aligned}
v_C(t) = V_f + (V_0 - V_f)\,e^{-t/\tau} \\
i_C(t) = \frac{V_f - V_0}{R}\,e^{-t/\tau}
\end{aligned}
$$

At t = τ, v<sub>C</sub> reaches **63.2%** of its final change; at t = 5τ, it reaches **99.3%**. Above f<sub>c</sub>, gain rolls off at **−20 dB/decade**.

#### LTspice Netlist (`rc_lowpass.cir`)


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

#### Python Simulation (Transient + Bode Plot)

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

#### Practical Industry Applications

- **Automotive & Embedded ADC Anti-Aliasing:** Placed ahead of MCU ADC pins (e.g., battery voltage dividers and NTC thermistor inputs) to suppress high-frequency switching noise and prevent aliasing.
- **Switch Debouncing:** Paired with a Schmitt trigger on mechanical pushbuttons to filter 2–5 ms contact bounce before digital GPIO inputs.
- **PWM-to-Analog DAC:** Averages a fixed-frequency microcontroller PWM signal into a smooth DC control voltage for dimmers, fans, and bias references.
- **Audio & Power Rail Filtering:** Removes ultrasonic switching ripple on analog reference rails and sets low-frequency roll-off in passive tone networks.

#### Practice Problems (GATE & Analog Interview)

1. **First-Order Charging Time (GATE Foundation):** An uncharged 10 µF capacitor is connected through a 10 kΩ resistor to a 12 V DC source at t = 0. Find v<sub>C</sub>(t) at t = 0.1 s and the time required to reach 9 V.  
   *Answer:* τ = 0.1 s ⇒ v<sub>C</sub>(0.1) = 12(1 - e<sup>-1</sup>) = <strong>7.58 V</strong>; t = -τ ln(1 - 9/12) = 0.1 ln 4 = <strong>0.1386 s</strong>.
2. **Square-Wave Integration Condition (Analog VLSI Interview):** A 1 kHz square wave drives an RC low-pass filter. What happens to the output waveform when T \gg RC versus T \ll RC?  
   *Answer:* When T \gg RC (f \ll f<sub>c</sub>), the output tracks the square wave faithfully. When T \ll RC (f \gg f<sub>c</sub>), the filter operates in its −20 dB/dec region and acts as an **integrator**, outputting an attenuated triangle wave.
3. **Thevenin Time Constant (GATE ECE Pattern):** A resistor R<sub>1</sub> = 2 kΩ connects a step source to node X; from node X to ground is R<sub>3</sub> = 2 kΩ in parallel with a series branch of R<sub>2</sub> = 1 kΩ and C = 1 µF. Find the charging time constant τ.  
   *Answer:* Deactivating the voltage source gives R<sub>th</sub> = (R<sub>1</sub> ∥ R<sub>3</sub>) + R<sub>2</sub> = 1 kΩ + 1 kΩ = 2 kΩ, so τ = R<sub>th</sub> C = <strong>2 ms</strong>.
   *Answer:* At 200 Hz: −0.07 dB (passes nearly unchanged). At 20 kHz: −20log<sub>10</sub>√(1 + (20/1.6)<sup>2</sup>) = <strong>-21.97 dB</strong> (attenuated by >12×).
5. **Capacitor Charge Sharing (Analog Interview):** A 10 µF capacitor charged to 10 V is connected through a switch and a resistor R to an uncharged 10 µF capacitor. Find the final voltage and the total energy dissipated in R.  
   *Answer:* By charge conservation, V<sub>f</sub> = (10 µF· 10 V)/(20 µF) = <strong>5 V</strong>. Initial energy E<sub>i</sub> = (1)/(2)CV<sup>2</sup> = 500 µJ; final energy E<sub>f</sub> = 250 µJ; energy lost in R = <strong>250 µJ</strong> (independent of R).

---

### 3. RC High-Pass Filter

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=rchp&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
f_c = \frac{1}{2\pi R C}, \qquad H(j\omega) = \frac{j\omega R C}{1 + j\omega R C}
$$

### 4. Series RLC Band-Pass Filter

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=rlc&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
f_0 = \frac{1}{2\pi\sqrt{L C}}, \qquad Q = \frac{1}{R}\sqrt{\frac{L}{C}}, \qquad \text{BW} = \frac{f_0}{Q}
$$

### 5. Full-Wave Bridge Rectifier

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=bridge&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
V_{\text{DC,pk}} \approx V_p - 2 V_D, \qquad \Delta V_{\text{ripple}} \approx \frac{V_{\text{DC,pk}}}{2 f_{\text{line}} R_L C}
$$

### 6. Half-Wave Diode Rectifier

Single-diode half-wave rectifier with adjustable AC peak, load resistance, and smoothing capacitor showing real-time conduction glow and ripple.

<iframe src="/electronics-circuits-lab/?circuit=halfwave&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 7. Positive Diode Clamper (DC Restorer)

Series-capacitor, shunt-diode DC restorer shifting an AC waveform upward so its negative peak clamps near −0.7 V.

<iframe src="/electronics-circuits-lab/?circuit=clamper&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 8. Series RLC Band-Stop (Notch) Filter

Shunt series-LC notch filter attenuating a narrow target frequency f₀ while passing low and high frequencies cleanly.

<iframe src="/electronics-circuits-lab/?circuit=bandreject&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 9. Wheatstone Bridge Sensor Network

Precision four-resistor bridge converting tiny resistance changes into a differential sensor voltage Vdiff.

<iframe src="/electronics-circuits-lab/?circuit=wheatstone&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 10. RL Low-Pass Filter

First-order inductive low-pass filter with cutoff fc = R/(2πL) and −20 dB/dec roll-off.

<iframe src="/electronics-circuits-lab/?circuit=rl_lp&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 11. RL High-Pass Filter

First-order inductive high-pass filter shunting DC and low frequencies to ground.

<iframe src="/electronics-circuits-lab/?circuit=rl_hp&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 12. Diode Peak Clipper

Shunt biased diode clips positive excursions at V_bias + 0.7 V while passing negative half-cycles unchanged.

<iframe src="/electronics-circuits-lab/?circuit=diode_clip&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Diode Peak Clipper"></iframe>

### 13. Diode-OR Power Mux

Dual-diode OR steering automatically selects the higher rail between primary and backup supplies.

<iframe src="/electronics-circuits-lab/?circuit=diode_or&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Diode-OR Power Mux"></iframe>

### 14. LED Current-Limiting Driver

Series resistor sets safe forward current I_f = (V_s − V_f)/R and illuminates the active LED.

<iframe src="/electronics-circuits-lab/?circuit=led_driver&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="LED Current-Limiting Driver"></iframe>

### 15. TVS Transient Surge Clamp

Avalanche clamp shunts high-energy voltage transients to protect downstream loads.

<iframe src="/electronics-circuits-lab/?circuit=tvs_clamp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="TVS Transient Surge Clamp"></iframe>

### 16. Switch Debounce RC Filter

First-order RC smoothing suppresses millisecond mechanical contact bounce.

<iframe src="/electronics-circuits-lab/?circuit=rc_debounce&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Switch Debounce RC Filter"></iframe>

### 17. NTC Thermistor Divider

Exponential Steinhart-Hart resistance curve converts temperature into a monotonic ADC voltage.

<iframe src="/electronics-circuits-lab/?circuit=ntc_divider&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="NTC Thermistor Divider"></iframe>

### 18. LDR Ambient Light Sensor

Photoresistive voltage divider translates ambient lux into a proportional analog signal.

<iframe src="/electronics-circuits-lab/?circuit=ldr_bridge&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="LDR Ambient Light Sensor"></iframe>

### 19. Pt100 RTD Linearization Bridge

Precision Wheatstone bridge with gain amplifies subtle +0.385 Ω/°C Pt100 shifts.

<iframe src="/electronics-circuits-lab/?circuit=pt100_rtd&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Pt100 RTD Linearization Bridge"></iframe>


### 20. Thevenin Equivalent Network

Reduces any linear two-terminal network into V_th in series with R_th.

<iframe src="/electronics-circuits-lab/?circuit=thevenin_eq&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Thevenin Equivalent Network"></iframe>

### 21. Norton Current Equivalent

Current source I_N in parallel with R_N driving variable load R_L.

<iframe src="/electronics-circuits-lab/?circuit=norton_eq&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Norton Current Equivalent"></iframe>

### 22. Maximum Power Transfer

Shows peak load power occurs strictly when R_L equals source R_S.

<iframe src="/electronics-circuits-lab/?circuit=max_power&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Maximum Power Transfer"></iframe>

### 23. Series RLC Step Response

Underdamped, critically damped, and overdamped transient ringing.

<iframe src="/electronics-circuits-lab/?circuit=series_rlc_step&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Series RLC Step Response"></iframe>

### 24. Parallel RLC Tank Impedance

Resonant peak impedance Z_max = R_p at f₀ = 1/(2π√LC).

<iframe src="/electronics-circuits-lab/?circuit=parallel_rlc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Parallel RLC Tank Impedance"></iframe>

### 25. T-Pad Passive Attenuator

Balanced resistive T-network matching Z₀ with flat broadband attenuation.

<iframe src="/electronics-circuits-lab/?circuit=t_atten&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="T-Pad Passive Attenuator"></iframe>

### 26. Pi-Pad Passive Attenuator

Shunt-series-shunt resistive pad providing exact dB loss and impedance match.

<iframe src="/electronics-circuits-lab/?circuit=pi_atten&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Pi-Pad Passive Attenuator"></iframe>

### 27. Ferrite Bead EMI Filter

High-frequency inductive impedance suppresses switching spikes above 10 MHz.

<iframe src="/electronics-circuits-lab/?circuit=ferrite_emi&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Ferrite Bead EMI Filter"></iframe>

### 28. Differential-Mode LC Choke

Series L and X-cap suppress line-to-line conducted EMI noise.

<iframe src="/electronics-circuits-lab/?circuit=dm_choke&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Differential-Mode LC Choke"></iframe>

### 29. Common-Mode Choke Filter

Coupled winding presents high impedance to common-mode EMI currents.

<iframe src="/electronics-circuits-lab/?circuit=cm_choke&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Common-Mode Choke Filter"></iframe>

### 30. Supercapacitor Backup Hold-Up

Models linear voltage droop V(t) = V₀ − I·t/C during brief power loss.

<iframe src="/electronics-circuits-lab/?circuit=supercap_hold&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Supercapacitor Backup Hold-Up"></iframe>

### 31. Passive RC Pulse Integrator

Converts square-wave edges into smoothed exponential ramp segments.

<iframe src="/electronics-circuits-lab/?circuit=rc_step_int&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Passive RC Pulse Integrator"></iframe>

### 32. Passive RC Edge Differentiator

Produces sharp positive/negative trigger spikes at input transitions.

<iframe src="/electronics-circuits-lab/?circuit=rc_pulse_diff&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Passive RC Edge Differentiator"></iframe>

### 33. Type-K Thermocouple Front-End

Cold-junction compensated millivolt signal (≈41 µV/°C) with gain.

<iframe src="/electronics-circuits-lab/?circuit=thermocouple_k&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Type-K Thermocouple Front-End"></iframe>

### 34. Strain-Gauge Quarter Bridge

Translates microstrain ΔR/R into differential bridge millivolts.

<iframe src="/electronics-circuits-lab/?circuit=strain_gauge&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Strain-Gauge Quarter Bridge"></iframe>

### 35. Hall-Effect Current Sensor

Linear bidirectional output centered at V_CC/2 proportional to I_load.

<iframe src="/electronics-circuits-lab/?circuit=hall_current&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Hall-Effect Current Sensor"></iframe>

### 36. Piezo Vibration Sensor Clamp

High-Z piezoelectric spike clamped safely before microcontroller ADC.

<iframe src="/electronics-circuits-lab/?circuit=piezo_tap&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Piezo Vibration Sensor Clamp"></iframe>

### 37. Photodiode Input Network

Reverse-biased photodiode generating current linear with incident optical power.

<iframe src="/electronics-circuits-lab/?circuit=photodiode_tia&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Photodiode Input Network"></iframe>


### 38. Maxwell Inductance Bridge

Measures unknown inductance L_x against a calibrated standard capacitor.

<iframe src="/electronics-circuits-lab/?circuit=maxwell_bridge&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Maxwell Inductance Bridge"></iframe>

### 39. Hay High-Q Inductance Bridge

Series RC balancing bridge tailored for high-Q inductors (Q > 10).

<iframe src="/electronics-circuits-lab/?circuit=hay_bridge&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Hay High-Q Inductance Bridge"></iframe>

### 40. Schering Capacitance & Tan-δ Bridge

Measures high-voltage dielectric capacitance and dissipation factor tan(δ).

<iframe src="/electronics-circuits-lab/?circuit=schering_bridge&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Schering Capacitance & Tan-δ Bridge"></iframe>

### 41. Wien Frequency-Null Bridge

Balances at exact null frequency f₀ = 1/(2πRC) for precision frequency sensing.

<iframe src="/electronics-circuits-lab/?circuit=wien_bridge_meas&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Wien Frequency-Null Bridge"></iframe>

### 42. Kelvin Double Low-Ω Bridge

Eliminates lead and contact resistance errors when measuring milliohm shunts.

<iframe src="/electronics-circuits-lab/?circuit=kelvin_bridge&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Kelvin Double Low-Ω Bridge"></iframe>

### 43. Anderson Precision L-Bridge

Modified Maxwell bridge measuring wide-range inductance with fixed capacitors.

<iframe src="/electronics-circuits-lab/?circuit=anderson_bridge&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Anderson Precision L-Bridge"></iframe>

### 44. Owen Incremental Inductance Bridge

Separates inductance and core resistance independently of excitation frequency.

<iframe src="/electronics-circuits-lab/?circuit=owen_bridge&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Owen Incremental Inductance Bridge"></iframe>

### 45. 2nd-Order Butterworth Passive LPF

Maximally flat −40 dB/dec passive LC low-pass prototype.

<iframe src="/electronics-circuits-lab/?circuit=butter2_lp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="2nd-Order Butterworth Passive LPF"></iframe>

### 46. 3rd-Order Butterworth Passive LPF

Steep −60 dB/dec flat passband LC T-ladder low-pass filter.

<iframe src="/electronics-circuits-lab/?circuit=butter3_lp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="3rd-Order Butterworth Passive LPF"></iframe>

### 47. 3rd-Order Chebyshev 0.5 dB LPF

Sharper transition skirt trading controlled 0.5 dB passband ripple.

<iframe src="/electronics-circuits-lab/?circuit=cheby3_lp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="3rd-Order Chebyshev 0.5 dB LPF"></iframe>

### 48. 3rd-Order Bessel Linear-Phase LPF

Preserves square-wave pulse shape with maximally flat group delay.

<iframe src="/electronics-circuits-lab/?circuit=bessel3_lp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="3rd-Order Bessel Linear-Phase LPF"></iframe>

### 49. 2nd-Order Butterworth Passive HPF

Flat −40 dB/dec high-pass LC network blocking low-frequency drift.

<iframe src="/electronics-circuits-lab/?circuit=butter2_hp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="2nd-Order Butterworth Passive HPF"></iframe>

### 50. 3rd-Order Chebyshev Passive HPF

Steep high-pass cutoff for aggressive low-frequency rejection.

<iframe src="/electronics-circuits-lab/?circuit=cheby3_hp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="3rd-Order Chebyshev Passive HPF"></iframe>

### 51. L-Pad Impedance-Matching Attenuator

Two-resistor pad matching unequal source and load impedances.

<iframe src="/electronics-circuits-lab/?circuit=l_pad_atten&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="L-Pad Impedance-Matching Attenuator"></iframe>

### 52. Balanced H-Pad Attenuator

Symmetric 5-resistor differential attenuator for balanced audio/RF lines.

<iframe src="/electronics-circuits-lab/?circuit=h_pad_atten&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Balanced H-Pad Attenuator"></iframe>

### 53. Balanced O-Pad Attenuator

Differential Pi-equivalent resistive pad maintaining symmetric line balance.

<iframe src="/electronics-circuits-lab/?circuit=o_pad_atten&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Balanced O-Pad Attenuator"></iframe>

### 54. Bridged-T Constant-Z Attenuator

Two-variable-resistor pad keeping constant port impedance across loss steps.

<iframe src="/electronics-circuits-lab/?circuit=bridged_t_pad&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Bridged-T Constant-Z Attenuator"></iframe>

### 55. Passive RC Phase-Lag Compensator

Boosts low-frequency loop gain while limiting high-frequency gain.

<iframe src="/electronics-circuits-lab/?circuit=rc_lag_net&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Passive RC Phase-Lag Compensator"></iframe>

### 56. Passive RC Phase-Lead Compensator

Adds positive phase margin near unity-gain crossover in control loops.

<iframe src="/electronics-circuits-lab/?circuit=rc_lead_net&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Passive RC Phase-Lead Compensator"></iframe>

### 57. Passive RC Lead-Lag Network

Combines low-frequency accuracy and crossover phase boost in one passive stage.

<iframe src="/electronics-circuits-lab/?circuit=rc_lead_lag&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Passive RC Lead-Lag Network"></iframe>

### 58. Zobel Speaker Impedance Equalizer

Series RC shunt cancels voice-coil inductance rise at high audio frequencies.

<iframe src="/electronics-circuits-lab/?circuit=zobel_rc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Zobel Speaker Impedance Equalizer"></iframe>

### 59. Boucherot Stability Output Cell

Ensures amplifier output stability into capacitive speaker cables.

<iframe src="/electronics-circuits-lab/?circuit=rc_boucherot&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Boucherot Stability Output Cell"></iframe>

### 60. Steering-Diode ESD Rail Clamp

Dual Schottky steering diodes divert ±8 kV ESD strikes to supply rails.

<iframe src="/electronics-circuits-lab/?circuit=esd_clamp_array&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Steering-Diode ESD Rail Clamp"></iframe>

### 61. Gas Discharge Tube Surge Arrester

Crowbar spark-gap shunts kA lightning surges on telecom/antenna lines.

<iframe src="/electronics-circuits-lab/?circuit=gdt_arrester&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Gas Discharge Tube Surge Arrester"></iframe>

### 62. 3-Element Pi-Section EMI Filter

High-order capacitive-inductive filter delivering >60 dB/dec noise rejection.

<iframe src="/electronics-circuits-lab/?circuit=rc_pi_emi&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="3-Element Pi-Section EMI Filter"></iframe>

### 63. 3-Element T-Section EMI Filter

Inductor-input filter suited for low-impedance switching sources.

<iframe src="/electronics-circuits-lab/?circuit=t_emi_filter&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="3-Element T-Section EMI Filter"></iframe>

### 64. Full-Bridge Strain Load Cell

Four active gauges deliver 4× sensitivity and inherent thermal cancellation.

<iframe src="/electronics-circuits-lab/?circuit=load_cell_full&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Full-Bridge Strain Load Cell"></iframe>

### 65. Capacitive Liquid-Level Bridge

Dielectric shift varies probe capacitance linearly with fluid height.

<iframe src="/electronics-circuits-lab/?circuit=cap_level_sens&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Capacitive Liquid-Level Bridge"></iframe>

### 66. AMR Magnetic Angle Bridge

Anisotropic magnetoresistive bridge outputs sin(2θ) for rotary sensing.

<iframe src="/electronics-circuits-lab/?circuit=amr_bridge&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="AMR Magnetic Angle Bridge"></iframe>

### 67. Pt1000 High-Z RTD Divider

Ten-times higher resistance lowers self-heating in battery-powered loggers.

<iframe src="/electronics-circuits-lab/?circuit=pt1000_div&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Pt1000 High-Z RTD Divider"></iframe>

### 68. PIR Pyroelectric Sensor Bias

High-impedance source follower biases ultra-low-frequency motion pulses.

<iframe src="/electronics-circuits-lab/?circuit=pir_front&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="PIR Pyroelectric Sensor Bias"></iframe>

### 69. Current Transformer + Burden R

Converts AC mains primary current into isolated proportional burden voltage.

<iframe src="/electronics-circuits-lab/?circuit=ct_burden&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Current Transformer + Burden R"></iframe>

### 70. Rogowski Coil + Passive Integrator

Air-core di/dt coil with RC integrator measures kA AC pulses without saturation.

<iframe src="/electronics-circuits-lab/?circuit=rogowski_int&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Rogowski Coil + Passive Integrator"></iframe>

### 71. LVDT Displacement Sensor Stage

Differential secondary outputs linearize core displacement from −10 to +10 mm.

<iframe src="/electronics-circuits-lab/?circuit=lvdt_demod&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="LVDT Displacement Sensor Stage"></iframe>


## Analog & Active Circuits

### 72. Inverting Op-Amp Amplifier (Gain −10)

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=opamp&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory & Key Equations

With negative feedback and the non-inverting terminal grounded, the inverting node sits at **virtual ground** (v_- ≈ 0 V). Since negligible current enters the op-amp input:

$$
\begin{aligned}
A_v = \frac{V_{out}}{V_{in}} = -\frac{R_f}{R_{in}} \\
Z_{in} \approx R_{in}
\end{aligned}
$$

For a real op-amp with finite Gain-Bandwidth Product (GBW), the closed-loop −3 dB bandwidth depends on the **noise gain** (1 + R<sub>f</sub>/R<sub>in</sub>), not |A<sub>v</sub>|:

$$f_{-3\text{dB}} = \frac{\text{GBW}}{1 + \frac{R_f}{R_{in}}}$$

#### LTspice Netlist (`inverting_opamp.cir`)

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

#### Python Simulation (Finite GBW & Rail Clipping)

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

#### Practical Industry Applications

- **Audio Summing Mixers:** Multiple input channels meet at the virtual ground without loading each other, enabling clean multi-channel automotive and studio audio mixing.
- **Photodiode Transimpedance Amplifiers (TIA):** Removing R<sub>in</sub> turns the stage into a current-to-voltage converter for optical sensors and LiDAR receivers.
- **Sensor Scaling & Attenuation:** Unlike non-inverting amplifiers (|A<sub>v</sub>| ≥ 1), inverting topologies support gains less than 1 to scale high-voltage sensors down to ADC input ranges.
- **Active Integrators & Filters:** Replacing R<sub>f</sub> with a capacitor or parallel R<sub>f</sub> ∥ C<sub>f</sub> forms precision integrators and single-pole active low-pass filters.

#### Practice Problems (GATE & Analog Interview)

1. **Basic Gain & Output (GATE Practice):** An ideal inverting op-amp has R<sub>in</sub> = 10 kΩ, R<sub>f</sub> = 100 kΩ, and V<sub>in</sub> = 0.2 V. Find V<sub>out</sub> and the input current I<sub>in</sub>.  
   *Answer:* A<sub>v</sub> = −10 ⇒ V<sub>out</sub> = <strong>-2 V</strong>; I<sub>in</sub> = 0.2 V/10 kΩ = <strong>20 µA</strong>.
2. **Closed-Loop Bandwidth vs. Noise Gain (TI Analog Interview):** An op-amp with GBW = 11 MHz is configured as an inverting amplifier with R<sub>in</sub> = 1 kΩ and R<sub>f</sub> = 10 kΩ. What is its −3 dB bandwidth?  
   *Answer:* Noise gain is 1 + R<sub>f</sub>/R<sub>in</sub> = 11, so f<sub>-3dB</sub> = 11 MHz/11 = <strong>1 MHz</strong> (not 1.1 MHz).
3. **Finite Open-Loop Gain Error (GATE ECE Pattern):** If the op-amp in Problem 1 has a finite DC open-loop gain A<sub>OL</sub> = 1000, calculate the actual closed-loop gain.  
   *Answer:* A<sub>CL</sub> = (−R<sub>f</sub>/R<sub>in</sub>) / [1 + (1 + R<sub>f</sub>/R<sub>in</sub>)/A<sub>OL</sub>] = (−10) / (1 + 11/1000) = <strong>−9.891</strong> (1.09% gain error).
4. **Input Bias Current Offset Cancellation:** An inverting amplifier uses R<sub>in</sub> = 10 kΩ and R<sub>f</sub> = 90 kΩ. What compensation resistor R<sub>c</sub> should be placed between the non-inverting pin and ground to minimize bias-current offset?  
   *Answer:* R<sub>c</sub> = R<sub>in</sub> ∥ R<sub>f</sub> = (10k× 90k)/(100k) = <strong>9 kΩ</strong>.
5. **Slew-Rate Limiting:** An op-amp with slew rate SR = 0.5 V/µs outputs a 5 V<sub>peak</sub> sine wave. What is the maximum distortion-free full-power bandwidth f<sub>max</sub>?  
   *Answer:* f<sub>max</sub> = (SR)/(2π V<sub>peak)</sub> = (0.5× 10<sup>6</sup>)/(2π × 5) = <strong>15.92 kHz</strong>.

---

### 73. Non-Inverting Op-Amp Amplifier

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=noninv&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
A_v = 1 + \frac{R_f}{R_1}, \qquad f_{-3\text{dB}} = \frac{\text{GBW}}{A_v}
$$

### 74. Op-Amp Integrator

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=integrator&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
V_{\text{out}}(t) = -\frac{1}{R C}\int_0^t V_{\text{in}}(\tau)\,d\tau
$$

### 75. Sallen-Key 2nd-Order Low-Pass Filter

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=sallenkey&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

The **Sallen-Key** unity-gain topology implements a 2nd-order active low-pass filter with a single op-amp buffer and a **−40 dB/decade** roll-off above f<sub>0</sub>. With equal resistors R<sub>1</sub> = R<sub>2</sub> = R:

$$
\begin{aligned}
f_0 &= \frac{1}{2\pi R\sqrt{C_1 C_2}} \\
Q &= \frac{1}{2}\sqrt{\frac{C_1}{C_2}}
\end{aligned}
$$

Setting C<sub>1</sub> = 2 C<sub>2</sub> gives Q = 0.707 (**Butterworth** maximally flat magnitude response).

#### LTspice Netlist (`.cir`)

```spice
* Sallen-Key 2nd-Order Butterworth Low-Pass Filter
V1 in 0 AC 1
R1 in n1 10k
R2 n1 n2 10k
C1 n1 out 22n
C2 n2 0 11n
X1 n2 out out opamp
.ac dec 100 100 100k
.end
```

#### Practice Problem

1. For R = 10 kΩ, C<sub>1</sub> = 22 nF, C<sub>2</sub> = 11 nF, find f<sub>0</sub> and Q.
   *Answer:* f<sub>0</sub> = 1 / (2π × 10<sup>4</sup> × √(22×11)×10<sup>−9</sup>) ≈ **1.02 kHz**, Q = 0.5√2 ≈ **0.707** (Butterworth).

### 76. Common-Emitter BJT Amplifier (2N3904)

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=bjt&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory & Key Equations

Using Thévenin's equivalent for the base voltage divider (R<sub>1</sub>, R<sub>2</sub>):

$$
\begin{aligned}
V_{TH} = V_{CC}\frac{R_2}{R_1 + R_2} \\
R_{TH} = R_1 \parallel R_2 \\
I_B = \frac{V_{TH} - V_{BE}}{R_{TH} + (\beta + 1)R_E}
\end{aligned}
$$

With I<sub>C</sub> = β I<sub>B</sub> and V<sub>CE</sub> = V<sub>CC</sub> - I<sub>C</sub> R<sub>C</sub> - I<sub>E</sub> R<sub>E</sub>, the small-signal midband voltage gain (with AC load R<sub>L</sub> and thermal resistance r<sub>e</sub> = V<sub>T</sub> / I<sub>E</sub> ≈ 26 mV/I<sub>E</sub>) is:

$$
\begin{aligned}
A_v \approx -\frac{R_C \parallel R_L}{R_E + r_e} \\
(\text{unbypassed } R_E) \\
A_v \approx -\frac{R_C \parallel R_L}{r_e} \\
(\text{bypassed } R_E)
\end{aligned}
$$

#### LTspice Netlist (`ce_bjt_amp.cir`)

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

#### Python Simulation (Q-Point, Load Line & Midband Gain)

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

#### Practical Industry Applications

- **Discrete Audio & Microphone Preamplifiers:** Low-noise voltage gain stages ahead of tone controls and power amplifiers.
- **RF & IF Tuned Amplifiers:** Replacing R<sub>C</sub> with an LC tank (e.g., 10.7 MHz FM IF stage) creates narrowband high-gain RF stages.
- **Sensor & Actuator Front Ends:** Amplifies millivolt transducer outputs or converts logic-level signals into higher-voltage drive swings.

#### Practice Problems (Analog Design & GATE)

1. **Q-Point Calculation:** For V<sub>CC</sub> = 9 V, R<sub>1</sub> = 47 kΩ, R<sub>2</sub> = 10 kΩ, R<sub>C</sub> = 3.3 kΩ, R<sub>E</sub> = 1 kΩ, β = 100, V<sub>BE</sub> = 0.7 V, compute I<sub>C</sub> and V<sub>CE</sub>.  
   *Answer:* V<sub>TH</sub> = 1.58 V, R<sub>TH</sub> = 8.25 kΩ ⇒ I<sub>B</sub> = 8.05 µA, I<sub>C</sub> = <strong>0.805 mA</strong>, V<sub>CE</sub> = <strong>5.53 V</strong> (forward-active).
2. **Effect of Emitter Bypass Capacitor:** In Problem 1 with R<sub>L</sub> = 10 kΩ, compare the midband voltage gain A<sub>v</sub> without and with a large bypass capacitor across R<sub>E</sub>.  
   *Answer:* r<sub>e</sub> = 32 Ω, R<sub>C</sub> ∥ R<sub>L</sub> = 2.48 kΩ. Unbypassed: A<sub>v</sub> = −2480/(1000+32) = <strong>-2.40 V/V</strong>. Bypassed: A<sub>v</sub> = −2480/32 = <strong>-77.5 V/V</strong> (higher gain, lower linearity/input impedance).
3. **Bias Stability Rule:** Why is R<sub>TH</sub> \ll (β + 1)R<sub>E</sub> required in voltage-divider biasing?  
   *Answer:* It makes I<sub>C</sub> ≈ (V<sub>TH</sub> - V<sub>BE</sub>)/R<sub>E</sub>, rendering the Q-point nearly independent of device-to-device β variation and temperature drift.
4. **DC Load-Line Limits:** For Problem 1, find the cutoff voltage V<sub>CE,cutoff</sub> and ideal saturation current I<sub>C,sat</sub>.  
   *Answer:* V<sub>CE,cutoff</sub> = V<sub>CC</sub> = <strong>9 V</strong>; I<sub>C,sat</sub> ≈ V<sub>CC</sub>/(R<sub>C</sub> + R<sub>E</sub>) = 9/4.3k = <strong>2.09 mA</strong>.
5. **Low-Frequency Input Corner:** If C<sub>in</sub> = 1 µF feeds the base with R<sub>in,total</sub> = R<sub>s</sub> + (R<sub>TH</sub> ∥ (β+1)(R<sub>E</sub>+r<sub>e</sub>)) ≈ 12.3 kΩ, calculate the lower −3 dB cutoff frequency f<sub>L</sub>.  
   *Answer:* f<sub>L</sub> = 1 / (2π R<sub>in,total</sub> C<sub>in</sub>) = 1 / (2π × 12.3 × 10<sup>3</sup> × 10<sup>−6</sup>) ≈ <strong>12.9 Hz</strong>.

---

### 77. BJT Current Mirror

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=curmirror&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
I_{\text{REF}} = \frac{V_{CC} - V_{BE}}{R_{\text{REF}}}, \qquad I_{\text{out}} = \frac{I_{\text{REF}}}{1 + 2/\beta}
$$

### 78. Cascode BJT Amplifier

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=cascode&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
A_v \approx -g_m R_C, \qquad C_{\text{in,Miller}} \approx 2 C_{bc}
$$

### 79. BJT Differential Pair (Long-Tailed Pair)

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=diffpair&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
I_{C1} - I_{C2} = I_{\text{TAIL}}\tanh\!\left(\frac{v_{id}}{2 V_T}\right), \qquad A_d = g_m R_C
$$

### 80. Inverting Schmitt Trigger (Hysteresis Comparator)

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=schmitt&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
\beta = \frac{R_1}{R_1 + R_2}, \qquad V_{TH\pm} = \pm \beta\,V_{\text{sat}}
$$

### 81. 3-Op-Amp Instrumentation Amplifier

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=ina&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
A_v = \left(1 + \frac{2 R_1}{R_G}\right)\frac{R_3}{R_2}
$$

### 82. Wien-Bridge Sine Oscillator

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=wienbridge&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

A **Wien-bridge oscillator** pairs a frequency-selective RC lead-lag network on the non-inverting input with a non-inverting op-amp amplifier on the inverting input. At resonance, the bridge has **0° phase shift** and attenuation β = 1/3:

$$
\begin{aligned}
f_0 &= \frac{1}{2\pi R C} \\
A_v &= 1 + \frac{R_f}{R_g} \ge 3
\end{aligned}
$$

#### LTspice Netlist (`.cir`)

```spice
* Wien-Bridge Audio Oscillator (~1.06 kHz)
R1 out n1 10k
C1 n1 vp 15n
R2 vp 0 10k
C2 vp 0 15n
Rf out vn 21k
Rg vn 0 10k
E1 out 0 vp vn 1e5
.tran 0 20m 0 10u
.end
```

#### Practice Problem

1. Why must the non-inverting gain exceed 3 slightly at start-up?
   *Answer:* Because the RC bridge attenuates the signal to 1/3 at f<sub>0</sub>; starting with A<sub>v</sub> ≈ 3.1 ensures |Aβ| > 1 so noise grows into a sustained sine wave before amplitude limiting settles |Aβ| = 1.

### 83. Inverting Summing Amplifier (Op-Amp Mixer)

Virtual-ground summing stage combining independent inputs through precision resistors with live dual-branch current animation.

<iframe src="/electronics-circuits-lab/?circuit=sumamp&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 84. Common-Collector Emitter Follower (BJT Buffer)

High-input-impedance, low-output-impedance voltage buffer tracking the AC input with unity voltage gain (Av ≈ 0.99×).

<iframe src="/electronics-circuits-lab/?circuit=commoncoll&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 85. Op-Amp Differentiator

Active RC differentiator converting a triangular wave into a clean bipolar square wave proportional to input slew rate.

<iframe src="/electronics-circuits-lab/?circuit=differentiator&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 86. Precision Diode Peak Detector

Active op-amp peak detector eliminating the 0.7 V diode drop inside the feedback loop to accurately hold peak amplitude.

<iframe src="/electronics-circuits-lab/?circuit=peakdet&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 87. Op-Amp Difference Amplifier

Matched four-resistor differential amplifier amplifying V₂ − V₁ while rejecting common-mode signals.

<iframe src="/electronics-circuits-lab/?circuit=diffamp&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 88. Common-Source MOSFET Amplifier

Enhancement-mode NMOS common-source stage with live drain current ID, output voltage VDS, and ID–VDS load-line intersection.

<iframe src="/electronics-circuits-lab/?circuit=mosfet_cs&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 89. Sallen-Key 2nd-Order High-Pass Filter

Active unity/adjustable-gain Sallen-Key high-pass filter delivering a +40 dB/dec stopband slope with live Q peaking control.

<iframe src="/electronics-circuits-lab/?circuit=sallenkey_hp&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 90. Multiple-Feedback (MFB) Active Band-Pass Filter

High-Q active band-pass stage with adjustable center frequency f₀, selectivity Q, and peak gain.

<iframe src="/electronics-circuits-lab/?circuit=mfb_bp&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 91. Unity-Gain Voltage Follower

High-Z op-amp buffer prevents source loading when driving low-impedance loads.

<iframe src="/electronics-circuits-lab/?circuit=vfollower&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Unity-Gain Voltage Follower"></iframe>

### 92. Op-Amp Voltage Comparator

Open-loop comparator flips cleanly between output rails when V_in crosses V_ref.

<iframe src="/electronics-circuits-lab/?circuit=comp_hyst&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Op-Amp Voltage Comparator"></iframe>

### 93. Precision Super-Diode Rectifier

Op-amp feedback eliminates the 0.7 V diode drop for accurate millivolt rectification.

<iframe src="/electronics-circuits-lab/?circuit=prec_rect&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Precision Super-Diode Rectifier"></iframe>

### 94. Op-Amp Logarithmic Amplifier

Exponential diode I-V feedback compresses wide input decades into linear mV/decade steps.

<iframe src="/electronics-circuits-lab/?circuit=log_amp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Op-Amp Logarithmic Amplifier"></iframe>

### 95. All-Pass Phase Shifter

Unity-gain bridge delivers flat magnitude with smooth 0° to −180° phase lag.

<iframe src="/electronics-circuits-lab/?circuit=allpass&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="All-Pass Phase Shifter"></iframe>

### 96. Active Simulated Inductor (Gyrator)

Op-amp impedance inversion synthesizes large inductance L_eq = R₁R₂C without magnetics.

<iframe src="/electronics-circuits-lab/?circuit=gyrator&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Active Simulated Inductor (Gyrator)"></iframe>

### 97. NPN Low-Side BJT Switch

Base resistor drives the NPN transistor from cutoff deep into low-V_CE(sat) conduction.

<iframe src="/electronics-circuits-lab/?circuit=bjt_switch&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="NPN Low-Side BJT Switch"></iframe>

### 98. PMOS High-Side Load Switch

Active-low P-channel MOSFET switches high-side power rails with minimal drop.

<iframe src="/electronics-circuits-lab/?circuit=mosfet_hs&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="PMOS High-Side Load Switch"></iframe>

### 99. Howland Current Source

Balanced positive/negative feedback pumps precision bipolar current independent of load.

<iframe src="/electronics-circuits-lab/?circuit=howland&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Howland Current Source"></iframe>


### 100. 4-Resistor Difference Amp

Subtracts V₂−V₁ with common-mode rejection set by resistor matching.

<iframe src="/electronics-circuits-lab/?circuit=diff_4r&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4-Resistor Difference Amp"></iframe>

### 101. Non-Inverting Summing Amp

Averages two inputs at the non-inverting node before scaling by gain.

<iframe src="/electronics-circuits-lab/?circuit=noninv_sum&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Non-Inverting Summing Amp"></iframe>

### 102. Dual Window Comparator

Asserts output when input stays strictly between V_low and V_high.

<iframe src="/electronics-circuits-lab/?circuit=window_comp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Dual Window Comparator"></iframe>

### 103. Inverting Schmitt Trigger

Positive feedback creates noise-immune upper and lower trip thresholds.

<iframe src="/electronics-circuits-lab/?circuit=inv_schmitt&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Inverting Schmitt Trigger"></iframe>

### 104. Peak-to-Peak Envelope Detector

Captures full positive-minus-negative swing across varying input amplitude.

<iframe src="/electronics-circuits-lab/?circuit=pk_to_pk&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Peak-to-Peak Envelope Detector"></iframe>

### 105. Precision Full-Wave Rectifier

Outputs |V_in| with zero diode threshold error for AC metering.

<iframe src="/electronics-circuits-lab/?circuit=abs_rect&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Precision Full-Wave Rectifier"></iframe>

### 106. Op-Amp Slew-Rate Limiter

Illustrates triangular waveform distortion when 2πf·V_pk exceeds SR.

<iframe src="/electronics-circuits-lab/?circuit=slew_lim&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Op-Amp Slew-Rate Limiter"></iframe>

### 107. Active Transimpedance Amp

Converts weak sensor current directly into low-impedance output voltage.

<iframe src="/electronics-circuits-lab/?circuit=tia_active&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Active Transimpedance Amp"></iframe>

### 108. Bootstrapped High-Z Follower

Positive feedback multiplies effective input impedance by orders of magnitude.

<iframe src="/electronics-circuits-lab/?circuit=bootstrap_buf&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Bootstrapped High-Z Follower"></iframe>

### 109. Common-Base BJT RF Amplifier

Low input impedance, wide bandwidth, non-inverting voltage gain stage.

<iframe src="/electronics-circuits-lab/?circuit=common_base&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Common-Base BJT RF Amplifier"></iframe>

### 110. Common-Gate JFET Stage

High-frequency impedance-matching amp with low Miller capacitance.

<iframe src="/electronics-circuits-lab/?circuit=common_gate&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Common-Gate JFET Stage"></iframe>

### 111. Darlington NPN Super-Gain Pair

Cascaded emitters yield composite β ≈ β₁·β₂ for high-current loads.

<iframe src="/electronics-circuits-lab/?circuit=darlington_npn&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Darlington NPN Super-Gain Pair"></iframe>

### 112. Sziklai Complementary Pair

NPN-PNP compound feedback pair with single V_BE turn-on drop.

<iframe src="/electronics-circuits-lab/?circuit=sziklai_pair&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Sziklai Complementary Pair"></iframe>

### 113. Wilson Precision Current Mirror

Three-transistor mirror raises output impedance and eliminates base-current error.

<iframe src="/electronics-circuits-lab/?circuit=wilson_mirror&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Wilson Precision Current Mirror"></iframe>

### 114. Widlar Micro-Current Source

Emitter degeneration resistor generates µA bias currents from mA references.

<iframe src="/electronics-circuits-lab/?circuit=widlar_src&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Widlar Micro-Current Source"></iframe>

### 115. Folded-Cascode Gain Stage

High output swing and wide common-mode range for modern analog ICs.

<iframe src="/electronics-circuits-lab/?circuit=folded_cascode&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Folded-Cascode Gain Stage"></iframe>

### 116. High-Side Current Sense Amp

Measures millivolt shunt drop directly on a positive power bus.

<iframe src="/electronics-circuits-lab/?circuit=hs_isense&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="High-Side Current Sense Amp"></iframe>

### 117. Voltage-to-Frequency Converter

Linearly maps analog control voltage into a proportional pulse train.

<iframe src="/electronics-circuits-lab/?circuit=v_to_f&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Voltage-to-Frequency Converter"></iframe>

### 118. Four-Quadrant Analog Multiplier

Computes scaled product V_out = (V_x·V_y)/10 for modulation and RMS math.

<iframe src="/electronics-circuits-lab/?circuit=analog_mult&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Four-Quadrant Analog Multiplier"></iframe>

### 119. Sample-and-Hold ADC Front-End

Tracks analog waveform during sample phase and holds flat during conversion.

<iframe src="/electronics-circuits-lab/?circuit=sample_hold&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Sample-and-Hold ADC Front-End"></iframe>


### 120. Tow-Thomas Active Biquad Filter

Three-op-amp biquad with independent orthogonal tuning of f₀, Q, and gain.

<iframe src="/electronics-circuits-lab/?circuit=tow_thomas&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Tow-Thomas Active Biquad Filter"></iframe>

### 121. Fliege Active High-Q Notch Filter

Dual-op-amp notch achieves ultra-deep narrow rejection with two resistors.

<iframe src="/electronics-circuits-lab/?circuit=fliege_notch&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Fliege Active High-Q Notch Filter"></iframe>

### 122. Active Twin-T Bootstrapped Notch

Positive feedback Q-multiplier sharpens classic Twin-T rejection skirt.

<iframe src="/electronics-circuits-lab/?circuit=twin_t_act&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Active Twin-T Bootstrapped Notch"></iframe>

### 123. 4th-Order Active Bessel LPF

Cascaded Sallen-Key stages deliver crisp pulse fidelity with minimal overshoot.

<iframe src="/electronics-circuits-lab/?circuit=bessel4_act&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4th-Order Active Bessel LPF"></iframe>

### 124. 4th-Order Active Chebyshev LPF

Steep −80 dB/dec anti-aliasing roll-off ahead of high-speed ADCs.

<iframe src="/electronics-circuits-lab/?circuit=cheby4_act&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4th-Order Active Chebyshev LPF"></iframe>

### 125. Elliptic (Cauer) Active LPF

Transmission zeros in the stopband create the sharpest cutoff per order.

<iframe src="/electronics-circuits-lab/?circuit=elliptic_act&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Elliptic (Cauer) Active LPF"></iframe>

### 126. Op-Amp Antilog (Exp) Amplifier

Input BJT exponential junction converts linear voltages into decades of current.

<iframe src="/electronics-circuits-lab/?circuit=antilog_amp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Op-Amp Antilog (Exp) Amplifier"></iframe>

### 127. True-RMS-to-DC Converter

Implicit log-antilog core computes accurate RMS value for arbitrary crests.

<iframe src="/electronics-circuits-lab/?circuit=rms_dc_conv&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="True-RMS-to-DC Converter"></iframe>

### 128. Op-Amp Precision Dead-Zone

Suppresses small zero-crossing noise below ±V_th before passing large signals.

<iframe src="/electronics-circuits-lab/?circuit=dead_zone&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Op-Amp Precision Dead-Zone"></iframe>

### 129. Active Soft-Knee Signal Limiter

Smoothly compresses peaks above threshold without hard square-wave clipping.

<iframe src="/electronics-circuits-lab/?circuit=soft_lim_act&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Active Soft-Knee Signal Limiter"></iframe>

### 130. Resettable Analog Peak-Hold

Super-diode charges hold capacitor to maximum pulse amplitude until reset.

<iframe src="/electronics-circuits-lab/?circuit=peak_hold_rst&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Resettable Analog Peak-Hold"></iframe>

### 131. OTA Voltage-Controlled Amplifier

Transconductance g_m scales linearly with bias current I_abc for gain control.

<iframe src="/electronics-circuits-lab/?circuit=ota_vca&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="OTA Voltage-Controlled Amplifier"></iframe>

### 132. OTA Gm-C Tunable Integrator

Capacitor-loaded transconductor enables electronic cutoff tuning on-chip.

<iframe src="/electronics-circuits-lab/?circuit=gm_c_int&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="OTA Gm-C Tunable Integrator"></iframe>

### 133. Switched-Capacitor Equivalent R

Clocked capacitor emulates R_eq = 1/(f_clk·C) accurately in CMOS ICs.

<iframe src="/electronics-circuits-lab/?circuit=sc_resistor&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Switched-Capacitor Equivalent R"></iframe>

### 134. Current-Feedback Op-Amp Stage

Feedback resistor R_f sets bandwidth independently of closed-loop gain.

<iframe src="/electronics-circuits-lab/?circuit=cfa_amp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Current-Feedback Op-Amp Stage"></iframe>

### 135. Negative Impedance Converter (NIC)

Op-amp positive feedback synthesizes −R for line loss cancellation.

<iframe src="/electronics-circuits-lab/?circuit=nic_neg_r&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Negative Impedance Converter (NIC)"></iframe>

### 136. FDNR Frequency-Dependent Element

Generalized impedance converter synthesizes D·s² elements for active ladders.

<iframe src="/electronics-circuits-lab/?circuit=fdnr_supercap&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="FDNR Frequency-Dependent Element"></iframe>

### 137. Brokaw Bandgap Reference (1.25 V)

Sums PTAT ΔV_BE and CTAT V_BE for near-zero temperature drift.

<iframe src="/electronics-circuits-lab/?circuit=brokaw_bg&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Brokaw Bandgap Reference (1.25 V)"></iframe>

### 138. PTAT Temperature Sensor Core

Emitter-area ratio produces current strictly proportional to absolute Kelvin.

<iframe src="/electronics-circuits-lab/?circuit=ptat_src&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="PTAT Temperature Sensor Core"></iframe>

### 139. BJT V_BE Multiplier Bias Spreader

Adjustable diode-drop bias generator tracks output transistor temperature.

<iframe src="/electronics-circuits-lab/?circuit=vbe_mult&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="BJT V_BE Multiplier Bias Spreader"></iframe>

### 140. Active BJT Foldback Current Limiter

Senses shunt drop to pinch off pass transistor during output shorts.

<iframe src="/electronics-circuits-lab/?circuit=bjt_curr_lim&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Active BJT Foldback Current Limiter"></iframe>

### 141. JFET Constant-Current Diode

Gate-source shorted JFET holds steady I_DSS across wide compliance voltage.

<iframe src="/electronics-circuits-lab/?circuit=jfet_cc_src&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="JFET Constant-Current Diode"></iframe>

### 142. JFET Voltage-Controlled Resistor

Triode-region JFET acts as a linear analog resistor for AGC and bridges.

<iframe src="/electronics-circuits-lab/?circuit=jfet_vcr&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="JFET Voltage-Controlled Resistor"></iframe>

### 143. Cascode MOSFET Current Mirror

Stacked cascode boosts mirror output impedance by factor g_m·r_o.

<iframe src="/electronics-circuits-lab/?circuit=mos_cascode_mir&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Cascode MOSFET Current Mirror"></iframe>

### 144. Super Source Follower Buffer

Local negative feedback drops output impedance to 1/(g_m1·g_m2·r_o).

<iframe src="/electronics-circuits-lab/?circuit=super_sf&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Super Source Follower Buffer"></iframe>

### 145. 2-Stage Miller-Compensated Op-Amp

Classic CMOS differential pair + CS second stage with pole-splitting C_c.

<iframe src="/electronics-circuits-lab/?circuit=two_stage_miller&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="2-Stage Miller-Compensated Op-Amp"></iframe>

### 146. Telescopic Cascode OTA

Single-stage high-speed differential gain block with minimal power.

<iframe src="/electronics-circuits-lab/?circuit=telescopic_amp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Telescopic Cascode OTA"></iframe>

### 147. Rail-to-Rail Complementary Input

Parallel NMOS/PMOS diff pairs maintain active g_m from GND to V_DD.

<iframe src="/electronics-circuits-lab/?circuit=rail2rail_in&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Rail-to-Rail Complementary Input"></iframe>

### 148. Chopper-Stabilized Zero-Drift Amp

Modulates 1/f flicker noise and DC offset out of the baseband signal.

<iframe src="/electronics-circuits-lab/?circuit=chopper_amp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Chopper-Stabilized Zero-Drift Amp"></iframe>

### 149. Auto-Zero Correlated Sampling Amp

Samples and subtracts input offset periodically onto a nulling capacitor.

<iframe src="/electronics-circuits-lab/?circuit=autozero_amp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Auto-Zero Correlated Sampling Amp"></iframe>

### 150. Automatic Gain Control (AGC) Loop

Detector feedback holds output envelope steady across 40 dB input swings.

<iframe src="/electronics-circuits-lab/?circuit=agc_loop&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Automatic Gain Control (AGC) Loop"></iframe>

### 151. Lock-In Synchronous Demodulator

Multiplies noisy signal by reference phase to recover sub-microvolt tones.

<iframe src="/electronics-circuits-lab/?circuit=synchronous_det&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Lock-In Synchronous Demodulator"></iframe>

### 152. Thermal Shutdown Comparator

BJT V_BE −2 mV/°C slope trips hysteretic latch above die limit.

<iframe src="/electronics-circuits-lab/?circuit=therm_shut&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Thermal Shutdown Comparator"></iframe>

### 153. AC Mains Zero-Crossing Detector

Generates sharp sync pulses every time AC line voltage crosses 0 V.

<iframe src="/electronics-circuits-lab/?circuit=zero_cross&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="AC Mains Zero-Crossing Detector"></iframe>

### 154. Analog Phase Detector Multiplier

Low-pass filtered product outputs DC proportional to cos(Δφ).

<iframe src="/electronics-circuits-lab/?circuit=phase_det_mul&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Analog Phase Detector Multiplier"></iframe>

### 155. Piezo Charge Amplifier Stage

Feedback capacitor C_f makes output insensitive to long sensor cable capacitance.

<iframe src="/electronics-circuits-lab/?circuit=charge_amp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Piezo Charge Amplifier Stage"></iframe>

### 156. Single-Supply Bridge Amplifier

Centers differential sensor signal around V_ref = V_CC/2 for 3.3 V ADCs.

<iframe src="/electronics-circuits-lab/?circuit=bridge_diff&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Single-Supply Bridge Amplifier"></iframe>

### 157. Active Precision DC Restorer

Op-amp assisted clamper locks video/pulse sync tips cleanly to 0 V.

<iframe src="/electronics-circuits-lab/?circuit=active_clamp_dc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Active Precision DC Restorer"></iframe>

### 158. Precision MOSFET Current Sink

Op-amp servo drives MOSFET gate so I_sink = V_in / R_sense accurately.

<iframe src="/electronics-circuits-lab/?circuit=v_to_i_sink&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Precision MOSFET Current Sink"></iframe>

### 159. Op-Amp Servo Current Mirror

Eliminates Early-voltage mismatch for precision current scaling.

<iframe src="/electronics-circuits-lab/?circuit=i_to_i_mirror&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Op-Amp Servo Current Mirror"></iframe>


## Power Electronics

### 160. Buck DC-DC Converter (12 V → 5 V, 1 A)

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=buck&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory & Key Equations

In Continuous Conduction Mode (CCM), inductor volt-second balance over one switching period T<sub>s</sub> = 1/f<sub>sw</sub> gives:

$$
\begin{aligned}
V_{out} = D\,V_{in} \\
\Delta I_L = \frac{V_{out}(1 - D)}{L\,f_{sw}} \\
\Delta V_{out} = \frac{\Delta I_L}{8\,C\,f_{sw}}
\end{aligned}
$$

- **CCM/DCM Boundary:** The converter enters Discontinuous Conduction Mode (DCM) when load current drops below I<sub>out,crit</sub> = (Δ I<sub>L</sub>)/(2).
- **First-Pass Sizing (12 V → 5 V, 1 A, 100 kHz, 30% ripple):** D = 0.417, Δ I<sub>L</sub> = 0.3 A, L<sub>min</sub> = (5(12-5))/(0.3 × 10<sup>5</sup> × 12) = 97.2 µH → <strong>100 µH</strong>.

#### LTspice Netlist (`buck_12v_5v.cir`)

```spice
* Open-Loop Buck Converter: 12 V -> 5 V, 1 A, fsw = 100 kHz
Vin   in  0   DC 12
Vpwm  g   0   PULSE(0 12 0 20n 20n 4.35u 10u)

* Idealized MOSFET switch + Schottky freewheeling diode
S1    in  sw  g   0   SWMOD
D1    0   sw  DMOD
L1    sw  out 100u Rser=0.05
C1    out 0   100u Rser=0.02
Rload out 0   5

.model SWMOD SW(Ron=0.05 Roff=1Meg Vt=6 Vh=0.5)
.model DMOD  D(Vfwd=0.35 Ron=0.05 Roff=1Meg)

.tran 0 5m 4m 0.05u
.backanno
.end
```

#### Python Simulation (Exact Switched ODE Solver)

```python
import numpy as np
import matplotlib.pyplot as plt

Vin, Rload = 12.0, 5.0
L, C = 100e-6, 100e-6
fsw, D = 100e3, 5.0 / 12.0
Ts = 1.0 / fsw

# Fine-step Euler/RK integration for 4 ms
dt = 1e-7
steps = int(4e-3 / dt)
iL, vC = 0.0, 0.0
t_log, iL_log, vC_log = [], [], []

for k in range(steps):
    t = k * dt
    sw_on = (t % Ts) < (D * Ts)
    v_sw = Vin if sw_on else 0.0
    diL = (v_sw - vC) / L
    # Prevent negative inductor current (non-synchronous diode)
    iL = max(0.0, iL + diL * dt)
    dvC = (iL - vC / Rload) / C
    vC = vC + dvC * dt
    if k % 20 == 0:
        t_log.append(t * 1e3); iL_log.append(iL); vC_log.append(vC)

t_arr, iL_arr, vC_arr = np.array(t_log), np.array(iL_log), np.array(vC_log)
mask = t_arr >= 3.9  # Last 100 us (10 cycles)

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 6), sharex=True)
ax1.plot(t_arr[mask], iL_arr[mask], label="Inductor Current iL(t)")
ax1.set_title("Steady-State Buck Converter Waveforms (12 V -> 5 V, 100 kHz)")
ax1.set_ylabel("iL (A)"); ax1.grid(True); ax1.legend()

ax2.plot(t_arr[mask], vC_arr[mask], color="tab:orange", label="Output Voltage Vout(t)")
ax2.set_xlabel("Time (ms)"); ax2.set_ylabel("Vout (V)"); ax2.grid(True); ax2.legend()
plt.tight_layout(); plt.show()
```

#### Practical Industry Applications

- **Data Center Power Delivery (Microsoft / Google):** 48 V → 12 V and 12 V → 0.8–1.8 V multi-phase synchronous buck Voltage Regulator Modules (VRMs) powering server CPUs, GPUs, and AI accelerators.
- **Automotive ECU & IVI Power Trees:** Wide-input buck regulators stepping 12 V / 24 V battery rails down to 5 V, 3.3 V, and 1.1 V SoC/display rails (surviving load-dump and cold-crank transients).
- **Consumer Electronics & USB-PD:** High-frequency (500 kHz – 2.2 MHz) synchronous buck converters inside laptops, smartphones, and fast chargers for >94% efficiency.

#### Practice Problems (GATE EE & TI SLVA477C)

1. **Inductor Volt-Second Balance (GATE EE 2016 Shift 1):** In a steady-state ideal buck converter, the inductor voltage is +30 V during T<sub>on</sub> and −20 V during T<sub>off</sub>. Find the duty cycle D and input voltage V<sub>g</sub>.  
   *Answer:* V<sub>L,off</sub> = -V<sub>o</sub> = −20 V ⇒ V<sub>o</sub> = 20 V; V<sub>g</sub> - V<sub>o</sub> = 30 V ⇒ V<sub>g</sub> = <strong>50 V</strong>; D = 20/50 = <strong>0.4</strong>.
2. **Parallel Interleaved Buck Switch Current (GATE EE 2018 Q.50):** Two identical CCM buck converters in parallel share a 100 V input and 1 Ω load equally with D = 0.5 at 1 kHz. Find the average current through switch S<sub>1</sub>.  
   *Answer:* V<sub>o</sub> = 50 V, I<sub>o</sub> = 50 A, each inductor carries I<sub>L</sub> = 25 A. Switch S<sub>1</sub> conducts only during D, so I<sub>S1,avg</sub> = D I<sub>L</sub> = 0.5 × 25 = <strong>12.5 A</strong>.
3. **Inductor Ripple & CCM Boundary:** A 12 V → 5 V buck converter operates at f<sub>sw</sub> = 100 kHz with L = 100 µH. Find Δ I<sub>L</sub> and the minimum load current to remain in CCM.  
   *Answer:* D = 5/12 = 0.4167 ⇒ Δ I<sub>L</sub> = (5(1 - 0.4167))/(100× 10<sup>-6)× 10<sup>5</sup></sup> = <strong>0.292 A</strong>; I<sub>out,crit</sub> = Δ I<sub>L</sub>/2 = <strong>0.146 A</strong>.
4. **Output Capacitor Sizing (TI SLVA477C):** For the converter in Problem 3, find the minimum ideal capacitance C to keep peak-to-peak output voltage ripple Δ V<sub>out</sub> ≤ 10 mV.  
   *Answer:* C = ΔI<sub>L</sub> / (8 f<sub>sw</sub> ΔV<sub>out</sub>) = 0.292 / (8 × 10<sup>5</sup> × 0.01) = <strong>36.5 µF</strong> (neglecting ESR).
5. **Diode vs. Synchronous MOSFET Conduction Loss:** At I<sub>out</sub> = 2 A, D = 0.417, compare freewheeling conduction loss between a Schottky diode (V<sub>F</sub> = 0.45 V) and a synchronous MOSFET (R<sub>DS,on</sub> = 20 mΩ).  
   *Answer:* Diode: P<sub>D</sub> = (1-D) V<sub>F</sub> I<sub>out</sub> = 0.583 × 0.45 × 2 = <strong>0.525 W</strong>. Sync MOSFET: P<sub>M</sub> = (1-D) I<sub>out</sub><sup>2</sup> R<sub>DS,on</sub> = 0.583 × 4 × 0.02 = <strong>0.047 W</strong> (>11× lower loss).

---

### 161. Boost DC-DC Step-Up Converter

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=boost&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

The **boost converter** steps a lower DC input voltage up to a higher regulated output by storing energy in L<sub>1</sub> while Q<sub>1</sub> is ON, then releasing it in series with V<sub>in</sub> through Schottky diode D<sub>1</sub> while Q<sub>1</sub> is OFF (in CCM):

$$
\begin{aligned}
V_{out} &= \frac{V_{in}}{1 - D} \\
\Delta I_L &= \frac{V_{in}\,D}{L\,f_{sw}}
\end{aligned}
$$

#### Practice Problem

1. A boost converter steps V<sub>in</sub> = 5 V to V<sub>out</sub> = 12 V in CCM. Find the ideal duty cycle D.
   *Answer:* D = 1 − (V<sub>in</sub> / V<sub>out</sub>) = 1 − 5/12 = **58.3%**.

### 162. Inverting Buck-Boost DC-DC Converter

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=buckboost&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
V_{out} = -V_{in}\,\frac{D}{1 - D}, \qquad \Delta I_L = \frac{V_{in}\,D}{L\,f_{sw}}
$$

### 163. Flyback Isolated DC-DC Converter

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=flyback&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
V_{\text{out}} = V_{in}\,\frac{N_s}{N_p}\,\frac{D}{1 - D}, \qquad V_{DS,\text{pk}} = V_{in} + \frac{N_p}{N_s} V_{\text{out}}
$$

### 164. Zener Shunt Voltage Regulator

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=zener&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
I_Z = \frac{V_{in} - V_Z}{R_S} - \frac{V_Z}{R_L} \ge I_{Z,\min}
$$

### 165. Series Linear Voltage Regulator

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=linreg&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
V_{out} \approx V_Z - V_{BE}, \qquad P_{\text{diss}} = (V_{in} - V_{out})\,I_L
$$

### 166. DC Motor H-Bridge Driver (PWM)

Four-MOSFET H-bridge reversing motor drive direction with animated forward/reverse current paths and PWM duty control.

<iframe src="/electronics-circuits-lab/?circuit=hbridge&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 167. Half-Wave Voltage Doubler (Greinacher)

Diode-capacitor charge pump doubling peak AC input voltage across the output load with live charging/doubling animations.

<iframe src="/electronics-circuits-lab/?circuit=voltage_doubler&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 168. SEPIC Non-Inverting DC-DC Converter

Single-ended primary-inductor converter stepping voltage up or down while maintaining positive output polarity.

<iframe src="/electronics-circuits-lab/?circuit=sepic&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 169. RC Snubber Transient Suppressor

Series RC damping network across a switching node suppressing parasitic inductive ringing.

<iframe src="/electronics-circuits-lab/?circuit=rc_snubber&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 170. Center-Tap Full-Wave Rectifier

Dual-diode rectification across a center-tapped secondary cuts diode loss in half.

<iframe src="/electronics-circuits-lab/?circuit=centertap_rect&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Center-Tap Full-Wave Rectifier"></iframe>

### 171. Ćuk Inverting DC-DC Converter

Capacitive energy transfer delivers continuous current in both input and output inductors.

<iframe src="/electronics-circuits-lab/?circuit=cuk_conv&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Ćuk Inverting DC-DC Converter"></iframe>

### 172. Forward Isolated Converter

Transformer-isolated buck derivative transfers energy during the switch ON interval.

<iframe src="/electronics-circuits-lab/?circuit=forward_conv&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Forward Isolated Converter"></iframe>

### 173. SCR Overvoltage Crowbar

Zener-triggered SCR shorts overvoltage faults to protect sensitive rails and blow the fuse.

<iframe src="/electronics-circuits-lab/?circuit=crowbar_scr&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="SCR Overvoltage Crowbar"></iframe>

### 174. PMOS Reverse-Polarity Guard

Ultra-low-R_DS(on) P-MOSFET blocks reverse battery insertion without diode heat loss.

<iframe src="/electronics-circuits-lab/?circuit=rev_pol_pmos&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="PMOS Reverse-Polarity Guard"></iframe>

### 175. Switched-Cap Voltage Inverter

Inductorless flying-capacitor charge pump generates a negative supply rail.

<iframe src="/electronics-circuits-lab/?circuit=charge_pump&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Switched-Cap Voltage Inverter"></iframe>

### 176. RC Soft-Start Inrush Limiter

Controlled gate ramp limits peak turn-on inrush current into capacitive loads.

<iframe src="/electronics-circuits-lab/?circuit=soft_start&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="RC Soft-Start Inrush Limiter"></iframe>


### 177. Synchronous Buck Converter

Replaces freewheeling diode with low-R_DS(on) MOSFET for high efficiency.

<iframe src="/electronics-circuits-lab/?circuit=sync_buck&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Synchronous Buck Converter"></iframe>

### 178. Synchronous Boost Converter

Active synchronous rectifier minimizes conduction loss at high step-up ratios.

<iframe src="/electronics-circuits-lab/?circuit=sync_boost&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Synchronous Boost Converter"></iframe>

### 179. Push-Pull Isolated Converter

Dual alternating switches drive a center-tapped primary symmetrically.

<iframe src="/electronics-circuits-lab/?circuit=push_pull_dc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Push-Pull Isolated Converter"></iframe>

### 180. Half-Bridge DC-AC Inverter

Alternates load between +V_dc/2 and −V_dc/2 rails with dead-time protection.

<iframe src="/electronics-circuits-lab/?circuit=half_bridge_inv&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Half-Bridge DC-AC Inverter"></iframe>

### 181. Full-Bridge H-Bridge Inverter

Unipolar PWM yields doubled effective output swing and lower THD.

<iframe src="/electronics-circuits-lab/?circuit=full_bridge_inv&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Full-Bridge H-Bridge Inverter"></iframe>

### 182. Quasi-Resonant Flyback

Valley switching minimizes capacitive turn-on loss in compact adapters.

<iframe src="/electronics-circuits-lab/?circuit=qr_flyback&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Quasi-Resonant Flyback"></iframe>

### 183. Active Boost PFC Stage

Shapes input current sinusoidal in phase with AC mains for high power factor.

<iframe src="/electronics-circuits-lab/?circuit=active_pfc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Active Boost PFC Stage"></iframe>

### 184. LLC Resonant Converter Tank

Soft-switching ZVS tank delivers high efficiency near resonant frequency f₀.

<iframe src="/electronics-circuits-lab/?circuit=llc_resonant&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="LLC Resonant Converter Tank"></iframe>

### 185. Zener Shunt Pre-Regulator

Absorbs line transients and feeds a clean reference voltage to downstream loads.

<iframe src="/electronics-circuits-lab/?circuit=zener_prereg&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Zener Shunt Pre-Regulator"></iframe>

### 186. Low-Dropout Linear Regulator

Maintains tight regulation with minimal V_in − V_out headroom.

<iframe src="/electronics-circuits-lab/?circuit=ldo_stage&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Low-Dropout Linear Regulator"></iframe>

### 187. Constant-Current Buck LED Driver

Regulates steady string current regardless of LED forward-drop drift.

<iframe src="/electronics-circuits-lab/?circuit=cc_buck_led&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Constant-Current Buck LED Driver"></iframe>

### 188. Ideal-Diode ORing Controller

N-MOSFET steering replaces Schottky diodes for millivolt redundant power drop.

<iframe src="/electronics-circuits-lab/?circuit=ideal_oring&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Ideal-Diode ORing Controller"></iframe>

### 189. NTC Inrush Current Limiter

High cold resistance caps startup surge, then self-heats to low run loss.

<iframe src="/electronics-circuits-lab/?circuit=inrush_ntc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="NTC Inrush Current Limiter"></iframe>

### 190. MOV AC Mains Surge Arrestor

Bilateral varistor clamps destructive voltage spikes on AC power inputs.

<iframe src="/electronics-circuits-lab/?circuit=mov_surge&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="MOV AC Mains Surge Arrestor"></iframe>

### 191. Resettable PPTC Polyfuse

Trips to high impedance during sustained overcurrent and recovers once cooled.

<iframe src="/electronics-circuits-lab/?circuit=pptc_fuse&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Resettable PPTC Polyfuse"></iframe>

### 192. Solar PV Panel I-V & MPPT

Shows open-circuit voltage, short-circuit current, and peak power knee.

<iframe src="/electronics-circuits-lab/?circuit=solar_mppt&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Solar PV Panel I-V & MPPT"></iframe>

### 193. Li-Ion CC/CV Charger Profile

Constant-current bulk charge transitioning seamlessly to 4.2 V taper.

<iframe src="/electronics-circuits-lab/?circuit=liion_cccv&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Li-Ion CC/CV Charger Profile"></iframe>

### 194. Flyback RCD Leakage Snubber

Dissipates transformer leakage-inductance spikes safely across R and C.

<iframe src="/electronics-circuits-lab/?circuit=rcd_snubber&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Flyback RCD Leakage Snubber"></iframe>


### 195. 2-Phase Interleaved Buck

180°-shifted phases cancel output ripple and double effective ripple frequency.

<iframe src="/electronics-circuits-lab/?circuit=interleaved_buck&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="2-Phase Interleaved Buck"></iframe>

### 196. 4-Switch Non-Inverting Buck-Boost

Seamlessly transitions across V_in > V_out, V_in ≈ V_out, and V_in < V_out.

<iframe src="/electronics-circuits-lab/?circuit=buck_boost_4sw&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4-Switch Non-Inverting Buck-Boost"></iframe>

### 197. ZETA Non-Inverting DC-DC

Coupled-capacitor buck-boost providing continuous low-ripple output current.

<iframe src="/electronics-circuits-lab/?circuit=zeta_conv&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="ZETA Non-Inverting DC-DC"></iframe>

### 198. Tapped-Inductor High-Ratio Buck

Autotransformer tap widens duty cycle for extreme 48 V-to-1.8 V step-downs.

<iframe src="/electronics-circuits-lab/?circuit=tapped_buck&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Tapped-Inductor High-Ratio Buck"></iframe>

### 199. Active-Clamp Forward Converter

Recycles transformer magnetizing energy and achieves ZVS soft switching.

<iframe src="/electronics-circuits-lab/?circuit=ac_forward&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Active-Clamp Forward Converter"></iframe>

### 200. Phase-Shifted Full-Bridge (PSFB)

Primary diagonal phase shift regulates kW isolated loads under ZVS.

<iframe src="/electronics-circuits-lab/?circuit=psfb_conv&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Phase-Shifted Full-Bridge (PSFB)"></iframe>

### 201. Dual Active Bridge (DAB) DC-DC

Bidirectional isolated converter transferring power via primary-secondary phase shift.

<iframe src="/electronics-circuits-lab/?circuit=dab_conv&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Dual Active Bridge (DAB) DC-DC"></iframe>

### 202. 3-Level Vienna PFC Rectifier

High-efficiency three-phase rectifier halves switch voltage stress.

<iframe src="/electronics-circuits-lab/?circuit=vienna_pfc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="3-Level Vienna PFC Rectifier"></iframe>

### 203. Totem-Pole Bridgeless PFC

Eliminates input bridge diode drops using GaN/SiC half-bridge legs.

<iframe src="/electronics-circuits-lab/?circuit=totem_pfc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Totem-Pole Bridgeless PFC"></iframe>

### 204. 3-Phase 6-Pulse Bridge Rectifier

Produces low-ripple 300/360 Hz DC bus directly from three-phase AC mains.

<iframe src="/electronics-circuits-lab/?circuit=rect_3ph_6p&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="3-Phase 6-Pulse Bridge Rectifier"></iframe>

### 205. SCR Phase-Angle AC Controller

Delays gate firing angle α to smoothly dim resistive heaters or lamps.

<iframe src="/electronics-circuits-lab/?circuit=scr_dimmer&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="SCR Phase-Angle AC Controller"></iframe>

### 206. TRIAC Zero-Cross Solid-State Relay

Opto-isolated TRIAC switches AC loads cleanly at zero crossings to cut EMI.

<iframe src="/electronics-circuits-lab/?circuit=triac_ssr&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="TRIAC Zero-Cross Solid-State Relay"></iframe>

### 207. Self-Oscillating Royer ZVS Inverter

Saturating push-pull core drives resonant LC loads with soft switching.

<iframe src="/electronics-circuits-lab/?circuit=royer_osc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Self-Oscillating Royer ZVS Inverter"></iframe>

### 208. 4-Stage Dickson Charge Pump

Cascaded diode-capacitor stages multiply low DC rails up to 4×V_in.

<iframe src="/electronics-circuits-lab/?circuit=dickson_cp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4-Stage Dickson Charge Pump"></iframe>

### 209. Cockcroft-Walton HV Multiplier

AC-fed ladder multiplies voltage for CRT, ionizer, and sensor bias rails.

<iframe src="/electronics-circuits-lab/?circuit=cw_mult&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Cockcroft-Walton HV Multiplier"></iframe>

### 210. MOSFET eFuse Hot-Swap Controller

Limits inrush dV/dt and disconnects short-circuit faults in microseconds.

<iframe src="/electronics-circuits-lab/?circuit=efuse_hotswap&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="MOSFET eFuse Hot-Swap Controller"></iframe>

### 211. UVLO / OVLO Supply Window Guard

Enables power rail strictly inside safe under-voltage and over-voltage bounds.

<iframe src="/electronics-circuits-lab/?circuit=uvlo_ovlo&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="UVLO / OVLO Supply Window Guard"></iframe>

### 212. High-Side Bootstrap Gate Driver

Floating bootstrap cap supplies V_GS above switching node in half-bridges.

<iframe src="/electronics-circuits-lab/?circuit=boot_gd&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="High-Side Bootstrap Gate Driver"></iframe>

### 213. Isolated Gate-Drive Transformer

Pulse transformer drives high-side MOSFETs with galvanic isolation.

<iframe src="/electronics-circuits-lab/?circuit=iso_gd&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Isolated Gate-Drive Transformer"></iframe>

### 214. Secondary Synchronous Rectifier

Replaces output Schottky with low-R_DS(on) MOSFET in isolated SMPS.

<iframe src="/electronics-circuits-lab/?circuit=sync_rect_sec&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Secondary Synchronous Rectifier"></iframe>

### 215. Solar MPPT Boost Converter

Adjusts duty cycle dynamically to hold PV panel right at its maximum power knee.

<iframe src="/electronics-circuits-lab/?circuit=mppt_boost&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Solar MPPT Boost Converter"></iframe>

### 216. Constant-Power Supercap Charger

Ramps charge current cleanly into zero-volt supercapacitor banks.

<iframe src="/electronics-circuits-lab/?circuit=supercap_chg&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Constant-Power Supercap Charger"></iframe>

### 217. Active Inductive Cell Balancer

Transfers excess charge from high Li-Ion cells to low cells with minimal heat.

<iframe src="/electronics-circuits-lab/?circuit=cell_bal_act&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Active Inductive Cell Balancer"></iframe>

### 218. Synchronous Buck Battery Charger

Steps down adapter voltage with programmable CC/CV charge profile.

<iframe src="/electronics-circuits-lab/?circuit=buck_bat_chg&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Synchronous Buck Battery Charger"></iframe>

### 219. Off-Line Non-Isolated Aux Buck

Derives low-power 12 V control rail directly from rectified HV bus.

<iframe src="/electronics-circuits-lab/?circuit=aux_bias_buck&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Off-Line Non-Isolated Aux Buck"></iframe>

### 220. Flyback TVS + Diode Clamp

Fast avalanche clamp caps primary drain overshoot without steady R bleed.

<iframe src="/electronics-circuits-lab/?circuit=snub_tvs_fly&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Flyback TVS + Diode Clamp"></iframe>

### 221. Asymmetric R_on / R_off Gate Drive

Parallel turn-off diode speeds MOSFET turn-off while damping turn-on ringing.

<iframe src="/electronics-circuits-lab/?circuit=gate_rg_turn&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Asymmetric R_on / R_off Gate Drive"></iframe>

### 222. Input LC Damping Branch

Parallel R_d + C_d prevents Middlebrook negative-impedance buck oscillation.

<iframe src="/electronics-circuits-lab/?circuit=rc_damp_buck&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Input LC Damping Branch"></iframe>

### 223. Capacitance Multiplier Low-Noise Filter

BJT emitter follower multiplies base RC filtering by β to crush SMPS ripple.

<iframe src="/electronics-circuits-lab/?circuit=cap_mult_psu&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Capacitance Multiplier Low-Noise Filter"></iframe>

### 224. Negative Rail LDO Regulator

PNP/PMOS pass stage regulates clean −5 V / −12 V analog audio rails.

<iframe src="/electronics-circuits-lab/?circuit=neg_ldo&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Negative Rail LDO Regulator"></iframe>

### 225. Active Rail Splitter (±V/2)

Op-amp + push-pull buffer creates stiff virtual ground from single battery.

<iframe src="/electronics-circuits-lab/?circuit=track_split&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Active Rail Splitter (±V/2)"></iframe>

### 226. Solar Bypass Ideal Diode

Prevents shaded PV strings from sinking current with minimal forward drop.

<iframe src="/electronics-circuits-lab/?circuit=solar_ideal_d&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Solar Bypass Ideal Diode"></iframe>

### 227. EV Bus Pre-Charge Contactor

Limits initial pack-to-inverter capacitor surge before closing main relay.

<iframe src="/electronics-circuits-lab/?circuit=precharge_ev&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="EV Bus Pre-Charge Contactor"></iframe>

### 228. Active X-Cap Discharge Bleeder

Discharges mains filter capacitors safely within 1 s after unplugging.

<iframe src="/electronics-circuits-lab/?circuit=active_bleed&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Active X-Cap Discharge Bleeder"></iframe>

### 229. 3-Phase Half-Wave Rectifier

Three diodes conduct sequentially for 120° each across three-phase lines.

<iframe src="/electronics-circuits-lab/?circuit=diode_rect_3p&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="3-Phase Half-Wave Rectifier"></iframe>

### 230. Inductive Relay Flyback Diode

Snubs high-voltage L·di/dt turn-off spike across relay and solenoid coils.

<iframe src="/electronics-circuits-lab/?circuit=ind_freewheel&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Inductive Relay Flyback Diode"></iframe>


## Audio Amplifiers

### 231. Class-AB Push-Pull Audio Output Stage

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=classab&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory & Key Equations

In a pure Class-B push-pull stage, neither transistor conducts while |v<sub>in</sub>| < V<sub>BE</sub> ≈ 0.7 V, creating severe **crossover distortion**. Adding two forward-biased diodes (D<sub>1</sub>, D<sub>2</sub>) between the NPN and PNP bases pre-biases both transistors slightly above cutoff (≈ 2 V<sub>BE</sub> drop), eliminating the dead zone while retaining near-Class-B efficiency:

$$
\begin{aligned}
P_{L,\max} = \frac{V_p^2}{2 R_L} \\
\eta_{\text{Class B \\
max}} = \frac{\pi}{4} \approx 78.5\% \\
P_{D,\text{max per BJT}} = \frac{V_{CC}^2}{\pi^2 R_L}
\end{aligned}
$$

Worst-case transistor power dissipation occurs not at full swing, but at V<sub>p</sub> = (2)/(π) V<sub>CC</sub> ≈ 0.637 V<sub>CC</sub>. Small emitter ballast resistors (R<sub>e</sub> = 0.22--0.47 Ω) provide local negative feedback to prevent **thermal runaway**.

#### LTspice Netlist (`class_ab_output.cir`)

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

#### Python Simulation (Class-B Crossover Distortion vs. Class-AB & Efficiency)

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

#### Practical Industry Applications

- **Automotive Head-Unit & External Amplifiers:** Legacy and mid-power automotive speaker drivers (e.g., TDA7850 / TDA7388 quad-bridge Class-AB ICs) prized for zero EMI and low THD without output LC filters.
- **Hi-Fi Studio Monitors & Headphone Amplifiers:** Linear output stages where ultra-low Total Harmonic Distortion (THD < 0.01%) and flat phase response matter more than battery life.
- **Op-Amp Output Stages:** Almost every general-purpose and precision operational amplifier internally uses a Class-AB output stage to sink and source load current cleanly.

#### Practice Problems (GATE & Audio Engineering)

1. **Purpose of Class-AB Biasing (Standard EC Exam):** Why are two series diodes placed between the bases of a complementary push-pull output stage?  
   *Answer:* To bias both transistors slightly above cutoff (≈ 2 V<sub>BE</sub>), eliminating **crossover distortion** around zero crossings while maintaining higher efficiency than Class A.
2. **Maximum Load Power & Efficiency:** A Class-AB amplifier operates on ± 12 V rails driving an 8 Ω speaker with a maximum undistorted peak swing of 10 V. Find P<sub>L,max</sub> and ideal efficiency η at that swing.  
   *Answer:* P<sub>L,max</sub> = (10<sup>2</sup>)/(2 × 8) = <strong>6.25 W</strong>; η = (π)/(4)(V<sub>p</sub>)/(V<sub>CC)</sub> = 78.54% × (10)/(12) = <strong>65.45%</strong>.
3. **Worst-Case Heatsink Sizing:** For the ± 12 V, 8 Ω stage in Problem 2, calculate the maximum power dissipated in **each** output transistor and the peak output voltage where it occurs.  
   *Answer:* Occurs at V<sub>p</sub> = (2/π) V<sub>CC</sub> = <strong>7.64 V</strong>, with P<sub>D,each</sub> = V<sub>CC</sub><sup>2</sup> / (π<sup>2</sup> R<sub>L</sub>) = 144 / (9.87 × 8) = <strong>1.82 W</strong> per transistor.
4. **Thermal Tracking:** Why are the bias diodes (D<sub>1</sub>, D<sub>2</sub>) or a V<sub>BE</sub> multiplier thermally coupled to the output transistors' heatsink?  
   *Answer:* Because V<sub>BE</sub> has a negative temperature coefficient (≈ −2 mV/°C). As output BJTs heat up, thermally coupled diodes drop their forward voltage at the same rate, keeping quiescent bias current stable and preventing **thermal runaway**.
5. **Conduction Angle Comparison:** State the conduction angle θ of each transistor for Class A, Class AB, Class B, and Class C amplifiers.  
   *Answer:* Class A: 360°; Class AB: 180° < θ < 360°; Class B: 180°; Class C: < 180°.

---

### 232. Class-D Audio Amplifier (PWM + LC Filter)

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=classd&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory & Key Equations

A Class-D amplifier compares the analog audio signal v<sub>audio</sub>(t) against a high-frequency triangle carrier (f<sub>sw</sub> = 100--500 kHz) to generate a **Pulse-Width Modulated (PWM)** signal driving a MOSFET half-bridge (or Bridge-Tied Load, BTL). Because the output MOSFETs operate strictly as switches (fully ON or fully OFF), theoretical efficiency approaches **100%** (practically **85–94%**).

A 2nd-order **Butterworth** (\zeta = 1/√(2)) LC low-pass filter recovers the baseband audio while attenuating the switching carrier at **−40 dB/decade**:

$$
\begin{aligned}
L = \frac{\sqrt{2}\,R_L}{2\pi f_c} \\
C = \frac{1}{2\pi f_c \sqrt{2}\,R_L} \\
H(s) = \frac{\omega_c^2}{s^2 + \sqrt{2}\omega_c s + \omega_c^2}
\end{aligned}
$$

For R<sub>L</sub> = 8 Ω and f<sub>c</sub> = 30 kHz: L = <strong>60.0 µH</strong> (use 56--68 µH) and C = <strong>470 nF</strong>.

#### LTspice Netlist (`class_d_amp.cir`)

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

#### Python Simulation (PWM Modulation + LC Demodulation)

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

#### Practical Industry Applications

- **Modern Automotive IVI & External Amplifiers (AAOS / Arkamys / Bose / Harman):** Standard architecture in modern cockpit and EV audio systems (e.g., TI TAS6424-Q1, ST FDA901) because >90% efficiency eliminates bulky heatsinks and saves EV battery power.
- **Smartphones, Smart Speakers & Portable Bluetooth Audio:** Filterless BTL Class-D stages (e.g., MAX98357A) rely on the speaker voice-coil inductance to save PCB area.
- **High-Power Subwoofers & PA Systems:** Delivers hundreds of watts into 2--4 Ω loads with compact thermal footprints.

#### Practice Problems (ADI / TI Class-D Design & Interview)

1. **Butterworth LC Filter Sizing (Analog Devices):** Design a 2nd-order Butterworth LC demodulation filter for a single-ended Class-D amplifier driving an 8 Ω speaker with f<sub>c</sub> = 30 kHz.  
   *Answer:* L = (√(2)× 8)/(2π × 30× 10<sup>3</sup>) = <strong>60.0 µH</strong>; C = (1)/(2π × 30× 10<sup>3</sup> × √(2)× 8) = <strong>469.6 nF</strong>.
2. **Carrier Attenuation:** If the filter in Problem 1 (f<sub>c</sub> = 30 kHz) demodulates a 300 kHz PWM carrier, how much attenuation (in dB) does the 2nd-order LC filter provide at the carrier frequency?  
   *Answer:* f<sub>sw</sub>/f<sub>c</sub> = 10 (1 decade above f<sub>c</sub>). At −40 dB/decade, attenuation is approximately **−40 dB** (100× voltage reduction).
3. **Inductor Saturation Current (ADI MAX4295 Note):** A Class-D amplifier delivers 1.2 W RMS into an 8 Ω speaker. Calculate the minimum peak audio current the output inductor must handle without saturating (ignoring ripple).  
   *Answer:* I<sub>rms</sub> = √(P/R<sub>L</sub>) = √(1.2/8) = 0.387 A<sub>rms</sub> ⇒ I<sub>peak</sub> = √(2)× 0.387 = <strong>0.548 A</strong> (select inductor rated ≥ 0.72 A).
4. **Dead-Time Distortion:** What happens if dead time in a Class-D half-bridge is too short vs. too long?  
   *Answer:* Too short causes **shoot-through** current spikes between V<sub>CC</sub> and GND (high heat/destruction); too long causes pulse-width error around zero current, raising **THD** at low audio levels.
5. **Single-Ended vs. BTL Power:** On a single 12 V automotive rail driving a 4 Ω speaker, compare maximum theoretical RMS output power for a single-ended (half-bridge) vs. Bridge-Tied Load (full-bridge) Class-D stage.  
   *Answer:* Half-bridge peak swing = 6 V ⇒ P = (6<sup>2</sup>)/(2× 4) = <strong>4.5 W</strong>. BTL peak swing = 12 V ⇒ P = (12<sup>2</sup>)/(2× 4) = <strong>18 W</strong> (4× higher power).

---

### 233. Class-A BJT Power Amplifier

Full 360° conducting single-transistor amplifier with zero crossover distortion and DC load-line bias.

<iframe src="/electronics-circuits-lab/?circuit=classa_bjt&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 234. Class-B Push-Pull Amplifier (Crossover Distortion)

Complementary NPN/PNP push-pull stage demonstrating the classic ±0.65 V crossover deadzone.

<iframe src="/electronics-circuits-lab/?circuit=classb_pp&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 235. Baxandall Bass/Treble EQ

Active shelving tone control provides independent bass and treble cut/boost.

<iframe src="/electronics-circuits-lab/?circuit=baxandall_eq&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Baxandall Bass/Treble EQ"></iframe>

### 236. Overdrive Soft-Clipper

Antiparallel feedback diodes gently round peaks for warm odd-harmonic saturation.

<iframe src="/electronics-circuits-lab/?circuit=soft_clip_od&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Overdrive Soft-Clipper"></iframe>

### 237. Hard-Clip Distortion Stage

Shunt antiparallel diodes clamp high-gain waveforms sharply at ±V_f.

<iframe src="/electronics-circuits-lab/?circuit=hard_clip_dist&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Hard-Clip Distortion Stage"></iframe>

### 238. RIAA Phono Pre-Amplifier

Standard 3180 / 318 / 75 µs de-emphasis restores flat vinyl playback response.

<iframe src="/electronics-circuits-lab/?circuit=riaa_pre&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="RIAA Phono Pre-Amplifier"></iframe>

### 239. 2-Way Linkwitz-Riley Crossover

Matched LP/HP split crosses smoothly at −6 dB for flat acoustic summation.

<iframe src="/electronics-circuits-lab/?circuit=cross_over&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="2-Way Linkwitz-Riley Crossover"></iframe>


### 240. Class-G Dual-Rail Audio Amp

Switches smoothly to higher supply rail only during musical peaks.

<iframe src="/electronics-circuits-lab/?circuit=classg_amp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Class-G Dual-Rail Audio Amp"></iframe>

### 241. Class-H Tracking Supply Amp

Modulated power rail hugs output envelope to cut heatsink dissipation.

<iframe src="/electronics-circuits-lab/?circuit=classh_amp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Class-H Tracking Supply Amp"></iframe>

### 242. State-Variable 3-Output Filter

Simultaneous LP, BP, and HP audio outputs from a single tunable topology.

<iframe src="/electronics-circuits-lab/?circuit=svf_3out&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="State-Variable 3-Output Filter"></iframe>

### 243. 1 kHz Graphic EQ Band

Active gyrator peaking band offering smooth ±12 dB vocal shaping.

<iframe src="/electronics-circuits-lab/?circuit=geq_1k&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="1 kHz Graphic EQ Band"></iframe>

### 244. Sub-Bass Boost Shelving Stage

Gentle low-end shelf reinforces 30–120 Hz punch without clipping mids.

<iframe src="/electronics-circuits-lab/?circuit=sub_bass&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Sub-Bass Boost Shelving Stage"></iframe>

### 245. Audio De-Esser Sidechain

High-passed sibilance detector dynamically trims harsh 5–8 kHz peaks.

<iframe src="/electronics-circuits-lab/?circuit=deesser&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Audio De-Esser Sidechain"></iframe>

### 246. Low-Noise Microphone Preamp

Balanced differential gain block brings −50 dBu capsule levels to line level.

<iframe src="/electronics-circuits-lab/?circuit=mic_pre&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Low-Noise Microphone Preamp"></iframe>

### 247. Balanced Audio Line Driver

Outputs equal-and-opposite +/− phase signals for long-run noise rejection.

<iframe src="/electronics-circuits-lab/?circuit=bal_drv&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Balanced Audio Line Driver"></iframe>

### 248. Balanced Audio Line Receiver

Rejects induced hum while recovering clean differential line audio.

<iframe src="/electronics-circuits-lab/?circuit=bal_rcv&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Balanced Audio Line Receiver"></iframe>

### 249. Class-AB Headphone Buffer

Low-Z output buffer drives 32–300 Ω headphones with ultra-low distortion.

<iframe src="/electronics-circuits-lab/?circuit=hp_buf&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Class-AB Headphone Buffer"></iframe>

### 250. Wah-Wah Swept Band-Pass

Pedal-controlled resonant peak sweeps between 400 Hz and 2.2 kHz.

<iframe src="/electronics-circuits-lab/?circuit=wah_bp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Wah-Wah Swept Band-Pass"></iframe>

### 251. Phaser All-Pass Notch Stage

All-pass phase rotation summed with dry signal creates sweeping comb notches.

<iframe src="/electronics-circuits-lab/?circuit=phaser_ap&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Phaser All-Pass Notch Stage"></iframe>


### 252. Class-A JFET Single-Ended Stage

Warm second-harmonic triode-like transfer curve with high input impedance.

<iframe src="/electronics-circuits-lab/?circuit=classa_jfet&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Class-A JFET Single-Ended Stage"></iframe>

### 253. Class-AB Sziklai Output Stage

Complementary feedback output lowers crossover distortion vs emitter followers.

<iframe src="/electronics-circuits-lab/?circuit=classab_szik&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Class-AB Sziklai Output Stage"></iframe>

### 254. Class-D Bridge-Tied Load (BTL)

Differential PWM switching quadruples audio power from a single supply rail.

<iframe src="/electronics-circuits-lab/?circuit=classd_btl&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Class-D Bridge-Tied Load (BTL)"></iframe>

### 255. 3-Way Linkwitz-Riley Crossover

Splits audio spectrum into Woofer, Midrange, and Tweeter bands cleanly.

<iframe src="/electronics-circuits-lab/?circuit=xo_3way&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="3-Way Linkwitz-Riley Crossover"></iframe>

### 256. Active Subwoofer LPF + Phase

Variable 40–160 Hz low-pass plus continuous phase alignment for room blend.

<iframe src="/electronics-circuits-lab/?circuit=sub_lpf_ph&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Active Subwoofer LPF + Phase"></iframe>

### 257. 1-Band Parametric EQ Stage

Independent frequency, Q bandwidth, and ±15 dB cut/boost control.

<iframe src="/electronics-circuits-lab/?circuit=param_eq&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="1-Band Parametric EQ Stage"></iframe>

### 258. Baxandall Tilt Tone Control

Single knob pivots entire spectrum gently warmer or brighter around 1 kHz.

<iframe src="/electronics-circuits-lab/?circuit=tilt_eq&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Baxandall Tilt Tone Control"></iframe>

### 259. Passive James Bass/Treble Stack

Classic passive shelving network found in vintage hi-fi and tube preamps.

<iframe src="/electronics-circuits-lab/?circuit=james_tone&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Passive James Bass/Treble Stack"></iframe>

### 260. Fender/Marshall/Vox Tone Stack

Interactive 3-band guitar tone stack with signature mid-scoop response.

<iframe src="/electronics-circuits-lab/?circuit=fmv_stack&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Fender/Marshall/Vox Tone Stack"></iframe>

### 261. 2-BJT Fuzz Face Pedal Stage

Direct-coupled feedback BJT pair produces thick, wooly asymmetric fuzz.

<iframe src="/electronics-circuits-lab/?circuit=fuzz_face&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="2-BJT Fuzz Face Pedal Stage"></iframe>

### 262. Cascaded Sustainer Clipping Stage

Dual feedback-clipped BJT stages yield smooth violin-like sustain.

<iframe src="/electronics-circuits-lab/?circuit=muff_clip&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Cascaded Sustainer Clipping Stage"></iframe>

### 263. Mid-Hump Overdrive Stage

720 Hz high-pass gain loop focuses saturation in guitar midrange.

<iframe src="/electronics-circuits-lab/?circuit=ts_midhump&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Mid-Hump Overdrive Stage"></iframe>

### 264. Optical Vactrol Compressor

LED-LDR attenuator provides smooth, musical program-dependent compression.

<iframe src="/electronics-circuits-lab/?circuit=opt_comp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Optical Vactrol Compressor"></iframe>

### 265. Fast VCA Brickwall Limiter

Sidechain control clamps loud peaks instantly to protect ADCs and speakers.

<iframe src="/electronics-circuits-lab/?circuit=vca_lim&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Fast VCA Brickwall Limiter"></iframe>

### 266. Audio Threshold Noise Gate

Mutes hiss cleanly whenever signal envelope drops below gate threshold.

<iframe src="/electronics-circuits-lab/?circuit=noise_gate&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Audio Threshold Noise Gate"></iframe>

### 267. Audio Envelope Follower

Extracts smooth modulation control voltage from dynamic instrument attacks.

<iframe src="/electronics-circuits-lab/?circuit=env_follow&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Audio Envelope Follower"></iframe>

### 268. Optical LFO Tremolo Modulator

Low-frequency sine oscillator smoothly modulates audio amplitude.

<iframe src="/electronics-circuits-lab/?circuit=tremolo_lfo&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Optical LFO Tremolo Modulator"></iframe>

### 269. Audio Diode Ring Modulator

Multiplies carrier and voice signals to generate metallic sum/difference tones.

<iframe src="/electronics-circuits-lab/?circuit=ring_mod_aud&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Audio Diode Ring Modulator"></iframe>

### 270. Spring Reverb Tank Driver

Current-mode op-amp driver excites inductive spring tank cleanly across audio band.

<iframe src="/electronics-circuits-lab/?circuit=reverb_drv&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Spring Reverb Tank Driver"></iframe>

### 271. Split-Passive RIAA Network

Separates low- and high-frequency time constants between gain stages for headroom.

<iframe src="/electronics-circuits-lab/?circuit=riaa_split&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Split-Passive RIAA Network"></iframe>

### 272. 48 V Phantom Mic Feed Network

Matched 6.81 kΩ resistors inject DC bias silently onto balanced XLR lines.

<iframe src="/electronics-circuits-lab/?circuit=phantom_48v&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="48 V Phantom Mic Feed Network"></iframe>

### 273. Active Instrument DI Box

Converts high-Z unbalanced guitar pickups into low-Z balanced XLR mic level.

<iframe src="/electronics-circuits-lab/?circuit=di_box_act&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Active Instrument DI Box"></iframe>

### 274. Virtual-Earth Audio Summing Bus

Mixes multiple studio channels cleanly with minimal channel-to-channel crosstalk.

<iframe src="/electronics-circuits-lab/?circuit=summing_bus&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Virtual-Earth Audio Summing Bus"></iframe>

### 275. Logarithmic VU Meter Driver

Full-wave rectifier and ballistics RC drive classic −20 to +3 dB meters.

<iframe src="/electronics-circuits-lab/?circuit=vu_meter_drv&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Logarithmic VU Meter Driver"></iframe>


## Timing & Mixed-Signal

### 276. 555 Timer Astable Multivibrator

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=astable555&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

In astable mode, the **NE555** oscillates between V<sub>CC</sub>/3 and 2V<sub>CC</sub>/3 as C<sub>T</sub> charges through R<sub>A</sub> + R<sub>B</sub> and discharges through R<sub>B</sub>:

$$
\begin{aligned}
t_{\text{HIGH}} &= 0.693\,(R_A + R_B)\,C_T \\
t_{\text{LOW}} &= 0.693\,R_B\,C_T \\
f &= \frac{1.44}{(R_A + 2 R_B)\,C_T}
\end{aligned}
$$

#### Practice Problem

1. Compute the frequency and duty cycle for R<sub>A</sub> = 4.7 kΩ, R<sub>B</sub> = 10 kΩ, C<sub>T</sub> = 0.1 µF.
   *Answer:* f ≈ **583 Hz**, duty cycle = (4.7 + 10) / (4.7 + 20) ≈ **59.5%**.

### 277. Op-Amp Relaxation Oscillator (Square & Triangle)

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=relaxosc&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
T = 2 R C \ln\!\left(\frac{1 + \beta}{1 - \beta}\right), \qquad f = \frac{1}{T}
$$

### 278. 555 Timer Monostable (One-Shot Pulse)

Triggered NE555 one-shot timer generating a calibrated output pulse of width tW = 1.1·R·C with glowing TRIG and PULSE logic indicators.

<iframe src="/electronics-circuits-lab/?circuit=monostable555&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 279. PWM Comparator Generator

Analog comparator comparing a triangle carrier against an adjustable DC reference to synthesize variable-duty PWM.

<iframe src="/electronics-circuits-lab/?circuit=pwmcomp&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 280. 3-Bit R-2R Ladder DAC

Binary-weighted R-2R ladder digital-to-analog converter with glowing bit logic pills and exact 8-level staircase transfer plot.

<iframe src="/electronics-circuits-lab/?circuit=r2rdac&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 281. CMOS Inverter (NMOS + PMOS)

Complementary push-pull logic inverter with bubble-gated PMOS, live switching animation, and classic VTC threshold curve.

<iframe src="/electronics-circuits-lab/?circuit=cmos_inv&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 282. SR Latch (Cross-Coupled NOR)

Fundamental bistable memory latch with glowing S, R, Q, and Q̅ logic pills and timing diagram.

<iframe src="/electronics-circuits-lab/?circuit=sr_latch&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 283. CMOS 2-Input NAND Gate

Fundamental universal logic gate with live input/output state pills and VTC.

<iframe src="/electronics-circuits-lab/?circuit=nand_gate&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="CMOS 2-Input NAND Gate"></iframe>

### 284. CMOS 2-Input NOR Gate

Dual-input NOR logic with live state highlighting and voltage transfer curve.

<iframe src="/electronics-circuits-lab/?circuit=nor_gate&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="CMOS 2-Input NOR Gate"></iframe>

### 285. Edge-Triggered D Flip-Flop

Synchronous data latch capturing D on the rising clock edge.

<iframe src="/electronics-circuits-lab/?circuit=d_flipflop&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Edge-Triggered D Flip-Flop"></iframe>

### 286. 3-Stage Ring Oscillator

Odd-stage inverter loop oscillating at f = 1/(2N·t_pd) from gate propagation delay.

<iframe src="/electronics-circuits-lab/?circuit=rc_ring_osc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="3-Stage Ring Oscillator"></iframe>

### 287. SAR ADC Binary Approximator

Successive-approximation binary search converging on V_in in N clock cycles.

<iframe src="/electronics-circuits-lab/?circuit=adc_sar&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="SAR ADC Binary Approximator"></iframe>

### 288. PWM-to-Analog RC Filter DAC

Low-pass RC network extracts average DC voltage D·V_DD from a PWM pulse train.

<iframe src="/electronics-circuits-lab/?circuit=pwm_dac&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="PWM-to-Analog RC Filter DAC"></iframe>


### 289. CMOS 2-Input XOR Gate

Outputs HIGH strictly when inputs A and B differ (parity / phase detector).

<iframe src="/electronics-circuits-lab/?circuit=xor_gate&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="CMOS 2-Input XOR Gate"></iframe>

### 290. CMOS 2-Input XNOR Gate

Equivalence gate outputting HIGH when both inputs match.

<iframe src="/electronics-circuits-lab/?circuit=xnor_gate&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="CMOS 2-Input XNOR Gate"></iframe>

### 291. 2-to-1 Transmission Gate MUX

Select line routes either input D₀ or D₁ cleanly to the output node.

<iframe src="/electronics-circuits-lab/?circuit=mux_2to1&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="2-to-1 Transmission Gate MUX"></iframe>

### 292. Binary Half-Adder Logic

Generates Sum = A⊕B and Carry = A·B for fundamental ALU arithmetic.

<iframe src="/electronics-circuits-lab/?circuit=half_adder&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Binary Half-Adder Logic"></iframe>

### 293. Binary Full-Adder Stage

Adds A + B + C_in producing Sum and Carry-Out for rippled multi-bit adders.

<iframe src="/electronics-circuits-lab/?circuit=full_adder&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Binary Full-Adder Stage"></iframe>

### 294. T Flip-Flop Frequency Divider

Toggles Q on every clock edge to divide input clock frequency by 2.

<iframe src="/electronics-circuits-lab/?circuit=t_flipflop&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="T Flip-Flop Frequency Divider"></iframe>

### 295. JK Flip-Flop State Element

Universal clocked latch supporting Hold, Set, Reset, and Toggle modes.

<iframe src="/electronics-circuits-lab/?circuit=jk_flipflop&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="JK Flip-Flop State Element"></iframe>

### 296. 4-Bit Asynchronous Ripple Counter

Cascaded toggle stages count 0–15 dividing clock by 2, 4, 8, and 16.

<iframe src="/electronics-circuits-lab/?circuit=ripple_cnt&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4-Bit Asynchronous Ripple Counter"></iframe>

### 297. SISO Serial Shift Register

Delays serial bitstream by N synchronous clock cycles.

<iframe src="/electronics-circuits-lab/?circuit=shift_reg&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="SISO Serial Shift Register"></iframe>

### 298. RC Monostable One-Shot

Generates a fixed-width pulse t_w ≈ 0.7·R·C on every trigger edge.

<iframe src="/electronics-circuits-lab/?circuit=oneshot_rc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="RC Monostable One-Shot"></iframe>

### 299. Crystal Clock Distribution Buffer

Cleanly squares sinusoidal crystal signals for multi-IC clock fans.

<iframe src="/electronics-circuits-lab/?circuit=xtal_buf&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Crystal Clock Distribution Buffer"></iframe>

### 300. Open-Drain I²C Pull-Up Rise

Illustrates bus capacitance and pull-up resistor trade-off on SDA/SCL rise time.

<iframe src="/electronics-circuits-lab/?circuit=i2c_pullup&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Open-Drain I²C Pull-Up Rise"></iframe>

### 301. RS-485 Differential Bus Driver

Balanced twisted-pair signaling rejects common-mode industrial ground noise.

<iframe src="/electronics-circuits-lab/?circuit=rs485_drv&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="RS-485 Differential Bus Driver"></iframe>

### 302. CAN Bus 120 Ω Split Termination

Dual 60 Ω resistors with center cap stabilize high-speed automotive bus edges.

<iframe src="/electronics-circuits-lab/?circuit=can_term&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="CAN Bus 120 Ω Split Termination"></iframe>

### 303. 2-Bit Parallel Flash ADC

Three simultaneous comparators encode analog voltage in a single clock cycle.

<iframe src="/electronics-circuits-lab/?circuit=flash_adc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="2-Bit Parallel Flash ADC"></iframe>

### 304. 1-Bit Sigma-Delta Modulator

Oversampled noise-shaping bitstream averages cleanly to the analog input level.

<iframe src="/electronics-circuits-lab/?circuit=sd_mod1&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="1-Bit Sigma-Delta Modulator"></iframe>


### 305. Tapered CMOS Inverter Buffer

Progressive W/L scaling minimizes propagation delay driving heavy load caps.

<iframe src="/electronics-circuits-lab/?circuit=cmos_buf_chain&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Tapered CMOS Inverter Buffer"></iframe>

### 306. CMOS Schmitt-Trigger NAND

Hysteretic inputs clean up slow-rising RC ramps into crisp digital edges.

<iframe src="/electronics-circuits-lab/?circuit=schmitt_nand&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="CMOS Schmitt-Trigger NAND"></iframe>

### 307. Tri-State Bus Driver Buffer

Enable pin puts output into Hi-Z for shared parallel data buses.

<iframe src="/electronics-circuits-lab/?circuit=tristate_buf&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Tri-State Bus Driver Buffer"></iframe>

### 308. Open-Collector Wired-AND Bus

Multiple open-drain outputs share a single pull-up resistor without contention.

<iframe src="/electronics-circuits-lab/?circuit=open_coll_and&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Open-Collector Wired-AND Bus"></iframe>

### 309. 4-to-1 Digital Multiplexer

Two select bits route one of four parallel data channels to output Y.

<iframe src="/electronics-circuits-lab/?circuit=mux_4to1&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4-to-1 Digital Multiplexer"></iframe>

### 310. 2-to-4 Active-High Decoder

Asserts exactly one of four output lines matching the 2-bit address.

<iframe src="/electronics-circuits-lab/?circuit=dec_2to4&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="2-to-4 Active-High Decoder"></iframe>

### 311. 4-to-2 Priority Encoder

Outputs binary index of the highest-priority active interrupt request.

<iframe src="/electronics-circuits-lab/?circuit=prio_enc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4-to-2 Priority Encoder"></iframe>

### 312. 4-Bit Magnitude Comparator

Evaluates A > B, A = B, or A < B across two 4-bit binary words.

<iframe src="/electronics-circuits-lab/?circuit=mag_comp4&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4-Bit Magnitude Comparator"></iframe>

### 313. 4-Bit Ripple-Carry Adder

Cascaded full adders compute 4-bit sum with carry propagation delay.

<iframe src="/electronics-circuits-lab/?circuit=rca_4bit&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4-Bit Ripple-Carry Adder"></iframe>

### 314. 4-Bit Carry-Lookahead Block

Generate/Propagate logic computes carries in parallel for fast ALUs.

<iframe src="/electronics-circuits-lab/?circuit=cla_4bit&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4-Bit Carry-Lookahead Block"></iframe>

### 315. Master-Slave Clocked SR Latch

Dual-stage gating prevents race-around glitches during clock-high pulses.

<iframe src="/electronics-circuits-lab/?circuit=sr_ms_latch&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Master-Slave Clocked SR Latch"></iframe>

### 316. 4-Stage Johnson Ring Counter

Twisted feedback creates 8 glitch-free decoded timing states.

<iframe src="/electronics-circuits-lab/?circuit=johnson_cnt&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4-Stage Johnson Ring Counter"></iframe>

### 317. 4-Bit LFSR PRBS Generator

XOR-fed shift register produces maximal-length 15-state pseudo-random bits.

<iframe src="/electronics-circuits-lab/?circuit=lfsr_prbs&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4-Bit LFSR PRBS Generator"></iframe>

### 318. Synchronous Up/Down Counter

Common clock eliminates ripple skew while counting up or down on DIR.

<iframe src="/electronics-circuits-lab/?circuit=sync_updown&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Synchronous Up/Down Counter"></iframe>

### 319. Retriggerable Monostable 74HC123

Extends output pulse cleanly whenever a new trigger arrives before timeout.

<iframe src="/electronics-circuits-lab/?circuit=mono_74123&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Retriggerable Monostable 74HC123"></iframe>

### 320. Single-Gate Schmitt Astable Osc

One hysteretic inverter plus R and C forms the simplest square-wave clock.

<iframe src="/electronics-circuits-lab/?circuit=schmitt_astab&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Single-Gate Schmitt Astable Osc"></iframe>

### 321. Window Watchdog Reset Timer

Triggers MCU reset if heartbeat kicks arrive too slowly or too fast.

<iframe src="/electronics-circuits-lab/?circuit=watchdog_rc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Window Watchdog Reset Timer"></iframe>

### 322. Power-On Reset (POR) Supervisor

Holds active-low RESET until supply rail stabilizes above threshold.

<iframe src="/electronics-circuits-lab/?circuit=por_reset&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Power-On Reset (POR) Supervisor"></iframe>

### 323. Bidirectional MOSFET Level Shifter

Single NMOS translates open-drain 1.8 V / 3.3 V / 5 V I²C lines safely.

<iframe src="/electronics-circuits-lab/?circuit=mos_lvlshift&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Bidirectional MOSFET Level Shifter"></iframe>

### 324. SPI Series Source Termination

33 Ω damping resistor eliminates overshoot ringing on fast SCLK/MOSI traces.

<iframe src="/electronics-circuits-lab/?circuit=spi_series_t&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="SPI Series Source Termination"></iframe>

### 325. Opto-Isolated UART Interface

Phototransistor isolator breaks ground loops on industrial serial links.

<iframe src="/electronics-circuits-lab/?circuit=uart_opto&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Opto-Isolated UART Interface"></iframe>

### 326. 4–20 mA Industrial Current Loop

Immune to voltage drop over kilometer-long factory sensor cables.

<iframe src="/electronics-circuits-lab/?circuit=loop_4_20ma&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4–20 mA Industrial Current Loop"></iframe>

### 327. 8-Bit R-2R Ladder DAC

Only two resistor values synthesize 256 monotonic analog voltage steps.

<iframe src="/electronics-circuits-lab/?circuit=r2r_8bit&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="8-Bit R-2R Ladder DAC"></iframe>

### 328. 4-Bit Binary-Weighted DAC

Powers-of-two input resistors sum directly into an inverting op-amp.

<iframe src="/electronics-circuits-lab/?circuit=bin_w_dac&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4-Bit Binary-Weighted DAC"></iframe>

### 329. Dual-Slope Integrating ADC

Integrates input for fixed T₁ then de-integrates to reject 50/60 Hz hum.

<iframe src="/electronics-circuits-lab/?circuit=dual_slope_adc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Dual-Slope Integrating ADC"></iframe>

### 330. 1.5-Bit Pipeline ADC Stage

Multiplies residue by 2× with digital error correction for MSPS conversion.

<iframe src="/electronics-circuits-lab/?circuit=pipe_adc_15&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="1.5-Bit Pipeline ADC Stage"></iframe>

### 331. Low-Side PWM DC Motor Driver

Freewheeling diode + MOSFET PWM controls DC motor speed efficiently.

<iframe src="/electronics-circuits-lab/?circuit=pwm_motor&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Low-Side PWM DC Motor Driver"></iframe>

### 332. Microstepping Sine/Cosine Coil

Dual H-bridge currents trace smooth sinusoidal steps for quiet positioning.

<iframe src="/electronics-circuits-lab/?circuit=stepper_u&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Microstepping Sine/Cosine Coil"></iframe>

### 333. Quadrature Encoder A/B Decoder

90°-shifted pulse trains determine both rotation speed and direction.

<iframe src="/electronics-circuits-lab/?circuit=quad_enc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Quadrature Encoder A/B Decoder"></iframe>

### 334. Single-Pin Resistor-Ladder Keypad

Maps multiple pushbuttons to distinct ADC voltage bands on one MCU pin.

<iframe src="/electronics-circuits-lab/?circuit=keypad_adc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Single-Pin Resistor-Ladder Keypad"></iframe>

### 335. RC + Schmitt Debounce Gate

Combines RC glitch filtering with crisp hysteresis for zero double-triggers.

<iframe src="/electronics-circuits-lab/?circuit=debounce_sch&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="RC + Schmitt Debounce Gate"></iframe>

### 336. Charge-Pump Frequency-to-Voltage

Converts tachometer pulse rate linearly into a proportional DC voltage.

<iframe src="/electronics-circuits-lab/?circuit=f_to_v&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Charge-Pump Frequency-to-Voltage"></iframe>

### 337. 256-Tap Digital Potentiometer

SPI/I²C wiper register sets programmable voltage division cleanly.

<iframe src="/electronics-circuits-lab/?circuit=digipot_div&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="256-Tap Digital Potentiometer"></iframe>

### 338. Glitch-Free Dual Clock Switch

Synchronized flip-flops switch between two asynchronous clocks without runts.

<iframe src="/electronics-circuits-lab/?circuit=clk_mux_gf&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Glitch-Free Dual Clock Switch"></iframe>


## RF & Oscillators

### 339. L-Network Impedance Match (50 Ω → 200 Ω at 10 MHz)

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=lmatch&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory & Key Equations

To match a lower resistance R<sub>S</sub> to a higher resistance R<sub>L</sub> (R<sub>L</sub> > R<sub>S</sub>), place the **shunt** reactance across the larger resistance (R<sub>L</sub>) and the **series** reactance adjacent to the smaller resistance (R<sub>S</sub>). The required quality factor Q and reactances are:

$$
\begin{aligned}
Q = \sqrt{\frac{R_L}{R_S} - 1} \\
X_S = Q\,R_S \\
X_P = \frac{R_L}{Q}
\end{aligned}
$$

For the low-pass L-section (series inductor L, shunt capacitor C) matching 50 Ω → 200 Ω at f<sub>0</sub> = 10 MHz:

$$
\begin{aligned}
Q = \sqrt{\frac{200}{50} - 1} = \sqrt{3} = 1.732 \\
L = \frac{Q\,R_S}{2\pi f_0} = \mathbf{1.38\ \mu\text{H}} \\
C = \frac{1}{2\pi f_0 (R_L / Q)} = \mathbf{138\text{ pF}}
\end{aligned}
$$

#### LTspice Netlist (`rf_l_match_10mhz.cir`)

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

#### Python Simulation (Input Impedance, Return Loss S<sub>11</sub> & Insertion Loss)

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

#### Practical Industry Applications

- **RF Power Amplifier & LNA Front Ends:** Matches low-impedance PA outputs (5--15 Ω) to 50 Ω antennas while suppressing harmonics via the low-pass L-topology.
- **Automotive GNSS, Cellular & Key-Fob (433/868 MHz) Antennas:** Tunes PCB trace/chip antennas to 50 Ω to maximize radiated power and minimize VSWR reflections.
- **13.56 MHz NFC / RFID & ISM Transceivers:** Classic low-pass L/Pi matching between transceiver differential pins and loop antennas.

#### Practice Problems (RF Design & GATE)

1. **50 Ω to 250 Ω Match at 50 MHz:** Design a low-pass L-network (DC-passing) to match R<sub>S</sub> = 50 Ω to R<sub>L</sub> = 250 Ω at f<sub>0</sub> = 50 MHz.  
   *Answer:* Q = √(250/50 - 1) = <strong>2</strong>; X<sub>S</sub> = 100 Ω ⇒ L = <strong>318.3 nH</strong>; X<sub>P</sub> = 250/2 = 125 Ω ⇒ C = <strong>25.46 pF</strong>.
2. **Low-Pass vs. High-Pass L-Network Choice:** When should you choose a series-C / shunt-L (high-pass) L-network instead of series-L / shunt-C (low-pass)?  
   *Answer:* Choose **low-pass** to attenuate RF harmonics and pass DC bias; choose **high-pass** when you need DC blocking between stages or want to shunt low-frequency ESD/hum to ground.
3. **Why Shunt Goes on the Larger Resistance:** Why must the shunt element always connect across the higher resistance (R<sub>L</sub> > R<sub>S</sub>) in a 2-element L-network?  
   *Answer:* Adding a shunt reactance to R<sub>L</sub> transforms its equivalent series resistance *downward* by R<sub>L</sub>/(1 + Q<sup>2</sup>) = R<sub>S</sub>; putting the shunt on R<sub>S</sub> would lower it even further, moving away from R<sub>L</sub>.
4. **Bandwidth & Loaded Q:** Estimate the approximate −3 dB fractional bandwidth of the 50 Ω → 200 Ω L-network at 10 MHz (Q = 1.732).  
   *Answer:* For a matched L-section, loaded Q<sub>L</sub> = Q/2 = 0.866, giving BW ≈ f<sub>0</sub> / Q<sub>L</sub> ≈ <strong>11.5 MHz</strong> (broadband match).
5. **Independent Q Control:** Why can't a 2-element L-network set both impedance ratio and bandwidth independently, and what topology solves this?  
   *Answer:* In an L-network, Q = √(R<sub>L</sub>/R<sub>S</sub> - 1) is fixed strictly by the resistance ratio. Using a 3-element **Pi** or **T** network introduces a virtual intermediate resistance, allowing independent choice of higher Q (narrower bandwidth / stronger harmonic rejection).

---

### 340. 10 MHz Colpitts LC Oscillator (BJT)

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=colpitts&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory & Key Equations

A **Colpitts oscillator** uses a capacitive voltage divider (C<sub>1</sub>, C<sub>2</sub>) in parallel with an inductor L to form a π-network resonant tank that supplies 180° of phase shift at resonance (combining with the 180° inversion of a common-emitter BJT to satisfy the **Barkhausen 360° phase criterion**):

$$
\begin{aligned}
C_{\text{eq}} = \frac{C_1 C_2}{C_1 + C_2} \\
f_0 = \frac{1}{2\pi\sqrt{L\,C_{\text{eq}}}}
\end{aligned}
$$


$$
\begin{aligned}
C_{\text{eq}} = 110\text{ pF} \\
f_0 = \frac{1}{2\pi\sqrt{2.2\times 10^{-6}\times 110\times 10^{-12}}} = \mathbf{10.23\text{ MHz}}
\end{aligned}
$$

For oscillation startup, the loop gain must satisfy |A<sub>v</sub> β| ≥ 1, requiring minimum BJT gain h<sub>fe</sub> ≥ (C<sub>1</sub>)/(C<sub>2</sub>) (or g<sub>m</sub> R<sub>tank</sub> ≥ (C<sub>1</sub>)/(C<sub>2</sub>)).

#### LTspice Netlist (`colpitts_10mhz.cir`)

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

#### Python Simulation (Tank Resonance, Phase Shift & Startup Sweep)

```python
import numpy as np
import matplotlib.pyplot as plt

L = 2.2e-6
C1, C2 = 220e-12, 220e-12
R_loss = 2.0  # Series coil ESR + tank loading

Ceq = (C1 * C2) / (C1 + C2)
f0 = 1 / (2 * np.pi * np.sqrt(L * Ceq))
print(f"Ceq = {Ceq*1e12:.1f} pF | Ideal f0 = {f0/1e6:.3f} MHz | Min Gain Ratio C1/C2 = {C1/C2:.2f}")

# Feedback network transfer ratio Beta(jw) = V_C2 / V_C1 across 5–15 MHz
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

#### Practical Industry Applications

- **RF Local Oscillators (LO) & VCOs:** Core topology inside FM/VHF receivers, 433/868 MHz ISM transmitters, and varactor-tuned Voltage-Controlled Oscillators (VCOs).
- **Quartz Crystal Oscillators (Pierce / Colpitts Crystal):** Replacing L with a quartz crystal operating in its inductive region yields ppm-level clock references for MCUs, Automotive Ethernet PHYs, and SoCs.
- **RF Test & Signal Generators:** Preferred over Hartley oscillators above ~1 MHz because capacitors have lower parasitics and simpler tap ratios than tapped inductors.

#### Practice Problems (GATE ECE & RF Interview)

1. **Oscillation Frequency (GATE ECE Pattern):** A Colpitts oscillator uses L = 2.2 µH, C<sub>1</sub> = 220 pF, and C<sub>2</sub> = 220 pF. Calculate the resonant frequency f<sub>0</sub>.  
   *Answer:* C<sub>eq</sub> = 110 pF ⇒ f<sub>0</sub> = (1)/(2π√(2.2× 10<sup>-6)× 110× 10^-12)</sup> = <strong>10.23 MHz</strong>.
2. **Barkhausen Gain Criterion:** If C<sub>1</sub> = 100 pF and C<sub>2</sub> = 500 pF in a Colpitts oscillator, what is the minimum amplifier voltage gain |A<sub>v</sub>| required to sustain oscillations?  
   *Answer:* Feedback fraction β = C<sub>1</sub>/C<sub>2</sub> = 100/500 = 0.2 ⇒ |A<sub>v</sub>| ≥ C<sub>2</sub>/C<sub>1</sub> = <strong>5</strong> (in practice design for 2--3× margin for reliable startup).
3. **Why Colpitts Beats Hartley at VHF/UHF:** Why is the Colpitts topology preferred over the Hartley oscillator at high frequencies (>10 MHz)?  
   *Answer:* Colpitts uses a single un-tapped inductor and two capacitors (which absorb transistor junction capacitances C<sub>be</sub>, C<sub>ce</sub> cleanly), avoiding the mutual-inductance tolerances and stray inter-winding capacitance of tapped coils.
4. **Effect of Transistor Parasitic Capacitance:** In a 10 MHz BJT Colpitts oscillator, how do C<sub>be</sub> and C<sub>ce</sub> affect the measured oscillation frequency compared to the ideal formula?  
   *Answer:* They appear in parallel with C<sub>1</sub> and C<sub>2</sub>, increasing C<sub>eq</sub> and pulling the actual oscillation frequency **slightly lower** than the ideal f<sub>0</sub>.
5. **Amplitude Limiting Mechanism:** If a Colpitts oscillator starts with loop gain |A<sub>v</sub> β| = 2 > 1, why doesn't the output voltage grow to infinity?  
   *Answer:* As amplitude grows, transistor nonlinearity (compression/cutoff on peaks) reduces the effective large-signal transconductance G<sub>m</sub> until |A<sub>v</sub> β| = 1 in steady state.

### 341. Hartley LC Oscillator (Tapped Inductor)

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=hartley&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
f_0 = \frac{1}{2\pi\sqrt{(L_1 + L_2)\,C}}
$$

### 342. RC Phase-Shift Oscillator

#### Interactive Circuit Simulation

<div style="margin:1.2rem 0; border-radius:12px; overflow:hidden; border:1px solid rgba(148,163,184,0.32); background:rgba(255,255,255,0.48); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); transition:background 0.2s ease, border-color 0.2s ease;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=phaseshift&embed=1&v=26" allowtransparency="true" allowfullscreen style="width:100%; height: 620px; border:0; display:block; margin:0; background:transparent;" loading="lazy" scrolling="no"></iframe>
</div>

#### Theory

$$
f_0 = \frac{1}{2\pi\sqrt{6}\,R C}, \qquad |A_v| \ge 29
$$

### 343. RF Pi-Network Impedance Match

Classic C₁–L–C₂ low-pass Pi-network matching RF stages while rejecting higher-order harmonics.

<iframe src="/electronics-circuits-lab/?circuit=pifilter&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 344. RF T-Network Impedance Match

Series L₁ – shunt C – series L₂ RF T-network matching stage with 3rd-order low-pass harmonic attenuation.

<iframe src="/electronics-circuits-lab/?circuit=lc_tmatch&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 345. Twin-T 60 Hz Notch Filter

Passive dual-T RC network canceling opposite-phase signals to carve a sharp −38 dB notch at f₀.

<iframe src="/electronics-circuits-lab/?circuit=twin_t&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 346. Pierce Crystal Oscillator

Quartz-stabilized CMOS clock oscillator generating a sub-50 ppm stable reference waveform.

<iframe src="/electronics-circuits-lab/?circuit=crystal_osc&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 347. Wilkinson 2-Way RF Power Divider

Quarter-wave RF power splitter providing equal −3 dB division and isolated output ports.

<iframe src="/electronics-circuits-lab/?circuit=wilkinson&embed=1&v=26" style="width:100%;height:620px;border:0;border-radius:10px;background:transparent;" loading="lazy"></iframe>

### 348. Lattice LC RF Balun

Symmetric LC lattice splits an unbalanced feed into equal-amplitude ±90° differential outputs.

<iframe src="/electronics-circuits-lab/?circuit=balun_lc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Lattice LC RF Balun"></iframe>

### 349. RF AM Envelope Detector

Series diode and RC tank recover baseband modulation from an AM RF carrier.

<iframe src="/electronics-circuits-lab/?circuit=diode_det&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="RF AM Envelope Detector"></iframe>

### 350. Bridged-T RF Notch Filter

Single-ground bridged-T network creates a deep, narrowband RF rejection notch.

<iframe src="/electronics-circuits-lab/?circuit=notch_bridge_t&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Bridged-T RF Notch Filter"></iframe>

### 351. Varactor-Tuned LC VCO

Reverse-bias tuning voltage shifts junction capacitance to sweep oscillator frequency.

<iframe src="/electronics-circuits-lab/?circuit=varactor_vco&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Varactor-Tuned LC VCO"></iframe>

### 352. Quarter-Wave Stub Transformer

λ/4 transmission line section of Z_m = √(Z₀Z_L) matches load impedance at f₀.

<iframe src="/electronics-circuits-lab/?circuit=tline_stub&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Quarter-Wave Stub Transformer"></iframe>

### 353. Clapp LC RF Oscillator

Series tuning cap minimizes stray transistor capacitance for higher stability.

<iframe src="/electronics-circuits-lab/?circuit=clapp_osc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Clapp LC RF Oscillator"></iframe>

### 354. Armstrong Tickler-Coil Oscillator

Transformer-coupled feedback sustains sinusoidal oscillation in LC tank.

<iframe src="/electronics-circuits-lab/?circuit=armstrong_osc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Armstrong Tickler-Coil Oscillator"></iframe>

### 355. 4-Stage RC Phase-Shift Ladder

Cascaded RC sections deliver 180° lag to sustain low-frequency oscillation.

<iframe src="/electronics-circuits-lab/?circuit=rc_ladder_osc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="4-Stage RC Phase-Shift Ladder"></iframe>

### 356. LC-Pi Harmonic Low-Pass Trap

Third-order passive matching tank attenuates 2nd and 3rd transmitter harmonics.

<iframe src="/electronics-circuits-lab/?circuit=lc_pi_trap&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="LC-Pi Harmonic Low-Pass Trap"></iframe>

### 357. Quarter-Wave Band-Stop Stub

Open-circuited λ/4 stub shorts target interference frequency cleanly to ground.

<iframe src="/electronics-circuits-lab/?circuit=stub_bs&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Quarter-Wave Band-Stop Stub"></iframe>

### 358. LNA Noise-Optimal Input Match

L-section reactive network balances gain and minimum noise figure Γ_opt.

<iframe src="/electronics-circuits-lab/?circuit=lna_match&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="LNA Noise-Optimal Input Match"></iframe>

### 359. Double-Balanced Diode Ring Mixer

Outputs sum and difference IF frequencies while isolating RF and LO ports.

<iframe src="/electronics-circuits-lab/?circuit=ring_mixer&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Double-Balanced Diode Ring Mixer"></iframe>

### 360. Gilbert Cell Active Mixer

Analog IC differential core multiplies RF and LO signals with conversion gain.

<iframe src="/electronics-circuits-lab/?circuit=gilbert_cell&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Gilbert Cell Active Mixer"></iframe>

### 361. Broadband 50 Ω RF Step Pad

Switched precision attenuator protects spectrum analyzers from high-power signals.

<iframe src="/electronics-circuits-lab/?circuit=rf_step_pad&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Broadband 50 Ω RF Step Pad"></iframe>

### 362. Wilkinson 3-Way Power Divider

Equal −4.77 dB three-way split with isolated star-resistor matching.

<iframe src="/electronics-circuits-lab/?circuit=wilk_3way&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Wilkinson 3-Way Power Divider"></iframe>

### 363. RF Directional Coupler

Samples forward wave energy cleanly with high directivity against reflections.

<iframe src="/electronics-circuits-lab/?circuit=dir_coupler&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="RF Directional Coupler"></iframe>

### 364. RF LP/HP Frequency Diplexer

Splits a shared antenna feed simultaneously into low-band and high-band paths.

<iframe src="/electronics-circuits-lab/?circuit=diplexer_rf&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="RF LP/HP Frequency Diplexer"></iframe>

### 365. RF Bias-Tee DC Feed Network

Combines DC bias via inductor and RF signal via DC-blocking capacitor.

<iframe src="/electronics-circuits-lab/?circuit=bias_tee&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="RF Bias-Tee DC Feed Network"></iframe>

### 366. 50 Ω Microstrip Transmission Line

Phase delay and characteristic impedance model across PCB substrate width.

<iframe src="/electronics-circuits-lab/?circuit=microstrip_50&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="50 Ω Microstrip Transmission Line"></iframe>

### 367. SAW Band-Pass RF Filter Model

Ultra-steep acoustic resonator skirt rejects adjacent cellular/ISM interferers.

<iframe src="/electronics-circuits-lab/?circuit=saw_filter&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="SAW Band-Pass RF Filter Model"></iframe>

### 368. PLL Charge-Pump Loop Filter

Second-order passive RC loop sets settling time and phase margin of a synthesizer.

<iframe src="/electronics-circuits-lab/?circuit=pll_loop&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="PLL Charge-Pump Loop Filter"></iframe>

### 369. Butler Common-Base Crystal Osc

Excites overtone quartz crystals reliably in the 20–150 MHz VHF band.

<iframe src="/electronics-circuits-lab/?circuit=butler_osc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Butler Common-Base Crystal Osc"></iframe>

### 370. Seiler Capacitively-Tuned Osc

High-Q Colpitts derivative decoupled from transistor bias for wide tuning.

<iframe src="/electronics-circuits-lab/?circuit=seiler_osc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Seiler Capacitively-Tuned Osc"></iframe>

### 371. Vackář Ultra-Stable VFO

Maintains flat output amplitude across wide HF/VHF tuning bands.

<iframe src="/electronics-circuits-lab/?circuit=vackar_osc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Vackář Ultra-Stable VFO"></iframe>

### 372. Franklin 2-Stage High-Q Osc

Tiny pF coupling caps leave the LC tank virtually unloaded for low drift.

<iframe src="/electronics-circuits-lab/?circuit=franklin_osc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Franklin 2-Stage High-Q Osc"></iframe>

### 373. Meissner Coupled-Coil Oscillator

Mutual inductance feedback sustains oscillation across resonant LC primary.

<iframe src="/electronics-circuits-lab/?circuit=meissner_osc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Meissner Coupled-Coil Oscillator"></iframe>

### 374. Pierce BJT Crystal Oscillator

Grounded-emitter crystal loop delivering clean low-phase-noise clocks.

<iframe src="/electronics-circuits-lab/?circuit=pierce_bjt&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Pierce BJT Crystal Oscillator"></iframe>

### 375. JFET Colpitts Low-Noise VFO

High-Z JFET gate minimizes tank loading for crisp amateur-band VFOs.

<iframe src="/electronics-circuits-lab/?circuit=colpitts_jfet&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="JFET Colpitts Low-Noise VFO"></iframe>

### 376. MOSFET Hartley Tapped-L Osc

Tapped tank inductor drives MOSFET gate with strong reliable startup.

<iframe src="/electronics-circuits-lab/?circuit=hartley_mos&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="MOSFET Hartley Tapped-L Osc"></iframe>

### 377. UJT Sawtooth Relaxation Osc

Negative-resistance emitter fires periodically to generate trigger pulses.

<iframe src="/electronics-circuits-lab/?circuit=ujt_relax&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="UJT Sawtooth Relaxation Osc"></iframe>

### 378. Quadrature Sine/Cosine Oscillator

Dual-integrator loop generates precision 90°-shifted I and Q carriers.

<iframe src="/electronics-circuits-lab/?circuit=quad_iq_osc&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Quadrature Sine/Cosine Oscillator"></iframe>

### 379. 5th-Order Chebyshev RF LPF

Steep LC ladder suppresses transmitter harmonics above 30 MHz.

<iframe src="/electronics-circuits-lab/?circuit=cheby5_rf_lp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="5th-Order Chebyshev RF LPF"></iframe>

### 380. 5th-Order Chebyshev RF HPF

Blocks strong AM broadcast interference ahead of VHF receivers.

<iframe src="/electronics-circuits-lab/?circuit=cheby5_rf_hp&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="5th-Order Chebyshev RF HPF"></iframe>

### 381. Coupled-Line Microstrip BPF

Parallel λ/4 coupled resonators form compact PCB microwave band-pass filters.

<iframe src="/electronics-circuits-lab/?circuit=coupled_bpf&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Coupled-Line Microstrip BPF"></iframe>

### 382. Interdigital Cavity RF Filter

Alternating grounded λ/4 rods deliver high-Q low-loss microwave filtering.

<iframe src="/electronics-circuits-lab/?circuit=interdig_bpf&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Interdigital Cavity RF Filter"></iframe>

### 383. 180° Rat-Race Hybrid Coupler

1.5λ ring produces simultaneous Sum (0°) and Difference (180°) RF outputs.

<iframe src="/electronics-circuits-lab/?circuit=rat_race&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="180° Rat-Race Hybrid Coupler"></iframe>

### 384. 90° Branch-Line Quadrature Hybrid

Splits RF power equally with 90° phase shift for balanced amps and I/Q mixers.

<iframe src="/electronics-circuits-lab/?circuit=branch_line&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="90° Branch-Line Quadrature Hybrid"></iframe>

### 385. 3 dB Interdigitated Lange Coupler

Multi-finger coupled microstrip achieves octave-wide 90° RF coupling.

<iframe src="/electronics-circuits-lab/?circuit=lange_cpl&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="3 dB Interdigitated Lange Coupler"></iframe>

### 386. Guanella 1:1 Current Balun

Transmission-line ferrite choke forces equal-and-opposite dipole currents.

<iframe src="/electronics-circuits-lab/?circuit=guanella_bal&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Guanella 1:1 Current Balun"></iframe>

### 387. Ruthroff 4:1 Voltage Balun

Compact bifilar transformer steps 50 Ω coax cleanly up to 200 Ω balanced.

<iframe src="/electronics-circuits-lab/?circuit=ruthroff_bal&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Ruthroff 4:1 Voltage Balun"></iframe>

### 388. Wideband Marchand Microstrip Balun

Dual coupled λ/4 sections deliver decade-wide differential RF balance.

<iframe src="/electronics-circuits-lab/?circuit=marchand_bal&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Wideband Marchand Microstrip Balun"></iframe>

### 389. Doherty Load-Modulated RF PA

Main + peaking amplifiers preserve high efficiency at 6 dB output back-off.

<iframe src="/electronics-circuits-lab/?circuit=doherty_pa&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Doherty Load-Modulated RF PA"></iframe>

### 390. Class-E Zero-Voltage-Switch PA

Shunt-tuned switching network achieves >85% drain efficiency at RF.

<iframe src="/electronics-circuits-lab/?circuit=classe_pa&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Class-E Zero-Voltage-Switch PA"></iframe>

### 391. Class-F Harmonic-Shaped RF PA

Shorting even harmonics and opening odd harmonics squares drain voltage.

<iframe src="/electronics-circuits-lab/?circuit=classf_pa&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Class-F Harmonic-Shaped RF PA"></iframe>

### 392. PIN-Diode SPST RF Switch

DC forward bias turns PIN diode into low-Ω RF short; reverse bias isolates.

<iframe src="/electronics-circuits-lab/?circuit=pin_switch&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="PIN-Diode SPST RF Switch"></iframe>

### 393. PIN-Diode Variable RF Attenuator

Continuous DC bias current smoothly varies RF attenuation across 30 dB.

<iframe src="/electronics-circuits-lab/?circuit=pin_atten&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="PIN-Diode Variable RF Attenuator"></iframe>

### 394. RF Logarithmic Power Detector

Successive-detection stages map −60 to 0 dBm RF power linearly to DC volts.

<iframe src="/electronics-circuits-lab/?circuit=rf_log_det&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="RF Logarithmic Power Detector"></iframe>

### 395. Superheterodyne 10.7 MHz IF Strip

Double-tuned IF transformers deliver crisp adjacent-channel selectivity.

<iframe src="/electronics-circuits-lab/?circuit=superhet_if&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Superheterodyne 10.7 MHz IF Strip"></iframe>

### 396. Hartley Image-Reject RF Mixer

Quadrature LO and IF phase shift cancel unwanted image band by >30 dB.

<iframe src="/electronics-circuits-lab/?circuit=ir_mixer&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Hartley Image-Reject RF Mixer"></iframe>

### 397. Costas Loop BPSK Demodulator

Dual I/Q mixers recover carrier phase directly from suppressed-carrier BPSK.

<iframe src="/electronics-circuits-lab/?circuit=costas_loop&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Costas Loop BPSK Demodulator"></iframe>

### 398. FM Foster-Seeley Discriminator

Phase-shifted dual-diode transformer generates classic S-curve FM demodulation.

<iframe src="/electronics-circuits-lab/?circuit=foster_seeley&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="FM Foster-Seeley Discriminator"></iframe>

### 399. FM Ratio Detector Demodulator

Inherent amplitude limiting suppresses AM noise without a separate limiter stage.

<iframe src="/electronics-circuits-lab/?circuit=ratio_det&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="FM Ratio Detector Demodulator"></iframe>

### 400. Type-II 3rd-Order PLL Loop

Extra pole suppresses reference spurs while holding zero steady-state phase error.

<iframe src="/electronics-circuits-lab/?circuit=pll_type2&v=26" width="100%" height="560" style="border:0;background:transparent;" loading="lazy" title="Type-II 3rd-Order PLL Loop"></iframe>
