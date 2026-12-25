---
title: "Multi-agent Reinforcement Learning in Sequential Social Dilemmas"
authors: ["Joel Z. Leibo", "Vinicius Zambaldi", "Marc Lanctot", "Janusz Marecki", "Thore Graepel"]
year: 2017
venue: "AAMAS 2017"
arxiv: "https://arxiv.org/abs/1702.03037"
abstract: "Matrix games like Prisoner's Dilemma have guided research on social dilemmas for decades. However, they necessarily treat the choice to cooperate or defect as an atomic action. In real-world social dilemmas these choices are temporally extended. Cooperativeness is a property that applies to policies, not elementary actions. We introduce sequential social dilemmas that share the mixed incentive structure of matrix game social dilemmas but also require agents to learn policies that implement their strategic intentions. We analyze the dynamics of policies learned by multiple self-interested independent learning agents, each using its own deep Q-network, on two Markov games we introduce here: 1. a fruit Gathering game and 2. a Wolfpack hunting game. We characterize how learned behavior in each domain changes as a function of environmental factors including resource abundance. Our experiments show how conflict can emerge from competition over shared resources and shed light on how the sequential nature of real world social dilemmas affects cooperation."
draft: false
graphLabel: "Sequential Social Dilemmas"
graphDescription: "Leibo et al. (2017). Extends matrix-game dilemmas to temporally extended Markov games (Gathering, Wolfpack). Independent deep Q-learners show how conflict or cooperation emerges as resource abundance changes."
graphEdges:
  - target: social-dilemmas
    label: introduces
  - target: multi-agent-rl
    label: based on
---
