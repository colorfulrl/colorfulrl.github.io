---
title: "Long-Horizon Model-Based Offline Reinforcement Learning Without Explicit Conservatism"
authors: ["Tianwei Ni", "Esther Derman", "Vineet Jain", "Vincent Taboga", "Siamak Ravanbakhsh", "Pierre-Luc Bacon"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=NHu6haXTM9"
abstract: "Popular offline reinforcement learning (RL) methods rely on explicit conservatism, penalizing out-of-dataset actions or restricting rollout horizons. We question the universality of this principle and revisit a complementary Bayesian perspective for test-time adaptation. By modeling a posterior over world models and training a history-dependent agent to maximize expected return, the Bayesian approach directly addresses epistemic uncertainty without explicit conservatism. We first illustrate in a bandit setting that Bayesianism excels on low-quality datasets where conservatism fails. Scaling to realistic tasks, we find that long-horizon rollouts are essential to control value overestimation once conservatism is removed. We introduce design choices that enable learning from long-horizon rollouts while mitigating compounding model errors, yielding our algorithm, NEUBAY, grounded in the neutral Bayesian principle. On D4RL and NeoRL benchmarks, NEUBAY is competitive with leading conservative algorithms, achieving new state-of-the-art on 7 datasets with rollout horizons of several hundred steps. Finally, we characterize datasets by quality and coverage to identify when NEUBAY is preferable to conservative methods."
draft: false
graphLabel: "NEUBAY"
graphDescription: "Ni et al. (2026). Offline model-based RL without explicit pessimism: a posterior over world models and a history-dependent agent handle uncertainty. Rollouts of several hundred steps turn out to be key against value overestimation."
graphEdges:
  - target: offline-rl
    label: instance of
  - target: model-based-rl
    label: instance of
  - target: bamdp
    label: uses
  - target: mopo
    label: related to
  - target: d4rl
    label: evaluated on
---
