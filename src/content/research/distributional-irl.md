---
title: "Distributional Inverse Reinforcement Learning"
authors: ["Feiyang Wu", "Ye Zhao", "Anqi Wu"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=ZcnZ6vs4yX"
abstract: "We propose a distributional framework for offline Inverse Reinforcement Learning (IRL) that jointly models uncertainty over reward functions and full distributions of returns. Unlike conventional IRL approaches that recover a deterministic reward estimate or match only expected returns, our method captures richer structure in expert behavior, particularly in learning the reward distribution, by minimizing first-order stochastic dominance (FSD) violations and thus integrating distortion risk measures (DRMs) into policy learning, enabling the recovery of both reward distributions and distribution-aware policies. This formulation is well-suited for behavior analysis and risk-aware imitation learning. Theoretical analysis show that the algorithm converge with O(ε^-2) iteration complexity. Empirical results on synthetic benchmarks, real-world neurobehavioral data, and MuJoCo control tasks demonstrate that our method recovers expressive reward representations and achieves state-of-the-art imitation performance."
draft: false
graphLabel: "Distributional IRL"
graphDescription: "Wu et al. (2026). Recovers a distribution over rewards, not a single estimate, by minimizing violations of stochastic dominance between expert and learner returns. Suited to risk-aware imitation and to analyzing animal behavior."
graphEdges:
  - target: inverse-rl
    label: instance of
  - target: distributional-rl
    label: instance of
  - target: maxent-irl
    label: extends
---
