---
title: "Continuous Soft Actor-Critic: An Off-Policy Learning Method Robust to Time Discretization"
authors: ["Huimin Han", "Shaolin Ji"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=Ey0mro4vJ6"
abstract: "Many Deep Reinforcement Learning (DRL) algorithms are sensitive to time discretization, which reduces their performance in real-world scenarios. We propose Continuous Soft Actor-Critic, an off-policy actor-critic DRL algorithm in continuous time and space. It is robust to environment time discretization. We also extend the framework to multi-agent scenarios. This Multi-Agent Reinforcement Learning (MARL) algorithm is suitable for both competitive and cooperative settings. Policy evaluation employs stochastic control theory, with loss functions derived from martingale orthogonality conditions. We establish scaling principles for hyperparameters of the algorithm as the environment time discretization δ t changes (δt → 0). We provide theoretical proofs for the relevant theorems. To validate the algorithm's effectiveness, we conduct comparative experiments between the proposed algorithm and other mainstream methods across multiple tasks in Virtual Multi-Agent System (VMAS). Experimental results demonstrate that the proposed algorithm achieves robust performance across various environments with different time discretization parameter settings, outperforming other methods."
draft: false
graphLabel: "Continuous SAC"
graphDescription: "Han & Ji (2025). A soft actor-critic built on stochastic control theory whose learning stays robust as the environment time step changes."
graphEdges:
  - target: sac
    label: extends
  - target: multi-agent-rl
    label: related to
---
