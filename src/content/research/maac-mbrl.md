---
title: "Model-Augmented Actor-Critic: Backpropagating through Paths"
authors: ["Ignasi Clavera", "Violet Fu", "Pieter Abbeel"]
year: 2020
venue: "ICLR 2020"
arxiv: "https://arxiv.org/abs/2005.08068"
abstract: "Current model-based reinforcement learning approaches use the model simply as a learned black-box simulator to augment the data for policy optimization or value function learning. In this paper, we show how to make more effective use of the model by exploiting its differentiability. We construct a policy optimization algorithm that uses the pathwise derivative of the learned model and policy across future timesteps. Instabilities of learning across many timesteps are prevented by using a terminal value function, learning the policy in an actor-critic fashion. Furthermore, we present a derivation on the monotonic improvement of our objective in terms of the gradient error in the model and value function. We show that our approach (i) is consistently more sample efficient than existing state-of-the-art model-based algorithms, (ii) matches the asymptotic performance of model-free algorithms, and (iii) scales to long horizons, a regime where typically past model-based approaches have struggled."
draft: false
graphLabel: "MAAC (paths)"
graphDescription: "Clavera et al. (2020). Model-Augmented Actor-Critic exploits the differentiability of the learned model by backpropagating pathwise derivatives through it, with a terminal value function to keep long horizons stable."
graphEdges:
  - target: svg
    label: extends
  - target: model-based-rl
    label: based on
  - target: value-expansion
    label: uses
  - target: mujoco
    label: evaluated on
---
