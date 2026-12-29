---
title: "Diffusion Guidance Is a Controllable Policy Improvement Operator"
authors: ["Kevin Frans", "Seohong Park", "Pieter Abbeel", "Sergey Levine"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2505.23458"
abstract: "At the core of reinforcement learning is the idea of learning beyond the performance in the data. However, scaling such systems has proven notoriously tricky. In contrast, techniques from generative modeling have proven remarkably scalable and are simple to train. In this work, we combine these strengths, by deriving a direct relation between policy improvement and guidance of diffusion models. The resulting framework, CFGRL, is trained with the simplicity of supervised learning, yet can further improve on the policies in the data. On offline RL tasks, we observe a reliable trend—increased guidance weighting leads to increased performance. Of particular importance, CFGRL can operate without explicitly learning a value function, allowing us to generalize simple supervised methods (e.g., goal-conditioned behavioral cloning) to further prioritize optimality, gaining performance for “free” across the board."
draft: false
graphLabel: "CFGRL"
graphDescription: "Frans et al. (2026). Derives a direct link between policy improvement and guidance in diffusion models: train a conditional policy by supervised learning, then turn up the guidance weight to improve on the data. Can work without learning a value function."
graphEdges:
  - target: offline-rl
    label: instance of
  - target: generative-policy
    label: instance of
  - target: diffusion-model
    label: uses
  - target: rvs
    label: related to
---
