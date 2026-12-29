---
title: "Distributional value gradients for stochastic environments"
authors: ["Baptiste Debes", "Tinne Tuytelaars"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=6hZAo6fZvJ"
abstract: "Gradient-regularized value learning methods improve sample efficiency by leveraging learned models of transition dynamics and rewards to estimate return gradients. However, existing approaches, such as MAGE, struggle in stochastic or noisy environments, limiting their applicability. In this work, we address these limitations by extending distributional reinforcement learning on continuous state-action spaces to model not only the distribution over scalar state-action value functions but also over their gradients. We refer to this approach as Distributional Sobolev Training. Inspired by Stochastic Value Gradients (SVG), our method utilizes a one-step world model of reward and transition distributions implemented via a conditional Variational Autoencoder (cVAE). The proposed framework is sample-based and employs Max-sliced Maximum Mean Discrepancy (MSMMD) to instantiate the distributional Bellman operator. We prove that the Sobolev-augmented Bellman operator is a contraction with a unique fixed point, and highlight a fundamental smoothness trade-off underlying contraction in gradient-aware RL. To validate our method, we first showcase its effectiveness on a simple stochastic reinforcement‐learning toy problem, then benchmark its performance on several MuJoCo environments."
draft: false
graphLabel: "Distributional Sobolev"
graphDescription: "Debes & Tuytelaars (2026). Models distributions over both action values and their gradients, using a one-step generative world model and an MMD-based Bellman operator proven to contract. Extends value-gradient methods to stochastic environments."
graphEdges:
  - target: distributional-rl
    label: instance of
  - target: svg
    label: extends
  - target: mmd-dqn
    label: related to
---
