---
title: "In-Context Reinforcement Learning From Suboptimal Historical Data"
authors: ["Juncheng Dong", "Moyang Guo", "Ethan Fang", "Zhuoran Yang", "Vahid Tarokh"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=eerZAppd4T"
abstract: "Transformer models have achieved remarkable empirical successes, largely due to their in-context learning capabilities. Inspired by this, we explore training an autoregressive transformer for in-context reinforcement learning (ICRL). In this setting, we initially train a transformer on an offline dataset consisting of trajectories collected from various RL tasks, and then fix and use this transformer to create an action policy for new RL tasks. Notably, we consider the setting where the offline dataset contains trajectories sampled from suboptimal behavioral policies. In this case, standard autoregressive training corresponds to imitation learning and results in suboptimal performance. To address this, we propose the Decision Importance Transformer (DIT) framework, which emulates the actor-critic algorithm in an in-context manner. In particular, we first train a transformer-based value function that estimates the advantage functions of the behavior policies that collected the suboptimal trajectories. Then we train a transformer-based policy via a weighted maximum likelihood estimation loss, where the weights are constructed based on the trained value function to steer the suboptimal policies to the optimal ones. We conduct extensive experiments to test the performance of DIT on both bandit and Markov Decision Process problems. Our results show that DIT achieves superior performance, particularly when the offline dataset contains suboptimal historical data."
draft: false
graphLabel: "DIT"
graphDescription: "Dong et al. (2025). Emulates actor-critic in-context, weighting actions by an in-context advantage so it can learn from suboptimal data."
graphEdges:
  - target: in-context-rl
    label: addresses
  - target: transformer
    label: uses
  - target: dpt
    label: extends
---
