---
title: "Reward-Conditioned Reinforcement Learning"
authors: ["Michal Nauman", "Marek Cygan", "Pieter Abbeel"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2603.05066"
abstract: "Sample-efficient reinforcement learning typically uses a fixed reward function both to guide exploration and to supervise learning. However, the same experience can provide supervision under multiple related reward specifications, even when the objective of interest remains fixed. We introduce Reward-Conditioned Reinforcement Learning (RCRL), an off-policy approach that collects experience under a nominal objective while training a reward-conditioned agent using counterfactual rewards recomputed from replay. RCRL constructs alternative reward specifications by perturbing the nominal reward, providing diverse supervision without additional environment interaction. Across single-task, multi-task, and vision-based control benchmarks, RCRL improves nominal-task performance and sample efficiency when integrated with strong RL backbones. As a secondary capability, the learned policies support zero-shot behavioral adjustment toward related objectives without further training. These results demonstrate that diverse reward supervision can improve learning of a predefined objective while also enabling policy steerability."
draft: false
graphLabel: "RCRL"
graphDescription: "Nauman et al. (2026). Trains one agent conditioned on many perturbed versions of its reward, recomputed from the same replay data. The extra supervision improves performance on the original task, and allows zero-shot adjustment of behavior afterwards."
graphEdges:
  - target: hindsight-relabeling
    label: uses
  - target: off-policy-learning
    label: uses
  - target: uvfa
    label: related to
---
