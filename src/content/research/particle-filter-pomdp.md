---
title: "From POMDP Theory to Deep RL with Particle Filters"
authors: ["Kevin Tan", "Ziping Xu"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2610.27575"
abstract: "Model-based reinforcement learning in partially observable environments requires inferring hidden states, learning latent dynamics, and planning under the resulting belief. Practical algorithms often solve one aspect of the above pipeline while relying on approximations for the others that are often poorly understood, while existing POMDP theory typically analyzes computationally inefficient theoretical algorithms far from modern deep RL practice. To fill this gap, we propose a practical end-to-end algorithm that approximately solves the hidden state filtering problem via sequential Monte Carlo (SMC), updates a latent dynamics model online, and performs approximate online planning for d steps before bootstrapping leaves with a state-value critic (a QMDP approximation). We analyze each approximation and prove an end-to-end regret bound decomposing the error into model estimation error, particle filter error, Monte Carlo rollout error, and a structural bias term induced by the QMDP approximation controllable by the planning depth that we further analyze in various special cases. The resulting guarantee makes explicit how statistical sample size, particle budget, rollout budget, and planning depth affect performance. We instantiate our algorithm in an MPC-based deep RL framework, demonstrating its practicality on a variety of environments. Our results provide a practical and theoretically grounded route for bridging theory and practice within online decision-making in POMDPs."
draft: false
graphLabel: "Particle-Filter Deep RL"
graphDescription: "Tan & Xu (2026). A practical POMDP algorithm that also has a proof: a particle filter tracks the hidden state, a latent model is learned online, and planning for a few steps ends in a learned critic. The regret bound shows how each approximation adds error."
graphEdges:
  - target: pomdp
    label: addresses
  - target: belief-state
    label: uses
  - target: latent-dynamics
    label: uses
  - target: rl-theory
    label: instance of
---
