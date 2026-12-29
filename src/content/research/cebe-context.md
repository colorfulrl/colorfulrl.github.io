---
title: "Zero-Shot Context Generalization in Reinforcement Learning from Few Training Contexts"
authors: ["James Chapman", "Kedar Karhadkar", "Guido Montufar"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=s14llhrkjA"
abstract: "Deep reinforcement learning (DRL) has achieved remarkable success across multiple domains, including competitive games, natural language processing, and robotics. Despite these advancements, policies trained via DRL often struggle to generalize to evaluation environments with different parameters. This challenge is typically addressed by training with multiple contexts and/or by leveraging additional structure in the problem. However, obtaining sufficient training data across diverse contexts can be impractical in real-world applications. In this work, we consider contextual Markov decision processes (CMDPs) with transition and reward functions that exhibit regularity in context parameters. We introduce the context-enhanced Bellman equation (CEBE) to improve generalization when training on a single context. We prove both analytically and empirically that the CEBE yields a first-order approximation to the Q function trained across multiple contexts. We then derive context sample enhancement (CSE) as an efficient data augmentation method for approximating the CEBE in deterministic control environments. We numerically validate the performance of CSE in simulation environments, showcasing its potential to improve generalization in DRL."
draft: false
graphLabel: "CEBE"
graphDescription: "Chapman et al. (2025). A context-enhanced Bellman equation that approximates multi-context training from a single context."
graphEdges:
  - target: contextual-mdp
    label: addresses
  - target: generalization-rl
    label: addresses
  - target: data-augmentation
    label: uses
---
