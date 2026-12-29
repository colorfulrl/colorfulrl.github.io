---
title: "Improving Transformer World Models for Data-Efficient RL"
authors: ["Antoine Dedieu", "Joseph Ortiz", "Xinghua Lou", "Carter Wendelken", "J Swaroop Guntupalli", "Wolfgang Lehrach", "Miguel Lazaro-Gredilla", "Kevin Murphy"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=IajCvMJw41"
abstract: "We present an approach to model-based RL that achieves a new state of the art performance on the challenging Craftax-classic benchmark, an open-world 2D survival game that requires agents to exhibit a wide range of general abilities—such as strong generalization, deep exploration, and long-term reasoning. With a series of careful design choices aimed at improving sample efficiency, our MBRL algorithm achieves a reward of 69.66% after only 1M environment steps, significantly outperforming DreamerV3, which achieves 53.2%, and, for the first time, exceeds human performance of 65.0%. Our method starts by constructing a SOTA model-free baseline, using a novel policy architecture that combines CNNs and RNNs.We then add three improvements to the standard MBRL setup: (a) \"Dyna with warmup\", which trains the policy on real and imaginary data, (b) \"nearest neighbor tokenizer\" on image patches, which improves the scheme to create the transformer world model (TWM) inputs, and (c) \"block teacher forcing\", which allows the TWM to reason jointly about the future tokens of the next timestep."
draft: false
graphLabel: "Transformer WM (Craftax)"
graphDescription: "Dedieu et al. (2025). Reaches superhuman reward on Craftax-classic in 1M steps with Dyna warmup and an improved transformer world model."
graphEdges:
  - target: transformer
    label: uses
  - target: world-models-concept
    label: uses
  - target: dreamerv3
    label: related to
  - target: crafter
    label: related to
  - target: iris
    label: related to
---
