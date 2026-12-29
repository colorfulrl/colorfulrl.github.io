---
title: "Behavioral Foundation Models for Quality Diversity"
authors: ["Nazim Bendib", "Nicolas Perrin-Gilbert", "Olivier Sigaud"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2609.35615"
abstract: "Behavioral Foundation Models (BFMs) are an emerging paradigm in reinforcement learning, playing a role analogous to large language models in natural language processing: they have shown remarkable versatility, enabling zero-shot performance, fast imitation, and online adaptation, all by exploiting the structure of a latent space. In this work, we investigate whether the latent behavioral space induced by BFMs can serve as an effective search space to discover large repertoires of behaviorally diverse and high-performing policies through Quality-Diversity (QD) methods. While QD methods generally search directly in high-dimensional policy parameter space, in this paper, we present BFM-QD, a framework that performs QD search in the compact latent space of a BFM. We further show that the BFM-QD framework provides a closed-form, gradient-free policy improvement operator that approximates a policy gradient update, but requires no critic training and no backpropagation. Across continuous-control benchmarks spanning dense locomotion, sparse navigation, and contact-rich manipulation, BFM-QD consistently outperforms parameter-space baselines, with particularly stark gains in sparse and deceptive settings, where all existing QD methods collapse to near-zero performance. These results show the effectiveness of the BFM-QD framework, benefiting from the synergy between dimensionality reduction of the search space and offline pretraining from diverse behavioral data. This positions BFMs as a general-purpose backbone for QD optimization, extending their utility beyond zero-shot task solving to the discovery of diverse behavioral repertoires."
draft: false
graphLabel: "BFM-QD"
graphDescription: "Bendib et al. (2026). Runs Quality-Diversity search in the compact latent space of a behavioral foundation model instead of policy-parameter space, with a closed-form, gradient-free improvement operator. Gains are largest in sparse and deceptive tasks."
graphEdges:
  - target: zero-shot-rl
    label: based on
  - target: novelty-search
    label: related to
  - target: skill-discovery
    label: related to
  - target: sparse-reward
    label: addresses
---
