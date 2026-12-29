---
title: "Gradual Transition from Bellman Optimality Operator to Bellman Operator in Online Reinforcement Learning"
authors: ["Motoki Omura", "Kazuki Ota", "Takayuki Osa", "Yusuke Mukuta", "Tatsuya Harada"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=aPhRysevbu"
abstract: "For continuous action spaces, actor-critic methods are widely used in online reinforcement learning (RL). However, unlike RL algorithms for discrete actions, which generally model the optimal value function using the Bellman optimality operator, RL algorithms for continuous actions typically model Q-values for the current policy using the Bellman operator. These algorithms for continuous actions rely exclusively on policy updates for improvement, which often results in low sample efficiency. This study examines the effectiveness of incorporating the Bellman optimality operator into actor-critic frameworks. Experiments in a simple environment show that modeling optimal values accelerates learning but leads to overestimation bias. To address this, we propose an annealing approach that gradually transitions from the Bellman optimality operator to the Bellman operator, thereby accelerating learning while mitigating bias. Our method, combined with TD3 and SAC, significantly outperforms existing approaches across various locomotion and manipulation tasks, demonstrating improved performance and robustness to hyperparameters related to optimality."
draft: false
graphLabel: "Bellman Annealing"
graphDescription: "Omura et al. (2025). Starts from the Bellman optimality operator and gradually moves to the Bellman operator, for fast learning with less overestimation."
graphEdges:
  - target: actor-critic
    label: extends
  - target: td3
    label: extends
  - target: sac
    label: extends
  - target: value-based
    label: related to
---
