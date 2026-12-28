---
title: "FastTD3: Simple, Fast, and Capable Reinforcement Learning for Humanoid Control"
authors: ["Younggyo Seo", "Carmelo Sferrazza", "Haoran Geng", "Michal Nauman", "Zhao-Heng Yin", "Pieter Abbeel"]
year: 2025
venue: "arXiv 2025"
arxiv: "https://arxiv.org/abs/2505.22642"
abstract: "Reinforcement learning (RL) has driven significant progress in robotics, but its complexity and long training times remain major bottlenecks. In this report, we introduce FastTD3, a simple, fast, and capable RL algorithm that significantly speeds up training for humanoid robots in popular suites such as HumanoidBench, IsaacLab, and MuJoCo Playground. Our recipe is remarkably simple: we train an off-policy TD3 agent with several modifications -- parallel simulation, large-batch updates, a distributional critic, and carefully tuned hyperparameters. FastTD3 solves a range of HumanoidBench tasks in under 3 hours on a single A100 GPU, while remaining stable during training. We also provide a lightweight and easy-to-use implementation of FastTD3 to accelerate RL research in robotics."
graphLabel: "FastTD3"
graphDescription: "Seo et al. (2025). A simple TD3 variant with parallel simulation and large batches that trains humanoid tasks in a few hours on one GPU."
draft: false
---
