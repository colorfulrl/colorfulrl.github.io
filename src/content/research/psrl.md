---
title: "(More) Efficient Reinforcement Learning via Posterior Sampling"
authors: ["Ian Osband", "Daniel Russo", "Benjamin Van Roy"]
year: 2013
venue: "NeurIPS 2013"
arxiv: "https://arxiv.org/abs/1306.0940"
abstract: "Most provably-efficient learning algorithms introduce optimism about poorly-understood states and actions to encourage exploration. We study an alternative approach for efficient exploration, posterior sampling for reinforcement learning (PSRL). This algorithm proceeds in repeated episodes of known duration. At the start of each episode, PSRL updates a prior distribution over Markov decision processes and takes one sample from this posterior. PSRL then follows the policy that is optimal for this sample during the episode. The algorithm is conceptually simple, computationally efficient and allows an agent to encode prior knowledge in a natural way. We establish an O(τS √(AT)) bound on the expected regret, where T is time, τ is the episode length and S and A are the cardinalities of the state and action spaces. This bound is one of the first for an algorithm not based on optimism, and close to the state of the art for any reinforcement learning algorithm. We show through simulation that PSRL significantly outperforms existing algorithms with similar regret bounds."
draft: false
graphLabel: "PSRL"
graphDescription: "Osband et al. (2013). Posterior sampling for RL: each episode, sample one MDP from the posterior and follow its optimal policy. Efficient exploration with regret bounds and without optimism."
graphEdges:
  - target: rl-theory
    label: based on
  - target: exploration
    label: based on
  - target: epistemic-uncertainty
    label: uses
  - target: model-based-rl
    label: based on
---
