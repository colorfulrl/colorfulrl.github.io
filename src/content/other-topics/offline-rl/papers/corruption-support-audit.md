---
title: "Beyond Pooled Corruption Scores: A Frozen-Support Audit for Offline Reinforcement Learning"
authors: ["Yi Liu"]
year: 2026
venue: "arXiv 2026"
arxiv: "https://arxiv.org/abs/2612.12125"
abstract: "Corruption-robust offline reinforcement learning is commonly evaluated by policy return or pooled corruption ranking. These summaries do not reveal where a method intervenes relative to behavior support. This matters because rare clean transitions provide state-action coverage, while corruption in dense regions can be easy to fit and receive little suppression. We introduce frozen-support auditing, a controlled protocol that estimates behavior support before corruption, holds the perturbation multiset fixed, and measures rare-clean false intervention, dense-corrupt recall, and support-matched ranking. Across three datasets from the Datasets for Deep Data-Driven Reinforcement Learning (D4RL) benchmark, moving reward corruption toward dense support increases pooled area under the receiver operating characteristic curve (AUC) in all nine paired task--corruption units while decreasing dense-corrupt recall in all nine. With scores calibrated separately in each placement arm, recall falls by 5.0 percentage points at a fixed 10\\% rare-clean false-intervention rate. The dense-corrupt miss persists across intervention budgets, a cross-fitted behavior-likelihood support estimator, and support-preserving action corruption. Huber attenuation in robust implicit Q-learning (RIQL) and reward Gaussian attenuation in Robust Decision Transformer (RDT) exhibit the same allocation imbalance. A calibration decomposition isolates an additional rare-clean cost from arm-specific normalization, while Bellman probes connect rare-clean removal to coverage loss and dense-corrupt retention to bias. Frozen-support auditing turns corruption evaluation from a pooled ranking test into a coverage-aware operating-point analysis."
graphLabel: "Corruption Audit"
graphDescription: "Liu (2026). Shows that one pooled score can hide a corruption detector's failures in densely covered regions of the data."
draft: false
---
