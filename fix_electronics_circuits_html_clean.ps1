$ErrorActionPreference = "Stop"
$repoPath = "C:\Users\adars\Documents\GitHub\adarshsprabhakaran.github.io"
if (-not (Test-Path $repoPath)) {
    throw "Repository folder not found: $repoPath"
}
Set-Location $repoPath

$utf8NoBom = New-Object System.Text.UTF8Encoding $false
$bundleDir = Join-Path $repoPath "content\Techlab\electronics-circuits"
$staticDir = Join-Path $repoPath "static\electronics-circuits-lab"

New-Item -ItemType Directory -Force -Path $bundleDir | Out-Null
New-Item -ItemType Directory -Force -Path $staticDir | Out-Null

# Remove legacy branch-bundle files AND static *_lab.png images (pure HTML/CSS interactive circuits only)
foreach ($stale in @(
    "_index.md", "feature.svg",
    "rc_lab.png", "opamp_lab.png", "buck_lab.png", "bjt_lab.png",
    "classab_lab.png", "classd_lab.png", "lmatch_lab.png", "colpitts_lab.png"
)) {
    $p = Join-Path $bundleDir $stale
    if (Test-Path $p) {
        Remove-Item -Force $p
        Write-Host "Removed static file: $stale" -ForegroundColor Yellow
    }
}

# 1. Keep TechLab 2026 leaf-bundle card thumbnail (feature.png)
$featureB64 = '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'
[System.IO.File]::WriteAllBytes((Join-Path $bundleDir "feature.png"), [Convert]::FromBase64String($featureB64))

# 2. Write clean content/Techlab/electronics-circuits/index.md (zero raw inline $, aligned equations, 8 HTML/CSS simulators)
$indexMd = @'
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

## 1. RC Low-Pass Filter & Transient Response

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);">
  <iframe src="/electronics-circuits-lab/index.html?circuit=rc&embed=1" allowtransparency="true" style="width:100%; height:680px; border:1px solid rgba(15,23,42,0.14); border-radius:8px; display:block; margin:1rem 0; background:rgba(255,255,255,0.62); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);" loading="lazy" scrolling="no"></iframe>
</div>

### Theory & Key Equations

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

### LTspice Netlist (`rc_lowpass.cir`)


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

### Python Simulation (Transient + Bode Plot)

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

### Practical Industry Applications

- **Automotive & Embedded ADC Anti-Aliasing:** Placed ahead of MCU ADC pins (e.g., battery voltage dividers and NTC thermistor inputs) to suppress high-frequency switching noise and prevent aliasing.
- **Switch Debouncing:** Paired with a Schmitt trigger on mechanical pushbuttons to filter 2–5 ms contact bounce before digital GPIO inputs.
- **PWM-to-Analog DAC:** Averages a fixed-frequency microcontroller PWM signal into a smooth DC control voltage for dimmers, fans, and bias references.
- **Audio & Power Rail Filtering:** Removes ultrasonic switching ripple on analog reference rails and sets low-frequency roll-off in passive tone networks.

### Practice Problems (GATE & Analog Interview)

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

## 2. Inverting Op-Amp Amplifier (Gain −10)

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);">
  <iframe src="/electronics-circuits-lab/index.html?circuit=opamp&embed=1" allowtransparency="true" style="width:100%; height:680px; border:1px solid rgba(15,23,42,0.14); border-radius:8px; display:block; margin:1rem 0; background:rgba(255,255,255,0.62); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);" loading="lazy" scrolling="no"></iframe>
</div>

### Theory & Key Equations

With negative feedback and the non-inverting terminal grounded, the inverting node sits at **virtual ground** (v_- ≈ 0 V). Since negligible current enters the op-amp input:

$$
\begin{aligned}
A_v = \frac{V_{out}}{V_{in}} = -\frac{R_f}{R_{in}} \\
Z_{in} \approx R_{in}
\end{aligned}
$$

For a real op-amp with finite Gain-Bandwidth Product (GBW), the closed-loop −3 dB bandwidth depends on the **noise gain** (1 + R<sub>f</sub>/R<sub>in</sub>), not |A<sub>v</sub>|:

$$f_{-3\text{dB}} = \frac{\text{GBW}}{1 + \frac{R_f}{R_{in}}}$$

### LTspice Netlist (`inverting_opamp.cir`)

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

### Python Simulation (Finite GBW & Rail Clipping)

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

### Practical Industry Applications

- **Audio Summing Mixers:** Multiple input channels meet at the virtual ground without loading each other, enabling clean multi-channel automotive and studio audio mixing.
- **Photodiode Transimpedance Amplifiers (TIA):** Removing R<sub>in</sub> turns the stage into a current-to-voltage converter for optical sensors and LiDAR receivers.
- **Sensor Scaling & Attenuation:** Unlike non-inverting amplifiers (|A<sub>v</sub>| ≥ 1), inverting topologies support gains less than 1 to scale high-voltage sensors down to ADC input ranges.
- **Active Integrators & Filters:** Replacing R<sub>f</sub> with a capacitor or parallel R<sub>f</sub> ∥ C<sub>f</sub> forms precision integrators and single-pole active low-pass filters.

### Practice Problems (GATE & Analog Interview)

1. **Basic Gain & Output (GATE Practice):** An ideal inverting op-amp has R<sub>in</sub> = 10 kΩ, R<sub>f</sub> = 100 kΩ, and V<sub>in</sub> = 0.2 V. Find V<sub>out</sub> and the input current I<sub>in</sub>.  
   *Answer:* A<sub>v</sub> = −10 ⇒ V<sub>out</sub> = <strong>-2 V</strong>; I<sub>in</sub> = 0.2 V/10 kΩ = <strong>20 µA</strong>.
2. **Closed-Loop Bandwidth vs. Noise Gain (TI Analog Interview):** An op-amp with GBW = 11 MHz is configured as an inverting amplifier with R<sub>in</sub> = 1 kΩ and R<sub>f</sub> = 10 kΩ. What is its −3 dB bandwidth?  
   *Answer:* Noise gain is 1 + R<sub>f</sub>/R<sub>in</sub> = 11, so f<sub>-3dB</sub> = 11 MHz/11 = <strong>1 MHz</strong> (not 1.1 MHz).
3. **Finite Open-Loop Gain Error (GATE ECE Pattern):** If the op-amp in Problem 1 has a finite DC open-loop gain A<sub>OL</sub> = 1000, calculate the actual closed-loop gain.  
   *Answer:* A<sub>CL</sub> = \frac-R<sub>f</sub>/R<sub>in</sub>1 + (1 + R<sub>f</sub>/R<sub>in</sub>)/A<sub>OL</sub> = (−10)/(1 + 11/1000) = <strong>-9.891</strong> (1.09% gain error).
4. **Input Bias Current Offset Cancellation:** An inverting amplifier uses R<sub>in</sub> = 10 kΩ and R<sub>f</sub> = 90 kΩ. What compensation resistor R<sub>c</sub> should be placed between the non-inverting pin and ground to minimize bias-current offset?  
   *Answer:* R<sub>c</sub> = R<sub>in</sub> ∥ R<sub>f</sub> = (10k× 90k)/(100k) = <strong>9 kΩ</strong>.
5. **Slew-Rate Limiting:** An op-amp with slew rate SR = 0.5 V/µs outputs a 5 V<sub>peak</sub> sine wave. What is the maximum distortion-free full-power bandwidth f<sub>max</sub>?  
   *Answer:* f<sub>max</sub> = (SR)/(2π V<sub>peak)</sub> = (0.5× 10<sup>6</sup>)/(2π × 5) = <strong>15.92 kHz</strong>.

---

## 3. Buck DC-DC Converter (12 V → 5 V, 1 A)

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);">
  <iframe src="/electronics-circuits-lab/index.html?circuit=buck&embed=1" allowtransparency="true" style="width:100%; height:680px; border:1px solid rgba(15,23,42,0.14); border-radius:8px; display:block; margin:1rem 0; background:rgba(255,255,255,0.62); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);" loading="lazy" scrolling="no"></iframe>
</div>

### Theory & Key Equations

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

### LTspice Netlist (`buck_12v_5v.cir`)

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

### Python Simulation (Exact Switched ODE Solver)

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

### Practical Industry Applications

- **Data Center Power Delivery (Microsoft / Google):** 48 V → 12 V and 12 V → 0.8–1.8 V multi-phase synchronous buck Voltage Regulator Modules (VRMs) powering server CPUs, GPUs, and AI accelerators.
- **Automotive ECU & IVI Power Trees:** Wide-input buck regulators stepping 12 V / 24 V battery rails down to 5 V, 3.3 V, and 1.1 V SoC/display rails (surviving load-dump and cold-crank transients).
- **Consumer Electronics & USB-PD:** High-frequency (500 kHz – 2.2 MHz) synchronous buck converters inside laptops, smartphones, and fast chargers for >94% efficiency.

### Practice Problems (GATE EE & TI SLVA477C)

1. **Inductor Volt-Second Balance (GATE EE 2016 Shift 1):** In a steady-state ideal buck converter, the inductor voltage is +30 V during T<sub>on</sub> and −20 V during T<sub>off</sub>. Find the duty cycle D and input voltage V<sub>g</sub>.  
   *Answer:* V<sub>L,off</sub> = -V<sub>o</sub> = −20 V ⇒ V<sub>o</sub> = 20 V; V<sub>g</sub> - V<sub>o</sub> = 30 V ⇒ V<sub>g</sub> = <strong>50 V</strong>; D = 20/50 = <strong>0.4</strong>.
2. **Parallel Interleaved Buck Switch Current (GATE EE 2018 Q.50):** Two identical CCM buck converters in parallel share a 100 V input and 1 Ω load equally with D = 0.5 at 1 kHz. Find the average current through switch S<sub>1</sub>.  
   *Answer:* V<sub>o</sub> = 50 V, I<sub>o</sub> = 50 A, each inductor carries I<sub>L</sub> = 25 A. Switch S<sub>1</sub> conducts only during D, so I<sub>S1,avg</sub> = D I<sub>L</sub> = 0.5 × 25 = <strong>12.5 A</strong>.
3. **Inductor Ripple & CCM Boundary:** A 12 V → 5 V buck converter operates at f<sub>sw</sub> = 100 kHz with L = 100 µH. Find Δ I<sub>L</sub> and the minimum load current to remain in CCM.  
   *Answer:* D = 5/12 = 0.4167 ⇒ Δ I<sub>L</sub> = (5(1 - 0.4167))/(100× 10<sup>-6)× 10<sup>5</sup></sup> = <strong>0.292 A</strong>; I<sub>out,crit</sub> = Δ I<sub>L</sub>/2 = <strong>0.146 A</strong>.
4. **Output Capacitor Sizing (TI SLVA477C):** For the converter in Problem 3, find the minimum ideal capacitance C to keep peak-to-peak output voltage ripple Δ V<sub>out</sub> ≤ 10 mV.  
   *Answer:* C = (Δ I<sub>L</sub>)/(8 f<sub>sw) Δ V_out</sub> = (0.292)/(8 × 10<sup>5</sup> × 0.01) = <strong>36.5 µF</strong> (neglecting ESR).
