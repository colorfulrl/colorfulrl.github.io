---
title: "What Matters In On-Policy Reinforcement Learning? A Large-Scale Empirical Study"
authors: ["Marcin Andrychowicz", "Anton Raichuk", "Piotr Stańczyk", "Manu Orsini", "Sertan Girgin", "Raphael Marinier", "Léonard Hussenot", "Matthieu Geist", "Olivier Pietquin", "Marcin Michalski", "Sylvain Gelly", "Olivier Bachem"]
year: 2021
venue: "ICLR 2021"
arxiv: "https://arxiv.org/abs/2006.05990"
abstract: "In recent years, on-policy reinforcement learning (RL) has been successfully applied to many different continuous control tasks. While RL algorithms are often conceptually simple, their state-of-the-art implementations take numerous low- and high-level design decisions that strongly affect the performance of the resulting agents. Those choices are usually not extensively discussed in the literature, leading to discrepancy between published descriptions of algorithms and their implementations. This makes it hard to attribute progress in RL and slows down overall progress [Engstrom'20]. As a step towards filling that gap, we implement >50 such \"choices\" in a unified on-policy RL framework, allowing us to investigate their impact in a large-scale empirical study. We train over 250'000 agents in five continuous control environments of different complexity and provide insights and practical recommendations for on-policy training of RL agents."
draft: false
graphLabel: "What Matters On-Policy"
graphDescription: "Andrychowicz et al. (2021). Implements more than 50 design choices in one on-policy framework and trains over 250,000 agents to measure their effect. Gives practical recommendations for PPO-style training."
graphEdges:
  - target: ppo
    label: analyzes
  - target: rigorous-evaluation
    label: based on
  - target: mujoco
    label: evaluated on
---
