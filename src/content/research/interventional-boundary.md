---
title: "Discovering What You Can Control: Interventional Boundary Discovery for Reinforcement Learning"
authors: ["Jiaxin Liu", "Anzhe Cheng", "Paul Bogdan"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2603.18257"
abstract: "When an RL agent's observations contain distractors driven by the same confounders as its true state, observational data alone cannot identify which dimensions the agent controls. In our benchmarks, even state-conditioned observational selectors can collapse when distractors mimic controllable state variables. We propose Interventional Boundary Discovery (IBD), which treats the agent's own action channel as a source of randomized interventions: randomizing actions implements an interventional contrast, and per-dimension two-sample tests with FDR correction produce a binary mask over observation dimensions. Across 12 continuous-control settings with up to 100 distractors, IBD matches oracle return in 11 of 12 settings, while observational baselines including mutual information, state-conditioned forward models, and gradient-based sensitivity often underperform simply passing the full observation to SAC."
draft: false
graphLabel: "IBD"
graphDescription: "Liu et al. (2026). Finds which observation dimensions the agent really controls by treating its own random actions as experiments and running statistical tests per dimension. Matches the oracle in 11 of 12 continuous-control settings with up to 100 distractors."
graphEdges:
  - target: causal-rl
    label: instance of
  - target: sac
    label: uses
---
