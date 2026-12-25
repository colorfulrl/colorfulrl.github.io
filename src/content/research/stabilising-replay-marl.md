---
title: "Stabilising Experience Replay for Deep Multi-Agent Reinforcement Learning"
authors: ["Jakob Foerster", "Nantas Nardelli", "Gregory Farquhar", "Triantafyllos Afouras", "Philip H. S. Torr", "Pushmeet Kohli", "Shimon Whiteson"]
year: 2017
venue: "ICML 2017"
arxiv: "https://arxiv.org/abs/1702.08887"
abstract: "Many real-world problems, such as network packet routing and urban traffic control, are naturally modeled as multi-agent reinforcement learning (RL) problems. However, existing multi-agent RL methods typically scale poorly in the problem size. Therefore, a key challenge is to translate the success of deep learning on single-agent RL to the multi-agent setting. A major stumbling block is that independent Q-learning, the most popular multi-agent RL method, introduces nonstationarity that makes it incompatible with the experience replay memory on which deep Q-learning relies. This paper proposes two methods that address this problem: 1) using a multi-agent variant of importance sampling to naturally decay obsolete data and 2) conditioning each agent's value function on a fingerprint that disambiguates the age of the data sampled from the replay memory. Results on a challenging decentralised variant of StarCraft unit micromanagement confirm that these methods enable the successful combination of experience replay with multi-agent RL."
draft: false
graphLabel: "Stabilising MARL Replay"
graphDescription: "Foerster et al. (2017). Makes experience replay compatible with independent multi-agent Q-learning, whose data goes stale as others learn. Uses importance sampling to decay old data and fingerprints that reveal the age of a sample."
graphEdges:
  - target: multi-agent-rl
    label: based on
  - target: experience-replay
    label: fixes
  - target: value-based
    label: based on
---
