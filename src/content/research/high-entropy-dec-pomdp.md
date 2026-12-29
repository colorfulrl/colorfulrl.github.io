---
title: "High Entropy Regularization Leads to Symmetry Equivariant Policies in Dec-POMDPs"
authors: ["Johannes Forkel", "Constantin Ruhdorfer", "Michael Beukman", "Andreas Bulling", "Jakob Foerster"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=DU3r4vMx02"
abstract: "We prove that in any Dec-POMDP, sufficiently high entropy regularization ensures that the policy gradient flow with tabular softmax parametrization always converges, for any initialization, to the same joint policy, and that this joint policy is equivariant w.r.t. all symmetries of the Dec-POMDP. In particular, policies coming from different initializations will be fully compatible, in that their cross-play returns are equal to their self-play returns. Through extensive evaluation of independent PPO, arguably the standard baseline deep multi-agent policy gradient algorithm, in the Hanabi, Overcooked and Yokai environments, we find that the entropy coefficient has a massive influence on the cross-play returns between independently trained policies, and that the decrease in self-play returns coming from increased entropy regularization can often be counteracted by greedifying the learned policies after training. In Hanabi in particular we achieve a new SOTA in inter-seed cross-play this way. While we give examples of Dec-POMDPs in which one cannot learn the optimal symmetry equivariant policy this way, both our theoretical and empirical results suggest that one should consider far higher entropy coefficients during hyperparameter sweeps in Dec-POMDPs than is typically done."
draft: false
graphLabel: "High-Entropy Coordination"
graphDescription: "Forkel et al. (2026). Shows that high entropy regularization can push independently trained agents toward symmetry-equivariant, mutually compatible policies in Dec-POMDPs. With independent PPO it reaches state-of-the-art inter-seed cross-play in Hanabi."
graphEdges:
  - target: ippo
    label: analyzes
  - target: multi-agent-rl
    label: instance of
  - target: maximum-entropy-rl
    label: uses
---
