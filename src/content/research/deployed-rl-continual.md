---
title: "Position: Deployed Reinforcement Learning should be Continual"
authors: ["Parnian Behdin", "Kevin Roice", "Golnaz Mesbahi"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=Gi1SLn8fCR"
abstract: "Reinforcement Learning (RL) has received increasing attention and adoption in real-world use cases. Most of these systems follow a train-then-fix paradigm, where trained agents do not learn while interacting with the world, until performance degrades and retraining becomes necessary. In this position paper, we argue that deploying an agent that is incapable of optimality, but receives an evaluative reward signal, is inherently a continual RL problem. We identify four sources of non-stationarity after deployment that necessitate never-ending learning, and highlight why the best deployed agents never stop adapting. We analyze successful examples of continual RL in the real world, and present the community with the advantages and measures to move away from the current train-then-fix paradigm."
draft: false
graphLabel: "Deployed RL Is Continual"
graphDescription: "Behdin et al. (2026). A position paper: an agent in deployment that is not optimal but still receives reward is in a continual RL problem. Lists four sources of non-stationarity after deployment and argues against the train-then-fix habit."
graphEdges:
  - target: continual-rl
    label: related to
  - target: continual-rl-definition
    label: related to
---