5. **Diode vs. Synchronous MOSFET Conduction Loss:** At I<sub>out</sub> = 2 A, D = 0.417, compare freewheeling conduction loss between a Schottky diode (V<sub>F</sub> = 0.45 V) and a synchronous MOSFET (R<sub>DS,on</sub> = 20 mΩ).  
   *Answer:* Diode: P<sub>D</sub> = (1-D) V<sub>F</sub> I<sub>out</sub> = 0.583 × 0.45 × 2 = <strong>0.525 W</strong>. Sync MOSFET: P<sub>M</sub> = (1-D) I<sub>out</sub><sup>2</sup> R<sub>DS,on</sub> = 0.583 × 4 × 0.02 = <strong>0.047 W</strong> (>11× lower loss).

---

## 4. Common-Emitter BJT Amplifier (2N3904)

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);">
  <iframe src="/electronics-circuits-lab/index.html?circuit=bjt&embed=1" allowtransparency="true" style="width:100%; height:680px; border:1px solid rgba(15,23,42,0.14); border-radius:8px; display:block; margin:1rem 0; background:rgba(255,255,255,0.62); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);" loading="lazy" scrolling="no"></iframe>
</div>

### Theory & Key Equations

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

### LTspice Netlist (`ce_bjt_amp.cir`)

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

### Python Simulation (Q-Point, Load Line & Midband Gain)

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

### Practical Industry Applications

- **Discrete Audio & Microphone Preamplifiers:** Low-noise voltage gain stages ahead of tone controls and power amplifiers.
- **RF & IF Tuned Amplifiers:** Replacing R<sub>C</sub> with an LC tank (e.g., 10.7 MHz FM IF stage) creates narrowband high-gain RF stages.
- **Sensor & Actuator Front Ends:** Amplifies millivolt transducer outputs or converts logic-level signals into higher-voltage drive swings.

### Practice Problems (Analog Design & GATE)

1. **Q-Point Calculation:** For V<sub>CC</sub> = 9 V, R<sub>1</sub> = 47 kΩ, R<sub>2</sub> = 10 kΩ, R<sub>C</sub> = 3.3 kΩ, R<sub>E</sub> = 1 kΩ, β = 100, V<sub>BE</sub> = 0.7 V, compute I<sub>C</sub> and V<sub>CE</sub>.  
   *Answer:* V<sub>TH</sub> = 1.58 V, R<sub>TH</sub> = 8.25 kΩ ⇒ I<sub>B</sub> = 8.05 µA, I<sub>C</sub> = <strong>0.805 mA</strong>, V<sub>CE</sub> = <strong>5.53 V</strong> (forward-active).
2. **Effect of Emitter Bypass Capacitor:** In Problem 1 with R<sub>L</sub> = 10 kΩ, compare the midband voltage gain A<sub>v</sub> without and with a large bypass capacitor across R<sub>E</sub>.  
   *Answer:* r<sub>e</sub> = 32 Ω, R<sub>C</sub> ∥ R<sub>L</sub> = 2.48 kΩ. Unbypassed: A<sub>v</sub> = −2480/(1000+32) = <strong>-2.40 V/V</strong>. Bypassed: A<sub>v</sub> = −2480/32 = <strong>-77.5 V/V</strong> (higher gain, lower linearity/input impedance).
3. **Bias Stability Rule:** Why is R<sub>TH</sub> \ll (β + 1)R<sub>E</sub> required in voltage-divider biasing?  
   *Answer:* It makes I<sub>C</sub> ≈ (V<sub>TH</sub> - V<sub>BE</sub>)/R<sub>E</sub>, rendering the Q-point nearly independent of device-to-device β variation and temperature drift.
4. **DC Load-Line Limits:** For Problem 1, find the cutoff voltage V<sub>CE,cutoff</sub> and ideal saturation current I<sub>C,sat</sub>.  
   *Answer:* V<sub>CE,cutoff</sub> = V<sub>CC</sub> = <strong>9 V</strong>; I<sub>C,sat</sub> ≈ V<sub>CC</sub>/(R<sub>C</sub> + R<sub>E</sub>) = 9/4.3k = <strong>2.09 mA</strong>.
5. **Low-Frequency Input Corner:** If C<sub>in</sub> = 1 µF feeds the base with R<sub>in,total</sub> = R<sub>s</sub> + (R<sub>TH</sub> ∥ (β+1)(R<sub>E</sub>+r<sub>e</sub>)) ≈ 12.3 kΩ, calculate the lower −3 dB cutoff frequency f<sub>L</sub>.  
   *Answer:* f<sub>L</sub> = (1)/(2π R<sub>in,total) C_in</sub> = (1)/(2π × 12.3× 10<sup>3</sup> × 10<sup>-6)</sup> ≈ <strong>12.9 Hz</strong>.

---

## 5. Class-AB Push-Pull Audio Output Stage

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);">
  <iframe src="/electronics-circuits-lab/index.html?circuit=classab&embed=1" allowtransparency="true" style="width:100%; height:680px; border:1px solid rgba(15,23,42,0.14); border-radius:8px; display:block; margin:1rem 0; background:rgba(255,255,255,0.62); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);" loading="lazy" scrolling="no"></iframe>
</div>

### Theory & Key Equations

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

### LTspice Netlist (`class_ab_output.cir`)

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

### Python Simulation (Class-B Crossover Distortion vs. Class-AB & Efficiency)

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

### Practical Industry Applications

- **Automotive Head-Unit & External Amplifiers:** Legacy and mid-power automotive speaker drivers (e.g., TDA7850 / TDA7388 quad-bridge Class-AB ICs) prized for zero EMI and low THD without output LC filters.
- **Hi-Fi Studio Monitors & Headphone Amplifiers:** Linear output stages where ultra-low Total Harmonic Distortion (THD < 0.01%) and flat phase response matter more than battery life.
- **Op-Amp Output Stages:** Almost every general-purpose and precision operational amplifier internally uses a Class-AB output stage to sink and source load current cleanly.

### Practice Problems (GATE & Audio Engineering)

1. **Purpose of Class-AB Biasing (Standard EC Exam):** Why are two series diodes placed between the bases of a complementary push-pull output stage?  
   *Answer:* To bias both transistors slightly above cutoff (≈ 2 V<sub>BE</sub>), eliminating **crossover distortion** around zero crossings while maintaining higher efficiency than Class A.
2. **Maximum Load Power & Efficiency:** A Class-AB amplifier operates on ± 12 V rails driving an 8 Ω speaker with a maximum undistorted peak swing of 10 V. Find P<sub>L,max</sub> and ideal efficiency η at that swing.  
   *Answer:* P<sub>L,max</sub> = (10<sup>2</sup>)/(2 × 8) = <strong>6.25 W</strong>; η = (π)/(4)(V<sub>p</sub>)/(V<sub>CC)</sub> = 78.54% × (10)/(12) = <strong>65.45%</strong>.
3. **Worst-Case Heatsink Sizing:** For the ± 12 V, 8 Ω stage in Problem 2, calculate the maximum power dissipated in **each** output transistor and the peak output voltage where it occurs.  
   *Answer:* Occurs at V<sub>p</sub> = (2)/(π) V<sub>CC</sub> = <strong>7.64 V</strong>, with P<sub>D,each</sub> = \fracV<sub>CC</sub><sup>2</sup>π<sup>2</sup> R<sub>L</sub> = (144)/(9.87 × 8) = <strong>1.82 W</strong> per transistor.
4. **Thermal Tracking:** Why are the bias diodes (D<sub>1</sub>, D<sub>2</sub>) or a V<sub>BE</sub> multiplier thermally coupled to the output transistors' heatsink?  
   *Answer:* Because V<sub>BE</sub> has a negative temperature coefficient (≈ −2 mV/^°C). As output BJTs heat up, thermally coupled diodes drop their forward voltage at the same rate, keeping quiescent bias current stable and preventing **thermal runaway**.
5. **Conduction Angle Comparison:** State the conduction angle θ of each transistor for Class A, Class AB, Class B, and Class C amplifiers.  
   *Answer:* Class A: 360^°; Class AB: 180^° < θ < 360^°; Class B: 180^°; Class C: < 180^°.

---

## 6. Class-D Audio Amplifier (PWM + LC Filter)

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);">
  <iframe src="/electronics-circuits-lab/index.html?circuit=classd&embed=1" allowtransparency="true" style="width:100%; height:680px; border:1px solid rgba(15,23,42,0.14); border-radius:8px; display:block; margin:1rem 0; background:rgba(255,255,255,0.62); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);" loading="lazy" scrolling="no"></iframe>
</div>

### Theory & Key Equations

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

### LTspice Netlist (`class_d_amp.cir`)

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

### Python Simulation (PWM Modulation + LC Demodulation)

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

### Practical Industry Applications

- **Modern Automotive IVI & External Amplifiers (AAOS / Arkamys / Bose / Harman):** Standard architecture in modern cockpit and EV audio systems (e.g., TI TAS6424-Q1, ST FDA901) because >90% efficiency eliminates bulky heatsinks and saves EV battery power.
- **Smartphones, Smart Speakers & Portable Bluetooth Audio:** Filterless BTL Class-D stages (e.g., MAX98357A) rely on the speaker voice-coil inductance to save PCB area.
- **High-Power Subwoofers & PA Systems:** Delivers hundreds of watts into 2--4 Ω loads with compact thermal footprints.

### Practice Problems (ADI / TI Class-D Design & Interview)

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

## 7. L-Network Impedance Match (50 Ω → 200 Ω at 10 MHz)

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);">
  <iframe src="/electronics-circuits-lab/index.html?circuit=lmatch&embed=1" allowtransparency="true" style="width:100%; height:680px; border:1px solid rgba(15,23,42,0.14); border-radius:8px; display:block; margin:1rem 0; background:rgba(255,255,255,0.62); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);" loading="lazy" scrolling="no"></iframe>
</div>

### Theory & Key Equations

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

### LTspice Netlist (`rf_l_match_10mhz.cir`)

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

### Python Simulation (Input Impedance, Return Loss S<sub>11</sub> & Insertion Loss)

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

### Practical Industry Applications

- **RF Power Amplifier & LNA Front Ends:** Matches low-impedance PA outputs (5--15 Ω) to 50 Ω antennas while suppressing harmonics via the low-pass L-topology.
- **Automotive GNSS, Cellular & Key-Fob (433/868 MHz) Antennas:** Tunes PCB trace/chip antennas to 50 Ω to maximize radiated power and minimize VSWR reflections.
- **13.56 MHz NFC / RFID & ISM Transceivers:** Classic low-pass L/Pi matching between transceiver differential pins and loop antennas.

### Practice Problems (RF Design & GATE)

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

## 8. 10 MHz Colpitts LC Oscillator (BJT)

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);">
  <iframe src="/electronics-circuits-lab/index.html?circuit=colpitts&embed=1" allowtransparency="true" style="width:100%; height:680px; border:1px solid rgba(15,23,42,0.14); border-radius:8px; display:block; margin:1rem 0; background:rgba(255,255,255,0.62); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);" loading="lazy" scrolling="no"></iframe>
</div>

### Theory & Key Equations

