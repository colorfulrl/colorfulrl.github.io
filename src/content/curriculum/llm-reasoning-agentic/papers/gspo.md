---
title: "Group Sequence Policy Optimization"
authors: ["Chujie Zheng", "Shixuan Liu", "Mingze Li", "Xiong-Hui Chen", "Bowen Yu", "Chang Gao", "Kai Dang", "Yuqiong Liu", "Rui Men", "An Yang", "Jingren Zhou", "Junyang Lin"]
year: 2025
venue: "arXiv 2025"
arxiv: "https://arxiv.org/abs/2507.18071"
abstract: "This paper introduces Group Sequence Policy Optimization (GSPO), our stable, efficient, and performant reinforcement learning algorithm for training large language models. Unlike previous algorithms that adopt token-level importance ratios, GSPO defines the importance ratio based on sequence likelihood and performs sequence-level clipping, rewarding, and optimization. We demonstrate that GSPO achieves superior training efficiency and performance compared to the GRPO algorithm, notably stabilizes Mixture-of-Experts (MoE) RL training, and has the potential for simplifying the design of RL infrastructure. These merits of GSPO have contributed to the remarkable improvements in the latest Qwen3 models."
graphLabel: "GSPO"
graphDescription: "Zheng et al. (2025, Qwen). Tính importance ratio trên cả chuỗi thay vì từng token như GRPO, nên train ổn định hơn, nhất là với model Mixture-of-Experts. Được dùng cho Qwen3."
draft: false
---
