---
title: "Safe Model-based Reinforcement Learning with Stability Guarantees"
authors: ["Felix Berkenkamp", "Matteo Turchetta", "Angela P. Schoellig", "Andreas Krause"]
year: 2017
venue: "NeurIPS 2017"
arxiv: "https://arxiv.org/abs/1705.08551"
abstract: "Reinforcement learning is a powerful paradigm for learning optimal policies from experimental data. However, to find optimal policies, most reinforcement learning algorithms explore all possible actions, which may be harmful for real-world systems. As a consequence, learning algorithms are rarely applied on safety-critical systems in the real world. In this paper, we present a learning algorithm that explicitly considers safety, defined in terms of stability guarantees. Specifically, we extend control-theoretic results on Lyapunov stability verification and show how to use statistical models of the dynamics to obtain high-performance control policies with provable stability certificates. Moreover, under additional regularity assumptions in terms of a Gaussian process prior, we prove that one can effectively and safely collect data in order to learn about the dynamics and thus both improve control performance and expand the safe region of the state space. In our experiments, we show how the resulting algorithm can safely optimize a neural network policy on a simulated inverted pendulum, without the pendulum ever falling down."
draft: false
graphLabel: "Safe MBRL (Stability)"
graphDescription: "Berkenkamp et al. (2017). Uses Lyapunov stability with statistical models of the dynamics to guarantee that exploration stays in a safe region that grows with data. A simulated pendulum never falls during learning."
graphEdges:
  - target: safe-rl
    label: based on
  - target: model-based-rl
    label: based on
  - target: lyapunov-safe-rl
    label: inspires
---
