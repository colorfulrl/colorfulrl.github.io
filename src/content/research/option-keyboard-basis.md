---
title: "Constructing an Optimal Behavior Basis for the Option Keyboard"
authors: ["Lucas N. Alegre", "Ana Bazzan", "Andre Barreto", "Bruno Silva"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=D4gOopmVT2"
abstract: "Multi-task reinforcement learning aims to quickly identify solutions for new tasks with minimal or no additional interaction with the environment. Generalized Policy Improvement (GPI) addresses this by combining a set of base policies to produce a new one that is at least as good—though not necessarily optimal—as any individual base policy. Optimality can be ensured, particularly in the linear-reward case, via techniques that compute a Convex Coverage Set (CCS). However, these are computationally expensive and do not scale to complex domains. The Option Keyboard (OK) improves upon GPI by producing policies that are at least as good—and often better. It achieves this through a learned meta-policy that dynamically combines base policies. However, its performance critically depends on the choice of base policies. This raises a key question: is there an optimal set of base policies—an optimal behavior basis—that enables zero-shot identification of optimal solutions for any linear tasks? We solve this open problem by introducing a novel method that efficiently constructs such an optimal behavior basis. We show that it significantly reduces the number of base policies needed to ensure optimality in new tasks. We also prove that it is strictly more expressive than a CCS, enabling particular classes of non-linear tasks to be solved optimally. We empirically evaluate our technique in challenging domains and show that it outperforms state-of-the-art approaches, increasingly so as task complexity increases."
draft: false
graphLabel: "Optimal Behavior Basis"
graphDescription: "Alegre et al. (2025). Builds a small set of base policies that lets the option keyboard solve any linear task optimally, zero-shot."
graphEdges:
  - target: successor-features
    label: extends
  - target: options-framework
    label: related to
  - target: zero-shot-rl
    label: related to
---
