---
title: "Understanding and Controlling a Maze-Solving Policy Network"
authors: ["Ulisse Mini", "Peli Grietzer", "Mrinank Sharma", "Austin Meek", "Monte MacDiarmid", "Alexander Matt Turner"]
year: 2023
venue: "arXiv 2023"
arxiv: "https://arxiv.org/abs/2310.08043"
abstract: "To understand the goals and goal representations of AI systems, we carefully study a pretrained reinforcement learning policy that solves mazes by navigating to a range of target squares. We find this network pursues multiple context-dependent goals, and we further identify circuits within the network that correspond to one of these goals. In particular, we identified eleven channels that track the location of the goal. By modifying these channels, either with hand-designed interventions or by combining forward passes, we can partially control the policy. We show that this network contains redundant, distributed, and retargetable goal representations, shedding light on the nature of goal-direction in trained policy networks."
graphLabel: "Maze Cheese Vector"
graphDescription: "Mini et al. (2023). Finds goal-tracking channels in a maze-solving network and steers the agent by editing activations."
draft: false
---
