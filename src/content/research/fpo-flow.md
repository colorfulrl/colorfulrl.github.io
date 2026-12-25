---
title: "Flow Matching Policy Gradients"
authors: ["David McAllister", "Songwei Ge", "Brent Yi", "Chung Min Kim", "Ethan Weber", "Hongsuk Choi", "Haiwen Feng", "Angjoo Kanazawa"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://arxiv.org/abs/2507.21053"
abstract: "Flow-based generative models, including diffusion models, excel at modeling continuous distributions in high-dimensional spaces. In this work, we introduce Flow Policy Optimization (FPO), a simple on-policy reinforcement learning algorithm that brings flow matching into the policy gradient framework. FPO casts policy optimization as maximizing an advantage-weighted ratio computed from the conditional flow matching loss, in a manner compatible with the popular PPO-clip framework. It sidesteps the need for exact likelihood computation while preserving the generative capabilities of flow-based models. Unlike prior approaches for diffusion-based reinforcement learning that bind training to a specific sampling method, FPO is agnostic to the choice of diffusion or flow integration at both training and inference time. We show that FPO can train diffusion-style policies from scratch in a variety of continuous control tasks. We find that flow-based models can capture multimodal action distributions and achieve higher performance than Gaussian policies, particularly in under-conditioned settings."
draft: false
graphLabel: "FPO (Flow Policy)"
graphDescription: "McAllister et al. (2025). Flow Policy Optimization puts the conditional flow matching loss into a PPO-style ratio, so diffusion-style policies train from scratch on-policy. Captures multimodal actions where Gaussians fail."
graphEdges:
  - target: generative-policy
    label: based on
  - target: flow-matching
    label: uses
  - target: ppo
    label: extends
---
