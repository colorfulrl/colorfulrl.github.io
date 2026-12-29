---
title: "A Temporal Difference Method for Stochastic Continuous Dynamics"
authors: ["Haruki Settai", "Naoya Takeishi", "Takehisa Yairi"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=UKFg5yeZeX"
abstract: "For continuous systems modeled by dynamical equations such as ODEs and SDEs, Bellman's principle of optimality takes the form of the Hamilton-Jacobi-Bellman (HJB) equation, which provides the theoretical target of reinforcement learning (RL). Although recent advances in RL successfully leverage this formulation, the existing methods typically assume the underlying dynamics are known a priori because they need explicit access to the coefficient functions of dynamical equations to update the value function following the HJB equation. We address this inherent limitation of HJB-based RL; we propose a model-free approach still targeting the HJB equation and propose the corresponding temporal difference method. We establish exponential convergence of the idealized continuous-time dynamics and empirically demonstrate its potential advantages over transition–kernel–based formulations. The proposed formulation paves the way toward bridging stochastic control and model-free reinforcement learning."
draft: false
graphLabel: "Continuous TD (HJB)"
graphDescription: "Settai et al. (2025). Derives a model-free temporal difference method that targets the Hamilton-Jacobi-Bellman equation without knowing the dynamics coefficients."
graphEdges:
  - target: temporal-difference
    label: extends
  - target: model-free-rl
    label: related to
---
