---
title: "Action-Dependent Optimality-Preserving Reward Shaping"
authors: ["Grant Forbes", "Jianxun Wang", "Leonardo Villalobos-Arias", "Arnav Jhala", "David Roberts"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=tDomx6S4F5"
abstract: "Recent RL research has utilized reward shaping--particularly complex shaping rewards such as intrinsic motivation (IM)--to encourage agent exploration in sparse-reward environments. While often effective, \"reward hacking\" can lead to the shaping reward being optimized at the expense of the extrinsic reward, resulting in a suboptimal policy. Potential-Based Reward Shaping (PBRS) techniques such as Generalized Reward Matching (GRM) and Policy-Invariant Explicit Shaping (PIES) have mitigated this. These methods allow for implementing IM without altering optimal policies. In this work we show that they are effectively unsuitable for complex, exploration-heavy environments with long-duration episodes. To remedy this, we introduce Action-Dependent Optimality Preserving Shaping (ADOPS), a method of converting intrinsic rewards to an optimality-preserving form that allows agents to utilize IM more effectively in the extremely sparse environment of Montezuma's Revenge. We also prove ADOPS accommodates reward shaping functions that cannot be written in a potential-based form: while PBRS-based methods require the cumulative discounted intrinsic return be independent of actions, ADOPS allows for intrinsic cumulative returns to be dependent on agents' actions while still preserving the optimal policy set. We show how action-dependence enables ADOPS's to preserve optimality while learning in complex, sparse-reward environments where other methods struggle."
draft: false
graphLabel: "ADOPS"
graphDescription: "Forbes et al. (2025). Converts intrinsic rewards into a form that keeps the optimal policy, even when they cannot be written as a potential."
graphEdges:
  - target: reward-shaping
    label: extends
  - target: intrinsic-motivation
    label: related to
  - target: rnd
    label: related to
  - target: atari
    label: evaluated on
---
