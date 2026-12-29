---
title: "Stackelberg Coupling of Online Representation Learning and Reinforcement Learning"
authors: ["Fernando Martinez", "Tao Li", "Yingdong Lu", "Juntao Chen"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=cFzPNWC9Qb"
abstract: "Deep Q-learning jointly learns representations and values within monolithic networks, promising beneficial co-adaptation between features and value estimates. Although this architecture has attained substantial success, the coupling between representation and value learning creates instability as representations must constantly adapt to non-stationary value targets, while value estimates depend on these shifting representations. This is compounded by high variance in bootstrapped targets, which causes bias in value estimation in off-policy methods. We introduce Stackelberg Coupled Representation and Reinforcement Learning (SCORER), a framework for value-based RL that views representation and Q-learning as two strategic agents in a hierarchical game. SCORER models the Q-function as the leader, which commits to its strategy by updating less frequently, while the perception network (encoder) acts as the follower, adapting more frequently to learn representations that minimize Bellman error variance given the leader's committed strategy. Through this division of labor, the Q-function minimizes MSBE while perception minimizes its variance, thereby reducing bias accordingly, with asymmetric updates allowing stable co-adaptation, unlike simultaneous parameter updates in monolithic solutions. Our proposed SCORER framework leads to a bi-level optimization problem whose solution is approximated by a two-timescale algorithm that creates an asymmetric learning dynamic between the two players. Extensive experiments on DQN and its variants demonstrate that gains stem from algorithmic insight rather than model complexity."
draft: false
graphLabel: "SCORER"
graphDescription: "Martinez et al. (2026). Casts representation learning and Q-learning as a leader-follower game: the Q-function commits by updating slowly, and the encoder adapts faster to reduce the variance of the Bellman error."
graphEdges:
  - target: value-based
    label: improves
  - target: dqn
    label: related to
  - target: auxiliary-tasks
    label: related to
---
