---
title: "Stochastic Latent Actor-Critic: Deep Reinforcement Learning with a Latent Variable Model"
authors: ["Alex X. Lee", "Anusha Nagabandi", "Pieter Abbeel", "Sergey Levine"]
year: 2019
venue: "NeurIPS 2020"
arxiv: "https://arxiv.org/abs/1907.00953"
abstract: "Deep reinforcement learning (RL) algorithms can use high-capacity deep networks to learn directly from image observations. However, these high-dimensional observation spaces present a number of challenges in practice, since the policy must now solve two problems: representation learning and task learning. In this work, we tackle these two problems separately, by explicitly learning latent representations that can accelerate reinforcement learning from images. We propose the stochastic latent actor-critic (SLAC) algorithm: a sample-efficient and high-performing RL algorithm for learning policies for complex continuous control tasks directly from high-dimensional image inputs. SLAC provides a novel and principled approach for unifying stochastic sequential models and RL into a single method, by learning a compact latent representation and then performing RL in the model's learned latent space. Our experimental evaluation demonstrates that our method outperforms both model-free and model-based alternatives in terms of final performance and sample efficiency, on a range of difficult image-based control tasks. Our code and videos of our results are available at our website."
draft: false
graphLabel: "SLAC"
graphDescription: "Lee et al. (2020). Stochastic Latent Actor-Critic: learns a sequential latent-variable model of image observations and runs SAC in that latent space, separating representation learning from task learning."
graphEdges:
  - target: sac
    label: extends
  - target: latent-dynamics
    label: uses
  - target: pomdp
    label: addresses
  - target: control-as-inference
    label: based on
  - target: dm-control
    label: evaluated on
---
