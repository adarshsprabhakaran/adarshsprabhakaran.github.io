---
title: "Visualize"
date: 2026-12-12
description: "Agent Skill for interactive, voice-narrated 3D CAD cutaways and 2D tactile explainers."
tags: ["Visualization", "3D CAD", "Three.js", "Agent Skills", "TechLab"]
series: ["TechLab Tools"]
showTableOfContents: true
---

**Visualize** turns a one-line prompt into a standalone offline HTML visual explanation backed by a tested simulation model, live telemetry, interactive controls, and offline Kokoro voice narration.

## Repository

{{< github repo="adarshsprabhakaran/Visualize" showThumbnail=false >}}

## Interactive Gallery

{{< button href="https://aaryan1524.github.io/Visualize/" target="_blank" >}}
Open Visualize Gallery
{{< /button >}}

## Key Capabilities

- **Engine A (3D Physical CAD Studio):** Three.js orthographic matte-clay cutaways with procedural GLSL volumetric shaders for machines, engines, optics, and hardware.
- **Engine C (2D Tactile Conceptual Studio):** Braun/Rams-inspired interactive diagrams for algorithms, protocols, distributed systems, circuits, and ML mechanisms.
- **Model-verified pipeline:** One tested `simModel()` drives the animation, telemetry, and interactive *Now You Try* challenges, verified via headless Chrome QA and independent review gates.
- **Standalone offline output:** Exports a single self-contained HTML file with light/dark modes, What-If variants, parameter sliders, and optional offline Kokoro TTS voiceover.