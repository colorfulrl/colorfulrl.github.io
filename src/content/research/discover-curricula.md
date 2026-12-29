---
title: "DISCOVER: Automated Curricula for Sparse-Reward Reinforcement Learning"
authors: ["Leander Diaz-Bone", "Marco Bagatella", "Jonas Hübotter", "Andreas Krause"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=guZBnsKPsw"
abstract: "Sparse-reward reinforcement learning (RL) can model a wide range of highly complex tasks. Solving sparse-reward tasks is RL's core premise — requiring efficient exploration coupled with long-horizon credit assignment — and overcoming these challenges is key for building self-improving agents with superhuman ability. We argue that solving complex and high-dimensional tasks requires solving simpler tasks that are relevant to the target task. In contrast, most prior work designs strategies for selecting exploratory tasks with the objective of solving any task, making exploration of challenging high-dimensional, long-horizon tasks intractable. We find that the sense of direction, necessary for effective exploration, can be extracted from existing reinforcement learning algorithms, without needing any prior information. Based on this finding, we propose a method for directed sparse-reward goal-conditioned very long-horizon RL (DISCOVER), which selects exploratory goals in the direction of the target task. We connect DISCOVER to principled exploration in bandits, formally bounding the time until the target task becomes achievable in terms of the agent's initial distance to the target, but independent of the volume of the space of all tasks. Empirically, we perform a thorough evaluation in high-dimensional simulated environments. We find that the directed goal selection of DISCOVER solves exploration problems that are beyond the reach of prior state-of-the-art exploration methods in RL."
draft: false
graphLabel: "DISCOVER"
graphDescription: "Diaz-Bone et al. (2025). Picks exploratory goals in the direction of the target task, using signals from the RL algorithm itself to solve very long-horizon problems."
graphEdges:
  - target: automatic-curriculum
    label: uses
  - target: sparse-reward
    label: addresses
  - target: goal-conditioned-rl
    label: addresses
  - target: exploration
    label: addresses
---
