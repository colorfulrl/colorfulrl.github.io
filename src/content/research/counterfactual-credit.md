---
title: "Counterfactual Credit Assignment in Model-Free Reinforcement Learning"
authors: ["Thomas Mesnard", "Théophane Weber", "Fabio Viola", "Shantanu Thakoor", "Alaa Saade", "Anna Harutyunyan", "Will Dabney", "Tom Stepleton", "Nicolas Heess", "Arthur Guez", "Éric Moulines", "Marcus Hutter", "Lars Buesing", "Rémi Munos"]
year: 2021
venue: "ICML 2021"
arxiv: "https://arxiv.org/abs/2011.09464"
abstract: "Credit assignment in reinforcement learning is the problem of measuring an action's influence on future rewards. In particular, this requires separating skill from luck, i.e. disentangling the effect of an action on rewards from that of external factors and subsequent actions. To achieve this, we adapt the notion of counterfactuals from causality theory to a model-free RL setup. The key idea is to condition value functions on future events, by learning to extract relevant information from a trajectory. We formulate a family of policy gradient algorithms that use these future-conditional value functions as baselines or critics, and show that they are provably low variance. To avoid the potential bias from conditioning on future information, we constrain the hindsight information to not contain information about the agent's actions. We demonstrate the efficacy and validity of our algorithm on a number of illustrative and challenging problems."
draft: false
graphLabel: "Counterfactual Credit"
graphDescription: "Mesnard et al. (2021). Separates skill from luck by conditioning baselines on future information that says nothing about the agent's own action. Provably low variance and unbiased."
graphEdges:
  - target: credit-assignment
    label: addresses
  - target: causal-rl
    label: uses
  - target: policy-gradient
    label: improves
---
