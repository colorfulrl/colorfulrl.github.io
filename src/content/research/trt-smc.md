---
title: "Trust-Region Twisted Policy Improvement"
authors: ["Joery de Vries", "Jinke He", "Yaniv Oren", "Matthijs T. J. Spaan"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=N0jZKugEuS"
abstract: "Monte-Carlo tree search (MCTS) has driven many recent breakthroughs in deep reinforcement learning (RL).However, scaling MCTS to parallel compute has proven challenging in practice which has motivated alternative planners like sequential Monte-Carlo (SMC). Many of these SMC methods adopt particle filters for smoothing through a reformulation of RL as a policy inference problem.Yet, persisting design choices of these particle filters often conflict with the aim of online planning in RL, which is to obtain a policy improvement at the start of planning.Drawing inspiration from MCTS, we tailor SMC planners specifically to RL by improving data generation within the planner through constrained action sampling and explicit terminal state handling, as well as improving policy and value target estimation.This leads to our Trust-Region Twisted SMC (TRT-SMC), which shows improved runtime and sample-efficiency over baseline MCTS and SMC methods in both discrete and continuous domains."
draft: false
graphLabel: "TRT-SMC"
graphDescription: "de Vries et al. (2025). Tailors sequential Monte Carlo planning to RL with constrained action sampling and better policy and value targets."
graphEdges:
  - target: mcts
    label: related to
  - target: control-as-inference
    label: related to
  - target: model-based-rl
    label: instance of
  - target: trust-region
    label: uses
---
