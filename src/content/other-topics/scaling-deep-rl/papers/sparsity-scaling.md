---
title: "Network Sparsity Unlocks the Scaling Potential of Deep Reinforcement Learning"
authors: ["Guozheng Ma", "Lu Li", "Zilin Wang", "Li Shen", "Pierre-Luc Bacon", "Dacheng Tao"]
year: 2025
venue: "ICML 2025"
arxiv: "https://arxiv.org/abs/2506.17204"
abstract: "Effectively scaling up deep reinforcement learning models has proven notoriously difficult due to network pathologies during training, motivating various targeted interventions such as periodic reset and architectural advances such as layer normalization. Instead of pursuing more complex modifications, we show that introducing static network sparsity alone can unlock further scaling potential beyond their dense counterparts with state-of-the-art architectures. This is achieved through simple one-shot random pruning, where a predetermined percentage of network weights are randomly removed once before training. Our analysis reveals that, in contrast to naively scaling up dense DRL networks, such sparse networks achieve both higher parameter efficiency for network expressivity and stronger resistance to optimization challenges like plasticity loss and gradient interference. We further extend our evaluation to visual and streaming RL scenarios, demonstrating the consistent benefits of network sparsity."
graphLabel: "Sparsity Scaling"
graphDescription: "Ma et al. (2025). Simple one-shot random pruning before training lets networks scale further than dense ones."
draft: false
---
