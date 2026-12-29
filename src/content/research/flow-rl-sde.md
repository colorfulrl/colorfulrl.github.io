---
title: "Flow Matching Reinforcement Learning via SDE Inference"
authors: ["Maojiang Su", "Tsung-En Lin", "Jerry Yao-Chieh Hu", "Guo Ye", "Haoran Lu", "Shang Wu", "Zhaoran Wang", "Han Liu"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=ObfkKSqYkf"
abstract: "We develop a unified framework for flow-based reinforcement learning (RL) grounded in diffusion–flow duality and establish its theoretical foundations. The frameworks enables RL for deterministic flow matching inference by introducing diffusion stochastic inference dynamics that supports exploration while admitting deterministic deployment. We show that our frameworks subsumes several existing flow-based RL methods as special cases and inspire effective now methods. Then we provide theoretical foundations for the frameworks by establishing the correctness and performance transfer guarantee. Specifically, we prove that the policies optimized under stochastic dynamics close to deterministic dynamics at deployment when the pretrained model is well-trained. Moreover, we show that the policy improvement achieved under training-time SDE inference transfers to deployment-time ODE inference. Experiments on synthetic and continuous-control tasks validate the theory and demonstrate the proposed algorithms' effectiveness."
draft: false
graphLabel: "Flow RL via SDE"
graphDescription: "Su et al. (2026). Lets a flow policy explore with stochastic dynamics during training but act deterministically at deployment. Covers several existing flow-based RL methods as special cases and proves that the improvement carries over."
graphEdges:
  - target: generative-policy
    label: formalizes
  - target: flow-matching
    label: uses
  - target: reinflow
    label: related to
  - target: fpo-flow
    label: related to
---
