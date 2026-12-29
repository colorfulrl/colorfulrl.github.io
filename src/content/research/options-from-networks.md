---
title: "Learning Reusable Options by Decomposing Neural Policies"
authors: ["Parnian Behdin", "Reza Abdollahzadeh", "Kiarash Aghakasiri", "Levi Lelis"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=d3ZwoIVzhT"
abstract: "Options provide a natural form of behavioral abstraction in reinforcement learning, but discovering reusable options from trained neural policies remains difficult. A trained policy may contain many useful behaviors that can be reused in downstream problems, yet the number of candidate subpolicies that a neural network can encode grows exponentially with the number of hidden units. We propose a differentiable approach for extracting reusable options from neural policies. Our key observation is that for piecewise-linear neural networks, selecting a neural subprogram is equivalent to assigning each hidden unit one of three labels: inactive, active, or retained in the computation. This yields a mask space over neural subprograms that can be searched with gradient-based optimization. We further show that reusable options can require default input parameters: neuron masks determine what computation is reused, while input masks determine how that computation is called. Experiments in transfer settings with feedforward and recurrent policies show that the resulting options improve sample efficiency on downstream learning."
draft: false
graphLabel: "Neural Decomposition"
graphDescription: "Behdin et al. (2026). Extracts reusable options from an already trained policy: in piecewise-linear networks each hidden unit is inactive, active or kept, which gives a mask space searchable by gradients. The options improve sample efficiency on later tasks."
graphEdges:
  - target: options-framework
    label: instance of
  - target: option-critic
    label: related to
  - target: skill-discovery
    label: addresses
---
