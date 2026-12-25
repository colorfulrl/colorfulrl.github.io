---
title: "Exploration in Approximate Hyper-State Space for Meta Reinforcement Learning"
authors: ["Luisa Zintgraf", "Leo Feng", "Cong Lu", "Maximilian Igl", "Kristian Hartikainen", "Katja Hofmann", "Shimon Whiteson"]
year: 2021
venue: "ICML 2021"
arxiv: "https://arxiv.org/abs/2010.01062"
abstract: "To rapidly learn a new task, it is often essential for agents to explore efficiently -- especially when performance matters from the first timestep. One way to learn such behaviour is via meta-learning. Many existing methods however rely on dense rewards for meta-training, and can fail catastrophically if the rewards are sparse. Without a suitable reward signal, the need for exploration during meta-training is exacerbated. To address this, we propose HyperX, which uses novel reward bonuses for meta-training to explore in approximate hyper-state space (where hyper-states represent the environment state and the agent's task belief). We show empirically that HyperX meta-learns better task-exploration and adapts more successfully to new tasks than existing methods."
draft: false
graphLabel: "HyperX"
graphDescription: "Zintgraf et al. (2021). Adds reward bonuses that explore approximate hyper-states, meaning environment state plus task belief, during meta-training. Fixes the failure of Bayes-adaptive methods on sparse-reward tasks."
graphEdges:
  - target: varibad
    label: improves
  - target: bamdp
    label: based on
  - target: meta-exploration
    label: addresses
  - target: sparse-reward
    label: addresses
---
