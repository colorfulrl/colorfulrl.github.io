---
title: "Chebyshev Policies and the Mountain Car Problem: Reinforcement Learning for Low-Dimensional Control Tasks"
authors: ["Stefan Huber", "Hannes Unger", "Georg Schäfer", "Jakob Rehrl"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=aNWIVNjocB"
abstract: "We analytically solve the Mountain Car problem, a canonical benchmark in RL, and derive an optimal control solution, closing a gap after 36 years. This enables us to reveal two surprising insights: The optimal control is quite simple, yet modern RL agents display a large gap to optimality. Motivated by the analysis of the optimal control, we introduce Chebyshev policies as a universal (i.e. dense) class of RL policies from first principles. They can be trained as drop-in replacements of neural nets, reducing the regret by a factor of 4.18, while requiring 277 times fewer parameters, fostering sample efficiency, explainability and realtime capability. Chebyshev policies are evaluated on further RL tasks, including a real-world nonlinear motion control testbed. They consistently improve performance over neural nets with PPO, ARS and REINFORCE. Our results demonstrate how Chebyshev policies offer a compelling and lightweight alternative or addition to neural nets for low-dimensional control tasks."
draft: false
graphLabel: "Chebyshev Policies"
graphDescription: "Huber et al. (2026). Solves the mountain car problem analytically: the optimal control is simple, yet modern agents stay far from it. Chebyshev-polynomial policies cut the regret by a factor of 4.18 with 277 times fewer parameters than neural nets."
graphEdges:
  - target: policy-gradient
    label: related to
  - target: ppo
    label: related to
  - target: ars
    label: related to
---
