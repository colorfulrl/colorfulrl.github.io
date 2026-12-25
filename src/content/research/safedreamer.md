---
title: "SafeDreamer: Safe Reinforcement Learning with World Models"
authors: ["Weidong Huang", "Jiaming Ji", "Chunhe Xia", "Borong Zhang", "Yaodong Yang"]
year: 2024
venue: "ICLR 2024"
arxiv: "https://arxiv.org/abs/2307.07176"
abstract: "The deployment of Reinforcement Learning (RL) in real-world applications is constrained by its failure to satisfy safety criteria. Existing Safe Reinforcement Learning (SafeRL) methods, which rely on cost functions to enforce safety, often fail to achieve zero-cost performance in complex scenarios, especially vision-only tasks. These limitations are primarily due to model inaccuracies and inadequate sample efficiency. The integration of the world model has proven effective in mitigating these shortcomings. In this work, we introduce SafeDreamer, a novel algorithm incorporating Lagrangian-based methods into world model planning processes within the superior Dreamer framework. Our method achieves nearly zero-cost performance on various tasks, spanning low-dimensional and vision-only input, within the Safety-Gymnasium benchmark, showcasing its efficacy in balancing performance and safety in RL tasks. Further details can be found in the code repository: https://github.com/PKU-Alignment/SafeDreamer."
draft: false
graphLabel: "SafeDreamer"
graphDescription: "Huang et al. (2024). Puts Lagrangian-based safety and planning inside the Dreamer world model. Nearly zero cost on Safety-Gymnasium tasks from both low-dimensional and vision-only input."
graphEdges:
  - target: dreamerv3
    label: extends
  - target: safe-rl
    label: based on
  - target: safety-gymnasium
    label: evaluated on
---
