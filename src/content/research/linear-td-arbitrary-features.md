---
title: "Almost Sure Convergence of Linear Temporal Difference Learning with Arbitrary Features"
authors: ["Jiuqi Wang", "Shangtong Zhang"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2409.12135"
abstract: "Temporal difference (TD) learning with linear function approximation (linear TD) is a classic and powerful prediction algorithm in reinforcement learning. While it is well-understood that linear TD converges almost surely to a unique point, this convergence traditionally requires the assumption that the features used by the approximator are linearly independent. However, this linear independence assumption does not hold in many practical scenarios. This work is the first to establish the almost sure convergence of linear TD without requiring linearly independent features. We prove that the weight iterates of linear TD converge to a bounded set, and that the value estimates derived from the weights in that set are the same almost everywhere. We also establish a notion of local stability of the weight iterates. Importantly, we do not impose assumptions tailored to feature dependence and do not modify the linear TD algorithm. Key to our analysis is a novel characterization of bounded invariant sets of the mean ODE of linear TD."
draft: false
graphLabel: "Linear TD, Any Features"
graphDescription: "Wang & Zhang (2026). First proof that linear TD converges almost surely without the classic assumption of linearly independent features and without changing the algorithm: weights reach a bounded set, and all weights in it give the same value estimates almost everywhere."
graphEdges:
  - target: temporal-difference
    label: analyzes
  - target: td-learning
    label: extends
  - target: rl-theory
    label: instance of
---
