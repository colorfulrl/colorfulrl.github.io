---
title: "Compositional Planning with Jumpy World Models"
authors: ["Jesse Farebrother", "Matteo Pirotta", "Andrea Tirinzoni", "Marc Bellemare", "Alessandro Lazaric", "Ahmed Touati"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=cwztmjMQ77"
abstract: "The ability to plan with temporal abstractions is central to intelligent decision-making. Rather than reasoning over primitive actions, we study agents that compose pre-trained policies as temporally extended actions, enabling solutions to complex tasks that no constituent alone can solve. Such compositional planning remains elusive as compounding errors in long-horizon predictions make it challenging to estimate the visitation distribution induced by sequencing policies. Motivated by the geometric policy composition framework introduced in Thakoor et al. (2022), we address these challenges by learning predictive models of multi-step dynamics — so-called jumpy world models — that capture state occupancies induced by pre-trained policies across multiple timescales in an off-policy manner. Building on Temporal Difference Flows (Farebrother et al., 2025), we enhance these models with a novel consistency objective that aligns predictions across timescales, improving long-horizon predictive accuracy. We further demonstrate how to combine these generative predictions to estimate the value of executing arbitrary sequences of policies over varying timescales. Empirically, we find that compositional planning with jumpy world models significantly improves zero-shot performance across a wide range of base policies on challenging manipulation and navigation tasks, yielding, on average, a 200% relative improvement over planning with primitive actions on long-horizon tasks."
draft: false
graphLabel: "Jumpy World Models"
graphDescription: "Farebrother et al. (2026). Plans by composing pretrained policies as long actions. Jumpy world models predict the states each policy will visit over multiple time scales, with a consistency objective across scales that keeps long predictions accurate."
graphEdges:
  - target: world-models-concept
    label: instance of
  - target: temporal-abstraction
    label: instance of
  - target: successor-features
    label: related to
  - target: flow-matching
    label: uses
---
