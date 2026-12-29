---
title: "Iterated Q-Network: Beyond One-Step Bellman Updates in Deep Reinforcement Learning"
authors: ["Théo Vincent", "Daniel Palenicek", "Boris Belousov", "Jan Peters", "Carlo D Eramo", "Théo Vincent"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=Lt2H8Bd8jF"
abstract: "The vast majority of Reinforcement Learning methods is largely impacted by the computation effort and data requirements needed to obtain effective estimates of action-value functions, which in turn determine the quality of the overall performance and the sample-efficiency of the learning procedure. Typically, action-value functions are estimated through an iterative scheme that alternates the application of an empirical approximation of the Bellman operator and a subsequent projection step onto a considered function space. It has been observed that this scheme can be potentially generalized to carry out multiple iterations of the Bellman operator at once, benefiting the underlying learning algorithm. However, until now, it has been challenging to effectively implement this idea, especially in high-dimensional problems. In this paper, we introduce iterated Q-Network (i-QN), a novel principled approach that enables multiple consecutive Bellman updates by learning a tailored sequence of action-value functions where each serves as the target for the next. We show that i-QN is theoretically grounded and that it can be seamlessly used in value-based and actor-critic methods. We empirically demonstrate the advantages of i-QN in Atari 2600 games and MuJoCo continuous control problems."
draft: false
graphLabel: "i-QN"
graphDescription: "Vincent et al. (2026). Performs several consecutive Bellman updates at once by learning a chain of Q-functions where each is the target for the next. Works in value-based and actor-critic methods on Atari and MuJoCo."
graphEdges:
  - target: dqn
    label: extends
  - target: bootstrapping
    label: improves
  - target: atari
    label: evaluated on
  - target: mujoco
    label: evaluated on
---
