---
title: "Normalizing Flows are Capable Models for Continuous Control"
authors: ["Raj Ghugare", "Benjamin Eysenbach"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=EJ34X5VWwu"
abstract: "Modern reinforcement learning (RL) algorithms have found success by using powerful probabilistic models, such as transformers, energy-based models, and diffusion/flow-based models. To this end, RL researchers often choose to pay the price of accommodating these models into their algorithms -- diffusion models are expressive, but are computationally intensive due to their reliance on solving differential equations, while autoregressive transformer models are scalable but typically require learning discrete representations. Normalizing flows (NFs), by contrast, seem to provide an appealing alternative, as they enable likelihoods and sampling without solving differential equations or autoregressive architectures. However, their potential in RL has received limited attention, partly due to the prevailing belief that normalizing flows lack sufficient expressivity. We show that this is not the case. Building on recent work in NFs, we propose a single NF architecture which integrates seamlessly into RL algorithms, serving as a policy, Q-function, and occupancy measure. Our approach leads to much simpler algorithms, and achieves higher performance in imitation learning, offline, goal conditioned RL and unsupervised RL."
draft: false
graphLabel: "Normalizing Flows for RL"
graphDescription: "Ghugare & Eysenbach (2025). Shows that one normalizing flow architecture can serve as policy, Q-function and occupancy measure across many RL settings."
graphEdges:
  - target: generative-policy
    label: instance of
  - target: flow-matching
    label: related to
  - target: offline-rl
    label: related to
  - target: goal-conditioned-rl
    label: related to
---
