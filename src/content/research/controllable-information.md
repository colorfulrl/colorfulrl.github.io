---
title: "Emergence of Physical Intelligence via Controllable Information Production"
authors: ["Tristan Shah", "Stas Tiomkin"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=S15gujrcKN"
abstract: "Intrinsic Motivation (IM) aims to train agents without external rewards, enabling useful behavior to emerge from the agent's interaction with its environment alone. However, the dominant IM approaches rely on information-theoretic quantities with designer-chosen variables, introducing bias and lacking a principled connection to dynamics or optimal control (OC). We introduce Controllable Information Production (CIP), a novel IM method explicitly grounded in dynamical systems and OC. CIP measures the rate at which an agent produces information, capturing controllable complexity without external knowledge or bias. CIP unifies IM and OC into a single framework, formalizing physical intelligence as the control of information production. It further reveals connections between the structure of the value function and Kolmogorov-Sinai entropy. CIP consistently outperforms prior IM methods on standard benchmarks in robot learning and solves tasks they fail on, including humanoid self-righting. These results support an organizing principle: that physical intelligence emerges from driving systems toward the edge of controllable chaos."
draft: false
graphLabel: "CIP"
graphDescription: "Shah & Tiomkin (2026). Controllable Information Production is an intrinsic motivation grounded in dynamical systems and optimal control: reward the rate at which the agent itself produces information. Solves tasks that earlier intrinsic methods fail on, such as humanoid self-righting."
graphEdges:
  - target: intrinsic-motivation
    label: instance of
  - target: empowerment-representation-learning
    label: related to
  - target: unsupervised-rl
    label: related to
---
