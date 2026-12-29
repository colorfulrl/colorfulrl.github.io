---
title: "Partially Observable Reinforcement Learning with Memory Traces"
authors: ["Onno Eberhard", "Michael Muehlebach", "Claire Vernade"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=c4zVRwxjDD"
abstract: "Partially observable environments present a considerable computational challenge in reinforcement learning due to the need to consider long histories. Learning with a finite window of observations quickly becomes intractable as the window length grows. In this work, we introduce memory traces. Inspired by eligibility traces, these are compact representations of the history of observations in the form of exponential moving averages. We prove sample complexity bounds for the problem of offline on-policy evaluation that quantify the return errors achieved with memory traces for the class of Lipschitz continuous value estimates. We establish a close connection to the window approach, and demonstrate that, in certain environments, learning with memory traces is significantly more sample efficient. Finally, we underline the effectiveness of memory traces empirically in online reinforcement learning experiments for both value prediction and control."
draft: false
graphLabel: "Memory Traces"
graphDescription: "Eberhard et al. (2025). Summarizes observation history with exponential moving averages, an idea from eligibility traces, and bounds the cost of doing so."
graphEdges:
  - target: pomdp
    label: addresses
  - target: temporal-difference
    label: related to
  - target: adaptive-eligibility-traces
    label: related to
---
