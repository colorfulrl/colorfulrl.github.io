---
title: "Variance-Averse n-Step Offline Reinforcement Learning for Sparse Long-Horizon Environments"
authors: ["Guhyeon Kang", "Minhae Kwon"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2610.07899"
abstract: "Generative actors are transforming offline reinforcement learning (RL) by enabling expressive policy classes that model complex action distributions. However, this expressiveness also exposes a key challenge in heterogeneous datasets: generative policies can reproduce unreliable action modes whose return distributions exhibit high variance, occasionally yielding high returns by chance but lacking consistency. Consequently, maximizing the expected Q-value alone is insufficient for identifying reliable actions. We propose VAN-Flow (Variance-Averse n-step Flow), a framework that promotes reliable actions in generative offline RL. VAN-Flow combines (i) a categorical distributional critic, (ii) a variance-averse expectation operator that smoothly reweights atom probabilities to favor actions with both high returns and low dispersion, and (iii) a flow-matching generative actor guided via rejection sampling. Unlike CVaR or mean--variance objectives, the operator redistributes probability mass over the categorical return distribution without hard truncation or auxiliary penalty terms. Across more than 40 tasks from D4RL and OGBench, VAN-Flow consistently outperforms strong baselines, with the largest gains in long-horizon and high-variance regimes where reliable action selection becomes critical."
draft: false
graphLabel: "VAN-Flow"
graphDescription: "Kang & Kwon (2026). Generative offline policies can copy actions that were only lucky. VAN-Flow uses a categorical distributional critic with an operator that favors actions of high return and low dispersion, plus n-step returns and a flow-matching actor."
graphEdges:
  - target: offline-rl
    label: instance of
  - target: distributional-rl
    label: instance of
  - target: flow-matching
    label: uses
  - target: d4rl
    label: evaluated on
  - target: ogbench
    label: evaluated on
---
