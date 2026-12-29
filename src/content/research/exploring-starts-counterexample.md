---
title: "Exploring Starts Are Not Enough: Counterexamples and a Fix for Monte Carlo Exploring Starts"
authors: ["Octave Oliviers", "Glenn Vinnicombe"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2606.15247"
abstract: "The asymptotic behaviour of Monte Carlo Exploring Starts (MCES) is a long-standing open question in reinforcement learning, even in the tabular setting. We investigate the convergence properties of tabular MCES through examples of persistent suboptimal behaviour. This paper presents new counterexamples for both initial-visit and first-visit MCES and gives a convergence-restoring modification for the initial-visit case. We demonstrate by simulation that stable suboptimal solutions may exist for initial-visit MCES with sample-average updates even when greedy actions are updated more often than non-greedy actions on average. However, scaling learning rates inversely to update frequencies on a state-by-state basis guarantees convergence to optimality. The normalisation requires only conditional action probabilities, avoiding knowledge of the state-sampling distribution. For first-visit MCES with sample-average updates, we show by simulation and by proof that, with positive probability, solutions can also remain trapped away from the optimal action values. This settles a fundamental open problem and shows that exploring starts alone do not guarantee convergence to optimality. More broadly, these results highlight that convergence depends critically on the relative size and frequency of updates applied to different actions, making the choice of learning rates and the balance between exploration and exploitation central to the analysis of MCES and the implementation of scalable Monte Carlo control methods."
draft: false
graphLabel: "Exploring Starts Fail"
graphDescription: "Oliviers & Vinnicombe (2026). Settles an old open question on tabular Monte Carlo Exploring Starts: with sample-average updates, first-visit learning can stay trapped away from the optimal values with positive probability. Scaling learning rates by update frequency restores convergence in the initial-visit case."
graphEdges:
  - target: value-based
    label: analyzes
  - target: sutton-barto
    label: related to
  - target: rl-theory
    label: instance of
---
