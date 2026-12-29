---
title: "When Dynamics Shift, Robust Task Inference Wins: Offline Imitation Learning with Behavior Foundation Models Revisited"
authors: ["Rishabh Agrawal", "Rahul Jain", "Ashutosh Nayyar"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2605.17017"
abstract: "Behavior Foundation Models (BFMs) enable scalable imitation learning (IL) by pretraining task-agnostic representations that can be rapidly adapted to new tasks. However, existing BFMs assume fixed environment dynamics, limiting their robustness under real-world shifts such as changes in friction, actuation, or sensor noise. We address this by formulating BFM task-inference as a robust minimax optimization problem, enabling adaptation to worst-case dynamics perturbations without modifying pretraining. To the best of our knowledge, this is the first BFM-based framework that achieves robustness to dynamics shifts while relying solely on offline data from a single nominal environment. Our approach significantly outperforms standard BFM and robust offline IL baselines under dynamics shifts. These results demonstrate that robust policy can be achieved entirely at task-inference time, improving the practicality of BFMs in dynamic settings."
draft: false
graphLabel: "Robust BFM Inference"
graphDescription: "Agrawal et al. (2026). Behavior foundation models assume fixed dynamics. This work casts task inference as a robust minimax problem, so the agent handles worst-case dynamics shifts in offline imitation without changing pretraining."
graphEdges:
  - target: zero-shot-rl
    label: based on
  - target: imitation-learning
    label: instance of
  - target: robust-rl
    label: instance of
  - target: task-inference
    label: uses
---
