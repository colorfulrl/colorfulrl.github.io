---
title: "NASDAQ: Normalized Observation Space Dynamics-Augmented Q-Learning"
authors: ["Xinwei Liu", "Junyuan Liang", "Zicong Hong", "Jianting Zhang", "Wuhui Chen"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2606.21297"
abstract: "Augmenting model-free reinforcement learning (RL) with representations learned through observation dynamics prediction (observation-predictive RL) can improve sample efficiency and performance, with minor modifications and limited additional computation. However, this approach still struggles in challenging tasks with low-dimensional observations. In this paper, we identify a key factor behind this problem: unbalanced reconstruction losses across observation dimensions, where dimensions with larger value ranges dominate the loss. This encourages the agent to neglect dimensions with relatively small ranges, leading to degraded performance. To address this issue, we propose a novel normalization method tailored to online RL, which normalizes low-dimensional observations and balances the resulting losses and gradients. Beyond balancing reconstruction losses, observation normalization enables dynamics prediction to be performed in a normalized observation space, thereby providing a unified treatment of low- and high-dimensional inputs (e.g., physical states and images). Building on this idea, we further introduce Normalized Observation Space Dynamics-Augmented Q-learning (NASDAQ), a framework for observation-predictive RL applicable across diverse domains. NASDAQ learns state-action representations by coupling value learning with two auxiliary tasks: short-term value prediction and next normalized observation prediction. Extensive experiments demonstrate that NASDAQ achieves competitive or superior performance compared with state-of-the-art model-based and self-predictive RL methods, while requiring significantly less training wall-time."
draft: false
graphLabel: "NASDAQ"
graphDescription: "Liu et al. (2026). Finds that dynamics-prediction losses are dominated by observation dimensions with large ranges. A normalization made for online RL balances the losses, so one observation-predictive method handles both physical states and images."
graphEdges:
  - target: auxiliary-tasks
    label: uses
  - target: latent-dynamics
    label: uses
  - target: mr-q
    label: related to
---
