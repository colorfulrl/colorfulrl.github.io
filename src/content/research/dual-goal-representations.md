---
title: "Dual Goal Representations"
authors: ["Seohong Park", "Deepinder Mann", "Sergey Levine"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=aMKFTidLSM"
abstract: "In this work, we introduce dual goal representations for goal-conditioned reinforcement learning (GCRL). A dual goal representation characterizes a state by \"the set of temporal distances from all other states\"; in other words, it encodes a state through its relations to every other state, measured by temporal distance. This representation provides several appealing theoretical properties. First, it depends only on the intrinsic dynamics of the environment and is invariant to the original state representation. Second, it contains provably sufficient information to recover an optimal goal-reaching policy, while being able to filter out exogenous noise. Based on this concept, we develop a practical goal representation learning method that can be combined with any existing GCRL algorithm. Through diverse experiments on the OGBench task suite, we empirically show that dual goal representations consistently improve offline goal-reaching performance across 20 state- and pixel-based tasks."
draft: false
graphLabel: "Dual Goal Reps"
graphDescription: "Park et al. (2026). Describes a goal by its temporal distances from all other states. This depends only on the environment's dynamics, filters out noise and still suffices for an optimal goal-reaching policy; improves several methods on OGBench."
graphEdges:
  - target: goal-conditioned-rl
    label: improves
  - target: hilp
    label: related to
  - target: ogbench
    label: evaluated on
---
