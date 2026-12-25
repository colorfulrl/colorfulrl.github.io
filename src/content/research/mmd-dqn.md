---
title: "Distributional Reinforcement Learning via Moment Matching"
authors: ["Thanh Tang Nguyen", "Sunil Gupta", "Svetha Venkatesh"]
year: 2021
venue: "AAAI 2021"
arxiv: "https://arxiv.org/abs/2007.12354"
abstract: "We consider the problem of learning a set of probability distributions from the empirical Bellman dynamics in distributional reinforcement learning (RL), a class of state-of-the-art methods that estimate the distribution, as opposed to only the expectation, of the total return. We formulate a method that learns a finite set of statistics from each return distribution via neural networks, as in (Bellemare, Dabney, and Munos 2017; Dabney et al. 2018b). Existing distributional RL methods however constrain the learned statistics to predefined functional forms of the return distribution which is both restrictive in representation and difficult in maintaining the predefined statistics. Instead, we learn unrestricted statistics, i.e., deterministic (pseudo-)samples, of the return distribution by leveraging a technique from hypothesis testing known as maximum mean discrepancy (MMD), which leads to a simpler objective amenable to backpropagation. Our method can be interpreted as implicitly matching all orders of moments between a return distribution and its Bellman target. We establish sufficient conditions for the contraction of the distributional Bellman operator and provide finite-sample analysis for the deterministic samples in distribution approximation. Experiments on the suite of Atari games show that our method outperforms the standard distributional RL baselines and sets a new record in the Atari games for non-distributed agents."
draft: false
graphLabel: "MMDQN"
graphDescription: "Nguyen-Tang et al. (2021). Learns unrestricted samples of the return distribution by matching moments through maximum mean discrepancy, rather than predefined statistics. Sets an Atari record for non-distributed agents."
graphEdges:
  - target: distributional-rl
    label: based on
  - target: qr-dqn
    label: improves
  - target: atari
    label: evaluated on
---
