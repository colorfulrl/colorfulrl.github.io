---
title: "Disentangling the Causes of Plasticity Loss in Neural Networks"
authors: ["Clare Lyle", "Zeyu Zheng", "Khimya Khetarpal", "Hado van Hasselt", "Razvan Pascanu", "James Martens", "Will Dabney"]
year: 2024
venue: "CoLLAs 2024"
arxiv: "https://arxiv.org/abs/2402.18762"
abstract: "Underpinning the past decades of work on the design, initialization, and optimization of neural networks is a seemingly innocuous assumption: that the network is trained on a stationary data distribution. In settings where this assumption is violated, e.g. deep reinforcement learning, learning algorithms become unstable and brittle with respect to hyperparameters and even random seeds. One factor driving this instability is the loss of plasticity, meaning that updating the network's predictions in response to new information becomes more difficult as training progresses. While many recent works provide analyses and partial solutions to this phenomenon, a fundamental question remains unanswered: to what extent do known mechanisms of plasticity loss overlap, and how can mitigation strategies be combined to best maintain the trainability of a network? This paper addresses these questions, showing that loss of plasticity can be decomposed into multiple independent mechanisms and that, while intervening on any single mechanism is insufficient to avoid the loss of plasticity in all cases, intervening on multiple mechanisms in conjunction results in highly robust learning algorithms. We show that a combination of layer normalization and weight decay is highly effective at maintaining plasticity in a variety of synthetic nonstationary learning tasks, and further demonstrate its effectiveness on naturally arising nonstationarities, including reinforcement learning in the Arcade Learning Environment."
draft: false
graphLabel: "Disentangling Plasticity Loss"
graphDescription: "Lyle et al. (2024). Breaks plasticity loss into several independent mechanisms and shows that intervening on them together works best. Layer normalization plus weight decay is highly effective, including on Atari."
graphEdges:
  - target: plasticity
    label: analyzes
  - target: understanding-plasticity
    label: extends
  - target: atari
    label: evaluated on
---
