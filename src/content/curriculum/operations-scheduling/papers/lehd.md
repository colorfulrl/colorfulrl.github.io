---
title: "Neural Combinatorial Optimization with Heavy Decoder: Toward Large Scale Generalization"
authors: ["Fu Luo", "Xi Lin", "Fei Liu", "Qingfu Zhang", "Zhenkun Wang"]
year: 2023
venue: "NeurIPS 2023"
arxiv: "https://arxiv.org/abs/2310.07985"
abstract: "Neural combinatorial optimization (NCO) is a promising learning-based approach for solving challenging combinatorial optimization problems without specialized algorithm design by experts. However, most constructive NCO methods cannot solve problems with large-scale instance sizes, which significantly diminishes their usefulness for real-world applications. In this work, we propose a novel Light Encoder and Heavy Decoder (LEHD) model with a strong generalization ability to address this critical issue. The LEHD model can learn to dynamically capture the relationships between all available nodes of varying sizes, which is beneficial for model generalization to problems of various scales. Moreover, we develop a data-efficient training scheme and a flexible solution construction mechanism for the proposed LEHD model. By training on small-scale problem instances, the LEHD model can generate nearly optimal solutions for the Travelling Salesman Problem (TSP) and the Capacitated Vehicle Routing Problem (CVRP) with up to 1000 nodes, and also generalizes well to solve real-world TSPLib and CVRPLib problems. These results confirm our proposed LEHD model can significantly improve the state-of-the-art performance for constructive NCO. The code is available at https://github.com/CIAM-Group/NCO_code/tree/main/single_objective/LEHD."
graphLabel: "LEHD"
graphDescription: "Luo et al. (2023, NeurIPS). Encoder nhẹ, decoder nặng: tính lại quan hệ giữa các node ở mỗi bước. Train trên bài nhỏ mà tổng quát tới 1000 node và cả instance thật trong TSPLib."
draft: false
---
