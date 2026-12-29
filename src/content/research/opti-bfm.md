---
title: "Optimistic Task Inference for Behavior Foundation Models"
authors: ["Thomas Rupf", "Marco Bagatella", "Marin Vlastelica", "Andreas Krause"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=m5byThUSNE"
abstract: "Behavior Foundation Models (BFMs) are capable of retrieving high-performing policy for any reward function specified directly at test-time, commonly referred to as zero-shot reinforcement learning (RL). While this is a very efficient process in terms of compute, it can be less so in terms of data: as a standard assumption, BFMs require computing rewards over a non-negligible inference dataset, assuming either access to a functional form of rewards, or significant labeling efforts. To alleviate these limitations, we tackle the problem of task inference purely through interaction with the environment at test-time. We propose OpTI-BFM, an optimistic decision criterion that directly models uncertainty over reward functions and guides BFMs in data collection for task inference. Formally, we provide a regret bound for well- trained BFMs through a direct connection to upper-confidence algorithms for linear bandits. Empirically, we evaluate OpTI-BFM on established zero-shot benchmarks, and observe that it enables successor-features-based BFMs to identify and optimize an unseen reward function in a handful of episodes with minimal compute overhead."
draft: false
graphLabel: "OpTI-BFM"
graphDescription: "Rupf et al. (2026). Lets a behavior foundation model find out its task by interacting instead of needing a labeled dataset: an optimistic criterion over reward uncertainty guides data collection, with a regret bound. A handful of episodes is enough."
graphEdges:
  - target: zero-shot-rl
    label: instance of
  - target: task-inference
    label: uses
  - target: forward-backward
    label: related to
  - target: fb-cpr
    label: related to
---
