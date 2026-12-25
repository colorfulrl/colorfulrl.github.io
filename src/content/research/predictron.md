---
title: "The Predictron: End-To-End Learning and Planning"
authors: ["David Silver", "Hado van Hasselt", "Matteo Hessel", "Tom Schaul", "Arthur Guez", "Tim Harley", "Gabriel Dulac-Arnold", "David Reichert", "Neil Rabinowitz", "Andre Barreto", "Thomas Degris"]
year: 2017
venue: "ICML 2017"
arxiv: "https://arxiv.org/abs/1612.08810"
abstract: "One of the key challenges of artificial intelligence is to learn models that are effective in the context of planning. In this document we introduce the predictron architecture. The predictron consists of a fully abstract model, represented by a Markov reward process, that can be rolled forward multiple \"imagined\" planning steps. Each forward pass of the predictron accumulates internal rewards and values over multiple planning depths. The predictron is trained end-to-end so as to make these accumulated values accurately approximate the true value function. We applied the predictron to procedurally generated random mazes and a simulator for the game of pool. The predictron yielded significantly more accurate predictions than conventional deep neural network architectures."
draft: false
graphLabel: "Predictron"
graphDescription: "Silver et al. (2017). A fully abstract model that is rolled forward in imagination and trained end to end so that its accumulated values match the true value function. A direct ancestor of MuZero."
graphEdges:
  - target: value-equivalence
    label: precursor of
  - target: model-based-rl
    label: based on
  - target: muzero
    label: inspires
---
