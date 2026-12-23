---
title: "Electronics Circuits"
date: 2026-12-23
draft: false
summary: "Interactive circuit simulation workbench and study guide covering Fundamentals, Op-Amps, Power Electronics, Audio, and RF with live schematics, LTspice netlists, Python scripts, and GATE problems."
tags: ["Electronics", "Circuits", "LTspice", "TechLab"]
showTableOfContents: true
showZenMode: true
---

{{< katex >}}

Interactive circuit workbench and first-principles engineering reference. Every circuit below includes an embedded **live interactive schematic & oscilloscope**, a runnable **LTspice `.cir` netlist**, a **Python simulation script**, **practical industry applications**, and **5 curated GATE / interview problems**.

## Interactive Circuit Workbench

<div style="margin:1.2rem 0;border-radius: 4px;overflow:hidden;border: 1px solid #d4d4d8;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=rc" title="Interactive Electronics Circuit Workbench" style="width:100%;height: 540px;border: 1px solid #d4d4d8;display:block;"></iframe>
</div>

## 1. RC Low-Pass Filter & Transient Response

![Fig. 1: First-Order RC Low-Pass Filter — Schematic, Step Response, and Bode Magnitude](rc_lab.png)

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius: 4px;overflow:hidden;border: 1px solid #d4d4d8;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=rc" title="Interactive Circuit Simulator" style="width:100%;height: 540px;border: 1px solid #d4d4d8;display:block;" loading="lazy"></iframe>
</div>

### Theory & Key Equations

A series resistor $R$ and shunt capacitor $C$ form a first-order low-pass network with time constant $\tau = RC$ and $-3\text{ dB}$ corner frequency:

$$f_c = \frac{1}{2\pi R C}, \qquad H(j\omega) = \frac{1}{1 + j\omega R C}, \qquad \angle H(j\omega) = -\tan^{-1}(\omega R C)$$

For a step input from $V_0$ to $V_f$, the capacitor voltage cannot jump instantaneously (energy continuity):

$$v_C(t) = V_f + (V_0 - V_f)\,e^{-t/\tau}, \qquad i_C(t) = \frac{V_f - V_0}{R}\,e^{-t/\tau}$$

At $t = \tau$, $v_C$ reaches **63.2%** of its final change; at $t = 5\tau$, it reaches **99.3%**. Above $f_c$, gain rolls off at **$-20\text{ dB/decade}$**.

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

1. **First-Order Charging Time (GATE Foundation):** An uncharged $10\ \mu\text{F}$ capacitor is connected through a $10\text{ k}\Omega$ resistor to a $12\text{ V}$ DC source at $t = 0$. Find $v_C(t)$ at $t = 0.1\text{ s}$ and the time required to reach $9\text{ V}$.  
   *Answer:* $\tau = 0.1\text{ s} \Rightarrow v_C(0.1) = 12(1 - e^{-1}) = \mathbf{7.58\text{ V}}$; $t = -\tau \ln(1 - 9/12) = 0.1 \ln 4 = \mathbf{0.1386\text{ s}}$.
2. **Square-Wave Integration Condition (Analog VLSI Interview):** A $1\text{ kHz}$ square wave drives an RC low-pass filter. What happens to the output waveform when $T \gg RC$ versus $T \ll RC$?  
   *Answer:* When $T \gg RC$ ($f \ll f_c$), the output tracks the square wave faithfully. When $T \ll RC$ ($f \gg f_c$), the filter operates in its $-20\text{ dB/dec}$ region and acts as an **integrator**, outputting an attenuated triangle wave.
