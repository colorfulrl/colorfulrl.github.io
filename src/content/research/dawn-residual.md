---
title: "What Makes Value Learning Efficient in Residual Reinforcement Learning?"
authors: ["Guozheng Ma", "Lu Li", "Haoyu Wang", "Zixuan Liu", "Pierre-Luc Bacon", "Dacheng Tao"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=tSMZHXtJwZ"
abstract: "Residual reinforcement learning (RL) enables stable online refinement of expressive pretrained policies by freezing the base and learning only bounded corrections. However, value learning in residual RL poses unique challenges that remain poorly understood. In this work, we identify two key bottlenecks: cold start pathology, where the critic lacks knowledge of the value landscape around the base policy, and structural scale mismatch, where the residual contribution is dwarfed by the base action. Through systematic investigation, we uncover the mechanisms underlying these bottlenecks, revealing that simple yet principled solutions suffice: base-policy transitions serve as an essential value anchor for implicit warmup, and critic normalization effectively restores representation sensitivity for discerning value differences. Based on these insights, we propose DAWN (Data-Anchored Warmup and Normalization), a minimal approach targeting efficient value learning in residual RL. By addressing these bottlenecks, DAWN demonstrates substantial efficiency gains across diverse benchmarks, policy architectures, and observation modalities."
draft: false
graphLabel: "DAWN"
graphDescription: "Ma et al. (2026). Finds two obstacles in residual RL on top of a frozen policy: a critic that starts cold and residual actions too small to matter. Base-policy transitions as warmup data plus critic normalization fix both."
graphEdges:
  - target: offline-to-online
    label: related to
  - target: off-policy-learning
    label: related to
  - target: value-based
    label: instance of
---
