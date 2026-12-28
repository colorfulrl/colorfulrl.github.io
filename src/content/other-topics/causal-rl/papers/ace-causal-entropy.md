---
title: "ACE : Off-Policy Actor-Critic with Causality-Aware Entropy Regularization"
authors: ["Tianying Ji", "Yongyuan Liang", "Yan Zeng", "Yu Luo", "Guowei Xu", "Jiawei Guo", "Ruijie Zheng", "Furong Huang", "Fuchun Sun", "Huazhe Xu"]
year: 2024
venue: "ICML 2024"
arxiv: "https://arxiv.org/abs/2402.14528"
abstract: "The varying significance of distinct primitive behaviors during the policy learning process has been overlooked by prior model-free RL algorithms. Leveraging this insight, we explore the causal relationship between different action dimensions and rewards to evaluate the significance of various primitive behaviors during training. We introduce a causality-aware entropy term that effectively identifies and prioritizes actions with high potential impacts for efficient exploration. Furthermore, to prevent excessive focus on specific primitive behaviors, we analyze the gradient dormancy phenomenon and introduce a dormancy-guided reset mechanism to further enhance the efficacy of our method. Our proposed algorithm, ACE: Off-policy Actor-critic with Causality-aware Entropy regularization, demonstrates a substantial performance advantage across 29 diverse continuous control tasks spanning 7 domains compared to model-free RL baselines, which underscores the effectiveness, versatility, and efficient sample efficiency of our approach. Benchmark results and videos are available at https://ace-rl.github.io/."
graphLabel: "ACE (Causal Entropy)"
graphDescription: "Ji et al. (2024). Reweights the entropy term by each action dimension's causal effect on reward."
draft: false
---
