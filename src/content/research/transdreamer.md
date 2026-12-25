---
title: "TransDreamer: Reinforcement Learning with Transformer World Models"
authors: ["Chang Chen", "Yi-Fu Wu", "Jaesik Yoon", "Sungjin Ahn"]
year: 2022
venue: "arXiv 2022"
arxiv: "https://arxiv.org/abs/2202.09481"
abstract: "The Dreamer agent provides various benefits of Model-Based Reinforcement Learning (MBRL) such as sample efficiency, reusable knowledge, and safe planning. However, its world model and policy networks inherit the limitations of recurrent neural networks and thus an important question is how an MBRL framework can benefit from the recent advances of transformers and what the challenges are in doing so. In this paper, we propose a transformer-based MBRL agent, called TransDreamer. We first introduce the Transformer State-Space Model, a world model that leverages a transformer for dynamics predictions. We then share this world model with a transformer-based policy network and obtain stability in training a transformer-based RL agent. In experiments, we apply the proposed model to 2D visual RL and 3D first-person visual RL tasks both requiring long-range memory access for memory-based reasoning. We show that the proposed model outperforms Dreamer in these complex tasks."
draft: false
graphLabel: "TransDreamer"
graphDescription: "Chen et al. (2022). Replaces Dreamer's recurrent model with a Transformer State-Space Model shared with a transformer policy. Outperforms Dreamer on 2D and 3D visual tasks that need long-range memory."
graphEdges:
  - target: transformer
    label: uses
  - target: rssm
    label: replaces
  - target: dreamerv2
    label: extends
  - target: model-based-rl
    label: based on
  - target: pomdp
    label: addresses
---
