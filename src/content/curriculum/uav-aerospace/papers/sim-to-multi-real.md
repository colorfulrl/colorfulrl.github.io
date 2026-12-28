---
title: "Sim-to-(Multi)-Real: Transfer of Low-Level Robust Control Policies to Multiple Quadrotors"
authors: ["Artem Molchanov", "Tao Chen", "Wolfgang Hönig", "James A. Preiss", "Nora Ayanian", "Gaurav S. Sukhatme"]
year: 2019
venue: "IROS 2019"
arxiv: "https://arxiv.org/abs/1903.04628"
abstract: "Quadrotor stabilizing controllers often require careful, model-specific tuning for safe operation. We use reinforcement learning to train policies in simulation that transfer remarkably well to multiple different physical quadrotors. Our policies are low-level, i.e., we map the rotorcrafts' state directly to the motor outputs. The trained control policies are very robust to external disturbances and can withstand harsh initial conditions such as throws. We show how different training methodologies (change of the cost function, modeling of noise, use of domain randomization) might affect flight performance. To the best of our knowledge, this is the first work that demonstrates that a simple neural network can learn a robust stabilizing low-level quadrotor controller (without the use of a stabilizing PD controller) that is shown to generalize to multiple quadrotors."
graphLabel: "Sim-to-(Multi)-Real"
graphDescription: "Molchanov et al. (2019). One policy trained in simulation flies several different quadrotors without retuning."
draft: false
---
