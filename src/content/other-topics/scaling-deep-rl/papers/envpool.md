---
title: "EnvPool: A Highly Parallel Reinforcement Learning Environment Execution Engine"
authors: ["Jiayi Weng", "Min Lin", "Shengyi Huang", "Bo Liu", "Denys Makoviichuk", "Viktor Makoviychuk", "Zichen Liu", "Yufan Song", "Ting Luo", "Yukun Jiang", "Zhongwen Xu", "Shuicheng Yan"]
year: 2022
venue: "NeurIPS 2022"
arxiv: "https://arxiv.org/abs/2206.10558"
abstract: "There has been significant progress in developing reinforcement learning (RL) training systems. Past works such as IMPALA, Apex, Seed RL, Sample Factory, and others, aim to improve the system's overall throughput. In this paper, we aim to address a common bottleneck in the RL training system, i.e., parallel environment execution, which is often the slowest part of the whole system but receives little attention. With a curated design for paralleling RL environments, we have improved the RL environment simulation speed across different hardware setups, ranging from a laptop and a modest workstation, to a high-end machine such as NVIDIA DGX-A100. On a high-end machine, EnvPool achieves one million frames per second for the environment execution on Atari environments and three million frames per second on MuJoCo environments. When running EnvPool on a laptop, the speed is 2.8x that of the Python subprocess. Moreover, great compatibility with existing RL training libraries has been demonstrated in the open-sourced community, including CleanRL, rl_games, DeepMind Acme, etc. Finally, EnvPool allows researchers to iterate their ideas at a much faster pace and has great potential to become the de facto RL environment execution engine. Example runs show that it only takes five minutes to train agents to play Atari Pong and MuJoCo Ant on a laptop. EnvPool is open-sourced at https://github.com/sail-sg/envpool."
graphLabel: "EnvPool"
graphDescription: "Weng et al. (2022). A C++ engine that runs batches of environments in parallel very quickly."
draft: false
---
