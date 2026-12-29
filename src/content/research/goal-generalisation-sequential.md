---
title: "Understanding Goal Generalisation in Sequential Reinforcement Learning"
authors: ["Jason Brown", "Edward Young"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2605.23565"
abstract: "Reinforcement learning agents often exhibit unintended goal-directed behaviour outside their training distribution, but we currently lack a principled understanding of how such agents will generalise to novel environments based on their training history. We address this gap for agents trained sequentially on one or more tasks. We study over 100 sequential training pipelines, evaluating behaviour across over 250 out-of-distribution environments. We find that salient features drive generalisation, and that goals learnt early in training can persist and influence those acquired later. To explain these phenomena, we introduce latent policy gradients, a method that predicts what out-of-distribution behaviour a training pipeline will likely induce. Our method simulates the evolution of low-dimensional latent variables during training according to what would achieve high reward on the training objective with respect to a simple model of how the latent variables map to behaviour. It achieves strong predictive accuracy, generalises to unseen types of training pipeline, and is interpretable. Our findings demonstrate that while out-of-distribution RL agent behaviour is dependent on the whole training pipeline, this dependence has an underlying structure we can capture, laying groundwork for understanding goal generalisation from a developmental perspective."
draft: false
graphLabel: "Goal Generalisation"
graphDescription: "Brown & Young (2026). Studies over 100 sequential training pipelines in over 250 out-of-distribution environments: salient features drive generalisation, and goals learnt early can persist and shape later ones. Latent policy gradients predict which behaviour a pipeline will induce."
graphEdges:
  - target: goal-misgeneralization
    label: extends
  - target: generalization-rl
    label: analyzes
  - target: continual-rl
    label: related to
---
