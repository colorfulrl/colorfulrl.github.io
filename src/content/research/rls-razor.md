---
title: "RL's Razor: Why Online Reinforcement Learning Forgets Less"
authors: ["Idan Shenfeld", "Jyothish Pari", "Pulkit Agrawal"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=7HNRYT4V44"
abstract: "Comparison of fine-tuning models with reinforcement learning (RL) and supervised fine-tuning (SFT) reveals that, despite similar performance at a new task, RL preserves prior knowledge and capabilities significantly better. We find that the degree of forgetting is determined by the distributional shift, measured as the KL-divergence between the fine-tuned and base policy evaluated on the new task. Our analysis reveals that on-policy RL is implicitly biased towards KL-minimal solutions among the many that solve the new task, whereas SFT can converge to distributions arbitrarily far from the base model. We validate these findings through experiments with large language models and robotic foundation models and further provide theoretical justification for why on-policy RL updates lead to a smaller KL change. We term this principle RL’s Razor: among all ways to solve a new task, RL prefers those closest in KL to the original model."
draft: false
graphLabel: "RL's Razor"
graphDescription: "Shenfeld et al. (2026). Explains why RL finetuning forgets less than supervised finetuning: among all solutions to a new task, on-policy RL prefers those closest in KL to the original model. Shown on language and robotic foundation models."
graphEdges:
  - target: rl-for-llm
    label: explains
  - target: continual-rl
    label: related to
---
