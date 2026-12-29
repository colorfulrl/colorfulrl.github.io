---
title: "Leveraging Conditional Dependence for Efficient World Model Denoising"
authors: ["Shaowei Zhang", "Jiahan Cao", "Dian Cheng", "Xunlan Zhou", "Shenghua Wan", "Le Gan", "De-Chuan Zhan"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=4pe5ZNNJyG"
abstract: "Effective denoising is critical for managing complex visual inputs contaminated with noisy distractors in model-based reinforcement learning (RL). Current methods often oversimplify the decomposition of observations by neglecting the conditional dependence between task-relevant and task-irrelevant components given an observation. To address this limitation, we introduce CsDreamer, a model-based RL approach built upon the world model of Collider-structure Recurrent State-Space Model (CsRSSM). CsRSSM incorporates colliders to comprehensively model the denoising inference process and explicitly capture the conditional dependence. Furthermore, it employs a decoupling regularization to balance the influence of this conditional dependence. By accurately inferring a task-relevant state space, CsDreamer improves learning efficiency during rollouts. Experimental results demonstrate the effectiveness of CsRSSM in extracting task-relevant information, leading to CsDreamer outperforming existing approaches in environments characterized by complex noise interference."
draft: false
graphLabel: "CsDreamer"
graphDescription: "Zhang et al. (2025). Adds collider structure to the RSSM so that conditional dependence helps separate task-relevant state from noise."
graphEdges:
  - target: rssm
    label: extends
  - target: dreamerv3
    label: extends
  - target: causal-rl
    label: related to
---
