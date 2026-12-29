---
title: "SocialJax: An Evaluation Suite for Multi-agent Reinforcement Learning in Sequential Social Dilemmas"
authors: ["Zihao Guo", "Shuqing Shi", "Richard Willis", "Tristan Tomilin", "Joel Z Leibo", "Yali Du"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=Qg6kHVN91t"
abstract: "Sequential social dilemmas pose a significant challenge in the field of multi-agent reinforcement learning (MARL), requiring environments that accurately reflect the tension between individual and collective interests. Previous benchmarks and environments, such as Melting Pot, provide an evaluation protocol that measures generalization to new social partners in various test scenarios. However, running reinforcement learning algorithms in traditional environments requires substantial computational resources. In this paper, we introduce SocialJax, a suite of sequential social dilemma environments and algorithms implemented in JAX. JAX is a high-performance numerical computing library for Python that enables significant improvements in operational efficiency. Our experiments demonstrate that the SocialJax training pipeline achieves at least 50× speed-up in real-time performance compared to Melting Pot’s RLlib baselines. Additionally, we validate the effectiveness of baseline algorithms within SocialJax environments. Finally, we use Schelling diagrams to verify the social dilemma properties of these environments, ensuring that they accurately capture the dynamics of social dilemmas."
draft: false
graphLabel: "SocialJax"
graphDescription: "Guo et al. (2026). Sequential social dilemma environments and algorithms in JAX, at least 50 times faster than the Melting Pot baselines in RLlib. Schelling diagrams verify that each environment really poses a dilemma."
graphEdges:
  - target: melting-pot
    label: related to
  - target: sequential-social-dilemmas
    label: related to
  - target: social-dilemmas
    label: instance of
---
