---
title: "Commit to the Bit: Reactive Reinforcement Learning Done Right"
authors: ["Onno Eberhard", "Claire Vernade", "Michael Muehlebach"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=DdNgzQfYE3"
abstract: "Reinforcement learning algorithms are commonly analyzed (and designed) under the Markov assumption. This is unrealistic, as most environments encountered in practice are either partially observable, or require function approximation that restricts the agent to access non-Markovian state features. We consider the problem of learning an optimal reactive policy in a finite environment with deterministic observations (or equivalently, hard state aggregation). We introduce a new algorithm, Committed Q-learning, and prove almost-sure convergence to the optimal reactive policy under an intuitive assumption we call rewire-robustness. This assumption is strictly weaker than the q_*-realizability condition used in prior work. Our algorithm is a variant of classical Q-learning in which the behavior policy commits to a single action upon entering a feature, and only resamples actions when the observed feature changes. A crucial part of our analysis is the introduction of quasi-Markov environments."
draft: false
graphLabel: "Committed Q-Learning"
graphDescription: "Eberhard et al. (2026). A provably convergent Q-learning variant for agents that see only features, not full states: commit to one action when entering a feature and choose again only when the observed feature changes."
graphEdges:
  - target: q-learning
    label: extends
  - target: pomdp
    label: addresses
  - target: rl-theory
    label: instance of
---
