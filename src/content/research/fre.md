---
title: "Unsupervised Zero-Shot Reinforcement Learning via Functional Reward Encodings"
authors: ["Kevin Frans", "Seohong Park", "Pieter Abbeel", "Sergey Levine"]
year: 2024
venue: "ICML 2024"
arxiv: "https://arxiv.org/abs/2402.17135"
abstract: "Can we pre-train a generalist agent from a large amount of unlabeled offline trajectories such that it can be immediately adapted to any new downstream tasks in a zero-shot manner? In this work, we present a functional reward encoding (FRE) as a general, scalable solution to this zero-shot RL problem. Our main idea is to learn functional representations of any arbitrary tasks by encoding their state-reward samples using a transformer-based variational auto-encoder. This functional encoding not only enables the pre-training of an agent from a wide diversity of general unsupervised reward functions, but also provides a way to solve any new downstream tasks in a zero-shot manner, given a small number of reward-annotated samples. We empirically show that FRE agents trained on diverse random unsupervised reward functions can generalize to solve novel tasks in a range of simulated robotic benchmarks, often outperforming previous zero-shot RL and offline RL methods. Code for this project is provided at: https://github.com/kvfrans/fre"
draft: false
graphLabel: "FRE"
graphDescription: "Frans et al. (2024). Functional Reward Encoding: a transformer VAE encodes any reward function from state-reward samples. A policy trained on random unsupervised rewards then solves new tasks zero-shot."
graphEdges:
  - target: zero-shot-rl
    label: based on
  - target: offline-rl
    label: based on
  - target: transformer
    label: uses
---
