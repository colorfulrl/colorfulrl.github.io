---
title: "Flow Matching for Offline Reinforcement Learning with Discrete Actions"
authors: ["Fairoz Nower Khan", "Nabuat Zaman Nahim", "Ruiquan Huang", "Haibo Yang", "Peizhong Ju"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2602.06138"
abstract: "Generative policies based on diffusion models and flow matching have shown strong promise for offline reinforcement learning (RL), but their applicability remains largely confined to continuous action spaces. To address a broader range of offline RL settings, we extend flow matching to a general framework that supports discrete action spaces with multiple objectives. Specifically, we replace continuous flows with continuous-time Markov chains, trained using a Q-weighted flow matching objective. We then extend our design to multi-agent settings, mitigating the exponential growth of joint action spaces via a factorized conditional path. For an oracle single policy-improvement step from the behavior distribution, we theoretically show that, under idealized conditions, the Q-weighted objective recovers the KL-regularized Boltzmann policy. Extensive experiments demonstrate that our method performs robustly across diverse settings and benchmarks, including high-dimensional control, multi-agent games, and dynamically changing preferences over multiple objectives, while achieving competitive performance and demonstrating advantages in multimodal decision-making and preference-conditioned policy representation. Our discrete framework can also be applied to continuous-control problems through action quantization, providing a flexible trade-off between representational complexity and performance."
draft: false
graphLabel: "Discrete Flow Offline RL"
graphDescription: "Khan et al. (2026). Extends flow matching to offline RL with discrete actions by replacing continuous flows with continuous-time Markov chains trained on a Q-weighted objective, then to multi-agent settings through a factorized conditional path."
graphEdges:
  - target: flow-matching
    label: uses
  - target: offline-rl
    label: instance of
  - target: multi-agent-rl
    label: related to
---
