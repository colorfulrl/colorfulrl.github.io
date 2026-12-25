---
title: "RvS: What is Essential for Offline RL via Supervised Learning?"
authors: ["Scott Emmons", "Benjamin Eysenbach", "Ilya Kostrikov", "Sergey Levine"]
year: 2022
venue: "ICLR 2022"
arxiv: "https://arxiv.org/abs/2112.10751"
abstract: "Recent work has shown that supervised learning alone, without temporal difference (TD) learning, can be remarkably effective for offline RL. When does this hold true, and which algorithmic components are necessary? Through extensive experiments, we boil supervised learning for offline RL down to its essential elements. In every environment suite we consider, simply maximizing likelihood with a two-layer feedforward MLP is competitive with state-of-the-art results of substantially more complex methods based on TD learning or sequence modeling with Transformers. Carefully choosing model capacity (e.g., via regularization or architecture) and choosing which information to condition on (e.g., goals or rewards) are critical for performance. These insights serve as a field guide for practitioners doing Reinforcement Learning via Supervised Learning (which we coin \"RvS learning\"). They also probe the limits of existing RvS methods, which are comparatively weak on random data, and suggest a number of open problems."
draft: false
graphLabel: "RvS"
graphDescription: "Emmons et al. (2022). Asks what matters in offline RL via supervised learning. A plain feedforward network with the right capacity and conditioning variable matches sequence models, but remains weak on random data."
graphEdges:
  - target: offline-rl
    label: based on
  - target: sequence-modeling
    label: challenges
  - target: behavior-cloning
    label: extends
  - target: d4rl
    label: evaluated on
---
