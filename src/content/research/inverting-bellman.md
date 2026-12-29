---
title: "Inverting the Bellman Equation: From Q-Values to World Models"
authors: ["Alistair Letcher", "Mattie Fellows", "Alexander D. Goldie", "Jonathan Richens", "Jakob Foerster", "Oliver Richardson"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=ILIYkAejvy"
abstract: "Model-based and model-free reinforcement learning are traditionally viewed as separate paradigms: instead of learning a model of the transition kernel P, model-free agents typically estimate value functions tied to a specific policy and reward. In this paper, we challenge this dichotomy by proving that value-based agents trained on a sufficiently rich set of reward functions, e.g. using goal-conditioned RL, implicitly encode a unique and accurate world model. To extract this model in practice, we introduce P-learning, an inverse analogue to Q-learning that samples from an agent's Q-values, policies and rewards to decode its internal model of the environment. We then provide sufficient conditions on the type and number of goals for which agents encode the true kernel P, covering both stochastic and deterministic MDPs over finite or continuous state spaces. Even when our assumptions are violated, we empirically demonstrate that agents trained on a handful of reward functions encode accurate dynamics in Reacher, MountainCar and stochastic variants of FourRooms. Surprisingly, we find that policies trained exclusively on a Reacher agent's implicit world model are quasi-optimal on out-of-distribution, velocity-based goals despite position-only training -- suggesting that agents contain hidden generalisation capabilities and providing a new lens into the connection between model-based, model-free, and goal-conditioned RL."
draft: false
graphLabel: "P-learning"
graphDescription: "Letcher et al. (2026). Proves that value-based agents trained on a rich enough set of rewards implicitly encode a unique, accurate world model. P-learning, an inverse of Q-learning, extracts that model from the agent's Q-values, blurring the model-free/model-based line."
graphEdges:
  - target: model-free-rl
    label: analyzes
  - target: world-models-concept
    label: analyzes
  - target: q-learning
    label: related to
  - target: goal-conditioned-rl
    label: uses
---
