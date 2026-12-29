---
title: "Improving Zero-Shot Offline RL via Behavioral Task Sampling"
authors: ["Nazim Bendib", "Nicolas Perrin-Gilbert", "Olivier Sigaud"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=VqXCLPKdrp"
abstract: "Offline zero-shot reinforcement learning (RL) aims to learn agents that optimize unseen reward functions without additional environment interaction. The standard approach to this problem trains task-conditioned policies by sampling task vectors that define linear reward functions over learned state representations. In most existing algorithms, these task vectors are randomly sampled, implicitly assuming this adequately captures the structure of the task space. We argue that doing so leads to suboptimal zero-shot generalization. To address this limitation, we propose extracting task vectors directly from the offline dataset and using them to define the task distribution used for policy training. We introduce a simple and general reward function extraction procedure that integrates into existing offline zero-shot RL algorithms. Across multiple benchmark environments and baselines, our approach improves zero-shot performance by an average of 20%, highlighting the importance of principled task sampling in offline zero-shot RL."
draft: false
graphLabel: "Task Sampling"
graphDescription: "Bendib et al. (2026). Zero-shot offline RL usually trains on random reward vectors. Extracting task vectors from the offline dataset itself instead improves zero-shot performance by 20% on average across algorithms."
graphEdges:
  - target: zero-shot-rl
    label: improves
  - target: forward-backward
    label: related to
  - target: offline-rl
    label: instance of
---
