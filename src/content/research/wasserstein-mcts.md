---
title: "Monte-Carlo Tree Search with Uncertainty Propagation via Optimal Transport"
authors: ["Tuan Dam", "Pascal Stenger", "Lukas Schneider", "Joni Pajarinen", "Carlo D&#x27;Eramo", "Odalric-Ambrym Maillard"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=DUGFTH9W8B"
abstract: "This paper introduces a novel backup strategy for Monte-Carlo Tree Search (MCTS) tailored for highly stochastic and partially observable Markov decision processes. We adopt a probabilistic approach, modeling both value and action-value nodes as Gaussian distributions, to introduce a novel backup operator that computes value nodes as the Wasserstein barycenter of their action-value children nodes; thus, propagating the uncertainty of the estimate across the tree to the root node. We study our novel backup operator when using a novel combination of L^1-Wasserstein barycenter with α-divergence, by drawing a crucial connection to the generalized mean backup operator. We complement our probabilistic backup operator with two sampling strategies, based on optimistic selection and Thompson sampling, obtaining our Wasserstein MCTS algorithm. We provide theoretical guarantees of asymptotic convergence of O(n^-1/2), with n as the number of visited trajectories, to the optimal policy and an empirical evaluation on several stochastic and partially observable environments, where our approach outperforms well-known related baselines."
draft: false
graphLabel: "Wasserstein MCTS"
graphDescription: "Dam et al. (2025). Models tree nodes as Gaussians and backs up values as Wasserstein barycenters, which carries uncertainty up to the root."
graphEdges:
  - target: mcts
    label: extends
  - target: epistemic-uncertainty
    label: uses
---
