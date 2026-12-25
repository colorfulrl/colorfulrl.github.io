---
title: "Leveraging Procedural Generation to Benchmark Reinforcement Learning"
authors: ["Karl Cobbe", "Christopher Hesse", "Jacob Hilton", "John Schulman"]
year: 2019
venue: "ICML 2020"
arxiv: "https://arxiv.org/abs/1912.01588"
abstract: "We introduce Procgen Benchmark, a suite of 16 procedurally generated game-like environments designed to benchmark both sample efficiency and generalization in reinforcement learning. We believe that the community will benefit from increased access to high quality training environments, and we provide detailed experimental protocols for using this benchmark. We empirically demonstrate that diverse environment distributions are essential to adequately train and evaluate RL agents, thereby motivating the extensive use of procedural content generation. We then use this benchmark to investigate the effects of scaling model size, finding that larger models significantly improve both sample efficiency and generalization."
draft: false
graphLabel: "Procgen (Benchmark)"
graphDescription: "Cobbe et al. (2020). Introduces 16 procedurally generated game-like environments that measure both sample efficiency and generalization. Shows diverse level distributions are essential, and that larger models improve both."
graphEdges:
  - target: procgen
    label: introduces
  - target: generalization-rl
    label: benchmarks
  - target: ppo
    label: uses
  - target: scaling-rl
    label: examines
---
