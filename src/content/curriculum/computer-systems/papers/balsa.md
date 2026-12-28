---
title: "Balsa: Learning a Query Optimizer Without Expert Demonstrations"
authors: ["Zongheng Yang", "Wei-Lin Chiang", "Sifei Luan", "Gautam Mittal", "Michael Luo", "Ion Stoica"]
year: 2022
venue: "SIGMOD 2022"
arxiv: "https://arxiv.org/abs/2201.01441"
abstract: "Query optimizers are a performance-critical component in every database system. Due to their complexity, optimizers take experts months to write and years to refine. In this work, we demonstrate for the first time that learning to optimize queries without learning from an expert optimizer is both possible and efficient. We present Balsa, a query optimizer built by deep reinforcement learning. Balsa first learns basic knowledge from a simple, environment-agnostic simulator, followed by safe learning in real execution. On the Join Order Benchmark, Balsa matches the performance of two expert query optimizers, both open-source and commercial, with two hours of learning, and outperforms them by up to 2.8$\\times$ in workload runtime after a few more hours. Balsa thus opens the possibility of automatically learning to optimize in future compute environments where expert-designed optimizers do not exist."
graphLabel: "Balsa"
graphDescription: "Yang et al. (2022). Learns without expert demonstrations: a simple simulator first, then safe real execution."
draft: false
---
