---
title: "FLAMBE: Structural Complexity and Representation Learning of Low Rank MDPs"
authors: ["Alekh Agarwal", "Sham Kakade", "Akshay Krishnamurthy", "Wen Sun"]
year: 2020
venue: "NeurIPS 2020"
arxiv: "https://arxiv.org/abs/2006.10814"
abstract: "In order to deal with the curse of dimensionality in reinforcement learning (RL), it is common practice to make parametric assumptions where values or policies are functions of some low dimensional feature space. This work focuses on the representation learning question: how can we learn such features? Under the assumption that the underlying (unknown) dynamics correspond to a low rank transition matrix, we show how the representation learning question is related to a particular non-linear matrix decomposition problem. Structurally, we make precise connections between these low rank MDPs and latent variable models, showing how they significantly generalize prior formulations for representation learning in RL. Algorithmically, we develop FLAMBE, which engages in exploration and representation learning for provably efficient RL in low rank transition models."
draft: false
graphLabel: "FLAMBE"
graphDescription: "Agarwal et al. (2020). Studies representation learning in low-rank MDPs, where the features themselves are unknown. Links them to latent variable models and gives a provably efficient algorithm that explores and learns features."
graphEdges:
  - target: rl-theory
    label: based on
  - target: block-mdp
    label: generalizes
  - target: latent-dynamics
    label: analyzes
---
