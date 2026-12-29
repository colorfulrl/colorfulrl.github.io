---
title: "Flattening Hierarchies with Policy Bootstrapping"
authors: ["John Zhou", "Jonathan Kao"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=KaD2Dw8Ahz"
abstract: "Offline goal-conditioned reinforcement learning (GCRL) is a promising approach for pretraining generalist policies on large datasets of reward-free trajectories, akin to the self-supervised objectives used to train foundation models for computer vision and natural language processing. However, scaling GCRL to longer horizons remains challenging due to the combination of sparse rewards and discounting, which obscures the comparative advantages of primitive actions with respect to distant goals. Hierarchical RL methods achieve strong empirical results on long-horizon goal-reaching tasks, but their reliance on modular, timescale-specific policies and subgoal generation introduces significant additional complexity and hinders scaling to high-dimensional goal spaces. In this work, we introduce an algorithm to train a flat (non-hierarchical) goal-conditioned policy by bootstrapping on subgoal-conditioned policies with advantage-weighted importance sampling. Our approach eliminates the need for a generative model over the (sub)goal space, which we find is key for scaling to high-dimensional control in large state spaces. We further show that existing hierarchical and bootstrapping-based approaches correspond to specific design choices within our derivation. Across a comprehensive suite of state- and pixel-based locomotion and manipulation benchmarks, our method matches or surpasses state-of-the-art offline GCRL algorithms and scales to complex, long-horizon tasks where prior approaches fail. Project page: https://johnlyzhou.github.io/saw/"
draft: false
graphLabel: "Flattening Hierarchies"
graphDescription: "Zhou & Kao (2025). Trains one flat goal-conditioned policy by bootstrapping on subgoal-conditioned policies, with no subgoal generator."
graphEdges:
  - target: goal-conditioned-rl
    label: addresses
  - target: bootstrapping
    label: uses
  - target: hiql
    label: related to
  - target: hierarchical-rl
    label: related to
---
