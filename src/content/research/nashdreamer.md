---
title: "NashDreamer: Model-Based Reinforcement Learning for Zero-Sum Imperfect-Information Games"
authors: ["Tomáš Holeček", "Viliam Lisy"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2609.01549"
abstract: "Model-based reinforcement learning (MBRL) has achieved remarkable results in single-agent domains, yet its extension to competitive imperfect information games (IIGs) remains underexplored. In multi-agent settings, opponent-induced non-stationarity complicates the learning process, and decentralized model learning faces severe identifiability barriers, which we argue make centralized model learning a mathematical necessity. Building on this analysis, we propose NashDreamer, a principled MBRL framework for two-player zero-sum IIGs. It introduces a centralized Multi-Agent Recurrent State-Space Model (MARSSM) that decouples environment dynamics from the effect of players' strategies on their individual observations. NashDreamer is designed to use arbitrary policy gradient algorithms and inherits their convergence guarantees towards Nash equilibria under an idealized model. Empirical evaluations across five benchmark games demonstrate that NashDreamer substantially improves sample efficiency over model-free baselines early in the training. Finally, we theoretically analyze the architecture's optimization landscape, identifying the vulnerability of the Dreamer family of algorithms to posterior collapse in stochastic environments. We leave it as an open challenge."
draft: false
graphLabel: "NashDreamer"
graphDescription: "Holeček & Lisy (2026). Brings Dreamer-style learning to two-player zero-sum imperfect-information games with a centralized multi-agent recurrent state-space model that separates environment dynamics from the players' strategies. More sample-efficient than model-free baselines early in training."
graphEdges:
  - target: dreamerv3
    label: based on
  - target: rssm
    label: based on
  - target: multi-agent-rl
    label: instance of
  - target: model-based-rl
    label: instance of
---
