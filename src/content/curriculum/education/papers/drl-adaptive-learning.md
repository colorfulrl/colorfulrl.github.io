---
title: "Deep Reinforcement Learning for Adaptive Learning Systems"
authors: ["Xiao Li", "Hanchen Xu", "Jinming Zhang", "Hua-hua Chang"]
year: 2020
venue: "Journal of educational and behavioral statistics 2020"
arxiv: "https://arxiv.org/abs/2004.08410"
abstract: "In this paper, we formulate the adaptive learning problem---the problem of how to find an individualized learning plan (called policy) that chooses the most appropriate learning materials based on learner's latent traits---faced in adaptive learning systems as a Markov decision process (MDP). We assume latent traits to be continuous with an unknown transition model. We apply a model-free deep reinforcement learning algorithm---the deep Q-learning algorithm---that can effectively find the optimal learning policy from data on learners' learning process without knowing the actual transition model of the learners' continuous latent traits. To efficiently utilize available data, we also develop a transition model estimator that emulates the learner's learning process using neural networks. The transition model estimator can be used in the deep Q-learning algorithm so that it can more efficiently discover the optimal learning policy for a learner. Numerical simulation studies verify that the proposed algorithm is very efficient in finding a good learning policy, especially with the aid of a transition model estimator, it can find the optimal learning policy after training using a small number of learners."
graphLabel: "DRL Adaptive Learning"
graphDescription: "Li et al. (2020). Deep Q-learning finds a learning policy, helped by a neural model of how learners change."
draft: false
---
