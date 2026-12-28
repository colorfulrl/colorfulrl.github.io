---
title: "Safe Policy Improvement From Abstracted Observations: Reliable Offline Reinforcement Learning at Scale"
authors: ["Kasper Engelen", "Marnix Suilen", "Thiago D. Simão", "Nils Jansen", "Frans A. Oliehoek", "Guillermo A. Pérez"]
year: 2026
venue: "arXiv 2026"
arxiv: "https://arxiv.org/abs/2612.34767"
abstract: "Safe policy improvement (SPI) is an offline reinforcement learning problem that seeks a new policy that is guaranteed to outperform the existing one. Specifically, given a fixed dataset collected by a so-called behavior policy, SPI methods reliably compute a new policy that outperforms the behavior policy with high probability. We consider the new setting of SPI methods for datasets consisting of abstracted observations, and present the first SPI method for abstracted datasets. Given a known abstraction, we derive probabilistic correctness guarantees as a function of the performance loss bounds of the abstraction, based on the SPI with baseline bootstrapping (SPIBB) algorithm. As the empirical evaluation demonstrates, abstraction makes SPI more sample-efficient and scalable, highlighting its application to problems that were previously too large for SPI methods with formal guarantees."
graphLabel: "SPI from Abstractions"
graphDescription: "Engelen et al. (2026). Safe policy improvement with probabilistic guarantees when the dataset only contains abstracted observations."
draft: false
---
