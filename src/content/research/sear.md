---
title: "SEAR: Sample Efficient Action Chunking Reinforcement Learning"
authors: ["C F Maximilian Nagy", "Onur Celik", "Emiliyan Gospodinov", "Florian Seligmann", "Weiran Liao", "Aryan Kaushik", "Gerhard Neumann"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2603.01891"
abstract: "Action chunking improves exploration and accelerates value propagation in long-horizon reinforcement learning, but naively applying off-policy methods to the temporally extended action space at reduced decision frequency offsets these gains, leading to poor sample efficiency. Existing online action chunking methods address these issues through computationally expensive critic-only approaches or by relying on offline data. We introduce SEAR, a sample-efficient off-policy algorithm that enables online reinforcement learning with action chunks by addressing both challenges. To handle high-dimensional action sequences, SEAR employs a causal transformer critic trained with multi-horizon targets that provide a training signal for every prefix of an action chunk, effectively increasing the useful gradients per sample. To restore decision frequency, SEAR operates with a receding horizon and random replanning, ensuring uniform state coverage while combining the fast value propagation of large chunks with the reactivity of small ones. SEAR outperforms state-of-the-art online reinforcement learning methods including SimbaV2 on challenging Metaworld manipulation tasks. Beyond online RL, applying SEAR to the offline-to-online method QC improves its performance on the demanding OGBench cube-triple tasks."
draft: false
graphLabel: "SEAR"
graphDescription: "Nagy et al. (2026). Off-policy online RL with action chunks: a causal transformer critic gets a training signal for every prefix of a chunk, and receding-horizon execution with random replanning keeps the agent reactive. Beats SimbaV2 on hard Meta-World tasks."
graphEdges:
  - target: q-chunking
    label: extends
  - target: meta-world
    label: evaluated on
  - target: transformer
    label: uses
  - target: temporal-abstraction
    label: uses
---
