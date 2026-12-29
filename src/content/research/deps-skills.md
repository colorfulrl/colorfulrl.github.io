---
title: "Learning Parameterized Skills from Demonstrations"
authors: ["Vedant Gupta", "Haotian Fu", "Calvin Luo", "Yiding Jiang", "George Konidaris"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=FiZ7gadynD"
abstract: "We present DEPS, an end-to-end algorithm for discovering parameterized skills from expert demonstrations. Our method learns parameterized skill policies jointly with a meta-policy that selects the appropriate discrete skill and continuous parameters at each timestep. Using a combination of temporal variational inference and information-theoretic regularization methods, we address the challenge of degeneracy common in latent variable models, ensuring that the learned skills are temporally extended, semantically meaningful, and adaptable. We empirically show that learning parameterized skills from multitask expert demonstrations significantly improves generalization to unseen tasks. Our method outperforms multitask as well as skill learning baselines on both LIBERO and MetaWorld benchmarks. We also demonstrate that DEPS discovers interpretable parameterized skills, such as an object grasping skill whose continuous arguments define the grasp location."
draft: false
graphLabel: "DEPS"
graphDescription: "Gupta et al. (2025). Learns interpretable parameterized skills from multitask demonstrations, combining discrete skills with continuous arguments."
graphEdges:
  - target: temporal-abstraction
    label: addresses
  - target: imitation-learning
    label: uses
  - target: meta-world
    label: evaluated on
---
