---
title: "One Solution is Not All You Need: Few-Shot Extrapolation via Structured MaxEnt RL"
authors: ["Saurabh Kumar", "Aviral Kumar", "Sergey Levine", "Chelsea Finn"]
year: 2020
venue: "NeurIPS 2020"
arxiv: "https://arxiv.org/abs/2010.14484"
abstract: "While reinforcement learning algorithms can learn effective policies for complex tasks, these policies are often brittle to even minor task variations, especially when variations are not explicitly provided during training. One natural approach to this problem is to train agents with manually specified variation in the training task or environment. However, this may be infeasible in practical situations, either because making perturbations is not possible, or because it is unclear how to choose suitable perturbation strategies without sacrificing performance. The key insight of this work is that learning diverse behaviors for accomplishing a task can directly lead to behavior that generalizes to varying environments, without needing to perform explicit perturbations during training. By identifying multiple solutions for the task in a single environment during training, our approach can generalize to new situations by abandoning solutions that are no longer effective and adopting those that are. We theoretically characterize a robustness set of environments that arises from our algorithm and empirically find that our diversity-driven approach can extrapolate to various changes in the environment and task."
graphLabel: "SMERL"
graphDescription: "Kumar et al. (2020). Learns several solutions to one task, so that some still work when the environment changes."
draft: false
---
