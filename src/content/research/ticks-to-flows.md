---
title: "From Ticks to Flows: Dynamics of Neural Reinforcement Learning in Continuous Environments"
authors: ["Saket Tiwari", "Tejas Kotwal", "George D Konidaris"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=TdiRLe3rPA"
abstract: "We present a novel theoretical framework for deep reinforcement learning (RL) in continuous environments by modeling the problem as a continuous-time stochastic process, drawing on insights from stochastic control. Building on previous work, we introduce a viable model of actor–critic algorithm that incorporates both exploration and stochastic transitions. For single-hidden-layer neural networks, we show that the state of the environment can be formulated as a two time scale process: the environment time and the gradient time. Within this formulation, we characterize how the time-dependent random variables that represent the environment's state and estimate of the cumulative discounted return evolve over gradient steps in the infinite width limit of two-layer networks. Using the theory of stochastic differential equations, we derive, for the first time in continuous RL, an equation describing the infinitesimal change in the state distribution at each gradient step, under a vanishingly small learning rate. Overall, our work provides a novel nonparametric formulation for studying overparametrized neural actor-critic algorithms. We empirically corroborate our theoretical result using a toy continuous control task."
draft: false
graphLabel: "From Ticks to Flows"
graphDescription: "Tiwari et al. (2026). A continuous-time theory of neural actor-critic learning with two clocks, environment time and gradient time. Derives how the state distribution and value estimate evolve in the infinite-width limit."
graphEdges:
  - target: actor-critic
    label: analyzes
  - target: continuous-time-mbrl
    label: related to
  - target: rl-theory
    label: instance of
---
