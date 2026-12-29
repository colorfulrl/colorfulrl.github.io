---
title: "Goal-Space Planning with Subgoal Models"
authors: ["Chunlok Lo", "Kevin Roice", "Parham Mohammad Panahi", "Scott Jordan", "Adam White", "Gabor Mihucz", "Farzane Aminmansour", "Martha White"]
year: 2025
venue: "ICML 2025"
arxiv: "https://kevroi.github.io/papers/paper1/"
abstract: "This paper investigates a new approach to model-based reinforcement learning using background planning: mixing (approximate) dynamic programming updates and model-free updates, similar to the Dyna architecture. Background planning with learned models is often worse than model-free alternatives, such as Double DQN, even though the former uses significantly more memory and computation. The fundamental problem is that learned models can be inaccurate and often generate invalid states, especially when iterated many steps. In this paper, we avoid this limitation by constraining background planning to a given set of (abstract) subgoals and learning only local, subgoal-conditioned models. This goal-space planning (GSP) approach is more computationally efficient, naturally incorporates temporal abstraction for faster long-horizon planning, and avoids learning the transition dynamics entirely. We show that our GSP algorithm can propagate value from an abstract space in a manner that helps a variety of base learners learn significantly faster in different domains."
draft: false
graphLabel: "Goal-Space Planning"
graphDescription: "Lo et al. (2025). Plans over a set of abstract subgoals with local models, which spreads value quickly without learning full transition dynamics."
graphEdges:
  - target: model-based-rl
    label: instance of
  - target: temporal-abstraction
    label: addresses
  - target: options-framework
    label: related to
---
