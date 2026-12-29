---
title: "Intrinsic Benefits of Categorical Distributional Loss: Uncertainty-aware Regularized Exploration in Reinforcement Learning"
authors: ["Ke Sun", "Yingnan Zhao", "Enze Shi", "Yafei Wang", "Xiaodong Yan", "Bei Jiang", "Linglong Kong"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=sORaSF9Uxo"
abstract: "The remarkable empirical performance of distributional reinforcement learning~(RL) has garnered increasing attention to understanding its theoretical advantages over classical RL. By decomposing the categorical distributional loss commonly employed in distributional RL, we find that the potential superiority of distributional RL can be attributed to a derived distribution-matching entropy regularization. This less-studied entropy regularization aims to capture additional knowledge of return distribution beyond only its expectation, contributing to an augmented reward signal in policy optimization. In contrast to the vanilla entropy regularization in MaxEnt RL, which explicitly encourages exploration by promoting diverse actions, the novel entropy regularization derived from categorical distributional loss implicitly updates policies to align the learned policy with (estimated) environmental uncertainty. Finally, extensive experiments verify the significance of this uncertainty-aware regularization from distributional RL on the empirical benefits over classical RL. Our study offers an innovative exploration perspective to explain the intrinsic benefits of distributional learning in RL."
draft: false
graphLabel: "Why Categorical Loss Helps"
graphDescription: "Sun et al. (2025). Explains the gains of categorical distributional RL as an entropy regularization that explores according to environmental uncertainty."
graphEdges:
  - target: c51
    label: explains
  - target: distributional-rl
    label: explains
  - target: maximum-entropy-rl
    label: related to
---
