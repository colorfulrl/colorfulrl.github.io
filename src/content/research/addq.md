---
title: "ADDQ: Adaptive distributional double Q-learning"
authors: ["Leif Döring", "Benedikt Wille", "Maximilian Birr", "Mihail Bîrsan", "Martin Slowik"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=Bpyh6H9Xr1"
abstract: "Bias problems in the estimation of Q-values are a well-known obstacle that slows down convergence of Q-learning and actor-critic methods. One of the reasons of the success of modern RL algorithms is partially a direct or indirect overestimation reduction mechanism. We introduce an easy to implement method built on top of distributional reinforcement learning (DRL) algorithms to deal with the overestimation in a locally adaptive way. Our framework ADDQ is simple to implement, existing DRL implementations can be improved with a few lines of code. We provide theoretical backup and experimental results in tabular, Atari, and MuJoCo environments, comparisons with state-of-the-art methods, and a proof of convergence in the tabular case."
draft: false
graphLabel: "ADDQ"
graphDescription: "Döring et al. (2025). Uses return distributions to decide locally how strongly to correct overestimation in Q-learning."
graphEdges:
  - target: double-dqn
    label: extends
  - target: distributional-rl
    label: uses
  - target: atari
    label: evaluated on
  - target: mujoco
    label: evaluated on
---
