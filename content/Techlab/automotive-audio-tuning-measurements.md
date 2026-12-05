---
title: "Automotive Audio Tuning Measurements"
date: 2026-10-25
draft: false
summary: "Comprehensive in-car audio measurement methodology building on the AES TC-AA white paper—covering frequency response, seat-to-seat spectral uniformity, THD, IMD, Max SPL, and impulsive distortion."
tags: ["Automotive", "Audio", "Acoustics", "TechLab"]
---

<link rel="stylesheet" href="/tools/auto-audio.css">

In 2023, the Audio Engineering Society (AES) Technical Committee on Automotive Audio (TC-AA) published a white paper [1] proposing a standardized measurement configuration for in-car audio systems. This article builds on that work, using the same six-microphone configuration to perform a more comprehensive suite of measurements—including seat-to-seat spectral uniformity, THD, intermodulation distortion (IMD), Max SPL at 10% distortion, and advanced impulsive distortion.

Making accurate audio measurements in vehicles is increasingly complex as manufacturers integrate spatial audio, sound zones, headrest speakers, and vibration exciters. While the 2023 TC-AA white paper focused on three core metrics (frequency response, Max SPL, and impulsive distortion), its test configuration provides a repeatable foundation for deep system characterization and vehicle integrity testing.

## Test Configuration

All measurements were conducted using the TC-AA recommended test configuration inside a modern electric vehicle parked in a quiet underground garage. All user-accessible audio controls (tone, fader, EQ, and spatial modes) were reset to factory defaults prior to testing.

Six ¼-inch measurement microphones were positioned on a stand in the driver's seat per TC-AA guidelines: **74 cm** height, **30°** inclination, centered in the seat with stand legs against the backrest, **10 cm** clearance from the closest microphone to the headrest, and **100 cm** from the brake pedal to the seat backrest.

<div class="aa-fig not-prose"><div class="aa-wrap aa-diag"><canvas id="aa-fig1"></canvas></div><div class="aa-cap"><strong>Figure 1:</strong> Automotive measurement configuration with Bluetooth A2DP transmission (SoundCheck PC → USB → AmpConnect 621 → BQC-4149 Bluetooth → Vehicle Head Unit &amp; Speakers → 6-Microphone Array).</div></div>

- **Audio Interface:** AmpConnect 621 six-input interface with wide dynamic range and auto-ranging for high SNR.
- **Software:** Listen's SoundCheck for ISO 1/3-octave spatial power averaging across all six microphones, TC-AA stimuli, IMD, and perceptual Rub &amp; Buzz analysis.
- **Bluetooth Interface:** BQC-4149 using A2DP for controlled frequency response and SNR.
- **Calibration:** Each microphone was individually calibrated with a Brüel &amp; Kjær 4231 acoustical calibrator to account for temperature and cabling losses, alongside analog and digital interface calibration.

## System Characterization Measurements

### Frequency Response

Frequency response was evaluated at **80 dBA** (typical listening level below loudness compensation thresholds) using 30-second monophonic correlated pink noise across left and right channels with delay compensation. Individual microphones show standing-wave and reflection dips between **200 Hz and 400 Hz**, whereas the six-microphone spatial power average yields a smooth curve that correlates closely with perceived tonal balance.

<div class="aa-fig not-prose"><div class="aa-wrap"><canvas id="aa-fig2"></canvas></div><div class="aa-cap"><strong>Figure 2:</strong> Frequency response curves for each array microphone (dotted) and calculated six-microphone power average (solid) with correlated pink noise at 80 dBA.</div></div>

Repeating the measurement with **uncorrelated pink noise** (randomized left/right channels) better reflects real-world music playback, producing approximately 6 dB less output above 1 kHz and 8–11 dB less below 1 kHz compared to correlated pink noise.

<div class="aa-fig not-prose"><div class="aa-wrap"><canvas id="aa-fig3"></canvas></div><div class="aa-cap"><strong>Figure 3:</strong> Power-averaged frequency response comparing correlated (CPN) and uncorrelated (UPN) pink noise at 80 dBA.</div></div>

