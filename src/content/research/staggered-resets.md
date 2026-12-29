---
title: "Staggered Environment Resets Improve Massively Parallel On-Policy Reinforcement Learning"
authors: ["Sid Bharthulwar", "Stone Tao", "Hao Su"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=hesM5BWtOJ"
abstract: "Massively parallel GPU simulation environments have accelerated reinforcement learning (RL) research by enabling fast data collection for on-policy RL algorithms like Proximal Policy Optimization (PPO). To maximize throughput, it is common to use short rollouts per policy update, increasing the update-to-data (UTD) ratio. However, we find that, in this setting, standard synchronous resets introduce harmful nonstationarity, skewing the learning signal and destabilizing training. We introduce staggered resets, a simple yet effective technique where environments are initialized and reset at varied points within the task horizon. This yields training batches with more uniform state visitation distributions, reducing the nonstationarity induced by synchronized rollouts. We characterize dimensions along which RL environments can benefit significantly from staggered resets through toy environments. We then apply this technique to challenging high-dimensional robotics environments, achieving significantly higher sample efficiency, faster wall-clock convergence, and stronger final performance. Finally, this technique scales better with more parallel environments compared to naive synchronized rollouts, yielding more optimal utilization of computational resources."
draft: false
graphLabel: "Staggered Resets"
graphDescription: "Bharthulwar et al. (2025). Starts parallel environments at different points of the episode, which removes a harmful nonstationarity in on-policy training."
graphEdges:
  - target: ppo
    label: improves
  - target: scaling-rl
    label: addresses
---
