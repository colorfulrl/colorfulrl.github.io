---
title: "The Impact of On-Policy Parallelized Data Collection on Deep Reinforcement Learning Networks"
authors: ["Walter Mayor", "Johan Obando-Ceron", "Aaron Courville", "Pablo Samuel Castro"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=cnqyzuZhSo"
abstract: "The use of parallel actors for data collection has been an effective technique used in reinforcement learning (RL) algorithms. The manner in which data is collected in these algorithms, controlled via the number of parallel environments and the rollout length, induces a form of bias-variance trade-off; the number of training passes over the collected data, on the other hand, must strike a balance between sample efficiency and overfitting. We conduct an empirical analysis of these trade-offs on PPO, one of the most popular RL algorithms that uses parallel actors, and establish connections to network plasticity and, more generally, optimization stability. We examine its impact on network architectures, as well as the hyper-parameter sensitivity when scaling data. Our analyses indicate that larger dataset sizes can increase final performance across a variety of settings, and that scaling parallel environments is more effective than increasing rollout lengths. These findings highlight the critical role of data collection strategies in improving agent performance."
draft: false
graphLabel: "Parallel Data in PPO"
graphDescription: "Mayor et al. (2025). Finds that adding parallel environments helps PPO more than longer rollouts, and links this to plasticity and stability."
graphEdges:
  - target: ppo
    label: analyzes
  - target: plasticity
    label: related to
  - target: scaling-rl
    label: related to
---
