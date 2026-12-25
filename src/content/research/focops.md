---
title: "First Order Constrained Optimization in Policy Space"
authors: ["Yiming Zhang", "Quan Vuong", "Keith W. Ross"]
year: 2020
venue: "NeurIPS 2020"
arxiv: "https://arxiv.org/abs/2002.06506"
abstract: "In reinforcement learning, an agent attempts to learn high-performing behaviors through interacting with the environment, such behaviors are often quantified in the form of a reward function. However some aspects of behavior-such as ones which are deemed unsafe and to be avoided-are best captured through constraints. We propose a novel approach called First Order Constrained Optimization in Policy Space (FOCOPS) which maximizes an agent's overall reward while ensuring the agent satisfies a set of cost constraints. Using data generated from the current policy, FOCOPS first finds the optimal update policy by solving a constrained optimization problem in the nonparameterized policy space. FOCOPS then projects the update policy back into the parametric policy space. Our approach has an approximate upper bound for worst-case constraint violation throughout training and is first-order in nature therefore simple to implement. We provide empirical evidence that our simple approach achieves better performance on a set of constrained robotics locomotive tasks."
draft: false
graphLabel: "FOCOPS"
graphDescription: "Zhang et al. (2020). Solves the constrained update in nonparametric policy space, then projects back to the parametric policy. First-order and simple to implement, with an approximate bound on worst-case constraint violation."
graphEdges:
  - target: safe-rl
    label: based on
  - target: constrained-mdp
    label: solves
  - target: cpo
    label: simplifies
  - target: trust-region
    label: uses
  - target: mujoco
    label: evaluated on
---
