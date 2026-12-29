---
title: "Target-Aligned Reinforcement Learning"
authors: ["Leonard S. Pleiss", "James Harrison", "Maximilian Schiffer"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2603.29501"
abstract: "Many value-based deep reinforcement learning algorithms rely on target networks - lagged copies of the online network - to stabilize training. While effective, this mechanism introduces a fundamental stability-recency tradeoff: slower target updates improve stability but reduce the recency of learning signals, hindering convergence speed. We propose Target-Aligned Reinforcement Learning (TARL), a simple drop-in refinement for existing algorithms that emphasizes transitions for which the target and online network estimates are highly aligned. By focusing updates on well-aligned targets, TARL mitigates the adverse effects of stale target estimates while retaining the stabilizing benefits of target networks. We empirically demonstrate consistent improvements within discrete and continuous control algorithms across various benchmark environments without any hyperparameter tuning, including a 38.18% peak score gain on Atari-10, while incurring less than a 4% increase in wall-clock time."
draft: false
graphLabel: "TARL"
graphDescription: "Pleiss et al. (2026). Target-Aligned RL focuses updates on transitions where the target and online networks agree, easing the trade-off between stable and up-to-date targets. A drop-in change with little overhead that improves discrete and continuous control."
graphEdges:
  - target: target-network
    label: improves
  - target: prioritized-replay
    label: related to
  - target: atari
    label: evaluated on
---
