---
title: "ARROW: Augmented Replay for RObust World models"
authors: ["Abdulaziz Alyahya", "Abdallah Al Siyabi", "Markus R. Ernst", "Luke Yang", "Levin Kuhlmann", "Gideon Kowadlo"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2603.11395"
abstract: "Continual reinforcement learning challenges agents to acquire new skills while retaining previously learned ones with the goal of improving performance in both past and future tasks. Most existing approaches rely on model-free methods with replay buffers to mitigate catastrophic forgetting; however, these solutions often face significant scalability challenges due to large memory demands. Drawing inspiration from neuroscience, where the brain replays experiences to a predictive World Model rather than directly to the policy, we presentARROW (Augmented Replay for RObust World models), a model-based continual RL algorithm that extends DreamerV3 with a memory-efficient, distribution-matching replay buffer. Unlike standard fixed-size FIFO buffers, ARROW maintains two complementary buffers: a short-term buffer for recent experiences and a long-term buffer that preserves task diversity through intelligent sampling. We evaluate ARROW on two challenging continual RL settings: Tasks without shared structure (Atari), and tasks with shared structure, where knowledge transfer is possible (Procgen CoinRun variants). Compared to model-free and model-based baselines with replay buffers of the same-size, ARROW demonstrates substantially less forgetting on tasks without shared structure, while maintaining comparable forward transfer. Our findings highlight the potential of model-based RL and bio-inspired approaches for continual reinforcement learning, warranting further research. Code is available at https://github.com/Cerenaut/ARROW."
draft: false
graphLabel: "ARROW"
graphDescription: "Alyahya et al. (2026). Extends DreamerV3 to continual RL with two complementary replay buffers: a short-term one for recent experience and a long-term one that keeps task diversity, so that a world model forgets less under a small memory budget."
graphEdges:
  - target: dreamerv3
    label: extends
  - target: continual-rl
    label: instance of
  - target: atari
    label: evaluated on
  - target: procgen
    label: evaluated on
  - target: experience-replay
    label: uses
---
