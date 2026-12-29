---
title: "Temporal Representations for Exploration: Learning Complex Exploratory Behavior without Extrinsic Rewards"
authors: ["Faisal Mohamed", "Catherine Ji", "Benjamin Eysenbach", "Glen Berseth"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=KjYpHySlb0"
abstract: "Effective exploration in reinforcement learning requires not only tracking where an agent has been, but also understanding how the agent perceives and represents the world. To learn powerful representations, an agent should actively explore states that contribute to its knowledge of the environment. Temporal representations can capture the information necessary to solve a wide range of potential tasks while avoiding the computational cost associated with full state reconstruction. In this paper, we propose an exploration method that leverages temporal contrastive representations to guide exploration, prioritizing states with unpredictable future outcomes. We demonstrate that such representations can enable the learning of complex exploratory behaviors in locomotion, manipulation, and embodied-AI tasks, revealing capabilities and behaviors that traditionally require extrinsic rewards. Unlike approaches that rely on explicit distance learning or episodic memory mechanisms (e.g., quasimetric-based methods), our method builds directly on temporal similarities, yielding a simpler yet effective strategy for exploration."
draft: false
graphLabel: "Temporal Exploration"
graphDescription: "Mohamed et al. (2026). Explores by seeking states whose future is hard to predict under temporal contrastive representations. Learns complex behavior in locomotion, manipulation and embodied-AI tasks without extrinsic reward."
graphEdges:
  - target: intrinsic-motivation
    label: instance of
  - target: exploration
    label: instance of
  - target: contrastive-rl
    label: uses
---
