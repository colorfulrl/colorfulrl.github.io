---
title: "Direct Flow Q-Learning"
authors: ["Shicheng Cao", "Jingrui Jia", "Wenyu Li", "Feng Duan", "Tao Zhang", "Shengbo Li"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=RdkOaK4q6p"
abstract: "Flow Matching shows great promise in offline reinforcement learning (RL), yet optimizing these iterative policies via Backpropagation Through Time (BPTT) is unstable. While prevailing paradigms circumvent this by distilling multi-step flows into single-step approximations, such methods may limit the benefits of iterative refinement. To avoid these sacrifices, we propose Direct Flow Q-Learning (DFQL), a streamlined framework that attains superior results by optimizing flow matching policies without BPTT or distillation. DFQL derives a surrogate objective that directly injects terminal Q-value gradients as a guidance term into each step velocity field, ensuring stable optimization while preserving iterative expressive capacity. Across 73 challenging tasks in OGBench and D4RL, DFQL achieves state-of-the-art results. Additionally, DFQL extends seamlessly to the offline-to-online setting, delivering substantial performance gains without further modification."
draft: false
graphLabel: "DFQL"
graphDescription: "Cao et al. (2026). Direct Flow Q-Learning optimizes multi-step flow policies without backpropagation through time or distillation, by injecting the critic's gradient as guidance into the velocity at each step. Tested on 73 OGBench and D4RL tasks."
graphEdges:
  - target: fql
    label: related to
  - target: offline-rl
    label: instance of
  - target: generative-policy
    label: instance of
  - target: ogbench
    label: evaluated on
  - target: d4rl
    label: evaluated on
---
