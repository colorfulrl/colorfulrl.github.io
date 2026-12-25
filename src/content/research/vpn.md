---
title: "Value Prediction Network"
authors: ["Junhyuk Oh", "Satinder Singh", "Honglak Lee"]
year: 2017
venue: "NeurIPS 2017"
arxiv: "https://arxiv.org/abs/1707.03497"
abstract: "This paper proposes a novel deep reinforcement learning (RL) architecture, called Value Prediction Network (VPN), which integrates model-free and model-based RL methods into a single neural network. In contrast to typical model-based RL methods, VPN learns a dynamics model whose abstract states are trained to make option-conditional predictions of future values (discounted sum of rewards) rather than of future observations. Our experimental results show that VPN has several advantages over both model-free and model-based baselines in a stochastic environment where careful planning is required but building an accurate observation-prediction model is difficult. Furthermore, VPN outperforms Deep Q-Network (DQN) on several Atari games even with short-lookahead planning, demonstrating its potential as a new way of learning a good state representation."
draft: false
graphLabel: "Value Prediction Network"
graphDescription: "Oh et al. (2017). Learns a dynamics model over abstract states trained to predict future rewards and values rather than observations, then plans with short lookahead. A direct conceptual ancestor of MuZero."
graphEdges:
  - target: model-based-rl
    label: based on
  - target: value-based
    label: combines with
  - target: decoder-free
    label: instance of
  - target: value-expansion
    label: related to
  - target: atari
    label: evaluated on
  - target: muzero
    label: precursor to
  - target: value-equivalence
    label: example of
---
