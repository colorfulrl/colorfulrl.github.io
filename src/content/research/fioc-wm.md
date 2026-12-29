---
title: "Learning Interactive World Model for Object-Centric Reinforcement Learning"
authors: ["Fan Feng", "Phillip Lippe", "Sara Magliacane"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=E0cjqfM55C"
abstract: "Agents that understand objects and their interactions can learn policies that are more robust and transferable. However, most object-centric RL methods factor state by individual objects while leaving interactions implicit. We introduce the Factored Interactive Object-Centric World Model (FIOC-WM), a unified framework that learns structured representations of both objects and their interactions within a world model. FIOC-WM captures environment dynamics with disentangled and modular representations of object interactions, improving sample efficiency and generalization for policy learning. Concretely, FIOC-WM first learns object-centric latents and an interaction structure directly from pixels, leveraging pre-trained vision encoders. The learned world model then decomposes tasks into composable interaction primitives, and a hierarchical policy is trained on top: a high level selects the type and order of interactions, while a low level executes them. On simulated robotic and embodied-AI benchmarks, FIOC-WM improves policy-learning sample efficiency and generalization over world-model baselines, indicating that explicit, modular interaction learning is crucial for robust control."
draft: false
graphLabel: "FIOC-WM"
graphDescription: "Feng et al. (2025). A world model that learns objects and their interactions from pixels, then composes interaction primitives with a hierarchical policy."
graphEdges:
  - target: world-models-concept
    label: instance of
  - target: hierarchical-rl
    label: related to
  - target: sold-slots
    label: related to
---
