---
title: "IQ-Learn: Inverse soft-Q Learning for Imitation"
authors: ["Divyansh Garg", "Shuvam Chakraborty", "Chris Cundy", "Jiaming Song", "Matthieu Geist", "Stefano Ermon"]
year: 2021
venue: "NeurIPS 2021"
arxiv: "https://arxiv.org/abs/2106.12142"
abstract: "In many sequential decision-making problems (e.g., robotics control, game playing, sequential prediction), human or expert data is available containing useful information about the task. However, imitation learning (IL) from a small amount of expert data can be challenging in high-dimensional environments with complex dynamics. Behavioral cloning is a simple method that is widely used due to its simplicity of implementation and stable convergence but doesn't utilize any information involving the environment's dynamics. Many existing methods that exploit dynamics information are difficult to train in practice due to an adversarial optimization process over reward and policy approximators or biased, high variance gradient estimators. We introduce a method for dynamics-aware IL which avoids adversarial training by learning a single Q-function, implicitly representing both reward and policy. On standard benchmarks, the implicitly learned rewards show a high positive correlation with the ground-truth rewards, illustrating our method can also be used for inverse reinforcement learning (IRL). Our method, Inverse soft-Q learning (IQ-Learn) obtains state-of-the-art results in offline and online imitation learning settings, significantly outperforming existing methods both in the number of required environment interactions and scalability in high-dimensional spaces, often by more than 3x."
draft: false
graphLabel: "IQ-Learn"
graphDescription: "Garg et al. (2021). Learns a single soft Q-function that implicitly represents both reward and policy, avoiding adversarial training. Strong online and offline imitation with far fewer interactions."
graphEdges:
  - target: imitation-learning
    label: based on
  - target: inverse-rl
    label: related to
  - target: maximum-entropy-rl
    label: uses
  - target: gail
    label: improves
---
