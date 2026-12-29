---
title: "Spatial-Aware Decision-Making with Ring Attractors in Reinforcement Learning Systems"
authors: ["Marcos Negre Saura", "Richard Allmendinger", "Wei Pan", "Theodore Papamarkou"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=FthMPOhgfp"
abstract: "Ring attractors, mathematical models inspired by neural circuit dynamics, provide a biologically plausible mechanism to improve learning speed and accuracy in Reinforcement Learning (RL). Serving as specialized brain-inspired structures that encode spatial information and uncertainty, ring attractors explicitly encode the action space, facilitate the organization of neural activity, and enable the distribution of spatial representations across the neural network in the context of Deep Reinforcement Learning (DRL). These structures also provide temporal filtering that stabilizes action selection during exploration, for example, by preserving the continuity between rotation angles in robotic control or adjacency between tactical moves in game-like environments. The application of ring attractors in the action selection process involves mapping actions to specific locations on the ring and decoding the selected action based on neural activity. We investigate the application of ring attractors by both building an exogenous model and integrating them as part of DRL agents. Our approach significantly improves state-of-the-art performance on the Atari 100k benchmark, achieving a 53% increase in performance over selected baselines."
draft: false
graphLabel: "Ring Attractors"
graphDescription: "Saura et al. (2025). Maps actions to positions on a neural ring, which adds spatial structure to action selection and helps on Atari 100k."
graphEdges:
  - target: atari
    label: evaluated on
  - target: value-based
    label: related to
---
