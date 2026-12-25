---
title: "Constrained Policy Optimization via Bayesian World Models"
authors: ["Yarden As", "Ilnura Usmanova", "Sebastian Curi", "Andreas Krause"]
year: 2022
venue: "ICLR 2022"
arxiv: "https://arxiv.org/abs/2201.09802"
abstract: "Improving sample-efficiency and safety are crucial challenges when deploying reinforcement learning in high-stakes real world applications. We propose LAMBDA, a novel model-based approach for policy optimization in safety critical tasks modeled via constrained Markov decision processes. Our approach utilizes Bayesian world models, and harnesses the resulting uncertainty to maximize optimistic upper bounds on the task objective, as well as pessimistic upper bounds on the safety constraints. We demonstrate LAMBDA's state of the art performance on the Safety-Gym benchmark suite in terms of sample efficiency and constraint violation."
draft: false
graphLabel: "LAMBDA"
graphDescription: "As et al. (2022). Uses the uncertainty of Bayesian world models to be optimistic about reward and pessimistic about safety constraints. Sample-efficient and safe on Safety Gym."
graphEdges:
  - target: safe-rl
    label: based on
  - target: world-models-concept
    label: based on
  - target: epistemic-uncertainty
    label: uses
  - target: safety-gym
    label: evaluated on
---
