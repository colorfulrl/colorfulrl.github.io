---
title: "Vintix II: Decision Pre-Trained Transformer is a Scalable In-Context Reinforcement Learner"
authors: ["Andrei Polubarov", "Lyubaykin Nikita", "Alexander Derevyagin", "Artyom Grishin", "Igor Saprygin", "Aleksandr Serkov", "Mark Averchenko", "Daniil Tikhonov", "Maksim Zhdanov", "Alexander Nikulin", "Ilya Zisman", "Albina Klepach", "Alexey Zemtsov", "Vladislav Kurenkov"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=t6roJiPN6Y"
abstract: "Recent progress in in-context reinforcement learning (ICRL) has demonstrated its potential for training generalist agents that can acquire new tasks directly at inference. Algorithm Distillation (AD) pioneered this paradigm and was subsequently scaled to multi-domain settings, although its ability to generalize to unseen tasks remained limited. The Decision Pre-Trained Transformer (DPT) was introduced as an alternative, showing stronger in-context reinforcement learning abilities in simplified domains, but its scalability had not been established. In this work, we extend DPT to diverse multi-domain environments, applying Flow Matching as a natural training choice that preserves its interpretation as Bayesian posterior sampling. As a result, we obtain an agent trained across hundreds of diverse tasks that achieves clear gains in generalization to the held-out test set. This agent improves upon prior AD scaling and demonstrates stronger performance in both online and offline inference, reinforcing ICRL as a viable alternative to expert distillation for training generalist agents."
draft: false
graphLabel: "Vintix II"
graphDescription: "Polubarov et al. (2026). Scales the Decision Pre-Trained Transformer to hundreds of tasks in many domains, using flow matching to keep its reading as Bayesian posterior sampling. Generalizes better to held-out tasks than algorithm distillation."
graphEdges:
  - target: dpt
    label: extends
  - target: algorithm-distillation
    label: related to
  - target: in-context-rl
    label: instance of
---
