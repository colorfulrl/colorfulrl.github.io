---
title: "Meta-learning how to Share Credit among Macro-Actions"
authors: ["Ionel-Alexandru Hosu", "Traian Rebedea", "Razvan Pascanu"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=cJlgdpEFx9"
abstract: "One proposed mechanism to improve exploration in reinforcement learning is the use of macro-actions, a form of temporal abstractions over actions. Paradoxically though, in many scenarios the naive addition of macro-actions does not lead to better exploration, but rather the opposite. In this work, we argue that the difficulty stems from the trade-offs between reducing the average number of decisions per episode versus increasing the size of the action space. Namely, one typically treats each potential macro-action as independent and atomic, hence strictly increasing the search space and making typical exploration strategies inefficient. To address this problem we propose a novel regularization term that exploits the relationship between actions and macro-actions to improve the credit assignment mechanism reducing the effective dimension of the action space and therefore improving exploration. The term relies on a similarity matrix that is meta-learned jointly with learning the desired policy. We empirically validate our strategy looking at macro-actions in Atari games, and the StreetFighter II environment. Our results show significant improvements over the Rainbow-DQN baseline in all environments. Additionally, we show that the macro-action similarity is transferable to other environments with similar dynamics. We believe this work is a small but important step towards understanding how the similarity-imposed geometry on the action space can be exploited to improve credit assignment and exploration, therefore making learning more efficient."
draft: false
graphLabel: "Credit Among Macro-Actions"
graphDescription: "Hosu et al. (2025). Meta-learns how similar actions and macro-actions are, so they share credit instead of enlarging the search space."
graphEdges:
  - target: credit-assignment
    label: addresses
  - target: temporal-abstraction
    label: addresses
  - target: options-framework
    label: related to
  - target: atari
    label: evaluated on
---
