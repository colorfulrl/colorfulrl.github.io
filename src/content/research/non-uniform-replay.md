---
title: "When Does Non-Uniform Replay Matter in Reinforcement Learning?"
authors: ["Michal Korniak", "Mikołaj Czarnecki", "Yarden As", "Piotr Miłoś", "Pieter Abbeel", "Michal Nauman"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=MQaqQTPeHp"
abstract: "Modern off-policy reinforcement learning algorithms often rely on simple uniform replay sampling and it remains unclear when and why non-uniform replay improves over this strong baseline. Across diverse RL settings, we show that the effectiveness of non-uniform replay is governed by three factors: replay volume, the number of replayed transitions per environment step; expected recency, how recent sampled transitions are; and the entropy of the replay sampling distribution. Our main contribution is clarifying when non-uniform replay is beneficial and providing practical guidance for replay design in modern off-policy RL. Namely, we find that non-uniform replay is most beneficial when replay volume is low, and that high-entropy sampling is important even at comparable expected recency. Motivated by these findings, we adopt a simple Truncated Geometric replay that biases sampling toward recent experience while preserving high entropy and incurring negligible computational overhead. Across large-scale parallel simulation, single-task, and multi-task settings, including four modern and classic algorithms evaluated on six RL benchmark suites, this replay sampling strategy improves sample efficiency in low-volume regimes while remaining competitive when replay volume is high."
draft: false
graphLabel: "When Replay Matters"
graphDescription: "Korniak et al. (2026). Shows that non-uniform replay helps mostly when few transitions are replayed per environment step, and that keeping the sampling distribution high-entropy matters. A simple truncated geometric sampler puts this into practice."
graphEdges:
  - target: experience-replay
    label: analyzes
  - target: prioritized-replay
    label: related to
  - target: replay-ratio
    label: related to
---
