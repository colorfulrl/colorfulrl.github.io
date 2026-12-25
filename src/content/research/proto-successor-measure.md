---
title: "Proto Successor Measure: Representing the Behavior Space of an RL Agent"
authors: ["Siddhant Agarwal", "Harshit Sikchi", "Peter Stone", "Amy Zhang"]
year: 2025
venue: "ICML 2025"
arxiv: "https://arxiv.org/abs/2411.19418"
abstract: "Having explored an environment, intelligent agents should be able to transfer their knowledge to most downstream tasks within that environment without additional interactions. Referred to as \"zero-shot learning\", this ability remains elusive for general-purpose reinforcement learning algorithms. While recent works have attempted to produce zero-shot RL agents, they make assumptions about the nature of the tasks or the structure of the MDP. We present Proto Successor Measure: the basis set for all possible behaviors of a Reinforcement Learning Agent in a dynamical system. We prove that any possible behavior (represented using visitation distributions) can be represented using an affine combination of these policy-independent basis functions. Given a reward function at test time, we simply need to find the right set of linear weights to combine these bases corresponding to the optimal policy. We derive a practical algorithm to learn these basis functions using reward-free interaction data from the environment and show that our approach can produce the optimal policy at test time for any given reward function without additional environmental interactions. Project page: https://agarwalsiddhant10.github.io/projects/psm.html."
draft: false
graphLabel: "Proto Successor Measure"
graphDescription: "Agarwal et al. (2025). Shows that any behaviour of an agent can be represented as an affine combination of policy-independent basis functions. Learning the basis reward-free lets the optimal policy be found for any reward at test time."
graphEdges:
  - target: zero-shot-rl
    label: based on
  - target: successor-features
    label: extends
  - target: unsupervised-rl
    label: based on
---
