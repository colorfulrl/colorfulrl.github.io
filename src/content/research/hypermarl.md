---
title: "HyperMARL: Adaptive Hypernetworks for Multi-Agent RL"
authors: ["Kale-ab Tessera", "Muhammad Arrasy Rahman", "Amos Storkey", "Stefano Albrecht"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=56CgYnf9Dr"
abstract: "Adaptive cooperation in multi-agent reinforcement learning (MARL) requires policies to express homogeneous, specialised, or mixed behaviours, yet achieving this adaptivity remains a critical challenge. While parameter sharing (PS) is standard for efficient learning, it notoriously suppresses the behavioural diversity required for specialisation. This failure is largely due to cross-agent gradient interference, a problem we find is surprisingly exacerbated by the common practice of coupling agent IDs with observations. Existing remedies typically add complexity through altered objectives, manual preset diversity levels, or sequential updates -- raising a fundamental question: can shared policies adapt without these intricacies? We propose a solution built on a key insight: an agent-conditioned hypernetwork can generate agent-specific parameters and decouple observation- and agent-conditioned gradients, directly countering the interference from coupling agent IDs with observations. Our resulting method, HyperMARL, avoids the complexities of prior work and empirically reduces policy gradient variance. Across diverse MARL benchmarks (22 scenarios, up to 30 agents), HyperMARL achieves performance competitive with six key baselines while preserving behavioural diversity comparable to non-parameter sharing methods, establishing it as a versatile and principled approach for adaptive MARL. The code is publicly available at https://github.com/KaleabTessera/HyperMARL."
draft: false
graphLabel: "HyperMARL"
graphDescription: "Tessera et al. (2025). Generates agent-specific parameters with a hypernetwork, which removes the gradient interference that comes with parameter sharing."
graphEdges:
  - target: multi-agent-rl
    label: addresses
  - target: mappo
    label: related to
  - target: ippo
    label: related to
---
