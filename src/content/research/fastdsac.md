---
title: "FastDSAC: Unlocking the Potential of Maximum Entropy RL in High-Dimensional Humanoid Control"
authors: ["Jun Xue", "Junze Wang", "Shanze Wang", "Xinming Zhang", "Yanjun Chen", "Wei Zhang"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2603.12612"
abstract: "Scaling Maximum Entropy Reinforcement Learning (RL) to high-dimensional humanoid control remains a fundamental challenge, as the \"curse of dimensionality\" induces severe exploration inefficiency and training instability. Consequently, highly optimized deterministic policy gradients currently dominate high-throughput regimes. We address this limitation with FastDSAC, a framework that effectively unlocks the potential of maximum entropy stochastic policies for complex continuous control. We introduce Dimension-wise Entropy Modulation (DEM) to autonomously adapt exploration across action dimensions, alongside a continuous distributional critic that mitigates high-dimensional overestimation while avoiding the fixed supports and quantization artifacts of discrete critics. Extensive evaluations on HumanoidBench and a diverse set of continuous control tasks demonstrate that FastDSAC establishes state-of-the-art performance for high-dimensional stochastic policies on the evaluated benchmarks. Our method is competitive with and often outperforms strong deterministic baselines, with returns of 180% and 350% on the challenging Basketball and Balance Hard tasks, respectively."
draft: false
graphLabel: "FastDSAC"
graphDescription: "Xue et al. (2026). Makes maximum-entropy RL work for high-dimensional humanoid control: exploration is adapted per action dimension, and a continuous distributional critic limits overestimation. Often beats strong deterministic baselines on HumanoidBench."
graphEdges:
  - target: sac
    label: extends
  - target: maximum-entropy-rl
    label: instance of
  - target: distributional-rl
    label: instance of
---
