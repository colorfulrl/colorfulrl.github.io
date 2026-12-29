---
title: "Dynamics-Aligned Latent Imagination in Contextual World Models for Zero-Shot Generalization"
authors: ["Frank Röder", "Jan Benad", "Manfred Eppe", "Pradeep Banerjee"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=41bIzD5sit"
abstract: "Real-world reinforcement learning demands adaptation to unseen environmental conditions without costly retraining. Contextual Markov Decision Processes (cMDP) model this challenge, but existing methods often require explicit context variables (e.g., friction, gravity), limiting their use when contexts are latent or hard to measure. We introduce Dynamics-Aligned Latent Imagination (DALI), a framework integrated within the Dreamer architecture that infers latent context representations from agent-environment interactions. By training a self-supervised encoder to predict forward dynamics, DALI generates actionable representations conditioning the world model and policy, bridging perception and control. We theoretically prove this encoder is essential for efficient context inference and robust generalization. DALI’s latent space enables counterfactual consistency: Perturbing a gravity-encoding dimension alters imagined rollouts in physically plausible ways. On challenging cMDP benchmarks, DALI achieves significant gains over context-unaware baselines, often surpassing context-aware baselines in extrapolation tasks, enabling zero-shot generalization to unseen contextual variations."
draft: false
graphLabel: "DALI"
graphDescription: "Röder et al. (2025). Adds a self-supervised context encoder to Dreamer so that the world model infers hidden dynamics and generalizes zero-shot."
graphEdges:
  - target: dreamerv3
    label: extends
  - target: contextual-mdp
    label: addresses
  - target: generalization-rl
    label: addresses
  - target: latent-dynamics
    label: uses
---
