---
title: "Zero-Shot Adaptation of Behavioral Foundation Models to Unseen Dynamics"
authors: ["Maksim Bobrin", "Ilya Zisman", "Alexander Nikulin", "Vladislav Kurenkov", "Dmitry Dylov"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=dBDBg4WF4F"
abstract: "Behavioral Foundation Models (BFMs) proved successful in producing near-optimal policies for arbitrary tasks in a zero-shot manner, requiring no test-time retraining or task-specific fine-tuning. Among the most promising BFMs are the ones that estimate the successor measure learned in an unsupervised way from task-agnostic offline data. However, these methods fail to react to changes in the dynamics, making them inefficient under partial observability or when the transition function changes. This hinders the applicability of BFMs in a real-world setting, e.g., in robotics, where the dynamics can unexpectedly change at test time. In this work, we demonstrate that Forward–Backward (FB) representation, one of the methods from the BFM family, cannot produce reasonable policies under distinct dynamics, leading to an interference among the latent policy representations. To address this, we propose an FB model with a transformer-based belief estimator, which greatly facilitates zero-shot adaptation. Additionally, we show that partitioning the policy encoding space into dynamics-specific clusters, aligned with the context-embedding directions, yields additional gain in performance. Those traits allow our method to respond to the dynamics mismatches observed during training and to generalize to unseen ones. Empirically, in the changing dynamics setting, our approach achieves up to a 2x higher zero-shot returns compared to the baselines for both discrete and continuous tasks."
draft: false
graphLabel: "FB, Unseen Dynamics"
graphDescription: "Bobrin et al. (2026). Shows that forward-backward representations break when dynamics change, because latent policies interfere. A transformer belief estimator and dynamics-specific clusters in the policy space enable zero-shot adaptation."
graphEdges:
  - target: forward-backward
    label: extends
  - target: belief-state
    label: uses
  - target: zero-shot-rl
    label: instance of
---
