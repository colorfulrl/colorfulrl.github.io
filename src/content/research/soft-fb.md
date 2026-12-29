---
title: "Soft Forward-Backward Representations for Zero-shot Reinforcement Learning with General Utilities"
authors: ["Marco Bagatella", "Thomas Rupf", "Georg Martius", "Andreas Krause"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2602.06769"
abstract: "Recent advancements in zero-shot reinforcement learning (RL) have facilitated the extraction of diverse behaviors from unlabeled, offline data sources. In particular, forward-backward algorithms (FB) can retrieve a family of policies that approximately solves any standard RL problem (with additive rewards, linear in the occupancy measure), given sufficient capacity. While retaining zero-shot properties, we tackle the greater problem class of RL with general utilities, in which the objective is an arbitrary differentiable function of the occupancy measure. This setting is strictly more expressive, capturing tasks such as distribution matching or pure exploration, which may not be reduced to additive rewards. We show that this additional complexity can be captured by a novel, maximum entropy (soft) variant of the forward-backward algorithm, which recovers a family of stochastic policies from offline data. When coupled with zero-order search over compact policy embeddings, this algorithm can sidestep iterative optimization schemes, and optimizes general utilities directly at test-time. Across both didactic and high-dimensional experiments, we demonstrate that our method retains favorable properties of FB algorithms, while also extending their range to more general RL problems."
draft: false
graphLabel: "Soft FB"
graphDescription: "Bagatella et al. (2026). A maximum-entropy version of forward-backward representations that handles general utilities, meaning any differentiable function of state occupancy, such as pure exploration or distribution matching, zero-shot at test time."
graphEdges:
  - target: forward-backward
    label: extends
  - target: zero-shot-rl
    label: instance of
  - target: maximum-entropy-rl
    label: instance of
---
