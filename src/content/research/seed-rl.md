---
title: "SEED RL: Scalable and Efficient Deep-RL with Accelerated Central Inference"
authors: ["Lasse Espeholt", "Raphaël Marinier", "Piotr Stanczyk", "Ke Wang", "Marcin Michalski"]
year: 2020
venue: "ICLR 2020"
arxiv: "https://arxiv.org/abs/1910.06591"
abstract: "We present a modern scalable reinforcement learning agent called SEED (Scalable, Efficient Deep-RL). By effectively utilizing modern accelerators, we show that it is not only possible to train on millions of frames per second but also to lower the cost of experiments compared to current methods. We achieve this with a simple architecture that features centralized inference and an optimized communication layer. SEED adopts two state of the art distributed algorithms, IMPALA/V-trace (policy gradients) and R2D2 (Q-learning), and is evaluated on Atari-57, DeepMind Lab and Google Research Football. We improve the state of the art on Football and are able to reach state of the art on Atari-57 three times faster in wall-time. For the scenarios we consider, a 40% to 80% cost reduction for running experiments is achieved. The implementation along with experiments is open-sourced so results can be reproduced and novel ideas tried out."
draft: false
graphLabel: "SEED RL"
graphDescription: "Espeholt et al. (2020). Moves policy inference from actors to a central accelerator. Trains on millions of frames per second and cuts experiment cost by 40% to 80%."
graphEdges:
  - target: impala
    label: improves
  - target: r2d2
    label: scales
  - target: scaling-rl
    label: enables
  - target: atari
    label: evaluated on
---
