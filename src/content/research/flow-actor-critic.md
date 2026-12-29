---
title: "Flow Actor-Critic for Offline Reinforcement Learning"
authors: ["Jongseong Chae", "Jongeui Park", "Yongjae Shin", "Gyeongmin Kim", "Seungyul Han", "Youngchul Sung"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=wuncwN7iZN"
abstract: "The dataset distributions in offline reinforcement learning (RL) often exhibit complex and multi-modal distributions, necessitating expressive policies to capture such distributions beyond widely-used Gaussian policies. To handle such complex and multi-modal datasets, in this paper, we propose Flow Actor-Critic, a new actor-critic method for offline RL, based on recent flow policies. The proposed method not only uses the flow model for actor as in previous flow policies but also exploits the expressive flow model for conservative critic acquisition to prevent Q-value explosion in out-of-data regions. To this end, we propose a new form of critic regularizer based on the flow behavior proxy model obtained as a byproduct of flow-based actor design. Leveraging the flow model in this joint way, we achieve new state-of-the-art performance for test datasets of offline RL including the D4RL and recent OGBench benchmarks."
draft: false
graphLabel: "FAC"
graphDescription: "Chae et al. (2026). Uses one flow model twice in offline RL: as an expressive actor and as a behavior density model that tells the critic where data ends, so that Q-values do not explode in out-of-data regions."
graphEdges:
  - target: offline-rl
    label: instance of
  - target: actor-critic
    label: instance of
  - target: cql
    label: related to
  - target: fql
    label: related to
  - target: d4rl
    label: evaluated on
  - target: ogbench
    label: evaluated on
---
