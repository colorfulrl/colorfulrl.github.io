---
title: "Foundation Policies with Hilbert Representations"
authors: ["Seohong Park", "Tobias Kreiman", "Sergey Levine"]
year: 2024
venue: "ICML 2024"
arxiv: "https://arxiv.org/abs/2402.15567"
abstract: "Unsupervised and self-supervised objectives, such as next token prediction, have enabled pre-training generalist models from large amounts of unlabeled data. In reinforcement learning (RL), however, finding a truly general and scalable unsupervised pre-training objective for generalist policies from offline data remains a major open question. While a number of methods have been proposed to enable generic self-supervised RL, based on principles such as goal-conditioned RL, behavioral cloning, and unsupervised skill learning, such methods remain limited in terms of either the diversity of the discovered behaviors, the need for high-quality demonstration data, or the lack of a clear adaptation mechanism for downstream tasks. In this work, we propose a novel unsupervised framework to pre-train generalist policies that capture diverse, optimal, long-horizon behaviors from unlabeled offline data such that they can be quickly adapted to any arbitrary new tasks in a zero-shot manner. Our key insight is to learn a structured representation that preserves the temporal structure of the underlying environment, and then to span this learned latent space with directional movements, which enables various zero-shot policy \"prompting\" schemes for downstream tasks. Through our experiments on simulated robotic locomotion and manipulation benchmarks, we show that our unsupervised policies can solve goal-conditioned and general RL tasks in a zero-shot fashion, even often outperforming prior methods designed specifically for each setting. Our code and videos are available at https://seohong.me/projects/hilp/."
draft: false
graphLabel: "HILP"
graphDescription: "Park et al. (2024). Learns a Hilbert space that preserves temporal distances between states, then trains latent-conditioned policies to span it with offline data. One policy solves goal-conditioned and general RL tasks zero-shot."
graphEdges:
  - target: zero-shot-rl
    label: based on
  - target: goal-conditioned-rl
    label: addresses
  - target: offline-rl
    label: based on
  - target: skill-discovery
    label: related to
---
