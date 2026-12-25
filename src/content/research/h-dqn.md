---
title: "Hierarchical Deep Reinforcement Learning: Integrating Temporal Abstraction and Intrinsic Motivation"
authors: ["Tejas D. Kulkarni", "Karthik R. Narasimhan", "Ardavan Saeedi", "Joshua B. Tenenbaum"]
year: 2016
venue: "NeurIPS 2016"
arxiv: "https://arxiv.org/abs/1604.06057"
abstract: "Learning goal-directed behavior in environments with sparse feedback is a major challenge for reinforcement learning algorithms. The primary difficulty arises due to insufficient exploration, resulting in an agent being unable to learn robust value functions. Intrinsically motivated agents can explore new behavior for its own sake rather than to directly solve problems. Such intrinsic behaviors could eventually help the agent solve tasks posed by the environment. We present hierarchical-DQN (h-DQN), a framework to integrate hierarchical value functions, operating at different temporal scales, with intrinsically motivated deep reinforcement learning. A top-level value function learns a policy over intrinsic goals, and a lower-level function learns a policy over atomic actions to satisfy the given goals. h-DQN allows for flexible goal specifications, such as functions over entities and relations. This provides an efficient space for exploration in complicated environments. We demonstrate the strength of our approach on two problems with very sparse, delayed feedback: (1) a complex discrete stochastic decision process, and (2) the classic ATARI game 'Montezuma's Revenge'."
draft: false
graphLabel: "h-DQN"
graphDescription: "Kulkarni et al. (2016). Two-level DQN: a top-level value function picks intrinsic goals and a lower level learns the actions that satisfy them. An early deep HRL agent that made progress on Montezuma's Revenge."
graphEdges:
  - target: hierarchical-rl
    label: based on
  - target: intrinsic-motivation
    label: uses
  - target: temporal-abstraction
    label: uses
  - target: dqn
    label: extends
  - target: sparse-reward
    label: addresses
  - target: atari
    label: evaluated on
---
