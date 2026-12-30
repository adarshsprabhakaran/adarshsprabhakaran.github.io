---
title: "EE 010 805 G01 — Soft Computing Techniques"
linkTitle: "Soft Computing Techniques"
weight: 100
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 805 G01 — Soft Computing Techniques (4 credits)."
tags: ["B.Tech EE", "Semester 8", "Open / Global Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---

{{< katex >}}

- **Course Code:** `EE 010 805 G01`
- **Semester:** Semester 8
- **Category:** Open / Global Elective
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 110–111)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

(Global Elective)

## Objectives

- To introduce the ideas of neural network, fuzzy logic,genetic algorithms and other
random search procedures useful while seeking global optimum in self-learning
situations.
- To introduce the techniques of soft computing systems which differ from
conventional AI and computing in terms of its tolerance to imprecision and
uncertainty.

### Module I — (12 Hours)

Fundamentals of ANN – Biological prototype – Neural Network Concepts, Definitions -
Activation. Functions – single layer and multilayer networks. Training ANNs – Supervised
and unsupervised network.
Perceptrons – Exclusive OR problem – Linear seperability – perceptron learning - perceptron
training algorithms.The back propagation Neural network – Architecture of the back
propagation Network – Training algorithm –Network paralysis _ Local minima – temporal
instability.

### Module II — (12 Hours)

Unsupervised learning-Competitive Network-Winner take all policy .Network initialization
and weight adjustment.Geometric interpretation. Associative memory -ART NETWORKS –
Bidirectional Associative memories- retreiving stored information.
Neuro Control System-Classical controls-neuro control –Basic identification scheme using
nn-Forward modelling: Series -parallel identification.Non linear system identification-Direct
inverse neuro control scheme with ANNI and ANNC.Adaptive neuro control.

### Module III — ( 12 Hours)

Introduction to classical sets - properties, Operations and relations; Fuzzy sets, Membership,
Uncertainty, Operations, properties, fuzzy relations, cardinalities, membership functions.
Fuzzification, Membership value assignment, development of rule base and decision making
system, Defuzzification to crisp sets, Defuzzification methods.

### Module IV — (12 Hours)

Introduction to Genetic Algorithm. Simple Genetic Algorithm and its major operators:
Reproduction, Crossover, Mutation etc. Mathematical Construction of Genetic
Operators. Tunning of membership function using genetic algorithm.

### Module V — (12 Hours)

Application of neural network for load forcasting, image enhancement, signal
processing, pattern recognition.
Fuzzy logic applications: Fuzzy logic control and Fuzzy classification.
Application of GA to neural network Tuning of controllers, Electric drives and Power
System.
Introduction to MATLAB Neural network tool box, Fuzzy tool box and Genetic programming
(Basic Treatment Only)

Internal Continuous Assessment (Maximum Marks-50)
60% - Tests (minimum 2)
20% - Assignments (minimum 2) , One assignment must be based on MATLAB Programming for
any application of neural network, Fuzzy and GA tool.(Only Basic Treatment expected)
20% - Regularity in the class

## Text Books

1. Philip D.Wasserman, Neural Computing(Theory and Practice )
2. J.Zuradha,Introduction to Artificial Neural System
3. S. Rajasekaran and G.A.V.Pai, Neural Networks, Fuzzy Logic and Genetic algorithms, PHI,
2003.
4. Kalyanmoyi Deb,Multi-Objective Optimization using Evolutionary Algorithms,Wiley,2001

## References

1. Timothy J. Ross, " Fuzzy Logic With Engineering Applications", McGraw-Hill Inc. 1997
2. Linus Fe, Neural Network in Computer Intelligence , McGrawHill
3. J.S.R.Jang, C.T.Sun and E.Mizutani, Neuro-Fuzzy and Soft Computing, PHI, 2007.
4. Simon Haykin, "Neural Networks- A comprehensive foundation", Pearson Education, 2001.
5. T.Mitchel, Machine Learning,McGrawHill, 1997.
6. Reeves, Colin R., Rowe, Jonathan E.Genetic Algorithms - Principles and
Perspectives,Springer,2002

---

## Comprehensive Lecture Notes & Worked Problems

Soft computing exploits **tolerance for imprecision, uncertainty, partial truth, and approximation** to achieve tractability, robustness, and low-cost solutions where hard (conventional algorithmic) computing demands exact mathematical models. Its three synergistic pillars—**Artificial Neural Networks (ANN)** (learning & adaptation), **Fuzzy Logic (FL)** (approximate reasoning with linguistic uncertainty), and **Genetic Algorithms (GA)** (global stochastic search & optimization)—form the foundation of modern intelligent control, power-system forecasting, and drive optimization.

---

### 1. Fundamentals of Artificial Neural Networks & Backpropagation (Syllabus Module I)

#### 1.1 Biological Prototype & Artificial Neuron Model

A biological neuron integrates electrochemical pulses arriving through **dendrites** at synaptic junctions inside the **soma (cell body)**. When the aggregated potential exceeds a firing threshold, an action potential propagates down the **axon** to downstream synapses. The **McCulloch–Pitts / Rosenblatt artificial neuron** abstracts this operation:

$$v = \sum_{i=1}^{n} w_i x_i + b = \mathbf{w}^T \mathbf{x} + b, \qquad y = \varphi(v)$$

where \(x_i\) are inputs, \(w_i\) are synaptic weights (excitatory if \(w_i &gt; 0\), inhibitory if \(w_i &lt; 0\)), \(b\) is the bias (shifting the activation threshold by \(\theta = -b\)), \(v\) is the induced local field (net input), and \(\varphi(\cdot)\) is the activation (squashing) function.

| Biological Structure | Artificial Neuron Counterpart | Functional Role |
|---|---|---|
| Dendrites | Input lines \(x_1, \dots, x_n\) | Receive incoming signals |
| Synapses | Weights \(w_1, \dots, w_n\) | Scale signal strength (long-term memory) |
| Soma (cell body) | Summing junction \(\Sigma + b\) | Computes weighted linear combination \(v\) |
| Axon hillock threshold | Activation function \(\varphi(v)\) | Non-linear decision / firing mapping |
| Axon | Output \(y\) | Broadcasts response to subsequent layer |

#### 1.2 Activation Functions

