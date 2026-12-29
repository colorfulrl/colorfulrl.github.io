---
title: "AdamO: A Collapse-Suppressed Optimizer for Offline RL"
authors: ["Nan Qiao", "Sheng Yue", "Shuning Wang", "Ju Ren"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=mMlt3tQ7Ot"
abstract: "Offline reinforcement learning (RL) can fail spectacularly when bootstrapped temporal-difference (TD) updates amplify their own errors, driving the critic toward extreme and unusable Q-values. A key counterintuitive insight of this work is that collapse is not only a property of the backup rule or network architecture: the optimizer alone can directly trigger or suppress instability. From a control-theoretic viewpoint, we model offline TD learning as a feedback system and analyze Adam-based critic updates. This yields a necessary and sufficient condition for stability: training is stable if and only if the spectral radius of the update dynamics is strictly below one. Further analysis reveals that standard Adam updates can inadvertently distort the parameter geometry, necessitating explicit orthogonality constraints to prevent TD error amplification. To this end, we propose AdamO, an Adam-based optimizer with a decoupled orthogonality correction regulated by a strict task-alignment budget. We prove that this design theoretically guarantees worst-case task safety and preserves Adam’s continuous-time dissipative dynamics. Empirically, AdamO is plug-and-play across diverse offline RL baselines, improving stability and returns across a broad suite of benchmarks."
draft: false
graphLabel: "AdamO"
graphDescription: "Qiao et al. (2026). Shows that the optimizer alone can trigger or prevent collapse in offline TD learning. AdamO adds a decoupled orthogonality correction to Adam, derived from a stability condition on the update dynamics."
graphEdges:
  - target: q-value-divergence
    label: addresses
  - target: deadly-triad
    label: addresses
  - target: offline-rl
    label: instance of
---
