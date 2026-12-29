---
title: "One-Step Flow Q-Learning: Addressing the Diffusion Policy Bottleneck in Offline Reinforcement Learning"
authors: ["Xuan Thanh Nguyen", "Chang Yoo"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=60VgwdzxDM"
abstract: "Diffusion Q-Learning (DQL) has established diffusion policies as a high-performing paradigm for offline reinforcement learning, but its reliance on multi-step denoising for action generation renders both training and inference slow and fragile. Existing efforts to accelerate DQL toward one-step denoising typically rely on auxiliary modules or policy distillation, sacrificing either simplicity or performance. It remains unclear whether a one-step policy can be trained directly without such trade-offs. To this end, we introduce One-Step Flow Q-Learning (OFQL), a novel framework that enables effective one-step action generation during both training and inference, without auxiliary modules or distillation. OFQL reformulates the DQL policy within the Flow Matching (FM) paradigm but departs from conventional FM by learning an average velocity field that directly supports accurate one-step action generation. This design removes the need for multi-step denoising and backpropagation-through-time updates, resulting in substantially faster and more robust learning. Extensive experiments on the D4RL benchmark show that OFQL, despite generating actions in a single step, not only significantly reduces computation during both training and inference but also outperforms multi-step DQL by a large margin. Furthermore, OFQL surpasses all other baselines, achieving state-of-the-art performance in D4RL."
draft: false
graphLabel: "OFQL"
graphDescription: "Nguyen & Yoo (2026). One-Step Flow Q-Learning recasts Diffusion Q-Learning with flow matching and learns an average velocity field, so a single step yields an accurate action with no distillation or auxiliary modules."
graphEdges:
  - target: diffusion-ql
    label: extends
  - target: flow-matching
    label: uses
  - target: offline-rl
    label: instance of
  - target: d4rl
    label: evaluated on
---
