---
title: "Scalable In-Context Q-Learning"
authors: ["Jinmei Liu", "Fuhong Liu", "Zhenhong Sun", "Jianye Hao", "Huaxiong Li", "Bo Wang", "Daoyi Dong", "Chunlin Chen", "Zhi Wang"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=NuGAhTDYTd"
abstract: "Recent advancements in language models have demonstrated remarkable in-context learning abilities, prompting the exploration of in-context reinforcement learning (ICRL) to extend the promise to decision domains. Due to involving more complex dynamics and temporal correlations, existing ICRL approaches may face challenges in learning from suboptimal trajectories and achieving precise in-context inference. In the paper, we propose Scalable In-Context Q-Learning (S-ICQL), an innovative framework that harnesses dynamic programming and world modeling to steer ICRL toward efficient reward maximization and task generalization, while retaining the scalability and stability of supervised pretraining. We design a prompt-based multi-head transformer architecture that simultaneously predicts optimal policies and in-context value functions using separate heads. We pretrain a generalized world model to capture task-relevant information, enabling the construction of a compact prompt that facilitates fast and precise in-context inference. During training, we perform iterative policy improvement by fitting a state value function to an upper-expectile of the Q-function, and distill the in-context value functions into policy extraction using advantage-weighted regression. Extensive experiments across a range of discrete and continuous environments show consistent performance gains over various types of baselines, especially when learning from suboptimal data. Our code is available at [https://github.com/NJU-RL/SICQL](https://github.com/NJU-RL/SICQL)."
draft: false
graphLabel: "S-ICQL"
graphDescription: "Liu et al. (2026). Adds dynamic programming to in-context RL: a multi-head transformer predicts both policies and in-context value functions, and a world model compresses the task into a compact prompt, so it can learn from suboptimal data."
graphEdges:
  - target: in-context-rl
    label: instance of
  - target: algorithm-distillation
    label: related to
  - target: iql
    label: related to
  - target: transformer
    label: uses
---