A **Colpitts oscillator** uses a capacitive voltage divider (C<sub>1</sub>, C<sub>2</sub>) in parallel with an inductor L to form a π-network resonant tank that supplies 180^° of phase shift at resonance (combining with the 180^° inversion of a common-emitter BJT to satisfy the **Barkhausen 360^° phase criterion**):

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

### LTspice Netlist (`colpitts_10mhz.cir`)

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

### Python Simulation (Tank Resonance, Phase Shift & Startup Sweep)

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

### Practical Industry Applications

- **RF Local Oscillators (LO) & VCOs:** Core topology inside FM/VHF receivers, 433/868 MHz ISM transmitters, and varactor-tuned Voltage-Controlled Oscillators (VCOs).
- **Quartz Crystal Oscillators (Pierce / Colpitts Crystal):** Replacing L with a quartz crystal operating in its inductive region yields ppm-level clock references for MCUs, Automotive Ethernet PHYs, and SoCs.
- **RF Test & Signal Generators:** Preferred over Hartley oscillators above ~1 MHz because capacitors have lower parasitics and simpler tap ratios than tapped inductors.

### Practice Problems (GATE ECE & RF Interview)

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
'@
[System.IO.File]::WriteAllText((Join-Path $bundleDir "index.md"), $indexMd, $utf8NoBom)
Write-Host "Wrote content\Techlab\electronics-circuits\index.md (transparent frosted-glass iframes)" -ForegroundColor Green

# 3. Write static/electronics-circuits-lab/index.html (transparent LaTeX simulator + Play/Pause & Stop icons)
$workbenchHtml = @'
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Electronics Circuits</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" crossorigin="anonymous" />
<style>
  :root {
    --latex: "KaTeX_Main", "Computer Modern", "CMU Serif", "Latin Modern Roman", serif;
    --ink: #111111;
    --muted: #4b5563;
    --rule: rgba(17, 24, 39, 0.15);
    --trace1: #003f88;
    --trace2: #b91c1c;
    --trace3: #15803d;
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: transparent;
    color-scheme: light;
    color: var(--ink);
    font-family: var(--latex);
    font-size: 14px;
    line-height: 1.4;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }
  .wrap {
    padding: 12px 16px 12px;
    background: transparent;
  }
  .tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    border-bottom: 1px solid var(--rule);
    padding-bottom: 6px;
    margin-bottom: 10px;
  }
  .tabs.hidden { display: none; }
  .tab {
    background: none;
    border: none;
    border-bottom: 1.5px solid transparent;
    padding: 2px 0;
    font-family: var(--latex);
    font-size: 13px;
    color: var(--muted);
    cursor: pointer;
  }
  .tab:hover { color: var(--ink); }
  .tab.active {
    color: var(--ink);
    border-bottom-color: var(--ink);
    font-weight: 700;
  }
  .fig-grid {
    display: grid;
    grid-template-columns: 1fr 1.18fr;
    gap: 14px;
    align-items: start;
  }
  @media (max-width: 680px) {
    .fig-grid { grid-template-columns: 1fr; gap: 10px; }
  }
  .fig-cap {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 13px;
    color: var(--ink);
    margin-bottom: 4px;
    gap: 8px;
  }
  .fig-cap .sub {
    font-size: 12px;
    color: var(--muted);
  }
  .anim-controls {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .anim-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 22px;
    padding: 0;
    background: rgba(255, 255, 255, 0.45);
    border: 1px solid var(--rule);
    border-radius: 4px;
    color: var(--ink);
    cursor: pointer;
    transition: border-color 0.15s ease, background 0.15s ease;
  }
  .anim-btn:hover {
    border-color: var(--ink);
    background: rgba(255, 255, 255, 0.8);
  }
  .anim-btn svg {
    width: 11px;
    height: 11px;
    fill: currentColor;
    display: block;
  }
  canvas {
    width: 100%;
    display: block;
    background: transparent;
  }
  #schCanvas { height: 215px; }
  #plotCanvas { height: 215px; cursor: crosshair; }

  .working-box {
    margin-top: 8px;
    padding: 7px 10px;
    border-left: 2px solid var(--trace1);
    background: rgba(255, 255, 255, 0.35);
    font-family: var(--latex);
    font-size: 12.8px;
    color: var(--ink);
  }
  .working-box .wk-label {
    color: var(--trace1);
    font-weight: 700;
    margin-right: 4px;
  }

  .controls {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 10px 18px;
    margin-top: 10px;
    padding-top: 8px;
    border-top: 1px solid var(--rule);
  }
  .ctrl label {
    display: flex;
    justify-content: space-between;
    font-family: var(--latex);
    font-size: 12.5px;
    color: var(--muted);
    margin-bottom: 3px;
  }
  .ctrl label strong {
    font-weight: 400;
    color: var(--ink);
  }
  .ctrl input[type="range"] {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 1px;
    background: #9ca3af;
    outline: none;
    margin: 6px 0 2px;
    cursor: pointer;
  }
  .ctrl input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #111111;
    border: none;
    cursor: pointer;
  }
  .ctrl input[type="range"]::-moz-range-thumb {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #111111;
    border: none;
    cursor: pointer;
  }

  .readout-strip {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 18px;
    margin-top: 8px;
    padding-top: 7px;
    border-top: 1px solid var(--rule);
    font-family: var(--latex);
    font-size: 12.8px;
    color: var(--muted);
  }
  .readout-strip span strong {
    color: var(--ink);
    font-weight: 400;
  }
</style>
</head>
<body>
<div class="wrap" id="appWrap">
  <div class="tabs" id="tabs"></div>

  <div class="fig-grid">
    <div class="fig-block">
      <div class="fig-cap">
        <span id="schTitle">Schematic</span>
        <div class="anim-controls"><button class="anim-btn" id="playBtn" type="button" aria-label="Pause" title="Pause"><svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="3" height="9" rx="0.5"/><rect x="7" y="1.5" width="3" height="9" rx="0.5"/></svg></button><button class="anim-btn" id="stopBtn" type="button" aria-label="Stop" title="Stop"><svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="2" width="8" height="8" rx="0.8"/></svg></button></div>
      </div>
      <canvas id="schCanvas"></canvas>
    </div>
    <div class="fig-block">
      <div class="fig-cap">
        <span id="plotTitle">Response</span>
        <span class="sub" id="hoverReadout"></span>
      </div>
      <canvas id="plotCanvas"></canvas>
    </div>
  </div>

  <div class="working-box" id="workingBox">
    <span class="wk-label">Working:</span><span id="workingText"></span>
  </div>

  <div class="controls" id="controls"></div>
  <div class="readout-strip" id="metrics"></div>
</div>

<script>
const CIRCUITS = [
  { id: "rc", name: "RC Low-Pass Filter", controls: [
    { key: "R", label: "R₁ (kΩ)", min: 0.2, max: 10, step: 0.1, val: 1.0 },
    { key: "C", label: "C₁ (nF)", min: 10, max: 500, step: 10, val: 100 },
    { key: "Vin", label: "Vᵢₙ step (V)", min: 1, max: 12, step: 0.5, val: 5 }
  ]},
  { id: "opamp", name: "Inverting Op-Amp", controls: [
    { key: "Rin", label: "Rᵢₙ (kΩ)", min: 0.5, max: 5, step: 0.5, val: 1.0 },
    { key: "Rf", label: "Rf (kΩ)", min: 1, max: 20, step: 1, val: 10 },
    { key: "Vin", label: "Vᵢₙ peak (V)", min: 0.2, max: 2.5, step: 0.1, val: 1.2 }
  ]},
  { id: "buck", name: "Buck DC-DC Converter", controls: [
    { key: "Vin", label: "Vᵢₙ (V)", min: 8, max: 24, step: 1, val: 12 },
    { key: "D", label: "Duty D (%)", min: 15, max: 80, step: 1, val: 42 },
    { key: "L", label: "L₁ (µH)", min: 22, max: 220, step: 10, val: 100 },
    { key: "RL", label: "Load RL (Ω)", min: 2, max: 20, step: 1, val: 5 }
  ]},
  { id: "bjt", name: "Common-Emitter BJT (2N3904)", controls: [
    { key: "Rc", label: "Rc (kΩ)", min: 1.0, max: 6.8, step: 0.1, val: 3.3 },
    { key: "Re", label: "Re (kΩ)", min: 0.2, max: 2.2, step: 0.1, val: 1.0 },
    { key: "vin", label: "vᵢₙ (mVpk)", min: 10, max: 150, step: 5, val: 50 }
  ]},
  { id: "classab", name: "Class-AB Push-Pull Stage", controls: [
    { key: "Vp", label: "Input peak (V)", min: 1, max: 11, step: 0.5, val: 5.0 },
    { key: "RL", label: "Load RL (Ω)", min: 4, max: 16, step: 2, val: 8 },
    { key: "bias", label: "Bias (0 = B, 1 = AB)", min: 0, max: 1, step: 1, val: 1 }
  ]},
  { id: "classd", name: "Class-D PWM Amplifier", controls: [
    { key: "mod", label: "Modulation index m", min: 0.2, max: 0.95, step: 0.05, val: 0.8 },
    { key: "fc", label: "LC cutoff fc (kHz)", min: 15, max: 50, step: 5, val: 30 }
  ]},
  { id: "lmatch", name: "RF L-Network Match", controls: [
    { key: "RL", label: "Load RL (Ω)", min: 75, max: 400, step: 25, val: 200 },
    { key: "f0", label: "Target f₀ (MHz)", min: 5, max: 30, step: 1, val: 10 }
  ]},
  { id: "colpitts", name: "Colpitts LC Oscillator", controls: [
    { key: "L", label: "Inductor L (µH)", min: 0.5, max: 5.0, step: 0.1, val: 2.2 },
    { key: "C1", label: "C₁ (pF)", min: 100, max: 470, step: 10, val: 220 },
    { key: "C2", label: "C₂ (pF)", min: 100, max: 470, step: 10, val: 220 }
  ]}
];

const params = new URLSearchParams(window.location.search);
const requestedCircuit = (params.get("circuit") || "").toLowerCase();
const isSingleEmbed = params.get("embed") === "1" || (requestedCircuit && CIRCUITS.some(c => c.id === requestedCircuit));
let activeId = CIRCUITS.some(c => c.id === requestedCircuit) ? requestedCircuit : "rc";
let state = {};
let hoverNormX = null;
let lastPlotData = null;

// Animation state
let isPlaying = true;
let animNorm = 0.0;        // 0..1 normalized position along plot/cycle
let chargePhase = 0.0;     // accumulated phase for current-flow dots
let lastFrameTs = null;
let lastHeight = 0;

function attachParentKatex() {
  try {
    if (window.parent && window.parent !== window && window.parent.document) {
      window.parent.document.querySelectorAll('link[rel="stylesheet"]').forEach(l => {
        if (l.href && l.href.toLowerCase().includes("katex")) {
          const clone = document.createElement("link");
          clone.rel = "stylesheet";
          clone.href = l.href;
          document.head.appendChild(clone);
        }
      });
    }
  } catch (e) {}
}

function notifyHeight() {
  try {
    const h = document.getElementById("appWrap").scrollHeight + 4;
    if (window.frameElement && Math.abs(h - lastHeight) > 2) {
      lastHeight = h;
      window.frameElement.style.height = h + "px";
    }
  } catch (e) {}
}

