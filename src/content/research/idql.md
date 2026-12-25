---
title: "IDQL: Implicit Q-Learning as an Actor-Critic Method with Diffusion Policies"
authors: ["Philippe Hansen-Estruch", "Ilya Kostrikov", "Michael Janner", "Jakub Grudzien Kuba", "Sergey Levine"]
year: 2023
venue: "arXiv 2023"
arxiv: "https://arxiv.org/abs/2304.10573"
abstract: "Effective offline RL methods require properly handling out-of-distribution actions. Implicit Q-learning (IQL) addresses this by training a Q-function using only dataset actions through a modified Bellman backup. However, it is unclear which policy actually attains the values represented by this implicitly trained Q-function. In this paper, we reinterpret IQL as an actor-critic method by generalizing the critic objective and connecting it to a behavior-regularized implicit actor. This generalization shows how the induced actor balances reward maximization and divergence from the behavior policy, with the specific loss choice determining the nature of this tradeoff. Notably, this actor can exhibit complex and multimodal characteristics, suggesting issues with the conditional Gaussian actor fit with advantage weighted regression (AWR) used in prior methods. Instead, we propose using samples from a diffusion parameterized behavior policy and weights computed from the critic to then importance sampled our intended policy. We introduce Implicit Diffusion Q-learning (IDQL), combining our general IQL critic with the policy extraction method. IDQL maintains the ease of implementation of IQL while outperforming prior offline RL methods and demonstrating robustness to hyperparameters. Code is available at https://github.com/philippe-eecs/IDQL."
draft: false
graphLabel: "IDQL"
graphDescription: "Hansen-Estruch et al. (2023). Reinterprets IQL as an actor-critic whose implicit actor can be multimodal, then extracts it by reweighting samples from a diffusion behavior policy using the critic."
graphEdges:
  - target: iql
    label: extends
  - target: diffusion-model
    label: uses
  - target: offline-rl
    label: based on
  - target: diffusion-ql
    label: related to
  - target: d4rl
    label: evaluated on
  - target: generative-policy
    label: based on
---
