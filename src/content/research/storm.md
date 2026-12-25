---
title: "STORM: Efficient Stochastic Transformer based World Models for Reinforcement Learning"
authors: ["Weipu Zhang", "Gang Wang", "Jian Sun", "Yetian Yuan", "Gao Huang"]
year: 2023
venue: "NeurIPS 2023"
arxiv: "https://arxiv.org/abs/2310.09615"
abstract: "Recently, model-based reinforcement learning algorithms have demonstrated remarkable efficacy in visual input environments. These approaches begin by constructing a parameterized simulation world model of the real environment through self-supervised learning. By leveraging the imagination of the world model, the agent's policy is enhanced without the constraints of sampling from the real environment. The performance of these algorithms heavily relies on the sequence modeling and generation capabilities of the world model. However, constructing a perfectly accurate model of a complex unknown environment is nearly impossible. Discrepancies between the model and reality may cause the agent to pursue virtual goals, resulting in subpar performance in the real environment. Introducing random noise into model-based reinforcement learning has been proven beneficial. In this work, we introduce Stochastic Transformer-based wORld Model (STORM), an efficient world model architecture that combines the strong sequence modeling and generation capabilities of Transformers with the stochastic nature of variational autoencoders. STORM achieves a mean human performance of 126.7% on the Atari 100k benchmark, setting a new record among state-of-the-art methods that do not employ lookahead search techniques. Moreover, training an agent with 1.85 hours of real-time interaction experience on a single NVIDIA GeForce RTX 3090 graphics card requires only 4.3 hours, showcasing improved efficiency compared to previous methodologies."
draft: false
graphLabel: "STORM"
graphDescription: "Zhang et al. (2023). Efficient world model combining a transformer with the stochasticity of variational autoencoders. Reaches 126.7% mean human score on Atari 100k without lookahead search, training in 4.3 hours on one RTX 3090."
graphEdges:
  - target: transformer
    label: uses
  - target: sequence-modeling
    label: uses
  - target: model-based-rl
    label: based on
  - target: dreamerv3
    label: related to
  - target: iris
    label: related to
  - target: atari
    label: evaluated on
---
