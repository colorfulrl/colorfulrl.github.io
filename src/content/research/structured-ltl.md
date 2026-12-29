---
title: "Zero-Shot Instruction Following in RL via Structured LTL Representations"
authors: ["Mathias Jackermeier", "Mattia Giuri", "Jacques Cloete", "Alessandro Abate"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2602.14344"
abstract: "We study instruction following in multi-task reinforcement learning, where an agent must zero-shot execute novel tasks not seen during training. In this setting, linear temporal logic (LTL) has been adopted as a powerful framework for specifying structured, temporally extended tasks. While existing approaches successfully train generalist policies, they often struggle to effectively capture the rich logical and temporal structure inherent in LTL specifications. In this work, we address these concerns with a novel approach to learn structured task representations that facilitate training and generalisation. Our method conditions the policy on sequences of Boolean formulae constructed from a finite automaton of the task. We propose a hierarchical neural architecture to encode the logical structure of these formulae, and introduce an attention mechanism that enables the policy to reason about future subgoals. Experiments in a variety of complex domains demonstrate the strong generalisation capabilities and superior performance of our approach."
draft: false
graphLabel: "Structured LTL"
graphDescription: "Jackermeier et al. (2026). Trains one policy to follow unseen instructions written in temporal logic. The policy is conditioned on sequences of Boolean formulae from the task automaton, encoded hierarchically, with attention to reason about future subgoals."
graphEdges:
  - target: reward-machines
    label: related to
  - target: non-markovian-reward
    label: related to
  - target: goal-conditioned-rl
    label: instance of
---
