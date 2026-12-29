---
title: "Path-Coupled Bellman Flows for Distributional Reinforcement Learning"
authors: ["Boyang Xu", "Qing Zou", "Siqin Yang", "Hao Yan"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=Ps58JvpLT7"
abstract: "Distributional reinforcement learning (DRL) models the full return distribution, but typically relies on finite-dimensional categorical or quantile approximations, often involving projection or quantile-regression approximations to the Bellman target, together with independently sampled bootstrap targets that obscure transport structure and add variance. We present Path-Coupled Bellman Flows (PCBF), a continuous-time DRL method that encodes Bellman endpoint consistency and pathwise Bellman-coupled geometry within generative flow trajectories. PCBF represents return distributions via flow matching and couples the paths of consecutive states through shared base noise, yielding a geometric Bellman flow relation between velocity fields. This structure enables a λ-parameterized control-variate target that reduces training variance while preserving the source and Bellman endpoint geometry. Experiments on analytically tractable MRPs, OGBench, and D4RL show improved distributional fidelity, training stability, and competitive offline RL performance."
draft: false
graphLabel: "PCBF"
graphDescription: "Xu et al. (2026). Path-Coupled Bellman Flows represent return distributions with flow matching and share the same noise between successive states, so the Bellman relation holds along the whole path. A control variate lowers training variance."
graphEdges:
  - target: distributional-rl
    label: instance of
  - target: flow-matching
    label: uses
  - target: value-flows
    label: related to
---
