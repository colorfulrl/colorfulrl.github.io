---
title: "Scaling Value Iteration Networks to 5000 Layers for Extreme Long-Term Planning"
authors: ["Yuhui Wang", "Qingyuan Wu", "Dylan Ashley", "Francesco Faccio", "Weida Li", "Chao Huang", "Jürgen Schmidhuber"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=YwltsnSUFQ"
abstract: "The Value Iteration Network (VIN) is an end-to-end differentiable neural network architecture for planning. It exhibits strong generalization to unseen domains by incorporating a differentiable planning module that operates on a latent Markov Decision Process (MDP). However, VINs struggle to scale to long-term and large-scale planning tasks, such as navigating a 100× 100 maze—a task that typically requires thousands of planning steps to solve. We observe that this deficiency is due to two issues: the representation capacity of the latent MDP and the planning module's depth. We address these by augmenting the latent MDP with a dynamic transition kernel, dramatically improving its representational capacity, and, to mitigate the vanishing gradient problem, introduce an \"adaptive highway loss\" that constructs skip connections to improve gradient flow. We evaluate our method on 2D/3D maze navigation environments, continuous control, and the real-world Lunar rover navigation task. We find that our new method, named Dynamic Transition VIN (DT-VIN), scales to 5000 layers and solves challenging versions of the above tasks. Altogether, we believe that DT-VIN represents a concrete step forward in performing long-term large-scale planning in complex environments."
draft: false
graphLabel: "DT-VIN"
graphDescription: "Wang et al. (2025). Scales value iteration networks to 5000 layers with a dynamic transition kernel and an adaptive highway loss."
graphEdges:
  - target: value-based
    label: scales
  - target: scaling-rl
    label: related to
  - target: model-based-rl
    label: related to
---
