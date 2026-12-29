---
title: "Learning from Demonstrations via Capability-Aware Goal Sampling"
authors: ["Yuanlin Duan", "Yuning Wang", "Wenjie Qiu", "He Zhu"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=NM5dprhsGK"
abstract: "Despite its promise, imitation learning often fails in long-horizon environments where perfect replication of demonstrations is unrealistic and small errors can accumulate catastrophically. We introduce Cago (Capability-Aware Goal Sampling), a novel learning-from-demonstrations method that mitigates the brittle dependence on expert trajectories for direct imitation. Unlike prior methods that rely on demonstrations only for policy initialization or reward shaping, Cago dynamically tracks the agent's competence along expert trajectories and uses this signal to select intermediate steps—goals that are just beyond the agent's current reach—to guide learning. This results in an adaptive curriculum that enables steady progress toward solving the full task. Empirical results demonstrate that Cago significantly improves sample efficiency and final performance across a range of sparse-reward, goal-conditioned tasks, consistently outperforming existing learning from-demonstrations baselines."
draft: false
graphLabel: "Cago"
graphDescription: "Duan et al. (2025). Samples goals along expert trajectories just beyond the agent's current ability, which gives an adaptive curriculum from demonstrations."
graphEdges:
  - target: automatic-curriculum
    label: uses
  - target: goal-conditioned-rl
    label: uses
  - target: sparse-reward
    label: addresses
  - target: imitation-learning
    label: related to
---
