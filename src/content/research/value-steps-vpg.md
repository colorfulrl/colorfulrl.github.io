---
title: "Improving Value Estimation Critically Enhances Vanilla Policy Gradient"
authors: ["Tao Wang", "Ruipeng Zhang", "Sicun Gao"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=Nq3oz7vn3j"
abstract: "Modern policy gradient algorithms, such as TRPO and PPO, outperform vanilla policy gradient in many RL tasks. Questioning the common belief that enforcing approximate trust regions leads to steady policy improvement in practice, we show that the more critical factor is the enhanced value estimation accuracy from more value update steps in each iteration. To demonstrate, we show that by simply increasing the number of value update steps per iteration, vanilla policy gradient itself can achieve performance comparable to or better than PPO in all the standard continuous control benchmark environments. Importantly, this simple change to vanilla policy gradient is significantly more robust to hyperparameter choices, opening up the possibility that RL algorithms may still become more effective and easier to use."
draft: false
graphLabel: "Value Steps in VPG"
graphDescription: "Wang et al. (2025). Shows that more value updates per iteration, not trust regions, let vanilla policy gradient match PPO."
graphEdges:
  - target: policy-gradient
    label: analyzes
  - target: trust-region
    label: analyzes
  - target: ppo
    label: related to
---
