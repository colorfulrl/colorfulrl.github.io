---
title: "Reinforcement Learning with Deep Energy-Based Policies"
authors: ["Tuomas Haarnoja", "Haoran Tang", "Pieter Abbeel", "Sergey Levine"]
year: 2017
venue: "ICML 2017"
arxiv: "https://arxiv.org/abs/1702.08165"
abstract: "We propose a method for learning expressive energy-based policies for continuous states and actions, which has been feasible only in tabular domains before. We apply our method to learning maximum entropy policies, resulting into a new algorithm, called soft Q-learning, that expresses the optimal policy via a Boltzmann distribution. We use the recently proposed amortized Stein variational gradient descent to learn a stochastic sampling network that approximates samples from this distribution. The benefits of the proposed algorithm include improved exploration and compositionality that allows transferring skills between tasks, which we confirm in simulated experiments with swimming and walking robots. We also draw a connection to actor-critic methods, which can be viewed performing approximate inference on the corresponding energy-based model."
draft: false
graphLabel: "Soft Q-Learning"
graphDescription: "Haarnoja et al. (2017). Learns expressive energy-based (Boltzmann) policies for continuous actions under the maximum-entropy objective, sampling through amortized Stein variational gradient descent. The direct predecessor of SAC."
graphEdges:
  - target: maximum-entropy-rl
    label: implements
  - target: value-based
    label: based on
  - target: control-as-inference
    label: related to
  - target: mujoco
    label: evaluated on
  - target: sac
    label: precursor to
---
