---
title: "Self-Supervised Goal-Reaching Results in Multi-Agent Cooperation and Exploration"
authors: ["Chirayu Nimonkar", "Shlok Shah", "Catherine Ji", "Benjamin Eysenbach"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2509.10656"
abstract: "For groups of autonomous agents to achieve a particular goal, they must engage in coordination and long-horizon reasoning. Rather than relying on complex reward functions and explicit cooperation mechanisms, we ask what minimal ingredients are required for effective coordination and exploration to emerge in multi-agent settings. We investigate this question through self-supervised goal-reaching, where agents aim to maximize the likelihood of visiting a goal state rather than maximizing a reward. Despite a sparse feedback signal, we present empirical results that show self-supervised goal-reaching techniques enable agents to learn from such feedback. On MARL benchmarks, self-supervised goal-reaching outperforms alternative approaches that have access to the same sparse reward signal. Furthermore, we empirically demonstrate that multi-agent self-supervised goal-reaching approaches can be more robust than single-agent strategies. While there is no explicit exploration mechanism, this approach explores nontrivial intermediate coordination strategies in sparse settings where alternative approaches fail to achieve a single success."
draft: false
graphLabel: "Goal-Reaching MARL"
graphDescription: "Nimonkar et al. (2026). Replaces rewards with self-supervised goal-reaching in cooperative multi-agent tasks. With only a sparse goal signal it beats methods given the same sparse reward, and shows non-trivial coordination and exploration without any explicit mechanism for them."
graphEdges:
  - target: multi-agent-rl
    label: instance of
  - target: contrastive-rl
    label: uses
  - target: goal-conditioned-rl
    label: uses
  - target: sparse-reward
    label: addresses
---
