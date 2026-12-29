---
title: "A Theoretical Justification for Asymmetric Actor-Critic Algorithms"
authors: ["Gaspard Lambrechts", "Damien Ernst", "Aditya Mahajan"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=F1yANMCnAn"
abstract: "In reinforcement learning for partially observable environments, many successful algorithms have been developed within the asymmetric learning paradigm. This paradigm leverages additional state information available at training time for faster learning. Although the proposed learning objectives are usually theoretically sound, these methods still lack a precise theoretical justification for their potential benefits. We propose such a justification for asymmetric actor-critic algorithms with linear function approximators by adapting a finite-time convergence analysis to this setting. The resulting finite-time bound reveals that the asymmetric critic eliminates error terms arising from aliasing in the agent state."
draft: false
graphLabel: "Why Asymmetric Critics Help"
graphDescription: "Lambrechts et al. (2025). Shows in a finite-time bound that a critic with access to the state removes the error caused by aliased agent states."
graphEdges:
  - target: actor-critic
    label: explains
  - target: pomdp
    label: addresses
  - target: rl-theory
    label: related to
---
