---
title: "Revisiting Value Iteration: Unified Analysis of Discounted and Average-Reward Cases"
authors: ["Arsenii Mustafin", "Xinyi Sheng", "Dominik Baumann"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2510.23914"
abstract: "While Value Iteration (VI) is one of the most fundamental algorithms in Reinforcement Learning, its theoretical convergence guarantees still exhibit a persistent mismatch with empirical behavior. In the discounted-reward case, classical theory guarantees geometric convergence with rate γ, while in the average-reward case recent work suggests that only sublinear convergence can be expected. In practice, however, VI is often observed to converge significantly faster. In this work, we show through a unified geometry-based analysis that, under an assumption of a unique and unichain optimal policy, (i) convergence is geometric in both the discounted- and average-reward settings and (ii) the convergence rate is faster than previous analyses suggest."
draft: false
graphLabel: "Value Iteration Revisited"
graphDescription: "Mustafin et al. (2026). A geometric analysis showing why value iteration converges faster in practice than theory says: with a unique unichain optimal policy, convergence is geometric in both the discounted and the average-reward case, and faster than earlier rates."
graphEdges:
  - target: model-based-rl
    label: analyzes
  - target: rl-theory
    label: instance of
---
