---
title: "VAPO: Efficient and Reliable Reinforcement Learning for Advanced Reasoning Tasks"
authors: ["Yu Yue", "Yufeng Yuan", "Qiying Yu", "Xiaochen Zuo", "Ruofei Zhu", "Wenyuan Xu", "Jiaze Chen", "Chengyi Wang", "TianTian Fan", "Zhengyin Du", "Xiangpeng Wei", "Xiangyu Yu", "Gaohong Liu", "Juncai Liu", "Lingjun Liu", "Haibin Lin", "Zhiqi Lin", "Bole Ma", "Chi Zhang", "Mofan Zhang", "Wang Zhang", "Hang Zhu", "Ru Zhang", "Xin Liu", "Mingxuan Wang", "Yonghui Wu", "Lin Yan"]
year: 2025
venue: "arXiv 2025"
arxiv: "https://arxiv.org/abs/2504.05118"
abstract: "We present VAPO, Value-based Augmented Proximal Policy Optimization framework for reasoning models., a novel framework tailored for reasoning models within the value-based paradigm. Benchmarked the AIME 2024 dataset, VAPO, built on the Qwen 32B pre-trained model, attains a state-of-the-art score of 60.4. In direct comparison under identical experimental settings, VAPO outperforms the previously reported results of DeepSeek-R1-Zero-Qwen-32B and DAPO by more than 10 points. The training process of VAPO stands out for its stability and efficiency. It reaches state-of-the-art performance within a mere 5,000 steps. Moreover, across multiple independent runs, no training crashes occur, underscoring its reliability. This research delves into long chain-of-thought (long-CoT) reasoning using a value-based reinforcement learning framework. We pinpoint three key challenges that plague value-based methods: value model bias, the presence of heterogeneous sequence lengths, and the sparsity of reward signals. Through systematic design, VAPO offers an integrated solution that effectively alleviates these challenges, enabling enhanced performance in long-CoT reasoning tasks."
graphLabel: "VAPO"
graphDescription: "Yue et al. (2025, ByteDance). Đưa value function trở lại cho RL suy luận dài, sau khi xử lý bias của value model và độ dài chuỗi không đều. Vượt DAPO trên AIME 2024 trong cùng thiết lập."
draft: false
---
