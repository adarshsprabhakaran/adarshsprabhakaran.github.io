---
title: "EE 010 606 L03 — Artificial Neural Networks"
linkTitle: "Artificial Neural Networks"
weight: 80
description: "MGU B.Tech EE (2010 Scheme) · Semester 6 · EE 010 606 L03 — Artificial Neural Networks (4 credits)."
tags: ["B.Tech EE", "Semester 6", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 606 L03`
- **Semester:** Semester 6
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hours tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 56–57)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To impart the basic concepts and application of neural networks
- To give an introduction to MATLAB based neural network programming

Pre-requisites: Fundamental Programming Concepts.

## Syllabus Overview

### Module I — (15 hours)

Fundamentals of ANN – Biological prototype – Neural Network Concepts, Definitions -
Activation. Functions – single layer and multilayer networks. Training ANNs – perceptrons –
Exclusive OR problem – Linear seperability – storage efficiency – perceptron learning -
perceptron training algorithms – Hebbian learning rule - Delta rule – Kohonen learning law –
problem with the perceptron training algorithm
Introduction to MATLAB Neural network tool box. Basic MATLAB transfer functions like
purlin, hardlim, hardlims ,tansig, logsig etc and basic programming

### Module II — ( 15 hours)

The back propagation Neural network – Architecture of the back propagation Network –
Training algorithm – network configurations – Back propagation error surfaces – Back
propagation learning laws – Network paralysis _ Local minima – temporal instability.
Introduction to nntool. Basic supervised programming with nn tool.

### Module III — ( 10 hours)

Counter propagation Networks – Architecture of the counter propagation network – Kohonen
layer – Training the Kohonen layer – preprocessing the input vectors – initialising the weight
vectors – Statisitical properties. Training the Grossberg layer- Feed forward counter
propagation Neural Networks – Applications.

### Module IV — (10 hours)

Statistical methods – simulated annealing – Bloltzman Training – Cauchy training -artificial
specific heat methods. Application to general non-linear optimization problems – back
propagation and cauchy training

### Module V — (10 hours)

Hopfield net – stability – Associative memory – statistical Hopfield networks – Applications
– ART NETWORKS –Bidirectional Associative memories- retreiving stored information.
Encoding the association – continuous BAMS
Application of neural network for load forcasting, image enhancement, signal processing,
pattern recognition etc.

## Text Books

1. Philip D.Wasserman, Neural Computing (Theory and Practice )
2. J.Zuradha, Introduction to Artificial Neural System ,Jaico Publishers

## References

1. S. Rajasekaran and G.A.V.Pai, Neural Networks, Fuzzy Logic and Genetic
algorithms, PHI, 2003.
2. Hung T. Nguyen,Nadipuram.R Prasad ,Fuzzy and Neural Control, CRC Press, 2002.
3. Neural Network Toolbox, www.mathworks.com.
4. Kalyanmoyi Deb, Multi-Objective Optimization using Evolutionary
Algorithms,Wiley,2001
5. Robert Hecht-Nilson, Neuro Computing
6. Simon Haykin, "Neural Networks- A comprehensive foundation", Pearson Education,
2001.

---

## Comprehensive Lecture Notes

> **Roadmap:** Artificial Neural Networks (ANNs) emulate the massively parallel, adaptive information processing of biological brains. Module I builds the single neuron, activation functions, classical learning rules, linear separability, and MATLAB basics. Module II derives the workhorse Backpropagation (MLP) algorithm. Module III studies hybrid competitive–supervised Counter Propagation Networks (Kohonen + Grossberg). Module IV introduces stochastic optimization (Simulated Annealing, Boltzmann & Cauchy training) to escape local minima. Module V covers recurrent associative memories (Hopfield, BAM), ART networks, and power/signal engineering applications.

---

### Module I — Fundamentals of ANN, Perceptrons & Learning Rules

#### 1.1 Biological Prototype vs. Artificial Neuron
The human brain contains roughly \(10^{11}\) neurons with \(10^{14}\)–\(10^{15}\) synaptic connections operating at millisecond speeds in massive parallelism.

| Biological Structure | Artificial Neuron Equivalent | Role |
|---|---|---|
| **Dendrites** | Input vector \(\mathbf{x} = [x_1, \dots, x_n]^T\) | Receive incoming signals |
| **Synapse** | Synaptic weight \(w_i\) | Scales input (excitatory \(w_i > 0\), inhibitory \(w_i < 0\)) |
| **Soma (Cell Body)** | Adder \(\sum\) + Bias \(b\) | Computes net input \(v = \sum_{i=1}^n w_i x_i + b\) |
| **Activation Threshold** | Activation / Transfer function \(f(v)\) | Nonlinearly maps net input to output \(y = f(v)\) |
| **Axon** | Output connection \(y\) | Broadcasts signal to downstream neurons |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Inputs -->
  <g font-size="11.5" font-weight="700" text-anchor="end">
    <text x="58" y="48" fill="#3b82f6">x₁</text>
    <text x="58" y="96" fill="#3b82f6">x₂</text>
    <text x="58" y="144" fill="#3b82f6">xₙ</text>
    <text x="58" y="196" fill="#f59e0b">1 (bias)</text>
  </g>
  <g fill="#3b82f6" fill-opacity="0.18" stroke="#3b82f6" stroke-width="1.8">
    <circle cx="80" cy="44" r="14"/>
    <circle cx="80" cy="92" r="14"/>
    <circle cx="80" cy="140" r="14"/>
  </g>
  <circle cx="80" cy="192" r="14" fill="#f59e0b" fill-opacity="0.18" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="80" y="196" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">+1</text>
  <text x="80" y="121" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">⋮</text>
  <!-- Synaptic connections -->
  <g stroke="currentColor" stroke-width="1.8">
    <line x1="94" y1="44" x2="275" y2="105"/>
    <line x1="94" y1="92" x2="275" y2="112"/>
    <line x1="94" y1="140" x2="275" y2="120"/>
    <line x1="94" y1="192" x2="275" y2="128" stroke="#f59e0b"/>
  </g>
  <!-- Weight badges -->
  <g font-size="10.5" font-weight="700" text-anchor="middle">
    <rect x="150" y="52" width="38" height="20" rx="5" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="1.3"/>
    <text x="169" y="66" fill="#10b981">w₁</text>
    <rect x="150" y="88" width="38" height="20" rx="5" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="1.3"/>
    <text x="169" y="102" fill="#10b981">w₂</text>
    <rect x="150" y="124" width="38" height="20" rx="5" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="1.3"/>
    <text x="169" y="138" fill="#10b981">wₙ</text>
    <rect x="150" y="160" width="38" height="20" rx="5" fill="#f59e0b" fill-opacity="0.18" stroke="#f59e0b" stroke-width="1.3"/>
    <text x="169" y="174" fill="#f59e0b">b</text>
  </g>
  <!-- Summing junction -->
  <circle cx="305" cy="115" r="30" fill="#3b82f6" fill-opacity="0.1" stroke="currentColor" stroke-width="2.2"/>
  <text x="305" y="121" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">Σ</text>
  <text x="305" y="165" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600">Summing Junction</text>
  <!-- Arrow to activation -->
  <line x1="335" y1="115" x2="405" y2="115" stroke="currentColor" stroke-width="2"/>
  <polygon points="405,111 416,115 405,119" fill="currentColor"/>
  <text x="374" y="105" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">net = v</text>
  <!-- Activation block -->
  <rect x="416" y="75" width="115" height="80" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="2.2"/>
  <!-- Mini sigmoid inside -->
  <path d="M 432 135 C 455 135, 462 115, 474 115 C 486 115, 492 95, 514 95" fill="none" stroke="#8b5cf6" stroke-width="2.6"/>
  <line x1="432" y1="115" x2="514" y2="115" stroke="currentColor" stroke-opacity="0.25" stroke-width="1"/>
  <line x1="474" y1="90" x2="474" y2="140" stroke="currentColor" stroke-opacity="0.25" stroke-width="1"/>
  <text x="474" y="175" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700">Activation  f(v)</text>
  <!-- Output -->
  <line x1="531" y1="115" x2="605" y2="115" stroke="#ef4444" stroke-width="2.4"/>
  <polygon points="605,111 616,115 605,119" fill="#ef4444"/>
  <text x="624" y="119" fill="#ef4444" font-size="13" font-weight="700">y = f(v)</text>
  <text x="340" y="216" text-anchor="middle" fill="currentColor" font-size="11" opacity="0.82">Mathematical model:   v = w₁x₁ + w₂x₂ + … + wₙxₙ + b = wᵀx + b,     y = f(v)</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: McCulloch–Pitts / Perceptron artificial neuron model showing weighted inputs, bias, summing junction, and nonlinear activation function.</figcaption>
</figure>

#### 1.2 Activation Functions (with MATLAB Transfer Function Names)

| Function Name | MATLAB Function | Formula \(f(v)\) | Output Range | Derivative \(f'(v)\) |
|---|---|---|---|---|
| **Linear** | `purelin` | \(v\) | \((-\infty, +\infty)\) | \(1\) |
| **Hard Limit (Unipolar)** | `hardlim` | \(1\) if \(v \ge 0\), else \(0\) | \(\{0, 1\}\) | \(0\) (discontinuous) |
| **Symmetric Hard Limit** | `hardlims` | \(+1\) if \(v \ge 0\), else \(-1\) | \(\{-1, +1\}\) | \(0\) (discontinuous) |
| **Binary Sigmoid** | `logsig` | \(\dfrac{1}{1 + e^{-v}}\) | \((0, 1)\) | \(f(v)\,[1 - f(v)]\) |
| **Bipolar Sigmoid / Tanh** | `tansig` | \(\dfrac{2}{1 + e^{-2v}} - 1 = \tanh(v)\) | \((-1, +1)\) | \(1 - f(v)^2\) |
| **ReLU** (modern) | `poslin` | \(\max(0, v)\) | \([0, \infty)\) | \(1\) if \(v > 0\), else \(0\) |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 260" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Panel 1: hardlim & hardlims -->
  <g transform="translate(20,20)">
    <text x="95" y="14" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">hardlim / hardlims</text>
    <line x1="15" y1="95" x2="175" y2="95" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.3"/>
    <line x1="95" y1="30" x2="95" y2="160" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.3"/>
    <!-- hardlim (0 to 1) -->
    <polyline points="20,95 95,95 95,50 170,50" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
    <!-- hardlims (-1 to +1) -->
    <polyline points="20,140 95,140 95,50 170,50" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="5 3"/>
    <text x="165" y="42" text-anchor="end" fill="#3b82f6" font-size="9.5" font-weight="700">hardlim</text>
    <text x="30" y="154" fill="#ef4444" font-size="9.5" font-weight="700">hardlims</text>
    <text x="90" y="47" text-anchor="end" fill="currentColor" font-size="9">+1</text>
    <text x="90" y="148" text-anchor="end" fill="currentColor" font-size="9">-1</text>
  </g>
  <!-- Panel 2: logsig & tansig -->
  <g transform="translate(245,20)">
    <text x="95" y="14" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">logsig / tansig</text>
    <line x1="15" y1="95" x2="175" y2="95" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.3"/>
    <line x1="95" y1="30" x2="95" y2="160" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.3"/>
    <!-- logsig (0 to 1) -->
    <path d="M 20 94 C 55 94, 78 88, 95 72.5 C 112 57, 135 50, 170 50" fill="none" stroke="#10b981" stroke-width="2.5"/>
    <!-- tansig (-1 to +1) -->
    <path d="M 20 139 C 55 139, 76 132, 95 95 C 114 58, 135 50, 170 50" fill="none" stroke="#8b5cf6" stroke-width="2.5"/>
    <text x="45" y="84" fill="#10b981" font-size="9.5" font-weight="700">logsig</text>
    <text x="40" y="152" fill="#8b5cf6" font-size="9.5" font-weight="700">tansig</text>
    <text x="90" y="47" text-anchor="end" fill="currentColor" font-size="9">+1</text>
    <text x="90" y="148" text-anchor="end" fill="currentColor" font-size="9">-1</text>
  </g>
  <!-- Panel 3: purelin & poslin (ReLU) -->
  <g transform="translate(470,20)">
    <text x="95" y="14" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">purelin / ReLU (poslin)</text>
    <line x1="15" y1="95" x2="175" y2="95" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.3"/>
    <line x1="95" y1="30" x2="95" y2="160" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.3"/>
    <!-- purelin -->
    <line x1="30" y1="155" x2="160" y2="35" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="5 3"/>
    <!-- ReLU -->
    <polyline points="20,95 95,95 160,35" fill="none" stroke="#3b82f6" stroke-width="2.6"/>
    <text x="150" y="86" text-anchor="end" fill="#3b82f6" font-size="9.5" font-weight="700">poslin (ReLU)</text>
    <text x="55" y="148" fill="#f59e0b" font-size="9.5" font-weight="700">purelin</text>
  </g>
  <text x="340" y="218" text-anchor="middle" fill="currentColor" font-size="11" opacity="0.82">Differentiable activations (logsig, tansig, ReLU) enable gradient-based Backpropagation training.</text>
  <text x="340" y="236" text-anchor="middle" fill="currentColor" font-size="10.2" opacity="0.72">Note: logsig'(v) = y(1 − y)   |   tansig'(v) = 1 − y²   |   purelin'(v) = 1</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.2: Standard MATLAB Neural Network Toolbox transfer (activation) functions comparing discontinuous threshold units, smooth sigmoids, linear, and ReLU curves.</figcaption>
</figure>

#### 1.3 Perceptrons, Linear Separability & the XOR Problem
A **single-layer perceptron** partitions input space with a single hyperplane:
$$w_1 x_1 + w_2 x_2 + \dots + w_n x_n + b = 0$$
- **Linearly separable functions:** AND, OR, NAND, NOR can all be separated by a single straight line.
- **XOR Problem (Minsky & Papert, 1969):** Inputs \((0,0),(1,1) \to 0\) and \((0,1),(1,0) \to 1\) lie at diagonally opposite corners of the unit square. **No single line** can separate them! Solving XOR requires a **multilayer network** (at least one hidden layer with 2 neurons combining two linear half-planes).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- LEFT: AND Gate (Linearly Separable) -->
  <g transform="translate(55,20)">
    <text x="100" y="14" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">AND Gate (Linearly Separable)</text>
    <line x1="30" y1="155" x2="180" y2="155" stroke="currentColor" stroke-width="1.6"/>
    <line x1="30" y1="155" x2="30" y2="30" stroke="currentColor" stroke-width="1.6"/>
    <text x="186" y="159" fill="currentColor" font-size="11">x₁</text>
    <text x="26" y="25" text-anchor="middle" fill="currentColor" font-size="11">x₂</text>
    <!-- Points -->
    <circle cx="55" cy="135" r="9" fill="#ef4444" fill-opacity="0.2" stroke="#ef4444" stroke-width="2"/>
    <text x="55" y="139" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">0</text>
    <circle cx="145" cy="135" r="9" fill="#ef4444" fill-opacity="0.2" stroke="#ef4444" stroke-width="2"/>
    <text x="145" y="139" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">0</text>
    <circle cx="55" cy="60" r="9" fill="#ef4444" fill-opacity="0.2" stroke="#ef4444" stroke-width="2"/>
    <text x="55" y="64" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">0</text>
    <circle cx="145" cy="60" r="10" fill="#10b981" fill-opacity="0.3" stroke="#10b981" stroke-width="2.2"/>
    <text x="145" y="64" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">1</text>
    <!-- Single separating line -->
    <line x1="78" y1="35" x2="178" y2="120" stroke="#3b82f6" stroke-width="2.6"/>
    <text x="148" y="92" fill="#3b82f6" font-size="10" font-weight="700">Single boundary</text>
    <text x="100" y="185" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="600">Solved by 1 Perceptron ✓</text>
  </g>
  <line x1="340" y1="22" x2="340" y2="205" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="4 4"/>
  <!-- RIGHT: XOR Gate (NOT Linearly Separable) -->
  <g transform="translate(390,20)">
    <text x="105" y="14" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">XOR Gate (Not Linearly Separable)</text>
    <line x1="30" y1="155" x2="180" y2="155" stroke="currentColor" stroke-width="1.6"/>
    <line x1="30" y1="155" x2="30" y2="30" stroke="currentColor" stroke-width="1.6"/>
    <text x="186" y="159" fill="currentColor" font-size="11">x₁</text>
    <text x="26" y="25" text-anchor="middle" fill="currentColor" font-size="11">x₂</text>
    <!-- Points -->
    <circle cx="55" cy="135" r="9" fill="#ef4444" fill-opacity="0.2" stroke="#ef4444" stroke-width="2"/>
    <text x="55" y="139" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">0</text>
    <circle cx="145" cy="60" r="9" fill="#ef4444" fill-opacity="0.2" stroke="#ef4444" stroke-width="2"/>
    <text x="145" y="64" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700">0</text>
    <circle cx="145" cy="135" r="10" fill="#10b981" fill-opacity="0.3" stroke="#10b981" stroke-width="2.2"/>
    <text x="145" y="139" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">1</text>
    <circle cx="55" cy="60" r="10" fill="#10b981" fill-opacity="0.3" stroke="#10b981" stroke-width="2.2"/>
    <text x="55" y="64" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">1</text>
    <!-- Two boundaries needed -->
    <line x1="35" y1="98" x2="112" y2="155" stroke="#8b5cf6" stroke-width="2.2" stroke-dasharray="5 3"/>
    <line x1="88" y1="35" x2="175" y2="98" stroke="#8b5cf6" stroke-width="2.2" stroke-dasharray="5 3"/>
    <text x="105" y="185" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="600">Needs 2-Layer MLP (2 lines) ✗/✓</text>
  </g>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.3: Geometric interpretation of linear separability. A single perceptron draws one hyperplane (solves AND), whereas XOR requires two hyperplanes combined by a hidden layer.</figcaption>
</figure>

#### 1.4 Classical Learning Rules & Storage Efficiency
- **Hebbian Learning Rule** (unsupervised, correlation-based): *"Cells that fire together, wire together."*
  $$\Delta w_i = \eta\,x_i\,y \qquad (\text{or } \Delta w_i = x_i t \text{ in supervised Hebb net})$$
- **Perceptron Learning Rule** (supervised, bipolar threshold):
  If \(y \ne t\): \(w_i^{\text{new}} = w_i^{\text{old}} + \eta\,t\,x_i\), \(b^{\text{new}} = b^{\text{old}} + \eta\,t\). (Equivalently \(\Delta w_i = \eta(t - y)x_i\) for binary \(0/1\).)
  - *Perceptron Convergence Theorem:* Guaranteed to converge in finite steps **if and only if** patterns are linearly separable.
  - *Problem with Perceptron Training:* Oscillates forever without converging on non-linearly separable data (like XOR); uses discontinuous step function so cannot extend directly to hidden layers.
- **Delta (Widrow–Hoff / LMS) Rule** (supervised, continuous error minimization):
  $$\Delta w_i = \eta\,(t - y)\,f'(v)\,x_i$$
  Minimizes mean-squared error \(E = \frac{1}{2}(t - y)^2\) via gradient descent.
- **Kohonen Learning Law** (unsupervised, winner-take-all competitive): Only the winning neuron \(c\) updates its weights toward input \(\mathbf{x}\):
  $$\mathbf{w}_c^{\text{new}} = \mathbf{w}_c^{\text{old}} + \alpha\left(\mathbf{x} - \mathbf{w}_c^{\text{old}}\right)$$
- **Storage Efficiency / Capacity:** A single perceptron with \(n\) inputs can shatter at most \(2(n+1)\) random patterns (Cover's theorem). In associative memories, storage capacity is far smaller (e.g., Hopfield \(\approx 0.14 N\)).

#### 1.5 Introduction to MATLAB Neural Network Toolbox
```matlab
% Basic transfer functions & single-layer perceptron in MATLAB
x = -5:0.1:5;
y1 = hardlim(x);    % Unipolar step {0, 1}
y2 = hardlims(x);   % Bipolar step {-1, +1}
y3 = purelin(x);    % Linear
y4 = logsig(x);     % Binary sigmoid (0, 1)
y5 = tansig(x);     % Bipolar sigmoid (-1, +1)

% Train a perceptron on AND gate
P = [0 0 1 1; 0 1 0 1];
T = [0 0 0 1];
net = perceptron;
net = train(net, P, T);
Y = net(P);         % Output: [0 0 0 1]
```

#### Worked Problems — Module I

**Problem 1.1 (Perceptron Learning — Bipolar AND Gate):**
Train a single-layer perceptron with bipolar inputs \(x_1, x_2 \in \{-1, +1\}\) for the AND gate (\(t = +1\) only for \((1,1)\)). Start with \(w_1 = w_2 = b = 0\), learning rate \(\eta = 1\), threshold \(\theta = 0\), and activation \(y = +1\) if \(v > 0\), \(0\) if \(v = 0\), \(-1\) if \(v < 0\). Show two epochs.

*Solution:*
- Update rule: if \(y \ne t\), then \(w_i \leftarrow w_i + \eta t x_i\), \(b \leftarrow b + \eta t\).

| Epoch | Input \((x_1, x_2)\) | Target \(t\) | Net \(v = b + w_1 x_1 + w_2 x_2\) | Output \(y\) | Update? | New \((w_1, w_2),\,b\) |
|---|---|---|---|---|---|---|
| **1** | \((+1,+1)\) | \(+1\) | \(0\) | \(0\) | Yes | \((+1, +1),\,+1\) |
| **1** | \((+1,-1)\) | \(-1\) | \(1+1-1=+1\) | \(+1\) | Yes | \((0, +2),\,0\) |
| **1** | \((-1,+1)\) | \(-1\) | \(0+0+2=+2\) | \(+1\) | Yes | \((+1, +1),\,-1\) |
| **1** | \((-1,-1)\) | \(-1\) | \(-1-1-1=-3\) | \(-1\) | No | \((+1, +1),\,-1\) |
| **2** | \((+1,+1)\) | \(+1\) | \(-1+1+1=+1\) | \(+1\) | No | \((+1, +1),\,-1\) |
| **2** | \((+1,-1)\) | \(-1\) | \(-1+1-1=-1\) | \(-1\) | No | \((+1, +1),\,-1\) |
| **2** | \((-1,+1)\) | \(-1\) | \(-1-1+1=-1\) | \(-1\) | No | \((+1, +1),\,-1\) |
| **2** | \((-1,-1)\) | \(-1\) | \(-1-1-1=-3\) | \(-1\) | No | \((+1, +1),\,-1\) |

- **Answer:** Converges cleanly at end of Epoch 2 with **\(w_1 = 1,\; w_2 = 1,\; b = -1\)** (decision line: \(x_1 + x_2 - 1 = 0\)).

**Problem 1.2 (Delta Rule Weight Update):**
A linear neuron (\(y = v\)) has input \(\mathbf{x} = [1.0,\; 0.5,\; -1.0]\), weights \(\mathbf{w} = [0.2,\; -0.3,\; 0.4]\), bias \(b = 0.1\), target \(t = 1.0\), and learning rate \(\eta = 0.5\). Find the updated weights and bias after one step.

*Solution:*
- \(v = 0.1 + (0.2)(1.0) + (-0.3)(0.5) + (0.4)(-1.0) = 0.1 + 0.2 - 0.15 - 0.4 = -0.25\).
- Error \(e = t - y = 1.0 - (-0.25) = 1.25\).
- \(\Delta w_i = \eta e x_i = (0.5)(1.25)x_i = 0.625\,x_i\):
  - \(w_1^{\text{new}} = 0.2 + 0.625(1.0) = 0.825\)
  - \(w_2^{\text{new}} = -0.3 + 0.625(0.5) = 0.0125\)
  - \(w_3^{\text{new}} = 0.4 + 0.625(-1.0) = -0.225\)
  - \(b^{\text{new}} = 0.1 + 0.625(1.0) = 0.725\)
- **Answer:** \(\mathbf{w}^{\text{new}} = [0.825,\; 0.0125,\; -0.225]\), \(b^{\text{new}} = 0.725\).

---

### Module II — The Backpropagation Neural Network (BPN)

#### 2.1 Architecture & Training Algorithm
A **Multilayer Perceptron (MLP)** trained by **Backpropagation** (Rumelhart, Hinton & Williams, 1986) performs gradient descent on the total squared error \(E = \frac{1}{2}\sum_k (t_k - y_k)^2\) using the chain rule to propagate error sensitivities \(\delta\) backward from output to hidden layers.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- Layer headings -->
  <g font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">
    <text x="115" y="24">Input Layer</text>
    <text x="340" y="24">Hidden Layer (h)</text>
    <text x="565" y="24">Output Layer (y)</text>
  </g>
  <!-- Forward weights v_ij and w_jk -->
  <g stroke="#3b82f6" stroke-width="1.5" stroke-opacity="0.7">
    <line x1="137" y1="80" x2="318" y2="62"/><line x1="137" y1="80" x2="318" y2="128"/><line x1="137" y1="80" x2="318" y2="194"/>
    <line x1="137" y1="168" x2="318" y2="62"/><line x1="137" y1="168" x2="318" y2="128"/><line x1="137" y1="168" x2="318" y2="194"/>
    <line x1="362" y1="62" x2="543" y2="128"/>
    <line x1="362" y1="128" x2="543" y2="128"/>
    <line x1="362" y1="194" x2="543" y2="128"/>
  </g>
  <!-- Input nodes -->
  <circle cx="115" cy="80" r="22" fill="#3b82f6" fill-opacity="0.16" stroke="#3b82f6" stroke-width="2"/>
  <text x="115" y="85" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">x₁</text>
  <circle cx="115" cy="168" r="22" fill="#3b82f6" fill-opacity="0.16" stroke="#3b82f6" stroke-width="2"/>
  <text x="115" y="173" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">x₂</text>
  <!-- Hidden nodes -->
  <circle cx="340" cy="62" r="22" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="2"/>
  <text x="340" y="67" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">h₁</text>
  <circle cx="340" cy="128" r="22" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="2"/>
  <text x="340" y="133" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">h₂</text>
  <circle cx="340" cy="194" r="22" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="2"/>
  <text x="340" y="199" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">h₃</text>
  <!-- Output node -->
  <circle cx="565" cy="128" r="22" fill="#8b5cf6" fill-opacity="0.16" stroke="#8b5cf6" stroke-width="2"/>
  <text x="565" y="133" text-anchor="middle" fill="#8b5cf6" font-size="12" font-weight="700">y₁</text>
  <!-- Weight labels -->
  <text x="230" y="57" fill="#3b82f6" font-size="10.5" font-weight="700">Weights  v_ij</text>
  <text x="455" y="82" fill="#3b82f6" font-size="10.5" font-weight="700">Weights  w_jk</text>
  <!-- Error comparison -->
  <line x1="587" y1="128" x2="628" y2="128" stroke="#8b5cf6" stroke-width="2"/>
  <text x="642" y="122" fill="#ef4444" font-size="10" font-weight="700">e =</text>
  <text x="642" y="136" fill="#ef4444" font-size="10" font-weight="700">t − y</text>
  <!-- Forward pass banner -->
  <line x1="120" y1="232" x2="560" y2="232" stroke="#3b82f6" stroke-width="2.4"/>
  <polygon points="560,228 572,232 560,236" fill="#3b82f6"/>
  <text x="340" y="227" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">Forward Pass: compute h_j, y_k, and error E = ½(t − y)²</text>
  <!-- Backward pass banner -->
  <line x1="560" y1="252" x2="120" y2="252" stroke="#ef4444" stroke-width="2.4" stroke-dasharray="6 3"/>
  <polygon points="120,248 108,252 120,256" fill="#ef4444"/>
  <text x="340" y="248" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700">Backward Pass: propagate δ_k → δ_j and update w_jk, v_ij</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Multi-Layer Backpropagation Network (MLP) showing the forward signal propagation (blue) and backward error-sensitivity δ propagation (red dashed).</figcaption>
</figure>

**Step-by-step Backpropagation Equations (using `logsig`, \(f'(z) = f(z)[1-f(z)]\)):**
1. **Feedforward:**
   $$z_j = \sum_i v_{ij} x_i + b_j, \quad h_j = f(z_j); \qquad z_k = \sum_j w_{jk} h_j + b_k, \quad y_k = f(z_k)$$
2. **Output-layer error signal (\(\delta_k\)):**
   $$\delta_k = (t_k - y_k)\,f'(z_k) = (t_k - y_k)\,y_k(1 - y_k)$$
3. **Hidden-layer error signal (\(\delta_j\)):**
   $$\delta_j = f'(z_j)\sum_k \delta_k w_{jk} = h_j(1 - h_j)\sum_k \delta_k w_{jk}$$
4. **Weight & bias updates** (with optional **momentum \(\alpha_m\)** to damp oscillations):
   $$\Delta w_{jk}(t) = \eta\,\delta_k\,h_j + \alpha_m\,\Delta w_{jk}(t-1), \qquad \Delta v_{ij}(t) = \eta\,\delta_j\,x_i + \alpha_m\,\Delta v_{ij}(t-1)$$

#### 2.2 Error Surfaces & Training Pitfalls
- **Error Surfaces:** Non-convex, high-dimensional landscapes containing flat plateaus, narrow ravines, saddle points, and multiple local minima.
- **Network Paralysis:** Too large a learning rate \(\eta\) drives net inputs deep into the saturated flat tails of `logsig`/`tansig`, where \(f'(v) \to 0\), freezing weight updates (\(\Delta w \approx 0\)).
- **Local Minima:** Steepest descent gets trapped in a suboptimal valley instead of the global minimum. Remedies: momentum, weight re-initialization, **simulated annealing**, or stochastic optimizers (Adam/Levenberg–Marquardt).
- **Temporal Instability:** Continuously adapting weights online can overwrite previously learned patterns (catastrophic forgetting), especially when \(\eta\) is too high.
- **MATLAB `nntool` / `feedforwardnet`:** Interactive GUI (`nntool`) or scripting (`net = feedforwardnet([10]); net = train(net, P, T); Y = net(P);`) configures hidden layers, data split (train/val/test), performance function (MSE), and stopping criteria.

#### Worked Problem — Module II

**Problem 2.1 (Complete 1-Iteration Backpropagation Pass):**
A 2–2–1 BPN uses `logsig` activation on both hidden and output layers with \(\eta = 0.5\). Inputs: \(x_1 = 1.0, x_2 = 0.0\); target \(t = 1.0\). Initial weights:
- Input → Hidden: \(v_{11} = 0.3, v_{21} = 0.2, b_1 = 0.1\) (to \(h_1\)); \(v_{12} = -0.1, v_{22} = 0.4, b_2 = -0.2\) (to \(h_2\)).
- Hidden → Output: \(w_1 = 0.5, w_2 = -0.4, b_o = 0.2\).
Perform one complete forward and backward pass and report updated weights.

*Solution:*
- **Step 1 (Forward pass — Hidden layer):**
  $$z_{h1} = (0.3)(1) + (0.2)(0) + 0.1 = 0.40 \implies h_1 = \frac{1}{1+e^{-0.40}} = 0.5987$$
  $$z_{h2} = (-0.1)(1) + (0.4)(0) - 0.2 = -0.30 \implies h_2 = \frac{1}{1+e^{0.30}} = 0.4256$$
- **Step 2 (Forward pass — Output layer & error):**
  $$z_y = (0.5)(0.5987) + (-0.4)(0.4256) + 0.2 = 0.3291 \implies y = \frac{1}{1+e^{-0.3291}} = 0.5815$$
  $$E = \frac{1}{2}(t - y)^2 = \frac{1}{2}(1 - 0.5815)^2 = 0.08755$$
- **Step 3 (Backward pass — Error signals \(\delta\)):**
  $$\delta_y = (1 - 0.5815)(0.5815)(1 - 0.5815) = 0.10183$$
  $$\delta_{h1} = \delta_y w_1 h_1(1-h_1) = (0.10183)(0.5)(0.5987)(0.4013) = 0.01223$$
  $$\delta_{h2} = \delta_y w_2 h_2(1-h_2) = (0.10183)(-0.4)(0.4256)(0.5744) = -0.00996$$
- **Step 4 (Weight updates with \(\eta = 0.5\)):**
  - Output: \(w_1^{\text{new}} = 0.5 + 0.5(0.10183)(0.5987) = \mathbf{0.5305}\); \(w_2^{\text{new}} = -0.4 + 0.5(0.10183)(0.4256) = \mathbf{-0.3783}\); \(b_o^{\text{new}} = 0.2 + 0.5(0.10183) = \mathbf{0.2509}\).
  - Hidden \(h_1\): \(v_{11}^{\text{new}} = 0.3 + 0.5(0.01223)(1) = \mathbf{0.3061}\); \(v_{21}^{\text{new}} = 0.2000\); \(b_1^{\text{new}} = \mathbf{0.1061}\).
  - Hidden \(h_2\): \(v_{12}^{\text{new}} = -0.1 + 0.5(-0.00996)(1) = \mathbf{-0.1050}\); \(v_{22}^{\text{new}} = 0.4000\); \(b_2^{\text{new}} = \mathbf{-0.2050}\).

---

### Module III — Counter Propagation Networks (CPN)

#### 3.1 Architecture (Hecht-Nielsen, 1987)
A **Counter Propagation Network** acts as a fast, statistically optimal **look-up table / self-programming associative mapper** combining **unsupervised competitive clustering (Kohonen layer)** with **supervised outstar mapping (Grossberg layer)**. It trains ~10–100× faster than Backpropagation!

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- 3 stages: Input X -> Kohonen -> Grossberg -> Output Y -->
  <rect x="28" y="65" width="110" height="100" rx="10" fill="#3b82f6" fill-opacity="0.14" stroke="#3b82f6" stroke-width="2"/>
  <text x="83" y="108" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">Normalized</text>
  <text x="83" y="125" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">Input  X</text>
  <text x="83" y="143" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.8">‖X‖ = 1</text>

  <line x1="138" y1="115" x2="210" y2="115" stroke="currentColor" stroke-width="2.2"/>
  <polygon points="210,111 222,115 210,119" fill="currentColor"/>
  <text x="178" y="103" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">W_ij</text>
  <text x="178" y="132" text-anchor="middle" fill="currentColor" font-size="9" opacity="0.75">Unsupervised</text>

  <rect x="222" y="45" width="165" height="140" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="2.2"/>
  <text x="304" y="70" text-anchor="middle" fill="#10b981" font-size="12.5" font-weight="700">Kohonen Layer</text>
  <text x="304" y="88" text-anchor="middle" fill="currentColor" font-size="10">(Winner-Take-All)</text>
  <circle cx="265" cy="126" r="14" fill="#10b981" fill-opacity="0.2" stroke="#10b981" stroke-width="1.6"/>
  <text x="265" y="130" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">0</text>
  <circle cx="304" cy="126" r="16" fill="#ef4444" fill-opacity="0.3" stroke="#ef4444" stroke-width="2.2"/>
  <text x="304" y="130" text-anchor="middle" fill="#ef4444" font-size="11" font-weight="700">1*</text>
  <circle cx="343" cy="126" r="14" fill="#10b981" fill-opacity="0.2" stroke="#10b981" stroke-width="1.6"/>
  <text x="343" y="130" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">0</text>
  <text x="304" y="164" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.85">k_c = 1, others = 0</text>

  <line x1="387" y1="115" x2="458" y2="115" stroke="currentColor" stroke-width="2.2"/>
  <polygon points="458,111 470,115 458,119" fill="currentColor"/>
  <text x="426" y="103" text-anchor="middle" fill="#8b5cf6" font-size="10.5" font-weight="700">U_jk</text>
  <text x="426" y="132" text-anchor="middle" fill="currentColor" font-size="9" opacity="0.75">Supervised</text>

  <rect x="470" y="65" width="130" height="100" rx="10" fill="#8b5cf6" fill-opacity="0.14" stroke="#8b5cf6" stroke-width="2"/>
  <text x="535" y="106" text-anchor="middle" fill="#8b5cf6" font-size="12" font-weight="700">Grossberg</text>
  <text x="535" y="123" text-anchor="middle" fill="#8b5cf6" font-size="12" font-weight="700">Outstar Layer</text>
  <text x="535" y="143" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.8">Y ≈ target vector</text>

  <line x1="600" y1="115" x2="646" y2="115" stroke="#ef4444" stroke-width="2.2"/>
  <polygon points="646,111 658,115 646,119" fill="#ef4444"/>
  <text x="665" y="119" fill="#ef4444" font-size="12" font-weight="700">Y</text>

  <text x="340" y="210" text-anchor="middle" fill="currentColor" font-size="10.5" opacity="0.82">Forward-only CPN shown | Full CPN adds bidirectional mapping X ↔ Y across the shared Kohonen cluster layer.</text>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Forward-only Counter Propagation Network (CPN) linking unsupervised Kohonen competitive clustering to supervised Grossberg outstar output mapping.</figcaption>
</figure>

#### 3.2 Preprocessing, Weight Initialization & Two-Phase Training
- **Preprocessing (Normalization):** Input vectors are normalized to unit length on the \(n\)-dimensional hypersphere:
  $$\hat{\mathbf{x}} = \frac{\mathbf{x}}{\|\mathbf{x}\|} = \frac{\mathbf{x}}{\sqrt{\sum_i x_i^2}}$$
  So maximizing dot product \(\mathbf{w}_j \cdot \hat{\mathbf{x}}\) is **equivalent** to minimizing Euclidean distance \(\|\hat{\mathbf{x}} - \mathbf{w}_j\|\).
- **Initializing Weights:** Randomly near the center/distribution of normalized inputs, or using **convex combination method** (starts all weights at \((1/\sqrt{n}, \dots, 1/\sqrt{n})\) and gradually blends in input vectors so no "dead neurons" remain!).
- **Phase 1 — Kohonen Training:** For each input, pick winning neuron \(c = \arg\min_j \|\mathbf{x} - \mathbf{w}_j\|^2\) and update **only** the winner:
  $$\mathbf{w}_c^{\text{new}} = \mathbf{w}_c^{\text{old}} + \alpha\left(\mathbf{x} - \mathbf{w}_c^{\text{old}}\right)$$
  *Statistical property:* Converged Kohonen weights approximate the **probability density centroids** (vector quantization) of input clusters.
- **Phase 2 — Grossberg Training:** Hold Kohonen weights fixed; given target output \(\mathbf{y}^*\), update only weights leaving winner \(c\):
  $$u_{ck}^{\text{new}} = u_{ck}^{\text{old}} + \beta\left(y_k^* - u_{ck}^{\text{old}}\right)$$
  Converges to the **average target output** for every input falling into cluster \(c\).
- **Applications:** Data compression (vector quantization), rapid pattern classification, lookup-table function approximation, and statistical inverse modeling.

#### Worked Problem — Module III

**Problem 3.1 (Kohonen Winner Selection & Grossberg Update):**
A CPN has two Kohonen neurons with weights \(\mathbf{w}_1 = [0.2, 0.9]\) and \(\mathbf{w}_2 = [0.7, 0.5]\), and Grossberg weights leaving neuron 2 are \(\mathbf{u}_2 = [0.5, 0.5]\). For input \(\mathbf{x} = [0.8, 0.6]\) and target \(\mathbf{y}^* = [1.0, 0.0]\) with \(\alpha = 0.4, \beta = 0.3\), find the winner and both updated weight vectors.

*Solution:*
- **Squared Euclidean distances:**
  $$D_1^2 = (0.8 - 0.2)^2 + (0.6 - 0.9)^2 = 0.36 + 0.09 = 0.45$$
  $$D_2^2 = (0.8 - 0.7)^2 + (0.6 - 0.5)^2 = 0.01 + 0.01 = 0.02$$
- Since \(D_2^2 < D_1^2\), **Neuron 2 wins**!
- **Kohonen update:** \(\mathbf{w}_2^{\text{new}} = [0.7, 0.5] + 0.4([0.8, 0.6] - [0.7, 0.5]) = [0.7 + 0.04,\; 0.5 + 0.04] = \mathbf{[0.74,\; 0.54]}\).
- **Grossberg update:** \(\mathbf{u}_2^{\text{new}} = [0.5, 0.5] + 0.3([1.0, 0.0] - [0.5, 0.5]) = [0.5 + 0.15,\; 0.5 - 0.15] = \mathbf{[0.65,\; 0.35]}\).
- **Answer:** Winner = Neuron 2; \(\mathbf{w}_2^{\text{new}} = [0.74, 0.54]\), \(\mathbf{u}_2^{\text{new}} = [0.65, 0.35]\).

---

### Module IV — Statistical Methods & Stochastic Optimization

#### 4.1 Simulated Annealing (SA)
Inspired by metallurgical annealing (heating metal then cooling slowly to reach a low-energy crystal lattice), SA avoids local minima by occasionally **accepting uphill (worse) moves** with a temperature-dependent probability (Metropolis criterion):
$$P(\text{accept } \Delta E > 0) = \exp\!\left(-\frac{\Delta E}{k_B T}\right)$$
- At high \(T\): explores broadly (escapes local minima easily).
- As \(T \to 0\): behaves greedily, settling inside the global minimum.

#### 4.2 Boltzmann Training vs. Cauchy Training & Artificial Specific Heat
- **Boltzmann Machine / Training:** Weight perturbations follow a **Gaussian** distribution. Guaranteed convergence to the global minimum requires a very slow **logarithmic cooling schedule**:
  $$T(k) = \frac{T_0}{\ln(1 + k)}$$
- **Cauchy Training (Fast Simulated Annealing, Szu):** Replaces the Gaussian step generator with a heavy-tailed **Cauchy distribution** \(g(\Delta w) = \frac{T}{\pi(T^2 + \Delta w^2)}\). Occasional long jumps escape deep valleys rapidly, allowing a **much faster inverse-linear cooling schedule**:
  $$T(k) = \frac{T_0}{1 + k}$$
- **Artificial Specific Heat Methods:** Analogous to thermodynamic specific heat \(C(T) = \frac{\partial \langle E \rangle}{\partial T}\), monitoring peaks in \(C(T)\) detects **phase transitions** (critical temperatures where the network settles into major macro-structures), allowing the algorithm to cool *slowly* near critical temperatures and *rapidly* elsewhere!
- **Combining Backpropagation & Cauchy Training:** Hybrid training runs fast deterministic BP steps and periodically injects Cauchy-distributed random weight jumps (annealing) when the error plateaus in a local minimum—achieving both high speed and global optimality for non-linear optimization.

#### Worked Problem — Module IV

**Problem 4.1 (Metropolis Acceptance & Cooling Schedules):**
In a simulated annealing optimizer (take \(k_B = 1\)), a candidate weight step increases error by \(\Delta E = 2.5\). (a) Compute the acceptance probability at \(T = 10, 2.0, 1.0\), and \(0.5\). (b) Starting from \(T_0 = 100\), compare temperature after \(k = 100\) steps under Boltzmann vs. Cauchy cooling.

*Solution:*
- **Part (a):** \(P = e^{-2.5 / T}\):
  - \(T = 10.0 \implies e^{-0.25} = \mathbf{0.7788}\) (77.9% chance — broad exploration!)
  - \(T = 2.0 \implies e^{-1.25} = \mathbf{0.2865}\) (28.7%)
  - \(T = 1.0 \implies e^{-2.50} = \mathbf{0.0821}\) (8.2%)
  - \(T = 0.5 \implies e^{-5.00} = \mathbf{0.0067}\) (0.67% — nearly greedy!)
- **Part (b):**
  - Boltzmann: \(T(100) = \dfrac{100}{\ln(101)} = \dfrac{100}{4.6151} = \mathbf{21.67}\).
  - Cauchy: \(T(100) = \dfrac{100}{1 + 100} = \mathbf{0.9901}\) (22× faster cooling!).

---

### Module V — Hopfield Net, BAM, ART & Engineering Applications

#### 5.1 Discrete & Statistical Hopfield Network
A **single-layer, fully connected recurrent auto-associative memory** with **symmetric weights** (\(w_{ij} = w_{ji}\)) and **zero self-feedback** (\(w_{ii} = 0\)). To store \(P\) bipolar patterns \(\mathbf{s}^{(p)} \in \{-1, +1\}^N\):
$$w_{ij} = \begin{cases} \sum_{p=1}^P s_i^{(p)} s_j^{(p)}, & i \ne j \\ 0, & i = j \end{cases} \qquad \text{(Hebbian outer product)}$$
**Lyapunov Energy Function (Stability Proof):**
$$E(\mathbf{x}) = -\frac{1}{2}\sum_{i=1}^N \sum_{j=1}^N w_{ij} x_i x_j = -\frac{1}{2}\mathbf{x}^T \mathbf{W} \mathbf{x}$$
For asynchronous updates, every state flip produces \(\Delta E = -\Delta x_i \left(\sum_j w_{ij} x_j\right) \le 0\). Since \(E\) is bounded below, the network is **guaranteed to converge to a stable attractor (stored pattern)**.
- *Storage capacity:* \(\approx 0.14\,N\) patterns reliably.
- *Statistical Hopfield Network (Boltzmann Machine):* Replaces deterministic sign update with stochastic sigmoid probability \(P(x_i = +1) = \frac{1}{1 + e^{-\Delta E_i / T}}\) to avoid spurious local energy minima.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;">
<svg viewBox="0 0 680 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <!-- LEFT: 4-Neuron Hopfield Net -->
  <g transform="translate(20,18)">
    <text x="145" y="14" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">Hopfield Network (Auto-Associative)</text>
    <!-- Fully connected symmetric edges -->
    <g stroke="#3b82f6" stroke-width="1.8" stroke-opacity="0.7">
      <line x1="85" y1="68" x2="205" y2="68"/>
      <line x1="85" y1="168" x2="205" y2="168"/>
      <line x1="85" y1="68" x2="85" y2="168"/>
      <line x1="205" y1="68" x2="205" y2="168"/>
      <line x1="85" y1="68" x2="205" y2="168"/>
      <line x1="205" y1="68" x2="85" y2="168"/>
    </g>
    <circle cx="85" cy="68" r="20" fill="#3b82f6" fill-opacity="0.2" stroke="#3b82f6" stroke-width="2"/>
    <text x="85" y="73" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">x₁</text>
    <circle cx="205" cy="68" r="20" fill="#3b82f6" fill-opacity="0.2" stroke="#3b82f6" stroke-width="2"/>
    <text x="205" y="73" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">x₂</text>
    <circle cx="85" cy="168" r="20" fill="#3b82f6" fill-opacity="0.2" stroke="#3b82f6" stroke-width="2"/>
    <text x="85" y="173" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">x₃</text>
    <circle cx="205" cy="168" r="20" fill="#3b82f6" fill-opacity="0.2" stroke="#3b82f6" stroke-width="2"/>
    <text x="205" y="173" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">x₄</text>
    <text x="145" y="210" text-anchor="middle" fill="currentColor" font-size="10.2" opacity="0.85">w_ij = w_ji,  w_ii = 0  (no self-loops)</text>
  </g>
  <line x1="335" y1="22" x2="335" y2="232" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="4 4"/>
  <!-- RIGHT: Bidirectional Associative Memory (BAM) -->
  <g transform="translate(360,18)">
    <text x="150" y="14" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">BAM (Hetero-Associative, A ↔ B)</text>
    <!-- Connections between X and Y layers -->
    <g stroke="#10b981" stroke-width="1.6" stroke-opacity="0.72">
      <line x1="78" y1="62" x2="222" y2="85"/><line x1="78" y1="62" x2="222" y2="152"/>
      <line x1="78" y1="118" x2="222" y2="85"/><line x1="78" y1="118" x2="222" y2="152"/>
      <line x1="78" y1="174" x2="222" y2="85"/><line x1="78" y1="174" x2="222" y2="152"/>
    </g>
    <!-- Layer A (X) -->
    <circle cx="60" cy="62" r="18" fill="#10b981" fill-opacity="0.2" stroke="#10b981" stroke-width="2"/>
    <text x="60" y="67" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">a₁</text>
    <circle cx="60" cy="118" r="18" fill="#10b981" fill-opacity="0.2" stroke="#10b981" stroke-width="2"/>
    <text x="60" y="123" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">a₂</text>
    <circle cx="60" cy="174" r="18" fill="#10b981" fill-opacity="0.2" stroke="#10b981" stroke-width="2"/>
    <text x="60" y="179" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">a₃</text>
    <!-- Layer B (Y) -->
    <circle cx="240" cy="85" r="18" fill="#8b5cf6" fill-opacity="0.2" stroke="#8b5cf6" stroke-width="2"/>
    <text x="240" y="90" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="700">b₁</text>
    <circle cx="240" cy="152" r="18" fill="#8b5cf6" fill-opacity="0.2" stroke="#8b5cf6" stroke-width="2"/>
    <text x="240" y="157" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="700">b₂</text>
    <!-- Bidirectional arrows label -->
    <text x="150" y="54" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700">B = sgn(A·W)  →</text>
    <text x="150" y="190" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700">←  A = sgn(W·Bᵀ)</text>
    <text x="150" y="210" text-anchor="middle" fill="currentColor" font-size="10.2" opacity="0.85">Encoding:  W = Σ A_pᵀ · B_p</text>
  </g>
</svg>
<figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Symmetric recurrent Hopfield auto-associative memory (left) and Bidirectional Associative Memory linking pattern pairs A ↔ B (right).</figcaption>
</figure>

#### 5.2 ART Networks & Bidirectional Associative Memories (BAM)
- **Adaptive Resonance Theory (ART — Grossberg & Carpenter):** Solves the **stability–plasticity dilemma** (how to learn *new* patterns without erasing *old* ones!). Uses a **vigilance parameter \(\rho \in (0,1]\)**: if the best-matching cluster passes the similarity test, weights adapt (**resonance**); otherwise the cluster is suppressed and a new uncommitted neuron learns the pattern. **ART-1** handles binary inputs; **ART-2** handles continuous inputs.
- **BAM (Kosko):** Stores hetero-associative bipolar pairs \((\mathbf{A}_p, \mathbf{B}_p)\) via \(\mathbf{W} = \sum_{p=1}^P \mathbf{A}_p^T \mathbf{B}_p\). Recalling bounces back and forth until a stable pair emerges: \(\mathbf{B} = \text{sgn}(\mathbf{A}\mathbf{W})\), \(\mathbf{A} = \text{sgn}(\mathbf{W}\mathbf{B}^T)\). **Continuous BAM** replaces `sgn` with smooth sigmoid activation and minimizes Lyapunov energy \(E = -\mathbf{A}\mathbf{W}\mathbf{B}^T\).

#### 5.3 Engineering Applications of ANNs
- **Electrical Load Forecasting:** Short-term hourly load prediction from historical demand, temperature, humidity, and day-of-week features (MLP/LSTM).
- **Image Enhancement & Denoising:** Noise removal, edge detection, super-resolution, medical tumor segmentation.
- **Signal Processing:** Adaptive noise cancellation, harmonic estimation, ECG arrhythmia classification, channel equalization.
- **Pattern Recognition & Fault Diagnosis:** OCR, biometrics, transformer DGA fault classification, power system transient stability assessment.

#### Worked Problems — Module V

**Problem 5.1 (Discrete Hopfield Network — Storage, Energy & Recall):**
Store \(\mathbf{s}_1 = [+1,-1,+1,-1,+1]\) and \(\mathbf{s}_2 = [+1,+1,-1,-1,+1]\) in a 5-neuron Hopfield network. Find \(\mathbf{W}\), verify energy \(E(\mathbf{s}_1)\), and test recall from corrupted input \(\mathbf{x}_c = [+1,-1,+1,+1,+1]\) (bit 4 flipped).

*Solution:*
- Using \(w_{ij} = s_{1i}s_{1j} + s_{2i}s_{2j}\) for \(i \ne j\) and \(w_{ii} = 0\):
  $$\mathbf{W} = \begin{bmatrix} 0 & 0 & 0 & -2 & 2 \\ 0 & 0 & -2 & 0 & 0 \\ 0 & -2 & 0 & 0 & 0 \\ -2 & 0 & 0 & 0 & -2 \\ 2 & 0 & 0 & -2 & 0 \end{bmatrix}$$
- Energy of \(\mathbf{s}_1\): \(E(\mathbf{s}_1) = -\frac{1}{2}\mathbf{s}_1^T\mathbf{W}\mathbf{s}_1 = \mathbf{-8.0}\).
- Corrupted input energy: \(E(\mathbf{x}_c) = \mathbf{0.0}\) (much higher energy!).
- Recall \(\mathbf{v} = \mathbf{W}\mathbf{x}_c = [0,\; -2,\; +2,\; -4,\; 0]^T\). Keeping previous state when \(v_i = 0\):
  $$\mathbf{y} = [+1,\; -1,\; +1,\; -1,\; +1] = \mathbf{s}_1 \quad (\text{exact recovery!})$$

**Problem 5.2 (BAM Encoding & Bidirectional Recall):**
Encode pairs \(\mathbf{A}_1 = [1,1,1,-1],\; \mathbf{B}_1 = [1,1]\) and \(\mathbf{A}_2 = [1,-1,-1,-1],\; \mathbf{B}_2 = [1,-1]\) in a BAM. Verify recall in both directions.

*Solution:*
$$\mathbf{W} = \mathbf{A}_1^T\mathbf{B}_1 + \mathbf{A}_2^T\mathbf{B}_2 = \begin{bmatrix}1&1\\1&1\\1&1\\-1&-1\end{bmatrix} + \begin{bmatrix}1&-1\\-1&1\\-1&1\\-1&1\end{bmatrix} = \begin{bmatrix}2&0\\0&2\\0&2\\-2&0\end{bmatrix}$$
- Forward \(\mathbf{A}_1 \to \mathbf{B}\): \(\mathbf{A}_1\mathbf{W} = [4, 4] \xrightarrow{\text{sgn}} [1, 1] = \mathbf{B}_1\) ✓
- Backward \(\mathbf{B}_1 \to \mathbf{A}\): \(\mathbf{W}\mathbf{B}_1^T = [2, 2, 2, -2]^T \xrightarrow{\text{sgn}} [1, 1, 1, -1] = \mathbf{A}_1\) ✓
- Forward \(\mathbf{A}_2 \to \mathbf{B}\): \(\mathbf{A}_2\mathbf{W} = [4, -4] \xrightarrow{\text{sgn}} [1, -1] = \mathbf{B}_2\) ✓
- Backward \(\mathbf{B}_2 \to \mathbf{A}\): \(\mathbf{W}\mathbf{B}_2^T = [2, -2, -2, -2]^T \xrightarrow{\text{sgn}} [1, -1, -1, -1] = \mathbf{A}_2\) ✓

---

## Practice Problems

1. Show that a single-layer perceptron can implement the bipolar **OR** gate (\(\eta = 1, \theta = 0\), initial weights \(0\)). Give the final weights \((w_1, w_2)\) and bias \(b\).
   - **Answer:** \(w_1 = 1,\; w_2 = 1,\; b = 1\) (converges cleanly in 2 epochs; check all four inputs!).
2. For a `logsig` output neuron with target \(t = 0.8\), current output \(y = 0.6\), and hidden input \(h = 0.5\), calculate \(\delta_y\) and the weight change \(\Delta w\) with \(\eta = 0.4\).
   - **Answer:** \(\delta_y = (0.8-0.6)(0.6)(0.4) = 0.048\); \(\Delta w = 0.4(0.048)(0.5) = 0.0096\).
3. Normalize the input vector \(\mathbf{x} = [3, 4]\) for a CPN Kohonen layer and select the winning neuron between \(\mathbf{w}_1 = [0.8, 0.6]\) and \(\mathbf{w}_2 = [0.0, 1.0]\).
   - **Answer:** \(\hat{\mathbf{x}} = [0.6, 0.8]\); \(D_1^2 = 0.08\), \(D_2^2 = 0.40\) → **Neuron 1 wins**.
4. In simulated annealing (\(k_B = 1\)), find the temperature \(T\) required so a bad move with \(\Delta E = 4.0\) has an acceptance probability of \(0.20\).
   - **Answer:** \(T = -4.0 / \ln(0.20) = 2.485\).
5. A 100-neuron discrete Hopfield network is designed for reliable pattern storage. Estimate its maximum number of reliably stored patterns using the \(0.14N\) rule.
   - **Answer:** \(\approx 14\) patterns.

## Quick Exam Checklist & Notes

- Practice tracing **1 full Backpropagation iteration** (both \(\delta_k\) and \(\delta_j\)) cleanly without calculator slips.
- Memorize the **MATLAB transfer functions** (`purelin`, `hardlim`, `hardlims`, `logsig`, `tansig`) and exact derivative identities.
- Always link **ART networks** to the **stability–plasticity dilemma** and **vigilance parameter \(\rho\)**.
