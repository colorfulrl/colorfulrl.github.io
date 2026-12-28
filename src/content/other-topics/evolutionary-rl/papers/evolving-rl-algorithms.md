---
title: "Evolving Reinforcement Learning Algorithms"
authors: ["John D. Co-Reyes", "Yingjie Miao", "Daiyi Peng", "Esteban Real", "Sergey Levine", "Quoc V. Le", "Honglak Lee", "Aleksandra Faust"]
year: 2021
venue: "ICLR 2021"
arxiv: "https://arxiv.org/abs/2101.03958"
abstract: "We propose a method for meta-learning reinforcement learning algorithms by searching over the space of computational graphs which compute the loss function for a value-based model-free RL agent to optimize. The learned algorithms are domain-agnostic and can generalize to new environments not seen during training. Our method can both learn from scratch and bootstrap off known existing algorithms, like DQN, enabling interpretable modifications which improve performance. Learning from scratch on simple classical control and gridworld tasks, our method rediscovers the temporal-difference (TD) algorithm. Bootstrapped from DQN, we highlight two learned algorithms which obtain good generalization performance over other classical control tasks, gridworld type tasks, and Atari games. The analysis of the learned algorithm behavior shows resemblance to recently proposed RL algorithms that address overestimation in value-based methods."
graphLabel: "Evolving RL Algorithms"
graphDescription: "Co-Reyes et al. (2021). Evolves loss functions as computational graphs and rediscovers TD learning along the way."
draft: false
---
