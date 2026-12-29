---
title: "Bayes Adaptive Monte Carlo Tree Search for Offline Model-based Reinforcement Learning"
authors: ["Jiayu Chen", "Le Xu", "Wen-Tse Chen", "Jeff Schneider"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=UmCzGf4qNh"
abstract: "Offline reinforcement learning (RL) is a powerful approach for data-driven decision-making and control. Compared to model-free methods, offline model-based reinforcement learning (MBRL) explicitly learns world models from a static dataset and uses them as surrogate simulators, improving the data efficiency and enabling the learned policy to potentially generalize beyond the dataset support. However, there could be various MDPs that behave identically on the offline dataset and dealing with the uncertainty about the true MDP can be challenging. In this paper, we propose modeling offline MBRL as a Bayes Adaptive Markov Decision Process (BAMDP), which is a principled framework for addressing model uncertainty. We further propose a novel Bayes Adaptive Monte-Carlo planning algorithm capable of solving BAMDPs in continuous state and action spaces with stochastic transitions. This planning process is based on Monte Carlo Tree Search and can be integrated into offline MBRL as a policy improvement operator in policy iteration. Our \"RL + Search\" framework follows in the footsteps of superhuman AIs like AlphaZero, improving on current offline MBRL methods by incorporating more computation input. The proposed algorithm significantly outperforms state-of-the-art offline RL methods on twelve D4RL MuJoCo tasks and three challenging, stochastic tokamak control tasks."
draft: false
graphLabel: "BA-MCTS"
graphDescription: "Chen et al. (2026). Models offline model-based RL as a Bayes-adaptive MDP, since many MDPs fit the same dataset, and solves it with a Monte Carlo tree search for continuous, stochastic problems inside policy iteration."
graphEdges:
  - target: bamcp
    label: extends
  - target: mcts
    label: uses
  - target: bamdp
    label: uses
  - target: offline-rl
    label: instance of
---
