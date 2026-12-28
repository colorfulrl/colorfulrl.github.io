---
title: "Parseval Regularization for Continual Reinforcement Learning"
authors: ["Wesley Chung", "Lynn Cherif", "David Meger", "Doina Precup"]
year: 2024
venue: "NeurIPS 2024"
arxiv: "https://arxiv.org/abs/2412.07224"
abstract: "Loss of plasticity, trainability loss, and primacy bias have been identified as issues arising when training deep neural networks on sequences of tasks -- all referring to the increased difficulty in training on new tasks. We propose to use Parseval regularization, which maintains orthogonality of weight matrices, to preserve useful optimization properties and improve training in a continual reinforcement learning setting. We show that it provides significant benefits to RL agents on a suite of gridworld, CARL and MetaWorld tasks. We conduct comprehensive ablations to identify the source of its benefits and investigate the effect of certain metrics associated to network trainability including weight matrix rank, weight norms and policy entropy."
graphLabel: "Parseval Reg."
graphDescription: "Chung et al. (2024). Keeps weight matrices close to orthogonal so that optimisation stays healthy across a sequence of RL tasks."
draft: false
---
