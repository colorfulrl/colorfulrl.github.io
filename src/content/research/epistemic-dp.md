---
title: "Dynamic Programming for Epistemic Uncertainty in Markov Decision Processes"
authors: ["Axel Benyamine", "Julien Grand-Clément", "Marek Petrik", "Michael Jordan", "Alain Oliviero Durmus"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=oUv02QKUxG"
abstract: "In this paper, we propose a general theory of ambiguity-averse MDPs, which treats the uncertain transition probabilities as random variables and evaluates a policy via a risk measure applied to its random return. This ambiguity-averse MDP framework unifies several models of MDPs with epistemic uncertainty for specific choices of risk measures. We extend the concepts of value functions and Bellman operators to our setting. Based on these objects, we establish the consequences of dynamic programming principles in this framework (existence of stationary policies, value and policy iteration algorithms), and we completely characterize law-invariant risk measures compatible with dynamic programming. Our work draws connections among several variants of MDP models and fully delineates what is possible under the dynamic programming paradigm and which risk measures require leaving it."
draft: false
graphLabel: "DP for Epistemic Uncertainty"
graphDescription: "Benyamine et al. (2026). Characterizes exactly which law-invariant risk measures over model uncertainty are compatible with dynamic programming in MDPs, unifying several existing models and showing where value and policy iteration still apply."
graphEdges:
  - target: epistemic-uncertainty
    label: formalizes
  - target: robust-rl
    label: related to
  - target: bamdp
    label: related to
  - target: rl-theory
    label: instance of
---
