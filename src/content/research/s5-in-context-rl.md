---
title: "Structured State Space Models for In-Context Reinforcement Learning"
authors: ["Chris Lu", "Yannick Schroecker", "Albert Gu", "Emilio Parisotto", "Jakob Foerster", "Satinder Singh", "Feryal Behbahani"]
year: 2023
venue: "NeurIPS 2023"
arxiv: "https://arxiv.org/abs/2303.03982"
abstract: "Structured state space sequence (S4) models have recently achieved state-of-the-art performance on long-range sequence modeling tasks. These models also have fast inference speeds and parallelisable training, making them potentially useful in many reinforcement learning settings. We propose a modification to a variant of S4 that enables us to initialise and reset the hidden state in parallel, allowing us to tackle reinforcement learning tasks. We show that our modified architecture runs asymptotically faster than Transformers in sequence length and performs better than RNN's on a simple memory-based task. We evaluate our modified architecture on a set of partially-observable environments and find that, in practice, our model outperforms RNN's while also running over five times faster. Then, by leveraging the model's ability to handle long-range sequences, we achieve strong performance on a challenging meta-learning task in which the agent is given a randomly-sampled continuous control environment, combined with a randomly-sampled linear projection of the environment's observations and actions. Furthermore, we show the resulting model can adapt to out-of-distribution held-out tasks. Overall, the results presented in this paper show that structured state space models are fast and performant for in-context reinforcement learning tasks. We provide code at https://github.com/luchris429/popjaxrl."
draft: false
graphLabel: "S5 for In-Context RL"
graphDescription: "Lu et al. (2023). Modifies structured state space models so hidden states can be reset in parallel, then uses them for memory-based RL. Faster than RNNs, strong on long memory, and adapts to held-out tasks."
graphEdges:
  - target: in-context-rl
    label: based on
  - target: pomdp
    label: addresses
  - target: sequence-modeling
    label: uses
---