function initState() {
  CIRCUITS.forEach(c => {
    state[c.id] = {};
    c.controls.forEach(ctrl => state[c.id][ctrl.key] = ctrl.val);
  });
}

function setupCanvas(canvas) {
  const dpr = Math.max(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: rect.width, h: rect.height };
}

const LATEX_FONT = '"KaTeX_Main", "Computer Modern", "CMU Serif", "Latin Modern Roman", serif';
const INK = "#111111";
const WIRE = "#1f2937";
const MUTED = "#4b5563";
const C_CUR = "#003f88";
const C_POS = "#b91c1c";
const C_NEG = "#15803d";

// Voltage-to-ink subtle color helper for live node potential badges
function vColor(v) {
  if (Math.abs(v) < 0.08) return MUTED;
  return v > 0 ? C_POS : C_CUR;
}

// Draw animated current-flow charge dots along a polyline path [[x,y], ...]
// rate: signed magnitude (-1..+1) controlling direction and opacity
function drawCurrentFlow(ctx, pts, phase, rate, color=C_CUR) {
  const mag = Math.abs(rate);
  if (mag < 0.04) return;
  const dir = rate >= 0 ? 1 : -1;
  // Compute cumulative segment lengths
  const segs = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const dx = pts[i+1][0] - pts[i][0], dy = pts[i+1][1] - pts[i][1];
    const len = Math.hypot(dx, dy);
    if (len > 0.5) {
      segs.push({ x1: pts[i][0], y1: pts[i][1], dx, dy, len, start: total });
      total += len;
    }
  }
  if (total < 6) return;
  const spacing = 22;
  const offset = (((phase * dir) % spacing) + spacing) % spacing;
  ctx.save();
  ctx.globalAlpha = Math.min(0.95, 0.28 + 0.72 * mag);
  ctx.fillStyle = color;
  for (let d = offset; d < total; d += spacing) {
    let seg = segs[segs.length - 1];
    for (let s of segs) {
      if (d <= s.start + s.len) { seg = s; break; }
    }
    const f = (d - seg.start) / seg.len;
    const px = seg.x1 + seg.dx * f;
    const py = seg.y1 + seg.dy * f;
    const ang = Math.atan2(seg.dy * dir, seg.dx * dir);
    // Tiny crisp directional chevron/dot
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(3.6, 0);
    ctx.lineTo(-2.2, -2.3);
    ctx.lineTo(-1.2, 0);
    ctx.lineTo(-2.2, 2.3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

// Crisp voltage badge on schematic
function vBadge(ctx, text, x, y, v, align="center") {
  ctx.save();
  ctx.font = `10.5px ${LATEX_FONT}`;
  const tw = ctx.measureText(text).width;
  const padX = 4, bh = 15;
  let bx = x - tw/2 - padX;
  if (align === "left") bx = x - padX;
  if (align === "right") bx = x - tw - padX;
  ctx.fillStyle = "rgba(255,255,255,0.80)";
  ctx.strokeStyle = "#d1d5db";
  ctx.lineWidth = 0.7;
  ctx.fillRect(bx, y - bh/2, tw + padX*2, bh);
  ctx.strokeRect(bx, y - bh/2, tw + padX*2, bh);
  ctx.fillStyle = vColor(v);
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y + 0.5);
  ctx.restore();
}

const S = {
  wire(ctx, x1, y1, x2, y2, lw=1.35, col=WIRE) {
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  },
  dot(ctx, x, y, col=INK) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI*2); ctx.fill();
  },
  term(ctx, x, y) {
    ctx.fillStyle = "rgba(255,255,255,0.68)"; ctx.strokeStyle = INK; ctx.lineWidth = 1.35;
    ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI*2); ctx.fill(); ctx.stroke();
  },
  gnd(ctx, x, y) {
    this.wire(ctx, x, y, x, y+9, 1.25);
    [9.5, 6, 2.8].forEach((hw, i) => this.wire(ctx, x-hw, y+9+i*3.5, x+hw, y+9+i*3.5, 1.25));
  },
  txt(ctx, str, x, y, align="center", size=11, color=INK) {
    ctx.fillStyle = color; ctx.font = `${size}px ${LATEX_FONT}`;
    ctx.textAlign = align; ctx.textBaseline = "middle";
    ctx.fillText(str, x, y);
  },
  resH(ctx, x1, x2, y, lbl="") {
    const xm = (x1+x2)/2, L = 36;
    this.wire(ctx, x1, y, xm-L/2, y); this.wire(ctx, xm+L/2, y, x2, y);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.beginPath();
    ctx.moveTo(xm-L/2, y);
    for (let i=1; i<=6; i++) ctx.lineTo(xm-L/2 + (L*i)/7, y + (i%2 ? -5.5 : 5.5));
    ctx.lineTo(xm+L/2, y); ctx.stroke();
    if (lbl) this.txt(ctx, lbl, xm, y-15, "center", 11);
  },
  resV(ctx, x, y1, y2, lbl="", side="right") {
    const ya = Math.min(y1,y2), yb = Math.max(y1,y2), ym = (ya+yb)/2, L = 32;
    this.wire(ctx, x, ya, x, ym-L/2); this.wire(ctx, x, ym+L/2, x, yb);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.beginPath();
    ctx.moveTo(x, ym-L/2);
    for (let i=1; i<=6; i++) ctx.lineTo(x + (i%2 ? 5.2 : -5.2), ym-L/2 + (L*i)/7);
    ctx.lineTo(x, ym+L/2); ctx.stroke();
    if (lbl) this.txt(ctx, lbl, x + (side==="right"?11:-11), ym, side==="right"?"left":"right", 10.5);
  },
  capV(ctx, x, y1, y2, lbl="", side="right") {
    const ya = Math.min(y1,y2), yb = Math.max(y1,y2), ym = (ya+yb)/2, g = 4;
    this.wire(ctx, x, ya, x, ym-g); this.wire(ctx, x, ym+g, x, yb);
    this.wire(ctx, x-11, ym-g, x+11, ym-g, 1.75);
    this.wire(ctx, x-11, ym+g, x+11, ym+g, 1.75);
    if (lbl) this.txt(ctx, lbl, x + (side==="right"?15:-15), ym, side==="right"?"left":"right", 10.5);
  },
  capH(ctx, x1, x2, y, lbl="") {
    const xm = (x1+x2)/2, g = 4;
    this.wire(ctx, x1, y, xm-g, y); this.wire(ctx, xm+g, y, x2, y);
    this.wire(ctx, xm-g, y-10, xm-g, y+10, 1.75);
    this.wire(ctx, xm+g, y-10, xm+g, y+10, 1.75);
    if (lbl) this.txt(ctx, lbl, xm, y-16, "center", 10.5);
  },
  indH(ctx, x1, x2, y, lbl="") {
    const xm = (x1+x2)/2, n = 4, r = 6, tot = n*2*r;
    this.wire(ctx, x1, y, xm-tot/2, y); this.wire(ctx, xm+tot/2, y, x2, y);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    for (let i=0; i<n; i++) {
      ctx.beginPath(); ctx.arc(xm-tot/2+r+i*2*r, y, r, Math.PI, 0, false); ctx.stroke();
    }
    if (lbl) this.txt(ctx, lbl, xm, y-15, "center", 11);
  },
  vsrc(ctx, x, y, lbl="", kind="dc") {
    ctx.fillStyle = "rgba(255,255,255,0.68)"; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    if (kind==="dc") {
      this.txt(ctx, "+", x, y-4.5, "center", 11);
      this.txt(ctx, "−", x, y+5.5, "center", 11);
    } else if (kind==="ac") {
      ctx.strokeStyle = INK; ctx.lineWidth = 1.25; ctx.beginPath();
      for (let i=-7; i<=7; i++) {
        const px = x+i, py = y - Math.sin(i/7*Math.PI)*4.8;
        i===-7 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.stroke();
    } else {
      ctx.strokeStyle = INK; ctx.lineWidth = 1.25; ctx.beginPath();
      ctx.moveTo(x-7, y+4); ctx.lineTo(x-1.5, y+4); ctx.lineTo(x-1.5, y-4); ctx.lineTo(x+7, y-4); ctx.stroke();
    }
    if (lbl) this.txt(ctx, lbl, x-18, y, "right", 10.5);
  },
  diodeV(ctx, x, y, up=true, schottky=false, lbl="", active=false) {
    const s = up ? -8 : 8;
    ctx.fillStyle = active ? "rgba(239,246,255,0.85)" : "rgba(255,255,255,0.68)";
    ctx.strokeStyle = active ? C_CUR : INK; ctx.lineWidth = active ? 1.7 : 1.35;
    ctx.beginPath(); ctx.moveTo(x-8, y-s); ctx.lineTo(x+8, y-s); ctx.lineTo(x, y+s); ctx.closePath(); ctx.fill(); ctx.stroke();
    this.wire(ctx, x-9, y+s, x+9, y+s, 1.5, active ? C_CUR : INK);
    if (schottky) {
      this.wire(ctx, x-9, y+s, x-9, y+s+(up?4:-4), 1.25, active ? C_CUR : INK);
      this.wire(ctx, x+9, y+s, x+9, y+s-(up?4:-4), 1.25, active ? C_CUR : INK);
    }
    if (lbl) this.txt(ctx, lbl, x+13, y, "left", 10.5);
  },
  opamp(ctx, x, y, lbl="U1") {
    ctx.fillStyle = "rgba(255,255,255,0.68)"; ctx.strokeStyle = INK; ctx.lineWidth = 1.45;
    ctx.beginPath(); ctx.moveTo(x-24, y-22); ctx.lineTo(x-24, y+22); ctx.lineTo(x+26, y); ctx.closePath(); ctx.fill(); ctx.stroke();
    this.txt(ctx, "−", x-17, y-9, "center", 11);
    this.txt(ctx, "+", x-17, y+10, "center", 10.5);
    this.txt(ctx, lbl, x-2, y, "center", 10, MUTED);
  },
  bjt(ctx, x, y, lbl="2N3904", pnp=false, active=false) {
    ctx.fillStyle = active ? "rgba(239,246,255,0.85)" : "rgba(255,255,255,0.68)";
    ctx.strokeStyle = active ? C_CUR : "#9ca3af"; ctx.lineWidth = active ? 1.3 : 0.9;
    ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    this.wire(ctx, x-6, y-10, x-6, y+10, 1.9);
    this.wire(ctx, x-20, y, x-6, y);
    this.wire(ctx, x-6, y-4.5, x+9, y-13, 1.35);
    this.wire(ctx, x+9, y-13, x+9, y-22);
    this.wire(ctx, x-6, y+4.5, x+9, y+13, 1.35);
    this.wire(ctx, x+9, y+13, x+9, y+22);
    ctx.fillStyle = INK; ctx.beginPath();
    if (!pnp) {
      ctx.moveTo(x+8, y+12.5); ctx.lineTo(x+1.5, y+12); ctx.lineTo(x+4.5, y+7);
    } else {
      ctx.moveTo(x-5, y-5.5); ctx.lineTo(x+2, y-6.5); ctx.lineTo(x-1, y-11);
    }
    ctx.closePath(); ctx.fill();
    if (lbl) this.txt(ctx, lbl, x+21, y, "left", 10.5);
  },
  mosfetH(ctx, x, y, lbl="Q1", isOn=true) {
    ctx.fillStyle = isOn ? "rgba(239,246,255,0.85)" : "rgba(255,255,255,0.68)";
    ctx.strokeStyle = isOn ? C_CUR : "#9ca3af"; ctx.lineWidth = isOn ? 1.4 : 0.9;
    ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    this.wire(ctx, x-11, y+7.5, x+11, y+7.5, 1.65);
    ctx.setLineDash([3, 2.5]);
    this.wire(ctx, x-11, y+3.5, x+11, y+3.5, 1.55);
    ctx.setLineDash([]);
    this.wire(ctx, x-20, y, x-8.5, y); this.wire(ctx, x-8.5, y, x-8.5, y+3.5);
    this.wire(ctx, x+20, y, x+8.5, y); this.wire(ctx, x+8.5, y, x+8.5, y+3.5);
    this.wire(ctx, x, y+7.5, x, y+20, 1.35, isOn ? C_POS : WIRE);
    this.txt(ctx, lbl, x, y-23, "center", 10.5);
    this.txt(ctx, isOn ? "ON" : "OFF", x, y+29, "center", 9.5, isOn ? C_POS : MUTED);
  }
};

