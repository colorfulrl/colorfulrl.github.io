---
title: "Twice Sequential Monte Carlo for Tree Search"
authors: ["Yaniv Oren", "Joery de Vries", "Pascal Van der Vaart", "Matthijs T. J. Spaan", "Wendelin Boehmer"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=rmWRfKECEC"
abstract: "Model-based reinforcement learning (RL) methods that leverage search are responsible for many milestone breakthroughs in RL. Sequential Monte Carlo (SMC) recently emerged as an alternative to the Monte Carlo Tree Search (MCTS) algorithm which drove these breakthroughs. SMC is easier to parallelize and more suitable to GPU acceleration. However, it also suffers from large variance and path degeneracy which prevent it from scaling well with increased search depth, i.e., increased sequential compute. To address these problems, we introduce Twice Sequential Monte Carlo Tree Search (TSMCTS). Across discrete and continuous environments TSMCTS outperforms the SMC baseline as well as a popular modern version of MCTS as a policy improvement operator, scales favorably with sequential compute, reduces estimator variance and mitigates the effects of path degeneracy while retaining the properties that make SMC natural to parallelize."
draft: false
graphLabel: "TSMCTS"
graphDescription: "Oren et al. (2026). Twice Sequential Monte Carlo Tree Search fixes the high variance and path degeneracy that stop SMC search from going deep, while staying easy to run in parallel on GPUs. Beats a modern MCTS variant as a policy improvement operator."
graphEdges:
  - target: mcts
    label: related to
  - target: spo
    label: related to
  - target: expert-iteration
    label: improves
---
