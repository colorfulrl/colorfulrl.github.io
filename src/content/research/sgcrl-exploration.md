---
title: "Demystifying The Mechanisms Behind Emergent Exploration in Goal-Conditioned RL"
authors: ["Mahsa Bastankhah", "Grace Liu", "Dilip Arumugam", "Thomas L. Griffiths", "Benjamin Eysenbach"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=mwgYORsqtv"
abstract: "In this work, we take a first step toward elucidating the mechanisms behind emergent exploration in unsupervised reinforcement learning. We study Single-Goal Contrastive Reinforcement Learning (SGCRL) (Liu et al., 2025), a self-supervised algorithm capable of solving challenging long-horizon goal-reaching tasks without external rewards or curricula. We combine theoretical analysis of the algorithm’s objective function with controlled experiments to understand what drives its exploration. We show that SGCRL maximizes implicit rewards shaped by its learned representations. These representations automatically modify the reward landscape to promote exploration before reaching the goal and exploitation thereafter. Our experiments also demonstrate that these exploration dynamics arise from learning low-rank representations of the state space rather than from neural network function approximation. Our improved understanding enables us to adapt SGCRL to perform safety-aware exploration."
draft: false
graphLabel: "Emergent Exploration"
graphDescription: "Bastankhah et al. (2026). Explains why contrastive RL with a single goal explores without rewards: its learned low-rank representations reshape the implicit reward to favor new regions before the goal is found, and exploitation afterwards."
graphEdges:
  - target: contrastive-rl
    label: explains
  - target: exploration
    label: analyzes
  - target: contrastive-gcrl
    label: related to
---
