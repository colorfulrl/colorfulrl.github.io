---
title: "Efficient Online Reinforcement Learning with Offline Data"
authors: ["Philip J. Ball", "Laura Smith", "Ilya Kostrikov", "Sergey Levine"]
year: 2023
venue: "ICML 2023"
arxiv: "https://arxiv.org/abs/2302.02948"
abstract: "Sample efficiency and exploration remain major challenges in online reinforcement learning (RL). A powerful approach that can be applied to address these issues is the inclusion of offline data, such as prior trajectories from a human expert or a sub-optimal exploration policy. Previous methods have relied on extensive modifications and additional complexity to ensure the effective use of this data. Instead, we ask: can we simply apply existing off-policy methods to leverage offline data when learning online? In this work, we demonstrate that the answer is yes; however, a set of minimal but important changes to existing off-policy RL algorithms are required to achieve reliable performance. We extensively ablate these design choices, demonstrating the key factors that most affect performance, and arrive at a set of recommendations that practitioners can readily apply, whether their data comprise a small number of expert demonstrations or large volumes of sub-optimal trajectories. We see that correct application of these simple recommendations can provide a 2.5× improvement over existing approaches across a diverse set of competitive benchmarks, with no additional computational overhead. We have released our code at https://github.com/ikostrikov/rlpd."
draft: false
graphLabel: "RLPD"
graphDescription: "Ball et al. (2023). Asks whether existing off-policy methods can simply use offline data while learning online. They can, given a minimal set of design choices such as symmetric sampling and layer-normalized critics."
graphEdges:
  - target: offline-to-online
    label: based on
  - target: sac
    label: extends
  - target: replay-ratio
    label: uses
  - target: experience-replay
    label: uses
  - target: redq
    label: builds on
  - target: d4rl
    label: evaluated on
---
