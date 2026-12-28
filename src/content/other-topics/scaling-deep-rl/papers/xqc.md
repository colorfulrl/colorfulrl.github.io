---
title: "XQC: Well-conditioned Optimization Accelerates Deep Reinforcement Learning"
authors: ["Daniel Palenicek", "Florian Vogt", "Joe Watson", "Ingmar Posner", "Jan Peters"]
year: 2025
venue: "ICLR 2025"
arxiv: "https://arxiv.org/abs/2509.25174"
abstract: "Sample efficiency is a central property of effective deep reinforcement learning algorithms. Recent work has improved this through added complexity, such as larger models, exotic network architectures, and more complex algorithms, which are typically motivated purely by empirical performance. We take a more principled approach by focusing on the optimization landscape of the critic network. Using the eigenspectrum and condition number of the critic's Hessian, we systematically investigate the impact of common architectural design decisions on training dynamics. Our analysis reveals that a novel combination of batch normalization (BN), weight normalization (WN), and a distributional cross-entropy (CE) loss produces condition numbers orders of magnitude smaller than baselines. This combination also naturally bounds gradient norms, a property critical for maintaining a stable effective learning rate under non-stationary targets and bootstrapping. Based on these insights, we introduce XQC: a well-motivated, sample-efficient deep actor-critic algorithm built upon soft actor-critic that embodies these optimization-aware principles. We achieve state-of-the art sample efficiency across 55 proprioception and 15 vision-based continuous control tasks, all while using significantly fewer parameters than competing methods. Our code is available at danielpalenicek.github.io/projects/xqc."
graphLabel: "XQC"
graphDescription: "Palenicek et al. (2025). A critic designed for well-conditioned optimisation: batch norm, weight norm and a distributional loss."
draft: false
---
