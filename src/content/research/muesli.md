---
title: "Muesli: Combining Improvements in Policy Optimization"
authors: ["Matteo Hessel", "Ivo Danihelka", "Fabio Viola", "Arthur Guez", "Simon Schmitt", "Laurent Sifre", "Theophane Weber", "David Silver", "Hado van Hasselt"]
year: 2021
venue: "ICML 2021"
arxiv: "https://arxiv.org/abs/2104.06159"
abstract: "We propose a novel policy update that combines regularized policy optimization with model learning as an auxiliary loss. The update (henceforth Muesli) matches MuZero's state-of-the-art performance on Atari. Notably, Muesli does so without using deep search: it acts directly with a policy network and has computation speed comparable to model-free baselines. The Atari results are complemented by extensive ablations, and by additional results on continuous control and 9x9 Go."
draft: false
graphLabel: "Muesli"
graphDescription: "Hessel et al. (2021). Combines regularized policy optimization with model learning as an auxiliary loss. Matches MuZero on Atari without deep search, at a computation speed comparable to model-free agents."
graphEdges:
  - target: muzero
    label: simplifies
  - target: auxiliary-tasks
    label: uses
  - target: value-equivalence
    label: uses
  - target: atari
    label: evaluated on
---
