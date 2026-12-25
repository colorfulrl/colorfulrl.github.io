---
title: "Planning Goals for Exploration"
authors: ["Edward S. Hu", "Richard Chang", "Oleh Rybkin", "Dinesh Jayaraman"]
year: 2023
venue: "ICLR 2023"
arxiv: "https://arxiv.org/abs/2303.13002"
abstract: "Dropped into an unknown environment, what should an agent do to quickly learn about the environment and how to accomplish diverse tasks within it? We address this question within the goal-conditioned reinforcement learning paradigm, by identifying how the agent should set its goals at training time to maximize exploration. We propose \"Planning Exploratory Goals\" (PEG), a method that sets goals for each training episode to directly optimize an intrinsic exploration reward. PEG first chooses goal commands such that the agent's goal-conditioned policy, at its current level of training, will end up in states with high exploration potential. It then launches an exploration policy starting at those promising states. To enable this direct optimization, PEG learns world models and adapts sampling-based planning algorithms to \"plan goal commands\". In challenging simulated robotics environments including a multi-legged ant robot in a maze, and a robot arm on a cluttered tabletop, PEG exploration enables more efficient and effective training of goal-conditioned policies relative to baselines and ablations. Our ant successfully navigates a long maze, and the robot arm successfully builds a stack of three blocks upon command. Website: https://penn-pal-lab.github.io/peg/"
draft: false
graphLabel: "PEG"
graphDescription: "Hu et al. (2023). Planning Exploratory Goals: uses a learned world model to choose goals from which exploration will be most rewarding, then launches an exploration policy from the states it reaches."
graphEdges:
  - target: goal-conditioned-rl
    label: based on
  - target: exploration
    label: based on
  - target: model-based-rl
    label: uses
  - target: intrinsic-motivation
    label: uses
  - target: go-explore
    label: related to
---
