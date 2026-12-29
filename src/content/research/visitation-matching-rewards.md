---
title: "Learning Process Rewards via Visitation Matching for Efficient RL"
authors: ["Raymond Tsao", "Andrew Wagenmaker", "Sergey Levine"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=hKhu9x83el"
abstract: "In many modern applications of reinforcement learning (RL), the natural reward for a task of interest is inherently sparse: a reward of 0 is given everywhere except when the task is completed, when a reward of 1 is given. Training a policy to maximize such a sparse reward requires solving a challenging credit assignment problem, leading to slow or ineffective RL improvement. We propose a simple approach to transform a sparse outcome reward into a dense process reward. Our approach relies on training a discriminator to distinguish between previous successful and unsuccessful trajectories, and using this discriminator to incentivize the RL-learned policy to match the state-action visitations of successful trajectories, while avoiding those of unsuccessful trajectories. By incentivizing the policy to match the visitations over all states, not just those that correspond to task success, this reward provides dense feedback on whether progress is being made towards task completion, and, we show, provably achieves this without changing the optimal policy. Focusing on finetuning of robotic control policies, we demonstrate that our approach leads to significantly faster RL finetuning performance on both simulated and real-world manipulation tasks, as compared to simply maximizing the sparse outcome reward."
draft: false
graphLabel: "Visitation-Matching Rewards"
graphDescription: "Tsao et al. (2026). Turns a sparse success signal into a dense process reward: a discriminator between successful and failed trajectories rewards visiting states typical of success, provably without changing the optimal policy. Speeds up RL finetuning of robot policies."
graphEdges:
  - target: sparse-reward
    label: addresses
  - target: credit-assignment
    label: addresses
  - target: gail
    label: related to
  - target: reward-shaping
    label: related to
---
