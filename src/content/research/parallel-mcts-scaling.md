---
title: "Search-Tree Scaling in Parallel Monte Carlo Tree Search"
authors: ["Scott Cheng", "Meng-Yu Tsai", "Ding-Yong Hong", "Mahmut T Kandemir"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=jsFzBHaEg4"
abstract: "The exploration-exploitation tradeoff is a fundamental challenge in reinforcement learning. In Monte Carlo Tree Search (MCTS), this tradeoff is balanced explicitly by the pUCT exploration coefficient and implicitly by parallelism when the search is combined with neural network evaluations. However, the exploration coefficient is typically tuned as an algorithmic hyperparameter, while the degree of parallelism is often treated as a system detail. To this end, we characterize how these two factors shape the search-tree structure and jointly affect performance scaling. We prove that, under regularity conditions, the depth of the optimal path grows as Θ(√(n)/log n) for n simulations under the MuZero exploration coefficient formula. For tree-parallel MCTS, we prove that the search depth preserves the same asymptotic order when T=o(√(n)), while sufficiently large parallelism introduces contention and reduces the depth growth rate to Θ(n/T) for T threads. Our empirical results indicate that, in the Go experiment, each doubling of the thread count reduces the best-performing exploration coefficient by approximately 0.19. Overall, our characterization connects the search-tree structure with the exploration-exploitation behavior in pUCT, providing insight into how exploration coefficients and parallelism can be jointly tuned."
draft: false
graphLabel: "Parallel MCTS Scaling"
graphDescription: "Cheng et al. (2026). Theory and Go experiments on how exploration and parallelism shape the search tree. Under regularity conditions the optimal path deepens as about sqrt(n)/log n for n simulations, and too many threads slow this growth."
graphEdges:
  - target: mcts
    label: analyzes
  - target: muzero
    label: related to
  - target: alphazero
    label: related to
  - target: rl-theory
    label: instance of
---
