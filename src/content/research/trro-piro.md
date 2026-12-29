---
title: "Trust Region Reward Optimization and Proximal Inverse Reward Optimization Algorithm"
authors: ["Yang Chen", "Menglin Zou", "Jiaqi Zhang", "Yitan Zhang", "Junyi Yang", "Gaël Gendron", "Libo Zhang", "Jiamou Liu", "Michael Witbrock"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=40M1uJl2GX"
abstract: "Inverse Reinforcement Learning (IRL) learns a reward function to explain expert demonstrations. Modern IRL methods often use the adversarial (minimax) formulation that alternates between reward and policy optimization, which often lead to unstable training. Recent non-adversarial IRL approaches improve stability by jointly learning reward and policy via energy-based formulations but lack formal guarantees. This work bridges this gap. We first present a unified view showing canonical non-adversarial methods explicitly or implicitly maximize the likelihood of expert behavior, which is equivalent to minimizing the expected return gap. This insight leads to our main contribution: Trust Region Reward Optimization (TRRO), a framework that guarantees monotonic improvement in this likelihood via a Minorization-Maximization process. We instantiate TRRO into Proximal Inverse Reward Optimization (PIRO), a practical and stable IRL algorithm. Theoretically, TRRO provides the IRL counterpart to the stability guarantees of Trust Region Policy Optimization (TRPO) in forward RL. Empirically, PIRO matches or surpasses state-of-the-art baselines in reward recovery, policy imitation with high sample efficiency on MuJoCo and Gym-Robotics benchmarks and a real-world animal behavior modeling task."
draft: false
graphLabel: "TRRO / PIRO"
graphDescription: "Chen et al. (2025). Brings trust-region style monotonic improvement to non-adversarial inverse RL, and turns it into a practical, stable algorithm called PIRO."
graphEdges:
  - target: inverse-rl
    label: instance of
  - target: trust-region
    label: uses
  - target: maxent-irl
    label: related to
---
