---
title: "World Models as Reference Trajectories for Rapid Motor Adaptation"
authors: ["Carlos Stein Brito", "Daniel McNamee"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=xj0DXLQZCS"
abstract: "Learned control policies often fail when deployed in real-world environments with changing dynamics. When system dynamics shift unexpectedly, performance degrades until models are retrained on new data. We introduce Reflexive World Models (RWM), a dual control framework that uses world model predictions as implicit reference trajectories for rapid adaptation. Our method separates the control problem into long-term reward maximization through reinforcement learning and robust motor execution through reward-free rapid control in latent space. This dual architecture achieves significantly faster adaptation with low online computational cost compared to model-based RL baselines, while maintaining near-optimal performance. The approach combines the benefits of flexible policy learning through reinforcement learning with rapid error correction capabilities, providing a theoretically grounded method for maintaining performance in high-dimensional continuous control tasks under varying dynamics."
draft: false
graphLabel: "Reflexive World Models"
graphDescription: "Brito & McNamee (2025). Uses world model predictions as reference trajectories, so a fast reward-free controller can adapt while RL handles long-term reward."
graphEdges:
  - target: world-models-concept
    label: uses
  - target: latent-dynamics
    label: uses
  - target: model-based-rl
    label: related to
---
