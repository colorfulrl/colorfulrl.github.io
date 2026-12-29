---
title: "Horizon Imagination: Efficient On-Policy Rollout in Diffusion World Models"
authors: ["Lior Cohen", "Ofir Nabati", "Kaixin Wang", "Navdeep Kumar", "Shie Mannor"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=Obefq4k8iG"
abstract: "We study diffusion-based world models for reinforcement learning, which offer high generative fidelity but face critical efficiency challenges in control. Current methods either require heavyweight models at inference or rely on highly sequential imagination, both of which impose prohibitive computational costs. We propose Horizon Imagination (HI), an on-policy imagination process for discrete stochastic policies that denoises multiple future observations in parallel. HI incorporates a stabilization mechanism and a novel sampling schedule that decouples the denoising budget from the effective horizon over which denoising is applied while also supporting sub-frame budgets. Experiments on Atari 100K and Craftium show that our approach maintains control performance with a sub-frame budget of half the denoising steps and achieves superior generation quality under varied schedules. Code is available at https://github.com/leor-c/horizon-imagination."
draft: false
graphLabel: "Horizon Imagination"
graphDescription: "Cohen et al. (2026). Speeds up policy learning inside diffusion world models by denoising several future frames in parallel. Control performance holds with half the denoising steps on Atari 100K and Craftium."
graphEdges:
  - target: diamond
    label: improves
  - target: diffusion-model
    label: uses
  - target: atari
    label: evaluated on
---
