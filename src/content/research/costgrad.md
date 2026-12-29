---
title: "Sparse Planning in Visual World Models via Cost Gradients"
authors: ["Yingchen Xu", "Edward Grefenstette"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2610.10274"
abstract: "Token-based world models enable fine-grained latent planning, but repeatedly processing large spatial token grids makes action search expensive. We introduce COSTGRAD, a training-free, goal-conditioned selector that ranks spatial tokens by the gradient norm of the planning cost with respect to each input token. By deriving importance from the downstream control objective, COSTGRAD targets tokens that matter for planning rather than merely for prediction. On AdaLN-conditioned predictors at 50% sparsity, COSTGRAD matches or exceeds full-token planning on three of four continuous-control benchmarks, while giving a measured 2.6× wall-clock speedup per environment planning step. Combining token sparsity with reduced CEM search increases this to a ~ 5× total speedup while still exceeding the full-token baseline. We also identify an architecture-dependent failure mode: in a matched AdaLN-vs-concat comparison, concat maintains comparable full-token performance but pure COSTGRAD loses its advantage over random selection. This difference tracks action-pathway drift: gradient-selected removal produces less drift than random removal on AdaLN, but more on concat. These results highlight selector–architecture compatibility as a design axis for sparse world-model planning."
draft: false
graphLabel: "COSTGRAD"
graphDescription: "Xu & Grefenstette (2026). Speeds up planning in visual world models without training: rank image tokens by the gradient of the planning cost and keep only those that matter for control. At 50% sparsity it runs about 2.6x faster while matching full-token planning on most tasks."
graphEdges:
  - target: world-models-concept
    label: uses
  - target: cem
    label: uses
  - target: dino-wm
    label: related to
---
