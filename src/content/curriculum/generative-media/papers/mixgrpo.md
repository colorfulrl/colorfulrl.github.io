---
title: "MixGRPO: Unlocking Flow-based GRPO Efficiency with Mixed ODE-SDE"
authors: ["Junzhe Li", "Yutao Cui", "Tao Huang", "Weijie Kong", "Yiming Cheng", "Chuxuan Zeng", "Yinping Ma", "Chun Fan", "Miles Yang", "Zhao Zhong", "Liefeng Bo"]
year: 2025
venue: "ECCV 2025"
arxiv: "https://arxiv.org/abs/2507.21802"
abstract: "Although GRPO substantially enhances flow matching models in human preference alignment of image generation, methods such as FlowGRPO and DanceGRPO still exhibit inefficiency due to the necessity of sampling and optimizing over all denoising steps specified by the Markov Decision Process (MDP). In this paper, we propose $\\textbf{MixGRPO}$, a novel framework that leverages the flexibility of mixed sampling strategies through the integration of stochastic differential equations (SDE) and ordinary differential equations (ODE). This streamlines the optimization process within the MDP to improve efficiency and boost performance. Specifically, MixGRPO introduces a sliding window mechanism, using SDE sampling and GRPO-guided optimization only within the window, while applying ODE sampling outside. This design confines sampling randomness to the time-steps within the window, thereby reducing the optimization overhead, and allowing for more focused gradient updates to accelerate convergence. Additionally, as time-steps beyond the sliding window are not involved in optimization, higher-order solvers are supported for faster sampling. So we present a faster variant, termed $\\textbf{MixGRPO-Flash}$, which further improves training efficiency while achieving comparable performance. MixGRPO exhibits substantial gains across multiple dimensions of human preference alignment, outperforming DanceGRPO in both effectiveness and efficiency, with nearly 50% lower training time. Notably, MixGRPO-Flash further reduces training time by 71%."
graphLabel: "MixGRPO"
graphDescription: "Li et al. (2025). Uses randomness only in a sliding window of steps, cutting the cost of training."
draft: false
---
