---
title: "Hindsight Credit Assignment"
authors: ["Anna Harutyunyan", "Will Dabney", "Thomas Mesnard", "Mohammad Azar", "Bilal Piot", "Nicolas Heess", "Hado van Hasselt", "Greg Wayne", "Satinder Singh", "Doina Precup", "Remi Munos"]
year: 2019
venue: "NeurIPS 2019"
arxiv: "https://arxiv.org/abs/1912.02503"
abstract: "We consider the problem of efficient credit assignment in reinforcement learning. In order to efficiently and meaningfully utilize new data, we propose to explicitly assign credit to past decisions based on the likelihood of them having led to the observed outcome. This approach uses new information in hindsight, rather than employing foresight. Somewhat surprisingly, we show that value functions can be rewritten through this lens, yielding a new family of algorithms. We study the properties of these algorithms, and empirically show that they successfully address important credit assignment challenges, through a set of illustrative tasks."
draft: false
graphLabel: "Hindsight Credit"
graphDescription: "Harutyunyan et al. (2019). Assigns credit by the likelihood that a past action led to the observed outcome. Rewrites value functions with hindsight information, giving a new family of algorithms."
graphEdges:
  - target: credit-assignment
    label: addresses
  - target: off-policy-learning
    label: related to
---
