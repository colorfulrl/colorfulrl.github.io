---
title: "Guided Flow Policy: Learning from High-Value Actions in Offline Reinforcement Learning"
authors: ["Franki Nguimatsia Tiofack", "Théotime Le Hellard", "Fabian Schramm", "Nicolas Perrin-Gilbert", "Justin Carpentier"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=EBjy1rmpv0"
abstract: "Offline reinforcement learning often relies on behavior regularization that enforces policies to remain close to the dataset distribution. However, such approaches fail to distinguish between high-value and low-value actions in their regularization components. We introduce Guided Flow Policy (GFP), which couples a multi-step flow-matching policy with a distilled one-step actor. The actor directs the flow policy through weighted behavior cloning to focus on cloning high-value actions from the dataset rather than indiscriminately imitating all state-action pairs. In turn, the flow policy constrains the actor to remain aligned with the dataset's best transitions while maximizing the critic. This mutual guidance enables GFP to achieve state-of-the-art performance across 144 state and pixel-based tasks from the OGBench, Minari, and D4RL benchmarks, with substantial gains on suboptimal datasets and challenging tasks."
draft: false
graphLabel: "GFP"
graphDescription: "Nguimatsia Tiofack et al. (2026). A flow policy and a one-step actor guide each other: the actor makes the flow policy clone only high-value actions, and the flow policy keeps the actor close to the best transitions. Tested on 144 tasks."
graphEdges:
  - target: fql
    label: extends
  - target: offline-rl
    label: instance of
  - target: ogbench
    label: evaluated on
  - target: d4rl
    label: evaluated on
---
