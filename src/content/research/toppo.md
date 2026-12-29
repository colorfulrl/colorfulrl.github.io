---
title: "TOPPO: Rethinking PPO for Multi-Task Reinforcement Learning with Critic Balancing"
authors: ["Yuanpeng Li", "Gefei Lin", "Annie Qu", "Rui Miao"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2605.11473"
abstract: "Soft Actor-Critic (SAC) and its variants dominate Multi-Task Reinforcement Learning (MTRL) due to their off-policy sample efficiency, while on-policy methods such as Proximal Policy Optimization (PPO) remain underexplored. We diagnose that PPO in MTRL suffers from a previously overlooked issue: critic-side gradient ill-conditioning, which may cause tail tasks to stall while easy tasks dominate the value function's updates. To address this, we propose TOPPO (Tail-Optimized PPO), a reformulation of PPO via Critic Balancing—a set of modules that improve gradient conditioning and balance learning dynamics across tasks. Unlike prior approaches that rely on modular architectures or large models, TOPPO targets the optimization bottleneck within PPO itself. Empirically, on the Meta-World+ MT50 benchmark, TOPPO achieves stronger mean and tail-task performance than prior SAC-family and ARS-family methods while using substantially fewer parameters and reaching their final performance in fewer environment steps. Notably, TOPPO matches or surpasses strong SAC baselines early in training and maintains superior performance at full budget. Ablations confirm the effectiveness of each module in TOPPO and provide insights into their interactions. Our results demonstrate that, with proper optimization, on-policy methods can rival or exceed off-policy approaches in MTRL, challenging the prevailing reliance on SAC and highlighting critic-side gradient conditioning as the central bottleneck."
draft: false
graphLabel: "TOPPO"
graphDescription: "Li et al. (2026). Finds that PPO in multi-task RL suffers from ill-conditioned critic gradients, so easy tasks dominate and tail tasks stall. Critic Balancing modules fix the conditioning and beat SAC-family methods on Meta-World+ MT50 with fewer parameters."
graphEdges:
  - target: ppo
    label: extends
  - target: meta-world
    label: evaluated on
  - target: generalization-rl
    label: addresses
---
