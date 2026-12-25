---
title: "DIFUSCO: Graph-based Diffusion Solvers for Combinatorial Optimization"
authors: ["Zhiqing Sun", "Yiming Yang"]
year: 2023
venue: "NeurIPS 2023"
arxiv: "https://arxiv.org/abs/2302.08224"
abstract: "Neural network-based Combinatorial Optimization (CO) methods have shown promising results in solving various NP-complete (NPC) problems without relying on hand-crafted domain knowledge. This paper broadens the current scope of neural solvers for NPC problems by introducing a new graph-based diffusion framework, namely DIFUSCO. Our framework casts NPC problems as discrete {0, 1}-vector optimization problems and leverages graph-based denoising diffusion models to generate high-quality solutions. We investigate two types of diffusion models with Gaussian and Bernoulli noise, respectively, and devise an effective inference schedule to enhance the solution quality. We evaluate our methods on two well-studied NPC combinatorial optimization problems: Traveling Salesman Problem (TSP) and Maximal Independent Set (MIS). Experimental results show that DIFUSCO strongly outperforms the previous state-of-the-art neural solvers, improving the performance gap between ground-truth and neural solvers from 1.76% to 0.46% on TSP-500, from 2.46% to 1.17% on TSP-1000, and from 3.19% to 2.58% on TSP10000. For the MIS problem, DIFUSCO outperforms the previous state-of-the-art neural solver on the challenging SATLIB benchmark."
graphLabel: "DIFUSCO"
graphDescription: "Sun & Yang (2023, NeurIPS). Giải tối ưu tổ hợp bằng diffusion trên đồ thị thay vì dựng từng bước. Giảm khoảng cách với tối ưu trên TSP-500 từ 1,76% xuống 0,46%. Học có giám sát, không phải RL."
draft: false
---
