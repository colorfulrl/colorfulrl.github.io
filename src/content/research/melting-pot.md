---
title: "Scalable Evaluation of Multi-Agent Reinforcement Learning with Melting Pot"
authors: ["Joel Z. Leibo", "Edgar Duéñez-Guzmán", "Alexander Sasha Vezhnevets", "John P. Agapiou", "Peter Sunehag", "Raphael Koster", "Jayd Matyas", "Charles Beattie", "Igor Mordatch", "Thore Graepel"]
year: 2021
venue: "ICML 2021"
arxiv: "https://arxiv.org/abs/2107.06857"
abstract: "Existing evaluation suites for multi-agent reinforcement learning (MARL) do not assess generalization to novel situations as their primary objective (unlike supervised-learning benchmarks). Our contribution, Melting Pot, is a MARL evaluation suite that fills this gap, and uses reinforcement learning to reduce the human labor required to create novel test scenarios. This works because one agent's behavior constitutes (part of) another agent's environment. To demonstrate scalability, we have created over 80 unique test scenarios covering a broad range of research topics such as social dilemmas, reciprocity, resource sharing, and task partitioning. We apply these test scenarios to standard MARL training algorithms, and demonstrate how Melting Pot reveals weaknesses not apparent from training performance alone."
draft: false
graphLabel: "Melting Pot"
graphDescription: "Leibo et al. (2021). A MARL evaluation suite that tests generalization to unfamiliar partners and opponents, with over 80 scenarios on social dilemmas, reciprocity and resource sharing. Exposes weaknesses that training performance hides."
graphEdges:
  - target: multi-agent-rl
    label: evaluates
  - target: social-dilemmas
    label: evaluates
  - target: generalization-rl
    label: evaluates
---
