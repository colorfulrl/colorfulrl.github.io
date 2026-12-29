---
title: "State Entropy Regularization for Robust Reinforcement Learning"
authors: ["Yonatan Ashlag", "Uri Koren", "Mirco Mutti", "Esther Derman", "Pierre-Luc Bacon", "Shie Mannor"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://arxiv.org/abs/2506.07085"
abstract: "State entropy regularization has empirically shown better exploration and sample complexity in reinforcement learning (RL). However, its theoretical guarantees have not been studied. In this paper, we show that state entropy regularization improves robustness to structured and spatially correlated perturbations. These types of variation are common in transfer learning but often overlooked by standard robust RL methods, which typically focus on small, uncorrelated changes. We provide a comprehensive characterization of these robustness properties, including formal guarantees under reward and transition uncertainty, as well as settings where the method performs poorly. Much of our analysis contrasts state entropy with the widely used policy entropy regularization, highlighting their different benefits. Finally, from a practical standpoint, we illustrate that compared with policy entropy, the robustness advantages of state entropy are more sensitive to the number of rollouts used for policy evaluation."
draft: false
graphLabel: "State Entropy Robust RL"
graphDescription: "Ashlag et al. (2025). Shows that state entropy regularization gives robustness to structured, spatially correlated perturbations, and where it falls short of policy entropy."
graphEdges:
  - target: state-entropy
    label: uses
  - target: robust-rl
    label: addresses
  - target: maximum-entropy-rl
    label: related to
---
