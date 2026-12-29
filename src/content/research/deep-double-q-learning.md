---
title: "Deep Double Q-learning"
authors: ["Prabhat Nagarajan", "Martha White", "Marlos C. Machado"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2507.00275"
abstract: "Double Q-learning is a classical control algorithm that mitigates the maximization bias of Q-learning. To do so, it explicitly trains two independent action-value functions and uses them to decouple action-selection from action-evaluation when computing bootstrap targets. Double DQN adapts this decoupling to deep reinforcement learning (RL) but directly trains only a single action-value function and does not fully decouple its estimators. Consequently, the two estimators remain correlated, and overestimation persists. In this paper, we introduce Deep Double Q-learning (DDQL), a deep RL algorithm that explicitly trains two Q-functions through the Double Q-learning objective. DDQL stabilizes training through a combination of techniques, including lower replay ratios, longer target network update intervals, and shared layers. Across 57 Atari 2600 games, DDQL improves aggregate performance over Double DQN, outperforming it on 47 games while further reducing overestimation. We study key design choices of DDQL, including its network architecture, replay ratio, and minibatch sampling strategies."
draft: false
graphLabel: "Deep Double Q"
graphDescription: "Nagarajan et al. (2026). Unlike Double DQN, which trains one network and stays correlated, this trains two Q-functions with the true Double Q-learning objective, helped by lower replay ratios, longer target intervals and shared layers. Beats Double DQN on 47 of 57 Atari games and further reduces overestimation."
graphEdges:
  - target: double-dqn
    label: extends
  - target: value-based
    label: instance of
  - target: atari
    label: evaluated on
---
