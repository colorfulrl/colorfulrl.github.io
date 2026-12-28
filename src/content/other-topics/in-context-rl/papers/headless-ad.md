---
title: "In-Context Reinforcement Learning for Variable Action Spaces"
authors: ["Viacheslav Sinii", "Alexander Nikulin", "Vladislav Kurenkov", "Ilya Zisman", "Sergey Kolesnikov"]
year: 2023
venue: "ICML 2023"
arxiv: "https://arxiv.org/abs/2312.13327"
abstract: "Recently, it has been shown that transformers pre-trained on diverse datasets with multi-episode contexts can generalize to new reinforcement learning tasks in-context. A key limitation of previously proposed models is their reliance on a predefined action space size and structure. The introduction of a new action space often requires data re-collection and model re-training, which can be costly for some applications. In our work, we show that it is possible to mitigate this issue by proposing the Headless-AD model that, despite being trained only once, is capable of generalizing to discrete action spaces of variable size, semantic content and order. By experimenting with Bernoulli and contextual bandits, as well as a gridworld environment, we show that Headless-AD exhibits significant capability to generalize to action spaces it has never encountered, even outperforming specialized models trained for a specific set of actions on several environment configurations. Implementation is available at: https://github.com/corl-team/headless-ad."
graphLabel: "Headless-AD"
graphDescription: "Sinii et al. (2023). Handles action sets of new size and meaning by predicting random action embeddings."
draft: false
---
