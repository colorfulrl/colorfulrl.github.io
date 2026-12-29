---
title: "Self-Predictive Representations for Combinatorial Generalization in Behavioral Cloning"
authors: ["Daniel Lawson", "Adriana Hugessen", "Charlotte Cloutier", "Glen Berseth", "Khimya Khetarpal"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=FkeURAdA0h"
abstract: "While goal-conditioned behavior cloning (GCBC) methods can perform well on in-distribution training tasks, they do not necessarily generalize zero-shot to tasks that require conditioning on novel state-goal pairs, i.e. combinatorial generalization. In part, this limitation can be attributed to a lack of temporal consistency in the state representation learned by BC; if temporally correlated states are properly encoded to similar latent representations, then the out-of-distribution gap for novel state-goal pairs would be reduced. We formalize this notion by demonstrating how encouraging long-range temporal consistency via successor representations (SR) can facilitate generalization. We then propose a simple yet effective representation learning objective, BYOL-γ for GCBC, which theoretically approximates the successor representation in the finite MDP case through self-predictive representations, and achieves competitive empirical performance across a suite of challenging tasks requiring combinatorial generalization."
draft: false
graphLabel: "BYOL-γ"
graphDescription: "Lawson et al. (2026). Improves combinatorial generalization in goal-conditioned behavior cloning with a self-predictive objective that approximates the successor representation, so states linked in time get similar features."
graphEdges:
  - target: behavior-cloning
    label: improves
  - target: successor-features
    label: related to
  - target: byol-explore
    label: related to
---