function drawSchematic(id, p, tNorm, ph) {
  const { ctx, w, h } = setupCanvas(document.getElementById("schCanvas"));
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2;
  let workingMsg = "";

  if (id === "rc") {
    const tau = p.R*1e3 * p.C*1e-9;
    const t = tNorm * 6 * tau;
    const vc = p.Vin * (1 - Math.exp(-t / tau));
    const iRate = Math.exp(-t / tau);
    const iMa = ((p.Vin - vc) / (p.R * 1e3)) * 1e3;

    const x0 = cx - 102, x1 = cx + 40, x2 = cx + 98, yT = 64, yB = 166;
    S.vsrc(ctx, x0, 115, `${p.Vin} V`, "step");
    S.wire(ctx, x0, 101, x0, yT); S.wire(ctx, x0, 129, x0, yB); S.gnd(ctx, x0, yB);
    S.resH(ctx, x0, x1, yT, `R₁ = ${p.R} kΩ`);
    S.wire(ctx, x1, yT, x2, yT); S.dot(ctx, x1, yT); S.term(ctx, x2, yT);
    S.capV(ctx, x1, yT, yB, `C₁ = ${p.C} nF`); S.gnd(ctx, x1, yB);

    // Animated charging current: Vin -> R1 -> C1 -> GND
    drawCurrentFlow(ctx, [[x0, 101], [x0, yT], [x1, yT], [x1, yB]], ph, iRate);
    vBadge(ctx, `Vout = ${vc.toFixed(2)} V`, x2, yT - 15, vc, "center");
    vBadge(ctx, `i(t) = ${iMa.toFixed(2)} mA`, (x0+x1)/2, yT + 17, iMa, "center");

    if (t < tau) {
      workingMsg = `Fast charging phase (t = ${(t*1e6).toFixed(0)} µs < 1τ): capacitor voltage is low (${vc.toFixed(2)} V), so large current (${iMa.toFixed(2)} mA) flows through R₁ into C₁.`;
    } else if (t < 4*tau) {
      workingMsg = `Exponential approach (t = ${(t*1e6).toFixed(0)} µs): C₁ reaches ${vc.toFixed(2)} V (${(vc/p.Vin*100).toFixed(0)}%), opposing Vin so charging current decays to ${iMa.toFixed(2)} mA.`;
    } else {
      workingMsg = `Steady state (t > 4τ): C₁ is charged to ${vc.toFixed(2)} V (≈ Vin), blocking DC so current drops near 0 mA.`;
    }
  } else if (id === "opamp") {
    const Av = -p.Rf / p.Rin;
    const vi = p.Vin * Math.sin(2 * Math.PI * 2 * tNorm);
    const vo = Math.max(-10.5, Math.min(10.5, Av * vi));
    const iMa = vi / p.Rin;
    const iRate = vi / Math.max(p.Vin, 0.2);

    const x0 = cx - 122, xNode = cx - 34, xOp = cx + 12, xOut = cx + 102;
    S.vsrc(ctx, x0, 134, `${vi.toFixed(2)} V`, "ac");
    S.wire(ctx, x0, 120, x0, 100); S.wire(ctx, x0, 148, x0, 172); S.gnd(ctx, x0, 172);
    S.resH(ctx, x0, xNode, 100, `Rin = ${p.Rin} kΩ`);
    S.wire(ctx, xNode, 100, xOp-24, 100); S.dot(ctx, xNode, 100);
    S.opamp(ctx, xOp, 109, "U1");
    S.wire(ctx, xNode, 100, xNode, 50); S.resH(ctx, xNode, xOut-20, 50, `Rf = ${p.Rf} kΩ`);
    S.wire(ctx, xOut-20, 50, xOut-20, 109); S.dot(ctx, xOut-20, 109);
    S.wire(ctx, xOp+26, 109, xOut+10, 109); S.term(ctx, xOut+10, 109);
    S.wire(ctx, xOp-24, 119, xNode-12, 119); S.wire(ctx, xNode-12, 119, xNode-12, 172); S.gnd(ctx, xNode-12, 172);

    // Current flows through Rin -> feedback node -> Rf -> Vout (zero into op-amp input!)
    drawCurrentFlow(ctx, [[x0, 120], [x0, 100], [xNode, 100], [xNode, 50], [xOut-20, 50], [xOut-20, 109]], ph, iRate);
    vBadge(ctx, "0 V (VGND)", xNode - 2, 132, 0, "center");
    vBadge(ctx, `Vout = ${vo.toFixed(1)} V`, xOut - 2, 134, vo, "center");

    const clipped = Math.abs(Av * vi) > 10.5;
    workingMsg = clipped
      ? `Rail saturation: Vin = ${vi.toFixed(2)} V demands ${(Av*vi).toFixed(1)} V, but ±12 V supply clips Vout at ${vo.toFixed(1)} V.`
      : `Virtual ground holds the (−) node at 0 V: input current (${iMa.toFixed(2)} mA) bypasses the op-amp and flows straight through Rf, driving Vout = ${vo.toFixed(2)} V (180° inverted).`;
  } else if (id === "buck") {
    const D = p.D / 100, Vout = p.Vin * D, Iavg = Vout / p.RL;
    const dIL = (p.Vin - Vout) * D / (p.L * 1e-6 * 100e3);
    const cyc = (tNorm * 4) % 1;
    const isOn = cyc < D;
    const vSw = isOn ? p.Vin : 0;
    const iL = isOn ? (Iavg - dIL/2 + (cyc/D)*dIL) : (Iavg + dIL/2 - ((cyc-D)/(1-D))*dIL);
    const rate = Math.max(0.25, Math.min(1.0, iL / Math.max(Iavg + dIL/2, 0.5)));

    const x0 = cx - 122, xQ = cx - 60, xD = cx - 14, xC = cx + 72, xR = cx + 120, yT = 66, yB = 168;
    S.vsrc(ctx, x0, 117, `${p.Vin} V`, "dc");
    S.wire(ctx, x0, 103, x0, yT); S.wire(ctx, x0, 131, x0, yB); S.gnd(ctx, x0, yB);
    S.wire(ctx, x0, yT, xQ-20, yT); S.mosfetH(ctx, xQ, yT, `Q₁ (${p.D}%)`, isOn);
    S.wire(ctx, xQ+20, yT, xD+12, yT); S.dot(ctx, xD, yT);
    S.wire(ctx, xD, yT, xD, 108); S.diodeV(ctx, xD, 116, true, true, "D₁", !isOn);
    S.wire(ctx, xD, 124, xD, yB); S.gnd(ctx, xD, yB);
    S.indH(ctx, xD+12, xC, yT, `${p.L} µH`);
    S.wire(ctx, xC, yT, xR, yT); S.dot(ctx, xC, yT); S.term(ctx, xR, yT);
    S.capV(ctx, xC, yT, yB, "100 µF", "left"); S.gnd(ctx, xC, yB);
    S.resV(ctx, xR, yT, yB, `${p.RL} Ω`, "right"); S.gnd(ctx, xR, yB);

    if (isOn) {
      drawCurrentFlow(ctx, [[x0, 103], [x0, yT], [xD, yT], [xR, yT], [xR, yB]], ph, rate, C_CUR);
    } else {
      drawCurrentFlow(ctx, [[xD, yB], [xD, yT], [xR, yT], [xR, yB]], ph, rate, C_NEG);
    }
    vBadge(ctx, `Vsw = ${vSw.toFixed(0)} V`, xD, yT - 20, vSw, "center");
    vBadge(ctx, `${Vout.toFixed(1)} V`, xR, yT - 18, Vout, "center");

    workingMsg = isOn
      ? `Switch ON (Q₁ closed, D₁ reverse-biased): Vsw = +${p.Vin} V applies +${(p.Vin-Vout).toFixed(1)} V across L₁; inductor stores magnetic energy as iL ramps up (${iL.toFixed(2)} A).`
      : `Switch OFF (Q₁ open, D₁ forward-biased): inductor polarity reverses and freewheels current upward through Schottky D₁ into the load (${iL.toFixed(2)} A).`;
  } else if (id === "bjt") {
    const Vth = 9*(10/57), Rth = (47*10)/57;
    const Ib = (Vth - 0.7)/(Rth + 101*p.Re), Ic = 100*Ib, Vce = 9 - Ic*(p.Rc + p.Re);
    const re = 0.02585 / Math.max(Ic, 0.01), RcEff = (p.Rc*10)/(p.Rc+10), Av = -RcEff/(re + p.Re);
    const vi = p.vin * Math.sin(2 * Math.PI * 2 * tNorm);
    const vo = Av * vi;
    const icRate = 0.55 + 0.35 * Math.sin(2 * Math.PI * 2 * tNorm);

    const xB = cx - 62, xQ = cx + 22, yVcc = 30, yGnd = 176;
    S.wire(ctx, xB-18, yVcc, xQ+40, yVcc, 1.7);
    S.txt(ctx, "Vcc = +9 V", cx, yVcc-12, "center", 11);
    S.resV(ctx, xB, yVcc, 104, "47 kΩ", "left");
    S.resV(ctx, xB, 104, yGnd, "10 kΩ", "left"); S.gnd(ctx, xB, yGnd); S.dot(ctx, xB, 104);
    S.capH(ctx, xB-56, xB, 104, "Cin"); S.txt(ctx, "vin", xB-64, 104, "right", 10.5);
    S.wire(ctx, xB, 104, xQ-20, 104); S.bjt(ctx, xQ, 104, "2N3904", false, true);
    S.resV(ctx, xQ+9, yVcc, 82, `Rc = ${p.Rc}k`, "left");
    S.resV(ctx, xQ+9, 126, yGnd, `Re = ${p.Re}k`, "right"); S.gnd(ctx, xQ+9, yGnd);
    S.dot(ctx, xQ+9, 76);
    S.capH(ctx, xQ+9, xQ+82, 76, "Cout"); S.term(ctx, xQ+82, 76);

    drawCurrentFlow(ctx, [[xB, yVcc], [xB, yGnd]], ph * 0.5, 0.35, MUTED);
    drawCurrentFlow(ctx, [[xQ+9, yVcc], [xQ+9, yGnd]], ph, icRate, C_CUR);
    drawCurrentFlow(ctx, [[xB-56, 104], [xQ-20, 104]], ph, vi/Math.max(p.vin,10)*0.7, C_POS);
    vBadge(ctx, `${vo.toFixed(0)} mV`, xQ+86, 56, vo, "center");

    workingMsg = vi >= 0
      ? `Positive vin (+${vi.toFixed(0)} mV) raises base current → collector current iC increases → larger drop across Rc pulls Vout DOWN (${vo.toFixed(0)} mV, 180° phase inversion).`
      : `Negative vin (${vi.toFixed(0)} mV) reduces base current → collector current iC drops → smaller drop across Rc lets Vout rise UP (+${vo.toFixed(0)} mV).`;
  } else if (id === "classab") {
    const vi = p.Vp * Math.sin(2 * Math.PI * 2 * tNorm);
    const vo = p.bias > 0 ? vi*0.96 : (vi > 0.7 ? vi-0.7 : (vi < -0.7 ? vi+0.7 : 0));
    const q1On = vo > 0.05, q2On = vo < -0.05;
    const rate = Math.abs(vo) / Math.max(p.Vp, 1);

    const xD = cx - 66, xQ = cx + 20, xL = cx + 104, yTop = 26, yBot = 186;
    S.wire(ctx, xD-22, yTop, xQ+38, yTop, 1.6); S.txt(ctx, "+12 V", cx-10, yTop-11, "center", 10.5);
    S.wire(ctx, xD-22, yBot, xQ+38, yBot, 1.6); S.txt(ctx, "−12 V", cx-10, yBot+11, "center", 10.5);
    S.resV(ctx, xD, yTop, 70, "Rb1", "left");
    if (p.bias > 0) {
      S.diodeV(ctx, xD, 86, false, false, "D₁", true); S.diodeV(ctx, xD, 124, false, false, "D₂", true);
      S.wire(ctx, xD, 70, xD, 78); S.wire(ctx, xD, 94, xD, 116); S.wire(ctx, xD, 132, xD, 140);
    } else {
      S.wire(ctx, xD, 70, xD, 140, 1.45);
      S.txt(ctx, "Class B", xD-10, 105, "right", 10, C_POS);
    }
    S.resV(ctx, xD, 140, yBot, "Rb2", "left");
    S.wire(ctx, xD-46, 105, xD, 105); S.dot(ctx, xD, 105); S.txt(ctx, "Vin", xD-52, 105, "right", 10.5);
    S.wire(ctx, xD, 70, xQ-20, 70); S.bjt(ctx, xQ, 70, "Q₁ (NPN)", false, q1On); S.wire(ctx, xQ+9, 48, xQ+9, yTop);
    S.wire(ctx, xD, 140, xQ-20, 140); S.bjt(ctx, xQ, 140, "Q₂ (PNP)", true, q2On); S.wire(ctx, xQ+9, 162, xQ+9, yBot);
    S.wire(ctx, xQ+9, 92, xQ+9, 118); S.dot(ctx, xQ+9, 105);
    S.wire(ctx, xQ+9, 105, xL, 105); S.resV(ctx, xL, 105, 168, `${p.RL} Ω`, "right"); S.gnd(ctx, xL, 168);

    if (q1On) drawCurrentFlow(ctx, [[xQ+9, yTop], [xQ+9, 105], [xL, 105], [xL, 168]], ph, rate, C_CUR);
    if (q2On) drawCurrentFlow(ctx, [[xL, 168], [xL, 105], [xQ+9, 105], [xQ+9, yBot]], ph, rate, C_NEG);
    vBadge(ctx, `${vo.toFixed(1)} V`, xL, 88, vo, "center");

    if (q1On) workingMsg = `Positive half-cycle: NPN Q₁ conducts and sources current from +12 V into the ${p.RL} Ω load (Vout = +${vo.toFixed(2)} V) while PNP Q₂ is off.`;
    else if (q2On) workingMsg = `Negative half-cycle: PNP Q₂ conducts and sinks current from the ${p.RL} Ω load to −12 V (Vout = ${vo.toFixed(2)} V) while NPN Q₁ is off.`;
    else workingMsg = `Zero-crossing deadzone (Class B): |Vin| < 0.7 V, so both Q₁ and Q₂ are OFF — producing crossover distortion until diode bias (Class AB) is enabled.`;
  } else if (id === "classd") {
    const aud = p.mod * 12 * Math.sin(2 * Math.PI * tNorm);
    const swHigh = Math.sin(2 * Math.PI * tNorm) * p.mod > (2/Math.PI)*Math.asin(Math.sin(2*Math.PI*35*tNorm));
    const vSw = swHigh ? 12 : -12;
    const rate = Math.max(0.2, Math.abs(aud) / 12) * (aud >= 0 ? 1 : -1);

    const xC = cx - 92, xH = cx - 16, xCap = cx + 80, xR = cx + 124, yM = 94, yB = 166;
    S.opamp(ctx, xC, yM, "CMP");
    S.wire(ctx, xC-40, yM-9, xC-24, yM-9); S.txt(ctx, "Audio", xC-44, yM-9, "right", 10);
    S.wire(ctx, xC-40, yM+10, xC-24, yM+10); S.txt(ctx, "Tri", xC-44, yM+10, "right", 10, MUTED);
    S.wire(ctx, xC+26, yM, xH-24, yM);
    ctx.fillStyle = swHigh ? "#eff6ff" : "#fef2f2"; ctx.strokeStyle = INK; ctx.lineWidth = 1.35;
    ctx.strokeRect(xH-24, yM-19, 48, 38);
    S.txt(ctx, "Half-Br", xH, yM-6, "center", 9.8);
    S.txt(ctx, swHigh ? "+12 V" : "−12 V", xH, yM+7, "center", 9.5, swHigh ? C_CUR : C_POS);
    S.indH(ctx, xH+24, xCap, yM, `L (${p.fc} kHz)`);
    S.wire(ctx, xCap, yM, xR, yM); S.dot(ctx, xCap, yM); S.term(ctx, xR, yM);
    S.capV(ctx, xCap, yM, yB, "C", "left"); S.gnd(ctx, xCap, yB);
    S.resV(ctx, xR, yM, yB, "8 Ω", "right"); S.gnd(ctx, xR, yB);

    drawCurrentFlow(ctx, [[xH+24, yM], [xR, yM], [xR, yB]], ph, rate, C_CUR);
    vBadge(ctx, `${aud.toFixed(1)} V`, xR, yM - 18, aud, "center");

    workingMsg = `Comparator encodes audio (${aud.toFixed(1)} V) into ±12 V PWM pulses; the 2nd-order Butterworth LC filter averages out the 100 kHz carrier, leaving clean audio across the 8 Ω speaker.`;
  } else if (id === "lmatch") {
    const Q = Math.sqrt(p.RL/50 - 1), w0 = 2*Math.PI*p.f0*1e6;
    const LuH = (Q*50/w0)*1e6, CpF = (1/(w0*(p.RL/Q)))*1e12;
    const rfOsc = Math.sin(2 * Math.PI * 3 * tNorm);

    const x0 = cx - 120, x1 = cx - 42, xC = cx + 62, xR = cx + 118, yT = 66, yB = 166;
    S.vsrc(ctx, x0, 116, `${p.f0} MHz`, "ac");
    S.wire(ctx, x0, 102, x0, yT); S.wire(ctx, x0, 130, x0, yB); S.gnd(ctx, x0, yB);
    S.resH(ctx, x0, x1, yT, "50 Ω");
    S.indH(ctx, x1, xC, yT, `${LuH.toFixed(2)} µH`);
    S.wire(ctx, xC, yT, xR, yT); S.dot(ctx, xC, yT); S.term(ctx, xR, yT);
    S.capV(ctx, xC, yT, yB, `${CpF.toFixed(0)} pF`, "left"); S.gnd(ctx, xC, yB);
    S.resV(ctx, xR, yT, yB, `${p.RL} Ω`, "right"); S.gnd(ctx, xR, yB);

    drawCurrentFlow(ctx, [[x0, 102], [x0, yT], [xR, yT], [xR, yB]], ph, rfOsc, C_CUR);
    drawCurrentFlow(ctx, [[xC, yT], [xC, yB]], ph, Math.cos(2*Math.PI*3*tNorm)*0.7, C_NEG);
    vBadge(ctx, "Zin = 50 Ω", (x1+xC)/2, yT + 18, 1, "center");

    workingMsg = `At f₀ = ${p.f0} MHz, shunt C (${CpF.toFixed(0)} pF) transforms ${p.RL} Ω down to Re(Z) = 50 Ω with capacitive reactance, which series L (${LuH.toFixed(2)} µH) cancels for zero reflection (S₁₁ < −40 dB).`;
  } else if (id === "colpitts") {
    const L = p.L*1e-6, C1 = p.C1*1e-12, C2 = p.C2*1e-12;
    const Ceq = (C1*C2)/(C1+C2), f0MHz = 1/(2*Math.PI*Math.sqrt(L*Ceq))/1e6;
    const tankI = Math.sin(2 * Math.PI * 3 * tNorm);

    const xQ = cx, yQ = 58, yTank = 128, yB = 178;
    S.bjt(ctx, xQ, yQ, "2N3904", false, true);
    S.wire(ctx, xQ+9, yQ-22, xQ+9, 20); S.txt(ctx, "+9 V (via Rc)", xQ+9, 10, "center", 10);
    S.wire(ctx, xQ+9, yQ+22, xQ+9, yQ+30); S.gnd(ctx, xQ+9, yQ+30);
    S.wire(ctx, xQ-20, yQ, cx-100, yQ); S.wire(ctx, cx-100, yQ, cx-100, yTank);
    S.wire(ctx, xQ+9, yQ-18, cx+100, yQ-18); S.wire(ctx, cx+100, yQ-18, cx+100, yTank);
    S.indH(ctx, cx-100, cx+100, yTank, `L = ${p.L} µH`);
    S.dot(ctx, cx-70, yTank); S.dot(ctx, cx+70, yTank);
    S.capV(ctx, cx-70, yTank, yB, `C₂ = ${p.C2} pF`, "left"); S.gnd(ctx, cx-70, yB);
    S.capV(ctx, cx+70, yTank, yB, `C₁ = ${p.C1} pF`, "right"); S.gnd(ctx, cx+70, yB);

    // Circulating tank current + feedback loop
    drawCurrentFlow(ctx, [[cx+70, yB], [cx+70, yTank], [cx-70, yTank], [cx-70, yB]], ph, tankI, C_CUR);
    drawCurrentFlow(ctx, [[cx-100, yTank], [cx-100, yQ], [xQ-20, yQ]], ph, tankI*0.65, C_POS);
    vBadge(ctx, `f₀ = ${f0MHz.toFixed(2)} MHz`, cx, yTank + 26, 1, "center");

    workingMsg = `Energy sloshes at f₀ = ${f0MHz.toFixed(2)} MHz between L and series C₁–C₂; the π-tank supplies −180° shift to match the CE transistor's −180° inversion (360° Barkhausen loop).`;
  }

  document.getElementById("workingText").textContent = workingMsg;
}

