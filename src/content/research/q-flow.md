---
title: "Q-Flow: Stable and Expressive Reinforcement Learning with Flow-based Policy"
authors: ["JaeHyeok Doo", "Byeongguk Jeon", "Seonghyeon Ye", "Kimin Lee", "Minjoon Seo"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=oZqOS1N6Ag"
abstract: "There is growing interest in utilizing flow-based models as decision-making policies in reinforcement learning due to their high expressive capacity. However, effectively leveraging this expressivity for value maximization remains challenging, as naive gradient-based optimization requires backpropagating through numerical solvers and often leads to instability. Existing approaches typically address this issue by restricting the expressive capacity of flow-based policies, resulting in a trade-off between optimization stability and representational flexibility. To resolve this, we introduce Q-Flow, a framework that leverages the deterministic nature of flow dynamics to explicitly propagate terminal trajectory value to intermediate latent states along the policy-induced flow. This formulation enables stable policy optimization using intermediate value gradients without unrolling the numerical solver, effectively bridging the gap between stability and expressivity. We evaluate Q-Flow in the offline learning setting on the challenging OGBench suite, where it consistently outperforms state-of-the-art baselines by an average of 10.6 percentage points, while also enabling stable online adaptation within the same framework."
draft: false
graphLabel: "Q-Flow"
graphDescription: "Doo et al. (2026). Uses the deterministic flow to carry the final action value back to intermediate latent states, so an expressive flow policy can be improved without unrolling the numerical solver. Evaluated offline on OGBench."
graphEdges:
  - target: generative-policy
    label: instance of
  - target: offline-rl
    label: instance of
  - target: flow-matching
    label: uses
  - target: ogbench
    label: evaluated on
---
