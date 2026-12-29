---
title: "Bench-MFG: A Benchmark Suite for Learning in Stationary Mean Field Games"
authors: ["Lorenzo Magnino", "Jiacheng Shen", "Matthieu Geist", "Olivier Pietquin", "Mathieu Lauriere"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2602.12517"
abstract: "The rise of Mean Field Games (MFGs) has fostered a growing family of algorithms designed to solve large-scale multi-agent systems. However, the field currently lacks a standardized evaluation protocol, forcing researchers to rely on bespoke, isolated, and often simplistic environments. This fragmentation makes it difficult to assess the robustness, generalization, and failure modes of emerging methods. To address this gap, we propose a comprehensive benchmark suite for MFGs, focusing on the discrete-time, discrete-space, stationary settings. We introduce a taxonomy of problem classes, ranging from no-interaction and monotone games to potential and dynamics-coupled games, and provide prototypical environments for each. Furthermore, we present MF-Garnets, a method for generating random MFG instances to facilitate rigorous statistical testing. We benchmark a variety of learning algorithms across these environments, including a novel population-based approach (MF-PSO). Based on our knowledge, this is the first benchmark for MFGs."
draft: false
graphLabel: "Bench-MFG"
graphDescription: "Magnino et al. (2026). A benchmark suite for learning in stationary mean field games: a taxonomy from monotone to dynamics-coupled games, prototype environments for each class, and MF-Garnets to generate random instances for proper statistical tests."
graphEdges:
  - target: mean-field-marl
    label: related to
  - target: multi-agent-rl
    label: instance of
  - target: rigorous-evaluation
    label: instance of
---
