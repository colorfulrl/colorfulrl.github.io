---
title: "In value-based deep reinforcement learning, a pruned network is a good network"
authors: ["Johan Obando-Ceron", "Aaron Courville", "Pablo Samuel Castro"]
year: 2024
venue: "ICML 2024"
arxiv: "https://arxiv.org/abs/2402.12479"
abstract: "Recent work has shown that deep reinforcement learning agents have difficulty in effectively using their network parameters. We leverage prior insights into the advantages of sparse training techniques and demonstrate that gradual magnitude pruning enables value-based agents to maximize parameter effectiveness. This results in networks that yield dramatic performance improvements over traditional networks, using only a small fraction of the full network parameters."
draft: false
graphLabel: "Pruned Networks in RL"
graphDescription: "Obando-Ceron et al. (2024). Gradual magnitude pruning lets value-based agents use their parameters better, giving large gains with only a small fraction of the weights."
graphEdges:
  - target: scaling-rl
    label: addresses
  - target: value-based
    label: improves
  - target: plasticity
    label: related to
  - target: atari
    label: evaluated on
---
