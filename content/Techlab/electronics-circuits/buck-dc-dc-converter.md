---
title: "Buck DC-DC Converter (12 V â†’ 5 V, 1 A)"
description: "Step-down buck converter at 100 kHz: volt-second balance, inductor/capacitor sizing, LTspice netlist, Python switching simulation, applications, and 5 GATE EE problems."
weight: 3
showDate: true
showReadingTime: true
showTableOfContents: true
date: 2026-12-24
tags: ["Power Electronics", "Buck Converter", "LTspice", "TechLab"]
---

{{< katex >}}


## Interactive Circuit Simulation

<div style="margin:1.2rem 0;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);">
  <iframe src="/electronics-circuits-lab/index.html?circuit=buck" title="Interactive Circuit Simulator" style="width:100%;height:610px;border:0;display:block;" loading="lazy"></iframe>
</div>

## Theory & Key Equations

In Continuous Conduction Mode (CCM), inductor volt-second balance over one switching period $T_s = 1/f_{sw}$ gives:

$$V_{out} = D\,V_{in}, \qquad \Delta I_L = \frac{V_{out}(1 - D)}{L\,f_{sw}}, \qquad \Delta V_{out} = \frac{\Delta I_L}{8\,C\,f_{sw}}$$

- **CCM/DCM Boundary:** The converter enters Discontinuous Conduction Mode (DCM) when load current drops below $I_{out,\text{crit}} = \frac{\Delta I_L}{2}$.
- **First-Pass Sizing ($12\text{ V} \to 5\text{ V}, 1\text{ A}, 100\text{ kHz}, 30\%\text{ ripple}$):** $D = 0.417$, $\Delta I_L = 0.3\text{ A}$, $L_{\min} = \frac{5(12-5)}{0.3 \times 10^5 \times 12} = 97.2\ \mu\text{H} \to \mathbf{100\ \mu\text{H}}$.

## LTspice Netlist (`buck_12v_5v.cir`)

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

## Python Simulation (Exact Switched ODE Solver)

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

## Practical Industry Applications

- **Data Center Power Delivery (Microsoft / Google):** 48 V â†’ 12 V and 12 V â†’ 0.8â€“1.8 V multi-phase synchronous buck Voltage Regulator Modules (VRMs) powering server CPUs, GPUs, and AI accelerators.
- **Automotive ECU & IVI Power Trees:** Wide-input buck regulators stepping 12 V / 24 V battery rails down to 5 V, 3.3 V, and 1.1 V SoC/display rails (surviving load-dump and cold-crank transients).
- **Consumer Electronics & USB-PD:** High-frequency (500 kHz â€“ 2.2 MHz) synchronous buck converters inside laptops, smartphones, and fast chargers for $>94\%$ efficiency.

## Practice Problems (GATE EE & TI SLVA477C)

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