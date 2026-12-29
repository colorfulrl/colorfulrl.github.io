---
title: "Offline Reinforcement Learning with Universal Horizon Models"
authors: ["Hojun Chung", "Junseo Lee", "Songhwai Oh"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=GFmJ5XcGWl"
abstract: "Model-based reinforcement learning (RL) offers a compelling approach to offline RL by enabling value learning on imagined on-policy trajectories. However, it often suffers from compounding errors due to repeated model inference on self-generated states. While geometric horizon models (GHM) alleviate this issue through direct prediction over a discounted infinite-horizon future, they remain challenged in accurately modeling distant future states. To this end, we introduce universal horizon models (UHM), a generalization of GHM that directly predicts future states under arbitrary horizons. Leveraging this flexibility, we propose a scalable value learning method that employs a winsorized horizon distribution to stabilize training by capping excessively large horizons. Experimental results on 100 challenging OGBench tasks demonstrate that the proposed method outperforms competitive baselines, particularly on tasks with highly suboptimal datasets and those requiring long-horizon reasoning. Project page: https://rllab-snu.github.io/projects/UHM/"
draft: false
graphLabel: "UHM"
graphDescription: "Chung et al. (2026). Universal horizon models predict the state at any chosen future horizon directly, avoiding step-by-step error. Combined with a capped horizon distribution, they give strong offline value learning on 100 hard OGBench tasks."
graphEdges:
  - target: model-based-rl
    label: instance of
  - target: offline-rl
    label: instance of
  - target: jumpy-world-models
    label: related to
  - target: ogbench
    label: evaluated on
---
