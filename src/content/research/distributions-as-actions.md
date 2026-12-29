---
title: "Distributions as Actions: A Unified Framework for Diverse Action Spaces"
authors: ["Jiamin He", "A. Rupam Mahmood", "Martha White"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=4ol71wMPY8"
abstract: "We introduce a novel reinforcement learning (RL) framework that treats parameterized action distributions as actions, redefining the boundary between agent and environment. This reparameterization makes the new action space continuous, regardless of the original action type (discrete, continuous, hybrid, etc.). Under this new parameterization, we develop a generalized deterministic policy gradient estimator, Distributions-as-Actions Policy Gradient (DA-PG), which has lower variance than the gradient in the original action space. Although learning the critic over distribution parameters poses new challenges, we introduce Interpolated Critic Learning (ICL), a simple yet effective strategy to enhance learning, supported by insights from bandit settings. Building on TD3, a strong baseline for continuous control, we propose a practical actor-critic algorithm, Distributions-as-Actions Actor-Critic (DA-AC). Empirically, DA-AC achieves competitive performance in various settings across discrete, continuous, and hybrid control."
draft: false
graphLabel: "Distributions as Actions"
graphDescription: "He et al. (2026). Treats the parameters of the action distribution as the action itself, giving one continuous framework for discrete, continuous and hybrid action spaces, with a lower-variance policy gradient built on TD3."
graphEdges:
  - target: td3
    label: extends
  - target: dpg
    label: extends
  - target: actor-critic
    label: instance of
---
