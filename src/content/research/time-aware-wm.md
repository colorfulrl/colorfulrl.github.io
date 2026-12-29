---
title: "Time-Aware World Model for Adaptive Prediction and Control"
authors: ["Anh Nhu", "Sanghyun Son", "Ming Lin"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=gZ5N3TLjwv"
abstract: "In this work, we introduce the Time-Aware World Model (TAWM), a model-based approach that explicitly incorporates temporal dynamics. By conditioning on the time-step size, Δ t, and training over a diverse range of Δ t values – rather than sampling at a fixed time-step – TAWM learns both high- and low-frequency task dynamics across diverse control problems. Grounded in the information-theoretic insight that the optimal sampling rate depends on a system’s underlying dynamics, this time-aware formulation improves both performance and data efficiency. Empirical evaluations show that TAWM consistently outperforms conventional models across varying observation rates in a variety of control tasks, using the same number of training samples and iterations. Our code can be found online at: github.com/anh-nn01/Time-Aware-World-Model."
draft: false
graphLabel: "Time-Aware World Model"
graphDescription: "Nhu et al. (2025). Conditions the world model on the time step size, so one model learns both fast and slow dynamics."
graphEdges:
  - target: world-models-concept
    label: instance of
  - target: tdmpc2
    label: related to
---
