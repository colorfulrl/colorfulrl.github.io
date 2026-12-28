---
title: "Supervising strong learners by amplifying weak experts"
authors: ["Paul F. Christiano", "Buck Shlegeris", "D. Amodei"]
year: 2018
venue: "arXiv 2018"
arxiv: "https://arxiv.org/abs/1810.08575"
abstract: "Many real world learning tasks involve complex or hard-to-specify objectives, and using an easier-to-specify proxy can lead to poor performance or misaligned behavior. One solution is to have humans provide a training signal by demonstrating or judging performance, but this approach fails if the task is too complicated for a human to directly evaluate. We propose Iterated Amplification, an alternative training strategy which progressively builds up a training signal for difficult problems by combining solutions to easier subproblems. Iterated Amplification is closely related to Expert Iteration (Anthony et al., 2017; Silver et al., 2017), except that it uses no external reward function. We present results in algorithmic environments, showing that Iterated Amplification can efficiently learn complex behaviors."
draft: false
graphLabel: "Iterated Amplification"
graphDescription: "Trains on problems too hard to evaluate directly by combining solutions to easier subproblems."
graphEdges:
  - target: rlhf
    label: related to
  - target: imitation-learning
    label: uses
---
