---
title: "SVL: Goal-Conditioned Reinforcement Learning as Survival Learning"
authors: ["Franki Nguimatsia-Tiofack", "Fabian Schramm", "Théotime Le Hellard", "Justin Carpentier"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=qIOcJSCGn2"
abstract: "Standard approaches to goal-conditioned reinforcement learning (GCRL) that rely on temporal-difference learning can be unstable and sample-inefficient due to bootstrapping. While recent work has explored contrastive and supervised formulations to improve stability, we present a probabilistic alternative, called survival value learning (SVL), that reframes GCRL as a survival learning problem by modeling the distribution of time-to-goal from each state. This structured distributional Monte Carlo perspective yields a closed-form identity that expresses the goal-conditioned value function as a discounted sum of survival probabilities, enabling value estimation via a hazard model trained via maximum likelihood on both event and right-censored trajectories. We introduce three practical value estimators, including finite-horizon truncation and two binned infinite-horizon approximations to capture long-horizon objectives. Experiments on offline GCRL benchmarks show that SVL combined with hierarchical actors matches or surpasses strong hierarchical TD and Monte Carlo baselines, excelling on complex, long-horizon tasks."
draft: false
graphLabel: "SVL"
graphDescription: "Nguimatsia-Tiofack et al. (2026). Treats goal-reaching as survival analysis: model the distribution of time-to-goal with a hazard model, including trajectories that never reach the goal, and compute the goal-conditioned value from survival probabilities."
graphEdges:
  - target: goal-conditioned-rl
    label: instance of
  - target: offline-rl
    label: instance of
  - target: distributional-rl
    label: related to
---
