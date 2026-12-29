---
title: "BraVE: Offline Reinforcement Learning for Discrete Combinatorial Action Spaces"
authors: ["Matthew Landers", "Taylor W. Killian", "Hugo Barnes", "Tom Hartvigsen", "Afsaneh Doryab"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=Oj5tVkjbHD"
abstract: "Offline reinforcement learning in high-dimensional, discrete action spaces is challenging due to the exponential scaling of the joint action space with the number of sub-actions and the complexity of modeling sub-action dependencies. Existing methods either exhaustively evaluate the action space, making them computationally infeasible, or factorize Q-values, failing to represent joint sub-action effects. We propose Branch Value Estimation (BraVE), a value-based method that uses tree-structured action traversal to evaluate a linear number of joint actions while preserving dependency structure. BraVE outperforms prior offline RL methods by up to 20× in environments with over four million actions."
draft: false
graphLabel: "BraVE"
graphDescription: "Landers et al. (2025). Traverses a tree of sub-actions to handle offline RL with millions of discrete combinatorial actions, while keeping their dependencies."
graphEdges:
  - target: offline-rl
    label: addresses
  - target: value-based
    label: instance of
---
