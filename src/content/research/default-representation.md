---
title: "Reward-Aware Proto-Representations in Reinforcement Learning"
authors: ["Hon Tik Tse", "Siddarth Chandrasekar", "Marlos C. Machado"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=8WdkG7g6Az"
abstract: "In recent years, the successor representation (SR) has attracted increasing attention in reinforcement learning (RL), and it has been used to address some of its key challenges, such as exploration, credit assignment, and generalization. The SR can be seen as representing the underlying credit assignment structure of the environment by implicitly encoding its induced transition dynamics. However, the SR is reward-agnostic. In this paper, we discuss a similar representation that also takes into account the reward dynamics of the problem. We study the default representation (DR), a recently proposed representation with limited theoretical (and empirical) analysis. Here, we lay some of the theoretical foundation underlying the DR in the tabular case by (1) deriving dynamic programming and (2) temporal-difference methods to learn the DR, (3) characterizing the basis for the vector space of the DR, and (4) formally extending the DR to the function approximation case through default features. Empirically, we analyze the benefits of the DR in many of the settings in which the SR has been applied, including (1) reward shaping, (2) option discovery, (3) exploration, and (4) transfer learning. Our results show that, compared to the SR, the DR gives rise to qualitatively different, reward-aware behaviour and quantitatively better performance in several settings."
draft: false
graphLabel: "Default Representation"
graphDescription: "Tse et al. (2025). Develops the theory of the default representation, a reward-aware relative of the successor representation, for shaping, options, exploration and transfer."
graphEdges:
  - target: successor-features
    label: extends
  - target: reward-shaping
    label: related to
  - target: options-framework
    label: related to
---
