---
title: "Off-policy Learning with Excursion Policies"
authors: ["Jiamin He", "Mark Rowland", "Daniel (Zhaohan) Guo", "Hado van Hasselt", "Diana Borsa"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2611.13275"
abstract: "Off-policy reinforcement learning (RL) tries to learn the value of a target policy while data comes from a different behavior policy. This often requires trading off bias for variance or stability. One way to trade these off is to linearly interpolate between the behavior and target policies, but this represents only one point in a broader space of interpolation mechanisms. We introduce excursion policies—a structured alternative where the agent follows the target policy for a multi-step \"excursion\" before reverting to the behavior policy. We derive dynamic programming results for these policies, establishing the theoretical basis for their use in RL. We further develop provably sound off-policy temporal-difference (TD) algorithms for excursion value estimation. We find that excursion policies provide an efficiency-stability trade-off comparable to mixture policies in continuous control benchmarks, and our analysis illustrates conceptual differences in their behavior."
draft: false
graphLabel: "Excursion Policies"
graphDescription: "He et al. (2026). Instead of mixing behavior and target policies at every step, the agent follows the target policy for a multi-step 'excursion' and then returns. The authors derive dynamic programming results and provably sound off-policy TD algorithms for it."
graphEdges:
  - target: off-policy-learning
    label: improves
  - target: emphatic-td
    label: related to
  - target: temporal-difference
    label: related to
---
