---
title: "Sample Efficient Actor-Critic with Experience Replay"
authors: ["Ziyu Wang", "Victor Bapst", "Nicolas Heess", "Volodymyr Mnih", "Remi Munos", "Koray Kavukcuoglu", "Nando de Freitas"]
year: 2016
venue: "ICLR 2017"
arxiv: "https://arxiv.org/abs/1611.01224"
abstract: "This paper presents an actor-critic deep reinforcement learning agent with experience replay that is stable, sample efficient, and performs remarkably well on challenging environments, including the discrete 57-game Atari domain and several continuous control problems. To achieve this, the paper introduces several innovations, including truncated importance sampling with bias correction, stochastic dueling network architectures, and a new trust region policy optimization method."
draft: false
graphLabel: "ACER"
graphDescription: "Wang et al. (2017). Makes actor-critic work with experience replay through truncated importance sampling with bias correction, stochastic dueling networks and an efficient trust-region update. Tested on 57 Atari games and continuous control."
graphEdges:
  - target: actor-critic
    label: based on
  - target: a3c
    label: extends
  - target: retrace
    label: uses
  - target: experience-replay
    label: uses
  - target: trust-region
    label: uses
  - target: atari
    label: evaluated on
---
