---
title: "Understanding and Preventing Capacity Loss in Reinforcement Learning"
authors: ["Clare Lyle", "Mark Rowland", "Will Dabney"]
year: 2022
venue: "ICLR 2022"
arxiv: "https://arxiv.org/abs/2204.09560"
abstract: "The reinforcement learning (RL) problem is rife with sources of non-stationarity, making it a notoriously difficult problem domain for the application of neural networks. We identify a mechanism by which non-stationary prediction targets can prevent learning progress in deep RL agents: capacity loss, whereby networks trained on a sequence of target values lose their ability to quickly update their predictions over time. We demonstrate that capacity loss occurs in a range of RL agents and environments, and is particularly damaging to performance in sparse-reward tasks. We then present a simple regularizer, Initial Feature Regularization (InFeR), that mitigates this phenomenon by regressing a subspace of features towards its value at initialization, leading to significant performance improvements in sparse-reward environments such as Montezuma's Revenge. We conclude that preventing capacity loss is crucial to enable agents to maximally benefit from the learning signals they obtain throughout the entire training trajectory."
draft: false
graphLabel: "Capacity Loss (InFeR)"
graphDescription: "Lyle et al. (2022). Networks trained on a sequence of changing targets lose the ability to fit new ones quickly, most harmfully in sparse-reward tasks. InFeR regresses a subspace of features toward its initial values to prevent this."
graphEdges:
  - target: plasticity
    label: diagnoses
  - target: sparse-reward
    label: related to
  - target: atari
    label: evaluated on
  - target: understanding-plasticity
    label: precursor to
---
