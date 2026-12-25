---
title: "ProMP: Proximal Meta-Policy Search"
authors: ["Jonas Rothfuss", "Dennis Lee", "Ignasi Clavera", "Tamim Asfour", "Pieter Abbeel"]
year: 2019
venue: "ICLR 2019"
arxiv: "https://arxiv.org/abs/1810.06784"
abstract: "Credit assignment in Meta-reinforcement learning (Meta-RL) is still poorly understood. Existing methods either neglect credit assignment to pre-adaptation behavior or implement it naively. This leads to poor sample-efficiency during meta-training as well as ineffective task identification strategies. This paper provides a theoretical analysis of credit assignment in gradient-based Meta-RL. Building on the gained insights we develop a novel meta-learning algorithm that overcomes both the issue of poor credit assignment and previous difficulties in estimating meta-policy gradients. By controlling the statistical distance of both pre-adaptation and adapted policies during meta-policy search, the proposed algorithm endows efficient and stable meta-learning. Our approach leads to superior pre-adaptation policy behavior and consistently outperforms previous Meta-RL algorithms in sample-efficiency, wall-clock time, and asymptotic performance."
draft: false
graphLabel: "ProMP"
graphDescription: "Rothfuss et al. (2019). Analyses credit assignment to pre-adaptation behaviour in gradient-based meta-RL and derives a low-variance surrogate. Controls the statistical distance of policies for stable and efficient meta-learning."
graphEdges:
  - target: maml
    label: improves
  - target: meta-rl
    label: based on
  - target: trust-region
    label: uses
  - target: credit-assignment
    label: addresses
---
