---
title: "Investigating Memory in RL with POPGym Arcade"
authors: ["Zekang Wang", "Zhe He", "Borong Zhang", "Edan Toledo", "Steven Morad"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=vBMdonzFEV"
abstract: "How should we analyze memory in deep RL? We introduce tools for analyzing policies under partial observability and revealing how agents use memory to make decisions. To utilize these tools, we present POPGym Arcade, a collection of Atari-inspired, hardware-accelerated environments sharing a single observation and action space. Each environment provides fully and partially observable variants, enabling counterfactual studies on observability. We find that controlled studies are necessary for fair comparisons and identify a pathology where value functions smear credit over irrelevant history. Using this pathology, we demonstrate how out-of-distribution scenarios can contaminate memory, perturbing the policy far into the future."
draft: false
graphLabel: "POPGym Arcade"
graphDescription: "Wang et al. (2026). Atari-like hardware-accelerated environments that come in fully and partially observable versions, plus tools to see how agents use memory. Reveals value functions that spread credit over irrelevant history."
graphEdges:
  - target: pomdp
    label: related to
  - target: atari
    label: related to
  - target: credit-assignment
    label: analyzes
---
