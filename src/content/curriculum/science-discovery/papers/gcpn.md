---
title: "Graph Convolutional Policy Network for Goal-Directed Molecular Graph Generation"
authors: ["Jiaxuan You", "Bowen Liu", "Rex Ying", "Vijay Pande", "Jure Leskovec"]
year: 2018
venue: "NeurIPS 2018"
arxiv: "https://arxiv.org/abs/1806.02473"
abstract: "Generating novel graph structures that optimize given objectives while obeying some given underlying rules is fundamental for chemistry, biology and social science research. This is especially important in the task of molecular graph generation, whose goal is to discover novel molecules with desired properties such as drug-likeness and synthetic accessibility, while obeying physical laws such as chemical valency. However, designing models to find molecules that optimize desired properties while incorporating highly complex and non-differentiable rules remains to be a challenging task. Here we propose Graph Convolutional Policy Network (GCPN), a general graph convolutional network based model for goal-directed graph generation through reinforcement learning. The model is trained to optimize domain-specific rewards and adversarial loss through policy gradient, and acts in an environment that incorporates domain-specific rules. Experimental results show that GCPN can achieve 61% improvement on chemical property optimization over state-of-the-art baselines while resembling known molecules, and achieve 184% improvement on the constrained property optimization task."
graphLabel: "GCPN"
graphDescription: "You et al. (2018, NeurIPS). Dựng phân tử trực tiếp trên đồ thị bằng GNN + RL, môi trường tự bảo đảm luật hóa trị nên phân tử luôn hợp lệ. Kết hợp reward theo tính chất với loss đối kháng."
draft: false
---
