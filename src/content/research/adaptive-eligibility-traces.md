---
title: "On Adaptive Step Sizes for Eligibility Traces in Deep Reinforcement Learning"
authors: ["Esraa Elelimy", "Martha White"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=LfxKFrgnlA"
abstract: "Many deep reinforcement learning (RL) algorithms store agent-environment interactions in a replay buffer and later learn by sampling transitions from it. However, this approach can be memory-inefficient and can delay learning because the agent can learn from a transition only when the buffer samples it. Additionally, most of these methods use one-step or short multi-step temporal-difference (TD) updates, which are slow at credit assignment. An alternative approach is to learn from the stream of observations as they arrive without relying on a buffer. Eligibility-trace algorithms allow these incremental updates and can also assign credit over many steps. These algorithms were common with linear function approximation but have only recently been used in deep RL. Basic questions, such as how to use vector step sizes with eligibility traces in the deep RL setting, remain open. In this work, we first show that adaptive vector step sizes must be part of the eligibility trace to keep the equivalence between the forward and backward views. We then show that the step sizes of common optimizers, such as Adam, break this equivalence. We introduce a new optimizer, Function-Space Distance (FSD), that maintains the forward-backward equivalence. We test four eligibility-trace algorithms covering semi-gradient and gradient TD updates, as well as value-based and actor-critic methods. All four algorithms perform better with FSD than with SGD or naively applied Adam. The resulting algorithms outperform or match other streaming methods and are comparable to or better than PPO, which uses a buffer."
draft: false
graphLabel: "Adaptive Trace Steps"
graphDescription: "Elelimy & White (2026). Brings adaptive step sizes to eligibility traces in deep RL. Vector step sizes must be part of the trace itself to keep the forward and backward views equivalent, and common optimizers such as Adam break this."
graphEdges:
  - target: streaming-deep-rl
    label: related to
  - target: credit-assignment
    label: addresses
  - target: temporal-difference
    label: uses
---
