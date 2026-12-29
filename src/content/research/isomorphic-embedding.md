---
title: "Hitting Time Isomorphism for Multi-Stage Planning with Foundation Policies"
authors: ["Magnus Victor Boock", "Abdullah Akgül", "Mustafa Mert Çelikok", "Melih Kandemir"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=U9JnXUgBes"
abstract: "We present a new operator-theoretic representation learning framework for offline reinforcement learning that recovers the directed temporal geometry of a controlled Markov process from hitting time observations. While prior art often produces symmetric distances or fails to satisfy the triangle inequality, our framework learns a Hilbert-space displacement geometry where expected hitting times are realized as linear functionals of latent displacements. We prove that this representation exists under latent linear closure and is uniquely identifiable up to a bounded linear isomorphism. For finite-dimensional implementations, we show that global hitting-time error is bounded by one-step transition error amplified by the environment's transient spectral radius. Furthermore, we provide finite-sample guarantees accounting for approximation, statistical complexity, and trajectory-label mismatch. Motivated by this theory, we introduce Isomorphic Embedding Learning (IEL), a goal-agnostic foundation-policy learning algorithm that combines hitting-time regression with a practical directional planning surrogate. This asymmetric and compositional structure enables robust graph-based multi-stage planning for long-horizon navigation. Our experiments demonstrate that IEL improves the state of the art of learning foundation policies from offline maze-navigation and manipulation data."
draft: false
graphLabel: "IEL"
graphDescription: "Boock et al. (2026). Learns a latent space where expected hitting times are linear functions of latent displacements, so distances stay directional and compose. The goal-agnostic foundation policy then supports graph-based multi-stage planning."
graphEdges:
  - target: hilp
    label: related to
  - target: qrl
    label: related to
  - target: goal-conditioned-rl
    label: instance of
---
