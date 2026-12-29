---
title: "Understanding and Improving Hyperbolic Deep Reinforcement Learning"
authors: ["Timo Klein", "Thomas Lang", "Andrii Shkabrii", "Alexander Sturm", "Kevin Sidak", "Lukas Miklautz", "Claudia Plant", "Yllka Velaj", "Sebastian Tschiatschek"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=7rfdenlP1L"
abstract: "The exponential volume growth of hyperbolic geometry can embed the hierarchical relationships between states in reinforcement learning (RL) with far less distortion than Euclidean space. However, hyperbolic deep RL faces severe optimization challenges, and formal analysis of why optimization fails is lacking. We identify key factors that determine the success and failure of training hyperbolic deep RL agents. By analyzing the gradients of core operations in the Poincaré Ball and Hyperboloid models of hyperbolic geometry, we show that large-norm embeddings destabilize gradient-based training, leading to trust-region violations in proximal policy optimization (PPO). Based on these insights, we introduce Hyper++, a new hyperbolic deep RL agent that consists of three components: (1) feature regularization guaranteeing bounded norms while avoiding the curse of dimensionality from clipping; (2) a categorical value loss for stable critic training; and (3) a more optimization-friendly formulation of hyperbolic network layers. On ProcGen, we show that Hyper++ guarantees stable learning, outperforms prior hyperbolic agents, and reduces wall-clock time by approximately 30%. On Atari-5 with Double DQN, Hyper++ strongly outperforms Euclidean and hyperbolic baselines. We release our code at https://github.com/Probabilistic-and-Interactive-ML/hyper-rl."
draft: false
graphLabel: "Hyper++"
graphDescription: "Klein et al. (2026). Explains why hyperbolic deep RL is unstable: large-norm embeddings distort gradients and break PPO's trust region. Bounded features, a categorical value loss and a better formulation of the layers give stable learning on ProcGen."
graphEdges:
  - target: ppo
    label: extends
  - target: procgen
    label: evaluated on
  - target: hl-gauss
    label: related to
---
