---
title: "Streaming Deep Reinforcement Learning Finally Works"
authors: ["Mohamed Elsayed", "Elena Sorina Lupu", "Gautham Vasan", "A. Rupam Mahmood"]
year: 2024
venue: "arXiv 2024"
arxiv: "https://arxiv.org/abs/2410.14606"
abstract: "Learning from a stream of experience as it arrives, also known as streaming learning, is a core part of natural learning. However, reliable streaming learning has remained a persistent challenge in modern deep reinforcement learning (RL). Instead, most deep RL algorithms learn from old experience by storing past interactions in a buffer. We show that both classical streaming RL, such as Q-learning and actor-critic, when used with deep neural networks, and batch deep RL, such as PPO, SAC, and DQN, when adapted to the streaming setting, often fail to learn. Across 58 Atari games and 50 continuous-control tasks, we find that these methods, in aggregate, perform close to random policies despite extensive task-specific hyperparameter searches. We call this pattern stream barrier. Here, we introduce Stream-X, a shared recipe for streaming deep RL algorithms that combines signal normalization, representation stabilization, and controlled parameter updates. By applying Stream-X to several base streaming RL algorithms, we provide the first family of deep RL algorithms to overcome the stream barrier. Using one prescribed hyperparameter configuration per algorithm across tasks, Stream-X substantially improves aggregate performance, often on par with batch RL algorithms. Beyond these benchmarks, we demonstrate learning with Stream-X algorithms under nonstationarity and resource constraints. Stream-AC, one of the Stream-X algorithms, repeatedly recovers performance across alternating floor-friction regimes in simulation, outperforming the evaluated PPO and SAC baselines. It also learns a heading tracking task on a robot using proprioceptive and visual features from the on-board camera in a naturally changing laboratory environment. Stream-Q learns a Pong game from pixels directly on an ESP32-S3 microcontroller, a device with limited compute and memory."
draft: false
graphLabel: "Streaming Deep RL"
graphDescription: "Elsayed et al. (2024). Stream-x algorithms learn from each sample once, without replay buffer, batches or target networks, and overcome the stream barrier with careful initialization, normalization and step sizes."
graphEdges:
  - target: continual-rl
    label: related to
  - target: experience-replay
    label: removes
  - target: target-network
    label: removes
  - target: temporal-difference
    label: based on
---
