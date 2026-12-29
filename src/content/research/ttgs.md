---
title: "Test-Time Graph Search for Goal-Conditioned Reinforcement Learning"
authors: ["Evgenii Opryshko", "Junwei Quan", "Claas Voelcker", "Yilun Du", "Igor Gilitschenski"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=mxXm8jqgds"
abstract: "Offline goal-conditioned reinforcement learning (GCRL) often struggles with long-horizon tasks, where errors in value estimation accumulate and produce unreliable policies. It is typically assumed that effective long-term planning is infeasible without specialized training. In contrast, our work demonstrates that existing GCRL policies can complete long-horizon tasks when combined with a lightweight, training-free planning wrapper. We find that standard goal-conditioned value functions encode locally consistent geometric structure sufficient for planning. Our approach, Test-Time Graph Search (TTGS), constructs a graph over the offline dataset and employs an adaptive subgoal selection strategy. To address unreliable value estimates during shortest-path search, we propose a novel mechanism that softly penalizes long-distance transitions. Our method incurs negligible computational overhead and requires no additional supervision or parameter updates. On the OGBench benchmark, TTGS significantly boosts success rates across multiple base learners and tasks, with primary gains on challenging long-horizon locomotion tasks where some success rates are improved from near-zero to over 90%, often matching or outperforming methods that require complex auxiliary training. Code and videos can be found at https://ktolnos.github.io/ttgs."
draft: false
graphLabel: "TTGS"
graphDescription: "Opryshko et al. (2026). Test-Time Graph Search adds planning to an existing goal-conditioned policy with no training: build a graph over the offline dataset from the value function, then follow shortest-path subgoals. Large gains on long-horizon OGBench locomotion."
graphEdges:
  - target: goal-conditioned-rl
    label: improves
  - target: hiql
    label: related to
  - target: ogbench
    label: evaluated on
---
