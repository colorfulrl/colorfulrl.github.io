---
title: "Off-policy Reinforcement Learning with Model-based Exploration Augmentation"
authors: ["Likun Wang", "Xiangteng Zhang", "Yinuo Wang", "Guojian Zhan", "Wenxuan Wang", "Haoyu Gao", "Jingliang Duan", "Shengbo Li"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=JGkZgEEjiM"
abstract: "Exploration is crucial in Reinforcement Learning (RL) as it enables the agent to understand the environment for better decision-making. Existing exploration methods fall into two paradigms: active exploration, which injects stochasticity into the policy but struggles in high-dimensional environments, and passive exploration, which manages the replay buffer to prioritize under-explored regions but lacks sample diversity. To address the limitation in passive exploration, we propose Modelic Generative Exploration (MoGE), which augments exploration through the generation of under-explored critical states and synthesis of dynamics-consistent experiences. MoGE consists of two components: (1) a diffusion generator for critical states under the guidance of entropy and TD error, and (2) a one-step imagination world model for constructing critical transitions for agent learning. Our method is simple to implement and seamlessly integrates with mainstream off-policy RL algorithms without structural modifications. Experiments on OpenAI Gym and DeepMind Control Suite demonstrate that MoGE, as an exploration augmentation, significantly enhances efficiency and performance in complex tasks."
draft: false
graphLabel: "MoGE"
graphDescription: "Wang et al. (2025). Generates under-explored critical states with a diffusion model and completes them into transitions with a one-step world model."
graphEdges:
  - target: diffusion-model
    label: uses
  - target: world-models-concept
    label: uses
  - target: exploration
    label: addresses
  - target: dm-control
    label: evaluated on
---
