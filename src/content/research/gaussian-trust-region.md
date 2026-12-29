---
title: "Local Guidance, Global Impact: Gaussian-Reshaped Trust Region Unlocks Behavior Transitions"
authors: ["Bingxu Liu", "Jiashun Liu", "Johan Obando Ceron", "Hao Wang", "Runze Liu", "Pablo Samuel Castro", "Aaron Courville", "Ling Pan"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=3yresnLxCf"
abstract: "While Proximal Policy Optimization (PPO) demonstrates strong performance in stationary settings, we show that its standard optimization paradigm struggles in continual and non-stationary environments. The failure does not stem from insufficient model capacity or overly restrictive clipping. Instead, PPO performs persistent, directionally inefficient local updates, which indicates a lack of geometry-aware guidance for accumulating meaningful behavioral change and ultimately hindering transitions toward new behavior patterns. Although divergence-based regularization introduces partial geometric awareness, its monotonically increasing penalties implicitly discourage large policy deviations, even when such shifts are necessary for effective adaptation. To address this limitation, we propose Gaussian Trust Region Policy Optimization (GTR), which reshapes the trust region using a Gaussian kernel. The resulting constraint is bounded and non-monotonic, providing strong local stability while progressively relaxing under sustained high-advantage updates. To further improve robustness, we introduce a Mixture Gaussian Anchor that adapts to recent policy trajectories, reducing variance induced by stale references. GTR is architecture-agnostic and achieves strong performance across games, simulated robotic control, open-world exploration, and language model post-training. These results demonstrate that geometry-aware trust-region design can be a promising direction for robust reinforcement learning in complex non-stationary environments."
draft: false
graphLabel: "GTR"
graphDescription: "Liu et al. (2026). Reshapes the trust region of PPO-style updates with a Gaussian kernel: strict for small steps, but relaxing under sustained high advantage, so a policy can leave an old behavior for a new one. A mixture anchor reduces variance."
graphEdges:
  - target: ppo
    label: extends
  - target: trust-region
    label: instance of
---
