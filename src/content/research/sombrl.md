---
title: "SOMBRL: Scalable and Optimistic Model-Based RL"
authors: ["Bhavya", "Lenart Treven", "Carmelo Sferrazza", "Florian Dorfler", "Pieter Abbeel", "Andreas Krause"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=eGfi5k7RP6"
abstract: "We address the challenge of efficient exploration in model-based reinforcement learning (MBRL), where the system dynamics are unknown and the RL agent must learn directly from online interactions. We propose Scalable and Optimistic MBRL (SOMBRL), an approach based on the principle of optimism in the face of uncertainty. SOMBRL learns an uncertainty-aware dynamics model and greedily maximizes a weighted sum of the extrinsic reward and the agent's epistemic uncertainty. SOMBRL is compatible with any policy optimizers or planners, and under common regularity assumptions on the system, we show that SOMBRL has sublinear regret for nonlinear dynamics in the (i) finite-horizon, (ii) discounted infinite-horizon, and (iii) non-episodic setting. Additionally, SOMBRL offers a flexible and scalable solution for principled exploration. We evaluate SOMBRL on state-based and visual-control environments, where it displays strong performance across all tasks and baselines. We also evaluate SOMBRL on a dynamic RC car hardware and show SOMBRL outperforms the state-of-the-art, illustrating the benefits of principled exploration for MBRL."
draft: false
graphLabel: "SOMBRL"
graphDescription: "Bhavya et al. (2025). Maximizes reward plus the model's epistemic uncertainty, a simple rule for optimistic exploration with sublinear regret."
graphEdges:
  - target: epistemic-uncertainty
    label: uses
  - target: exploration
    label: addresses
  - target: model-based-rl
    label: instance of
---
