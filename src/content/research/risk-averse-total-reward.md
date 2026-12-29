---
title: "Risk-Averse Total-Reward Reinforcement Learning"
authors: ["Xihong Su", "Jia Lin Hau", "Gersi Doko", "Kishan Panaganti", "Marek Petrik"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=Ak4tP0vvna"
abstract: "Risk-averse total-reward Markov Decision Processes (MDPs) offer a promising framework for modeling and solving undiscounted infinite-horizon objectives. Existing model-based algorithms for risk measures like the entropic risk measure (ERM) and entropic value-at-risk (EVaR) are effective in small problems, but require full access to transition probabilities. We propose a Q-learning algorithm to compute the optimal stationary policy for total-reward ERM and EVaR objectives with strong convergence and performance guarantees. The algorithm and its optimality are made possible by ERM's dynamic consistency and elicitability. Our numerical results on tabular domains demonstrate quick and reliable convergence of the proposed Q-learning algorithm to the optimal risk-averse value function."
draft: false
graphLabel: "Risk-Averse Total Reward"
graphDescription: "Su et al. (2025). A convergent Q-learning algorithm for total-reward objectives under entropic risk measures, with no need for transition probabilities."
graphEdges:
  - target: safe-rl
    label: related to
  - target: rl-theory
    label: related to
  - target: value-based
    label: extends
---
