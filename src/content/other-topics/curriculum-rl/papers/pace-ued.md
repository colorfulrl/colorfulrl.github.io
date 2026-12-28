---
title: "PACE: Parameter Change for Unsupervised Environment Design"
authors: ["Fang Yuan", "Quanjun Yin", "Siqi Shen", "Yuxiang Xie", "Junqiang Yang", "Long Qin", "Junjie Zeng", "Qinglun Li"]
year: 2026
venue: "arXiv 2026"
arxiv: "https://arxiv.org/abs/2605.01358"
abstract: "Unsupervised Environment Design (UED) offers a promising paradigm for improving reinforcement learning generalization by adaptively shaping training environments, but it requires reliable environment evaluation to remain effective. However, existing UED methods evaluate environments using indirect proxy signals such as regret, value-based errors, or Monte Carlo, which suffer from bias, high variance, or substantial computational overhead and fail to reflect agent realized learning progress. To address these limitations, we propose Parameter Change Environment Design (PACE), which evaluates an environment through the policy parameter change induced by training on that environment, directly grounding environment selection in realized learning progress. Specifically, PACE assigns environment value using a first-order approximation of the policy optimization objective, where the improvement induced by an environment is proportional to the squared L2 norm of the corresponding parameter update, enabling low-variance and computation-efficient evaluation without additional rollouts. Experiments on MiniGrid and Craftax show that PACE consistently outperforms established UED baselines, achieving higher IQM and smaller Optimality Gap on OOD evaluations, including an IQM of 96.4% and an Optimality Gap of 17.2% on MiniGrid."
graphLabel: "PACE"
graphDescription: "Yuan et al. (2026). Scores an environment by how much training on it changes the policy parameters, a first-order proxy for real learning progress."
draft: false
---
