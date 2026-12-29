---
title: "Transitive RL: Value Learning via Divide and Conquer"
authors: ["Seohong Park", "Aditya Oberai", "Pranav Atreya", "Sergey Levine"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=XBTJnfbDkP"
abstract: "In this work, we present Transitive Reinforcement Learning (TRL), a new value learning algorithm based on a divide-and-conquer paradigm. TRL is designed for offline goal-conditioned reinforcement learning (GCRL) problems, where the aim is to find a policy that can reach any state from any other state in the smallest number of steps. TRL converts a triangle inequality structure present in GCRL into a practical divide-and-conquer value update rule. This has several advantages compared to alternative value learning paradigms. Compared to temporal difference (TD) methods, TRL suffers less from bias accumulation, as in principle it only requires O(log T) recursions (as opposed to O(T) in TD learning) to handle a length-T trajectory. Unlike Monte Carlo methods, TRL suffers less from high variance as it performs dynamic programming. Experimentally, we show that TRL achieves the best performance in highly challenging, long-horizon benchmark tasks compared to previous offline GCRL algorithms."
draft: false
graphLabel: "Transitive RL"
graphDescription: "Park et al. (2026). Learns goal-conditioned values by divide and conquer: the triangle inequality lets two half-length estimates combine into one, so a trajectory of length T needs about log T recursions instead of T."
graphEdges:
  - target: goal-conditioned-rl
    label: instance of
  - target: offline-rl
    label: instance of
  - target: qrl
    label: related to
  - target: bootstrapping
    label: related to
---