3. **Thevenin Time Constant (GATE ECE Pattern):** A resistor $R_1 = 2\text{ k}\Omega$ connects a step source to node $X$; from node $X$ to ground is $R_3 = 2\text{ k}\Omega$ in parallel with a series branch of $R_2 = 1\text{ k}\Omega$ and $C = 1\ \mu\text{F}$. Find the charging time constant $\tau$.  
   *Answer:* Deactivating the voltage source gives $R_{th} = (R_1 \parallel R_3) + R_2 = 1\text{ k}\Omega + 1\text{ k}\Omega = 2\text{ k}\Omega$, so $\tau = R_{th} C = \mathbf{2\text{ ms}}$.
   *Answer:* At $200\text{ Hz}$: $-0.07\text{ dB}$ (passes nearly unchanged). At $20\text{ kHz}$: $-20\log_{10}\sqrt{1 + (20/1.6)^2} = \mathbf{-21.97\text{ dB}}$ (attenuated by $>12\times$).
5. **Capacitor Charge Sharing (Analog Interview):** A $10\ \mu\text{F}$ capacitor charged to $10\text{ V}$ is connected through a switch and a resistor $R$ to an uncharged $10\ \mu\text{F}$ capacitor. Find the final voltage and the total energy dissipated in $R$.  
   *Answer:* By charge conservation, $V_f = \frac{10\ \mu\text{F}\cdot 10\text{ V}}{20\ \mu\text{F}} = \mathbf{5\text{ V}}$. Initial energy $E_i = \frac{1}{2}CV^2 = 500\ \mu\text{J}$; final energy $E_f = 250\ \mu\text{J}$; energy lost in $R = \mathbf{250\ \mu\text{J}}$ (independent of $R$).

---

## 2. Inverting Op-Amp Amplifier (Gain −10)

![Fig. 2: Inverting Op-Amp Amplifier — Schematic, Transient Clipping, and Closed-Loop Bode](opamp_lab.png)

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius: 4px;overflow:hidden;border: 1px solid #d4d4d8;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=opamp" title="Interactive Circuit Simulator" style="width:100%;height: 540px;border: 1px solid #d4d4d8;display:block;" loading="lazy"></iframe>
</div>

### Theory & Key Equations

With negative feedback and the non-inverting terminal grounded, the inverting node sits at **virtual ground** ($v_- \approx 0\text{ V}$). Since negligible current enters the op-amp input:

$$A_v = \frac{V_{out}}{V_{in}} = -\frac{R_f}{R_{in}}, \qquad Z_{in} \approx R_{in}$$

For a real op-amp with finite Gain-Bandwidth Product ($\text{GBW}$), the closed-loop $-3\text{ dB}$ bandwidth depends on the **noise gain** $(1 + R_f/R_{in})$, not $|A_v|$:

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
- **Photodiode Transimpedance Amplifiers (TIA):** Removing $R_{in}$ turns the stage into a current-to-voltage converter for optical sensors and LiDAR receivers.
- **Sensor Scaling & Attenuation:** Unlike non-inverting amplifiers ($|A_v| \ge 1$), inverting topologies support gains less than 1 to scale high-voltage sensors down to ADC input ranges.
- **Active Integrators & Filters:** Replacing $R_f$ with a capacitor or parallel $R_f \parallel C_f$ forms precision integrators and single-pole active low-pass filters.

### Practice Problems (GATE & Analog Interview)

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

---

## 3. Buck DC-DC Converter (12 V → 5 V, 1 A)

![Fig. 3: Buck DC-DC Converter — Schematic, Inductor Current, and Output Ripple](buck_lab.png)

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius: 4px;overflow:hidden;border: 1px solid #d4d4d8;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=buck" title="Interactive Circuit Simulator" style="width:100%;height: 540px;border: 1px solid #d4d4d8;display:block;" loading="lazy"></iframe>
</div>

### Theory & Key Equations

In Continuous Conduction Mode (CCM), inductor volt-second balance over one switching period $T_s = 1/f_{sw}$ gives:

$$V_{out} = D\,V_{in}, \qquad \Delta I_L = \frac{V_{out}(1 - D)}{L\,f_{sw}}, \qquad \Delta V_{out} = \frac{\Delta I_L}{8\,C\,f_{sw}}$$

