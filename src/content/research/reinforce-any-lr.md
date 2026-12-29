---
title: "REINFORCE Converges to Optimal Policies with Any Learning Rate"
authors: ["Samuel Robertson", "Thang Chu", "Bo Dai", "Dale Schuurmans", "Csaba Szepesvari", "Jincheng Mei"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=YzriuQGaNX"
abstract: "We prove that the classic REINFORCE stochastic policy gradient (SPG) method converges to globally optimal policies in finite-horizon Markov Decision Processes (MDPs) with any constant learning rate. To avoid the need for small or decaying learning rates, we introduce two key innovations in the stochastic bandit setting, which we then extend to MDPs. First, we identify a new exploration property of SPG: the online SPG method samples every action infinitely often (i.o.), improving on previous results that only guaranteed at least two actions would be sampled i.o. This means SPG inherently achieves asymptotic exploration without modification. Second, we eliminate the assumption of unique mean reward values, a condition that previous convergence analyses in the bandit setting relied on, but that does not translate to MDPs. Our results deepen the theoretical understanding of SPG in both bandit problems and MDPs, with a focus on how it handles the exploration-exploitation trade-off when standard optimization and stochastic approximation methods cannot be applied, as is the case with large constant learning rates."
draft: false
graphLabel: "REINFORCE Any LR"
graphDescription: "Robertson et al. (2025). Proves that stochastic policy gradient reaches the optimal policy with any constant learning rate, because it keeps sampling every action."
graphEdges:
  - target: policy-gradient
    label: analyzes
  - target: rl-theory
    label: related to
  - target: exploration
    label: related to
---
