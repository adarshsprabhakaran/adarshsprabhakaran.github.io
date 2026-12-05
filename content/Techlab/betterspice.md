---
title: "BetterSPICE"
date: 2026-12-05
description: "Live Rust + WebAssembly SPICE circuit simulator forked into TechLab©."
tags: ["SPICE", "Circuit Simulation", "Electronics", "TechLab"]
series: ["TechLab Tools"]
showTableOfContents: true
---

**BetterSPICE** is a free, open-source circuit simulator built in Rust and WebAssembly that runs live as you draw schematics and supports full transient, AC, DC, noise, FFT, and Monte Carlo analyses checked against `ngspice`.

## Repository

{{< github repo="adarshsprabhakaran/BetterSPICE" showThumbnail=true >}}

## Launch in Browser

{{< button href="https://app.bspicesim.com" target="_blank" >}}
Open BetterSPICE Web App
{{< /button >}}

*(Once GitHub Pages is enabled on your fork, update the button URL above to `https://adarshsprabhakaran.github.io/BetterSPICE/` to serve your own build directly under your domain.)*

## Key Capabilities

- **Live simulation**: Wire voltages and current dots animate as you edit schematics.
- **ngspice-grade analysis**: Transient (`F5`), AC sweep (`F7`), operating point (`F9`), FFT, noise, pole-zero, loop gain, and tolerance analysis.
- **Imports**: Supports KiCad, EasyEDA Pro, LTspice, and SPICE netlists.
- **Microcontroller co-simulation**: Run control firmware directly inside the circuit schematic.