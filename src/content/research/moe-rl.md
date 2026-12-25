---
title: "Mixtures of Experts Unlock Parameter Scaling for Deep RL"
authors: ["Johan Obando-Ceron", "Ghada Sokar", "Timon Willi", "Clare Lyle", "Jesse Farebrother", "Jakob Foerster", "Gintare Karolina Dziugaite", "Doina Precup", "Pablo Samuel Castro"]
year: 2024
venue: "ICML 2024"
arxiv: "https://arxiv.org/abs/2402.08609"
abstract: "The recent rapid progress in (self) supervised learning models is in large part predicted by empirical scaling laws: a model's performance scales proportionally to its size. Analogous scaling laws remain elusive for reinforcement learning domains, however, where increasing the parameter count of a model often hurts its final performance. In this paper, we demonstrate that incorporating Mixture-of-Expert (MoE) modules, and in particular Soft MoEs (Puigcerver et al., 2023), into value-based networks results in more parameter-scalable models, evidenced by substantial performance increases across a variety of training regimes and model sizes. This work thus provides strong empirical evidence towards developing scaling laws for reinforcement learning."
draft: false
graphLabel: "MoE for Deep RL"
graphDescription: "Obando-Ceron et al. (2024). Adding Mixture-of-Experts modules, Soft MoE in particular, lets value-based networks benefit from more parameters, where naive scaling often hurts performance."
graphEdges:
  - target: scaling-rl
    label: enables
  - target: value-based
    label: based on
  - target: rainbow
    label: extends
  - target: atari
    label: evaluated on
---
