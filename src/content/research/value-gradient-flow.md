---
title: "Reinforcement Learning via Value Gradient Flow"
authors: ["Haoran Xu", "Kaiwen Hu", "Somayeh Sojoudi", "Amy Zhang"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=JLL4VNVhM9"
abstract: "We study behavior-regularized reinforcement learning (RL), where regularization toward a reference distribution (the dataset in offline RL or the base model in LLM RL finetuning) is essential to prevent value over-optimization caused by erroneous out-of-distribution extrapolation. Existing methods either rely on reparameterized policy gradient, which are difficult to scale to large generative models, or on reject sampling, which can be overly conservative when attempting to move beyond the behavior support. In this paper, we propose Value Gradient Flow (VGF), a scalable new paradigm for behavior-regularized RL. VGF casts behavior-regularized RL as an optimal transport problem that maps the reference distribution to the value-induced optimal policy distribution. We solve this transport problem via discrete gradient flow, where value gradients guide particles initialized from the reference distribution. Our analysis shows that VGF imposes regularization implicitly by controlling the transport budget. VGF eliminates explicit policy parameterization while remaining expressive and flexible, this enables adaptive test-time scaling by adjusting the transport budget. Extensive experiments demonstrate that VGF significantly outperforms prior methods, achieving state-of-the-art results on offline RL benchmarks (D4RL, OGBench) and LLM RL tasks."
draft: false
graphLabel: "VGF"
graphDescription: "Xu et al. (2026). Treats behavior-regularized RL as optimal transport: particles start from the reference distribution and move along value gradients, with a transport budget as the regularizer. No explicit policy network is needed."
graphEdges:
  - target: offline-rl
    label: instance of
  - target: generative-policy
    label: instance of
  - target: cfgrl
    label: related to
---
