---
title: "Scaling Offline RL via Efficient and Expressive Shortcut Models"
authors: ["Nicolas Espinosa-Dice", "Yiyi Zhang", "Yiding Chen", "Bradley Guo", "Owen Oertell", "Gokul Swamy", "Kianté Brantley", "Wen Sun"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=uVarpp7fhU"
abstract: "Diffusion and flow models have emerged as powerful generative approaches capable of modeling diverse and multimodal behavior. However, applying these models to offline RL remains challenging due to the iterative nature of their noise sampling processes, making policy optimization difficult. In this paper, we introduce Scalable Offline Reinforcement Learning (SORL), a new offline RL algorithm that leverages shortcut models – a novel class of generative models – to scale both training and inference. SORL's policy can capture complex data distributions and can be trained simply and efficiently in a one-stage training procedure. At test time, SORL supports both sequential and parallel inference scaling by using the learned Q-function as a verifier. We demonstrate that SORL achieves strong performance across a range of offline RL tasks and exhibits positive scaling behavior with increased test-time compute."
draft: false
graphLabel: "SORL"
graphDescription: "Espinosa-Dice et al. (2025). Uses shortcut models as offline RL policies, trained in one stage and scaled at test time with the Q-function as a verifier."
graphEdges:
  - target: offline-rl
    label: addresses
  - target: generative-policy
    label: instance of
  - target: fql
    label: related to
  - target: flow-matching
    label: related to
---
