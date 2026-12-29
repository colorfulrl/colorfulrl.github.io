---
title: "When Actions Matter: Causal Affordances for Long-Horizon Credit Assignment in World Models"
authors: ["Pradeep Kumar Banerjee", "Frank Röder", "Nihat Ay"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=71oPZLHKsN"
abstract: "Long-horizon tasks require identifying which past decisions actually mattered for distant outcomes. In deep achievement chains, a single early decision can determine success hundreds of steps later, far beyond the reach of short-horizon imagination. We introduce WHAM, a world model agent for causal credit assignment in long-horizon tasks. WHAM ascends Pearl's causal hierarchy within a learned world model to identify decision-critical bottleneck states, prioritizes replay and imagination around them, and propagates value through sparse bottleneck chains using replay-derived returns. A hierarchical bottleneck critic bridges credit across hundreds of timesteps with provably controlled error. On Crafter, WHAM achieves 68.9% (+9.6 points over a state-of-the-art baseline), with gains concentrated on the deepest links of the achievement chain: diamond collection rises 41× to 12.2% with the central estimate exceeding the reported human expert rate (12.0%). Long-horizon credit flows where actions shape distant outcomes."
draft: false
graphLabel: "WHAM"
graphDescription: "Banerjee et al. (2026). A world-model agent for causal credit assignment: it finds bottleneck states inside the learned model, focuses replay and imagination on them, and passes value along sparse bottleneck chains. Reaches 68.9% on Crafter, with diamond collection up 41 times."
graphEdges:
  - target: credit-assignment
    label: addresses
  - target: causal-rl
    label: uses
  - target: world-models-concept
    label: uses
  - target: crafter
    label: evaluated on
---
