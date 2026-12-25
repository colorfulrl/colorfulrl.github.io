---
title: "Sample-Efficient Reinforcement Learning by Breaking the Replay Ratio Barrier"
authors: ["Pierluca D'Oro", "Max Schwarzer", "Evgenii Nikishin", "Pierre-Luc Bacon", "Marc G. Bellemare", "Aaron Courville"]
year: 2023
venue: "ICLR 2023"
arxiv: "https://openreview.net/forum?id=OpC-9aBBVJe"
draft: false
graphLabel: "SR-SPR"
graphDescription: "D'Oro et al. (2023). Shows that periodic network resets let agents train at much higher replay ratios without collapsing, turning extra computation into sample efficiency. The step between the primacy-bias work and BBF."
graphEdges:
  - target: replay-ratio
    label: scales
  - target: plasticity
    label: combats via resets
  - target: primacy-bias
    label: builds on
  - target: spr
    label: extends
  - target: atari
    label: evaluated on
  - target: dm-control
    label: evaluated on
  - target: bbf
    label: precursor to
---
