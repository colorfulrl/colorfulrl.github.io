---
title: "Deep Exploration via Bootstrapped DQN"
authors: ["Ian Osband", "Charles Blundell", "Alexander Pritzel", "Benjamin Van Roy"]
year: 2016
venue: "NeurIPS 2016"
arxiv: "https://arxiv.org/abs/1602.04621"
abstract: "Efficient exploration in complex environments remains a major challenge for reinforcement learning. We propose bootstrapped DQN, a simple algorithm that explores in a computationally and statistically efficient manner through use of randomized value functions. Unlike dithering strategies such as epsilon-greedy exploration, bootstrapped DQN carries out temporally-extended (or deep) exploration; this can lead to exponentially faster learning. We demonstrate these benefits in complex stochastic MDPs and in the large-scale Arcade Learning Environment. Bootstrapped DQN substantially improves learning times and performance across most Atari games."
draft: false
graphLabel: "Bootstrapped DQN"
graphDescription: "Osband et al. (2016). Trains several Q-heads on bootstrapped data and follows one sampled head per episode, giving temporally extended 'deep' exploration instead of epsilon-greedy dithering. The base for ensemble-based uncertainty in deep RL."
graphEdges:
  - target: exploration
    label: based on
  - target: epistemic-uncertainty
    label: models
  - target: dqn
    label: extends
  - target: value-based
    label: based on
  - target: atari
    label: evaluated on
---