| Activation Function | Mathematical Form \(\varphi(v)\) | Output Range | Derivative \(\varphi'(v)\) | Key Property |
|---|---|---|---|---|
| Binary Step | \(1\) if \(v \ge 0\), else \(0\) | \(\{0, 1\}\) | \(0\) (except at \(0\)) | Non-differentiable; used in perceptrons |
| Bipolar Signum | \(+1\) if \(v \ge 0\), else \(-1\) | \(\{-1, +1\}\) | \(0\) (except at \(0\)) | Symmetric switching; used in BAM/Hopfield |
| Linear / Identity | \(\alpha v\) | \((-\infty, \infty)\) | \(\alpha\) | Used in regression output layers |
| Logistic Sigmoid | \(\dfrac{1}{1 + e^{-\lambda v}}\) | \((0, 1)\) | \(\lambda \varphi(v)[1-\varphi(v)]\) | Smooth, differentiable; saturation at tails |
| Hyperbolic Tangent | \(\tanh(\lambda v) = \dfrac{e^{\lambda v}-e^{-\lambda v}}{e^{\lambda v}+e^{-\lambda v}}\) | \((-1, +1)\) | \(\lambda [1 - \varphi(v)^2]\) | Zero-centered; faster convergence than sigmoid |
| ReLU | \(\max(0, v)\) | \([0, \infty)\) | \(1\) if \(v &gt; 0\), else \(0\) | Avoids positive saturation / vanishing gradient |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 260" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="190" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Artificial Neuron Model (Perceptron Unit)</text>
  <circle cx="52" cy="70" r="14" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="52" y="75" text-anchor="middle" font-size="12" fill="currentColor">x&#8321;</text>
  <circle cx="52" cy="125" r="14" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="52" y="130" text-anchor="middle" font-size="12" fill="currentColor">x&#8322;</text>
  <circle cx="52" cy="180" r="14" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="52" y="185" text-anchor="middle" font-size="12" fill="currentColor">x&#8345;</text>
  <circle cx="52" cy="228" r="13" fill="none" stroke="#f59e0b" stroke-width="2"/>
  <text x="52" y="232" text-anchor="middle" font-size="11" fill="currentColor">+1</text>
  <line x1="66" y1="70" x2="176" y2="128" stroke="currentColor" stroke-width="1.6"/>
  <line x1="66" y1="125" x2="174" y2="136" stroke="currentColor" stroke-width="1.6"/>
  <line x1="66" y1="180" x2="176" y2="146" stroke="currentColor" stroke-width="1.6"/>
  <line x1="65" y1="228" x2="188" y2="162" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="4 3"/>
  <rect x="103" y="78" width="26" height="17" rx="3" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1"/>
  <text x="116" y="91" text-anchor="middle" font-size="11" fill="#3b82f6">w&#8321;</text>
  <rect x="103" y="119" width="26" height="17" rx="3" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1"/>
  <text x="116" y="132" text-anchor="middle" font-size="11" fill="#3b82f6">w&#8322;</text>
  <rect x="103" y="158" width="26" height="17" rx="3" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1"/>
  <text x="116" y="171" text-anchor="middle" font-size="11" fill="#3b82f6">w&#8345;</text>
  <text x="135" y="210" font-size="11" fill="#f59e0b">bias b</text>
  <circle cx="198" cy="140" r="24" fill="rgba(16,185,129,0.10)" stroke="#10b981" stroke-width="2"/>
  <text x="198" y="146" text-anchor="middle" font-size="20" font-weight="600" fill="currentColor">&#931;</text>
  <line x1="222" y1="140" x2="262" y2="140" stroke="currentColor" stroke-width="1.8"/>
  <text x="242" y="131" text-anchor="middle" font-size="11" fill="currentColor">v</text>
  <rect x="262" y="116" width="52" height="48" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="2"/>
  <text x="288" y="145" text-anchor="middle" font-size="16" font-weight="600" fill="#8b5cf6">&#966;(v)</text>
  <line x1="314" y1="140" x2="365" y2="140" stroke="currentColor" stroke-width="1.8"/>
  <polygon points="365,135 375,140 365,145" fill="currentColor"/>
  <text x="360" y="128" font-size="12" font-weight="600" fill="currentColor">y = &#966;(v)</text>
  <text x="585" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Common Activation Functions</text>
  <line x1="425" y1="145" x2="745" y2="145" stroke="currentColor" stroke-width="1.4" opacity="0.6"/>
  <line x1="585" y1="45" x2="585" y2="235" stroke="currentColor" stroke-width="1.4" opacity="0.6"/>
  <text x="748" y="149" font-size="11" fill="currentColor">v</text>
  <text x="593" y="54" font-size="11" fill="currentColor">&#966;(v)</text>
  <text x="572" y="75" font-size="10" fill="currentColor">+1</text>
  <text x="572" y="218" font-size="10" fill="currentColor">-1</text>
  <line x1="580" y1="72" x2="590" y2="72" stroke="currentColor" stroke-width="1"/>
  <line x1="580" y1="215" x2="590" y2="215" stroke="currentColor" stroke-width="1"/>
  <polyline points="440,145 585,145 585,72 730,72" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>
  <path d="M 440,143 C 515,143 550,140 585,108 C 620,76 655,74 730,74" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <path d="M 440,213 C 520,213 550,208 585,145 C 620,82 650,77 730,77" fill="none" stroke="#10b981" stroke-width="2.2"/>
  <polyline points="440,145 585,145 658,72" fill="none" stroke="#ef4444" stroke-width="2"/>
  <line x1="435" y1="242" x2="455" y2="242" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="460" y="246" font-size="10" fill="currentColor">Step</text>
  <line x1="505" y1="242" x2="525" y2="242" stroke="#3b82f6" stroke-width="2.2"/>
  <text x="530" y="246" font-size="10" fill="currentColor">Sigmoid</text>
  <line x1="590" y1="242" x2="610" y2="242" stroke="#10b981" stroke-width="2.2"/>
  <text x="615" y="246" font-size="10" fill="currentColor">tanh</text>
  <line x1="660" y1="242" x2="680" y2="242" stroke="#ef4444" stroke-width="2"/>
  <text x="685" y="246" font-size="10" fill="currentColor">ReLU</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Artificial neuron computational model (left) and transfer characteristics of Step, Logistic Sigmoid, tanh, and ReLU activation functions (right).</figcaption></figure>

#### 1.3 Network Topologies & Learning Paradigms

- **Single-Layer Feedforward Network (SLFFN):** Inputs connect directly to a single layer of computational output neurons; represents linear hyperplanes \(w_1 x_1 + w_2 x_2 + b = 0\).
- **Multilayer Feedforward Network (MLFFN / MLP):** Contains one or more **hidden layers** enabling universal function approximation (Cybenko/Hornik theorem: a single hidden layer with finite sigmoidal neurons can approximate any continuous function on a compact domain to arbitrary accuracy).
- **Recurrent Network (RNN):** Possesses feedback loops from outputs/hidden states back to inputs, giving the network dynamic temporal memory.
- **Supervised Learning:** Training pairs \((\mathbf{x}^{(p)}, \mathbf{t}^{(p)})\) are provided; weights minimize an error metric \(E = \frac{1}{2}\sum_k (t_k - y_k)^2\). Examples: Perceptron, Backpropagation, Adaline.
- **Unsupervised Learning:** Only inputs \(\mathbf{x}^{(p)}\) are available; the network discovers clusters, correlations, or topological maps via Hebbian or competitive rules. Examples: Kohonen SOM, WTA, ART.
- **Reinforcement Learning:** Scalar reward/penalty critic evaluates sequential actions without explicit target outputs.

#### 1.4 Single-Layer Perceptron, Linear Separability & the XOR Problem

For a binary perceptron with target \(t \in \{0, 1\}\) (or bipolar \(\{-1, +1\}\)) and learning rate \(\eta &gt; 0\), the **Perceptron Learning Rule** is:

$$y = \begin{cases} 1 &amp; \text{if } \mathbf{w}^T\mathbf{x} + b &gt; \theta \\ 0 &amp; \text{otherwise} \end{cases}, \qquad e = t - y$$

$$\mathbf{w}(k+1) = \mathbf{w}(k) + \eta \, e \, \mathbf{x}, \qquad b(k+1) = b(k) + \eta \, e$$

**Perceptron Convergence Theorem (Rosenblatt):** If the training patterns are **linearly separable**, the perceptron rule converges to a separating hyperplane in a finite number of iterations for any finite \(\eta &gt; 0\).

**The XOR Problem (Minsky & Papert, 1969):** For two binary inputs \((x_1, x_2)\), the XOR truth table assigns \(0\) to \((0,0)\) and \((1,1)\), and \(1\) to \((0,1)\) and \((1,0)\). Suppose a single line \(w_1 x_1 + w_2 x_2 + b = 0\) separated them. Then:

$$b &lt; 0, \qquad w_1 + b &gt; 0, \qquad w_2 + b &gt; 0, \qquad w_1 + w_2 + b &lt; 0$$

Adding the middle two inequalities gives \(w_1 + w_2 + 2b &gt; 0\), whereas adding the first and fourth gives \(w_1 + w_2 + 2b &lt; 0\) — a **contradiction**. Hence XOR is **not linearly separable**, requiring at least one hidden layer (two decision hyperplanes combined by an output neuron).

#### 1.5 Backpropagation Neural Network (BPN)

Backpropagation (Rumelhart, Hinton & Williams, 1986) trains an MLP by **generalized delta rule** (steepest gradient descent on the sum-of-squared error \(E = \frac{1}{2}\sum_{k}(t_k - y_k)^2\)).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 270" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="120" y="24" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Input Layer (i)</text>
  <text x="360" y="24" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Hidden Layer (j)</text>
  <text x="600" y="24" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Output Layer (k)</text>
  <circle cx="120" cy="85" r="22" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2"/>
  <text x="120" y="90" text-anchor="middle" font-size="13" fill="currentColor">x&#8321;</text>
  <circle cx="120" cy="175" r="22" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2"/>
  <text x="120" y="180" text-anchor="middle" font-size="13" fill="currentColor">x&#8322;</text>
  <circle cx="360" cy="70" r="22" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/>
  <text x="360" y="75" text-anchor="middle" font-size="13" fill="currentColor">h&#8321;</text>
  <circle cx="360" cy="190" r="22" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/>
  <text x="360" y="195" text-anchor="middle" font-size="13" fill="currentColor">h&#8322;</text>
  <circle cx="600" cy="130" r="24" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="2"/>
  <text x="600" y="135" text-anchor="middle" font-size="13" fill="currentColor">y&#8321;</text>
  <line x1="142" y1="82" x2="338" y2="70" stroke="currentColor" stroke-width="1.5"/>
  <line x1="142" y1="90" x2="338" y2="185" stroke="currentColor" stroke-width="1.5"/>
  <line x1="142" y1="170" x2="338" y2="76" stroke="currentColor" stroke-width="1.5"/>
  <line x1="142" y1="178" x2="338" y2="190" stroke="currentColor" stroke-width="1.5"/>
  <line x1="382" y1="74" x2="576" y2="124" stroke="currentColor" stroke-width="1.5"/>
  <line x1="382" y1="186" x2="576" y2="136" stroke="currentColor" stroke-width="1.5"/>
  <text x="240" y="64" text-anchor="middle" font-size="11" fill="#3b82f6">w&#8321;&#8321;</text>
  <text x="240" y="205" text-anchor="middle" font-size="11" fill="#3b82f6">w&#8322;&#8322;</text>
  <text x="480" y="88" text-anchor="middle" font-size="11" fill="#10b981">v&#8321;</text>
  <text x="480" y="176" text-anchor="middle" font-size="11" fill="#10b981">v&#8322;</text>
  <line x1="624" y1="130" x2="670" y2="130" stroke="currentColor" stroke-width="1.6"/>
  <rect x="670" y="110" width="70" height="40" rx="6" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="705" y="128" text-anchor="middle" font-size="11" font-weight="600" fill="#ef4444">Error e</text>
  <text x="705" y="143" text-anchor="middle" font-size="10" fill="currentColor">t&#8321; - y&#8321;</text>
  <line x1="120" y1="234" x2="610" y2="234" stroke="#3b82f6" stroke-width="2"/>
  <polygon points="610,229 620,234 610,239" fill="#3b82f6"/>
  <text x="365" y="227" text-anchor="middle" font-size="11" font-weight="600" fill="#3b82f6">Forward Pass: compute net inputs and activations h&#8343;, y&#8342;</text>
  <line x1="670" y1="254" x2="120" y2="254" stroke="#ef4444" stroke-width="2" stroke-dasharray="6 3"/>
  <polygon points="120,249 110,254 120,259" fill="#ef4444"/>
  <text x="395" y="266" text-anchor="middle" font-size="11" font-weight="600" fill="#ef4444">Backward Pass: propagate &#948;&#8342; &#8594; &#948;&#8343; and update &#916;v = &#951;&#948;&#8342;h&#8343;, &#916;w = &#951;&#948;&#8343;x&#7522;</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.2: 2–2–1 Multilayer Perceptron illustrating the forward signal pass and backward error-gradient propagation used in BPN training.</figcaption></figure>

**Derivation of BPN Weight Updates (Sigmoid Activation):**

1. **Forward Pass:**
   - Hidden layer: \(v_j = \sum_i w_{ij} x_i + b_j\), \(\quad h_j = \varphi(v_j)\)
   - Output layer: \(u_k = \sum_j v_{jk} h_j + b_{ok}\), \(\quad y_k = \varphi(u_k)\)
   - Instantaneous error: \(E = \frac{1}{2} \sum_k (t_k - y_k)^2\)
2. **Output Layer Gradient (chain rule):**
   $$\frac{\partial E}{\partial v_{jk}} = \frac{\partial E}{\partial y_k}\frac{\partial y_k}{\partial u_k}\frac{\partial u_k}{\partial v_{jk}} = -(t_k - y_k)\,\varphi'(u_k)\,h_j = -\delta_{ok} h_j$$
   where \(\delta_{ok} = (t_k - y_k)\,y_k(1 - y_k)\) for logistic sigmoid. With optional **momentum** \(\alpha \in [0, 1)\):
   $$\Delta v_{jk}(n) = \eta\,\delta_{ok}\,h_j + \alpha\,\Delta v_{jk}(n-1), \qquad \Delta b_{ok}(n) = \eta\,\delta_{ok}$$
3. **Hidden Layer Gradient:**
   $$\delta_{hj} = h_j(1 - h_j)\sum_{k} \delta_{ok}\,v_{jk}$$
   $$\Delta w_{ij}(n) = \eta\,\delta_{hj}\,x_i + \alpha\,\Delta w_{ij}(n-1), \qquad \Delta b_j(n) = \eta\,\delta_{hj}$$

**Practical BPN Pathologies:**
- **Network Paralysis:** If weights grow excessively large, net inputs enter the flat saturation tails of the sigmoid where \(\varphi'(v) \approx 0\), halting learning (\(\Delta w \approx 0\)). Remedy: small random weight initialization (e.g., Xavier/Glorot), input normalization, and moderate \(\eta\).
- **Local Minima:** Non-convex error surface traps gradient descent in suboptimal basins. Remedy: momentum term \(\alpha\), multiple random restarts, simulated annealing, or adaptive optimizers (Adam/LM).
- **Temporal Instability:** Rapidly alternating weight adjustments (or catastrophic forgetting) when online pattern order dominates or \(\eta\) is too large. Remedy: mini-batch/batch updates, shuffling patterns each epoch, and decaying learning rates.

#### Worked Problem 1.1 — Perceptron Training & Verification (Module I)

**Given:** Train a single-layer binary perceptron for the 2-input **AND** gate with initial weights \(w_1 = 0, w_2 = 0, b = 0\), threshold \(\theta = 0\), learning rate \(\eta = 0.5\), and step activation \(y = 1\) if \(v &gt; 0\) else \(0\). Perform Epoch 1.

**Formula:** \(v = w_1 x_1 + w_2 x_2 + b\), \(e = t - y\), \(w_i \leftarrow w_i + \eta e x_i\), \(b \leftarrow b + \eta e\).

**Step-by-Step Arithmetic (Epoch 1):**

| Pattern \((x_1, x_2)\) | Target \(t\) | Net \(v\) | Output \(y\) | Error \(e=t-y\) | Updated \((w_1, w_2, b)\) |
|---|---|---|---|---|---|
| \((0, 0)\) | \(0\) | \(0\) | \(0\) | \(0\) | \((0.0, 0.0, 0.0)\) |
| \((0, 1)\) | \(0\) | \(0\) | \(0\) | \(0\) | \((0.0, 0.0, 0.0)\) |
| \((1, 0)\) | \(0\) | \(0\) | \(0\) | \(0\) | \((0.0, 0.0, 0.0)\) |
| \((1, 1)\) | \(1\) | \(0\) | \(0\) | \(+1\) | \((0.5, 0.5, 0.5)\) |

At the start of Epoch 2, pattern \((0,0)\) gives \(v = 0.5 &gt; 0 \implies y=1, e=-1\), updating weights to \((0.5, 0.5, 0.0)\). Pattern \((0,1)\) gives \(v = 0.5 &gt; 0 \implies e=-1\), updating to \((0.5, 0.0, -0.5)\). Pattern \((1,0)\) gives \(v = 0 \implies y=0, e=0\). Pattern \((1,1)\) gives \(v = 0 \implies y=0, e=+1\), updating to \((1.0, 0.5, 0.0)\). Continuing converges to separating line such as \(w_1 = 1.0, w_2 = 1.0, b = -1.5\) (verify: \((0,0)\to -1.5\), \((0,1)\to -0.5\), \((1,0)\to -0.5\), \((1,1)\to +0.5\)).

**Answer:** After Epoch 1, \((w_1, w_2, b) = (0.5, 0.5, 0.5)\); the network is linearly separable and converges to a valid hyperplane (e.g., \(x_1 + x_2 - 1.5 = 0\)).

#### Worked Problem 1.2 — One Complete Backpropagation Iteration (Module I)

**Given:** A 2–2–1 MLP with logistic sigmoid activations (\(\lambda = 1\)), input \(\mathbf{x} = [0.6, 0.8]^T\), target \(t = 1.0\), learning rate \(\eta = 0.5\). Initial weights:
- Input → Hidden: \(w_{11} = 0.2, w_{21} = -0.3, b_1 = 0.1\) (to \(h_1\)); \(w_{12} = 0.4, w_{22} = 0.1, b_2 = -0.1\) (to \(h_2\)).
- Hidden → Output: \(v_1 = 0.5, v_2 = -0.2, b_o = 0.2\).

**Step 1 — Forward Pass:**
$$\text{net}_{h1} = 0.2(0.6) + (-0.3)(0.8) + 0.1 = 0.12 - 0.24 + 0.1 = -0.0200$$
$$h_1 = \frac{1}{1 + e^{0.02}} = 0.4950$$
$$\text{net}_{h2} = 0.4(0.6) + 0.1(0.8) - 0.1 = 0.24 + 0.08 - 0.1 = 0.2200$$
$$h_2 = \frac{1}{1 + e^{-0.22}} = 0.5548$$
$$\text{net}_o = 0.5(0.4950) + (-0.2)(0.5548) + 0.2 = 0.2475 - 0.1110 + 0.2 = 0.3365$$
$$y = \frac{1}{1 + e^{-0.3365}} = 0.5834, \qquad E = \frac{1}{2}(1.0 - 0.5834)^2 = 0.08680$$

**Step 2 — Output Layer Error Signal & Updates:**
$$\delta_o = (t - y)\,y(1 - y) = (1.0 - 0.5834)(0.5834)(0.4166) = 0.10127$$
$$v_1^{\text{new}} = 0.5 + 0.5(0.10127)(0.4950) = 0.52506$$
$$v_2^{\text{new}} = -0.2 + 0.5(0.10127)(0.5548) = -0.17191$$
$$b_o^{\text{new}} = 0.2 + 0.5(0.10127) = 0.25063$$

**Step 3 — Hidden Layer Error Signals & Updates:**
$$\delta_{h1} = \delta_o\,v_1\,h_1(1 - h_1) = 0.10127(0.5)(0.4950)(0.5050) = 0.01266$$
$$\delta_{h2} = \delta_o\,v_2\,h_2(1 - h_2) = 0.10127(-0.2)(0.5548)(0.4452) = -0.00500$$
$$w_{11}^{\text{new}} = 0.2 + 0.5(0.01266)(0.6) = 0.20380, \quad w_{21}^{\text{new}} = -0.3 + 0.5(0.01266)(0.8) = -0.29494, \quad b_1^{\text{new}} = 0.10633$$
$$w_{12}^{\text{new}} = 0.4 + 0.5(-0.00500)(0.6) = 0.39850, \quad w_{22}^{\text{new}} = 0.1 + 0.5(-0.00500)(0.8) = 0.09800, \quad b_2^{\text{new}} = -0.10250$$

**Answer:** Initial output \(y = 0.5834\) (\(E = 0.08680\)); updated output weights \((v_1, v_2, b_o) = (0.5251, -0.1719, 0.2506)\) and hidden weights \(w_{11} = 0.2038, w_{21} = -0.2949, w_{12} = 0.3985, w_{22} = 0.0980\).

---

### 2. Unsupervised Learning, Associative Memories & Neuro-Control Systems (Syllabus Module II)

#### 2.1 Competitive Networks & Winner-Take-All (WTA) Policy

In competitive learning, output neurons compete via lateral inhibition to respond to an unlabeled input vector \(\mathbf{x} \in \mathbb{R}^n\). Under **Winner-Take-All (WTA)**, the neuron \(j^*\) whose weight vector \(\mathbf{w}_j\) is closest to \(\mathbf{x}\) (minimum Euclidean distance, or maximum inner product \(\mathbf{w}_j^T \mathbf{x}\) when normalized to unit hypersphere) wins:

$$j^* = \arg\min_j \|\mathbf{x} - \mathbf{w}_j\|_2$$

**Geometric Interpretation:** Normalizing \(\mathbf{x}\) and \(\mathbf{w}_j\) onto the unit hypersphere turns the update rule into a rotation of the winning prototype vector toward the cluster centroid of inputs it captures:

$$\mathbf{w}_{j^*}(k+1) = \mathbf{w}_{j^*}(k) + \eta\bigl(\mathbf{x} - \mathbf{w}_{j^*}(k)\bigr)$$

All losing neurons (\(j \neq j^*\)) remain unchanged. **Initialization Pitfall ("Dead Neurons"):** Poor initial weights far from all data points may never win; remedies include initializing weights to random input samples, **leaky learning** (small update for losers), or conscience mechanisms.

#### 2.2 Adaptive Resonance Theory (ART) Networks

ART networks (Carpenter & Grossberg) solve the **stability–plasticity dilemma**: how to learn novel patterns (*plasticity*) without erasing previously stored memories (*stability*).

- **ART1** handles binary inputs; **ART2** handles continuous analog inputs.
- Consists of an **F1 (comparison) layer**, an **F2 (recognition) layer**, bottom-up weights \(b_{ij}\), top-down expectation weights \(t_{ji}\), and a **vigilance parameter** \(\rho \in (0, 1]\).
- **Vigilance Test:** When winning node \(J\) in F2 proposes template \(\mathbf{t}_J\), the network checks the match ratio:
  $$\frac{\|\mathbf{x} \cap \mathbf{t}_J\|_1}{\|\mathbf{x}\|_1} \ge \rho$$
  If satisfied (**resonance**), weights adapt to the intersection of \(\mathbf{x}\) and \(\mathbf{t}_J\). If rejected (**reset**), node \(J\) is suppressed and the next best F2 neuron is tested. If all existing categories fail, a new uncommitted node is recruited. Higher \(\rho\) yields finer categories; lower \(\rho\) yields coarser generalization.

#### 2.3 Bidirectional Associative Memory (BAM)

BAM (Bart Kosko, 1988) is a two-layer hetero-associative recurrent network linking bipolar pattern pairs \((\mathbf{A}_p, \mathbf{B}_p)\), where \(\mathbf{A}_p \in \{-1, +1\}^n\) and \(\mathbf{B}_p \in \{-1, +1\}^m\).

$$\mathbf{W} = \sum_{p=1}^{P} \mathbf{A}_p^T \mathbf{B}_p \quad (\text{size } n \times m)$$

**Recall Dynamics:** Pass forward via \(\mathbf{B} = \operatorname{sgn}(\mathbf{A}\mathbf{W})\) and backward via \(\mathbf{A} = \operatorname{sgn}(\mathbf{B}\mathbf{W}^T)\) until the pair stabilizes at a fixed point (guaranteed by Kosko's Lyapunov energy function \(E(\mathbf{A}, \mathbf{B}) = -\mathbf{A}\mathbf{W}\mathbf{B}^T\)). Storage capacity is roughly \(P_{\max} \approx \min(n, m)\).

#### 2.4 Neuro-Control Systems: Identification & Inverse Control

Classical controllers (PID, pole placement) depend on linearized plant models. **Neuro-control** applies ANNs directly to identify and regulate nonlinear, time-varying plants:

1. **Forward Modelling (Series–Parallel Identification):** The ANN identifies the plant dynamics \(y(k+1) = f\bigl(y(k), \dots, u(k), \dots\bigr)\) by feeding **actual past plant outputs** \(y(k)\) (not predicted \(\hat{y}(k)\)) into the ANN alongside control inputs \(u(k)\). Because there is no feedback loop inside the estimator during training, static backpropagation suffices and convergence is guaranteed.
2. **Direct Inverse Neuro-Control (ANNI + ANNC):**
   - **Offline/Online Identification:** An inverse plant model (**ANNI**) learns the mapping from desired plant outputs to required control input: \(u(k) = \hat{f}^{-1}(y(k+1), y(k), \dots)\).
   - **Control Execution:** A copy of the trained inverse network acts as the feedforward controller (**ANNC**), driven by reference trajectory \(r(k+1)\) to generate control action \(u(k)\) directly driving the plant so \(y(k+1) \approx r(k+1)\).
3. **Adaptive Neuro-Control (Indirect / Model Reference Adaptive Control — MRAC):** Pairs a neural **emulator** (forward model) with a neural **controller**, backpropagating the tracking error \(e_c = r - y\) through the forward emulator's Jacobian \(\partial \hat{y}/\partial u\) to continuously tune controller weights online.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="190" y="22" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">(a) Direct Inverse Neuro-Control (ANNC + ANNI)</text>
  <rect x="20" y="65" width="76" height="36" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="58" y="87" text-anchor="middle" font-size="11" font-weight="600" fill="#3b82f6">r(k+1)</text>
  <line x1="96" y1="83" x2="128" y2="83" stroke="currentColor" stroke-width="1.6"/>
  <polygon points="128,78 136,83 128,88" fill="currentColor"/>
  <rect x="136" y="58" width="94" height="50" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="2"/>
  <text x="183" y="80" text-anchor="middle" font-size="12" font-weight="600" fill="#8b5cf6">ANNC</text>
  <text x="183" y="96" text-anchor="middle" font-size="10" fill="currentColor">(Controller)</text>
  <line x1="230" y1="83" x2="268" y2="83" stroke="currentColor" stroke-width="1.6"/>
  <polygon points="268,78 276,83 268,88" fill="currentColor"/>
  <text x="252" y="74" text-anchor="middle" font-size="10" fill="currentColor">u(k)</text>
  <rect x="276" y="58" width="84" height="50" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2"/>
  <text x="318" y="80" text-anchor="middle" font-size="12" font-weight="600" fill="#10b981">Plant</text>
  <text x="318" y="96" text-anchor="middle" font-size="10" fill="currentColor">Nonlinear</text>
  <line x1="360" y1="83" x2="395" y2="83" stroke="currentColor" stroke-width="1.6"/>
  <text x="385" y="73" text-anchor="middle" font-size="10" fill="currentColor">y(k)</text>
  <line x1="376" y1="83" x2="376" y2="176" stroke="currentColor" stroke-width="1.4"/>
  <line x1="376" y1="176" x2="294" y2="176" stroke="currentColor" stroke-width="1.4"/>
  <polygon points="294,171 286,176 294,181" fill="currentColor"/>
  <rect x="184" y="150" width="102" height="52" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="2"/>
  <text x="235" y="172" text-anchor="middle" font-size="12" font-weight="600" fill="#f59e0b">ANNI</text>
  <text x="235" y="188" text-anchor="middle" font-size="10" fill="currentColor">(Inverse ID)</text>
  <line x1="184" y1="176" x2="152" y2="176" stroke="currentColor" stroke-width="1.4"/>
  <text x="164" y="167" text-anchor="middle" font-size="10" fill="currentColor">&#251;(k)</text>
  <circle cx="136" cy="176" r="14" fill="none" stroke="#ef4444" stroke-width="1.8"/>
  <text x="136" y="180" text-anchor="middle" font-size="13" fill="#ef4444">&#931;</text>
  <line x1="252" y1="83" x2="252" y2="132" stroke="#3b82f6" stroke-width="1.2" stroke-dasharray="3 2"/>
  <line x1="252" y1="132" x2="136" y2="132" stroke="#3b82f6" stroke-width="1.2" stroke-dasharray="3 2"/>
  <line x1="136" y1="132" x2="136" y2="162" stroke="#3b82f6" stroke-width="1.2" stroke-dasharray="3 2"/>
  <line x1="136" y1="190" x2="136" y2="216" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="4 2"/>
  <line x1="136" y1="216" x2="235" y2="216" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="4 2"/>
  <line x1="235" y1="216" x2="235" y2="202" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="4 2"/>
  <text x="185" y="230" text-anchor="middle" font-size="10" fill="#ef4444">e = u - &#251; (copy weights &#8594; ANNC)</text>
  <line x1="422" y1="15" x2="422" y2="235" stroke="currentColor" stroke-width="1" opacity="0.25" stroke-dasharray="4 4"/>
  <text x="600" y="22" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">(b) Series–Parallel Forward Identification</text>
  <rect x="448" y="65" width="52" height="32" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="474" y="85" text-anchor="middle" font-size="11" fill="#3b82f6">u(k)</text>
  <line x1="500" y1="81" x2="554" y2="81" stroke="currentColor" stroke-width="1.6"/>
  <polygon points="554,76 562,81 554,86" fill="currentColor"/>
  <rect x="562" y="56" width="90" height="50" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2"/>
  <text x="607" y="85" text-anchor="middle" font-size="12" font-weight="600" fill="#10b981">Plant</text>
  <line x1="652" y1="81" x2="720" y2="81" stroke="currentColor" stroke-width="1.6"/>
  <line x1="720" y1="81" x2="720" y2="112" stroke="currentColor" stroke-width="1.6"/>
  <text x="690" y="72" text-anchor="middle" font-size="10" fill="currentColor">y(k+1)</text>
  <line x1="528" y1="81" x2="528" y2="162" stroke="currentColor" stroke-width="1.5"/>
  <line x1="528" y1="162" x2="554" y2="162" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="554,157 562,162 554,167" fill="currentColor"/>
  <line x1="680" y1="81" x2="680" y2="118" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>
  <line x1="680" y1="118" x2="540" y2="118" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>
  <line x1="540" y1="118" x2="540" y2="178" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>
  <line x1="540" y1="178" x2="554" y2="178" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>
  <text x="608" y="131" text-anchor="middle" font-size="9.5" fill="currentColor">actual delayed output y(k)</text>
  <rect x="562" y="146" width="90" height="48" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="2"/>
  <text x="607" y="174" text-anchor="middle" font-size="12" font-weight="600" fill="#8b5cf6">ANN Model</text>
  <line x1="652" y1="170" x2="720" y2="170" stroke="currentColor" stroke-width="1.6"/>
  <line x1="720" y1="170" x2="720" y2="140" stroke="currentColor" stroke-width="1.6"/>
  <text x="688" y="162" text-anchor="middle" font-size="10" fill="currentColor">&#375;(k+1)</text>
  <circle cx="720" cy="126" r="14" fill="none" stroke="#ef4444" stroke-width="1.8"/>
  <text x="720" y="130" text-anchor="middle" font-size="13" fill="#ef4444">&#931;</text>
  <line x1="720" y1="140" x2="720" y2="215" stroke="none"/>
  <path d="M 734,126 L 758,126 L 758,212 L 607,212 L 607,194" fill="none" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="4 2"/>
  <text x="678" y="227" text-anchor="middle" font-size="10" fill="#ef4444">e = y - &#375; (Backprop)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Neuro-control identification schemes: (a) Direct inverse neuro-control with ANNI and ANNC; (b) Series–parallel forward plant identification feeding actual plant output y(k).</figcaption></figure>

#### Worked Problem 2.1 — Competitive WTA & Kohonen Weight Update (Module II)

**Given:** A 2-input, 2-output competitive network with initial weight vectors \(\mathbf{w}_1 = [0.8, 0.2]^T\), \(\mathbf{w}_2 = [0.1, 0.9]^T\), and learning rate \(\eta = 0.25\). Present input \(\mathbf{x} = [0.6, 0.4]^T\).

**Step 1 — Squared Euclidean Distances:**
$$d_1^2 = (0.6 - 0.8)^2 + (0.4 - 0.2)^2 = 0.04 + 0.04 = 0.08$$
$$d_2^2 = (0.6 - 0.1)^2 + (0.4 - 0.9)^2 = 0.25 + 0.25 = 0.50$$

**Step 2 — Winner-Take-All Selection & Weight Update:** Since \(d_1^2 &lt; d_2^2\), **Neuron 1 wins**.
$$\mathbf{w}_1^{\text{new}} = \mathbf{w}_1 + \eta(\mathbf{x} - \mathbf{w}_1) = \begin{bmatrix}0.8 \\ 0.2\end{bmatrix} + 0.25\begin{bmatrix}-0.2 \\ 0.2\end{bmatrix} = \begin{bmatrix}0.75 \\ 0.25\end{bmatrix}, \qquad \mathbf{w}_2^{\text{new}} = \begin{bmatrix}0.1 \\ 0.9\end{bmatrix}$$

**Answer:** Winner is Neuron 1; updated weights are \(\mathbf{w}_1^{\text{new}} = [0.75, 0.25]^T\) and \(\mathbf{w}_2^{\text{new}} = [0.1, 0.9]^T\).

#### Worked Problem 2.2 — Bidirectional Associative Memory (BAM) (Module II)

**Given:** Store two bipolar pairs: \(\mathbf{A}_1 = [1, -1, 1],\; \mathbf{B}_1 = [1, 1]\) and \(\mathbf{A}_2 = [1, 1, -1],\; \mathbf{B}_2 = [-1, 1]\). Construct \(\mathbf{W}\) and verify bidirectional recall.

**Step 1 — Outer-Product Weight Matrix:**
$$\mathbf{A}_1^T\mathbf{B}_1 = \begin{bmatrix}1 &amp; 1 \\ -1 &amp; -1 \\ 1 &amp; 1\end{bmatrix}, \quad \mathbf{A}_2^T\mathbf{B}_2 = \begin{bmatrix}-1 &amp; 1 \\ -1 &amp; 1 \\ 1 &amp; -1\end{bmatrix} \implies \mathbf{W} = \mathbf{A}_1^T\mathbf{B}_1 + \mathbf{A}_2^T\mathbf{B}_2 = \begin{bmatrix}0 &amp; 2 \\ -2 &amp; 0 \\ 2 &amp; 0\end{bmatrix}$$

**Step 2 — Forward Recall (\(\mathbf{A} \to \mathbf{B}\)):**
$$\mathbf{A}_1 \mathbf{W} = [1,-1,1]\begin{bmatrix}0&amp;2\\-2&amp;0\\2&amp;0\end{bmatrix} = [4, 2] \xrightarrow{\operatorname{sgn}} [1, 1] = \mathbf{B}_1 \;\checkmark$$
$$\mathbf{A}_2 \mathbf{W} = [1,1,-1]\begin{bmatrix}0&amp;2\\-2&amp;0\\2&amp;0\end{bmatrix} = [-4, 2] \xrightarrow{\operatorname{sgn}} [-1, 1] = \mathbf{B}_2 \;\checkmark$$

**Step 3 — Backward Recall (\(\mathbf{B} \to \mathbf{A}\)):**
$$\mathbf{B}_1 \mathbf{W}^T = [2, -2, 2] \xrightarrow{\operatorname{sgn}} [1, -1, 1] = \mathbf{A}_1 \;\checkmark$$
$$\mathbf{B}_2 \mathbf{W}^T = [2, 2, -2] \xrightarrow{\operatorname{sgn}} [1, 1, -1] = \mathbf{A}_2 \;\checkmark$$

**Answer:** \(\mathbf{W} = \begin{bmatrix}0 &amp; 2 \\ -2 &amp; 0 \\ 2 &amp; 0\end{bmatrix}\); both pattern pairs are perfectly recalled in both directions.

---

### 3. Fuzzy Sets, Fuzzy Relations & Inference Systems (Syllabus Module III)

#### 3.1 Classical (Crisp) vs Fuzzy Sets

In a **crisp set** \(A \subseteq X\), the characteristic function maps strictly to \(\chi_A(x) \in \{0, 1\}\). In a **fuzzy set** \(\tilde{A}\) on universe \(X\), the **membership function** maps continuously to \(\mu_{\tilde{A}}(x) \in [0, 1]\), representing the degree of belonging:

$$\tilde{A} = \left\{ \left(x, \mu_{\tilde{A}}(x)\right) \mid x \in X \right\} = \sum_{i} \frac{\mu_{\tilde{A}}(x_i)}{x_i} \;\text{(discrete)} \quad \text{or} \quad \int_X \frac{\mu_{\tilde{A}}(x)}{x} \;\text{(continuous)}$$

- **Support:** \(\{x \in X \mid \mu_{\tilde{A}}(x) &gt; 0\}\)
- **Core:** \(\{x \in X \mid \mu_{\tilde{A}}(x) = 1\}\)
- **Crossover points:** \(\{x \in X \mid \mu_{\tilde{A}}(x) = 0.5\}\)
- **\(\alpha\)-Cut:** \(A_\alpha = \{x \in X \mid \mu_{\tilde{A}}(x) \ge \alpha\}\)
- **Scalar Cardinality:** \(|\tilde{A}| = \sum_{x \in X} \mu_{\tilde{A}}(x)\) (normal if \(\max_x \mu_{\tilde{A}}(x) = 1\)).

#### 3.2 Fuzzy Set Operations & Algebraic Properties

| Operation | Standard Zadeh Definition | Alternative Definition |
|---|---|---|
| Union \(\tilde{A} \cup \tilde{B}\) | \(\max\bigl(\mu_A(x), \mu_B(x)\bigr)\) | Algebraic sum: \(\mu_A + \mu_B - \mu_A\mu_B\) |
| Intersection \(\tilde{A} \cap \tilde{B}\) | \(\min\bigl(\mu_A(x), \mu_B(x)\bigr)\) | Algebraic product: \(\mu_A \cdot \mu_B\) |
| Complement \(\tilde{A}^c\) | \(1 - \mu_A(x)\) | Sugeno/Yager complement |
| Bounded Sum \(\tilde{A} \oplus \tilde{B}\) | \(\min(1, \mu_A + \mu_B)\) | — |
| Bounded Difference \(\tilde{A} \ominus \tilde{B}\) | \(\max(0, \mu_A - \mu_B)\) | — |

**Key Difference from Classical Logic:** Fuzzy sets satisfy commutativity, associativity, distributivity, idempotency, and De Morgan's laws, but **violate** the **Law of Excluded Middle** (\(\tilde{A} \cup \tilde{A}^c \neq X\)) and the **Law of Contradiction** (\(\tilde{A} \cap \tilde{A}^c \neq \emptyset\)).

**Fuzzy Relations & Max–Min Composition:** If \(\tilde{R}\) is a fuzzy relation on \(X \times Y\) and \(\tilde{S}\) on \(Y \times Z\), their max–min composition \(\tilde{T} = \tilde{R} \circ \tilde{S}\) on \(X \times Z\) is:

$$\mu_{R \circ S}(x, z) = \max_{y \in Y} \min\bigl(\mu_R(x, y),\; \mu_S(y, z)\bigr)$$

#### 3.3 Fuzzy Inference System (FIS) & Defuzzification

A **Mamdani FIS** maps crisp inputs to crisp outputs in four stages:
1. **Fuzzification:** Convert crisp input values into linguistic membership degrees \(\mu(x)\) using triangular, trapezoidal, or Gaussian MFs.
2. **Rule Base & Inference Engine:** Evaluate `IF x is A AND y is B THEN z is C` rules using t-norm (`min`/`prod`) for firing strength \(w_r\), and clip (Mamdani) or scale (Larsen) the consequent MF.
3. **Aggregation:** Combine all fired consequent fuzzy sets using `max` (s-norm).
4. **Defuzzification:** Convert the aggregated fuzzy set \(\tilde{C}\) into a single crisp output \(z^*\):
   - **Centroid / Center of Gravity (COG):** \(z^* = \dfrac{\int z\,\mu_C(z)\,dz}{\int \mu_C(z)\,dz}\) (most widely used; smooth output).
   - **Bisector of Area (BOA):** \(z^*\) divides the area under \(\mu_C(z)\) into two equal halves.
   - **Mean of Maxima (MOM):** Average of all \(z\) attaining the maximum membership value \(\max \mu_C(z)\).
   - **Smallest / Largest of Maxima (SOM / LOM):** Minimum or maximum \(z\) attaining \(\max \mu_C(z)\).
   - **Weighted Average Method:** \(z^* = \dfrac{\sum \mu_C(\bar{z}_i)\,\bar{z}_i}{\sum \mu_C(\bar{z}_i)}\) (fast, valid for symmetrical output MFs).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 265" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="175" y="22" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Standard Membership Functions</text>
  <line x1="35" y1="125" x2="325" y2="125" stroke="currentColor" stroke-width="1.3"/>
  <line x1="40" y1="45" x2="40" y2="130" stroke="currentColor" stroke-width="1.3"/>
  <text x="26" y="57" font-size="10" fill="currentColor">1.0</text>
  <text x="26" y="128" font-size="10" fill="currentColor">0.0</text>
  <polyline points="50,125 95,55 140,125" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="2"/>
  <text x="95" y="47" text-anchor="middle" font-size="10" fill="#3b82f6">Triangular</text>
  <polyline points="125,125 155,55 205,55 235,125" fill="rgba(16,185,129,0.15)" stroke="#10b981" stroke-width="2"/>
  <text x="180" y="47" text-anchor="middle" font-size="10" fill="#10b981">Trapezoidal</text>
  <path d="M 215,124 C 240,124 252,55 268,55 C 284,55 296,124 321,124" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" stroke-width="2"/>
  <text x="270" y="47" text-anchor="middle" font-size="10" fill="#8b5cf6">Gaussian</text>
  <text x="560" y="22" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Mamdani Aggregated Output &amp; Centroid (COG)</text>
  <line x1="400" y1="125" x2="735" y2="125" stroke="currentColor" stroke-width="1.3"/>
  <line x1="408" y1="42" x2="408" y2="130" stroke="currentColor" stroke-width="1.3"/>
  <text x="390" y="57" font-size="10" fill="currentColor">1.0</text>
  <text x="390" y="85" font-size="10" fill="#3b82f6">0.6</text>
  <text x="390" y="99" font-size="10" fill="#f59e0b">0.4</text>
  <polygon points="408,125 474,83 562,83 562,97 694,97 720,125" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="2"/>
  <line x1="564" y1="50" x2="564" y2="132" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 2"/>
  <text x="564" y="45" text-anchor="middle" font-size="10.5" font-weight="600" fill="#ef4444">z* = 28.37 (COG)</text>
  <text x="408" y="140" text-anchor="middle" font-size="10" fill="currentColor">0</text>
  <text x="518" y="140" text-anchor="middle" font-size="10" fill="currentColor">20</text>
  <text x="628" y="140" text-anchor="middle" font-size="10" fill="currentColor">40</text>
  <text x="720" y="140" text-anchor="middle" font-size="10" fill="currentColor">60</text>
  <text x="390" y="176" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Mamdani Fuzzy Inference System (FIS) Pipeline</text>
  <rect x="28" y="196" width="90" height="44" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="73" y="216" text-anchor="middle" font-size="10.5" font-weight="600" fill="#3b82f6">Crisp Inputs</text>
  <text x="73" y="230" text-anchor="middle" font-size="9.5" fill="currentColor">x&#8321;, x&#8322;</text>
  <line x1="118" y1="218" x2="148" y2="218" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="148,214 155,218 148,222" fill="currentColor"/>
  <rect x="155" y="196" width="110" height="44" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6"/>
  <text x="210" y="216" text-anchor="middle" font-size="10.5" font-weight="600" fill="#10b981">Fuzzification</text>
  <text x="210" y="230" text-anchor="middle" font-size="9.5" fill="currentColor">&#956;(x&#8321;), &#956;(x&#8322;)</text>
  <line x1="265" y1="218" x2="295" y2="218" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="295,214 302,218 295,222" fill="currentColor"/>
  <rect x="302" y="196" width="150" height="44" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="377" y="216" text-anchor="middle" font-size="10.5" font-weight="600" fill="#8b5cf6">Inference &amp; Rule Base</text>
  <text x="377" y="230" text-anchor="middle" font-size="9.5" fill="currentColor">IF–THEN (min / max)</text>
  <line x1="452" y1="218" x2="482" y2="218" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="482,214 489,218 482,222" fill="currentColor"/>
  <rect x="489" y="196" width="120" height="44" rx="6" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="549" y="216" text-anchor="middle" font-size="10.5" font-weight="600" fill="#f59e0b">Defuzzification</text>
  <text x="549" y="230" text-anchor="middle" font-size="9.5" fill="currentColor">COG / MOM / BOA</text>
  <line x1="609" y1="218" x2="639" y2="218" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="639,214 646,218 639,222" fill="currentColor"/>
  <rect x="646" y="196" width="102" height="44" rx="6" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.6"/>
  <text x="697" y="216" text-anchor="middle" font-size="10.5" font-weight="600" fill="#ef4444">Crisp Output</text>
  <text x="697" y="230" text-anchor="middle" font-size="9.5" fill="currentColor">z* (Control)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 3.1: Fuzzy membership function shapes (top left), clipped two-rule Mamdani aggregation with centroid defuzzification (top right), and end-to-end FIS pipeline (bottom).</figcaption></figure>

#### Worked Problem 3.1 — Fuzzy Set Operations & Max–Min Relation Composition (Module III)

**Given:** Two fuzzy sets on \(X = \{1, 2, 3\}\): \(\tilde{A} = \{0.2/1, 0.7/2, 1.0/3\}\), \(\tilde{B} = \{0.5/1, 0.4/2, 0.8/3\}\). Also compute max–min composition \(\tilde{R} \circ \tilde{S}\) for:
$$\tilde{R} = \begin{bmatrix}0.7 &amp; 0.3 \\ 0.5 &amp; 0.9\end{bmatrix}, \qquad \tilde{S} = \begin{bmatrix}0.6 &amp; 0.2 \\ 0.8 &amp; 0.4\end{bmatrix}$$

**Step 1 — Fuzzy Set Operations:**
- Union: \(\tilde{A} \cup \tilde{B} = \{0.5/1, 0.7/2, 1.0/3\}\)
- Intersection: \(\tilde{A} \cap \tilde{B} = \{0.2/1, 0.4/2, 0.8/3\}\)
- Complement: \(\tilde{A}^c = \{0.8/1, 0.3/2, 0.0/3\}\)
- Algebraic product: \(\tilde{A}\cdot\tilde{B} = \{0.10/1, 0.28/2, 0.80/3\}\)
- Bounded sum: \(\tilde{A} \oplus \tilde{B} = \{0.7/1, 1.0/2, 1.0/3\}\)
- Scalar cardinality: \(|\tilde{A}| = 0.2 + 0.7 + 1.0 = 1.9\)

**Step 2 — Max–Min Composition \(\tilde{T} = \tilde{R} \circ \tilde{S}\):**
- \(t_{11} = \max\bigl(\min(0.7, 0.6), \min(0.3, 0.8)\bigr) = \max(0.6, 0.3) = 0.6\)
- \(t_{12} = \max\bigl(\min(0.7, 0.2), \min(0.3, 0.4)\bigr) = \max(0.2, 0.3) = 0.3\)
- \(t_{21} = \max\bigl(\min(0.5, 0.6), \min(0.9, 0.8)\bigr) = \max(0.5, 0.8) = 0.8\)
- \(t_{22} = \max\bigl(\min(0.5, 0.2), \min(0.9, 0.4)\bigr) = \max(0.2, 0.4) = 0.4\)

**Answer:** \(\tilde{R} \circ \tilde{S} = \begin{bmatrix}0.6 &amp; 0.3 \\ 0.8 &amp; 0.4\end{bmatrix}\).

#### Worked Problem 3.2 — Mamdani Centroid (COG) Defuzzification (Module III)

**Given:** Rule 1 clips triangular MF `LOW = (0, 20, 40)` at firing strength \(0.6\). Rule 2 clips triangular MF `HIGH = (20, 40, 60)` at firing strength \(0.4\). Find the exact continuous **Centroid (COG)** and **Mean of Maxima (MOM)** of the aggregated output \(\mu(z)\).

**Step 1 — Piecewise Boundary Function:**
- On \([0, 12]\): \(\mu(z) = 0.05z\) (since \((z-0)/20 = 0.6 \implies z = 12\)).
- On \([12, 28]\): \(\mu(z) = 0.6\) (since \((40-z)/20 = 0.6 \implies z = 28\)).
- On \([28, 52]\): \(\mu(z) = 0.4\) (at \(z=28\), Rule 2 rising edge hits \((28-20)/20 = 0.4\), then remains clipped at \(0.4\) until \((60-z)/20 = 0.4 \implies z = 52\)).
- On \([52, 60]\): \(\mu(z) = 0.05(60 - z)\).

**Step 2 — Integrals for COG:**
- Denominator (Area):
  $$\int_0^{60} \mu(z)\,dz = \tfrac{1}{2}(12)(0.6) + (16)(0.6) + (24)(0.4) + \tfrac{1}{2}(8)(0.4) = 3.60 + 9.60 + 9.60 + 1.60 = 24.40$$
- Numerator (First Moment):
  $$\int_0^{12} 0.05z^2\,dz = 0.05\frac{12^3}{3} = 28.80$$
  $$\int_{12}^{28} 0.6z\,dz = 0.6\frac{28^2 - 12^2}{2} = 192.00$$
  $$\int_{28}^{52} 0.4z\,dz = 0.4\frac{52^2 - 28^2}{2} = 384.00$$
  $$\int_{52}^{60} 0.05z(60-z)\,dz = 0.05\left[30(60^2-52^2) - \frac{60^3-52^3}{3}\right] = 87.47$$
  $$\text{Total Numerator} = 28.80 + 192.00 + 384.00 + 87.47 = 692.27$$

**Step 3 — Defuzzified Values:**
$$z^*_{\text{COG}} = \frac{692.27}{24.40} = 28.37, \qquad z^*_{\text{MOM}} = \frac{12 + 28}{2} = 20.00$$

**Answer:** \(z^*_{\text{COG}} = 28.37\) and \(z^*_{\text{MOM}} = 20.00\). (Notice discrete sampling at \(z = 0, 10, \dots, 60\) gives \(28.33\), closely matching the exact integral.)

---

### 4. Genetic Algorithms & Fuzzy Tuning (Syllabus Module IV)

#### 4.1 Simple Genetic Algorithm (SGA) Architecture

A **Genetic Algorithm (Holland, 1975; Goldberg, 1989)** is a population-based stochastic global search inspired by Darwinian natural selection. Unlike gradient methods, it operates on a **population of encoded chromosomes** (binary strings or real-valued vectors) and requires only an objective **fitness function** \(f(x)\) — no derivatives or continuity.

**Core SGA Operators:**
1. **Reproduction (Selection):** Allocates more copies to fitter strings.
   - *Roulette-Wheel (Fitness Proportionate):* \(p_i = \dfrac{f_i}{\sum_{j=1}^N f_j}\), expected count \(e_i = N p_i\).
   - *Tournament Selection:* Randomly pick \(k\) individuals and retain the best (avoids premature takeover by super-individuals).
   - *Elitism:* Directly copy the best 1–2 chromosomes to the next generation so peak fitness never regresses.
2. **Crossover (Recombination, probability \(p_c \in [0.6, 0.9]\)):** Exchanges genetic segments between parent pairs to explore new regions:
   - *Single-point:* Swap tails after a random cut site \(k\).
   - *Two-point / Uniform:* Exchange interior substring or bit-by-bit via random mask.
3. **Mutation (probability \(p_m \in [0.001, 0.05]\)):** Randomly flips a bit (\(0 \leftrightarrow 1\)) to preserve diversity and escape local optima.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="195" y="22" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Simple Genetic Algorithm (SGA) Cycle</text>
  <rect x="130" y="38" width="130" height="32" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="195" y="58" text-anchor="middle" font-size="11" font-weight="600" fill="#3b82f6">Init Population P(0)</text>
  <line x1="195" y1="70" x2="195" y2="88" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="191,88 195,94 199,88" fill="currentColor"/>
  <rect x="130" y="94" width="130" height="32" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6"/>
  <text x="195" y="114" text-anchor="middle" font-size="11" font-weight="600" fill="#10b981">Evaluate Fitness f(x)</text>
  <line x1="195" y1="126" x2="195" y2="144" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="191,144 195,150 199,144" fill="currentColor"/>
  <polygon points="195,150 265,174 195,198 125,174" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="195" y="178" text-anchor="middle" font-size="10.5" font-weight="600" fill="#f59e0b">Stop?</text>
  <line x1="195" y1="198" x2="195" y2="220" stroke="currentColor" stroke-width="1.5"/>
  <text x="210" y="213" font-size="10" fill="currentColor">Yes</text>
  <rect x="130" y="220" width="130" height="24" rx="5" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="195" y="236" text-anchor="middle" font-size="10.5" font-weight="600" fill="#8b5cf6">Best Solution</text>
  <line x1="265" y1="174" x2="306" y2="174" stroke="currentColor" stroke-width="1.5"/>
  <text x="282" y="168" font-size="10" fill="currentColor">No</text>
  <rect x="306" y="156" width="84" height="36" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="348" y="178" text-anchor="middle" font-size="10.5" font-weight="600" fill="#3b82f6">Selection</text>
  <line x1="348" y1="156" x2="348" y2="128" stroke="currentColor" stroke-width="1.5"/>
  <rect x="306" y="92" width="84" height="36" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6"/>
  <text x="348" y="114" text-anchor="middle" font-size="10.5" font-weight="600" fill="#10b981">Crossover</text>
  <line x1="348" y1="92" x2="348" y2="66" stroke="currentColor" stroke-width="1.5"/>
  <rect x="306" y="34" width="84" height="32" rx="5" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.6"/>
  <text x="348" y="54" text-anchor="middle" font-size="10.5" font-weight="600" fill="#ef4444">Mutation</text>
  <path d="M 306,50 L 284,50 L 284,110 L 266,110" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <polygon points="266,106 260,110 266,114" fill="currentColor"/>
  <line x1="418" y1="15" x2="418" y2="238" stroke="currentColor" stroke-width="1" opacity="0.25" stroke-dasharray="4 4"/>
  <text x="600" y="22" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Single-Point Crossover &amp; Bit-Flip Mutation</text>
  <text x="445" y="64" font-size="11" font-weight="600" fill="#3b82f6">P1:</text>
  <rect x="475" y="46" width="84" height="28" rx="4" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="517" y="64" text-anchor="middle" font-size="13" font-family="monospace" fill="currentColor">1 1 0</text>
  <rect x="563" y="46" width="58" height="28" rx="4" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="592" y="64" text-anchor="middle" font-size="13" font-family="monospace" fill="currentColor">0 0</text>
  <text x="445" y="106" font-size="11" font-weight="600" fill="#10b981">P2:</text>
  <rect x="475" y="88" width="84" height="28" rx="4" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.5"/>
  <text x="517" y="106" text-anchor="middle" font-size="13" font-family="monospace" fill="currentColor">1 0 0</text>
  <rect x="563" y="88" width="58" height="28" rx="4" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.5"/>
  <text x="592" y="106" text-anchor="middle" font-size="13" font-family="monospace" fill="currentColor">1 1</text>
  <line x1="561" y1="38" x2="561" y2="124" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="561" y="136" text-anchor="middle" font-size="10" fill="#ef4444">cut k = 3</text>
  <text x="645" y="84" font-size="18" fill="currentColor">&#8594;</text>
  <text x="676" y="64" font-size="11" font-weight="600" fill="currentColor">O1:</text>
  <rect x="702" y="46" width="66" height="28" rx="4" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="735" y="64" text-anchor="middle" font-size="12" font-family="monospace" fill="currentColor">11011</text>
  <text x="676" y="106" font-size="11" font-weight="600" fill="currentColor">O2:</text>
  <rect x="702" y="88" width="66" height="28" rx="4" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.5"/>
  <text x="735" y="106" text-anchor="middle" font-size="12" font-family="monospace" fill="currentColor">10000</text>
  <text x="600" y="170" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">Bit-Flip Mutation (p&#8344; &#8810; 1)</text>
  <rect x="468" y="184" width="106" height="30" rx="4" fill="rgba(148,163,184,0.12)" stroke="currentColor" stroke-width="1.3"/>
  <text x="521" y="204" text-anchor="middle" font-size="13" font-family="monospace" fill="currentColor">1 0 <tspan fill="#ef4444" font-weight="700">0</tspan> 0 0</text>
  <line x1="582" y1="199" x2="622" y2="199" stroke="#ef4444" stroke-width="2"/>
  <polygon points="622,195 628,199 622,203" fill="#ef4444"/>
  <text x="602" y="191" text-anchor="middle" font-size="9.5" fill="#ef4444">flip</text>
  <rect x="634" y="184" width="106" height="30" rx="4" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="687" y="204" text-anchor="middle" font-size="13" font-family="monospace" fill="currentColor">1 0 <tspan fill="#ef4444" font-weight="700">1</tspan> 0 0</text>
  <text x="600" y="234" text-anchor="middle" font-size="10" opacity="0.8" fill="currentColor">Decodes 16 &#8594; 20 (restores lost allele diversity)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: Simple Genetic Algorithm evolutionary loop (left) alongside single-point crossover at cut site k = 3 and bit-flip mutation (right).</figcaption></figure>

#### 4.2 Mathematical Construction: Holland's Schema Theorem

A **schema** \(H\) over alphabet \(\{0, 1, *\}\) defines a hyperplane template where `*` is a wildcard. Let:
- \(o(H)\): **order** (number of fixed positions `0` or `1`).
- \(\delta(H)\): **defining length** (distance between first and last fixed position).
- \(m(H, t)\): number of instances of schema \(H\) in generation \(t\), and \(f(H)\) their mean fitness.

**Schema Theorem (Fundamental Theorem of Genetic Algorithms):**
$$m(H, t+1) \ge m(H, t)\,\frac{f(H)}{\bar{f}}\left[1 - p_c\frac{\delta(H)}{L - 1} - o(H)\,p_m\right]$$

Short, low-order, above-average schemata (**building blocks**) receive **exponentially increasing trials** across generations.

**Real-Parameter Decoding Formula:** An \(L\)-bit binary substring \(s\) encoding \(x \in [x_{\min}, x_{\max}]\) decodes linearly as:

$$x = x_{\min} + \frac{x_{\max} - x_{\min}}{2^L - 1} \cdot \operatorname{dec}(s)$$

#### 4.3 Tuning Fuzzy Membership Functions Using GA

Manual placement of fuzzy membership function centers \(c_k\) and widths \(w_k\) is tedious and suboptimal. A **GA–Fuzzy** chromosome concatenates the parameters of all triangular MFs:

$$\mathbf{C} = \bigl[\,a_1, b_1, c_1 \;\big|\; a_2, b_2, c_2 \;\big|\; \dots \;\big|\; a_M, b_M, c_M\,\bigr]$$

Subject to ordering constraints \(a_k \le b_k \le c_k\) (enforced via base + offset encoding or penalty terms). Each chromosome is loaded into the fuzzy controller, simulated on a step/tracking response, and evaluated via fitness \(J = \dfrac{1}{1 + \text{ITAE}}\) where \(\text{ITAE} = \int_0^T t\,|e(t)|\,dt\).

#### Worked Problem 4.1 — One Full Generation of Simple Genetic Algorithm (Module IV)

**Given:** Maximize \(f(x) = x^2\) for integer \(x \in [0, 31]\) encoded as 5-bit binary strings. Initial population (\(N=4\)): `01101`, `11000`, `01000`, `10011`.

**Step 1 — Fitness Evaluation & Roulette-Wheel Selection:**

| # | Chromosome | \(x\) | \(f(x)=x^2\) | Prob. \(p_i = f_i/\sum f\) | Expected Count \(4p_i\) | Actual Copies |
|---|---|---|---|---|---|---|
| 1 | `01101` | 13 | 169 | 0.1444 | 0.578 | 1 |
| 2 | `11000` | 24 | 576 | 0.4923 | 1.969 | 2 |
| 3 | `01000` | 8 | 64 | 0.0547 | 0.219 | 0 |
| 4 | `10011` | 19 | 361 | 0.3085 | 1.234 | 1 |

\(\sum f = 1170\), average fitness \(\bar{f}_0 = 292.5\), maximum \(f_{\max,0} = 576\).

**Step 2 — Single-Point Crossover:**
- Pair 1 (`0110|1` × `1100|0`, cut \(k=4\)): offspring `01100` (\(x=12, f=144\)) and `11001` (\(x=25, f=625\)).
- Pair 2 (`11|000` × `10|011`, cut \(k=2\)): offspring `11011` (\(x=27, f=729\)) and `10000` (\(x=16, f=256\)).

**Answer:** Generation 1 total fitness rises from \(1170\) to \(1754\) (**+49.9%**), average fitness rises from \(292.5\) to \(438.5\), and peak fitness increases from \(576\) to \(729\).

#### Worked Problem 4.2 — Schema Theorem Survival Bound (Module IV)

**Given:** Chromosome length \(L = 10\), schema \(H = \texttt{*1**0*1***}\), \(p_c = 0.7\), \(p_m = 0.01\), and \(f(H)/\bar{f} = 1.4\).

**Formula:** \(m(H, t+1)/m(H, t) \ge \frac{f(H)}{\bar{f}}\left[1 - p_c\frac{\delta(H)}{L-1} - o(H)p_m\right]\).

**Step-by-Step:**
- Fixed positions are indices 2 (`1`), 5 (`0`), 7 (`1`) \(\implies o(H) = 3\), defining length \(\delta(H) = 7 - 2 = 5\).
- Growth factor lower bound:
  $$1.4\left[1 - 0.7\left(\frac{5}{9}\right) - 3(0.01)\right] = 1.4\,[1 - 0.3889 - 0.03] = 1.4(0.5811) = 0.8136$$

**Answer:** Minimum multiplicative factor is \(0.8136\) (because \(\delta(H) = 5\) is relatively wide relative to \(L-1=9\), crossover disruption offsets the fitness advantage in the worst-case bound).

---

### 5. Engineering Applications & MATLAB Toolboxes (Syllabus Module V)

#### 5.1 Hybrid Neuro-Fuzzy Architecture (ANFIS) & Applications

Combining ANN learning with fuzzy interpretability yields the **Adaptive Neuro-Fuzzy Inference System (ANFIS)** (Jang, 1993), implementing a 1st-order Takagi–Sugeno fuzzy model in five layered stages:

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="80" y="20" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">Input</text>
  <text x="200" y="20" text-anchor="middle" font-size="11" font-weight="600" fill="#3b82f6">L1: Fuzzify</text>
  <text x="330" y="20" text-anchor="middle" font-size="11" font-weight="600" fill="#10b981">L2: Rule (&#928;)</text>
  <text x="455" y="20" text-anchor="middle" font-size="11" font-weight="600" fill="#f59e0b">L3: Norm (N)</text>
  <text x="580" y="20" text-anchor="middle" font-size="11" font-weight="600" fill="#8b5cf6">L4: Conseq.</text>
  <text x="705" y="20" text-anchor="middle" font-size="11" font-weight="600" fill="#ef4444">L5: Output (&#931;)</text>
  <circle cx="80" cy="78" r="17" fill="rgba(148,163,184,0.14)" stroke="currentColor" stroke-width="1.6"/>
  <text x="80" y="83" text-anchor="middle" font-size="12" fill="currentColor">x</text>
  <circle cx="80" cy="158" r="17" fill="rgba(148,163,184,0.14)" stroke="currentColor" stroke-width="1.6"/>
  <text x="80" y="163" text-anchor="middle" font-size="12" fill="currentColor">y</text>
  <rect x="176" y="42" width="48" height="28" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="200" y="60" text-anchor="middle" font-size="11" fill="#3b82f6">A&#8321;</text>
  <rect x="176" y="84" width="48" height="28" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="200" y="102" text-anchor="middle" font-size="11" fill="#3b82f6">A&#8322;</text>
  <rect x="176" y="128" width="48" height="28" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="200" y="146" text-anchor="middle" font-size="11" fill="#3b82f6">B&#8321;</text>
  <rect x="176" y="170" width="48" height="28" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="200" y="188" text-anchor="middle" font-size="11" fill="#3b82f6">B&#8322;</text>
  <circle cx="330" cy="80" r="19" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
  <text x="330" y="85" text-anchor="middle" font-size="12" fill="#10b981">&#928;&#8321;</text>
  <circle cx="330" cy="156" r="19" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.6"/>
  <text x="330" y="161" text-anchor="middle" font-size="12" fill="#10b981">&#928;&#8322;</text>
  <circle cx="455" cy="80" r="19" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="455" y="85" text-anchor="middle" font-size="11" fill="#f59e0b">N&#8321;</text>
  <circle cx="455" cy="156" r="19" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="455" y="161" text-anchor="middle" font-size="11" fill="#f59e0b">N&#8322;</text>
  <rect x="546" y="64" width="68" height="32" rx="4" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="580" y="84" text-anchor="middle" font-size="11" fill="#8b5cf6">w&#772;&#8321; f&#8321;</text>
  <rect x="546" y="140" width="68" height="32" rx="4" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.6"/>
  <text x="580" y="160" text-anchor="middle" font-size="11" fill="#8b5cf6">w&#772;&#8322; f&#8322;</text>
  <circle cx="705" cy="118" r="22" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.8"/>
  <text x="705" y="124" text-anchor="middle" font-size="15" font-weight="600" fill="#ef4444">&#931;</text>
  <line x1="97" y1="72" x2="176" y2="56" stroke="currentColor" stroke-width="1.2"/>
  <line x1="97" y1="84" x2="176" y2="98" stroke="currentColor" stroke-width="1.2"/>
  <line x1="97" y1="152" x2="176" y2="142" stroke="currentColor" stroke-width="1.2"/>
  <line x1="97" y1="164" x2="176" y2="184" stroke="currentColor" stroke-width="1.2"/>
  <line x1="224" y1="56" x2="311" y2="76" stroke="currentColor" stroke-width="1.2"/>
  <line x1="224" y1="142" x2="312" y2="88" stroke="currentColor" stroke-width="1.2"/>
  <line x1="224" y1="98" x2="312" y2="148" stroke="currentColor" stroke-width="1.2"/>
  <line x1="224" y1="184" x2="311" y2="160" stroke="currentColor" stroke-width="1.2"/>
  <line x1="349" y1="80" x2="436" y2="80" stroke="currentColor" stroke-width="1.2"/>
  <line x1="349" y1="156" x2="436" y2="156" stroke="currentColor" stroke-width="1.2"/>
  <line x1="348" y1="88" x2="438" y2="148" stroke="currentColor" stroke-width="1" opacity="0.5"/>
  <line x1="348" y1="148" x2="438" y2="88" stroke="currentColor" stroke-width="1" opacity="0.5"/>
  <line x1="474" y1="80" x2="546" y2="80" stroke="currentColor" stroke-width="1.2"/>
  <line x1="474" y1="156" x2="546" y2="156" stroke="currentColor" stroke-width="1.2"/>
  <line x1="614" y1="80" x2="686" y2="108" stroke="currentColor" stroke-width="1.3"/>
  <line x1="614" y1="156" x2="686" y2="128" stroke="currentColor" stroke-width="1.3"/>
  <line x1="727" y1="118" x2="762" y2="118" stroke="currentColor" stroke-width="1.6"/>
  <text x="748" y="108" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">f(x,y)</text>
  <text x="390" y="218" text-anchor="middle" font-size="10" opacity="0.82" fill="currentColor">Hybrid Learning: Forward Pass &#8594; Least-Squares (consequent p&#7522;, q&#7522;, r&#7522;) | Backward Pass &#8594; Gradient Descent (premise MFs)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Five-layer ANFIS (Adaptive Neuro-Fuzzy Inference System) combining Takagi–Sugeno fuzzy rules with hybrid backpropagation/least-squares learning.</figcaption></figure>

#### 5.2 Domain Applications in Electrical Engineering

- **Short-Term Load Forecasting (STLF):** Inputs include historical MW load (\(L_{t-1}, L_{t-24}, L_{t-168}\)), ambient temperature, humidity, day-of-week, and holiday flags. Trained MLPs achieve MAPE values typically between 1.5% and 3.5%.
- **Image Enhancement & Signal Processing:** Cellular/feedforward ANNs perform adaptive noise suppression, edge enhancement, and harmonic estimation in smart-grid waveforms.
- **Pattern Recognition:** Fault classification on transmission lines (LG, LL, LLG, LLLG) using wavelet-energy features fed into MLP or fuzzy classifiers.
- **Fuzzy Logic Control (FLC):** Nonlinear speed/torque regulation of induction and BLDC motor drives using error \(e(k)\) and change-of-error \(\Delta e(k)\) mapped to \(\Delta u(k)\).
- **GA in Electric Drives & Power Systems:** Optimal tuning of PID gains (\(K_p, K_i, K_d\)), economic load dispatch (ELD) with valve-point effects, optimal placement of DG/FACTS devices, and neural-network weight/topology evolution.

#### 5.3 MATLAB Soft Computing Toolboxes (Basic Overview)

| Toolbox | Key Functions / GUI | Typical Usage |
|---|---|---|
| Neural Network (Deep Learning) | `nntool` / `nnstart`, `feedforwardnet`, `train`, `sim`, `newff` | Create, train (Levenberg–Marquardt `trainlm`), and simulate MLPs |
| Fuzzy Logic | `fuzzy`, `readfis`, `evalfis`, `anfis`, `surfview` | Design Mamdani/Sugeno `.fis` files, inspect rule surface, train ANFIS |
| Global Optimization (GA) | `ga`, `gamultiobj`, `optimtool` / `optimoptions('ga',...)` | Minimize scalar or multi-objective fitness functions with constraints |

#### Worked Problem 5.1 — Load Forecasting Error Metrics (Module V)

**Given:** Actual hourly loads \(L = [120, 135, 150, 140, 125]\text{ MW}\) and ANN-forecasted loads \(\hat{L} = [116, 138, 147, 144, 122]\text{ MW}\). Compute **MAPE** and **RMSE**.

**Formulas:**
$$\text{MAPE} = \frac{100\%}{N}\sum_{t=1}^{N}\left|\frac{L_t - \hat{L}_t}{L_t}\right|, \qquad \text{RMSE} = \sqrt{\frac{1}{N}\sum_{t=1}^{N}(L_t - \hat{L}_t)^2}$$

**Step-by-Step Arithmetic:**
- Absolute errors \(|e_t|\): \(4, 3, 3, 4, 3\text{ MW}\).
- Percentage errors: \(4/120 = 3.333\%,\; 3/135 = 2.222\%,\; 3/150 = 2.000\%,\; 4/140 = 2.857\%,\; 3/125 = 2.400\%\).
- \(\text{MAPE} = (3.333 + 2.222 + 2.000 + 2.857 + 2.400)/5 = 12.813/5 = 2.563\%\).
- Squared errors: \(16 + 9 + 9 + 16 + 9 = 59\text{ MW}^2\).
- \(\text{RMSE} = \sqrt{59/5} = \sqrt{11.8} = 3.435\text{ MW}\).

**Answer:** \(\text{MAPE} = 2.563\%\), \(\text{RMSE} = 3.435\text{ MW}\).

---

## Practice Problems

1. **(Module I)** Perform one epoch of bipolar perceptron training for a 2-input **OR** gate with initial weights \(w_1 = w_2 = b = 0\) and \(\eta = 1\) (target \(+1\) for OR=1, \(-1\) for OR=0; threshold \(\theta = 0\)). Show whether the pattern order \((-1,-1), (-1,1), (1,-1), (1,1)\) converges after Epoch 2.  
   *Answer:* After Epoch 1: \((w_1, w_2, b) = (0, 2, 0)\). Converges on Epoch 2 with \((1, 1, 1)\) (verifies \(-1, +1, +1, +3\)).
2. **(Module I)** In a logistic sigmoid neuron with \(\lambda = 1\), calculate \(y\) and \(\varphi'(v)\) when \(v = 0\) and when \(v = 2\).  
   *Answer:* At \(v=0\): \(y = 0.500, \varphi'(0) = 0.250\); at \(v=2\): \(y = 0.8808, \varphi'(2) = 0.1050\).
3. **(Module II)** Two prototypes in a WTA network are \(\mathbf{w}_1 = [1, 0]^T\) and \(\mathbf{w}_2 = [0, 1]^T\). With \(\eta = 0.5\), find the winning unit and updated weights when \(\mathbf{x} = [0.3, 0.8]^T\) is presented.  
   *Answer:* Neuron 2 wins (\(d_2^2 = 0.13 &lt; d_1^2 = 1.13\)); \(\mathbf{w}_2^{\text{new}} = [0.15, 0.90]^T\).
4. **(Module III)** For \(\tilde{A} = \{0.3/x_1, 0.8/x_2, 0.5/x_3\}\) and \(\tilde{B} = \{0.6/x_1, 0.4/x_2, 0.9/x_3\}\), compute \(\tilde{A} \cup \tilde{B}\), \(\tilde{A} \cap \tilde{B}\), and scalar cardinality of \(\tilde{A} \cap \tilde{B}\).  
   *Answer:* Union \(= \{0.6/x_1, 0.8/x_2, 0.9/x_3\}\); Intersection \(= \{0.3/x_1, 0.4/x_2, 0.5/x_3\}\); \(|\tilde{A} \cap \tilde{B}| = 1.2\).
5. **(Module IV)** An 8-bit chromosome encodes a controller gain \(K_p \in [0.5, 5.6]\). Find the decoded value of `10000000` and the quantization resolution \(\Delta K_p\).  
   *Answer:* \(\Delta K_p = 5.1/255 = 0.02\); `10000000` (\(128\)) decodes to \(0.5 + 128(0.02) = 3.06\).
