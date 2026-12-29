---
title: "Q-Learning with Adjoint Matching"
authors: ["Qiyang Li", "Sergey Levine"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=vd4eNAdtO6"
abstract: "We propose Q-learning with Adjoint Matching (QAM), a novel TD-based reinforcement learning (RL) algorithm that tackles a long-standing challenge in continuous-action RL: efficient optimization of an expressive diffusion or flow-matching policy with respect to a parameterized Q-function. Effective optimization requires exploiting the first-order information of the critic, but it is challenging to do so for flow or diffusion policies because direct gradient-based optimization via backpropagation through their multi-step denoising process is numerically unstable. Existing methods work around this either by only using the value and discarding the gradient information, or by relying on approximations that sacrifice policy expressivity or bias the learned policy. QAM sidesteps both of these challenges by leveraging adjoint matching, a recently proposed technique in generative modeling, which transforms the critic's action gradient to form a step-wise objective function that is free from unstable backpropagation, while providing an unbiased, expressive policy at the optimum. Combined with temporal-difference backup for critic learning, QAM consistently outperforms prior approaches on hard, sparse reward tasks in both offline and offline-to-online RL."
draft: false
graphLabel: "QAM"
graphDescription: "Li & Levine (2026). Q-learning with Adjoint Matching turns the critic's action gradient into a step-wise objective for flow policies, avoiding unstable backpropagation through denoising while staying unbiased at the optimum. Strong offline and offline-to-online."
graphEdges:
  - target: generative-policy
    label: instance of
  - target: offline-to-online
    label: instance of
  - target: flow-matching
    label: uses
  - target: fql
    label: related to
---
