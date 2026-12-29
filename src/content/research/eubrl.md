---
title: "EUBRL: Epistemic Uncertainty Directed Bayesian Reinforcement Learning"
authors: ["Jianfei Ma", "Wee Sun Lee"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=KASqlcI6Nm"
abstract: "At the boundary between the known and the unknown, an agent inevitably confronts the dilemma of whether to explore or to exploit. Epistemic uncertainty reflects such boundaries, representing systematic uncertainty due to limited knowledge. In this paper, we propose a Bayesian reinforcement learning (RL) algorithm, EUBRL, which leverages epistemic guidance to achieve principled exploration. This guidance adaptively reduces per-step regret arising from estimation errors. We establish nearly minimax-optimal regret and sample complexity guarantees for a class of sufficiently expressive priors in infinite-horizon discounted MDPs. Empirically, we evaluate EUBRL on tasks characterized by sparse rewards, long horizons, and stochasticity. Results demonstrate that EUBRL achieves superior sample efficiency, scalability, and consistency."
draft: false
graphLabel: "EUBRL"
graphDescription: "Ma & Lee (2026). A Bayesian RL algorithm guided by epistemic uncertainty, with nearly minimax-optimal regret and sample complexity in infinite-horizon discounted MDPs, and strong results under sparse rewards and long horizons."
graphEdges:
  - target: epistemic-uncertainty
    label: uses
  - target: exploration
    label: instance of
  - target: psrl
    label: related to
  - target: bamdp
    label: related to
---
