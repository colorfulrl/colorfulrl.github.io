---
title: "Parallel $Q$-Learning: Scaling Off-policy Reinforcement Learning under Massively Parallel Simulation"
authors: ["Zechu Li", "Tao Chen", "Zhang-Wei Hong", "Anurag Ajay", "Pulkit Agrawal"]
year: 2023
venue: "arXiv 2023"
arxiv: "https://arxiv.org/abs/2307.12983"
abstract: "Reinforcement learning is time-consuming for complex tasks due to the need for large amounts of training data. Recent advances in GPU-based simulation, such as Isaac Gym, have sped up data collection thousands of times on a commodity GPU. Most prior works used on-policy methods like PPO due to their simplicity and ease of scaling. Off-policy methods are more data efficient but challenging to scale, resulting in a longer wall-clock training time. This paper presents a Parallel $Q$-Learning (PQL) scheme that outperforms PPO in wall-clock time while maintaining superior sample efficiency of off-policy learning. PQL achieves this by parallelizing data collection, policy learning, and value learning. Different from prior works on distributed off-policy learning, such as Apex, our scheme is designed specifically for massively parallel GPU-based simulation and optimized to work on a single workstation. In experiments, we demonstrate that $Q$-learning can be scaled to \\textit{tens of thousands of parallel environments} and investigate important factors affecting learning speed. The code is available at https://github.com/Improbable-AI/pql."
graphLabel: "Parallel Q-Learning"
graphDescription: "Li et al. (2023). Runs off-policy learning with tens of thousands of environments on one workstation."
draft: false
---
