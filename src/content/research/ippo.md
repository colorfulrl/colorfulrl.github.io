---
title: "Is Independent Learning All You Need in the StarCraft Multi-Agent Challenge?"
authors: ["Christian Schroeder de Witt", "Tarun Gupta", "Denys Makoviichuk", "Viktor Makoviychuk", "Philip H. S. Torr", "Mingfei Sun", "Shimon Whiteson"]
year: 2020
venue: "arXiv 2020"
arxiv: "https://arxiv.org/abs/2011.09533"
abstract: "Most recently developed approaches to cooperative multi-agent reinforcement learning in the centralized training with decentralized execution setting involve estimating a centralized, joint value function. In this paper, we demonstrate that, despite its various theoretical shortcomings, Independent PPO (IPPO), a form of independent learning in which each agent simply estimates its local value function, can perform just as well as or better than state-of-the-art joint learning approaches on popular multi-agent benchmark suite SMAC with little hyperparameter tuning. We also compare IPPO to several variants; the results suggest that IPPO's strong performance may be due to its robustness to some forms of environment non-stationarity."
draft: false
graphLabel: "IPPO"
graphDescription: "de Witt et al. (2020). Independent PPO, where every agent estimates only its local value function, matches or beats joint-learning methods on SMAC with little tuning. Questions how much centralized critics are really needed."
graphEdges:
  - target: multi-agent-rl
    label: based on
  - target: policy-gradient
    label: based on
  - target: ctde
    label: challenges
  - target: smac
    label: evaluated on
---
