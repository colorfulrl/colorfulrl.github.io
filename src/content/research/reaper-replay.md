---
title: "Reliability-Adjusted Prioritized Experience Replay"
authors: ["Leonard S. Pleiss", "Tobias Sutter", "Maximilian Schiffer"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=hmQk2Iwdh0"
abstract: "Experience replay enables data-efficient learning from past experiences in online reinforcement learning agents. Traditionally, experiences were sampled uniformly from a replay buffer, regardless of differences in experience-specific learning potential. In an effort to sample more efficiently, researchers introduced Prioritized Experience Replay (PER). In this paper, we propose an extension to PER by introducing a novel measure of temporal difference error reliability. We theoretically show that the resulting transition selection algorithm, Reliability-adjusted Prioritized Experience Replay (ReaPER), enables more efficient learning than PER. We further present empirical results showing that ReaPER outperforms both uniform experience replay and PER across a diverse set of traditional environments including several classic control environments and the Atari-10 benchmark, which approximates the median score across the Atari-57 benchmark within one percent of variance."
draft: false
graphLabel: "ReaPER"
graphDescription: "Pleiss et al. (2026). Prioritized replay trusts TD errors that may themselves be wrong. ReaPER also weighs how reliable each error is, which gives more efficient learning than PER in theory, on classic control and on Atari-10."
graphEdges:
  - target: prioritized-replay
    label: extends
  - target: atari
    label: evaluated on
---
