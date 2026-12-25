---
title: "A Policy-Guided Imitation Approach for Offline Reinforcement Learning"
authors: ["Haoran Xu", "Li Jiang", "Jianxiong Li", "Xianyuan Zhan"]
year: 2022
venue: "NeurIPS 2022"
arxiv: "https://arxiv.org/abs/2210.08323"
abstract: "Offline reinforcement learning (RL) methods can generally be categorized into two types: RL-based and Imitation-based. RL-based methods could in principle enjoy out-of-distribution generalization but suffer from erroneous off-policy evaluation. Imitation-based methods avoid off-policy evaluation but are too conservative to surpass the dataset. In this study, we propose an alternative approach, inheriting the training stability of imitation-style methods while still allowing logical out-of-distribution generalization. We decompose the conventional reward-maximizing policy in offline RL into a guide-policy and an execute-policy. During training, the guide-poicy and execute-policy are learned using only data from the dataset, in a supervised and decoupled manner. During evaluation, the guide-policy guides the execute-policy by telling where it should go so that the reward can be maximized, serving as the Prophet. By doing so, our algorithm allows state-compositionality from the dataset, rather than action-compositionality conducted in prior imitation-style methods. We dumb this new approach Policy-guided Offline RL (POR). POR demonstrates the state-of-the-art performance on D4RL, a standard benchmark for offline RL. We also highlight the benefits of POR in terms of improving with supplementary suboptimal data and easily adapting to new tasks by only changing the guide-poicy."
draft: false
graphLabel: "POR"
graphDescription: "Xu et al. (2022). Policy-guided Offline RL splits the problem into a guide policy that says where to go and an execute policy that says how. Allows state-stitching without out-of-distribution actions."
graphEdges:
  - target: offline-rl
    label: based on
  - target: iql
    label: related to
  - target: imitation-learning
    label: uses
  - target: d4rl
    label: evaluated on
---
