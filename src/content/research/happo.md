---
title: "Trust Region Policy Optimisation in Multi-Agent Reinforcement Learning"
authors: ["Jakub Grudzien Kuba", "Ruiqing Chen", "Muning Wen", "Ying Wen", "Fanglei Sun", "Jun Wang", "Yaodong Yang"]
year: 2022
venue: "ICLR 2022"
arxiv: "https://arxiv.org/abs/2109.11251"
abstract: "Trust region methods rigorously enabled reinforcement learning (RL) agents to learn monotonically improving policies, leading to superior performance on a variety of tasks. Unfortunately, when it comes to multi-agent reinforcement learning (MARL), the property of monotonic improvement may not simply apply; this is because agents, even in cooperative games, could have conflicting directions of policy updates. As a result, achieving a guaranteed improvement on the joint policy where each agent acts individually remains an open challenge. In this paper, we extend the theory of trust region learning to MARL. Central to our findings are the multi-agent advantage decomposition lemma and the sequential policy update scheme. Based on these, we develop Heterogeneous-Agent Trust Region Policy Optimisation (HATPRO) and Heterogeneous-Agent Proximal Policy Optimisation (HAPPO) algorithms. Unlike many existing MARL algorithms, HATRPO/HAPPO do not need agents to share parameters, nor do they need any restrictive assumptions on decomposibility of the joint value function. Most importantly, we justify in theory the monotonic improvement property of HATRPO/HAPPO. We evaluate the proposed methods on a series of Multi-Agent MuJoCo and StarCraftII tasks. Results show that HATRPO and HAPPO significantly outperform strong baselines such as IPPO, MAPPO and MADDPG on all tested tasks, therefore establishing a new state of the art."
draft: false
graphLabel: "HATRPO / HAPPO"
graphDescription: "Kuba et al. (2022). Brings trust-region learning to cooperative MARL without parameter sharing: agents update one after another, and the joint policy improves monotonically in theory. Beats IPPO, MAPPO and MADDPG on Multi-Agent MuJoCo and StarCraft II."
graphEdges:
  - target: multi-agent-rl
    label: based on
  - target: trust-region
    label: extends
  - target: ctde
    label: uses
  - target: smac
    label: evaluated on
---
