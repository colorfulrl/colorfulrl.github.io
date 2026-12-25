---
title: "Can a MISL Fly? Analysis and Ingredients for Mutual Information Skill Learning"
authors: ["Chongyi Zheng", "Jens Tuyls", "Joanne Peng", "Benjamin Eysenbach"]
year: 2024
venue: "ICLR 2025"
arxiv: "https://arxiv.org/abs/2412.08021"
abstract: "Self-supervised learning has the potential of lifting several of the key challenges in reinforcement learning today, such as exploration, representation learning, and reward design. Recent work (METRA) has effectively argued that moving away from mutual information and instead optimizing a certain Wasserstein distance is important for good performance. In this paper, we argue that the benefits seen in that paper can largely be explained within the existing framework of mutual information skill learning (MISL). Our analysis suggests a new MISL method (contrastive successor features) that retains the excellent performance of METRA with fewer moving parts, and highlights connections between skill learning, contrastive representation learning, and successor features. Finally, through careful ablation studies, we provide further insight into some of the key ingredients for both our method and METRA."
draft: false
graphLabel: "CSF"
graphDescription: "Zheng et al. (2025). Argues that METRA's gains can largely be explained within mutual-information skill learning. The analysis yields contrastive successor features, which keep METRA's performance with fewer moving parts."
graphEdges:
  - target: metra
    label: analyzes
  - target: skill-discovery
    label: based on
  - target: successor-features
    label: uses
  - target: contrastive-rl
    label: uses
---
