---
title: "Implementation Matters in Deep Policy Gradients: A Case Study on PPO and TRPO"
authors: ["Logan Engstrom", "Andrew Ilyas", "Shibani Santurkar", "Dimitris Tsipras", "Firdaus Janoos", "Larry Rudolph", "Aleksander Madry"]
year: 2020
venue: "ICLR 2020"
arxiv: "https://arxiv.org/abs/2005.12729"
abstract: "We study the roots of algorithmic progress in deep policy gradient algorithms through a case study on two popular algorithms: Proximal Policy Optimization (PPO) and Trust Region Policy Optimization (TRPO). Specifically, we investigate the consequences of \"code-level optimizations:\" algorithm augmentations found only in implementations or described as auxiliary details to the core algorithm. Seemingly of secondary importance, such optimizations turn out to have a major impact on agent behavior. Our results show that they (a) are responsible for most of PPO's gain in cumulative reward over TRPO, and (b) fundamentally change how RL methods function. These insights show the difficulty and importance of attributing performance gains in deep reinforcement learning. Code for reproducing our results is available at https://github.com/MadryLab/implementation-matters ."
draft: false
graphLabel: "Implementation Matters"
graphDescription: "Engstrom et al. (2020). Shows that code-level optimizations explain most of PPO's gain over TRPO and change how the methods behave. A warning about attributing progress in deep RL."
graphEdges:
  - target: ppo
    label: analyzes
  - target: trpo
    label: analyzes
  - target: rigorous-evaluation
    label: based on
---
