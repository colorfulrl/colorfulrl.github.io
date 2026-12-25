---
title: "Randomized Prior Functions for Deep Reinforcement Learning"
authors: ["Ian Osband", "John Aslanides", "Albin Cassirer"]
year: 2018
venue: "NeurIPS 2018"
arxiv: "https://arxiv.org/abs/1806.03335"
abstract: "Dealing with uncertainty is essential for efficient reinforcement learning. There is a growing literature on uncertainty estimation for deep learning from fixed datasets, but many of the most popular approaches are poorly-suited to sequential decision problems. Other methods, such as bootstrap sampling, have no mechanism for uncertainty that does not come from the observed data. We highlight why this can be a crucial shortcoming and propose a simple remedy through addition of a randomized untrainable 'prior' network to each ensemble member. We prove that this approach is efficient with linear representations, provide simple illustrations of its efficacy with nonlinear representations and show that this approach scales to large-scale problems far better than previous attempts."
draft: false
graphLabel: "Randomized Prior Functions"
graphDescription: "Osband et al. (2018). Adds a fixed, untrainable random 'prior' network to each ensemble member, supplying the uncertainty that bootstrapping alone misses when observed data carry no reward."
graphEdges:
  - target: bootstrapped-dqn
    label: extends
  - target: epistemic-uncertainty
    label: models
  - target: exploration
    label: based on
  - target: sparse-reward
    label: addresses
---
