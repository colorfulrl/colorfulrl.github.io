---
title: "Finite Sample Analysis of Linear Temporal Difference Learning with Arbitrary Features"
authors: ["Zixuan Xie", "Xinyu Liu", "Rohan Chandra", "Shangtong Zhang"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=3lVBn7U07P"
abstract: "Linear TD(λ) is one of the most fundamental reinforcement learning algorithms for policy evaluation. Previously, convergence rates are typically established under the assumption of linearly independent features, which does not hold in many practical scenarios. This paper instead establishes the first L^2 convergence rates for linear TD(λ) operating under arbitrary features, without making any algorithmic modification or additional assumptions. Our results apply to both the discounted and average-reward settings. To address the potential non-uniqueness of solutions resulting from arbitrary features, we develop a novel stochastic approximation result featuring convergence rates to the solution set instead of a single point."
draft: false
graphLabel: "Linear TD L2 Rates"
graphDescription: "Xie et al. (2025). Gives the first L2 convergence rates for linear TD(lambda) without assuming that features are linearly independent."
graphEdges:
  - target: temporal-difference
    label: analyzes
  - target: linear-td-arbitrary-features
    label: related to
---
