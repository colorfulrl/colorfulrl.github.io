---
title: "Rejecting Hallucinated State Targets during Planning"
authors: ["Mingde Zhao", "Tristan Sylvain", "Romain Laroche", "Doina Precup", "Yoshua Bengio"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=40gBawg6LX"
abstract: "Generative models can be used in planning to propose targets corresponding to states that agents deem either likely or advantageous to experience. However, imperfections, common in learned models, lead to infeasible hallucinated targets, which can cause delusional behaviors and thus safety concerns. This work first categorizes and investigates the properties of several kinds of infeasible targets. Then, we devise a strategy to reject infeasible targets with a generic target evaluator, which trains alongside planning agents as an add-on without the need to change the behavior nor the architectures of the agent (and the generative model) it is attached to. We highlight that, without proper design, the evaluator can produce delusional estimates, rendering the strategy futile. Thus, to learn correct evaluations of infeasible targets, we propose to use a combination of learning rule, architecture, and two assistive hindsight relabeling strategies. Our experiments validate significant reductions in delusional behaviors and performance improvements for several kinds of existing planning agents."
draft: false
graphLabel: "Rejecting Hallucinated Targets"
graphDescription: "Zhao et al. (2025). Trains an evaluator next to a planner that rejects impossible target states, reducing delusional planning."
graphEdges:
  - target: model-based-rl
    label: addresses
  - target: hindsight-relabeling
    label: uses
  - target: goal-conditioned-rl
    label: related to
---
