---
title: "SPHERE: Mitigating the Loss of Spectral Plasticity in Mixture-of-Experts for Deep Reinforcement Learning"
authors: ["Lirui Luo", "Guoxi Zhang", "Hongming Xu", "Cong Fang", "Qing Li"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=hXyv6xeHkO"
abstract: "In DRL, an agent is trained from a stream of experience. In a continual learning setting, such agents can suffer from plasticity loss: their ability to learn new skills from new experiences diminishes over training. Recently, Mixture-of-Experts (MoE) networks have been reported to enable scaling laws and facilitate the learning of diverse skills. However, in continual reinforcement learning settings, their performance can degenerate as learning proceeds, indicating a loss of plasticity. To address this, building on Neural Tangent Kernel (NTK) theory, we formalize the plasticity loss in MoE policies as a loss of spectral plasticity. We then derive a tractable proxy for spectral plasticity, one expressible in terms of individual expert feature matrices. Leveraging this proxy, we introduce SPHERE, a practical Parseval penalty tailored for MoE-based policies that alleviates the loss of spectral plasticity. On MetaWorld and HumanoidBench, SPHERE improves average success under continual RL by 133% and 50% over an unregularized MoE baseline, while maintaining higher spectral plasticity throughout training."
draft: false
graphLabel: "SPHERE"
graphDescription: "Luo et al. (2026). Mixture-of-experts policies also lose plasticity in continual RL. SPHERE describes this as a loss of spectral plasticity and counters it with a Parseval penalty, raising average success by 133% on MetaWorld and 50% on HumanoidBench."
graphEdges:
  - target: moe-rl
    label: extends
  - target: plasticity
    label: addresses
  - target: continual-rl
    label: instance of
  - target: meta-world
    label: evaluated on
---
