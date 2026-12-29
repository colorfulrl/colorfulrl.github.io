---
title: "How Ensembles of Distilled Policies Improve Generalisation in Reinforcement Learning"
authors: ["Max Weltevrede", "Moritz Zanger", "Matthijs Spaan", "Wendelin Boehmer"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=9wQNsSiLV0"
abstract: "In the zero-shot policy transfer setting in reinforcement learning, the goal is to train an agent on a fixed set of training environments so that it can generalise to similar, but unseen, testing environments. Previous work has shown that policy distillation after training can sometimes produce a policy that outperforms the original in the testing environments. However, it is not yet entirely clear why that is, or what data should be used to distil the policy. In this paper, we prove, under certain assumptions, a generalisation bound for policy distillation after training. The theory provides two practical insights: for improved generalisation, you should 1) train an ensemble of distilled policies, and 2) distil it on as much data from the training environments as possible. We empirically verify that these insights hold in more general settings, when the assumptions required for the theory no longer hold. Finally, we demonstrate that an ensemble of policies distilled on a diverse dataset can generalise significantly better than the original agent."
draft: false
graphLabel: "Distilled Policy Ensembles"
graphDescription: "Weltevrede et al. (2025). Proves why distilling an ensemble of policies on as much training data as possible improves generalization."
graphEdges:
  - target: generalization-rl
    label: explains
  - target: imitation-learning
    label: related to
---
