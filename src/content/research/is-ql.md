---
title: "Bridging the performance-gap between target-free and target-based reinforcement learning"
authors: ["Théo Vincent", "Yogesh Tripathi", "Tim Faust", "Abdullah Akgül", "Yaniv Oren", "Melih Kandemir", "Jan Peters", "Carlo D Eramo"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=ltcxS7JE0c"
abstract: "The use of target networks in deep reinforcement learning is a widely popular solution to mitigate the brittleness of semi-gradient approaches and stabilize learning. However, target networks notoriously require additional memory and delay the propagation of Bellman updates compared to an ideal target-free approach. In this work, we step out of the binary choice between target-free and target-based algorithms. We introduce a new method that uses a copy of the last linear layer of the online network as a target network, while sharing the remaining parameters with the up-to-date online network. This simple modification enables us to keep the target-free's low-memory footprint while leveraging the target-based literature. We find that combining our approach with the concept of iterated Q-learning, which consists of learning consecutive Bellman updates in parallel, helps improve the sample-efficiency of target-free approaches. Our proposed method, iterated Shared Q-Learning (iS-QL), bridges the performance gap between target-free and target-based approaches across various problems while using a single Q-network, thus stepping towards resource-efficient reinforcement learning algorithms."
draft: false
graphLabel: "iS-QL"
graphDescription: "Vincent et al. (2026). Between target-free and target-based learning: keep a copy of only the last linear layer as the target and share everything else. Combined with iterated Q-learning, it closes much of the performance gap with a single network."
graphEdges:
  - target: iterated-q-network
    label: extends
  - target: target-network
    label: improves
---
