---
title: "f-IRL: Inverse Reinforcement Learning via State Marginal Matching"
authors: ["Tianwei Ni", "Harshit Sikchi", "Yufei Wang", "Tejus Gupta", "Lisa Lee", "Benjamin Eysenbach"]
year: 2020
venue: "CoRL 2020"
arxiv: "https://arxiv.org/abs/2011.04709"
abstract: "Imitation learning is well-suited for robotic tasks where it is difficult to directly program the behavior or specify a cost for optimal control. In this work, we propose a method for learning the reward function (and the corresponding policy) to match the expert state density. Our main result is the analytic gradient of any f-divergence between the agent and expert state distribution w.r.t. reward parameters. Based on the derived gradient, we present an algorithm, f-IRL, that recovers a stationary reward function from the expert density by gradient descent. We show that f-IRL can learn behaviors from a hand-designed target state density or implicitly through expert observations. Our method outperforms adversarial imitation learning methods in terms of sample efficiency and the required number of expert trajectories on IRL benchmarks. Moreover, we show that the recovered reward function can be used to quickly solve downstream tasks, and empirically demonstrate its utility on hard-to-explore tasks and for behavior transfer across changes in dynamics."
graphLabel: "f-IRL"
graphDescription: "Ni et al. (2020). Recovers a stationary reward by matching the expert's state distribution under any f-divergence."
draft: false
---
