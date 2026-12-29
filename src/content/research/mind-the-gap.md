---
title: "Mind the GAP! The Challenges of Scale in Pixel-based Deep Reinforcement Learning"
authors: ["Ghada Sokar", "Pablo Samuel Castro"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=LrBWGwVfCA"
abstract: "Scaling deep reinforcement learning in pixel-based environments presents a significant challenge, often resulting in diminished performance. While recent works have proposed algorithmic and architectural approaches to address this, the underlying cause of the performance drop remains unclear. In this paper, we identify the connection between the output of the encoder (a stack of convolutional layers) and the ensuing dense layers as the main underlying factor limiting scaling capabilities; we denote this connection as the bottleneck, and we demonstrate that previous approaches implicitly target this bottleneck. As a result of our analyses, we present global average pooling as a simple yet effective way of targeting the bottleneck, thereby avoiding the complexity of earlier approaches."
draft: false
graphLabel: "Mind the GAP"
graphDescription: "Sokar & Castro (2025). Traces poor scaling in pixel-based RL to the bottleneck between encoder and dense layers, and fixes it with global average pooling."
graphEdges:
  - target: scaling-rl
    label: addresses
  - target: moe-rl
    label: related to
  - target: hadamax
    label: related to
---
