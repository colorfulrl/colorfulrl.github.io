---
title: "Laplacian Representations for Decision-Time Planning"
authors: ["Dikshant Shehmar", "Matthew Schlegel", "Matthew Taylor", "Marlos C. Machado"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=6JwkAlGLjT"
abstract: "Planning with a learned model remains a key challenge in model-based reinforcement learning (RL). In decision-time planning, state representations are critical as they must support local cost computation while preserving long-horizon structure. In this paper, we show that the Laplacian representation provides an effective latent space for planning by capturing state-space distances at multiple time scales. This representation preserves meaningful distances and naturally decomposes long-horizon problems into subgoals, also mitigating the compounding errors that arise over long prediction horizons. Building on these properties, we introduce ALPS, a hierarchical planning algorithm, and demonstrate that it outperforms commonly used model-free baselines on a selection of offline goal-conditioned RL tasks from OGBench."
draft: false
graphLabel: "ALPS"
graphDescription: "Shehmar et al. (2026). Plans in the Laplacian representation, whose distances capture several time scales and naturally split long problems into subgoals. The hierarchical planner beats common model-free baselines on selected OGBench tasks."
graphEdges:
  - target: proto-value-functions
    label: based on
  - target: model-based-rl
    label: instance of
  - target: ogbench
    label: evaluated on
---
