---
title: "C-MORL: Multi-Objective Reinforcement Learning through Efficient Discovery of Pareto Front"
authors: ["Ruohong Liu", "Yuxin Pan", "Linjie Xu", "Lei Song", "Jiang Bian", "Pengcheng You", "Yize Chen"]
year: 2024
venue: "arXiv 2024"
arxiv: "https://arxiv.org/abs/2410.02236"
abstract: "Multi-objective reinforcement learning (MORL) excels at handling rapidly changing preferences in tasks that involve multiple criteria, even for unseen preferences. However, previous dominating MORL methods typically generate a fixed policy set or preference-conditioned policy through multiple training iterations exclusively for sampled preference vectors, and cannot ensure the efficient discovery of the Pareto front. Furthermore, integrating preferences into the input of policy or value functions presents scalability challenges, in particular as the dimension of the state and preference space grow, which can complicate the learning process and hinder the algorithm's performance on more complex tasks. To address these issues, we propose a two-stage Pareto front discovery algorithm called Constrained MORL (C-MORL), which serves as a seamless bridge between constrained policy optimization and MORL. Concretely, a set of policies is trained in parallel in the initialization stage, with each optimized towards its individual preference over the multiple objectives. Then, to fill the remaining vacancies in the Pareto front, the constrained optimization steps are employed to maximize one objective while constraining the other objectives to exceed a predefined threshold. Empirically, compared to recent advancements in MORL methods, our algorithm achieves more consistent and superior performances in terms of hypervolume, expected utility, and sparsity on both discrete and continuous control tasks, especially with numerous objectives (up to nine objectives in our experiments)."
graphLabel: "C-MORL"
graphDescription: "Liu et al. (2024). Two-stage discovery of the Pareto front that extends it with constrained policy optimisation."
draft: false
---
