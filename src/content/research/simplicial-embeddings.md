---
title: "Simplicial Embeddings Improve Sample Efficiency in Actor–Critic Agents"
authors: ["Johan S Obando Ceron", "Walter Mayor", "Samuel Lavoie", "Scott Fujimoto", "Aaron Courville", "Pablo Samuel Castro"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=mCpq1GCKxA"
abstract: "Recent works have proposed accelerating the wall-clock training time of actor-critic methods via the use of large-scale environment parallelization; unfortunately, these can sometimes still require large number of environment interactions to achieve a desired level of performance. Noting that well-structured representations can improve the generalization and sample efficiency of deep reinforcement learning (RL) agents, we propose the use of simplicial embeddings: lightweight representation layers that constrain embeddings to simplicial structures. This geometric inductive bias results in sparse and discrete features that stabilize critic bootstrapping and strengthen policy gradients. When applied to FastTD3, FastSAC, and PPO, simplicial embeddings consistently improve sample efficiency and final performance across a variety of continuous- and discrete-control environments, without any loss in runtime speed."
draft: false
graphLabel: "Simplicial Embeddings"
graphDescription: "Obando Ceron et al. (2026). Light layers that force features into simplicial, sparse and discrete structures stabilize critic bootstrapping and strengthen policy gradients. Improves FastTD3, FastSAC and PPO without slowing them down."
graphEdges:
  - target: actor-critic
    label: improves
  - target: tdmpc2
    label: related to
  - target: ppo
    label: related to
---
