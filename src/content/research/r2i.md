---
title: "Mastering Memory Tasks with World Models"
authors: ["Mohammad Reza Samsami", "Artem Zholus", "Janarthanan Rajendran", "Sarath Chandar"]
year: 2024
venue: "ICLR 2024"
arxiv: "https://arxiv.org/abs/2403.04253"
abstract: "Current model-based reinforcement learning (MBRL) agents struggle with long-term dependencies. This limits their ability to effectively solve tasks involving extended time gaps between actions and outcomes, or tasks demanding the recalling of distant observations to inform current actions. To improve temporal coherence, we integrate a new family of state space models (SSMs) in world models of MBRL agents to present a new method, Recall to Imagine (R2I). This integration aims to enhance both long-term memory and long-horizon credit assignment. Through a diverse set of illustrative tasks, we systematically demonstrate that R2I not only establishes a new state-of-the-art for challenging memory and credit assignment RL tasks, such as BSuite and POPGym, but also showcases superhuman performance in the complex memory domain of Memory Maze. At the same time, it upholds comparable performance in classic RL tasks, such as Atari and DMC, suggesting the generality of our method. We also show that R2I is faster than the state-of-the-art MBRL method, DreamerV3, resulting in faster wall-time convergence."
draft: false
graphLabel: "R2I"
graphDescription: "Samsami et al. (2024). Recall to Imagine puts state space models inside the world model to improve long-term memory and long-horizon credit assignment. Superhuman on Memory Maze and faster in wall time than DreamerV3."
graphEdges:
  - target: dreamerv3
    label: extends
  - target: credit-assignment
    label: addresses
  - target: pomdp
    label: addresses
  - target: model-based-rl
    label: based on
  - target: atari
    label: evaluated on
  - target: dm-control
    label: evaluated on
---
