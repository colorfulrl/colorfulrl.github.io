---
title: "Video-Based Optimal Transport for Feedback-Efficient Offline Preference-Based Reinforcement Learning"
authors: ["Minh-Tung Luu", "Hwanhee Kim", "Younghwan Lee", "Chang D. Yoo"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=G8LVO5easu"
abstract: "Conveying complex objectives to reinforcement learning (RL) agents often requires meticulous reward engineering. Preference-based RL (PbRL) offers a promising alternative by learning reward functions from human feedback, but its scalability is hindered by high labeling costs. Inspired by advances in Video Foundation Models (ViFMs), we present Video-based Optimal Transport Preference (VOTP), a semi-supervised framework that learns effective reward functions from only a handful of labels. By leveraging optimal transport to align visual trajectories within the rich representation space of ViFMs, VOTP effectively generates high-fidelity pseudo-labels for large amounts of unlabeled data, substantially reducing human supervision. Extensive experiments across locomotion and manipulation benchmarks demonstrate the superiority of VOTP, which outperforms state-of-the-art offline PbRL methods under limited feedback budgets. We also showcase the robustness of VOTP in the presence of visual distractors and validate its utility on real robotic tasks, where it learns meaningful rewards with minimal human input."
draft: false
graphLabel: "VOTP"
graphDescription: "Luu et al. (2026). Learns rewards from only a handful of human preferences by using optimal transport in the feature space of a video foundation model to pseudo-label the rest of the offline data. Also tested on real robots."
graphEdges:
  - target: pbrl-offline
    label: based on
  - target: offline-rl
    label: instance of
  - target: rlhf
    label: related to
  - target: rl-vlm-f
    label: related to
---
