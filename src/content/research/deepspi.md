---
title: "Deep SPI: Safe Policy Improvement via World Models"
authors: ["Florent Delgrange", "Raphael Avalos", "Willem Röpke"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=24C3bSaH3F"
abstract: "Safe policy improvement (SPI) offers theoretical control over policy updates, yet existing guarantees largely concern offline, tabular reinforcement learning (RL). We study SPI in general online settings, when combined with world model and representation learning. We develop a theoretical framework showing that restricting policy updates to a well-defined neighborhood of the current policy ensures monotonic improvement and convergence. This analysis links transition and reward prediction losses to representation quality, yielding online, \"deep\" analogues of classical SPI theorems from the offline RL literature. Building on these results, we introduce DeepSPI, a principled on-policy algorithm that couples local transition and reward losses with regularised policy updates. On the ALE-57 benchmark, DeepSPI matches or exceeds strong baselines, including PPO and DeepMDPs, while retaining theoretical guarantees."
draft: false
graphLabel: "DeepSPI"
graphDescription: "Delgrange et al. (2026). Extends safe policy improvement to online deep RL with a world model: keeping updates in a neighborhood of the current policy guarantees monotonic improvement, and model losses control representation quality."
graphEdges:
  - target: deepmdp
    label: based on
  - target: ppo
    label: extends
  - target: model-based-rl
    label: instance of
  - target: atari
    label: evaluated on
---
