---
title: "Progressive Neural Networks"
authors: ["Andrei A. Rusu", "Neil C. Rabinowitz", "Guillaume Desjardins", "Hubert Soyer", "James Kirkpatrick", "Koray Kavukcuoglu", "Razvan Pascanu", "Raia Hadsell"]
year: 2016
venue: "arXiv 2016"
arxiv: "https://arxiv.org/abs/1606.04671"
abstract: "Learning to solve complex sequences of tasks--while both leveraging transfer and avoiding catastrophic forgetting--remains a key obstacle to achieving human-level intelligence. The progressive networks approach represents a step forward in this direction: they are immune to forgetting and can leverage prior knowledge via lateral connections to previously learned features. We evaluate this architecture extensively on a wide variety of reinforcement learning tasks (Atari and 3D maze games), and show that it outperforms common baselines based on pretraining and finetuning. Using a novel sensitivity measure, we demonstrate that transfer occurs at both low-level sensory and high-level control layers of the learned policy."
draft: false
graphLabel: "Progressive Networks"
graphDescription: "Rusu et al. (2016). Adds a new network column per task with lateral connections to frozen earlier columns. Immune to forgetting by design and transfers features across Atari and 3D maze tasks."
graphEdges:
  - target: continual-rl
    label: addresses
  - target: atari
    label: evaluated on
---
