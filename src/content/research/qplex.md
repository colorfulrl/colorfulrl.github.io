---
title: "QPLEX: Duplex Dueling Multi-Agent Q-Learning"
authors: ["Jianhao Wang", "Zhizhou Ren", "Terry Liu", "Yang Yu", "Chongjie Zhang"]
year: 2020
venue: "ICLR 2021"
arxiv: "https://arxiv.org/abs/2008.01062"
abstract: "We explore value-based multi-agent reinforcement learning (MARL) in the popular paradigm of centralized training with decentralized execution (CTDE). CTDE has an important concept, Individual-Global-Max (IGM) principle, which requires the consistency between joint and local action selections to support efficient local decision-making. However, in order to achieve scalability, existing MARL methods either limit representation expressiveness of their value function classes or relax the IGM consistency, which may suffer from instability risk or may not perform well in complex domains. This paper presents a novel MARL approach, called duPLEX dueling multi-agent Q-learning (QPLEX), which takes a duplex dueling network architecture to factorize the joint value function. This duplex dueling structure encodes the IGM principle into the neural network architecture and thus enables efficient value function learning. Theoretical analysis shows that QPLEX achieves a complete IGM function class. Empirical experiments on StarCraft II micromanagement tasks demonstrate that QPLEX significantly outperforms state-of-the-art baselines in both online and offline data collection settings, and also reveal that QPLEX achieves high sample efficiency and can benefit from offline datasets without additional online exploration."
draft: false
graphLabel: "QPLEX"
graphDescription: "Wang et al. (2021). Encodes the Individual-Global-Max principle in a duplex dueling architecture, giving the complete IGM function class. Outperforms baselines on StarCraft II with both online and offline data."
graphEdges:
  - target: multi-agent-rl
    label: based on
  - target: value-decomposition
    label: uses
  - target: ctde
    label: uses
  - target: dueling-dqn
    label: extends
  - target: qmix
    label: addresses limitations of
  - target: smac
    label: evaluated on
---
