---
title: "Reparameterization Proximal Policy Optimization"
authors: ["Hai Zhong", "Xun Wang", "Zhuoran Li", "Longbo Huang"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=TknqRTyQ0a"
abstract: "By leveraging differentiable dynamics, Reparameterization Policy Gradient (RPG) achieves high sample efficiency. However, current approaches are hindered by two critical limitations: the under-utilization of computationally expensive dynamics Jacobians and inherent training instability. While sample reuse offers a remedy for under-utilization, no prior principled framework exists, and naive attempts risks exacerbating instability. To address these challenges, we propose Reparameterization Proximal Policy Optimization (RPO). We first establish that under sample reuse, RPG naturally optimizes a PPO-style surrogate objective via Backpropagation Through Time, providing a unified framework for both on- and off-policy updates. To further ensure stability, RPO integrates a clipped policy gradient mechanism tailored for RPG and employs explicit Kullback-Leibler divergence regularization. Experimental results demonstrate that RPO maintains superior sample efficiency and consistently outperforms or achieves state-of-the-art performance across diverse tasks."
draft: false
graphLabel: "RPO"
graphDescription: "Zhong et al. (2026). Brings PPO-style sample reuse to policy gradients that differentiate through the simulator: under reuse, the reparameterization gradient naturally optimizes a PPO-like surrogate. Clipping and KL regularization keep it stable."
graphEdges:
  - target: ppo
    label: extends
  - target: svg
    label: related to
  - target: policy-gradient
    label: instance of
---
