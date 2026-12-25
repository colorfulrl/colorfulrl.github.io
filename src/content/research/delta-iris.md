---
title: "Efficient World Models with Context-Aware Tokenization"
authors: ["Vincent Micheli", "Eloi Alonso", "François Fleuret"]
year: 2024
venue: "ICML 2024"
arxiv: "https://arxiv.org/abs/2406.19320"
abstract: "Scaling up deep Reinforcement Learning (RL) methods presents a significant challenge. Following developments in generative modelling, model-based RL positions itself as a strong contender. Recent advances in sequence modelling have led to effective transformer-based world models, albeit at the price of heavy computations due to the long sequences of tokens required to accurately simulate environments. In this work, we propose Δ-IRIS, a new agent with a world model architecture composed of a discrete autoencoder that encodes stochastic deltas between time steps and an autoregressive transformer that predicts future deltas by summarizing the current state of the world with continuous tokens. In the Crafter benchmark, Δ-IRIS sets a new state of the art at multiple frame budgets, while being an order of magnitude faster to train than previous attention-based approaches. We release our code and models at https://github.com/vmicheli/delta-iris."
draft: false
graphLabel: "Δ-IRIS"
graphDescription: "Micheli et al. (2024). Encodes only the stochastic deltas between time steps, with continuous tokens summarizing the current state. State of the art on Crafter while training an order of magnitude faster than earlier attention-based world models."
graphEdges:
  - target: iris
    label: extends
  - target: transformer
    label: uses
  - target: model-based-rl
    label: based on
  - target: crafter
    label: evaluated on
---
