---
title: "Ergodic Risk Measures: Towards a Risk-Aware Foundation for Continual Reinforcement Learning"
authors: ["Juan Rojas", "Chi-Guhn Lee"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2510.02945"
abstract: "Continual reinforcement learning (continual RL) seeks to formalize the notions of lifelong learning and endless adaptation in RL. In particular, the aim of continual RL is to develop RL agents that can maintain a careful balance between retaining useful information and adapting to new situations. To date, continual RL has been explored almost exclusively through the lens of risk-neutral decision-making, in which the agent aims to optimize the expected long-run performance. In this work, we present the first formal theoretical treatment of continual RL through the lens of risk-aware decision-making, in which the behaviour of the agent is directed towards optimizing a measure of long-run performance beyond the mean. In particular, we show that the classical theory of risk measures, widely used as a theoretical foundation in non-continual risk-aware RL, is, in its current form, incompatible with continual learning. Then, building on this insight, we extend risk measure theory into the continual setting by introducing a new class of ergodic risk measures, and showing that it is compatible with continual learning. Finally, we provide a case study of continual risk-aware learning, along with empirical results, which show the intuitive appeal of ergodic risk measures in continual settings."
draft: false
graphLabel: "Ergodic Risk Measures"
graphDescription: "Rojas & Lee (2026). The first formal treatment of continual RL with risk-aware goals. Classical risk measures turn out to be incompatible with continual learning, so the authors define ergodic risk measures that are compatible."
graphEdges:
  - target: continual-rl
    label: formalizes
  - target: safe-rl
    label: related to
  - target: continual-rl-definition
    label: related to
---