- **CCM/DCM Boundary:** The converter enters Discontinuous Conduction Mode (DCM) when load current drops below $I_{out,\text{crit}} = \frac{\Delta I_L}{2}$.
- **First-Pass Sizing ($12\text{ V} \to 5\text{ V}, 1\text{ A}, 100\text{ kHz}, 30\%\text{ ripple}$):** $D = 0.417$, $\Delta I_L = 0.3\text{ A}$, $L_{\min} = \frac{5(12-5)}{0.3 \times 10^5 \times 12} = 97.2\ \mu\text{H} \to \mathbf{100\ \mu\text{H}}$.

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
- **Consumer Electronics & USB-PD:** High-frequency (500 kHz – 2.2 MHz) synchronous buck converters inside laptops, smartphones, and fast chargers for $>94\%$ efficiency.

### Practice Problems (GATE EE & TI SLVA477C)

1. **Inductor Volt-Second Balance (GATE EE 2016 Shift 1):** In a steady-state ideal buck converter, the inductor voltage is $+30\text{ V}$ during $T_{\text{on}}$ and $-20\text{ V}$ during $T_{\text{off}}$. Find the duty cycle $D$ and input voltage $V_g$.  
   *Answer:* $V_{L,\text{off}} = -V_o = -20\text{ V} \Rightarrow V_o = 20\text{ V}$; $V_g - V_o = 30\text{ V} \Rightarrow V_g = \mathbf{50\text{ V}}$; $D = 20/50 = \mathbf{0.4}$.
2. **Parallel Interleaved Buck Switch Current (GATE EE 2018 Q.50):** Two identical CCM buck converters in parallel share a $100\text{ V}$ input and $1\ \Omega$ load equally with $D = 0.5$ at $1\text{ kHz}$. Find the average current through switch $S_1$.  
   *Answer:* $V_o = 50\text{ V}$, $I_o = 50\text{ A}$, each inductor carries $I_L = 25\text{ A}$. Switch $S_1$ conducts only during $D$, so $I_{S1,\text{avg}} = D\,I_L = 0.5 \times 25 = \mathbf{12.5\text{ A}}$.
3. **Inductor Ripple & CCM Boundary:** A $12\text{ V} \to 5\text{ V}$ buck converter operates at $f_{sw} = 100\text{ kHz}$ with $L = 100\ \mu\text{H}$. Find $\Delta I_L$ and the minimum load current to remain in CCM.  
   *Answer:* $D = 5/12 = 0.4167 \Rightarrow \Delta I_L = \frac{5(1 - 0.4167)}{100\times 10^{-6}\times 10^5} = \mathbf{0.292\text{ A}}$; $I_{out,\text{crit}} = \Delta I_L/2 = \mathbf{0.146\text{ A}}$.
4. **Output Capacitor Sizing (TI SLVA477C):** For the converter in Problem 3, find the minimum ideal capacitance $C$ to keep peak-to-peak output voltage ripple $\Delta V_{out} \le 10\text{ mV}$.  
   *Answer:* $C = \frac{\Delta I_L}{8 f_{sw} \Delta V_{out}} = \frac{0.292}{8 \times 10^5 \times 0.01} = \mathbf{36.5\ \mu\text{F}}$ (neglecting ESR).
5. **Diode vs. Synchronous MOSFET Conduction Loss:** At $I_{out} = 2\text{ A}$, $D = 0.417$, compare freewheeling conduction loss between a Schottky diode ($V_F = 0.45\text{ V}$) and a synchronous MOSFET ($R_{DS,\text{on}} = 20\text{ m}\Omega$).  
   *Answer:* Diode: $P_D = (1-D) V_F I_{out} = 0.583 \times 0.45 \times 2 = \mathbf{0.525\text{ W}}$. Sync MOSFET: $P_M = (1-D) I_{out}^2 R_{DS,\text{on}} = 0.583 \times 4 \times 0.02 = \mathbf{0.047\text{ W}}$ ($>11\times$ lower loss).

---

## 4. Common-Emitter BJT Amplifier (2N3904)

