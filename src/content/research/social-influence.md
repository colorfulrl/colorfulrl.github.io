---
title: "Social Influence as Intrinsic Motivation for Multi-Agent Deep Reinforcement Learning"
authors: ["Natasha Jaques", "Angeliki Lazaridou", "Edward Hughes", "Caglar Gulcehre", "Pedro A. Ortega", "DJ Strouse", "Joel Z. Leibo", "Nando de Freitas"]
year: 2019
venue: "ICML 2019"
arxiv: "https://arxiv.org/abs/1810.08647"
abstract: "We propose a unified mechanism for achieving coordination and communication in Multi-Agent Reinforcement Learning (MARL), through rewarding agents for having causal influence over other agents' actions. Causal influence is assessed using counterfactual reasoning. At each timestep, an agent simulates alternate actions that it could have taken, and computes their effect on the behavior of other agents. Actions that lead to bigger changes in other agents' behavior are considered influential and are rewarded. We show that this is equivalent to rewarding agents for having high mutual information between their actions. Empirical results demonstrate that influence leads to enhanced coordination and communication in challenging social dilemma environments, dramatically increasing the learning curves of the deep RL agents, and leading to more meaningful learned communication protocols. The influence rewards for all agents can be computed in a decentralized way by enabling agents to learn a model of other agents using deep neural networks. In contrast, key previous works on emergent communication in the MARL setting were unable to learn diverse policies in a decentralized manner and had to resort to centralized training. Consequently, the influence reward opens up a window of new opportunities for research in this area."
draft: false
graphLabel: "Social Influence"
graphDescription: "Jaques et al. (2019). Rewards an agent for having causal influence over other agents' actions, assessed with counterfactual reasoning. Improves coordination and communication in social dilemmas and can be trained in a decentralized way."
graphEdges:
  - target: multi-agent-rl
    label: based on
  - target: social-dilemmas
    label: addresses
  - target: intrinsic-motivation
    label: uses
  - target: causal-rl
    label: uses
---
