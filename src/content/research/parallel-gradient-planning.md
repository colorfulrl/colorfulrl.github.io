---
title: "Parallel Stochastic Gradient-Based Planning for World Models"
authors: ["Michael Psenka", "Michael Rabbat", "Aditi Krishnapriyan", "Yann LeCun", "Amir Bar"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=J8lkAoQeYK"
abstract: "World models simulate environment dynamics from raw sensory inputs like video. However, using them for planning can be challenging due to the vast and unstructured search space. We propose a robust and highly parallelizable planner that leverages the differentiability of the learned world model for efficient optimization, solving long-horizon control tasks from visual input. Our method treats states as optimization variables (\"virtual states\") with soft dynamics constraints, enabling parallel computation and easier optimization. To facilitate exploration and avoid local optima, we introduce stochasticity into the states. To mitigate sensitive gradients through high-dimensional vision-based world models, we modify the gradient structure to descend towards valid plans while only requiring action-input gradients. Our approach can be viewed as a stochastic version of a non-condensed or collocation-based optimal controller. We provide theoretical justification and experiments on video-based world models, where our resulting planner outperforms existing planning algorithms like the cross-entropy method (CEM) and vanilla gradient-based optimization (GD) on long-horizon experiments, both in success rate and time to convergence."
draft: false
graphLabel: "Parallel Gradient Planning"
graphDescription: "Psenka et al. (2026). A planner for learned visual world models that treats future states as free variables with soft dynamics constraints, so all time steps are optimized in parallel. Added noise in the states helps it escape local optima."
graphEdges:
  - target: trajectory-optimization
    label: instance of
  - target: world-models-concept
    label: uses
  - target: dino-wm
    label: related to
---
