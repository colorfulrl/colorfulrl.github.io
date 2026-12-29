---
title: "Reward-free World Models for Online Imitation Learning"
authors: ["Shangzhe Li", "Zhiao Huang", "Hao Su"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=owEhpoKBKC"
abstract: "Imitation learning (IL) enables agents to acquire skills directly from expert demonstrations, providing a compelling alternative to reinforcement learning. However, prior online IL approaches struggle with complex tasks characterized by high-dimensional inputs and complex dynamics. In this work, we propose a novel approach to online imitation learning that leverages reward-free world models. Our method learns environmental dynamics entirely in latent spaces without reconstruction, enabling efficient and accurate modeling. We adopt the inverse soft-Q learning objective, reformulating the optimization process in the Q-policy space to mitigate the instability associated with traditional optimization in the reward-policy space. By employing a learned latent dynamics model and planning for control, our approach consistently achieves stable, expert-level performance in tasks with high-dimensional observation or action spaces and intricate dynamics. We evaluate our method on a diverse set of benchmarks, including DMControl, MyoSuite, and ManiSkill2, demonstrating superior empirical performance compared to existing approaches."
draft: false
graphLabel: "Reward-Free WM Imitation"
graphDescription: "Li et al. (2025). Learns a reward-free latent world model with inverse soft-Q learning, for stable online imitation in high-dimensional tasks."
graphEdges:
  - target: imitation-learning
    label: instance of
  - target: latent-dynamics
    label: uses
  - target: decoder-free
    label: uses
  - target: tdmpc2
    label: related to
---
