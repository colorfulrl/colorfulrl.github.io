---
title: "EDELINE: Enhancing Memory in Diffusion-based World Models via Linear-Time Sequence Modeling"
authors: ["Jia-Hua Lee", "Bor-Jiun Lin", "Wei-Fang Sun", "Chun-Yi Lee"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=ph1V6n7BSv"
abstract: "World models represent a promising approach for training reinforcement learning agents with significantly improved sample efficiency. While most world model methods primarily rely on sequences of discrete latent variables to model environment dynamics, this compression often neglects critical visual details essential for reinforcement learning. Recent diffusion-based world models condition generation on a fixed context length of frames to predict the next observation, using separate recurrent neural networks to model rewards and termination signals. Although this architecture effectively enhances visual fidelity, the fixed context length approach inherently limits memory capacity. In this paper, we introduce EDELINE, a unified world model architecture that integrates state space models with diffusion models. Our approach outperforms existing baselines across visually challenging Atari 100k tasks, memory-demanding Crafter benchmark, and 3D first-person ViZDoom environments, demonstrating superior performance in all these diverse challenges. Code is available at https://github.com/LJH-coding/EDELINE."
draft: false
graphLabel: "EDELINE"
graphDescription: "Lee et al. (2025). Joins state space models with diffusion world models, so memory is no longer limited to a short window of frames."
graphEdges:
  - target: diamond
    label: extends
  - target: diffusion-model
    label: uses
  - target: world-models-concept
    label: addresses
  - target: atari
    label: evaluated on
  - target: crafter
    label: evaluated on
---
