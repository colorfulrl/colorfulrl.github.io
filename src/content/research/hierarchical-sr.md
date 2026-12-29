---
title: "Hierarchical Successor Representation for Robust Transfer"
authors: ["Changmin Yu", "Máté Lengyel"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=txswvMHt4u"
abstract: "The successor representation (SR) provides a powerful framework for decoupling predictive dynamics from rewards, enabling rapid generalisation across reward configurations. However, the classical SR is limited by its inherent policy dependence: policies change due to ongoing learning, environmental non-stationarities, and changes in task demands, making established predictive representations obsolete. Furthermore, in topologically complex environments, SRs suffer from spectral diffusion, leading to dense and overlapping features that scale poorly. Here we propose the Hierarchical Successor Representation (HSR) for overcoming these limitations. By incorporating temporal abstractions into the construction of predictive representations, HSR learns stable state features which are robust to task-induced policy changes. Applying non-negative matrix factorisation (NMF) to the HSR yields a sparse, low-rank state representation that facilitates highly sample-efficient transfer to novel tasks in multi-compartmental environments. Further analysis reveals that HSR-NMF discovers interpretable topological structures, providing a policy-agnostic hierarchical map that effectively bridges model-free optimality and model-based flexibility. Beyond providing a useful basis for task-transfer, we show that HSR's temporally extended predictive structure can also be leveraged to drive efficient exploration, effectively scaling to large, procedurally generated environments."
draft: false
graphLabel: "Hierarchical SR"
graphDescription: "Yu & Lengyel (2026). Builds successor representations on top of temporal abstraction so that they no longer change with every policy update. Non-negative factorization then gives sparse, interpretable features that transfer to new tasks."
graphEdges:
  - target: successor-features
    label: extends
  - target: temporal-abstraction
    label: uses
---
