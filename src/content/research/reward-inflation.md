---
title: "Reward Inflation: A Healthy Stimulus for Reinforcement Learning"
authors: ["Ganghun Lee", "Minji Kim", "Minsu Lee", "Byoung-Tak Zhang"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2610.02545"
abstract: "Reward serves as the primary learning signal in reinforcement learning (RL). However, while reward magnitudes are typically held fixed throughout training, their temporal modulation remains underexplored. In this paper, we propose reward inflation, a gradual scaling of rewards over the course of training, and show that it can act as a healthy stimulus for RL. Theoretically, reward inflation induces an implicit recency weighting that upweights recent transitions during policy updates, enabling faster adaptation. We further show that reward inflation suppresses the emergence of dormant neurons by sustaining gradient signals as the policy saturates, suggesting a possible contribution to plasticity preservation. Empirical results on ALE games and MuJoCo tasks corroborate these findings, showing that an appropriate level of reward inflation benefits a broad range of tasks. Finally, we introduce Fed, an adaptive variant that adjusts the inflation level on the fly, and find that it often improves upon fixed inflation. Source code is available at https://github.com/northadventure/RewardInflation."
draft: false
graphLabel: "Reward Inflation"
graphDescription: "Lee et al. (2026). Gradually scales rewards up during training. This implicitly favors recent transitions and keeps gradients alive when the policy saturates, which reduces dormant neurons. An adaptive variant, Fed, adjusts the inflation level automatically."
graphEdges:
  - target: plasticity
    label: addresses
  - target: reward-shaping
    label: related to
  - target: atari
    label: evaluated on
  - target: mujoco
    label: evaluated on
---
