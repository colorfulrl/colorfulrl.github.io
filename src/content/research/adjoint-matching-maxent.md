---
title: "Scalable Maximum Entropy Reinforcement Learning for Diffusion Policies via Adjoint Matching"
authors: ["Serge Thilges", "Onur Celik", "Denis Blessing", "Emiliyan Gospodinov", "Gerhard Neumann"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2606.22630"
abstract: "Diffusion policies have recently emerged as a powerful paradigm for representing complex action distributions in reinforcement learning (RL). However, their application to online RL remains limited by the challenge of scalable training in the absence of ground-truth data, where standard optimization techniques such as score matching are not directly applicable. In this work, we introduce a highly efficient algorithm for optimizing diffusion policies by leveraging recent advances in stochastic optimal control. Our approach is based on adjoint matching, which enables simulation-free training and circumvents the need for explicit likelihood estimation or costly backpropagation through the diffusion process. Furthermore, we propose several extensions that improve the robustness and stability of the method in practical settings. Empirical results demonstrate that our approach achieves competitive performance while significantly reducing computational overhead, making diffusion policies more viable for online RL scenarios."
draft: false
graphLabel: "MaxEnt Adjoint Matching"
graphDescription: "Thilges et al. (2026). Trains diffusion policies for online maximum-entropy RL with adjoint matching from stochastic optimal control, avoiding both likelihood estimation and backpropagation through the diffusion process."
graphEdges:
  - target: maximum-entropy-rl
    label: instance of
  - target: generative-policy
    label: instance of
  - target: diffusion-model
    label: uses
---
