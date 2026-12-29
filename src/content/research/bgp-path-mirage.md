---
title: "Escaping Path Mirages in Offline Goal-Conditioned Reinforcement Learning"
authors: ["Junhyeon Bae", "Jaebak Hwang", "Gwanwoo Choi", "Minung Kim", "Seungyul Han"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2610.40130"
abstract: "Offline goal-conditioned reinforcement learning remains challenging in stochastic long-horizon settings, where compounding value estimation errors hinder reliable goal reaching. While prior methods have sought to address this challenge through various approaches, a key challenge remains path mirage, where agents overcommit to spuriously successful trajectories in offline datasets induced by stochasticity, often leading to failure on difficult tasks. To address this issue, we propose Branch-aware Graph Planning (BGP), which captures stochastic branching structures by identifying high-variability points as graph nodes and designing goal-conditioned edges with segmented learning to avoid unreliable branches and reduce unnecessary stochasticity along paths. As a result, BGP enables reliable goal reaching even in highly stochastic long-horizon environments, and experiments on diverse OGBench tasks show that it substantially outperforms prior state-of-the-art offline goal-conditioned RL methods. Our implementation is available at https://umlic.github.io/papers/BGP/."
draft: false
graphLabel: "BGP"
graphDescription: "Bae et al. (2026). Names the 'path mirage' problem: goal-conditioned agents trust trajectories that succeeded only by luck. Branch-aware Graph Planning puts graph nodes at high-variability points and learns edges that avoid unreliable branches."
graphEdges:
  - target: goal-conditioned-rl
    label: instance of
  - target: offline-rl
    label: instance of
  - target: aleatoric-uncertainty
    label: addresses
  - target: ogbench
    label: evaluated on
---
