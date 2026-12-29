---
title: "Hadamax Encoding: Elevating Performance in Model-Free Atari"
authors: ["Jacob Eeuwe Kooi", "Zhao Yang", "Vincent Francois-Lavet"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=iRQM8Ehgl9"
abstract: "Neural network architectures have a large impact in machine learning. However, in the specific case of reinforcement learning, network architectures have remained notably simple, as changes often lead to small gains in performance. This work introduces a novel encoder architecture for pixel-based model-free reinforcement learning. The Hadamax (Hadamard max-pooling) encoder achieves state-of-the-art performance by max-pooling Hadamard products between GELU-activated parallel hidden layers. Based on the recent PQN algorithm, the Hadamax encoder achieves state-of-the-art model-free performance in the Atari-57 benchmark. Specifically, without applying any algorithmic hyperparameter modifications, Hadamax-PQN achieves an 80% performance gain over vanilla PQN and significantly surpasses Rainbow-DQN. For reproducibility, the full code is available on GitHub."
draft: false
graphLabel: "Hadamax"
graphDescription: "Kooi et al. (2025). An image encoder that max-pools Hadamard products of parallel layers, giving PQN an 80% performance gain on Atari-57."
graphEdges:
  - target: atari
    label: evaluated on
  - target: value-based
    label: related to
  - target: scaling-rl
    label: related to
---
