---
title: "General agents need world models"
authors: ["Jonathan Richens", "Tom Everitt", "David Abel"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=dlIoumNiXt"
abstract: "Are world models a necessary ingredient for flexible, goal-directed behaviour, or is model-free learning sufficient?We provide a formal answer to this question, showing that any agent capable of generalizing to multi-step goal-directed tasks must have learned a predictive model of its environment.We show that this model can be extracted from the agent's policy, and that increasing the agents performance or the complexity of the goals it can achieve requires learning increasingly accurate world models.This has a number of consequences: from developing safe and general agents, to bounding agent capabilities in complex environments, and providing new algorithms for eliciting world models from agents."
draft: false
graphLabel: "Agents Need World Models"
graphDescription: "Richens et al. (2025). Proves that any agent able to generalize to multi-step goals must contain a world model, which can be extracted from its policy."
graphEdges:
  - target: world-models-concept
    label: explains
  - target: goal-conditioned-rl
    label: related to
  - target: rl-theory
    label: related to
---