![Fig. 4: Common-Emitter BJT Amplifier — Schematic, DC Load Line, and AC Inversion](bjt_lab.png)

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius: 4px;overflow:hidden;border: 1px solid #d4d4d8;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=bjt" title="Interactive Circuit Simulator" style="width:100%;height: 540px;border: 1px solid #d4d4d8;display:block;" loading="lazy"></iframe>
</div>

### Theory & Key Equations

Using Thévenin's equivalent for the base voltage divider ($R_1, R_2$):

$$V_{TH} = V_{CC}\frac{R_2}{R_1 + R_2}, \qquad R_{TH} = R_1 \parallel R_2, \qquad I_B = \frac{V_{TH} - V_{BE}}{R_{TH} + (\beta + 1)R_E}$$

With $I_C = \beta I_B$ and $V_{CE} = V_{CC} - I_C R_C - I_E R_E$, the small-signal midband voltage gain (with AC load $R_L$ and thermal resistance $r_e = V_T / I_E \approx 26\text{ mV}/I_E$) is:

$$A_v \approx -\frac{R_C \parallel R_L}{R_E + r_e} \quad (\text{unbypassed } R_E), \qquad A_v \approx -\frac{R_C \parallel R_L}{r_e} \quad (\text{bypassed } R_E)$$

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
- **RF & IF Tuned Amplifiers:** Replacing $R_C$ with an LC tank (e.g., 10.7 MHz FM IF stage) creates narrowband high-gain RF stages.
- **Sensor & Actuator Front Ends:** Amplifies millivolt transducer outputs or converts logic-level signals into higher-voltage drive swings.

### Practice Problems (Analog Design & GATE)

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

---

## 5. Class-AB Push-Pull Audio Output Stage

![Fig. 5: Class-AB Diode-Biased Push-Pull Stage — Schematic, Crossover Comparison, and Thermal Power](classab_lab.png)

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius: 4px;overflow:hidden;border: 1px solid #d4d4d8;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=classab" title="Interactive Circuit Simulator" style="width:100%;height: 540px;border: 1px solid #d4d4d8;display:block;" loading="lazy"></iframe>
</div>

### Theory & Key Equations

In a pure Class-B push-pull stage, neither transistor conducts while $|v_{in}| < V_{BE} \approx 0.7\text{ V}$, creating severe **crossover distortion**. Adding two forward-biased diodes ($D_1, D_2$) between the NPN and PNP bases pre-biases both transistors slightly above cutoff ($\approx 2 V_{BE}$ drop), eliminating the dead zone while retaining near-Class-B efficiency:

$$P_{L,\max} = \frac{V_p^2}{2 R_L}, \qquad \eta_{\text{Class B, max}} = \frac{\pi}{4} \approx 78.5\%, \qquad P_{D,\text{max per BJT}} = \frac{V_{CC}^2}{\pi^2 R_L}$$

Worst-case transistor power dissipation occurs not at full swing, but at $V_p = \frac{2}{\pi} V_{CC} \approx 0.637\,V_{CC}$. Small emitter ballast resistors ($R_e = 0.22\text{--}0.47\ \Omega$) provide local negative feedback to prevent **thermal runaway**.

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
- **Hi-Fi Studio Monitors & Headphone Amplifiers:** Linear output stages where ultra-low Total Harmonic Distortion (THD $< 0.01\%$) and flat phase response matter more than battery life.
- **Op-Amp Output Stages:** Almost every general-purpose and precision operational amplifier internally uses a Class-AB output stage to sink and source load current cleanly.

### Practice Problems (GATE & Audio Engineering)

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

---

## 6. Class-D Audio Amplifier (PWM + LC Filter)

![Fig. 6: Class-D PWM Amplifier — Schematic, 100 kHz Switching Carrier, and Butterworth LC Output](classd_lab.png)

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius: 4px;overflow:hidden;border: 1px solid #d4d4d8;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=classd" title="Interactive Circuit Simulator" style="width:100%;height: 540px;border: 1px solid #d4d4d8;display:block;" loading="lazy"></iframe>
</div>

### Theory & Key Equations

