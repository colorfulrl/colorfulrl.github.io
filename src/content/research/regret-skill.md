---
title: "Efficient Skill Discovery via Regret-Aware Optimization"
authors: ["He Zhang", "Ming Zhou", "Shaopeng Zhai", "Ying Sun", "Hui Xiong"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=4qMJ8Ignmp"
abstract: "Unsupervised skill discovery aims to learn diverse and distinguishable behaviors in open-ended reinforcement learning.For the existing methods, they focus on improving the diversity via pure exploration, mutual information optimization and learning temporal representation. Despite they perform well on exploration, they remain limited in terms of efficiency, especially for the high-dimensional situations.In this work, we frame the skill discovery as a min-max game of skill generation and policy learning, proposing a regret-aware method on top of temporal representation learning that expands the discovered skill space along the direction of upgradable policy strength.The key insight behind the proposed method is that the skill discovery is adversarial to the policy learning, i.e., skills with weak strength should be further explored while less exploration for the skills with converged strength.As an implementation, we score the degree of strength convergence with regret, and guide the skill discovery with a learnable skill generator. To avoid degeneration, the skill generation comes from an upgradable population of skill generators.We conduct experiments on environments with varying complexities and dimension sizes.Empirical results show that our method outperforms baselines on both efficiency and diversity.Moreover, our method achieves 15% zero-shot improvement on high-dimensional environments, compared to existing methods."
draft: false
graphLabel: "Regret-Aware Skills"
graphDescription: "Zhang et al. (2025). Frames skill discovery as a min-max game that keeps exploring the skills whose policies can still improve."
graphEdges:
  - target: skill-discovery
    label: instance of
  - target: metra
    label: related to
---
