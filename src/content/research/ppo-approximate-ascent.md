---
title: "Towards Convergence of PPO: An Approximate Ascent Approach"
authors: ["Leif Döring", "Daniel A Schmidt", "Moritz Melcher", "Sebastian Kassing", "Benedikt Wille", "Tilman Aach", "Simon Weissmann"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=4w3wfZ8itN"
abstract: "Proximal Policy Optimization (PPO) and it's variants are the most widely used policy-gradient methods in reinforcement learning, yet the role of its actor update mechanism is still poorly understood theoretically. In particular, standard PPO combines clipped surrogate gradients, multiple epochs of minibatch updates, and reuse of rollout data, but existing convergence analyses do not fully capture this update structure. In this work, we theoretically study PPO policy updates with symmetric clipping from a policy-gradient perspective and interpret its actor updates as a cyclic biased-gradient method with sample reuse and random reshuffling. Our first contribution is a clean formalization of PPO clipped actor updates through surrogate gradients that approximate the true policy gradient. Using the performance difference lemma, we prove a linear bias bound which quantifies how the surrogate gradient drifts as the policy moves away from the sampling policy. Our second contribution is a convergence analysis of cyclic surrogate-gradient ascent, showing that additional PPO-style biased updates can improve progress under conservative learning rates without requiring additional samples. Finally, we analyze the stochastic minibatch version with reshuffling and obtain convergence-to-stationarity guarantees under standard smoothness assumptions and a bounded critic-bias condition. Overall, our results provide a theoretical interpretation of PPO’s multi-epoch actor updates: extra clipped surrogate steps introduce bias, but can still improve optimization efficiency by compensating for small, stable step sizes through sample reuse."
draft: false
graphLabel: "PPO Convergence"
graphDescription: "Döring et al. (2026). Studies PPO as it is really run, with clipping, several epochs of minibatches and reused rollouts, as a cyclic biased-gradient method. Bounds how the surrogate gradient drifts from the true one and proves convergence under conservative learning rates."
graphEdges:
  - target: ppo
    label: analyzes
  - target: rl-theory
    label: instance of
  - target: policy-gradient
    label: instance of
---
