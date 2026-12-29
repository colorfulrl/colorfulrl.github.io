---
title: "Hadamard Representation: Scaffolding Performance Across Model-free RL"
authors: ["Jacob Eeuwe Kooi", "Zhao Yang", "Mark Hoogendoorn", "Vincent Francois-Lavet"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2406.09079"
abstract: "Deep reinforcement learning agents progressively lose representational capacity during training: neurons become dormant, removing active capacity from the network, and effective rank collapses, leaving surviving neurons redundant. Existing remedies such as periodic resets, and special neural network architectures, are largely algorithm- or domain-specific. We propose a simple architectural fix, the Hadamard Representation (HR), which replaces a standard hidden layer with the element-wise product of two independently parameterized layers. HR operates through two complementary mechanisms. First, it reduces the probability of a neuron becoming dormant, which is particularly valuable for continuously differentiable activations such as tanh: unlike dormant ReLU neurons, which are effectively pruned, saturated tanh neurons silently corrupt downstream layers by turning their outgoing weights into fixed biases. Second, independently of dormancy, the multiplicative structure captures richer feature interactions and increases effective rank without widening the layer. We evaluate HR across five algorithms and three domains: DQN, PPO, and PQN on pixel-based discrete-action Atari, SimbaV2 on state-based continuous control, and MR.Q on visual continuous control. HR consistently improves performance over the strong baselines without any hyperparameter tuning, and gains persist against parameter-matched wider variants, ruling out parameter count as an alternative explanation."
draft: false
graphLabel: "Hadamard Rep."
graphDescription: "Kooi et al. (2026). Replaces a hidden layer with the element-wise product of two layers. This lowers the chance of dormant neurons and raises effective rank without widening the network. Tested with five algorithms including DQN, PPO and PQN."
graphEdges:
  - target: plasticity
    label: addresses
  - target: dormant-neuron
    label: related to
  - target: atari
    label: evaluated on
---
