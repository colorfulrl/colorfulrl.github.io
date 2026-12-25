---
title: "Responsive Safety in Reinforcement Learning by PID Lagrangian Methods"
authors: ["Adam Stooke", "Joshua Achiam", "Pieter Abbeel"]
year: 2020
venue: "ICML 2020"
arxiv: "https://arxiv.org/abs/2007.03964"
abstract: "Lagrangian methods are widely used algorithms for constrained optimization problems, but their learning dynamics exhibit oscillations and overshoot which, when applied to safe reinforcement learning, leads to constraint-violating behavior during agent training. We address this shortcoming by proposing a novel Lagrange multiplier update method that utilizes derivatives of the constraint function. We take a controls perspective, wherein the traditional Lagrange multiplier update behaves as integral control; our terms introduce proportional and derivative control, achieving favorable learning dynamics through damping and predictive measures. We apply our PID Lagrangian methods in deep RL, setting a new state of the art in Safety Gym, a safe RL benchmark. Lastly, we introduce a new method to ease controller tuning by providing invariance to the relative numerical scales of reward and cost. Our extensive experiments demonstrate improved performance and hyperparameter robustness, while our algorithms remain nearly as simple to derive and implement as the traditional Lagrangian approach."
draft: false
graphLabel: "PID Lagrangian"
graphDescription: "Stooke et al. (2020). Views the Lagrange multiplier update as integral control and adds proportional and derivative terms. This damps the oscillation and overshoot that cause constraint violations; state of the art on Safety Gym at release."
graphEdges:
  - target: safe-rl
    label: based on
  - target: constrained-mdp
    label: solves
  - target: ppo
    label: extends
  - target: safety-gym
    label: evaluated on
  - target: rcpo
    label: related to
---
