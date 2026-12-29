---
title: "A Principled Path to Fitted Distributional Evaluation"
authors: ["Sungee Hong", "Jiayi Wang", "Zhengling Qi", "Raymond K. W. Wong"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=Gte3F0ONhr"
abstract: "In reinforcement learning, distributional off-policy evaluation (OPE) focuses on estimating the return distribution of a target policy using offline data collected under a different policy. This work focuses on extending the widely used fitted Q-evaluation—developed for expectation-based reinforcement learning—to the distributional OPE setting. We refer to this extension as fitted distributional evaluation (FDE). While only a few related approaches exist, there remains no unified framework for designing FDE methods. To fill this gap, we present a set of guiding principles for constructing theoretically grounded FDE methods. Building on these principles, we develop several new FDE methods with convergence analysis and provide theoretical justification for existing methods, even in non-tabular environments. Extensive experiments, including simulations on linear quadratic regulators and Atari games, demonstrate the superior performance of the FDE methods."
draft: false
graphLabel: "Fitted Distributional Evaluation"
graphDescription: "Hong et al. (2025). Gives guiding principles for extending fitted Q-evaluation to full return distributions, with convergence analysis."
graphEdges:
  - target: distributional-rl
    label: extends
  - target: off-policy-learning
    label: related to
  - target: rl-theory
    label: related to
  - target: atari
    label: evaluated on
---
