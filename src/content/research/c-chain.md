---
title: "Mitigating Plasticity Loss in Continual Reinforcement Learning by Reducing Churn"
authors: ["Hongyao Tang", "Johan Obando-Ceron", "Pablo Samuel Castro", "Aaron Courville", "Glen Berseth"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=EkoFXfSauv"
abstract: "Plasticity, or the ability of an agent to adapt to new tasks, environments, or distributions, is crucial for continual learning. In this paper, we study the loss of plasticity in deep continual RL from the lens of churn: network output variability induced by the data in each training batch. We demonstrate that (1) the loss of plasticity is accompanied by the exacerbation of churn due to the gradual rank decrease of the Neural Tangent Kernel (NTK) matrix; (2) reducing churn helps prevent rank collapse and adjusts the step size of regular RL gradients adaptively. Moreover, we introduce Continual Churn Approximated Reduction (C-CHAIN) and demonstrate it improves learning performance and outperforms baselines in a diverse range of continual learning environments on OpenAI Gym Control, ProcGen, DeepMind Control Suite, and MinAtar benchmarks."
draft: false
graphLabel: "C-CHAIN"
graphDescription: "Tang et al. (2025). Links plasticity loss to churn, the change in network outputs caused by each batch, and reduces it in continual RL."
graphEdges:
  - target: plasticity
    label: addresses
  - target: continual-rl
    label: addresses
  - target: procgen
    label: evaluated on
  - target: dm-control
    label: evaluated on
---
