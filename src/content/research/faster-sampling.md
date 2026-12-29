---
title: "FASTER: Value-Guided Sampling for Fast RL"
authors: ["Perry Dong", "Alexander Swerdlow", "Dorsa Sadigh", "Chelsea Finn"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=q3wZBBqRAC"
abstract: "Some of the most performant reinforcement learning algorithms today can be prohibitively expensive as they use test-time scaling methods such as sampling multiple action candidates and selecting the best one. In this work, we propose FASTER, a method for getting the benefits of sampling-based test-time scaling of diffusion-based policies without the computational cost by tracing the performance gain of action samples back to earlier in the denoising process. Our key insight is that we can model the denoising of multiple action candidates and selecting the best one as a Markov Decision Process (MDP) where the goal is to progressively filter action candidates before denoising is complete. With this MDP, we can learn a policy and value function in the denoising space that predicts the downstream value of action candidates in the denoising process and filters them while maximizing returns. The result is a method that is lightweight and can be plugged into existing generative RL algorithms. Across challenging long-horizon manipulation tasks in online and batch-online RL, FASTER consistently improves the underlying policies and achieves the best overall performance among the compared methods. Applied to a pretrained VLA, FASTER further improves task success while substantially reducing training and inference compute requirements."
draft: false
graphLabel: "FASTER"
graphDescription: "Dong et al. (2026). Gets the benefit of sampling many actions from a diffusion policy without the full cost: filtering candidates during denoising is itself treated as an MDP, with a learned value that drops weak candidates early."
graphEdges:
  - target: generative-policy
    label: improves
  - target: diffusion-model
    label: uses
  - target: idql
    label: related to
---
