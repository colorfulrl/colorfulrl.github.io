---
title: "RouteFinder: Towards Foundation Models for Vehicle Routing Problems"
authors: ["Federico Berto", "Chuanbo Hua", "Nayeli Gast Zepeda", "André Hottung", "Niels Wouda", "Leon Lan", "Junyoung Park", "Kevin Tierney", "Jinkyoo Park"]
year: 2025
venue: "TMLR 2025"
arxiv: "https://arxiv.org/abs/2406.15007"
abstract: "This paper introduces RouteFinder, a comprehensive foundation model framework to tackle different Vehicle Routing Problem (VRP) variants. Our core idea is that a foundation model for VRPs should be able to represent variants by treating each as a subset of a generalized problem equipped with different attributes. We propose a unified VRP environment capable of efficiently handling any combination of these attributes. The RouteFinder model leverages a modern transformer-based encoder and global attribute embeddings to improve task representation. Additionally, we introduce two reinforcement learning techniques to enhance multi-task performance: mixed batch training, which enables training on different variants at once, and multi-variant reward normalization to balance different reward scales. Finally, we propose efficient adapter layers that enable fine-tuning for new variants with unseen attributes. Extensive experiments on 48 VRP variants show RouteFinder outperforms recent state-of-the-art learning methods. Our code is publicly available at https://github.com/ai4co/routefinder."
graphLabel: "RouteFinder"
graphDescription: "Berto et al. (2025, TMLR). Foundation model cho định tuyến: mọi biến thể là tập con của một bài VRP tổng quát, bật tắt từng thuộc tính. Vượt các phương pháp học khác trên 48 biến thể."
draft: false
---
