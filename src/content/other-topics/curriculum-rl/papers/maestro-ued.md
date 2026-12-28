---
title: "MAESTRO: Open-Ended Environment Design for Multi-Agent Reinforcement Learning"
authors: ["Mikayel Samvelyan", "Akbir Khan", "Michael Dennis", "Minqi Jiang", "Jack Parker-Holder", "Jakob Foerster", "Roberta Raileanu", "Tim Rocktäschel"]
year: 2023
venue: "ICLR 2023"
arxiv: "https://arxiv.org/abs/2303.03376"
abstract: "Open-ended learning methods that automatically generate a curriculum of increasingly challenging tasks serve as a promising avenue toward generally capable reinforcement learning agents. Existing methods adapt curricula independently over either environment parameters (in single-agent settings) or co-player policies (in multi-agent settings). However, the strengths and weaknesses of co-players can manifest themselves differently depending on environmental features. It is thus crucial to consider the dependency between the environment and co-player when shaping a curriculum in multi-agent domains. In this work, we use this insight and extend Unsupervised Environment Design (UED) to multi-agent environments. We then introduce Multi-Agent Environment Design Strategist for Open-Ended Learning (MAESTRO), the first multi-agent UED approach for two-player zero-sum settings. MAESTRO efficiently produces adversarial, joint curricula over both environments and co-players and attains minimax-regret guarantees at Nash equilibrium. Our experiments show that MAESTRO outperforms a number of strong baselines on competitive two-player games, spanning discrete and continuous control settings."
graphLabel: "MAESTRO"
graphDescription: "Samvelyan et al. (2023). Extends environment design to multi-agent games with a joint curriculum over environments and co-players."
draft: false
---
