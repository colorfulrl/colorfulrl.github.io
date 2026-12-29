---
title: "Can In-Context Learning Support Intrinsic Curiosity?"
authors: ["Eric Elmoznino", "Sangnie Bhardwaj", "Johannes von Oswald", "Rajai Nasser", "Blaise Aguera y Arcas", "João Sacramento", "Rif A. Saurous", "Guillaume Lajoie"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=aHSKeImV3Z"
abstract: "Effective machine learning depends not only on how we model data, but also on what data we choose to collect. While large sequence models have revolutionized data modeling, the problem of automated data selection, or \"intrinsic curiosity\", remains a significant challenge. Classic approaches incentivize exploration by rewarding an agent based on its \"learning progress\", which measures how much a newly acquired observation improves a world model's predictive ability. However, evaluating these rewards traditionally requires expensive inner loops of gradient descent updates within each trajectory, rendering them computationally impractical at scale. In this work, we investigate whether the emergent in-context learning (ICL) capabilities of sequence models can eliminate this bottleneck by serving as immediate, update-free world models. Specifically, we evaluate whether an exploration policy can be trained to maximize learning progress, using solely the prediction errors and counterfactual context manipulations of an in-context learner. We first prove that in general Markov decision processes, this is in fact impossible in an unbiased way: the resulting intrinsic rewards either suffer from nuisance terms that bias their estimation of true learning progress, or they cannot be implemented using an in-context learner's prediction errors. Conversely, we prove a positive result for a broad subclass of non-temporal settings, encompassing active learning and Bayesian Experimental Design: here, ICL-derived rewards successfully bound and asymptotically converge to the true learning progress. We corroborate our theory with controlled experiments across continuous and symbolic environments, demonstrating that our ICL-driven framework successfully trains curious data-collection policies that explore optimally."
draft: false
graphLabel: "In-Context Curiosity"
graphDescription: "Elmoznino et al. (2026). Asks whether in-context learning can replace the costly inner training loop of learning-progress rewards. The answer is negative for general MDPs, where the estimates are biased, but positive for non-temporal settings such as active learning, where they converge to true learning progress."
graphEdges:
  - target: curiosity-driven
    label: analyzes
  - target: in-context-rl
    label: uses
  - target: intrinsic-motivation
    label: related to
---
