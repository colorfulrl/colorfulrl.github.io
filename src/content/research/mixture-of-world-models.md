---
title: "Mixture-of-World Models: Scaling Multi-Task Reinforcement Learning with Modular Latent Dynamics"
authors: ["Boxuan Zhang", "Weipu Zhang", "Zhaohan Feng", "Wei Xiao", "Jian Sun", "Jie Chen", "Gang Wang"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=qUQARlAx5y"
abstract: "A fundamental challenge in multi-task reinforcement learning (MTRL) is achieving sample efficiency in visual domains where tasks exhibit significant heterogeneity in both observations and dynamics. Model-based RL (MBRL) offers a promising path to sample efficiency through world models, but standard monolithic architectures struggle to capture diverse task dynamics, leading to poor reconstruction and prediction accuracy. We introduce the mixture-of-world models (MoW), a scalable architecture that integrates three key components: i) modular VAEs for task-adaptive visual compression, ii) a hybrid Transformer-based dynamics model combining task-conditioned experts with a shared backbone, and, iii) a gradient-based task clustering strategy for efficient parameter allocation. On the Atari 100k benchmark, a single MoW agent (trained once over Atari 26 games) achieves a mean human-normalized score of 110.4%, competitive with the 114.2% achieved by the recent STORM-an ensemble of 26 task-specific models-while requiring 50% fewer parameters. On Meta-World, MoW attains a 74.5% average success rate within 300K steps, establishing a new state-of-the-art. These results demonstrate that MoW provides a scalable and parameter-efficient foundation for generalist world models."
draft: false
graphLabel: "MoW"
graphDescription: "Zhang et al. (2026). A mixture-of-world-models: modular visual encoders and a transformer with task-conditioned experts on a shared backbone. One agent scores 110.4% on Atari 100k, near STORM's 114.2% from 26 separate models, with half the parameters."
graphEdges:
  - target: storm
    label: extends
  - target: model-based-rl
    label: instance of
  - target: atari
    label: evaluated on
  - target: meta-world
    label: evaluated on
---