function computeSim(id, p) {
  const N = 300;
  const c1 = "#003f88", c2 = "#b91c1c", c3 = "#15803d", muted = "#6b7280";
  if (id === "rc") {
    const tau = p.R*1e3 * p.C*1e-9, fc = 1/(2*Math.PI*tau), tMax = 6*tau*1e6;
    const xs = [], y1 = [], y2 = [];
    for (let i=0; i<N; i++) {
      const tus = (i/(N-1))*tMax;
      xs.push(tus); y1.push(p.Vin*(1 - Math.exp(-(tus*1e-6)/tau))); y2.push(p.Vin);
    }
    return {
      title: "Step Response vC(t)", xUnit: "µs", yUnit: "V", xs, timeDomain: true,
      traces: [
        { name: "vC(t)", ys: y1, col: c1, lw: 1.85 },
        { name: "Vin", ys: y2, col: muted, lw: 1.1, dash: [4,4] }
      ],
      yMin: 0, yMax: p.Vin*1.12,
      kpis: [
        { k: "τ", v: `${(tau*1e6).toFixed(1)} µs` },
        { k: "fc", v: `${(fc/1e3).toFixed(2)} kHz` },
        { k: "vC(1τ)", v: `${(p.Vin*0.6321).toFixed(2)} V` },
        { k: "5τ", v: `${(5*tau*1e6).toFixed(0)} µs` }
      ]
    };
  }
  if (id === "opamp") {
    const Av = -p.Rf/p.Rin, f3db = 10e6/(1 + p.Rf/p.Rin);
    const xs = [], y1 = [], y2 = [];
    for (let i=0; i<N; i++) {
      const tms = (i/(N-1))*2.0, vi = p.Vin*Math.sin(2*Math.PI*1*tms);
      xs.push(tms); y1.push(Math.max(-10.5, Math.min(10.5, Av*vi))); y2.push(vi);
    }
    return {
      title: "Inverting Output (±10.5 V Clip)", xUnit: "ms", yUnit: "V", xs, timeDomain: true,
      traces: [
        { name: "Vout", ys: y1, col: c1, lw: 1.85 },
        { name: "Vin", ys: y2, col: c2, lw: 1.35, dash: [4,3] }
      ],
      yMin: -12, yMax: 12,
      kpis: [
        { k: "Av", v: `${Av.toFixed(1)} V/V` },
        { k: "Noise Gain", v: `${(1+p.Rf/p.Rin).toFixed(1)}` },
        { k: "f−3dB", v: `${(f3db/1e3).toFixed(0)} kHz` },
        { k: "State", v: Math.abs(Av*p.Vin) > 10.5 ? "Rail Clipping" : "Linear" }
      ]
    };
  }
  if (id === "buck") {
    const D = p.D/100, Vout = p.Vin*D, Iavg = Vout/p.RL, fsw = 100e3;
    const dIL = (p.Vin - Vout)*D/(p.L*1e-6*fsw);
    const Imin = Iavg - dIL/2, Imax = Iavg + dIL/2;
    const xs = [], y1 = [], y2 = [];
    for (let i=0; i<N; i++) {
      const tus = (i/(N-1))*40, cyc = (tus % 10)/10;
      xs.push(tus);
      y1.push(Math.max(0, cyc < D ? (Imin + (cyc/D)*dIL) : (Imax - ((cyc-D)/(1-D))*dIL)));
      y2.push(Iavg);
    }
    return {
      title: "Inductor Current iL(t) at 100 kHz", xUnit: "µs", yUnit: "A", xs, timeDomain: true,
      traces: [
        { name: "iL(t)", ys: y1, col: c1, lw: 1.85 },
        { name: "Iavg", ys: y2, col: c2, lw: 1.2, dash: [4,4] }
      ],
      yMin: 0, yMax: Math.max(Imax*1.2, 0.5),
      kpis: [
        { k: "Vout", v: `${Vout.toFixed(2)} V` },
        { k: "Iavg", v: `${Iavg.toFixed(2)} A` },
        { k: "ΔIL", v: `${(dIL*1e3).toFixed(0)} mApp` },
        { k: "Mode", v: Imin > 0 ? "CCM" : "DCM" }
      ]
    };
  }
  if (id === "bjt") {
    const Vth = 9*(10/57), Rth = (47*10)/57;
    const Ib = (Vth - 0.7)/(Rth + 101*p.Re), Ic = 100*Ib, Vce = 9 - Ic*(p.Rc + p.Re);
    const re = 0.02585 / Math.max(Ic, 0.01), RcEff = (p.Rc*10)/(p.Rc+10), Av = -RcEff/(re + p.Re);
    const xs = [], y1 = [], y2 = [];
    for (let i=0; i<N; i++) {
      const tms = (i/(N-1))*2.0, vi = p.vin*Math.sin(2*Math.PI*1*tms);
      xs.push(tms); y1.push(Av*vi); y2.push(vi);
    }
    const maxV = Math.max(Math.abs(Av*p.vin), p.vin)*1.25;
    return {
      title: "Midband AC Inversion (1 kHz)", xUnit: "ms", yUnit: "mV", xs, timeDomain: true,
      traces: [
        { name: "vout", ys: y1, col: c1, lw: 1.85 },
        { name: "vin", ys: y2, col: c2, lw: 1.35, dash: [4,3] }
      ],
      yMin: -maxV, yMax: maxV,
      kpis: [
        { k: "Q-Point", v: `(${Vce.toFixed(2)} V, ${Ic.toFixed(2)} mA)` },
        { k: "Av", v: `${Av.toFixed(2)} V/V` },
        { k: "re", v: `${(re*1e3).toFixed(1)} Ω` },
        { k: "Region", v: Vce > 0.3 ? "Forward-Active" : "Saturation" }
      ]
    };
  }
  if (id === "classab") {
    const xs = [], y1 = [], y2 = [];
    for (let i=0; i<N; i++) {
      const tms = (i/(N-1))*2.0, vi = p.Vp*Math.sin(2*Math.PI*1*tms);
      const vo = p.bias > 0 ? vi*0.96 : (vi > 0.7 ? vi-0.7 : (vi < -0.7 ? vi+0.7 : 0));
      xs.push(tms); y1.push(vo); y2.push(vi);
    }
    const PL = (p.Vp*p.Vp)/(2*p.RL), PD = (2*12*p.Vp)/(Math.PI*p.RL) - PL;
    const eff = PL / (PL + Math.max(PD, 0.01)) * 100;
    return {
      title: p.bias > 0 ? "Class-AB Output (Linear)" : "Class-B Output (Crossover)",
      xUnit: "ms", yUnit: "V", xs, timeDomain: true,
      traces: [
        { name: "Vout", ys: y1, col: c1, lw: 1.85 },
        { name: "Vin", ys: y2, col: c2, lw: 1.2, dash: [4,4] }
      ],
      yMin: -12, yMax: 12,
      kpis: [
        { k: "PL", v: `${PL.toFixed(2)} W` },
        { k: "PD (total)", v: `${Math.max(0,PD).toFixed(2)} W` },
        { k: "η", v: `${eff.toFixed(1)} %` },
        { k: "Zero Crossing", v: p.bias > 0 ? "Linear" : "±0.7 V Notch" }
      ]
    };
  }
  if (id === "classd") {
    const xs = [], y1 = [], y2 = [];
    const ripple = 12 * Math.pow(p.fc/100, 2) * 1.4;
    for (let i=0; i<N; i++) {
      const tms = (i/(N-1))*1.0;
      const aud = p.mod * 12 * Math.sin(2*Math.PI*1*tms);
      const sw = 12 * (Math.sin(2*Math.PI*1*tms)*p.mod > (2/Math.PI)*Math.asin(Math.sin(2*Math.PI*35*tms)) ? 1 : -1);
      xs.push(tms); y1.push(aud + ripple * Math.sin(2*Math.PI*35*tms)); y2.push(sw);
    }
    return {
      title: "PWM Switching & LC Output", xUnit: "ms", yUnit: "V", xs, timeDomain: true,
      traces: [
        { name: "PWM Vsw", ys: y2, col: "#9ca3af", lw: 0.85 },
        { name: "Vout", ys: y1, col: c1, lw: 1.9 }
      ],
      yMin: -13.5, yMax: 13.5,
      kpis: [
        { k: "Vout,pk", v: `${(p.mod*12).toFixed(1)} V` },
        { k: "PL (8 Ω)", v: `${((p.mod*12)**2/16).toFixed(2)} W` },
        { k: "fc", v: `${p.fc} kHz` },
        { k: "Ripple", v: `±${ripple.toFixed(2)} V` }
      ]
    };
  }
  if (id === "lmatch") {
    const Rs = 50, RL = p.RL, f0 = p.f0*1e6, w0 = 2*Math.PI*f0;
    const Q = Math.sqrt(RL/Rs - 1), L = (Q*Rs)/w0, C = 1/(w0*(RL/Q));
    const xs = [], y1 = [], y2 = [];
    const fMin = p.f0*0.2, fMax = p.f0*2.5;
    for (let i=0; i<N; i++) {
      const fMHz = fMin + (i/(N-1))*(fMax - fMin), w = 2*Math.PI*fMHz*1e6;
      const denom = 1/(RL*RL) + w*w*C*C;
      const zr = (1/RL)/denom, zi = w*L - (w*C)/denom;
      const gam = Math.sqrt(((zr-Rs)**2 + zi*zi)/((zr+Rs)**2 + zi*zi));
      xs.push(fMHz); y1.push(20*Math.log10(Math.max(gam, 1e-3))); y2.push(10*Math.log10(Math.max(1 - gam*gam, 1e-4)));
    }
    return {
      title: `S₁₁ & S₂₁ (50 Ω → ${p.RL} Ω)`, xUnit: "MHz", yUnit: "dB", xs, timeDomain: false,
      traces: [
        { name: "S₁₁ (dB)", ys: y1, col: c1, lw: 1.85 },
        { name: "S₂₁ (dB)", ys: y2, col: c3, lw: 1.65 }
      ],
      yMin: -45, yMax: 2, vMarker: p.f0,
      kpis: [
        { k: "Q", v: Q.toFixed(3) },
        { k: "L", v: `${(L*1e6).toFixed(2)} µH` },
        { k: "C", v: `${(C*1e12).toFixed(1)} pF` },
        { k: "S₁₁(f₀)", v: "< −40 dB" }
      ]
    };
  }
  const L = p.L*1e-6, C1 = p.C1*1e-12, C2 = p.C2*1e-12;
  const Ceq = (C1*C2)/(C1+C2), f0MHz = 1/(2*Math.PI*Math.sqrt(L*Ceq))/1e6;
  const xs = [], y1 = [];
  const fMin = f0MHz*0.65, fMax = f0MHz*1.35, G1 = 1/1500, G2 = 1/1500, Rl = 2.5;
  for (let i=0; i<N; i++) {
    const fMHz = fMin + (i/(N-1))*(fMax - fMin), w = 2*Math.PI*fMHz*1e6;
    const y12r = G1*G2 - w*w*C1*C2, y12i = w*(G1*C2 + G2*C1);
    const dr = (G1+G2) + (Rl*y12r - w*L*y12i), di = w*(C1+C2) + (Rl*y12i + w*L*y12r);
    xs.push(fMHz); y1.push(20*Math.log10((1/Math.sqrt(dr*dr + di*di))/1000));
  }
  return {
    title: `π-Tank |Z₂₁| (f₀ = ${f0MHz.toFixed(2)} MHz)`, xUnit: "MHz", yUnit: "dB", xs, timeDomain: false,
    traces: [{ name: "|Z₂₁| (dB re 1 kΩ)", ys: y1, col: c1, lw: 1.85 }],
    yMin: -32, yMax: 2, vMarker: f0MHz,
    kpis: [
      { k: "f₀", v: `${f0MHz.toFixed(2)} MHz` },
      { k: "Ceq", v: `${(Ceq*1e12).toFixed(1)} pF` },
      { k: "C₂/C₁", v: `${(p.C2/p.C1).toFixed(2)}` },
      { k: "∠Z₂₁(f₀)", v: "−180°" }
    ]
  };
}

