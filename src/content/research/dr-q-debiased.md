---
title: "Debiased Model-based Representations for Sample-efficient Continuous Control"
authors: ["Jiafei Lyu", "Zichuan Lin", "Scott Fujimoto", "Kai Yang", "Yangkun Chen", "Saiyong Yang", "Zongqing Lu", "Deheng Ye"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=ZP1p8k106p"
abstract: "Model-based representations recently stand out as a promising framework that embeds latent dynamics information into the representations for downstream off-policy actor-critic learning. It implicitly combines the advantages of both model-free and model-based approaches while avoiding the training costs associated with model-based methods. Nevertheless, existing model-based representation methods can fail to capture sufficient information about relevant variables and can overfit to early experiences in the replay buffer. These incur biases in representation and actor-critic learning, leading to inferior performance. To address this, we propose Debiased model-based Representations for Q-learning, tagged DR.Q algorithm. DR.Q explicitly maximizes the mutual information between the representations of the current state-action pair and the next state besides minimizing their deviations, and samples transitions with faded prioritized experience replay. We evaluate DR.Q on numerous continuous control benchmarks with a single set of hyperparameters, and the results demonstrate that DR.Q can match or surpass recent strong baselines, sometimes outperforming them by a large margin. Our code is available at https://github.com/dmksjfl/DR.Q."
draft: false
graphLabel: "DR.Q"
graphDescription: "Lyu et al. (2026). Improves model-based representations for model-free control: maximize mutual information between the current state-action pair and the next state, and use faded prioritized replay to avoid overfitting early experience."
graphEdges:
  - target: mr-q
    label: extends
  - target: auxiliary-tasks
    label: uses
  - target: prioritized-replay
    label: related to
---
