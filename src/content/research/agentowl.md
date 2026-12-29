---
title: "Joint Learning of Hierarchical Neural Options and Abstract World Model"
authors: ["Top Piriyakulkij", "Wolfgang Lehrach", "Kevin Ellis", "Kevin Murphy"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2602.02799"
abstract: "Building agents that can perform new skills by composing existing skills is a long-standing goal of AI agent research. Towards this end, we investigate how to efficiently acquire a sequence of skills, formalized as hierarchical neural options. However, existing model-free hierarchical reinforcement algorithms need a lot of data. We propose a novel method, which we call \"AgentOWL\" (Option and World model Learning), that jointly learns — in a sample efficient way — an abstract world model (abstracting across both states and time) and a set of neural options. We show, on a subset of Object-Centric Atari games and a simulated robotic block stacking environment, that our method can learn more skills using less data than baseline methods and possesses learning and generalization capabilities that the baselines do not have."
draft: false
graphLabel: "AgentOWL"
graphDescription: "Piriyakulkij et al. (2026). Jointly learns an abstract world model, abstract in both state and time, and a set of hierarchical neural options. Learns more skills from less data than baselines on object-centric Atari games and simulated block stacking."
graphEdges:
  - target: hierarchical-rl
    label: instance of
  - target: model-based-rl
    label: instance of
  - target: options-framework
    label: uses
  - target: atari
    label: evaluated on
---
