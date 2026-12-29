---
title: "Why Linear Recurrent Memory Works in Partially Observable Reinforcement Learning"
authors: ["Yike Zhao", "Onno Eberhard", "Malek Khammassi", "Ali Sayed", "Michael Muehlebach"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=ywjHJIkUgW"
abstract: "The family of linear recurrent neural networks has shown strong performance as recurrent memory units in partially observable reinforcement learning. We provide a theoretical justification for their empirical effectiveness by constructing and studying two linear filters: (i) the first exactly reproduces the pre–softmax logits of the belief vector in a hidden Markov model (HMM) under a deterministic transition matrix, thereby serving as a sufficient statistic for optimal policy learning, (ii) the second achieves vanishing state-decoding error under a nearly deterministic transition matrix, thus reducing state ambiguity to near zero. The results extend to action-controlled HMMs, where the corresponding linear filters become time-varying with action-dependent dynamics. We illustrate our main results through numerical experiments and further show that the constructed linear filter serves as a strong feature extractor in a small reinforcement learning game."
draft: false
graphLabel: "Why Linear Memory Works"
graphDescription: "Zhao et al. (2026). Gives a theoretical reason why linear recurrent networks are good memories in partially observable RL: under deterministic transitions, a linear filter exactly reproduces the logits of the belief vector."
graphEdges:
  - target: pomdp
    label: explains
  - target: belief-state
    label: uses
  - target: s5-in-context-rl
    label: related to
---
