---
title: "Transformer-based World Models Are Happy With 100k Interactions"
authors: ["Jan Robine", "Marc Höftmann", "Tobias Uelwer", "Stefan Harmeling"]
year: 2023
venue: "ICLR 2023"
arxiv: "https://arxiv.org/abs/2303.07109"
abstract: "Deep neural networks have been successful in many reinforcement learning settings. However, compared to human learners they are overly data hungry. To build a sample-efficient world model, we apply a transformer to real-world episodes in an autoregressive manner: not only the compact latent states and the taken actions but also the experienced or predicted rewards are fed into the transformer, so that it can attend flexibly to all three modalities at different time steps. The transformer allows our world model to access previous states directly, instead of viewing them through a compressed recurrent state. By utilizing the Transformer-XL architecture, it is able to learn long-term dependencies while staying computationally efficient. Our transformer-based world model (TWM) generates meaningful, new experience, which is used to train a policy that outperforms previous model-free and model-based reinforcement learning algorithms on the Atari 100k benchmark."
draft: false
graphLabel: "TWM"
graphDescription: "Robine et al. (2023). Transformer-based world model using Transformer-XL over latent states, actions and rewards, giving direct access to past states instead of a compressed recurrent state. Strong results on Atari 100k."
graphEdges:
  - target: transformer
    label: uses
  - target: sequence-modeling
    label: based on
  - target: model-based-rl
    label: based on
  - target: iris
    label: related to
  - target: atari
    label: evaluated on
---
