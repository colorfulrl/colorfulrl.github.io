---
title: "Overcoming catastrophic forgetting in neural networks"
authors: ["James Kirkpatrick", "Razvan Pascanu", "Neil Rabinowitz", "Joel Veness", "Guillaume Desjardins", "Andrei A. Rusu", "Kieran Milan", "John Quan", "Tiago Ramalho", "Agnieszka Grabska-Barwinska", "Demis Hassabis", "Claudia Clopath", "Dharshan Kumaran", "Raia Hadsell"]
year: 2017
venue: "PNAS 2017"
arxiv: "https://arxiv.org/abs/1612.00796"
abstract: "The ability to learn tasks in a sequential fashion is crucial to the development of artificial intelligence. Neural networks are not, in general, capable of this and it has been widely thought that catastrophic forgetting is an inevitable feature of connectionist models. We show that it is possible to overcome this limitation and train networks that can maintain expertise on tasks which they have not experienced for a long time. Our approach remembers old tasks by selectively slowing down learning on the weights important for those tasks. We demonstrate our approach is scalable and effective by solving a set of classification tasks based on the MNIST hand written digit dataset and by learning several Atari 2600 games sequentially."
draft: false
graphLabel: "EWC"
graphDescription: "Kirkpatrick et al. (2017). Elastic Weight Consolidation slows learning on weights that are important for old tasks. Learns several Atari games in sequence without catastrophic forgetting."
graphEdges:
  - target: continual-rl
    label: addresses
  - target: atari
    label: evaluated on
  - target: plasticity
    label: trades off
---
