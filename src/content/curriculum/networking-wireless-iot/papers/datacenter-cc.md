---
title: "Reinforcement Learning for Datacenter Congestion Control"
authors: ["Chen Tessler", "Yuval Shpigelman", "Gal Dalal", "Amit Mandelbaum", "Doron Haritan Kazakov", "Benjamin Fuhrer", "Gal Chechik", "Shie Mannor"]
year: 2022
venue: "AAAI 2022"
arxiv: "https://arxiv.org/abs/2102.09337"
abstract: "We approach the task of network congestion control in datacenters using Reinforcement Learning (RL). Successful congestion control algorithms can dramatically improve latency and overall network throughput. Until today, no such learning-based algorithms have shown practical potential in this domain. Evidently, the most popular recent deployments rely on rule-based heuristics that are tested on a predetermined set of benchmarks. Consequently, these heuristics do not generalize well to newly-seen scenarios. Contrarily, we devise an RL-based algorithm with the aim of generalizing to different configurations of real-world datacenter networks. We overcome challenges such as partial-observability, non-stationarity, and multi-objectiveness. We further propose a policy gradient algorithm that leverages the analytical structure of the reward function to approximate its derivative and improve stability. We show that this scheme outperforms alternative popular RL approaches, and generalizes to scenarios that were not seen during training. Our experiments, conducted on a realistic simulator that emulates communication networks' behavior, exhibit improved performance concurrently on the multiple considered metrics compared to the popular algorithms deployed today in real datacenters. Our algorithm is being productized to replace heuristics in some of the largest datacenters in the world."
graphLabel: "Datacenter Congestion RL"
graphDescription: "Tessler et al. (2022, AAAI/IAAI). Kiểm soát tắc nghẽn cho datacenter bằng RL, một policy tổng quát được sang cấu hình chưa gặp. Vượt các thuật toán phổ biến trong mô phỏng thực tế, hướng tới sản phẩm thật."
draft: false
---
