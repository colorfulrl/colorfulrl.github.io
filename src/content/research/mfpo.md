---
title: "Mean Flow Policy Optimization"
authors: ["Xiaoyi Dong", "Xi Zhang", "Jian Cheng"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=88H3V90Wzo"
abstract: "Diffusion models have recently emerged as expressive policy representations for online reinforcement learning (RL). However, their iterative generative processes introduce substantial training and inference overhead. To overcome this limitation, we propose to represent policies using MeanFlow models, a class of few-step flow-based generative models, to improve training and inference efficiency over diffusion-based RL approaches. To promote exploration, we optimize MeanFlow policies under the maximum entropy RL framework via soft policy iteration, and address two key challenges specific to MeanFlow policies: action likelihood evaluation and soft policy improvement. Experiments on MuJoCo, DeepMind Control Suite and HumanoidBench benchmarks demonstrate that our method, Mean Flow Policy Optimization (MFPO), achieves performance comparable to or exceeding current diffusion-based baselines while considerably reducing training and inference time. Our code is available at https://github.com/dongxiaoyi-xyz/MFPO."
draft: false
graphLabel: "MFPO"
graphDescription: "Dong et al. (2026). Represents the policy with MeanFlow models, which need only a few generation steps, and trains it with maximum-entropy soft policy iteration. Performs on par with or above diffusion-based RL with much less training and inference time."
graphEdges:
  - target: maximum-entropy-rl
    label: instance of
  - target: generative-policy
    label: instance of
  - target: dacer
    label: related to
  - target: mujoco
    label: evaluated on
  - target: dm-control
    label: evaluated on
---
