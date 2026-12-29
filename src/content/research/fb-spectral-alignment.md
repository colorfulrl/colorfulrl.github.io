---
title: "Spectral Alignment in Forward–Backward Representations via Temporal Abstraction"
authors: ["Seyed Mahdi Basiri Azad", "Jasper Hoffmann", "Iman Nematollahi", "Hao Zhu", "Abhinav Valada", "Joschka Boedecker"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2603.20103"
abstract: "Forward-backward (FB) representations provide a powerful framework for learning the successor representation (SR) in continuous spaces by enforcing a low-rank factorization. However, a fundamental spectral mismatch often exists between the high-rank transition dynamics of continuous environments and the low-rank bottleneck of the FB architecture, making accurate low-rank representation learning difficult. In this work, we analyze temporal abstraction as a mechanism to mitigate this mismatch. By characterizing the spectral properties of the transition operator, we show that temporal abstraction acts as a low-pass filter that suppresses high-frequency spectral components. This suppression reduces the effective rank of the induced SR while preserving a formal bound on the resulting value function error. Empirically, we show that this alignment is a key factor for stable FB learning, particularly at high discount factors where bootstrapping becomes error-prone. Our results identify temporal abstraction as a principled mechanism for shaping the spectral structure of the underlying MDP and enabling effective long-horizon representations in continuous control."
draft: false
graphLabel: "FB Spectral Alignment"
graphDescription: "Basiri Azad et al. (2026). Explains a mismatch in forward-backward representations: continuous dynamics are high-rank while the architecture is low-rank. Temporal abstraction acts as a low-pass filter that lowers the effective rank and stabilizes learning at high discount factors."
graphEdges:
  - target: forward-backward
    label: analyzes
  - target: temporal-abstraction
    label: uses
  - target: successor-features
    label: related to
---
