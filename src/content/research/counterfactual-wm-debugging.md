---
title: "Counterfactual Debugging the World Model Transfer Gap"
authors: ["Mingxuan Li", "Kai-Zhan Lee", "Michael Dennis", "Elias Bareinboim"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=5SUeNVcFWj"
abstract: "Policies achieving strong performance in simulators or learned world models can fail when deployed into the real environment. While there must be environmental differences that account for these failures, not all differences are equally responsible. A benign error of irrelevant visual details may co-exist with a failure to predict a single critical transition causing an inevitable catastrophic failure. In this paper, we introduce counterfactual debugging as an approach for world model transfer gap attribution to identify the time steps whose transition or reward errors are causally responsible for a performance degradation exhibited in a real trajectory, rather than only visually or statistically different. We develop a scalable algorithm for computing these attributions that exploits the sparsity of causal errors by recursively divide-and-conquer, significantly reducing computational costs, achieving an exponential speedup while maintaining a high attribution quality. Experiments across distinct environments with various common world model failures (observation corruption, reward misprediction, and physics violations) demonstrate that counterfactual debugging correctly identifies the errors that cause the transfer gap, providing principled, actionable insights for continual learning in world models."
draft: false
graphLabel: "World Model Debugging"
graphDescription: "Li et al. (2026). Finds which time steps of a world model's error actually caused a policy to fail in the real environment, rather than those that merely look different. A divide-and-conquer search exploits the sparsity of causal errors."
graphEdges:
  - target: world-models-concept
    label: analyzes
  - target: causal-rl
    label: instance of
  - target: objective-mismatch
    label: related to
---
