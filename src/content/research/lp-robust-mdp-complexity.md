---
title: "On the Complexity of Discounted Robust MDPs with L_p Uncertainty Sets"
authors: ["Ali Asadi", "Krishnendu Chatterjee", "Alipasha Montaseri", "Ali Shafiee"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=oRGmtkHwly"
abstract: "A basic model in sequential decision making is the Markov decision process (MDP), which is extended to Robust MDPs (RMDPs) by allowing uncertainty in transition probabilities and optimizing against the worst-case transition probabilities from the uncertainty sets. The class of (s,a)-rectangular RMDPs with L_p uncertainty sets provides a flexible and expressive model for such problems. We study this class of RMDPs with discounted-sum objectives and a constant discount factor. The existence of an efficient algorithm for this class is a fundamental theoretical question in optimization and sequential decision making. Previous results only establish a strongly polynomial-time algorithm for L_∞ uncertainty sets. In this work, our main results are as follows: (a) we show that for any compact uncertainty set, the policy iteration algorithm for RMDPs is strongly polynomial with oracle access to solutions of Robust Markov chains (RMCs); (b) we present strongly polynomial-time bounds on the policy iteration algorithm for RMCs with L_1 and L_∞ uncertainty sets; and (c) we establish hardness results for RMCs with L_p uncertainty sets for integer p satisfying 1<p<∞. Finally, motivated by our theoretical bounds, we present experimental results showing the practical efficiency of policy iteration for RMDPs with L_1, L_∞ uncertainty sets."
draft: false
graphLabel: "L_p Robust MDPs"
graphDescription: "Asadi et al. (2026). Complexity results for robust MDPs with L_p uncertainty sets: policy iteration is strongly polynomial given an oracle for robust Markov chains, polynomial bounds hold for L1 and L-infinity, and there are hardness results for integer p in between."
graphEdges:
  - target: robust-rl
    label: analyzes
  - target: rl-theory
    label: instance of
---
