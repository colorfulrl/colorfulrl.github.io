---
title: "On Computation and Reinforcement Learning"
authors: ["Raj Ghugare", "Michał Bortkiewicz", "Alicja Ziarko", "Benjamin Eysenbach"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=HKzMnBX5B2"
abstract: "How does the amount of compute available to a reinforcement learning (RL) policy affect its learning? Can policies using a fixed amount of parameters, still benefit from additional compute? The standard RL framework does not provide a language to answer these questions formally. Empirically, deep RL policies are often parameterized as neural networks with static architectures, conflating the amount of compute and the number of parameters. In this paper, we formalize compute bounded policies and prove that policies which use more compute can solve problems and generalize to longer-horizon tasks that are outside the scope of policies with less compute. Building on prior work in algorithmic learning and model-free planning, we propose a minimal architecture that can use a variable amount of compute. Our experiments complement our theory. On a set 31 different tasks spanning online and offline RL, we show that (1) this architecture achieves stronger performance simply by using more compute, and (2) stronger generalization on longer-horizon test tasks compared to standard feedforward networks or deep residual network using upto 5 times more parameters."
draft: false
graphLabel: "On Computation and RL"
graphDescription: "Ghugare et al. (2026). Separates compute from parameter count: policies that compute longer with the same weights can provably solve problems that others cannot. A minimal variable-compute architecture supports this on 31 online and offline tasks."
graphEdges:
  - target: scaling-rl
    label: analyzes
  - target: rl-theory
    label: instance of
---