### Seat-to-Seat Spectral Uniformity

Repeating the correlated pink noise sweep across all four seating positions reveals that rear passenger seats exhibit a narrower bass peak (~63 Hz), a sharper dip near 160 Hz, and slightly lower treble than front seats, with spectral differences exceeding **10 dB** around 40 Hz.

<div class="aa-fig not-prose"><div class="aa-wrap"><canvas id="aa-fig4"></canvas></div><div class="aa-cap"><strong>Figure 4:</strong> Power-averaged frequency response measured at each of the four seats (1L, 1R, 2L, 2R) at 80 dBA.</div></div>

<div class="aa-fig not-prose"><div class="aa-wrap"><canvas id="aa-fig5"></canvas></div><div class="aa-cap"><strong>Figure 5:</strong> Seat-to-seat spectral uniformity at 80 dBA (20–200 Hz), peaking above 10 dB near 40 Hz and ~6 dB near 125 Hz.</div></div>

### Total Harmonic Distortion (THD)

THD was measured at **80 dBA** using a high-to-low stepped sine sweep in 1/12-octave steps to delay compressor activation and minimize cabin ringing. Spatial power-averaged THD averages roughly **2.2%** from 50 Hz to 10 kHz, rising near 21 Hz (~14%) and showing a minor peak (~4%) around 65–70 Hz.

<div class="aa-fig not-prose"><div class="aa-wrap"><canvas id="aa-fig6"></canvas></div><div class="aa-cap"><strong>Figure 6:</strong> Fundamental frequency response and power-averaged THD (%) at 80 dBA SPL.</div></div>

### Intermodulation Distortion (IMD)

Using a two-tone stimulus (fixed **50 Hz** tone plus a sweeping tone from **20 kHz down to 150 Hz** at 90 dBA), IMD is highest in the mid-bass/lower-midrange (~5.8% between 550 Hz and 1 kHz), shows a crossover-related bump near **1.5 kHz**, and falls below 1% above 3 kHz—averaging approximately **2%** overall.

<div class="aa-fig not-prose"><div class="aa-wrap"><canvas id="aa-fig7"></canvas></div><div class="aa-cap"><strong>Figure 7:</strong> Fundamental level and power-averaged intermodulation distortion (%) at 90 dBA SPL.</div></div>

### Maximum SPL

Measured at maximum head-unit volume with a 30-second broadband (20 Hz–20 kHz), -12 dBFS monophonic pink noise stimulus (12 dB crest factor), the system achieved an overall Max SPL of **103 dBC**—likely intentionally limited to prevent severe low-frequency amplifier clipping.

<div class="aa-fig not-prose"><div class="aa-wrap"><canvas id="aa-fig8"></canvas></div><div class="aa-cap"><strong>Figure 8:</strong> Max SPL 1/3-octave spectrum across all six microphones and overall 103 dBC level at maximum volume.</div></div>

### Max SPL at a Fixed Percentage Distortion

To bypass limiter/compressor time constants without damaging transducers, a **50-cycle tone burst** is stepped up in 3 dB increments until THD exceeds 10%, backed off 3 dB, and refined in 0.5 dB steps at each 1/3-octave frequency. At 250 Hz the system hits the 10% THD limit, whereas at 400–500 Hz maximum input level is reached before 10% distortion.

<div class="aa-fig not-prose"><div class="aa-wrap"><canvas id="aa-fig9"></canvas></div><div class="aa-cap"><strong>Figure 9:</strong> Max SPL and corresponding THD (%) vs. frequency using 50-cycle tone bursts.</div></div>

<div class="aa-fig not-prose"><div class="aa-wrap"><canvas id="aa-fig10"></canvas></div><div class="aa-cap"><strong>Figure 10:</strong> Maximum stimulus level (dBFS) reached at each 1/3-octave frequency.</div></div>

## Vehicle Integrity Measurements

### Impulsive Distortion (Buzz, Squeak &amp; Rattle)

