---
title: "Fast and Highly Expressive Policy Learning for Offline Reinforcement Learning via Bootstrapped Flow Q-Learning"
authors: ["Thanh Nguyen", "Tri Ton", "Hongbin Choe", "Minh-Tung Luu", "Chang D. Yoo"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=2rGr38p5az"
abstract: "Diffusion-based Q-learning has emerged as a powerful paradigm for offline reinforcement learning, but its reliance on multi-step denoising makes both training and inference computationally expensive and brittle. Recent efforts to accelerate diffusion Q-learning toward single-step action generation typically introduce auxiliary networks, policy distillation, or multi-phase training, which frequently compromise simplicity, stability, or performance. To address these limitations, we introduce Bootstrapped Flow Q-Learning (BFQ), a novel framework that enables accurate single-step action generation during both training and inference—without auxiliary networks or distillation procedures. BFQ adopts a divide-and-conquer view of the displacement vector along the flow path: it begins by learning short-range displacements that can be accurately estimated from the Flow Matching marginal velocity, and bootstraps these components to directly learn a noise-to-action mapping in a single step. This formulation eliminates multi-step denoising, resulting in a learning procedure that is substantially faster, simpler, and more robust. Extensive D4RL evaluations show that BFQ improves performance while significantly reducing computational cost compared to multi-step diffusion baselines, demonstrating that single-step action generation suffices for high-performance offline Reinforcement Learning."
draft: false
graphLabel: "BFQ"
graphDescription: "Nguyen et al. (2026). Bootstrapped Flow Q-Learning generates offline RL actions in one step without distillation or extra networks: it learns short moves along the flow first, then bootstraps them into a direct jump from noise to action."
graphEdges:
  - target: diffusion-ql
    label: extends
  - target: flow-matching
    label: uses
  - target: offline-rl
    label: instance of
  - target: d4rl
    label: evaluated on
---
