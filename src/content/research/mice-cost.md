---
title: "Controlling Underestimation Bias in Constrained Reinforcement Learning for Safe Exploration"
authors: ["Shiqing Gao", "Jiaxin Ding", "Luoyi Fu", "Xinbing Wang"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=nq5bt0mRTC"
abstract: "Constrained Reinforcement Learning (CRL) aims to maximize cumulative rewards while satisfying constraints. However, existing CRL algorithms often encounter significant constraint violations during training, limiting their applicability in safety-critical scenarios. In this paper, we identify the underestimation of the cost value function as a key factor contributing to these violations. To address this issue, we propose the Memory-driven Intrinsic Cost Estimation (MICE) method, which introduces intrinsic costs to mitigate underestimation and control bias to promote safer exploration. Inspired by flashbulb memory, where humans vividly recall dangerous experiences to avoid risks, MICE constructs a memory module that stores previously explored unsafe states to identify high-cost regions. The intrinsic cost is formulated as the pseudo-count of the current state visiting these risk regions. Furthermore, we propose an extrinsic-intrinsic cost value function that incorporates intrinsic costs and adopts a bias correction strategy. Using this function, we formulate an optimization objective within the trust region, along with corresponding optimization methods. Theoretically, we provide convergence guarantees for the proposed cost value function and establish the worst-case constraint violation for the MICE update. Extensive experiments demonstrate that MICE significantly reduces constraint violations while preserving policy performance comparable to baselines."
draft: false
graphLabel: "MICE"
graphDescription: "Gao et al. (2025). Finds that underestimated costs cause safety violations, and corrects them with an intrinsic cost from a memory of unsafe states."
graphEdges:
  - target: safe-rl
    label: addresses
  - target: constrained-mdp
    label: addresses
  - target: trust-region
    label: uses
---
