---
title: "A Clean Slate for Offline Reinforcement Learning"
authors: ["Matthew T Jackson", "Uljad Berdica", "Jarek Liesen", "Shimon Whiteson", "Jakob Foerster"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://arxiv.org/abs/2504.11453"
abstract: "Progress in offline reinforcement learning (RL) has been impeded by ambiguous problem definitions and entangled algorithmic designs, resulting in inconsistent implementations, insufficient ablations, and unfair evaluations. Although offline RL explicitly avoids environment interaction, prior methods frequently employ extensive, undocumented online evaluation for hyperparameter tuning, complicating method comparisons. Moreover, existing reference implementations differ significantly in boilerplate code, obscuring their core algorithmic contributions. We address these challenges by first introducing a rigorous taxonomy and a transparent evaluation protocol that explicitly quantifies online tuning budgets. To resolve opaque algorithmic design, we provide clean, minimalistic, single-file implementations of various model-free and model-based offline RL methods, significantly enhancing clarity and achieving substantial speed-ups. Leveraging these streamlined implementations, we propose Unifloral, a unified algorithm that encapsulates diverse prior approaches and enables development within a single, comprehensive hyperparameter space. Using Unifloral with our rigorous evaluation protocol, we develop two novel algorithms - TD3-AWR (model-free) and MoBRAC (model-based) - which substantially outperform established baselines. Our implementation is publicly available at https://github.com/EmptyJackson/unifloral."
draft: false
graphLabel: "Unifloral"
graphDescription: "Jackson et al. (2025). Gives offline RL a transparent evaluation protocol and clean single-file implementations, then unifies prior methods in one hyperparameter space."
graphEdges:
  - target: rigorous-evaluation
    label: addresses
  - target: offline-rl
    label: analyzes
  - target: d4rl
    label: evaluated on
---
