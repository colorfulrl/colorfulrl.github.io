---
title: "Option-aware Temporally Abstracted Value for Offline Goal-Conditioned Reinforcement Learning"
authors: ["Hongjoon Ahn", "Heewoong Choi", "Jisu Han", "Taesup Moon"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=gfXBNBKx02"
abstract: "Offline goal-conditioned reinforcement learning (GCRL) offers a practical learning paradigm in which goal-reaching policies are trained from abundant state–action trajectory datasets without additional environment interaction. However, offline GCRL still struggles with long-horizon tasks, even with recent advances that employ hierarchical policy structures, such as HIQL. Identifying the root cause of this challenge, we observe the following insight. Firstly, performance bottlenecks mainly stem from the high-level policy’s inability to generate appropriate subgoals. Secondly, when learning the high-level policy in the long-horizon regime, the sign of the advantage estimate frequently becomes incorrect. Thus, we argue that improving the value function to produce a clear advantage estimate for learning the high-level policy is essential. In this paper, we propose a simple yet effective solution: Option-aware Temporally Abstracted value learning, dubbed OTA, which incorporates temporal abstraction into the temporal-difference learning process. By modifying the value update to be option-aware, our approach contracts the effective horizon length, enabling better advantage estimates even in long-horizon regimes. We experimentally show that the high-level policy learned using the OTA value function achieves strong performance on complex tasks from OGBench, a recently proposed offline GCRL benchmark, including maze navigation and visual robotic manipulation environments. Our code is available at https://github.com/ota-v/ota-v"
draft: false
graphLabel: "OTA"
graphDescription: "Ahn et al. (2025). Learns option-aware values that shorten the effective horizon, so the high-level policy gets correct advantage signs on long tasks."
graphEdges:
  - target: hiql
    label: improves
  - target: goal-conditioned-rl
    label: addresses
  - target: temporal-abstraction
    label: addresses
  - target: options-framework
    label: uses
---
