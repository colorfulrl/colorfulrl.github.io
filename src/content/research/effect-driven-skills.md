---
title: "Effect-Driven Skill Abstractions for Offline Reinforcement Learning"
authors: ["Burcu Kılıç", "David Drexel", "Emre Ugur", "Justus Piater"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2611.33229"
abstract: "We seek to learn discrete skill abstractions to facilitate long-horizon, goal-conditioned reinforcement-learning (RL) tasks. Recent approaches have shown success by quantizing actions via clustering or reconstruction. However, these objectives lead to skills that are not directly related to what the current state affords or what the goal requires. Instead, we argue that goal-directed skills should be driven by how they affect the state of the agent. To realize this, we introduce a novel quantization method for action chunks that optimizes next-state predictions conditioned on the current state and action. This objective encourages skills to be distinguished by the future states they lead to, resulting in a vocabulary that spans diverse outcomes reachable from a given state. Our framework can easily be paired with common offline RL methods by replacing their continuous actor head with a discrete one that selects among the learned skills. We can execute these skills in the environment by converting them back to continuous actions using a trained low-level controller. Experiments on benchmark navigation and manipulation tasks largely show substantial and consistent improvements over both the continuous-actor baselines and reconstruction-based discretizations. Our project page can be found at: https://burcukilic.github.io/projects/effect-driven-skill-abstractions/"
draft: false
graphLabel: "Effect-Driven Skills"
graphDescription: "Kılıç et al. (2026). Quantizes action chunks by the next state they lead to rather than by how the actions look, so each discrete skill means a different outcome. It plugs into common offline RL methods by replacing the continuous actor head with a discrete one."
graphEdges:
  - target: skill-discovery
    label: instance of
  - target: offline-rl
    label: addresses
  - target: temporal-abstraction
    label: uses
---
