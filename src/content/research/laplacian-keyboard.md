---
title: "The Laplacian Keyboard: Beyond the Linear Span"
authors: ["Siddarth Chandrasekar", "Marlos C. Machado"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2602.07730"
abstract: "Across scientific disciplines, Laplacian eigenvectors serve as a fundamental basis for simplifying complex systems, from signal processing to quantum mechanics. In reinforcement learning (RL), they similarly form a basis over the state space, enabling reward functions to be approximated by projection onto a small set of eigenvectors. This projection makes zero-shot control possible, but it also imposes a fundamental limitation: the induced policies are only as expressive as the linear span of the chosen eigenvectors. We introduce the Laplacian Keyboard (LK), a hierarchical framework that goes beyond this linear span. LK constructs a task-agnostic library of behaviors from these eigenvectors, forming a behavior basis guaranteed to contain the optimal policy for any reward within the linear span. A meta-policy learns to stitch these behaviors dynamically, enabling efficient learning of policies outside the original linear constraints. We bound the value-function error incurred by approximating rewards with a finite Laplacian basis. Empirically, LK improves over the zero-shot solution and is more sample efficient than standard RL methods."
draft: false
graphLabel: "Laplacian Keyboard"
graphDescription: "Chandrasekar & Machado (2026). Zero-shot control with Laplacian eigenvectors is limited to rewards in their linear span. This hierarchical method builds a library of behaviors from the eigenvectors and lets a meta-policy stitch them together to go beyond that span."
graphEdges:
  - target: eigenoption-laplacian
    label: extends
  - target: hierarchical-rl
    label: instance of
  - target: zero-shot-rl
    label: instance of
---
