---
title: "φTD: Distributional Reinforcement Learning using Characteristic Functions"
authors: ["Thomas Mousseau", "Tyler Kastner", "Davide Baldelli", "Amir-massoud Farahmand"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=BJHnl3nENy"
abstract: "Distributional Reinforcement Learning methods aim to learn the entire distribution of returns, yet current algorithmic approaches are limited to a narrow class of distributions. We propose φTD, a method to overcome this limitation by computing the loss in the frequency domain. We demonstrate that this further unifies quantile and categorical approaches to distributional RL, and enables the learning of distributions that were previously impossible to capture, such as mixtures of continuous distributions. We empirically study φTD across synthetic benchmarks and large-scale deep RL environments and demonstrate that the flexibility obtained from wider parametric families can lead to improved performance."
draft: false
graphLabel: "φTD"
graphDescription: "Mousseau et al. (2026). Learns return distributions in the frequency domain through characteristic functions. This unifies quantile and categorical approaches and allows distributions earlier methods could not represent, such as mixtures of continuous ones."
graphEdges:
  - target: c51
    label: extends
  - target: qr-dqn
    label: extends
  - target: distributional-rl
    label: instance of
---