function drawPlot(sim, tNorm) {
  lastPlotData = sim;
  const { ctx, w, h } = setupCanvas(document.getElementById("plotCanvas"));
  ctx.clearRect(0, 0, w, h);
  document.getElementById("plotTitle").textContent = sim.title;

  const pad = { l: 42, r: 24, t: 14, b: 26 };
  const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
  const xMin = sim.xs[0], xMax = sim.xs[sim.xs.length-1], yMin = sim.yMin, yMax = sim.yMax;
  const mapX = x => pad.l + ((x - xMin)/(xMax - xMin))*pw;
  const mapY = y => pad.t + ph - ((y - yMin)/(yMax - yMin))*ph;

  ctx.strokeStyle = "#e5e7eb"; ctx.lineWidth = 0.7;
  ctx.fillStyle = MUTED; ctx.font = `11px ${LATEX_FONT}`;
  for (let i=0; i<=4; i++) {
    const yv = yMin + (i/4)*(yMax - yMin), py = mapY(yv);
    ctx.beginPath(); ctx.moveTo(pad.l, py); ctx.lineTo(pad.l+pw, py); ctx.stroke();
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText(yv.toFixed(Math.abs(yMax-yMin)<5?1:0), pad.l-5, py);
  }
  for (let i=0; i<=5; i++) {
    const xv = xMin + (i/5)*(xMax - xMin), px = mapX(xv);
    ctx.beginPath(); ctx.moveTo(px, pad.t); ctx.lineTo(px, pad.t+ph); ctx.stroke();
    ctx.textAlign = i === 5 ? "right" : (i === 0 ? "left" : "center");
    ctx.textBaseline = "top";
    ctx.fillText(`${xv.toFixed(xMax<5?1:0)}${i===5?" "+sim.xUnit:""}`, px, pad.t+ph+5);
  }

  ctx.strokeStyle = "#374151"; ctx.lineWidth = 0.9;
  ctx.beginPath(); ctx.moveTo(pad.l, pad.t); ctx.lineTo(pad.l, pad.t+ph); ctx.lineTo(pad.l+pw, pad.t+ph); ctx.stroke();

  if (sim.vMarker !== undefined) {
    const mx = mapX(sim.vMarker);
    ctx.strokeStyle = "#b91c1c"; ctx.setLineDash([4,3]); ctx.lineWidth = 1.0;
    ctx.beginPath(); ctx.moveTo(mx, pad.t); ctx.lineTo(mx, pad.t+ph); ctx.stroke();
    ctx.setLineDash([]);
  }

  sim.traces.forEach(tr => {
    ctx.strokeStyle = tr.col; ctx.lineWidth = tr.lw || 1.75;
    if (tr.dash) ctx.setLineDash(tr.dash);
    ctx.beginPath();
    sim.xs.forEach((x, idx) => {
      const px = mapX(x), py = Math.max(pad.t, Math.min(pad.t+ph, mapY(tr.ys[idx])));
      idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    });
    ctx.stroke(); ctx.setLineDash([]);
  });

  // Live animated time cursor on time-domain plots (when not hovering)
  const cursorNorm = hoverNormX !== null ? hoverNormX : (sim.timeDomain ? tNorm : null);
  if (cursorNorm !== null && cursorNorm >= 0 && cursorNorm <= 1) {
    const idx = Math.round(cursorNorm * (sim.xs.length - 1));
    const xv = sim.xs[idx], px = mapX(xv);
    ctx.strokeStyle = hoverNormX !== null ? "#374151" : "rgba(0,63,136,0.45)";
    ctx.lineWidth = 0.9; ctx.setLineDash([3,3]);
    ctx.beginPath(); ctx.moveTo(px, pad.t); ctx.lineTo(px, pad.t+ph); ctx.stroke();
    ctx.setLineDash([]);
    const parts = [`${xv.toFixed(2)} ${sim.xUnit}`];
    sim.traces.forEach(tr => {
      const yv = tr.ys[idx], py = Math.max(pad.t, Math.min(pad.t+ph, mapY(yv)));
      ctx.fillStyle = tr.col; ctx.beginPath(); ctx.arc(px, py, 3.2, 0, Math.PI*2); ctx.fill();
      parts.push(`${tr.name.split(" ")[0]} = ${yv.toFixed(2)} ${sim.yUnit}`);
    });
    document.getElementById("hoverReadout").textContent = parts.join("  ·  ");
  } else {
    document.getElementById("hoverReadout").textContent = "";
  }

  let lx = pad.l + 8;
  sim.traces.forEach(tr => {
    ctx.fillStyle = tr.col; ctx.fillRect(lx, pad.t+5, 11, 2);
    ctx.fillStyle = INK; ctx.font = `11px ${LATEX_FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle";
    ctx.fillText(tr.name, lx+15, pad.t+6);
    lx += ctx.measureText(tr.name).width + 24;
  });
}

function renderStaticMeta() {
  const c = CIRCUITS.find(x => x.id === activeId);
  const p = state[activeId];
  document.getElementById("schTitle").textContent = c.name;
  const sim = computeSim(activeId, p);
  lastPlotData = sim;
  document.getElementById("metrics").innerHTML = sim.kpis.map(k =>
    `<span>${k.k} = <strong>${k.v}</strong></span>`
  ).join("");
}

function renderFrame() {
  const p = state[activeId];
  if (!lastPlotData) renderStaticMeta();
  const effectiveNorm = (hoverNormX !== null && lastPlotData.timeDomain) ? hoverNormX : animNorm;
  drawSchematic(activeId, p, effectiveNorm, chargePhase);
  drawPlot(lastPlotData, effectiveNorm);
  notifyHeight();
}

function tick(ts) {
  if (lastFrameTs === null) lastFrameTs = ts;
  const dt = Math.min(0.05, (ts - lastFrameTs) / 1000);
  lastFrameTs = ts;
  if (isPlaying) {
    animNorm = (animNorm + dt * 0.16) % 1.0;
    chargePhase += dt * 42;
    renderFrame();
  }
  requestAnimationFrame(tick);
}

function renderControls() {
  const c = CIRCUITS.find(x => x.id === activeId);
  const p = state[activeId];
  const el = document.getElementById("controls");
  el.innerHTML = c.controls.map(ctrl => `
    <div class="ctrl">
      <label><span>${ctrl.label}</span><strong id="val_${ctrl.key}">${p[ctrl.key]}</strong></label>
      <input type="range" min="${ctrl.min}" max="${ctrl.max}" step="${ctrl.step}" value="${p[ctrl.key]}" data-key="${ctrl.key}" />
    </div>
  `).join("");
  el.querySelectorAll("input").forEach(inp => {
    inp.addEventListener("input", e => {
      const k = e.target.dataset.key;
      state[activeId][k] = parseFloat(e.target.value);
      document.getElementById("val_" + k).textContent = state[activeId][k];
      renderStaticMeta();
      renderFrame();
    });
  });
}

function renderTabs() {
  const el = document.getElementById("tabs");
  if (isSingleEmbed) { el.classList.add("hidden"); return; }
  el.classList.remove("hidden");
  el.innerHTML = CIRCUITS.map(c =>
    `<button class="tab ${c.id===activeId?"active":""}" data-id="${c.id}">${c.name}</button>`
  ).join("");
  el.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => {
      activeId = btn.dataset.id; hoverNormX = null;
      renderTabs(); renderControls(); renderStaticMeta(); renderFrame();
    });
  });
}

const ICON_PAUSE = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="3" height="9" rx="0.5"/><rect x="7" y="1.5" width="3" height="9" rx="0.5"/></svg>';
const ICON_PLAY  = '<svg viewBox="0 0 12 12" aria-hidden="true"><polygon points="2.5,1.5 10.5,6 2.5,10.5"/></svg>';

function syncPlayIcon() {
  const btn = document.getElementById("playBtn");
  btn.innerHTML = isPlaying ? ICON_PAUSE : ICON_PLAY;
  btn.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
  btn.setAttribute("title", isPlaying ? "Pause" : "Play");
}

document.getElementById("playBtn").addEventListener("click", () => {
  isPlaying = !isPlaying;
  syncPlayIcon();
  if (!isPlaying) renderFrame();
});

document.getElementById("stopBtn").addEventListener("click", () => {
  isPlaying = false;
  animNorm = 0;
  chargePhase = 0;
  hoverNormX = null;
  syncPlayIcon();
  renderFrame();
});

const plotEl = document.getElementById("plotCanvas");
plotEl.addEventListener("mousemove", e => {
  const r = plotEl.getBoundingClientRect();
  hoverNormX = (e.clientX - r.left - 42) / (r.width - 66);
  if (hoverNormX < 0 || hoverNormX > 1) hoverNormX = null;
  renderFrame();
});
plotEl.addEventListener("mouseleave", () => { hoverNormX = null; renderFrame(); });

window.addEventListener("resize", () => renderFrame());
attachParentKatex();
initState();
renderTabs();
renderControls();
renderStaticMeta();
renderFrame();
if (document.fonts) {
  Promise.all([
    document.fonts.load('12px "KaTeX_Main"'),
    document.fonts.ready
  ]).then(() => renderFrame()).catch(() => {});
}
requestAnimationFrame(tick);
</script>
</body>
</html>
'@
[System.IO.File]::WriteAllText((Join-Path $staticDir "index.html"), $workbenchHtml, $utf8NoBom)
Write-Host "Wrote static\electronics-circuits-lab\index.html" -ForegroundColor Green

# 4. Rebase onto remote main and push
git config --local gc.auto 0
git add -A
$status = git status --porcelain
if ($status) {
    git commit -m "Add frosted-glass transparency and icon-only Play/Pause & Stop controls to interactive simulator"
}
git pull --rebase origin main
git push origin main

Write-Host "`nDone! GitHub Actions will rebuild Pathfinder in ~1-2 minutes." -ForegroundColor Green
Write-Host "Live page: https://adarshsprabhakaran.github.io/techlab/electronics-circuits/" -ForegroundColor Cyan
