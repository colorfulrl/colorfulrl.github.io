---
title: "Regularized Latent Dynamics Prediction is a Strong Baseline For Behavioral Foundation Models"
authors: ["Pranaya Jajoo", "Harshit Sikchi", "Siddhant Agarwal", "Amy Zhang", "Scott Niekum", "Martha White"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=jdL6WB5jHZ"
abstract: "Behavioral Foundation Models (BFMs) have been recently successful in producing agents with the capabilities to adapt to any unknown reward or task. In reality, these methods are only able to produce near-optimal policies for the reward functions that are in the span of some pre-existing state features. Naturally, their efficiency relies heavily on the choice of state features that they use. As a result, these BFMs have used a wide variety of complex objectives, often sensitive to environment coverage, to train task spanning features with different inductive properties. With this work, our aim is to examine the question: are these complex representation learning objectives necessary for zero-shot RL? Specifically, we revisit the objective of self-supervised next-state prediction in latent space for state feature learning, but observe that such an objective alone is prone to increasing state-feature similarity, and subsequently reducing span of reward functions that we can represent optimal policies for. We propose an approach, RLDP, that adds a simple regularization to maintain feature diversity and can match or surpass state-of-the-art complex representation learning methods for zero-shot RL. Furthermore, we demonstrate the prior approaches diverge in low-coverage scenarios where RLDP still succeeds."
draft: false
graphLabel: "RLDP"
graphDescription: "Jajoo et al. (2026). Shows that complex representation objectives may be unnecessary for behavioral foundation models: next-state prediction in latent space plus a simple regularizer keeping features diverse matches or beats them in zero-shot RL."
graphEdges:
  - target: zero-shot-rl
    label: improves
  - target: latent-dynamics
    label: uses
  - target: forward-backward
    label: related to
---
