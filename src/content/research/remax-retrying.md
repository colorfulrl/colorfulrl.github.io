---
title: "Emergence of Exploration in Policy Gradient Reinforcement Learning via Retrying"
authors: ["Soichiro Nishimori", "Paavo Parmas", "Sotetsu Koyamada", "Tadashi Kozuno", "Toshinori Kitamura", "Shin Ishii", "Yutaka Matsuo"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=NpvBAOc87E"
abstract: "In reinforcement learning (RL), agents benefit from exploration only because they repeatedly encounter similar states: trying different actions can improve performance or reduce uncertainty; without such retries, a greedy policy is optimal. We formalize this intuition with ReMax, an objective that evaluates a policy by the expected maximum return over M samples (M ∈ N), while accounting for return uncertainty. Optimizing this objective induces stochastic exploration as an emergent property, without explicit bonus terms. For efficient policy optimization, we derive a new policy-gradient formulation for ReMax and introduce ReMax PPO (RePPO), a PPO variant that optimizes ReMax while generalizing the discrete retry count M to a continuous parameter m > 0, enabling fine-grained control of exploration. Empirically, RePPO promotes exploration—without any explicit exploration bonuses—on the MinAtar and Craftax benchmarks. The official code is available at https://github.com/nissymori/remax-rl."
draft: false
graphLabel: "ReMax"
graphDescription: "Nishimori et al. (2026). Exploration appears by itself if a policy is judged by the best return over several tries instead of the average. RePPO turns this into a PPO variant where the number of retries acts as a continuous exploration knob."
graphEdges:
  - target: ppo
    label: extends
  - target: exploration
    label: instance of
  - target: intrinsic-motivation
    label: related to
---
