---
title: "Coarse-to-fine Q-Network with Action Sequence for Data-Efficient Reinforcement Learning"
authors: ["Younggyo Seo", "Pieter Abbeel"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=VoFXUNc9Zh"
abstract: "Predicting a sequence of actions has been crucial in the success of recent behavior cloning algorithms in robotics. Can similar ideas improve reinforcement learning (RL)? We answer affirmatively by observing that incorporating action sequences when predicting ground-truth return-to-go leads to lower validation loss. Motivated by this, we introduce Coarse-to-fine Q-Network with Action Sequence (CQN-AS), a novel value-based RL algorithm that learns a critic network that outputs Q-values over a sequence of actions, i.e., explicitly training the value function to learn the consequence of executing action sequences. Our experiments show that CQN-AS outperforms several baselines on a variety of sparse-reward humanoid control and tabletop manipulation tasks from BiGym and RLBench."
draft: false
graphLabel: "CQN-AS"
graphDescription: "Seo & Abbeel (2025). A value-based method whose critic scores sequences of actions, which helps on sparse-reward humanoid and manipulation tasks."
graphEdges:
  - target: q-chunking
    label: related to
  - target: value-based
    label: instance of
  - target: sparse-reward
    label: addresses
---
