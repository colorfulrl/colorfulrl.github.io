---
title: "Overestimation, Overfitting, and Plasticity in Actor-Critic: the Bitter Lesson of Reinforcement Learning"
authors: ["Michal Nauman", "Michał Bortkiewicz", "Piotr Miłoś", "Tomasz Trzciński", "Mateusz Ostaszewski", "Marek Cygan"]
year: 2024
venue: "ICML 2024"
arxiv: "https://arxiv.org/abs/2403.00514"
abstract: "Recent advancements in off-policy Reinforcement Learning (RL) have significantly improved sample efficiency, primarily due to the incorporation of various forms of regularization that enable more gradient update steps than traditional agents. However, many of these techniques have been tested in limited settings, often on tasks from single simulation benchmarks and against well-known algorithms rather than a range of regularization approaches. This limits our understanding of the specific mechanisms driving RL improvements. To address this, we implemented over 60 different off-policy agents, each integrating established regularization techniques from recent state-of-the-art algorithms. We tested these agents across 14 diverse tasks from 2 simulation benchmarks, measuring training metrics related to overestimation, overfitting, and plasticity loss -- issues that motivate the examined regularization techniques. Our findings reveal that while the effectiveness of a specific regularization setup varies with the task, certain combinations consistently demonstrate robust and superior performance. Notably, a simple Soft Actor-Critic agent, appropriately regularized, reliably finds a better-performing policy within the training regime, which previously was achieved mainly through model-based approaches."
draft: false
graphLabel: "Bitter Lesson of Actor-Critic"
graphDescription: "Nauman et al. (2024). Tests over 60 off-policy agents on 14 tasks, measuring overestimation, overfitting and plasticity loss. A well-regularized SAC reaches results previously achieved mainly by model-based methods."
graphEdges:
  - target: rigorous-evaluation
    label: instance of
  - target: plasticity
    label: analyzes
  - target: actor-critic
    label: analyzes
  - target: sac
    label: uses
  - target: dm-control
    label: evaluated on
  - target: meta-world
    label: evaluated on
  - target: bro
    label: precursor to
---
