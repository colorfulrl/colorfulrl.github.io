---
title: "Return Capping: Sample Efficient CVaR Policy Gradient Optimisation"
authors: ["Harry Mead", "Clarissa Costen", "Bruno Lacerda", "Nick Hawes"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=ebf2IYBrZO"
abstract: "When optimising for conditional value at risk (CVaR) using policy gradients (PG), current methods rely on discarding a large proportion of trajectories, resulting in poor sample efficiency. We propose a reformulation of the CVaR optimisation problem by capping the total return of trajectories used in training, rather than simply discarding them, and show that this is equivalent to the original problem if the cap is set appropriately. We show, with empirical results in an number of environments, that this reformulation of the problem results in consistently improved performance compared to baselines. We have made all our code available here: https://github.com/HarryMJMead/cvar-return-capping."
draft: false
graphLabel: "Return Capping"
graphDescription: "Mead et al. (2025). Optimizes CVaR by capping high returns instead of throwing those trajectories away, so no samples are wasted."
graphEdges:
  - target: safe-rl
    label: related to
  - target: policy-gradient
    label: improves
---
