---
title: "Squeezing More from the Stream : Learning Representation Online for Streaming Reinforcement Learning"
authors: ["Nilaksh", "Antoine Clavaud", "Mathieu Reymond", "Francois Rivest", "Sarath Chandar"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=fuBIaxqMAG"
abstract: "In streaming Reinforcement Learning (RL), transitions are observed and discarded immediately after a single update. While this minimizes resource usage for on-device applications, it makes agents notoriously sample-inefficient, since value-based losses alone struggle to extract meaningful representations from transient data. We propose extending Self-Predictive Representations (SPR) to the streaming pipeline to maximize the utility of every observed frame. However, due to the highly correlated samples induced by the streaming regime, naively applying this auxiliary loss results in training instabilities. Thus, we introduce orthogonal gradient updates relative to the momentum target and resolve gradient conflicts arising from streaming-specific optimizers. Validated across the Atari, MinAtar, and Octax suites, our approach systematically outperforms existing streaming baselines. Latent-space analysis, including t-SNE visualizations and effective-rank measurements, confirms that our method learns significantly richer representations, bridging the performance gap caused by the absence of a replay buffer, while remaining efficient enough to train on just a few CPU cores."
draft: false
graphLabel: "Streaming SPR"
graphDescription: "Nilaksh et al. (2026). Adds self-predictive representations to streaming RL, where each sample is used once with no replay buffer. Orthogonal gradient updates handle the highly correlated data; outperforms streaming baselines on Atari, MinAtar and Octax."
graphEdges:
  - target: streaming-deep-rl
    label: extends
  - target: spr
    label: extends
  - target: atari
    label: evaluated on
---
