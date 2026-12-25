---
title: "Learning Multiagent Communication with Backpropagation"
authors: ["Sainbayar Sukhbaatar", "Arthur Szlam", "Rob Fergus"]
year: 2016
venue: "NeurIPS 2016"
arxiv: "https://arxiv.org/abs/1605.07736"
abstract: "Many tasks in AI require the collaboration of multiple agents. Typically, the communication protocol between agents is manually specified and not altered during training. In this paper we explore a simple neural model, called CommNet, that uses continuous communication for fully cooperative tasks. The model consists of multiple agents and the communication between them is learned alongside their policy. We apply this model to a diverse set of tasks, demonstrating the ability of the agents to learn to communicate amongst themselves, yielding improved performance over non-communicative agents and baselines. In some cases, it is possible to interpret the language devised by the agents, revealing simple but effective strategies for solving the task at hand."
draft: false
graphLabel: "CommNet"
graphDescription: "Sukhbaatar et al. (2016). Cooperating agents share continuous communication that is trained by backpropagation alongside their policy. Outperforms non-communicating agents, and the learned language can sometimes be interpreted."
graphEdges:
  - target: multi-agent-rl
    label: based on
  - target: pomdp
    label: addresses
---
