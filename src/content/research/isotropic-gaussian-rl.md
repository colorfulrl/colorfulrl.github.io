---
title: "Stable Deep Reinforcement Learning via Isotropic Gaussian Representations"
authors: ["Ali Saheb Pasand", "Johan Obando-Ceron", "Aaron Courville", "Pouya Bashivan", "Pablo Samuel Castro"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=gc7Gg18ejz"
abstract: "Deep reinforcement learning systems often suffer from unstable training dynamics due to non-stationarity, where learning objectives and data distributions evolve over time. We show that under non-stationary targets, isotropic Gaussian embeddings are provably advantageous. In particular, they induce stable tracking of time-varying targets for linear readouts, achieve maximal entropy under a fixed variance budget, and encourage a balanced use of all representational dimensions. Building on this insight, we propose the use of Sketched Isotropic Gaussian Regularization for shaping representations toward an isotropic Gaussian during training. We demonstrate empirically, over a variety of domains, that this simple and computationally inexpensive method improves performance under non-stationarity while reducing representation collapse, neuron dormancy, and training instability."
draft: false
graphLabel: "Isotropic Gaussian Reps"
graphDescription: "Saheb Pasand et al. (2026). Shows that isotropic Gaussian embeddings track changing targets stably. A cheap sketched regularizer pushes representations toward that shape, reducing collapse and dormant neurons during deep RL training."
graphEdges:
  - target: plasticity
    label: addresses
  - target: dormant-neuron
    label: related to
---
