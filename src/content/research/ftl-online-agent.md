---
title: "Continual Reinforcement Learning by Planning with Online World Models"
authors: ["Zichen Liu", "Guoji Fu", "Chao Du", "Wee Sun Lee", "Min Lin"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=mQeZEsdODh"
abstract: "Continual reinforcement learning (CRL) refers to a naturalistic setting where an agent needs to endlessly evolve, by trial and error, to solve multiple tasks that are presented sequentially. One of the largest obstacles to CRL is that the agent may forget how to solve previous tasks when learning a new task, known as catastrophic forgetting. In this paper, we propose to address this challenge by planning with online world models. Specifically, we learn a Follow-The-Leader shallow model online to capture the world dynamics, in which we plan using model predictive control to solve a set of tasks specified by any reward functions. The online world model is immune to forgetting by construction with a proven regret bound of O(√(K^2Dlog(T))) under mild assumptions. The planner searches actions solely based on the latest online model, thus forming a FTL Online Agent (OA) that updates incrementally. To assess OA, we further design Continual Bench, a dedicated environment for CRL, and compare with several strong baselines under the same model-planning algorithmic framework. The empirical results show that OA learns continuously to solve new tasks while not forgetting old skills, outperforming agents built on deep world models with various continual learning techniques."
draft: false
graphLabel: "Online Agent (OA)"
graphDescription: "Liu et al. (2025). Plans with a world model learned online by follow-the-leader, which avoids forgetting by construction."
graphEdges:
  - target: continual-rl
    label: addresses
  - target: model-based-rl
    label: instance of
  - target: world-models-concept
    label: related to
---
