---
title: "Pessimistic Bootstrapping for Uncertainty-Driven Offline Reinforcement Learning"
authors: ["Chenjia Bai", "Lingxiao Wang", "Zhuoran Yang", "Zhihong Deng", "Animesh Garg", "Peng Liu", "Zhaoran Wang"]
year: 2022
venue: "ICLR 2022"
arxiv: "https://arxiv.org/abs/2202.11566"
abstract: "Offline Reinforcement Learning (RL) aims to learn policies from previously collected datasets without exploring the environment. Directly applying off-policy algorithms to offline RL usually fails due to the extrapolation error caused by the out-of-distribution (OOD) actions. Previous methods tackle such problem by penalizing the Q-values of OOD actions or constraining the trained policy to be close to the behavior policy. Nevertheless, such methods typically prevent the generalization of value functions beyond the offline data and also lack precise characterization of OOD data. In this paper, we propose Pessimistic Bootstrapping for offline RL (PBRL), a purely uncertainty-driven offline algorithm without explicit policy constraints. Specifically, PBRL conducts uncertainty quantification via the disagreement of bootstrapped Q-functions, and performs pessimistic updates by penalizing the value function based on the estimated uncertainty. To tackle the extrapolating error, we further propose a novel OOD sampling method. We show that such OOD sampling and pessimistic bootstrapping yields provable uncertainty quantifier in linear MDPs, thus providing the theoretical underpinning for PBRL. Extensive experiments on D4RL benchmark show that PBRL has better performance compared to the state-of-the-art algorithms."
draft: false
graphLabel: "PBRL"
graphDescription: "Bai et al. (2022). Pessimistic Bootstrapping uses disagreement between bootstrapped Q-functions as an uncertainty penalty and samples out-of-distribution actions. Provably quantifies uncertainty in linear MDPs."
graphEdges:
  - target: offline-rl
    label: based on
  - target: epistemic-uncertainty
    label: uses
  - target: bootstrapped-dqn
    label: extends
  - target: d4rl
    label: evaluated on
---
