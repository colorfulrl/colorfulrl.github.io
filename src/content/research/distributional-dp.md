---
title: "Optimizing Return Distributions with Distributional Dynamic Programming"
authors: ["Bernardo Ávila Pires", "Mark Rowland", "Diana Borsa", "Zhaohan Guo", "Khimya Khetarpal", "Andre Barreto", "David Abel", "R{{\\&amp;#x27;e}}mi Munos", "Will Dabney"]
year: 2026
venue: "ICML 2026"
arxiv: "https://www.jmlr.org/papers/volume26/25-0210/25-0210.pdf"
abstract: "We introduce distributional dynamic programming (DP) methods for optimizing statistical functionals of the return distribution, with standard reinforcement learning as a special case. Previous distributional DP methods could optimize the same class of expected utilities as classic DP. To go beyond, we combine distributional DP with stock augmentation, a technique previously introduced for classic DP in the context of risk-sensitive RL, where the MDP state is augmented with a statistic of the rewards obtained since the first time step. We find that a number of recently studied problems can be formulated as stock-augmented return distribution optimization, and we show that we can use distributional DP to solve them. We analyze distributional value and policy iteration, with bounds and a study of what objectives these distributional DP methods can or cannot optimize. We describe a number of applications outlining how to use distributional DP to solve different stock-augmented return distribution optimization problems, for example maximizing conditional value-at-risk, and homeostatic regulation. To highlight the practical potential of stock-augmented return distribution optimization and distributional DP, we introduce an agent that combines DQN and the core ideas of distributional DP, and empirically evaluate it for solving instances of the applications discussed."
draft: false
graphLabel: "Distributional DP"
graphDescription: "Ávila Pires et al. (2026). Uses dynamic programming over return distributions, with the state augmented by past rewards, to optimize objectives beyond expected utility such as CVaR or keeping a quantity in balance. Clarifies what these methods can and cannot optimize."
graphEdges:
  - target: distributional-rl
    label: formalizes
  - target: rl-theory
    label: instance of
  - target: c51
    label: related to
---
