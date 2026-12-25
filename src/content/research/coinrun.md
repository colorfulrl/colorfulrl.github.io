---
title: "Quantifying Generalization in Reinforcement Learning"
authors: ["Karl Cobbe", "Oleg Klimov", "Chris Hesse", "Taehoon Kim", "John Schulman"]
year: 2018
venue: "ICML 2019"
arxiv: "https://arxiv.org/abs/1812.02341"
abstract: "In this paper, we investigate the problem of overfitting in deep reinforcement learning. Among the most common benchmarks in RL, it is customary to use the same environments for both training and testing. This practice offers relatively little insight into an agent's ability to generalize. We address this issue by using procedurally generated environments to construct distinct training and test sets. Most notably, we introduce a new environment called CoinRun, designed as a benchmark for generalization in RL. Using CoinRun, we find that agents overfit to surprisingly large training sets. We then show that deeper convolutional architectures improve generalization, as do methods traditionally found in supervised learning, including L2 regularization, dropout, data augmentation and batch normalization."
draft: false
graphLabel: "CoinRun"
graphDescription: "Cobbe et al. (2019). Uses procedurally generated levels to separate training from test sets and shows agents overfit even to surprisingly large training sets. Deeper networks, dropout, L2, augmentation and batch norm all help."
graphEdges:
  - target: generalization-rl
    label: examines
  - target: rigorous-evaluation
    label: motivates
  - target: data-augmentation
    label: examines
  - target: ppo
    label: uses
  - target: procgen-benchmark
    label: precursor to
---
