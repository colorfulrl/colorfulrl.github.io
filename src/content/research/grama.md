---
title: "Measure gradients, not activations! Enhancing neuronal activity in deep reinforcement learning"
authors: ["Jiashun Liu", "Zihao Wu", "Johan Obando Ceron", "Pablo Samuel Castro", "Aaron Courville", "Ling Pan"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=FjNHmO39pp"
abstract: "Deep reinforcement learning (RL) agents frequently suffer from neuronal activity loss, which impairs their ability to adapt to new data and learn continually. A common method to quantify and address this issue is the τ-dormant neuron ratio, which uses activation statistics to measure the expressive ability of neurons. While effective for simple MLP-based agents, this approach loses statistical power in more complex architectures. To address this, we argue that in advanced RL agents, maintaining a neuron's learning capacity, its ability to adapt via gradient updates, is more critical than preserving its expressive ability. Based on this insight, we shift the statistical objective from activations to gradients, and introduce GraMa (Gradient Magnitude Neural Activity Metric), a lightweight, architecture-agnostic metric for quantifying neuron-level learning capacity. We show that GraMa effectively reveals persistent neuron inactivity across diverse architectures, including residual networks, diffusion models, and agents with varied activation functions. Moreover, resetting neurons guided by GraMa (ReGraMa) consistently improves learning performance across multiple deep RL algorithms and benchmarks, such as MuJoCo and the DeepMind Control Suite. We make our code available."
draft: false
graphLabel: "GraMa"
graphDescription: "Liu et al. (2025). Measures neuron learning capacity with gradient magnitudes instead of activations, and resets inactive neurons across many architectures."
graphEdges:
  - target: dormant-neuron
    label: improves
  - target: plasticity
    label: addresses
---
