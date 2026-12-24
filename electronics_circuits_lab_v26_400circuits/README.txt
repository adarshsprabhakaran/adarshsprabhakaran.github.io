Electronics Circuits Lab — Complete 400-Circuit Suite (v26)

Files:
- fix_electronics_circuits_v26_400circuits.ps1 : One-click repo-root-safe installer
- static/electronics-circuits-lab/index.html   : Complete 400-circuit interactive simulator (v26)
- content/Techlab/electronics-circuits/index.md: Textbook index strictly numbered 1..400 across 6 domain categories (&v=26)

Usage (PowerShell anywhere inside your repo):
  powershell -ExecutionPolicy Bypass -File .\fix_electronics_circuits_v26_400circuits.ps1

Fixed & Added in v26:
- Renumbered ALL 400 circuit headings strictly sequentially (1 to 400) in reading order across all 6 categories
- Added 200 new circuits (201-400):
  * Fundamentals & Passive (+34): AC bridges, Butterworth/Chebyshev/Bessel LC ladders, L/H/O/Bridged-T pads, EMI filters, sensors
  * Analog & Active (+40): Tow-Thomas, Fliege, elliptic/Bessel/Chebyshev active filters, Brokaw bandgap, OTA/Gm-C/SC, Miller/telescopic op-amps
  * Power Electronics (+36): Interleaved buck, 4-switch buck-boost, ZETA, PSFB, DAB, Vienna/Totem-Pole PFC, eFuse, UVLO/OVLO, EV precharge
  * Audio & FX (+24): Class-A JFET, Class-AB Sziklai, Class-D BTL, 3-way crossover, parametric/tilt/FMV EQs, fuzz/muff/optocomp/VCA/reverb
  * Timing, Logic & Mixed-Signal (+34): CMOS/Schmitt/MUX/decoder/adder/CLA, Johnson/LFSR/counters, watchdog/POR, level shifter, R-2R/dual-slope/pipeline ADC
  * RF & Oscillators (+32): Butler/Seiler/Vackar/Franklin/Meissner/Pierce/JFET/Hartley oscs, rat-race/branch-line/Lange/Guanella/Ruthroff/Marchand, Doherty/Class-E/F PAs, PIN switch/atten, Costas/FM demod, PLL Type-II
