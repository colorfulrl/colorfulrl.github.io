---
title: "Action-Sufficient Goal Representations"
authors: ["Jinu Hyeon", "Woobin Park", "Hongjoon Ahn", "Taesup Moon"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=rwwJbBpFOV"
abstract: "Hierarchical policies in offline goal-conditioned reinforcement learning (GCRL) addresses long-horizon tasks by decomposing control into high-level subgoal planning and low-level action execution. A critical design choice in such architectures is the goal representation—the compressed encoding of goals that serves as the interface between these levels. Existing approaches commonly derive goal representations while learning value functions, implicitly assuming that preserving information sufficient for value estimation is adequate for optimal control. We show that this assumption can fail, even when the value estimation is exact, as such representations may collapse goal states that need to be differentiated for action learning. To address this, we introduce an information-theoretic framework that defines action sufficiency, a condition on goal representations necessary for optimal action selection. We prove that value sufficiency does not imply action sufficiency and empirically verify that the latter is more strongly associated with control success in a discrete environment. We further demonstrate that standard log-loss training of low-level policies naturally induces action-sufficient representations. Our experimental results a popular benchmark demonstrate that our actor-derived representations consistently outperform representations learned via value estimation."
draft: false
graphLabel: "Action-Sufficient Goals"
graphDescription: "Hyeon et al. (2026). Proves that a goal representation good enough for estimating value may still merge goals that need different actions. Defines action sufficiency, and shows that the log-loss training of the low-level policy already encourages it."
graphEdges:
  - target: goal-conditioned-rl
    label: analyzes
  - target: hierarchical-rl
    label: analyzes
  - target: hiql
    label: related to
---
