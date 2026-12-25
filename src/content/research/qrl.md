---
title: "Optimal Goal-Reaching Reinforcement Learning via Quasimetric Learning"
authors: ["Tongzhou Wang", "Antonio Torralba", "Phillip Isola", "Amy Zhang"]
year: 2023
venue: "ICML 2023"
arxiv: "https://arxiv.org/abs/2304.01203"
abstract: "In goal-reaching reinforcement learning (RL), the optimal value function has a particular geometry, called quasimetric structure. This paper introduces Quasimetric Reinforcement Learning (QRL), a new RL method that utilizes quasimetric models to learn optimal value functions. Distinct from prior approaches, the QRL objective is specifically designed for quasimetrics, and provides strong theoretical recovery guarantees. Empirically, we conduct thorough analyses on a discretized MountainCar environment, identifying properties of QRL and its advantages over alternatives. On offline and online goal-reaching benchmarks, QRL also demonstrates improved sample efficiency and performance, across both state-based and image-based observations."
draft: false
graphLabel: "Quasimetric RL"
graphDescription: "Wang et al. (2023). Uses the fact that optimal goal-reaching values form a quasimetric (an asymmetric distance) and learns them with quasimetric models, with theoretical recovery guarantees. Works offline and online."
graphEdges:
  - target: goal-conditioned-rl
    label: based on
  - target: value-based
    label: based on
  - target: offline-rl
    label: applied to
  - target: contrastive-gcrl
    label: contrasts with
---
