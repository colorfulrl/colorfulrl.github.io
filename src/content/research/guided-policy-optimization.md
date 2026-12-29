---
title: "Guided Policy Optimization under Partial Observability"
authors: ["Yueheng Li", "Guangming Xie", "Zongqing Lu"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=SYLarqWqVH"
abstract: "Reinforcement Learning (RL) in partially observable environments poses significant challenges due to the complexity of learning under uncertainty. While additional information, such as that available in simulations, can enhance training, effectively leveraging it remains an open problem. To address this, we introduce Guided Policy Optimization (GPO), a framework that co-trains a guider and a learner. The guider takes advantage of privileged information while ensuring alignment with the learner's policy that is primarily trained via imitation learning. We theoretically demonstrate that this learning scheme achieves optimality comparable to direct RL, thereby overcoming key limitations inherent in existing approaches. Empirical evaluations show strong performance of GPO across various tasks, including continuous control with partial observability and noise, and memory-based challenges, significantly outperforming existing methods."
draft: false
graphLabel: "GPO"
graphDescription: "Li et al. (2026). Co-trains a guider that sees privileged simulator information and a learner that imitates it, while keeping the guider close to what the learner can do. In theory matches direct RL; strong in memory-based and noisy tasks."
graphEdges:
  - target: pomdp
    label: addresses
  - target: imitation-learning
    label: uses
  - target: guided-policy-search
    label: related to
---
