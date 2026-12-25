---
title: "Meta-Reinforcement Learning of Structured Exploration Strategies"
authors: ["Abhishek Gupta", "Russell Mendonca", "YuXuan Liu", "Pieter Abbeel", "Sergey Levine"]
year: 2018
venue: "NeurIPS 2018"
arxiv: "https://arxiv.org/abs/1802.07245"
abstract: "Exploration is a fundamental challenge in reinforcement learning (RL). Many of the current exploration methods for deep RL use task-agnostic objectives, such as information gain or bonuses based on state visitation. However, many practical applications of RL involve learning more than a single task, and prior tasks can be used to inform how exploration should be performed in new tasks. In this work, we explore how prior tasks can inform an agent about how to explore effectively in new situations. We introduce a novel gradient-based fast adaptation algorithm -- model agnostic exploration with structured noise (MAESN) -- to learn exploration strategies from prior experience. The prior experience is used both to initialize a policy and to acquire a latent exploration space that can inject structured stochasticity into a policy, producing exploration strategies that are informed by prior knowledge and are more effective than random action-space noise. We show that MAESN is more effective at learning exploration strategies when compared to prior meta-RL methods, RL without learned exploration strategies, and task-agnostic exploration methods. We evaluate our method on a variety of simulated tasks: locomotion with a wheeled robot, locomotion with a quadrupedal walker, and object manipulation."
draft: false
graphLabel: "MAESN"
graphDescription: "Gupta et al. (2018). Meta-learns both a policy initialization and a latent exploration space that injects structured, temporally coherent noise. Exploration informed by prior tasks beats random action-space noise."
graphEdges:
  - target: meta-exploration
    label: based on
  - target: meta-rl
    label: based on
  - target: maml
    label: extends
  - target: exploration
    label: addresses
---
