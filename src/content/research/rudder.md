---
title: "RUDDER: Return Decomposition for Delayed Rewards"
authors: ["Jose A. Arjona-Medina", "Michael Gillhofer", "Michael Widrich", "Thomas Unterthiner", "Johannes Brandstetter", "Sepp Hochreiter"]
year: 2019
venue: "NeurIPS 2019"
arxiv: "https://arxiv.org/abs/1806.07857"
abstract: "We propose RUDDER, a novel reinforcement learning approach for delayed rewards in finite Markov decision processes (MDPs). In MDPs the Q-values are equal to the expected immediate reward plus the expected future rewards. The latter are related to bias problems in temporal difference (TD) learning and to high variance problems in Monte Carlo (MC) learning. Both problems are even more severe when rewards are delayed. RUDDER aims at making the expected future rewards zero, which simplifies Q-value estimation to computing the mean of the immediate reward. We propose the following two new concepts to push the expected future rewards toward zero. (i) Reward redistribution that leads to return-equivalent decision processes with the same optimal policies and, when optimal, zero expected future rewards. (ii) Return decomposition via contribution analysis which transforms the reinforcement learning task into a regression task at which deep learning excels. On artificial tasks with delayed rewards, RUDDER is significantly faster than MC and exponentially faster than Monte Carlo Tree Search (MCTS), TD(λ), and reward shaping approaches. At Atari games, RUDDER on top of a Proximal Policy Optimization (PPO) baseline improves the scores, which is most prominent at games with delayed rewards. Source code is available at https://github.com/ml-jku/rudder and demonstration videos at https://goo.gl/EQerZV."
draft: false
graphLabel: "RUDDER"
graphDescription: "Arjona-Medina et al. (2019). Redistributes delayed rewards to the actions that caused them, so that expected future reward becomes zero. Uses return prediction and contribution analysis with an LSTM."
graphEdges:
  - target: credit-assignment
    label: addresses
  - target: reward-shaping
    label: related to
  - target: sparse-reward
    label: addresses
  - target: ppo
    label: extends
---
