---
title: "Reevaluating Policy Gradient Methods for Imperfect-Information Games"
authors: ["Max Rudolph", "Nathan Lichtlé", "Sobhan Mohammadpour", "Alexandre M Bayen", "Zico Kolter", "Amy Zhang", "Gabriele Farina", "Eugene Vinitsky", "Samuel Sokota"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=vClBDezZUo"
abstract: "In the past decade, motivated by the putative failure of naive self-play deep reinforcement learning (DRL) in adversarial imperfect-information games, researchers have developed numerous DRL algorithms based on fictitious play (FP), double oracle (DO), and counterfactual regret minimization (CFR). In light of recent results of the magnetic mirror descent algorithm, we hypothesize that simpler generic policy gradient methods like PPO are competitive with or superior to these FP-, DO-, and CFR-based DRL approaches. To facilitate the resolution of this hypothesis, we implement and release the first broadly accessible exact exploitability computations for five large games. Using these games, we conduct the largest-ever exploitability comparison of DRL algorithms for imperfect-information games. Over 7000 training runs, we find that FP-, DO-, and CFR-based approaches fail to outperform generic policy gradient methods."
draft: false
graphLabel: "PG in Imperfect-Info Games"
graphDescription: "Rudolph et al. (2026). Over 7,000 training runs with exact exploitability in five large games: approaches based on fictitious play, double oracle and counterfactual regret fail to outperform generic policy gradient methods such as PPO."
graphEdges:
  - target: policy-gradient
    label: analyzes
  - target: ppo
    label: analyzes
  - target: rigorous-evaluation
    label: instance of
  - target: multi-agent-rl
    label: instance of
---
