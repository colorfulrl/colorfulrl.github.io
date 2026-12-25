---
title: "Learning to reinforcement learn"
authors: ["Jane X Wang", "Zeb Kurth-Nelson", "Dhruva Tirumala", "Hubert Soyer", "Joel Z Leibo", "Remi Munos", "Charles Blundell", "Dharshan Kumaran", "Matt Botvinick"]
year: 2016
venue: "CogSci 2017"
arxiv: "https://arxiv.org/abs/1611.05763"
abstract: "In recent years deep reinforcement learning (RL) systems have attained superhuman performance in a number of challenging task domains. However, a major limitation of such applications is their demand for massive amounts of training data. A critical present objective is thus to develop deep RL methods that can adapt rapidly to new tasks. In the present work we introduce a novel approach to this challenge, which we refer to as deep meta-reinforcement learning. Previous work has shown that recurrent networks can support meta-learning in a fully supervised context. We extend this approach to the RL setting. What emerges is a system that is trained using one RL algorithm, but whose recurrent dynamics implement a second, quite separate RL procedure. This second, learned RL algorithm can differ from the original one in arbitrary ways. Importantly, because it is learned, it is configured to exploit structure in the training domain. We unpack these points in a series of seven proof-of-concept experiments, each of which examines a key aspect of deep meta-RL. We consider prospects for extending and scaling up the approach, and also point out some potentially important implications for neuroscience."
draft: false
graphLabel: "Learning to Reinforcement Learn"
graphDescription: "Wang et al. (2016). Deep meta-RL: one RL algorithm trains a recurrent network whose activations then implement a second, learned RL algorithm suited to the task family. Independently parallel to RL²."
graphEdges:
  - target: meta-rl
    label: based on
  - target: rl-squared
    label: related to
  - target: a3c
    label: uses
  - target: bamdp
    label: related to
---
