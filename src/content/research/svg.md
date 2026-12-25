---
title: "Learning Continuous Control Policies by Stochastic Value Gradients"
authors: ["Nicolas Heess", "Greg Wayne", "David Silver", "Timothy Lillicrap", "Yuval Tassa", "Tom Erez"]
year: 2015
venue: "NeurIPS 2015"
arxiv: "https://arxiv.org/abs/1510.09142"
abstract: "We present a unified framework for learning continuous control policies using backpropagation. It supports stochastic control by treating stochasticity in the Bellman equation as a deterministic function of exogenous noise. The product is a spectrum of general policy gradient algorithms that range from model-free methods with value functions to model-based methods without value functions. We use learned models but only require observations from the environment in- stead of observations from model-predicted trajectories, minimizing the impact of compounded model errors. We apply these algorithms first to a toy stochastic control problem and then to several physics-based control problems in simulation. One of these variants, SVG(1), shows the effectiveness of learning models, value functions, and policies simultaneously in continuous domains."
draft: false
graphLabel: "SVG"
graphDescription: "Heess et al. (2015). Stochastic Value Gradients backpropagate through a learned model, value function and policy by reparameterizing noise. Uses real trajectories to limit compounding model error."
graphEdges:
  - target: model-based-rl
    label: based on
  - target: policy-gradient
    label: extends
  - target: value-expansion
    label: related to
---