A Class-D amplifier compares the analog audio signal $v_{\text{audio}}(t)$ against a high-frequency triangle carrier ($f_{sw} = 100\text{--}500\text{ kHz}$) to generate a **Pulse-Width Modulated (PWM)** signal driving a MOSFET half-bridge (or Bridge-Tied Load, BTL). Because the output MOSFETs operate strictly as switches (fully ON or fully OFF), theoretical efficiency approaches **100%** (practically **85–94%**).

A 2nd-order **Butterworth** ($\zeta = 1/\sqrt{2}$) LC low-pass filter recovers the baseband audio while attenuating the switching carrier at **$-40\text{ dB/decade}$**:

$$L = \frac{\sqrt{2}\,R_L}{2\pi f_c}, \qquad C = \frac{1}{2\pi f_c \sqrt{2}\,R_L}, \qquad H(s) = \frac{\omega_c^2}{s^2 + \sqrt{2}\omega_c s + \omega_c^2}$$

For $R_L = 8\ \Omega$ and $f_c = 30\text{ kHz}$: $L = \mathbf{60.0\ \mu\text{H}}$ (use $56\text{--}68\ \mu\text{H}$) and $C = \mathbf{470\text{ nF}}$.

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
- **High-Power Subwoofers & PA Systems:** Delivers hundreds of watts into $2\text{--}4\ \Omega$ loads with compact thermal footprints.

### Practice Problems (ADI / TI Class-D Design & Interview)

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

---

## 7. L-Network Impedance Match (50 Ω → 200 Ω at 10 MHz)

![Fig. 7: RF Low-Pass L-Network — Schematic, S11 Return Loss, and S21 Transmission](lmatch_lab.png)

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius: 4px;overflow:hidden;border: 1px solid #d4d4d8;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=lmatch" title="Interactive Circuit Simulator" style="width:100%;height: 540px;border: 1px solid #d4d4d8;display:block;" loading="lazy"></iframe>
</div>

### Theory & Key Equations

To match a lower resistance $R_S$ to a higher resistance $R_L$ ($R_L > R_S$), place the **shunt** reactance across the larger resistance ($R_L$) and the **series** reactance adjacent to the smaller resistance ($R_S$). The required quality factor $Q$ and reactances are:

$$Q = \sqrt{\frac{R_L}{R_S} - 1}, \qquad X_S = Q\,R_S, \qquad X_P = \frac{R_L}{Q}$$

For the low-pass L-section (series inductor $L$, shunt capacitor $C$) matching $50\ \Omega \to 200\ \Omega$ at $f_0 = 10\text{ MHz}$:

$$Q = \sqrt{\frac{200}{50} - 1} = \sqrt{3} = 1.732, \qquad L = \frac{Q\,R_S}{2\pi f_0} = \mathbf{1.38\ \mu\text{H}}, \qquad C = \frac{1}{2\pi f_0 (R_L / Q)} = \mathbf{138\text{ pF}}$$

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

### Python Simulation (Input Impedance, Return Loss $S_{11}$ & Insertion Loss)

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

- **RF Power Amplifier & LNA Front Ends:** Matches low-impedance PA outputs ($5\text{--}15\ \Omega$) to $50\ \Omega$ antennas while suppressing harmonics via the low-pass L-topology.
- **Automotive GNSS, Cellular & Key-Fob (433/868 MHz) Antennas:** Tunes PCB trace/chip antennas to $50\ \Omega$ to maximize radiated power and minimize VSWR reflections.
- **13.56 MHz NFC / RFID & ISM Transceivers:** Classic low-pass L/Pi matching between transceiver differential pins and loop antennas.

### Practice Problems (RF Design & GATE)

1. **50 Ω to 250 Ω Match at 50 MHz:** Design a low-pass L-network (DC-passing) to match $R_S = 50\ \Omega$ to $R_L = 250\ \Omega$ at $f_0 = 50\text{ MHz}$.  
   *Answer:* $Q = \sqrt{250/50 - 1} = \mathbf{2}$; $X_S = 100\ \Omega \Rightarrow L = \mathbf{318.3\text{ nH}}$; $X_P = 250/2 = 125\ \Omega \Rightarrow C = \mathbf{25.46\text{ pF}}$.
