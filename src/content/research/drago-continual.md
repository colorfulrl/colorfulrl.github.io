---
title: "Knowledge Retention in Continual Model-Based Reinforcement Learning"
authors: ["Haotian Fu", "Yixiang Sun", "Michael L. Littman", "George Konidaris"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=DiqeZY27XK"
abstract: "We propose DRAGO, a novel approach for continual model-based reinforcement learning aimed at improving the incremental development of world models across a sequence of tasks that differ in their reward functions but not the state space or dynamics. DRAGO comprises two key components: Synthetic Experience Rehearsal, which leverages generative models to create synthetic experiences from past tasks, allowing the agent to reinforce previously learned dynamics without storing data, and Regaining Memories Through Exploration, which introduces an intrinsic reward mechanism to guide the agent toward revisiting relevant states from prior tasks. Together, these components enable the agent to maintain a comprehensive and continually developing world model, facilitating more effective learning and adaptation across diverse environments. Empirical evaluations demonstrate that DRAGO is able to preserve knowledge across tasks, achieving superior performance in various continual learning scenarios."
draft: false
graphLabel: "DRAGO"
graphDescription: "Fu et al. (2025). Keeps old dynamics in a continual world model with synthetic rehearsal and an intrinsic reward for revisiting earlier states."
graphEdges:
  - target: continual-rl
    label: addresses
  - target: model-based-rl
    label: instance of
  - target: intrinsic-motivation
    label: uses
---
