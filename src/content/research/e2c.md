---
title: "Embed to Control: A Locally Linear Latent Dynamics Model for Control from Raw Images"
authors: ["Manuel Watter", "Jost Tobias Springenberg", "Joschka Boedecker", "Martin Riedmiller"]
year: 2015
venue: "NeurIPS 2015"
arxiv: "https://arxiv.org/abs/1506.07365"
abstract: "We introduce Embed to Control (E2C), a method for model learning and control of non-linear dynamical systems from raw pixel images. E2C consists of a deep generative model, belonging to the family of variational autoencoders, that learns to generate image trajectories from a latent space in which the dynamics is constrained to be locally linear. Our model is derived directly from an optimal control formulation in latent space, supports long-term prediction of image sequences and exhibits strong performance on a variety of complex control problems."
draft: false
graphLabel: "E2C"
graphDescription: "Watter et al. (2015). Embed to Control: a variational autoencoder learns a latent space in which dynamics are locally linear, so stochastic optimal control works directly from raw images. An early ancestor of latent world models."
graphEdges:
  - target: latent-dynamics
    label: based on
  - target: model-based-rl
    label: based on
  - target: trajectory-optimization
    label: uses
  - target: planet
    label: precursor to
---
