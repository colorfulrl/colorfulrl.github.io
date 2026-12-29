---
title: "Novel Exploration via Orthogonality"
authors: ["Andreas Theophilou", "Özgür Şimşek"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=yJS1eZSNUv"
abstract: "Efficient exploration remains one of the key open problems in reinforcement learning. Discovering novel states or transitions efficiently requires policies that effectively direct the agent away from regions of the state space that are already well explored. We introduce Novel Exploration via Orthogonality (NEO), an approach that automatically uncovers not only which regions of the environment are novel but also how to reach them by leveraging Laplacian representations. NEO uses the eigenvectors of a modified graph Laplacian to induce gradient flows from states that are frequently visited (less novel) to states that are seldom visited (more novel). We show that NEO’s modified Laplacian yields eigenvectors whose extreme values align with the most novel regions of the state space. We provide bounds for the eigenvalues of the modified Laplacian; and we show that the smoothest eigenvectors with real eigenvalues below certain thresholds provide guaranteed gradients to novel states for both undirected and directed graphs. In an empirical evaluation in online, incremental settings, NEO outperformed related state-of-the- art approaches, including eigen-options and cover options, in a large collection of undirected and directed domains with varying structures."
draft: false
graphLabel: "NEO"
graphDescription: "Theophilou & Şimşek (2025). Uses eigenvectors of a modified graph Laplacian to find novel regions of the state space and the way to reach them."
graphEdges:
  - target: proto-value-functions
    label: uses
  - target: exploration
    label: addresses
  - target: eigenoption-laplacian
    label: related to
---
