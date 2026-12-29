---
title: "Scaling Off-Policy Reinforcement Learning with Batch and Weight Normalization"
authors: ["Daniel Palenicek", "Florian Vogt", "Joe Watson", "Jan Peters"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=F9jumRh9iu"
abstract: "Reinforcement learning has achieved significant milestones, but sample efficiency remains a bottleneck for real-world applications. Recently, CrossQ has demonstrated state-of-the-art sample efficiency with a low update-to-data (UTD) ratio of 1. In this work, we explore CrossQ's scaling behavior with higher UTD ratios. We identify challenges in the training dynamics, which are emphasized by higher UTD ratios. To address these, we integrate weight normalization into the CrossQ framework, a solution that stabilizes training, has been shown to prevent potential loss of plasticity, and keeps the effective learning rate constant. Our proposed approach reliably scales with increasing UTD ratios, achieving competitive performance across 25 challenging continuous control tasks on the DeepMind Control Suite and Myosuite benchmarks, notably the complex dog and humanoid environments. This work eliminates the need for drastic interventions, such as network resets, and offers a simple yet robust pathway for improving sample efficiency and scalability in model-free reinforcement learning."
draft: false
graphLabel: "CrossQ + WN"
graphDescription: "Palenicek et al. (2025). Adds weight normalization to CrossQ so it scales reliably with higher update-to-data ratios, without network resets."
graphEdges:
  - target: crossq
    label: extends
  - target: replay-ratio
    label: addresses
  - target: plasticity
    label: addresses
  - target: dm-control
    label: evaluated on
---
