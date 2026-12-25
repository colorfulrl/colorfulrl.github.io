---
title: "Human-Timescale Adaptation in an Open-Ended Task Space"
authors: ["Adaptive Agent Team", "Jakob Bauer", "Kate Baumli", "Satinder Baveja", "Feryal Behbahani", "Avishkar Bhoopchand", "Nathalie Bradley-Schmieg", "Michael Chang", "Natalie Clay", "Adrian Collister", "Vibhavari Dasagi", "Lucy Gonzalez", "Karol Gregor", "Edward Hughes", "Sheleem Kashem", "Maria Loks-Thompson", "Hannah Openshaw", "Jack Parker-Holder", "Shreya Pathak", "Nicolas Perez-Nieves", "Nemanja Rakicevic", "Tim Rocktäschel", "Yannick Schroecker", "Jakub Sygnowski", "Karl Tuyls", "Sarah York", "Alexander Zacherl", "Lei Zhang"]
year: 2023
venue: "ICML 2023"
arxiv: "https://arxiv.org/abs/2301.07608"
abstract: "Foundation models have shown impressive adaptation and scalability in supervised and self-supervised learning problems, but so far these successes have not fully translated to reinforcement learning (RL). In this work, we demonstrate that training an RL agent at scale leads to a general in-context learning algorithm that can adapt to open-ended novel embodied 3D problems as quickly as humans. In a vast space of held-out environment dynamics, our adaptive agent (AdA) displays on-the-fly hypothesis-driven exploration, efficient exploitation of acquired knowledge, and can successfully be prompted with first-person demonstrations. Adaptation emerges from three ingredients: (1) meta-reinforcement learning across a vast, smooth and diverse task distribution, (2) a policy parameterised as a large-scale attention-based memory architecture, and (3) an effective automated curriculum that prioritises tasks at the frontier of an agent's capabilities. We demonstrate characteristic scaling laws with respect to network size, memory length, and richness of the training task distribution. We believe our results lay the foundation for increasingly general and adaptive RL agents that perform well across ever-larger open-ended domains."
draft: false
graphLabel: "AdA"
graphDescription: "Adaptive Agent Team (2023). Large-scale meta-RL in a vast 3D task space gives an agent that adapts to unseen tasks as quickly as humans. Combines a memory-based policy, distillation and an automated curriculum, with clear scaling laws."
graphEdges:
  - target: in-context-rl
    label: based on
  - target: meta-rl
    label: based on
  - target: automatic-curriculum
    label: uses
  - target: scaling-rl
    label: demonstrates
---
