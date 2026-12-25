---
title: "Deep Multi-agent Reinforcement Learning for Highway On-Ramp Merging in Mixed Traffic"
authors: ["Dong Chen", "Mohammad Hajidavalloo", "Zhaojian Li", "Kaian Chen", "Yongqiang Wang", "Longsheng Jiang", "Yue Wang"]
year: 2023
venue: "IEEE TITS 2023"
arxiv: "https://arxiv.org/abs/2105.05701"
abstract: "On-ramp merging is a challenging task for autonomous vehicles (AVs), especially in mixed traffic where AVs coexist with human-driven vehicles (HDVs). In this paper, we formulate the mixed-traffic highway on-ramp merging problem as a multi-agent reinforcement learning (MARL) problem, where the AVs (on both merge lane and through lane) collaboratively learn a policy to adapt to HDVs to maximize the traffic throughput. We develop an efficient and scalable MARL framework that can be used in dynamic traffic where the communication topology could be time-varying. Parameter sharing and local rewards are exploited to foster inter-agent cooperation while achieving great scalability. An action masking scheme is employed to improve learning efficiency by filtering out invalid/unsafe actions at each step. In addition, a novel priority-based safety supervisor is developed to significantly reduce collision rate and greatly expedite the training process. A gym-like simulation environment is developed and open-sourced with three different levels of traffic densities. We exploit curriculum learning to efficiently learn harder tasks from trained models under simpler settings. Comprehensive experimental results show the proposed MARL framework consistently outperforms several state-of-the-art benchmarks."
graphLabel: "On-Ramp Merging MARL"
graphDescription: "Chen et al. (2023, IEEE TITS). Xe tự lái nhập làn cao tốc cùng xe người lái, học phối hợp bằng MARL phi tập trung có che hành động và giám sát an toàn. Có môi trường mã nguồn mở."
draft: false
---
