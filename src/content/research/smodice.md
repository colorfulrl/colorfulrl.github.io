---
title: "Versatile Offline Imitation from Observations and Examples via Regularized State-Occupancy Matching"
authors: ["Yecheng Jason Ma", "Andrew Shen", "Dinesh Jayaraman", "Osbert Bastani"]
year: 2022
venue: "ICML 2022"
arxiv: "https://arxiv.org/abs/2202.02433"
abstract: "We propose State Matching Offline DIstribution Correction Estimation (SMODICE), a novel and versatile regression-based offline imitation learning (IL) algorithm derived via state-occupancy matching. We show that the SMODICE objective admits a simple optimization procedure through an application of Fenchel duality and an analytic solution in tabular MDPs. Without requiring access to expert actions, SMODICE can be effectively applied to three offline IL settings: (i) imitation from observations (IfO), (ii) IfO with dynamics or morphologically mismatched expert, and (iii) example-based reinforcement learning, which we show can be formulated as a state-occupancy matching problem. We extensively evaluate SMODICE on both gridworld environments as well as on high-dimensional offline benchmarks. Our results demonstrate that SMODICE is effective for all three problem settings and significantly outperforms prior state-of-art."
draft: false
graphLabel: "SMODICE"
graphDescription: "Ma et al. (2022). Offline imitation by matching state occupancies. Works from observation-only demonstrations, mismatched experts and mere success examples, all with one regression-based algorithm."
graphEdges:
  - target: dice
    label: based on
  - target: imitation-learning
    label: based on
  - target: offline-rl
    label: based on
---
