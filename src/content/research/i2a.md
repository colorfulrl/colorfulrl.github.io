---
title: "Imagination-Augmented Agents for Deep Reinforcement Learning"
authors: ["Théophane Weber", "Sébastien Racanière", "David P. Reichert", "Lars Buesing", "Arthur Guez", "Danilo Jimenez Rezende", "Adria Puigdomènech Badia", "Oriol Vinyals", "Nicolas Heess", "Yujia Li", "Razvan Pascanu", "Peter Battaglia", "Demis Hassabis", "David Silver", "Daan Wierstra"]
year: 2017
venue: "NeurIPS 2017"
arxiv: "https://arxiv.org/abs/1707.06203"
abstract: "We introduce Imagination-Augmented Agents (I2As), a novel architecture for deep reinforcement learning combining model-free and model-based aspects. In contrast to most existing model-based reinforcement learning and planning methods, which prescribe how a model should be used to arrive at a policy, I2As learn to interpret predictions from a learned environment model to construct implicit plans in arbitrary ways, by using the predictions as additional context in deep policy networks. I2As show improved data efficiency, performance, and robustness to model misspecification compared to several baselines."
draft: false
graphLabel: "I2A"
graphDescription: "Weber et al. (2017). Imagination-Augmented Agents feed rollouts from a learned model into the policy network as extra context and let it learn how to interpret them, making the agent robust to an imperfect model."
graphEdges:
  - target: model-based-rl
    label: based on
  - target: model-free-rl
    label: combines with
  - target: world-models-concept
    label: uses
---
