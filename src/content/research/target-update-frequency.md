---
title: "The Role of Target Update Frequencies in Q-Learning"
authors: ["Simon Weissmann", "Tilman Aach", "Benedikt Wille", "Sebastian Kassing", "Leif Döring"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=X6i0PB7aJQ"
abstract: "The target network update frequency (TUF) is a central stabilization mechanism in (deep) Q-learning. However, its selection remains poorly understood and is often treated merely as another tunable hyperparameter rather than as a principled design decision. This work provides a theoretical analysis of target fixing in tabular Q-learning through the lens of approximate dynamic programming. We view periodic Q-learning as a nested optimization scheme in which each outer iteration applies an inexact Bellman optimality operator, approximated by a generic inner loop optimizer. Rigorous theory yields a finite-time convergence analysis for the asynchronous sampling setting, specializing to stochastic gradient descent in the inner loop. Our results deliver an explicit characterization of the bias–variance trade-off induced by the target update period, showing how to optimally set this critical hyperparameter. We prove that constant target update schedules are suboptimal, incurring a logarithmic overhead in sample complexity that is entirely avoidable with adaptive schedules. Our analysis shows that the optimal target update frequency decreases geometrically over the course of the learning process."
draft: false
graphLabel: "Target Update Frequency"
graphDescription: "Weissmann et al. (2026). A finite-time theory of how often to update the target network in Q-learning, seen as nested optimization. Constant update periods are provably suboptimal, and adaptive schedules avoid the extra logarithmic cost."
graphEdges:
  - target: target-network
    label: analyzes
  - target: q-learning
    label: analyzes
  - target: rl-theory
    label: instance of
---