Using a logarithmic sine sweep with a tracking high-pass filter at 10× the stimulus frequency, crest factors above 3 dB (transients > 8 dB) flag mechanical buzz, squeak, and rattle. Distortion was inaudible at 80 dBA, but appeared clearly at **90 dBA** between **200 Hz and 300 Hz**.

<div class="aa-fig not-prose"><div class="aa-wrap"><canvas id="aa-fig11"></canvas></div><div class="aa-cap"><strong>Figure 11:</strong> Crest factor of impulsive distortion at 90 dBA SPL, peaking near 10 dB between 200–300 Hz.</div></div>

**Perceptual Rub &amp; Buzz (ePRB)** applies psychoacoustic masking curves to isolate only audible distortion, exposing both the **200–300 Hz** rattle (~24 phons) and a sharper secondary peak at **600 Hz** (~11 phons) missed by standard crest-factor analysis.

<div class="aa-fig not-prose"><div class="aa-wrap"><canvas id="aa-fig12"></canvas></div><div class="aa-cap"><strong>Figure 12:</strong> Fundamental response and Perceptual Rub &amp; Buzz (phons) at 90 dBA SPL.</div></div>

Tracking **time transients** across individual microphones isolates prominent bursts on **Mic 4 and Mic 5** between **11 and 12 seconds**, pinpointing a rattling driver-side door panel.

<div class="aa-fig not-prose"><div class="aa-wrap"><canvas id="aa-fig13"></canvas></div><div class="aa-cap"><strong>Figure 13:</strong> Time transients of impulsive distortion at 90 dBA SPL, highlighting Mic 4 and Mic 5 bursts at 11–12 s.</div></div>

## Conclusions and Future Work

The calibrated TC-AA configuration provides a repeatable baseline for comparing automotive infotainment systems while scaling smoothly to advanced R&amp;D and end-of-line diagnostics. As cabin audio evolves to include ceiling/headrest speakers, seat vibration exciters, Dolby Atmos, and independent sound zones, combining acoustic, vibration, electrical, and psychoacoustic metrics will remain essential for correlating objective measurements with human perception.

## TC-AA Test Configuration Reference

| Parameter | TC-AA Recommended Specification |
| :--- | :--- |
| **Size** | ¼-inch microphone for minimal influence on the cabin sound field |
| **Type** | Pressure microphone for accurate measurement across multiple interior sound sources |
| **Sensitivity** | High-sensitivity microphone with low inherent noise floor (critical for distortion tests) |
| **Dynamic Range** | High-sensitivity mic: ~25 dBA – 145 dB; Low-sensitivity mic: ~40 dBA – 166 dB |
| **Frequency Range** | High-sensitivity mic: ~5 Hz – 20 kHz (±2 dB, up to 40 kHz corrected); Low-sensitivity mic: ~5 Hz – 70 kHz (±2 dB) |

<div class="aa-fig not-prose"><div class="aa-wrap aa-diag"><canvas id="aa-figA"></canvas></div><div class="aa-cap"><strong>Figure A:</strong> Recommended 6-microphone array numbering and orientation (5–6 Rearward, 3–4 Center, 1–2 Forward).</div></div>

<div class="aa-fig not-prose"><div class="aa-wrap aa-diag"><canvas id="aa-figB"></canvas></div><div class="aa-cap"><strong>Figure B:</strong> TC-AA array geometry: X = 13.2 cm, Z = 7.6 cm, Y = 15.0 cm, tilted 30° from horizontal.</div></div>

## References

1. Audio Engineering Society (AES) Technical Committee on Automotive Audio, *In-Car Acoustic Measurements*, White Paper, October 2023.
2. IEC 61672: *Electroacoustics – Sound level meters*, International Electrotechnical Commission.
3. ANSI S1.11-2004 Class 0 &amp; IEC 61260-1:2014, *Reference Standard for nth-Octave Filters*.

*Originally published in audioXpress, June 2025.*

<script src="/tools/auto-audio.js" defer></script>
