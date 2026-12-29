---
title: "Representation Learning Enables Scalable Multitask Deep Reinforcement Learning"
authors: ["Johan Obando Ceron", "Lu Li", "Scott Fujimoto", "Pierre-Luc Bacon", "Aaron Courville", "Pablo Samuel Castro"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2606.05555"
abstract: "Scaling reinforcement learning (RL) to diverse multitask settings remains a central challenge. While recent advances in model-based RL achieve strong performance, they rely on planning and complex training pipelines, making it unclear which components are essential for scalability. We revisit this question and argue that the primary driver of scalable multitask RL is not model-based control, but representation learning. In particular, we show that combining predictive, model-based representations with high-capacity value function approximation is sufficient to achieve strong performance, without planning. We evaluate a simple model-free algorithm, MR.Q, that integrates auxiliary predictive objectives into a scalable actor-critic architecture. This approach outperforms a recent world-model-based method and a range of deep RL baselines across a diverse suite of multitask continuous control tasks, while significantly reducing computational overhead and improving wall-clock efficiency. We observe consistent improvements with increased model capacity and show through ablations that predictive representation learning is critical for performance."
draft: false
graphLabel: "Multitask MR.Q"
graphDescription: "Obando Ceron et al. (2026). Argues that scalable multi-task RL comes from representation learning, not from planning with a model. The model-free MR.Q with predictive auxiliary objectives and a large value network beats a recent world-model method with much less compute."
graphEdges:
  - target: mr-q
    label: extends
  - target: tdmpc2
    label: related to
  - target: scaling-rl
    label: related to
---
