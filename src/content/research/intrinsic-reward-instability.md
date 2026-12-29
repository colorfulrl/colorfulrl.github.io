---
title: "Instability of Meta-Learning Intrinsic Rewards for Policy Gradient Reinforcement Learning"
authors: ["Dilith Jayakody", "Domenic Rosati", "Janarthanan Rajendran"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2612.00694"
abstract: "Meta-learned intrinsic rewards are a powerful tool for shaping policy learning in reinforcement learning, particularly when extrinsic rewards are sparse, delayed, or unavailable. Learning Intrinsic Rewards for Policy Gradient (LIRPG) RL methods introduced this paradigm and serves as the foundation on which subsequent meta-learned intrinsic reward methods are built. While LIRPG and LIRPG-based methods have shown strong results in low-dimensional domains, their behavior in high-dimensional domains, where the policy and value networks use a shared encoder, remains poorly understood. In this work, we analyze meta-learned intrinsic rewards in high-dimensional domains and uncover a consistent failure mode, particularly when training with intrinsic rewards alone, where performance collapses to near-random behavior. We identify the root cause as dense, non-stationary intrinsic rewards inducing large and high-variance value losses that dominate shared encoder updates, suppressing policy learning. We further demonstrate that decoupling policy and value optimization, using existing phasic policy gradient methods, is one simple and effective approach to addressing this issue."
draft: false
graphLabel: "Unstable Intrinsic Rewards"
graphDescription: "Jayakody et al. (2026). Shows that meta-learned intrinsic rewards collapse in high-dimensional domains: dense, changing rewards create huge value losses that dominate the shared encoder. Decoupling policy and value optimization with phasic policy gradient is a simple fix."
graphEdges:
  - target: intrinsic-motivation
    label: analyzes
  - target: ppg
    label: uses
  - target: meta-rl
    label: related to
---
