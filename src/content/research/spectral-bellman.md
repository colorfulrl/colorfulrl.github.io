---
title: "Spectral Bellman Method: Unifying Representation and Exploration in RL"
authors: ["Ofir Nabati", "Bo Dai", "Shie Mannor", "Guy Tennenholtz"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=tHmiydOQhn"
abstract: "Representation learning is critical to the empirical and theoretical success of reinforcement learning. However, many existing methods are induced from model-learning aspects, misaligning them with the RL task in hand. This work introduces the Spectral Bellman Method, a novel framework derived from the Inherent Bellman Error (IBE) condition. It aligns representation learning with the fundamental structure of Bellman updates across a space of possible value functions, making it directly suited for value-based RL. Our key insight is a fundamental spectral relationship: under the zero-IBE condition, the transformation of a distribution of value functions by the Bellman operator is intrinsically linked to the feature covariance structure. This connection yields a new, theoretically-grounded objective for learning state-action features that capture this Bellman-aligned covariance, requiring only a simple modification to existing algorithms. We demonstrate that our learned representations enable structured exploration by aligning feature covariance with Bellman dynamics, improving performance in hard-exploration and long-horizon tasks. Our framework naturally extends to multi-step Bellman operators, offering a principled path toward learning more powerful and structurally sound representations for value-based RL."
draft: false
graphLabel: "Spectral Bellman"
graphDescription: "Nabati et al. (2026). Derives features directly from how the Bellman operator transforms value functions, rather than from model learning. The aligned feature covariance then also supports structured exploration."
graphEdges:
  - target: value-based
    label: instance of
  - target: proto-value-networks
    label: related to
  - target: exploration
    label: related to
---
