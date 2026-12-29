---
title: "Flow-Based Policy for Online Reinforcement Learning"
authors: ["Lei Lv", "Yunfei Li", "Yu Luo", "Fuchun Sun", "Tao Kong", "Jiafeng Xu", "Xiao Ma"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=CANUXhPoyn"
abstract: "We present FlowRL, a novel framework for online reinforcement learning that integrates flow-based policy representation with Wasserstein-2-regularized optimization. We argue that in addition to training signals, enhancing the expressiveness of the policy class is crucial for the performance gains in RL. Flow-based generative models offer such potential, excelling at capturing complex, multimodal action distributions. However, their direct application in online RL is challenging due to a fundamental objective mismatch: standard flow training optimizes for static data imitation, while RL requires value-based policy optimization through a dynamic buffer, leading to difficult optimization landscapes. FlowRL first models policies via a state-dependent velocity field, generating actions through deterministic ODE integration from noise. We derive a constrained policy search objective that jointly maximizes Q through the flow polciy while bounding the Wasserstein-2 distance to a behavior-optimal policy implicitly derived from the replay buffer. This formulation effectively aligns the flow optimization with the RL objective, enabling efficient and value-aware policy learning despite the complexity of the policy class. Empirical evaluations on DMControl and Humanoidbench demonstrate that FlowRL achieves competitive performance in online reinforcement learning benchmarks."
draft: false
graphLabel: "FlowRL"
graphDescription: "Lv et al. (2025). Trains a flow policy online by maximizing Q while bounding the Wasserstein-2 distance to a behavior-optimal policy implicit in the replay buffer."
graphEdges:
  - target: flow-matching
    label: uses
  - target: experience-replay
    label: uses
  - target: generative-policy
    label: instance of
  - target: fql
    label: related to
---
