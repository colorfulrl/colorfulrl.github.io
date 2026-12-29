---
title: "Maximum Entropy Reinforcement Learning with Diffusion Policy"
authors: ["Xiaoyi Dong", "Jian Cheng", "Xi Zhang"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=CpjKXe9rY7"
abstract: "The Soft Actor-Critic (SAC) algorithm with a Gaussian policy has become a mainstream implementation for realizing the Maximum Entropy Reinforcement Learning (MaxEnt RL) objective, which incorporates entropy maximization to encourage exploration and enhance policy robustness. While the Gaussian policy performs well on simpler tasks, its exploration capacity and potential performance in complex multi-goal RL environments are limited by its inherent unimodality. In this paper, we employ the diffusion model, a powerful generative model capable of capturing complex multimodal distributions, as the policy representation to fulfill the MaxEnt RL objective, developing a method named MaxEnt RL with Diffusion Policy (MaxEntDP). Our method enables efficient exploration and brings the policy closer to the optimal MaxEnt policy. Experimental results on Mujoco benchmarks show that MaxEntDP outperforms the Gaussian policy and other generative models within the MaxEnt RL framework, and performs comparably to other state-of-the-art diffusion-based online RL algorithms. Our code is available at https://github.com/diffusionyes/MaxEntDP."
draft: false
graphLabel: "MaxEntDP"
graphDescription: "Dong et al. (2025). Uses a diffusion policy to fulfil the maximum entropy objective, exploring better than Gaussian policies."
graphEdges:
  - target: diffusion-model
    label: uses
  - target: maximum-entropy-rl
    label: extends
  - target: sac
    label: extends
  - target: mujoco
    label: evaluated on
---
