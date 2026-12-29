---
title: "Temporal Difference Flows"
authors: ["Jesse Farebrother", "Matteo Pirotta", "Andrea Tirinzoni", "Remi Munos", "Alessandro Lazaric", "Ahmed Touati"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=j6H7c3aQyb"
abstract: "Predictive models of the future are fundamental for an agent's ability to reason and plan. A common strategy learns a world model and unrolls it step-by-step at inference, where small errors can rapidly compound. Geometric Horizon Models (GHMs) offer a compelling alternative by directly making predictions of future states, avoiding cumulative inference errors. While GHMs can be conveniently learned by a generative analog to temporal difference (TD) learning, existing methods are negatively affected by bootstrapping predictions at train time and struggle to generate high-quality predictions at long horizons. This paper introduces Temporal Difference Flows (TD-Flow), which leverages the structure of a novel Bellman equation on probability paths alongside flow-matching techniques to learn accurate GHMs at over 5x the horizon length of prior methods. Theoretically, we establish a new convergence result and primarily attribute TD-Flow's efficacy to reduced gradient variance during training. We further show that similar arguments can be extended to diffusion-based methods. Empirically, we validate TD-Flow across a diverse set of domains on both generative metrics and downstream tasks, including policy evaluation. Moreover, integrating TD-Flow with recent behavior foundation models for planning over policies demonstrates substantial performance gains, underscoring its promise for long-horizon decision-making."
draft: false
graphLabel: "TD-Flow"
graphDescription: "Farebrother et al. (2025). Learns generative models of future states with a Bellman equation on probability paths, reaching 5x longer horizons."
graphEdges:
  - target: flow-matching
    label: uses
  - target: temporal-difference
    label: uses
  - target: bootstrapping
    label: uses
  - target: jumpy-world-models
    label: related to
  - target: successor-features
    label: related to
---
