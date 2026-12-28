---
title: "Beyond One-Preference-Fits-All Alignment: Multi-Objective Direct Preference Optimization"
authors: ["Zhanhui Zhou", "Jie Liu", "Jing Shao", "Xiangyu Yue", "Chao Yang", "Wanli Ouyang", "Yu Qiao"]
year: 2023
venue: "Annual Meeting of the Association for Computational Linguistics 2023"
arxiv: "https://arxiv.org/abs/2310.03708"
abstract: "A single language model, even when aligned with labelers through reinforcement learning from human feedback (RLHF), may not suit all human preferences. Recent approaches therefore prefer customization, gathering multi-dimensional feedback, and creating distinct reward models for each dimension. Different language models are then optimized for various preferences using multi-objective RLHF (MORLHF) with varying reward weights. However, RL fine-tuning is unstable and resource-heavy, especially with diverse and usually conflicting objectives. In this paper, we present Multi-Objective Direct Preference Optimization (MODPO), an RL-free extension of Direct Preference Optimization (DPO) for multiple alignment objectives. Essentially, MODPO folds language modeling directly into reward modeling, training language models as implicit collective reward models that combine all objectives with specific weights. MODPO theoretically yields the same optimal solutions as MORLHF but is practically more stable and efficient. Empirical results in safety alignment and long-form question answering show that MODPO matches or outperforms existing methods, producing a Pareto front of language models catering to diverse preferences with three times less computational resources compared to MORLHF. Code is available at https://github.com/ZHZisZZ/modpo."
graphLabel: "MODPO"
graphDescription: "Zhou et al. (2023). Extends DPO to several preferences without an unstable RL loop."
draft: false
---