2. **Low-Pass vs. High-Pass L-Network Choice:** When should you choose a series-$C$ / shunt-$L$ (high-pass) L-network instead of series-$L$ / shunt-$C$ (low-pass)?  
   *Answer:* Choose **low-pass** to attenuate RF harmonics and pass DC bias; choose **high-pass** when you need DC blocking between stages or want to shunt low-frequency ESD/hum to ground.
3. **Why Shunt Goes on the Larger Resistance:** Why must the shunt element always connect across the higher resistance ($R_L > R_S$) in a 2-element L-network?  
   *Answer:* Adding a shunt reactance to $R_L$ transforms its equivalent series resistance *downward* by $R_L/(1 + Q^2) = R_S$; putting the shunt on $R_S$ would lower it even further, moving away from $R_L$.
4. **Bandwidth & Loaded $Q$:** Estimate the approximate $-3\text{ dB}$ fractional bandwidth of the $50\ \Omega \to 200\ \Omega$ L-network at $10\text{ MHz}$ ($Q = 1.732$).  
   *Answer:* For a matched L-section, loaded $Q_L = Q/2 = 0.866$, giving $\text{BW} \approx f_0 / Q_L \approx \mathbf{11.5\text{ MHz}}$ (broadband match).
5. **Independent $Q$ Control:** Why can't a 2-element L-network set both impedance ratio and bandwidth independently, and what topology solves this?  
   *Answer:* In an L-network, $Q = \sqrt{R_L/R_S - 1}$ is fixed strictly by the resistance ratio. Using a 3-element **Pi** or **T** network introduces a virtual intermediate resistance, allowing independent choice of higher $Q$ (narrower bandwidth / stronger harmonic rejection).

---

## 8. 10 MHz Colpitts LC Oscillator (BJT)

![Fig. 8: 10.2 MHz Colpitts LC Oscillator — Schematic and Pi-Tank Barkhausen Response](colpitts_lab.png)

### Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius: 4px;overflow:hidden;border: 1px solid #d4d4d8;">
  <iframe src="/electronics-circuits-lab/index.html?circuit=colpitts" title="Interactive Circuit Simulator" style="width:100%;height: 540px;border: 1px solid #d4d4d8;display:block;" loading="lazy"></iframe>
</div>

### Theory & Key Equations

A **Colpitts oscillator** uses a capacitive voltage divider ($C_1, C_2$) in parallel with an inductor $L$ to form a $\pi$-network resonant tank that supplies $180^\circ$ of phase shift at resonance (combining with the $180^\circ$ inversion of a common-emitter BJT to satisfy the **Barkhausen $360^\circ$ phase criterion**):

$$C_{\text{eq}} = \frac{C_1 C_2}{C_1 + C_2}, \qquad f_0 = \frac{1}{2\pi\sqrt{L\,C_{\text{eq}}}}$$


$$C_{\text{eq}} = 110\text{ pF}, \qquad f_0 = \frac{1}{2\pi\sqrt{2.2\times 10^{-6}\times 110\times 10^{-12}}} = \mathbf{10.23\text{ MHz}}$$

For oscillation startup, the loop gain must satisfy $|A_v\,\beta| \ge 1$, requiring minimum BJT gain $h_{fe} \ge \frac{C_1}{C_2}$ (or $g_m R_{\text{tank}} \ge \frac{C_1}{C_2}$).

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
- **Quartz Crystal Oscillators (Pierce / Colpitts Crystal):** Replacing $L$ with a quartz crystal operating in its inductive region yields ppm-level clock references for MCUs, Automotive Ethernet PHYs, and SoCs.
- **RF Test & Signal Generators:** Preferred over Hartley oscillators above ~1 MHz because capacitors have lower parasitics and simpler tap ratios than tapped inductors.

### Practice Problems (GATE ECE & RF Interview)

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