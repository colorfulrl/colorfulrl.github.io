---
title: "The StarCraft Multi-Agent Challenge"
authors: ["Mikayel Samvelyan", "Tabish Rashid", "Christian Schroeder de Witt", "Gregory Farquhar", "Nantas Nardelli", "Tim G. J. Rudner", "Chia-Man Hung", "Philip H. S. Torr", "Jakob Foerster", "Shimon Whiteson"]
year: 2019
venue: "AAMAS 2019"
arxiv: "https://arxiv.org/abs/1902.04043"
abstract: "In the last few years, deep multi-agent reinforcement learning (RL) has become a highly active area of research. A particularly challenging class of problems in this area is partially observable, cooperative, multi-agent learning, in which teams of agents must learn to coordinate their behaviour while conditioning only on their private observations. This is an attractive research area since such problems are relevant to a large number of real-world systems and are also more amenable to evaluation than general-sum problems. Standardised environments such as the ALE and MuJoCo have allowed single-agent RL to move beyond toy domains, such as grid worlds. However, there is no comparable benchmark for cooperative multi-agent RL. As a result, most papers in this field use one-off toy problems, making it difficult to measure real progress. In this paper, we propose the StarCraft Multi-Agent Challenge (SMAC) as a benchmark problem to fill this gap. SMAC is based on the popular real-time strategy game StarCraft II and focuses on micromanagement challenges where each unit is controlled by an independent agent that must act based on local observations. We offer a diverse set of challenge maps and recommendations for best practices in benchmarking and evaluations. We also open-source a deep multi-agent RL learning framework including state-of-the-art algorithms. We believe that SMAC can provide a standard benchmark environment for years to come. Videos of our best agents for several SMAC scenarios are available at: https://youtu.be/VZ7zmQ_obZ0."
draft: false
graphLabel: "SMAC (Benchmark)"
graphDescription: "Samvelyan et al. (2019). Introduces the StarCraft Multi-Agent Challenge: cooperative micromanagement in which each unit is a separate agent acting on local observations. Gave cooperative deep MARL a shared benchmark and an open-source framework."
graphEdges:
  - target: smac
    label: introduces
  - target: multi-agent-rl
    label: benchmarks
  - target: ctde
    label: motivates
  - target: pomdp
    label: based on
  - target: qmix
    label: evaluates
---
