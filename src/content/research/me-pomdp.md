---
title: "Multi-Environment POMDPs: Discrete Model Uncertainty Under Partial Observability"
authors: ["Eline M. Bovy", "Caleb Probine", "Marnix Suilen", "Ufuk Topcu", "Nils Jansen"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=kcmw3OH5bh"
abstract: "Multi-environment POMDPs (ME-POMDPs) extend standard POMDPs with discrete model uncertainty. ME-POMDPs represent a finite set of POMDPs that share the same state, action, and observation spaces, but may arbitrarily vary in their transition, observation, and reward models. Such models arise, for instance, when multiple domain experts disagree on how to model a problem. The goal is to find a single policy that is robust against any choice of POMDP within the set, i.e., a policy that maximizes the worst-case reward across all POMDPs. We generalize and expand on existing work in the following way. First, we show that ME-POMDPs can be generalized to POMDPs with sets of initial beliefs, which we call adversarial-belief POMDPs (AB-POMDPs). Second, we show that any arbitrary ME-POMDP can be reduced to a ME-POMDP that only varies in its transition and reward functions or only in its observation and reward functions, while preserving (optimal) policies. We then devise exact and approximate (point-based) algorithms to compute robust policies for AB-POMDPs, and thus ME-POMDPs. We demonstrate that we can compute policies for standard POMDP benchmarks extended to the multi-environment setting."
draft: false
graphLabel: "Multi-Environment POMDPs"
graphDescription: "Bovy et al. (2025). Finds policies robust to a set of possible POMDPs, by reducing the problem to POMDPs with sets of initial beliefs."
graphEdges:
  - target: pomdp
    label: extends
  - target: robust-rl
    label: addresses
  - target: belief-state
    label: related to
---
