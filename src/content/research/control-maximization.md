---
title: "Unifying Goal-Conditioned RL and Unsupervised Skill Learning via Control-Maximization"
authors: ["Alireza Modirshanechi", "Benjamin Eysenbach", "Peter Dayan", "Eric Schulz"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=MHeZHmPRnt"
abstract: "Unsupervised pretraining has driven empirical advances in goal-conditioned reinforcement learning (GCRL), but its theoretical foundations remain poorly understood. In particular, an influential class of methods, mutual information skill learning (MISL), discovers behaviorally diverse skills that can later be used for downstream goal-reaching. However, it remains a theoretical mystery why skills learned through MISL should support goal-reaching. A subtle challenge is that both GCRL and MISL are umbrella terms: Different GCRL tasks use distinct criteria for measuring goal-reaching performance, while different MISL methods optimize distinct notions of behavioral diversity. We address this challenge and unify GCRL and MISL as instances of control maximization. We identify three canonical GCRL formulations and prove that they are fundamentally inequivalent: They can induce incompatible optimal policies even in the same environment. Nevertheless, they all share a common interpretation: A well-performing goal-conditioned policy is one whose future trajectory is highly sensitive to the commanded goal, with the precise notion of sensitivity determined by the GCRL formulation. Noting that MISL objectives can be understood as measures of skill sensitivity akin to goal sensitivity, we show that MISL objectives are bounded by formulation-specific downstream goal sensitivities. These bounds establish a precise correspondence between MISL methods and downstream GCRL tasks: For every GCRL formulation, there exists a matching MISL objective for which more diverse skills afford greater downstream goal sensitivity. Our results thus lay a theoretical foundation for RL pretraining and have important practical implications, such as suggesting which pretraining objectives to use when a user cares about a specific class of downstream tasks."
draft: false
graphLabel: "Control Maximization"
graphDescription: "Modirshanechi et al. (2026). Unifies goal-conditioned RL and mutual-information skill learning as two forms of control maximization. Shows that three standard goal-reaching objectives are not equivalent, yet all reward trajectories that are highly sensitive to the commanded goal."
graphEdges:
  - target: goal-conditioned-rl
    label: formalizes
  - target: skill-discovery
    label: formalizes
  - target: diayn
    label: related to
  - target: metra
    label: related to
---
