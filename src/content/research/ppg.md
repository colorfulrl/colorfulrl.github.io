---
title: "Phasic Policy Gradient"
authors: ["Karl Cobbe", "Jacob Hilton", "Oleg Klimov", "John D. Schulman"]
year: 2020
venue: "ICML 2020"
arxiv: "https://arxiv.org/abs/2009.04416"
abstract: "We introduce Phasic Policy Gradient (PPG), a reinforcement learning framework which modifies traditional on-policy actor-critic methods by separating policy and value function training into distinct phases. In prior methods, one must choose between using a shared network or separate networks to represent the policy and value function. Using separate networks avoids interference between objectives, while using a shared network allows useful features to be shared. PPG is able to achieve the best of both worlds by splitting optimization into two phases, one that advances training and one that distills features. PPG also enables the value function to be more aggressively optimized with a higher level of sample reuse. Compared to PPO, we find that PPG significantly improves sample efficiency on the challenging Procgen Benchmark."
draft: false
graphLabel: "Phasic Policy Gradient"
graphDescription: "Separates policy and value training into distinct phases so features can be shared without the two objectives interfering."
graphEdges:
  - target: ppo
    label: extends
  - target: policy-gradient
    label: variant of
---
